'use client'

import { ArrowRight, ExternalLink } from 'lucide-react'
import { CombinedRewardCard } from '@/components/experience/CombinedRewardCard'
import { ButtonLink } from '@/components/ui/Button'
import { useDemo } from '@/context/DemoProvider'
import { cn } from '@/lib/cn'

interface DiscoveryCompletionCardProps {
  compact?: boolean
}

export function DiscoveryCompletionCard({
  compact = false,
}: DiscoveryCompletionCardProps) {
  const { state } = useDemo()
  const assessmentComplete = Boolean(state.assessment.completedAt)

  if (assessmentComplete) {
    return <CombinedRewardCard compact={compact} className={compact ? undefined : 'mx-auto max-w-4xl'} />
  }

  return (
    <div
      className={cn(
        'mx-auto text-center',
        compact ? 'max-w-2xl py-2' : 'max-w-3xl py-4 sm:py-8',
      )}
    >
      <p className="eyebrow">Training Profile complete</p>
      <h2
        className={cn(
          'display-title mx-auto mt-5 text-white',
          compact
            ? 'text-4xl sm:text-5xl'
            : 'text-5xl sm:text-6xl lg:text-7xl',
        )}
      >
        One more step.
        <br />
        <span className="text-lime">Your score.</span>
      </h2>
      <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg">
        Complete your Performance Check to receive your Personal Performance
        Report and unlock 30 days of complimentary SMACKGYM access when the app
        becomes available.
        <br />
        Your Training Profile answers also help SMACKGYM improve its product.
      </p>

      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <ButtonLink href="/assessment">
          Start Performance Check
          <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
        </ButtonLink>
        <ButtonLink href="/" variant="secondary">
          Return to homepage
          <ExternalLink size={15} strokeWidth={2.5} aria-hidden="true" />
        </ButtonLink>
      </div>

      <p className="mx-auto mt-6 max-w-lg text-xs leading-5 text-muted/70">
        Training Profile answers are optional and never used to determine
        training recommendations, pricing eligibility or access to the reward.
        Positive feedback is never required.
      </p>
    </div>
  )
}
