'use client'

import { useState } from 'react'
import { Activity, Dumbbell, RefreshCw, ScanLine } from 'lucide-react'
import { cn } from '@/lib/cn'
import { CinematicImage } from './CinematicImage'
import { IntelligenceVisual } from './IntelligenceVisual'
import { homeVisuals } from './home-visuals'

const STAGES = [
  { title: 'Understand', text: 'Every athlete is different.', detail: "Your goals, movement and individual capabilities shape your training.", image: homeVisuals.scienceCoaching, Icon: ScanLine },
  { title: 'Prescribe', text: 'Every session has a purpose.', detail: 'A personalised training plan built around your goals.', image: homeVisuals.explosiveStrength, Icon: Dumbbell },
  { title: 'Monitor', text: 'Measure what matters.', detail: 'Understand your training, recovery and progress over time.', image: homeVisuals.performanceTesting, Icon: Activity },
  { title: 'Adapt', text: 'Your progress shapes your training.', detail: 'Your response informs your next step.', image: homeVisuals.acceleration, Icon: RefreshCw },
]

export function PersonalisationSection() {
  const [activeStage, setActiveStage] = useState(0)
  const stage = STAGES[activeStage]

  return (
    <section id="personalisation" aria-labelledby="intelligence-title" className="scroll-mt-[72px] bg-ink py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <p className="eyebrow">05 / Intelligent coaching</p>
        <div className="mt-6 overflow-hidden rounded-3xl bg-[#0d100e]">
          <div className="p-6 sm:p-8 lg:p-10">
            <p className="text-sm font-bold uppercase tracking-wide text-lime">SMACK Intelligence</p>
            <h2 id="intelligence-title" className="mt-5 text-[clamp(2rem,4.5vw,4.25rem)] font-semibold uppercase leading-[1.1] tracking-tight">Built on science. Designed around you.</h2>
          </div>
          <IntelligenceVisual activeStage={activeStage} />
          <div className="px-4 pb-8 sm:px-8">
            <div aria-label="Explore the coaching process" className="grid grid-cols-2 gap-3 py-5 sm:grid-cols-4">
              {STAGES.map(({ title, Icon }, index) => (
                <button key={title} type="button" aria-pressed={activeStage === index} aria-controls="coaching-stage" onClick={() => setActiveStage(index)} className={cn('flex min-h-24 flex-col items-center justify-center gap-3 rounded-xl border p-3 transition-colors motion-reduce:transition-none', activeStage === index ? 'border-lime/40 bg-lime/5' : 'border-transparent hover:bg-white/5')}>
                  <Icon size={28} strokeWidth={1.7} className="text-lime" aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase sm:text-sm">{title}</span>
                </button>
              ))}
            </div>
            <p className="border-t border-line pt-7 text-center text-xl font-semibold uppercase leading-snug sm:text-3xl">Your training. Your response. Your next step.</p>
          </div>
        </div>
        <div id="coaching-stage" aria-live="polite" className="mt-8 flex items-center gap-5 sm:gap-8">
          <div key={stage.title} className="relative h-32 w-24 shrink-0 overflow-hidden rounded-2xl sm:h-44 sm:w-36">
            <CinematicImage image={stage.image} sizes="144px" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-muted sm:text-sm">0{activeStage + 1} — {stage.title}</p>
            <h3 className="mt-2 text-lg font-semibold sm:text-2xl">{stage.text}</h3>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted sm:text-base">{stage.detail}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
