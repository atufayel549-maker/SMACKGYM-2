import type { Metadata } from 'next'
import { PartnerEnquiryConfirmation } from '@/components/partners/PartnerEnquiryConfirmation'

export const metadata: Metadata = {
  title: 'Partnership Enquiry Received',
  description:
    'Your SMACKGYM organisation partnership enquiry has been received for review. Submission does not guarantee a partnership or pilot place.',
}

export default function PartnerConfirmationPage() {
  return <PartnerEnquiryConfirmation />
}
