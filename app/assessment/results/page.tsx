import type { Metadata } from 'next'
import { AssessmentResultsView } from '@/components/assessment/AssessmentResultsView'

export const metadata: Metadata = {
  title: 'Your Personal Performance Report',
  description:
    'View your SMACKGYM Personal Performance Report, six dimension scores, priority areas and practical recommendations without registration.',
}

export default function AssessmentResultsPage() {
  return <AssessmentResultsView />
}
