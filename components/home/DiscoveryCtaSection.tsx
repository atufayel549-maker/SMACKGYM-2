'use client'

import { useState } from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { DiscoveryDialog } from '@/components/discovery/DiscoveryDialog'
import { CombinedRewardCard } from '@/components/experience/CombinedRewardCard'
import { Button } from '@/components/ui/Button'
import { useDemo } from '@/context/DemoProvider'
import { hasCompletedDiscovery } from '@/lib/discovery'

const PROGRESS_BARS = [0, 1, 2, 3, 4]

export function DiscoveryCtaSection() {
  const [open, setOpen] = useState(false)
  const { state, openDiscovery } = useDemo()
  const assessmentComplete = Boolean(state.assessment.completedAt)
  const profileComplete = hasCompletedDiscovery(state.discovery)

  const startDiscovery = () => {
    if (!profileComplete) {
      openDiscovery(false)
    }
    setOpen(true)
  }

  return (
    <section
      id="training-profile"
      className="relative scroll-mt-[72px] overflow-hidden border-b border-line bg-[#0D0F0F] py-20 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-lime/[0.045] to-transparent"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 lg:px-10">
        <div>
          <p className="eyebrow">03 / Training Profile</p>
          <h2 className="display-title mt-5 max-w-3xl text-5xl text-white sm:text-6xl lg:text-7xl">
            Let&apos;s understand
            <br />
            your <span className="text-lime">training.</span>
          </h2>
          <div className="mt-6 max-w-xl space-y-3 text-base leading-7 text-muted sm:text-lg">
            <p>
              Tell us about your training experience and help us build a
              personal coach that works for you.
            </p>
            <p className="text-sm text-[#D7DDDA] sm:text-base">
              Your answers will also help SMACKGYM improve its product. Pricing
              answers never affect eligibility, and positive feedback is never
              required.
            </p>
          </div>
          <p className="mt-6 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-[#D7DDDA]">
            5 short questions. Complete both steps to unlock 30 days of free
            access.
          </p>

          {(assessmentComplete || profileComplete) ? (
            <div className="mt-6 flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-xs text-[#D7DDDA]">
                <CheckCircle2
                  size={14}
                  className={assessmentComplete ? 'text-lime' : 'text-muted/50'}
                  aria-hidden="true"
                />
                Performance Check
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-xs text-[#D7DDDA]">
                <CheckCircle2
                  size={14}
                  className={profileComplete ? 'text-lime' : 'text-muted/50'}
                  aria-hidden="true"
                />
                Training Profile
              </span>
            </div>
          ) : null}

          <div className="mt-8">
            <Button onClick={startDiscovery}>
              Build my Training Profile
              <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
            </Button>
          </div>
        </div>

        <div className="mx-auto w-full max-w-md lg:max-w-none">
          <div className="flex items-end justify-between gap-6 border-b border-line pb-6">
            <span className="font-display text-[8rem] leading-[0.78] text-lime sm:text-[10rem]">
              05
            </span>
            <div className="pb-2 text-right">
              <p className="font-display text-2xl uppercase leading-none text-white">
                Questions
              </p>
              <p className="mt-2 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-muted">
                1–2 minutes
              </p>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-5 gap-2" aria-hidden="true">
            {PROGRESS_BARS.map((bar) => (
              <span
                key={bar}
                className={`h-1.5 rounded-full ${
                  bar === 0 ? 'bg-lime' : 'bg-line'
                }`}
              />
            ))}
          </div>
          <p className="mt-6 max-w-sm text-sm leading-6 text-muted">
            One question at a time. Answer all five to unlock your 30-day
            reward. Written details are optional; your waiting-list place
            does not depend on answering these questions.
          </p>
        </div>
      </div>

      {assessmentComplete && profileComplete ? (
        <div className="relative mx-auto mt-14 max-w-7xl px-5 sm:px-8 lg:px-10">
          <CombinedRewardCard />
        </div>
      ) : null}

      <DiscoveryDialog open={open} onClose={() => setOpen(false)} />
    </section>
  )
}
