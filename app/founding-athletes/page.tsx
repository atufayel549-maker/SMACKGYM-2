import type { Metadata } from 'next'
import { FoundingLanding } from '@/components/founding/FoundingLanding'

export const metadata: Metadata = {
  openGraph: {
    title: "Help Shape SMACKGYM as a Founding Athlete",
    description: "Train with purpose? Join the proposed 28-day pilot, test the early product and share honest feedback. See what’s involved and apply.",
  },
  keywords: "smackgym founding athletes, founding athlete programme, early product testing, athlete feedback, 28-day pilot",
  title: { absolute: "Founding Athlete Programme — SMACKGYM" },
  description:
    "Apply to test SMACKGYM’s early product, share weekly feedback and help shape what comes next. Explore the proposed 28-day Founding Athlete pilot.",
}

export default function FoundingAthletesPage() {
  return <FoundingLanding />
}
