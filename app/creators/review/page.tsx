import type { Metadata } from 'next'
import { CreatorReview } from '@/components/creators/CreatorReview'

export const metadata: Metadata = {
  openGraph: {
    title: "Review Creator Applications — SMACKGYM",
    description: "For programme administrators: sign in to check access and record progress on creator applications.",
  },
  keywords: "creator application review, programme administrators, review progress, internal review",
  description: "An internal page for authorised administrators to record creator application review progress. Sign in to check access and view the review queue.", title: { absolute: "Creator Application Review — SMACKGYM" }, robots: { index: false, follow: false } }

export default function CreatorReviewPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Creator Application Review — SMACKGYM",
            description:
              "Internal page for authorised administrators to record creator application review progress.",
            url: "/",
          }),
        }}
      />
      <CreatorReview />
    </>
  )
}
