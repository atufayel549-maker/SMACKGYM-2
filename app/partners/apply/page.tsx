import type { Metadata } from 'next'
import { PartnerEnquiryForm } from '@/components/partners/PartnerEnquiryForm'

export const metadata: Metadata = {
  openGraph: {
    title: "Explore an Organisation Partnership with SMACKGYM",
    description: "Interested in working with SMACKGYM? Share your organisation’s challenges and interests to start a conversation about potential opportunities.",
  },
  keywords: "organisation partnership enquiry, smackgym partners, athlete programmes, pilot discussion",
  title: { absolute: "Organisation Partnership Enquiry — SMACKGYM" },
  description:
    "Tell SMACKGYM about your organisation, athletes, current setup and partnership interests. Submit an enquiry for our team to review.",
}

export default function PartnerApplyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Organisation Partnership Enquiry — SMACKGYM",
            description:
              "Submit an organisation partnership enquiry for SMACKGYM to review.",
            url: "/",
          }),
        }}
      />
      <PartnerEnquiryForm />
    </>
  )
}
