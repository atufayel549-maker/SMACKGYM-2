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
  | 'training-profile'
  | 'combined-reward'
  | 'early-access'
  | 'verify'
  | 'welcome'
  | 'founding'
  | 'founding-application'
  | 'founding-confirmation'
  | 'coaches'
  | 'coach-application'
  | 'coach-confirmation'
  | 'partners'
  | 'partner-application'
  | 'partner-confirmation'
  | 'admin'
  | 'experience-claimed'
  | 'experience-invited'
  | 'experience-active'
  | 'experience-expired'

interface PreviewAction {
  id: PreviewId
  label: string
  Icon: typeof Activity
}

const PREVIEW_GROUPS: Array<{
  label: string
  actions: PreviewAction[]
}> = [
  {
    label: 'Individual journeys',
    actions: [
      { id: 'home', label: 'Homepage', Icon: Activity },
      { id: 'assessment', label: 'Performance Check', Icon: Target },
      { id: 'sample-results', label: 'Sample Performance Report', Icon: LineChart },
      { id: 'training-profile', label: 'Training Profile', Icon: MessageSquare },
      { id: 'combined-reward', label: 'Combined assessment reward', Icon: Trophy },
      { id: 'early-access', label: '30-day registration', Icon: Mail },
      { id: 'verify', label: 'Email verification', Icon: ShieldCheck },
      { id: 'welcome', label: 'Entitlement confirmation', Icon: CheckCircle2 },
      { id: 'founding', label: 'Founding Athlete landing', Icon: Trophy },
      { id: 'founding-application', label: 'Founding Athlete application', Icon: UserCheck },
      { id: 'founding-confirmation', label: 'Founding Athlete confirmation', Icon: CalendarDays },
    ],
  },
  {
    label: 'Coaches, organisations and internal',
    actions: [
      { id: 'coaches', label: 'For Coaches landing', Icon: UserCheck },
      { id: 'coach-application', label: 'Founding Coach application', Icon: UserCheck },
      { id: 'coach-confirmation', label: 'Founding Coach confirmation', Icon: CheckCircle2 },
      { id: 'partners', label: 'For Organisations landing', Icon: Activity },
      { id: 'partner-application', label: 'Partnership enquiry form', Icon: CalendarDays },
      { id: 'partner-confirmation', label: 'Partnership confirmation', Icon: CheckCircle2 },
      { id: 'admin', label: 'Internal review dashboard', Icon: Target },
      { id: 'experience-claimed', label: 'Experience: claimed', Icon: ShieldCheck },
      { id: 'experience-invited', label: 'Experience: invited', Icon: ShieldCheck },
      { id: 'experience-active', label: 'Experience: active', Icon: ShieldCheck },
      { id: 'experience-expired', label: 'Experience: expired', Icon: ShieldCheck },
    ],
  },
]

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
    } else if (id === 'training-profile') {
      demo.openDiscovery(true)
      router.push('/customer-discovery')
    } else if (id === 'combined-reward') {
      demo.loadDemoCompletedJourney()
      router.push('/customer-discovery')
    } else if (id === 'early-access') {
      router.push('/early-access')
    } else if (id === 'verify') {
      demo.loadDemoWaitlist(false)
      router.push('/verify')
    } else if (id === 'welcome') {
      demo.loadDemoWaitlist(true)
      router.push('/welcome')
    } else if (id === 'founding') {
      router.push('/founding-athletes')
    } else if (id === 'founding-application') {
      demo.loadDemoProfile()
      router.push('/founding-athletes/apply')
    } else if (id === 'founding-confirmation') {
      demo.loadDemoApplication()
      router.push('/founding-athletes/confirmation')
    } else if (id === 'coaches') {
      router.push('/coaches')
    } else if (id === 'coach-application') {
      router.push('/coaches/apply')
    } else if (id === 'coach-confirmation') {
      demo.loadDemoCoachApplication()
      router.push('/coaches/confirmation')
    } else if (id === 'partners') {
      router.push('/partners')
    } else if (id === 'partner-application') {
      router.push('/partners/apply')
    } else if (id === 'partner-confirmation') {
      demo.loadDemoPartnerEnquiry()
      router.push('/partners/confirmation')
    } else if (id === 'admin') {
      router.push('/admin')
    } else if (id === 'experience-claimed') {
      demo.loadDemoExperience('claimed')
      router.push('/admin')
    } else if (id === 'experience-invited') {
      demo.loadDemoExperience('invited')
      router.push('/admin')
    } else if (id === 'experience-active') {
      demo.loadDemoExperience('active')
      router.push('/admin')
    } else {
      demo.loadDemoExperience('expired')
      router.push('/admin')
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
            {PREVIEW_GROUPS.map((group) => (
              <div key={group.label} className="mb-2 last:mb-0">
                <p className="px-3 pb-1.5 pt-2 text-[0.56rem] font-bold uppercase tracking-[0.16em] text-muted/70">
                  {group.label}
                </p>
                {group.actions.map(({ id, label, Icon }) => (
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
