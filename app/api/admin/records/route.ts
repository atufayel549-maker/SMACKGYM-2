import { threeeditServer } from '@/lib/threeeditServer'
import { adminAccess, answer } from '@/lib/command/server'
import { COMMAND_MANIFEST } from '@/lib/command'

export const runtime = 'nodejs'

// Compatibility reader only. These notes are not domain records or executed actions.
export async function GET(request: Request) {
  try {
    const access = await adminAccess(request)
    if (!access.ok) return answer(access.status, { ok: false, error: access.error })
    const viewKey = new URL(request.url).searchParams.get('view') || ''
    if (!COMMAND_MANIFEST.views.some(view => view.key === viewKey)) return answer(400, { ok: false, error: 'Choose an existing workspace.' })
    const result = await threeeditServer.data.list('adminRecord', { filter: { view_key: `eq.${viewKey}` }, orderBy: 'created_at', ascending: false, limit: 201 })
    if (!result.ok) return answer(503, { ok: false, error: 'Legacy notes could not be loaded.' })
    return answer(200, { ok: true, hasMore: result.data.length > 200, records: result.data.slice(0, 200).map(row => ({
      id: row.id, title: row.title, subtitle: row.subtitle, status: row.status, detail: row.detail, created: row.created_at,
    })) })
  } catch { return answer(503, { ok: false, error: 'Legacy notes could not be loaded.' }) }
}

export async function POST(request: Request) {
  try {
    const access = await adminAccess(request)
    if (!access.ok) return answer(access.status, { ok: false, error: access.error })
    return answer(409, { ok: false, error: 'Generic record creation is retired. Use the dedicated workspace once its domain storage is connected. Existing notes have been preserved.' })
  } catch { return answer(503, { ok: false, error: 'The request could not be checked.' }) }
}
