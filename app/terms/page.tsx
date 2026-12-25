import type { Metadata } from 'next'
import { LegalPage, type LegalSection } from '@/components/LegalPage'

export const metadata: Metadata = {
  title: 'Terms of Use',
  description:
    'Draft terms of use for the SMACKGYM pre-launch demonstration website.',
}

const TERMS_SECTIONS: LegalSection[] = [
  {
    id: 'demo-terms',
    heading: '1. Demonstration website',
    paragraphs: [
      'These draft terms govern use of the SMACKGYM pre-launch demonstration website. SMACKGYM is an app-based personal fitness and sports performance coaching product in development.',
      'The website is provided to explain the planned product, demonstrate the intended customer journeys and collect feedback during pre-launch research. It is not a live commercial training service, medical service or completed app subscription.',
    ],
  },
  {
    id: 'eligibility',
    heading: '2. Adult audience and eligibility',
    paragraphs: [
      'The initial assessment and proposed pilot are intended for people aged 18 or older. By confirming your age and continuing into the assessment, early-access or Founding Athlete journeys, you confirm that you meet this requirement.',
      'Visitors under 18 may browse public information but must not submit personal assessment answers or apply to the adult pilot.',
    ],
  },
  {
    id: 'simulation',
    heading: '3. Simulated services and no real submissions',
    paragraphs: [
      'Waitlist registration, email verification, research submission and Founding Athlete application screens are simulations. No email is sent, no payment is taken and no real customer database is updated through this demo.',
      'You should not enter sensitive personal, medical, financial or confidential information into the demonstration forms. Demo state stays in memory for the current browser tab and can be cleared with the Reset Demo control or by reloading the page.',
    ],
  },
  {
    id: 'assessment',
    heading: '4. Performance Assessment and score',
    paragraphs: [
      'The Performance Score is a self-reported training habits assessment based on the answers you choose during the demo. It is not a scientifically validated measurement of athletic ability, medical condition, injury risk or readiness to train.',
      'Scores and recommendations are general educational information only. They do not replace advice from a qualified coach, doctor, physiotherapist, dietitian or other appropriate professional. Do not delay seeking professional advice because of information on this website.',
    ],
  },
  {
    id: 'early-access',
    heading: '5. Early access and verification',
    paragraphs: [
      'Joining the early-access waiting list in a future live service may require a valid email address and confirmation that you are aged 18 or older. Marketing consent will remain optional and separate from waiting-list registration.',
      'A place on the waiting list does not create a contract, guarantee access to a particular feature, guarantee a launch date or guarantee selection for any testing programme.',
    ],
  },
  {
    id: 'research-price',
    heading: '6. Customer Discovery research and price ranges',
    paragraphs: [
      'Customer Discovery questions are optional market research. Skipping individual questions or the whole questionnaire does not affect an early-access registration.',
      'Spending and willingness-to-pay ranges are used to understand current costs and affordability. Research amounts are shown in USD for this demonstration, with future localisation planned by country and currency. They are not confirmed SMACKGYM prices, offers, quotes or purchase commitments, and no final pricing, billing term or subscription plan has been agreed.',
    ],
  },
  {
    id: 'founding-programme',
    heading: '7. Founding Athlete Programme',
    paragraphs: [
      'The Founding Athlete Programme is a proposed early product-testing initiative for a limited group of adults. The proposed testing period is 28 days and may involve product access, weekly feedback and an optional interview.',
      'Submitting an application does not mean you have been accepted. Applications are reviewed before invitations are issued, places are limited and SMACKGYM may decline or postpone applications at its discretion.',
      'Participation does not require purchasing a subscription, and selection is not based on willingness to purchase. The programme remains subject to change as the early product and testing plan develop.',
    ],
  },
  {
    id: 'planned-features',
    heading: '8. Planned product capabilities',
    paragraphs: [
      'Training, nutrition, recovery, learning and progress features described on this website are planned capabilities in development. They are not presented as currently available features, and their scope, timing, platform support or availability may change.',
      'Nothing on this website should be interpreted as a launch date, service-level commitment, accuracy guarantee or promise that a particular feature will be included in a future release.',
    ],
  },
  {
    id: 'acceptable-use',
    heading: '9. Acceptable use',
    bullets: [
      'Do not attempt to interfere with, disrupt or gain unauthorised access to the website or its supporting infrastructure.',
      'Do not submit another person’s private information without their authorisation.',
      'Do not scrape, copy, republish or misuse website content, branding or demonstration assets except as permitted by applicable law.',
      'Do not use the website for unlawful, deceptive, harmful or abusive purposes.',
    ],
  },
  {
    id: 'content-liability',
    heading: '10. Content, third-party links and liability',
    paragraphs: [
      'SMACKGYM and its branding, copy, visual design and demonstration logic are protected by applicable intellectual property laws. Third-party names, platforms and images remain the property of their respective owners.',
      'Any third-party links are provided for convenience and do not imply endorsement. This pre-launch website is provided on an “as available” basis for demonstration and research; to the extent permitted by law, SMACKGYM is not liable for losses arising solely from reliance on the demo.',
      'Nothing in these draft terms excludes liability that cannot lawfully be excluded.',
    ],
  },
  {
    id: 'changes-law',
    heading: '11. Changes and governing law',
    paragraphs: [
      'These terms are a pre-launch draft and will be reviewed before any commercial launch, paid service or live personal-data collection. Updated terms will be published with the live service.',
      'The final governing law, dispute-resolution process and contact details have not yet been confirmed and will be added before launch.',
    ],
  },
]

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Terms of use"
      title="Terms of use"
      description="Draft terms for using the SMACKGYM pre-launch demonstration, assessment, research and Founding Athlete application journeys."
      lastUpdated="December 2026"
      sections={TERMS_SECTIONS}
    />
  )
}
