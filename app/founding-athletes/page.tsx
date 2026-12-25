import type { Metadata } from 'next'
import { FoundingLanding } from '@/components/founding/FoundingLanding'

export const metadata: Metadata = {
  title: 'Founding Athlete Programme',
  description:
    'Apply to join the SMACKGYM Founding Athlete Programme and help test and shape the early product during a proposed 28-day pilot.',
}

export default function FoundingAthletesPage() {
  return <FoundingLanding />
}
