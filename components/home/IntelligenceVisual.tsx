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
    <figure className="relative mx-auto w-full max-w-xl">
      <div className="relative mx-auto aspect-[732/1300] w-full max-w-[36vh] overflow-hidden bg-surface lg:max-w-[38vh]">
        <CinematicImage image={homeVisuals.biomechanics ?? homeVisuals.movement} sizes="(max-width: 1024px) 90vw, 40vw" fit="contain" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/10" />
        {/* Coordinates refer only to the existing agility photograph, never to a new asset. */}
        {!homeVisuals.biomechanics && (
          <svg aria-hidden="true" viewBox="0 0 732 1300" className="pointer-events-none absolute inset-0 h-full w-full text-lime/65">
            <g fill="none" stroke="currentColor" strokeWidth="1.5" className="motion-safe:transition-opacity motion-safe:duration-1000" opacity={activeStage === 0 || activeStage === 2 ? 1 : 0.35}>
              <path d="M240 340 455 325 490 495 382 455 M240 340 183 480 265 535 M240 340 300 660 415 670 455 325 M300 660 305 780 337 995 M415 670 430 875 470 1110" />
              <path d="M250 1160 Q430 1030 410 860" strokeDasharray="7 12" />
              {[[240, 340], [455, 325], [183, 480], [490, 495], [300, 660], [415, 670], [305, 780], [430, 875], [337, 995], [470, 1110]].map(([cx, cy]) => (
                <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="6" fill="#101212" />
              ))}
            </g>
          </svg>
        )}
      </div>

      <div className="relative mt-4 grid grid-cols-2 gap-3 sm:absolute sm:-left-4 sm:top-[8%] sm:mt-0 sm:block sm:w-44">
        <div className="bg-ink/95 p-4 shadow-card sm:backdrop-blur-sm">
          <p className="text-[0.55rem] font-bold uppercase tracking-[0.18em] text-lime">Athlete profile</p>
          <p className="mt-3 font-display text-xl uppercase text-white">Speed &amp; Power</p>
          <p className="mt-2 text-[0.65rem] leading-5 text-muted">Individual training goals</p>
        </div>
        <div className="bg-ink/95 p-4 shadow-card sm:mt-36 sm:backdrop-blur-sm">
          <p className="text-[0.55rem] font-bold uppercase tracking-[0.18em] text-lime">Performance trend</p>
          <svg aria-hidden="true" viewBox="0 0 180 80" className="mt-3 w-full overflow-visible">
            <path d="M0 75H180" stroke="#343838" fill="none" />
            {TREND_LINES.map((points, index) => (
              <polyline key={points} points={points} stroke="#C7FF00" strokeWidth="2" fill="none" className={`transition-opacity duration-1000 motion-reduce:transition-none ${activeStage === index ? 'opacity-100' : 'opacity-0'}`} />
            ))}
          </svg>
          <p className="mt-2 text-[0.6rem] text-muted">Illustrative data</p>
        </div>
      </div>

      <div className="mt-3 bg-ink/95 p-4 shadow-card sm:absolute sm:-right-4 sm:bottom-[17%] sm:mt-0 sm:w-44 sm:backdrop-blur-sm">
        <p className="text-[0.55rem] font-bold uppercase tracking-[0.18em] text-lime">Next session</p>
        <p className="mt-3 font-display text-xl uppercase text-white">Explosive strength</p>
        <p className="mt-2 text-[0.65rem] leading-5 text-muted">Personalised prescription</p>
      </div>
      <figcaption className="mt-4 text-center text-[0.65rem] leading-5 text-muted">Product preview · Illustrative graphics, not live analysis</figcaption>
    </figure>
  )
}
