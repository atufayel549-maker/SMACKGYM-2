'use client'

import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  MessageSquare,
} from 'lucide-react'
import { DiscoveryCompletionCard } from '@/components/discovery/DiscoveryCompletionCard'
import { StepProgress } from '@/components/assessment/StepProgress'
import { TextAreaField } from '@/components/ui/FormControls'
import { Button, buttonClasses } from '@/components/ui/Button'
import { useDemo } from '@/context/DemoProvider'
import { DISCOVERY_QUESTIONS } from '@/lib/discovery'
import { cn } from '@/lib/cn'

interface DiscoveryQuestionnaireProps {
  compact?: boolean
  onBackAtStart: () => void
  backAtStartLabel?: string
}

export function DiscoveryQuestionnaire({
  compact = false,
  onBackAtStart,
  backAtStartLabel = 'Back',
}: DiscoveryQuestionnaireProps) {
  const {
    state,
    openDiscovery,
    setDiscoveryAnswer,
    skipDiscoveryQuestion,
    setDiscoveryStep,
    completeDiscovery,
    skipEntireDiscovery,
  } = useDemo()
  const [error, setError] = useState<string | null>(null)
  const discovery = state.discovery

  useEffect(() => {
    if (!discovery.started) {
      openDiscovery(false)
    }
  }, [discovery.started, openDiscovery])

  if (discovery.completed || discovery.currentStep >= DISCOVERY_QUESTIONS.length) {
    return <DiscoveryCompletionCard compact={compact} />
  }

  if (!discovery.started) {
    return null
  }

  const step = Math.min(
    Math.max(discovery.currentStep, 0),
    DISCOVERY_QUESTIONS.length - 1,
  )
  const question = DISCOVERY_QUESTIONS[step]
  const selected = discovery.answers[question.key]
  const wasSkipped = discovery.skipped.includes(question.key)
  const isLast = step === DISCOVERY_QUESTIONS.length - 1
  const optionalText = question.optionalText

  const goBack = () => {
    setError(null)
    if (step === 0) {
      onBackAtStart()
      return
    }
    setDiscoveryStep(step - 1)
  }

  const continueForward = () => {
    setError(null)
    if (!selected && !wasSkipped) {
      setError(
        'Choose one option to continue, or select Skip to leave this question unanswered.',
      )
      return
    }
    if (isLast) {
      completeDiscovery(selected ? undefined : question.key)
      return
    }
    setDiscoveryStep(step + 1)
  }

  const skipCurrent = () => {
    setError(null)
    if (isLast) {
      completeDiscovery(question.key)
      return
    }
    skipDiscoveryQuestion(question.key)
    setDiscoveryStep(step + 1)
  }

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-muted">
          <MessageSquare size={14} className="text-lime" aria-hidden="true" />
          Training Profile · answer all five to unlock
        </div>
        <button
          type="button"
          onClick={() => {
            setError(null)
            skipEntireDiscovery()
          }}
          className="text-xs font-semibold text-muted underline decoration-line underline-offset-4 transition hover:text-lime"
        >
          Skip all 5 questions
        </button>
      </div>

      <div className="overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-card">
        <div
          className={cn(
            'border-b border-line bg-[#151818]',
            compact ? 'p-4 sm:p-5' : 'p-5 sm:p-7',
          )}
        >
          <StepProgress
            currentStep={step + 1}
            totalSteps={DISCOVERY_QUESTIONS.length}
            label={`Question ${step + 1} of ${DISCOVERY_QUESTIONS.length}`}
          />
        </div>

        <div className={compact ? 'p-5 sm:p-7' : 'p-5 sm:p-8 lg:p-9'}>
          <div key={question.key} className="animate-fade-up">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-lime px-3 py-1 font-display text-sm leading-none text-ink">
                Q{question.number}
              </span>
              <span className="text-[0.65rem] font-bold uppercase tracking-[0.17em] text-muted">
                Training Profile
              </span>
            </div>

            <h2
              id={`discovery-question-${question.number}`}
              className={cn(
                'mt-5 font-semibold leading-tight tracking-[-0.02em] text-white',
                compact ? 'text-2xl sm:text-3xl' : 'text-2xl sm:text-3xl lg:text-4xl',
              )}
            >
              {question.title}
            </h2>

            {question.helper ? (
              <p className="mt-4 text-sm leading-6 text-muted">
                {question.helper}
              </p>
            ) : null}

            {question.note ? (
              <p className="mt-5 rounded-xl border border-lime/20 bg-lime/[0.05] px-4 py-3 text-xs leading-5 text-[#D7DDDA]">
                {question.note}
              </p>
            ) : null}

            <div
              role="radiogroup"
              aria-labelledby={`discovery-question-${question.number}`}
              className="mt-7 grid gap-3 sm:grid-cols-2"
            >
              {question.options.map((option) => {
                const isSelected = selected === option.value
                return (
                  <label
                    key={option.value}
                    className={cn(
                      'group flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-4 text-sm font-medium transition focus-within:ring-2 focus-within:ring-lime/60',
                      isSelected
                        ? 'border-lime bg-lime/10 text-white shadow-glow'
                        : 'border-line bg-ink text-[#D7DDDA] hover:border-muted/70 hover:bg-[#151818]',
                    )}
                  >
                    <input
                      type="radio"
                      name={`discovery-${question.key}`}
                      value={option.value}
                      checked={isSelected}
                      onChange={() => {
                        setError(null)
                        setDiscoveryAnswer(question.key, option.value)
                      }}
                      className="sr-only"
                    />
                    <span
                      className={cn(
                        'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition',
                        isSelected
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

            {optionalText ? (
              <div className="mt-7">
                <TextAreaField
                  id={`discovery-${question.key}-details`}
                  label={optionalText.label}
                  value={discovery.answers[optionalText.key] ?? ''}
                  onChange={(value) =>
                    setDiscoveryAnswer(optionalText.key, value)
                  }
                  placeholder={optionalText.placeholder}
                  rows={compact ? 3 : 4}
                />
              </div>
            ) : null}
          </div>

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
              {step === 0 ? backAtStartLabel : 'Back'}
            </button>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={skipCurrent}
                className={buttonClasses('ghost')}
              >
                Skip
              </button>
              <Button onClick={continueForward}>
                Continue
                <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-5 text-center text-xs leading-5 text-muted/70">
        You can skip questions, but all five need an answer to unlock 30 days.
        Written details are optional. Your answers also help SMACKGYM improve its product. Pricing choices
        never determine eligibility, and positive feedback is never required to
        unlock 30 days.
      </p>
    </div>
  )
}
