'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Lock,
  ShieldCheck,
  Target,
} from 'lucide-react'
import { StepProgress } from '@/components/assessment/StepProgress'
import { Button, buttonClasses } from '@/components/ui/Button'
import { useDemo } from '@/context/DemoProvider'
import {
  CONTEXT_QUESTIONS,
  DIMENSIONS,
  SCORED_QUESTIONS,
  SCORE_OPTIONS,
  type ContextQuestionId,
  type ScoreValue,
} from '@/lib/assessment'
import { cn } from '@/lib/cn'

const TOTAL_STEPS = CONTEXT_QUESTIONS.length + SCORED_QUESTIONS.length

export function AssessmentWizard() {
  const router = useRouter()
  const {
    state,
    setContextAnswer,
    setScoredAnswer,
    setAssessmentStep,
    markAssessmentComplete,
  } = useDemo()
  const [error, setError] = useState<string | null>(null)

  const step = Math.min(
    Math.max(state.assessment.step, 0),
    TOTAL_STEPS - 1,
  )
  const isContext = step < CONTEXT_QUESTIONS.length
  const contextQuestion = isContext ? CONTEXT_QUESTIONS[step] : null
  const scoredIndex = step - CONTEXT_QUESTIONS.length
  const scoredQuestion = !isContext ? SCORED_QUESTIONS[scoredIndex] : null
  const dimension = scoredQuestion
    ? DIMENSIONS.find((item) => item.id === scoredQuestion.dimension)
    : null

  const contextValue = contextQuestion
    ? state.assessment.answers[contextQuestion.id]
    : null
  const scoreValue = scoredQuestion
    ? state.assessment.answers.scored[scoredQuestion.id]
    : undefined
  const ageBlocked =
    contextQuestion?.id === 'age18' &&
    contextValue !== null &&
    contextValue !== 'Yes'
  const isLastStep = step === TOTAL_STEPS - 1

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [step])

  const goBack = () => {
    setError(null)
    if (step === 0) {
      router.push('/')
      return
    }
    setAssessmentStep(step - 1)
  }

  const finishAndShowResults = () => {
    markAssessmentComplete()
    router.push('/assessment/results')
  }

  const continueForward = () => {
    setError(null)

    if (isContext && contextQuestion) {
      if (!contextValue) {
        setError('Choose one option before continuing.')
        return
      }
      if (ageBlocked) {
        setError(
          'This assessment currently proceeds only for confirmed adults aged 18 or older.',
        )
        return
      }
      setAssessmentStep(step + 1)
      return
    }

    if (!scoredQuestion) {
      return
    }

    if (scoreValue === undefined) {
      setError(
        'Choose one option before continuing, or use “Skip this question” to leave it unanswered.',
      )
      return
    }

    if (isLastStep) {
      finishAndShowResults()
      return
    }

    setAssessmentStep(step + 1)
  }

  const skipScoredQuestion = () => {
    if (!scoredQuestion) {
      return
    }
    setError(null)
    setScoredAnswer(scoredQuestion.id, 'na')
    if (isLastStep) {
      finishAndShowResults()
    } else {
      setAssessmentStep(step + 1)
    }
  }

  return (
    <section className="relative overflow-hidden py-10 sm:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-lime/[0.045] blur-3xl"
      />
      <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-muted transition hover:text-white"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            Exit assessment
          </Link>
          <div className="flex flex-wrap items-center gap-2 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-muted">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5">
              <ShieldCheck size={12} className="text-lime" aria-hidden="true" />
              Demo only
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5">
              <Lock size={12} className="text-lime" aria-hidden="true" />
              No email required
            </span>
          </div>
        </div>

        <div className="overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-card">
          <div className="border-b border-line bg-[#151818] p-5 sm:p-7">
            <StepProgress
              currentStep={step + 1}
              totalSteps={TOTAL_STEPS}
              label={
                isContext
                  ? `Context question ${step + 1} of ${CONTEXT_QUESTIONS.length}`
                  : `Habits question ${scoredIndex + 1} of ${SCORED_QUESTIONS.length}`
              }
            />
          </div>

          <div className="p-5 sm:p-8 lg:p-10">
            {isContext && contextQuestion ? (
              <div key={contextQuestion.id} className="animate-fade-up">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-lime px-3 py-1 font-display text-sm leading-none text-ink">
                    {contextQuestion.number}
                  </span>
                  <span className="text-[0.65rem] font-bold uppercase tracking-[0.17em] text-muted">
                    Training context
                  </span>
                  <span className="text-[0.65rem] text-muted/60">
                    Does not affect your score
                  </span>
                </div>

                <h2
                  id={`question-${contextQuestion.id}`}
                  className="display-title mt-5 text-4xl text-white sm:text-5xl"
                >
                  {contextQuestion.title}
                </h2>
                {contextQuestion.helper ? (
                  <p className="mt-4 max-w-2xl text-sm leading-6 text-muted">
                    {contextQuestion.helper}
                  </p>
                ) : null}

                <div
                  role="radiogroup"
                  aria-labelledby={`question-${contextQuestion.id}`}
                  className={cn(
                    'mt-8 grid gap-3',
                    contextQuestion.options.length > 6
                      ? 'grid-cols-2 sm:grid-cols-4'
                      : contextQuestion.options.length === 3
                        ? 'grid-cols-1 sm:grid-cols-3'
                        : 'grid-cols-1 sm:grid-cols-2',
                  )}
                >
                  {contextQuestion.options.map((option) => {
                    const selected = contextValue === option.value
                    return (
                      <label
                        key={option.value}
                        className={cn(
                          'group relative flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-4 text-sm font-medium transition focus-within:ring-2 focus-within:ring-lime/60',
                          selected
                            ? 'border-lime bg-lime/10 text-white shadow-glow'
                            : 'border-line bg-ink text-[#D7DDDA] hover:border-muted/70 hover:bg-[#151818]',
                        )}
                      >
                        <input
                          type="radio"
                          name={`context-${contextQuestion.id}`}
                          value={option.value}
                          checked={selected}
                          onChange={() => {
                            setError(null)
                            setContextAnswer(
                              contextQuestion.id as ContextQuestionId,
                              option.value,
                            )
                          }}
                          className="sr-only"
                        />
                        <span
                          className={cn(
                            'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition',
                            selected
                              ? 'border-lime bg-lime text-ink'
                              : 'border-line bg-surface text-transparent group-hover:border-muted',
                          )}
                        >
                          <Check size={12} strokeWidth={3} aria-hidden="true" />
                        </span>
                        <span>{option.label}</span>
                      </label>
                    )
                  })}
                </div>

                {ageBlocked ? (
                  <div
                    role="status"
                    className="mt-6 rounded-2xl border border-lime/25 bg-lime/[0.06] p-4 sm:p-5"
                  >
                    <p className="text-sm font-semibold text-white">
                      The personal assessment and adult pilot are currently
                      available to adults aged 18 or older.
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      You can keep browsing the public website. If you are 18 or
                      older, change your answer above to continue.
                    </p>
                  </div>
                ) : null}
              </div>
            ) : null}

            {!isContext && scoredQuestion ? (
              <div key={scoredQuestion.id} className="animate-fade-up">
                {scoredIndex === 0 ? (
                  <div className="mb-7 flex items-start gap-3 rounded-2xl border border-lime/25 bg-lime/[0.06] p-4 sm:p-5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-lime text-ink">
                      <Target size={18} strokeWidth={2.4} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Thinking about the past four weeks, how often have you
                        done the following?
                      </p>
                      <p className="mt-1.5 text-xs leading-5 text-muted">
                        Answer based on what has actually happened, not what you
                        intend to do.
                      </p>
                    </div>
                  </div>
                ) : null}

                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-lime px-3 py-1 font-display text-sm leading-none text-ink">
                    {scoredQuestion.number}
                  </span>
                  <span className="text-[0.65rem] font-bold uppercase tracking-[0.17em] text-muted">
                    {dimension?.label}
                  </span>
                  <span className="text-[0.65rem] text-muted/60">
                    {scoredIndex + 1} of {SCORED_QUESTIONS.length}
                  </span>
                </div>

                <h2
                  id={`question-${scoredQuestion.id}`}
                  className="mt-5 max-w-3xl text-2xl font-semibold leading-tight tracking-[-0.02em] text-white sm:text-4xl"
                >
                  {scoredQuestion.prompt}
                </h2>

                <div
                  role="radiogroup"
                  aria-labelledby={`question-${scoredQuestion.id}`}
                  className="mt-8 grid gap-3 sm:grid-cols-2"
                >
                  {SCORE_OPTIONS.map((option, index) => {
                    const selected = scoreValue === option.value
                    return (
                      <label
                        key={String(option.value)}
                        className={cn(
                          'group relative flex cursor-pointer items-center justify-between gap-4 rounded-xl border px-4 py-4 transition focus-within:ring-2 focus-within:ring-lime/60',
                          index === SCORE_OPTIONS.length - 1 && 'sm:col-span-2',
                          selected
                            ? 'border-lime bg-lime/10 text-white shadow-glow'
                            : 'border-line bg-ink text-[#D7DDDA] hover:border-muted/70 hover:bg-[#151818]',
                        )}
                      >
                        <input
                          type="radio"
                          name={`scored-${scoredQuestion.id}`}
                          value={String(option.value)}
                          checked={selected}
                          onChange={() => {
                            setError(null)
                            setScoredAnswer(
                              scoredQuestion.id,
                              option.value as ScoreValue,
                            )
                          }}
                          className="sr-only"
                        />
                        <span className="flex items-center gap-3">
                          <span
                            className={cn(
                              'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition',
                              selected
                                ? 'border-lime bg-lime text-ink'
                                : 'border-line bg-surface text-transparent group-hover:border-muted',
                            )}
                          >
                            <Check size={12} strokeWidth={3} aria-hidden="true" />
                          </span>
                          <span className="text-sm font-semibold sm:text-base">
                            {option.label}
                          </span>
                        </span>
                        <span
                          className={cn(
                            'shrink-0 text-[0.65rem] font-bold uppercase tracking-[0.1em]',
                            selected ? 'text-lime' : 'text-muted/70',
                          )}
                        >
                          {option.helper}
                        </span>
                      </label>
                    )
                  })}
                </div>
              </div>
            ) : null}

            {error ? (
              <p
                role="alert"
                className="mt-6 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-200"
              >
                {error}
              </p>
            ) : null}

            <div className="mt-8 flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={goBack}
                className={buttonClasses('secondary')}
              >
                <ArrowLeft size={16} strokeWidth={2.6} aria-hidden="true" />
                {step === 0 ? 'Back to home' : 'Back'}
              </button>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                {!isContext ? (
                  <button
                    type="button"
                    onClick={skipScoredQuestion}
                    className={buttonClasses('ghost')}
                  >
                    Skip this question
                  </button>
                ) : null}
                <Button
                  onClick={continueForward}
                  disabled={Boolean(ageBlocked)}
                >
                  {isLastStep
                    ? 'View my Performance Report'
                    : isContext && step === CONTEXT_QUESTIONS.length - 1
                      ? 'Start habits questions'
                      : 'Continue'}
                  <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-6 text-center text-xs leading-5 text-muted/70">
          This self-reported training habits assessment is not a scientifically
          validated measurement of athletic ability, medical condition or injury
          risk. Missing answers are never scored as zero.
        </p>
      </div>
    </section>
  )
}
