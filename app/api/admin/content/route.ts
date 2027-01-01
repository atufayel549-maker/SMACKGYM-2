import { threeeditServer } from '@/lib/threeeditServer'
import { adminAccess, answer, readInput } from '@/lib/command/server'
import { CONTENT_ENTITY, parseDraft, toContentRow } from '@/lib/command/content'
import { isRecordId } from '@/lib/command/access'

export const runtime = 'nodejs'

export async function GET(request: Request) {
  try {
    const access = await adminAccess(request)
    if (!access.ok) return answer(access.status, { ok: false, error: access.error })
    const query = new URL(request.url).searchParams
    const offset = Number(query.get('offset') || 0)
    if (!Number.isSafeInteger(offset) || offset < 0) return answer(400, { ok: false, error: 'Invalid page.' })
    const result = await threeeditServer.data.list(CONTENT_ENTITY, { orderBy: 'created_at', ascending: false, limit: 101, offset })
    if (!result.ok) return answer(503, { ok: false, error: 'Content could not be loaded. Check the content database connection.' })
    return answer(200, { ok: true, items: result.data.slice(0, 100).map(toContentRow), hasMore: result.data.length > 100 })
  } catch { return answer(503, { ok: false, error: 'Content is temporarily unavailable.' }) }
}

export async function POST(request: Request) {
  try {
    const access = await adminAccess(request)
    if (!access.ok) return answer(access.status, { ok: false, error: access.error })
    const input = await readInput(request)
    if (!input || typeof input.id !== 'string' || !isRecordId(input.id)) return answer(400, { ok: false, error: 'A valid draft identifier and JSON document are required.' })
    const parsed = parseDraft(input)
    if (!parsed.ok) return answer(422, { ok: false, error: parsed.error })
    const existing = await threeeditServer.data.list(CONTENT_ENTITY, { filter: { id: `eq.${input.id}` }, limit: 1 })
    if (!existing.ok) return answer(503, { ok: false, error: 'The draft could not be checked. Your text has been kept in the editor.' })
    if (existing.data.length) return answer(409, { ok: false, error: 'This draft already exists. Open it from the content list before saving changes.' })
    const saved = await threeeditServer.data.insert(CONTENT_ENTITY, { id: input.id, ...parsed.draft, status: 'Draft', owner: access.actor.name })
    if (!saved.ok) return answer(503, { ok: false, error: 'The draft save was not confirmed. Keep your text and refresh the list before retrying.' })
    const record = Array.isArray(saved.data) ? saved.data[0] : saved.data
    if (!record?.id) return answer(503, { ok: false, error: 'The database did not return a saved draft.' })
    return answer(201, { ok: true, item: toContentRow(record) })
  } catch { return answer(503, { ok: false, error: 'The draft save was not confirmed.' }) }
}
