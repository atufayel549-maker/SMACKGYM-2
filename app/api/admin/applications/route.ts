import { threeedit } from '@/lib/threeedit'
import { APPLICATION_ENTITY } from '@/lib/creators'

export const runtime = 'nodejs'

export async function GET() {
  try {
    const session = await threeedit.auth.getSession()
    if (!session || !threeedit.roles.isAdmin(session)) {
      return Response.json({ ok: false, error: 'Administrator access required.' }, { status: 403 })
    }

    const live = Boolean(threeedit.config.entityMap[APPLICATION_ENTITY])
    if (!live) {
      return Response.json({ ok: true, applications: [] })
    }

    const result = await threeedit.data.list(APPLICATION_ENTITY, {
      orderBy: 'created_at',
      ascending: false,
      limit: 200,
    })
    if (!result.ok) {
      return Response.json({ ok: false, error: 'Applications could not be loaded.' }, { status: 503 })
    }

    const rows = (Array.isArray(result.data) ? result.data : []).map((record) => {
      const row = record as Record<string, unknown>
      return {
        id: String(row.id ?? ''),
        name: String(row.full_name || 'Unknown applicant'),
        type: String(row.partnership_type || 'Creator'),
        organisation: String(row.organisation || ''),
        email: String(row.email || ''),
        country: String(row.country || ''),
        platform: String(row.primary_platform || ''),
        audience: String(row.audience_size || ''),
        interests: String(row.interests || ''),
        created: row.created_at ? new Date(String(row.created_at)).toISOString().slice(0, 10) : '',
      }
    })

    return Response.json({ ok: true, applications: rows })
  } catch {
    return Response.json({ ok: false, error: 'Applications are temporarily unavailable.' }, { status: 503 })
  }
}
