import type { CommandMetric } from '@/lib/command'

const STATUS_STYLES: Record<string, string> = {
  Critical: 'bg-[#ffe6e6] text-[#8a2b2b]',
  Open: 'bg-[#fff2d9] text-[#7a5b1e]',
  Review: 'bg-[#fff2d9] text-[#7a5b1e]',
  Pending: 'bg-[#fff2d9] text-[#7a5b1e]',
  Blocked: 'bg-[#ffe6e6] text-[#8a2b2b]',
  Draft: 'bg-[#eef1f5] text-[#5c6b7a]',
  Scheduled: 'bg-[#eaf1ff] text-[#2b4d8a]',
  Active: 'bg-[#f3f9e3] text-[#3d5a10]',
  Healthy: 'bg-[#f3f9e3] text-[#3d5a10]',
  Approved: 'bg-[#f3f9e3] text-[#3d5a10]',
  Published: 'bg-[#f3f9e3] text-[#3d5a10]',
  Verified: 'bg-[#f3f9e3] text-[#3d5a10]',
  Complete: 'bg-[#f3f9e3] text-[#3d5a10]',
  Resolved: 'bg-[#f3f9e3] text-[#3d5a10]',
  Settled: 'bg-[#f3f9e3] text-[#3d5a10]',
  Available: 'bg-[#f3f9e3] text-[#3d5a10]',
  Observed: 'bg-[#eaf1ff] text-[#2b4d8a]',
  Positive: 'bg-[#f3f9e3] text-[#3d5a10]',
  High: 'bg-[#fff2d9] text-[#7a5b1e]',
  Medium: 'bg-[#eaf1ff] text-[#2b4d8a]',
  Normal: 'bg-[#eef1f5] text-[#5c6b7a]',
}

export function StatusPill({ value }: { value: string }) {
  const style = STATUS_STYLES[value] ?? 'bg-[#eef1f5] text-[#5c6b7a]'
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold ${style}`}>
      {value}
    </span>
  )
}

export function MetricCard({ metric }: { metric: CommandMetric }) {
  return (
    <div className="rounded-[15px] border border-[#e6eaf0] bg-white p-4 shadow-[0_6px_24px_rgba(21,34,45,.035)]">
      <p className="text-[11px] font-bold uppercase tracking-wide text-[#8997a5]">{metric.label}</p>
      <p className="mt-1.5 text-xl font-black tracking-tight text-[#17232c]">{metric.value}</p>
      <p className="mt-0.5 text-[11px] font-semibold text-[#657381]">{metric.note}</p>
    </div>
  )
}

export function GateNote({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-2.5 rounded-[10px] border border-[#e6eaf0] bg-[#f3f9e3] px-3.5 py-2.5 text-xs leading-5 text-[#3d4a2c]">
      <span aria-hidden="true" className="mt-1 inline-block h-2 w-2 shrink-0 rounded-full bg-[#83bd00]" />
      <span>{text}</span>
    </div>
  )
}

export function BrandTag({ brand }: { brand: string }) {
  return (
    <span className="inline-block rounded-md bg-[#eef1f5] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#657381]">
      {brand}
    </span>
  )
}
