import type { Metadata } from 'next'
import { CoachesLanding } from '@/components/coaches/CoachesLanding'

export const metadata: Metadata = {
  title: 'For Coaches',
  description:
    'SMACKGYM for Coaches: create training programmes, reach new customers and build your coaching business with planned marketplace technology. Apply to the Founding Coach Programme.',
}

export default function CoachesPage() {
  return <CoachesLanding />
}
