import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { ButtonLink } from '@/components/ui/Button'

const SCORE_IMAGE =
  '/images/3edit-managed/pexels-franco-monsalvo-7e41c8033a5c052fa5db.jpg'

export function ScoreCtaSection() {
  return (
    <section className="relative overflow-hidden border-b border-line py-20 sm:py-28 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-10">
        <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-card">
            <Image
              src={SCORE_IMAGE}
              alt="Athlete performing agility ladder drills on a grass training field"
              fill
              sizes="(max-width: 1024px) 90vw, 40vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-ink/25" />
            <div className="absolute left-5 top-5 rounded-full border border-white/15 bg-ink/75 px-3.5 py-2 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-white backdrop-blur">
              Personal Performance Report
            </div>
            <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/10 bg-ink/80 p-5 backdrop-blur-md sm:inset-x-6 sm:bottom-6 sm:p-6">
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
          <p className="eyebrow">02 / Performance Check</p>
          <h2 className="display-title mt-5 max-w-2xl text-5xl text-white sm:text-6xl lg:text-7xl">
            Discover where
            <br />
            you <span className="text-lime">stand.</span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg">
            Understand your training habits, identify areas for improvement and
            receive your free Personal Performance Report.
          </p>

          <p className="mt-6 text-xs leading-5 text-[#D7DDDA]">
            Your report appears immediately after the assessment. No email or
            account needed.
          </p>

          <div className="mt-9">
            <ButtonLink href="/assessment">
              Get my free Performance Score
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
