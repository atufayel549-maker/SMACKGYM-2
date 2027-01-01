'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { adminFetch } from '@/lib/command/client'
import { EMPTY_DRAFT, parseDraft, type ContentDraft, type ContentRow } from '@/lib/command/content'

function initialDraft(row: ContentRow | null): ContentDraft {
  if (!row) return { ...EMPTY_DRAFT, evidence: [] }
  return { title: row.title, slug: row.slug, kind: row.kind, summary: row.summary, body: row.body, destination: row.destination, brand: row.brand, evidence: row.evidence, rightsConfirmed: row.rightsConfirmed }
}

export function useContentDraft(initial: ContentRow | null, onSaved: (row: ContentRow) => void) {
  const [form, setForm] = useState<ContentDraft>(() => initialDraft(initial))
  const [saved, setSaved] = useState(initial)
  const [dirty, setDirty] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [conflict, setConflict] = useState(false)
  const generation = useRef(0), pending = useRef(false), draftId = useRef(initial?.id || '')
  const savedRef = useRef(initial), onSavedRef = useRef(onSaved)
  const retry = useRef<{ path: string; method: string; body: string; generation: number } | null>(null)
  onSavedRef.current = onSaved

  function change<K extends keyof ContentDraft>(key: K, value: ContentDraft[K]) {
    generation.current++
    setForm(current => ({ ...current, [key]: value })); setDirty(true); setError(''); setNotice('')
  }
  const save = useCallback(async () => {
    if (pending.current || conflict) return
    if (!retry.current) {
      const parsed = parseDraft({ ...form, status: 'Draft' })
      if (!parsed.ok) { setError(parsed.error); return }
      if (!draftId.current) draftId.current = crypto.randomUUID()
      retry.current = {
        path: savedRef.current ? `/api/admin/content/${draftId.current}` : '/api/admin/content',
        method: savedRef.current ? 'PATCH' : 'POST', generation: generation.current,
        body: JSON.stringify({ ...parsed.draft, id: draftId.current, expectedVersion: savedRef.current?.version || 0, requestId: crypto.randomUUID(), status: 'Draft' }),
      }
    }
    const attempt = retry.current
    pending.current = true; setBusy(true); setError(''); setNotice('')
    try {
      const response = await adminFetch(attempt.path, { method: attempt.method, headers: { 'Content-Type': 'application/json' }, body: attempt.body })
      const result = await response.json() as { ok: boolean; item?: ContentRow; error?: string }
      if (!response.ok || !result.ok || !result.item) {
        if (response.status === 409) setConflict(true)
        if (response.status < 500) retry.current = null
        setError(result.error || 'Save was not confirmed. Your text remains in this editor.'); return
      }
      retry.current = null; savedRef.current = result.item; setSaved(result.item)
      const current = generation.current === attempt.generation
      setDirty(!current); setNotice(current ? `Saved revision ${result.item.revision}.` : 'Earlier changes saved. Saving your latest edits next…')
      onSavedRef.current(result.item)
    } catch { setError('Save was not confirmed. Retry to safely check the same save request.') }
    finally { pending.current = false; setBusy(false) }
  }, [form, conflict])

  useEffect(() => {
    if (!dirty || busy || error || conflict || !form.title.trim()) return
    const timer = setTimeout(() => { void save() }, 1800)
    return () => clearTimeout(timer)
  }, [dirty, busy, error, conflict, form, save])

  useEffect(() => {
    if (!dirty && !busy) return
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = '' }
    const navigate = (event: MouseEvent) => {
      if (!(event.target instanceof Element) || !event.target.closest('a[href]')) return
      if (!window.confirm('This draft has unsaved changes. Leave without saving?')) { event.preventDefault(); event.stopPropagation() }
    }
    window.addEventListener('beforeunload', warn); document.addEventListener('click', navigate, true)
    return () => { window.removeEventListener('beforeunload', warn); document.removeEventListener('click', navigate, true) }
  }, [dirty, busy])

  function download() {
    const file = new Blob([JSON.stringify(form, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(file)
    const link = document.createElement('a'); link.href = url; link.download = 'smack-content-draft.json'; link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  return { form, saved, dirty, busy, error, notice, conflict, change, save, download }
}
