import type { Metadata } from 'next'
import { LegalPage, type LegalSection } from '@/components/LegalPage'

export const metadata: Metadata = {
  openGraph: {
    title: "How SMACKGYM Handles Your Demo Information",
    description: "Using the SMACKGYM pre-launch demo? See what happens to your answers now and what privacy practices are planned for the live service.",
  },
  keywords: "smackgym privacy, pre-launch demo data, draft privacy notice, fitness app data, privacy choices",
  title: { absolute: "Privacy Information for the Pre-Launch Demo — SMACKGYM" },
  description:
    "Learn how the SMACKGYM pre-launch demo handles information, what a future live service may collect, and your choices. Read the draft privacy notice.",
}

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: 'overview',
    heading: '1. Overview',
    paragraphs: [
      'This draft privacy notice explains how information is handled on the SMACKGYM pre-launch demonstration website. SMACKGYM is an app-based personal fitness and sports performance coaching product currently in development for individuals, athletes, coaches and sports organisations.',
      'The live commercial service has not launched. This notice will be reviewed and finalised before any real customer accounts, payments or production services are introduced.',
    ],
  },
  {
    id: 'demo',
    heading: '2. This demonstration does not collect real customer data',
    paragraphs: [
      'The forms in this pre-launch demo are simulations. Performance Check answers, Training Profile responses, email addresses, consent choices, 30-day entitlement stages, Founding Athlete, Founding Coach and organisation partnership details, and voluntary feedback records are held only in temporary in-memory state for the current browser tab.',
      'Demo information is not sent to a SMACKGYM database, email provider or analytics service, and it is not used to contact you. Reloading the page, closing the tab or using the Reset Demo control clears the demonstration state.',
    ],
  },
  {
    id: 'future-data',
    heading: '3. Information planned for the live service',
    paragraphs: [
      'If and when the live service launches, SMACKGYM may collect the following categories of information:',
    ],
    bullets: [
      '30-day claim and registration details such as first name, email address, age confirmation, marketing preference, optional analytics consent, registration time and email verification time.',
      'Performance Check context and scored answers, calculated dimension scores, overall score and assessment version.',
      'Training Profile answers, optional written feedback, skipped answers, spending and willingness-to-pay ranges, currency and questionnaire version.',
      '30-day experience records such as eligibility, claim, access invitation, activation date, expiry date, feedback-window status and whether optional analytics consent was given.',
      'Founding Athlete application responses, eligibility checks, review status, invitation status and pilot participation.',
      'Founding Coach application responses, professional details, qualifications supplied, review status, qualification-verification status and technology testing interest.',
      'Organisation partnership enquiry details, organisation type, contact and professional role, review stage, partnership discussion status and pilot participation interest.',
      'Voluntary product feedback submitted during the 30-day experience and, only where analytics consent has been given, consented product-usage events.',
      'Limited technical and security information needed to operate, protect and improve the service.',
    ],
  },
  {
    id: 'purposes',
    heading: '4. How information would be used',
    bullets: [
      'To provide the Personal Performance Report and save or administer a future 30-day SMACKGYM entitlement.',
      'To invite eligible users to app access, activate the 30-day experience when access becomes available and manage its expiry and feedback windows.',
      'To understand athlete and customer needs, training frustrations, current solutions, spending and willingness to pay in aggregate.',
      'To review Founding Athlete applications and administer a proposed testing programme.',
      'To review Founding Coach applications, assess programme fit, verify qualifications separately and manage any future marketplace onboarding.',
      'To review organisation partnership enquiries, manage partnership discussions and assess interest in a future pilot programme.',
      'To understand product behaviour through appropriately consented analytics and voluntary feedback.',
      'To send product, launch and partnership updates only where the appropriate consent or other lawful basis applies.',
      'To protect the service, prevent misuse, troubleshoot problems and meet legal obligations.',
    ],
  },
  {
    id: 'lawful-basis',
    heading: '5. Lawful basis',
    paragraphs: [
      'Before launch, SMACKGYM will document the lawful basis for each processing activity. Depending on the activity and location, this may include consent, taking steps at your request before entering a contract, legitimate interests in developing and protecting the service, or compliance with legal obligations.',
      'Marketing consent, optional product-analytics consent and voluntary feedback will remain separate from registration, reward eligibility and coach or partnership applications. Research price ranges do not create a contract or purchase commitment.',
      'Completing, skipping or giving critical feedback during the 30-day experience will never remove access, shorten the experience or change the expiry date.',
    ],
  },
  {
    id: 'sharing',
    heading: '6. Sharing and service providers',
    paragraphs: [
      'The live service is expected to use carefully selected providers for hosting, authentication, database services, email delivery, security and analytics. The final provider list, processing terms and international transfer safeguards will be published before launch.',
      'Individual user, athlete, Founding Coach and organisation records are expected to be kept logically separate with role-based access controls. Coach marketplace payments, payouts and public storefronts will not be activated until commercial, verification, safety and legal requirements are approved.',
      'SMACKGYM does not sell personal information. Individual registration, Performance Check, Training Profile, feedback, coach or partnership responses will not be made publicly available.',
    ],
  },
  {
    id: 'retention-security',
    heading: '7. Retention and security',
    paragraphs: [
      'Live-service information will be kept only for as long as needed for the purposes described, including any legal, security or reporting requirements. Proposed retention periods will be confirmed before launch.',
      'Reasonable technical and organisational measures will be used to protect personal information. No internet service can guarantee absolute security, so access will be limited and reviewed as the product develops.',
    ],
  },
  {
    id: 'rights',
    heading: '8. Your rights and choices',
    paragraphs: [
      'Depending on your location, you may have rights to access, correct, delete, restrict or object to certain processing of your personal information, and to withdraw consent where consent is the lawful basis. You may also have the right to complain to a data protection regulator.',
      'Where feedback is requested during the 30-day experience, participation is voluntary at every interval. Skipping a feedback window or providing critical feedback does not affect access or expiry.',
      'A dedicated privacy contact and request process will be published before the live service begins collecting real personal information.',
    ],
  },
  {
    id: 'age-cookies',
    heading: '9. Age limit, cookies and changes',
    paragraphs: [
      'The initial assessment and pilot are intended for adults aged 18 and over. The live service is not designed for children, and age safeguards will be reviewed before launch.',
      'This demonstration does not use advertising cookies, analytics trackers or persistent browser storage for form data. Product analytics for a future live experience would be used only with the appropriate consent and described in an updated notice.',
      'This draft may change as the product, suppliers and legal requirements develop. Material changes will be reflected in the notice published with the live service.',
    ],
  },
]

export default function PrivacyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Privacy Information for the Pre-Launch Demo — SMACKGYM",
            description:
              "Draft notice explaining how the SMACKGYM pre-launch demonstration handles information and what is planned for a future live service.",
            url: "/",
          }),
        }}
      />
      <LegalPage
      eyebrow="Privacy information"
      title="Privacy information"
      description="How this pre-launch demonstration handles information today, and the areas that will be finalised before SMACKGYM collects real customer data."
      lastUpdated="December 2026"
      sections={PRIVACY_SECTIONS}
      />
    </>
  )
}
