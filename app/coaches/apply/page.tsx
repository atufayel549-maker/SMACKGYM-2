import type { Metadata } from 'next'
import { CoachApplicationForm } from '@/components/coaches/CoachApplicationForm'

export const metadata: Metadata = {
  title: 'Founding Coach Application',
  description:
    'Apply to the SMACKGYM Founding Coach Programme. Share your coaching background, qualifications, programme interests and technology testing interest for review.',
}

export default function CoachApplyPage() {
  return <CoachApplicationForm />
}
