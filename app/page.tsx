import type { Metadata } from 'next'
import { ClosingCta } from '@/components/home/ClosingCta'
import { CredibilitySection } from '@/components/home/CredibilitySection'
import { DiscoveryCtaSection } from '@/components/home/DiscoveryCtaSection'
import { EcosystemSection } from '@/components/home/EcosystemSection'
import { FaqSection } from '@/components/home/FaqSection'
import { FoundingCtaSection } from '@/components/home/FoundingCtaSection'
import { HeroSection } from '@/components/home/HeroSection'
import { MultiSportSection } from '@/components/home/MultiSportSection'
import { PersonalisationSection } from '@/components/home/PersonalisationSection'
import { ProblemSection } from '@/components/home/ProblemSection'
import { ScoreCtaSection } from '@/components/home/ScoreCtaSection'
import { ScienceSection } from '@/components/home/ScienceSection'

export const metadata: Metadata = {
  openGraph: {
    title: "Know What to Do Next with SMACKGYM",
    description: "Training, nutrition and recovery guidance built around you is on the way. Check your training habits for free and join the waiting list.",
  },
  keywords: "personalised training, sports performance, performance score, training habits, nutrition guidance, recovery guidance",
  title: { absolute: "Personalised Training & Performance Coaching — SMACKGYM" },
  description:
    "Get an instant, free Performance Score based on your training habits. Discover SMACKGYM's personalised coaching in development and join the waiting list.",
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ScienceSection />
      <ScoreCtaSection />
      <MultiSportSection />
      <PersonalisationSection />
      <EcosystemSection />
      <CredibilitySection />
      <DiscoveryCtaSection />
      <ProblemSection />
      <FoundingCtaSection />
      <ClosingCta />
      <FaqSection />
    </>
  )
}
