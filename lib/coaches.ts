import type { ChoiceOption } from '@/lib/assessment'
import type {
  CoachReviewStatus,
  QualificationVerificationStatus,
} from '@/lib/customer-intelligence'

export const COACH_PROFESSION_OPTIONS: ChoiceOption[] = [
  { value: 'Personal trainer', label: 'Personal trainer' },
  {
    value: 'Strength and conditioning coach',
    label: 'Strength and conditioning coach',
  },
  {
    value: 'Sports performance coach',
    label: 'Sports performance coach',
  },
  { value: 'Sports scientist', label: 'Sports scientist' },
  { value: 'Physiotherapist', label: 'Physiotherapist' },
  { value: 'Head coach', label: 'Head coach' },
  { value: 'Assistant coach', label: 'Assistant coach' },
  { value: 'Nutritionist', label: 'Nutritionist' },
  { value: 'Other', label: 'Other' },
]

export const COACH_EXPERTISE_OPTIONS: ChoiceOption[] = [
  { value: 'Football', label: 'Football' },
  { value: 'Cricket', label: 'Cricket' },
  { value: 'Boxing', label: 'Boxing' },
  { value: 'Sprint and speed development', label: 'Sprint and speed development' },
  { value: 'Strength and conditioning', label: 'Strength and conditioning' },
  { value: 'Endurance training', label: 'Endurance training' },
  { value: 'Mobility', label: 'Mobility' },
  { value: 'General fitness', label: 'General fitness' },
  { value: 'Sport-specific performance', label: 'Sport-specific performance' },
  { value: 'Other', label: 'Other' },
]

export const COACH_EXPERIENCE_OPTIONS: ChoiceOption[] = [
  { value: 'Less than 1 year', label: 'Less than 1 year' },
  { value: '1–2 years', label: '1–2 years' },
  { value: '3–5 years', label: '3–5 years' },
  { value: '6–10 years', label: '6–10 years' },
  { value: '11–15 years', label: '11–15 years' },
  { value: '16+ years', label: '16+ years' },
]

export const COACH_SALES_OPTIONS: ChoiceOption[] = [
  { value: 'Yes', label: 'Yes, I currently sell programmes' },
  { value: 'No', label: 'No, not currently' },
  { value: 'Planning to', label: 'Not yet, but I am planning to' },
]

export const COACH_PROGRAMME_OPTIONS: ChoiceOption[] = [
  {
    value: 'Football pre-season strength and conditioning',
    label: 'Football pre-season strength and conditioning',
  },
  {
    value: 'Cricket performance programmes',
    label: 'Cricket performance programmes',
  },
  { value: 'Boxing conditioning', label: 'Boxing conditioning' },
  {
    value: 'Sprint speed development',
    label: 'Sprint speed development',
  },
  {
    value: 'Strength and muscle building',
    label: 'Strength and muscle building',
  },
  { value: 'Fat loss programmes', label: 'Fat loss programmes' },
  { value: 'Endurance training', label: 'Endurance training' },
  { value: 'Mobility programmes', label: 'Mobility programmes' },
  {
    value: 'Sport-specific performance development',
    label: 'Sport-specific performance development',
  },
  { value: 'Other', label: 'Other' },
]

export const COACH_TESTING_OPTIONS: ChoiceOption[] = [
  { value: 'Yes', label: 'Yes, I am interested' },
  { value: 'Maybe', label: 'Maybe — tell me more' },
  { value: 'No', label: 'Not right now' },
]

export const COACH_PLANNED_CAPABILITIES = [
  {
    title: 'CREATE',
    description: 'Build your own professional training programmes.',
  },
  {
    title: 'PUBLISH',
    description: 'Launch your programmes through your coaching storefront.',
  },
  {
    title: 'SELL',
    description: 'Reach customers and generate revenue from your expertise.',
  },
  {
    title: 'COACH',
    description: 'Support your athletes and monitor their progress.',
  },
  {
    title: 'GROW',
    description: 'Reach new audiences through the SMACKGYM ecosystem.',
  },
]

export type CoachTextField =
  | 'fullName'
  | 'email'
  | 'country'
  | 'profession'
  | 'expertise'
  | 'qualifications'
  | 'yearsExperience'
  | 'profileUrl'
  | 'sellsProgrammes'
  | 'challenges'
  | 'testingInterest'
  | 'additionalInfo'

export interface CoachApplicationDraft {
  fullName: string
  email: string
  country: string
  profession: string
  expertise: string
  qualifications: string
  yearsExperience: string
  profileUrl: string
  sellsProgrammes: string
  programmeTypes: string[]
  challenges: string
  testingInterest: string
  additionalInfo: string
  privacyAccepted: boolean
  marketingConsent: boolean
}

export interface CoachApplication {
  id: string
  leadCategory: 'founding_coach'
  fullName: string
  email: string
  country: string
  profession: string
  expertise: string
  qualifications: string
  yearsExperience: string
  profileUrl: string
  sellsProgrammes: string
  programmeTypes: string[]
  challenges: string
  testingInterest: string
  additionalInfo: string
  privacyAccepted: true
  marketingConsent: boolean
  reviewStatus: CoachReviewStatus
  qualificationVerification: QualificationVerificationStatus
  submittedAt: string
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function createEmptyCoachDraft(): CoachApplicationDraft {
  return {
    fullName: '',
    email: '',
    country: '',
    profession: '',
    expertise: '',
    qualifications: '',
    yearsExperience: '',
    profileUrl: '',
    sellsProgrammes: '',
    programmeTypes: [],
    challenges: '',
    testingInterest: '',
    additionalInfo: '',
    privacyAccepted: false,
    marketingConsent: false,
  }
}

export function validateCoachDraft(
  draft: CoachApplicationDraft,
): Record<string, string> {
  const errors: Record<string, string> = {}

  if (!draft.fullName.trim()) {
    errors.fullName = 'Enter your full name.'
  }
  if (!draft.email.trim()) {
    errors.email = 'Enter your professional email address.'
  } else if (!EMAIL_PATTERN.test(draft.email.trim())) {
    errors.email = 'Enter a valid email address, such as name@example.com.'
  }
  if (!draft.country) {
    errors.country = 'Select your country.'
  }
  if (!draft.profession) {
    errors.profession = 'Select your coaching profession.'
  }
  if (!draft.expertise) {
    errors.expertise = 'Select your primary sport or area of expertise.'
  }
  if (!draft.qualifications.trim()) {
    errors.qualifications = 'List your relevant qualifications and certifications.'
  }
  if (!draft.yearsExperience) {
    errors.yearsExperience = 'Select your years of coaching experience.'
  }
  if (!draft.sellsProgrammes) {
    errors.sellsProgrammes = 'Tell us whether you currently sell training programmes.'
  }
  if (draft.programmeTypes.length === 0) {
    errors.programmeTypes = 'Choose at least one type of programme you would like to sell.'
  }
  if (!draft.challenges.trim()) {
    errors.challenges = 'Tell us about your current coaching challenges.'
  }
  if (!draft.testingInterest) {
    errors.testingInterest =
      'Tell us whether you are interested in testing SMACKGYM coaching technology.'
  }
  if (!draft.privacyAccepted) {
    errors.privacyAccepted = 'Please acknowledge the privacy information.'
  }

  return errors
}

export function buildCoachApplication(
  draft: CoachApplicationDraft,
  submittedAt = new Date().toISOString(),
  id = `SG-FC-${Date.now().toString(36).toUpperCase()}`,
): CoachApplication {
  return {
    id,
    leadCategory: 'founding_coach',
    fullName: draft.fullName.trim(),
    email: draft.email.trim().toLowerCase(),
    country: draft.country,
    profession: draft.profession,
    expertise: draft.expertise,
    qualifications: draft.qualifications.trim(),
    yearsExperience: draft.yearsExperience,
    profileUrl: draft.profileUrl.trim(),
    sellsProgrammes: draft.sellsProgrammes,
    programmeTypes: [...draft.programmeTypes],
    challenges: draft.challenges.trim(),
    testingInterest: draft.testingInterest,
    additionalInfo: draft.additionalInfo.trim(),
    privacyAccepted: true,
    marketingConsent: draft.marketingConsent,
    reviewStatus: 'under_review',
    qualificationVerification: 'not_verified',
    submittedAt,
  }
}
