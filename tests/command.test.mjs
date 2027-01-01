import assert from 'node:assert/strict'
import test from 'node:test'
import { authorizeAdmin, isRecordId } from '../lib/command/access.ts'
import { EMPTY_DRAFT, isLiveContentRoute, parseDraft, toContentRow } from '../lib/command/content.ts'

const userId = '12345678-1234-4234-8234-123456789abc'
const otherId = '87654321-1234-4234-8234-123456789abc'
const request = (headers = {}) => new Request('https://smackgym.example/api/admin/content', {
  headers: { authorization: 'Bearer test-session', ...headers },
})
const dependencies = (profile = {}) => ({
  getUser: async () => ({ ok: true, data: { id: userId } }),
  getProfile: async () => ({ ok: true, data: { id: userId, role: 'admin', status: 'active', name: 'Admin', ...profile } }),
})
const draft = (changes = {}) => ({ ...EMPTY_DRAFT, title: 'Recovery guide', ...changes })

test('administrator access requires a provider identity and the matching authoritative profile', async () => {
  const calls = []
  const result = await authorizeAdmin(request(), {
    getUser: async token => { calls.push(['identity', token]); return { ok: true, data: { id: userId, role: 'customer' } } },
    getProfile: async id => { calls.push(['profile', id]); return { ok: true, data: { id, role: 'admin', status: 'active', name: 'Admin' } } },
  })
  assert.deepEqual(calls, [['identity', 'test-session'], ['profile', userId]])
  assert.deepEqual(result, { ok: true, actor: { id: userId, name: 'Admin', role: 'admin' } })
})

test('missing or malformed authentication is denied before provider access', async () => {
  for (const authorization of ['', 'Basic test', 'Bearer ', 'Bearer two words', `Bearer ${'x'.repeat(8193)}`]) {
    let calls = 0
    const result = await authorizeAdmin(request({ authorization }), {
      getUser: async () => { calls++; throw new Error('must not run') },
      getProfile: async () => { calls++; throw new Error('must not run') },
    })
    assert.equal(result.status, 401)
    assert.equal(calls, 0)
  }
})

test('cross-origin administrator requests are denied before looking up identity', async () => {
  let called = false
  const result = await authorizeAdmin(request({ origin: 'https://unrelated.example' }), {
    ...dependencies(), getUser: async () => { called = true; return { ok: false } },
  })
  assert.equal(result.status, 403)
  assert.equal(called, false)
  assert.equal((await authorizeAdmin(request({ origin: 'https://smackgym.example' }), dependencies())).ok, true)
})

test('unverified and malformed provider identities cannot reach the profile lookup', async () => {
  for (const identity of [{ ok: false }, { ok: true, data: null }, { ok: true, data: [] }, { ok: true, data: { id: 'invalid', role: 'admin' } }]) {
    let called = false
    const result = await authorizeAdmin(request(), {
      getUser: async () => identity,
      getProfile: async () => { called = true; return { ok: true } },
    })
    assert.equal(result.status, 401)
    assert.equal(called, false)
  }
})

test('customer roles, suspended accounts and mismatched profiles cannot access admin data', async () => {
  for (const profile of [{ role: 'customer' }, { role: 'owner' }, { status: 'suspended' }, { status: 'disabled' }, { id: otherId }]) {
    assert.equal((await authorizeAdmin(request(), dependencies(profile))).status, 403)
  }
  assert.equal((await authorizeAdmin(request(), { ...dependencies(), getProfile: async () => ({ ok: true, data: null }) })).status, 403)
})

test('permission outages fail closed without leaking provider details', async () => {
  const cases = [
    { ...dependencies(), getProfile: async () => ({ ok: false }) },
    { ...dependencies(), getUser: async () => { throw new Error('private provider detail') } },
    { ...dependencies(), getProfile: async () => { throw new Error('private provider detail') } },
  ]
  for (const deps of cases) {
    const result = await authorizeAdmin(request(), deps)
    assert.equal(result.ok, false)
    assert.equal(result.status, 503)
    assert.equal(JSON.stringify(result).includes('private provider detail'), false)
  }
})

test('record identifiers reject filter expressions, paths and malformed UUIDs', () => {
  assert.equal(isRecordId(userId), true)
  for (const id of ['', '../profile', `eq.${userId}`, `${userId},${otherId}`, `${userId}x`]) assert.equal(isRecordId(id), false)
})

test('draft validation strips forged ownership and creates a stable readable slug', () => {
  const result = parseDraft(draft({ title: '  Récupération & Recovery  ', owner: 'Forged', user_id: otherId, approved: true }))
  assert.equal(result.ok, true)
  assert.equal(result.draft.title, 'Récupération & Recovery')
  assert.equal(result.draft.slug, 'recuperation-recovery')
  assert.equal('owner' in result.draft, false)
  assert.equal('user_id' in result.draft, false)
  assert.equal('approved' in result.draft, false)
})

test('draft writes cannot bypass review by supplying an operational status', () => {
  for (const status of ['Published', 'Approved', 'Scheduled', 'In review', 'Archived']) {
    assert.equal(parseDraft(draft({ status })).ok, false)
  }
  assert.equal(parseDraft(draft({ status: 'Draft' })).ok, true)
})

test('drafts reject oversized fields, invalid formats and missing required content', () => {
  for (const changes of [
    { title: '' }, { title: ' ' }, { title: 'x'.repeat(201) }, { body: 'x'.repeat(100001) },
    { summary: 'x'.repeat(1001) }, { kind: 'Unsupported' }, { title: 3 },
    { slug: 'bad slug' }, { slug: '../unsafe' }, { brand: '' }, { destination: '' },
  ]) assert.equal(parseDraft(draft(changes)).ok, false)
})

test('content route selection includes overview and queue without misrouting media or exercises', () => {
  for (const route of ['/admin/content', '/admin/content/content-queue', '/admin/content/create-content', '/admin/content/blogs', '/admin/content/publish']) {
    assert.equal(isLiveContentRoute(route), true)
  }
  for (const route of ['/admin/content/calendar', '/admin/content/media-library', '/admin/content/exercise-library', '/admin/finance/revenue']) {
    assert.equal(isLiveContentRoute(route), false)
  }
})

test('content responses use a field allowlist and tolerate missing legacy values', () => {
  const result = toContentRow({ id: userId, title: 'Legacy document', internal_metadata: 'private', body: null })
  assert.equal(result.id, userId)
  assert.equal(result.body, '')
  assert.equal(result.status, 'Draft')
  assert.equal('internal_metadata' in result, false)
})
