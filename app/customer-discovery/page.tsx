import type { Metadata } from 'next'
import { CustomerDiscovery } from '@/components/discovery/CustomerDiscovery'

export const metadata: Metadata = {
  title: 'Training Profile',
  description:
    'Tell us about your training experience and help build a SMACKGYM personal coach that works for you. Five short questions; complete both steps to unlock 30 days free.',
}

export default function CustomerDiscoveryPage() {
  return <CustomerDiscovery />
}
