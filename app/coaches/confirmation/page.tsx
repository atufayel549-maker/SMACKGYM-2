import type { Metadata } from 'next'
import { CoachApplicationConfirmation } from '@/components/coaches/CoachApplicationConfirmation'

export const metadata: Metadata = {
  openGraph: {
    title: "Your Founding Coach Application Is Under Review",
    description: "See your demo application record and what review involves. This is not an approval or marketplace invitation.",
  },
  keywords: "founding coach application, application confirmation, application under review, demo application record, coach qualifications",
  title: { absolute: "Founding Coach Application Status — SMACKGYM" },
  description:
    "View your simulated Founding Coach application summary and review status. Qualifications are checked separately. Explore the coach platform.",
}

export default function CoachConfirmationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Founding Coach Application Status",
            description:
              "Simulated Founding Coach application confirmation and review status.",
            url: "/",
          }),
        }}
      />
      <CoachApplicationConfirmation />
    </>
  )
}
