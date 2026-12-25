import {
  formatDimensionScore,
  type DimensionId,
  type DimensionResult,
} from '@/lib/assessment'
import { cn } from '@/lib/cn'

interface DimensionBreakdownProps {
  dimensions: DimensionResult[]
  priorityIds: DimensionId[]
}

const STATUS_LABELS: Record<DimensionResult['status'], string> = {
  complete: 'Complete',
  limited: 'Limited information',
  missing: 'No information yet',
}

export function DimensionBreakdown({
  dimensions,
  priorityIds,
}: DimensionBreakdownProps) {
  return (
    <section className="rounded-2xl border border-line bg-surface p-5 sm:p-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Dimension breakdown</p>
          <h2 className="mt-3 text-xl font-bold text-white sm:text-2xl">
            Six areas. One clear picture.
          </h2>
        </div>
        <p className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-muted">
          Weighted overall score
        </p>
      </div>

      <div className="mt-7 space-y-6">
        {dimensions.map((dimension) => {
          const isPriority = priorityIds.includes(dimension.id)
          const barWidth =
            dimension.score === null
              ? 0
              : Math.min(Math.max(dimension.score, 0), 100)

          return (
            <div key={dimension.id}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold text-white sm:text-base">
                      {dimension.label}
                    </p>
                    {isPriority ? (
                      <span className="rounded-full bg-lime/10 px-2 py-0.5 text-[0.58rem] font-bold uppercase tracking-[0.12em] text-lime">
                        Priority
                      </span>
                    ) : null}
                    {dimension.status !== 'complete' ? (
                      <span
                        className={cn(
                          'rounded-full px-2 py-0.5 text-[0.58rem] font-bold uppercase tracking-[0.1em]',
                          dimension.status === 'limited'
                            ? 'bg-amber-300/10 text-amber-200'
                            : 'bg-white/5 text-muted',
                        )}
                      >
                        {STATUS_LABELS[dimension.status]}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1 text-[0.65rem] text-muted/70">
                    {Math.round(dimension.weight * 100)}% weighting
                  </p>
                </div>
                <p className="font-display text-3xl leading-none text-white">
                  {formatDimensionScore(dimension.score)}
                  <span className="ml-1 text-sm text-muted">/100</span>
                </p>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-ink">
                <div
                  className={cn(
                    'h-full rounded-full transition-[width] duration-700 ease-out',
                    dimension.score === null ? 'bg-line' : 'bg-lime',
                  )}
                  style={{ width: `${barWidth}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
