import Image from 'next/image'
import {
  ArrowRight,
  CalendarDays,
  Check,
  MessageSquare,
  ShieldCheck,
  Smartphone,
  Target,
  Trophy,
} from 'lucide-react'
import { ButtonLink } from '@/components/ui/Button'

const SOCCER_IMAGE =
  '/images/3edit-managed/pexels-stephen-leonardi-af7b0a1136a9d4b1fa0e.jpg'

const OPPORTUNITIES = [
  {
    number: '01',
    title: 'Test the early product',
    description:
      'Use an early version of SMACKGYM and explore how planned training, recovery and progress tools fit your routine.',
    Icon: Smartphone,
  },
  {
    number: '02',
    title: 'Share structured feedback',
    description:
      'Complete short weekly check-ins about what works, what feels confusing and where the experience falls short.',
    Icon: MessageSquare,
  },
  {
    number: '03',
    title: 'Shape future development',
    description:
      'Your observations help the team prioritise features and improve the product before a wider release.',
    Icon: Target,
  },
  {
    number: '04',
    title: 'Review your experience',
    description:
      'At the end of the pilot, reflect on your training habits, consistency and the usefulness of the early product.',
    Icon: Trophy,
  },
]

const PILOT_WEEKS = [
  {
    week: 'Week 01',
    title: 'Onboarding',
    description: 'Get set up, confirm your device and establish your baseline.',
  },
  {
    week: 'Week 02',
    title: 'Core testing',
    description: 'Use the early product through your normal training week.',
  },
  {
    week: 'Week 03',
    title: 'Feedback review',
    description: 'Share what helped, what did not and what felt missing.',
  },
  {
    week: 'Week 04',
    title: 'Final reflection',
    description: 'Complete your final check-in and optional interview.',
  },
]

const ELIGIBILITY = [
  'You are aged 18 or older and have a verified early-access registration.',
  'You train regularly or have a clear sports performance goal.',
  'You can commit to the proposed 28-day testing period.',
  'You are willing to provide structured weekly feedback.',
  'You understand that an application does not guarantee an invitation.',
]

export function FoundingLanding() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 h-[34rem] w-[34rem] rounded-full bg-lime/[0.06] blur-3xl"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:px-10 lg:py-24">
          <div>
            <p className="eyebrow">Founding Athlete Programme</p>
            <h1 className="display-title mt-5 max-w-3xl text-[clamp(3.7rem,8vw,7rem)] text-white">
              Become a
              <br />
              <span className="text-lime">Founding Athlete.</span>
            </h1>
            <p className="mt-6 font-display text-3xl uppercase leading-none text-white sm:text-4xl">
              200 athletes. One mission.
            </p>
            <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg">
              Help shape the future of SMACKGYM by participating in our early
              product testing programme. Test the product, share structured
              feedback and help decide what we build next.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/founding-athletes/apply">
                Apply now
                <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="#programme-details" variant="secondary">
                See what is involved
              </ButtonLink>
            </div>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {[
                'Applications reviewed',
                'Places limited',
                'No subscription purchase required',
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
                src={SOCCER_IMAGE}
                alt="Football players focused during a training session"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 42vw"
                className="object-cover grayscale-[35%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
              <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/10 bg-ink/80 p-5 backdrop-blur-md sm:inset-x-6 sm:bottom-6">
                <p className="text-[0.62rem] font-bold uppercase tracking-[0.17em] text-lime">
                  Proposed testing period
                </p>
                <div className="mt-3 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-display text-6xl leading-none text-white">
                      28
                    </p>
                    <p className="mt-1 text-xs text-muted">days</p>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-3xl leading-none text-white">
                      Weekly
                    </p>
                    <p className="mt-1 text-xs text-muted">structured feedback</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <p className="eyebrow">What you will do</p>
            <h2 className="display-title mt-4 text-5xl text-white sm:text-6xl">
              Built with athletes.
              <br />
              <span className="text-lime">Not just for them.</span>
            </h2>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {OPPORTUNITIES.map(({ number, title, description, Icon }) => (
              <article
                key={number}
                className="group rounded-2xl border border-line bg-surface p-6 transition hover:border-lime/45 sm:p-7"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-ink text-lime">
                    <Icon size={20} strokeWidth={2.2} aria-hidden="true" />
                  </span>
                  <span className="font-display text-3xl leading-none text-line transition group-hover:text-lime/70">
                    {number}
                  </span>
                </div>
                <h3 className="mt-7 text-xl font-bold text-white">{title}</h3>
                <p className="mt-3 max-w-lg text-sm leading-6 text-muted">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="programme-details"
        className="scroll-mt-[72px] border-b border-line bg-[#0D0F0F] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="eyebrow">The proposed pilot</p>
              <h2 className="display-title mt-4 text-5xl text-white sm:text-6xl">
                28 days.
                <br />
                Four clear stages.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-7 text-muted sm:text-base">
                The exact testing plan will be confirmed with invited athletes.
                The proposed structure keeps the commitment clear and
                manageable.
              </p>
              <div className="mt-7 rounded-2xl border border-line bg-surface p-5">
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    size={19}
                    className="mt-0.5 shrink-0 text-lime"
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-6 text-muted">
                    <strong className="text-white">
                      Participation does not require purchasing a subscription.
                    </strong>{' '}
                    Applications are reviewed before any invitation is issued.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {PILOT_WEEKS.map((stage, index) => (
                <div
                  key={stage.week}
                  className="grid grid-cols-[auto_1fr] items-start gap-4 rounded-2xl border border-line bg-surface p-5 transition hover:border-lime/40 sm:gap-6 sm:p-6"
                >
                  <div className="flex flex-col items-center">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-lime/30 bg-lime/10 font-display text-lg leading-none text-lime">
                      {index + 1}
                    </span>
                    {index < PILOT_WEEKS.length - 1 ? (
                      <span className="mt-2 h-8 w-px bg-line" />
                    ) : null}
                  </div>
                  <div>
                    <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-lime">
                      {stage.week}
                    </p>
                    <h3 className="mt-1.5 text-lg font-bold text-white">
                      {stage.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-6 text-muted">
                      {stage.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-10">
          <div>
            <p className="eyebrow">Before you apply</p>
            <h2 className="display-title mt-4 text-5xl text-white sm:text-6xl">
              Who can take part?
            </h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-muted">
              We are looking for adults who train with purpose and can give
              honest, specific feedback. You do not need to be a professional
              athlete, and selection is never based on willingness to purchase.
            </p>
            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-lime/25 bg-lime/[0.06] p-5">
              <CalendarDays
                size={19}
                className="mt-0.5 shrink-0 text-lime"
                aria-hidden="true"
              />
              <p className="text-sm leading-6 text-muted">
                <strong className="text-white">
                  Verified early-access registration is required before
                  submitting an application.
                </strong>{' '}
                It takes about a minute and stays separate from your assessment
                score.
              </p>
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-line bg-surface p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-lime">
              Basic eligibility
            </p>
            <ul className="mt-6 space-y-4">
              {ELIGIBILITY.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-6 text-[#D7DDDA]"
                >
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
                    <Check size={12} strokeWidth={3} aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 border-t border-line pt-7">
              <ButtonLink
                href="/founding-athletes/apply"
                className="w-full"
              >
                Apply now
                <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
              </ButtonLink>
              <p className="mt-4 text-center text-xs leading-5 text-muted/70">
                Not on the early-access list yet? You can register first on the
                next screen.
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
          <p className="eyebrow">Limited places</p>
          <h2 className="display-title mt-5 text-5xl text-white sm:text-6xl lg:text-7xl">
            Help build what
            <br />
            <span className="text-lime">comes next.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-muted">
            Applications are reviewed before invitations are issued. Submitting
            an application does not guarantee a place in the programme.
          </p>
          <div className="mt-8">
            <ButtonLink href="/founding-athletes/apply">
              Apply now
              <ArrowRight size={16} strokeWidth={2.7} aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}
