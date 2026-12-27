import type { Metadata } from 'next'
import { EarlyAccessForm } from '@/components/early-access/EarlyAccessForm'

export const metadata: Metadata = {
  title: 'Join the Waiting List',
  description:
    'Join the SMACKGYM waiting list for early access and a future 30-day experience. Complete your Performance Check and Training Profile, then verify your email. No payment required.',
}

export default function EarlyAccessPage() {
  return <EarlyAccessForm />
}
