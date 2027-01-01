import { threeeditServer } from '@/lib/threeeditServer'
import { adminAccess, answer, readInput } from '@/lib/command/server'
import { CONTENT_ENTITY, parseDraft, REVIEW_DEPENDENCY, toContentRow } from '@/lib/command/content'
import { isRecordId } from '@/lib/command/access'

export const runtime = 'nodejs'
type Context = { params: Promise<{ id: string }> }

export async function PATCH(request: Request, context: Context) {
  try {
    const access = await adminAccess(request)
    if (!access.ok) return answer(access.status, { ok: false, error: access.error })
    const { id } = await context.params
    const input = await readInput(request)
    if (!isRecordId(id) || !input) return answer(400, { ok: false, error: 'Invalid draft request.' })
    const parsed = parseDraft(input)
    if (!parsed.ok) return answer(422, { ok: false, error: parsed.error })
    if (typeof input.updatedAt !== 'string' || !Number.isFinite(Date.parse(input.updatedAt))) {
      return answer(409, { ok: false, error: 'Reload the draft before editing so its saved version can be checked.' })
    }
    const result = await threeeditServer.data.update(CONTENT_ENTITY, {
      id: `eq.${id}`, status: 'eq.Draft', updated_at: `eq.${input.updatedAt}`,
    }, { ...parsed.draft, updated_at: new Date().toISOString() })
    if (!result.ok) return answer(503, { ok: false, error: 'Your changes could not be confirmed. Your text remains in the editor.' })
    const record = Array.isArray(result.data) ? result.data[0] : result.data
    if (!record?.id) return answer(409, { ok: false, error: 'This record changed, is no longer a draft, or no longer exists. Keep your text and reload the saved version.' })
    return answer(200, { ok: true, item: toContentRow(record) })
  } catch { return answer(503, { ok: false, error: 'Your changes could not be confirmed.' }) }
}

export async function DELETE(request: Request) {
  try {
    const access = await adminAccess(request)
    if (!access.ok) return answer(access.status, { ok: false, error: access.error })
    return answer(409, { ok: false, error: `Permanent content deletion is disabled to preserve history. ${REVIEW_DEPENDENCY}` })
  } catch { return answer(503, { ok: false, error: 'The request could not be completed.' }) }
}
