import type { Metadata } from 'next'
import { EarlyAccessForm } from '@/components/early-access/EarlyAccessForm'

export const metadata: Metadata = {
  openGraph: {
    title: "Be First to Know About SMACKGYM",
    description: "See how the waiting list works: just an email and age confirmation. This is a preview, so your details won’t be saved or sent.",
  },
  keywords: "smackgym, early access, waiting list, signup preview",
  title: { absolute: "Early Access Waiting List Preview — SMACKGYM" },
  description:
    "Preview the SMACKGYM waiting list form. It asks for your email and confirmation that you’re 18 or older. Explore it without saving or sending your details.",
}

export default function EarlyAccessPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "SMACKGYM Early Access Waiting List Preview",
            description:
              "Preview the SMACKGYM waiting list form for email and age confirmation. Details are not saved or sent.",
            url: "/",
          }),
        }}
      />
      <EarlyAccessForm />
    </>
  )
}
