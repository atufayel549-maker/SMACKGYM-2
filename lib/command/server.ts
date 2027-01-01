import 'server-only'
import { threeeditServer } from '@/lib/threeeditServer'
import { authorizeAdmin } from './access'

export function adminAccess(request: Request, department?: string) {
  return authorizeAdmin(request, {
    getUser: (token) => threeeditServer.auth.getUser(token),
    getProfile: (id) => threeeditServer.data.get('profile', id),
  }, department)
}

export function answer(status: number, body: Record<string, unknown>) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'private, no-store', Vary: 'Authorization' } })
}

export async function readInput(request: Request): Promise<Record<string, unknown> | null> {
  try {
    if (!request.headers.get('content-type')?.startsWith('application/json') || !request.body) return null
    const reader = request.body.getReader()
    const chunks: Uint8Array[] = []
    let size = 0
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      size += value.byteLength
      if (size > 150000) { await reader.cancel(); return null }
      chunks.push(value)
    }
    const input: unknown = JSON.parse(Buffer.concat(chunks).toString('utf8'))
    return input && typeof input === 'object' && !Array.isArray(input) ? input as Record<string, unknown> : null
  } catch { return null }
}
