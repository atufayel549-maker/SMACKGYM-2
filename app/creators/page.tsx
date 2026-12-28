import type { Metadata } from 'next'
import { CreatorsLanding } from '@/components/creators/CreatorsLanding'

export const metadata: Metadata = {
  title: 'Founding Creator Programme',
  description: 'Your passion. Your audience. Your opportunity. Explore creator, affiliate, media, ambassador, coaching and strategic partnerships with SMACKGYM.',
  alternates: { canonical: '/creators' },
}

export default function CreatorsPage() {
  return <CreatorsLanding />
}
