// 3Edit Runtime — preview adapter — v5K.5
// Platform-managed. Do not edit — regenerated automatically from the backend manifest.
// Preview: uses localStorage for auth and data. On publish this file is replaced
// with a Supabase adapter backed by your real database.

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
/** `total` is present ONLY on a list that asked for it with `withCount: true`. */
export type DataResult = { ok: true; data: unknown; total?: number } | { ok: false; error: string }
export type AdjustOptions = { field: string; delta: number; minimum?: number; idempotencyKey: string }
export type AdjustResult = { ok: true; data: unknown } | { ok: false; error: string; code?: string; data?: unknown }
export type ActionResult = { ok: true; data?: unknown } | { ok: false; error: string; code?: string }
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
type PreviewUser = { userId: string; email: string; name: string; passwordHash: string; createdAt: string }
export type ListOptions = {
  userId?: boolean; filter?: Record<string, unknown>
  /** Bounded IN filter: { column: [v1, v2] } -> column=in.("v1","v2"). Validated, fail-closed. */
  filterIn?: Record<string, Array<string | number>>
  limit?: number; orderBy?: string; ascending?: boolean
  /** Skip this many rows before the first returned row. Always pass `orderBy` alongside it. */
  offset?: number
  /** Ask for the true number of matching rows. Adds `total` to the result; nothing else changes. */
  withCount?: boolean
  /** Numeric range filtering: `{ price: { gte: 10, lte: 50 } }`. Numbers only, numeric columns only. */
  filterRange?: Record<string, { gte?: number; lte?: number }>
  expectRowsReason?: string
}
export type GetOptions = Pick<ListOptions, 'expectRowsReason'>
export type RuntimeAccessSignal = {
  type: '3edit:runtime-error'
  signal: 'rls_access'
  accessSignal: 'unexpected_empty_authenticated_read'
  entity: string
  operation: 'list' | 'get'
  error: string
  message: string
  authenticated: boolean
  expectRowsReason?: string
}
export type StorageUploadOptions = { fileName?: string; contentType?: string; upsert?: boolean; metadata?: Record<string, unknown> }
export type StorageListOptions = { limit?: number; offset?: number; sortBy?: { column: string; order?: 'asc' | 'desc' } }
type StorageResource = { bucketName: string; pathPrefix: string; accessClass: string; public: boolean }

// ─── Storage keys ─────────────────────────────────────────────────────────────

const _PROJECT_ID: string = 'proj_1798218493333'
const _NS = '3edit:' + _PROJECT_ID + ':preview:'
const _SK = _NS + 'session'
const _UK = _NS + 'users'
const _DK = _NS + 'data:'
const _ADMIN: string = ''
const _PROJECT_ROLE_HASHES: Record<string, string> = {}
const _STORAGE_RESOURCES: Record<string, StorageResource> = {}
/** Entities threeedit.publicData may read — derived from declared select.public access intent. */
const _PUBLIC_READ_ENTITIES = new Set<string>([])
const _FK = _NS + 'files:'

// ─── Helpers ──────────────────────────────────────────────────────────────────

function _ls(): Storage | null {
  return typeof window !== 'undefined' ? window.localStorage : null
}
function _readSession(): ThreeEditSession | null {
  try { const r = _ls()?.getItem(_SK); return r ? JSON.parse(r) : null } catch { return null }
}
function _writeSession(s: ThreeEditSession | null): void {
  try { s ? _ls()?.setItem(_SK, JSON.stringify(s)) : _ls()?.removeItem(_SK) } catch {}
}
function _readUsers(): Record<string, PreviewUser> {
  try { const r = _ls()?.getItem(_UK); return r ? JSON.parse(r) : {} } catch { return {} }
}
function _writeUsers(users: Record<string, PreviewUser>): void {
  try { _ls()?.setItem(_UK, JSON.stringify(users)) } catch {}
}
function _readStore(entity: string): Record<string, unknown>[] {
  try { const r = _ls()?.getItem(_DK + entity); return r ? JSON.parse(r) : [] } catch { return [] }
}
function _writeStore(entity: string, rows: Record<string, unknown>[]): void {
  try { _ls()?.setItem(_DK + entity, JSON.stringify(rows)) } catch {}
}
const _runtimeAccessSignals = new Set<string>()
function _emitPreviewEmptyReadSignal(entity: string, operation: 'list' | 'get', data: unknown, expectRowsReason?: string): void {
  if (!expectRowsReason) return
  const session = _readSession()
  if (!session?.userId) return
  const empty = Array.isArray(data) ? data.length === 0 : data == null
  if (!empty) return
  const key = `${entity}:${operation}:unexpected_empty_authenticated_read`
  if (_runtimeAccessSignals.has(key)) return
  _runtimeAccessSignals.add(key)
  try {
    window.postMessage({
      type: '3edit:runtime-error',
      signal: 'rls_access',
      accessSignal: 'unexpected_empty_authenticated_read',
      entity,
      operation,
      error: 'Authenticated read returned no rows where the app expected data.',
      message: '3Edit expected this page to show saved data, but the authenticated read returned no rows.',
      authenticated: true,
      expectRowsReason,
    } satisfies RuntimeAccessSignal, '*')
  } catch (_) {}
}
function _readFiles(resource: string): Record<string, unknown>[] {
  try { const r = _ls()?.getItem(_FK + resource); return r ? JSON.parse(r) : [] } catch { return [] }
}
function _writeFiles(resource: string, rows: Record<string, unknown>[]): void {
  try { _ls()?.setItem(_FK + resource, JSON.stringify(rows)) } catch {}
}
function _uid(): string {
  return typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `id-${Date.now()}-${Math.random().toString(36).slice(2)}`
}
async function _sha256Hex(value: string): Promise<string> {
  const normalized = value.trim().toLowerCase()
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const bytes = new TextEncoder().encode(normalized)
    const digest = await crypto.subtle.digest('SHA-256', bytes)
    return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('')
  }
  return normalized
}
async function _passwordHash(value: string): Promise<string> {
  const raw = value || ''
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const bytes = new TextEncoder().encode(raw)
    const digest = await crypto.subtle.digest('SHA-256', bytes)
    return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('')
  }
  return raw
}
async function _roleForEmail(email: string, fallback: string): Promise<string> {
  const hash = await _sha256Hex(email)
  const projectRole = _PROJECT_ROLE_HASHES[hash]
  if (projectRole === 'admin' || projectRole === 'customer' || projectRole === 'owner' || projectRole === 'staff') return projectRole
  if (_ADMIN !== '' && email === _ADMIN) return 'admin'
  return fallback
}
function _isAdmin(role: string): boolean {
  return role === 'admin' || role === 'owner'
}
function _safeFileName(name: string): string {
  return (name || 'file').replace(/[^a-zA-Z0-9._-]+/g, '-').replace(/^-+|-+$/g, '') || 'file'
}
function _resolveStorageResource(resource: string): StorageResource {
  const r = _STORAGE_RESOURCES[resource]
  if (!r) throw new Error(`[3edit] Unknown storage resource: '${resource}'. Available: ${Object.keys(_STORAGE_RESOURCES).join(', ')}`)
  return r
}
function _storagePath(resource: StorageResource, fileName: string, userId?: string): string {
  const needsOwner = resource.accessClass === 'private_owner' || resource.accessClass === 'public_user'
  const owner = needsOwner ? '/' + _safeFileName(userId || 'anonymous') : ''
  return `${resource.pathPrefix.replace(/^\/+|\/+$/g, '')}${owner}/${Date.now()}-${Math.random().toString(36).slice(2)}-${_safeFileName(fileName)}`
}

// ─── Auth ─────────────────────────────────────────────────────────────────────

const _auth = {
  login: async (email: string, pw: string): Promise<AuthResult> => {
    if (!email) return { ok: false, error: 'Email is required' }
    const normalizedEmail = email.trim().toLowerCase()
    const user = _readUsers()[normalizedEmail]
    if (!user) return { ok: false, error: 'No account found for this site. Please register first.' }
    const hash = await _passwordHash(pw)
    if (user.passwordHash !== hash) return { ok: false, error: 'Email or password is incorrect.' }
    const role = await _roleForEmail(email, 'customer')
    const session: ThreeEditSession = {
      userId: user.userId, email: user.email, name: user.name, role, accessToken: '',
    }
    _writeSession(session)
    return { ok: true, session }
  },
  register: async ({ name, email, password }: { name: string; email: string; password: string }): Promise<AuthResult> => {
    if (!email || !name) return { ok: false, error: 'Name and email are required' }
    if (!password) return { ok: false, error: 'Password is required' }
    const normalizedEmail = email.trim().toLowerCase()
    const users = _readUsers()
    if (users[normalizedEmail]) return { ok: false, error: 'An account already exists for this site. Please log in.' }
    const role = await _roleForEmail(normalizedEmail, 'customer')
    const user: PreviewUser = {
      userId: normalizedEmail.replace(/[^a-zA-Z0-9]/g, '-'),
      email: normalizedEmail,
      name,
      passwordHash: await _passwordHash(password),
      createdAt: new Date().toISOString(),
    }
    users[normalizedEmail] = user
    _writeUsers(users)
    const session: ThreeEditSession = {
      userId: user.userId, email: user.email, name: user.name, role, accessToken: '',
    }
    _writeSession(session)
    return { ok: true, session }
  },
  updateUser: async ({ name, email, password }: { name?: string; email?: string; password?: string }): Promise<AuthResult> => {
    const session = _readSession()
    if (!session) return { ok: false, error: 'Please sign in again before updating your account.' }
    const users = _readUsers()
    const currentEmail = session.email.trim().toLowerCase()
    const user = users[currentEmail]
    if (!user) return { ok: false, error: 'Could not find your preview account.' }
    const nextEmail = typeof email === 'string' && email.trim() ? email.trim().toLowerCase() : currentEmail
    if (nextEmail !== currentEmail && users[nextEmail]) return { ok: false, error: 'An account already exists with that email.' }
    const nextName = typeof name === 'string' && name.trim() ? name.trim() : user.name
    const nextUser: PreviewUser = {
      ...user,
      email: nextEmail,
      name: nextName,
      ...(password ? { passwordHash: await _passwordHash(password) } : {}),
    }
    if (nextEmail !== currentEmail) delete users[currentEmail]
    users[nextEmail] = nextUser
    _writeUsers(users)
    const nextSession: ThreeEditSession = { ...session, email: nextEmail, name: nextName }
    _writeSession(nextSession)
    return { ok: true, session: nextSession }
  },
  logout: async (): Promise<void> => { _writeSession(null) },
  getSession: async (): Promise<ThreeEditSession | null> => {
    const session = _readSession()
    if (!session) return null
    const role = await _roleForEmail(session.email, session.role || 'customer')
    if (role !== session.role) {
      const updated = { ...session, role }
      _writeSession(updated)
      return updated
    }
    return session
  },
  onSessionChange: (cb: (s: ThreeEditSession | null) => void): (() => void) => {
    const h = (e: StorageEvent): void => {
      if (e.key === _SK) cb(e.newValue ? (JSON.parse(e.newValue) as ThreeEditSession) : null)
    }
    if (typeof window !== 'undefined') window.addEventListener('storage', h)
    return () => { if (typeof window !== 'undefined') window.removeEventListener('storage', h) }
  },
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const _data = {
  create: async (entity: string, payload: Record<string, unknown>): Promise<DataResult> => {
    const rows = _readStore(entity)
    const s = _readSession()
    const row: Record<string, unknown> = {
      id: _uid(), created_at: new Date().toISOString(), ...payload,
    }
    if (s?.userId && !row.user_id) row.user_id = s.userId
    rows.unshift(row)
    _writeStore(entity, rows)
    return { ok: true, data: row }
  },
  list: async (entity: string, opts?: ListOptions): Promise<DataResult> => {
    let rows = _readStore(entity)
    if (opts?.userId) {
      const s = _readSession()
      if (s?.userId) rows = rows.filter((r) => r.user_id === s.userId || r.userId === s.userId)
    }
    if (opts?.filter) {
      const f = opts.filter
      rows = rows.filter((r) => Object.entries(f).every(([k, v]) => r[k] === v))
    }
    // Same semantics as the live adapter's IN filter, so preview never shows a wider set.
    if (opts?.filterIn) {
      const fi = opts.filterIn
      rows = rows.filter((r) => Object.entries(fi).every(([k, vals]) =>
        Array.isArray(vals) && vals.some((v) => String(r[k] ?? '') === String(v))))
    }
    // Numeric range, matching the live adapter's filterRange. Applied AFTER filter/filterIn, and
    // compared as NUMBERS — a row whose value is not numeric cannot satisfy a range, so it drops.
    if (opts?.filterRange) {
      const fr = opts.filterRange
      rows = rows.filter((r) => Object.entries(fr).every(([k, range]) => {
        const raw = r[k]
        // Blank/absent is NOT zero. Number('') === 0 would let an empty value satisfy gte:0, while
        // the live adapter stores that as NULL in a numeric column and Postgres excludes NULL from
        // every comparison. Guarding blanks explicitly keeps preview and live in agreement — the
        // same rule normalizeProduct already applies to stock.
        if (raw === null || raw === undefined || String(raw).trim() === '') return false
        const n = Number(raw)
        if (!Number.isFinite(n)) return false
        if (range?.gte !== undefined && n < range.gte) return false
        if (range?.lte !== undefined && n > range.lte) return false
        return true
      }))
    }
    if (opts?.orderBy) {
      const key = opts.orderBy; const asc = opts.ascending ?? false
      rows = [...rows].sort((a, b) => {
        const av = String(a[key] ?? ''), bv = String(b[key] ?? '')
        return asc ? av.localeCompare(bv) : bv.localeCompare(av)
      })
    }
    // Paging, mirroring the live adapter: the count is of everything that MATCHED, taken before
    // any slicing, and offset is applied BEFORE limit — the same order PostgREST applies them.
    // Both are opt-in; with neither passed this behaves exactly as it did before.
    const matched = rows.length
    if (opts?.offset) rows = rows.slice(opts.offset)
    if (opts?.limit) rows = rows.slice(0, opts.limit)
    _emitPreviewEmptyReadSignal(entity, 'list', rows, opts?.expectRowsReason)
    if (opts?.withCount) return { ok: true, data: rows, total: matched }
    return { ok: true, data: rows }
  },
  get: async (entity: string, id: string, opts: GetOptions = {}): Promise<DataResult> => {
    const row = _readStore(entity).find((r) => r.id === id) ?? null
    _emitPreviewEmptyReadSignal(entity, 'get', row, opts.expectRowsReason)
    return { ok: true, data: row }
  },
  update: async (entity: string, id: string, payload: Record<string, unknown>): Promise<DataResult> => {
    const rows = _readStore(entity)
    const idx = rows.findIndex((r) => r.id === id)
    if (idx === -1) return { ok: false, error: `${entity} record not found` }
    rows[idx] = { ...rows[idx], ...payload, id }
    _writeStore(entity, rows)
    return { ok: true, data: rows[idx] }
  },
  delete: async (entity: string, id: string): Promise<DataResult> => {
    _writeStore(entity, _readStore(entity).filter((r) => r.id !== id))
    return { ok: true, data: null }
  },
  adjust: async (_entity: string, _id: string, _options: AdjustOptions): Promise<AdjustResult> => {
    return { ok: false, error: 'Atomic data adjustments are available only in the published server runtime.', code: 'PREVIEW_UNAVAILABLE' }
  },
}

// ─── Public data — isomorphic, session-free reads ────────────────────────────
// Mirrors the published Supabase adapter's threeedit.publicData so a page written against it
// behaves the same in preview and in production, INCLUDING the refusal for entities that are not
// declared publicly readable. Read-only and select-only by construction: there is no create,
// update or delete here. Preview data lives in localStorage, so a server render reads [] — the
// same shape the live adapter returns for an empty table.

function _publicReadAllowed(entity: string): boolean {
  return _PUBLIC_READ_ENTITIES.has(entity)
}

const _publicData = {
  list: async (entity: string, opts?: ListOptions): Promise<DataResult> => {
    if (!_publicReadAllowed(entity)) return { ok: false, error: `[3edit] threeedit.publicData is only available for entities declared publicly readable. '${entity}' is not. Use threeedit.data for session-scoped reads.` }
    return _data.list(entity, opts ? { ...opts, userId: false } : undefined)
  },
  get: async (entity: string, id: string): Promise<DataResult> => {
    if (!_publicReadAllowed(entity)) return { ok: false, error: `[3edit] threeedit.publicData is only available for entities declared publicly readable. '${entity}' is not. Use threeedit.data for session-scoped reads.` }
    const row = _readStore(entity).find((r) => r.id === id) ?? null
    return row ? { ok: true, data: row } : { ok: false, error: 'Not found' }
  },
}

// ─── Storage ─────────────────────────────────────────────────────────────────

const _storage = {
  upload: async (resource: string, file: File | Blob, options: StorageUploadOptions = {}): Promise<StorageResult> => {
    try {
      const rsrc = _resolveStorageResource(resource)
      const s = _readSession()
      const originalName = options.fileName || ('name' in file && typeof file.name === 'string' ? file.name : 'upload.bin')
      const path = _storagePath(rsrc, originalName, s?.userId)
      const url = typeof URL !== 'undefined' && URL.createObjectURL ? URL.createObjectURL(file) : path
      const row = { bucketName: rsrc.bucketName, path, fullPath: `${rsrc.bucketName}/${path}`, publicUrl: url, contentType: options.contentType || ('type' in file ? file.type : ''), created_at: new Date().toISOString() }
      const rows = _readFiles(resource)
      rows.unshift(row)
      _writeFiles(resource, rows)
      return { ok: true, data: row }
    } catch (e) { return { ok: false, error: String(e) } }
  },
  download: async (resource: string, path: string): Promise<StorageResult> => {
    const row = _readFiles(resource).find((f) => f.path === path || f.fullPath === path)
    return row ? { ok: true, data: row } : { ok: false, error: 'File not found' }
  },
  getPublicUrl: (resource: string, path: string): string => {
    const row = _readFiles(resource).find((f) => f.path === path || f.fullPath === path)
    return String(row?.publicUrl ?? path)
  },
  createSignedUrl: async (resource: string, path: string, _expiresInSeconds = 3600): Promise<StorageResult> => {
    return { ok: true, data: { signedUrl: _storage.getPublicUrl(resource, path) } }
  },
  remove: async (resource: string, path: string): Promise<StorageResult> => {
    _writeFiles(resource, _readFiles(resource).filter((f) => f.path !== path && f.fullPath !== path))
    return { ok: true, data: null }
  },
  list: async (resource: string, options: StorageListOptions = {}): Promise<StorageResult> => {
    const rows = _readFiles(resource)
    return { ok: true, data: typeof options.limit === 'number' ? rows.slice(options.offset ?? 0, (options.offset ?? 0) + options.limit) : rows }
  },
}

// ─── Secrets ───────────────────────────────────────────────────────────────────

const _secrets = {
  get: async (_namespace: string, _keys: string[]): Promise<SecretResult> => {
    return { ok: false, error: 'Project secrets are available only in the published server runtime.' }
  },
}

// ─── Actions ──────────────────────────────────────────────────────────────────

const _actions = {
  run: async (name: string, payload?: Record<string, unknown>): Promise<ActionResult> => {
    console.log(`[3edit preview] action '${name}' called (no-op in preview)`, payload)
    return { ok: true, data: null }
  },
}

// ─── Roles ────────────────────────────────────────────────────────────────────

const _roles = {
  isAdmin: (s: ThreeEditSession | null): boolean =>
    !!s && _isAdmin(s.role),
  hasRole: (s: ThreeEditSession | null, role: string): boolean => s?.role === role,
  requireAdmin: (s: ThreeEditSession | null): void => {
    if (!_roles.isAdmin(s)) throw new Error('[3edit] Admin access required')
  },
}

// ─── Schedule trigger verification ───────────────────────────────────────────

const _schedule = {
  verifyRequest: async (_request: Request, _options: { jobName?: string; route?: string; maxSkewMs?: number } = {}): Promise<ScheduleVerifyResult> => {
    return { ok: false, error: 'Scheduled jobs run only after managed serverful publish.' }
  },
}

// ─── Background data ───────────────────────────────────────────────────────────

const _background = {
  query: async (_jobName: string, _entity: string, _options: BackgroundQueryOptions = {}): Promise<BackgroundQueryResult> => {
    return { ok: false, error: 'Background data capabilities are available only in the published server runtime.', code: 'PREVIEW_UNAVAILABLE' }
  },
  write: async (_jobName: string, _entity: string, _options: BackgroundWriteOptions): Promise<BackgroundWriteResult> => {
    return { ok: false, error: 'Background data capabilities are available only in the published server runtime.', code: 'PREVIEW_UNAVAILABLE' }
  },
}

// ─── Config ───────────────────────────────────────────────────────────────────

const _config = {
  isLive: false,
  entityMap: {} as Record<string, string>,
  features: [] as string[],
  projectId: _PROJECT_ID,
  storageNamespace: _NS,
  version: '5K.5-preview',
  previewRoleAssignments: Object.keys(_PROJECT_ROLE_HASHES).length,
}

// ─── Export ───────────────────────────────────────────────────────────────────

export const threeedit = { auth: _auth, data: _data, publicData: _publicData, storage: _storage, secrets: _secrets, actions: _actions, roles: _roles, schedule: _schedule, background: _background, config: _config } as const
