import type { AssessmentAnswers, ChoiceOption } from '@/lib/assessment'
import type { DiscoveryAnswers } from '@/lib/demo-types'

export type FoundingProfileField =
  | 'primarySport'
  | 'trainingLevel'
  | 'mainGoal'
  | 'trainingFrequency'
  | 'biggestChallenge'
  | 'valuableFeature'

export type FoundingApplicationField =
  | FoundingProfileField
  | 'device'
  | 'country'
  | 'availability'
  | 'weeklyFeedback'
  | 'feedbackInterview'
  | 'motivation'
  | 'agreement'

export type FoundingApplicationDraft = Partial<
  Record<FoundingApplicationField, string>
>

export interface FoundingProfilePrefill {
  primarySport: string | null
  trainingLevel: string | null
  mainGoal: string | null
  trainingFrequency: string | null
  biggestChallenge: string | null
  valuableFeature: string | null
}

export type FoundingReviewStatus =
  | 'under_review'
  | 'shortlisted'
  | 'approved_for_pilot'
  | 'declined'

export type FoundingInvitationStatus =
  | 'not_invited'
  | 'invited'
  | 'accepted'
  | 'declined'

export interface FoundingApplication {
  id: string
  leadCategory: 'founding_athlete'
  primarySport: string
  trainingLevel: string
  mainGoal: string
  trainingFrequency: string
  biggestChallenge: string
  valuableFeature: string
  device: string
  country: string
  availability: string
  weeklyFeedback: string
  feedbackInterview: string
  motivation: string
  agreement: boolean
  eligibility: {
    ageConfirmed: boolean
    waitlistVerified: boolean
  }
  reviewStatus: FoundingReviewStatus
  invitationStatus: FoundingInvitationStatus
  submittedAt: string
}

export const PROFILE_FIELDS: FoundingProfileField[] = [
  'primarySport',
  'trainingLevel',
  'mainGoal',
  'trainingFrequency',
  'biggestChallenge',
  'valuableFeature',
]

export const PROFILE_FIELD_LABELS: Record<FoundingProfileField, string> = {
  primarySport: 'Primary sport',
  trainingLevel: 'Current training level',
  mainGoal: 'Main performance goal',
  trainingFrequency: 'Current training frequency',
  biggestChallenge: 'Biggest training challenge',
  valuableFeature: 'Most valuable SMACKGYM feature',
}

export const DEVICE_OPTIONS: ChoiceOption[] = [
  { value: 'iOS', label: 'iOS (iPhone)' },
  { value: 'Android', label: 'Android' },
  { value: 'Other', label: 'Other' },
]

export const FREQUENCY_OPTIONS: ChoiceOption[] = Array.from(
  { length: 8 },
  (_, days) => ({
    value: days === 0 ? '0 days per week' : days === 1 ? '1 day per week' : `${days} days per week`,
    label: days === 0 ? '0 days per week' : days === 1 ? '1 day per week' : `${days} days per week`,
  }),
)

export const COUNTRY_OPTIONS: ChoiceOption[] = [
  { value: 'United Kingdom', label: 'United Kingdom' },
  { value: 'United States', label: 'United States' },
  { value: 'Canada', label: 'Canada' },
  { value: 'Australia', label: 'Australia' },
  { value: 'Ireland', label: 'Ireland' },
  { value: 'India', label: 'India' },
  { value: 'Bangladesh', label: 'Bangladesh' },
  { value: 'Pakistan', label: 'Pakistan' },
  { value: 'United Arab Emirates', label: 'United Arab Emirates' },
  { value: 'South Africa', label: 'South Africa' },
  { value: 'Other', label: 'Other' },
]

export const AVAILABILITY_OPTIONS: ChoiceOption[] = [
  {
    value: 'Yes — full 28 days',
    label: 'Yes — I can commit to the full 28-day testing period',
  },
  {
    value: 'Yes — some flexibility needed',
    label: 'Yes — with some flexibility around my schedule',
  },
  {
    value: 'No — not available',
    label: 'No — I cannot commit to the testing period right now',
  },
]

export const YES_NO_OPTIONS: ChoiceOption[] = [
  { value: 'Yes', label: 'Yes' },
  { value: 'No', label: 'No' },
]

export const INTERVIEW_OPTIONS: ChoiceOption[] = [
  { value: 'Yes', label: 'Yes' },
  { value: 'Maybe', label: 'Maybe' },
  { value: 'No', label: 'No' },
]

export const PILOT_CONDITIONS = [
  'I understand this is an early product testing programme, not a finished commercial service.',
  'I am willing to use the proposed 28-day pilot and share structured feedback about my experience.',
  'I understand that submitting an application does not guarantee a place or an invitation.',
  'I understand that participation does not require purchasing a subscription.',
  'I confirm that I am aged 18 or older and that the information I provide is accurate.',
]

export function buildProfilePrefill(
  assessment: AssessmentAnswers,
  discoveryAnswers: DiscoveryAnswers,
): FoundingProfilePrefill {
  const trainingDays = assessment.trainingDays
  const trainingFrequency =
    trainingDays === null
      ? null
      : trainingDays === '0'
        ? '0 days per week'
        : trainingDays === '1'
          ? '1 day per week'
          : `${trainingDays} days per week`

  return {
    primarySport: assessment.sport,
    trainingLevel: assessment.trainingLevel,
    mainGoal: assessment.goal,
    trainingFrequency,
    biggestChallenge: discoveryAnswers.struggle ?? null,
    valuableFeature: null,
  }
}

export function countMissingProfileFields(
  prefill: FoundingProfilePrefill,
): number {
  return PROFILE_FIELDS.filter((field) => !prefill[field]).length
}

export const DEMO_FOUNDING_PROFILE: FoundingProfilePrefill = {
  primarySport: 'Football',
  trainingLevel: 'Competitive',
  mainGoal: 'Improve speed and agility',
  trainingFrequency: '4 days per week',
  biggestChallenge: "I can't find a plan that suits me.",
  valuableFeature: 'Personalised training plans',
}
