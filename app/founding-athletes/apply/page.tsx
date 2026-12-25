import type { Metadata } from 'next'
import { FoundingApplication } from '@/components/founding/FoundingApplication'

export const metadata: Metadata = {
  title: 'Founding Athlete Application',
  description:
    'Apply for the SMACKGYM Founding Athlete Programme. Verified early-access adults can reuse their profile answers and submit an application for review.',
}

export default function FoundingAthleteApplyPage() {
  return <FoundingApplication />
}
