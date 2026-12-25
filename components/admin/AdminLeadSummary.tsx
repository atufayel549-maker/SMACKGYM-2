'use client'

import { Users } from 'lucide-react'
import { useDemo } from '@/context/DemoProvider'
import type { LeadCategory } from '@/lib/customer-intelligence'
import {
  LEAD_CATEGORIES,
  LEAD_CATEGORY_ORDER,
  countLeadsByCategory,
} from '@/lib/customer-intelligence'

export function AdminLeadSummary() {
  const { state } = useDemo()
  const records: Array<{ category: LeadCategory }> = []

  if (state.waitlist) {
    records.push({ category: state.waitlist.leadCategory })
  }
  if (state.founding.application) {
    records.push({ category: state.founding.application.leadCategory })
  }
  if (state.coach.application) {
    records.push({ category: state.coach.application.leadCategory })
  }
  if (state.partner.enquiry) {
    records.push({ category: state.partner.enquiry.leadCategory })
  }

  const counts = countLeadsByCategory(records)

  return (
    <section className="rounded-[1.5rem] border border-line bg-surface p-6 sm:p-7">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="eyebrow">Customer intelligence</p>
          <h2 className="mt-3 flex items-center gap-3 text-2xl font-bold text-white">
            <Users size={21} className="text-lime" aria-hidden="true" />
            Separate lead categories
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            Individual users, Founding Athletes, coaches and organisation
            enquiries stay in separate records. The current demo contains{' '}
            {counts.total} active {counts.total === 1 ? 'record' : 'records'}.
          </p>
        </div>
        <span className="rounded-full border border-line bg-ink px-3.5 py-2 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-muted">
          Demo session data
        </span>
      </div>

      <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {LEAD_CATEGORY_ORDER.map((category) => {
          const definition = LEAD_CATEGORIES[category]
          const count = counts.byCategory[category]
          return (
            <article
              key={category}
              className="rounded-2xl border border-line bg-ink p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-sm font-semibold leading-5 text-white">
                  {definition.label}
                </h3>
                <span
                  className={
                    count > 0
                      ? 'rounded-full bg-lime px-2.5 py-1 font-mono text-xs font-bold text-ink'
                      : 'rounded-full border border-line px-2.5 py-1 font-mono text-xs font-bold text-muted'
                  }
                >
                  {count}
                </span>
              </div>
              <p className="mt-2 text-xs leading-5 text-muted">
                {definition.description}
              </p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
