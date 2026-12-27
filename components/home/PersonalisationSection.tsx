'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/cn'
import { CinematicImage } from './CinematicImage'
import { IntelligenceVisual } from './IntelligenceVisual'
import { homeVisuals } from './home-visuals'

const STAGES = [
  { title: 'Understand', text: 'Every athlete is different.', image: homeVisuals.biomechanics ?? homeVisuals.coaching },
  { title: 'Prescribe', text: 'Every session has a purpose.', image: homeVisuals.explosiveStrength ?? homeVisuals.strength },
  { title: 'Monitor', text: 'Measure what matters.', image: homeVisuals.performanceTesting },
  { title: 'Adapt', text: 'Your progress shapes your training.', image: homeVisuals.acceleration ?? homeVisuals.movement },
]

export function PersonalisationSection() {
  const stagesRef = useRef<HTMLOListElement>(null)
  const [activeStage, setActiveStage] = useState(0)

  useEffect(() => {
    const root = stagesRef.current
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!root || motion.matches || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActiveStage(Number((entry.target as HTMLElement).dataset.stage))
      }
    }, { rootMargin: '-25% 0px -35% 0px', threshold: 0 })
    root.querySelectorAll('[data-stage]').forEach((node) => observer.observe(node))
    const onMotionChange = () => {
      if (motion.matches) {
        observer.disconnect()
        setActiveStage(0)
      }
    }
    motion.addEventListener('change', onMotionChange)
    return () => {
      observer.disconnect()
      motion.removeEventListener('change', onMotionChange)
    }
  }, [])

  return (
    <section
      id="personalisation"
      aria-labelledby="intelligence-title"
      className="scroll-mt-[72px] bg-ink py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <p className="eyebrow">05 / SMACK Intelligence</p>
        <h2 id="intelligence-title" className="display-title mt-5 max-w-4xl text-[clamp(2.7rem,6.7vw,6.1rem)] text-white">
          Built on science.<br />Designed around you.
        </h2>
        <p className="mt-6 max-w-xl text-sm leading-6 text-muted">Product preview. Personalised analysis and adaptive coaching are in development.</p>

        <div className="relative mt-14 grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div className="lg:sticky lg:top-24 motion-reduce:lg:static">
            <IntelligenceVisual activeStage={activeStage} />
          </div>
          <ol ref={stagesRef} className="min-w-0">
            {STAGES.map((stage, index) => (
              <li key={stage.title} data-stage={index} className="py-7 first:pt-0 last:pb-0 lg:flex lg:min-h-[48vh] lg:flex-col lg:justify-center lg:py-10">
                <div className={cn('border-l pl-5 transition-colors duration-700 motion-reduce:border-lime motion-reduce:transition-none', index === activeStage ? 'border-lime' : 'border-line')}>
                  <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-lime">0{index + 1} — {stage.title}</p>
                  <h3 className="mt-4 max-w-sm font-display text-3xl uppercase leading-tight text-white sm:text-4xl">{stage.text}</h3>
                </div>
                {stage.image && (
                  <div className="relative mt-7 aspect-[16/10] overflow-hidden bg-surface">
                    <CinematicImage image={stage.image} sizes="(max-width: 1024px) 90vw, 35vw" fit={index === 3 ? 'contain' : 'cover'} />
                    <div aria-hidden="true" className="absolute inset-0 bg-ink/15" />
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
        <p className="mt-20 max-w-3xl font-display text-3xl uppercase leading-tight text-white sm:text-4xl lg:mt-28 lg:text-5xl">Your training. Your response.<br /><span className="text-lime">Your next step.</span></p>
      </div>
    </section>
  )
}
