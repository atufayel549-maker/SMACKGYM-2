import type { Metadata } from 'next'
import { EarlyAccessForm } from '@/components/early-access/EarlyAccessForm'

export const metadata: Metadata = {
  title: 'Join the Waiting List',
  description:
    'Join the SMACKGYM waiting list with your email. No profile or questions needed to join. Complete the separate two-step journey to unlock 30 days free.',
}

export default function EarlyAccessPage() {
  return <EarlyAccessForm />
}
