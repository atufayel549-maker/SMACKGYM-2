'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { adminFetch } from '@/lib/command/client'
import { REVIEW_DEPENDENCY, type ContentRow } from '@/lib/command/content'
import { ContentDraftEditor, actionClass, fieldClass } from './ContentDraftEditor'

export function LiveContentStudio({ route }: { route: string }) {
  const [rows, setRows] = useState<ContentRow[]>([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [offset, setOffset] = useState(0)
  const [hasMore, setHasMore] = useState(false)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('')
  const [editor, setEditor] = useState<ContentRow | 'new' | null>(route === '/admin/content/create-content' ? 'new' : null)
  const load = useCallback(async () => {
    setLoading(true); setError('')
    try {
      const response = await adminFetch(`/api/admin/content?offset=${offset}`)
      const result = await response.json() as { ok: boolean; items?: ContentRow[]; error?: string; hasMore?: boolean }
      if (!response.ok || !result.ok) { setError(result.error || 'Content could not be loaded.'); return }
      setRows(result.items || []); setHasMore(Boolean(result.hasMore))
    } catch { setError('Content could not be loaded. Please retry.') }
    finally { setLoading(false) }
  }, [offset])
  useEffect(() => { void load() }, [load])
  const blogs = route === '/admin/content/blogs'
  const published = route === '/admin/content/publish'
  const queue = route === '/admin/content/content-queue'
  const overview = route === '/admin/content'
  const visible = rows.filter(row => (!blogs || ['Blog', 'Article'].includes(row.kind)) && (!published || row.status === 'Published') && (!filter || row.status === filter) && `${row.title} ${row.summary} ${row.owner}`.toLowerCase().includes(query.toLowerCase()))
  function saved(row: ContentRow) { setRows(current => [row, ...current.filter(item => item.id !== row.id)]) }
  if (editor) return <ContentDraftEditor initial={editor === 'new' ? null : editor} onSaved={saved} onClose={() => { setEditor(null); void load() }} />
  return <section className="space-y-5">
    <div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-widest text-slate-500">Content Studio</p><h1 className="mt-1 text-2xl font-bold">{blogs ? 'Blogs & articles' : published ? 'Published content' : queue ? 'Editorial queue' : overview ? 'Content overview' : 'Draft library'}</h1><p className="mt-2 text-sm text-slate-600">Saved documents from the content database. Publication and approval controls require the review system.</p></div><button className={actionClass} onClick={() => setEditor('new')}>{blogs ? 'Write a draft' : 'Create draft'}</button></div>
    <nav aria-label="Content workspaces" className="flex flex-wrap gap-2">{[['Overview', '/admin/content'], ['Calendar', '/admin/content/calendar'], ['Queue', '/admin/content/content-queue'], ['Media', '/admin/content/media-library'], ['Exercises', '/admin/content/exercise-library'], ['Blogs', '/admin/content/blogs'], ['Published', '/admin/content/publish']].map(([label, href]) => <Link key={href} aria-current={route === href ? 'page' : undefined} className={`rounded-lg border px-3 py-2 text-xs font-semibold ${route === href ? 'border-lime bg-lime text-black' : 'bg-white'}`} href={href}>{label}</Link>)}</nav>
    {error ? <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-5"><p>{error}</p><button onClick={() => void load()} className="mt-3 rounded border border-red-300 px-3 py-2">Retry loading</button></div> : loading ? <p role="status" className="rounded-xl border bg-white p-8">Loading saved documents…</p> : <>
      {overview && <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{['Draft', 'In review', 'Approved', 'Published'].map(status => <button key={status} onClick={() => setFilter(status)} className="rounded-xl border bg-white p-5 text-left"><span className="text-xs text-slate-500">{status} · this page</span><strong className="mt-2 block text-3xl">{rows.filter(row => row.status === status).length}</strong><span className="mt-2 block text-xs">Show matching documents →</span></button>)}</div>}
      <div className="flex flex-wrap gap-3"><label className="min-w-48 flex-1"><span className="sr-only">Search this page</span><input type="search" className={fieldClass} placeholder="Search this page by title or owner" value={query} onChange={e => setQuery(e.target.value)} /></label><label><span className="sr-only">Document status</span><select className={fieldClass} value={filter} onChange={e => setFilter(e.target.value)}><option value="">All statuses</option>{['Draft', 'In review', 'Approved', 'Scheduled', 'Published'].map(status => <option key={status}>{status}</option>)}</select></label><button className="rounded-lg border bg-white px-4" onClick={() => void load()}>Refresh</button></div>
      <div className="overflow-auto rounded-xl border bg-white"><table className="w-full min-w-[600px] text-left text-sm"><thead className="bg-slate-50 text-xs text-slate-600"><tr>{['Document', 'Format', 'Status', 'Owner', 'Action'].map(label => <th className="px-4 py-3" key={label}>{label}</th>)}</tr></thead><tbody>{visible.map(row => <tr key={row.id} className="border-t"><td className="px-4 py-4"><strong>{row.title}</strong><p className="mt-1 max-w-xs truncate text-xs text-slate-500">{row.summary}</p></td><td className="px-4">{row.kind}</td><td className="px-4">{row.status}</td><td className="px-4">{row.owner || 'Unassigned'}</td><td className="px-4">{row.status === 'Draft' ? <button onClick={() => setEditor(row)} className="rounded-lg border px-3 py-2 font-semibold">Edit draft</button> : <details><summary className="cursor-pointer">Read document</summary><div className="max-w-lg whitespace-pre-wrap py-4">{row.body}</div><p className="text-xs text-slate-500">Read only. Revision history must be connected before changing approved or published material.</p></details>}</td></tr>)}</tbody></table>{!visible.length && <p className="p-10 text-center text-slate-500">No documents match on this page. {published ? 'No publication is implied by this empty view.' : 'Create a draft or adjust your filters.'}</p>}</div>
      <div className="flex items-center justify-between text-xs text-slate-600"><button disabled={!offset} onClick={() => setOffset(Math.max(0, offset - 100))} className="rounded-lg border bg-white px-3 py-2 disabled:opacity-40">Previous page</button><span>Page {offset / 100 + 1} · filters apply to this page</span><button disabled={!hasMore} onClick={() => setOffset(offset + 100)} className="rounded-lg border bg-white px-3 py-2 disabled:opacity-40">Next page</button></div>
    </>}
    <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-5 text-amber-900">{REVIEW_DEPENDENCY} Existing status labels are legacy data, not evidence of completed scientific review.</p>
  </section>
}
