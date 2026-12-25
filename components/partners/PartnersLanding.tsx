import Image from 'next/image'
import {
  ArrowRight,
  Check,
  Dumbbell,
  LineChart,
  ShieldCheck,
  Target,
  UserCheck,
} from 'lucide-react'
import { ButtonLink } from '@/components/ui/Button'
import {
  PARTNER_AUDIENCES,
  PARTNER_PLANNED_CAPABILITIES,
} from '@/lib/partners'

const PARTNER_IMAGE =
  '/images/3edit-managed/pexels-stephen-leonardi-af7b0a1136a9d4b1fa0e.jpg'

const CAPABILITY_ICONS = [UserCheck, Dumbbell, LineChart, ShieldCheck, Target]

export function PartnersLanding() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-[34rem] w-[34rem] rounded-full bg-lime/[0.06] blur-3xl"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.06fr_0.94fr] lg:gap-16 lg:px-10 lg:py-24">
          <div>
            <p className="eyebrow">SMACKGYM for Organisations</p>
            <h1 className="display-title mt-5 max-w-3xl text-[clamp(3.5rem,8vw,6.8rem)] text-white">
              Better support.
              <br />
              <span className="text-lime">Better athletes.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg">
              Bring personalised training and performance technology to your
              athletes, coaches and organisation.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/partners/apply">
                Become a Founding Partner
                <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="#organisation-capabilities" variant="secondary">
                See planned capabilities
              </ButtonLink>
            </div>
            <div className="mt-8 flex flex-wrap gap-2.5">
              {[
                'Founding Partner Programme',
                'Pilot opportunities',
                'Planned technology access',
              ].map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-xs text-[#D7DDDA]"
                >
                  <Check size={13} className="text-lime" aria-hidden="true" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-card">
              <Image
                src={PARTNER_IMAGE}
                alt="Football players training together on a grass pitch"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 42vw"
                className="object-cover grayscale-[25%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
              <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/10 bg-ink/80 p-5 backdrop-blur-md sm:inset-x-6 sm:bottom-6">
                <p className="text-[0.62rem] font-bold uppercase tracking-[0.17em] text-lime">
                  Planned organisation layer
                </p>
                <p className="mt-3 font-display text-3xl uppercase leading-none text-white sm:text-4xl">
                  One connected performance ecosystem.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-[#0D0F0F] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:px-10">
          <div>
            <p className="eyebrow">Designed for</p>
            <h2 className="display-title mt-4 text-4xl text-white sm:text-5xl">
              Built for teams
              <br />
              <span className="text-lime">that develop people.</span>
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-muted sm:text-base">
              SMACKGYM for Organisations is designed for:
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {PARTNER_AUDIENCES.map((audience) => (
              <div
                key={audience}
                className="flex items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-4 text-sm font-semibold text-white transition hover:border-lime/40"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
                  <Check size={14} strokeWidth={3} aria-hidden="true" />
                </span>
                {audience}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="organisation-capabilities"
        className="scroll-mt-[72px] border-b border-line py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
            <div>
              <p className="eyebrow">Planned technology capabilities</p>
              <h2 className="display-title mt-5 max-w-3xl text-5xl text-white sm:text-6xl lg:text-7xl">
                A clearer view of
                <br />
                <span className="text-lime">every athlete.</span>
              </h2>
            </div>
            <div>
              <p className="max-w-lg text-base leading-7 text-muted">
                Planned tools to connect coaches, athletes and performance
                information in one ecosystem, while keeping athletes and their
                data appropriately protected.
              </p>
              <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-[0.64rem] font-bold uppercase tracking-[0.14em] text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                In development · Not yet available
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
            {PARTNER_PLANNED_CAPABILITIES.map((capability, index) => {
              const Icon = CAPABILITY_ICONS[index]
              return (
                <article
                  key={capability.title}
                  className={
                    index < 2
                      ? 'group rounded-2xl border border-line bg-surface p-6 transition hover:-translate-y-1 hover:border-lime/45 hover:shadow-glow lg:col-span-3 sm:p-7'
                      : 'group rounded-2xl border border-line bg-surface p-6 transition hover:-translate-y-1 hover:border-lime/45 hover:shadow-glow lg:col-span-2 sm:p-7'
                  }
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-ink text-lime">
                      <Icon size={22} strokeWidth={2.2} aria-hidden="true" />
                    </span>
                    <span className="font-display text-4xl leading-none text-line transition group-hover:text-lime/70">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-7 font-display text-3xl uppercase leading-none text-white sm:text-4xl">
                    {capability.title}
                  </h3>
                  <p className="mt-3 max-w-lg text-sm leading-6 text-muted sm:text-base">
                    {capability.description}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-[#0D0F0F] py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-10">
          <div>
            <p className="eyebrow">Founding Partner Programme</p>
            <h2 className="display-title mt-5 text-5xl text-white sm:text-6xl">
              Pilot with purpose.
            </h2>
            <p className="mt-6 max-w-lg text-base leading-7 text-muted">
              We are speaking with sports academies, clubs, teams, universities,
              gyms and performance facilities about the problems that matter
              most before building the organisation layer.
            </p>
          </div>
          <div className="space-y-4">
            {[
              'Share the challenges your coaches and athletes face today.',
              'Tell us which planned capabilities would make the biggest difference.',
              'Register interest in a future pilot programme.',
              'Help shape privacy, access and reporting requirements for your organisation.',
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-5 text-sm leading-6 text-[#D7DDDA]"
              >
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
                  <Check size={12} strokeWidth={3} aria-hidden="true" />
                </span>
                {item}
              </div>
            ))}
            <div className="flex items-start gap-3 rounded-2xl border border-lime/25 bg-lime/[0.06] p-5">
              <ShieldCheck
                size={19}
                className="mt-0.5 shrink-0 text-lime"
                aria-hidden="true"
              />
              <p className="text-sm leading-6 text-muted">
                These technologies are planned capabilities in development.
                Submitting an enquiry does not guarantee a pilot place or a
                commercial partnership.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-20 sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/[0.07] blur-3xl"
        />
        <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
          <p className="eyebrow">Founding Partners</p>
          <h2 className="display-title mt-5 text-5xl text-white sm:text-6xl lg:text-7xl">
            Build the future of
            <br />
            <span className="text-lime">performance with us.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-muted">
            Tell us about your organisation, your athletes and the performance
            challenges you want to solve.
          </p>
          <div className="mt-8">
            <ButtonLink href="/partners/apply">
              Explore a partnership
              <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}
