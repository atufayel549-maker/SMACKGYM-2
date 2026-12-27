'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react'
import { PageIntro } from '@/components/PageIntro'
import { Button, ButtonLink, buttonClasses } from '@/components/ui/Button'
import { CombinedRewardCard } from '@/components/experience/CombinedRewardCard'
import { useDemo } from '@/context/DemoProvider'
import { hasCompletedDiscovery } from '@/lib/discovery'

export function ExperienceUnlock() {
  const [copyStatus, setCopyStatus] = useState('')
  const { state, openDiscovery } = useDemo()
  const profileComplete = Boolean(state.assessment.completedAt)
  const questionsComplete = hasCompletedDiscovery(state.discovery)
  const unlocked = profileComplete && questionsComplete
  const steps = [
    {
      title: 'Build your performance profile',
      description: 'Complete the Performance Check so we can understand your goals and training level. Your free report is available immediately.',
      href: profileComplete ? '/assessment/results' : '/assessment',
      complete: profileComplete,
      cta: profileComplete ? 'View my profile' : 'Build my profile',
    },
    {
      title: 'Answer our five questions',
      description: 'Complete the five-question Training Profile. Choose an answer for every question; written details are optional. Any listed answer counts, including “Prefer not to say”.',
      href: '/customer-discovery',
      complete: questionsComplete,
      cta: questionsComplete ? 'View my answers' : 'Answer five questions',
    },
  ]

  return (
    <>
      <PageIntro
        eyebrow="Your free 30-day experience"
        title={<>Two steps.<br /><span className="text-lime">30 days free.</span></>}
        description="Build your performance profile and answer our five questions to unlock your future 30-day experience. Joining the waiting list is separate and does not require either step."
      />
      <section className="pb-16 sm:pb-24">
        <div className="mx-auto max-w-5xl space-y-7 px-5 sm:px-8">
          <div className="rounded-[1.75rem] border border-line bg-surface p-6 shadow-card sm:p-9">
            <p className="eyebrow" role="status">{Number(profileComplete) + Number(questionsComplete)} of 2 steps complete</p>
            <ol className="mt-6 grid gap-5 md:grid-cols-2">
              {steps.map((step, index) => (
                <li key={step.title} className="flex flex-col rounded-2xl border border-line bg-ink p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-3xl text-lime">0{index + 1}</span>
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-muted">
                      {step.complete ? <CheckCircle2 size={16} className="text-lime" aria-hidden="true" /> : null}
                      {step.complete ? 'Complete' : 'Required to unlock'}
                    </span>
                  </div>
                  <h2 className="mt-5 text-xl font-bold text-white">{step.title}</h2>
                  <p className="mb-6 mt-3 flex-1 text-sm leading-6 text-muted">{step.description}</p>
                  <Link href={step.href} className={buttonClasses('secondary', 'default', 'w-full')}
                    onClick={() => {
                      if (index === 1 && !questionsComplete) openDiscovery(false)
                    }}>
                    {step.cta}<ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ol>
            {!unlocked ? (
              <div className="mt-7 border-t border-line pt-6">
                <Button disabled className="w-full" aria-describedby="experience-locked">Complete both steps to unlock 30 days</Button>
                <p id="experience-locked" className="mt-3 text-center text-xs leading-5 text-muted">The claim link becomes available after both steps are complete. Email verification is needed to save your entitlement.</p>
              </div>
            ) : null}
          </div>
          {unlocked ? <CombinedRewardCard compact /> : null}
          <div className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-5 text-sm leading-6 text-muted">
            <ShieldCheck size={18} className="mt-1 shrink-0 text-lime" aria-hidden="true" />
            <p>No payment required. No automatic charging. Your 30 days begin when eligible app access is activated. SMACKGYM is not yet available. This preview keeps progress only in this tab; it does not save real leads or send emails.</p>
          </div>
          <div className="text-center">
            <p className="mb-4 text-sm text-muted">Just want launch updates? No profile or questions needed.</p>
            <ButtonLink href="/early-access" variant="secondary">Join the waiting list</ButtonLink>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-6 text-center">
            <h2 className="font-bold text-white">Share the two-step link</h2>
            <p className="mb-4 mt-2 text-sm leading-6 text-muted">Send this page to someone so they can build their profile and answer the five questions.</p>
            <Button variant="secondary" onClick={async () => {
              try {
                await navigator.clipboard.writeText(new URL('/30-days', window.location.origin).href)
                setCopyStatus('Link copied. Each visitor completes their own two steps.')
              } catch {
                setCopyStatus('Copy this page’s address from your browser to share the link.')
              }
            }}>Copy completion link</Button>
            <p role="status" className="mt-3 text-xs text-muted">{copyStatus}</p>
          </div>
        </div>
      </section>
    </>
  )
}
