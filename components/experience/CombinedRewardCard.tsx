'use client'

import { ArrowRight, Check, Crown, ShieldCheck } from 'lucide-react'
import { ButtonLink } from '@/components/ui/Button'
import { useDemo } from '@/context/DemoProvider'
import {
  EXPERIENCE_INCLUSIONS,
  EXPERIENCE_STATUS_LABELS,
} from '@/lib/experience'
import { cn } from '@/lib/cn'
import { hasCompletedDiscovery } from '@/lib/discovery'

interface CombinedRewardCardProps {
  compact?: boolean
  className?: string
}

export function CombinedRewardCard({
  compact = false,
  className,
}: CombinedRewardCardProps) {
  const { state } = useDemo()
  const assessmentComplete = Boolean(state.assessment.completedAt)
  const profileComplete = hasCompletedDiscovery(state.discovery)

  if (!assessmentComplete || !profileComplete) {
    return null
  }

  const entitlement = state.experience.entitlement
  const verified = state.waitlist?.verificationStatus === 'verified'
  const claimHref = verified
    ? '/welcome'
    : state.waitlist
      ? '/verify'
      : '/early-access'

  const statusMessage = entitlement
    ? entitlement.status === 'active'
      ? 'Your 30-day SMACKGYM experience is active.'
      : entitlement.status === 'expired'
        ? 'Your 30-day SMACKGYM experience has ended.'
        : verified
          ? 'Your 30 days are saved. The countdown begins when eligible app access is activated.'
          : 'Register and verify your email to save your future 30-day entitlement.'
    : 'Register and verify your email to claim and save your future 30-day entitlement.'

  return (
    <section
      className={cn(
        'relative overflow-hidden rounded-[1.75rem] border border-lime/30 bg-gradient-to-br from-lime/[0.14] via-surface to-surface shadow-card',
        compact ? 'p-6 sm:p-8' : 'p-6 sm:p-9 lg:p-11',
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-lime/[0.1] blur-3xl"
      />
      <div className="relative">
        <div className="flex flex-wrap items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-lime text-ink">
            <Crown size={19} strokeWidth={2.4} aria-hidden="true" />
          </span>
          <p className="eyebrow">Combined assessment reward</p>
        </div>

        <h2
          className={cn(
            'display-title mt-5 text-white',
            compact
              ? 'text-4xl sm:text-5xl'
              : 'text-5xl sm:text-6xl lg:text-7xl',
          )}
        >
          Your next level
          <br />
          <span className="text-lime">starts now.</span>
        </h2>

        <p className="mt-5 max-w-2xl text-base leading-7 text-[#D7DDDA] sm:text-lg">
          Your Performance Report is ready. Unlock 30 days of complimentary
          SMACKGYM access when the app becomes available.
        </p>

        <div className="mt-7 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-lime">
              Your free experience includes
            </p>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {EXPERIENCE_INCLUSIONS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-6 text-[#D7DDDA]"
                >
                  <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
                    <Check size={10} strokeWidth={3} aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3 lg:min-w-[15rem]">
            <ButtonLink href={claimHref} className="w-full">
              Claim my 30 days
              <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
            </ButtonLink>
            <ButtonLink
              href="/assessment/results#performance-report"
              variant="secondary"
              className="w-full"
            >
              View my Performance Report
            </ButtonLink>
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-start gap-2 text-xs leading-5 text-muted">
            <ShieldCheck
              size={15}
              className="mt-0.5 shrink-0 text-lime"
              aria-hidden="true"
            />
            <span>
              {statusMessage}
              {entitlement ? ` ${EXPERIENCE_STATUS_LABELS[entitlement.status]}.` : ''}
            </span>
          </p>
          <p className="text-xs leading-5 text-muted/80">
            No payment required. No automatic subscription commitment.
          </p>
        </div>
      </div>
    </section>
  )
}
