'use client'

import {
  Building2,
  PlayCircle,
  RotateCcw,
  UserCheck,
  Users,
} from 'lucide-react'
import { AdminLeadSummary } from '@/components/admin/AdminLeadSummary'
import { CoachReviewPanel } from '@/components/admin/CoachReviewPanel'
import { CustomerHistoryPanel } from '@/components/admin/CustomerHistoryPanel'
import { ExperienceTracker } from '@/components/admin/ExperienceTracker'
import { FoundingAthleteReviewPanel } from '@/components/admin/FoundingAthleteReviewPanel'
import { MarketplaceReadinessPanel } from '@/components/admin/MarketplaceReadinessPanel'
import { PartnerReviewPanel } from '@/components/admin/PartnerReviewPanel'
import { PageIntro } from '@/components/PageIntro'
import { Button, ButtonLink } from '@/components/ui/Button'
import { useDemo } from '@/context/DemoProvider'

export function AdminDashboard() {
  const {
    loadDemoCompletedJourney,
    loadDemoCoachApplication,
    loadDemoPartnerEnquiry,
  } = useDemo()

  return (
    <>
      <PageIntro
        eyebrow="Internal review · Demo only"
        title={
          <>
            Customer intelligence
            <br />
            <span className="text-lime">dashboard.</span>
          </>
        }
        description="A simulated internal view of lead categories, individual history, 30-day experience tracking, coach applications and organisation partnerships. Records remain in memory for this browser tab only."
      >
        <div className="flex flex-wrap justify-center gap-3">
          <Button onClick={loadDemoCompletedJourney} size="small">
            <Users size={14} aria-hidden="true" />
            Load individual journey
          </Button>
          <Button
            onClick={loadDemoCoachApplication}
            variant="secondary"
            size="small"
          >
            <UserCheck size={14} aria-hidden="true" />
            Load coach application
          </Button>
          <Button
            onClick={loadDemoPartnerEnquiry}
            variant="secondary"
            size="small"
          >
            <Building2 size={14} aria-hidden="true" />
            Load organisation enquiry
          </Button>
        </div>
      </PageIntro>

      <section className="relative overflow-hidden py-10 sm:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-lime/[0.045] blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl space-y-6 px-5 sm:px-8 lg:px-10">
          <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-amber-300/25 bg-amber-300/[0.06] px-4 py-3.5 text-xs leading-5 text-amber-100">
            <PlayCircle size={15} className="shrink-0" aria-hidden="true" />
            <span>
              This is a pre-launch demonstration view with synthetic in-memory
              data. It is not connected to real accounts, a database or live
              marketplace payments.
            </span>
          </div>

          <AdminLeadSummary />
          <CustomerHistoryPanel />
          <ExperienceTracker />
          <FoundingAthleteReviewPanel />
          <CoachReviewPanel />
          <PartnerReviewPanel />
          <MarketplaceReadinessPanel />

          <div className="rounded-2xl border border-line bg-surface p-6">
            <h2 className="text-xl font-bold">Creator programme applications</h2>
            <p className="mt-3 text-sm leading-6 text-muted">The creator review queue is separate from these demonstration records and requires an authorised administrator account.</p>
            <ButtonLink href="/creators/review" variant="secondary" className="mt-5">Open creator review queue</ButtonLink>
          </div>

          <p className="flex items-center justify-center gap-2 pb-6 text-center text-xs leading-5 text-muted/70">
            <RotateCcw size={13} aria-hidden="true" />
            Use the Dev demo panel to reset all synthetic records.
          </p>
        </div>
      </section>
    </>
  )
}
