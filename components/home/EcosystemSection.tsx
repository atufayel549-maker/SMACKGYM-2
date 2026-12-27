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
      <div className="grid sm:grid-cols-2">
        {ECOSYSTEM.map(({ label, headline, image }, index) => (
          <article key={label} className="group relative flex min-h-[25rem] items-end overflow-hidden bg-[#171A1A] sm:min-h-[32rem] lg:min-h-[38rem]">
            {image ? (
              <CinematicImage image={image} sizes="(max-width: 640px) 100vw, 50vw" className="object-[65%_center]" zoomOnHover />
            ) : (
              <span aria-hidden="true" className="absolute right-4 top-5 font-display text-[12rem] leading-none text-white/[0.025] lg:text-[18rem]">0{index + 1}</span>
            )}
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
            <div className="relative w-full px-5 pb-10 sm:px-8 sm:pb-12 lg:px-12 lg:pb-14">
              <p className="eyebrow">{label}</p>
              <h3 className="mt-5 max-w-lg font-display text-[clamp(2.5rem,4.1vw,4.5rem)] uppercase leading-[1.02] text-white">{headline}</h3>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
