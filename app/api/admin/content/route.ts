import { threeedit } from '@/lib/threeedit'

export const runtime = 'nodejs'

const CONTENT_ENTITY = 'contentItem'

type ContentInput = {
  title?: unknown
  slug?: unknown
  kind?: unknown
  summary?: unknown
  body?: unknown
  status?: unknown
  destination?: unknown
  owner?: unknown
  brand?: unknown
}

function text(value: unknown, fallback = ''): string {
  return typeof value === 'string' && value.trim() ? value.trim() : fallback
}

function toRow(record: Record<string, unknown>) {
  return {
    id: String(record.id ?? ''),
    title: text(record.title, 'Untitled'),
    slug: text(record.slug),
    kind: text(record.kind, 'Content'),
    summary: text(record.summary),
    body: text(record.body),
    status: text(record.status, 'Draft'),
    destination: text(record.destination),
    owner: text(record.owner),
    brand: text(record.brand, 'SMACKGYM'),
    created: record.created_at ? new Date(String(record.created_at)).toISOString().slice(0, 10) : '',
  }
}

export async function GET() {
  try {
    const session = await threeedit.auth.getSession()
    if (!session || !threeedit.roles.isAdmin(session)) {
      return Response.json({ ok: false, error: 'Administrator access required.' }, { status: 403 })
    }

    const result = await threeedit.data.list(CONTENT_ENTITY, {
      orderBy: 'created_at',
      ascending: false,
      limit: 200,
    })
    if (!result.ok) {
      return Response.json({ ok: false, error: 'Content could not be loaded.' }, { status: 503 })
    }

    const items = (Array.isArray(result.data) ? result.data : [])
      .map((record) => toRow(record as Record<string, unknown>))
      .filter((row) => row.id)

    return Response.json({ ok: true, items })
  } catch {
    return Response.json({ ok: false, error: 'Content is temporarily unavailable.' }, { status: 503 })
  }
}

export async function POST(request: Request) {
  try {
    const session = await threeedit.auth.getSession()
    if (!session || !threeedit.roles.isAdmin(session)) {
      return Response.json({ ok: false, error: 'Administrator access required.' }, { status: 403 })
    }

    const payload = (await request.json().catch(() => ({}))) as ContentInput
    const title = text(payload.title)
    if (!title) {
      return Response.json({ ok: false, error: 'A title is required before saving content.' }, { status: 400 })
    }

    const result = await threeedit.data.create(CONTENT_ENTITY, {
      title,
      slug: text(payload.slug),
      kind: text(payload.kind, 'Content'),
      summary: text(payload.summary),
      body: text(payload.body),
      status: text(payload.status, 'Draft'),
      destination: text(payload.destination),
      owner: text(payload.owner, session.name || ''),
      brand: text(payload.brand, 'SMACKGYM'),
    })
    if (!result.ok) {
      return Response.json({ ok: false, error: result.error || 'Content could not be saved.' }, { status: 503 })
    }

    const record = (result.data && typeof result.data === 'object' ? result.data : {}) as Record<string, unknown>
    return Response.json({ ok: true, item: toRow(record) })
  } catch {
    return Response.json({ ok: false, error: 'Content could not be saved right now.' }, { status: 503 })
  }
}
