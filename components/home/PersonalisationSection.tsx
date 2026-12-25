const STEPS = [
  { number: '01', text: 'Tell us about yourself.' },
  { number: '02', text: 'Get your personal plan.' },
  { number: '03', text: 'Train and track your progress.' },
  { number: '04', text: 'Know what to do next.' },
]

export function PersonalisationSection() {
  return (
    <section
      id="personalisation"
      className="relative scroll-mt-[72px] overflow-hidden border-b border-line py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-20 lg:px-10">
        <div>
          <p className="eyebrow">05 / Personalisation</p>
          <h2 className="display-title mt-5 max-w-2xl text-5xl text-white sm:text-6xl lg:text-7xl">
            Your goal.
            <br />
            Your plan.
            <br />
            <span className="text-lime">Your next step.</span>
          </h2>
          <div className="mt-6 max-w-xl space-y-3 text-base leading-7 text-muted sm:text-lg">
            <p>Everyone is different. Your training should be too.</p>
            <p>
              SMACKGYM is being built to understand your needs and adapt your
              training as you progress.
            </p>
          </div>
          <p className="mt-10 font-display text-3xl uppercase leading-none text-lime sm:text-4xl">
            Built around you.
          </p>
        </div>

        <ol className="border-y border-line">
          {STEPS.map((step) => (
            <li
              key={step.number}
              className="grid grid-cols-[auto_auto_1fr] items-start gap-3 border-b border-line py-6 last:border-b-0 sm:gap-5 sm:py-7"
            >
              <span className="font-mono text-xs font-bold tracking-[0.14em] text-lime sm:text-sm">
                {step.number}
              </span>
              <span aria-hidden="true" className="text-line">
                —
              </span>
              <h3 className="font-display text-2xl uppercase leading-[0.98] text-white sm:text-3xl lg:text-4xl">
                {step.text}
              </h3>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
