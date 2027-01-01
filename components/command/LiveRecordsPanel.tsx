'use client'
import { useCallback, useEffect, useState } from 'react'
import type { CommandView } from '@/lib/command'
import { adminFetch } from '@/lib/command/client'

interface Note { id: string; title: string; subtitle: string; detail: string; status: string; created: string }
export function LiveRecordsPanel({ view, onClose }: { view: CommandView; onClose?: () => void }) {
  const [notes, setNotes] = useState<Note[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [more, setMore] = useState(false)
  const load = useCallback(async () => {
    setLoading(true); setError('')
    try {
      const response = await adminFetch(`/api/admin/records?view=${encodeURIComponent(view.key)}`)
      const result = await response.json() as { ok: boolean; records?: Note[]; error?: string; hasMore?: boolean }
      if (!response.ok || !result.ok) { setError(result.error || 'Notes could not be loaded.'); return }
      setNotes(result.records || []); setMore(Boolean(result.hasMore))
    } catch { setError('Notes could not be loaded.') }
    finally { setLoading(false) }
  }, [view.key])
  useEffect(() => { void load() }, [load])
  return <section className="space-y-3 rounded-xl border bg-white p-5">
    <div className="flex items-center justify-between"><h2 className="font-bold">Saved legacy notes</h2><button onClick={onClose} className="rounded border px-3 py-2">Close notes</button></div>
    <p className="text-sm text-slate-600">These records came from the old generic form. Their labels do not confirm an upload approval, payment, invitation, publication or other operational action. They are preserved read only for migration.</p>
    {error ? <div role="alert"><p className="text-red-700">{error}</p><button onClick={() => void load()} className="mt-2 rounded border px-3 py-2">Retry</button></div> : loading ? <p role="status">Loading saved notes…</p> : notes.length ? notes.map(note => <article className="rounded-lg border p-4" key={note.id}><h3 className="font-semibold">{note.title}</h3><p>{note.subtitle}</p><p className="whitespace-pre-wrap text-slate-600">{note.detail}</p><p className="mt-2 text-xs text-slate-500">Legacy label: {note.status || 'None'} · {note.created}</p></article>) : <p>No legacy notes were returned for this workspace.</p>}
    {more && <p className="text-amber-800">Showing the newest 200 notes. Older notes remain in the database.</p>}
  </section>
}
