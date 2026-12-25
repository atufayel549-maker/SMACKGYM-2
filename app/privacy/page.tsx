import type { Metadata } from 'next'
import { LegalPage, type LegalSection } from '@/components/LegalPage'

export const metadata: Metadata = {
  title: 'Privacy Information',
  description:
    'Draft privacy information for the SMACKGYM pre-launch website and demonstration.',
}

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: 'overview',
    heading: '1. Overview',
    paragraphs: [
      'This draft privacy notice explains how information is handled on the SMACKGYM pre-launch demonstration website. SMACKGYM is an app-based personal fitness and sports performance coaching product currently in development.',
      'The live commercial service has not launched. This notice will be reviewed and finalised before any real customer accounts, payments or production services are introduced.',
    ],
  },
  {
    id: 'demo',
    heading: '2. This demonstration does not collect real customer data',
    paragraphs: [
      'The forms in this pre-launch demo are simulations. Assessment answers, email addresses, research responses and Founding Athlete application details are held only in temporary in-memory state for the current browser tab.',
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
      'Waiting-list details such as first name, email address, age confirmation, marketing preference and registration time.',
      'Performance Assessment context and scored answers, calculated dimension scores, overall score and assessment version.',
      'Customer Discovery answers, optional written feedback, skipped answers, spending and willingness-to-pay ranges, currency and questionnaire version.',
      'Founding Athlete application responses, eligibility checks, review status and invitation status.',
      'Limited technical and security information needed to operate, protect and improve the service.',
    ],
  },
  {
    id: 'purposes',
    heading: '4. How information would be used',
    bullets: [
      'To provide assessment results and maintain a verified early-access waiting list.',
      'To understand athlete needs, training frustrations, current solutions, spending and willingness to pay in aggregate.',
      'To review Founding Athlete applications and administer a proposed testing programme.',
      'To send product and launch updates only where the appropriate consent or other lawful basis applies.',
      'To protect the service, prevent misuse, troubleshoot problems and meet legal obligations.',
    ],
  },
  {
    id: 'lawful-basis',
    heading: '5. Lawful basis',
    paragraphs: [
      'Before launch, SMACKGYM will document the lawful basis for each processing activity. Depending on the activity and location, this may include consent, taking steps at your request before entering a contract, legitimate interests in developing and protecting the service, or compliance with legal obligations.',
      'Research answers and marketing consent will remain separate from waiting-list registration. Research price ranges do not create a contract or purchase commitment.',
    ],
  },
  {
    id: 'sharing',
    heading: '6. Sharing and service providers',
    paragraphs: [
      'The live service is expected to use carefully selected providers for hosting, authentication, database services, email delivery, security and analytics. The final provider list, processing terms and international transfer safeguards will be published before launch.',
      'SMACKGYM does not sell personal information. Individual waiting-list, assessment, research or application responses will not be made publicly available.',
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
      'A dedicated privacy contact and request process will be published before the live service begins collecting real personal information.',
    ],
  },
  {
    id: 'age-cookies',
    heading: '9. Age limit, cookies and changes',
    paragraphs: [
      'The initial assessment and pilot are intended for adults aged 18 and over. The live service is not designed for children, and age safeguards will be reviewed before launch.',
      'This demonstration does not use advertising cookies, analytics trackers or persistent browser storage for form data. Any essential cookies or similar technologies required by a future production service will be described in an updated notice.',
      'This draft may change as the product, suppliers and legal requirements develop. Material changes will be reflected in the notice published with the live service.',
    ],
  },
]

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Privacy information"
      title="Privacy information"
      description="How this pre-launch demonstration handles information today, and the areas that will be finalised before SMACKGYM collects real customer data."
      lastUpdated="December 2026"
      sections={PRIVACY_SECTIONS}
    />
  )
}
