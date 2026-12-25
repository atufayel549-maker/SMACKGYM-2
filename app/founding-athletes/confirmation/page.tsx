import type { Metadata } from 'next'
import { ApplicationConfirmation } from '@/components/founding/ApplicationConfirmation'

export const metadata: Metadata = {
  title: 'Application Received',
  description:
    'Your SMACKGYM Founding Athlete application is under review. Submission does not guarantee an invitation or a place.',
}

export default function FoundingAthleteConfirmationPage() {
  return <ApplicationConfirmation />
}
