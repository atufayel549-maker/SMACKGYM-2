import type { Metadata } from 'next'
import { ExperienceUnlock } from '@/components/experience/ExperienceUnlock'

export const metadata: Metadata = {
  openGraph: {
    images: [{ url: "/images/3edit-managed/chatgpt-image-27-sept-2026-18-35-25-590a215cd245f8c41640.png", width: 1200, height: 630 }],
    title: "Your 30 Days Free Start with Two Steps",
    description: "Complete two simple steps to unlock your 30-day trial. Build your profile, answer five questions, and join the SMACKGYM waiting list.",
  },
  keywords: "smackgym, 30 days free, performance profile, five questions, waiting list",
  title: { absolute: "Unlock 30 Days Free — SMACKGYM" },
  description: "Build your profile and answer five questions to unlock 30 days free when eligible app access begins. No payment required.",
}

export default function ExperiencePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Unlock 30 Days Free — SMACKGYM",
            description:
              "Complete two steps to unlock 30 days when eligible SMACKGYM app access begins.",
            url: "/",
          }),
        }}
      />
      <ExperienceUnlock />
    </>
  )
}
