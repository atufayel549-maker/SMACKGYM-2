import Image from 'next/image'
import { cn } from '@/lib/cn'

const BOXING_IMAGE =
  '/images/3edit-managed/pexels-rdne-stock-project-ec1bb8ba862ccbe70f8b.jpg'
const BOXER_IMAGE =
  '/images/3edit-managed/pexels-yaroslav-shuraev-5a037738349edb2a12b3.jpg'

const VISUAL_QUESTIONS = [
  { number: '01', text: 'What should I train today?' },
  { number: '02', text: 'Am I doing it right?' },
  { number: '03', text: 'How do I keep improving?' },
]

export function ProblemSection() {
  return (
    <section className="relative overflow-hidden border-b border-line py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div>
            <p className="eyebrow">04 / Problem &amp; solution</p>
            <h2 className="display-title mt-5 max-w-2xl text-5xl text-white sm:text-6xl lg:text-7xl">
              Stop guessing.
              <br />
              <span className="text-lime">Start progressing.</span>
            </h2>
            <div className="mt-6 max-w-xl space-y-3 text-base leading-7 text-muted sm:text-lg">
              <p>
                You want to get better. But knowing what to do isn&apos;t always
                easy.
              </p>
              <p>SMACKGYM is being built to guide you every step of the way.</p>
            </div>

            <p className="mt-10 max-w-lg font-display text-3xl uppercase leading-[0.96] text-white sm:text-4xl">
              One personal coach.
              <br />
              <span className="text-lime">A clear next step.</span>
            </p>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-10 rounded-full bg-lime/[0.045] blur-3xl"
            />
            <div className="relative grid grid-cols-[1.25fr_0.75fr] items-start gap-4">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-surface">
                <Image
                  src={BOXING_IMAGE}
                  alt="Boxer working on pad drills with a coach in a gym"
                  fill
                  sizes="(max-width: 1024px) 60vw, 30vw"
                  className="object-cover grayscale transition duration-700 hover:scale-[1.03] hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                <p className="absolute bottom-5 left-5 right-5 font-display text-2xl uppercase leading-none text-white">
                  Performance is a system.
                </p>
              </div>
              <div className="relative mt-14 aspect-[3/4] overflow-hidden rounded-2xl border border-line bg-surface">
                <Image
                  src={BOXER_IMAGE}
                  alt="Female boxer practising punches in a dimly lit gym"
                  fill
                  sizes="(max-width: 1024px) 35vw, 18vw"
                  className="object-cover transition duration-700 hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent" />
                <p className="absolute bottom-5 left-5 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-lime">
                  Every sport
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid border-y border-line md:grid-cols-3">
          {VISUAL_QUESTIONS.map((question, index) => (
            <article
              key={question.number}
              className={cn(
                'relative py-7 sm:py-8',
                index > 0 && 'border-t border-line md:border-l md:border-t-0',
                index > 0 ? 'md:px-8' : 'md:pr-8',
                index < VISUAL_QUESTIONS.length - 1 && 'md:pr-8',
              )}
            >
              <span className="font-mono text-xs font-bold tracking-[0.14em] text-lime">
                {question.number}
              </span>
              <h3 className="mt-3 font-display text-2xl uppercase leading-none text-white sm:text-3xl lg:text-[2.1rem]">
                {question.text}
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
