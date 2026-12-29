'use client'

import { useCallback, useEffect, useState, type FormEvent } from 'react'
import type { CommandView as ViewDef } from '@/lib/command'
import { StatusPill } from '@/components/command/CommandBits'

interface RecordRow {
  id: string
  viewKey: string
  title: string
  subtitle: string
  status: string
  detail: string
  mediaUrl?: string
  created: string
}

function fieldClass() {
  return 'w-full rounded-[10px] border border-[#e6eaf0] bg-white px-3 py-2 text-xs text-[#17232c] outline-none placeholder:text-[#a5b0bc] focus:border-[#83bd00]'
}

function labelClass() {
  return 'mb-1 block text-[10px] font-extrabold uppercase tracking-wide text-[#8997a5]'
}

export function LiveRecordsPanel({ view, onClose }: { view: ViewDef; onClose?: () => void }) {
  const [rows, setRows] = useState<RecordRow[] | null>(null)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [editingId, setEditingId] = useState('')
  const [title, setTitle] = useState('')
  const [subtitle, setSubtitle] = useState('')
  const [status, setStatus] = useState('Draft')
  const [detail, setDetail] = useState('')
  const [mediaFile, setMediaFile] = useState<File | null>(null)
  const [mediaPreview, setMediaPreview] = useState('')
  const [uploading, setUploading] = useState(false)
  const [busy, setBusy] = useState(false)

  const load = useCallback(async () => {
    try {
      const response = await fetch(`/api/admin/records?view=${encodeURIComponent(view.key)}`, { cache: 'no-store' })
      const payload = (await response.json()) as { ok?: boolean; records?: RecordRow[]; error?: string }
      if (!response.ok || !payload.ok) {
        setError(payload.error || 'Records could not be loaded right now.')
        setRows([])
        return
      }
      setRows(payload.records ?? [])
    } catch {
      setError('Records could not be loaded right now.')
      setRows([])
    }
  }, [view.key])

  useEffect(() => {
    setRows(null)
    setError('')
    setNotice('')
    void load()
  }, [load])

  function resetForm() {
    setEditingId('')
    setTitle('')
    setSubtitle('')
    setStatus('Draft')
    setDetail('')
    setMediaFile(null)
    setMediaPreview('')
  }

  function openEdit(row: RecordRow) {
    setEditingId(row.id)
    setTitle(row.title)
    setSubtitle(row.subtitle)
    setStatus(row.status || 'Draft')
    setDetail(row.detail)
    setMediaFile(null)
    setMediaPreview(row.mediaUrl || '')
    setError('')
    setNotice('')
  }

  function close() {
    if (onClose) {
      onClose()
      return
    }
    resetForm()
    setError('')
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    const isEdit = editingId !== ''
    setBusy(true)
    setUploading(false)
    setError('')
    setNotice('')
    try {
      let mediaUrl = ''
      if (mediaFile) {
        setUploading(true)
        const body = new FormData()
        body.append('file', mediaFile)
        const uploadResponse = await fetch('/api/admin/upload', { method: 'POST', body })
        const uploadPayload = (await uploadResponse.json()) as { ok?: boolean; url?: string; error?: string }
        if (!uploadResponse.ok || !uploadPayload.ok || !uploadPayload.url) {
          setUploading(false)
          setError(uploadPayload.error || 'The file could not be uploaded — try a smaller image or video.')
          return
        }
        mediaUrl = uploadPayload.url
      }
      const response = await fetch(isEdit ? `/api/admin/records/${editingId}` : '/api/admin/records', {
        method: isEdit ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ viewKey: view.key, title, subtitle, status, detail, mediaUrl }),
      })
      const payload = (await response.json()) as { ok?: boolean; error?: string }
      if (!response.ok || !payload.ok) {
        setError(payload.error || 'Your record could not be saved right now.')
        return
      }
      setNotice(isEdit ? 'Changes saved.' : 'Record saved to your database.')
      resetForm()
      await load()
    } catch {
      setError('Your record could not be saved right now.')
    } finally {
      setBusy(false)
    }
  }

  async function remove(row: RecordRow) {
    if (!window.confirm(`Delete "${row.title}"? This cannot be undone.`)) return
    try {
      const response = await fetch(`/api/admin/records/${row.id}`, { method: 'DELETE' })
      const payload = (await response.json()) as { ok?: boolean; error?: string }
      if (!response.ok || !payload.ok) {
        setError(payload.error || 'The record could not be deleted right now.')
        return
      }
      setNotice('Record deleted.')
      await load()
    } catch {
      setError('The record could not be deleted right now.')
    }
  }

  const isEdit = editingId !== ''

  return (
    <div className="space-y-4">
      <form onSubmit={save} className="space-y-3.5 rounded-[15px] border border-[#e6eaf0] bg-white p-5">
        <p className="text-sm font-black tracking-tight text-[#17232c]">{isEdit ? 'Edit record' : view.action}</p>
        {error && (
          <p className="rounded-[10px] border border-[#f5c6c6] bg-[#fdf3f3] px-3 py-2 text-xs font-semibold text-[#a33]">{error}</p>
        )}
        {notice && (
          <p className="rounded-[10px] border border-[#d9ecc0] bg-[#f3fae8] px-3 py-2 text-xs font-semibold text-[#3d5a10]">{notice}</p>
        )}

        <div>
          <label htmlFor={`rec-title-${view.key}`} className={labelClass()}>Name</label>
          <input
            id={`rec-title-${view.key}`}
            required
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="What is this?"
            className={fieldClass()}
          />
        </div>

        {view.fields.length > 1 && (
          <div>
            <label htmlFor={`rec-sub-${view.key}`} className={labelClass()}>Details</label>
            <input
              id={`rec-sub-${view.key}`}
              value={subtitle}
              onChange={(event) => setSubtitle(event.target.value)}
              placeholder={`${view.fields[1]}…`}
              className={fieldClass()}
            />
          </div>
        )}

        <div>
          <label htmlFor={`rec-status-${view.key}`} className={labelClass()}>Status</label>
          <input
            id={`rec-status-${view.key}`}
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            placeholder="Draft, In review, Approved…"
            className={fieldClass()}
          />
        </div>

        <div>
          <label htmlFor={`rec-media-${view.key}`} className={labelClass()}>Image or video</label>
          <input
            id={`rec-media-${view.key}`}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/quicktime"
            onChange={(event) => {
              const picked = event.target.files?.[0] ?? null
              setMediaFile(picked)
              if (picked) setMediaPreview(URL.createObjectURL(picked))
              else setMediaPreview('')
            }}
            className="block w-full cursor-pointer text-[11px] text-[#394957] file:mr-3 file:cursor-pointer file:rounded-[8px] file:border-0 file:bg-[#f2f5f8] file:px-3 file:py-2 file:text-[11px] file:font-bold file:text-[#17232c] hover:file:bg-[#e9edf2]"
          />
          {mediaPreview && (
            <div className="mt-2 overflow-hidden rounded-[10px] border border-[#e6eaf0] bg-[#f9fafc]">
              {mediaFile?.type.startsWith('video/') || !mediaPreview.startsWith('blob:') && mediaPreview.endsWith('.mp4') ? (
                <video src={mediaPreview} controls className="max-h-52 w-full" />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={mediaPreview} alt="Chosen file preview" className="max-h-52 w-full object-contain" />
              )}
            </div>
          )}
          {!mediaFile && !isEdit && (
            <p className="mt-1 text-[10px] text-[#8997a5]">JPG, PNG, WebP, GIF or MP4 — up to 100 MB. Optional.</p>
          )}
        </div>

        {view.fields.length > 2 && (
          <div>
            <label htmlFor={`rec-detail-${view.key}`} className={labelClass()}>Notes</label>
            <textarea
              id={`rec-detail-${view.key}`}
              rows={4}
              value={detail}
              onChange={(event) => setDetail(event.target.value)}
              placeholder="Anything else worth remembering…"
              className={fieldClass()}
            />
          </div>
        )}

        <p className="text-[11px] text-[#8997a5]">Fields on this screen: {view.fields.join(' · ')}</p>

        <div className="flex items-center gap-2.5">
          <button
            type="submit"
            disabled={busy}
            className="h-9 rounded-[10px] bg-[#c7ff00] px-4 text-xs font-extrabold text-[#1d2a16] transition hover:brightness-95 disabled:opacity-60"
          >
            {busy ? 'Saving…' : isEdit ? 'Save changes' : 'Save record'}
          </button>
          {onClose && (
            <button
              type="button"
              onClick={close}
              className="h-9 rounded-[10px] border border-[#e6eaf0] px-4 text-xs font-bold text-[#394957] hover:bg-[#f6f8fa]"
            >
              Close
            </button>
          )}
        </div>
      </form>

      {rows === null ? (
        <div className="rounded-[10px] border border-dashed border-[#e6eaf0] bg-white px-4 py-8 text-center text-xs text-[#8997a5]">
          Loading your records…
        </div>
      ) : rows.length === 0 ? (
        <div className="rounded-[10px] border border-dashed border-[#e6eaf0] bg-white px-4 py-8 text-center text-xs text-[#8997a5]">
          Nothing saved on this screen yet. Use the form above to add a record — it is stored in your database.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-[10px] border border-[#e6eaf0] bg-white">
          <table className="w-full min-w-[560px] text-left text-xs">
            <thead>
              <tr className="border-b border-[#e6eaf0] bg-[#f9fafc]">
                {['Record', 'Details', 'Status', 'Created', 'Actions'].map((col) => (
                  <th key={col} className="px-3.5 py-2.5 text-[10px] font-extrabold uppercase tracking-wide text-[#8997a5]">{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="border-b border-[#f0f3f7] last:border-0">
                  <td className="px-3.5 py-2.5 font-semibold text-[#17232c]">{row.title}</td>
                  <td className="max-w-[260px] truncate px-3.5 py-2.5 text-[#657381]">{row.subtitle || '—'}</td>
                  <td className="px-3.5 py-2.5"><StatusPill value={row.status || 'Draft'} /></td>
                  <td className="px-3.5 py-2.5 text-[#657381]">{row.created || '—'}</td>
                  <td className="px-3.5 py-2.5">
                    <div className="flex items-center gap-2">
                      <button type="button" onClick={() => openEdit(row)} className="rounded-[8px] border border-[#e6eaf0] px-2.5 py-1 text-[11px] font-bold text-[#394957] hover:bg-[#f6f8fa]">
                        Edit
                      </button>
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
    </div>
  )
}

// records panel
