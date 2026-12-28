import type { Metadata } from 'next'
import { PageIntro } from '@/components/PageIntro'
import { AssessmentWizard } from '@/components/assessment/AssessmentWizard'

export const metadata: Metadata = {
  openGraph: {
    title: "Discover Where Your Training Stands",
    description: "How have you trained over the past four weeks? Answer a few questions and get your free Personal Performance Report. No email required.",
  },
  keywords: "training habits assessment, performance check, personal performance report, training self-assessment",
  title: { absolute: "Free Training Habits Assessment — SMACKGYM" },
  description:
    "Review your training habits with six context questions and 12 questions about the past four weeks. Get your free Personal Performance Report.",
}

export default function AssessmentPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "SMACKGYM Training Habits Assessment",
            description:
              "A free self-reported assessment of recent training habits with a Personal Performance Report.",
            url: "/",
          }),
        }}
      />
      <PageIntro
        eyebrow="Performance Check"
        title={
          <>
            Discover where
            <br />
            you <span className="text-lime">stand.</span>
          </>
        }
        description="Understand your training habits, identify areas for improvement and receive your free Personal Performance Report. Six quick context questions, followed by twelve questions about your training habits over the past four weeks."
      />
      <AssessmentWizard />
    </>
  )
}
