'use client'

import { RotateCcw } from 'lucide-react'
import { DiscoveryCompletionCard } from '@/components/discovery/DiscoveryCompletionCard'
import { useDemo } from '@/context/DemoProvider'
import { hasCompletedDiscovery } from '@/lib/discovery'

export function DiscoveryCompletion() {
  const { state, openDiscovery } = useDemo()
  const submissions = state.discovery.history.length
  const bothComplete =
    Boolean(state.assessment.completedAt) && hasCompletedDiscovery(state.discovery)

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-fade bg-[size:56px_56px] opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-lime/[0.08] blur-3xl"
      />
      <div className="relative mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
        {bothComplete ? (
          <DiscoveryCompletionCard />
        ) : (
          <div className="rounded-[1.75rem] border border-line bg-surface px-5 py-10 shadow-card sm:px-10">
            <DiscoveryCompletionCard />
          </div>
        )}

        <div className="mt-7 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button
            type="button"
            onClick={() => openDiscovery(true)}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.11em] text-lime transition hover:text-white"
          >
            <RotateCcw size={14} aria-hidden="true" />
            Retake questions
          </button>
          {submissions > 1 ? (
            <span className="text-xs text-muted/70">
              {submissions} responses kept in this preview session
            </span>
          ) : null}
        </div>
      </div>
    </section>
  )
}
