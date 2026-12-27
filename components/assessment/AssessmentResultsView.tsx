'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  LineChart,
  RotateCcw,
  ShieldCheck,
  Target,
} from 'lucide-react'
import { DimensionBreakdown } from '@/components/assessment/DimensionBreakdown'
import { CombinedRewardCard } from '@/components/experience/CombinedRewardCard'
import { PriorityRecommendations } from '@/components/assessment/PriorityRecommendations'
import { ScoreRing } from '@/components/assessment/ScoreRing'
import { ButtonLink } from '@/components/ui/Button'
import { useDemo } from '@/context/DemoProvider'
import {
  SCORED_QUESTIONS,
  getAnswerOptionLabel,
  scoreAssessment,
} from '@/lib/assessment'
import { cn } from '@/lib/cn'
import { hasCompletedDiscovery } from '@/lib/discovery'

const SCORE_BANDS = [
  { range: '0–19', label: 'Starting foundations' },
  { range: '20–39', label: 'Building habits' },
  { range: '40–59', label: 'Developing consistency' },
  { range: '60–79', label: 'Established habits' },
  { range: '80–100', label: 'Strong reported habits' },
]

export function AssessmentResultsView() {
  const router = useRouter()
  const { state, prepareAssessmentRetake, setAssessmentStep } = useDemo()
  const answers = state.assessment.answers
  const result = scoreAssessment(answers)
  const profileComplete = Boolean(state.assessment.completedAt) && hasCompletedDiscovery(state.discovery)
  const verifiedWaitlist = state.waitlist?.verificationStatus === 'verified'
  const claimHref = verifiedWaitlist
    ? '/welcome'
    : state.waitlist
      ? '/verify'
      : '/early-access'
  const hasAnyScored = Object.values(answers.scored).some(
    (value) => typeof value === 'number',
  )
  const canViewResults = answers.age18 === 'Yes' && hasAnyScored

  const retake = () => {
    prepareAssessmentRetake()
    router.push('/assessment')
  }

  if (!canViewResults) {
    return (
      <section className="relative overflow-hidden py-20 sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/[0.06] blur-3xl"
        />
        <div className="relative mx-auto max-w-2xl px-5 text-center sm:px-8">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-lime/30 bg-lime/10 text-lime">
            <Target size={28} aria-hidden="true" />
          </div>
          <p className="eyebrow mt-7">Personal Performance Score</p>
          <h1 className="display-title mt-5 text-5xl text-white sm:text-6xl">
            No score yet.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-muted">
            Complete the free assessment and your score will appear here
            immediately. You do not need an account or an email address to see
            your results.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/assessment">
              Start free assessment
              <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/customer-discovery" variant="secondary">
              Build my Training Profile
            </ButtonLink>
          </div>
          <p className="mt-5 text-xs leading-5 text-muted/70">
            The assessment is for adults aged 18 and over.
          </p>
        </div>
      </section>
    )
  }

  const missingAnswerCount = SCORED_QUESTIONS.filter(
    (question) => typeof answers.scored[question.id] !== 'number',
  ).length
  const limitedDimensions = result.dimensions.filter(
    (dimension) => dimension.status === 'limited',
  )
  const availableDimensions = result.dimensions.filter(
    (dimension) => dimension.score !== null,
  )
  const priorityIds = result.priorities.map((priority) => priority.id)

  const profileRows = [
    {
      label: 'Age eligibility',
      value: answers.age18 ? `${answers.age18} — adult assessment` : 'Not provided',
    },
    {
      label: 'Primary sport',
      value:
        getAnswerOptionLabel('sport', answers.sport) ?? 'Not provided',
    },
    {
      label: 'Training level',
      value:
        getAnswerOptionLabel('trainingLevel', answers.trainingLevel) ??
        'Not provided',
    },
    {
      label: 'Main goal',
      value: getAnswerOptionLabel('goal', answers.goal) ?? 'Not provided',
    },
    {
      label: 'Training frequency',
      value:
        getAnswerOptionLabel('trainingDays', answers.trainingDays) ??
        'Not provided',
    },
    {
      label: 'Training environment',
      value:
        getAnswerOptionLabel(
          'trainingEnvironment',
          answers.trainingEnvironment,
        ) ?? 'Not provided',
    },
  ]

  const completeMissingQuestions = () => {
    const incompleteDimension = result.dimensions.find(
      (dimension) => dimension.status !== 'complete',
    )
    if (!incompleteDimension) {
      return
    }

    const missingQuestionId = incompleteDimension.questionIds.find(
      (questionId) => typeof answers.scored[questionId] !== 'number',
    )
    if (!missingQuestionId) {
      return
    }

    const questionIndex = SCORED_QUESTIONS.findIndex(
      (question) => question.id === missingQuestionId,
    )
    setAssessmentStep(6 + Math.max(questionIndex, 0))
    router.push('/assessment')
  }

  return (
    <section
      id="performance-report"
      className="relative scroll-mt-[72px] overflow-hidden py-8 sm:py-12 lg:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-16 h-[28rem] w-[28rem] rounded-full bg-lime/[0.05] blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-muted transition hover:text-white"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            Back to home
          </Link>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-muted">
            <ShieldCheck size={13} className="text-lime" aria-hidden="true" />
            Results visible without registration
          </span>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface p-6 shadow-card sm:p-9 lg:p-11">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-lime/[0.08] blur-3xl"
          />
          <div className="relative grid items-center gap-9 lg:grid-cols-[290px_1fr] lg:gap-12">
            <ScoreRing score={result.overall} />

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="eyebrow">Your Performance Score</p>
                <span className="rounded-full border border-line bg-ink px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-[0.12em] text-muted">
                  Self-reported habits
                </span>
              </div>
              <h1 className="display-title mt-4 text-4xl text-white sm:text-5xl lg:text-6xl">
                {result.interpretation.label}
              </h1>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-muted sm:text-base">
                {result.interpretation.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-ink px-3 py-2 text-xs text-[#D7DDDA]">
                  <CheckCircle2 size={14} className="text-lime" aria-hidden="true" />
                  {availableDimensions.length} of 6 areas available
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-ink px-3 py-2 text-xs text-[#D7DDDA]">
                  <LineChart size={14} className="text-lime" aria-hidden="true" />
                  {missingAnswerCount} unanswered{' '}
                  {missingAnswerCount === 1 ? 'item' : 'items'}
                </span>
              </div>

              {result.overall === null ? (
                <div className="mt-6 rounded-2xl border border-amber-300/25 bg-amber-300/[0.07] p-4 sm:p-5">
                  <p className="text-sm font-semibold text-white">
                    Your overall score needs one valid answer in every dimension.
                  </p>
                  <p className="mt-1.5 text-sm leading-6 text-muted">
                    Missing:{' '}
                    {result.missingDimensions
                      .map((dimension) => dimension.label)
                      .join(', ')}
                    . Your available dimension scores are still shown below, and
                    missing answers are not treated as zero.
                  </p>
                  <button
                    type="button"
                    onClick={completeMissingQuestions}
                    className="mt-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-lime transition hover:text-white"
                  >
                    Complete missing questions
                    <ArrowRight size={14} aria-hidden="true" />
                  </button>
                </div>
              ) : null}

              {result.overall !== null && limitedDimensions.length > 0 ? (
                <p className="mt-5 rounded-xl border border-amber-300/20 bg-amber-300/[0.06] px-4 py-3 text-xs leading-5 text-amber-100">
                  Limited information:{' '}
                  {limitedDimensions
                    .map((dimension) => dimension.label)
                    .join(', ')}
                  . These scores currently use one valid answer.
                </p>
              ) : null}

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ButtonLink
                  href={profileComplete ? claimHref : '/30-days'}
                >
                  {profileComplete
                    ? verifiedWaitlist
                      ? 'View my 30 days'
                      : 'Claim my 30 days'
                    : 'Build my Training Profile'}
                  <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
                </ButtonLink>
                <button
                  type="button"
                  onClick={retake}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line bg-ink px-6 py-3 text-xs font-extrabold uppercase tracking-[0.11em] text-white transition hover:border-lime hover:text-lime"
                >
                  <RotateCcw size={15} strokeWidth={2.6} aria-hidden="true" />
                  Retake assessment
                </button>
              </div>
            </div>
          </div>
        </div>

        {profileComplete ? (
          <div id="combined-reward" className="mt-6">
            <CombinedRewardCard />
          </div>
        ) : (
          <section className="mt-6 rounded-[1.75rem] border border-lime/25 bg-gradient-to-br from-lime/[0.1] via-surface to-surface p-6 sm:p-8">
            <div className="grid items-center gap-6 lg:grid-cols-[1fr_auto]">
              <div>
                <p className="eyebrow">Next step · Training Profile</p>
                <h2 className="display-title mt-3 text-4xl text-white sm:text-5xl">
                  Let&apos;s understand
                  <br />
                  your <span className="text-lime">training.</span>
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-6 text-muted sm:text-base">
                  Tell us about your training experience and help us build a
                  personal coach that works for you. Five short questions.
                  Complete both steps to unlock 30 days of free access.
                </p>
                <p className="mt-3 text-xs leading-5 text-muted/80">
                  Your answers also help SMACKGYM improve its product. Positive
                  feedback is never required, and pricing answers never affect
                  eligibility.
                </p>
              </div>
              <ButtonLink href="/30-days" className="w-full lg:w-auto">
                Complete my two steps
                <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
              </ButtonLink>
            </div>
          </section>
        )}

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <DimensionBreakdown
            dimensions={result.dimensions}
            priorityIds={priorityIds}
          />

          <div className="space-y-6">
            <section className="rounded-2xl border border-line bg-surface p-5 sm:p-7">
              <p className="eyebrow">How to read it</p>
              <h2 className="mt-3 text-xl font-bold text-white sm:text-2xl">
                Reported habit bands
              </h2>
              <div className="mt-5 space-y-2">
                {SCORE_BANDS.map((band) => {
                  const active = band.label === result.interpretation.label
                  return (
                    <div
                      key={band.label}
                      className={cn(
                        'flex items-center justify-between gap-4 rounded-xl border px-3.5 py-3 text-sm transition',
                        active
                          ? 'border-lime/45 bg-lime/10 text-white'
                          : 'border-line bg-ink text-muted',
                      )}
                    >
                      <span className="font-mono text-xs font-bold text-lime">
                        {band.range}
                      </span>
                      <span className="text-right text-xs font-medium sm:text-sm">
                        {band.label}
                      </span>
                    </div>
                  )
                })}
              </div>
            </section>

            <section className="rounded-2xl border border-line bg-surface p-5 sm:p-7">
              <p className="eyebrow">Your profile context</p>
              <h2 className="mt-3 text-xl font-bold text-white">
                Used for recommendations, not scoring.
              </h2>
              <dl className="mt-5 space-y-3.5">
                {profileRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-start justify-between gap-5 border-b border-line pb-3.5 text-sm last:border-0 last:pb-0"
                  >
                    <dt className="text-muted">{row.label}</dt>
                    <dd className="max-w-[58%] text-right font-medium text-white">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>
        </div>

        <div className="mt-14 sm:mt-20">
          <PriorityRecommendations priorities={result.priorities} />
        </div>

        <div className="mt-14 overflow-hidden rounded-[2rem] border border-lime/25 bg-gradient-to-br from-lime/[0.12] via-surface to-surface p-7 sm:mt-20 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="eyebrow">
                {profileComplete ? 'Your 30-day reward' : 'Turn insight into a plan'}
              </p>
              <h2 className="display-title mt-4 max-w-2xl text-4xl text-white sm:text-5xl">
                {profileComplete
                  ? 'Your next level starts now.'
                  : 'One short step to unlock your reward.'}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-6 text-muted sm:text-base">
                {profileComplete
                  ? 'Your Performance Report remains available without registration. Verify your email to save your future 30-day entitlement.'
                  : 'Complete your Training Profile to unlock 30 days of complimentary access when the app becomes available. Your report stays available without registration.'}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <ButtonLink
                href={profileComplete ? claimHref : '/30-days'}
              >
                {profileComplete
                  ? verifiedWaitlist
                    ? 'View my 30 days'
                    : 'Claim my 30 days'
                  : 'Build my Training Profile'}
                <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/founding-athletes" variant="secondary">
                Explore Founding Athletes
              </ButtonLink>
            </div>
          </div>
        </div>

        <p className="mx-auto mt-7 max-w-3xl text-center text-xs leading-5 text-muted/70">
          This self-reported training habits assessment is not a scientifically
          validated measurement of athletic ability, medical condition or injury
          risk. Dimension scores use valid answers only; unavailable scores are
          excluded from the overall weighted calculation until every dimension
          has at least one valid answer.
        </p>
      </div>
    </section>
  )
}
