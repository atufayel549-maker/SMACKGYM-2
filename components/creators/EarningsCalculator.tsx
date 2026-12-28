'use client'

import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { calculateCommission } from '@/lib/creators'

const currency = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 2 })

export function EarningsCalculator() {
  const [subscribers, setSubscribers] = useState('100')
  const [revenue, setRevenue] = useState('10')
  const [percent, setPercent] = useState('10')
  const result = [subscribers, revenue, percent].some((value) => !value.trim()) ? null : calculateCommission(Number(subscribers), Number(revenue), Number(percent))
  const fields = [
    { id: 'creator-subscribers', label: 'Active referred subscribers', value: subscribers, set: setSubscribers, max: 1000000, step: 1, unit: 'subscribers' },
    { id: 'creator-revenue', label: 'Monthly eligible net revenue per subscriber', value: revenue, set: setRevenue, max: 10000, step: 0.01, unit: 'GBP / month' },
    { id: 'creator-percent', label: 'Illustrative commission percentage', value: percent, set: setPercent, max: 100, step: 0.1, unit: '%' },
  ]
  return (
    <div className="mt-10 grid overflow-hidden rounded-2xl border border-line lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-7 bg-surface/50 p-6 sm:p-10">
        <p className="eyebrow">Explore an illustration · GBP</p>
        {fields.map((field) => (
          <div key={field.id}>
            <label htmlFor={field.id} className="mb-3 block text-sm text-muted">{field.label}</label>
            <div className="flex items-center gap-4 border-b border-line pb-3 focus-within:border-lime">
              <input id={field.id} type="number" min={0} max={field.max} step={field.step} value={field.value} onChange={(event) => field.set(event.target.value)} aria-describedby="calculator-note" className="min-w-0 flex-1 rounded bg-transparent px-1 font-display text-4xl text-white outline-none" />
              <span className="shrink-0 text-xs text-muted">{field.unit}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-col justify-between bg-lime p-6 text-ink sm:p-10" aria-live="polite" aria-atomic="true">
        <div className="flex items-start justify-between gap-4">
          <p className="text-xs font-bold uppercase tracking-widest">Illustrative potential</p>
          <ArrowUpRight size={30} aria-hidden="true" />
        </div>
        <div className="py-10">
          <p className="text-sm font-medium">Potential monthly commission</p>
          <p className="mt-3 break-words font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-none">{result ? currency.format(result.monthly) : '—'}</p>
          <p className="mt-6 text-sm">Annualised equivalent</p>
          <p className="mt-1 font-display text-3xl">{result ? currency.format(result.annual) : '—'}</p>
        </div>
        <p className="border-t border-ink/20 pt-5 text-xs leading-5">Annualised figures assume the same eligible revenue and active subscribers every month.</p>
      </div>
      <div id="calculator-note" className="border-t border-line bg-ink p-6 lg:col-span-2">
        {!result && <p role="status" className="mb-3 text-sm text-lime">Enter 0–1,000,000 whole subscribers, £0–£10,000 eligible revenue and a 0–100% rate.</p>}
        <p className="text-xs leading-6 text-muted">Illustration only. These inputs are hypothetical, not approved subscription prices, commission rates or guaranteed earnings. Actual eligibility, deductions, attribution, rates and payment terms depend on a signed agreement. This calculator does not activate commissions.</p>
      </div>
    </div>
  )
}
