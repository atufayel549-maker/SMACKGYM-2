import type { Metadata } from 'next'
import { LegalPage } from '@/components/LegalPage'

export const metadata: Metadata = {
  openGraph: {
    title: "Before You Apply: Creator Application Privacy",
    description: "Applying to the founding programme? See how your details are submitted and reviewed, and what privacy information is still being finalised.",
  },
  keywords: "creator application privacy, partnership application, applicant data, human review, pre-launch privacy", title: { absolute: "Creator Application Privacy — SMACKGYM" }, description: "See what SMACKGYM collects from creator applicants, how submissions are reviewed, and what remains to be finalised before launch. Read the privacy notice."}

export default function CreatorPrivacyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Creator Application Privacy — SMACKGYM",
            description:
              "How creator and partner application information is submitted and reviewed during pre-launch preparation.",
            url: "/",
          }),
        }}
      />
      <LegalPage eyebrow="Creator programme" title="Application privacy" description="Information for adults applying to the founding Creator & Partner Programme." lastUpdated="December 2026" sections={[
    { id: 'collection', heading: 'What you provide', paragraphs: ['The application asks for your partnership type, name, organisation where applicable, email, country, primary platform, public profile or website, audience range where relevant, interests and optional additional information. We also record your adult eligibility and acknowledgement of this notice.', 'Do not submit private athlete details, health information, identity documents or account credentials.'] },
    { id: 'submission', heading: 'When information is submitted', paragraphs: ['Until you submit, the application stays in temporary page memory. It is not saved as a draft and is lost when you reload or leave this page.', 'If the application service is unavailable, the form reports that your details have not been submitted. A confirmation appears only after the application service reports a successful save. The existing waiting-list and assessment demonstrations are separate from this application.'] },
    { id: 'review', heading: 'Human review and access', paragraphs: ['Submitted details are used to assess potential partnership fit and to contact you about your application. Access is restricted to authorised SMACKGYM administrators and the service infrastructure needed to process the application.', 'Applications are not public creator profiles. There is no automatic approval, agreement, commission, payout or access to customer or athlete data. Submitting does not subscribe you to marketing messages.'] },
    { id: 'tracking', heading: 'Tracking and demonstration data', paragraphs: ['The calculator and dashboard concept use hypothetical figures. They do not track referrals, calculate payable commissions or show real customer data. Referral attribution and any associated consent process must be established before tracking is introduced.'] },
    { id: 'availability', heading: 'Before live applications open', paragraphs: ['The programme is in pre-launch preparation. The responsible organisation’s privacy contact, service providers, retention period and process for access, correction or deletion requests must be published before live applications are enabled. Until then, do not treat this notice as a final live-service privacy policy.'] },
  ]} />
    </>
  )
}
