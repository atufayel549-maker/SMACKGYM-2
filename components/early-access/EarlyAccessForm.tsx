'use client'

import { HomeEarlyAccessForm } from '@/components/home/HomeEarlyAccessForm'

export function EarlyAccessForm() {
  return (
    <section className="relative overflow-hidden py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <p className="eyebrow">Join the waiting list</p>
        <h1 className="display-title mt-5 text-5xl text-white sm:text-7xl">
          Be first to know.
          <br />
          <span className="text-lime">Keep it simple.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg">
          Leave your email and confirm you are 18 or older. No profile or
          questionnaire is needed to join the SMACKGYM waiting list.
        </p>
        <div className="mt-8 rounded-[1.75rem] border border-line bg-surface p-5 sm:p-8">
          <p className="text-xs font-semibold text-muted">
            Preview only: details stay in this tab. No real lead is saved and no email is sent.
          </p>
          <HomeEarlyAccessForm />
        </div>
        <div className="mt-9 rounded-2xl border border-lime/25 bg-lime/[0.05] p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white">Want 30 days free?</h2>
          <p className="mx-auto mb-6 mt-3 max-w-xl text-sm leading-6 text-muted">
            Build your performance profile and answer our five questions.
            The claim link unlocks only when both steps are complete.
            Your free period begins when eligible app access is activated.
          </p>
        </div>
      </div>
    </section>
  )
}
