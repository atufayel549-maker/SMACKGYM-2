import type { Metadata } from 'next'
import { WelcomeClient } from '@/components/early-access/WelcomeClient'

export const metadata: Metadata = {
  title: 'Your Waiting List and Next Steps',
  description:
    'View your SMACKGYM waiting-list confirmation. Build your performance profile and answer all five questions to unlock your future 30-day experience.',
}

export default function WelcomePage() {
  return <WelcomeClient />
}
