import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { ButtonLink } from '@/components/ui/Button'

const FOUNDING_IMAGE =
  '/images/3edit-managed/pexels-princeton-dsouza-98986c12ed03c2e7f4eb.jpg'

export function FoundingCtaSection() {
  return (
    <section className="border-b border-line py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="relative isolate min-h-[620px] overflow-hidden rounded-[2rem] border border-line bg-surface shadow-card">
          <Image
            src={FOUNDING_IMAGE}
            alt="Cricket players in action during a match"
            fill
            sizes="(max-width: 1280px) 100vw, 1200px"
            className="object-cover object-[64%_center] opacity-70"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-ink/25"
          />

          <div className="relative flex min-h-[620px] items-center p-7 sm:p-12 lg:p-16">
            <div className="max-w-2xl">
              <p className="eyebrow">10 / Founding Athlete Programme</p>
              <h2 className="display-title mt-5 text-[clamp(3.3rem,7vw,6rem)] text-white">
                200 athletes.
                <br />
                <span className="text-lime">One mission.</span>
              </h2>
              <p className="mt-6 max-w-xl text-base leading-7 text-[#D7DDDA] sm:text-lg">
                Help shape the future of personalised fitness and sports
                performance.
              </p>

              <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <ButtonLink href="/founding-athletes">
                  Become a Founding Athlete
                  <ArrowUpRight size={16} strokeWidth={2.7} aria-hidden="true" />
                </ButtonLink>
                <p className="max-w-[15rem] text-[0.68rem] font-medium leading-4 text-muted">
                  Limited places. Applications are reviewed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
