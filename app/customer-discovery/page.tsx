import type { Metadata } from 'next'
import { CustomerDiscovery } from '@/components/discovery/CustomerDiscovery'

export const metadata: Metadata = {
  openGraph: {
    images: [{ url: "/images/3edit-managed/chatgpt-image-27-sept-2026-18-35-25-590a215cd245f8c41640.png", width: 1200, height: 630 }],
    title: "Unlock 30 Days Free: Build Your Training Profile",
    description: "Tell us about your training in just 5 short questions. Complete both steps to get 30 days of free access to SMACKGYM.",
  },
  keywords: "smackgym, training profile, free trial, customer discovery, gym access",
  title: { absolute: "Your Training Profile | Start Free Trial — SMACKGYM"},
  description:
    "Answer 5 quick questions to build your training profile and unlock 30 days of free access to SMACKGYM. Get started now.",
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
