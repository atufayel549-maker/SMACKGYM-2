// 3Edit Runtime — Supabase adapter — v5K.3B
// Platform-managed. Do not edit — baked at publish time from your backend manifest.
// Auth: real GoTrue REST (login, register, logout, getSession, refresh).
// Data: PostgREST CRUD via public anon key + Bearer session token.

/* eslint-disable @typescript-eslint/no-explicit-any */
// ─── Types ────────────────────────────────────────────────────────────────────

export type ThreeEditSession = {
  userId: string; email: string; name: string; role: string; accessToken: string
}
export type AuthResult =
  | { ok: true; session: ThreeEditSession; needsEmailConfirmation?: false }
  /** The account WAS created; there is no session yet because the store confirms email addresses. */
  | { ok: true; session: null; needsEmailConfirmation: true }
  | { ok: false; error: string }
export type RuntimeDataNotice = { type: 'verified_empty_read'; message: string }
/** `total` is present ONLY on a list that asked for it with `withCount: true`. Optional, so every
 *  existing consumer's type and result shape are unchanged. */
export type DataResult = { ok: true; data: unknown; notice?: RuntimeDataNotice; total?: number } | { ok: false; error: string; notice?: RuntimeDataNotice }
export type AdjustOptions = { field: string; delta: number; minimum?: number; idempotencyKey: string }
export type AdjustResult = { ok: true; data: unknown } | { ok: false; error: string; code?: string; data?: unknown }
export type ActionResult = { ok: true; data?: unknown } | { ok: false; error: string; code?: string }
export type ProfileStatus = 'active' | 'inactive'
export type StorageResult = { ok: true; data: unknown } | { ok: false; error: string }
export type SecretResult = { ok: true; secrets: Record<string, string> } | { ok: false; error: string }
export type BackgroundQueryOptions = {
  columns?: string[]
  filters?: Array<{ column: string; op: 'eq' | 'neq' | 'lt' | 'lte' | 'gt' | 'gte' | 'is_null' | 'not_null'; value?: string | number | boolean | null }>
  limit?: number
  orderBy?: string
  direction?: 'asc' | 'desc'
}
export type BackgroundQueryResult =
  | { ok: true; data: { rows: Record<string, unknown>[]; rowCount: number; limit: number } }
  | { ok: false; error: string; code?: string }
export type BackgroundWriteOptions = {
  action?: 'insert' | 'update'
  data: Record<string, string | number | boolean | null> | Array<Record<string, string | number | boolean | null>>
  filters?: Array<{ column: string; op: 'eq' | 'neq' | 'lt' | 'lte' | 'gt' | 'gte' | 'is_null' | 'not_null'; value?: string | number | boolean | null }>
}
export type BackgroundWriteResult =
  | { ok: true; data: { rowsAffected: number } }
  | { ok: false; error: string; code?: string }
export type ScheduleVerifyResult =
  | { ok: true; projectId: string; jobId: string; jobName: string; runId: string; route: string }
  | { ok: false; error: string }
export type ListOptions = {
  userId?: boolean; filter?: Record<string, unknown>
  /** Bounded IN filter: { column: [v1, v2] } -> column=in.("v1","v2"). Validated, fail-closed. */
  filterIn?: Record<string, Array<string | number>>
  limit?: number; orderBy?: string; ascending?: boolean
  /**
   * Skip this many rows before the first returned row — with `limit`, this is one page.
   * ALWAYS pass `orderBy` alongside it: without a deterministic sort the database may return rows
   * in any order, so pages would duplicate and skip rows.
   */
  offset?: number
  /** Ask for the true number of matching rows. Adds `total` to the result; nothing else changes. */
  withCount?: boolean
  /**
   * Numeric range filtering: `{ price: { gte: 10, lte: 50 } }` -> `price=gte.10&price=lte.50`.
   * Both bounds are inclusive, and a range with both is an AND.
   *
   * NUMBERS ONLY, and only meaningful on a NUMERIC column. PostgREST compares using the column's
   * own type, so on a text column this is a lexicographic comparison where "9" > "10" — silently
   * wrong rather than an error. Do not reach for this on a text column (product `stock`, for
   * example) without migrating the column to a numeric type first.
   *
   * Validated fail-closed like filterIn: an unsafe column name, a range with neither bound, or a
   * non-finite value returns an error instead of degrading into an unfiltered read.
   */
  filterRange?: Record<string, { gte?: number; lte?: number }>
  expectRowsReason?: string
}
export type GetOptions = Pick<ListOptions, 'expectRowsReason'>
export type RuntimeReadQueryShape = {
  hasFilter: boolean
  ownerScoped: boolean
  broadRead: boolean
}
export type RuntimeAccessSignal = {
  type: '3edit:runtime-error'
  signal: 'rls_access' | 'auth_session'
  accessSignal: 'rls_access' | 'unexpected_empty_authenticated_read' | 'auth_session_expired'
  entity: string
  operation: 'list' | 'get' | 'create' | 'update' | 'delete'
  error: string
  message: string
  authenticated: boolean
  expectRowsReason?: string
  query?: RuntimeReadQueryShape
  access?: { hasAdminRead?: boolean; hasOwnerRead?: boolean; publicRead?: boolean; registryVerified?: boolean }
}
export type StorageResource = {
  bucketName: string; pathPrefix: string; accessClass: string; public: boolean
  allowedMimeTypes?: string[]; maxBytes?: number
}
export type StorageUploadOptions = {
  fileName?: string; contentType?: string; upsert?: boolean; metadata?: Record<string, unknown>
}
export type StorageListOptions = {
  limit?: number; offset?: number; sortBy?: { column: string; order?: 'asc' | 'desc' }
}

// ─── Baked config ─────────────────────────────────────────────────────────────

// Typed as string: a filled-in value must never narrow to a literal type (with an owner email,
// `_ADMIN !== ''` was a "no overlap" type error and the site's build failed).
const _URL: string = 'https://gptvcpgommgcbukcried.supabase.co'
const _KEY: string = 'sb_publishable_QhpAXkDAoTDgM-tX052VhA_Gjl7mFgJ'
const _PROJECT_ID: string = 'proj_1798218493333'
const _ADMIN: string = ''
const _ENTITY_MAP: Record<string, string> = {
    "adminRecord": "admin_records",
    "contentitem": "contentitems",
    "creatorapplication": "creatorapplications",
    "creatorreview": "creatorreviews",
    "profile": "profile"
  }
const _ENTITY_ACCESS: Record<string, { hasAdminRead?: boolean; hasOwnerRead?: boolean; publicRead?: boolean; registryVerified?: boolean }> = {
    "adminRecord": {
      "hasAdminRead": true,
      "hasOwnerRead": false,
      "publicRead": false,
      "registryVerified": true
    },
    "contentitem": {
      "hasAdminRead": true,
      "hasOwnerRead": false,
      "publicRead": false,
      "registryVerified": true
    },
    "creatorapplication": {
      "hasAdminRead": true,
      "hasOwnerRead": false,
      "publicRead": false,
      "registryVerified": true
    },
    "creatorreview": {
      "hasAdminRead": true,
      "hasOwnerRead": false,
      "publicRead": false,
      "registryVerified": true
    },
    "profile": {
      "hasAdminRead": true,
      "registryVerified": true
    }
  }
const _STORAGE_RESOURCES: Record<string, StorageResource> = {}
/** Entity names whose tables have a user_id column. Runtime auto-injects on create. */
const _USER_ENTITIES = new Set<string>(["adminRecord","creatorapplication","creatorreview"])
// IN-filter safety bounds. A request exceeding these is rejected, never silently widened.
const _IN_COLUMN_RE = /^[a-zA-Z_][a-zA-Z0-9_]*$/
const _IN_MAX_VALUES = 200
const _IN_MAX_VALUE_LENGTH = 200
const _PROTECTED_PROFILE_FIELDS = new Set<string>(['role', 'status'])

// ─── Session storage ──────────────────────────────────────────────────────────

const _NS = '3edit:' + (_PROJECT_ID || 'unscoped') + ':live:'
const _SK = _NS + 'auth_session'
/** Internal stored session — includes refresh token and expiry for GoTrue renewal. */
type _Stored = {
  accessToken: string; refreshToken: string; expiresAt: number
  userId: string; email: string; name: string; role: string
}

function _ls(): Storage | null {
  return typeof window !== 'undefined' ? window.localStorage : null
}
function _readStored(): _Stored | null {
  try { const r = _ls()?.getItem(_SK); return r ? (JSON.parse(r) as _Stored) : null } catch { return null }
}
function _writeStored(s: _Stored | null): void {
  try { s ? _ls()?.setItem(_SK, JSON.stringify(s)) : _ls()?.removeItem(_SK) } catch {}
}
function _commit(s: _Stored): _Stored { _writeStored(s); return s }
function _projectRoleFromUser(u: Record<string, unknown>): string | null {
  const meta = ((u.app_metadata ?? {}) as Record<string, unknown>)
  const projectRoles = ((meta.threeedit_project_roles ?? {}) as Record<string, unknown>)
  const projectRole = _PROJECT_ID ? projectRoles[_PROJECT_ID] : undefined
  return projectRole === 'admin' || projectRole === 'customer' || projectRole === 'owner' || projectRole === 'staff'
    ? projectRole
    : null
}
function _hasProjectMembership(u: Record<string, unknown>, email: string): boolean {
  if (_ADMIN !== '' && email === _ADMIN) return true
  if (_projectRoleFromUser(u)) return true
  const userMeta = ((u.user_metadata ?? {}) as Record<string, unknown>)
  const memberships = ((userMeta.threeedit_project_memberships ?? {}) as Record<string, unknown>)
  return _PROJECT_ID ? memberships[_PROJECT_ID] === true : false
}
function _roleFromUser(u: Record<string, unknown>, _email: string, fallback: string): string {
  const projectRole = _projectRoleFromUser(u)
  if (projectRole) return projectRole
  return fallback
}
function _membershipMetadata(u?: Record<string, unknown>, name?: string): Record<string, unknown> {
  const existing = ((u?.user_metadata ?? {}) as Record<string, unknown>)
  const memberships = ((existing.threeedit_project_memberships ?? {}) as Record<string, unknown>)
  return {
    ...existing,
    ...(name ? { name } : {}),
    threeedit_project_memberships: { ...memberships, [_PROJECT_ID]: true },
  }
}
/** Map internal storage to the public ThreeEditSession shape. */
function _toSession(s: _Stored | null): ThreeEditSession | null {
  return s ? { userId: s.userId, email: s.email, name: s.name, role: s.role, accessToken: s.accessToken } : null
}
function _resolveTable(entity: string): string {
  // Exact match first, then try toggling trailing 's' (singular↔plural mismatch tolerance).
  // Preview uses localStorage and never calls this — only the live Supabase adapter does.
  const t = _ENTITY_MAP[entity]
    ?? _ENTITY_MAP[entity.endsWith('s') ? entity.slice(0, -1) : entity + 's']
  if (!t) throw new Error(`[3edit] Unknown entity: '${entity}'. Available: ${Object.keys(_ENTITY_MAP).join(', ')}`)
  return t
}
function _isProfileEntity(entity: string): boolean {
  const t = _ENTITY_MAP[entity]
    ?? _ENTITY_MAP[entity.endsWith('s') ? entity.slice(0, -1) : entity + 's']
  const normalized = entity.toLowerCase()
  return normalized === 'profile' || normalized === 'profiles' || t?.toLowerCase().endsWith('_profile') === true || t?.toLowerCase().endsWith('_profiles') === true
}
function _protectedProfileFields(payload: Record<string, unknown>): string[] {
  return Object.keys(payload).filter((field) => _PROTECTED_PROFILE_FIELDS.has(field.toLowerCase()))
}
function _rejectProtectedProfileWrite(entity: string, payload: Record<string, unknown>, operation: 'create' | 'update'): DataResult | null {
  if (!_isProfileEntity(entity)) return null
  const fields = _protectedProfileFields(payload)
  if (fields.length === 0) return null
  return {
    ok: false,
    error: `Profile role/status are protected fields and cannot be set through threeedit.data.${operation}. Use the verified admin role/status path instead.`,
  }
}
function _resolveEntityAccess(entity: string): { hasAdminRead?: boolean; hasOwnerRead?: boolean; publicRead?: boolean; registryVerified?: boolean } {
  return _ENTITY_ACCESS[entity]
    ?? _ENTITY_ACCESS[entity.endsWith('s') ? entity.slice(0, -1) : entity + 's']
    ?? {}
}
function _isRegistryVerifiedEntity(entity: string): boolean {
  return _resolveEntityAccess(entity).registryVerified === true
}
function _resolveStorageResource(resource: string): StorageResource {
  const r = _STORAGE_RESOURCES[resource]
  if (!r) throw new Error(`[3edit] Unknown storage resource: '${resource}'. Available: ${Object.keys(_STORAGE_RESOURCES).join(', ')}`)
  return r
}
function _headers(token?: string): Record<string, string> {
  return { apikey: _KEY, Authorization: `Bearer ${token || _KEY}`, 'Content-Type': 'application/json', Prefer: 'return=representation' }
}
/**
 * Headers for a READ. Identical to _headers() unless the caller asked for a count.
 *
 * _headers() is deliberately NOT modified: it is shared with create/update/delete, so adding
 * count=exact there would change every write request on every store. Merging it per request keeps
 * this opt-in and keeps writes byte-identical.
 */
function _readHeaders(token: string | undefined, opts: ListOptions): Record<string, string> {
  const h = _headers(token)
  if (opts.withCount) h.Prefer = `${h.Prefer},count=exact`
  return h
}
/**
 * The total from PostgREST's Content-Range ("0-23/250" -> 250). Falls back to the number of rows
 * returned when the header is missing or unparseable — a browser that cannot read the header
 * (CORS) must still get a usable number rather than undefined.
 */
function _totalFromRange(response: Response, rows: unknown): number {
  const total = Number((response.headers.get('content-range') || '').split('/')[1])
  return Number.isFinite(total) ? total : (Array.isArray(rows) ? rows.length : 0)
}
function _storageHeaders(token?: string, contentType?: string): Record<string, string> {
  const h: Record<string, string> = { apikey: _KEY, Authorization: `Bearer ${token || _KEY}` }
  if (contentType) h['Content-Type'] = contentType
  return h
}
const _runtimeAccessSignals = new Set<string>()
function _isAuthSessionError(status: number, message: string): boolean {
  return status === 401 && /jwt\s+expired|invalid\s+jwt|token\s+expired|expired\s+(?:jwt|token|session)|session\s+expired|auth(?:entication)?\s+session\s+missing|refresh_token.*(?:expired|revoked|invalid)|invalid\s+refresh\s+token/i.test(message)
}
function _isPermissionError(status: number, message: string): boolean {
  return _isAuthSessionError(status, message) || status === 401 || status === 403 || /violates row-level security policy|permission denied|row.?level.?security|security policy|42501/i.test(message)
}
function _isNetworkError(message: string): boolean {
  return /failed to fetch|networkerror|network request failed|fetch failed|econnrefused|enotfound|etimedout/i.test(message)
}
function _plainAccessMessage(operation: string, entity: string): string {
  const subject = operation === 'list' || operation === 'get' ? 'read this data' : 'save this change'
  return `3Edit detected a database permission issue while trying to ${subject}. Ask 3Edit to check the access rules for ${entity}.`
}
function _showEndUserAuthSessionNotice(message: string): void {
  if (typeof window === 'undefined') return
  try {
    window.dispatchEvent(new CustomEvent('threeedit:auth-session-expired', { detail: { message } }))
  } catch (_) {}
  try {
    if (typeof document === 'undefined' || document.getElementById('threeedit-auth-session-notice')) return
    const el = document.createElement('div')
    el.id = 'threeedit-auth-session-notice'
    el.textContent = message
    el.setAttribute('role', 'alert')
    el.style.position = 'fixed'
    el.style.left = '50%'
    el.style.bottom = '24px'
    el.style.transform = 'translateX(-50%)'
    el.style.zIndex = '2147483647'
    el.style.maxWidth = 'min(480px, calc(100vw - 32px))'
    el.style.padding = '12px 16px'
    el.style.borderRadius = '8px'
    el.style.background = '#111827'
    el.style.color = '#fff'
    el.style.fontFamily = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    el.style.fontSize = '14px'
    el.style.lineHeight = '1.4'
    el.style.boxShadow = '0 12px 30px rgba(0,0,0,0.25)'
    document.body?.appendChild(el)
  } catch (_) {}
}
function _emitRuntimeAccessSignal(signal: Omit<RuntimeAccessSignal, 'type'>): void {
  if (typeof window === 'undefined') return
  if (_isNetworkError(signal.error)) return
  const key = `${signal.entity}:${signal.operation}:${signal.accessSignal}`
  if (_runtimeAccessSignals.has(key)) return
  _runtimeAccessSignals.add(key)
  try {
    window.postMessage({
      type: '3edit:runtime-error',
      ...signal,
    }, '*')
  } catch (_) {}
}
function _emitHardAccessSignal(entity: string, operation: RuntimeAccessSignal['operation'], status: number, error: string, submittedFields?: string[]): void {
  if (_isAuthSessionError(status, error)) {
    const message = 'Your sign-in session has expired. Please sign in again, then retry this action.'
    _showEndUserAuthSessionNotice(message)
    _emitRuntimeAccessSignal({
      signal: 'auth_session',
      accessSignal: 'auth_session_expired',
      entity,
      operation,
      error,
      message,
      authenticated: Boolean(_readStored()?.accessToken),
      access: _resolveEntityAccess(entity),
      ...(submittedFields ? { submittedFields } : {}),
    } as RuntimeAccessSignal & { submittedFields?: string[] })
    return
  }
  if (!_isPermissionError(status, error)) return
  _emitRuntimeAccessSignal({
    signal: 'rls_access',
    accessSignal: 'rls_access',
    entity,
    operation,
    error,
    message: _plainAccessMessage(operation, entity),
    authenticated: Boolean(_readStored()?.accessToken),
    access: _resolveEntityAccess(entity),
    ...(submittedFields ? { submittedFields } : {}),
  } as RuntimeAccessSignal & { submittedFields?: string[] })
}
function _emptyReadNotice(entity: string, operation: 'list' | 'get', data: unknown, expectRowsReason: string | undefined, query: RuntimeReadQueryShape): RuntimeDataNotice | null {
  const session = _readStored()
  if (!session?.accessToken) return null
  const empty = Array.isArray(data) ? data.length === 0 : data == null
  if (!empty) return null
  const registryVerified = _isRegistryVerifiedEntity(entity)
  if (!expectRowsReason && (!registryVerified || !query.broadRead)) return null
  return {
    type: 'verified_empty_read',
    message: expectRowsReason
      ? 'No records were found. This page expected saved data; if you expected records, the data connection or access rules may need checking.'
      : 'No records were found. This data connection has been verified; if you expected records, the data connection or access rules may need checking.',
  }
}
function _emitEmptyReadSignal(entity: string, operation: 'list' | 'get', data: unknown, expectRowsReason: string | undefined, query: RuntimeReadQueryShape): RuntimeDataNotice | null {
  const notice = _emptyReadNotice(entity, operation, data, expectRowsReason, query)
  if (!notice) return null
  _emitRuntimeAccessSignal({
    signal: 'rls_access',
    accessSignal: 'unexpected_empty_authenticated_read',
    entity,
    operation,
    error: expectRowsReason
      ? 'Authenticated read returned no rows where the app expected data.'
      : 'Authenticated read returned no rows for a registry-verified entity.',
    message: notice.message,
    authenticated: true,
    ...(expectRowsReason ? { expectRowsReason } : {}),
    query,
  })
  return notice
}
function _safeFileName(name: string): string {
  return (name || 'file').replace(/[^a-zA-Z0-9._-]+/g, '-').replace(/^-+|-+$/g, '') || 'file'
}
function _storagePath(resource: StorageResource, fileName: string, userId?: string): string {
  const base = resource.pathPrefix.replace(/^\/+|\/+$/g, '')
  const needsOwner = resource.accessClass === 'private_owner' || resource.accessClass === 'public_user'
  const owner = needsOwner ? '/' + _safeFileName(userId || 'anonymous') : ''
  return `${base}${owner}/${Date.now()}-${Math.random().toString(36).slice(2)}-${_safeFileName(fileName)}`
}
function _joinStoragePath(resource: StorageResource, path: string): string {
  const clean = path.replace(/^\/+/, '')
  const prefix = resource.pathPrefix.replace(/^\/+|\/+$/g, '')
  return clean.startsWith(prefix + '/') || clean === prefix ? clean : `${prefix}/${clean}`
}
// ─── Auth — GoTrue REST ───────────────────────────────────────────────────────

/** Owned only: the session role is the user's public.profile.role — the single
 *  source of truth for admin UI gating. Reads the caller's OWN profile row (the
 *  self-select RLS policy permits it; step 1's SECURITY DEFINER threeedit_is_admin()
 *  makes the read recursion-safe). Any failure, missing row, or missing role → ''
 *  so the caller falls back to a NON-admin role — never grant admin on error. */
async function _ownedProfileRole(accessToken: string, userId: string): Promise<string> {
  if (!accessToken || !userId) return ''
  try {
    const r = await fetch(`https://gptvcpgommgcbukcried.supabase.co/rest/v1/profile?id=eq.${encodeURIComponent(userId)}&select=role`, {
      headers: { apikey: _KEY, Authorization: `Bearer ${accessToken}` },
    })
    if (!r.ok) return ''
    const rows = await r.json() as Array<Record<string, unknown>>
    const role = Array.isArray(rows) && rows[0] && typeof rows[0].role === 'string' ? String(rows[0].role).trim() : ''
    return role
  } catch { return '' }
}
/** Overwrite a stored session's role from profile.role before commit (owned single
 *  source of truth). Any failure → 'customer' (non-admin). Never throws, so a failed
 *  role fetch cannot block or break login — the user still signs in as a normal user. */
async function _applyOwnedRole(stored: _Stored): Promise<void> {
  try { stored.role = (await _ownedProfileRole(stored.accessToken, stored.userId)) || 'customer' }
  catch { stored.role = 'customer' }
}

/** A shared database holds the accounts of many sites, so there an account must have joined THIS
 *  site. A site with its own database has only its own accounts — including staff the owner adds on
 *  the Staff page — and its role comes from public.profile, so no join mark is needed. */
const _REQUIRE_MEMBERSHIP = false
/** What a customer reads when signing in. A request that gets no answer never shows the browser's
 *  own words ("TypeError: Failed to fetch"), and a wrong email or password gets one plain sentence. */
const _NO_ANSWER = 'We couldn’t reach the store’s sign-in just now. Check your internet connection and try again in a moment.'
const _WRONG_CREDENTIALS = 'That email and password don’t match an account in this store. Check them and try again, or use Forgot password to set a new one.'
const _LINK_USED = 'This link has expired or has already been used. Ask for a new one.'

/** In-flight refresh, shared by every concurrent caller. See _refreshSession. */
let _refreshInFlight: Promise<_Stored | null> | null = null

/** Silently renew the access token using the stored refresh token.
 *  Clears the session and returns null if the server rejects the refresh.
 *  Does NOT clear on network failure so offline users stay logged in. */
async function _doRefreshSession(rt: string): Promise<_Stored | null> {
  try {
    const r = await fetch('https://gptvcpgommgcbukcried.supabase.co/auth/v1/token?grant_type=refresh_token', {
      method: 'POST',
      headers: { apikey: _KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token: rt }),
    })
    if (!r.ok) { _writeStored(null); return null }  // server rejected — force re-login
    const d = await r.json() as Record<string, unknown>
    if (!d.access_token) { _writeStored(null); return null }
    const u = (d.user ?? {}) as Record<string, unknown>
    const prev = _readStored()
    const userEmail = String(u.email ?? prev?.email ?? '')
    // The same rule as sign-in: only a shared database needs the join mark.
    if (_REQUIRE_MEMBERSHIP && !_hasProjectMembership(u, userEmail)) { _writeStored(null); return null }
    return _commit({
      accessToken: String(d.access_token),
      refreshToken: String(d.refresh_token ?? rt),
      expiresAt: Date.now() + (Number(d.expires_in) || 3600) * 1000,
      userId: String(u.id ?? prev?.userId ?? ''),
      email: userEmail,
      name: String(((u.user_metadata ?? {}) as Record<string, unknown>).name ?? prev?.name ?? ''),
      role: (await _ownedProfileRole(String(d.access_token), String(u.id ?? prev?.userId ?? ''))) || 'customer',
    })
  } catch { return null }  // network failure — keep stored session, return null
}

/** Single-flight refresh. A page load fires many getSession() calls at once (every
 *  component that reads the user, plus authHeaders on each request); the refresh token
 *  is SINGLE-USE, so if each caller exchanged it independently the first would rotate it
 *  and the rest would 401 on a now-revoked token — _doRefreshSession then clears the
 *  session and the owner is "signed out a few hours in", with several concurrent
 *  refreshes in the logs. Coalescing onto one in-flight exchange means they all share
 *  the one rotation. Callers are synchronous up to this point, so a concurrent caller
 *  always sees the in-flight promise before it captures a stale token. Cross-tab
 *  refreshes (separate module instances) are left to GoTrue's own reuse-interval grace. */
function _refreshSession(rt: string): Promise<_Stored | null> {
  if (_refreshInFlight) return _refreshInFlight
  const p = _doRefreshSession(rt).finally(() => { if (_refreshInFlight === p) _refreshInFlight = null })
  _refreshInFlight = p
  return p
}

async function _passwordGrant(email: string, password: string): Promise<{ ok: true; data: Record<string, unknown> } | { ok: false; error: string }> {
  const r = await fetch('https://gptvcpgommgcbukcried.supabase.co/auth/v1/token?grant_type=password', {
    method: 'POST',
    headers: { apikey: _KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })
  const d = await r.json() as Record<string, unknown>
  if (!r.ok) {
    // The account system's OWN words, whichever shape it used, exactly as the register path reads
    // them. Only error_description and error were read here, and GoTrue's newer errors carry msg,
    // so a wrong password, a rate limit and an unconfirmed email all arrived as the bare words
    // "Login failed". (No backticks in this comment: it lives inside a template literal.)
    const msg = String(d.error_description ?? d.error ?? d.msg ?? d.message ?? 'Login failed')
    // One case gets our own wording, because the account system says only "Email not confirmed",
    // which tells a customer nothing about what to do. Both shapes are matched: newer builds set
    // error_code, older ones only put it in the message.
    if (d.error_code === 'email_not_confirmed' || /email not confirmed/i.test(msg)) {
      return { ok: false, error: 'Please confirm your email first. We sent you a link when you created your account. Click it, then sign in.' }
    }
    // A wrong email or password: GoTrue says "Invalid login credentials" (error_code invalid_credentials,
    // or error invalid_grant on older builds), which reads as a system message to a customer.
    if (d.error_code === 'invalid_credentials' || d.error === 'invalid_grant' || /invalid login credentials/i.test(msg)) {
      return { ok: false, error: _WRONG_CREDENTIALS }
    }
    return { ok: false, error: msg }
  }
  if (!d.access_token) return { ok: false, error: 'No token returned — email confirmation may be required.' }
  return { ok: true, data: d }
}

async function _saveProjectMembership(accessToken: string, user: Record<string, unknown>, name?: string): Promise<Record<string, unknown>> {
  if (!_PROJECT_ID) return user
  const r = await fetch('https://gptvcpgommgcbukcried.supabase.co/auth/v1/user', {
    method: 'PUT',
    headers: { apikey: _KEY, Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ data: _membershipMetadata(user, name) }),
  })
  if (!r.ok) return user
  const d = await r.json().catch(() => ({})) as Record<string, unknown>
  return (d.user ?? d) as Record<string, unknown>
}

function _storedFromAuthData(d: Record<string, unknown>, fallbackEmail: string, fallbackName: string, requireMembership: boolean): _Stored | null {
  const u = (d.user ?? {}) as Record<string, unknown>
  const um = ((u.user_metadata ?? {}) as Record<string, unknown>)
  const userEmail = String(u.email ?? fallbackEmail)
  if (requireMembership && !_hasProjectMembership(u, userEmail)) return null
  return {
    accessToken: String(d.access_token),
    refreshToken: String(d.refresh_token ?? ''),
    expiresAt: Date.now() + (Number(d.expires_in) || 3600) * 1000,
    userId: String(u.id ?? fallbackEmail),
    email: userEmail,
    name: String(um.name ?? fallbackName ?? userEmail),
    role: _roleFromUser(u, userEmail, 'customer'),
  }
}

/** A sign-in that arrives in the address: Supabase's password reset link, or "Open store admin" in
 *  3Edit. Both put the session after # (access_token, refresh_token, expires_in, type). It is read
 *  once, taken out of the address at once, and signed in exactly as login does. */
async function _takeSessionFromUrl(): Promise<{ type: string; error?: string } | null> {
  const hash = (window.location ? window.location.hash : '').replace(/^#/, '')
  if (!hash) return null
  const p = new URLSearchParams(hash)
  const token = p.get('access_token')
  if (!token && !p.get('error') && !p.get('error_description')) return null
  const type = p.get('type') ?? ''
  try { window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search) } catch { /* it still signs in */ }
  if (!token) return { type, error: _LINK_USED }
  try {
    const r = await fetch('https://gptvcpgommgcbukcried.supabase.co/auth/v1/user', { headers: { apikey: _KEY, Authorization: 'Bearer ' + token } })
    if (!r.ok) return { type, error: _LINK_USED }
    const user = await r.json() as Record<string, unknown>
    const storedData = _storedFromAuthData({ access_token: token, refresh_token: p.get('refresh_token') ?? '', expires_in: p.get('expires_in') ?? '', user }, '', '', _REQUIRE_MEMBERSHIP)
    if (!storedData) return { type, error: 'This account is not registered for this site yet. Please register on this site first.' }
    await _applyOwnedRole(storedData)
    _commit(storedData)
    return { type }
  } catch { return { type, error: _NO_ANSWER } }
}

/** Every getSession() waits for this, so a page never decides "signed out" while it is being read. */
const _linkSignIn: Promise<{ type: string; error?: string } | null> = typeof window === 'undefined' ? Promise.resolve(null) : _takeSessionFromUrl().catch(() => null)
// A sign-in can also arrive on a page already open at that address (only the part after # changes,
// so the page does not load again): sign in the same way, then load the page afresh, signed in.
if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
  window.addEventListener('hashchange', () => {
    void _takeSessionFromUrl().then((r) => { if (r && !r.error) window.location.reload() }).catch(() => {})
  })
}

const _auth = {
  login: async (email: string, pw: string): Promise<AuthResult> => {
    try {
      const granted = await _passwordGrant(email, pw)
      if (!granted.ok) return { ok: false, error: granted.error }
      const storedData = _storedFromAuthData(granted.data, email, email, _REQUIRE_MEMBERSHIP)
      if (!storedData) return { ok: false, error: 'This account is not registered for this site yet. Please register on this site first.' }
      await _applyOwnedRole(storedData)
      const stored = _commit(storedData)
      return { ok: true, session: _toSession(stored)! }
    } catch { return { ok: false, error: _NO_ANSWER } }
  },

  register: async ({ name, email, password }: { name: string; email: string; password: string }): Promise<AuthResult> => {
    try {
      const membershipData = _membershipMetadata(undefined, name)
      const r = await fetch('https://gptvcpgommgcbukcried.supabase.co/auth/v1/signup', {
        method: 'POST',
        headers: { apikey: _KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, data: membershipData }),
      })
      const d = await r.json() as Record<string, unknown>
      if (!r.ok) {
        // The account system's OWN words, whichever shape it used. GoTrue's newer errors carry
        // msg (with error_code); only the older error_description/error pair was read here, so a
        // 429 rate limit — which uses msg — arrived as the bare words "Registration failed" and the
        // person was told nothing they could act on. updateUser below already read message; this
        // path simply never caught up. (No backticks in this comment: it lives inside a template
        // literal, and one would end the string.)
        const msg = String(d.error_description ?? d.error ?? d.msg ?? d.message ?? 'Registration failed')
        if (/already|registered|exists/i.test(msg)) {
          const granted = await _passwordGrant(email, password)
          if (!granted.ok) return { ok: false, error: 'That email already exists. Log in with the existing password, then register this site using the same password.' }
          const user = (granted.data.user ?? {}) as Record<string, unknown>
          const updatedUser = await _saveProjectMembership(String(granted.data.access_token), user, name)
          const storedData = _storedFromAuthData({ ...granted.data, user: updatedUser }, email, name, _REQUIRE_MEMBERSHIP)
          if (!storedData) return { ok: false, error: 'Could not register this account for this site.' }
          await _applyOwnedRole(storedData)
          const stored = _commit(storedData)
          return { ok: true, session: _toSession(stored)! }
        }
        return { ok: false, error: msg }
      }
      // THE SIGNUP SUCCEEDED. r.ok is true — Supabase created the account. What is missing is a
      // SESSION, and it is missing because the store has email confirmation switched on, which is
      // the normal, correct setting. Reporting that as ok:false told the person in red that
      // something had gone wrong when nothing had. It is a success, with confirmation pending.
      if (!d.access_token) return { ok: true, session: null, needsEmailConfirmation: true }
      const user = (d.user ?? {}) as Record<string, unknown>
      const updatedUser = await _saveProjectMembership(String(d.access_token), user, name)
      const storedData = _storedFromAuthData({ ...d, user: updatedUser }, email, name, _REQUIRE_MEMBERSHIP)
      if (!storedData) return { ok: false, error: 'Could not register this account for this site.' }
      // A new account's role is its profile row's, as at sign-in: the first account on a store is its admin.
      await _applyOwnedRole(storedData)
      const stored = _commit(storedData)
      return { ok: true, session: _toSession(stored)! }
    } catch { return { ok: false, error: _NO_ANSWER } }
  },

  updateUser: async ({ name, email, password }: { name?: string; email?: string; password?: string }): Promise<AuthResult> => {
    try {
      const current = _readStored()
      if (!current?.accessToken) return { ok: false, error: 'Please sign in again before updating your account.' }
      const body: Record<string, unknown> = {}
      const cleanName = typeof name === 'string' ? name.trim() : ''
      const cleanEmail = typeof email === 'string' ? email.trim().toLowerCase() : ''
      const cleanPassword = typeof password === 'string' ? password : ''
      if (cleanEmail) body.email = cleanEmail
      if (cleanPassword) body.password = cleanPassword
      if (cleanName) body.data = _membershipMetadata(undefined, cleanName)
      if (Object.keys(body).length === 0) return { ok: true, session: _toSession(current)! }
      const r = await fetch('https://gptvcpgommgcbukcried.supabase.co/auth/v1/user', {
        method: 'PUT',
        headers: { apikey: _KEY, Authorization: `Bearer ${current.accessToken}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      const d = await r.json().catch(() => ({})) as Record<string, unknown>
      if (!r.ok) return { ok: false, error: String(d.error_description ?? d.error ?? d.message ?? 'Could not update your account.') }
      const user = (d.user ?? d) as Record<string, unknown>
      const userMeta = ((user.user_metadata ?? {}) as Record<string, unknown>)
      const next: _Stored = {
        ...current,
        email: String(user.email ?? cleanEmail ?? current.email),
        name: String(userMeta.name ?? cleanName ?? current.name),
        role: _roleFromUser(user, String(user.email ?? cleanEmail ?? current.email), current.role),
      }
      const stored = _commit(next)
      return { ok: true, session: _toSession(stored)! }
    } catch { return { ok: false, error: _NO_ANSWER } }
  },

  /** Supabase's own password reset email, its link returning to returnTo (by default this store's
   *  /forgot-password, where the ecommerce kit shows "Choose a new password"). Supabase answers the same whether or not the email has an account, so the
   *  page never learns, or shows, who has one. */
  requestPasswordReset: async (email: string, returnTo?: string): Promise<ActionResult> => {
    try {
      const back = returnTo || (typeof window !== 'undefined' ? window.location.origin + '/forgot-password' : '')
      const r = await fetch('https://gptvcpgommgcbukcried.supabase.co/auth/v1/recover' + (back ? '?redirect_to=' + encodeURIComponent(back) : ''), {
        method: 'POST',
        headers: { apikey: _KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      })
      if (r.ok) return { ok: true }
      const d = await r.json().catch(() => ({})) as Record<string, unknown>
      return { ok: false, error: String(d.msg ?? d.error_description ?? d.message ?? 'The reset email could not be sent just now. Please try again in a moment.') }
    } catch { return { ok: false, error: _NO_ANSWER } }
  },

  /** The sign-in that arrived in the address, if any: { type: 'recovery' } after a password reset link. */
  linkSignIn: (): Promise<{ type: string; error?: string } | null> => _linkSignIn,

  logout: async (): Promise<void> => {
    const s = _readStored()
    if (s?.accessToken) {
      try {
        await fetch('https://gptvcpgommgcbukcried.supabase.co/auth/v1/logout', {
          method: 'POST',
          headers: { apikey: _KEY, Authorization: `Bearer ${s.accessToken}`, 'Content-Type': 'application/json' },
        })
      } catch { /* best-effort server revoke — always clear local session */ }
    }
    _writeStored(null)
  },

  getSession: async (): Promise<ThreeEditSession | null> => {
    await _linkSignIn.catch(() => null)
    const s = _readStored()
    if (!s) return null
    // Proactively refresh if token expires within 60 seconds
    if (s.expiresAt < Date.now() + 60_000) {
      const refreshed = await _refreshSession(s.refreshToken)
      if (refreshed) return _toSession(refreshed)
      // Server rejection: _writeStored(null) was called — session gone, return null.
      // Network failure: stored session preserved — if still valid, keep user logged in.
      const still = _readStored()
      if (still && still.expiresAt > Date.now()) return _toSession(still)
      return null
    }
    return _toSession(s)
  },

  onSessionChange: (cb: (s: ThreeEditSession | null) => void): (() => void) => {
    const h = (e: StorageEvent): void => {
      if (e.key !== _SK) return
      cb(_toSession(e.newValue ? (JSON.parse(e.newValue) as _Stored) : null))
    }
    if (typeof window !== 'undefined') window.addEventListener('storage', h)
    return () => { if (typeof window !== 'undefined') window.removeEventListener('storage', h) }
  },
}
// ─── Data — PostgREST REST ────────────────────────────────────────────────────

// Public reads are ISOMORPHIC: identical in a server component and in the browser. There is no
// window check and no session requirement, because this path sends the anon/publishable key only
// (_headers() with no token) — the same key the browser bundle already carries. RLS remains the
// enforcement boundary; this gate is a second, fail-closed fence in front of it.
//
// An entity qualifies ONLY when its baked access metadata declares select.public. The lookup is
// EXACT (not the singular/plural-tolerant _resolveEntityAccess) so a private entity can never
// inherit a public sibling's flag. The product/product_variant pair is retained as a compatibility
// floor for stores whose manifest predates the accessIntent declaration.
//
// The floor matches the table name on an UNDERSCORE BOUNDARY, not by equality, because shared-lane
// stores carry a per-project table prefix (e.g. p15e07cf6_products) while owned-lane stores use
// plain names. Equality recognised only the plain form, so the floor could never open on a
// prefixed store. The boundary is deliberate and narrow: "myproducts" does NOT match, and the
// entity name itself is still required to be exactly product or product_variant, so this widens
// nothing for any other entity.
function _publicReadAllowed(entity: string, table: string): boolean {
  if (_ENTITY_MAP[entity] !== table) return false
  if ((_ENTITY_ACCESS[entity] ?? {}).publicRead === true) return true
  return (
    (entity === 'product' && /(^|_)products$/.test(table)) ||
    (entity === 'product_variant' && /(^|_)product_variants$/.test(table))
  )
}

function _publicReadParams(opts: ListOptions): { ok: true; params: URLSearchParams } | { ok: false; error: string } {
  const p = new URLSearchParams()
  const filterEntries = opts.filter ? Object.entries(opts.filter) : []
  const inEntries = opts.filterIn ? Object.entries(opts.filterIn) : []
  for (const [k, v] of filterEntries) {
    if (!_IN_COLUMN_RE.test(k)) return { ok: false, error: `[3edit] filter column '${String(k).slice(0, 40)}' is not a valid column name.` }
    p.set(k, `eq.${v}`)
  }
  for (const [k, raw] of inEntries) {
    if (!_IN_COLUMN_RE.test(k)) return { ok: false, error: `[3edit] filterIn column '${String(k).slice(0, 40)}' is not a valid column name.` }
    if (!Array.isArray(raw) || raw.length === 0) return { ok: false, error: `[3edit] filterIn.${k} must be a non-empty array.` }
    if (raw.length > _IN_MAX_VALUES) return { ok: false, error: `[3edit] filterIn.${k} exceeds ${_IN_MAX_VALUES} values.` }
    const seen = new Set<string>()
    for (const v of raw) {
      if (typeof v !== 'string' && typeof v !== 'number') return { ok: false, error: `[3edit] filterIn.${k} values must be strings or numbers.` }
      const sv = String(v).trim()
      if (!sv || sv.length > _IN_MAX_VALUE_LENGTH) return { ok: false, error: `[3edit] filterIn.${k} contains an empty or over-long value.` }
      seen.add(sv)
    }
    const encoded = Array.from(seen).map((v) => '"' + v.replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"').join(',')
    p.set(k, `in.(${encoded})`)
  }
  // NUMERIC RANGE — keep in step with the identical block inside _data.list below (the two doors
  // have SEPARATE query builders). Two rules here are load-bearing:
  //   APPEND, never set. A range is TWO conditions on ONE column (price=gte.10&price=lte.50), and
  //   URLSearchParams.set would overwrite the first bound with the second, silently shipping a
  //   half-open range with no error. PostgREST ANDs repeated params on the same column.
  //   AFTER the eq/in set() calls above. A set() on the same column runs later would erase these
  //   appended bounds, so this block must stay below them.
  // Fail-closed like filterIn, and values are validated as finite NUMBERS before being stringified,
  // so nothing caller-supplied reaches the query as text.
  for (const [k, range] of (opts.filterRange ? Object.entries(opts.filterRange) : [])) {
    if (!_IN_COLUMN_RE.test(k)) return { ok: false, error: `[3edit] filterRange column '${String(k).slice(0, 40)}' is not a valid column name.` }
    const bounds: Array<['gte' | 'lte', number | undefined]> = [['gte', range?.gte], ['lte', range?.lte]]
    const present = bounds.filter(([, v]) => v !== undefined)
    if (present.length === 0) return { ok: false, error: `[3edit] filterRange.${k} needs at least one of gte or lte.` }
    for (const [op, v] of present) {
      if (typeof v !== 'number' || !Number.isFinite(v)) return { ok: false, error: `[3edit] filterRange.${k}.${op} must be a finite number.` }
      p.append(k, `${op}.${v}`)
    }
  }
  if (opts.orderBy) p.set('order', `${opts.orderBy}.${opts.ascending ? 'asc' : 'desc'}`)
  if (opts.limit) p.set('limit', String(opts.limit))
  // PAGING — keep in step with the identical line inside _data.list below. The two doors have
  // SEPARATE query builders (this one, and an inline one in _data.list); a change to one that is
  // not mirrored in the other silently gives the two doors different behaviour with no type error.
  // Falsy-guarded like 'limit' above, so an absent offset — and offset 0, which is a no-op — emit
  // nothing and leave the request byte-identical to before this option existed.
  if (opts.offset) p.set('offset', String(opts.offset))
  return { ok: true, params: p }
}

const _publicData = {
  list: async (entity: string, opts: ListOptions = {}): Promise<DataResult> => {
    try {
      const t = _resolveTable(entity)
      if (!_publicReadAllowed(entity, t)) return { ok: false, error: `[3edit] threeedit.publicData is only available for entities declared publicly readable. '${entity}' is not. Use threeedit.data for session-scoped reads.` }
      const built = _publicReadParams(opts)
      if (!built.ok) return { ok: false, error: built.error }
      const q = built.params.toString() ? `?${built.params.toString()}` : ''
      const r = await fetch(`${_URL}/rest/v1/${t}${q}`, { headers: _readHeaders(undefined, opts), cache: 'no-store' })
      if (!r.ok) { const e = await r.json().catch(() => ({})) as Record<string, unknown>; return { ok: false, error: String(e.message ?? e.error ?? r.status) } }
      const data = await r.json()
      // Opt-in only — see the same branch in _data.list.
      if (opts.withCount) return { ok: true, data, total: _totalFromRange(r, data) }
      return { ok: true, data }
    } catch (e) { return { ok: false, error: String(e) } }
  },

  get: async (entity: string, id: string): Promise<DataResult> => {
    try {
      const t = _resolveTable(entity)
      if (!_publicReadAllowed(entity, t)) return { ok: false, error: `[3edit] threeedit.publicData is only available for entities declared publicly readable. '${entity}' is not. Use threeedit.data for session-scoped reads.` }
      const r = await fetch(`${_URL}/rest/v1/${t}?id=eq.${encodeURIComponent(id)}&limit=1`, { headers: _headers(), cache: 'no-store' })
      if (!r.ok) { const e = await r.json().catch(() => ({})) as Record<string, unknown>; return { ok: false, error: String(e.message ?? e.error ?? r.status) } }
      const d = await r.json() as unknown[]
      return d.length ? { ok: true, data: d[0] } : { ok: false, error: 'Not found' }
    } catch (e) { return { ok: false, error: String(e) } }
  },
}

const _data = {
  create: async (entity: string, payload: Record<string, unknown>): Promise<DataResult> => {
    try {
      const t = _resolveTable(entity)
      const s = _readStored()
      if (typeof window === 'undefined' && !s?.accessToken) return { ok: false, error: 'Server-side threeedit.data.create requires a user session. For webhooks or server-to-server database writes, use a registered privileged 3Edit runtime action instead of falling back to anonymous access.' }
      const body: Record<string, unknown> = { ...payload }
      const protectedWrite = _rejectProtectedProfileWrite(entity, body, 'create')
      if (protectedWrite) return protectedWrite
      if (s?.userId && _USER_ENTITIES.has(entity) && !('user_id' in body)) body.user_id = s.userId
      let r = await fetch(`${_URL}/rest/v1/${t}`, {
        method: 'POST', headers: _headers(s?.accessToken), body: JSON.stringify(body),
      })
      // A visitor may be allowed to add a row they may not read back (a booking only the owner reads). Supabase then refuses
      // the whole save with PostgreSQL's permission error (code 42501; the statement is rolled back, nothing is stored), so it
      // is sent once more without asking for the row back, the normal Supabase way. Any other 401/403 is left as it is: a
      // status set by the database's own code may come with a row that was stored.
      const refusal = (r.status === 401 || r.status === 403) ? await r.clone().json().catch(() => null) as { code?: unknown } | null : null
      if (refusal?.code === '42501') {
        r = await fetch(`${_URL}/rest/v1/${t}`, {
          method: 'POST', headers: { ..._headers(s?.accessToken), Prefer: 'return=minimal' }, body: JSON.stringify(body),
        })
      }
      if (!r.ok) { const e = await r.json().catch(() => ({})) as Record<string, unknown>; const msg = String(e.message ?? e.error ?? r.status); _emitHardAccessSignal(entity, 'create', r.status, msg, Object.keys(body)); try { if (!_isPermissionError(r.status, msg)) window.postMessage({ type: '3edit:runtime-error', entity, operation: 'create', error: msg, errorCode: e.code, table: t, column: e.column, submittedFields: Object.keys(body) }, '*') } catch (_) {}; return { ok: false, error: msg } }
      const text = await r.text()
      const d = text ? JSON.parse(text) as unknown : null
      return { ok: true, data: Array.isArray(d) ? d[0] : d }
    } catch (e) { return { ok: false, error: String(e) } }
  },

  list: async (entity: string, opts: ListOptions = {}): Promise<DataResult> => {
    try {
      const t = _resolveTable(entity)
      const s = _readStored()
      if (typeof window === 'undefined' && !s?.accessToken) return { ok: false, error: 'Server-side threeedit.data.list requires a user session. For server-to-server reads or writes, use a registered privileged 3Edit runtime action instead of falling back to anonymous access.' }
      const p = new URLSearchParams()
      const filterEntries = opts.filter ? Object.entries(opts.filter) : []
      const inEntries = opts.filterIn ? Object.entries(opts.filterIn) : []
      const rangeEntries = opts.filterRange ? Object.entries(opts.filterRange) : []
      const requestedUserFilter = opts.userId === true
      const explicitOwnerFilter = filterEntries.some(([k]) => k === 'user_id' || k === 'userId')
      // A range counts as a filter: without it here, a narrow filtered read that legitimately
      // matches nothing would be reported as an unexpectedly-empty BROAD read.
      const anyFilter = requestedUserFilter || filterEntries.length > 0 || inEntries.length > 0 || rangeEntries.length > 0
      const query = {
        hasFilter: anyFilter,
        ownerScoped: requestedUserFilter || explicitOwnerFilter,
        broadRead: !anyFilter,
      }
      if (opts.userId && s?.userId) p.set('user_id', `eq.${s.userId}`)
      filterEntries.forEach(([k, v]) => p.set(k, `eq.${v}`))
      // Bounded IN filtering: `filterIn: { product_id: [...] }` → `product_id=in.("a","b")`.
      // Validated and fail-CLOSED — an unsafe column, an empty list or an over-long list returns an
      // error rather than silently degrading into an unfiltered full-table read.
      for (const [k, raw] of inEntries) {
        if (!_IN_COLUMN_RE.test(k)) return { ok: false, error: `[3edit] filterIn column '${String(k).slice(0, 40)}' is not a valid column name.` }
        if (!Array.isArray(raw) || raw.length === 0) return { ok: false, error: `[3edit] filterIn.${k} must be a non-empty array.` }
        if (raw.length > _IN_MAX_VALUES) return { ok: false, error: `[3edit] filterIn.${k} exceeds ${_IN_MAX_VALUES} values.` }
        const seen = new Set<string>()
        for (const v of raw) {
          if (typeof v !== 'string' && typeof v !== 'number') return { ok: false, error: `[3edit] filterIn.${k} values must be strings or numbers.` }
          const sv = String(v).trim()
          if (!sv || sv.length > _IN_MAX_VALUE_LENGTH) return { ok: false, error: `[3edit] filterIn.${k} contains an empty or over-long value.` }
          seen.add(sv)
        }
        // Always quote, escaping backslash and quote, so a comma/parenthesis in a value can never
        // break out of the list. URLSearchParams percent-encodes the result.
        const encoded = Array.from(seen).map((v) => '"' + v.replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"').join(',')
        p.set(k, `in.(${encoded})`)
      }
      // NUMERIC RANGE — keep in step with the identical block in _publicReadParams above (separate
      // query builder). APPEND, never set: a range is TWO conditions on ONE column
      // (price=gte.10&price=lte.50) and set() would overwrite the first bound with the second.
      // Must stay AFTER the eq/in set() calls above, which would otherwise erase these.
      for (const [k, range] of rangeEntries) {
        if (!_IN_COLUMN_RE.test(k)) return { ok: false, error: `[3edit] filterRange column '${String(k).slice(0, 40)}' is not a valid column name.` }
        const bounds: Array<['gte' | 'lte', number | undefined]> = [['gte', range?.gte], ['lte', range?.lte]]
        const present = bounds.filter(([, v]) => v !== undefined)
        if (present.length === 0) return { ok: false, error: `[3edit] filterRange.${k} needs at least one of gte or lte.` }
        for (const [op, v] of present) {
          if (typeof v !== 'number' || !Number.isFinite(v)) return { ok: false, error: `[3edit] filterRange.${k}.${op} must be a finite number.` }
          p.append(k, `${op}.${v}`)
        }
      }
      if (opts.orderBy) p.set('order', `${opts.orderBy}.${opts.ascending ? 'asc' : 'desc'}`)
      if (opts.limit) p.set('limit', String(opts.limit))
      // PAGING — keep in step with the identical line in _publicReadParams above (separate builder).
      if (opts.offset) p.set('offset', String(opts.offset))
      const q = p.toString() ? `?${p.toString()}` : ''
      const r = await fetch(`${_URL}/rest/v1/${t}${q}`, { headers: _readHeaders(s?.accessToken, opts) })
      if (!r.ok) { const e = await r.json().catch(() => ({})) as Record<string, unknown>; const msg = String(e.message ?? e.error ?? r.status); _emitHardAccessSignal(entity, 'list', r.status, msg); try { if (!_isPermissionError(r.status, msg)) window.postMessage({ type: '3edit:runtime-error', entity, operation: 'list', error: msg, errorCode: e.code, table: t, column: e.column }, '*') } catch (_) {}; return { ok: false, error: msg } }
      const data = await r.json()
      const notice = _emitEmptyReadSignal(entity, 'list', data, opts.expectRowsReason, query)
      // 'total' is attached ONLY when the caller opted in; otherwise the object is built exactly
      // as it was before this option existed.
      if (opts.withCount) {
        const total = _totalFromRange(r, data)
        return notice ? { ok: true, data, notice, total } : { ok: true, data, total }
      }
      return notice ? { ok: true, data, notice } : { ok: true, data }
    } catch (e) { return { ok: false, error: String(e) } }
  },

  get: async (entity: string, id: string, opts: GetOptions = {}): Promise<DataResult> => {
    try {
      const t = _resolveTable(entity)
      const s = _readStored()
      if (typeof window === 'undefined' && !s?.accessToken) return { ok: false, error: 'Server-side threeedit.data.get requires a user session. For server-to-server reads or writes, use a registered privileged 3Edit runtime action instead of falling back to anonymous access.' }
      const r = await fetch(`${_URL}/rest/v1/${t}?id=eq.${encodeURIComponent(id)}&limit=1`, { headers: _headers(s?.accessToken) })
      if (!r.ok) { const e = await r.json().catch(() => ({})) as Record<string, unknown>; const msg = String(e.message ?? e.error ?? r.status); _emitHardAccessSignal(entity, 'get', r.status, msg); try { if (!_isPermissionError(r.status, msg)) window.postMessage({ type: '3edit:runtime-error', entity, operation: 'get', error: msg, errorCode: e.code, table: t, column: e.column }, '*') } catch (_) {}; return { ok: false, error: msg } }
      const d = await r.json() as unknown[]
      const notice = _emitEmptyReadSignal(entity, 'get', d.length ? d[0] : null, opts.expectRowsReason, { hasFilter: true, ownerScoped: false, broadRead: false })
      return d.length ? (notice ? { ok: true, data: d[0], notice } : { ok: true, data: d[0] }) : { ok: false, error: 'Not found', ...(notice ? { notice } : {}) } as DataResult
    } catch (e) { return { ok: false, error: String(e) } }
  },

  update: async (entity: string, id: string, payload: Record<string, unknown>): Promise<DataResult> => {
    try {
      const t = _resolveTable(entity)
      const s = _readStored()
      if (typeof window === 'undefined' && !s?.accessToken) return { ok: false, error: 'Server-side threeedit.data.update requires a user session. For webhooks or server-to-server database writes, use a registered privileged 3Edit runtime action instead of falling back to anonymous access.' }
      const protectedWrite = _rejectProtectedProfileWrite(entity, payload, 'update')
      if (protectedWrite) return protectedWrite
      const r = await fetch(`${_URL}/rest/v1/${t}?id=eq.${encodeURIComponent(id)}`, {
        method: 'PATCH', headers: _headers(s?.accessToken), body: JSON.stringify(payload),
      })
      if (!r.ok) { const e = await r.json().catch(() => ({})) as Record<string, unknown>; const msg = String(e.message ?? e.error ?? r.status); _emitHardAccessSignal(entity, 'update', r.status, msg); try { if (!_isPermissionError(r.status, msg)) window.postMessage({ type: '3edit:runtime-error', entity, operation: 'update', error: msg, errorCode: e.code, table: t, column: e.column }, '*') } catch (_) {}; return { ok: false, error: msg } }
      const d = await r.json() as unknown[]
      return { ok: true, data: Array.isArray(d) ? d[0] : d }
    } catch (e) { return { ok: false, error: String(e) } }
  },

  delete: async (entity: string, id: string): Promise<DataResult> => {
    try {
      const t = _resolveTable(entity)
      const s = _readStored()
      if (typeof window === 'undefined' && !s?.accessToken) return { ok: false, error: 'Server-side threeedit.data.delete requires a user session. For webhooks or server-to-server database writes, use a registered privileged 3Edit runtime action instead of falling back to anonymous access.' }
      const r = await fetch(`${_URL}/rest/v1/${t}?id=eq.${encodeURIComponent(id)}`, {
        method: 'DELETE', headers: _headers(s?.accessToken),
      })
      if (!r.ok) { const e = await r.json().catch(() => ({})) as Record<string, unknown>; const msg = String(e.message ?? e.error ?? r.status); _emitHardAccessSignal(entity, 'delete', r.status, msg); try { if (!_isPermissionError(r.status, msg)) window.postMessage({ type: '3edit:runtime-error', entity, operation: 'delete', error: msg, errorCode: e.code, table: t, column: e.column }, '*') } catch (_) {}; return { ok: false, error: msg } }
      return { ok: true, data: null }
    } catch (e) { return { ok: false, error: String(e) } }
  },

  adjust: async (entity: string, id: string, options: AdjustOptions): Promise<AdjustResult> => {
    try {
      if (typeof window !== 'undefined') return { ok: false, error: 'Atomic data adjustments are server-only. Call threeedit.data.adjust from a server route or server action.' }
      _resolveTable(entity)
      const apiUrl = process.env.THREEEDIT_RUNTIME_API_URL?.replace(/\/+$/, '')
      const token = process.env.THREEEDIT_RUNTIME_PROJECT_TOKEN
      if (!apiUrl || !token) return { ok: false, error: 'Project atomic data proxy is not configured' }
      const res = await fetch(`${apiUrl}/v1/runtime/data/adjust`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          entity,
          id,
          field: options.field,
          delta: options.delta,
          minimum: options.minimum ?? 0,
          idempotencyKey: options.idempotencyKey,
        }),
        cache: 'no-store',
      })
      const data = await res.json().catch(() => ({})) as Record<string, unknown>
      if (!res.ok || data.ok !== true) {
        return {
          ok: false,
          error: String(data.errorSummary ?? data.error ?? res.status),
          code: typeof data.errorCode === 'string' ? data.errorCode : undefined,
          data: data.data,
        }
      }
      return { ok: true, data: data.data ?? data }
    } catch (e) { return { ok: false, error: String(e) } }
  },
}
// ─── Storage — Supabase Storage REST ──────────────────────────────────────────

declare const Buffer: any

function _runtimeStorageConfig(): { apiUrl: string; token: string } | { error: string } {
  if (typeof window !== 'undefined') return { error: 'Storage operations must run through a server route in the published runtime.' }
  const apiUrl = process.env.THREEEDIT_RUNTIME_API_URL?.replace(/\/+$/, '')
  const token = process.env.THREEEDIT_RUNTIME_PROJECT_TOKEN
  if (!apiUrl || !token) return { error: 'Project storage proxy is not configured' }
  return { apiUrl, token }
}

async function _fileToBase64(file: File | Blob): Promise<string> {
  const arr = await file.arrayBuffer()
  if (typeof Buffer !== 'undefined') return Buffer.from(arr).toString('base64')
  let binary = ''
  const bytes = new Uint8Array(arr)
  for (let i = 0; i < bytes.length; i += 1) binary += String.fromCharCode(bytes[i])
  return btoa(binary)
}

async function _runtimeStorageJson(action: string, resource: string, extra: Record<string, unknown>): Promise<StorageResult> {
  const cfg = _runtimeStorageConfig()
  if ('error' in cfg) return { ok: false, error: cfg.error }
  const rsrc = _resolveStorageResource(resource)
  const s = _readStored()
  const res = await fetch(`${cfg.apiUrl}/v1/runtime/storage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${cfg.token}` },
    body: JSON.stringify({
      action,
      resourceName: resource,
      bucketName: rsrc.bucketName,
      pathPrefix: rsrc.pathPrefix,
      accessClass: rsrc.accessClass,
      allowedMimeTypes: rsrc.allowedMimeTypes,
      maxBytes: rsrc.maxBytes,
      userAccessToken: s?.accessToken,
      ...extra,
    }),
    cache: 'no-store',
  })
  const data = await res.json().catch(() => ({})) as Record<string, unknown>
  if (!res.ok || data.ok !== true) return { ok: false, error: String(data.errorSummary ?? data.error ?? res.status) }
  return { ok: true, data: data.data ?? data }
}

const _storage = {
  upload: async (resource: string, file: File | Blob, options: StorageUploadOptions = {}): Promise<StorageResult> => {
    try {
      const originalName = options.fileName || ('name' in file && typeof file.name === 'string' ? file.name : 'upload.bin')
      const contentType = options.contentType || ('type' in file && typeof file.type === 'string' && file.type ? file.type : 'application/octet-stream')
      return await _runtimeStorageJson('upload', resource, {
        fileName: originalName,
        contentType,
        dataBase64: await _fileToBase64(file),
      })
    } catch (e) { return { ok: false, error: String(e) } }
  },

  download: async (resource: string, path: string): Promise<StorageResult> => {
    try {
      const cfg = _runtimeStorageConfig()
      if ('error' in cfg) return { ok: false, error: cfg.error }
      const rsrc = _resolveStorageResource(resource)
      const s = _readStored()
      const res = await fetch(`${cfg.apiUrl}/v1/runtime/storage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${cfg.token}` },
        body: JSON.stringify({
          action: 'download',
          resourceName: resource,
          bucketName: rsrc.bucketName,
          pathPrefix: rsrc.pathPrefix,
          accessClass: rsrc.accessClass,
          userAccessToken: s?.accessToken,
          path,
        }),
        cache: 'no-store',
      })
      if (!res.ok) {
        const e = await res.json().catch(() => ({})) as Record<string, unknown>
        return { ok: false, error: String(e.message ?? e.error ?? res.status) }
      }
      return { ok: true, data: await res.blob() }
    } catch (e) { return { ok: false, error: String(e) } }
  },

  getPublicUrl: (resource: string, path: string): string => {
    const rsrc = _resolveStorageResource(resource)
    return _joinStoragePath(rsrc, path)
  },

  createSignedUrl: async (resource: string, path: string, expiresInSeconds = 3600): Promise<StorageResult> => {
    return { ok: false, error: 'Signed file URLs are not exposed directly. Use a server route with threeedit.storage.download().' }
  },

  remove: async (resource: string, path: string): Promise<StorageResult> => {
    try {
      return await _runtimeStorageJson('remove', resource, { path })
    } catch (e) { return { ok: false, error: String(e) } }
  },

  list: async (resource: string, options: StorageListOptions = {}): Promise<StorageResult> => {
    try {
      return await _runtimeStorageJson('list', resource, { limit: options.limit, offset: options.offset, sortBy: options.sortBy })
    } catch (e) { return { ok: false, error: String(e) } }
  },
}
// ─── Secrets — 3Edit project-scoped runtime proxy ─────────────────────────────

async function _readOwnedStoreSettings(keys: string[]): Promise<SecretResult | null> {
  const table = _ENTITY_MAP['store_settings']
  if (table !== 'store_settings') return null
  const safeKeys = Array.from(new Set(keys.filter((key) => /^[a-z][a-z0-9_]{0,80}$/.test(key))))
  if (safeKeys.length === 0 || safeKeys.length !== keys.length) return { ok: false, error: 'Invalid store_settings keys' }
  const order = safeKeys.includes('created_at') ? '&order=created_at.asc.nullsfirst' : ''
  const res = await fetch(`${_URL}/rest/v1/store_settings?select=${safeKeys.map(encodeURIComponent).join(',')}${order}&limit=1`, {
    headers: _headers(),
    cache: 'no-store',
  })
  if (!res.ok) return { ok: false, error: String(res.status) }
  const rows = await res.json().catch(() => []) as Array<Record<string, unknown>>
  const row = Array.isArray(rows) ? rows[0] ?? {} : {}
  const secrets: Record<string, string> = {}
  for (const key of safeKeys) {
    const value = row[key]
    if (typeof value === 'string' && value.length > 0) secrets[key] = value
  }
  return { ok: true, secrets }
}

const _secrets = {
  get: async (namespace: string, keys: string[]): Promise<SecretResult> => {
    try {
      if (typeof window !== 'undefined') return { ok: false, error: 'Project secrets are server-only' }
      if (namespace === 'store_settings') {
        const ownedSettings = await _readOwnedStoreSettings(keys)
        if (ownedSettings) return ownedSettings
      }
      const apiUrl = process.env.THREEEDIT_RUNTIME_API_URL?.replace(/\/+$/, '')
      const token = process.env.THREEEDIT_RUNTIME_PROJECT_TOKEN
      if (!apiUrl || !token) return { ok: false, error: 'Project secret proxy is not configured' }
      const res = await fetch(`${apiUrl}/v1/runtime/project-secrets/read`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ namespace, keys }),
        cache: 'no-store',
      })
      const data = await res.json().catch(() => ({})) as Record<string, unknown>
      if (!res.ok || data.ok !== true) return { ok: false, error: String(data.errorSummary ?? data.error ?? res.status) }
      const secrets = data.secrets && typeof data.secrets === 'object' && !Array.isArray(data.secrets)
        ? data.secrets as Record<string, string>
        : {}
      return { ok: true, secrets }
    } catch (e) { return { ok: false, error: String(e) } }
  },
}
// ─── Actions ──────────────────────────────────────────────────────────────────

const _ROLES: string[] = ["customer","admin","owner","staff"]

async function _setProfileStatus(payload?: Record<string, unknown>): Promise<ActionResult> {
  try {
    if (typeof window !== 'undefined') return { ok: false, error: 'Profile status changes are server-only. Call threeedit.actions.run("set_profile_status", ...) from a server route or server action.', code: 'SERVER_ONLY' }
    const apiUrl = process.env.THREEEDIT_RUNTIME_API_URL?.replace(/\/+$/, '')
    const token = process.env.THREEEDIT_RUNTIME_PROJECT_TOKEN
    const targetUserId = typeof payload?.targetUserId === 'string'
      ? payload.targetUserId
      : typeof payload?.userId === 'string'
        ? payload.userId
        : ''
    const status = payload?.status === 'active' || payload?.status === 'inactive' ? payload.status : ''
    const actorAccessToken = typeof payload?.actorAccessToken === 'string' ? payload.actorAccessToken : ''
    if (!apiUrl || !token) return { ok: false, error: 'Project profile status proxy is not configured', code: 'NOT_CONFIGURED' }
    if (!targetUserId || !status || !actorAccessToken) return { ok: false, error: 'set_profile_status requires targetUserId, status, and actorAccessToken', code: 'INVALID_REQUEST' }
    const res = await fetch(`${apiUrl}/v1/runtime/profile/status`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        projectId: _PROJECT_ID,
        targetUserId,
        status,
        actorAccessToken,
      }),
      cache: 'no-store',
    })
    const data = await res.json().catch(() => ({})) as Record<string, unknown>
    if (!res.ok || data.ok !== true) {
      return {
        ok: false,
        error: String(data.errorSummary ?? data.error ?? res.status),
        code: typeof data.errorCode === 'string' ? data.errorCode : undefined,
      }
    }
    return { ok: true, data: data.data ?? data }
  } catch (e) { return { ok: false, error: String(e) } }
}

const _actions = {
  run: async (name: string, payload?: Record<string, unknown>): Promise<ActionResult> => {
    if (name === 'set_profile_status') return _setProfileStatus(payload)
    console.warn(`[3edit] Action '${name}' not yet implemented`, payload)
    return { ok: false, error: `Action '${name}' not yet registered`, code: 'NOT_IMPLEMENTED' }
  },
}

// ─── Roles ────────────────────────────────────────────────────────────────────

const _roles = {
  isAdmin: (s: ThreeEditSession | null): boolean =>
    !!s && (_ADMIN !== '' ? s.email === _ADMIN : s.role === 'admin' || s.role === 'owner'),
  hasRole: (s: ThreeEditSession | null, role: string): boolean =>
    !!s && _ROLES.includes(role) && s.role === role,
  requireAdmin: (s: ThreeEditSession | null): void => {
    if (!_roles.isAdmin(s)) throw new Error('[3edit] Admin access required')
  },
}

// ─── Schedule trigger verification ───────────────────────────────────────────

async function _scheduleHmacHex(secret: string, payload: string): Promise<string> {
  const enc = new TextEncoder()
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(payload))
  return Array.from(new Uint8Array(sig)).map((byte) => byte.toString(16).padStart(2, '0')).join('')
}

function _safeEqualHex(left: string, right: string): boolean {
  if (!/^[a-f0-9]{64}$/i.test(left) || !/^[a-f0-9]{64}$/i.test(right)) return false
  let diff = 0
  for (let i = 0; i < left.length; i += 1) diff |= left.charCodeAt(i) ^ right.charCodeAt(i)
  return diff === 0
}

const _schedule = {
  verifyRequest: async (
    request: Request,
    options: { jobName?: string; route?: string; maxSkewMs?: number } = {},
  ): Promise<ScheduleVerifyResult> => {
    try {
      if (typeof window !== 'undefined') return { ok: false, error: 'Scheduled trigger verification is server-only.' }
      const secret = process.env.CRON_SECRET || process.env.THREEEDIT_SCHEDULED_TRIGGER_SECRET
      if (!secret) return { ok: false, error: 'Scheduled trigger secret is not configured.' }
      const version = request.headers.get('x-3edit-scheduled-version') ?? ''
      const projectId = request.headers.get('x-3edit-scheduled-project') ?? ''
      const jobId = request.headers.get('x-3edit-scheduled-job') ?? ''
      const jobName = request.headers.get('x-3edit-scheduled-name') ?? ''
      const runId = request.headers.get('x-3edit-scheduled-run') ?? ''
      const timestamp = request.headers.get('x-3edit-scheduled-timestamp') ?? ''
      const route = request.headers.get('x-3edit-scheduled-route') ?? ''
      const signature = request.headers.get('x-3edit-scheduled-signature') ?? ''
      if (version !== 'v1' || !projectId || !jobId || !jobName || !runId || !timestamp || !route || !signature) {
        return { ok: false, error: 'Missing scheduled trigger headers.' }
      }
      if (projectId !== _PROJECT_ID) return { ok: false, error: 'Scheduled trigger project mismatch.' }
      if (options.jobName && jobName !== options.jobName) return { ok: false, error: 'Scheduled trigger job mismatch.' }
      if (options.route && route !== options.route) return { ok: false, error: 'Scheduled trigger route mismatch.' }
      const parsedTime = Date.parse(timestamp)
      if (!Number.isFinite(parsedTime)) return { ok: false, error: 'Scheduled trigger timestamp is invalid.' }
      const maxSkewMs = options.maxSkewMs ?? 5 * 60_000
      if (Math.abs(Date.now() - parsedTime) > maxSkewMs) return { ok: false, error: 'Scheduled trigger timestamp is outside the allowed window.' }
      const payload = ['v1', projectId, jobId, jobName, runId, timestamp, route].join('\n')
      const expected = await _scheduleHmacHex(secret, payload)
      if (!_safeEqualHex(signature, expected)) return { ok: false, error: 'Scheduled trigger signature is invalid.' }
      return { ok: true, projectId, jobId, jobName, runId, route }
    } catch (e) {
      return { ok: false, error: String(e) }
    }
  },
}

// ─── Background data — declared scheduled-job capability proxy ────────────────

const _background = {
  query: async (jobName: string, entity: string, options: BackgroundQueryOptions = {}): Promise<BackgroundQueryResult> => {
    try {
      if (typeof window !== 'undefined') return { ok: false, error: 'Background data queries are server-only. Call threeedit.background.query from a scheduled server route.' }
      const apiUrl = process.env.THREEEDIT_RUNTIME_API_URL?.replace(/\/+$/, '')
      const token = process.env.THREEEDIT_RUNTIME_PROJECT_TOKEN
      if (!apiUrl || !token) return { ok: false, error: 'Project background data proxy is not configured', code: 'NOT_CONFIGURED' }
      const res = await fetch(`${apiUrl}/v1/runtime/background/query`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ projectId: _PROJECT_ID, jobName, entity, options }),
        cache: 'no-store',
      })
      const data = await res.json().catch(() => ({})) as Record<string, unknown>
      if (!res.ok || data.ok !== true) {
        return {
          ok: false,
          error: String(data.errorSummary ?? data.error ?? res.status),
          code: typeof data.errorCode === 'string' ? data.errorCode : undefined,
        }
      }
      return { ok: true, data: data.data as { rows: Record<string, unknown>[]; rowCount: number; limit: number } }
    } catch (e) { return { ok: false, error: String(e) } }
  },
  write: async (jobName: string, entity: string, options: BackgroundWriteOptions): Promise<BackgroundWriteResult> => {
    try {
      if (typeof window !== 'undefined') return { ok: false, error: 'Background data writes are server-only. Call threeedit.background.write from a scheduled server route.' }
      const apiUrl = process.env.THREEEDIT_RUNTIME_API_URL?.replace(/\/+$/, '')
      const token = process.env.THREEEDIT_RUNTIME_PROJECT_TOKEN
      if (!apiUrl || !token) return { ok: false, error: 'Project background data proxy is not configured', code: 'NOT_CONFIGURED' }
      const res = await fetch(`${apiUrl}/v1/runtime/background/write`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ projectId: _PROJECT_ID, jobName, entity, options }),
        cache: 'no-store',
      })
      const data = await res.json().catch(() => ({})) as Record<string, unknown>
      if (!res.ok || data.ok !== true) {
        return {
          ok: false,
          error: String(data.errorSummary ?? data.error ?? res.status),
          code: typeof data.errorCode === 'string' ? data.errorCode : undefined,
        }
      }
      return { ok: true, data: data.data as { rowsAffected: number } }
    } catch (e) { return { ok: false, error: String(e) } }
  },
}

// ─── Config ───────────────────────────────────────────────────────────────────

const _config = {
  isLive: true,
  entityMap: _ENTITY_MAP,
  features: ["auth","data"] as string[],
  projectId: _PROJECT_ID,
  storageNamespace: _NS,
  version: '5K.3B-supabase',
}

// ─── Export ───────────────────────────────────────────────────────────────────

export const threeedit = { auth: _auth, data: _data, publicData: _publicData, storage: _storage, secrets: _secrets, actions: _actions, roles: _roles, schedule: _schedule, background: _background, config: _config } as const
