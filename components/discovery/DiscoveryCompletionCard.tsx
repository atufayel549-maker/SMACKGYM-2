'use client'

import { ArrowRight, ExternalLink } from 'lucide-react'
import { CombinedRewardCard } from '@/components/experience/CombinedRewardCard'
import { Button, ButtonLink } from '@/components/ui/Button'
import { useDemo } from '@/context/DemoProvider'
import { cn } from '@/lib/cn'
import { hasCompletedDiscovery } from '@/lib/discovery'

interface DiscoveryCompletionCardProps {
  compact?: boolean
}

export function DiscoveryCompletionCard({
  compact = false,
}: DiscoveryCompletionCardProps) {
  const { state, openDiscovery } = useDemo()
  const assessmentComplete = Boolean(state.assessment.completedAt)
  const questionsComplete = hasCompletedDiscovery(state.discovery)

  if (assessmentComplete && questionsComplete) {
    return <CombinedRewardCard compact={compact} className={compact ? undefined : 'mx-auto max-w-4xl'} />
  }

  return (
    <div
      className={cn(
        'mx-auto text-center',
        compact ? 'max-w-2xl py-2' : 'max-w-3xl py-4 sm:py-8',
      )}
    >
      <p className="eyebrow">{questionsComplete ? 'Five questions complete' : 'Questions still to complete'}</p>
      <h2
        className={cn(
          'display-title mx-auto mt-5 text-white',
          compact
            ? 'text-4xl sm:text-5xl'
            : 'text-5xl sm:text-6xl lg:text-7xl',
        )}
      >
        {questionsComplete ? 'One more step.' : 'Keep going.'}
        <br />
        <span className="text-lime">{questionsComplete ? 'Your score.' : 'Answer all five.'}</span>
      </h2>
      <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg">
        {questionsComplete
          ? 'Complete your Performance Check to receive your Personal Performance Report and unlock 30 days of complimentary SMACKGYM access when the app becomes available.'
          : 'Skipped questions do not unlock the reward. Choose an answer for all five questions and complete your Performance Check to unlock 30 days free. Your waiting-list place is unaffected.'}
        <br />
        Your Training Profile answers also help SMACKGYM improve its product.
      </p>

      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        {questionsComplete ? (
          <ButtonLink href="/assessment">
            Start Performance Check
            <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
          </ButtonLink>
        ) : (
          <Button onClick={() => openDiscovery(false)}>
            Answer five questions
            <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
          </Button>
        )}
        <ButtonLink href="/30-days" variant="secondary">
          View my two steps
          <ExternalLink size={15} strokeWidth={2.5} aria-hidden="true" />
        </ButtonLink>
      </div>

      <p className="mx-auto mt-6 max-w-lg text-xs leading-5 text-muted/70">
        Written details are optional. Any listed answer counts, including
        “Prefer not to say”. Spending and price choices never affect eligibility.
        Positive feedback is never required.
      </p>
    </div>
  )
}
