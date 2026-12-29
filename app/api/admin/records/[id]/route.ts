import { threeedit } from '@/lib/threeedit'

export const runtime = 'nodejs'

const RECORD_ENTITY = 'adminRecord'

type UpdateInput = {
  title?: unknown
  subtitle?: unknown
  status?: unknown
  detail?: unknown
  mediaUrl?: unknown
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
    if (text(payload.title) !== null) patch.title = text(payload.title)
    if (text(payload.subtitle) !== null) patch.subtitle = text(payload.subtitle)
    if (text(payload.status) !== null) patch.status = text(payload.status)
    if (text(payload.detail) !== null) patch.detail = text(payload.detail)
    if (typeof payload.mediaUrl === 'string') patch.media_url = payload.mediaUrl.trim() || null
    if (!Object.keys(patch).length) {
      return Response.json({ ok: false, error: 'Nothing to update.' }, { status: 400 })
    }

    const result = await threeedit.data.update(RECORD_ENTITY, id, patch)
    if (!result.ok) {
      return Response.json({ ok: false, error: result.error || 'The record could not be updated.' }, { status: 503 })
    }

    return Response.json({ ok: true })
  } catch {
    return Response.json({ ok: false, error: 'The record could not be updated right now.' }, { status: 503 })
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
    const result = await threeedit.data.delete(RECORD_ENTITY, id)
    if (!result.ok) {
      return Response.json({ ok: false, error: result.error || 'The record could not be removed.' }, { status: 503 })
    }

    return Response.json({ ok: true })
  } catch {
    return Response.json({ ok: false, error: 'The record could not be removed right now.' }, { status: 503 })
  }
}
