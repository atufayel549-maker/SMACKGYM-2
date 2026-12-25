import {
  BookOpen,
  Dumbbell,
  LineChart,
  Moon,
  Utensils,
} from 'lucide-react'
import { cn } from '@/lib/cn'

const ECOSYSTEM = [
  {
    number: '01',
    title: 'Train',
    description: 'Know what to train.',
    Icon: Dumbbell,
    span: 'lg:col-span-2',
  },
  {
    number: '02',
    title: 'Fuel',
    description: 'Know how to fuel your goals.',
    Icon: Utensils,
    span: 'lg:col-span-2',
  },
  {
    number: '03',
    title: 'Recover',
    description: 'Know when to push and when to recover.',
    Icon: Moon,
    span: 'lg:col-span-2',
  },
  {
    number: '04',
    title: 'Learn',
    description: 'Know how to train correctly.',
    Icon: BookOpen,
    span: 'lg:col-span-3',
  },
  {
    number: '05',
    title: 'Progress',
    description: 'Know how to keep improving.',
    Icon: LineChart,
    span: 'lg:col-span-3',
  },
]

export function EcosystemSection() {
  return (
    <section
      id="how-it-works"
      className="relative scroll-mt-[72px] overflow-hidden border-b border-line bg-[#0D0F0F] py-20 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-lime/[0.045] to-transparent"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="eyebrow">06 / The ecosystem</p>
            <h2 className="display-title mt-5 max-w-3xl text-5xl text-white sm:text-6xl lg:text-7xl">
              Your personal coach.
              <br />
              <span className="text-lime">All in one place.</span>
            </h2>
          </div>
          <div className="lg:pb-1">
            <p className="max-w-lg text-base leading-7 text-muted">
              SMACKGYM is being built to bring training, nutrition, recovery,
              learning and progress into one connected coaching experience.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-[0.64rem] font-bold uppercase tracking-[0.14em] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              Planned product capabilities
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {ECOSYSTEM.map(({ number, title, description, Icon, span }) => (
            <article
              key={title}
              className={cn(
                'group relative min-h-[220px] overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-surface to-[#151818] p-6 transition duration-300 hover:-translate-y-1 hover:border-lime/55 hover:shadow-glow sm:p-7',
                span,
              )}
            >
              <div
                aria-hidden="true"
                className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-lime/[0.04] blur-2xl transition group-hover:bg-lime/[0.09]"
              />
              <div className="relative flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-ink text-lime transition group-hover:border-lime/40">
                  <Icon size={22} strokeWidth={2.1} aria-hidden="true" />
                </div>
                <span className="font-display text-4xl leading-none text-line transition group-hover:text-lime/70">
                  {number}
                </span>
              </div>
              <div className="relative mt-8">
                <p className="text-[0.6rem] font-bold uppercase tracking-[0.18em] text-muted/70">
                  Planned capability
                </p>
                <h3 className="mt-2 font-display text-4xl uppercase leading-none text-white sm:text-5xl">
                  {title}
                </h3>
                <p className="mt-4 max-w-md text-base font-medium leading-6 text-[#D7DDDA]">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <p className="font-display text-3xl uppercase leading-none text-white sm:text-4xl">
            Know what to do <span className="text-lime">next.</span>
          </p>
          <p className="max-w-md text-xs leading-5 text-muted/70">
            These are planned capabilities in development for the SMACKGYM app,
            not features currently available for purchase.
          </p>
        </div>
      </div>
    </section>
  )
}
