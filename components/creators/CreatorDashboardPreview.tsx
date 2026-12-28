import { ArrowUpRight, Download, Link, LockKeyhole } from 'lucide-react'

const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const values = [120, 175, 150, 240, 310, 390]
const heights = ['h-[31%]', 'h-[45%]', 'h-[38%]', 'h-[62%]', 'h-[79%]', 'h-full']

export function CreatorDashboardPreview() {
  return (
    <div className="mt-10 overflow-hidden rounded-2xl border border-line bg-[#141717] shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line px-5 py-5 sm:px-8">
        <p className="font-display text-xl uppercase">SMACKGYM <span className="ml-3 font-sans text-xs font-medium tracking-widest text-muted">CREATOR STUDIO</span></p>
        <span className="rounded-full border border-lime/30 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-lime">Concept preview · synthetic data</span>
      </div>
      <div className="p-5 sm:p-8">
        <div className="flex items-end justify-between gap-4">
          <div><p className="text-xs text-muted">Your performance, in perspective.</p><h3 className="mt-2 text-xl font-semibold">Creator overview</h3></div>
          <span className="text-xs text-muted">Sample period</span>
        </div>
        <dl className="mt-7 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            ['Total earnings', '£1,385', 'Sample six-month total'],
            ['Active referred subscribers', '100', 'Sample active count'],
            ['Referral clicks', '2,400', 'Sample period total'],
            ['Paid conversions', '120', 'Sample period total'],
          ].map(([label, value, note]) => (
            <div key={label} className="rounded-xl border border-line bg-ink p-4 sm:p-5">
              <dt className="min-h-9 text-xs leading-5 text-muted">{label}</dt>
              <dd className="mt-3 font-display text-3xl sm:text-4xl">{value}</dd>
              <dd className="mt-3 text-[10px] text-muted">{note}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-5 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <div className="rounded-xl border border-line bg-ink p-5 sm:p-6">
            <div className="flex justify-between gap-3"><h4 className="text-sm font-semibold">Commission history</h4><span className="text-xs text-lime">Sample GBP</span></div>
            <div className="mt-8 flex h-40 items-end gap-3 sm:gap-6" aria-hidden="true">
              {heights.map((height, index) => <div key={height} className="flex h-full min-w-0 flex-1 items-end"><div className={`${height} w-full origin-bottom rounded-t-sm bg-lime/80 transition-[transform,background-color] duration-1000 hover:bg-lime motion-safe:group-data-[visible=false]/creator-reveal:scale-y-0 motion-reduce:transition-none`} title={`${months[index]}: £${values[index]}`} /></div>)}
            </div>
            <div className="mt-3 flex justify-around text-[10px] text-muted" aria-hidden="true">{months.map((month) => <span key={month}>{month}</span>)}</div>
            <p className="sr-only">Illustrative monthly commissions: July £120, August £175, September £150, October £240, November £310, December £390. Total £1,385. These are synthetic figures, not actual earnings.</p>
          </div>
          <div className="space-y-4">
            <div className="rounded-xl border border-line bg-ink p-5">
              <h4 className="flex items-center gap-2 text-sm font-semibold"><Link size={15} className="text-lime" aria-hidden="true" />Unique referral links</h4>
              <p className="mt-3 break-all rounded border border-line px-3 py-2 font-mono text-xs text-muted">smackgym.example/r/your-name</p>
              <p className="mt-2 text-[10px] text-muted">Example only · link inactive · no tracking</p>
            </div>
            <div className="rounded-xl border border-line bg-ink p-5">
              <h4 className="flex items-center justify-between text-sm font-semibold">Campaign opportunities<ArrowUpRight size={15} className="text-lime" aria-hidden="true" /></h4>
              <p className="mt-3 text-xs leading-5 text-muted">Campaign briefs would appear here. No live offers.</p>
            </div>
            <div className="rounded-xl border border-line bg-ink p-5">
              <h4 className="flex items-center gap-2 text-sm font-semibold"><Download size={15} className="text-lime" aria-hidden="true" />Downloadable marketing assets</h4>
              <p className="mt-3 text-xs text-muted">Brand kit · social templates · planned library</p>
            </div>
          </div>
        </div>
        <div className="mt-5 rounded-xl border border-line bg-ink p-5">
          <h4 className="text-sm font-semibold">Payout history</h4>
          <p className="mt-3 text-xs leading-5 text-muted">Demonstration only. No payouts initiated. An approved agreement and billing integration are required.</p>
        </div>
        <p className="mt-6 flex items-start gap-2 text-xs leading-5 text-muted"><LockKeyhole size={14} className="mt-0.5 shrink-0 text-lime" aria-hidden="true" />This is a public design preview, not an operational dashboard. A future creator account will be private and role-protected. No customer identities, health information or athlete records are shown.</p>
      </div>
    </div>
  )
}
