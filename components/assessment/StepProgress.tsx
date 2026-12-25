interface StepProgressProps {
  currentStep: number
  totalSteps: number
  label: string
}

export function StepProgress({
  currentStep,
  totalSteps,
  label,
}: StepProgressProps) {
  const safeCurrent = Math.min(Math.max(currentStep, 1), totalSteps)
  const percentage = Math.round((safeCurrent / totalSteps) * 100)

  return (
    <div>
      <div className="mb-2.5 flex items-center justify-between gap-4 text-[0.65rem] font-bold uppercase tracking-[0.16em]">
        <span className="text-lime">{label}</span>
        <span className="text-muted">
          {safeCurrent} / {totalSteps}
        </span>
      </div>
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percentage}
        aria-label={label}
        className="h-1.5 overflow-hidden rounded-full bg-line"
      >
        <div
          className="h-full rounded-full bg-lime transition-[width] duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}
