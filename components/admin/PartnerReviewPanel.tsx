'use client'

import { Building2 } from 'lucide-react'
import { TrackingSelect } from '@/components/admin/TrackingSelect'
import { Button } from '@/components/ui/Button'
import { useDemo } from '@/context/DemoProvider'
import {
  LEAD_CATEGORIES,
  PARTNERSHIP_STAGE_LABELS,
  PILOT_STATUS_LABELS,
  type PartnershipStage,
  type PilotParticipationStatus,
} from '@/lib/customer-intelligence'

const STAGE_VALUES = Object.keys(PARTNERSHIP_STAGE_LABELS) as PartnershipStage[]
const PILOT_VALUES = Object.keys(
  PILOT_STATUS_LABELS,
) as PilotParticipationStatus[]

function formatDate(value: string) {
  return new Date(value).toLocaleString('en-GB', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

export function PartnerReviewPanel() {
  const { state, loadDemoPartnerEnquiry, updatePartnerTracking } = useDemo()
  const enquiry = state.partner.enquiry

  return (
    <section className="rounded-[1.5rem] border border-line bg-surface p-6 sm:p-7">
      <p className="eyebrow">Organisations and technology partners</p>
      <h2 className="mt-3 flex items-center gap-3 text-2xl font-bold text-white">
        <Building2 size={21} className="text-lime" aria-hidden="true" />
        Partnership pipeline
      </h2>

      {!enquiry ? (
        <>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            No organisation enquiry is loaded. Submit one through the For
            Organisations journey or load a synthetic record to review.
          </p>
          <Button
            onClick={loadDemoPartnerEnquiry}
            variant="secondary"
            size="small"
            className="mt-5"
          >
            Load organisation enquiry
          </Button>
        </>
      ) : (
        <>
          <dl className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Organisation', enquiry.organisationName],
              ['Category', LEAD_CATEGORIES[enquiry.leadCategory].label],
              ['Contact', `${enquiry.contactName} · ${enquiry.businessEmail}`],
              ['Submitted', formatDate(enquiry.submittedAt)],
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
              id="partner-stage"
              label="Partnership discussion stage"
              value={enquiry.partnershipStage}
              options={STAGE_VALUES.map((value) => ({
                value,
                label: PARTNERSHIP_STAGE_LABELS[value],
              }))}
              onChange={(partnershipStage) =>
                updatePartnerTracking({ partnershipStage })
              }
            />
            <TrackingSelect
              id="partner-pilot"
              label="Pilot participation"
              value={enquiry.pilotParticipation}
              options={PILOT_VALUES.map((value) => ({
                value,
                label: PILOT_STATUS_LABELS[value],
              }))}
              onChange={(pilotParticipation) =>
                updatePartnerTracking({ pilotParticipation })
              }
            />
          </div>

          <div className="mt-5 rounded-xl border border-line bg-ink p-4">
            <p className="text-[0.6rem] font-bold uppercase tracking-[0.13em] text-muted">
              Enquiry interests
            </p>
            <p className="mt-2 text-sm leading-6 text-[#D7DDDA]">
              {enquiry.interests.join(', ')}
            </p>
          </div>

          <p className="mt-4 text-xs leading-5 text-muted/70">
            New enquiries begin with no partnership or pilot place granted.
            These controls record internal review progress only.
          </p>
        </>
      )}
    </section>
  )
}
