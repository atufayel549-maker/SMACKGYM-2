import type { Metadata } from 'next'
import { CoachesLanding } from '@/components/coaches/CoachesLanding'

export const metadata: Metadata = {
  openGraph: {
    title: "Help Shape the Future of Coaching with SMACKGYM",
    description: "Your methods, your programmes. Explore the platform SMACKGYM is building for coaches and apply to become a Founding Coach.",
  },
  keywords: "founding coach programme, coaching platform, training programmes, personal trainers, sports performance coaches",
  title: { absolute: "Founding Coach Programme & Planned Platform — SMACKGYM" },
  description:
    "Explore SMACKGYM's planned platform for coaches to create, publish and sell training programmes. Apply to the Founding Coach Programme.",
}

export default function CoachesPage() {
  return <CoachesLanding />
}
