import Image from 'next/image'

const FOOTBALL_IMAGE =
  '/images/3edit-managed/pexels-stephen-leonardi-af7b0a1136a9d4b1fa0e.jpg'
const CRICKET_IMAGE =
  '/images/3edit-managed/pexels-princeton-dsouza-98986c12ed03c2e7f4eb.jpg'
const AGILITY_IMAGE =
  '/images/3edit-managed/pexels-franco-monsalvo-7e41c8033a5c052fa5db.jpg'

const BENEFITS = [
  'Get fitter.',
  'Build muscle.',
  'Build strength.',
  'Lose weight.',
  'Build stamina.',
  'Get faster.',
  'Move better.',
  'Perform better.',
]

const SPORTS = [
  'General fitness',
  'Football',
  'Cricket',
  'Boxing',
  'Running',
  'Basketball',
  'Badminton',
  'Rugby',
  'Tennis',
  'Cycling',
  'Other sports',
]

export function MultiSportSection() {
  return (
    <section
      id="sports"
      className="relative scroll-mt-[72px] overflow-hidden border-b border-line py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <div>
            <p className="eyebrow">07 / Fitness &amp; multi-sport performance</p>
            <h2 className="display-title mt-5 max-w-2xl text-5xl text-white sm:text-6xl lg:text-7xl">
              Whatever your sport.
              <br />
              <span className="text-lime">Whatever your goal.</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg">
              From your first workout to your next competition, get guidance
              built around you.
            </p>
            <p className="mt-5 max-w-xl text-sm font-semibold leading-6 text-[#D7DDDA] sm:text-base">
              Designed for beginners, fitness enthusiasts and competitive
              athletes.
            </p>
            <p className="mt-7 max-w-xl text-sm leading-7 text-muted">
              {SPORTS.map((sport, index) => (
                <span key={sport}>
                  {index > 0 ? (
                    <span className="mx-2 text-line" aria-hidden="true">
                      ·
                    </span>
                  ) : null}
                  {sport}
                </span>
              ))}
            </p>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-10 rounded-full bg-lime/[0.04] blur-3xl"
            />
            <div className="relative grid grid-cols-[1.15fr_0.85fr] gap-3 sm:gap-4">
              <div className="relative min-h-[28rem] overflow-hidden rounded-2xl border border-line bg-surface sm:min-h-[34rem]">
                <Image
                  src={FOOTBALL_IMAGE}
                  alt="Footballer controlling the ball during an outdoor training session"
                  fill
                  sizes="(max-width: 1024px) 55vw, 28vw"
                  className="object-cover grayscale transition duration-700 hover:scale-[1.03] hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-ink/10" />
                <p className="absolute bottom-5 left-5 right-5 font-display text-2xl uppercase leading-none text-white">
                  Built for your game.
                </p>
              </div>
              <div className="grid grid-rows-2 gap-3 sm:gap-4">
                <div className="relative overflow-hidden rounded-2xl border border-line bg-surface">
                  <Image
                    src={CRICKET_IMAGE}
                    alt="Cricket players competing on a field"
                    fill
                    sizes="(max-width: 1024px) 35vw, 18vw"
                    className="object-cover transition duration-700 hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                  <p className="absolute bottom-4 left-4 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-lime">
                    Sport-specific
                  </p>
                </div>
                <div className="relative overflow-hidden rounded-2xl border border-line bg-surface">
                  <Image
                    src={AGILITY_IMAGE}
                    alt="Athlete performing agility ladder drills on a training field"
                    fill
                    sizes="(max-width: 1024px) 35vw, 18vw"
                    className="object-cover transition duration-700 hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                  <p className="absolute bottom-4 left-4 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-lime">
                    Every level
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 border-y border-line">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((benefit) => (
              <div
                key={benefit}
                className="border-b border-line px-0 py-6 odd:pr-4 even:border-l even:border-line even:pl-4 lg:border-b-0 lg:border-l lg:border-line lg:px-6 lg:first:border-l-0 lg:first:pl-0"
              >
                <span className="block h-1 w-7 rounded-full bg-lime" />
                <p className="mt-4 font-display text-2xl uppercase leading-none text-white sm:text-3xl">
                  {benefit}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
