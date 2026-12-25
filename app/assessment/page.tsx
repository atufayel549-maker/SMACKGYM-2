import type { Metadata } from 'next'
import { PageIntro } from '@/components/PageIntro'
import { AssessmentWizard } from '@/components/assessment/AssessmentWizard'

export const metadata: Metadata = {
  title: 'Performance Check',
  description:
    'Complete the free SMACKGYM Performance Check to understand your training habits and receive your Personal Performance Report across six performance dimensions.',
}

export default function AssessmentPage() {
  return (
    <>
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
