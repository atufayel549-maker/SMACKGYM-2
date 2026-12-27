'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Mail,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react'
import { PageIntro } from '@/components/PageIntro'
import { Button, ButtonLink } from '@/components/ui/Button'
import { useDemo } from '@/context/DemoProvider'

export function VerifyEmail() {
  const router = useRouter()
  const { state, verifyWaitlist, markEmailChange } = useDemo()
  const waitlist = state.waitlist
  const [verifying, setVerifying] = useState(false)
  const [resending, setResending] = useState(false)
  const [resent, setResent] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const simulated = async () => {
    if (verifying) {
      return
    }
    setError(null)
    setVerifying(true)
    try {
      await new Promise((resolve) => {
        window.setTimeout(resolve, 650)
      })
      verifyWaitlist()
      router.push('/welcome')
    } catch {
      setVerifying(false)
      setError(
        'The verification simulation could not finish. Please try again.',
      )
    }
  }

  const resend = async () => {
    if (resending) {
      return
    }
    setError(null)
    setResent(false)
    setResending(true)
    try {
      await new Promise((resolve) => {
        window.setTimeout(resolve, 500)
      })
      setResent(true)
    } catch {
      setError('The demo resend could not complete. Please try again.')
    } finally {
      setResending(false)
    }
  }

  const changeEmail = () => {
    markEmailChange()
    router.push('/early-access')
  }

  const verified = waitlist?.verificationStatus === 'verified'

  return (
    <>
      <PageIntro
        eyebrow="Email verification"
        title={
          verified ? (
            <>
              Email
              <br />
              <span className="text-lime">verified.</span>
            </>
          ) : (
            <>
              Confirm your
              <br />
              <span className="text-lime">email.</span>
            </>
          )
        }
        description={
          waitlist
            ? verified
              ? 'Your demo email is confirmed. View your waiting-list place and progress towards 30 days free.'
              : 'Confirm your email address to finish joining the waiting list. Your 30-day reward requires both completion steps.'
            : 'Join the waiting list first to create a verification step.'
        }
      >
        {waitlist ? (
          <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm text-white">
            <Mail size={15} className="shrink-0 text-lime" aria-hidden="true" />
            <span className="truncate">{waitlist.email}</span>
          </span>
        ) : null}
      </PageIntro>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-2xl px-5 sm:px-8">
          {!waitlist ? (
            <div className="rounded-[1.75rem] border border-line bg-surface p-7 text-center shadow-card sm:p-10">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-line bg-ink text-lime">
                <Mail size={24} aria-hidden="true" />
              </div>
              <h2 className="mt-6 text-2xl font-bold text-white">
                Nothing to verify yet.
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted">
                Join the waiting list first. This screen will then show the email
                address and a clearly labelled verification simulation.
              </p>
              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <ButtonLink href="/early-access">
                  Join the waiting list
                  <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href="/" variant="secondary">
                  Back to home
                </ButtonLink>
              </div>
            </div>
          ) : verified ? (
            <div className="rounded-[1.75rem] border border-lime/25 bg-surface p-7 text-center shadow-card sm:p-10">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-lime text-ink shadow-glow">
                <CheckCircle2 size={30} strokeWidth={2.5} aria-hidden="true" />
              </div>
              <h2 className="mt-6 text-2xl font-bold text-white">
                Your email is verified.
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted">
                {waitlist.email} is marked as verified in this demonstration.
                Continue to see your waiting-list confirmation and the two
                steps needed to unlock your future 30-day experience.
              </p>
              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <ButtonLink href="/welcome">
                  Continue to my next steps
                  <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
                </ButtonLink>
                <button
                  type="button"
                  onClick={changeEmail}
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-line bg-ink px-6 py-3 text-xs font-extrabold uppercase tracking-[0.11em] text-white transition hover:border-lime hover:text-lime"
                >
                  Change email
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-[1.75rem] border border-line bg-surface p-6 shadow-card sm:p-9">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-lime/25 bg-lime/10 text-lime">
                  <Mail size={21} aria-hidden="true" />
                </div>
                <div>
                  <p className="eyebrow">Verification email</p>
                  <h2 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                    Check the inbox for{' '}
                    <span className="break-all text-lime">{waitlist.email}</span>
                  </h2>
                </div>
              </div>

              <p className="mt-6 text-sm leading-7 text-muted">
                In the live product, SMACKGYM would send a{' '}
                <strong className="text-white">6-digit verification code</strong>{' '}
                and a{' '}
                <strong className="text-white">one-time verification link</strong>{' '}
                to this address. Opening the link or entering the code would
                confirm your email. Your future 30-day entitlement is saved
                only after your performance profile and all five questions are complete.
              </p>

              <div className="mt-6 rounded-2xl border border-line bg-ink p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    size={18}
                    className="mt-0.5 shrink-0 text-lime"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-white">
                      This demo does not send email.
                    </p>
                    <p className="mt-1.5 text-sm leading-6 text-muted">
                      Nothing has left this browser tab. Use the simulation
                      button below to mark the synthetic email address as
                      verified and continue.
                    </p>
                  </div>
                </div>
              </div>

              {resent ? (
                <p
                  role="status"
                  className="mt-5 rounded-xl border border-lime/25 bg-lime/[0.06] px-4 py-3 text-sm leading-6 text-[#D7DDDA]"
                >
                  <strong className="text-white">Demo resend complete:</strong>{' '}
                  in the live product, a fresh code and link would now be sent
                  to {waitlist.email}. No email was sent here.
                </p>
              ) : null}

              {error ? (
                <p
                  role="alert"
                  className="mt-5 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-200"
                >
                  {error}
                </p>
              ) : null}

              <div className="mt-7 space-y-3">
                <Button
                  type="button"
                  onClick={simulated}
                  disabled={verifying}
                  className="w-full py-4"
                >
                  {verifying ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink" />
                      Verifying email
                    </>
                  ) : (
                    <>
                      <CheckCircle2 size={16} aria-hidden="true" />
                      Simulate email verification
                    </>
                  )}
                </Button>

                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={resend}
                    disabled={resending}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line bg-ink px-5 py-3 text-xs font-extrabold uppercase tracking-[0.11em] text-white transition hover:border-lime hover:text-lime disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <RefreshCw
                      size={15}
                      className={resending ? 'animate-spin' : undefined}
                      aria-hidden="true"
                    />
                    {resending ? 'Resending' : 'Resend email'}
                  </button>
                  <button
                    type="button"
                    onClick={changeEmail}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line bg-ink px-5 py-3 text-xs font-extrabold uppercase tracking-[0.11em] text-white transition hover:border-lime hover:text-lime"
                  >
                    Change email
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="mt-6 flex items-center justify-center">
              <Link
                href="/early-access"
                className="inline-flex items-center gap-2 text-xs font-semibold text-muted transition hover:text-white"
              >
                <ArrowLeft size={14} aria-hidden="true" />
                Back to the waiting list
              </Link>
          </div>
        </div>
      </section>
    </>
  )
}
