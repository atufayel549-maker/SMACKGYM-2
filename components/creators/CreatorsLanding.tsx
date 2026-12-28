'use client'

import { useState } from 'react'
import { ArrowUpRight, Camera, ChartNoAxesCombined, Globe, Handshake, Send, Sparkles, TrendingUp } from 'lucide-react'
import { ButtonLink } from '@/components/ui/Button'
import { CinematicImage } from '@/components/home/CinematicImage'
import { homeVisuals } from '@/components/home/home-visuals'
import { CREATOR_TYPES } from '@/lib/creators'
import { CreatorApplication } from './CreatorApplication'
import { CreatorDashboardPreview } from './CreatorDashboardPreview'
import { CreatorReveal } from './CreatorReveal'
import { EarningsCalculator } from './EarningsCalculator'
import { CreatorHeroVisual } from './CreatorHeroVisual'

const categoryImages = [homeVisuals.explosiveStrength, homeVisuals.boxing, homeVisuals.movement, homeVisuals.acceleration, homeVisuals.coaching, homeVisuals.performanceTesting]
const benefits = [
  { title: 'Recurring commission', Icon: TrendingUp },
  { title: 'Paid content opportunities', Icon: Camera },
  { title: 'Global campaigns', Icon: Globe },
  { title: 'Performance analytics', Icon: ChartNoAxesCombined },
  { title: 'Early product access', Icon: Sparkles },
  { title: 'Long-term collaborations', Icon: Handshake },
]
const steps = [
  { title: 'APPLY', text: 'Tell us who you are and what drives you.', Icon: Send },
  { title: 'CONNECT', text: 'Our team reviews your fit and gets in touch.', Icon: Handshake },
  { title: 'CREATE', text: 'Shape the work together under an agreed brief.', Icon: Camera },
  { title: 'GROW', text: 'Build a lasting relationship through performance.', Icon: TrendingUp },
]
const shell = 'mx-auto max-w-7xl px-5 sm:px-8 lg:px-10'
const section = 'py-20 sm:py-28 lg:py-32'

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return <p className="eyebrow mb-6 flex items-center gap-4"><span className="text-muted">{number}</span><span className="h-px w-8 bg-lime/60" aria-hidden="true" />{children}</p>
}

export function CreatorsLanding() {
  const [selected, setSelected] = useState('')
  function selectOpportunity(id: string) {
    setSelected(id)
    document.getElementById('creator-application-title')?.focus({ preventScroll: true })
  }

  return (
    <div className="bg-ink">
      <section className="relative isolate overflow-hidden border-b border-line">
        <CreatorHeroVisual />
        <div className={`${shell} relative pb-12 pt-16 sm:pt-24 lg:pb-14 lg:pt-28`}>
          <p className="eyebrow max-w-xs leading-6 sm:max-w-none">SMACKGYM FOUNDING CREATOR PROGRAMME</p>
          <h1 className="display-title mt-8 max-w-3xl text-[clamp(3.3rem,7.8vw,6.7rem)] leading-[1.03]">YOUR PASSION.<br />YOUR AUDIENCE.<br /><span className="text-lime">YOUR OPPORTUNITY.</span></h1>
          <p className="mt-7 max-w-md text-base leading-7 text-[#D7DDDA]">Create impact. Inspire performance.<br />Build your income with SMACKGYM.</p>
          <div className="mt-9 flex max-w-xl flex-col items-start gap-4">
            <ButtonLink href="#apply" className="max-w-full text-center">BECOME A FOUNDING CREATOR<ArrowUpRight size={17} className="shrink-0" aria-hidden="true" /></ButtonLink>
            <a href="#opportunities" className="inline-flex min-h-11 items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white transition hover:text-lime sm:text-xs">EXPLORE PARTNERSHIP OPPORTUNITIES<ArrowUpRight size={16} className="shrink-0" aria-hidden="true" /></a>
          </div>
          <div className="mt-16 flex flex-wrap items-center justify-between gap-5 border-t border-white/15 pt-6 text-[10px] uppercase tracking-[0.18em] text-muted lg:mt-24">
            <span>Built for people who move people.</span><span>Creators / Athletes / Visionaries</span>
          </div>
        </div>
      </section>

      <section id="opportunities" className={`${section} scroll-mt-24`}>
        <div className={shell}>
          <CreatorReveal><SectionLabel number="01">Find your place</SectionLabel><h2 className="display-title max-w-3xl text-5xl sm:text-6xl lg:text-7xl">ONE ECOSYSTEM.<br /><span className="text-lime">MULTIPLE OPPORTUNITIES.</span></h2></CreatorReveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CREATOR_TYPES.map((type, index) => <CreatorReveal key={type.id}>
              <a href="#apply" onClick={() => selectOpportunity(type.id)} className="group relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-xl border border-line bg-surface p-6 transition-colors hover:border-lime focus-visible:border-lime sm:min-h-[380px]">
                <CinematicImage image={categoryImages[index]} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" zoomOnHover />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/10" />
                <div className="absolute inset-x-6 top-6 flex justify-between text-xs text-white"><span>0{index + 1}</span><ArrowUpRight size={21} className="transition-transform duration-500 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1" aria-hidden="true" /></div>
                <div className="relative"><h3 className="font-display text-3xl uppercase">{type.label}</h3><p className="mt-3 max-w-xs text-sm leading-6 text-white/75">{type.description}</p><span className="mt-5 inline-block text-[10px] font-bold uppercase tracking-widest text-lime">Explore & apply</span></div>
              </a>
            </CreatorReveal>)}
          </div>
        </div>
      </section>

      <section className={`${section} border-y border-line bg-[#0C0E0E]`}>
        <CreatorReveal className={shell}><SectionLabel number="02">Your potential</SectionLabel><h2 className="display-title max-w-2xl text-5xl sm:text-6xl lg:text-7xl">YOUR INFLUENCE<br /><span className="text-lime">HAS VALUE.</span></h2><EarningsCalculator /></CreatorReveal>
      </section>

      <section className={section}>
        <CreatorReveal className={shell}>
          <SectionLabel number="03">Built around you</SectionLabel>
          <h2 className="display-title max-w-4xl text-5xl sm:text-6xl lg:text-7xl">WE DON&apos;T JUST BUILD PRODUCTS.<br /><span className="text-lime">WE BUILD OPPORTUNITIES.</span></h2>
          <div className="mt-12 grid grid-cols-2 gap-x-7 gap-y-10 md:grid-cols-3">
            {benefits.map(({ title, Icon }) => <div key={title} className="border-t border-line pt-6"><Icon size={25} strokeWidth={1.4} className="text-lime" aria-hidden="true" /><h3 className="mt-5 max-w-xs text-sm font-medium sm:text-lg">{title}</h3></div>)}
          </div>
          <p className="mt-10 text-xs leading-6 text-muted">Potential benefits vary by partnership type and depend on the partnership agreement. Availability is not guaranteed.</p>
        </CreatorReveal>
      </section>

      <section className={`${section} border-y border-line bg-[#0C0E0E]`}>
        <CreatorReveal className={shell}><SectionLabel number="04">A clearer view</SectionLabel><h2 className="display-title text-5xl sm:text-6xl lg:text-7xl">GROW WITH DATA.<br /><span className="text-lime">NOT GUESSWORK.</span></h2><CreatorDashboardPreview /></CreatorReveal>
      </section>

      <section id="commercial" className={`${section} scroll-mt-24 overflow-hidden`}>
        <div className={`${shell} grid items-center gap-12 lg:grid-cols-2 lg:gap-16`}>
          <CreatorReveal className="relative aspect-[4/5] overflow-hidden rounded-xl lg:order-2"><CinematicImage image={homeVisuals.coaching} sizes="(min-width: 1024px) 50vw, 100vw" /><div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" /><p className="absolute bottom-7 left-7 font-display text-4xl uppercase text-white">Different strengths.<br /><span className="text-lime">Shared ambition.</span></p></CreatorReveal>
          <CreatorReveal><SectionLabel number="05">Commercial partnerships</SectionLabel><h2 className="display-title text-5xl sm:text-6xl lg:text-7xl">LET&apos;S BUILD<br /><span className="text-lime">SOMETHING BIGGER.</span></h2>
            <ul className="mt-9 grid gap-x-5 sm:grid-cols-2">{['Brand campaigns', 'Sponsored content', 'Social media collaborations', 'Media distribution', 'Sports partnerships', 'Commercial partnerships'].map((item) => <li key={item} className="flex items-center gap-3 border-b border-line py-4 text-sm text-muted"><span className="h-1 w-1 shrink-0 bg-lime" />{item}</li>)}</ul>
            <a href="#apply" onClick={() => selectOpportunity('strategic')} className="mt-9 inline-flex min-h-12 items-center gap-3 rounded-full bg-lime px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-ink transition hover:bg-white">PARTNER WITH SMACKGYM<ArrowUpRight size={17} aria-hidden="true" /></a>
          </CreatorReveal>
        </div>
      </section>

      <section className={`${section} border-y border-line`}>
        <CreatorReveal className={shell}><SectionLabel number="06">How it works</SectionLabel><h2 className="display-title text-5xl sm:text-6xl lg:text-7xl">START <span className="text-lime">SOMETHING BIG.</span></h2>
          <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{steps.map(({ title, text, Icon }, index) => <li key={title} className="group border-t border-line pt-5"><div className="flex items-center justify-between"><span className="font-display text-4xl text-line">0{index + 1}</span><Icon size={24} strokeWidth={1.4} className="text-lime transition-transform duration-500 motion-safe:group-hover:-translate-y-1" aria-hidden="true" /></div><h3 className="mt-7 font-display text-3xl">{title}</h3><p className="mt-3 max-w-xs text-sm leading-6 text-muted">{text}</p></li>)}</ol>
        </CreatorReveal>
      </section>

      <section id="apply" className={`${section} scroll-mt-24`}>
        <div className={`${shell} grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16`}>
          <div><SectionLabel number="07">Your next chapter</SectionLabel><h2 className="display-title text-5xl sm:text-6xl">LET&apos;S MAKE<br /><span className="text-lime">AN IMPACT.</span></h2><p className="mt-6 max-w-sm text-sm leading-7 text-muted">Your voice. Your perspective. Your ambition. Tell us how you want to be part of the founding SMACKGYM creator community.</p><p className="mt-7 max-w-sm border-l border-lime pl-4 text-xs leading-6 text-muted">For adults aged 18 and over. A conversation starts with an application.</p></div>
          <CreatorApplication selected={selected} onSelect={setSelected} />
        </div>
      </section>

      <section className="border-t border-line bg-lime py-20 text-ink sm:py-28">
        <CreatorReveal className={`${shell} text-center`}><p className="text-[10px] font-bold uppercase tracking-[0.2em]">The next era of performance</p><h2 className="display-title mx-auto mt-7 max-w-5xl text-5xl sm:text-7xl lg:text-8xl">DON&apos;T JUST FOLLOW THE FUTURE.<br />HELP BUILD IT.</h2><p className="mx-auto mt-7 max-w-lg text-sm leading-6">Become part of the founding SMACKGYM creator community.</p><a href="#apply" className="mt-8 inline-flex min-h-14 max-w-full items-center justify-center gap-3 rounded-full bg-ink px-6 py-4 text-[10px] font-extrabold uppercase tracking-wider text-white transition hover:bg-surface sm:text-xs">JOIN THE FOUNDING CREATOR PROGRAMME<ArrowUpRight size={18} className="shrink-0" aria-hidden="true" /></a></CreatorReveal>
      </section>
    </div>
  )
}
