'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Activity,
  CalendarDays,
  CheckCircle2,
  LineChart,
  Mail,
  MessageSquare,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  UserCheck,
  X,
} from 'lucide-react'
import { useDemo } from '@/context/DemoProvider'

type PreviewId =
  | 'home'
  | 'assessment'
  | 'sample-results'
  | 'early-access'
  | 'verify'
  | 'welcome'
  | 'discovery'
  | 'founding'
  | 'application'
  | 'confirmation'

const PREVIEW_ACTIONS = [
  { id: 'home', label: 'Homepage', Icon: Activity },
  { id: 'assessment', label: 'Assessment', Icon: Target },
  { id: 'sample-results', label: 'Sample results', Icon: LineChart },
  { id: 'early-access', label: 'Early-access registration', Icon: Mail },
  { id: 'verify', label: 'Email verification', Icon: ShieldCheck },
  { id: 'welcome', label: 'Waitlist confirmation', Icon: CheckCircle2 },
  { id: 'discovery', label: 'Customer Discovery', Icon: MessageSquare },
  { id: 'founding', label: 'Founding Athlete landing', Icon: Trophy },
  { id: 'application', label: 'Founding Athlete application', Icon: UserCheck },
  { id: 'confirmation', label: 'Application confirmation', Icon: CalendarDays },
] as const satisfies ReadonlyArray<{
  id: PreviewId
  label: string
  Icon: typeof Activity
}>

export function DemoPanel() {
  const router = useRouter()
  const demo = useDemo()
  const [open, setOpen] = useState(false)

  if (process.env.NEXT_PUBLIC_SHOW_DEMO_PANEL === 'false') {
    return null
  }

  const preview = (id: PreviewId) => {
    if (id === 'home') {
      router.push('/')
    } else if (id === 'assessment') {
      demo.resetAssessment()
      router.push('/assessment')
    } else if (id === 'sample-results') {
      demo.loadDemoAssessment()
      router.push('/assessment/results')
    } else if (id === 'early-access') {
      router.push('/early-access')
    } else if (id === 'verify') {
      demo.loadDemoWaitlist(false)
      router.push('/verify')
    } else if (id === 'welcome') {
      demo.loadDemoWaitlist(true)
      router.push('/welcome')
    } else if (id === 'discovery') {
      demo.openDiscovery(true)
      router.push('/customer-discovery')
    } else if (id === 'founding') {
      router.push('/founding-athletes')
    } else if (id === 'application') {
      demo.loadDemoProfile()
      router.push('/founding-athletes/apply')
    } else {
      demo.loadDemoApplication()
      router.push('/founding-athletes/confirmation')
    }
    setOpen(false)
  }

  const reset = () => {
    demo.resetDemo()
    router.push('/')
    setOpen(false)
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 flex max-w-[calc(100vw-2rem)] flex-col items-end">
      {open ? (
        <div className="mb-3 w-[19.5rem] overflow-hidden rounded-2xl border border-lime/40 bg-[#0B0D0D] shadow-card">
          <div className="flex items-start justify-between gap-3 border-b border-line bg-surface px-4 py-3.5">
            <div>
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-lime">
                Developer demo panel
              </p>
              <p className="mt-1 text-[0.68rem] leading-4 text-muted">
                Synthetic data only. Remove before production.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close developer demo panel"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-line text-muted hover:text-white"
            >
              <X size={14} aria-hidden="true" />
            </button>
          </div>

          <div className="max-h-[min(62vh,35rem)] overflow-y-auto p-2">
            {PREVIEW_ACTIONS.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => preview(id)}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-xs font-medium text-muted transition hover:bg-surface hover:text-white"
              >
                <Icon size={15} className="shrink-0 text-lime" aria-hidden="true" />
                <span>{label}</span>
              </button>
            ))}
          </div>

          <div className="border-t border-line p-2">
            <button
              type="button"
              onClick={reset}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-line px-3 py-2.5 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-white transition hover:border-lime hover:text-lime"
            >
              <RotateCcw size={14} aria-hidden="true" />
              Reset demo
            </button>
          </div>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label="Open developer demo panel"
        className="inline-flex items-center gap-2 rounded-full border border-lime/50 bg-[#0B0D0D]/95 px-3.5 py-2 text-[0.62rem] font-extrabold uppercase tracking-[0.15em] text-white shadow-card backdrop-blur transition hover:border-lime"
      >
        <Sparkles size={13} className="text-lime" aria-hidden="true" />
        Dev demo
      </button>
    </div>
  )
}
