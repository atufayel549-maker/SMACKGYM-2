import { CinematicImage } from './CinematicImage'
import { sportVisuals } from './home-visuals'

export function MultiSportSection() {
  return (
    <section id="sports" aria-labelledby="sports-title" className="scroll-mt-[72px] bg-ink py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <p className="eyebrow">04 / All sports. One ecosystem.</p>
        <div className="mt-6 rounded-3xl bg-[#0d100e] p-3 sm:p-6 lg:p-8">
          <h2 id="sports-title" className="mx-auto max-w-5xl px-2 pb-8 pt-3 text-center text-[clamp(1.8rem,4.5vw,4rem)] font-semibold uppercase leading-[1.1] tracking-tight">
            All sports. One performance ecosystem.
          </h2>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 sm:gap-y-9">
            {sportVisuals.map(({ sport, athlete, aspect, image }) => (
              <li key={sport} className="group min-w-0">
                <div className={`relative overflow-hidden rounded-2xl bg-surface ${aspect}`}>
                  <CinematicImage image={image} sizes="(max-width: 1280px) 46vw, 560px" zoomOnHover />
                </div>
                <h3 className="mt-3 text-sm font-semibold uppercase sm:text-lg lg:text-xl">{sport}</h3>
                {athlete && <p className="mt-1 text-xs text-muted sm:text-base lg:text-lg">{athlete}</p>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
