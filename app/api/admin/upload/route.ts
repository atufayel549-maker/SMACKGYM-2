import { adminAccess, answer } from '@/lib/command/server'

export const runtime = 'nodejs'

export async function POST(request: Request) {
  try {
    const access = await adminAccess(request)
    if (!access.ok) return answer(access.status, { ok: false, error: access.error })
    // The old endpoint made every uploaded object public without an asset/review record.
    // Re-enable only with a private media entity, object policies and processing pipeline.
    return answer(503, { ok: false, code: 'MEDIA_PIPELINE_UNAVAILABLE', error: 'Uploads are unavailable while private storage, asset records and security processing are connected. No file has been uploaded.' })
  } catch { return answer(503, { ok: false, error: 'Upload permissions could not be checked. No file has been uploaded.' }) }
}
