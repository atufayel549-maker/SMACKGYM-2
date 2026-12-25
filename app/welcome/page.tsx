import type { Metadata } from 'next'
import { WelcomeClient } from '@/components/early-access/WelcomeClient'

export const metadata: Metadata = {
  title: 'Your 30 Days Are Saved',
  description:
    'Your SMACKGYM email is verified and your future 30-day entitlement is saved. Continue your Training Profile or explore the Founding Athlete Programme.',
}

export default function WelcomePage() {
  return <WelcomeClient />
}
