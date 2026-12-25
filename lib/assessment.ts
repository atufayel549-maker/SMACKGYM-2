export type ScoreValue = 0 | 1 | 2 | 3 | 4 | 'na'

export type DimensionId =
  | 'structure'
  | 'consistency'
  | 'nutrition'
  | 'recovery'
  | 'preparation'
  | 'tracking'

export type ContextQuestionId =
  | 'age18'
  | 'sport'
  | 'trainingLevel'
  | 'goal'
  | 'trainingDays'
  | 'trainingEnvironment'

export interface AssessmentAnswers {
  age18: string | null
  sport: string | null
  trainingLevel: string | null
  goal: string | null
  trainingDays: string | null
  trainingEnvironment: string | null
  scored: Partial<Record<string, ScoreValue>>
}

export interface ChoiceOption {
  value: string
  label: string
}

export interface ContextQuestion {
  id: ContextQuestionId
  number: string
  title: string
  helper?: string
  options: ChoiceOption[]
}

export interface ScoreOption {
  value: ScoreValue
  label: string
  points: number | null
  helper: string
}

export interface ScoredQuestion {
  id: string
  number: string
  dimension: DimensionId
  prompt: string
}

export interface DimensionDefinition {
  id: DimensionId
  label: string
  shortLabel: string
  weight: number
  questionIds: [string, string]
}

export interface DimensionResult extends DimensionDefinition {
  score: number | null
  status: 'complete' | 'limited' | 'missing'
  answeredCount: number
}

export interface AssessmentResult {
  overall: number | null
  interpretation: {
    label: string
    description: string
  }
  dimensions: DimensionResult[]
  priorities: DimensionResult[]
  hasCompleteOverall: boolean
  missingDimensions: DimensionResult[]
}

export interface DimensionRecommendation {
  title: string
  summary: string
  actions: string[]
}

export const SPORT_OPTIONS: ChoiceOption[] = [
  { value: 'General fitness', label: 'General fitness' },
  { value: 'Football', label: 'Football' },
  { value: 'Cricket', label: 'Cricket' },
  { value: 'Boxing', label: 'Boxing' },
  { value: 'Running', label: 'Running' },
  { value: 'Basketball', label: 'Basketball' },
  { value: 'Badminton', label: 'Badminton' },
  { value: 'Rugby', label: 'Rugby' },
  { value: 'Tennis', label: 'Tennis' },
  { value: 'Other', label: 'Other' },
]

const AGE_OPTIONS: ChoiceOption[] = [
  { value: 'Yes', label: 'Yes' },
  { value: 'No', label: 'No' },
  { value: 'Prefer not to say', label: 'Prefer not to say' },
]

export const TRAINING_LEVEL_OPTIONS: ChoiceOption[] = [
  { value: 'Beginner', label: 'Beginner' },
  { value: 'Recreational', label: 'Recreational' },
  { value: 'Competitive', label: 'Competitive' },
  { value: 'Semi-professional', label: 'Semi-professional' },
  { value: 'Professional', label: 'Professional' },
  { value: 'Coach or personal trainer', label: 'Coach or personal trainer' },
]

export const GOAL_OPTIONS: ChoiceOption[] = [
  { value: 'Improve general fitness', label: 'Improve general fitness' },
  { value: 'Build strength', label: 'Build strength' },
  { value: 'Build muscle', label: 'Build muscle' },
  { value: 'Improve speed and agility', label: 'Improve speed and agility' },
  { value: 'Improve endurance', label: 'Improve endurance' },
  {
    value: 'Improve sport-specific performance',
    label: 'Improve sport-specific performance',
  },
  { value: 'Improve mobility', label: 'Improve mobility' },
  { value: 'Manage body weight', label: 'Manage body weight' },
  { value: 'Improve recovery', label: 'Improve recovery' },
]

export const TRAINING_DAYS_OPTIONS: ChoiceOption[] = Array.from(
  { length: 8 },
  (_, days) => ({
    value: String(days),
    label: days === 0 ? '0 days' : days === 1 ? '1 day' : `${days} days`,
  }),
)

const ENVIRONMENT_OPTIONS: ChoiceOption[] = [
  { value: 'Home', label: 'Home' },
  { value: 'Gym', label: 'Gym' },
  { value: 'Sports club', label: 'Sports club' },
  { value: 'Outdoors', label: 'Outdoors' },
  { value: 'Combination of environments', label: 'Combination of environments' },
]

export const CONTEXT_QUESTIONS: ContextQuestion[] = [
  {
    id: 'age18',
    number: 'A01',
    title: 'Are you aged 18 or older?',
    helper:
      'The initial demo and adult pilot are designed for adults aged 18 and over.',
    options: AGE_OPTIONS,
  },
  {
    id: 'sport',
    number: 'A02',
    title: 'What is your primary sport or activity?',
    options: SPORT_OPTIONS,
  },
  {
    id: 'trainingLevel',
    number: 'A03',
    title: 'What is your current training level?',
    options: TRAINING_LEVEL_OPTIONS,
  },
  {
    id: 'goal',
    number: 'A04',
    title: 'What is your main performance goal?',
    options: GOAL_OPTIONS,
  },
  {
    id: 'trainingDays',
    number: 'A05',
    title: 'How many days per week do you currently train?',
    options: TRAINING_DAYS_OPTIONS,
  },
  {
    id: 'trainingEnvironment',
    number: 'A06',
    title: 'Where do you usually train?',
    options: ENVIRONMENT_OPTIONS,
  },
]

export const SCORE_OPTIONS: ScoreOption[] = [
  { value: 0, label: 'Never', points: 0, helper: '0 points' },
  { value: 1, label: 'Rarely', points: 1, helper: '1 point' },
  { value: 2, label: 'Sometimes', points: 2, helper: '2 points' },
  { value: 3, label: 'Usually', points: 3, helper: '3 points' },
  { value: 4, label: 'Consistently', points: 4, helper: '4 points' },
  {
    value: 'na',
    label: 'Not sure / Not applicable',
    points: null,
    helper: 'Missing value',
  },
]

export const SCORED_QUESTIONS: ScoredQuestion[] = [
  {
    id: 'B01',
    number: 'B01',
    dimension: 'structure',
    prompt: 'Followed a structured training plan.',
  },
  {
    id: 'B02',
    number: 'B02',
    dimension: 'structure',
    prompt: 'Adapted your training to your individual goals.',
  },
  {
    id: 'B03',
    number: 'B03',
    dimension: 'consistency',
    prompt: 'Completed your planned training sessions.',
  },
  {
    id: 'B04',
    number: 'B04',
    dimension: 'consistency',
    prompt: 'Kept your training workload manageable.',
  },
  {
    id: 'B05',
    number: 'B05',
    dimension: 'nutrition',
    prompt: 'Eaten enough to support your training demands.',
  },
  {
    id: 'B06',
    number: 'B06',
    dimension: 'nutrition',
    prompt: 'Maintained adequate hydration.',
  },
  {
    id: 'B07',
    number: 'B07',
    dimension: 'recovery',
    prompt: 'Obtained sufficient sleep to support your training.',
  },
  {
    id: 'B08',
    number: 'B08',
    dimension: 'recovery',
    prompt: 'Adjusted your training when experiencing unusual fatigue.',
  },
  {
    id: 'B09',
    number: 'B09',
    dimension: 'preparation',
    prompt: 'Prepared appropriately before training.',
  },
  {
    id: 'B10',
    number: 'B10',
    dimension: 'preparation',
    prompt: 'Trained at a level appropriate for your current ability.',
  },
  {
    id: 'B11',
    number: 'B11',
    dimension: 'tracking',
    prompt: 'Recorded your training progress.',
  },
  {
    id: 'B12',
    number: 'B12',
    dimension: 'tracking',
    prompt: 'Reviewed your progress and adjusted your training accordingly.',
  },
]

export const DIMENSIONS: DimensionDefinition[] = [
  {
    id: 'structure',
    label: 'Training structure',
    shortLabel: 'Structure',
    weight: 0.2,
    questionIds: ['B01', 'B02'],
  },
  {
    id: 'consistency',
    label: 'Training consistency',
    shortLabel: 'Consistency',
    weight: 0.2,
    questionIds: ['B03', 'B04'],
  },
  {
    id: 'nutrition',
    label: 'Nutrition',
    shortLabel: 'Nutrition',
    weight: 0.15,
    questionIds: ['B05', 'B06'],
  },
  {
    id: 'recovery',
    label: 'Recovery',
    shortLabel: 'Recovery',
    weight: 0.2,
    questionIds: ['B07', 'B08'],
  },
  {
    id: 'preparation',
    label: 'Movement preparation',
    shortLabel: 'Preparation',
    weight: 0.15,
    questionIds: ['B09', 'B10'],
  },
  {
    id: 'tracking',
    label: 'Progress tracking',
    shortLabel: 'Tracking',
    weight: 0.1,
    questionIds: ['B11', 'B12'],
  },
]

export const DIMENSION_RECOMMENDATIONS: Record<
  DimensionId,
  DimensionRecommendation
> = {
  structure: {
    title: 'Give each week a clear plan',
    summary:
      'A simple plan tied to your sport and goal removes the daily guesswork.',
    actions: [
      'Write down the purpose of each session before the week starts.',
      'Choose one priority quality per session, such as speed, strength or endurance.',
      'Review whether the plan still fits your goal before adding more work.',
    ],
  },
  consistency: {
    title: 'Make consistency easier to repeat',
    summary:
      'Reliable progress usually comes from a workload you can recover from and repeat.',
    actions: [
      'Schedule the minimum viable version of each planned session.',
      'Track completion rather than judging a session only by how hard it felt.',
      'Reduce volume before intensity when your week becomes overloaded.',
    ],
  },
  nutrition: {
    title: 'Build a repeatable fuelling routine',
    summary:
      'Nutrition supports the work you are asking your body to adapt to.',
    actions: [
      'Anchor meals around training times so energy is available when needed.',
      'Keep water visible and pair hydration with a consistent daily cue.',
      'Use simple, repeatable meals on your busiest training days.',
    ],
  },
  recovery: {
    title: 'Treat recovery as part of the programme',
    summary:
      'Sleep and fatigue management help you absorb training instead of accumulating strain.',
    actions: [
      'Set a realistic wind-down alarm rather than only a wake-up alarm.',
      'Define one clear signal that tells you to reduce a session.',
      'Protect one low-demand evening after your hardest training day.',
    ],
  },
  preparation: {
    title: 'Start every session with intent',
    summary:
      'Good preparation connects today’s session to your current ability and demands.',
    actions: [
      'Use a short raise, mobilise and activate sequence before main work.',
      'Match session difficulty to your recent training load and recovery.',
      'Progress one variable at a time instead of changing everything at once.',
    ],
  },
  tracking: {
    title: 'Capture enough to make better decisions',
    summary:
      'A few consistent notes are more useful than an occasional perfect log.',
    actions: [
      'Record one performance marker and one effort note after each key session.',
      'Review the week every seven days for patterns, not just single results.',
      'Change one training variable based on what the review shows.',
    ],
  },
}

export function createEmptyAssessmentAnswers(): AssessmentAnswers {
  return {
    age18: null,
    sport: null,
    trainingLevel: null,
    goal: null,
    trainingDays: null,
    trainingEnvironment: null,
    scored: {},
  }
}

export function interpretScore(score: number | null): {
  label: string
  description: string
} {
  if (score === null) {
    return {
      label: 'Score incomplete',
      description:
        'Complete at least one answer in every dimension to unlock your overall score.',
    }
  }

  if (score <= 19) {
    return {
      label: 'Starting foundations',
      description:
        'Your current habits have plenty of room to grow. Start with one repeatable routine and build from there.',
    }
  }

  if (score <= 39) {
    return {
      label: 'Building habits',
      description:
        'You have useful foundations in place. Consistent routines in a few key areas can create a meaningful shift.',
    }
  }

  if (score <= 59) {
    return {
      label: 'Developing consistency',
      description:
        'You are doing several things well. Tightening the weakest areas should make your training more reliable.',
    }
  }

  if (score <= 79) {
    return {
      label: 'Established habits',
      description:
        'Your reported habits are strong. The next gain comes from refining the details and keeping the system sustainable.',
    }
  }

  return {
    label: 'Strong reported habits',
    description:
      'Your routines look highly consistent on paper. Protect recovery and keep reviewing your progress as demands change.',
  }
}

export function scoreAssessment(answers: AssessmentAnswers): AssessmentResult {
  const dimensions: DimensionResult[] = DIMENSIONS.map((dimension) => {
    const validAnswers = dimension.questionIds
      .map((questionId) => answers.scored[questionId])
      .filter((value): value is 0 | 1 | 2 | 3 | 4 => typeof value === 'number')

    if (validAnswers.length === 0) {
      return {
        ...dimension,
        score: null,
        status: 'missing',
        answeredCount: 0,
      }
    }

    const average =
      validAnswers.reduce<number>((sum, current) => sum + current, 0) /
      validAnswers.length

    return {
      ...dimension,
      score: average * 25,
      status: validAnswers.length === 1 ? 'limited' : 'complete',
      answeredCount: validAnswers.length,
    }
  })

  const missingDimensions = dimensions.filter(
    (dimension) => dimension.status === 'missing',
  )
  const hasCompleteOverall = missingDimensions.length === 0

  const weightedTotal = dimensions.reduce((sum, dimension) => {
    if (dimension.score === null) {
      return sum
    }
    return sum + dimension.score * dimension.weight
  }, 0)

  const overall = hasCompleteOverall ? Math.round(weightedTotal) : null
  const priorities = dimensions
    .filter(
      (dimension): dimension is DimensionResult & { score: number } =>
        dimension.score !== null,
    )
    .sort((first, second) => {
      if (first.score !== second.score) {
        return first.score - second.score
      }
      return second.weight - first.weight
    })
    .slice(0, 3)

  return {
    overall,
    interpretation: interpretScore(overall),
    dimensions,
    priorities,
    hasCompleteOverall,
    missingDimensions,
  }
}

export function formatDimensionScore(score: number | null): string {
  if (score === null) {
    return '—'
  }
  return Number.isInteger(score) ? String(score) : score.toFixed(1)
}

export function getAnswerOptionLabel(
  questionId: ContextQuestionId,
  value: string | null,
): string | null {
  if (value === null) {
    return null
  }
  return (
    CONTEXT_QUESTIONS.find((question) => question.id === questionId)?.options.find(
      (option) => option.value === value,
    )?.label ?? null
  )
}
