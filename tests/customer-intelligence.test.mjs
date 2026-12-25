import assert from 'node:assert/strict'
import test from 'node:test'
import {
  LEAD_CATEGORIES,
  LEAD_CATEGORY_ORDER,
  classifyIndividualLead,
  classifyOrganisationLead,
  countLeadsByCategory,
} from '../lib/customer-intelligence.ts'

test('individual leads are split into general fitness users and athletes', () => {
  assert.equal(classifyIndividualLead('Competitive'), 'athlete')
  assert.equal(classifyIndividualLead('Semi-professional'), 'athlete')
  assert.equal(classifyIndividualLead('Professional'), 'athlete')
  assert.equal(classifyIndividualLead('Beginner'), 'general_fitness_user')
  assert.equal(classifyIndividualLead('Active'), 'general_fitness_user')
  assert.equal(classifyIndividualLead(null), 'general_fitness_user')
})

test('technology partners are separated from sports organisations', () => {
  assert.equal(
    classifyOrganisationLead('Technology partner'),
    'technology_partner',
  )
  assert.equal(
    classifyOrganisationLead('Sports academy'),
    'sports_organisation',
  )
  assert.equal(
    classifyOrganisationLead('Professional team'),
    'sports_organisation',
  )
})

test('every lead category is defined and counted independently', () => {
  assert.deepEqual(LEAD_CATEGORY_ORDER, [
    'general_fitness_user',
    'athlete',
    'founding_athlete',
    'founding_coach',
    'sports_organisation',
    'technology_partner',
  ])
  assert.equal(Object.keys(LEAD_CATEGORIES).length, 6)

  const counts = countLeadsByCategory([
    { category: 'general_fitness_user' },
    { category: 'athlete' },
    { category: 'founding_athlete' },
    { category: 'founding_coach' },
    { category: 'founding_coach' },
    { category: 'sports_organisation' },
    { category: 'technology_partner' },
  ])

  assert.equal(counts.total, 7)
  assert.deepEqual(counts.byCategory, {
    general_fitness_user: 1,
    athlete: 1,
    founding_athlete: 1,
    founding_coach: 2,
    sports_organisation: 1,
    technology_partner: 1,
  })
})

test('empty lead lists still return zero for every category', () => {
  const counts = countLeadsByCategory([])
  assert.equal(counts.total, 0)
  assert.deepEqual(Object.keys(counts.byCategory), LEAD_CATEGORY_ORDER)
  assert.ok(Object.values(counts.byCategory).every((count) => count === 0))
})
