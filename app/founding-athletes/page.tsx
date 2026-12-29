import type { Metadata } from 'next'
import { FoundingLanding } from '@/components/founding/FoundingLanding'

export const metadata: Metadata = {
  openGraph: {
    images: [{ url: "/images/3edit-managed/chatgpt-image-27-sept-2026-18-35-25-590a215cd245f8c41640.png", width: 1200, height: 630 }],
    title: "Help Shape the Future of SMACKGYM",
    description: "Become a Founding Athlete. Test early tools, share feedback, and influence what we build next in our 28-day pilot.",
  },
  keywords: "smackgym founding athlete, early product testing, 28-day pilot, athlete feedback program, limited spots",
  title: { absolute: "Founding Athlete Programme — SMACKGYM" },
  description:
    "Join our 28-day pilot to test early products and shape future features. No purchase required. Apply now for limited spots.",
}

export default function FoundingAthletesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Founding Athlete Programme — SMACKGYM",
            description:
              "Apply to test SMACKGYM’s early product and share feedback during a proposed 28-day pilot.",
            url: "/",
          }),
        }}
      />
      <FoundingLanding />
    </>
  )
}
