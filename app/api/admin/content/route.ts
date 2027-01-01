import { threeeditServer } from '@/lib/threeeditServer'
import { adminAccess, answer } from '@/lib/command/server'
import { CONTENT_KINDS, CONTENT_STATUSES, toContentRow } from '@/lib/command/content'
import { contentCommand, workflowFailure } from '@/lib/command/content-server'

export const runtime = 'nodejs'

export async function GET(request: Request) {
  try {
    const access = await adminAccess(request, 'content')
    if (!access.ok) return answer(access.status, { ok: false, error: access.error })
    const query = new URL(request.url).searchParams
    const offset = Number(query.get('offset') || 0)
    const status = query.get('status') || '', kind = query.get('kind') || '', search = query.get('q') || ''
    if (!Number.isSafeInteger(offset) || offset < 0 || offset > 1000000 || search.length > 200
      || (status && !CONTENT_STATUSES.some(item => item === status)) || (kind && kind !== 'blogs' && !CONTENT_KINDS.some(item => item === kind))) return workflowFailure('invalid')
    const result = await threeeditServer.data.rpc({ functionName: 'smack_content_list', params: {
      p_actor: access.actor.id, p_offset: offset, p_status: status, p_kind: kind, p_query: search, p_live: query.get('live') === '1',
    } })
    if (!result.ok || !result.data?.ok) return workflowFailure(result.ok ? result.data?.code : null)
    return answer(200, { ...result.data, items: result.data.items.map(toContentRow) })
  } catch { return answer(503, { ok: false, error: 'Content is temporarily unavailable.' }) }
}

export function POST(request: Request) {
  return contentCommand(request, undefined, 'create')
}
