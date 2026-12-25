'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { DiscoveryCompletion } from '@/components/discovery/DiscoveryCompletion'
import { DiscoveryQuestionnaire } from '@/components/discovery/DiscoveryQuestionnaire'
import { PageIntro } from '@/components/PageIntro'
import { useDemo } from '@/context/DemoProvider'
import { DISCOVERY_QUESTIONS } from '@/lib/discovery'

export function CustomerDiscovery() {
  const router = useRouter()
  const { state, openDiscovery } = useDemo()
  const discovery = state.discovery

  useEffect(() => {
    if (!discovery.started) {
      openDiscovery(false)
    }
  }, [discovery.started, openDiscovery])

  if (
    discovery.completed ||
    discovery.currentStep >= DISCOVERY_QUESTIONS.length
  ) {
    return <DiscoveryCompletion />
  }

  return (
    <>
      <PageIntro
        eyebrow="Training Profile · 5 questions"
        title={
          <>
            Let&apos;s understand
            <br />
            your <span className="text-lime">training?</span>
          </>
        }
        description="Tell us about your training experience and help us build a personal coach that works for you. Your answers will also help SMACKGYM improve its product."
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm text-[#D7DDDA]">
          <span className="h-1.5 w-1.5 rounded-full bg-lime" />
          5 short questions. Complete both steps to unlock 30 days of free
          access.
        </span>
      </PageIntro>

      <section className="relative overflow-hidden py-10 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-16 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-lime/[0.045] blur-3xl"
        />
        <div className="relative mx-auto max-w-3xl px-5 sm:px-8">
          <DiscoveryQuestionnaire
            onBackAtStart={() => router.push('/')}
            backAtStartLabel="Back to homepage"
          />
        </div>
      </section>
    </>
  )
}
