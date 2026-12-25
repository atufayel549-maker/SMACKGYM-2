'use client'

import { History, Mail, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useDemo } from '@/context/DemoProvider'
import {
  DISCOVERY_QUESTIONS,
  getDiscoveryAnswerLabel,
} from '@/lib/discovery'
import { LEAD_CATEGORIES } from '@/lib/customer-intelligence'
import { scoreAssessment } from '@/lib/assessment'

function formatDate(value: string | null, fallback = 'Not recorded') {
  if (!value) {
    return fallback
  }
  return new Date(value).toLocaleString('en-GB', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

function ConsentBadge({ granted, label }: { granted: boolean; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-ink px-3 py-1.5 text-[0.62rem] font-semibold text-[#D7DDDA]">
      <span
        className={
          granted
            ? 'h-1.5 w-1.5 rounded-full bg-lime'
            : 'h-1.5 w-1.5 rounded-full bg-muted/50'
        }
      />
      {label}: {granted ? 'given' : 'not given'}
    </span>
  )
}

export function CustomerHistoryPanel() {
  const { state, loadDemoCompletedJourney } = useDemo()
  const waitlist = state.waitlist
  const assessment = state.assessment
  const history = state.discovery.history
  const result = scoreAssessment(assessment.answers)

  if (!waitlist && !assessment.completedAt && history.length === 0) {
    return (
      <section className="rounded-[1.5rem] border border-line bg-surface p-6 sm:p-7">
        <p className="eyebrow">Individual history</p>
        <h2 className="mt-3 text-2xl font-bold text-white">
          No individual responses yet.
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          Complete the Performance Check and Training Profile, or load a
          synthetic completed journey to review consent and response history.
        </p>
        <Button onClick={loadDemoCompletedJourney} size="small" className="mt-5">
          Load completed individual journey
        </Button>
      </section>
    )
  }

  return (
    <section className="rounded-[1.5rem] border border-line bg-surface p-6 sm:p-7">
      <p className="eyebrow">Individual history</p>
      <h2 className="mt-3 flex items-center gap-3 text-2xl font-bold text-white">
        <History size={21} className="text-lime" aria-hidden="true" />
        Registration, consent and responses
      </h2>

      <div className="mt-7 grid gap-4 lg:grid-cols-2">
        <article className="rounded-2xl border border-line bg-ink p-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-lime">
            <Mail size={14} aria-hidden="true" />
            Registration record
          </div>
          {waitlist ? (
            <>
              <dl className="mt-4 space-y-3 text-sm">
                {[
                  ['Email', waitlist.email],
                  ['Lead category', LEAD_CATEGORIES[waitlist.leadCategory].label],
                  ['Verification', waitlist.verificationStatus],
                  ['Registered', formatDate(waitlist.registeredAt)],
                  ['Verified', formatDate(waitlist.verifiedAt, 'Not verified')],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-start justify-between gap-4 border-b border-line pb-3 last:border-0 last:pb-0"
                  >
                    <dt className="text-muted">{label}</dt>
                    <dd className="max-w-[62%] text-right font-medium capitalize text-white">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-4 flex flex-wrap gap-2">
                <ConsentBadge
                  granted={waitlist.marketingConsent}
                  label="Marketing"
                />
                <ConsentBadge
                  granted={waitlist.analyticsConsent}
                  label="Analytics"
                />
              </div>
            </>
          ) : (
            <p className="mt-4 text-sm leading-6 text-muted">
              No verified or unverified registration in this demo.
            </p>
          )}
        </article>

        <article className="rounded-2xl border border-line bg-ink p-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-lime">
            <ShieldCheck size={14} aria-hidden="true" />
            Performance Check
          </div>
          {assessment.completedAt ? (
            <dl className="mt-4 space-y-3 text-sm">
              {[
                ['Completed', formatDate(assessment.completedAt)],
                ['Overall score', result.overall === null ? 'Incomplete' : `${result.overall} / 100`],
                ['Training level', assessment.answers.trainingLevel ?? 'Not provided'],
                ['Primary sport', assessment.answers.sport ?? 'Not provided'],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-start justify-between gap-4 border-b border-line pb-3 last:border-0 last:pb-0"
                >
                  <dt className="text-muted">{label}</dt>
                  <dd className="max-w-[62%] text-right font-medium text-white">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="mt-4 text-sm leading-6 text-muted">
              Performance Check not completed in this demo.
            </p>
          )}
        </article>
      </div>

      <div className="mt-5 rounded-2xl border border-line bg-ink p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-lime">
            Training Profile response history
          </p>
          <span className="text-[0.62rem] text-muted">
            {history.length} saved{' '}
            {history.length === 1 ? 'submission' : 'submissions'}
          </span>
        </div>
        {history.length === 0 ? (
          <p className="mt-4 text-sm leading-6 text-muted">
            No Training Profile responses have been submitted in this demo.
          </p>
        ) : (
          <div className="mt-4 space-y-3">
            {[...history].reverse().map((snapshot) => (
              <details
                key={snapshot.id}
                className="rounded-xl border border-line bg-surface p-4"
              >
                <summary className="cursor-pointer text-sm font-semibold text-white">
                  {formatDate(snapshot.submittedAt)} · {snapshot.answers.struggle ? 'Answered' : 'Skipped'}{' '}
                  responses
                </summary>
                <div className="mt-4 space-y-3">
                  {DISCOVERY_QUESTIONS.map((question) => {
                    const value = snapshot.answers[question.key]
                    const skipped = snapshot.skipped.includes(question.key)
                    return (
                      <div
                        key={question.key}
                        className="border-b border-line pb-3 last:border-0 last:pb-0"
                      >
                        <p className="text-[0.62rem] font-bold uppercase tracking-[0.12em] text-muted">
                          Q{question.number} · {question.key === 'spending' || question.key === 'willingness' ? 'Research only' : 'Training Profile'}
                        </p>
                        <p className="mt-1 text-xs leading-5 text-white">
                          {value
                            ? getDiscoveryAnswerLabel(question.key, value)
                            : skipped
                              ? 'Skipped'
                              : 'Not answered'}
                        </p>
                      </div>
                    )
                  })}
                  <p className="text-[0.62rem] leading-5 text-muted/70">
                    Snapshot {snapshot.id} · {snapshot.version} ·{' '}
                    {snapshot.currency}. Pricing answers are research only and
                    never affect eligibility or recommendations.
                  </p>
                </div>
              </details>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
