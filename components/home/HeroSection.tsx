import Image from 'next/image'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { ButtonLink } from '@/components/ui/Button'

const HERO_IMAGE =
  '/images/3edit-managed/pexels-tima-miroshnichenko-4d886811abc789482a6e.jpg'

export function HeroSection() {
  return (
    <section className="relative isolate min-h-[calc(100vh-72px)] overflow-hidden border-b border-line">
      <Image
        src={HERO_IMAGE}
        alt="Athlete holding a focused box push-up position in a dark performance gym"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[62%_center] opacity-70"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/50"
      />
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-full bg-grid-fade bg-[size:64px_64px] opacity-20 [mask-image:linear-gradient(to_right,black,transparent_70%)]"
      />

      <div className="relative mx-auto flex min-h-[calc(100vh-72px)] max-w-7xl flex-col justify-center px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="max-w-5xl animate-fade-up">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-ink/75 px-4 py-2 text-[0.68rem] font-bold uppercase tracking-[0.2em] text-white backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-lime shadow-[0_0_12px_rgba(199,255,0,0.9)]" />
            Your personal fitness &amp; sports performance coach.
          </p>

          <h1 className="display-title mt-7 text-[clamp(3.35rem,8.6vw,7.4rem)] text-white">
            Know what
            <br />
            to do
            <br />
            <span className="text-lime">next.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-7 text-[#D7DDDA] sm:text-lg sm:leading-8">
            Personalised training, nutrition and recovery built around you.
          </p>
          <p className="mt-3 max-w-xl text-sm font-semibold text-white sm:text-base">
            Get stronger. Get fitter. Get faster. Perform better.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <ButtonLink href="/#early-access" className="sm:w-auto">
              Join the waiting list
              <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/assessment" variant="secondary">
              Discover your Performance Score
              <ArrowUpRight size={16} strokeWidth={2.7} aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/30-days" variant="secondary">
              Unlock 30 days free
              <ArrowUpRight size={16} strokeWidth={2.7} aria-hidden="true" />
            </ButtonLink>
          </div>

          <p className="mt-5 max-w-md text-xs leading-5 text-[#D7DDDA]">
            No payment required. No automatic subscription commitment. Your 30
            days begin when eligible app access is activated.
          </p>
        </div>

        <div className="absolute bottom-8 right-5 hidden items-center gap-3 text-right sm:right-8 lg:right-10 xl:flex">
          <div>
            <p className="font-display text-2xl uppercase leading-none text-white">
              Built for every athlete
            </p>
            <p className="mt-1.5 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-muted">
              Train · Fuel · Recover · Learn · Progress
            </p>
          </div>
          <span className="h-10 w-px bg-line" />
          <span className="font-display text-4xl leading-none text-lime">01</span>
        </div>
      </div>
    </section>
  )
}
