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
import {
  COACH_REVIEW_LABELS,
  QUALIFICATION_STATUS_LABELS,
} from '@/lib/customer-intelligence'

export function CoachApplicationConfirmation() {
  const { state } = useDemo()
  const application = state.coach.application

  if (!application) {
    return (
      <>
        <PageIntro
          eyebrow="Founding Coach Programme"
          title={
            <>
              No application
              <br />
              <span className="text-lime">received yet.</span>
            </>
          }
          description="Submit a Founding Coach application to see your confirmation and review status."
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
                The Founding Coach application takes about five minutes and
                asks about your coaching background, programmes and technology
                interests.
              </p>
              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <ButtonLink href="/coaches/apply">
                  Go to application
                  <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href="/coaches" variant="secondary">
                  Back to For Coaches
                </ButtonLink>
              </div>
            </div>
          </div>
        </section>
      </>
    )
  }

  const summaryRows = [
    { label: 'Full name', value: application.fullName },
    { label: 'Professional email', value: application.email },
    { label: 'Country', value: application.country },
    { label: 'Coaching profession', value: application.profession },
    { label: 'Sport or expertise', value: application.expertise },
    { label: 'Years of experience', value: application.yearsExperience },
    {
      label: 'Current programme sales',
      value: application.sellsProgrammes,
    },
    { label: 'Programme interests', value: application.programmeTypes.join(', ') },
    { label: 'Testing interest', value: application.testingInterest },
  ]

  return (
    <>
      <PageIntro
        eyebrow="Founding Coach Programme"
        title={
          <>
            Welcome to the next
            <br />
            <span className="text-lime">generation of coaching.</span>
          </>
        }
        description="Thank you for applying. Our team will review your application and contact you about the SMACKGYM Founding Coach Programme."
      >
        <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-amber-300/25 bg-amber-300/[0.08] px-4 py-2 text-sm text-white">
          <Clock size={15} className="shrink-0 text-amber-200" aria-hidden="true" />
          Application received · Under review · Qualifications not verified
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
                  This is not an approval, a marketplace invitation or a
                  guaranteed opportunity.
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
              <div className="rounded-2xl border border-lime/30 bg-lime/[0.07] p-4">
                <CheckCircle2 size={18} className="text-lime" aria-hidden="true" />
                <p className="mt-4 text-sm font-semibold text-white">Submitted</p>
                <p className="mt-1.5 text-xs leading-5 text-muted">
                  Your application is attached to this demo review record.
                </p>
              </div>
              <div className="rounded-2xl border border-amber-300/25 bg-amber-300/[0.06] p-4">
                <Clock size={18} className="text-amber-200" aria-hidden="true" />
                <p className="mt-4 text-sm font-semibold text-white">
                  {COACH_REVIEW_LABELS[application.reviewStatus]}
                </p>
                <p className="mt-1.5 text-xs leading-5 text-muted">
                  The team would assess fit, experience and programme quality.
                </p>
              </div>
              <div className="rounded-2xl border border-line bg-ink p-4">
                <ShieldCheck size={18} className="text-muted" aria-hidden="true" />
                <p className="mt-4 text-sm font-semibold text-white">
                  {QUALIFICATION_STATUS_LABELS[application.qualificationVerification]}
                </p>
                <p className="mt-1.5 text-xs leading-5 text-muted">
                  Certifications are reviewed separately before approval.
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-line bg-ink p-4 sm:p-5">
              <ShieldCheck
                size={19}
                className="mt-0.5 shrink-0 text-lime"
                aria-hidden="true"
              />
              <p className="text-sm leading-6 text-muted">
                <strong className="text-white">
                  No marketplace payments are active.
                </strong>{' '}
                Commission rates have not been announced or approved. SMACKGYM
                does not guarantee sales, earnings or audience reach, and your
                qualifications have not been verified by submitting this form.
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
            <div className="mt-6 border-t border-line pt-5">
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.12em] text-muted">
                Qualifications and certifications
              </p>
              <p className="mt-2 text-sm leading-6 text-[#D7DDDA]">
                {application.qualifications}
              </p>
            </div>
            {application.challenges ? (
              <div className="mt-5 border-t border-line pt-5">
                <p className="text-[0.62rem] font-bold uppercase tracking-[0.12em] text-muted">
                  Current coaching challenges
                </p>
                <p className="mt-2 text-sm leading-6 text-[#D7DDDA]">
                  {application.challenges}
                </p>
              </div>
            ) : null}
          </div>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/">
              Return to homepage
              <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/coaches" variant="secondary">
              Back to For Coaches
            </ButtonLink>
          </div>

          <p className="mx-auto mt-5 max-w-2xl text-center text-xs leading-5 text-muted/70">
            This is a simulated application record for demonstration only. No
            real personal information is transmitted, and no approval,
            invitation or marketplace listing has been granted.
          </p>

          <div className="mt-8 flex justify-center">
            <Link
              href="/coaches"
              className="inline-flex items-center gap-2 text-xs font-semibold text-muted transition hover:text-white"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              Explore the coach platform
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
