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
  EXISTING_SOFTWARE_OPTIONS,
  MEMBER_COUNT_OPTIONS,
  ORGANISATION_TYPE_OPTIONS,
  PARTNER_PILOT_OPTIONS,
  PARTNERSHIP_INTEREST_OPTIONS,
  validatePartnerDraft,
  type PartnerEnquiryDraft,
} from '@/lib/partners'
import { LEAD_COUNTRY_OPTIONS } from '@/lib/lead-options'

type PartnerDraftValue = PartnerEnquiryDraft[keyof PartnerEnquiryDraft]
type PartnerTextField =
  | 'organisationName'
  | 'organisationType'
  | 'contactName'
  | 'professionalRole'
  | 'businessEmail'
  | 'country'
  | 'primaryActivities'
  | 'memberCount'
  | 'existingSoftware'
  | 'challenges'
  | 'pilotInterest'
  | 'additionalInfo'

export function PartnerEnquiryForm() {
  const router = useRouter()
  const { state, updatePartnerDraft, submitPartnerEnquiry } = useDemo()
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const draft = state.partner.draft
  const enquiry = state.partner.enquiry

  const setField = (
    field: keyof PartnerEnquiryDraft,
    value: PartnerDraftValue,
  ) => {
    updatePartnerDraft(field, value)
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

  const setText = (field: PartnerTextField) => (value: string) =>
    setField(field, value)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (submitting) {
      return
    }

    const nextErrors = validatePartnerDraft(draft)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setSubmitError(
        'Please review the highlighted fields before submitting your enquiry.',
      )
      window.setTimeout(() => {
        document
          .getElementById('partner-enquiry-errors')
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
      const result = submitPartnerEnquiry()
      if (!result.ok) {
        setSubmitting(false)
        setSubmitError(result.error)
        return
      }
      setSubmitting(false)
      router.push('/partners/confirmation')
    } catch {
      setSubmitting(false)
      setSubmitError(
        'The demo enquiry could not be submitted. Please try again.',
      )
    }
  }

  if (enquiry) {
    return (
      <>
        <PageIntro
          eyebrow="Organisation Partnership Enquiry"
          title={
            <>
              Enquiry already
              <br />
              <span className="text-lime">received.</span>
            </>
          }
          description="This demo already contains a submitted organisation enquiry. Duplicate submissions are blocked."
        />
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-2xl px-5 text-center sm:px-8">
            <div className="rounded-[1.75rem] border border-line bg-surface p-7 shadow-card sm:p-10">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-lime text-ink">
                <CheckCircle2 size={30} strokeWidth={2.5} aria-hidden="true" />
              </div>
              <h2 className="mt-6 text-2xl font-bold text-white">
                We already have your enquiry.
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted">
                Reference{' '}
                <span className="font-mono text-white">{enquiry.id}</span> is
                marked as under review. No partnership or pilot place has been
                granted.
              </p>
              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <ButtonLink href="/partners/confirmation">
                  View enquiry confirmation
                  <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href="/partners" variant="secondary">
                  Back to For Organisations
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
        eyebrow="Organisation Partnership Enquiry"
        title={
          <>
            Let&apos;s build something
            <br />
            <span className="text-lime">better.</span>
          </>
        }
        description="Tell us about your organisation, your athletes and the performance challenges you want to solve. Our team will review your enquiry and discuss potential opportunities."
      />

      <section className="relative overflow-hidden py-10 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-16 h-96 w-96 rounded-full bg-lime/[0.045] blur-3xl"
        />
        <div className="relative mx-auto grid max-w-6xl gap-6 px-5 sm:px-8 lg:grid-cols-[0.68fr_1.32fr] lg:items-start lg:px-10">
          <aside className="space-y-4 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
              <p className="eyebrow">What happens next</p>
              <h2 className="mt-3 text-xl font-bold text-white">
                Enquiry. Review. Conversation.
              </h2>
              <ol className="mt-5 space-y-3 text-sm leading-6 text-muted">
                <li>1. Our team reviews your organisation and challenges.</li>
                <li>
                  2. If relevant, we contact you to discuss potential
                  opportunities.
                </li>
                <li>
                  3. Suitable organisations may be invited to a future pilot
                  discussion.
                </li>
              </ol>
              <p className="mt-4 text-xs leading-5 text-muted/70">
                Submitting an enquiry does not guarantee a pilot place, a
                commercial partnership or access to unreleased technology.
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
                    Planned capabilities only.
                  </strong>{' '}
                  Athlete management, training programmes, performance
                  monitoring, recovery insights and coaching technology are in
                  development. Athlete privacy and access permissions will be
                  defined before any pilot.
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
                  Organisation and contact
                </h2>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <TextInputField
                  id="partner-organisation-name"
                  label="Organisation name"
                  value={draft.organisationName}
                  onChange={setText('organisationName')}
                  placeholder="Northside Performance Academy"
                  autoComplete="organization"
                  error={errors.organisationName}
                />
                <SelectField
                  id="partner-organisation-type"
                  label="Organisation type"
                  value={draft.organisationType}
                  options={ORGANISATION_TYPE_OPTIONS}
                  onChange={setText('organisationType')}
                  error={errors.organisationType}
                />
                <TextInputField
                  id="partner-contact-name"
                  label="Contact name"
                  value={draft.contactName}
                  onChange={setText('contactName')}
                  placeholder="Alex Morgan"
                  autoComplete="name"
                  error={errors.contactName}
                />
                <TextInputField
                  id="partner-role"
                  label="Professional role"
                  value={draft.professionalRole}
                  onChange={setText('professionalRole')}
                  placeholder="Performance Director"
                  autoComplete="organization-title"
                  error={errors.professionalRole}
                />
                <TextInputField
                  id="partner-email"
                  label="Business email address"
                  type="email"
                  inputMode="email"
                  value={draft.businessEmail}
                  onChange={setText('businessEmail')}
                  placeholder="you@organisation.com"
                  autoComplete="email"
                  error={errors.businessEmail}
                />
                <SelectField
                  id="partner-country"
                  label="Country"
                  value={draft.country}
                  options={LEAD_COUNTRY_OPTIONS}
                  onChange={setText('country')}
                  error={errors.country}
                />
              </div>
            </section>

            <div className="my-8 h-px bg-line" />

            <section>
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-lime font-display text-sm leading-none text-ink">
                  2
                </span>
                <h2 className="text-xl font-bold text-white">
                  Your athletes and current setup
                </h2>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <TextInputField
                    id="partner-activities"
                    label="Primary sports or activities"
                    value={draft.primaryActivities}
                    onChange={setText('primaryActivities')}
                    placeholder="Football, athletics, strength and conditioning..."
                    error={errors.primaryActivities}
                  />
                </div>
                <SelectField
                  id="partner-member-count"
                  label="Approximate number of athletes or members"
                  value={draft.memberCount}
                  options={MEMBER_COUNT_OPTIONS}
                  onChange={setText('memberCount')}
                  error={errors.memberCount}
                />
                <SelectField
                  id="partner-software"
                  label="Existing coaching or athlete management software"
                  value={draft.existingSoftware}
                  options={EXISTING_SOFTWARE_OPTIONS}
                  onChange={setText('existingSoftware')}
                  error={errors.existingSoftware}
                />
                <div className="sm:col-span-2">
                  <TextAreaField
                    id="partner-challenges"
                    label="Main organisational challenges"
                    value={draft.challenges}
                    onChange={setText('challenges')}
                    placeholder="What is hardest about supporting athletes, coaches and performance information across your organisation?"
                    rows={4}
                    required
                    error={errors.challenges}
                  />
                </div>
              </div>
            </section>

            <div className="my-8 h-px bg-line" />

            <section>
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-lime font-display text-sm leading-none text-ink">
                  3
                </span>
                <h2 className="text-xl font-bold text-white">
                  Partnership interests and pilot
                </h2>
              </div>

              <div className="mt-6 space-y-6">
                <CheckboxGroup
                  legend="Technology or partnership interests"
                  helper="Choose all that apply."
                  value={draft.interests}
                  options={PARTNERSHIP_INTEREST_OPTIONS}
                  onChange={(value) => setField('interests', value)}
                  columns={2}
                  error={errors.interests}
                />
                <RadioPills
                  name="partner-pilot-interest"
                  legend="Interested in participating in a pilot programme?"
                  value={draft.pilotInterest}
                  options={PARTNER_PILOT_OPTIONS}
                  onChange={setText('pilotInterest')}
                  columns={3}
                  error={errors.pilotInterest}
                />
                <TextAreaField
                  id="partner-additional-info"
                  label="Additional information"
                  value={draft.additionalInfo}
                  onChange={setText('additionalInfo')}
                  placeholder="Anything else you would like the SMACKGYM team to know?"
                  rows={4}
                />

                <div className="space-y-3">
                  <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-ink p-4 transition hover:border-muted">
                    <input
                      id="partner-privacy-consent"
                      type="checkbox"
                      checked={draft.privacyAccepted}
                      onChange={(event) =>
                        setField('privacyAccepted', event.target.checked)
                      }
                      aria-label="I have read the privacy information and understand how this enquiry will be reviewed."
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
                      and understand how this enquiry will be reviewed.{' '}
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
                      id="partner-marketing-consent"
                      type="checkbox"
                      checked={draft.marketingConsent}
                      onChange={(event) =>
                        setField('marketingConsent', event.target.checked)
                      }
                      aria-label="Send me optional organisation partnership and product updates."
                      className="mt-0.5 h-4 w-4 shrink-0 rounded border-line bg-surface"
                    />
                    <span className="text-sm leading-6 text-[#D7DDDA]">
                      Send me optional organisation partnership and product
                      updates.
                      <span className="mt-1 block text-xs leading-5 text-muted">
                        Optional. Separate from your enquiry and privacy
                        acknowledgement.
                      </span>
                    </span>
                  </label>
                </div>
              </div>
            </section>

            <div id="partner-enquiry-errors" className="mt-6">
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
                href="/partners"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line bg-ink px-6 py-3 text-xs font-extrabold uppercase tracking-[0.11em] text-white transition hover:border-lime hover:text-lime"
              >
                <ArrowLeft size={15} strokeWidth={2.6} aria-hidden="true" />
                Back to For Organisations
              </Link>
              <div className="flex flex-col items-stretch gap-2 sm:items-end">
                <Button type="submit" disabled={submitting} className="py-4">
                  {submitting ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink" />
                      Submitting enquiry
                    </>
                  ) : (
                    <>
                      Submit partnership enquiry
                      <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
                    </>
                  )}
                </Button>
                <p className="flex items-center justify-center gap-1.5 text-[0.66rem] text-muted/70 sm:justify-end">
                  <Clock size={11} aria-hidden="true" />
                  No partnership or pilot place is granted automatically.
                </p>
              </div>
            </div>
          </form>
        </div>
      </section>
    </>
  )
}
