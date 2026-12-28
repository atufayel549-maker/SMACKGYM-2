import type { Metadata } from 'next'
import { AssessmentResultsView } from '@/components/assessment/AssessmentResultsView'

export const metadata: Metadata = {
  openGraph: {
    title: "See What Your Training Habits Reveal",
    description: "Your performance score and training habit bands are ready as soon as you finish the free assessment. No account or email needed.",
  },
  keywords: "performance score, training habits assessment, dimension scores, training recommendations",
  title: { absolute: "Your Performance Score & Training Habits — SMACKGYM" },
  description:
    "See your self-reported training habits score, dimension results and recommendations without an account. Complete the free assessment to view your report.",
}

export default function AssessmentResultsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Your Performance Score & Training Habits",
            description:
              "View self-reported training habits scores, dimension results and recommendations after completing the free assessment.",
            url: "/",
          }),
        }}
      />
      <AssessmentResultsView />
    </>
  )
}
