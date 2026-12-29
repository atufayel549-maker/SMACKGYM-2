import { threeedit } from '@/lib/threeedit'
import { threeeditServer } from '@/lib/threeeditServer'

export const runtime = 'nodejs'

type ContentRow = {
  id: string
  title: string
  slug: string
  kind: string
  summary: string
  body: string
  status: string
  destination: string
  brand: string
  mediaUrl: string
  created: string
}

function text(value: unknown, fallback = ''): string {
  return typeof value === 'string' && value.trim() ? value.trim() : fallback
}

export async function GET(request: Request) {
  try {
    const view = new URL(request.url).searchParams.get('view') ?? ''
    const result = await threeeditServer.data.list('contentitem', {
      orderBy: 'created_at',
      ascending: false,
      limit: 100,
    })
    if (!result.ok) {
      return Response.json({ ok: false, error: 'Content could not be loaded.' }, { status: 503 })
    }

    const items = (Array.isArray(result.data) ? result.data : [])
      .map((record) => {
        const row = record as Record<string, unknown>
        return {
          id: String(row.id ?? ''),
          title: text(row.title, 'Untitled'),
          slug: text(row.slug),
          kind: text(row.kind, 'Blog'),
          summary: text(row.summary),
          body: text(row.body),
          status: text(row.status),
          destination: text(row.destination),
          brand: text(row.brand, 'SMACKGYM'),
          mediaUrl: text(row.media_url),
          created: row.created_at ? new Date(String(row.created_at)).toISOString().slice(0, 10) : '',
        } satisfies ContentRow
      })
      .filter((row) => row.id && row.status === 'Published')
      .filter((row) => !view || row.destination.toLowerCase().includes(view.toLowerCase()) || row.kind.toLowerCase() === view.toLowerCase())

    return Response.json({ ok: true, items })
  } catch {
    return Response.json({ ok: false, error: 'Content is temporarily unavailable.' }, { status: 503 })
  }
}
