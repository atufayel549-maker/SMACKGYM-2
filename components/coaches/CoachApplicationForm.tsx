'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  ShieldCheck,
} from 'lucide-react'
import { PageIntro } from '@/components/PageIntro'
import { Button, ButtonLink } from '@/components/ui/Button'
import {
  CheckboxGroup,
  RadioPills,
  SelectField,
  TextAreaField,
  TextInputField,
} from '@/components/ui/FormControls'
import { useDemo } from '@/context/DemoProvider'
import {
  COACH_EXPERIENCE_OPTIONS,
  COACH_EXPERTISE_OPTIONS,
  COACH_PROFESSION_OPTIONS,
  COACH_PROGRAMME_OPTIONS,
  COACH_SALES_OPTIONS,
  COACH_TESTING_OPTIONS,
  validateCoachDraft,
  type CoachApplicationDraft,
  type CoachTextField,
} from '@/lib/coaches'
import { LEAD_COUNTRY_OPTIONS } from '@/lib/lead-options'

type CoachDraftValue = CoachApplicationDraft[keyof CoachApplicationDraft]

export function CoachApplicationForm() {
  const router = useRouter()
  const { state, updateCoachDraft, submitCoachApplication } = useDemo()
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const draft = state.coach.draft
  const application = state.coach.application

  const setField = (field: keyof CoachApplicationDraft, value: CoachDraftValue) => {
    updateCoachDraft(field, value)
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

  const setText = (field: CoachTextField) => (value: string) =>
    setField(field, value)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (submitting) {
      return
    }

    const nextErrors = validateCoachDraft(draft)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setSubmitError(
        'Please review the highlighted fields before submitting your application.',
      )
      window.setTimeout(() => {
        document
          .getElementById('coach-application-errors')
          ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }, 0)
      return
    }

    setErrors({})
    setSubmitError(null)
    setSubmitting(true)

    try {
      await new Promise((resolve) => {
        window.setTimeout(resolve, 700)
      })
      const result = submitCoachApplication()
      if (!result.ok) {
        setSubmitting(false)
        setSubmitError(result.error)
        return
      }
      setSubmitting(false)
      router.push('/coaches/confirmation')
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
          eyebrow="Founding Coach Application"
          title={
            <>
              Application already
              <br />
              <span className="text-lime">received.</span>
            </>
          }
          description="This demo already contains a submitted Founding Coach application. Duplicate submissions are blocked."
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
                Reference{' '}
                <span className="font-mono text-white">{application.id}</span>{' '}
                is marked as under review. Your qualifications have not been
                verified automatically.
              </p>
              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <ButtonLink href="/coaches/confirmation">
                  View application confirmation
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

  return (
    <>
      <PageIntro
        eyebrow="Founding Coach Application"
        title={
          <>
            Bring your expertise
            <br />
            <span className="text-lime">to SMACKGYM.</span>
          </>
        }
        description="Tell us about your coaching background, the programmes you want to build and how you would like to shape the planned SMACKGYM coaching platform. Applications are reviewed before any invitation is issued."
      />

      <section className="relative overflow-hidden py-10 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-16 h-96 w-96 rounded-full bg-lime/[0.045] blur-3xl"
        />
        <div className="relative mx-auto grid max-w-6xl gap-6 px-5 sm:px-8 lg:grid-cols-[0.68fr_1.32fr] lg:items-start lg:px-10">
          <aside className="space-y-4 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
              <p className="eyebrow">What happens next</p>
              <h2 className="mt-3 text-xl font-bold text-white">
                Apply. Review. Shape the platform.
              </h2>
              <ol className="mt-5 space-y-3 text-sm leading-6 text-muted">
                <li>1. Your application is reviewed by the SMACKGYM team.</li>
                <li>2. Qualifications are checked separately before approval.</li>
                <li>
                  3. Shortlisted coaches may be invited to test planned
                  coaching technology.
                </li>
              </ol>
              <p className="mt-4 text-xs leading-5 text-muted/70">
                Submitting an application does not guarantee approval,
                marketplace access, sales, earnings or audience reach.
              </p>
            </div>
            <div className="rounded-2xl border border-lime/25 bg-lime/[0.06] p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  size={18}
                  className="mt-0.5 shrink-0 text-lime"
                  aria-hidden="true"
                />
                <p className="text-sm leading-6 text-muted">
                  <strong className="text-white">
                    Qualifications are not auto-verified.
                  </strong>{' '}
                  The team will review credentials separately. Marketplace
                  commission rates and live payments will not be activated
                  until commercial terms, verification, safety and legal
                  requirements are approved.
                </p>
              </div>
            </div>
          </aside>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-[1.75rem] border border-line bg-surface p-5 shadow-card sm:p-8"
          >
            <section>
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-lime font-display text-sm leading-none text-ink">
                  1
                </span>
                <h2 className="text-xl font-bold text-white">
                  Your coaching background
                </h2>
              </div>
              <p className="mt-2.5 text-sm leading-6 text-muted">
                Help us understand your expertise and professional experience.
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <TextInputField
                  id="coach-full-name"
                  label="Full name"
                  value={draft.fullName}
                  onChange={setText('fullName')}
                  placeholder="Alex Morgan"
                  autoComplete="name"
                  error={errors.fullName}
                />
                <TextInputField
                  id="coach-email"
                  label="Professional email address"
                  type="email"
                  inputMode="email"
                  value={draft.email}
                  onChange={setText('email')}
                  placeholder="you@yourcoaching.com"
                  autoComplete="email"
                  error={errors.email}
                />
                <SelectField
                  id="coach-country"
                  label="Country"
                  value={draft.country}
                  options={LEAD_COUNTRY_OPTIONS}
                  onChange={setText('country')}
                  error={errors.country}
                />
                <SelectField
                  id="coach-profession"
                  label="Coaching profession"
                  value={draft.profession}
                  options={COACH_PROFESSION_OPTIONS}
                  onChange={setText('profession')}
                  error={errors.profession}
                />
                <SelectField
                  id="coach-expertise"
                  label="Primary sport or area of expertise"
                  value={draft.expertise}
                  options={COACH_EXPERTISE_OPTIONS}
                  onChange={setText('expertise')}
                  error={errors.expertise}
                />
                <SelectField
                  id="coach-experience"
                  label="Years of coaching experience"
                  value={draft.yearsExperience}
                  options={COACH_EXPERIENCE_OPTIONS}
                  onChange={setText('yearsExperience')}
                  error={errors.yearsExperience}
                />
                <div className="sm:col-span-2">
                  <TextAreaField
                    id="coach-qualifications"
                    label="Relevant qualifications and certifications"
                    value={draft.qualifications}
                    onChange={setText('qualifications')}
                    placeholder="List your qualifications, awarding bodies and relevant certifications."
                    rows={3}
                    required
                    error={errors.qualifications}
                  />
                </div>
                <div className="sm:col-span-2">
                  <TextInputField
                    id="coach-profile"
                    label="Website or professional social media profile"
                    type="url"
                    inputMode="url"
                    value={draft.profileUrl}
                    onChange={setText('profileUrl')}
                    placeholder="https://..."
                    required={false}
                    helper="Optional. Add a website or professional profile if you have one."
                  />
                </div>
              </div>
            </section>

            <div className="my-8 h-px bg-line" />

            <section>
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-lime font-display text-sm leading-none text-ink">
                  2
                </span>
                <h2 className="text-xl font-bold text-white">
                  Your coaching business
                </h2>
              </div>

              <div className="mt-6 space-y-6">
                <RadioPills
                  name="coach-sells-programmes"
                  legend="Do you currently sell training programmes?"
                  value={draft.sellsProgrammes}
                  options={COACH_SALES_OPTIONS}
                  onChange={setText('sellsProgrammes')}
                  columns={3}
                  error={errors.sellsProgrammes}
                />
                <CheckboxGroup
                  legend="Types of programmes you would like to sell"
                  helper="Choose all that apply."
                  value={draft.programmeTypes}
                  options={COACH_PROGRAMME_OPTIONS}
                  onChange={(value) => setField('programmeTypes', value)}
                  columns={2}
                  error={errors.programmeTypes}
                />
                <TextAreaField
                  id="coach-challenges"
                  label="Current coaching challenges"
                  value={draft.challenges}
                  onChange={setText('challenges')}
                  placeholder="What is hardest about building, delivering or growing your coaching offer right now?"
                  rows={4}
                  required
                  error={errors.challenges}
                />
              </div>
            </section>

            <div className="my-8 h-px bg-line" />

            <section>
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-lime font-display text-sm leading-none text-ink">
                  3
                </span>
                <h2 className="text-xl font-bold text-white">
                  Technology, privacy and updates
                </h2>
              </div>

              <div className="mt-6 space-y-6">
                <RadioPills
                  name="coach-testing-interest"
                  legend="Interested in testing SMACKGYM coaching technology?"
                  value={draft.testingInterest}
                  options={COACH_TESTING_OPTIONS}
                  onChange={setText('testingInterest')}
                  columns={3}
                  error={errors.testingInterest}
                />
                <TextAreaField
                  id="coach-additional-info"
                  label="Additional information"
                  value={draft.additionalInfo}
                  onChange={setText('additionalInfo')}
                  placeholder="Anything else you would like the SMACKGYM team to know?"
                  rows={4}
                />

                <div className="space-y-3">
                  <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-ink p-4 transition hover:border-muted">
                    <input
                      id="coach-privacy-consent"
                      type="checkbox"
                      checked={draft.privacyAccepted}
                      onChange={(event) =>
                        setField('privacyAccepted', event.target.checked)
                      }
                      aria-label="I have read the privacy information and understand how my application will be reviewed."
                      aria-invalid={Boolean(errors.privacyAccepted)}
                      className="mt-0.5 h-4 w-4 shrink-0 rounded border-line bg-surface"
                    />
                    <span className="text-sm leading-6 text-[#D7DDDA]">
                      I have read the{' '}
                      <Link
                        href="/privacy"
                        className="text-white underline decoration-line underline-offset-4 hover:text-lime"
                      >
                        privacy information
                      </Link>{' '}
                      and understand how my application will be reviewed.{' '}
                      <span className="text-lime">Required</span>
                    </span>
                  </label>
                  {errors.privacyAccepted ? (
                    <p role="alert" className="text-xs leading-5 text-red-300">
                      {errors.privacyAccepted}
                    </p>
                  ) : null}

                  <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-ink p-4 transition hover:border-muted">
                    <input
                      id="coach-marketing-consent"
                      type="checkbox"
                      checked={draft.marketingConsent}
                      onChange={(event) =>
                        setField('marketingConsent', event.target.checked)
                      }
                      aria-label="Send me optional Founding Coach and product updates."
                      className="mt-0.5 h-4 w-4 shrink-0 rounded border-line bg-surface"
                    />
                    <span className="text-sm leading-6 text-[#D7DDDA]">
                      Send me optional Founding Coach and product updates.
                      <span className="mt-1 block text-xs leading-5 text-muted">
                        Optional. Separate from your application and privacy
                        acknowledgement.
                      </span>
                    </span>
                  </label>
                </div>
              </div>
            </section>

            <div id="coach-application-errors" className="mt-6">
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
                href="/coaches"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line bg-ink px-6 py-3 text-xs font-extrabold uppercase tracking-[0.11em] text-white transition hover:border-lime hover:text-lime"
              >
                <ArrowLeft size={15} strokeWidth={2.6} aria-hidden="true" />
                Back to For Coaches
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
                      Apply as a Founding Coach
                      <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
                    </>
                  )}
                </Button>
                <p className="flex items-center justify-center gap-1.5 text-[0.66rem] text-muted/70 sm:justify-end">
                  <Clock size={11} aria-hidden="true" />
                  No approval or invitation is issued automatically.
                </p>
              </div>
            </div>
          </form>
        </div>
      </section>
    </>
  )
}
