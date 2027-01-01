import type { Metadata } from 'next'
import { redirect } from 'next/navigation'

export const metadata: Metadata = {
  title: 'SMACK COMMAND — Admin',
  description: 'Authorised administrator workspace for SMACKGYM pre-launch operations.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function AdminPage() {
  redirect('/admin/founder/decision-brief')
}
