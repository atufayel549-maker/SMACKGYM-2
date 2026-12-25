import type { Metadata } from 'next'
import { PartnerEnquiryForm } from '@/components/partners/PartnerEnquiryForm'

export const metadata: Metadata = {
  title: 'Organisation Partnership Enquiry',
  description:
    'Submit a SMACKGYM organisation partnership enquiry. Tell us about your athletes, coaches, existing systems, challenges and interest in a future pilot programme.',
}

export default function PartnerApplyPage() {
  return <PartnerEnquiryForm />
}
