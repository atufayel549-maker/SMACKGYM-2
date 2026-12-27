import { CinematicImage } from './CinematicImage'
import { sportVisuals } from './home-visuals'

export function MultiSportSection() {
  return (
    <section
      id="sports"
      aria-labelledby="sports-title"
      className="scroll-mt-[72px] bg-ink py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <p className="eyebrow">04 / Multi-sport performance</p>
        <h2 id="sports-title" className="display-title mt-5 max-w-4xl text-[clamp(2.6rem,6.4vw,5.8rem)] text-white">
          All sports.<br />One performance ecosystem.
        </h2>
        <div className="mt-6 flex items-center justify-between gap-6">
          <p className="text-base leading-7 text-muted sm:text-lg">Your sport. Your goals. Your training.</p>
          <span aria-hidden="true" className="hidden text-xs uppercase tracking-[0.18em] text-muted sm:block">Scroll to explore →</span>
        </div>
      </div>

      <div role="region" aria-label="Sports gallery — swipe or use arrow keys to explore" tabIndex={0} className="mt-12 overflow-x-auto overscroll-x-contain pb-6 [scroll-padding-inline:1.25rem] motion-safe:scroll-smooth motion-safe:snap-x motion-safe:snap-mandatory sm:[scroll-padding-inline:2rem]">
        <ul className="flex w-max gap-3 px-5 sm:gap-5 sm:px-8 lg:px-10">
          {sportVisuals.map(({ sport, image }, index) => (
            <li key={sport} className="group relative h-[27rem] w-[78vw] max-w-[23rem] shrink-0 snap-start overflow-hidden bg-[#191C1C] sm:h-[33rem] sm:w-[23rem]">
              {image ? <CinematicImage image={image} sizes="(max-width: 640px) 78vw, 368px" zoomOnHover fit={sport === 'Fitness' ? 'cover' : 'contain'} className={sport === 'Fitness' ? 'object-[65%_center]' : undefined} /> : (
                <span aria-hidden="true" className="absolute left-6 top-8 font-display text-[10rem] leading-none text-white/[0.035]">0{index + 1}</span>
              )}
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/95 via-transparent to-ink/10" />
              <p className="absolute bottom-7 left-6 right-6 font-display text-3xl uppercase tracking-wide text-white">{sport}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
