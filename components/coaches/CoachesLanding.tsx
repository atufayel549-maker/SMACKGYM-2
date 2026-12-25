import Image from 'next/image'
import {
  ArrowRight,
  Check,
  Dumbbell,
  LineChart,
  ShieldCheck,
  Smartphone,
  Target,
  UserCheck,
} from 'lucide-react'
import { ButtonLink } from '@/components/ui/Button'
import { COACH_PLANNED_CAPABILITIES } from '@/lib/coaches'

const COACH_IMAGE =
  '/images/3edit-managed/pexels-rdne-stock-project-ec1bb8ba862ccbe70f8b.jpg'

const FEATURE_ICONS = [Dumbbell, Smartphone, LineChart, UserCheck, Target]

const PROGRAMME_EXAMPLES = [
  'Football pre-season strength and conditioning.',
  'Cricket performance programmes.',
  'Boxing conditioning.',
  'Sprint speed development.',
  'Strength and muscle building.',
  'Fat loss programmes.',
  'Endurance training.',
  'Mobility programmes.',
  'Sport-specific performance development.',
]

const COACH_PROMISES = [
  'Your programme structure and coaching expertise stay at the centre.',
  'Athletes get clear guidance and progress tracking in one place.',
  'SMACKGYM is building the technology, marketplace and distribution opportunities around you.',
]

export function CoachesLanding() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 h-[34rem] w-[34rem] rounded-full bg-lime/[0.06] blur-3xl"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.06fr_0.94fr] lg:gap-16 lg:px-10 lg:py-24">
          <div>
            <p className="eyebrow">SMACKGYM for Coaches</p>
            <h1 className="display-title mt-5 max-w-3xl text-[clamp(3.5rem,8vw,6.8rem)] text-white">
              Your expertise.
              <br />
              <span className="text-lime">Your business.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg">
              Create training programmes. Reach new customers. Build your
              coaching business with SMACKGYM.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/coaches/apply">
                Become a Founding Coach
                <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="#coach-platform" variant="secondary">
                See the planned platform
              </ButtonLink>
            </div>
            <div className="mt-8 flex flex-wrap gap-2.5">
              {[
                'Founding Coach Programme',
                'Applications reviewed',
                'Planned marketplace access',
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
                src={COACH_IMAGE}
                alt="Coach guiding an athlete through pad work in a gym"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 42vw"
                className="object-cover grayscale-[25%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
              <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/10 bg-ink/80 p-5 backdrop-blur-md sm:inset-x-6 sm:bottom-6">
                <p className="text-[0.62rem] font-bold uppercase tracking-[0.17em] text-lime">
                  Built for professional coaches
                </p>
                <p className="mt-3 font-display text-3xl uppercase leading-none text-white sm:text-4xl">
                  Create. Publish. Sell. Coach. Grow.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="coach-platform"
        className="scroll-mt-[72px] border-b border-line bg-[#0D0F0F] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <p className="eyebrow">The planned coaching platform</p>
              <h2 className="display-title mt-5 max-w-4xl text-5xl text-white sm:text-6xl lg:text-7xl">
                Focus on coaching.
                <br />
                <span className="text-lime">
                  We&apos;re building the technology.
                </span>
              </h2>
            </div>
            <div>
              <p className="max-w-lg text-base leading-7 text-muted">
                SMACKGYM is developing a platform where qualified coaches,
                personal trainers and sports performance specialists can
                create, publish and sell their own training programmes.
              </p>
              <p className="mt-4 text-xs leading-5 text-muted/70">
                Planned capabilities in development. Live marketplace payments
                are not active.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {COACH_PLANNED_CAPABILITIES.map((capability, index) => {
              const Icon = FEATURE_ICONS[index]
              return (
                <article
                  key={capability.title}
                  className="group rounded-2xl border border-line bg-surface p-6 transition hover:-translate-y-1 hover:border-lime/45 hover:shadow-glow"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-ink text-lime">
                      <Icon size={20} strokeWidth={2.2} aria-hidden="true" />
                    </span>
                    <span className="font-display text-3xl leading-none text-line transition group-hover:text-lime/70">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-3xl uppercase leading-none text-white">
                    {capability.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    {capability.description}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="border-b border-line py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20 lg:px-10">
          <div>
            <p className="eyebrow">Programmes built by experts</p>
            <h2 className="display-title mt-5 text-5xl text-white sm:text-6xl">
              Your methods.
              <br />
              <span className="text-lime">Your programmes.</span>
            </h2>
            <p className="mt-6 max-w-lg text-base leading-7 text-muted">
              Coaches will be able to offer programmes such as:
            </p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {PROGRAMME_EXAMPLES.map((programme) => (
                <li
                  key={programme}
                  className="flex items-start gap-2.5 text-sm leading-6 text-[#D7DDDA]"
                >
                  <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
                    <Check size={10} strokeWidth={3} aria-hidden="true" />
                  </span>
                  {programme}
                </li>
              ))}
            </ul>
            <p className="mt-7 rounded-2xl border border-line bg-surface p-5 text-sm leading-6 text-muted">
              Programmes may be three weeks, four weeks, six weeks, eight weeks,
              twelve weeks or another appropriate duration.
            </p>
          </div>

          <div className="space-y-4">
            {COACH_PROMISES.map((promise, index) => (
              <article
                key={promise}
                className="rounded-2xl border border-line bg-surface p-6 transition hover:border-lime/40 sm:p-7"
              >
                <span className="font-display text-4xl leading-none text-lime">
                  0{index + 1}
                </span>
                <p className="mt-4 text-lg font-semibold leading-7 text-white">
                  {promise}
                </p>
              </article>
            ))}

            <div className="flex items-start gap-3 rounded-2xl border border-lime/25 bg-lime/[0.06] p-5 sm:p-6">
              <ShieldCheck
                size={20}
                className="mt-0.5 shrink-0 text-lime"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-white">
                  Built responsibly before launch.
                </p>
                <p className="mt-2 text-sm leading-6 text-muted">
                  Coach verification, programme quality and safety review,
                  content ownership, refunds and commercial terms will be
                  confirmed before marketplace payments are enabled. SMACKGYM
                  does not guarantee sales, earnings or audience reach.
                </p>
              </div>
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
          <p className="eyebrow">Founding Coach Programme</p>
          <h2 className="display-title mt-5 text-5xl text-white sm:text-6xl lg:text-7xl">
            Help shape the future
            <br />
            <span className="text-lime">of coaching.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-muted">
            Apply to join the Founding Coach Programme and help SMACKGYM build
            the technology, marketplace and distribution opportunities that
            support professional coaches.
          </p>
          <div className="mt-8">
            <ButtonLink href="/coaches/apply">
              Become a Founding Coach
              <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}
