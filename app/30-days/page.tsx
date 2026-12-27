import type { Metadata } from 'next'
import { ExperienceUnlock } from '@/components/experience/ExperienceUnlock'

export const metadata: Metadata = {
  title: 'Unlock 30 Days Free',
  description: 'Build your performance profile and answer five questions to unlock your future 30-day SMACKGYM experience. No payment required.',
}

export default function ExperiencePage() {
  return <ExperienceUnlock />
}
