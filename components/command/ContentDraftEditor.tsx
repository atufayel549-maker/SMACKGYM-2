'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { adminFetch } from '@/lib/command/client'
import { CONTENT_KINDS, EMPTY_DRAFT, REVIEW_DEPENDENCY, slugify, type ContentDraft, type ContentRow } from '@/lib/command/content'

export const fieldClass = 'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-lime/60'
export const actionClass = 'rounded-lg bg-[#C7FF00] px-4 py-2 text-sm font-bold text-[#101212] disabled:cursor-not-allowed disabled:opacity-50'

export function ContentDraftEditor({ initial, onSaved, onClose }: { initial: ContentRow | null; onSaved: (row: ContentRow) => void; onClose: () => void }) {
  const [form, setForm] = useState<ContentDraft>(initial ? { ...initial } : { ...EMPTY_DRAFT })
  const [saved, setSaved] = useState(initial)
  const [busy, setBusy] = useState(false)
  const [dirty, setDirty] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [preview, setPreview] = useState(false)
  const draftId = useRef(initial?.id || '')
  const pending = useRef(false)
  useEffect(() => {
    if (!draftId.current) draftId.current = crypto.randomUUID()
    if (!dirty) return
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = '' }
    const navigate = (event: MouseEvent) => {
      if (!(event.target instanceof Element) || !event.target.closest('a[href]')) return
      if (!window.confirm('This draft has unsaved changes. Leave without saving?')) { event.preventDefault(); event.stopPropagation() }
    }
    window.addEventListener('beforeunload', warn)
    document.addEventListener('click', navigate, true)
    return () => { window.removeEventListener('beforeunload', warn); document.removeEventListener('click', navigate, true) }
  }, [dirty])
  function change(key: keyof ContentDraft, value: string) { setForm(current => ({ ...current, [key]: value })); setDirty(true); setNotice('') }
  async function save(event: FormEvent) {
    event.preventDefault()
    if (pending.current) return
    pending.current = true; setBusy(true); setError(''); setNotice('')
    try {
      const response = await adminFetch(saved ? `/api/admin/content/${saved.id}` : '/api/admin/content', {
        method: saved ? 'PATCH' : 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, id: draftId.current, updatedAt: saved?.updatedAt, status: 'Draft' }),
      })
      const result = await response.json() as { ok: boolean; item?: ContentRow; error?: string }
      if (!response.ok || !result.ok || !result.item) { setError(result.error || 'Save was not confirmed. Keep your draft text.'); return }
      setSaved(result.item); setDirty(false); setNotice('Draft saved.'); onSaved(result.item)
    } catch { setError('Save was not confirmed. Your text remains here.') }
    finally { pending.current = false; setBusy(false) }
  }
  return <form onSubmit={save} className="space-y-5 rounded-xl border border-slate-200 bg-white p-5 md:p-7">
    <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-xl font-bold">{initial ? 'Edit draft' : 'Create a draft'}</h2><span className="text-xs text-slate-600">{dirty ? 'Unsaved changes' : saved ? 'Saved draft' : 'Not saved'} · Manual save</span></div>
    {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-red-800">{error}</p>}
    {notice && <p role="status" className="rounded-lg bg-green-50 p-3 text-green-800">{notice}</p>}
    <div className="grid gap-4 md:grid-cols-2">
      <label className="space-y-1 md:col-span-2"><span className="font-semibold">Title</span><input required maxLength={200} value={form.title} onChange={e => change('title', e.target.value)} className={fieldClass} /></label>
      <label className="space-y-1"><span className="font-semibold">Format</span><select value={form.kind} onChange={e => change('kind', e.target.value)} className={fieldClass}>{CONTENT_KINDS.map(kind => <option key={kind}>{kind}</option>)}</select></label>
      <label className="space-y-1"><span className="font-semibold">Brand</span><input required maxLength={100} value={form.brand} onChange={e => change('brand', e.target.value)} className={fieldClass} /></label>
      <label className="space-y-1"><span className="font-semibold">Slug</span><input maxLength={120} placeholder={slugify(form.title) || 'generated-from-title'} value={form.slug} onChange={e => change('slug', e.target.value)} className={fieldClass} /></label>
      <label className="space-y-1"><span className="font-semibold">Intended destination</span><input required maxLength={100} value={form.destination} onChange={e => change('destination', e.target.value)} className={fieldClass} /><span className="text-xs text-slate-500">Planning field; does not distribute to this platform.</span></label>
    </div>
    <label className="block space-y-1"><span className="font-semibold">Summary</span><textarea rows={3} maxLength={1000} value={form.summary} onChange={e => change('summary', e.target.value)} className={fieldClass} /></label>
    <div className="flex items-center justify-between"><label htmlFor="draft-body" className="font-semibold">Draft text</label><span className="text-xs text-slate-600">{form.body.trim() ? form.body.trim().split(/\s+/).length : 0} words</span></div>
    <textarea id="draft-body" rows={14} maxLength={100000} value={form.body} onChange={e => change('body', e.target.value)} className={fieldClass} />
    <p className="rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-900">{REVIEW_DEPENDENCY} Media selection, evidence linking and automatic draft saving are not connected yet.</p>
    <div className="flex flex-wrap gap-3"><button disabled={busy} className={actionClass}>{busy ? 'Saving…' : 'Save draft'}</button><button type="button" onClick={() => setPreview(value => !value)} className="rounded-lg border px-4 py-2">{preview ? 'Hide preview' : 'Preview text'}</button><button type="button" disabled={busy} onClick={() => { if (!dirty || window.confirm('Leave without saving your changes?')) onClose() }} className="rounded-lg border px-4 py-2">Back to list</button></div>
    {preview && <article className="rounded-xl border border-slate-200 bg-slate-50 p-6"><p className="text-xs text-slate-500">Draft preview · not published</p><h2 className="mt-3 text-2xl font-bold">{form.title}</h2><p className="my-4 font-semibold">{form.summary}</p><div className="whitespace-pre-wrap leading-7">{form.body}</div></article>}
  </form>
}
