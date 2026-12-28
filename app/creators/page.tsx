import type { Metadata } from 'next'
import { CreatorsLanding } from '@/components/creators/CreatorsLanding'

export const metadata: Metadata = {
  openGraph: {
    title: "Your Influence Has Value — Join SMACKGYM",
    description: "Your voice could help shape the next era of performance. Explore the founding creator programme and tell SMACKGYM how you want to be involved.",
  },
  keywords: "smackgym creators, founding creator programme, creator partnerships, athlete partnerships, commercial partnerships",
  title: { absolute: "Founding Creator Programme — SMACKGYM" },
  description: "Join SMACKGYM’s founding creator community. Explore partnership opportunities for creators and athletes, and apply to start a conversation.",
  alternates: { canonical: '/creators' },
}

export default function CreatorsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "SMACKGYM Founding Creator Programme",
            description:
              "Explore partnership opportunities and apply to join the founding SMACKGYM creator community.",
            url: "/",
          }),
        }}
      />
      <CreatorsLanding />
    </>
  )
}
