import { threeedit } from '@/lib/threeedit'
import { threeeditServer } from '@/lib/threeeditServer'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  try {
    const verified = await threeedit.schedule.verifyRequest(request, {
      jobName: 'content_publications', route: '/api/internal/scheduled/content-publications',
    })
    if (!verified.ok) return Response.json({ ok: false, error: 'Unauthorized scheduled request.' }, { status: 401 })
    const result = await threeeditServer.data.rpc({ functionName: 'smack_content_run_due' })
    if (!result.ok || result.data?.ok !== true) return Response.json({ ok: false, error: 'Publication processing was not confirmed.' }, { status: 503 })
    return Response.json({ ok: true, completed: result.data.completed, failed: result.data.failed }, { headers: { 'Cache-Control': 'no-store' } })
  } catch { return Response.json({ ok: false, error: 'Publication processing is unavailable.' }, { status: 503 }) }
}
