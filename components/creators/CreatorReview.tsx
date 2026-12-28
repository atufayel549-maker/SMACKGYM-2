'use client'

import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { APPLICATION_ENTITY, REVIEW_ENTITY, creatorType } from '@/lib/creators'
import { threeedit } from '@/lib/threeedit'

type Row = Record<string, unknown>
const statusLabels: Record<string, string> = { awaiting_review: 'Awaiting human review', reviewing: 'Reviewing', contacted: 'Contacted', closed: 'Closed' }

export function CreatorReview() {
  const [access, setAccess] = useState<'loading' | 'offline' | 'login' | 'denied' | 'admin'>('loading')
  const [applications, setApplications] = useState<Row[]>([])
  const [reviews, setReviews] = useState<Row[]>([])
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [offset, setOffset] = useState(0)
  const epoch = useRef(0)

  const load = useCallback(async () => {
    const version = ++epoch.current
    setApplications([])
    setReviews([])
    setError('')
    setAccess('loading')
    try {
      if (!threeedit.config.isLive) { setAccess('offline'); return }
      const session = await threeedit.auth.getSession()
      if (version !== epoch.current) return
      if (!session) { setAccess('login'); return }
      if (!threeedit.roles.isAdmin(session)) { setAccess('denied'); return }
      const result = await threeedit.data.list(APPLICATION_ENTITY, { orderBy: 'created_at', ascending: false, limit: 20, offset })
      if (version !== epoch.current) return
      if (!result.ok) throw new Error('unavailable')
      const records = Array.isArray(result.data) ? result.data as Row[] : []
      const ids = records.map((row) => String(row.id))
      const history = ids.length ? await threeedit.data.list(REVIEW_ENTITY, { filterIn: { application_id: ids }, orderBy: 'created_at', ascending: false }) : { ok: true, data: [] }
      if (version !== epoch.current) return
      if (!history.ok) throw new Error('unavailable')
      setApplications(records)
      setReviews(Array.isArray(history.data) ? history.data as Row[] : [])
      setAccess('admin')
    } catch {
      if (version === epoch.current) { setAccess('denied'); setError('The review queue could not be loaded. Check your administrator access and try again.') }
    }
  }, [offset])

  useEffect(() => {
    void load().catch(() => setError('The review queue is unavailable.'))
    const unsubscribe = threeedit.auth.onSessionChange(() => { void load().catch(() => setError('Please sign in again.')) })
    const focus = () => { void load().catch(() => setError('Please sign in again.')) }
    window.addEventListener('focus', focus)
    return () => { ++epoch.current; unsubscribe(); window.removeEventListener('focus', focus) }
  }, [load])

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    setBusy(true)
    setError('')
    try {
      const result = await threeedit.auth.login(String(data.get('email')), String(data.get('password')))
      form.reset()
      if (!result.ok) { setError('Sign-in failed. Check your details and account confirmation.'); return }
      await load()
    } catch { setError('Sign-in is temporarily unavailable.') } finally { setBusy(false) }
  }

  async function review(id: string, status: string) {
    if (busy || !['reviewing', 'contacted', 'closed'].includes(status)) return
    setBusy(true)
    setError('')
    try {
      const session = await threeedit.auth.getSession()
      if (!threeedit.roles.isAdmin(session)) { ++epoch.current; setApplications([]); setReviews([]); setAccess('denied'); return }
      const result = await threeedit.data.create(REVIEW_ENTITY, { application_id: id, status })
      if (!result.ok) throw new Error('unavailable')
      await load()
    } catch { setError('The review update was not saved. Please try again.') } finally { setBusy(false) }
  }

  return (
    <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8">
      <p className="eyebrow">Restricted · Programme administrators</p>
      <h1 className="display-title mt-5 text-5xl">Creator application review</h1>
      <p className="mt-5 text-sm leading-6 text-muted">Internal review only. Recording progress does not approve an applicant, assign an agreement or activate a commission.</p>
      {error && <p role="alert" className="mt-6 rounded-xl border border-red-300/30 p-4 text-sm text-red-200">{error}</p>}
      {access === 'loading' && <p role="status" className="mt-8 text-muted">Checking access…</p>}
      {access === 'offline' && <p className="mt-8 rounded-xl border border-line bg-surface p-6 text-sm leading-6 text-muted">The live review queue is not connected yet. No applicant data is loaded in this preview.</p>}
      {access === 'denied' && <div className="mt-8"><p className="text-muted">An authorised administrator account is required.</p><Button className="mt-4" onClick={() => { void load().catch(() => setError('Access could not be checked.')) }}>Check access again</Button></div>}
      {access === 'login' && <form onSubmit={login} className="mt-8 max-w-md space-y-5 rounded-xl border border-line bg-surface p-6">
        <div><label htmlFor="review-email" className="mb-2 block text-sm">Administrator email</label><input id="review-email" name="email" type="email" autoComplete="username" required className="field-shell" /></div>
        <div><label htmlFor="review-password" className="mb-2 block text-sm">Password</label><input id="review-password" name="password" type="password" autoComplete="current-password" required className="field-shell" /></div>
        <Button type="submit" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</Button>
      </form>}
      {access === 'admin' && <div className="mt-10 space-y-5">
        <div className="flex items-center justify-between gap-4"><p className="text-sm text-muted">Applications {offset + (applications.length ? 1 : 0)}–{offset + applications.length}</p><Button variant="secondary" disabled={busy} onClick={() => { void load().catch(() => setError('Could not refresh.')) }}>Refresh</Button></div>
        {!applications.length && <p className="rounded-xl border border-line p-6 text-muted">No applications on this page.</p>}
        {applications.map((row) => {
          const id = String(row.id)
          const latest = reviews.find((item) => item.application_id === id)
          const status = latest ? String(latest.status) : 'awaiting_review'
          return <article key={id} className="rounded-xl border border-line bg-surface p-6">
            <div className="flex flex-wrap justify-between gap-3"><h2 className="text-xl font-semibold">{String(row.full_name)}</h2><span className="text-xs text-lime">{statusLabels[status] ?? 'Review recorded'}</span></div>
            <p className="mt-2 text-sm text-muted">{creatorType(String(row.partnership_type))?.label ?? 'Partnership application'}</p>
            <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2">{[
              ['Email', row.email], ['Country', row.country], ['Organisation', row.organisation], ['Platform', row.primary_platform], ['Profile URL', row.profile_url], ['Audience', row.audience_size], ['Interests', row.interests], ['Submitted', row.created_at], ['Additional information', row.additional_information],
            ].map(([label, value]) => <div key={String(label)} className="min-w-0"><dt className="text-xs text-muted">{String(label)}</dt><dd className="mt-1 whitespace-pre-wrap break-words">{value ? String(value) : 'Not supplied'}</dd></div>)}</dl>
            <label htmlFor={`review-${id}`} className="mt-6 block text-xs text-muted">Record review progress</label>
            <select id={`review-${id}`} value={status} disabled={busy} onChange={(event) => { void review(id, event.target.value).catch(() => setError('Update failed.')) }} className="field-shell mt-2 max-w-sm"><option value="awaiting_review" disabled>Awaiting human review</option><option value="reviewing">Reviewing</option><option value="contacted">Contacted</option><option value="closed">Closed</option></select>
          </article>
        })}
        <div className="flex justify-between"><Button variant="secondary" disabled={busy || offset === 0} onClick={() => setOffset(Math.max(0, offset - 20))}>Previous</Button><Button variant="secondary" disabled={busy || applications.length < 20} onClick={() => setOffset(offset + 20)}>Next</Button></div>
      </div>}
      <Link href="/creators" className="mt-10 inline-block text-sm text-lime">Back to Creator Programme</Link>
    </div>
  )
}
