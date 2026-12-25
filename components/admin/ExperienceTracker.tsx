'use client'

import { CalendarDays, Clock, MessageSquare, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useDemo } from '@/context/DemoProvider'
import { LEAD_CATEGORIES } from '@/lib/customer-intelligence'
import {
  EXPERIENCE_STATUS_LABELS,
  FEEDBACK_PHASES,
  getExperienceDay,
  getFeedbackWindowState,
  type FeedbackWindowState,
} from '@/lib/experience'

const FEEDBACK_STATE_LABELS: Record<FeedbackWindowState, string> = {
  locked: 'Locked',
  upcoming: 'Upcoming',
  available: 'Available now',
  completed: 'Completed',
  skipped: 'Skipped',
  missed: 'Window closed',
}

function formatDate(value: string | null, fallback = 'Not recorded') {
  if (!value) {
    return fallback
  }
  return new Date(value).toLocaleString('en-GB', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

export function ExperienceTracker() {
  const {
    state,
    loadDemoCompletedJourney,
    loadDemoExperience,
    issueExperienceInvitation,
    activateExperienceAccess,
    refreshExperience,
    recordFeedback,
  } = useDemo()
  const entitlement = state.experience.entitlement

  if (!entitlement) {
    return (
      <section className="rounded-[1.5rem] border border-line bg-surface p-6 sm:p-7">
        <p className="eyebrow">30-day experience tracker</p>
        <h2 className="mt-3 text-2xl font-bold text-white">
          No individual entitlement yet.
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          An entitlement is created only when both the Performance Check and
          Training Profile are complete. Email verification claims and saves
          it, while invitation and activation remain separate later steps.
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <Button onClick={loadDemoCompletedJourney} size="small">
            Load completed journey
          </Button>
          <Button
            onClick={() => loadDemoExperience('active')}
            variant="secondary"
            size="small"
          >
            Load active 30 days
          </Button>
        </div>
      </section>
    )
  }

  const day = getExperienceDay(entitlement)
  const status = EXPERIENCE_STATUS_LABELS[entitlement.status]
  const canInvite = entitlement.status === 'claimed'
  const canActivate =
    entitlement.status === 'claimed' || entitlement.status === 'invited'

  return (
    <section className="rounded-[1.5rem] border border-line bg-surface p-6 sm:p-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="eyebrow">30-day experience tracker</p>
          <h2 className="mt-3 text-2xl font-bold text-white">
            {status}
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            {LEAD_CATEGORIES[entitlement.leadCategory].label} ·{' '}
            {entitlement.email ?? 'No verified email yet'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            onClick={issueExperienceInvitation}
            disabled={!canInvite}
            size="small"
          >
            Issue invitation
          </Button>
          <Button
            onClick={activateExperienceAccess}
            disabled={!canActivate}
            variant="secondary"
            size="small"
          >
            Activate access
          </Button>
          <Button
            onClick={refreshExperience}
            variant="secondary"
            size="small"
          >
            Refresh status
          </Button>
        </div>
      </div>

      <dl className="mt-7 grid gap-4 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: 'Eligible',
            value: formatDate(entitlement.eligibleAt),
            Icon: ShieldCheck,
          },
          {
            label: 'Claimed / verified',
            value: formatDate(entitlement.claimedAt, 'Not claimed'),
            Icon: ShieldCheck,
          },
          {
            label: 'Access invitation',
            value: formatDate(entitlement.invitedAt, 'Not invited'),
            Icon: CalendarDays,
          },
          {
            label: 'Activated',
            value: formatDate(entitlement.activatedAt, 'Not activated'),
            Icon: Clock,
          },
          {
            label: 'Expires',
            value: formatDate(entitlement.expiresAt, 'Starts after activation'),
            Icon: CalendarDays,
          },
          {
            label: 'Experience day',
            value: day ? `Day ${day} of 30` : 'Not active',
            Icon: Clock,
          },
          {
            label: 'Analytics consent',
            value: entitlement.analyticsConsent ? 'Given' : 'Not given',
            Icon: ShieldCheck,
          },
          {
            label: 'Feedback',
            value: `${entitlement.feedback.filter((item) => item.status === 'completed').length} of 5 completed`,
            Icon: MessageSquare,
          },
        ].map(({ label, value, Icon }) => (
          <div key={label} className="rounded-xl border border-line bg-ink p-4">
            <dt className="flex items-center gap-2 text-[0.6rem] font-bold uppercase tracking-[0.13em] text-muted">
              <Icon size={13} className="text-lime" aria-hidden="true" />
              {label}
            </dt>
            <dd className="mt-2 text-sm font-medium leading-5 text-white">
              {value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-7 border-t border-line pt-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-lime">
              Voluntary feedback windows
            </p>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
              Feedback is optional at every interval. Completing, skipping or
              giving critical feedback never removes access or changes the
              expiry date.
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={() => loadDemoExperience('claimed')}
              variant="ghost"
              size="small"
            >
              Claimed demo
            </Button>
            <Button
              onClick={() => loadDemoExperience('active')}
              variant="ghost"
              size="small"
            >
              Active demo
            </Button>
            <Button
              onClick={() => loadDemoExperience('expired')}
              variant="ghost"
              size="small"
            >
              Expired demo
            </Button>
          </div>
        </div>

        <div className="mt-5 grid gap-3 lg:grid-cols-5">
          {FEEDBACK_PHASES.map((phase) => {
            const windowState = getFeedbackWindowState(
              entitlement,
              phase.id,
            )
            const available = windowState === 'available'
            const entry = entitlement.feedback.find(
              (item) => item.phaseId === phase.id,
            )
            return (
              <article
                key={phase.id}
                className="flex flex-col rounded-2xl border border-line bg-ink p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[0.62rem] font-bold text-lime">
                    {phase.windowLabel}
                  </span>
                  <span className="rounded-full border border-line px-2 py-0.5 text-[0.55rem] font-bold uppercase tracking-[0.1em] text-muted">
                    {FEEDBACK_STATE_LABELS[windowState]}
                  </span>
                </div>
                <h3 className="mt-3 text-sm font-semibold leading-5 text-white">
                  {phase.title}
                </h3>
                <p className="mt-2 flex-1 text-xs leading-5 text-muted">
                  {phase.focus}
                </p>
                {entry ? (
                  <p className="mt-3 text-[0.62rem] leading-4 text-muted/70">
                    Due {formatDate(entry.availableFrom)} –{' '}
                    {formatDate(entry.availableUntil)}
                  </p>
                ) : (
                  <p className="mt-3 text-[0.62rem] leading-4 text-muted/70">
                    Available after activation.
                  </p>
                )}
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    disabled={!available}
                    onClick={() => recordFeedback(phase.id, 'completed')}
                    className="rounded-lg border border-lime/30 bg-lime/10 px-2 py-2 text-[0.58rem] font-bold uppercase tracking-[0.08em] text-white transition hover:border-lime disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    Complete
                  </button>
                  <button
                    type="button"
                    disabled={!available}
                    onClick={() => recordFeedback(phase.id, 'skipped')}
                    className="rounded-lg border border-line px-2 py-2 text-[0.58rem] font-bold uppercase tracking-[0.08em] text-muted transition hover:border-muted hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    Skip
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
