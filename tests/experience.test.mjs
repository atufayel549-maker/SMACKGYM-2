import assert from 'node:assert/strict'
import test from 'node:test'
import {
  EXPERIENCE_DURATION_DAYS,
  FEEDBACK_PHASES,
  activateExperience,
  addDaysIso,
  claimExperienceEntitlement,
  createExperienceEntitlement,
  createFeedbackSchedule,
  getCurrentFeedbackPhase,
  getExperienceDay,
  getFeedbackWindowState,
  isEligibleForExperience,
  issueAccessInvitation,
  recordFeedbackParticipation,
  refreshExperienceStatus,
} from '../lib/experience.ts'

const ELIGIBLE_AT = '2026-01-10T09:00:00.000Z'
const ACTIVATED_AT = '2026-02-01T12:00:00.000Z'

function activeEntitlement() {
  const eligible = createExperienceEntitlement({
    leadCategory: 'athlete',
    eligibleAt: ELIGIBLE_AT,
    id: 'SG-XP-TEST-001',
  })
  const claimed = claimExperienceEntitlement(eligible, {
    email: 'Athlete@Example.com',
    claimedAt: '2026-01-11T09:00:00.000Z',
  })
  const invited = issueAccessInvitation(claimed, '2026-01-20T09:00:00.000Z')
  return activateExperience(invited, ACTIVATED_AT)
}

test('eligibility requires both the Performance Check and Training Profile', () => {
  assert.equal(
    isEligibleForExperience({
      assessmentCompleted: true,
      trainingProfileCompleted: true,
    }),
    true,
  )
  assert.equal(
    isEligibleForExperience({
      assessmentCompleted: true,
      trainingProfileCompleted: false,
    }),
    false,
  )
  assert.equal(
    isEligibleForExperience({
      assessmentCompleted: false,
      trainingProfileCompleted: true,
    }),
    false,
  )
})

test('entitlement moves through eligible, claimed, invited, active and expired', () => {
  let entitlement = createExperienceEntitlement({
    leadCategory: 'athlete',
    eligibleAt: ELIGIBLE_AT,
    id: 'SG-XP-TEST-002',
  })
  assert.equal(entitlement.status, 'eligible')
  assert.equal(entitlement.activatedAt, null)
  assert.equal(entitlement.expiresAt, null)

  entitlement = claimExperienceEntitlement(entitlement, {
    email: 'ATHLETE@EXAMPLE.COM',
    claimedAt: '2026-01-11T09:00:00.000Z',
  })
  assert.equal(entitlement.status, 'claimed')
  assert.equal(entitlement.email, 'athlete@example.com')
  assert.equal(entitlement.registrationVerified, true)
  assert.equal(entitlement.activatedAt, null)

  entitlement = issueAccessInvitation(entitlement, '2026-01-20T09:00:00.000Z')
  assert.equal(entitlement.status, 'invited')
  assert.equal(entitlement.expiresAt, null)

  entitlement = activateExperience(entitlement, ACTIVATED_AT)
  assert.equal(entitlement.status, 'active')
  assert.equal(entitlement.activatedAt, ACTIVATED_AT)
  assert.equal(entitlement.feedback.length, 5)

  const beforeExpiry = refreshExperienceStatus(
    entitlement,
    addDaysIso(ACTIVATED_AT, EXPERIENCE_DURATION_DAYS - 1),
  )
  assert.equal(beforeExpiry.status, 'active')

  const expired = refreshExperienceStatus(
    entitlement,
    addDaysIso(ACTIVATED_AT, EXPERIENCE_DURATION_DAYS),
  )
  assert.equal(expired.status, 'expired')
})

test('the free period expires exactly 30 days after activation, not claiming', () => {
  const entitlement = activeEntitlement()
  assert.equal(
    entitlement.expiresAt,
    addDaysIso(ACTIVATED_AT, EXPERIENCE_DURATION_DAYS),
  )
  assert.notEqual(
    entitlement.expiresAt,
    addDaysIso(entitlement.claimedAt, EXPERIENCE_DURATION_DAYS),
  )
  assert.equal(getExperienceDay(entitlement, ACTIVATED_AT), 1)
  assert.equal(
    getExperienceDay(entitlement, addDaysIso(ACTIVATED_AT, 29)),
    30,
  )
  assert.equal(
    getExperienceDay(entitlement, entitlement.expiresAt),
    null,
  )
})

test('five feedback windows cover days 1–7, 8–14, 15–21, 22–28 and 29–30', () => {
  assert.deepEqual(
    FEEDBACK_PHASES.map((phase) => [phase.dayStart, phase.dayEnd]),
    [
      [1, 7],
      [8, 14],
      [15, 21],
      [22, 28],
      [29, 30],
    ],
  )

  const schedule = createFeedbackSchedule(ACTIVATED_AT)
  assert.deepEqual(
    schedule.map((entry) => entry.phaseId),
    ['onboarding', 'personalisation', 'engagement', 'satisfaction', 'final'],
  )
  assert.equal(schedule[0].availableFrom, ACTIVATED_AT)
  assert.equal(schedule[0].availableUntil, addDaysIso(ACTIVATED_AT, 7))
  assert.equal(schedule[4].availableFrom, addDaysIso(ACTIVATED_AT, 28))
  assert.equal(schedule[4].availableUntil, addDaysIso(ACTIVATED_AT, 30))
})

test('current feedback phase follows the active experience day', () => {
  const entitlement = activeEntitlement()
  assert.equal(
    getCurrentFeedbackPhase(entitlement, ACTIVATED_AT)?.id,
    'onboarding',
  )
  assert.equal(
    getCurrentFeedbackPhase(entitlement, addDaysIso(ACTIVATED_AT, 7))?.id,
    'personalisation',
  )
  assert.equal(
    getCurrentFeedbackPhase(entitlement, addDaysIso(ACTIVATED_AT, 14))?.id,
    'engagement',
  )
  assert.equal(
    getCurrentFeedbackPhase(entitlement, addDaysIso(ACTIVATED_AT, 21))?.id,
    'satisfaction',
  )
  assert.equal(
    getCurrentFeedbackPhase(entitlement, addDaysIso(ACTIVATED_AT, 28))?.id,
    'final',
  )
  assert.equal(
    getCurrentFeedbackPhase(entitlement, entitlement.expiresAt),
    null,
  )
})

test('skipping or completing feedback never changes access or expiry', () => {
  const entitlement = activeEntitlement()
  assert.equal(
    getFeedbackWindowState(entitlement, 'onboarding', ACTIVATED_AT),
    'available',
  )
  assert.equal(
    getFeedbackWindowState(entitlement, 'personalisation', ACTIVATED_AT),
    'upcoming',
  )

  const skipped = recordFeedbackParticipation(
    entitlement,
    'onboarding',
    'skipped',
    '2026-02-02T09:00:00.000Z',
  )
  assert.equal(skipped.status, entitlement.status)
  assert.equal(skipped.expiresAt, entitlement.expiresAt)
  assert.equal(skipped.activatedAt, entitlement.activatedAt)
  assert.equal(
    getFeedbackWindowState(skipped, 'onboarding', ACTIVATED_AT),
    'skipped',
  )

  const completed = recordFeedbackParticipation(
    skipped,
    'onboarding',
    'completed',
    '2026-02-03T09:00:00.000Z',
  )
  assert.equal(completed.expiresAt, entitlement.expiresAt)
  assert.equal(
    getFeedbackWindowState(completed, 'onboarding', ACTIVATED_AT),
    'completed',
  )
})

test('unverified or unclaimed entitlements cannot be invited or activated', () => {
  const eligible = createExperienceEntitlement({
    leadCategory: 'general_fitness_user',
    eligibleAt: ELIGIBLE_AT,
    id: 'SG-XP-TEST-003',
  })
  assert.equal(issueAccessInvitation(eligible).status, 'eligible')
  assert.equal(activateExperience(eligible).status, 'eligible')

  const unverifiedClaim = createExperienceEntitlement({
    leadCategory: 'athlete',
    eligibleAt: ELIGIBLE_AT,
  })
  const invited = issueAccessInvitation(unverifiedClaim)
  assert.equal(invited.status, 'eligible')
})
