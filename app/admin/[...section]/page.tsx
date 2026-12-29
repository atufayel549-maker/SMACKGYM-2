import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CommandShell } from '@/components/command/CommandShell'
import { findViewByRoute } from '@/lib/command'

export const metadata: Metadata = {
  title: 'SMACK COMMAND — Admin',
  description: 'Authorised administrator workspace for SMACKGYM pre-launch operations.',
  robots: {
    index: false,
    follow: false,
  },
}

export default async function AdminSectionPage({ params }: { params: Promise<{ section: string[] }> }) {
  const resolved = await params
  const section = resolved.section
  const pathname = `/admin/${section.join('/')}`
  const view = findViewByRoute(pathname)
  if (!view) notFound()
  return <CommandShell pathname={pathname} />
}
