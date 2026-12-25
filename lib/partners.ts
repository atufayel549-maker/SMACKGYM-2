import type { ChoiceOption } from '@/lib/assessment'
import type {
  PartnershipStage,
  PilotParticipationStatus,
} from '@/lib/customer-intelligence'

export const ORGANISATION_TYPE_OPTIONS: ChoiceOption[] = [
  { value: 'Sports academy', label: 'Sports academy' },
  { value: 'Sports club', label: 'Sports club' },
  { value: 'Professional team', label: 'Professional team' },
  { value: 'University', label: 'University' },
  { value: 'Gym or fitness centre', label: 'Gym or fitness centre' },
  {
    value: 'Performance training facility',
    label: 'Performance training facility',
  },
  { value: 'Coaching organisation', label: 'Coaching organisation' },
  { value: 'Technology partner', label: 'Technology partner' },
  { value: 'Other', label: 'Other' },
]

export const MEMBER_COUNT_OPTIONS: ChoiceOption[] = [
  { value: 'Under 50', label: 'Under 50' },
  { value: '50–199', label: '50–199' },
  { value: '200–499', label: '200–499' },
  { value: '500–999', label: '500–999' },
  { value: '1,000–4,999', label: '1,000–4,999' },
  { value: '5,000+', label: '5,000+' },
  { value: 'Not sure', label: 'Not sure' },
]

export const EXISTING_SOFTWARE_OPTIONS: ChoiceOption[] = [
  { value: 'None', label: 'None' },
  { value: 'Spreadsheets or manual records', label: 'Spreadsheets or manual records' },
  { value: 'Club management platform', label: 'Club management platform' },
  { value: 'Coaching app', label: 'Coaching app' },
  { value: 'Athlete management system', label: 'Athlete management system' },
  { value: 'Multiple systems', label: 'Multiple systems' },
  { value: 'Other', label: 'Other' },
]

export const PARTNERSHIP_INTEREST_OPTIONS: ChoiceOption[] = [
  { value: 'Athlete management', label: 'Athlete management' },
  { value: 'Training programmes', label: 'Training programmes' },
  { value: 'Performance monitoring', label: 'Performance monitoring' },
  { value: 'Recovery insights', label: 'Recovery insights' },
  { value: 'Coaching technology', label: 'Coaching technology' },
  { value: 'Pilot programme', label: 'Pilot programme' },
  { value: 'Commercial partnership', label: 'Commercial partnership' },
  { value: 'Other', label: 'Other' },
]

export const PARTNER_PILOT_OPTIONS: ChoiceOption[] = [
  { value: 'Yes', label: 'Yes, we are interested' },
  { value: 'Maybe', label: 'Maybe — we would like more information' },
  { value: 'No', label: 'Not at this stage' },
]

export const PARTNER_PLANNED_CAPABILITIES = [
  {
    title: 'ATHLETE MANAGEMENT',
    description: 'Manage athletes and their individual training needs.',
  },
  {
    title: 'TRAINING PROGRAMMES',
    description: 'Create and assign structured training plans.',
  },
  {
    title: 'PERFORMANCE MONITORING',
    description: 'Understand athlete progress and training engagement.',
  },
  {
    title: 'RECOVERY INSIGHTS',
    description: 'Support informed training and recovery decisions.',
  },
  {
    title: 'COACHING TECHNOLOGY',
    description:
      'Connect coaches, athletes and performance information in one ecosystem.',
  },
]

export const PARTNER_AUDIENCES = [
  'Sports academies',
  'Sports clubs',
  'Professional teams',
  'Universities',
  'Gyms and fitness centres',
  'Performance training facilities',
  'Coaching organisations',
]

export type PartnerTextField =
  | 'organisationName'
  | 'organisationType'
  | 'contactName'
  | 'professionalRole'
  | 'businessEmail'
  | 'country'
  | 'primaryActivities'
  | 'memberCount'
  | 'existingSoftware'
  | 'challenges'
  | 'pilotInterest'
  | 'additionalInfo'

export interface PartnerEnquiryDraft {
  organisationName: string
  organisationType: string
  contactName: string
  professionalRole: string
  businessEmail: string
  country: string
  primaryActivities: string
  memberCount: string
  existingSoftware: string
  challenges: string
  interests: string[]
  pilotInterest: string
  additionalInfo: string
  privacyAccepted: boolean
  marketingConsent: boolean
}

export interface PartnerEnquiry {
  id: string
  leadCategory: 'sports_organisation' | 'technology_partner'
  organisationName: string
  organisationType: string
  contactName: string
  professionalRole: string
  businessEmail: string
  country: string
  primaryActivities: string
  memberCount: string
  existingSoftware: string
  challenges: string
  interests: string[]
  pilotInterest: string
  additionalInfo: string
  privacyAccepted: true
  marketingConsent: boolean
  reviewStatus: 'under_review'
  partnershipStage: PartnershipStage
  pilotParticipation: PilotParticipationStatus
  submittedAt: string
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function createEmptyPartnerDraft(): PartnerEnquiryDraft {
  return {
    organisationName: '',
    organisationType: '',
    contactName: '',
    professionalRole: '',
    businessEmail: '',
    country: '',
    primaryActivities: '',
    memberCount: '',
    existingSoftware: '',
    challenges: '',
    interests: [],
    pilotInterest: '',
    additionalInfo: '',
    privacyAccepted: false,
    marketingConsent: false,
  }
}

export function validatePartnerDraft(
  draft: PartnerEnquiryDraft,
): Record<string, string> {
  const errors: Record<string, string> = {}

  if (!draft.organisationName.trim()) {
    errors.organisationName = 'Enter your organisation name.'
  }
  if (!draft.organisationType) {
    errors.organisationType = 'Select your organisation type.'
  }
  if (!draft.contactName.trim()) {
    errors.contactName = 'Enter the main contact name.'
  }
  if (!draft.professionalRole.trim()) {
    errors.professionalRole = 'Enter your professional role.'
  }
  if (!draft.businessEmail.trim()) {
    errors.businessEmail = 'Enter your business email address.'
  } else if (!EMAIL_PATTERN.test(draft.businessEmail.trim())) {
    errors.businessEmail = 'Enter a valid email address, such as name@organisation.com.'
  }
  if (!draft.country) {
    errors.country = 'Select your country.'
  }
  if (!draft.primaryActivities.trim()) {
    errors.primaryActivities = 'Tell us your primary sports or activities.'
  }
  if (!draft.memberCount) {
    errors.memberCount = 'Select the approximate number of athletes or members.'
  }
  if (!draft.existingSoftware) {
    errors.existingSoftware =
      'Tell us which coaching or athlete management software you use.'
  }
  if (!draft.challenges.trim()) {
    errors.challenges = 'Tell us about your main organisational challenges.'
  }
  if (draft.interests.length === 0) {
    errors.interests = 'Choose at least one technology or partnership interest.'
  }
  if (!draft.pilotInterest) {
    errors.pilotInterest =
      'Tell us whether you are interested in a pilot programme.'
  }
  if (!draft.privacyAccepted) {
    errors.privacyAccepted = 'Please acknowledge the privacy information.'
  }

  return errors
}

export function buildPartnerEnquiry(
  draft: PartnerEnquiryDraft,
  leadCategory: PartnerEnquiry['leadCategory'],
  submittedAt = new Date().toISOString(),
  id = `SG-FP-${Date.now().toString(36).toUpperCase()}`,
): PartnerEnquiry {
  return {
    id,
    leadCategory,
    organisationName: draft.organisationName.trim(),
    organisationType: draft.organisationType,
    contactName: draft.contactName.trim(),
    professionalRole: draft.professionalRole.trim(),
    businessEmail: draft.businessEmail.trim().toLowerCase(),
    country: draft.country,
    primaryActivities: draft.primaryActivities.trim(),
    memberCount: draft.memberCount,
    existingSoftware: draft.existingSoftware,
    challenges: draft.challenges.trim(),
    interests: [...draft.interests],
    pilotInterest: draft.pilotInterest,
    additionalInfo: draft.additionalInfo.trim(),
    privacyAccepted: true,
    marketingConsent: draft.marketingConsent,
    reviewStatus: 'under_review',
    partnershipStage: 'new_enquiry',
    pilotParticipation: 'not_offered',
    submittedAt,
  }
}
