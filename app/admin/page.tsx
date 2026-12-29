import type { Metadata } from 'next'
import { CommandShell } from '@/components/command/CommandShell'

export const metadata: Metadata = {
  title: 'SMACK COMMAND — Admin',
  description: 'Authorised administrator workspace for SMACKGYM pre-launch operations.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function AdminPage() {
  return <CommandShell pathname="/admin" />
}
