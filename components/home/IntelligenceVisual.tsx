import { CinematicImage } from './CinematicImage'
import { homeVisuals } from './home-visuals'

const TREND_LINES = [
  '0,63 20,59 40,62 60,45 80,48 100,30 120,35 140,20 160,24 180,10',
  '0,65 20,61 40,50 60,56 80,40 100,43 120,28 140,32 160,18 180,10',
  '0,65 20,52 40,57 60,39 80,42 100,35 120,22 140,30 160,14 180,10',
  '0,65 20,62 40,50 60,54 80,36 100,40 120,26 140,31 160,17 180,10',
]

export function IntelligenceVisual({ activeStage }: { activeStage: number }) {
  return (
    <figure>
      <div className="relative bg-surface">
        <div className="relative aspect-[3/2]">
          <CinematicImage image={homeVisuals.biomechanics} sizes="(max-width: 1280px) 100vw, 1200px" />
        </div>
        <div className="grid gap-3 p-4 sm:grid-cols-3 sm:p-6 lg:block lg:p-0">
          <div className="rounded-xl bg-ink/95 p-4 lg:absolute lg:left-6 lg:top-6 lg:w-56 lg:backdrop-blur-sm">
            <p className="text-xs uppercase text-white">Athlete profile</p>
            <p className="mt-2 text-lg font-semibold text-lime">Speed &amp; Power</p>
            <p className="mt-2 text-xs leading-5 text-white">Individual training goals</p>
          </div>
          <div className="rounded-xl bg-ink/95 p-4 lg:absolute lg:right-6 lg:top-[48%] lg:w-56 lg:backdrop-blur-sm">
            <p className="text-xs uppercase text-white">Performance trend</p>
            <svg aria-hidden="true" viewBox="0 0 180 80" className="mt-3 h-20 w-full">
              <path d="M0 20H180 M0 45H180 M0 75H180" stroke="#343838" fill="none" />
              <polyline points={TREND_LINES[activeStage]} stroke="#C7FF00" strokeWidth="2.5" fill="none" />
            </svg>
            <p className="mt-2 text-xs text-muted">Illustrative data</p>
          </div>
          <div className="rounded-xl bg-ink/95 p-4 lg:absolute lg:bottom-6 lg:left-6 lg:w-56 lg:backdrop-blur-sm">
            <p className="text-xs uppercase text-white">Next session</p>
            <p className="mt-2 text-lg font-semibold text-lime">Explosive strength</p>
            <p className="mt-2 text-xs leading-5 text-white">Personalised prescription</p>
          </div>
        </div>
      </div>
      <figcaption className="px-6 py-3 text-xs leading-5 text-muted">Illustrative product preview · Adaptive coaching is in development.</figcaption>
    </figure>
  )
}
