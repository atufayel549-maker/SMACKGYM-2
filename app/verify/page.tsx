import type { Metadata } from 'next'
import { VerifyEmail } from '@/components/early-access/VerifyEmail'

export const metadata: Metadata = {
  title: 'Verify Your Email',
  description:
    'Complete the simulated email verification step to claim and save your future 30-day SMACKGYM entitlement.',
}

export default function VerifyPage() {
  return <VerifyEmail />
}
