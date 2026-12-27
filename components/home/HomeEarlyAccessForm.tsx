'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useDemo } from '@/context/DemoProvider'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function HomeEarlyAccessForm() {
  const router = useRouter()
  const { state, submitWaitlist } = useDemo()
  const existing = state.waitlist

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
      setEmailError('Enter your email address.')
      invalid = true
    } else if (!EMAIL_PATTERN.test(cleanEmail)) {
      setEmailError('Enter a valid email address, such as name@example.com.')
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
        firstName: existing?.firstName ?? '',
        email: cleanEmail,
        ageConfirmed,
        marketingConsent,
        analyticsConsent,
      })
      setSubmitting(false)
      router.push('/verify')
    } catch {
      setSubmitting(false)
      setFormError('We could not complete this preview step. Please try again.')
    }
  }

  return (
    <div className="mx-auto mt-9 max-w-2xl">
      {existing?.verificationStatus === 'verified' ? (
        <div className="mb-5 flex flex-col items-center justify-center gap-2 rounded-2xl border border-lime/25 bg-lime/[0.06] px-4 py-3 text-sm text-[#D7DDDA] sm:flex-row">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 size={16} className="text-lime" aria-hidden="true" />
            Your 30-day entitlement is saved.
          </span>
          <Link href="/welcome" className="font-semibold text-lime hover:text-white">
            View my 30 days
          </Link>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate>
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="flex-1 text-left">
            <label htmlFor="home-early-access-email" className="sr-only">
              Enter your email address.
            </label>
            <input
              id="home-early-access-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value)
                setEmailError(null)
              }}
              placeholder="Enter your email address."
              aria-invalid={Boolean(emailError)}
              aria-describedby={
                emailError ? 'home-early-access-email-error' : undefined
              }
              className="field-shell min-h-12"
            />
            {emailError ? (
              <p
                id="home-early-access-email-error"
                role="alert"
                className="mt-2 text-xs leading-5 text-red-300"
              >
                {emailError}
              </p>
            ) : null}
          </div>
          <Button
            type="submit"
            aria-label="Join the waiting list"
            disabled={submitting}
            className="shrink-0 sm:px-7"
          >
            {submitting ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink" />
                Saving
              </>
            ) : (
              <>
                Join the waiting list
                <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
              </>
            )}
          </Button>
        </div>

        <div className="mt-4 space-y-2.5 text-left">
          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-surface/70 px-4 py-3 text-sm leading-5 text-[#D7DDDA] transition hover:border-muted">
            <input
              type="checkbox"
              checked={ageConfirmed}
              onChange={(event) => {
                setAgeConfirmed(event.target.checked)
                setAgeError(null)
              }}
              aria-invalid={Boolean(ageError)}
              aria-describedby={
                ageError ? 'home-early-access-age-error' : undefined
              }
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-line bg-ink"
            />
            <span>
              I confirm that I am aged 18 or older.{' '}
              <span className="text-lime">Required</span>
            </span>
          </label>
          {ageError ? (
            <p
              id="home-early-access-age-error"
              role="alert"
              className="text-xs leading-5 text-red-300"
            >
              {ageError}
            </p>
          ) : null}

          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-surface/70 px-4 py-3 text-sm leading-5 text-[#D7DDDA] transition hover:border-muted">
            <input
              type="checkbox"
              checked={marketingConsent}
              onChange={(event) => setMarketingConsent(event.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-line bg-ink"
            />
            <span>
              Send me optional product and launch updates.
              <span className="mt-1 block text-xs leading-5 text-muted">
                Optional. You can join without ticking this box.
              </span>
            </span>
          </label>

          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-surface/70 px-4 py-3 text-sm leading-5 text-[#D7DDDA] transition hover:border-muted">
            <input
              type="checkbox"
              checked={analyticsConsent}
              onChange={(event) => setAnalyticsConsent(event.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-line bg-ink"
            />
            <span>
              Allow optional product analytics to help improve SMACKGYM.
              <span className="mt-1 block text-xs leading-5 text-muted">
                Optional and separate from registration and marketing consent.
              </span>
            </span>
          </label>
        </div>

        {formError ? (
          <p
            role="alert"
            className="mt-4 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-200"
          >
            {formError}
          </p>
        ) : null}

        <p className="mt-5 text-center text-xs leading-5 text-muted/70">
          By continuing, you acknowledge our{' '}
          <Link href="/privacy" className="text-muted underline hover:text-lime">
            draft privacy information
          </Link>
          . In this pre-launch preview, registration is simulated and no email
          is sent.
        </p>
      </form>
    </div>
  )
}
