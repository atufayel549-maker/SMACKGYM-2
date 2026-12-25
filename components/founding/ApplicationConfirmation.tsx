'use client'

import Link from 'next/link'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  ShieldCheck,
} from 'lucide-react'
import { PageIntro } from '@/components/PageIntro'
import { ButtonLink } from '@/components/ui/Button'
import { useDemo } from '@/context/DemoProvider'

const REVIEW_STAGES = [
  {
    label: 'Application submitted',
    description: 'Your details are attached to your verified early-access profile.',
    status: 'complete' as const,
  },
  {
    label: 'Review',
    description: 'The team would assess fit, availability and pilot balance.',
    status: 'current' as const,
  },
  {
    label: 'Invitation',
    description: 'Invitations would be issued separately if places are available.',
    status: 'pending' as const,
  },
]

export function ApplicationConfirmation() {
  const { state } = useDemo()
  const application = state.founding.application

  if (!application) {
    return (
      <>
        <PageIntro
          eyebrow="Founding Athlete Programme"
          title={
            <>
              No application
              <br />
              <span className="text-lime">received yet.</span>
            </>
          }
          description="Submit a Founding Athlete application to see your confirmation and review status."
        />
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-2xl px-5 text-center sm:px-8">
            <div className="rounded-[1.75rem] border border-line bg-surface p-7 shadow-card sm:p-10">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-line bg-ink text-lime">
                <Clock size={24} aria-hidden="true" />
              </div>
              <h2 className="mt-6 text-2xl font-bold text-white">
                Nothing has been submitted in this demo.
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted">
                A verified adult early-access registration is required before
                applying. You can start that process from the application page.
              </p>
              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <ButtonLink href="/founding-athletes/apply">
                  Go to application
                  <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href="/founding-athletes" variant="secondary">
                  Back to programme
                </ButtonLink>
              </div>
            </div>
          </div>
        </section>
      </>
    )
  }

  const summaryRows = [
    { label: 'Primary sport', value: application.primarySport },
    { label: 'Training level', value: application.trainingLevel },
    { label: 'Main goal', value: application.mainGoal },
    { label: 'Training frequency', value: application.trainingFrequency },
    { label: 'Biggest challenge', value: application.biggestChallenge },
    { label: 'Most valuable feature', value: application.valuableFeature },
    { label: 'Mobile device', value: application.device },
    { label: 'Country of residence', value: application.country },
    { label: 'Pilot availability', value: application.availability },
    { label: 'Weekly feedback', value: application.weeklyFeedback },
    { label: 'Optional interview', value: application.feedbackInterview },
  ]

  return (
    <>
      <PageIntro
        eyebrow="Founding Athlete Programme"
        title={
          <>
            Application
            <br />
            <span className="text-lime">received.</span>
          </>
        }
        description="Thank you for applying to become a SMACKGYM Founding Athlete. Your application would be reviewed before an invitation is issued."
      >
        <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-amber-300/25 bg-amber-300/[0.08] px-4 py-2 text-sm text-white">
          <Clock size={15} className="shrink-0 text-amber-200" aria-hidden="true" />
          Under review · No invitation issued
        </span>
      </PageIntro>

      <section className="relative overflow-hidden py-12 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 h-96 w-96 rounded-full bg-lime/[0.045] blur-3xl"
        />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
          <div className="rounded-[1.75rem] border border-line bg-surface p-6 shadow-card sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="eyebrow">Application status</p>
                <h2 className="mt-3 text-2xl font-bold text-white">
                  Application under review
                </h2>
                <p className="mt-2 text-sm leading-6 text-muted">
                  This confirmation is not an acceptance or a guaranteed place.
                </p>
              </div>
              <div className="rounded-xl border border-line bg-ink px-4 py-3">
                <p className="text-[0.6rem] font-bold uppercase tracking-[0.14em] text-muted">
                  Reference
                </p>
                <p className="mt-1 font-mono text-sm font-bold text-lime">
                  {application.id}
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {REVIEW_STAGES.map((stage, index) => {
                const complete = stage.status === 'complete'
                const current = stage.status === 'current'
                return (
                  <div
                    key={stage.label}
                    className={
                      complete
                        ? 'rounded-2xl border border-lime/30 bg-lime/[0.07] p-4'
                        : current
                          ? 'rounded-2xl border border-amber-300/25 bg-amber-300/[0.06] p-4'
                          : 'rounded-2xl border border-line bg-ink p-4'
                    }
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={
                          complete
                            ? 'flex h-8 w-8 items-center justify-center rounded-full bg-lime text-ink'
                            : current
                              ? 'flex h-8 w-8 items-center justify-center rounded-full bg-amber-200/15 text-amber-200'
                              : 'flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted'
                        }
                      >
                        {complete ? (
                          <CheckCircle2 size={17} aria-hidden="true" />
                        ) : (
                          <span className="font-mono text-xs font-bold">
                            {index + 1}
                          </span>
                        )}
                      </span>
                      <span className="text-[0.58rem] font-bold uppercase tracking-[0.12em] text-muted">
                        {complete ? 'Done' : current ? 'Current' : 'Pending'}
                      </span>
                    </div>
                    <p className="mt-4 text-sm font-semibold text-white">
                      {stage.label}
                    </p>
                    <p className="mt-1.5 text-xs leading-5 text-muted">
                      {stage.description}
                    </p>
                  </div>
                )
              })}
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-line bg-ink p-4 sm:p-5">
              <ShieldCheck
                size={19}
                className="mt-0.5 shrink-0 text-lime"
                aria-hidden="true"
              />
              <p className="text-sm leading-6 text-muted">
                <strong className="text-white">
                  Eligibility recorded: verified adult early-access member.
                </strong>{' '}
                Invitation status is{' '}
                <span className="font-mono text-white">
                  {application.invitationStatus}
                </span>
                . Selection is not based on willingness to purchase a
                subscription.
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-[1.75rem] border border-line bg-surface p-6 sm:p-8">
            <p className="eyebrow">Application summary</p>
            <h2 className="mt-3 text-2xl font-bold text-white">
              What you submitted
            </h2>
            <dl className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {summaryRows.map((row) => (
                <div
                  key={row.label}
                  className="border-b border-line pb-4 last:border-0 sm:last:border-b"
                >
                  <dt className="text-[0.62rem] font-bold uppercase tracking-[0.12em] text-muted">
                    {row.label}
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium leading-5 text-white">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
            {application.motivation ? (
              <div className="mt-6 border-t border-line pt-5">
                <p className="text-[0.62rem] font-bold uppercase tracking-[0.12em] text-muted">
                  Motivation
                </p>
                <p className="mt-2 text-sm leading-6 text-[#D7DDDA]">
                  {application.motivation}
                </p>
              </div>
            ) : null}
          </div>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/">
              Return to homepage
              <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
            </ButtonLink>
            <ButtonLink
              href="/founding-athletes"
              variant="secondary"
            >
              Explore the programme
            </ButtonLink>
          </div>

          <p className="mx-auto mt-5 max-w-2xl text-center text-xs leading-5 text-muted/70">
            This is a simulated application record for demonstration only. No
            real personal information is transmitted, and no membership or
            invitation has been granted.
          </p>

          <div className="mt-8 flex justify-center">
            <Link
              href="/welcome"
              className="inline-flex items-center gap-2 text-xs font-semibold text-muted transition hover:text-white"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              Back to early-access confirmation
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
