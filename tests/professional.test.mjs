import assert from 'node:assert/strict'
import test from 'node:test'
import {
  buildCoachApplication,
  createEmptyCoachDraft,
  validateCoachDraft,
} from '../lib/coaches.ts'
import {
  buildPartnerEnquiry,
  createEmptyPartnerDraft,
  validatePartnerDraft,
} from '../lib/partners.ts'
import {
  MARKETPLACE_ARCHITECTURE,
  isMarketplacePaymentsEnabled,
} from '../lib/marketplace.ts'

function validCoachDraft() {
  return {
    ...createEmptyCoachDraft(),
    fullName: '  Alex Morgan  ',
    email: 'Alex@Coaching.example',
    country: 'United Kingdom',
    profession: 'Strength and conditioning coach',
    expertise: 'Football',
    qualifications: 'UKSCA Accredited S&C Coach',
    yearsExperience: '6–10 years',
    profileUrl: 'https://example.com/alex',
    sellsProgrammes: 'Yes',
    programmeTypes: ['Cricket performance programmes'],
    challenges: 'Publishing programmes and tracking athletes.',
    testingInterest: 'Yes',
    additionalInfo: 'Available for interviews.',
    privacyAccepted: true,
    marketingConsent: false,
  }
}

function validPartnerDraft() {
  return {
    ...createEmptyPartnerDraft(),
    organisationName: '  Northside Academy  ',
    organisationType: 'Sports academy',
    contactName: 'Sam Taylor',
    professionalRole: 'Performance Director',
    businessEmail: 'Sam@Academy.example',
    country: 'United Kingdom',
    primaryActivities: 'Football and athletics',
    memberCount: '200–499',
    existingSoftware: 'Spreadsheets or manual records',
    challenges: 'Joining up plans, attendance and progress.',
    interests: ['Athlete management', 'Pilot programme'],
    pilotInterest: 'Yes',
    additionalInfo: 'Interested in a future pilot.',
    privacyAccepted: true,
    marketingConsent: false,
  }
}

test('coach application requires all core fields and privacy acknowledgement', () => {
  const errors = validateCoachDraft(createEmptyCoachDraft())
  for (const field of [
    'fullName',
    'email',
    'country',
    'profession',
    'expertise',
    'qualifications',
    'yearsExperience',
    'sellsProgrammes',
    'programmeTypes',
    'challenges',
    'testingInterest',
    'privacyAccepted',
  ]) {
    assert.ok(errors[field], `Expected a validation error for ${field}`)
  }

  assert.deepEqual(validateCoachDraft(validCoachDraft()), {})
})

test('coach applications start under review with qualifications unverified', () => {
  const application = buildCoachApplication(
    validCoachDraft(),
    '2026-12-25T12:00:00.000Z',
    'SG-FC-TEST-001',
  )

  assert.equal(application.id, 'SG-FC-TEST-001')
  assert.equal(application.leadCategory, 'founding_coach')
  assert.equal(application.fullName, 'Alex Morgan')
  assert.equal(application.email, 'alex@coaching.example')
  assert.equal(application.reviewStatus, 'under_review')
  assert.equal(application.qualificationVerification, 'not_verified')
  assert.equal(application.marketingConsent, false)
  assert.equal(application.submittedAt, '2026-12-25T12:00:00.000Z')
})

test('organisation enquiry requires core fields and separate privacy acknowledgement', () => {
  const errors = validatePartnerDraft(createEmptyPartnerDraft())
  for (const field of [
    'organisationName',
    'organisationType',
    'contactName',
    'professionalRole',
    'businessEmail',
    'country',
    'primaryActivities',
    'memberCount',
    'existingSoftware',
    'challenges',
    'interests',
    'pilotInterest',
    'privacyAccepted',
  ]) {
    assert.ok(errors[field], `Expected a validation error for ${field}`)
  }

  assert.deepEqual(validatePartnerDraft(validPartnerDraft()), {})
})

test('organisation enquiries start without a granted partnership or pilot', () => {
  const academy = buildPartnerEnquiry(
    validPartnerDraft(),
    'sports_organisation',
    '2026-12-25T12:00:00.000Z',
    'SG-FP-TEST-001',
  )

  assert.equal(academy.leadCategory, 'sports_organisation')
  assert.equal(academy.organisationName, 'Northside Academy')
  assert.equal(academy.businessEmail, 'sam@academy.example')
  assert.equal(academy.reviewStatus, 'under_review')
  assert.equal(academy.partnershipStage, 'new_enquiry')
  assert.equal(academy.pilotParticipation, 'not_offered')

  const technologyPartner = buildPartnerEnquiry(
    { ...validPartnerDraft(), organisationType: 'Technology partner' },
    'technology_partner',
    '2026-12-25T12:00:00.000Z',
    'SG-FP-TEST-002',
  )
  assert.equal(technologyPartner.leadCategory, 'technology_partner')
  assert.equal(technologyPartner.partnershipStage, 'new_enquiry')
})

test('live marketplace payments and commission rates remain disabled', () => {
  assert.equal(MARKETPLACE_ARCHITECTURE.livePaymentsEnabled, false)
  assert.equal(MARKETPLACE_ARCHITECTURE.commissionRatesApproved, false)
  assert.equal(MARKETPLACE_ARCHITECTURE.coachVerificationRequired, true)
  assert.equal(MARKETPLACE_ARCHITECTURE.programmeSafetyReviewRequired, true)
  assert.equal(MARKETPLACE_ARCHITECTURE.legalApprovalRequired, true)
  assert.equal(isMarketplacePaymentsEnabled(), false)

  assert.ok(
    MARKETPLACE_ARCHITECTURE.requiredCapabilities.includes(
      'Coach earnings and payouts',
    ),
  )
  assert.ok(
    MARKETPLACE_ARCHITECTURE.requiredCapabilities.includes(
      'Athlete privacy and appropriate access permissions',
    ),
  )
})
