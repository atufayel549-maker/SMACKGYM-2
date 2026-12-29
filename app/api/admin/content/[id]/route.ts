import { threeedit } from '@/lib/threeedit'

export const runtime = 'nodejs'

const CONTENT_ENTITY = 'contentItem'

type UpdateInput = {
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

function text(value: unknown): string | null {
  return typeof value === 'string' && value.trim() ? value.trim() : null
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const session = await threeedit.auth.getSession()
    if (!session || !threeedit.roles.isAdmin(session)) {
      return Response.json({ ok: false, error: 'Administrator access required.' }, { status: 403 })
    }

    const { id } = await context.params
    const payload = (await request.json().catch(() => ({}))) as UpdateInput

    const patch: Record<string, unknown> = {}
    for (const key of ['title', 'slug', 'kind', 'summary', 'body', 'status', 'destination', 'owner', 'brand'] as const) {
      const value = text(payload[key])
      if (value !== null) patch[key] = value
    }
    if (!Object.keys(patch).length) {
      return Response.json({ ok: false, error: 'Nothing to update.' }, { status: 400 })
    }

    const result = await threeedit.data.update(CONTENT_ENTITY, id, patch)
    if (!result.ok) {
      return Response.json({ ok: false, error: result.error || 'Content could not be updated.' }, { status: 503 })
    }

    const record = (result.data && typeof result.data === 'object' ? result.data : {}) as Record<string, unknown>
    return Response.json({ ok: true, item: record })
  } catch {
    return Response.json({ ok: false, error: 'Content could not be updated right now.' }, { status: 503 })
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const session = await threeedit.auth.getSession()
    if (!session || !threeedit.roles.isAdmin(session)) {
      return Response.json({ ok: false, error: 'Administrator access required.' }, { status: 403 })
    }

    const { id } = await context.params
    const result = await threeedit.data.delete(CONTENT_ENTITY, id)
    if (!result.ok) {
      return Response.json({ ok: false, error: result.error || 'Content could not be removed.' }, { status: 503 })
    }

    return Response.json({ ok: true })
  } catch {
    return Response.json({ ok: false, error: 'Content could not be removed right now.' }, { status: 503 })
  }
}
