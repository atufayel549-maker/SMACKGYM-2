import type { AssessmentAnswers } from '@/lib/assessment'
import type {
  CoachApplication,
  CoachApplicationDraft,
} from '@/lib/coaches'
import type {
  IndividualLeadCategory,
} from '@/lib/customer-intelligence'
import type {
  DiscoveryAnswers,
  DiscoveryKey,
  DiscoveryResponseSnapshot,
} from '@/lib/discovery'
import type { ExperienceEntitlement } from '@/lib/experience'
import type {
  FoundingApplication,
  FoundingApplicationDraft,
  FoundingProfilePrefill,
  FoundingInvitationStatus,
  FoundingReviewStatus,
} from '@/lib/founding'
import type { PartnerEnquiry, PartnerEnquiryDraft } from '@/lib/partners'

export type { DiscoveryAnswers } from '@/lib/discovery'

export interface AssessmentState {
  answers: AssessmentAnswers
  step: number
  startedAt: string | null
  completedAt: string | null
  assessmentVersion: string
}

export interface WaitlistRecord {
  firstName: string
  email: string
  ageConfirmed: boolean
  marketingConsent: boolean
  analyticsConsent: boolean
  leadCategory: IndividualLeadCategory
  verificationStatus: 'unverified' | 'verified'
  registeredAt: string
  verifiedAt: string | null
}

export interface DiscoveryState {
  answers: DiscoveryAnswers
  skipped: DiscoveryKey[]
  currentStep: number
  started: boolean
  completed: boolean
  version: string
  currency: string
  submittedAt: string | null
  history: DiscoveryResponseSnapshot[]
}

export interface FoundingState {
  draft: FoundingApplicationDraft
  application: FoundingApplication | null
}

export interface ExperienceState {
  entitlement: ExperienceEntitlement | null
}

export interface CoachState {
  draft: CoachApplicationDraft
  application: CoachApplication | null
}

export interface PartnerState {
  draft: PartnerEnquiryDraft
  enquiry: PartnerEnquiry | null
}

export interface DemoState {
  assessment: AssessmentState
  waitlist: WaitlistRecord | null
  discovery: DiscoveryState
  founding: FoundingState
  experience: ExperienceState
  coach: CoachState
  partner: PartnerState
}

export interface FoundingApplicationInput {
  profile: FoundingProfilePrefill
  draft: FoundingApplicationDraft
  agreement: boolean
}

export interface FoundingTrackingInput {
  reviewStatus?: FoundingReviewStatus
  invitationStatus?: FoundingInvitationStatus
}
