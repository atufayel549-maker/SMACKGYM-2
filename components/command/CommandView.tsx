import { BrandTag, GateNote, StatusPill } from '@/components/command/CommandBits'
import { useState } from 'react'
import { LiveRecordsPanel } from '@/components/command/LiveRecordsPanel'
import type { CommandRow, CommandView as ViewDef } from '@/lib/command'

function RowList({ view }: { view: ViewDef }) {
  if (!view.rows.length) {
    return (
      <div className="rounded-[10px] border border-dashed border-[#e6eaf0] bg-white px-4 py-8 text-center text-xs text-[#8997a5]">
        No example records are included in this design reference.
      </div>
    )
  }
  return (
    <div className="overflow-x-auto rounded-[10px] border border-[#e6eaf0] bg-white">
      <table className="w-full min-w-[560px] text-left text-xs">
        <thead>
          <tr className="border-b border-[#e6eaf0] bg-[#f9fafc]">
            {view.cols.map((col) => (
              <th key={col} className="px-3.5 py-2.5 text-[10px] font-extrabold uppercase tracking-wide text-[#8997a5]">
                {col}
              </th>
            ))}
            <th className="px-3.5 py-2.5 text-[10px] font-extrabold uppercase tracking-wide text-[#8997a5]">Created</th>
            <th className="px-3.5 py-2.5 text-[10px] font-extrabold uppercase tracking-wide text-[#8997a5]">Brand</th>
          </tr>
        </thead>
        <tbody>
          {view.rows.map((row) => (
            <RowCells key={row.id} row={row} />
          ))}
        </tbody>
      </table>
    </div>
  )
}

function RowCells({ row }: { row: CommandRow }) {
  return (
    <tr className="border-b border-[#f0f3f7] last:border-0">
      {row.cells.map((cell, index) => (
        <td key={index} className="px-3.5 py-2.5 text-[#17232c]">
          {index === row.cells.length - 1 ? <StatusPill value={cell} /> : <span className="font-semibold">{cell}</span>}
        </td>
      ))}
      <td className="px-3.5 py-2.5 text-[#657381]">{row.created}</td>
      <td className="px-3.5 py-2.5"><BrandTag brand={row.brand} /></td>
    </tr>
  )
}

function KanbanBoard({ view }: { view: ViewDef }) {
  const columns = ['Draft', 'In review', 'Approved', 'Published']
  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
      {columns.map((column) => {
        const cards = view.rows.filter((row) => row.cells[row.cells.length - 1] === column)
        return (
          <div key={column} className="rounded-[15px] border border-[#e6eaf0] bg-[#f9fafc] p-3">
            <p className="mb-2.5 flex items-center justify-between text-[11px] font-extrabold uppercase tracking-wide text-[#657381]">
              {column}
              <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#8997a5]">{cards.length}</span>
            </p>
            <div className="space-y-2">
              {cards.map((row) => (
                <div key={row.id} className="rounded-[10px] border border-[#e6eaf0] bg-white p-3 shadow-[0_6px_24px_rgba(21,34,45,.035)]">
                  <p className="text-xs font-bold text-[#17232c]">{row.cells[0]}</p>
                  <p className="mt-1 text-[11px] text-[#657381]">{row.cells.slice(1, -1).join(' · ')}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <BrandTag brand={row.brand} />
                    <span className="text-[10px] text-[#8997a5]">{row.created}</span>
                  </div>
                </div>
              ))}
              {!cards.length && (
                <p className="rounded-[10px] border border-dashed border-[#e6eaf0] px-3 py-4 text-center text-[11px] text-[#8997a5]">Empty</p>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

function FunnelView({ view }: { view: ViewDef }) {
  const max = Math.max(...view.rows.map((row) => parseCount(row.cells[1])), 1)
  return (
    <div className="space-y-2.5 rounded-[15px] border border-[#e6eaf0] bg-white p-4">
      {view.rows.map((row, index) => {
        const width = Math.max((parseCount(row.cells[1]) / max) * 100, 8)
        return (
          <div key={row.id} className="flex items-center gap-3">
            <span className="w-40 shrink-0 truncate text-xs font-bold text-[#17232c]">{row.cells[0]}</span>
            <div className="h-8 flex-1 overflow-hidden rounded-lg bg-[#f3f9e3]">
              <div className="flex h-full items-center rounded-lg bg-[#c7ff00] px-3" style={{ width: `${width}%` }}>
                <span className="whitespace-nowrap text-[11px] font-extrabold text-[#1d2a16]">{row.cells[1]}</span>
              </div>
            </div>
            <span className="w-14 shrink-0 text-right text-xs font-bold text-[#657381]">{row.cells[2]}</span>
            {index === view.rows.length - 1 && <StatusPill value={row.cells[3]} />}
          </div>
        )
      })}
    </div>
  )
}

function parseCount(value: string): number {
  const cleaned = value.replace(/[^0-9.]/g, '')
  const parsed = Number.parseFloat(cleaned)
  return Number.isFinite(parsed) ? parsed : 0
}

function MediaGrid({ view }: { view: ViewDef }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {view.rows.map((row) => (
        <div key={row.id} className="overflow-hidden rounded-[15px] border border-[#e6eaf0] bg-white shadow-[0_6px_24px_rgba(21,34,45,.035)]">
          <div className="flex h-28 items-center justify-center bg-[#f3f9e3] text-2xl font-black text-[#83bd00]">
            {row.cells[0].slice(0, 1).toUpperCase()}
          </div>
          <div className="p-3.5">
            <p className="text-xs font-bold text-[#17232c]">{row.cells[0]}</p>
            <p className="mt-1 text-[11px] text-[#657381]">{row.cells.slice(1, -1).join(' · ')}</p>
            <div className="mt-2.5 flex items-center justify-between">
              <BrandTag brand={row.brand} />
              <StatusPill value={row.cells[row.cells.length - 1]} />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

function CardGrid({ view }: { view: ViewDef }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {view.rows.map((row) => (
        <div key={row.id} className="rounded-[15px] border border-[#e6eaf0] bg-white p-4 shadow-[0_6px_24px_rgba(21,34,45,.035)]">
          <p className="text-xs font-bold text-[#17232c]">{row.cells[0]}</p>
          <p className="mt-2 text-lg font-black tracking-tight text-[#17232c]">{row.cells[1]}</p>
          <p className="mt-0.5 text-[11px] text-[#657381]">{row.cells.slice(2, -1).join(' · ')}</p>
          <div className="mt-3 flex items-center justify-between">
            <BrandTag brand={row.brand} />
            <StatusPill value={row.cells[row.cells.length - 1]} />
          </div>
        </div>
      ))}
    </div>
  )
}

function CalendarView({ view }: { view: ViewDef }) {
  return (
    <div className="space-y-2 rounded-[15px] border border-[#e6eaf0] bg-white p-4">
      {view.rows.map((row) => (
        <div key={row.id} className="flex items-center gap-4 rounded-[10px] border border-[#f0f3f7] px-3.5 py-3">
          <span className="w-16 shrink-0 text-sm font-black text-[#17232c]">{row.cells[1]}</span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-bold text-[#17232c]">{row.cells[0]}</p>
            <p className="text-[11px] text-[#657381]">{row.cells[2]} · {row.brand}</p>
          </div>
          <StatusPill value={row.cells[row.cells.length - 1]} />
        </div>
      ))}
    </div>
  )
}

function TreeView({ view }: { view: ViewDef }) {
  const roots = view.rows.filter((row) => row.cells[1] === 'Root')
  return (
    <div className="space-y-3 rounded-[15px] border border-[#e6eaf0] bg-white p-4">
      {roots.map((root) => {
        const children = view.rows.filter((row) => row.cells[1] === root.cells[0])
        return (
          <div key={root.id}>
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="inline-block h-3 w-3 rounded-sm bg-[#c7ff00]" />
              <span className="text-xs font-extrabold text-[#17232c]">{root.cells[0]}</span>
              <StatusPill value={root.cells[root.cells.length - 1]} />
            </div>
            {children.map((child) => (
              <div key={child.id} className="ml-6 mt-1.5 flex items-center gap-2.5 border-l border-[#e6eaf0] pl-4">
                <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full bg-[#83bd00]" />
                <span className="text-xs font-semibold text-[#394957]">{child.cells[0]}</span>
                <span className="text-[11px] text-[#8997a5]">{child.cells[2]}</span>
              </div>
            ))}
          </div>
        )
      })}
    </div>
  )
}

function LeaderboardView({ view }: { view: ViewDef }) {
  return (
    <div className="space-y-2 rounded-[15px] border border-[#e6eaf0] bg-white p-4">
      {view.rows.map((row, index) => (
        <div key={row.id} className="flex items-center gap-3.5 rounded-[10px] border border-[#f0f3f7] px-3.5 py-3">
          <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-black ${index === 0 ? 'bg-[#c7ff00] text-[#1d2a16]' : 'bg-[#eef1f5] text-[#657381]'}`}>
            {index + 1}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-[#17232c]">{row.cells[0]}</p>
            <p className="text-[11px] text-[#657381]">{row.cells[2]} · {row.brand}</p>
          </div>
          <span className="text-sm font-black text-[#17232c]">{row.cells[1]}</span>
          <StatusPill value={row.cells[row.cells.length - 1]} />
        </div>
      ))}
    </div>
  )
}

function SettingsView({ view }: { view: ViewDef }) {
  return (
    <div className="space-y-2.5">
      {view.rows.map((row) => (
        <div key={row.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-[10px] border border-[#e6eaf0] bg-white px-3.5 py-3">
          <span className="w-40 shrink-0 text-xs font-extrabold text-[#17232c]">{row.cells[0]}</span>
          <span className="min-w-0 flex-1 truncate text-xs text-[#657381]">{row.cells.slice(1, -1).join(' · ')}</span>
          <span className="text-xs font-bold text-[#17232c]">{row.cells[row.cells.length - 2]}</span>
          <StatusPill value={row.cells[row.cells.length - 1]} />
        </div>
      ))}
    </div>
  )
}

export function CommandView({ view }: { view: ViewDef }) {
  const [showForm, setShowForm] = useState(false)
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-lg font-black tracking-tight text-[#17232c]">{view.label}</h2>
          <p className="mt-1 max-w-2xl text-xs leading-5 text-[#657381]">{view.purpose}</p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm(true)}
          className="h-9 shrink-0 rounded-[10px] bg-[#c7ff00] px-4 text-xs font-extrabold text-[#1d2a16] transition hover:brightness-95"
        >
          View saved legacy notes
        </button>
      </div>

      {showForm && (
        <LiveRecordsPanel view={view} onClose={() => setShowForm(false)} />
      )}

      <p role="status" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
        This workspace is awaiting its operational connection. The examples below are design references; they do not represent live customers, payments, schedules or completed actions.
      </p>

      <details className="space-y-4 rounded-xl border border-[#e6eaf0] bg-white p-4">
      <summary className="cursor-pointer text-xs font-bold text-[#657381]">View planned workspace and example records</summary>
      <GateNote text={`Planned requirement: ${view.gate}`} />

      {view.layout === 'kanban' && <KanbanBoard view={view} />}
      {view.layout === 'funnel' && <FunnelView view={view} />}
      {view.layout === 'media' && <MediaGrid view={view} />}
      {view.layout === 'cards' && <CardGrid view={view} />}
      {view.layout === 'calendar' && <CalendarView view={view} />}
      {view.layout === 'tree' && <TreeView view={view} />}
      {view.layout === 'leaderboard' && <LeaderboardView view={view} />}
      {view.layout === 'settings' && <SettingsView view={view} />}
      {!['kanban', 'funnel', 'media', 'cards', 'calendar', 'tree', 'leaderboard', 'settings'].includes(view.layout) && (
        <RowList view={view} />
      )}
      </details>

      {view.fields.length > 0 && (
        <details className="rounded-[10px] border border-[#e6eaf0] bg-white px-4 py-3">
          <summary className="cursor-pointer text-[11px] font-extrabold uppercase tracking-wide text-[#8997a5]">
            Record fields ({view.fields.length})
          </summary>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {view.fields.map((field) => (
              <span key={field} className="rounded-md bg-[#f6f8fa] px-2 py-1 text-[11px] font-semibold text-[#394957]">
                {field}
              </span>
            ))}
          </div>
        </details>
      )}
    </div>
  )
}
