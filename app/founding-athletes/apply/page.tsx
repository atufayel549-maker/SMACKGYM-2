import type { Metadata } from 'next'
import { FoundingApplication } from '@/components/founding/FoundingApplication'

export const metadata: Metadata = {
  openGraph: {
    title: "Apply to Be a SMACKGYM Founding Athlete",
    description: "Your profile answers carry over where available. Complete your application for review; invitations to the proposed 28-day pilot are issued separately.",
  },
  robots: { index: false, follow: false},
  keywords: "founding athlete application, smackgym, early access, athlete profile, 28-day pilot",
  title: { absolute: "Founding Athlete Application — SMACKGYM" },
  description:
    "Verified for early access? Complete your SMACKGYM Founding Athlete application for review and learn what happens before pilot invitations are issued.",
}

export default function FoundingAthleteApplyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Founding Athlete Application — SMACKGYM",
            description:
              "Application for verified early-access athletes to be reviewed for the proposed 28-day pilot.",
            url: "/",
          }),
        }}
      />
      <FoundingApplication />
    </>
  )
}
