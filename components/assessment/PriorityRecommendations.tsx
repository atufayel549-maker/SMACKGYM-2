import { Check } from 'lucide-react'
import {
  DIMENSION_RECOMMENDATIONS,
  formatDimensionScore,
  type DimensionResult,
} from '@/lib/assessment'

interface PriorityRecommendationsProps {
  priorities: DimensionResult[]
}

export function PriorityRecommendations({
  priorities,
}: PriorityRecommendationsProps) {
  if (priorities.length === 0) {
    return null
  }

  return (
    <section>
      <div className="max-w-2xl">
        <p className="eyebrow">Your priorities</p>
        <h2 className="display-title mt-4 text-4xl text-white sm:text-5xl">
          Start with the areas
          <br />
          <span className="text-lime">that need you most.</span>
        </h2>
        <p className="mt-5 text-sm leading-6 text-muted sm:text-base">
          These recommendations are based on the lowest available dimension
          scores in this assessment. Pick one or two actions and repeat them
          before changing everything at once.
        </p>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {priorities.map((priority, index) => {
          const recommendation = DIMENSION_RECOMMENDATIONS[priority.id]
          return (
            <article
              key={priority.id}
              className="flex flex-col rounded-2xl border border-line bg-surface p-6 transition hover:border-lime/40"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="font-display text-4xl leading-none text-lime">
                  0{index + 1}
                </span>
                <div className="text-right">
                  <p className="text-[0.6rem] font-bold uppercase tracking-[0.14em] text-muted">
                    {priority.label}
                  </p>
                  <p className="mt-1 font-display text-2xl leading-none text-white">
                    {formatDimensionScore(priority.score)}
                    <span className="ml-1 text-xs text-muted">/100</span>
                  </p>
                </div>
              </div>

              <h3 className="mt-7 text-xl font-bold leading-tight text-white">
                {recommendation.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                {recommendation.summary}
              </p>

              <ul className="mt-5 space-y-3 border-t border-line pt-5">
                {recommendation.actions.map((action) => (
                  <li
                    key={action}
                    className="flex items-start gap-2.5 text-sm leading-6 text-[#D7DDDA]"
                  >
                    <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-lime/10 text-lime">
                      <Check size={10} strokeWidth={3} aria-hidden="true" />
                    </span>
                    {action}
                  </li>
                ))}
              </ul>
            </article>
          )
        })}
      </div>
    </section>
  )
}
