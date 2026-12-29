import type { Metadata } from 'next'
import { LegalPage, type LegalSection } from '@/components/LegalPage'

export const metadata: Metadata = {
  openGraph: {
    images: [{ url: "/images/3edit-managed/chatgpt-image-27-sept-2026-18-35-25-590a215cd245f8c41640.png", width: 1200, height: 630 }],
    title: "SMACKGYM Pre-Launch Terms",
    description: "See how the SMACKGYM demo works: review rules for the Performance Check, 30-day trial, and coach applications.",
  },
  keywords: "smackgym terms of use, pre-launch demo terms, performance check, 30-day experience, coach applications",
  title: { absolute: "Terms of Use — SMACKGYM"},
  description:
    "Read the draft terms for the SMACKGYM pre-launch demo, covering assessments, 30-day access, and application journeys.",
}

const TERMS_SECTIONS: LegalSection[] = [
  {
    id: 'demo-terms',
    heading: '1. Demonstration website',
    paragraphs: [
      'These draft terms govern use of the SMACKGYM pre-launch demonstration website. SMACKGYM is an app-based personal fitness and sports performance coaching ecosystem in development for individuals, athletes, professional coaches and sports organisations.',
      'The website explains the planned product, demonstrates three independent journeys and collects pre-launch research. It is not a live commercial training service, medical service, completed app subscription or operational coach marketplace.',
    ],
  },
  {
    id: 'eligibility',
    heading: '2. Adult audience and eligibility',
    paragraphs: [
      'The Performance Check, 30-day experience, Founding Athlete Programme and professional application journeys are intended for people aged 18 or older. By confirming your age and continuing, you confirm that you meet this requirement.',
      'Visitors under 18 may browse public information but must not submit personal assessment answers, Training Profile responses or professional applications.',
    ],
  },
  {
    id: 'simulation',
    heading: '3. Simulated services and no real submissions',
    paragraphs: [
      'Performance Check results, Training Profile submission, email verification, 30-day entitlement, Founding Athlete, Founding Coach and organisation partnership screens are simulations. No email is sent, no payment is taken and no real customer database is updated through this demo.',
      'You should not enter sensitive personal, medical, financial or confidential information into the demonstration forms. Demo state stays in memory for the current browser tab and can be cleared with the Reset Demo control or by reloading the page.',
    ],
  },
  {
    id: 'assessment',
    heading: '4. Performance Check and Personal Performance Report',
    paragraphs: [
      'The Performance Check and Performance Score are self-reported training habits assessments based on the answers you choose. Your Personal Performance Report is displayed immediately after assessment completion and remains available without registration.',
      'The report is not a scientifically validated measurement of athletic ability, medical condition, injury risk or readiness to train.',
      'Scores and recommendations are general educational information only. They do not replace advice from a qualified coach, doctor, physiotherapist, dietitian or other appropriate professional. Do not delay seeking professional advice because of information on this website.',
    ],
  },
  {
    id: 'early-access',
    heading: '5. 30-day SMACKGYM experience',
    paragraphs: [
      'The planned offer is 30 days of complimentary access to eligible SMACKGYM app features. To claim and save the future entitlement, you must complete both the Performance Check and the five-question Training Profile, register as an adult and verify your email address.',
      'The 30-day period begins only when eligible app access is activated. It does not begin when you register or join the waiting list. The app is not yet available, and no launch date is guaranteed.',
      'No payment is required for the 30-day experience, and there is no automatic subscription commitment. You will not be charged automatically when the complimentary period ends. Any future paid plan would require clear, separate agreement.',
      'Access to particular features, activation timing and availability may depend on the product testing stage, device support and eligibility.',
    ],
  },
  {
    id: 'research-price',
    heading: '6. Training Profile research and price ranges',
    paragraphs: [
      'The Training Profile is both a personalisation step and optional market research. You can skip individual questions or all five questions, and your answers also help SMACKGYM improve its product.',
      'Joining the waiting list does not require a profile or questionnaire. To unlock the 30-day experience, complete the Performance Check and choose an answer for all five Training Profile questions. Skipped questions must be answered before the reward unlocks. Written details are optional. Any listed answer counts, including “Prefer not to say”; spending and price choices never affect eligibility, and positive feedback is never required.',
      'Spending and willingness-to-pay ranges are used only to understand current costs and affordability in aggregate. Research amounts are shown in USD for this demonstration, with future localisation planned by country and currency. They are not confirmed SMACKGYM prices, offers, quotes or purchase commitments.',
      'No final pricing, billing term, commission rate or subscription plan has been approved.',
    ],
  },
  {
    id: 'feedback',
    heading: '7. Voluntary feedback and product analytics',
    paragraphs: [
      'During a future 30-day experience, SMACKGYM may invite voluntary feedback at five intervals: days 1–7 for onboarding and usability; days 8–14 for training relevance and personalisation; days 15–21 for engagement, consistency and missing features; days 22–28 for satisfaction and perceived value; and days 29–30 for final feedback and future subscription interest.',
      'Feedback is voluntary at every interval. Skipping a request or giving critical feedback will never remove access, shorten the experience or change the expiry date.',
      'Product analytics will be used only with appropriate consent and to understand actual product behaviour. Analytics consent remains separate from registration, reward eligibility and marketing consent.',
    ],
  },
  {
    id: 'founding-programme',
    heading: '8. Founding Athlete Programme',
    paragraphs: [
      'The Founding Athlete Programme is a proposed early product-testing initiative for a limited group of adults. The proposed testing period is 28 days and may involve product access, weekly feedback and an optional interview.',
      'Submitting an application does not mean you have been accepted. Applications are reviewed before invitations are issued, places are limited and SMACKGYM may decline or postpone applications at its discretion.',
      'Participation does not require purchasing a subscription, and selection is not based on willingness to purchase. The programme remains subject to change as the early product and testing plan develop.',
    ],
  },
  {
    id: 'professional-applications',
    heading: '9. Founding Coach and organisation partnerships',
    paragraphs: [
      'Submitting a Founding Coach application does not approve you as a coach, verify your qualifications, create a storefront or grant access to the marketplace. Applications are reviewed by the SMACKGYM team, and qualifications and certifications are checked separately before any approval.',
      'Submitting an organisation partnership enquiry does not guarantee a partnership, pilot place, commercial agreement or access to unreleased technology. Any pilot or partnership would be agreed separately with clear privacy, access and participation terms.',
      'SMACKGYM does not guarantee sales, earnings, customers, audience reach or commercial outcomes for coaches or organisations.',
      'Coach and organisation journeys create separate records from individual users and are subject to their own review, verification and approval steps.',
    ],
  },
  {
    id: 'planned-features',
    heading: '10. Planned marketplace and product capabilities',
    paragraphs: [
      'Training, nutrition, recovery, learning, progress and organisation features described on this website are planned capabilities in development. They are not presented as currently available features, and their scope, timing, platform support or availability may change.',
      'A future coach marketplace is planned to support verified coach profiles, storefronts, programme creation and pricing, exercise demonstrations, publishing and approval, purchases, secure payments, payouts, reviews, refunds, safety review, content ownership and access permissions. It is not operational.',
      'Live marketplace payments and commission arrangements will not be activated until commercial terms, coach verification, programme safety standards and legal requirements have been approved and published. No commission rates have been announced.',
      'Nothing on this website should be interpreted as a launch date, service-level commitment, accuracy guarantee or promise that a particular feature will be included in a future release.',
    ],
  },
  {
    id: 'acceptable-use',
    heading: '11. Acceptable use',
    bullets: [
      'Do not attempt to interfere with, disrupt or gain unauthorised access to the website or its supporting infrastructure.',
      'Do not submit another person’s private information without their authorisation.',
      'Do not scrape, copy, republish or misuse website content, branding or demonstration assets except as permitted by applicable law.',
      'Do not use the website for unlawful, deceptive, harmful or abusive purposes.',
    ],
  },
  {
    id: 'content-liability',
    heading: '12. Content, third-party links and liability',
    paragraphs: [
      'SMACKGYM and its branding, copy, visual design and demonstration logic are protected by applicable intellectual property laws. Third-party names, platforms and images remain the property of their respective owners.',
      'Any third-party links are provided for convenience and do not imply endorsement. This pre-launch website is provided on an “as available” basis for demonstration and research; to the extent permitted by law, SMACKGYM is not liable for losses arising solely from reliance on the demo.',
      'Nothing in these draft terms excludes liability that cannot lawfully be excluded.',
    ],
  },
  {
    id: 'changes-law',
    heading: '13. Changes and governing law',
    paragraphs: [
      'These terms are a pre-launch draft and will be reviewed before any commercial launch, paid service or live personal-data collection. Updated terms will be published with the live service.',
      'The final governing law, dispute-resolution process and contact details have not yet been confirmed and will be added before launch.',
    ],
  },
]

export default function TermsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Pre-Launch Terms of Use — SMACKGYM",
            description:
              "Draft terms for the SMACKGYM pre-launch demonstration and its assessment, access and application journeys.",
            url: "/",
          }),
        }}
      />
      <LegalPage
      eyebrow="Terms of use"
      title="Terms of use"
      description="Draft terms for using the SMACKGYM pre-launch demonstration, Performance Check, Training Profile, 30-day experience, coach and organisation application journeys."
      lastUpdated="December 2026"
      sections={TERMS_SECTIONS}
      />
    </>
  )
}
