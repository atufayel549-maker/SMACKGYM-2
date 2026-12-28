import type { Metadata } from 'next'
import { ExperienceUnlock } from '@/components/experience/ExperienceUnlock'

export const metadata: Metadata = {
  openGraph: {
    title: "Your 30 Days Free Start with Two Steps",
    description: "Build your profile, answer five questions and unlock 30 days when eligible app access begins. No payment required.",
  },
  keywords: "smackgym, 30 days free, performance profile, five questions, waiting list",
  title: { absolute: "Unlock 30 Days Free — SMACKGYM" },
  description: "Build your profile and answer five questions to unlock 30 days when eligible app access begins. Complete both steps and join the SMACKGYM waiting list.",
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
