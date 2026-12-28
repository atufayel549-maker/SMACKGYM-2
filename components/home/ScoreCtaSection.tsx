import { ArrowRight } from 'lucide-react'
import { ButtonLink } from '@/components/ui/Button'
import { CinematicImage } from './CinematicImage'
import { homeVisuals } from './home-visuals'

export function ScoreCtaSection() {
  return (
    <section id="performance-score" aria-labelledby="score-title" className="scroll-mt-[72px] bg-ink py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <p className="eyebrow">03 / Personal Performance Score</p>
        <div className="mt-6 overflow-hidden rounded-3xl bg-[#0d100e]">
          <div className="relative aspect-[4/3] sm:aspect-video">
            <CinematicImage image={homeVisuals.laboratory} sizes="(max-width: 1280px) 100vw, 1200px" />
          </div>
          <div className="p-6 sm:p-8 lg:p-10">
            <h2 id="score-title" className="text-[clamp(2rem,4.8vw,4.5rem)] font-semibold uppercase leading-[1.1] tracking-tight">What&apos;s holding you back?</h2>
            <p className="mt-6 text-base leading-7 text-white sm:text-xl">Understand your training habits. Discover where you can improve.</p>
            <ButtonLink href="/assessment" className="mt-8 w-full rounded-xl py-5 text-center sm:text-base">
              Get your free Performance Score
              <ArrowRight size={18} aria-hidden="true" className="shrink-0" />
            </ButtonLink>
            <p className="mt-5 text-xs leading-5 text-muted">A self-reported training habits score, not a laboratory assessment. Your report appears immediately. No email or account needed.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
