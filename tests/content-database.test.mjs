import assert from 'node:assert/strict'
import test from 'node:test'
import { readFile } from 'node:fs/promises'
import { randomUUID } from 'node:crypto'
import { PGlite } from '@electric-sql/pglite'

const author = '11111111-1111-4111-8111-111111111111'
const reviewer = '22222222-2222-4222-8222-222222222222'
const customer = '33333333-3333-4333-8333-333333333333'
const draft = (slug = randomUUID()) => ({ title: 'Training guide', slug, kind: 'Blog', summary: 'Reviewed guidance', body: 'Article text', destination: 'Website', brand: 'SMACKGYM', evidence: ['https://example.test/evidence'], rightsConfirmed: true })

test('content database migration and transactional workflows', async t => {
  const db = new PGlite()
  try {
    await db.exec(`
      create role anon; create role authenticated; create role service_role;
      create table public.profile(id uuid primary key,name text,role text,status text,staff_permissions jsonb);
      create table public.contentitems(id uuid primary key,title text not null,slug text,kind text,summary text,body text,status text,destination text,owner text,brand text,media_url text,created_at timestamptz not null default now(),updated_at timestamptz not null default now());
      insert into public.profile values ('${author}','Author','admin','active',null),('${reviewer}','Reviewer','admin','active',null),('${customer}','Customer','customer','active',null);
      insert into public.contentitems(id,title,slug,kind,body,status,destination) values ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa','Legacy article','legacy','Blog','Original legacy text','Published','Website');
    `)
    for (const file of ['001-content-schema.sql', '002-content-commands.sql', '003-content-readers.sql']) {
      await db.exec(await readFile(new URL(`../db/command/${file}`, import.meta.url), 'utf8'))
    }
    async function call(id, version, action, payload = {}, actor = author, requestId = randomUUID()) {
      const { rows } = await db.query('select public.smack_content_command($1,$2,$3,$4,$5,$6) as result', [actor,id,requestId,version,action,JSON.stringify(payload)])
      return rows[0].result
    }
    async function create(payload = draft()) {
      const id = randomUUID()
      const saved = await call(id,0,'create',payload)
      assert.equal(saved.ok,true,JSON.stringify(saved))
      return saved.item
    }
    async function approved(payload = draft()) {
      let item = await create(payload)
      item = (await call(item.id,item.version,'submit')).item
      const approved = await call(item.id,item.version,'approve',{ note:'Evidence and rights checked.',evidenceChecked:true,rightsChecked:true },reviewer)
      assert.equal(approved.ok,true,JSON.stringify(approved))
      return approved.item
    }
    async function published() {
      const { rows } = await db.query('select public.smack_content_public(0) as result')
      return rows[0].result.items
    }
    await t.test('legacy published text is preserved and the migration can be repeated', async () => {
      assert.equal((await published())[0].body,'Original legacy text')
      await db.exec(await readFile(new URL('../db/command/001-content-schema.sql', import.meta.url),'utf8'))
      const { rows } = await db.query('select count(*)::int as count from public.command_content_versions')
      assert.equal(rows[0].count,1)
    })
    await t.test('anonymous and customer access cannot read private history or invoke mutations', async () => {
      assert.equal((await call(randomUUID(),0,'create',draft(),customer)).code,'forbidden')
      const { rows } = await db.query("select has_function_privilege('anon','public.smack_content_command(uuid,uuid,uuid,integer,text,jsonb)','EXECUTE') as execute, has_table_privilege('authenticated','public.command_content_versions','SELECT') as read")
      assert.deepEqual(rows[0],{ execute:false,read:false })
    })
    await t.test('idempotent retries return the same result and altered retries are rejected', async () => {
      const id = randomUUID(), requestId = randomUUID(), payload = draft()
      const first = await call(id,0,'create',payload,author,requestId)
      assert.deepEqual(await call(id,0,'create',payload,author,requestId),first)
      assert.equal((await call(id,0,'create',{ ...payload,title:'Changed' },author,requestId)).code,'idempotency_conflict')
      const { rows } = await db.query('select count(*)::int as count from public.command_content_audit where content_id=$1',[id])
      assert.equal(rows[0].count,1)
    })
    await t.test('stale edits cannot overwrite newer drafts and every revision is retained', async () => {
      const first = await create()
      const second = await call(first.id,first.version,'save',draft())
      assert.equal(second.item.revision,2)
      assert.equal((await call(first.id,first.version,'save',draft())).code,'conflict')
      const { rows } = await db.query('select count(*)::int as count from public.command_content_versions where content_id=$1',[first.id])
      assert.equal(rows[0].count,2)
    })
    await t.test('evidence, independent reviewer and review checklist are required', async () => {
      const empty = await create(draft())
      assert.equal((await call(empty.id,empty.version,'publish')).code,'approval')
      let item = (await call(empty.id,empty.version,'submit')).item
      assert.equal((await call(item.id,item.version,'approve',{note:'Self review',evidenceChecked:true,rightsChecked:true})).code,'independent_review')
      assert.equal((await call(item.id,item.version,'approve',{note:'No checklist'},reviewer)).code,'review_checklist')
      assert.equal((await call(item.id,item.version,'request_changes',{note:'Add a better source'},reviewer)).item.status,'Changes requested')
      item = await create({ ...draft(),evidence:[] })
      assert.equal((await call(item.id,item.version,'submit')).code,'evidence')
    })
    await t.test('approved revisions cannot be edited in place and new revisions need new approval', async () => {
      let item = await approved()
      assert.equal((await call(item.id,item.version,'save',draft())).code,'transition')
      item = (await call(item.id,item.version,'revise')).item
      assert.equal(item.revision,2)
      assert.equal((await call(item.id,item.version,'publish')).code,'approval')
    })
    await t.test('a published snapshot stays live during replacement edits; archive removes it', async () => {
      let item = await approved()
      item = (await call(item.id,item.version,'publish')).item
      item = (await call(item.id,item.version,'revise')).item
      item = (await call(item.id,item.version,'save',{...draft(item.slug),body:'Unreviewed replacement'})).item
      assert.equal((await published()).find(post => post.id===item.id).body,'Article text')
      item = (await call(item.id,item.version,'archive',{note:'Retired'})).item
      assert.equal((await published()).some(post => post.id===item.id),false)
      assert.equal((await call(item.id,item.version,'revise')).item.status,'Draft')
    })
    await t.test('publishing protects unique public slugs and refuses unconnected destinations', async () => {
      const a = await approved(draft('unique-slug')), b = await approved(draft('unique-slug'))
      assert.equal((await call(a.id,a.version,'publish')).ok,true)
      assert.equal((await call(b.id,b.version,'publish')).code,'slug_conflict')
      const external = await approved({...draft(),destination:'Social'})
      assert.equal((await call(external.id,external.version,'publish')).code,'destination')
    })
    await t.test('schedules validate timezones, reject time collisions, and can be cancelled', async () => {
      let a = await approved(), b = await approved()
      const scheduledAt = new Date(Date.now()+3600000).toISOString()
      assert.equal((await call(a.id,a.version,'schedule',{scheduledAt,timezone:'Invalid/Zone'})).code,'schedule')
      a = (await call(a.id,a.version,'schedule',{scheduledAt,timezone:'Europe/London'})).item
      assert.equal(a.status,'Scheduled')
      assert.equal((await call(b.id,b.version,'schedule',{scheduledAt,timezone:'UTC'})).code,'schedule_conflict')
      assert.equal((await call(a.id,a.version,'cancel_schedule')).item.status,'Approved')
    })
    await t.test('the worker publishes due jobs once and records an auditable completion', async () => {
      let item = await approved()
      item = (await call(item.id,item.version,'schedule',{scheduledAt:new Date(Date.now()+7200000).toISOString(),timezone:'UTC'})).item
      await db.query("update public.command_publication_jobs set run_at=now()-interval '1 minute' where content_id=$1",[item.id])
      let { rows } = await db.query('select public.smack_content_run_due() as result')
      assert.equal(rows[0].result.completed,1)
      ;({rows}=await db.query('select public.smack_content_run_due() as result'))
      assert.equal(rows[0].result.completed,0)
      assert.equal((await published()).some(post=>post.id===item.id),true)
    })
    await t.test('detail reads expose real revision and review history and enforce department permissions', async () => {
      const item = await approved()
      const { rows } = await db.query('select public.smack_content_read($1,$2,1) as result',[author,item.id])
      assert.equal(rows[0].result.versions.length,1)
      assert.equal(rows[0].result.reviews[0].decision,'approve')
      assert.equal(rows[0].result.audit.length,3)
      assert.equal(rows[0].result.historical.body,'Article text')
      await db.query("update public.profile set staff_permissions='{}' where id=$1",[reviewer])
      assert.equal((await call(randomUUID(),0,'create',draft(),reviewer)).ok,true)
      await db.query("update public.profile set staff_permissions='{\"finance\":true}' where id=$1",[reviewer])
      assert.equal((await call(randomUUID(),0,'create',draft(),reviewer)).code,'forbidden')
    })
  } finally { await db.close() }
})
