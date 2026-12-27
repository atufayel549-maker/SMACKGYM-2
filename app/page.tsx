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
  title: 'Know What to Do Next',
  description:
    'SMACKGYM is your personal fitness and sports performance coach. Discover where you stand with a free Performance Check, build your Training Profile and unlock 30 days free when the app becomes available.',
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
