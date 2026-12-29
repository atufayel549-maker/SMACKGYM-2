'use client'

import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { BrandTag, GateNote, StatusPill } from '@/components/command/CommandBits'

interface ContentRow {
  id: string
  title: string
  slug: string
  kind: string
  summary: string
  body: string
  status: string
  destination: string
  owner: string
  brand: string
  created: string
}

const KINDS = ['Blog', 'Article', 'Video', 'Guide', 'Campaign'] as const
const STATUSES = ['Draft', 'In review', 'Approved', 'Published'] as const

type Mode = 'list' | 'create' | 'edit'

interface FormState {
  title: string
  slug: string
  kind: string
  summary: string
  body: string
  status: string
  destination: string
}

const EMPTY_FORM: FormState = {
  title: '',
  slug: '',
  kind: 'Blog',
  summary: '',
  body: '',
  status: 'Draft',
  destination: '',
}

function fieldClass() {
  return 'w-full rounded-[10px] border border-[#e6eaf0] bg-white px-3 py-2 text-xs text-[#17232c] outline-none placeholder:text-[#a5b0bc] focus:border-[#83bd00]'
}

function labelClass() {
  return 'mb-1 block text-[10px] font-extrabold uppercase tracking-wide text-[#8997a5]'
}

export function LiveContentStudio({ route }: { route: string }) {
  const [rows, setRows] = useState<ContentRow[] | null>(null)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [mode, setMode] = useState<Mode>('list')
  const [editingId, setEditingId] = useState('')
  const [form, setForm] = useState<FormState>(EMPTY_FORM)
  const [busy, setBusy] = useState(false)

  const load = useCallback(async () => {
    try {
      const response = await fetch('/api/admin/content', { cache: 'no-store' })
      const payload = (await response.json()) as { ok?: boolean; items?: ContentRow[]; error?: string }
      if (!response.ok || !payload.ok) {
        setError(payload.error || 'Content could not be loaded right now.')
        setRows([])
        return
      }
      setRows(payload.items ?? [])
    } catch {
      setError('Content could not be loaded right now.')
      setRows([])
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  function startCreate() {
    setMode('create')
    setEditingId('')
    setForm(EMPTY_FORM)
    setError('')
    setNotice('')
  }

  function startEdit(row: ContentRow) {
    setMode('edit')
    setEditingId(row.id)
    setForm({
      title: row.title,
      slug: row.slug,
      kind: row.kind || 'Blog',
      summary: row.summary,
      body: row.body,
      status: row.status || 'Draft',
      destination: row.destination,
    })
    setError('')
    setNotice('')
  }

  function cancel() {
    setMode('list')
    setEditingId('')
    setForm(EMPTY_FORM)
    setError('')
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    setBusy(true)
    setError('')
    setNotice('')
    try {
      const isEdit = mode === 'edit'
      const response = await fetch(isEdit ? `/api/admin/content/${editingId}` : '/api/admin/content', {
        method: isEdit ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const payload = (await response.json()) as { ok?: boolean; error?: string }
      if (!response.ok || !payload.ok) {
        setError(payload.error || 'Your content could not be saved right now.')
        return
      }
      setNotice(isEdit ? 'Changes saved to the database.' : 'Content saved to the database.')
      cancel()
      await load()
    } catch {
      setError('Your content could not be saved right now.')
    } finally {
      setBusy(false)
    }
  }

  async function changeStatus(row: ContentRow, status: string) {
    try {
      const response = await fetch(`/api/admin/content/${row.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })
      const payload = (await response.json()) as { ok?: boolean; error?: string }
      if (!response.ok || !payload.ok) {
        setError(payload.error || 'Status could not be updated right now.')
        return
      }
      setNotice(`${row.title} is now ${status.toLowerCase()}.`)
      await load()
    } catch {
      setError('Status could not be updated right now.')
    }
  }

  async function remove(row: ContentRow) {
    if (!window.confirm(`Delete "${row.title}"? This cannot be undone.`)) return
    try {
      const response = await fetch(`/api/admin/content/${row.id}`, { method: 'DELETE' })
      const payload = (await response.json()) as { ok?: boolean; error?: string }
      if (!response.ok || !payload.ok) {
        setError(payload.error || 'Content could not be deleted right now.')
        return
      }
      setNotice('Content deleted.')
      await load()
    } catch {
      setError('Content could not deleted right now.')
    }
  }

  if (mode !== 'list') {
    return (
      <div className="space-y-4">
        <form onSubmit={save} className="space-y-3.5 rounded-[15px] border border-[#e6eaf0] bg-white p-5">
          <p className="text-sm font-black tracking-tight text-[#17232c]">
            {mode === 'edit' ? 'Edit content' : 'New content'}
          </p>
          {error && (
            <p className="rounded-[10px] border border-[#f5c6c6] bg-[#fdf3f3] px-3 py-2 text-xs font-semibold text-[#a33]">{error}</p>
          )}
          {notice && (
            <p className="rounded-[10px] border border-[#d9ecc0] bg-[#f3fae8] px-3 py-2 text-xs font-semibold text-[#3d5a10]">{notice}</p>
          )}

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="content-title" className={labelClass()}>Title</label>
              <input
                id="content-title"
                required
                value={form.title}
                onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
                placeholder="e.g. 5 ways to recover faster between sessions"
                className={fieldClass()}
              />
            </div>
            <div>
              <label htmlFor="content-slug" className={labelClass()}>Slug</label>
              <input
                id="content-slug"
                value={form.slug}
                onChange={(event) => setForm((current) => ({ ...current, slug: event.target.value }))}
                placeholder="recover-faster-between-sessions"
                className={fieldClass()}
              />
            </div>
            <div>
              <label htmlFor="content-kind" className={labelClass()}>Format</label>
              <select
                id="content-kind"
                value={form.kind}
                onChange={(event) => setForm((current) => ({ ...current, kind: event.target.value }))}
                className={fieldClass()}
              >
                {KINDS.map((kind) => (
                  <option key={kind} value={kind}>{kind}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="content-status" className={labelClass()}>Status</label>
              <select
                id="content-status"
                value={form.status}
                onChange={(event) => setForm((current) => ({ ...current, status: event.target.value }))}
                className={fieldClass()}
              >
                {STATUSES.map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="content-destination" className={labelClass()}>Destination</label>
              <input
                id="content-destination"
                value={form.destination}
                onChange={(event) => setForm((current) => ({ ...current, destination: event.target.value }))}
                placeholder="Website blog, email, social…"
                className={fieldClass()}
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="content-summary" className={labelClass()}>Summary</label>
              <input
                id="content-summary"
                value={form.summary}
                onChange={(event) => setForm((current) => ({ ...current, summary: event.target.value }))}
                placeholder="One line that describes this piece"
                className={fieldClass()}
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="content-body" className={labelClass()}>Body</label>
              <textarea
                id="content-body"
                rows={8}
                value={form.body}
                onChange={(event) => setForm((current) => ({ ...current, body: event.target.value }))}
                placeholder="Write the full content here…"
                className={fieldClass()}
              />
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="submit"
              disabled={busy}
              className="h-9 rounded-[10px] bg-[#c7ff00] px-4 text-xs font-extrabold text-[#1d2a16] transition hover:brightness-95 disabled:opacity-60"
            >
              {busy ? 'Saving…' : mode === 'edit' ? 'Save changes' : 'Save content'}
            </button>
            <button
              type="button"
              onClick={cancel}
              className="h-9 rounded-[10px] border border-[#e6eaf0] px-4 text-xs font-bold text-[#394957] hover:bg-[#f6f8fa]"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    )
  }

  if (rows === null) {
    return (
      <div className="rounded-[10px] border border-dashed border-[#e6eaf0] bg-white px-4 py-8 text-center text-xs text-[#8997a5]">
        Loading your content…
      </div>
    )
  }

  const isBlogs = route === '/admin/content/blogs'
  const isPublish = route === '/admin/content/publish'
  const heading = isBlogs ? 'Your blogs' : isPublish ? 'Published & scheduled' : 'Content library'
  const subtitle = isBlogs
    ? 'Everything you create, edit and publish lives here — stored in your database, not a demo.'
    : isPublish
      ? 'Track what is live, approved or still in draft across every destination.'
      : 'Create, edit and move content through its lifecycle. All records are real and saved to your database.'

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-lg font-black tracking-tight text-[#17232c]">{heading}</h2>
          <p className="mt-1 max-w-2xl text-xs leading-5 text-[#657381]">{subtitle}</p>
        </div>
        <button
          type="button"
          onClick={startCreate}
          className="h-9 shrink-0 rounded-[10px] bg-[#c7ff00] px-4 text-xs font-extrabold text-[#1d2a16] transition hover:brightness-95"
        >
          {isBlogs ? 'Create blog' : isPublish ? 'Create content' : 'New content'}
        </button>
      </div>

      {error && (
        <p className="rounded-[10px] border border-[#f5c6c6] bg-[#fdf3f3] px-3 py-2 text-xs font-semibold text-[#a33]">{error}</p>
      )}
      {notice && (
        <p className="rounded-[10px] border border-[#d9ecc0] bg-[#f3fae8] px-3 py-2 text-xs font-semibold text-[#3d5a10]">{notice}</p>
      )}

      {isPublish ? (
        <div className="space-y-2">
          {rows.length === 0 && (
            <div className="rounded-[10px] border border-dashed border-[#e6eaf0] bg-white px-4 py-8 text-center text-xs text-[#8997a5]">
              Nothing published yet. Create content and move it to Published when it is ready.
            </div>
          )}
          {rows.map((row) => (
            <div key={row.id} className="flex flex-wrap items-center gap-3 rounded-[10px] border border-[#e6eaf0] bg-white px-4 py-3">
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-bold text-[#17232c]">{row.title}</p>
                <p className="text-[11px] text-[#657381]">{row.kind}{row.destination ? ` · ${row.destination}` : ''} · created {row.created || '—'}</p>
              </div>
              <select
                aria-label={`Status for ${row.title}`}
                value={row.status}
                onChange={(event) => void changeStatus(row, event.target.value)}
                className="rounded-[8px] border border-[#e6eaf0] bg-white px-2 py-1 text-[11px] font-bold text-[#394957]"
              >
                {STATUSES.map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
              <button type="button" onClick={() => startEdit(row)} className="rounded-[8px] border border-[#e6eaf0] px-2.5 py-1 text-[11px] font-bold text-[#394957] hover:bg-[#f6f8fa]">
                Edit
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-[10px] border border-[#e6eaf0] bg-white">
          <table className="w-full min-w-[640px] text-left text-xs">
            <thead>
              <tr className="border-b border-[#e6eaf0] bg-[#f9fafc]">
                {['Content', 'Format', 'Status', 'Created', 'Actions'].map((col) => (
                  <th key={col} className="px-3.5 py-2.5 text-[10px] font-extrabold uppercase tracking-wide text-[#8997a5]">{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center text-xs text-[#8997a5]">
                    No content yet. Click "{isBlogs ? 'Create blog' : 'New content'}" to write your first piece — it will appear here and be saved to your database.
                  </td>
                </tr>
              )}
              {rows.map((row) => (
                <tr key={row.id} className="border-b border-[#f0f3f7] last:border-0">
                  <td className="px-3.5 py-2.5">
                    <p className="font-semibold text-[#17232c]">{row.title}</p>
                    {row.summary && <p className="mt-0.5 max-w-[360px] truncate text-[11px] text-[#8997a5]">{row.summary}</p>}
                  </td>
                  <td className="px-3.5 py-2.5 text-[#657381]">{row.kind || 'Content'}</td>
                  <td className="px-3.5 py-2.5"><StatusPill value={row.status || 'Draft'} /></td>
                  <td className="px-3.5 py-2.5 text-[#657381]">{row.created || '—'}</td>
                  <td className="px-3.5 py-2.5">
                    <div className="flex items-center gap-2">
                      <button type="button" onClick={() => startEdit(row)} className="rounded-[8px] border border-[#e6eaf0] px-2.5 py-1 text-[11px] font-bold text-[#394957] hover:bg-[#f6f8fa]">
                        Edit
                      </button>
                      {row.status !== 'Published' && (
                        <button type="button" onClick={() => void changeStatus(row, 'Published')} className="rounded-[8px] bg-[#17232c] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-black">
                          Publish
                        </button>
                      )}
                      <button type="button" onClick={() => void remove(row)} className="rounded-[8px] border border-[#f5c6c6] px-2.5 py-1 text-[11px] font-bold text-[#a33] hover:bg-[#fdf3f3]">
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <GateNote text="Records are stored in your project database. Publishing here marks content live in the dashboard; connecting it to public pages is a separate step." />
    </div>
  )
}
