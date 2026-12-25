'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  ShieldCheck,
  Trophy,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useDemo } from '@/context/DemoProvider'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const BENEFITS = [
  {
    title: 'Personalised 30-day guidance',
    description:
      'Experience personalised training, nutrition and recovery guidance when the app becomes available.',
    Icon: Mail,
  },
  {
    title: 'A saved future entitlement',
    description:
      'Verify your email to claim and save 30 days of complimentary access to eligible app features.',
    Icon: ShieldCheck,
  },
  {
    title: 'Help shape the experience',
    description:
      'Optional Training Profile answers, feedback and consented analytics help us improve SMACKGYM.',
    Icon: Trophy,
  },
]

export function EarlyAccessForm() {
  const router = useRouter()
  const { state, submitWaitlist } = useDemo()
  const existing = state.waitlist

  const [firstName, setFirstName] = useState(existing?.firstName ?? '')
  const [email, setEmail] = useState(existing?.email ?? '')
  const [ageConfirmed, setAgeConfirmed] = useState(
    existing?.ageConfirmed ?? false,
  )
  const [marketingConsent, setMarketingConsent] = useState(
    existing?.marketingConsent ?? false,
  )
  const [analyticsConsent, setAnalyticsConsent] = useState(
    existing?.analyticsConsent ?? false,
  )
  const [emailError, setEmailError] = useState<string | null>(null)
  const [ageError, setAgeError] = useState<string | null>(null)
  const [formError, setFormError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (submitting) {
      return
    }

    setEmailError(null)
    setAgeError(null)
    setFormError(null)

    const cleanEmail = email.trim()
    let invalid = false

    if (!cleanEmail) {
      setEmailError('Enter your email address to unlock your 30 days.')
      invalid = true
    } else if (!EMAIL_PATTERN.test(cleanEmail)) {
      setEmailError(
        'Enter a valid email address, such as name@example.com.',
      )
      invalid = true
    }

    if (!ageConfirmed) {
      setAgeError('Please confirm that you are aged 18 or older.')
      invalid = true
    }

    if (invalid) {
      return
    }

    setSubmitting(true)
    try {
      await new Promise((resolve) => {
        window.setTimeout(resolve, 550)
      })
      submitWaitlist({
        firstName,
        email: cleanEmail,
        ageConfirmed,
        marketingConsent,
        analyticsConsent,
      })
      setSubmitting(false)
      router.push('/verify')
    } catch {
      setSubmitting(false)
      setFormError(
        'We could not complete this demo step. Please try again.',
      )
    }
  }

  return (
    <section className="relative overflow-hidden py-12 sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-[28rem] w-[28rem] rounded-full bg-lime/[0.06] blur-3xl"
      />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-20 lg:px-10">
        <div>
          <p className="eyebrow">30-day experience</p>
          <h1 className="display-title mt-5 max-w-xl text-[clamp(3.6rem,7vw,6.2rem)] text-white">
            30 days.
            <br />
            <span className="text-lime">Completely free.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg">
            Experience personalised training, nutrition and recovery guidance
            built around your goals. Complete your Performance Check and
            Training Profile to unlock your free 30-day SMACKGYM experience when
            the app becomes available.
          </p>
          <p className="mt-4 max-w-xl text-sm leading-6 text-[#D7DDDA]">
            No payment required. No automatic subscription commitment. Your 30
            days begin when eligible app access is activated, not when you join
            the waiting list.
          </p>

          <div className="mt-9 space-y-5">
            {BENEFITS.map(({ title, description, Icon }) => (
              <div key={title} className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-lime">
                  <Icon size={18} strokeWidth={2.2} aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-bold text-white">{title}</h2>
                  <p className="mt-1 max-w-md text-sm leading-6 text-muted">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-start gap-2.5 rounded-xl border border-line bg-surface/60 p-4 text-xs leading-5 text-muted">
            <ShieldCheck
              size={16}
              className="mt-0.5 shrink-0 text-lime"
              aria-hidden="true"
            />
            <p>
              <strong className="text-white">Demo only:</strong> this form keeps
              synthetic demonstration data in memory for this browser tab. It
              does not send or store real personal information.
            </p>
          </div>
        </div>

        <div className="rounded-[1.75rem] border border-line bg-surface p-5 shadow-card sm:p-8 lg:p-9">
          {existing?.verificationStatus === 'verified' ? (
            <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-lime/25 bg-lime/[0.06] p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-2.5">
                <CheckCircle2
                  size={18}
                  className="mt-0.5 shrink-0 text-lime"
                  aria-hidden="true"
                />
                <p className="text-sm leading-5 text-[#D7DDDA]">
                  <span className="font-semibold text-white">
                    This demo already has a verified email.
                  </span>{' '}
                  Submit again only if you want to change it.
                </p>
              </div>
              <Link
                href="/welcome"
                className="shrink-0 text-xs font-bold uppercase tracking-[0.12em] text-lime hover:text-white"
              >
                View my 30 days
              </Link>
            </div>
          ) : null}

          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="eyebrow">Save your 30-day entitlement</p>
              <h2 className="mt-3 text-2xl font-bold text-white">
                Claim and save your 30 days.
              </h2>
            </div>
            <span className="shrink-0 rounded-full border border-line bg-ink px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-[0.12em] text-muted">
              Simulated
            </span>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
            <div>
              <label
                htmlFor="early-access-first-name"
                className="mb-2 flex items-center justify-between text-sm font-semibold text-white"
              >
                First name
                <span className="text-[0.62rem] font-medium uppercase tracking-[0.12em] text-muted">
                  Optional
                </span>
              </label>
              <input
                id="early-access-first-name"
                name="firstName"
                type="text"
                autoComplete="given-name"
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
                placeholder="Alex"
                className="field-shell"
              />
            </div>

            <div>
              <label
                htmlFor="early-access-email"
                className="mb-2 flex items-center justify-between text-sm font-semibold text-white"
              >
                Email address
                <span className="text-[0.62rem] font-medium uppercase tracking-[0.12em] text-lime">
                  Required
                </span>
              </label>
              <input
                id="early-access-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value)
                  setEmailError(null)
                }}
                placeholder="you@example.com"
                aria-invalid={Boolean(emailError)}
                aria-describedby={
                  emailError ? 'early-access-email-error' : undefined
                }
                className="field-shell"
              />
              {emailError ? (
                <p
                  id="early-access-email-error"
                  role="alert"
                  className="mt-2 text-xs leading-5 text-red-300"
                >
                  {emailError}
                </p>
              ) : null}
            </div>

            <div className="space-y-3">
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-ink p-4 transition hover:border-muted">
                <input
                  type="checkbox"
                  checked={ageConfirmed}
                  onChange={(event) => {
                    setAgeConfirmed(event.target.checked)
                    setAgeError(null)
                  }}
                  aria-invalid={Boolean(ageError)}
                  aria-describedby={
                    ageError ? 'early-access-age-error' : undefined
                  }
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-line bg-surface"
                />
                <span className="text-sm leading-5 text-[#D7DDDA]">
                  I confirm that I am aged 18 or older.{' '}
                  <span className="text-lime">Required</span>
                </span>
              </label>
              {ageError ? (
                <p
                  id="early-access-age-error"
                  role="alert"
                  className="text-xs leading-5 text-red-300"
                >
                  {ageError}
                </p>
              ) : null}

              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-ink p-4 transition hover:border-muted">
                <input
                  type="checkbox"
                  checked={marketingConsent}
                  onChange={(event) =>
                    setMarketingConsent(event.target.checked)
                  }
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-line bg-surface"
                />
                <span className="text-sm leading-5 text-[#D7DDDA]">
                  I would like to receive optional product and launch updates.
                  <span className="mt-1 block text-xs leading-5 text-muted">
                    Optional. You can register without ticking this box.
                  </span>
                </span>
              </label>

              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-ink p-4 transition hover:border-muted">
                <input
                  type="checkbox"
                  checked={analyticsConsent}
                  onChange={(event) =>
                    setAnalyticsConsent(event.target.checked)
                  }
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-line bg-surface"
                />
                <span className="text-sm leading-5 text-[#D7DDDA]">
                  I allow optional product analytics to help improve SMACKGYM.
                  <span className="mt-1 block text-xs leading-5 text-muted">
                    Optional and separate from registration and marketing
                    consent.
                  </span>
                </span>
              </label>
            </div>

            {formError ? (
              <p
                role="alert"
                className="rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-200"
              >
                {formError}
              </p>
            ) : null}

            <Button
              type="submit"
              disabled={submitting}
              className="w-full py-4"
            >
              {submitting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink" />
                  Saving your 30 days
                </>
              ) : (
                <>
                  Unlock my 30 days
                  <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
                </>
              )}
            </Button>
          </form>

          <p className="mt-5 text-center text-xs leading-5 text-muted/70">
            By continuing, you acknowledge our{' '}
            <Link href="/privacy" className="text-muted underline hover:text-lime">
              draft privacy information
            </Link>
            . No account is created and no email is sent in this demo.
          </p>
        </div>
      </div>
    </section>
  )
}
