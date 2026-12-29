import type { Metadata } from 'next'
import { AccountPage } from '@/components/account/AccountPage'

export const metadata: Metadata = {
  title: 'Your Account — SMACKGYM',
  description: 'View and manage your SMACKGYM account.',
  robots: { index: false, follow: false },
}

export default function AccountRoute() {
  return <AccountPage />
}
