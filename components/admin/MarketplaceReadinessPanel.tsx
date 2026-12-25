import { Lock, ShieldCheck } from 'lucide-react'
import {
  MARKETPLACE_ARCHITECTURE,
  isMarketplacePaymentsEnabled,
} from '@/lib/marketplace'

export function MarketplaceReadinessPanel() {
  const paymentsEnabled = isMarketplacePaymentsEnabled()

  return (
    <section className="rounded-[1.5rem] border border-line bg-surface p-6 sm:p-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="eyebrow">Future marketplace</p>
          <h2 className="mt-3 flex items-center gap-3 text-2xl font-bold text-white">
            <ShieldCheck size={21} className="text-lime" aria-hidden="true" />
            Architecture and release gates
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            The marketplace data model is prepared for future coach profiles,
            storefronts, programmes, purchases, payouts, reviews, refunds and
            permissions. It is not operational.
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-amber-300/25 bg-amber-300/[0.08] px-3.5 py-2 text-[0.62rem] font-bold uppercase tracking-[0.12em] text-amber-100">
          <Lock size={13} aria-hidden="true" />
          {paymentsEnabled ? 'Payments enabled' : 'Live payments disabled'}
        </span>
      </div>

      <dl className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ['Commission rates', MARKETPLACE_ARCHITECTURE.commissionRatesApproved ? 'Approved' : 'Not approved'],
          ['Coach verification', MARKETPLACE_ARCHITECTURE.coachVerificationRequired ? 'Required' : 'Not required'],
          ['Safety review', MARKETPLACE_ARCHITECTURE.programmeSafetyReviewRequired ? 'Required' : 'Not required'],
          ['Legal approval', MARKETPLACE_ARCHITECTURE.legalApprovalRequired ? 'Required' : 'Complete'],
        ].map(([label, value]) => (
          <div key={label} className="rounded-xl border border-line bg-ink p-4">
            <dt className="text-[0.6rem] font-bold uppercase tracking-[0.13em] text-muted">
              {label}
            </dt>
            <dd className="mt-2 text-sm font-semibold text-white">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 rounded-2xl border border-line bg-ink p-5">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-lime">
          Prepared capability areas
        </p>
        <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {MARKETPLACE_ARCHITECTURE.requiredCapabilities.map((capability) => (
            <li
              key={capability}
              className="flex items-start gap-2 text-xs leading-5 text-[#D7DDDA]"
            >
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
              {capability}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
