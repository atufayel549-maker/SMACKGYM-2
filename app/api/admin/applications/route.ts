import { threeeditServer } from '@/lib/threeeditServer'
import { adminAccess, answer } from '@/lib/command/server'
import { APPLICATION_ENTITY } from '@/lib/creators'

export const runtime = 'nodejs'

export async function GET(request: Request) {
  try {
    const access = await adminAccess(request)
    if (!access.ok) return answer(access.status, { ok: false, error: access.error })
    const result = await threeeditServer.data.list(APPLICATION_ENTITY, { orderBy: 'created_at', ascending: false, limit: 201 })
    if (!result.ok) return answer(503, { ok: false, error: 'Applications could not be loaded. An unavailable source is not an empty queue.' })
    return answer(200, { ok: true, hasMore: result.data.length > 200, applications: result.data.slice(0, 200).map(row => ({
      id: String(row.id), name: String(row.full_name || ''), type: String(row.partnership_type || ''),
      organisation: String(row.organisation || ''), email: String(row.email || ''), country: String(row.country || ''),
      platform: String(row.primary_platform || ''), audience: String(row.audience_size || ''), interests: String(row.interests || ''),
      created: String(row.created_at || '').slice(0, 10),
    })) })
  } catch { return answer(503, { ok: false, error: 'Applications could not be loaded.' }) }
}
