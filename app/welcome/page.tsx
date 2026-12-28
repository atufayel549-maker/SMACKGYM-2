import type { Metadata } from 'next'
import { WelcomeClient } from '@/components/early-access/WelcomeClient'

export const metadata: Metadata = {
  openGraph: {
    title: "You're on the List — Complete Your SMACKGYM Profile",
    description: "Almost there. Answer five questions to qualify for your future 30-day SMACKGYM experience. Written details are optional.",
  },
  keywords: "smackgym waiting list, performance profile, five questions, 30-day experience",
  title: { absolute: "Waiting List Next Steps — SMACKGYM" },
  description:
    "You're on the SMACKGYM waiting list. Answer five questions to qualify for a future 30-day experience. Complete your performance profile.",
}

export default function WelcomePage() {
  return <WelcomeClient />
}
