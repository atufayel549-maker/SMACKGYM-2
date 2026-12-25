import type { AssessmentAnswers } from '@/lib/assessment'
import {
  buildCoachApplication,
  createEmptyCoachDraft,
  type CoachApplication,
  type CoachApplicationDraft,
} from '@/lib/coaches'
import {
  DISCOVERY_CURRENCY,
  createDiscoverySnapshot,
  type DiscoveryAnswers,
  type DiscoveryResponseSnapshot,
} from '@/lib/discovery'
import type { DiscoveryState, WaitlistRecord } from '@/lib/demo-types'
import {
  DEMO_FOUNDING_PROFILE,
  type FoundingApplication,
  type FoundingProfilePrefill,
} from '@/lib/founding'
import {
  buildPartnerEnquiry,
  createEmptyPartnerDraft,
  type PartnerEnquiry,
  type PartnerEnquiryDraft,
} from '@/lib/partners'

export const ASSESSMENT_VERSION = 'smackgym-habits-v1'
export const DISCOVERY_VERSION = 'smackgym-discovery-v2'

export function createSampleAssessmentAnswers(): AssessmentAnswers {
  return {
    age18: 'Yes',
    sport: 'Football',
    trainingLevel: 'Competitive',
    goal: 'Improve speed and agility',
    trainingDays: '4',
    trainingEnvironment: 'Combination of environments',
    scored: {
      B01: 2,
      B02: 2,
      B03: 3,
      B04: 3,
      B05: 3,
      B06: 3,
      B07: 2,
      B08: 2,
      B09: 3,
      B10: 3,
      B11: 3,
      B12: 3,
    },
  }
}

export function createDemoWaitlist(
  verificationStatus: 'unverified' | 'verified',
): WaitlistRecord {
  const timestamp = new Date().toISOString()
  return {
    firstName: 'Demo Athlete',
    email: 'demo.athlete@smackgym.example',
    ageConfirmed: true,
    marketingConsent: false,
    analyticsConsent: true,
    leadCategory: 'athlete',
    verificationStatus,
    registeredAt: timestamp,
    verifiedAt: verificationStatus === 'verified' ? timestamp : null,
  }
}

export function createSampleDiscoveryAnswers(): DiscoveryAnswers {
  return {
    struggle: "I can't find a plan that suits me.",
    struggleDetails:
      'I want guidance that fits around football training and a busy week.',
    currentTraining: 'Fitness or sports apps.',
    currentTrainingDetails: 'A general workout app and YouTube videos.',
    frustration: 'Not personalised enough.',
    frustrationDetails:
      'I wish the plan adapted to my sport, recovery and progress.',
    spending: '5-10',
    willingness: '5-10',
  }
}

export function createSampleDiscoverySnapshot(): DiscoveryResponseSnapshot {
  return createDiscoverySnapshot({
    id: 'SG-CD-DEMO-001',
    version: DISCOVERY_VERSION,
    currency: DISCOVERY_CURRENCY,
    answers: createSampleDiscoveryAnswers(),
    skipped: [],
    submittedAt: new Date().toISOString(),
  })
}

export function createSampleDiscoveryState(): DiscoveryState {
  const snapshot = createSampleDiscoverySnapshot()
  return {
    answers: snapshot.answers,
    skipped: snapshot.skipped,
    currentStep: 5,
    started: true,
    completed: true,
    version: DISCOVERY_VERSION,
    currency: DISCOVERY_CURRENCY.code,
    submittedAt: snapshot.submittedAt,
    history: [snapshot],
  }
}

export function createDemoApplication(
  profile: FoundingProfilePrefill = DEMO_FOUNDING_PROFILE,
): FoundingApplication {
  return {
    id: 'SG-FA-DEMO-001',
    leadCategory: 'founding_athlete',
    primarySport: profile.primarySport ?? 'Football',
    trainingLevel: profile.trainingLevel ?? 'Competitive',
    mainGoal: profile.mainGoal ?? 'Improve speed and agility',
    trainingFrequency: profile.trainingFrequency ?? '4 days per week',
    biggestChallenge:
      profile.biggestChallenge ??
      'I struggle to find a suitable training programme',
    valuableFeature: profile.valuableFeature ?? 'Personalised training plans',
    device: 'iOS',
    country: 'United Kingdom',
    availability: 'Yes — full 28 days',
    weeklyFeedback: 'Yes',
    feedbackInterview: 'Maybe',
    motivation:
      'I want to test an early performance product and help make it more useful for competitive athletes.',
    agreement: true,
    eligibility: {
      ageConfirmed: true,
      waitlistVerified: true,
    },
    reviewStatus: 'under_review',
    invitationStatus: 'not_invited',
    submittedAt: new Date().toISOString(),
  }
}

export function createSampleCoachDraft(): CoachApplicationDraft {
  return {
    ...createEmptyCoachDraft(),
    fullName: 'Demo Coach',
    email: 'coach@smackgym.example',
    country: 'United Kingdom',
    profession: 'Strength and conditioning coach',
    expertise: 'Football',
    qualifications: 'UKSCA Accredited S&C Coach; BSc Sport and Exercise Science',
    yearsExperience: '6–10 years',
    profileUrl: 'https://example.com/demo-coach',
    sellsProgrammes: 'Planning to',
    programmeTypes: [
      'Football pre-season strength and conditioning',
      'Sprint speed development',
    ],
    challenges:
      'Finding a simple way to publish structured programmes and track athlete progress.',
    testingInterest: 'Yes',
    additionalInfo: 'Synthetic demonstration record only.',
    privacyAccepted: true,
    marketingConsent: false,
  }
}

export function createDemoCoachApplication(): CoachApplication {
  return buildCoachApplication(
    createSampleCoachDraft(),
    new Date().toISOString(),
    'SG-FC-DEMO-001',
  )
}

export function createSamplePartnerDraft(): PartnerEnquiryDraft {
  return {
    ...createEmptyPartnerDraft(),
    organisationName: 'Demo Performance Academy',
    organisationType: 'Sports academy',
    contactName: 'Demo Contact',
    professionalRole: 'Performance Director',
    businessEmail: 'partnerships@smackgym.example',
    country: 'United Kingdom',
    primaryActivities: 'Football, athletics and strength and conditioning',
    memberCount: '200–499',
    existingSoftware: 'Spreadsheets or manual records',
    challenges:
      'Joining up training plans, attendance and progress across multiple coaches.',
    interests: [
      'Athlete management',
      'Training programmes',
      'Performance monitoring',
      'Pilot programme',
    ],
    pilotInterest: 'Yes',
    additionalInfo: 'Synthetic demonstration record only.',
    privacyAccepted: true,
    marketingConsent: false,
  }
}

export function createDemoPartnerEnquiry(): PartnerEnquiry {
  return buildPartnerEnquiry(
    createSamplePartnerDraft(),
    'sports_organisation',
    new Date().toISOString(),
    'SG-FP-DEMO-001',
  )
}
