import type { ChoiceOption } from '@/lib/assessment'

export type DiscoveryKey =
  | 'struggle'
  | 'currentTraining'
  | 'frustration'
  | 'spending'
  | 'willingness'

export type DiscoveryTextKey =
  | 'struggleDetails'
  | 'currentTrainingDetails'
  | 'frustrationDetails'

export type DiscoveryAnswerKey = DiscoveryKey | DiscoveryTextKey
export type DiscoveryAnswers = Partial<Record<DiscoveryAnswerKey, string>>

export interface DiscoveryCurrency {
  code: string
  symbol: string
}

export interface DiscoveryOptionalText {
  key: DiscoveryTextKey
  label: string
  placeholder: string
}

export interface DiscoveryQuestion {
  key: DiscoveryKey
  number: string
  title: string
  helper?: string
  note?: string
  options: ChoiceOption[]
  optionalText?: DiscoveryOptionalText
}

export interface DiscoveryResponseSnapshot {
  id: string
  version: string
  submittedAt: string
  currency: string
  answers: DiscoveryAnswers
  skipped: DiscoveryKey[]
}

export const DISCOVERY_CURRENCY: DiscoveryCurrency = {
  code: 'USD',
  symbol: '$',
}

export const DISCOVERY_KEYS: DiscoveryKey[] = [
  'struggle',
  'currentTraining',
  'frustration',
  'spending',
  'willingness',
]

export const STRUGGLE_OPTIONS: ChoiceOption[] = [
  { value: "I don't know what to train.", label: "I don't know what to train." },
  {
    value: 'I struggle to stay consistent.',
    label: 'I struggle to stay consistent.',
  },
  {
    value: "I can't find a plan that suits me.",
    label: "I can't find a plan that suits me.",
  },
  {
    value: "I don't know how to perform exercises correctly.",
    label: "I don't know how to perform exercises correctly.",
  },
  {
    value: 'I struggle to improve my performance.',
    label: 'I struggle to improve my performance.',
  },
  {
    value: 'Personal coaching is too expensive.',
    label: 'Personal coaching is too expensive.',
  },
  {
    value: 'I struggle with nutrition or recovery.',
    label: 'I struggle with nutrition or recovery.',
  },
  { value: "I don't have enough time.", label: "I don't have enough time." },
  { value: 'Other.', label: 'Other.' },
]

export const CURRENT_TRAINING_OPTIONS: ChoiceOption[] = [
  { value: 'Fitness or sports apps.', label: 'Fitness or sports apps.' },
  {
    value: 'Personal trainer or sports coach.',
    label: 'Personal trainer or sports coach.',
  },
  {
    value: 'YouTube or social media.',
    label: 'YouTube or social media.',
  },
  {
    value: 'My own training programme.',
    label: 'My own training programme.',
  },
  {
    value: 'Gym or sports club programme.',
    label: 'Gym or sports club programme.',
  },
  {
    value: "I don't follow a structured plan.",
    label: "I don't follow a structured plan.",
  },
  { value: 'Other.', label: 'Other.' },
]

export const FRUSTRATION_OPTIONS: ChoiceOption[] = [
  { value: 'Generic workouts.', label: 'Generic workouts.' },
  {
    value: 'Not personalised enough.',
    label: 'Not personalised enough.',
  },
  {
    value: "I don't know what to do next.",
    label: "I don't know what to do next.",
  },
  { value: 'Too expensive.', label: 'Too expensive.' },
  {
    value: 'Too complicated to use.',
    label: 'Too complicated to use.',
  },
  {
    value: 'Limited sport-specific training.',
    label: 'Limited sport-specific training.',
  },
  {
    value: 'Poor exercise instructions.',
    label: 'Poor exercise instructions.',
  },
  {
    value: 'Poor progress tracking.',
    label: 'Poor progress tracking.',
  },
  {
    value: 'Training, nutrition and recovery are disconnected.',
    label: 'Training, nutrition and recovery are disconnected.',
  },
  {
    value: 'I am satisfied with my current solution.',
    label: 'I am satisfied with my current solution.',
  },
  {
    value: 'Other / Not applicable.',
    label: 'Other / Not applicable.',
  },
]

export const FEATURE_OPTIONS: ChoiceOption[] = [
  { value: 'Personalised training plans', label: 'Personalised training plans' },
  { value: 'AI performance coaching', label: 'AI performance coaching' },
  {
    value: 'Sport-specific training programmes',
    label: 'Sport-specific training programmes',
  },
  { value: '3D exercise demonstrations', label: '3D exercise demonstrations' },
  { value: 'Nutrition guidance', label: 'Nutrition guidance' },
  { value: 'Recovery guidance', label: 'Recovery guidance' },
  { value: 'Performance tracking', label: 'Performance tracking' },
  { value: 'Community and challenges', label: 'Community and challenges' },
  { value: 'Other', label: 'Other' },
  { value: 'Not sure', label: 'Not sure' },
]

function getSpendingOptions(currency: DiscoveryCurrency): ChoiceOption[] {
  const amount = (value: number) => `${currency.symbol}${value}`
  return [
    { value: 'nothing', label: 'Nothing' },
    { value: 'under-5', label: `Less than ${amount(5)}` },
    { value: '5-10', label: `${amount(5)}–10` },
    { value: '10-25', label: `Over ${amount(10)}–25` },
    { value: '25-50', label: `Over ${amount(25)}–50` },
    { value: '50-plus', label: `Over ${amount(50)}` },
    { value: 'prefer-not-to-say', label: 'Prefer not to say' },
  ]
}

function getWillingnessOptions(currency: DiscoveryCurrency): ChoiceOption[] {
  const amount = (value: number) => `${currency.symbol}${value}`
  return [
    {
      value: 'free-only',
      label: 'I would only use a free version',
    },
    { value: 'under-3', label: `Less than ${amount(3)}` },
    { value: '3-5', label: `${amount(3)}–5` },
    { value: '5-10', label: `Over ${amount(5)}–10` },
    { value: '10-15', label: `Over ${amount(10)}–15` },
    { value: '15-plus', label: `Over ${amount(15)}` },
    { value: 'not-sure', label: 'Not sure' },
    { value: 'prefer-not-to-say', label: 'Prefer not to say' },
  ]
}

export function getDiscoveryQuestions(
  currency: DiscoveryCurrency = DISCOVERY_CURRENCY,
): DiscoveryQuestion[] {
  return [
    {
      key: 'struggle',
      number: '01',
      title: 'What is your biggest struggle with training right now?',
      options: STRUGGLE_OPTIONS,
      optionalText: {
        key: 'struggleDetails',
        label: 'Tell us more about your biggest struggle.',
        placeholder: 'Share anything else that would help us understand.',
      },
    },
    {
      key: 'currentTraining',
      number: '02',
      title: 'How do you currently manage your training?',
      options: CURRENT_TRAINING_OPTIONS,
      optionalText: {
        key: 'currentTrainingDetails',
        label:
          'Which fitness app, coach or service do you currently use?',
        placeholder: 'Name the app, coach, programme or service.',
      },
    },
    {
      key: 'frustration',
      number: '03',
      title: 'What frustrates you most about your current training solution?',
      options: FRUSTRATION_OPTIONS,
      optionalText: {
        key: 'frustrationDetails',
        label:
          'What do you wish your current fitness app or training programme did better?',
        placeholder: 'Tell us what would make the biggest difference.',
      },
    },
    {
      key: 'spending',
      number: '04',
      title:
        'How much do you currently spend each month on fitness apps, training programmes or personal coaching?',
      note: `Research amounts are shown in ${currency.code}. They do not affect training recommendations or eligibility for the free 30-day experience.`,
      options: getSpendingOptions(currency),
    },
    {
      key: 'willingness',
      number: '05',
      title:
        'How much would you realistically pay per month for a personal fitness and sports performance coach that meets your needs?',
      note:
        'These ranges are for customer research only and are not confirmed SMACKGYM prices. They never determine training recommendations or eligibility for the free 30-day experience.',
      options: getWillingnessOptions(currency),
    },
  ]
}

export const DISCOVERY_QUESTIONS: DiscoveryQuestion[] = getDiscoveryQuestions()

export function hasCompletedDiscovery(discovery: {
  completed: boolean
  answers: DiscoveryAnswers
  skipped: DiscoveryKey[]
}): boolean {
  return discovery.completed && DISCOVERY_QUESTIONS.every((question) =>
    !discovery.skipped.includes(question.key) &&
    question.options.some((option) => option.value === discovery.answers[question.key]),
  )
}

export function getDiscoveryDetailKey(
  key: DiscoveryKey,
): DiscoveryTextKey | null {
  return (
    DISCOVERY_QUESTIONS.find((question) => question.key === key)?.optionalText
      ?.key ?? null
  )
}

export function getDiscoveryAnswerLabel(
  key: DiscoveryKey,
  value: string,
): string {
  const question = DISCOVERY_QUESTIONS.find((item) => item.key === key)
  return (
    question?.options.find((option) => option.value === value)?.label ?? value
  )
}

interface SnapshotInput {
  version: string
  currency?: DiscoveryCurrency
  answers: DiscoveryAnswers
  skipped: DiscoveryKey[]
  submittedAt?: string
  id?: string
}

export function createDiscoverySnapshot({
  version,
  currency = DISCOVERY_CURRENCY,
  answers,
  skipped,
  submittedAt,
  id,
}: SnapshotInput): DiscoveryResponseSnapshot {
  const timestamp = submittedAt ?? new Date().toISOString()
  return {
    id:
      id ??
      `SG-CD-${Date.now().toString(36).toUpperCase()}-${Math.random()
        .toString(36)
        .slice(2, 6)
        .toUpperCase()}`,
    version,
    submittedAt: timestamp,
    currency: currency.code,
    answers: { ...answers },
    skipped: [...skipped],
  }
}
