import type { Metadata } from 'next'
import { PartnersLanding } from '@/components/partners/PartnersLanding'

export const metadata: Metadata = {
  title: 'For Organisations',
  description:
    'SMACKGYM for Organisations: planned athlete management, training programmes, performance monitoring, recovery insights and coaching technology for sports organisations and technology partners.',
}

export default function PartnersPage() {
  return <PartnersLanding />
}
