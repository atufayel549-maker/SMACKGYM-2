'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageSquare,
  ShieldCheck,
  Trophy,
} from 'lucide-react'
import { PageIntro } from '@/components/PageIntro'
import { Button, ButtonLink } from '@/components/ui/Button'
import { useDemo } from '@/context/DemoProvider'
import { EXPERIENCE_STATUS_LABELS } from '@/lib/experience'

const NEXT_ACTIONS = [
  {
    number: '01',
    title: 'Complete your Training Profile',
    description:
      'Answer five short questions and help us build a personal coach that works for you. Complete both steps to unlock 30 days of free access.',
    cta: 'Build my Training Profile',
    Icon: MessageSquare,
    target: 'discovery' as const,
  },
  {
    number: '02',
    title: 'Become a Founding Athlete',
    description:
      'Apply separately to our proposed 28-day early product-testing programme. Applications are reviewed before invitations are issued.',
    cta: 'Explore the programme',
    Icon: Trophy,
    target: 'founding' as const,
  },
]

export function WelcomeClient() {
  const router = useRouter()
  const { state, openDiscovery } = useDemo()
  const waitlist = state.waitlist
  const verified = waitlist?.verificationStatus === 'verified'
  const entitlement = state.experience.entitlement
  const bothComplete = Boolean(state.assessment.completedAt) && state.discovery.completed

  const startDiscovery = () => {
    if (!state.discovery.completed) {
      openDiscovery(false)
    }
    router.push('/customer-discovery')
  }

  if (!waitlist || !verified) {
    return (
      <>
        <PageIntro
          eyebrow="Waitlist confirmation"
          title={
            <>
              Almost
              <br />
              <span className="text-lime">there.</span>
            </>
          }
          description={
            waitlist
              ? 'Verify your email address to claim and save your future 30-day entitlement.'
              : 'Unlock your 30 days first, then confirm your email.'
          }
        />
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-2xl px-5 text-center sm:px-8">
            <div className="rounded-[1.75rem] border border-line bg-surface p-7 shadow-card sm:p-10">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-line bg-ink text-lime">
                <ShieldCheck size={25} aria-hidden="true" />
              </div>
              <h2 className="mt-6 text-2xl font-bold text-white">
                {waitlist
                  ? 'Email verification is still open.'
                  : 'No 30-day claim started yet.'}
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted">
                {waitlist
                  ? 'Open the verification screen and use the clearly labelled demo simulation to confirm your email.'
                  : 'Registration is free, works without the assessment and requires you to be aged 18 or older. No payment is required.'}
              </p>
              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <ButtonLink href={waitlist ? '/verify' : '/early-access'}>
                  {waitlist ? 'Continue verification' : 'Unlock my 30 days'}
                  <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href="/" variant="secondary">
                  Back to home
                </ButtonLink>
              </div>
            </div>
          </div>
        </section>
      </>
    )
  }

  return (
    <>
      <PageIntro
        eyebrow="30-day entitlement saved"
        title={
          <>
            You&apos;re
            <br />
            <span className="text-lime">in.</span>
          </>
        }
        description="Your email is verified and your future 30-day SMACKGYM entitlement is saved. The countdown begins when eligible app access is activated, not today."
      >
        <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-lime/25 bg-lime/[0.07] px-4 py-2 text-sm text-white">
          <CheckCircle2 size={15} className="shrink-0 text-lime" aria-hidden="true" />
          <span className="truncate">
            {waitlist.firstName ? `${waitlist.firstName} · ` : ''}
            {waitlist.email}
          </span>
        </span>
      </PageIntro>

      <section className="relative overflow-hidden py-14 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-lime/[0.05] blur-3xl"
        />
        <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
          {entitlement ? (
            <div className="mb-10 rounded-[1.75rem] border border-lime/25 bg-gradient-to-br from-lime/[0.1] via-surface to-surface p-6 shadow-card sm:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="eyebrow">Your 30-day entitlement</p>
                  <h2 className="display-title mt-3 text-4xl text-white sm:text-5xl">
                    Saved. Ready for
                    <br />
                    <span className="text-lime">app access.</span>
                  </h2>
                  <p className="mt-4 max-w-2xl text-sm leading-6 text-muted">
                    Your 30 days begin when eligible SMACKGYM app access is
                    activated, not when you joined the waiting list. You will
                    not be charged automatically when the period ends.
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-3.5 py-2 text-xs font-semibold text-white">
                  <CheckCircle2 size={14} className="text-lime" aria-hidden="true" />
                  {EXPERIENCE_STATUS_LABELS[entitlement.status]}
                </span>
              </div>

              <dl className="mt-7 grid gap-4 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <dt className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-muted">
                    Registration
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-white">
                    Email verified
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-muted">
                    Starts
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-white">
                    {entitlement.activatedAt
                      ? new Date(entitlement.activatedAt).toLocaleDateString('en-GB')
                      : 'When app access is activated'}
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-muted">
                    Expires
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-white">
                    {entitlement.expiresAt
                      ? new Date(entitlement.expiresAt).toLocaleDateString('en-GB')
                      : '30 days after activation'}
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-muted">
                    Product analytics
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-white">
                    {entitlement.analyticsConsent ? 'Consent given' : 'Not consented'}
                  </dd>
                </div>
              </dl>
            </div>
          ) : !bothComplete ? (
            <div className="mb-10 rounded-[1.75rem] border border-line bg-surface p-6 shadow-card sm:p-8">
              <p className="eyebrow">Complete two steps</p>
              <h2 className="display-title mt-3 text-4xl text-white sm:text-5xl">
                Unlock your
                <br />
                <span className="text-lime">30 days free.</span>
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-muted">
                Your email is saved. Finish the Performance Check and Training
                Profile to activate your future 30-day entitlement.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/assessment">
                  Start Performance Check
                  <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href="/customer-discovery" variant="secondary">
                  Build my Training Profile
                </ButtonLink>
              </div>
            </div>
          ) : null}

          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Optional next steps</p>
            <h2 className="display-title mt-4 text-4xl text-white sm:text-5xl">
              Want to help shape what we build?
            </h2>
            <p className="mt-4 text-sm leading-6 text-muted sm:text-base">
              Pick the step that interests you. Skipping both never affects
              your 30-day reward.
            </p>
          </div>

          <div className="mt-9 grid gap-5 md:grid-cols-2">
            {NEXT_ACTIONS.map(({ number, title, description, cta, Icon, target }) => (
              <article
                key={number}
                className="flex flex-col rounded-[1.5rem] border border-line bg-surface p-6 transition hover:border-lime/45 hover:shadow-glow sm:p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-ink text-lime">
                    <Icon size={22} strokeWidth={2.2} aria-hidden="true" />
                  </span>
                  <span className="font-display text-4xl leading-none text-line">
                    {number}
                  </span>
                </div>
                <div className="mt-8 flex-1">
                  <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-lime">
                    Action {number}
                  </p>
                  <h3 className="display-title mt-3 text-3xl text-white sm:text-4xl">
                    {title}
                  </h3>
                  <p className="mt-4 text-sm leading-6 text-muted">
                    {description}
                  </p>
                </div>
                <div className="mt-7">
                  {target === 'discovery' ? (
                    <Button onClick={startDiscovery} className="w-full">
                      {cta}
                      <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
                    </Button>
                  ) : (
                    <ButtonLink href="/founding-athletes" className="w-full">
                      {cta}
                      <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
                    </ButtonLink>
                  )}
                </div>
              </article>
            ))}
          </div>

          {(state.discovery.completed || state.founding.application) ? (
            <div className="mt-6 rounded-2xl border border-line bg-surface/70 p-5 sm:p-6">
              <p className="eyebrow">Your demo progress</p>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {state.discovery.completed ? (
                  <Link
                    href="/customer-discovery"
                    className="inline-flex items-center gap-2 rounded-full border border-lime/25 bg-lime/[0.06] px-4 py-2.5 text-xs font-semibold text-white transition hover:border-lime"
                  >
                    <CheckCircle2 size={14} className="text-lime" aria-hidden="true" />
                    Training Profile completed
                  </Link>
                ) : null}
                {state.founding.application ? (
                  <Link
                    href="/founding-athletes/confirmation"
                    className="inline-flex items-center gap-2 rounded-full border border-lime/25 bg-lime/[0.06] px-4 py-2.5 text-xs font-semibold text-white transition hover:border-lime"
                  >
                    <CheckCircle2 size={14} className="text-lime" aria-hidden="true" />
                    Founding Athlete application under review
                  </Link>
                ) : null}
              </div>
            </div>
          ) : null}

          <div className="mt-10 flex justify-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-semibold text-muted transition hover:text-white"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              Return to the homepage
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
