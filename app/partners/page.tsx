import type { Metadata } from 'next'
import { PartnersLanding } from '@/components/partners/PartnersLanding'

export const metadata: Metadata = {
  openGraph: {
    images: [{ url: "/images/3edit-managed/chatgpt-image-27-sept-2026-18-35-25-590a215cd245f8c41640.png", width: 1200, height: 630 }],
    title: "Shape Better Athlete Support with SMACKGYM",
    description: "We're building tools to connect coaches, athletes, and performance data. Tell us about your organisation's goals and explore a founding partnership.",
  },
  keywords: "sports organisations, founding partner programme, athlete performance, coaching technology, sports academies",
  title: { absolute: "SMACKGYM Partners: Founding Partner Programme"},
  description:
    "Explore planned athlete performance tools for coaches and teams. Share your challenges to explore a founding partnership with SMACKGYM.",
}

export default function PartnersPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "SMACKGYM for Organisations",
            description:
              "Planned athlete performance tools and a Founding Partner Programme for sports organisations.",
            url: "/",
          }),
        }}
      />
      <PartnersLanding />
    </>
  )
}
