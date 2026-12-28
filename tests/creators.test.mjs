import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import ts from 'typescript'
import { CREATOR_TYPES, calculateCommission, creatorPayload, emptyCreatorDraft, parseCreatorDraft, validateCreatorDraft } from '../lib/creators.ts'

const compiled = ts.transpileModule(readFileSync(new URL('../lib/creator-submission.ts', import.meta.url), 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
}).outputText.replace("'./creators'", JSON.stringify(new URL('../lib/creators.ts', import.meta.url).href))
const { submitCreatorApplication } = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString('base64')}`)

function validDraft(type = CREATOR_TYPES[0]) {
  return { ...emptyCreatorDraft(), type: type.id, name: ' Alex Example ', organisation: type.organisation ? 'Example Studio' : '', email: 'Alex@example.test', country: 'United Kingdom', platform: 'Website', profileUrl: 'https://example.test/alex', audience: type.audience ? '1,000–9,999' : '', interests: [type.interests[0]], adult: true, privacy: true }
}

function request(body = validDraft(), options = {}) {
  return new Request('https://smackgym.example/api/creator-applications', { method: 'POST', headers: { origin: 'https://smackgym.example', 'content-type': 'application/json', ...options.headers }, body: typeof body === 'string' ? body : JSON.stringify(body) })
}

test('commission illustration calculates monthly and annual amounts, including zero and decimals', () => {
  assert.deepEqual(calculateCommission(100, 10, 10), { monthly: 100, annual: 1200 })
  assert.deepEqual(calculateCommission(0, 19.99, 15), { monthly: 0, annual: 0 })
  assert.deepEqual(calculateCommission(3, 19.99, 12.5), { monthly: 7.5, annual: 90 })
  assert.deepEqual(calculateCommission(100, 10, 100), { monthly: 1000, annual: 12000 })
})

test('commission illustration rejects invalid and excessive values', () => {
  for (const input of [[-1, 10, 10], [0.5, 10, 10], [2, -10, 10], [2, 10, 101], [2, 10, -1], [NaN, 1, 1], [1, Infinity, 1], [1000001, 10, 10], [1, 10001, 10]]) assert.equal(calculateCommission(...input), null)
})

test('all six applications have relevant validation and preserve an explicit human-review boundary', () => {
  for (const type of CREATOR_TYPES) {
    const draft = validDraft(type)
    assert.deepEqual(validateCreatorDraft(draft), {})
    const payload = creatorPayload(draft)
    assert.equal(payload.full_name, 'Alex Example')
    assert.equal(payload.email, 'alex@example.test')
    assert.equal('status' in payload, false)
    assert.equal('commission' in payload, false)
    assert.equal('user_id' in payload, false)
    assert.equal('approved' in payload, false)
    assert.equal(payload.audience_size, type.audience ? draft.audience : null)
    if (type.organisation) assert.ok(validateCreatorDraft({ ...draft, organisation: '' }).organisation)
    if (type.audience) assert.ok(validateCreatorDraft({ ...draft, audience: '' }).audience)
    assert.ok(validateCreatorDraft({ ...draft, interests: ['Unrecognised interest'] }).interests)
  }
})

test('each application stage validates its own fields', () => {
  assert.deepEqual(Object.keys(validateCreatorDraft(emptyCreatorDraft(), 1)), ['type'])
  assert.deepEqual(Object.keys(validateCreatorDraft(emptyCreatorDraft(), 2)), ['name', 'email', 'country'])
  assert.ok(validateCreatorDraft({ ...validDraft(), adult: false }).adult)
  assert.ok(validateCreatorDraft({ ...validDraft(), privacy: false }).privacy)
  assert.ok(validateCreatorDraft({ ...validDraft(), additionalInfo: 'x'.repeat(2001) }).additionalInfo)
  for (const profileUrl of ['javascript:alert(1)', 'http://example.test', 'https://user:pass@example.test', 'https://localhost', '']) assert.ok(validateCreatorDraft({ ...validDraft(), profileUrl }).profileUrl)
})

test('runtime parsing rejects wrong types and strips forged review and commercial fields', () => {
  assert.equal(parseCreatorDraft(null), null)
  assert.equal(parseCreatorDraft({ ...validDraft(), name: 3 }), null)
  assert.equal(parseCreatorDraft({ ...validDraft(), interests: 'Referral partnerships' }), null)
  const draft = parseCreatorDraft({ ...validDraft(), approved: true, commission: 9999, adult: 'true' })
  assert.equal(draft.adult, false)
  assert.equal('approved' in draft, false)
  assert.equal('commission' in draft, false)
})

test('server refuses cross-origin, malformed, oversized and automated requests without saving', async () => {
  let writes = 0
  const deps = { live: true, save: async () => { writes++; return { ok: true } } }
  assert.equal((await submitCreatorApplication(request(validDraft(), { headers: { origin: 'https://elsewhere.test' } }), deps)).status, 403)
  assert.equal((await submitCreatorApplication(request(validDraft(), { headers: { 'content-type': 'text/plain' } }), deps)).status, 415)
  assert.equal((await submitCreatorApplication(request('{'), deps)).status, 400)
  assert.equal((await submitCreatorApplication(request('x'.repeat(16001)), deps)).status, 413)
  assert.equal((await submitCreatorApplication(request({ ...validDraft(), website: 'spam' }), deps)).status, 400)
  assert.equal((await submitCreatorApplication(request({ ...validDraft(), adult: false }), deps)).status, 422)
  assert.equal(writes, 0)
})

test('preview or disconnected backend cannot return a successful application confirmation', async () => {
  let writes = 0
  const response = await submitCreatorApplication(request(), { live: false, save: async () => { writes++; return { ok: true } } })
  assert.equal(response.status, 503)
  assert.equal((await response.json()).ok, false)
  assert.equal(writes, 0)
})

test('server confirms only acknowledged writes and does not expose provider errors', async () => {
  let saved
  const response = await submitCreatorApplication(request({ ...validDraft(), status: 'approved', commission: 100 }), { live: true, save: async (payload) => { saved = payload; return { ok: true } } })
  assert.equal(response.status, 201)
  assert.deepEqual(await response.json(), { ok: true })
  assert.equal(saved.email, 'alex@example.test')
  assert.equal(saved.status, undefined)
  assert.equal(saved.commission, undefined)
  const failed = await submitCreatorApplication(request(), { live: true, save: async () => ({ ok: false }) })
  assert.equal(failed.status, 503)
  const thrown = await submitCreatorApplication(request(), { live: true, save: async () => { throw new Error('internal-provider-detail') } })
  assert.equal(thrown.status, 503)
  assert.equal((await thrown.text()).includes('internal-provider-detail'), false)
})
