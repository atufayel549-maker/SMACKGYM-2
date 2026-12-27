import { ArrowRight } from 'lucide-react'
import { ButtonLink } from '@/components/ui/Button'
import { CinematicImage } from './CinematicImage'
import { homeVisuals } from './home-visuals'

export function ScoreCtaSection() {
  return (
    <section id="performance-score" aria-labelledby="score-title" className="relative scroll-mt-[72px] overflow-hidden bg-ink py-20 sm:py-28 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-10">
        <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden bg-surface">
            <CinematicImage
              image={homeVisuals.laboratory ?? homeVisuals.movement}
              sizes="(max-width: 1024px) 90vw, 40vw"
              fit="contain"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-ink/25" />
            <div className="absolute left-5 top-5 bg-ink/85 px-3.5 py-2 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-white">
              Self-reported training habits
            </div>
            <div className="absolute inset-x-5 bottom-5 bg-ink/90 p-5 sm:inset-x-6 sm:bottom-6 sm:p-6">
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-lime">
                Inside your result
              </p>
              <div className="mt-4 grid grid-cols-3 gap-3">
                <div>
                  <p className="font-display text-4xl leading-none text-white">06</p>
                  <p className="mt-1.5 text-[0.65rem] leading-4 text-muted">
                    Dimensions
                  </p>
                </div>
                <div>
                  <p className="font-display text-4xl leading-none text-white">12</p>
                  <p className="mt-1.5 text-[0.65rem] leading-4 text-muted">
                    Habit questions
                  </p>
                </div>
                <div>
                  <p className="font-display text-4xl leading-none text-lime">0–100</p>
                  <p className="mt-1.5 text-[0.65rem] leading-4 text-muted">
                    Score range
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <p className="eyebrow">03 / Personal Performance Score</p>
          <h2 id="score-title" className="display-title mt-5 max-w-2xl text-5xl text-white sm:text-6xl lg:text-7xl">
            What&apos;s holding<br />you <span className="text-lime">back?</span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg">
            Understand your training habits. Discover where you can improve.
          </p>

          <p className="mt-6 text-xs leading-5 text-[#D7DDDA]">
            Your report appears immediately after the assessment. No email or
            account needed.
          </p>

          <div className="mt-9">
            <ButtonLink href="/assessment">
              Get your free Performance Score
              <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
            </ButtonLink>
          </div>

          <p className="mt-5 max-w-lg text-xs leading-5 text-muted/70">
            This is a self-reported training habits assessment. It is not a
            scientifically validated measurement of athletic ability, medical
            condition or injury risk.
          </p>
        </div>
      </div>
    </section>
  )
}
