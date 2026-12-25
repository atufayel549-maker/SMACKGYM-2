import type { Metadata } from 'next'
import { EarlyAccessForm } from '@/components/early-access/EarlyAccessForm'

export const metadata: Metadata = {
  title: 'Unlock 30 Days Free',
  description:
    'Claim and save your future 30-day SMACKGYM experience. Complete your Performance Check and Training Profile, then verify your email. No payment required.',
}

export default function EarlyAccessPage() {
  return <EarlyAccessForm />
}
