export type LeadCategory =
  | 'general_fitness_user'
  | 'athlete'
  | 'founding_athlete'
  | 'founding_coach'
  | 'sports_organisation'
  | 'technology_partner'

export type IndividualLeadCategory = Extract<
  LeadCategory,
  'general_fitness_user' | 'athlete'
>

export type OrganisationLeadCategory = Extract<
  LeadCategory,
  'sports_organisation' | 'technology_partner'
>

export interface LeadCategoryDefinition {
  label: string
  description: string
}

export const LEAD_CATEGORIES: Record<LeadCategory, LeadCategoryDefinition> = {
  general_fitness_user: {
    label: 'General fitness users',
    description:
      'Adults exploring personalised fitness, nutrition and recovery guidance.',
  },
  athlete: {
    label: 'Athletes',
    description:
      'Competitive, semi-professional or professional athletes seeking performance support.',
  },
  founding_athlete: {
    label: 'Founding Athletes',
    description:
      'Applicants to the Founding Athlete product-testing programme.',
  },
  founding_coach: {
    label: 'Founding Coaches',
    description:
      'Qualified coaches and trainers applying to build and sell programmes.',
  },
  sports_organisation: {
    label: 'Sports organisations',
    description:
      'Academies, clubs, teams, universities, gyms and training facilities.',
  },
  technology_partner: {
    label: 'Technology partners',
    description:
      'Technology providers exploring integration and partnership opportunities.',
  },
}

export const LEAD_CATEGORY_ORDER: LeadCategory[] = [
  'general_fitness_user',
  'athlete',
  'founding_athlete',
  'founding_coach',
  'sports_organisation',
  'technology_partner',
]

export type CoachReviewStatus =
  | 'under_review'
  | 'shortlisted'
  | 'approved_for_programme'
  | 'declined'

export type QualificationVerificationStatus =
  | 'not_verified'
  | 'review_in_progress'
  | 'verified'
  | 'unable_to_verify'

export type PartnershipStage =
  | 'new_enquiry'
  | 'under_review'
  | 'in_discussion'
  | 'pilot_planned'
  | 'closed'

export type PilotParticipationStatus =
  | 'not_offered'
  | 'interested'
  | 'offered'
  | 'active'
  | 'completed'
  | 'not_participating'

export const COACH_REVIEW_LABELS: Record<CoachReviewStatus, string> = {
  under_review: 'Under review',
  shortlisted: 'Shortlisted',
  approved_for_programme: 'Approved for programme review',
  declined: 'Declined',
}

export const QUALIFICATION_STATUS_LABELS: Record<
  QualificationVerificationStatus,
  string
> = {
  not_verified: 'Not verified',
  review_in_progress: 'Verification in progress',
  verified: 'Verified',
  unable_to_verify: 'Unable to verify',
}

export const PARTNERSHIP_STAGE_LABELS: Record<PartnershipStage, string> = {
  new_enquiry: 'New enquiry',
  under_review: 'Under review',
  in_discussion: 'In discussion',
  pilot_planned: 'Pilot planned',
  closed: 'Closed',
}

export const PILOT_STATUS_LABELS: Record<PilotParticipationStatus, string> = {
  not_offered: 'Not offered',
  interested: 'Interested',
  offered: 'Offered',
  active: 'Active',
  completed: 'Completed',
  not_participating: 'Not participating',
}

export function classifyIndividualLead(
  trainingLevel: string | null,
): IndividualLeadCategory {
  if (
    trainingLevel === 'Competitive' ||
    trainingLevel === 'Semi-professional' ||
    trainingLevel === 'Professional'
  ) {
    return 'athlete'
  }
  return 'general_fitness_user'
}

export function classifyOrganisationLead(
  organisationType: string,
): OrganisationLeadCategory {
  return organisationType === 'Technology partner'
    ? 'technology_partner'
    : 'sports_organisation'
}

export interface LeadCounts {
  total: number
  byCategory: Record<LeadCategory, number>
}

export function countLeadsByCategory(
  records: ReadonlyArray<{ category: LeadCategory }>,
): LeadCounts {
  const byCategory = Object.fromEntries(
    LEAD_CATEGORY_ORDER.map((category) => [category, 0]),
  ) as Record<LeadCategory, number>

  for (const record of records) {
    byCategory[record.category] += 1
  }

  return { total: records.length, byCategory }
}
