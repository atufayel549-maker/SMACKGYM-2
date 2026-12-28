import type { Metadata } from 'next'
import { PartnerEnquiryConfirmation } from '@/components/partners/PartnerEnquiryConfirmation'

export const metadata: Metadata = {
  openGraph: {
    title: "Your Organisation Enquiry Status — SMACKGYM",
    description: "See the demo enquiry summary and what happens next. An enquiry under review is not a partnership or pilot invitation.",
  },
  keywords: "organisation enquiry, partnership enquiry, enquiry status, demo confirmation, pilot interest",
  title: { absolute: "Organisation Enquiry Status — SMACKGYM" },
  description:
    "View the status and summary of a simulated organisation partnership enquiry. Explore SMACKGYM's organisation capabilities.",
}

export default function PartnerConfirmationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Organisation Enquiry Status — SMACKGYM",
            description:
              "Status and summary of a simulated organisation partnership enquiry.",
          }),
        }}
      />
      <PartnerEnquiryConfirmation />
    </>
  )
}
