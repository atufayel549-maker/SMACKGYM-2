import type { LeadCategory } from '@/lib/customer-intelligence'

export const EXPERIENCE_DURATION_DAYS = 30

export type ExperienceStatus =
  | 'eligible'
  | 'claimed'
  | 'invited'
  | 'active'
  | 'expired'

export type FeedbackPhaseId =
  | 'onboarding'
  | 'personalisation'
  | 'engagement'
  | 'satisfaction'
  | 'final'

export interface FeedbackPhaseDefinition {
  id: FeedbackPhaseId
  dayStart: number
  dayEnd: number
  windowLabel: string
  title: string
  focus: string
}

export const FEEDBACK_PHASES: FeedbackPhaseDefinition[] = [
  {
    id: 'onboarding',
    dayStart: 1,
    dayEnd: 7,
    windowLabel: 'Days 1–7',
    title: 'Onboarding experience',
    focus: 'Onboarding experience and usability.',
  },
  {
    id: 'personalisation',
    dayStart: 8,
    dayEnd: 14,
    windowLabel: 'Days 8–14',
    title: 'Training relevance',
    focus: 'Training relevance and personalisation.',
  },
  {
    id: 'engagement',
    dayStart: 15,
    dayEnd: 21,
    windowLabel: 'Days 15–21',
    title: 'Engagement and consistency',
    focus: 'Engagement, consistency and missing features.',
  },
  {
    id: 'satisfaction',
    dayStart: 22,
    dayEnd: 28,
    windowLabel: 'Days 22–28',
    title: 'Satisfaction and value',
    focus: 'Customer satisfaction and perceived value.',
  },
  {
    id: 'final',
    dayStart: 29,
    dayEnd: 30,
    windowLabel: 'Days 29–30',
    title: 'Final reflection',
    focus: 'Final feedback and future subscription interest.',
  },
]

export type FeedbackParticipationStatus = 'pending' | 'completed' | 'skipped'

export interface FeedbackParticipation {
  phaseId: FeedbackPhaseId
  availableFrom: string
  availableUntil: string
  status: FeedbackParticipationStatus
  completedAt: string | null
}

export interface ExperienceEntitlement {
  id: string
  leadCategory: LeadCategory
  status: ExperienceStatus
  eligibleAt: string
  claimedAt: string | null
  invitedAt: string | null
  activatedAt: string | null
  expiresAt: string | null
  registrationVerified: boolean
  email: string | null
  analyticsConsent: boolean
  feedback: FeedbackParticipation[]
}

export interface ExperienceEligibilityInput {
  assessmentCompleted: boolean
  trainingProfileCompleted: boolean
}

export const EXPERIENCE_INCLUSIONS = [
  'Personal Performance Report.',
  'Digital Performance Passport.',
  'Personalised training guidance.',
  'Nutrition and recovery guidance.',
  'Exercise demonstrations.',
  'Progress tracking.',
  '30 days of complimentary access to eligible app features.',
]

export function addDaysIso(dateIso: string, days: number): string {
  const date = new Date(dateIso)
  if (Number.isNaN(date.getTime())) {
    throw new Error('Invalid date supplied.')
  }
  date.setUTCDate(date.getUTCDate() + days)
  return date.toISOString()
}

export function isEligibleForExperience({
  assessmentCompleted,
  trainingProfileCompleted,
}: ExperienceEligibilityInput): boolean {
  return assessmentCompleted && trainingProfileCompleted
}

export function createFeedbackSchedule(
  activatedAt: string,
): FeedbackParticipation[] {
  return FEEDBACK_PHASES.map((phase) => ({
    phaseId: phase.id,
    availableFrom: addDaysIso(activatedAt, phase.dayStart - 1),
    availableUntil: addDaysIso(activatedAt, phase.dayEnd),
    status: 'pending',
    completedAt: null,
  }))
}

interface CreateEntitlementInput {
  leadCategory: LeadCategory
  eligibleAt?: string
  registrationVerified?: boolean
  email?: string | null
  analyticsConsent?: boolean
  id?: string
}

export function createExperienceEntitlement({
  leadCategory,
  eligibleAt = new Date().toISOString(),
  registrationVerified = false,
  email = null,
  analyticsConsent = false,
  id,
}: CreateEntitlementInput): ExperienceEntitlement {
  const claimed = registrationVerified && Boolean(email)
  return {
    id:
      id ??
      `SG-XP-${Date.now().toString(36).toUpperCase()}-${Math.random()
        .toString(36)
        .slice(2, 6)
        .toUpperCase()}`,
    leadCategory,
    status: claimed ? 'claimed' : 'eligible',
    eligibleAt,
    claimedAt: claimed ? eligibleAt : null,
    invitedAt: null,
    activatedAt: null,
    expiresAt: null,
    registrationVerified: claimed,
    email,
    analyticsConsent,
    feedback: [],
  }
}

interface ClaimEntitlementInput {
  email: string
  claimedAt?: string
  analyticsConsent?: boolean
}

export function claimExperienceEntitlement(
  entitlement: ExperienceEntitlement,
  { email, claimedAt = new Date().toISOString(), analyticsConsent }: ClaimEntitlementInput,
): ExperienceEntitlement {
  const normalisedEmail = email.trim().toLowerCase()
  if (!normalisedEmail) {
    return entitlement
  }

  return {
    ...entitlement,
    email: normalisedEmail,
    registrationVerified: true,
    analyticsConsent: analyticsConsent ?? entitlement.analyticsConsent,
    claimedAt: entitlement.claimedAt ?? claimedAt,
    status:
      entitlement.status === 'eligible' ? 'claimed' : entitlement.status,
  }
}

export function issueAccessInvitation(
  entitlement: ExperienceEntitlement,
  invitedAt = new Date().toISOString(),
): ExperienceEntitlement {
  if (
    !entitlement.registrationVerified ||
    !entitlement.email ||
    entitlement.status !== 'claimed'
  ) {
    return entitlement
  }

  return {
    ...entitlement,
    status: 'invited',
    invitedAt,
  }
}

export function activateExperience(
  entitlement: ExperienceEntitlement,
  activatedAt = new Date().toISOString(),
): ExperienceEntitlement {
  if (
    !entitlement.registrationVerified ||
    !entitlement.email ||
    (entitlement.status !== 'claimed' && entitlement.status !== 'invited')
  ) {
    return entitlement
  }

  return {
    ...entitlement,
    status: 'active',
    activatedAt,
    expiresAt: addDaysIso(activatedAt, EXPERIENCE_DURATION_DAYS),
    feedback: createFeedbackSchedule(activatedAt),
  }
}

export function refreshExperienceStatus(
  entitlement: ExperienceEntitlement,
  now = new Date().toISOString(),
): ExperienceEntitlement {
  if (
    entitlement.status === 'active' &&
    entitlement.expiresAt &&
    new Date(now).getTime() >= new Date(entitlement.expiresAt).getTime()
  ) {
    return { ...entitlement, status: 'expired' }
  }
  return entitlement
}

export function getExperienceDay(
  entitlement: ExperienceEntitlement,
  now = new Date().toISOString(),
): number | null {
  if (
    entitlement.status !== 'active' ||
    !entitlement.activatedAt ||
    !entitlement.expiresAt
  ) {
    return null
  }

  const start = new Date(entitlement.activatedAt).getTime()
  const end = new Date(entitlement.expiresAt).getTime()
  const current = new Date(now).getTime()
  if (current < start || current >= end) {
    return null
  }

  return Math.floor((current - start) / 86_400_000) + 1
}

export function getFeedbackPhaseForDay(
  day: number,
): FeedbackPhaseDefinition | null {
  return (
    FEEDBACK_PHASES.find(
      (phase) => day >= phase.dayStart && day <= phase.dayEnd,
    ) ?? null
  )
}

export function getCurrentFeedbackPhase(
  entitlement: ExperienceEntitlement,
  now = new Date().toISOString(),
): FeedbackPhaseDefinition | null {
  const day = getExperienceDay(entitlement, now)
  return day === null ? null : getFeedbackPhaseForDay(day)
}

export type FeedbackWindowState =
  | 'locked'
  | 'upcoming'
  | 'available'
  | 'completed'
  | 'skipped'
  | 'missed'

export function getFeedbackWindowState(
  entitlement: ExperienceEntitlement,
  phaseId: FeedbackPhaseId,
  now = new Date().toISOString(),
): FeedbackWindowState {
  if (!entitlement.activatedAt) {
    return 'locked'
  }

  const entry = entitlement.feedback.find((item) => item.phaseId === phaseId)
  if (!entry) {
    return 'locked'
  }
  if (entry.status === 'completed') {
    return 'completed'
  }
  if (entry.status === 'skipped') {
    return 'skipped'
  }

  const current = new Date(now).getTime()
  if (current < new Date(entry.availableFrom).getTime()) {
    return 'upcoming'
  }
  if (current > new Date(entry.availableUntil).getTime()) {
    return 'missed'
  }
  return 'available'
}

export function recordFeedbackParticipation(
  entitlement: ExperienceEntitlement,
  phaseId: FeedbackPhaseId,
  status: 'completed' | 'skipped',
  completedAt = new Date().toISOString(),
): ExperienceEntitlement {
  if (!entitlement.feedback.some((item) => item.phaseId === phaseId)) {
    return entitlement
  }

  return {
    ...entitlement,
    feedback: entitlement.feedback.map((item) =>
      item.phaseId === phaseId
        ? { ...item, status, completedAt }
        : item,
    ),
  }
}

export const EXPERIENCE_STATUS_LABELS: Record<ExperienceStatus, string> = {
  eligible: 'Eligible — waiting for verified registration',
  claimed: '30 days saved — awaiting app access invitation',
  invited: 'Access invitation issued',
  active: '30-day experience active',
  expired: '30-day experience ended',
}
