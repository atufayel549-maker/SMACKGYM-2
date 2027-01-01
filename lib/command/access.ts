export interface AdminActor { id: string; name: string; role: 'admin' }
type Lookup = { ok: boolean; data?: unknown }
export interface AccessDependencies {
  getUser: (token: string) => Promise<Lookup>
  getProfile: (id: string) => Promise<Lookup>
}
export type AccessResult = { ok: true; actor: AdminActor } | { ok: false; status: number; error: string }
export const isRecordId = (id: string) => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)

function record(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : null
}

// Provider identity and the current profile are authoritative; never trust a client role.
export async function authorizeAdmin(request: Request, dependencies: AccessDependencies, department?: string): Promise<AccessResult> {
  try {
    const origin = request.headers.get('origin')
    if (origin && origin !== new URL(request.url).origin) return { ok: false, status: 403, error: 'Use the administrator workspace to make this request.' }
    const header = request.headers.get('authorization') || ''
    if (!/^Bearer \S{1,8192}$/i.test(header)) return { ok: false, status: 401, error: 'Sign in to continue.' }
    const verified = await dependencies.getUser(header.slice(7))
    const user = verified.ok ? record(verified.data) : null
    if (!user || typeof user.id !== 'string' || !isRecordId(user.id)) return { ok: false, status: 401, error: 'Your session could not be verified. Sign in again.' }
    const result = await dependencies.getProfile(user.id)
    if (!result.ok) return { ok: false, status: 503, error: 'Permissions could not be checked. Please try again.' }
    const profile = record(result.data)
    if (!profile || profile.id !== user.id || profile.role !== 'admin' || (profile.status != null && profile.status !== '' && profile.status !== 'active')) {
      return { ok: false, status: 403, error: 'An active administrator account is required.' }
    }
    if (department && profile.staff_permissions != null) {
      const permissions = record(profile.staff_permissions)
      if (!permissions || (Object.keys(permissions).length > 0 && permissions[department] !== true)) {
        return { ok: false, status: 403, error: 'Your account does not have access to this department.' }
      }
    }
    return { ok: true, actor: { id: user.id, name: typeof profile.name === 'string' ? profile.name : 'Administrator', role: 'admin' } }
  } catch {
    return { ok: false, status: 503, error: 'Permissions could not be checked. Please try again.' }
  }
}
