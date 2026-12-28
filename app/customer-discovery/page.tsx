import type { Metadata } from 'next'
import { CustomerDiscovery } from '@/components/discovery/CustomerDiscovery'

export const metadata: Metadata = {
  openGraph: {
    title: "Tell Us About Your Training",
    description: "Your training starts here. Answer 5 short questions and complete both steps to unlock 30 days of free access.",
  },
  keywords: "training profile, training questions, customer discovery, free access, smackgym",
  title: { absolute: "Your Training Profile — SMACKGYM" },
  description:
    "Answer 5 short questions about your training. Complete both steps to unlock 30 days of free access to SMACKGYM.",
}

export default function CustomerDiscoveryPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Your Training Profile — SMACKGYM",
            description:
              "Answer 5 short questions about your training. Complete both steps to unlock 30 days of free access.",
            url: "/",
          }),
        }}
      />
      <CustomerDiscovery />
    </>
  )
}
