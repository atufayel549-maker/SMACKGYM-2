import assert from 'node:assert/strict'
import test from 'node:test'
import {
  DISCOVERY_CURRENCY,
  DISCOVERY_KEYS,
  DISCOVERY_QUESTIONS,
  createDiscoverySnapshot,
  getDiscoveryAnswerLabel,
  getDiscoveryDetailKey,
  getDiscoveryQuestions,
  hasCompletedDiscovery,
} from '../lib/discovery.ts'

const EXPECTED_TITLES = [
  'What is your biggest struggle with training right now?',
  'How do you currently manage your training?',
  'What frustrates you most about your current training solution?',
  'How much do you currently spend each month on fitness apps, training programmes or personal coaching?',
  'How much would you realistically pay per month for a personal fitness and sports performance coach that meets your needs?',
]

test('the reward requires a submitted valid answer to every question', () => {
  const answers = Object.fromEntries(DISCOVERY_QUESTIONS.map((question) => [
    question.key, question.options[0].value,
  ]))
  assert.equal(hasCompletedDiscovery({ completed: true, answers, skipped: [] }), true)
  assert.equal(hasCompletedDiscovery({ completed: false, answers, skipped: [] }), false)
  assert.equal(hasCompletedDiscovery({ completed: true, answers: {}, skipped: DISCOVERY_KEYS }), false)

  for (const key of DISCOVERY_KEYS) {
    const partial = { ...answers }
    delete partial[key]
    assert.equal(hasCompletedDiscovery({ completed: true, answers: partial, skipped: [] }), false)
    assert.equal(hasCompletedDiscovery({ completed: true, answers, skipped: [key] }), false)
    assert.equal(hasCompletedDiscovery({ completed: true, answers: { ...answers, [key]: 'invalid' }, skipped: [] }), false)
  }
})

test('price choices and omitted written details never block completion', () => {
  const answers = Object.fromEntries(DISCOVERY_QUESTIONS.map((question) => [
    question.key, question.options[0].value,
  ]))
  for (const question of DISCOVERY_QUESTIONS.slice(3)) {
    for (const option of question.options) {
      assert.equal(hasCompletedDiscovery({
        completed: true, answers: { ...answers, [question.key]: option.value }, skipped: [],
      }), true)
    }
  }
})

test('customer discovery contains exactly five primary questions in order', () => {
  assert.equal(DISCOVERY_QUESTIONS.length, 5)
  assert.deepEqual(
    DISCOVERY_QUESTIONS.map((question) => question.key),
    ['struggle', 'currentTraining', 'frustration', 'spending', 'willingness'],
  )
  assert.deepEqual(DISCOVERY_KEYS, [
    'struggle',
    'currentTraining',
    'frustration',
    'spending',
    'willingness',
  ])
  assert.deepEqual(
    DISCOVERY_QUESTIONS.map((question) => question.number),
    ['01', '02', '03', '04', '05'],
  )
  assert.deepEqual(
    DISCOVERY_QUESTIONS.map((question) => question.title),
    EXPECTED_TITLES,
  )
})

test('first three questions include the required optional written fields', () => {
  assert.equal(getDiscoveryDetailKey('struggle'), 'struggleDetails')
  assert.equal(getDiscoveryDetailKey('currentTraining'), 'currentTrainingDetails')
  assert.equal(getDiscoveryDetailKey('frustration'), 'frustrationDetails')
  assert.equal(getDiscoveryDetailKey('spending'), null)
  assert.equal(getDiscoveryDetailKey('willingness'), null)

  assert.equal(
    DISCOVERY_QUESTIONS[0].optionalText?.label,
    'Tell us more about your biggest struggle.',
  )
  assert.equal(
    DISCOVERY_QUESTIONS[1].optionalText?.label,
    'Which fitness app, coach or service do you currently use?',
  )
  assert.equal(
    DISCOVERY_QUESTIONS[2].optionalText?.label,
    'What do you wish your current fitness app or training programme did better?',
  )
})

test('answer options match the supplied five-question copy', () => {
  assert.deepEqual(
    DISCOVERY_QUESTIONS[0].options.map((option) => option.label),
    [
      "I don't know what to train.",
      'I struggle to stay consistent.',
      "I can't find a plan that suits me.",
      "I don't know how to perform exercises correctly.",
      'I struggle to improve my performance.',
      'Personal coaching is too expensive.',
      'I struggle with nutrition or recovery.',
      "I don't have enough time.",
      'Other.',
    ],
  )
  assert.deepEqual(
    DISCOVERY_QUESTIONS[1].options.map((option) => option.label),
    [
      'Fitness or sports apps.',
      'Personal trainer or sports coach.',
      'YouTube or social media.',
      'My own training programme.',
      'Gym or sports club programme.',
      "I don't follow a structured plan.",
      'Other.',
    ],
  )
  assert.deepEqual(
    DISCOVERY_QUESTIONS[2].options.map((option) => option.label),
    [
      'Generic workouts.',
      'Not personalised enough.',
      "I don't know what to do next.",
      'Too expensive.',
      'Too complicated to use.',
      'Limited sport-specific training.',
      'Poor exercise instructions.',
      'Poor progress tracking.',
      'Training, nutrition and recovery are disconnected.',
      'I am satisfied with my current solution.',
      'Other / Not applicable.',
    ],
  )
  assert.deepEqual(
    DISCOVERY_QUESTIONS[3].options.map((option) => option.label),
    [
      'Nothing',
      'Less than $5',
      '$5–10',
      'Over $10–25',
      'Over $25–50',
      'Over $50',
      'Prefer not to say',
    ],
  )
  assert.deepEqual(
    DISCOVERY_QUESTIONS[4].options.map((option) => option.label),
    [
      'I would only use a free version',
      'Less than $3',
      '$3–5',
      'Over $5–10',
      'Over $10–15',
      'Over $15',
      'Not sure',
      'Prefer not to say',
    ],
  )
})

test('spending and willingness ranges can be localised without changing stored values', () => {
  const localised = getDiscoveryQuestions({ code: 'GBP', symbol: '£' })

  assert.deepEqual(
    localised[3].options.map((option) => option.label),
    [
      'Nothing',
      'Less than £5',
      '£5–10',
      'Over £10–25',
      'Over £25–50',
      'Over £50',
      'Prefer not to say',
    ],
  )
  assert.deepEqual(
    localised[4].options.map((option) => option.label),
    [
      'I would only use a free version',
      'Less than £3',
      '£3–5',
      'Over £5–10',
      'Over £10–15',
      'Over £15',
      'Not sure',
      'Prefer not to say',
    ],
  )
  assert.deepEqual(
    localised[3].options.map((option) => option.value),
    DISCOVERY_QUESTIONS[3].options.map((option) => option.value),
  )
  assert.equal(getDiscoveryAnswerLabel('spending', '5-10'), '$5–10')
  assert.equal(getDiscoveryAnswerLabel('willingness', '15-plus'), 'Over $15')
})

test('response snapshots keep questionnaire version, currency and a copy of answers', () => {
  const answers = {
    struggle: "I can't find a plan that suits me.",
    struggleDetails: 'I want a plan that fits my week.',
    spending: '5-10',
  }
  const skipped = ['willingness']
  const snapshot = createDiscoverySnapshot({
    id: 'SG-CD-TEST-001',
    version: 'smackgym-discovery-v2',
    currency: DISCOVERY_CURRENCY,
    answers,
    skipped,
    submittedAt: '2026-12-25T12:00:00.000Z',
  })

  assert.deepEqual(snapshot, {
    id: 'SG-CD-TEST-001',
    version: 'smackgym-discovery-v2',
    currency: 'USD',
    submittedAt: '2026-12-25T12:00:00.000Z',
    answers: {
      struggle: "I can't find a plan that suits me.",
      struggleDetails: 'I want a plan that fits my week.',
      spending: '5-10',
    },
    skipped: ['willingness'],
  })

  answers.struggle = 'Changed after submission'
  skipped.push('spending')
  assert.equal(snapshot.answers.struggle, "I can't find a plan that suits me.")
  assert.deepEqual(snapshot.skipped, ['willingness'])
})
