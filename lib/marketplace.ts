export type CoachVerificationStatus =
  | 'not_started'
  | 'submitted'
  | 'in_review'
  | 'verified'
  | 'rejected'
  | 'expired'

export type ProgrammeApprovalStatus =
  | 'draft'
  | 'submitted'
  | 'quality_review'
  | 'safety_review'
  | 'changes_requested'
  | 'approved'
  | 'published'
  | 'paused'
  | 'archived'

export type PurchaseStatus =
  | 'pending_payment'
  | 'paid'
  | 'refund_pending'
  | 'refunded'
  | 'cancelled'

export type PayoutStatus =
  | 'not_eligible'
  | 'scheduled'
  | 'processing'
  | 'paid'
  | 'on_hold'

export type ReviewStatus =
  | 'awaiting_purchase'
  | 'published'
  | 'under_moderation'
  | 'hidden'

export interface MarketplaceCoachProfile {
  id: string
  userId: string | null
  displayName: string
  biography: string
  professions: string[]
  sports: string[]
  qualifications: string[]
  verificationStatus: CoachVerificationStatus
  verificationReviewedAt: string | null
  storefrontSlug: string | null
  createdAt: string
}

export interface MarketplaceStorefront {
  id: string
  coachProfileId: string
  slug: string
  headline: string
  description: string
  published: boolean
  createdAt: string
  updatedAt: string
}

export interface MarketplaceProgramme {
  id: string
  coachProfileId: string
  storefrontId: string
  title: string
  summary: string
  sport: string
  durationWeeks: number
  priceMinorUnits: number | null
  currency: string | null
  includesExerciseDemonstrations: boolean
  approvalStatus: ProgrammeApprovalStatus
  contentOwnership: 'coach_owned_licensed_to_platform' | 'platform_owned'
  createdAt: string
  updatedAt: string
  publishedAt: string | null
}

export interface MarketplacePurchase {
  id: string
  programmeId: string
  customerUserId: string
  status: PurchaseStatus
  amountMinorUnits: number
  currency: string
  paymentProviderReference: string | null
  refundReason: string | null
  createdAt: string
  updatedAt: string
}

export interface MarketplacePayout {
  id: string
  coachProfileId: string
  purchaseId: string
  grossMinorUnits: number
  platformFeeMinorUnits: number | null
  netMinorUnits: number | null
  currency: string
  status: PayoutStatus
  scheduledAt: string | null
  paidAt: string | null
}

export interface MarketplaceReview {
  id: string
  programmeId: string
  purchaseId: string
  customerUserId: string
  rating: 1 | 2 | 3 | 4 | 5
  comment: string
  status: ReviewStatus
  createdAt: string
}

export interface MarketplaceAccessPermission {
  role: 'athlete' | 'coach' | 'organisation_admin' | 'support' | 'marketplace_admin'
  canViewAthleteProfile: boolean
  canViewTrainingData: boolean
  canManageProgrammes: boolean
  canIssueRefunds: boolean
  canApprovePayouts: boolean
}

export interface MarketplaceArchitecture {
  livePaymentsEnabled: false
  commissionRatesApproved: false
  coachVerificationRequired: true
  programmeSafetyReviewRequired: true
  legalApprovalRequired: boolean
  requiredCapabilities: string[]
  accessPermissions: MarketplaceAccessPermission[]
}

export const MARKETPLACE_ARCHITECTURE: MarketplaceArchitecture = {
  livePaymentsEnabled: false,
  commissionRatesApproved: false,
  coachVerificationRequired: true,
  programmeSafetyReviewRequired: true,
  legalApprovalRequired: true,
  requiredCapabilities: [
    'Verified coach profiles',
    'Individual coach storefronts',
    'Programme creation',
    'Programme duration and pricing',
    'Exercise demonstrations',
    'Programme publishing and approval',
    'Customer purchases',
    'Secure payments',
    'Coach earnings and payouts',
    'Customer reviews',
    'Programme quality and safety review',
    'Intellectual property and content ownership',
    'Refunds and customer support',
    'Marketplace administration',
    'Athlete privacy and appropriate access permissions',
  ],
  accessPermissions: [
    {
      role: 'athlete',
      canViewAthleteProfile: true,
      canViewTrainingData: true,
      canManageProgrammes: false,
      canIssueRefunds: false,
      canApprovePayouts: false,
    },
    {
      role: 'coach',
      canViewAthleteProfile: true,
      canViewTrainingData: true,
      canManageProgrammes: true,
      canIssueRefunds: false,
      canApprovePayouts: false,
    },
    {
      role: 'organisation_admin',
      canViewAthleteProfile: true,
      canViewTrainingData: true,
      canManageProgrammes: true,
      canIssueRefunds: false,
      canApprovePayouts: false,
    },
    {
      role: 'support',
      canViewAthleteProfile: true,
      canViewTrainingData: false,
      canManageProgrammes: false,
      canIssueRefunds: true,
      canApprovePayouts: false,
    },
    {
      role: 'marketplace_admin',
      canViewAthleteProfile: true,
      canViewTrainingData: false,
      canManageProgrammes: true,
      canIssueRefunds: true,
      canApprovePayouts: true,
    },
  ],
}

export function isMarketplacePaymentsEnabled(): boolean {
  return (
    MARKETPLACE_ARCHITECTURE.livePaymentsEnabled &&
    MARKETPLACE_ARCHITECTURE.commissionRatesApproved &&
    MARKETPLACE_ARCHITECTURE.legalApprovalRequired === false
  )
}
