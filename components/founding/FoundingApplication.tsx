'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Lock,
  ShieldCheck,
} from 'lucide-react'
import {
  RadioPills,
  SelectField,
  TextAreaField,
} from '@/components/ui/FormControls'
import { PageIntro } from '@/components/PageIntro'
import { Button, ButtonLink } from '@/components/ui/Button'
import { useDemo } from '@/context/DemoProvider'
import {
  GOAL_OPTIONS,
  SPORT_OPTIONS,
  TRAINING_LEVEL_OPTIONS,
  type ChoiceOption,
} from '@/lib/assessment'
import { FEATURE_OPTIONS, STRUGGLE_OPTIONS } from '@/lib/discovery'
import {
  AVAILABILITY_OPTIONS,
  COUNTRY_OPTIONS,
  DEVICE_OPTIONS,
  FREQUENCY_OPTIONS,
  INTERVIEW_OPTIONS,
  PILOT_CONDITIONS,
  PROFILE_FIELDS,
  PROFILE_FIELD_LABELS,
  YES_NO_OPTIONS,
  buildProfilePrefill,
  type FoundingApplicationField,
  type FoundingProfileField,
} from '@/lib/founding'

const PROFILE_FIELD_CONFIG: Record<
  FoundingProfileField,
  { label: string; options: ChoiceOption[] }
> = {
  primarySport: { label: 'Primary sport', options: SPORT_OPTIONS },
  trainingLevel: {
    label: 'Current training level',
    options: TRAINING_LEVEL_OPTIONS,
  },
  mainGoal: { label: 'Main performance goal', options: GOAL_OPTIONS },
  trainingFrequency: {
    label: 'Current training frequency',
    options: FREQUENCY_OPTIONS,
  },
  biggestChallenge: {
    label: 'Biggest training challenge',
    options: STRUGGLE_OPTIONS,
  },
  valuableFeature: {
    label: 'Most valuable SMACKGYM feature',
    options: FEATURE_OPTIONS,
  },
}

const PROFILE_SOURCE: Record<FoundingProfileField, string> = {
  primarySport: 'Assessment',
  trainingLevel: 'Assessment',
  mainGoal: 'Assessment',
  trainingFrequency: 'Assessment',
  biggestChallenge: 'Customer Discovery',
  valuableFeature: 'Application form',
}

export function FoundingApplication() {
  const router = useRouter()
  const {
    state,
    updateApplicationDraft,
    submitFoundingApplication,
  } = useDemo()
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const waitlist = state.waitlist
  const verifiedAdult =
    waitlist?.verificationStatus === 'verified' && waitlist.ageConfirmed
  const application = state.founding.application
  const draft = state.founding.draft
  const profile = buildProfilePrefill(
    state.assessment.answers,
    state.discovery.answers,
  )
  const reusedFields = PROFILE_FIELDS.filter((field) => Boolean(profile[field]))
  const missingFields = PROFILE_FIELDS.filter((field) => !profile[field])

  const setField = (field: FoundingApplicationField, value: string) => {
    updateApplicationDraft(field, value)
    setSubmitError(null)
    setErrors((previous) => {
      if (!previous[field]) {
        return previous
      }
      const next = { ...previous }
      delete next[field]
      return next
    })
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (submitting) {
      return
    }

    const nextErrors: Record<string, string> = {}

    for (const field of missingFields) {
      if (!draft[field]) {
        nextErrors[field] = `Select ${PROFILE_FIELD_CONFIG[field].label.toLowerCase()}.`
      }
    }

    if (!draft.device) {
      nextErrors.device = 'Choose your mobile device.'
    }
    if (!draft.country) {
      nextErrors.country = 'Select your country of residence.'
    }
    if (!draft.availability) {
      nextErrors.availability = 'Tell us whether you are available for the pilot.'
    }
    if (!draft.weeklyFeedback) {
      nextErrors.weeklyFeedback =
        'Tell us whether you can provide weekly feedback.'
    }
    if (!draft.feedbackInterview) {
      nextErrors.feedbackInterview =
        'Tell us whether you would consider an optional interview.'
    }
    if (draft.agreement !== 'yes') {
      nextErrors.agreement =
        'Please confirm the proposed pilot participation conditions.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setSubmitError(
        'Please review the highlighted fields before submitting your application.',
      )
      window.setTimeout(() => {
        document
          .getElementById('application-errors')
          ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }, 0)
      return
    }

    setErrors({})
    setSubmitError(null)
    setSubmitting(true)

    try {
      await new Promise((resolve) => {
        window.setTimeout(resolve, 750)
      })
      const result = submitFoundingApplication({
        profile,
        draft,
        agreement: draft.agreement === 'yes',
      })
      if (!result.ok) {
        setSubmitting(false)
        setSubmitError(result.error)
        return
      }
      setSubmitting(false)
      router.push('/founding-athletes/confirmation')
    } catch {
      setSubmitting(false)
      setSubmitError(
        'The demo application could not be submitted. Please try again.',
      )
    }
  }

  if (application) {
    return (
      <>
        <PageIntro
          eyebrow="Founding Athlete Application"
          title={
            <>
              Application already
              <br />
              <span className="text-lime">received.</span>
            </>
          }
          description="This demo already contains a submitted Founding Athlete application. Duplicate submissions are blocked."
        />
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-2xl px-5 text-center sm:px-8">
            <div className="rounded-[1.75rem] border border-line bg-surface p-7 shadow-card sm:p-10">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-lime text-ink">
                <CheckCircle2 size={30} strokeWidth={2.5} aria-hidden="true" />
              </div>
              <h2 className="mt-6 text-2xl font-bold text-white">
                We already have your application.
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted">
                Reference <span className="font-mono text-white">{application.id}</span>{' '}
                is currently marked as{' '}
                <span className="text-white">under review</span>. No invitation
                has been issued.
              </p>
              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <ButtonLink href="/founding-athletes/confirmation">
                  View application confirmation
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

  if (!verifiedAdult) {
    const hasUnverifiedWaitlist =
      waitlist?.verificationStatus === 'unverified'
    return (
      <>
        <PageIntro
          eyebrow="Founding Athlete Application"
          title={
            <>
              Verified early access
              <br />
              <span className="text-lime">required.</span>
            </>
          }
          description="Applications are open to verified adults on the SMACKGYM early-access waiting list. This keeps the pilot separate from the public waiting list and protects the testing group."
        />
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-2xl px-5 sm:px-8">
            <div className="rounded-[1.75rem] border border-line bg-surface p-6 shadow-card sm:p-9">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-lime/25 bg-lime/10 text-lime">
                  <Lock size={21} aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white sm:text-2xl">
                    {hasUnverifiedWaitlist
                      ? 'Finish email verification first.'
                      : 'Join early access first.'}
                  </h2>
                  <p className="mt-2.5 text-sm leading-6 text-muted">
                    {hasUnverifiedWaitlist
                      ? `Your registration for ${waitlist.email} is waiting for email verification. Complete the demo simulation, then return to this application.`
                      : 'Register as an adult on the early-access list and complete the verification step. You can apply immediately afterwards.'}
                  </p>
                </div>
              </div>

              <ol className="mt-7 space-y-3">
                {[
                  'Join the early-access waiting list as an adult.',
                  'Verify your email address.',
                  'Return to the Founding Athlete application.',
                ].map((step, index) => (
                  <li
                    key={step}
                    className="flex items-center gap-3 rounded-xl border border-line bg-ink px-4 py-3.5 text-sm text-[#D7DDDA]"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lime/10 font-mono text-xs font-bold text-lime">
                      {index + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <ButtonLink
                  href={hasUnverifiedWaitlist ? '/verify' : '/early-access'}
                  className="w-full sm:w-auto"
                >
                  {hasUnverifiedWaitlist
                    ? 'Continue email verification'
                    : 'Join early access'}
                  <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
                </ButtonLink>
                <ButtonLink
                  href="/founding-athletes"
                  variant="secondary"
                  className="w-full sm:w-auto"
                >
                  Back to programme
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
        eyebrow="Founding Athlete Application"
        title={
          <>
            Your application.
            <br />
            <span className="text-lime">Less repetition.</span>
          </>
        }
        description="We have reused what you already shared in the Performance Assessment and Customer Discovery. You only need to answer what is missing."
      />

      <section className="relative overflow-hidden py-10 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-16 h-96 w-96 rounded-full bg-lime/[0.045] blur-3xl"
        />
        <div className="relative mx-auto grid max-w-6xl gap-6 px-5 sm:px-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-start lg:px-10">
          <aside className="space-y-4 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
              <p className="eyebrow">Reused from your profile</p>
              <h2 className="mt-3 text-xl font-bold text-white">
                You have already told us {reusedFields.length} of 6 details.
              </h2>
              <p className="mt-2.5 text-sm leading-6 text-muted">
                These answers are carried across automatically and are not asked
                again.
              </p>

              {reusedFields.length > 0 ? (
                <dl className="mt-5 space-y-4">
                  {reusedFields.map((field) => (
                    <div key={field} className="border-b border-line pb-4 last:border-0 last:pb-0">
                      <dt className="flex items-center justify-between gap-3 text-[0.62rem] font-bold uppercase tracking-[0.12em] text-muted">
                        {PROFILE_FIELD_LABELS[field]}
                        <span className="text-lime">{PROFILE_SOURCE[field]}</span>
                      </dt>
                      <dd className="mt-1.5 text-sm font-medium leading-5 text-white">
                        {profile[field]}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p className="mt-5 rounded-xl border border-line bg-ink p-4 text-sm leading-6 text-muted">
                  No profile details are available yet, so the six profile
                  questions appear in the application form.
                </p>
              )}

              {missingFields.length > 0 ? (
                <p className="mt-5 rounded-xl border border-lime/20 bg-lime/[0.05] px-4 py-3 text-xs leading-5 text-[#D7DDDA]">
                  We still need {missingFields.length}{' '}
                  {missingFields.length === 1 ? 'detail' : 'details'} below.
                </p>
              ) : null}

              <p className="mt-5 text-xs leading-5 text-muted/70">
                Need to change an assessment answer? You can return to the{' '}
                <Link
                  href="/assessment"
                  className="text-muted underline decoration-line underline-offset-4 hover:text-lime"
                >
                  assessment
                </Link>{' '}
                or{' '}
                <Link
                  href="/customer-discovery"
                  className="text-muted underline decoration-line underline-offset-4 hover:text-lime"
                >
                  Customer Discovery
                </Link>{' '}
                without losing this draft.
              </p>
            </div>

            <div className="rounded-2xl border border-line bg-surface/70 p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  size={18}
                  className="mt-0.5 shrink-0 text-lime"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-white">
                    What happens next
                  </p>
                  <ol className="mt-3 space-y-2.5 text-sm leading-6 text-muted">
                    <li>1. Your application is reviewed.</li>
                    <li>2. Invitations are issued separately.</li>
                    <li>3. Invited athletes join the proposed 28-day pilot.</li>
                  </ol>
                  <p className="mt-4 text-xs leading-5 text-muted/70">
                    Submitting does not guarantee a place. Selection is not
                    based on willingness to purchase a subscription.
                  </p>
                </div>
              </div>
            </div>
          </aside>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-[1.75rem] border border-line bg-surface p-5 shadow-card sm:p-8"
          >
            {missingFields.length > 0 ? (
              <section>
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-lime font-display text-sm leading-none text-ink">
                    1
                  </span>
                  <h2 className="text-xl font-bold text-white">
                    Complete your athlete profile
                  </h2>
                </div>
                <p className="mt-2.5 text-sm leading-6 text-muted">
                  These details were not available from your previous answers.
                </p>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  {missingFields.map((field) => (
                    <SelectField
                      key={field}
                      id={`application-${field}`}
                      label={PROFILE_FIELD_CONFIG[field].label}
                      value={draft[field] ?? ''}
                      options={PROFILE_FIELD_CONFIG[field].options}
                      onChange={(value) => setField(field, value)}
                      error={errors[field]}
                    />
                  ))}
                </div>
                <div className="my-8 h-px bg-line" />
              </section>
            ) : null}

            <section>
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-lime font-display text-sm leading-none text-ink">
                  {missingFields.length > 0 ? 2 : 1}
                </span>
                <h2 className="text-xl font-bold text-white">
                  Pilot suitability
                </h2>
              </div>
              <p className="mt-2.5 text-sm leading-6 text-muted">
                This helps us understand whether the proposed 28-day testing
                period fits your current setup and availability.
              </p>

              <div className="mt-6 space-y-6">
                <RadioPills
                  name="application-device"
                  legend="Mobile device"
                  value={draft.device ?? ''}
                  options={DEVICE_OPTIONS}
                  onChange={(value) => setField('device', value)}
                  columns={3}
                  error={errors.device}
                />

                <SelectField
                  id="application-country"
                  label="Country of residence"
                  value={draft.country ?? ''}
                  options={COUNTRY_OPTIONS}
                  onChange={(value) => setField('country', value)}
                  error={errors.country}
                />

                <SelectField
                  id="application-availability"
                  label="Availability for a 28-day testing period"
                  value={draft.availability ?? ''}
                  options={AVAILABILITY_OPTIONS}
                  onChange={(value) => setField('availability', value)}
                  error={errors.availability}
                />

                <RadioPills
                  name="application-weekly-feedback"
                  legend="Willing to provide weekly feedback?"
                  value={draft.weeklyFeedback ?? ''}
                  options={YES_NO_OPTIONS}
                  onChange={(value) => setField('weeklyFeedback', value)}
                  columns={2}
                  error={errors.weeklyFeedback}
                />

                <RadioPills
                  name="application-interview"
                  legend="Willing to join an optional feedback interview?"
                  value={draft.feedbackInterview ?? ''}
                  options={INTERVIEW_OPTIONS}
                  onChange={(value) => setField('feedbackInterview', value)}
                  columns={3}
                  error={errors.feedbackInterview}
                />
              </div>
            </section>

            <div className="my-8 h-px bg-line" />

            <section>
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-lime font-display text-sm leading-none text-ink">
                  {missingFields.length > 0 ? 3 : 2}
                </span>
                <h2 className="text-xl font-bold text-white">
                  Motivation
                </h2>
              </div>
              <div className="mt-5">
                <TextAreaField
                  id="application-motivation"
                  label="Why do you want to become a Founding Athlete?"
                  value={draft.motivation ?? ''}
                  onChange={(value) => setField('motivation', value)}
                  placeholder="Tell us what you hope to test, learn or improve."
                  rows={4}
                />
              </div>
            </section>

            <div className="my-8 h-px bg-line" />

            <section>
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-lime font-display text-sm leading-none text-ink">
                  {missingFields.length > 0 ? 4 : 3}
                </span>
                <h2 className="text-xl font-bold text-white">
                  Proposed pilot conditions
                </h2>
              </div>
              <ul className="mt-5 space-y-3 rounded-2xl border border-line bg-ink p-4 sm:p-5">
                {PILOT_CONDITIONS.map((condition) => (
                  <li
                    key={condition}
                    className="flex items-start gap-2.5 text-sm leading-6 text-muted"
                  >
                    <Check
                      size={14}
                      className="mt-1 shrink-0 text-lime"
                      aria-hidden="true"
                    />
                    {condition}
                  </li>
                ))}
              </ul>

              <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-ink p-4 transition hover:border-muted">
                <input
                  type="checkbox"
                  checked={draft.agreement === 'yes'}
                  onChange={(event) =>
                    setField('agreement', event.target.checked ? 'yes' : '')
                  }
                  aria-invalid={Boolean(errors.agreement)}
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-line bg-surface"
                />
                <span className="text-sm leading-6 text-[#D7DDDA]">
                  I agree to the proposed pilot participation conditions above.{' '}
                  <span className="text-lime">Required</span>
                </span>
              </label>
              {errors.agreement ? (
                <p role="alert" className="mt-2 text-xs leading-5 text-red-300">
                  {errors.agreement}
                </p>
              ) : null}
            </section>

            <div id="application-errors" className="mt-6">
              {submitError ? (
                <p
                  role="alert"
                  className="rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm leading-6 text-red-200"
                >
                  {submitError}
                </p>
              ) : null}
            </div>

            <div className="mt-8 flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
              <Link
                href="/founding-athletes"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line bg-ink px-6 py-3 text-xs font-extrabold uppercase tracking-[0.11em] text-white transition hover:border-lime hover:text-lime"
              >
                <ArrowLeft size={15} strokeWidth={2.6} aria-hidden="true" />
                Back to programme
              </Link>
              <div className="flex flex-col items-stretch gap-2 sm:items-end">
                <Button type="submit" disabled={submitting} className="py-4">
                  {submitting ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink" />
                      Submitting application
                    </>
                  ) : (
                    <>
                      Submit application
                      <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
                    </>
                  )}
                </Button>
                <p className="flex items-center justify-center gap-1.5 text-[0.66rem] text-muted/70 sm:justify-end">
                  <Clock size={11} aria-hidden="true" />
                  No invitation is issued automatically.
                </p>
              </div>
            </div>
          </form>
        </div>
      </section>
    </>
  )
}
