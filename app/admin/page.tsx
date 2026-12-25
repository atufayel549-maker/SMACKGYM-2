import type { Metadata } from 'next'
import { AdminDashboard } from '@/components/admin/AdminDashboard'

export const metadata: Metadata = {
  title: 'Internal Review Dashboard',
  description:
    'Demo-only internal review view for SMACKGYM customer intelligence, applications, partnerships and 30-day experience tracking.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function AdminPage() {
  return <AdminDashboard />
}
