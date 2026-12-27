'use client'

import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react'
import { PageIntro } from '@/components/PageIntro'
import { ButtonLink } from '@/components/ui/Button'
import { useDemo } from '@/context/DemoProvider'
import { hasCompletedDiscovery } from '@/lib/discovery'
import { EXPERIENCE_STATUS_LABELS } from '@/lib/experience'

export function WelcomeClient() {
  const { state } = useDemo()
  const waitlist = state.waitlist
  const verified = waitlist?.verificationStatus === 'verified'
  const profileComplete = Boolean(state.assessment.completedAt)
  const questionsComplete = hasCompletedDiscovery(state.discovery)
  const bothComplete = profileComplete && questionsComplete
  const entitlement = bothComplete && verified ? state.experience.entitlement : null

  if (!verified || !waitlist) {
    return (
      <>
        <PageIntro
          eyebrow="Waiting list"
          title={<>Almost<br /><span className="text-lime">there.</span></>}
          description={waitlist
            ? 'Confirm your email to finish joining the waiting list.'
            : 'Join the waiting list with your email. No profile or questions needed.'}
        />
        <div className="mx-auto flex max-w-2xl justify-center px-5 pb-20">
          <ButtonLink href={waitlist ? '/verify' : '/early-access'}>
            {waitlist ? 'Continue verification' : 'Join the waiting list'}
            <ArrowRight size={16} aria-hidden="true" />
          </ButtonLink>
        </div>
      </>
    )
  }

  return (
    <>
      <PageIntro
        eyebrow={entitlement ? '30-day entitlement saved · demo' : 'Waiting list confirmed · demo'}
        title={<>You&apos;re<br /><span className="text-lime">on the list.</span></>}
        description={entitlement
          ? 'Both steps are complete and your email is verified. Your future 30-day experience is saved in this preview.'
          : 'Your email is confirmed in this preview. Complete the two steps below to unlock your future 30 days free.'}
      >
        <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-lime/25 bg-lime/[0.07] px-4 py-2 text-sm text-white">
          <CheckCircle2 size={15} className="shrink-0 text-lime" aria-hidden="true" />
          <span className="truncate">{waitlist.email}</span>
        </span>
      </PageIntro>

      <section className="pb-16 sm:pb-24">
        <div className="mx-auto max-w-4xl space-y-7 px-5 sm:px-8">
          <div className="rounded-[1.75rem] border border-lime/25 bg-surface p-6 shadow-card sm:p-8">
            <p className="eyebrow">{Number(profileComplete) + Number(questionsComplete)} of 2 steps complete</p>
            <h2 className="display-title mt-4 text-4xl text-white sm:text-5xl">
              {entitlement ? 'Your 30-day experience.' : 'Unlock 30 days free.'}
            </h2>
            <ul className="my-6 space-y-3 text-sm text-muted">
              <li className={profileComplete ? 'text-lime' : undefined}>
                1. Build your performance profile — {profileComplete ? 'complete' : 'still to complete'}
              </li>
              <li className={questionsComplete ? 'text-lime' : undefined}>
                2. Answer our five questions — {questionsComplete ? 'complete' : 'still to complete'}
              </li>
            </ul>
            {entitlement ? (
              <>
                <p className="text-sm font-semibold text-lime">{EXPERIENCE_STATUS_LABELS[entitlement.status]}</p>
                <dl className="my-6 grid gap-4 border-t border-line pt-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-muted">Starts</dt>
                    <dd className="mt-1 text-white">{entitlement.activatedAt
                      ? new Date(entitlement.activatedAt).toLocaleDateString('en-GB')
                      : 'When eligible app access is activated'}</dd>
                  </div>
                  <div>
                    <dt className="text-muted">Expires</dt>
                    <dd className="mt-1 text-white">{entitlement.expiresAt
                      ? new Date(entitlement.expiresAt).toLocaleDateString('en-GB')
                      : '30 days after activation'}</dd>
                  </div>
                </dl>
              </>
            ) : (
              <p className="mb-6 text-sm leading-6 text-muted">
                Joining the waiting list alone does not unlock the reward.
                Answer all five questions; written details are optional.
              </p>
            )}
            <ButtonLink href="/30-days">
              {bothComplete ? 'View my 30 days' : 'Complete my two steps'}
              <ArrowRight size={16} aria-hidden="true" />
            </ButtonLink>
          </div>

          <div className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-5 text-sm leading-6 text-muted">
            <ShieldCheck size={18} className="mt-1 shrink-0 text-lime" aria-hidden="true" />
            <p>No payment required. No automatic charging. Your 30 days begin when eligible app access is activated. This preview keeps progress only in this tab and does not save real leads or send email.</p>
          </div>

          <div className="rounded-2xl border border-line p-6">
            <p className="eyebrow">Optional · Founding Athletes</p>
            <p className="mb-5 mt-3 text-sm leading-6 text-muted">
              Help test SMACKGYM through our separate application programme.
              Applying is optional and does not affect your 30-day reward.
            </p>
            <ButtonLink href="/founding-athletes" variant="secondary">Explore the programme</ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}
