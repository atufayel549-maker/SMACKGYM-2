import { CinematicImage } from './CinematicImage'
import { homeVisuals, type HomeVisual } from './home-visuals'

const ECOSYSTEM: { label: string; headline: string; image: HomeVisual | null }[] = [
  {
    label: 'My Plan',
    headline: 'Train with purpose.',
    image: homeVisuals.explosiveStrength ?? homeVisuals.strength,
  },
  {
    label: 'Meals',
    headline: 'Fuel your performance.',
    image: homeVisuals.meals,
  },
  {
    label: 'Recovery',
    headline: 'Recover to adapt.',
    image: homeVisuals.recovery,
  },
  {
    label: 'Progress',
    headline: 'Measure what matters.',
    image: homeVisuals.performanceTesting,
  },
]

export function EcosystemSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="ecosystem-title"
      className="scroll-mt-[72px] bg-ink pt-20 sm:pt-28 lg:pt-32"
    >
      <div className="mx-auto mb-12 max-w-7xl px-5 sm:px-8 lg:px-10">
        <p className="eyebrow">06 / The personal performance ecosystem</p>
        <h2 id="ecosystem-title" className="display-title mt-5 max-w-4xl text-5xl text-white sm:text-6xl lg:text-7xl">The personal<br />performance ecosystem.</h2>
        <p className="mt-6 text-xs uppercase tracking-[0.15em] text-muted">Four connected modules · In development</p>
      </div>
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
      <div className="overflow-hidden rounded-3xl">
        {ECOSYSTEM.map(({ label, headline, image }, index) => (
          <article key={label} className="group relative flex aspect-[4/3] items-end overflow-hidden bg-[#171A1A] sm:aspect-video">
            {image ? (
              <CinematicImage image={image} sizes="(max-width: 1280px) 100vw, 1200px" zoomOnHover />
            ) : (
              <span aria-hidden="true" className="absolute right-4 top-5 font-display text-[12rem] leading-none text-white/[0.025] lg:text-[18rem]">0{index + 1}</span>
            )}
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
            <div className="relative w-full p-5 sm:p-8 lg:p-10">
              <h3 className="text-[clamp(1.7rem,4.1vw,4rem)] font-semibold uppercase leading-[1.1] tracking-tight text-white">{headline}</h3>
              <p className="mt-3 text-sm font-bold uppercase text-lime sm:text-lg">{label}</p>
            </div>
          </article>
        ))}
      </div>
      <p className="py-5 text-xs leading-5 text-muted">Illustrative imagery · My Plan, Meals, Recovery and Progress are in development.</p>
      </div>
    </section>
  )
}
