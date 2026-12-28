import type { Metadata } from 'next'
import { PartnersLanding } from '@/components/partners/PartnersLanding'

export const metadata: Metadata = {
  openGraph: {
    title: "Help Shape Better Athlete Support with SMACKGYM",
    description: "We’re developing tools to connect coaches, athletes and performance information. Share your organisation’s challenges and explore a founding partnership.",
  },
  keywords: "sports organisations, founding partner programme, athlete performance, coaching technology, sports academies",
  title: { absolute: "For Sports Organisations & Founding Partners — SMACKGYM" },
  description:
    "Explore SMACKGYM’s planned tools for coaches and athletes. Tell us about your organisation’s performance challenges and enquire about becoming a Founding Partner.",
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
