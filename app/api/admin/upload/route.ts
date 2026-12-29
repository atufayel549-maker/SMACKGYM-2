import { threeedit } from '@/lib/threeedit'

export const runtime = 'nodejs'

const BUCKET = 'smack-media'
const MAX_BYTES = 104857600 // 100 MB, matches the bucket limit

function safeName(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]/g, '-').slice(-80) || 'file'
}

export async function POST(request: Request) {
  try {
    const session = await threeedit.auth.getSession()
    if (!session || !threeedit.roles.isAdmin(session)) {
      return Response.json({ ok: false, error: 'Administrator access required.' }, { status: 403 })
    }

    let form: FormData
    try {
      form = await request.formData()
    } catch {
      return Response.json({ ok: false, error: 'Send the file as multipart form data.' }, { status: 400 })
    }

    const file = form.get('file')
    if (!(file instanceof File)) {
      return Response.json({ ok: false, error: 'Choose an image or video file first.' }, { status: 400 })
    }
    if (file.size === 0) {
      return Response.json({ ok: false, error: 'That file is empty — pick another one.' }, { status: 400 })
    }
    if (file.size > MAX_BYTES) {
      return Response.json({ ok: false, error: 'That file is over the 100 MB limit.' }, { status: 400 })
    }

    const url = process.env.SUPABASE_URL?.replace(/\/+$/, '')
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY
    if (!url || !key) {
      return Response.json({ ok: false, error: 'File storage is not configured yet. Ask your developer to finish the setup.' }, { status: 503 })
    }

    const path = `${Date.now()}-${safeName(file.name)}`
    const uploadResponse = await fetch(`${url}/storage/v1/object/${BUCKET}/${path}`, {
      method: 'POST',
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        'Content-Type': file.type || 'application/octet-stream',
      },
      body: await file.arrayBuffer(),
      cache: 'no-store',
    })

    if (!uploadResponse.ok) {
      const detail = await uploadResponse.text().catch(() => '')
      let reason = 'The file could not be uploaded right now.'
      try {
        const parsed = JSON.parse(detail) as { message?: string; error?: string }
        if (parsed.message || parsed.error) reason = `Upload refused: ${parsed.message || parsed.error}`
      } catch {
        // keep the generic reason
      }
      return Response.json({ ok: false, error: reason }, { status: 502 })
    }

    const publicUrl = `${url}/storage/v1/object/public/${BUCKET}/${path}`
    return Response.json({ ok: true, url: publicUrl, fileName: file.name })
  } catch {
    return Response.json({ ok: false, error: 'The file could not be uploaded right now.' }, { status: 503 })
  }
}
