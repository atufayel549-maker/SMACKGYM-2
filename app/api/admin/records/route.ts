import { threeedit } from '@/lib/threeedit'

export const runtime = 'nodejs'

const RECORD_ENTITY = 'adminRecord'

type RecordInput = {
  viewKey?: unknown
  title?: unknown
  subtitle?: unknown
  status?: unknown
  detail?: unknown
  mediaUrl?: unknown
}

function text(value: unknown, fallback = ''): string {
  return typeof value === 'string' && value.trim() ? value.trim() : fallback
}

function toRow(record: Record<string, unknown>) {
  return {
    id: String(record.id ?? ''),
    viewKey: text(record.view_key),
    title: text(record.title, 'Untitled'),
    subtitle: text(record.subtitle),
    status: text(record.status, 'Draft'),
    detail: text(record.detail),
    mediaUrl: text(record.media_url),
    created: record.created_at ? new Date(String(record.created_at)).toISOString().slice(0, 10) : '',
  }
}

export async function GET(request: Request) {
  try {
    const session = await threeedit.auth.getSession()
    if (!session || !threeedit.roles.isAdmin(session)) {
      return Response.json({ ok: false, error: 'Administrator access required.' }, { status: 403 })
    }

    const viewKey = new URL(request.url).searchParams.get('view') ?? ''
    const result = await threeedit.data.list(RECORD_ENTITY, {
      orderBy: 'created_at',
      ascending: false,
      limit: 200,
    })
    if (!result.ok) {
      return Response.json({ ok: false, error: 'Records could not be loaded.' }, { status: 503 })
    }

    const rows = (Array.isArray(result.data) ? result.data : [])
      .map((record) => toRow(record as Record<string, unknown>))
      .filter((row) => row.id && (!viewKey || row.viewKey === viewKey))

    return Response.json({ ok: true, records: rows })
  } catch {
    return Response.json({ ok: false, error: 'Records are temporarily unavailable.' }, { status: 503 })
  }
}

export async function POST(request: Request) {
  try {
    const session = await threeedit.auth.getSession()
    if (!session || !threeedit.roles.isAdmin(session)) {
      return Response.json({ ok: false, error: 'Administrator access required.' }, { status: 403 })
    }

    const payload = (await request.json().catch(() => ({}))) as RecordInput
    const title = text(payload.title)
    if (!title) {
      return Response.json({ ok: false, error: 'Give this record a name before saving.' }, { status: 400 })
    }

    const result = await threeedit.data.create(RECORD_ENTITY, {
      view_key: text(payload.viewKey),
      title,
      subtitle: text(payload.subtitle),
      status: text(payload.status, 'Draft'),
      detail: text(payload.detail),
      media_url: text(payload.mediaUrl),
    })
    if (!result.ok) {
      return Response.json({ ok: false, error: result.error || 'The record could not be saved.' }, { status: 503 })
    }

    const record = (result.data && typeof result.data === 'object' ? result.data : {}) as Record<string, unknown>
    return Response.json({ ok: true, record: toRow(record) })
  } catch {
    return Response.json({ ok: false, error: 'The record could not be saved right now.' }, { status: 503 })
  }
}
