import { ChevronDown } from 'lucide-react'

const FAQ_ITEMS = [
  {
    question: 'What is SMACKGYM?',
    answer:
      'SMACKGYM is an app-based personal fitness and sports performance coach being built to bring personalised training, nutrition, recovery, sports education and performance tracking into one connected ecosystem.',
  },
  {
    question: 'Who is SMACKGYM designed for?',
    answer:
      'It is being designed for individuals, athletes, professional coaches and sports organisations. The homepage journey is for people who want more structure than a generic workout library; coaches and organisations have dedicated pages for their own journeys.',
  },
  {
    question: 'Do I need to be a professional athlete?',
    answer:
      'No. The early experience is being shaped for athletes and active people across different levels, from people building foundational habits to competitive and semi-professional performers.',
  },
  {
    question: 'Is the Performance Check free?',
    answer:
      'Yes. The self-reported Performance Check is free, and your Personal Performance Report appears immediately after completion. You do not need an account or an email address to see your report.',
  },
  {
    question: 'How do I unlock 30 days free?',
    answer:
      'Complete your Performance Check and your five-question Training Profile, then register and verify your email to claim and save your future entitlement. The free 30-day period begins when eligible app access is activated, not when you join the waiting list.',
  },
  {
    question: 'When will the SMACKGYM app be available?',
    answer:
      'No public launch date has been confirmed, and the app is not yet available. Your 30-day entitlement can be saved now and will begin only when eligible app access is activated.',
  },
  {
    question: 'What happens during the free 30 days?',
    answer:
      'The complimentary experience is planned to include your Personal Performance Report, Digital Performance Passport, personalised training guidance, nutrition and recovery guidance, exercise demonstrations and progress tracking. We will invite voluntary feedback at five intervals across the 30 days. Continued access never depends on giving positive feedback.',
  },
  {
    question: 'How does the Founding Athlete Programme work?',
    answer:
      'Adults on the verified early-access list can apply to take part in a proposed 28-day early product testing period. Applications are reviewed before invitations are issued, places are limited and participation does not require purchasing a subscription.',
  },
  {
    question: 'Will there be a subscription?',
    answer:
      'No payment is required for the 30-day experience and there is no automatic subscription commitment. You will not be charged automatically when the free period ends. SMACKGYM is exploring future subscription options, but no final price or plan has been confirmed. Training Profile price ranges are research only and never affect recommendations or eligibility.',
  },
]

export function FaqSection() {
  return (
    <section
      id="faq"
      className="relative scroll-mt-[72px] border-b border-line bg-[#0D0F0F] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20 lg:px-10">
        <div>
          <p className="eyebrow">12 / FAQ</p>
          <h2 className="display-title mt-5 text-5xl text-white sm:text-6xl">
            The details.
            <br />
            <span className="text-lime">Clear and simple.</span>
          </h2>
          <p className="mt-6 max-w-sm text-base leading-7 text-muted">
            Straight answers about the product, Performance Check, 30-day
            experience and early testing programme.
          </p>
        </div>

        <div className="border-t border-line">
          {FAQ_ITEMS.map((item) => (
            <details key={item.question} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-6 text-left text-base font-semibold text-white transition hover:text-lime sm:text-lg [&::-webkit-details-marker]:hidden">
                {item.question}
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-muted transition group-open:rotate-180 group-open:border-lime/40 group-open:text-lime">
                  <ChevronDown size={16} aria-hidden="true" />
                </span>
              </summary>
              <p className="max-w-2xl pb-6 pr-10 text-sm leading-7 text-muted sm:text-base">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
