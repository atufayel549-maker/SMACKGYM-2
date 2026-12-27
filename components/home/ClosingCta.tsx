import { HomeEarlyAccessForm } from '@/components/home/HomeEarlyAccessForm'

export function ClosingCta() {
  return (
    <section
      id="early-access"
      className="relative scroll-mt-[72px] overflow-hidden border-b border-line py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/[0.07] blur-3xl"
      />
      <div className="relative mx-auto max-w-5xl px-5 text-center sm:px-8">
        <p className="eyebrow">09 / Join the waiting list</p>
        <h2 className="display-title mx-auto mt-5 max-w-4xl text-5xl text-white sm:text-6xl lg:text-7xl">
          Be first.
          <br />
          <span className="text-lime">Join the list.</span>
        </h2>
        <div className="mx-auto mt-6 max-w-2xl space-y-3 text-base leading-7 text-muted sm:text-lg">
          <p>
            Experience personalised training, nutrition and recovery guidance
            built around your goals.
          </p>
          <p>
            Join with your email. No profile or questions are needed for the
            waiting list. Want 30 days free? Use the separate two-step link below.
          </p>
        </div>

        <HomeEarlyAccessForm />

        <p className="mt-5 text-xs font-semibold text-[#D7DDDA]">
          No payment required. No automatic subscription commitment.
        </p>
        <p className="mx-auto mt-2 max-w-2xl text-xs leading-5 text-muted/70">
          The free 30-day period begins when eligible app access is activated,
          not when you join the waiting list. SMACKGYM is not yet available.
        </p>
      </div>
    </section>
  )
}
