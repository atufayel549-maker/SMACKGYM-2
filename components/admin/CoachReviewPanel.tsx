'use client'

import { UserCheck } from 'lucide-react'
import { TrackingSelect } from '@/components/admin/TrackingSelect'
import { Button } from '@/components/ui/Button'
import { useDemo } from '@/context/DemoProvider'
import {
  COACH_REVIEW_LABELS,
  QUALIFICATION_STATUS_LABELS,
  type CoachReviewStatus,
  type QualificationVerificationStatus,
} from '@/lib/customer-intelligence'

const REVIEW_STATUSES = Object.keys(
  COACH_REVIEW_LABELS,
) as CoachReviewStatus[]
const QUALIFICATION_STATUSES = Object.keys(
  QUALIFICATION_STATUS_LABELS,
) as QualificationVerificationStatus[]

function formatDate(value: string) {
  return new Date(value).toLocaleString('en-GB', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

export function CoachReviewPanel() {
  const {
    state,
    loadDemoCoachApplication,
    updateCoachReviewStatus,
    updateCoachQualificationStatus,
  } = useDemo()
  const application = state.coach.application

  return (
    <section className="rounded-[1.5rem] border border-line bg-surface p-6 sm:p-7">
      <p className="eyebrow">Founding Coach Programme</p>
      <h2 className="mt-3 flex items-center gap-3 text-2xl font-bold text-white">
        <UserCheck size={21} className="text-lime" aria-hidden="true" />
        Coach applications
      </h2>

      {!application ? (
        <>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            No coach application is loaded. Apply through the For Coaches
            journey or load a synthetic record to review.
          </p>
          <Button
            onClick={loadDemoCoachApplication}
            variant="secondary"
            size="small"
            className="mt-5"
          >
            Load coach application
          </Button>
        </>
      ) : (
        <>
          <dl className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Applicant', application.fullName],
              ['Email', application.email],
              ['Expertise', application.expertise],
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

          <div className="mt-5 rounded-xl border border-line bg-ink p-4">
            <p className="text-[0.6rem] font-bold uppercase tracking-[0.13em] text-muted">
              Qualifications supplied by applicant
            </p>
            <p className="mt-2 text-sm leading-6 text-[#D7DDDA]">
              {application.qualifications}
            </p>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <TrackingSelect
              id="coach-review-status"
              label="Application review status"
              value={application.reviewStatus}
              options={REVIEW_STATUSES.map((value) => ({
                value,
                label: COACH_REVIEW_LABELS[value],
              }))}
              onChange={updateCoachReviewStatus}
            />
            <TrackingSelect
              id="coach-qualification-status"
              label="Qualification verification"
              value={application.qualificationVerification}
              options={QUALIFICATION_STATUSES.map((value) => ({
                value,
                label: QUALIFICATION_STATUS_LABELS[value],
              }))}
              onChange={updateCoachQualificationStatus}
            />
          </div>

          <p className="mt-4 text-xs leading-5 text-muted/70">
            Applications enter the system under review with qualifications not
            verified. Verification is recorded separately and never happens
            automatically. Live marketplace payments remain disabled.
          </p>
        </>
      )}
    </section>
  )
}
