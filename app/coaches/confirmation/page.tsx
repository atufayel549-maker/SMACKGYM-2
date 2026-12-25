import type { Metadata } from 'next'
import { CoachApplicationConfirmation } from '@/components/coaches/CoachApplicationConfirmation'

export const metadata: Metadata = {
  title: 'Founding Coach Application Received',
  description:
    'Your SMACKGYM Founding Coach application has been received for review. Submission does not approve a coach or verify qualifications automatically.',
}

export default function CoachConfirmationPage() {
  return <CoachApplicationConfirmation />
}
