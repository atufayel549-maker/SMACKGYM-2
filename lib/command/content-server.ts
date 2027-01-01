import 'server-only'
import { threeeditServer } from '@/lib/threeeditServer'
import { adminAccess, answer, readInput } from './server'
import { isRecordId } from './access'
import { parseDraft, toContentRow } from './content'
import { CONTENT_ACTIONS, WORKFLOW_ERRORS, parseActionPayload, type ContentAction } from './workflow'

export function workflowFailure(code: unknown) {
  const error = typeof code === 'string' ? WORKFLOW_ERRORS[code] : undefined
  return answer(error?.status || 503, { ok: false, error: error?.message || 'The content workflow is unavailable. Your change has not been confirmed.' })
}

export async function contentCommand(request: Request, id?: string, operation?: 'create' | 'save') {
  try {
    const access = await adminAccess(request, 'content')
    if (!access.ok) return answer(access.status, { ok: false, error: access.error })
    const input = await readInput(request)
    if (!input) return workflowFailure('invalid')
    const contentId = id || input.id
    if (typeof contentId !== 'string' || !isRecordId(contentId) || typeof input.requestId !== 'string' || !isRecordId(input.requestId)
      || typeof input.expectedVersion !== 'number' || !Number.isSafeInteger(input.expectedVersion) || input.expectedVersion < 0) return workflowFailure('invalid')
    const action = operation || input.action
    let payload: Record<string, unknown>
    if (operation) {
      const parsed = parseDraft(input)
      if (!parsed.ok) return answer(422, { ok: false, error: parsed.error })
      payload = { ...parsed.draft }
    } else {
      if (!CONTENT_ACTIONS.some(item => item === action)) return workflowFailure('invalid')
      const parsed = parseActionPayload(action as ContentAction, input)
      if (!parsed) return answer(422, { ok: false, error: 'Complete the action notes, review checks and scheduling fields.' })
      payload = parsed
    }
    const result = await threeeditServer.data.rpc({ functionName: 'smack_content_command', params: {
      p_actor: access.actor.id, p_id: contentId, p_request: input.requestId, p_expected: input.expectedVersion, p_action: action, p_payload: payload,
    } })
    if (!result.ok || !result.data?.ok) return workflowFailure(result.ok ? result.data?.code : null)
    if (!result.data.item?.id) return workflowFailure(null)
    return answer(operation === 'create' ? 201 : 200, { ok: true, item: toContentRow(result.data.item) })
  } catch { return workflowFailure(null) }
}

export async function readContent(request: Request, id: string) {
  try {
    const access = await adminAccess(request, 'content')
    if (!access.ok) return answer(access.status, { ok: false, error: access.error })
    if (!isRecordId(id)) return workflowFailure('invalid')
    const revisionValue = new URL(request.url).searchParams.get('revision')
    const revision = revisionValue === null ? null : Number(revisionValue)
    if (revision !== null && (!Number.isSafeInteger(revision) || revision < 1)) return workflowFailure('invalid')
    const result = await threeeditServer.data.rpc({ functionName: 'smack_content_read', params: { p_actor: access.actor.id, p_id: id, p_revision: revision } })
    if (!result.ok || !result.data?.ok) return workflowFailure(result.ok ? result.data?.code : null)
    return answer(200, { ...result.data, actorId: access.actor.id, item: toContentRow(result.data.item), historical: result.data.historical ? toContentRow(result.data.historical) : null })
  } catch { return workflowFailure(null) }
}
