// 3edit-managed:owned-server-capability
// 3Edit managed — OWNED server-only privileged capability. Do not edit.
import 'server-only'

export type PrivilegedCode = 'NOT_CONFIGURED' | 'CLIENT_CONTEXT' | 'INVALID_REQUEST' | 'REQUEST_FAILED'
export type PrivilegedResult<T = unknown> =
  | { ok: true; data: T }
  | { ok: false; error: string; code: PrivilegedCode }

export type ServerListOptions = {
  filter?: Record<string, unknown>
  filterIn?: Record<string, unknown[]>
  filterRange?: Record<string, { gte?: string | number; lte?: string | number; gt?: string | number; lt?: string | number }>
  orderBy?: string
  ascending?: boolean
  limit?: number
  offset?: number
  withCount?: boolean
}

export type ServerAdjustOptions = {
  field: string
  delta: number
  minimum?: number
  idempotencyKey: string
}

export type ServerRpcOptions = {
  functionName: string
  params?: Record<string, unknown>
}

const _ENTITY_MAP: Record<string, string> = {
  "adminRecord": "admin_records",
  "contentitem": "contentitems",
  "creatorapplication": "creatorapplications",
  "creatorreview": "creatorreviews",
  "profile": "profile"
}
const _COLUMN_RE = /^[a-zA-Z_][a-zA-Z0-9_]*$/
const _SETTING_KEY_RE = /^[a-z][a-z0-9_]{0,80}$/
const _MAX_IN_VALUES = 100

function _fail<T>(code: PrivilegedCode, error: string): PrivilegedResult<T> {
  return { ok: false, code, error }
}

// Keys and tokens never reach an error: the caller's own key wherever it appears, any Bearer token, JWT-shaped value (Supabase's
// service key), sb_secret_ / sk- key, connection string, and the value of any key/token/secret/password field. Masked before the
// text is shortened, so a key cut in half cannot slip through (the same rules as platform-server/src/secretRedaction.ts).
function _redact(text: string, key?: string): string {
  let out = String(text || '')
  if (key && key.length >= 8) out = out.split(key).join('[redacted]')
  return out
    .replace(/postgres(?:ql)?:\/\/[^\s'"]+/gi, '[redacted]')
    .replace(/\b(Bearer\s+)[A-Za-z0-9._~+/=-]{8,}/gi, '$1[redacted]')
    .replace(/\beyJ[A-Za-z0-9_-]{6,}\.[A-Za-z0-9_-]{6,}(?:\.[A-Za-z0-9_-]+)?/g, '[redacted]')
    .replace(/\bsb_secret_[A-Za-z0-9_-]{6,}/g, '[redacted]')
    .replace(/\bsk-[A-Za-z0-9_-]{8,}/g, '[redacted]')
    .replace(/(["']?\b(?:api[_-]?key|apikey|access[_-]?token|refresh[_-]?token|token|secret|client[_-]?secret|password|service[_-]?role[_-]?key)\b["']?\s*[:=]\s*["']?)[^\s"',;&}]+/gi, '$1[redacted]')
}

function _responseErrorMessage(text: string, key?: string): string {
  const fallback = _redact(String(text || ''), key).trim().slice(0, 500)
  try {
    const parsed = text ? JSON.parse(text) : null
    const message = parsed?.message || parsed?.error || parsed?.details || parsed?.hint
    return message ? _redact(String(message), key).trim().slice(0, 500) : fallback || 'Privileged request failed.'
  } catch {
    return fallback || 'Privileged request failed.'
  }
}

function _requestFailed(status: number, text: string, key?: string): PrivilegedResult<never> {
  const detail = _responseErrorMessage(text, key)
  return _fail('REQUEST_FAILED', `Privileged request failed (status ${status}): ${detail}`)
}

function _clientContext<T>(): PrivilegedResult<T> {
  return _fail('CLIENT_CONTEXT', 'Privileged server capability cannot run in the browser.')
}

function _resolveEntity(entity: string): PrivilegedResult<string> {
  const table = _ENTITY_MAP[entity]
  if (!entity || !table) return _fail('INVALID_REQUEST', 'Unknown data entity.')
  return { ok: true, data: table }
}

function _sanitizePatch(patch: Record<string, unknown>): PrivilegedResult<Record<string, unknown>> {
  if (!patch || typeof patch !== 'object' || Array.isArray(patch)) return _fail('INVALID_REQUEST', 'Patch must be an object.')
  for (const key of Object.keys(patch)) {
    if (!_COLUMN_RE.test(key)) return _fail('INVALID_REQUEST', 'Patch contains an invalid column.')
  }
  return { ok: true, data: patch }
}

function _filtersToParams(filters: Record<string, unknown>, requireFilters = false): PrivilegedResult<URLSearchParams> {
  const entries = Object.entries(filters || {})
  if (requireFilters && entries.length === 0) return _fail('INVALID_REQUEST', 'At least one filter is required.')
  const params = new URLSearchParams()
  for (const [key, raw] of entries) {
    if (!_COLUMN_RE.test(key)) return _fail('INVALID_REQUEST', 'Filter contains an invalid column.')
    params.set(key, String(raw).includes('.') ? String(raw) : `eq.${String(raw)}`)
  }
  return { ok: true, data: params }
}

function _listParams(opts: ServerListOptions = {}): PrivilegedResult<URLSearchParams> {
  const params = _filtersToParams(opts.filter || {})
  if (!params.ok) return params
  for (const [key, raw] of Object.entries(opts.filterIn || {})) {
    if (!_COLUMN_RE.test(key)) return _fail('INVALID_REQUEST', 'filterIn contains an invalid column.')
    if (!Array.isArray(raw) || raw.length === 0 || raw.length > _MAX_IN_VALUES) return _fail('INVALID_REQUEST', 'filterIn values are invalid.')
    const values = Array.from(new Set(raw.map((v) => String(v).trim()).filter(Boolean)))
    if (values.length === 0 || values.length > _MAX_IN_VALUES) return _fail('INVALID_REQUEST', 'filterIn values are invalid.')
    params.data.set(key, `in.(${values.map((v) => '"' + v.replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"').join(',')})`)
  }
  for (const [key, range] of Object.entries(opts.filterRange || {})) {
    if (!_COLUMN_RE.test(key)) return _fail('INVALID_REQUEST', 'filterRange contains an invalid column.')
    if (!range || typeof range !== 'object' || Array.isArray(range)) return _fail('INVALID_REQUEST', 'filterRange values are invalid.')
    let present = 0
    for (const op of ['gte', 'lte', 'gt', 'lt'] as const) {
      const value = range[op]
      if (value === undefined || value === null || value === '') continue
      if (typeof value !== 'string' && typeof value !== 'number') return _fail('INVALID_REQUEST', 'filterRange values are invalid.')
      present += 1
      params.data.append(key, `${op}.${String(value)}`)
    }
    if (present === 0) return _fail('INVALID_REQUEST', 'filterRange values are invalid.')
  }
  if (opts.orderBy) {
    if (!_COLUMN_RE.test(opts.orderBy)) return _fail('INVALID_REQUEST', 'orderBy contains an invalid column.')
    params.data.set('order', `${opts.orderBy}.${opts.ascending ? 'asc' : 'desc'}`)
  }
  if (opts.limit !== undefined) {
    const limit = Math.max(1, Math.min(1000, Math.floor(Number(opts.limit))))
    if (!Number.isFinite(limit)) return _fail('INVALID_REQUEST', 'limit is invalid.')
    params.data.set('limit', String(limit))
  }
  if (opts.offset !== undefined) {
    const offset = Math.max(0, Math.floor(Number(opts.offset)))
    if (!Number.isFinite(offset)) return _fail('INVALID_REQUEST', 'offset is invalid.')
    if (offset > 0) params.data.set('offset', String(offset))
  }
  return params
}

function _totalFromRange(headers: Headers, rows: unknown): number {
  const total = Number((headers.get('content-range') || '').split('/')[1])
  return Number.isFinite(total) ? total : (Array.isArray(rows) ? rows.length : 0)
}

function _validateSettingsKeys(keys: string[]): PrivilegedResult<string[]> {
  const clean = Array.from(new Set((keys || []).filter((key) => _SETTING_KEY_RE.test(key))))
  if (clean.length !== keys.length) return _fail('INVALID_REQUEST', 'Settings keys are invalid.')
  return { ok: true, data: clean }
}


function _config(): { url: string; key: string } | null {
  const url = process.env.SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) return null
  return { url: url.replace(/\/+$/, ''), key }
}

function _notConfigured<T>(): PrivilegedResult<T> {
  return _fail('NOT_CONFIGURED', 'Owned privileged server capability is not configured.')
}

async function _serviceRole(pathname: string, init: RequestInit = {}): Promise<PrivilegedResult<any>> {
  if (typeof window !== 'undefined') return _clientContext()
  const cfg = _config()
  if (!cfg) return _notConfigured()
  try {
    const res = await fetch(`${cfg.url}${pathname}`, {
      ...init,
      headers: {
        apikey: cfg.key,
        Authorization: `Bearer ${cfg.key}`,
        'Content-Type': 'application/json',
        ...(init.headers ?? {}),
      },
      cache: 'no-store',
    })
    const text = await res.text().catch(() => '')
    if (!res.ok) return _requestFailed(res.status, text, cfg.key)
    let data: any = null
    try { data = text ? JSON.parse(text) : null } catch { data = null }
    return { ok: true, data }
  } catch {
    return _fail('REQUEST_FAILED', 'Privileged request failed.')
  }
}

function _path(table: string, params?: URLSearchParams): string {
  const q = params && params.toString() ? `?${params.toString()}` : ''
  return `/rest/v1/${encodeURIComponent(table)}${q}`
}

async function _settingsTable(): Promise<PrivilegedResult<string>> {
  const direct = _resolveEntity('store_settings')
  return direct.ok ? direct : { ok: true, data: 'store_settings' }
}

async function _ensureSingleSettingsRow(): Promise<PrivilegedResult<Record<string, unknown>>> {
  const table = await _settingsTable()
  if (!table.ok) return table
  const rows = await _serviceRole(_path(table.data, new URLSearchParams({ select: '*' })), { method: 'GET' })
  if (!rows.ok) return rows
  const list = Array.isArray(rows.data) ? rows.data as Array<Record<string, unknown>> : []
  if (list.length === 1) return { ok: true, data: list[0] }
  if (list.length === 0) {
    const inserted = await _serviceRole(_path(table.data), { method: 'POST', body: JSON.stringify({}), headers: { Prefer: 'return=representation' } })
    if (!inserted.ok) return inserted
    const row = Array.isArray(inserted.data) ? inserted.data[0] : inserted.data
    return { ok: true, data: row || {} }
  }
  const canonical = list[0]
  const id = canonical.id
  if (!id) return _fail('REQUEST_FAILED', 'Settings row could not be consolidated.')
  const merged: Record<string, unknown> = { ...canonical }
  for (const row of list) {
    for (const [key, value] of Object.entries(row)) {
      if (key === 'id') continue
      if (value !== null && value !== undefined && value !== '') merged[key] = value
    }
  }
  const updated = await _serviceRole(_path(table.data, new URLSearchParams({ id: `eq.${String(id)}` })), {
    method: 'PATCH',
    body: JSON.stringify(merged),
    headers: { Prefer: 'return=representation' },
  })
  if (!updated.ok) return updated
  for (const row of list.slice(1)) {
    if (!row.id) continue
    const deleted = await _serviceRole(_path(table.data, new URLSearchParams({ id: `eq.${String(row.id)}` })), { method: 'DELETE' })
    if (!deleted.ok) return deleted
  }
  const out = Array.isArray(updated.data) ? updated.data[0] : updated.data
  return { ok: true, data: out || merged }
}

const data = {
  async get(entity: string, id: string): Promise<PrivilegedResult<any>> {
    if (!id) return _fail('INVALID_REQUEST', 'get requires an id.')
    const table = _resolveEntity(entity)
    if (!table.ok) return table
    const params = new URLSearchParams({ id: `eq.${id}`, limit: '1' })
    const res = await _serviceRole(_path(table.data, params), { method: 'GET' })
    if (!res.ok) return res
    const row = Array.isArray(res.data) ? res.data[0] : null
    return row ? { ok: true, data: row } : _fail('REQUEST_FAILED', 'Row was not found.')
  },

  async list(entity: string, opts: ServerListOptions = {}): Promise<PrivilegedResult<any[] & { total?: number }>> {
    const table = _resolveEntity(entity)
    if (!table.ok) return table
    const params = _listParams(opts)
    if (!params.ok) return params
    const cfg = _config()
    if (!cfg) return _notConfigured()
    try {
      const res = await fetch(`${cfg.url}${_path(table.data, params.data)}`, {
        method: 'GET',
        headers: {
          apikey: cfg.key,
          Authorization: `Bearer ${cfg.key}`,
          'Content-Type': 'application/json',
          Prefer: opts.withCount ? 'return=representation,count=exact' : 'return=representation',
        },
        cache: 'no-store',
      })
      const text = await res.text().catch(() => '')
      if (!res.ok) return _requestFailed(res.status, text, cfg.key)
      let data: any = []
      try { data = text ? JSON.parse(text) : [] } catch { data = [] }
      const rows = Array.isArray(data) ? data : []
      if (opts.withCount) return { ok: true, data: Object.assign(rows, { total: _totalFromRange(res.headers, rows) }) }
      return { ok: true, data: rows }
    } catch {
      return _fail('REQUEST_FAILED', 'Privileged request failed.')
    }
  },

  async insert(entity: string, rows: Record<string, unknown> | Array<Record<string, unknown>>): Promise<PrivilegedResult<any>> {
    const table = _resolveEntity(entity)
    if (!table.ok) return table
    return _serviceRole(_path(table.data), { method: 'POST', body: JSON.stringify(rows), headers: { Prefer: 'return=representation' } })
  },

  async update(entity: string, filters: Record<string, unknown>, patch: Record<string, unknown>): Promise<PrivilegedResult<any>> {
    const table = _resolveEntity(entity)
    if (!table.ok) return table
    const params = _filtersToParams(filters, true)
    if (!params.ok) return params
    const clean = _sanitizePatch(patch)
    if (!clean.ok) return clean
    return _serviceRole(_path(table.data, params.data), { method: 'PATCH', body: JSON.stringify(clean.data), headers: { Prefer: 'return=representation' } })
  },

  async delete(entity: string, filters: Record<string, unknown>): Promise<PrivilegedResult<null>> {
    const table = _resolveEntity(entity)
    if (!table.ok) return table as PrivilegedResult<null>
    const params = _filtersToParams(filters, true)
    if (!params.ok) return params as PrivilegedResult<null>
    const res = await _serviceRole(_path(table.data, params.data), { method: 'DELETE' })
    return res.ok ? { ok: true, data: null } : res
  },

  async adjust(entity: string, id: string, options: ServerAdjustOptions): Promise<PrivilegedResult<any>> {
    const table = _resolveEntity(entity)
    if (!table.ok) return table
    if (!id || !options?.field || !_COLUMN_RE.test(options.field) || !Number.isFinite(Number(options.delta)) || !options.idempotencyKey) {
      return _fail('INVALID_REQUEST', 'adjust requires id, field, delta, and idempotencyKey.')
    }
    return _serviceRole('/rest/v1/rpc/threeedit_atomic_adjust', {
      method: 'POST',
      body: JSON.stringify({
        p_table: table.data,
        p_id: id,
        p_field: options.field,
        p_delta: Number(options.delta),
        p_minimum: options.minimum ?? 0,
        p_idempotency_key: options.idempotencyKey,
      }),
    })
  },

  async rpc(options: ServerRpcOptions): Promise<PrivilegedResult<any>> {
    const fn = String(options?.functionName || '')
    if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(fn)) return _fail('INVALID_REQUEST', 'rpc requires a valid functionName.')
    const params = options?.params && typeof options.params === 'object' && !Array.isArray(options.params) ? options.params : {}
    return _serviceRole(`/rest/v1/rpc/${encodeURIComponent(fn)}`, {
      method: 'POST',
      body: JSON.stringify(params),
    })
  },
}

const settings = {
  async ensureSingleRow(): Promise<PrivilegedResult<Record<string, unknown>>> {
    return _ensureSingleSettingsRow()
  },

  async get(keys: string[]): Promise<PrivilegedResult<Record<string, unknown>>> {
    const valid = _validateSettingsKeys(keys)
    if (!valid.ok) return valid
    const row = await _ensureSingleSettingsRow()
    if (!row.ok) return row
    const out: Record<string, unknown> = {}
    for (const key of valid.data) out[key] = row.data[key] ?? null
    return { ok: true, data: out }
  },

  async patch(payload: Record<string, unknown>): Promise<PrivilegedResult<Record<string, unknown>>> {
    const clean = _sanitizePatch(payload)
    if (!clean.ok) return clean
    const row = await _ensureSingleSettingsRow()
    if (!row.ok) return row
    const id = row.data.id
    if (!id) return _fail('REQUEST_FAILED', 'Settings row could not be updated.')
    const table = await _settingsTable()
    if (!table.ok) return table
    const updated = await _serviceRole(_path(table.data, new URLSearchParams({ id: `eq.${String(id)}` })), {
      method: 'PATCH',
      body: JSON.stringify(clean.data),
      headers: { Prefer: 'return=representation' },
    })
    if (!updated.ok) return updated
    const out = Array.isArray(updated.data) ? updated.data[0] : updated.data
    return { ok: true, data: out || { ...row.data, ...clean.data } }
  },
}

const auth = {
  getUser(accessToken: string): Promise<PrivilegedResult<any>> {
    if (!accessToken) return Promise.resolve(_fail('INVALID_REQUEST', 'getUser requires an access token.'))
    return _serviceRole('/auth/v1/user', { method: 'GET', headers: { Authorization: `Bearer ${accessToken}` } })
  },
  createUser(payload: Record<string, unknown>): Promise<PrivilegedResult<any>> {
    return _serviceRole('/auth/v1/admin/users', { method: 'POST', body: JSON.stringify(payload || {}) })
  },
  listUsers(page = 1, perPage = 50): Promise<PrivilegedResult<any>> {
    const p = Number.isFinite(page) && page > 0 ? Math.floor(page) : 1
    const pp = Number.isFinite(perPage) && perPage > 0 ? Math.min(Math.floor(perPage), 200) : 50
    return _serviceRole(`/auth/v1/admin/users?page=${p}&per_page=${pp}`, { method: 'GET' })
  },
  updateUser(id: string, patch: Record<string, unknown>): Promise<PrivilegedResult<any>> {
    if (!id) return Promise.resolve(_fail('INVALID_REQUEST', 'updateUser requires a user id.'))
    return _serviceRole(`/auth/v1/admin/users/${encodeURIComponent(id)}`, { method: 'PUT', body: JSON.stringify(patch || {}) })
  },
  deleteUser(id: string): Promise<PrivilegedResult<any>> {
    if (!id) return Promise.resolve(_fail('INVALID_REQUEST', 'deleteUser requires a user id.'))
    return _serviceRole(`/auth/v1/admin/users/${encodeURIComponent(id)}`, { method: 'DELETE' })
  },
}

export const threeeditServer = {
  isConfigured(): boolean {
    return typeof window === 'undefined' && _config() !== null
  },
  data,
  settings,
  auth,
  adminCreateUser: auth.createUser,
  adminInsert: data.insert,
  adminUpdate: data.update,
  adminListUsers: auth.listUsers,
  adminUpdateUser: auth.updateUser,
  adminDeleteUser: auth.deleteUser,
}
