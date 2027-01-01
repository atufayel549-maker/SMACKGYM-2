'use client'

import { useEffect, useState } from 'react'
import { BrandTag, StatusPill } from '@/components/command/CommandBits'
import { adminFetch } from '@/lib/command/client'

interface ApplicationRow {
  id: string
  name: string
  type: string
  organisation: string
  email: string
  country: string
  platform: string
  audience: string
  interests: string
  created: string
}

const COLUMNS = ['Review status unavailable'] as const
type Column = (typeof COLUMNS)[number]

function columnFor(): Column {
  return COLUMNS[0]
}

export function LiveApplications() {
  const [rows, setRows] = useState<ApplicationRow[] | null>(null)
  const [error, setError] = useState('')
  const [hasMore, setHasMore] = useState(false)

  useEffect(() => {
    let active = true
    async function load() {
      try {
        const response = await adminFetch('/api/admin/applications')
        const payload = (await response.json()) as { ok?: boolean; applications?: ApplicationRow[]; hasMore?: boolean }
        if (!active) return
        if (!response.ok || !payload.ok) {
          setError('Live applications could not be loaded right now.')
          setRows([])
          return
        }
        setRows(payload.applications ?? [])
        setHasMore(Boolean(payload.hasMore))
      } catch {
        if (active) {
          setError('Live applications could not be loaded right now.')
          setRows([])
        }
      }
    }
    void load()
    return () => { active = false }
  }, [])

  if (rows === null) {
    return (
      <div className="rounded-[10px] border border-dashed border-[#e6eaf0] bg-white px-4 py-8 text-center text-xs text-[#8997a5]">
        Loading live applications…
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-[10px] border border-[#ffd6d6] bg-[#fff5f5] px-4 py-6 text-center text-xs font-semibold text-[#8a2b2b]">
        {error}
      </div>
    )
  }

  if (!rows.length) {
    return (
      <div className="rounded-[10px] border border-dashed border-[#e6eaf0] bg-white px-4 py-10 text-center">
        <p className="text-sm font-extrabold text-[#17232c]">No applications yet</p>
        <p className="mx-auto mt-1.5 max-w-md text-xs leading-5 text-[#657381]">
          No stored applications were returned. Public creator intake is currently disabled.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <p className="rounded-lg bg-amber-50 p-3 text-amber-900">Stored applications only. Review history is not connected to this view; no approval status is inferred. Public intake is disabled.{hasMore ? ' Showing the newest 200 applications.' : ''}</p>
      <div className="grid gap-3 md:grid-cols-3">
        {COLUMNS.map((column) => {
          const cards = rows.filter(() => columnFor() === column)
          return (
            <div key={column} className="rounded-[15px] border border-[#e6eaf0] bg-[#f9fafc] p-3">
              <p className="mb-2.5 flex items-center justify-between text-[11px] font-extrabold uppercase tracking-wide text-[#657381]">
                {column}
                <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#8997a5]">{cards.length}</span>
              </p>
              <div className="space-y-2">
                {cards.map((row) => (
                  <article key={row.id} className="rounded-[10px] border border-[#e6eaf0] bg-white p-3 shadow-[0_6px_24px_rgba(21,34,45,.035)]">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs font-bold text-[#17232c]">{row.name}</p>
                      <StatusPill value={column} />
                    </div>
                    <p className="mt-1 text-[11px] leading-5 text-[#657381]">
                      {row.type}{row.organisation ? ` · ${row.organisation}` : ''}{row.country ? ` · ${row.country}` : ''}
                    </p>
                    {row.platform && <p className="mt-0.5 text-[11px] text-[#657381]">{row.platform}{row.audience ? ` · ${row.audience}` : ''}</p>}
                    {row.email && <p className="mt-0.5 truncate text-[11px] text-[#8997a5]">{row.email}</p>}
                    <div className="mt-2 flex items-center justify-between">
                      <BrandTag brand="SMACKGYM" />
                      <span className="text-[10px] text-[#8997a5]">{row.created}</span>
                    </div>
                  </article>
                ))}
                {!cards.length && (
                  <p className="rounded-[10px] border border-dashed border-[#e6eaf0] px-3 py-4 text-center text-[11px] text-[#8997a5]">Empty</p>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
