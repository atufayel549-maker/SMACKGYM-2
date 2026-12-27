import type { Metadata } from 'next'
import { VerifyEmail } from '@/components/early-access/VerifyEmail'

export const metadata: Metadata = {
  title: 'Verify Your Email',
  description:
    'Confirm your email in the SMACKGYM waiting-list preview, then complete your profile and five questions to unlock your future 30-day experience.',
}

export default function VerifyPage() {
  return <VerifyEmail />
}
