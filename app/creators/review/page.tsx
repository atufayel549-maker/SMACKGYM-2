import type { Metadata } from 'next'
import { CreatorReview } from '@/components/creators/CreatorReview'

export const metadata: Metadata = { title: 'Creator Application Review', robots: { index: false, follow: false } }

export default function CreatorReviewPage() {
  return <CreatorReview />
}
