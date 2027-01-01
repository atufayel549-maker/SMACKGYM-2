import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import { CommandShell } from '@/components/command/CommandShell'
import { canonicalCommandRoute, findViewByRoute } from '@/lib/command'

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
  const canonical = canonicalCommandRoute(pathname)
  if (canonical !== pathname) redirect(canonical)
  const view = findViewByRoute(pathname)
  if (!view) notFound()
  return <CommandShell pathname={pathname} />
}
