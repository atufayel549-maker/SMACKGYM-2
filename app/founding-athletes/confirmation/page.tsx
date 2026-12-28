import type { Metadata } from 'next'
import { ApplicationConfirmation } from '@/components/founding/ApplicationConfirmation'

export const metadata: Metadata = {
  openGraph: {
    title: "Your Founding Athlete Application Is Under Review",
    description: "See your application status and summary. This is a demo record: no real information was sent, and no invitation or membership was granted.",
  },
  keywords: "founding athlete application, application confirmation, application status, under review, demo application",
  title: { absolute: "Founding Athlete Application Status — SMACKGYM" },
  description:
    "View your SMACKGYM Founding Athlete application summary and review status. This demo confirmation grants no invitation or place. Explore the programme.",
}

export default function FoundingAthleteConfirmationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Founding Athlete Application Status — SMACKGYM",
            description:
              "Demo confirmation showing a Founding Athlete application under review, with no invitation or membership granted.",
            url: "/",
          }),
        }}
      />
      <ApplicationConfirmation />
    </>
  )
}
