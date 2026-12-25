import assert from 'node:assert/strict'
import test from 'node:test'
import {
  CONTEXT_QUESTIONS,
  DIMENSIONS,
  SCORED_QUESTIONS,
  createEmptyAssessmentAnswers,
  interpretScore,
  scoreAssessment,
} from '../lib/assessment.ts'

function answersWithScored(scored, context = {}) {
  return {
    ...createEmptyAssessmentAnswers(),
    age18: 'Yes',
    sport: 'Football',
    trainingLevel: 'Competitive',
    goal: 'Improve speed and agility',
    trainingDays: '4',
    trainingEnvironment: 'Gym',
    ...context,
    scored,
  }
}

test('assessment contains exactly six context questions and twelve scored questions', () => {
  assert.equal(CONTEXT_QUESTIONS.length, 6)
  assert.equal(SCORED_QUESTIONS.length, 12)
  assert.deepEqual(
    CONTEXT_QUESTIONS.map((question) => question.number),
    ['A01', 'A02', 'A03', 'A04', 'A05', 'A06'],
  )
  assert.deepEqual(
    SCORED_QUESTIONS.map((question) => question.number),
    [
      'B01',
      'B02',
      'B03',
      'B04',
      'B05',
      'B06',
      'B07',
      'B08',
      'B09',
      'B10',
      'B11',
      'B12',
    ],
  )
})

test('dimension weights total 100 percent and match the specification', () => {
  assert.equal(DIMENSIONS.length, 6)
  assert.deepEqual(
    Object.fromEntries(
      DIMENSIONS.map((dimension) => [dimension.id, dimension.weight]),
    ),
    {
      structure: 0.2,
      consistency: 0.2,
      nutrition: 0.15,
      recovery: 0.2,
      preparation: 0.15,
      tracking: 0.1,
    },
  )
  const totalWeight = DIMENSIONS.reduce(
    (sum, dimension) => sum + dimension.weight,
    0,
  )
  assert.ok(Math.abs(totalWeight - 1) < Number.EPSILON * 4)
})

test('weighted overall score is calculated from the six dimension scores', () => {
  const result = scoreAssessment(
    answersWithScored({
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
    }),
  )

  assert.equal(result.overall, 65)
  assert.equal(result.hasCompleteOverall, true)
  assert.deepEqual(
    Object.fromEntries(
      result.dimensions.map((dimension) => [dimension.id, dimension.score]),
    ),
    {
      structure: 50,
      consistency: 75,
      nutrition: 75,
      recovery: 50,
      preparation: 75,
      tracking: 75,
    },
  )
  assert.deepEqual(
    result.priorities.map((dimension) => dimension.id),
    ['structure', 'recovery', 'consistency'],
  )
})

test('dimension score is not diluted when one of two answers is missing', () => {
  const result = scoreAssessment(
    answersWithScored({
      B01: 4,
      B02: 'na',
      B03: 4,
      B04: 'na',
      B05: 4,
      B06: 'na',
      B07: 4,
      B08: 'na',
      B09: 4,
      B10: 'na',
      B11: 4,
      B12: 'na',
    }),
  )

  assert.equal(result.overall, 100)
  for (const dimension of result.dimensions) {
    assert.equal(dimension.score, 100)
    assert.equal(dimension.status, 'limited')
    assert.equal(dimension.answeredCount, 1)
  }
})

test('a dimension with two missing answers prevents a complete overall score', () => {
  const result = scoreAssessment(
    answersWithScored({
      B03: 3,
      B04: 3,
      B05: 3,
      B06: 3,
      B07: 3,
      B08: 3,
      B09: 3,
      B10: 3,
      B11: 3,
      B12: 3,
    }),
  )

  assert.equal(result.overall, null)
  assert.equal(result.hasCompleteOverall, false)
  assert.deepEqual(
    result.missingDimensions.map((dimension) => dimension.id),
    ['structure'],
  )

  const structure = result.dimensions.find(
    (dimension) => dimension.id === 'structure',
  )
  assert.equal(structure.score, null)
  assert.equal(structure.status, 'missing')
  assert.equal(
    result.dimensions.filter((dimension) => dimension.score !== null).length,
    5,
  )
  assert.equal(result.priorities.length, 3)
})

test('missing answers are not treated as zero anywhere', () => {
  const result = scoreAssessment(answersWithScored({}))
  assert.equal(result.overall, null)
  assert.equal(result.priorities.length, 0)
  assert.equal(result.missingDimensions.length, 6)
  assert.ok(result.dimensions.every((dimension) => dimension.score === null))
})

test('context answers never change the Performance Score', () => {
  const scored = Object.fromEntries(
    SCORED_QUESTIONS.map((question) => [question.id, 2]),
  )
  const first = scoreAssessment(
    answersWithScored(scored, {
      sport: 'Football',
      trainingLevel: 'Professional',
      goal: 'Build strength',
    }),
  )
  const second = scoreAssessment(
    answersWithScored(scored, {
      sport: 'Cricket',
      trainingLevel: 'Beginner',
      goal: 'Improve mobility',
      trainingDays: '7',
      trainingEnvironment: 'Outdoors',
    }),
  )

  assert.equal(first.overall, second.overall)
  assert.deepEqual(
    first.dimensions.map((dimension) => dimension.score),
    second.dimensions.map((dimension) => dimension.score),
  )
})

test('overall score rounds to the nearest integer only at the final step', () => {
  const result = scoreAssessment(
    answersWithScored({
      B01: 2,
      B02: 3,
      B03: 2,
      B04: 3,
      B05: 2,
      B06: 3,
      B07: 2,
      B08: 3,
      B09: 2,
      B10: 3,
      B11: 2,
      B12: 3,
    }),
  )

  assert.equal(result.overall, 63)
  assert.ok(result.dimensions.every((dimension) => dimension.score === 62.5))
})

test('score interpretation uses the specified inclusive bands', () => {
  assert.equal(interpretScore(0).label, 'Starting foundations')
  assert.equal(interpretScore(19).label, 'Starting foundations')
  assert.equal(interpretScore(20).label, 'Building habits')
  assert.equal(interpretScore(39).label, 'Building habits')
  assert.equal(interpretScore(40).label, 'Developing consistency')
  assert.equal(interpretScore(59).label, 'Developing consistency')
  assert.equal(interpretScore(60).label, 'Established habits')
  assert.equal(interpretScore(79).label, 'Established habits')
  assert.equal(interpretScore(80).label, 'Strong reported habits')
  assert.equal(interpretScore(100).label, 'Strong reported habits')
  assert.equal(interpretScore(null).label, 'Score incomplete')
})
