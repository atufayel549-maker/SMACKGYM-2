import { adminAccess, answer } from '@/lib/command/server'

export const runtime = 'nodejs'

async function preserveLegacyRecord(request: Request) {
  try {
    const access = await adminAccess(request)
    if (!access.ok) return answer(access.status, { ok: false, error: access.error })
    return answer(409, { ok: false, error: 'Legacy records are read only while domain-specific workflows and audit history are connected. No record was changed.' })
  } catch { return answer(503, { ok: false, error: 'The request could not be checked.' }) }
}
export const PATCH = preserveLegacyRecord
export const DELETE = preserveLegacyRecord
