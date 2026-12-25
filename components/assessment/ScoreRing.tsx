import { cn } from '@/lib/cn'

interface ScoreRingProps {
  score: number | null
  size?: 'default' | 'compact'
}

export function ScoreRing({ score, size = 'default' }: ScoreRingProps) {
  const radius = 78
  const circumference = 2 * Math.PI * radius
  const clampedScore = score === null ? 0 : Math.min(Math.max(score, 0), 100)
  const offset = circumference - (clampedScore / 100) * circumference

  return (
    <div
      className={cn(
        'relative mx-auto',
        size === 'default' ? 'h-56 w-56 sm:h-64 sm:w-64' : 'h-36 w-36',
      )}
    >
      <div
        aria-hidden="true"
        className="absolute inset-5 rounded-full bg-lime/10 blur-2xl"
      />
      <svg
        viewBox="0 0 200 200"
        className="relative h-full w-full"
        role="img"
        aria-label={
          score === null
            ? 'Overall performance score not yet available'
            : `Performance score ${score} out of 100`
        }
      >
        <circle
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          stroke="#343838"
          strokeWidth="11"
        />
        <circle
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          stroke={score === null ? '#5A6260' : '#C7FF00'}
          strokeWidth="11"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={score === null ? circumference : offset}
          transform="rotate(-90 100 100)"
          className="transition-[stroke-dashoffset] duration-700 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className={cn(
            'font-display uppercase leading-none',
            size === 'default' ? 'text-7xl' : 'text-5xl',
            score === null ? 'text-muted' : 'text-white',
          )}
        >
          {score === null ? '—' : score}
        </span>
        <span className="mt-1.5 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-muted">
          out of 100
        </span>
      </div>
    </div>
  )
}
