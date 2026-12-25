'use client'

import { Trophy } from 'lucide-react'
import { TrackingSelect } from '@/components/admin/TrackingSelect'
import { Button } from '@/components/ui/Button'
import { useDemo } from '@/context/DemoProvider'
import type {
  FoundingInvitationStatus,
  FoundingReviewStatus,
} from '@/lib/founding'

const REVIEW_OPTIONS: Array<{ value: FoundingReviewStatus; label: string }> = [
  { value: 'under_review', label: 'Under review' },
  { value: 'shortlisted', label: 'Shortlisted' },
  { value: 'approved_for_pilot', label: 'Approved for pilot review' },
  { value: 'declined', label: 'Declined' },
]

const INVITATION_OPTIONS: Array<{
  value: FoundingInvitationStatus
  label: string
}> = [
  { value: 'not_invited', label: 'Not invited' },
  { value: 'invited', label: 'Invited' },
  { value: 'accepted', label: 'Accepted' },
  { value: 'declined', label: 'Declined' },
]

function formatDate(value: string) {
  return new Date(value).toLocaleString('en-GB', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

export function FoundingAthleteReviewPanel() {
  const { state, loadDemoApplication, updateFoundingTracking } = useDemo()
  const application = state.founding.application

  return (
    <section className="rounded-[1.5rem] border border-line bg-surface p-6 sm:p-7">
      <p className="eyebrow">Founding Athlete Programme</p>
      <h2 className="mt-3 flex items-center gap-3 text-2xl font-bold text-white">
        <Trophy size={21} className="text-lime" aria-hidden="true" />
        Application review
      </h2>

      {!application ? (
        <>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            No Founding Athlete application is loaded. Submit one through the
            programme journey or load a synthetic record for review.
          </p>
          <Button
            onClick={loadDemoApplication}
            variant="secondary"
            size="small"
            className="mt-5"
          >
            Load Founding Athlete application
          </Button>
        </>
      ) : (
        <>
          <dl className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Reference', application.id],
              ['Sport', application.primarySport],
              ['Country', application.country],
              ['Submitted', formatDate(application.submittedAt)],
            ].map(([label, value]) => (
              <div
                key={label}
                className="rounded-xl border border-line bg-ink p-4"
              >
                <dt className="text-[0.6rem] font-bold uppercase tracking-[0.13em] text-muted">
                  {label}
                </dt>
                <dd className="mt-2 break-words text-sm font-medium text-white">
                  {value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <TrackingSelect
              id="founding-review-status"
              label="Review status"
              value={application.reviewStatus}
              options={REVIEW_OPTIONS}
              onChange={(reviewStatus) =>
                updateFoundingTracking({ reviewStatus })
              }
            />
            <TrackingSelect
              id="founding-invitation-status"
              label="Invitation status"
              value={application.invitationStatus}
              options={INVITATION_OPTIONS}
              onChange={(invitationStatus) =>
                updateFoundingTracking({ invitationStatus })
              }
            />
          </div>

          <p className="mt-4 text-xs leading-5 text-muted/70">
            This workflow tracks the proposed 28-day pilot separately from the
            30-day experience. Selection is never based on willingness to
            purchase.
          </p>
        </>
      )}
    </section>
  )
}
