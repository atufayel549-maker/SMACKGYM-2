import { CinematicImage } from './CinematicImage'
import { homeVisuals } from './home-visuals'

export function CredibilitySection() {
  return (
    <section id="scientific-approach" aria-labelledby="credibility-title" className="relative isolate flex min-h-[34rem] scroll-mt-[72px] items-center overflow-hidden bg-ink py-24 sm:min-h-[42rem] sm:py-32">
      <div className="absolute inset-y-0 right-0 w-full lg:w-3/4">
        <CinematicImage image={homeVisuals.laboratory ?? homeVisuals.coaching} sizes="100vw" className="object-[38%_center] opacity-40 sm:opacity-55" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/20" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink" />
      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <p className="eyebrow">07 / Scientific credibility</p>
        <h2 id="credibility-title" className="display-title mt-6 max-w-3xl text-[clamp(3rem,7.5vw,7rem)] text-white">Every session.<br /><span className="text-lime">A purpose.</span></h2>
        <p className="mt-7 text-lg text-white sm:text-xl">Research-informed. Athlete-focused.</p>
        <p className="mt-5 text-xs leading-6 text-muted">Our coaching framework is in development.</p>
        {/* The science-page copy is prepared in drafts/our-science.md for owner approval.
            Add its public link only when the separate page is approved and available. */}
      </div>
    </section>
  )
}
