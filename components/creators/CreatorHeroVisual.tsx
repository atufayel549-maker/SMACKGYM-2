'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { homeVisuals } from '@/components/home/home-visuals'

export function CreatorHeroVisual() {
  const ref = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 24])
  return (
    <div ref={ref} className="absolute inset-0 -z-10 overflow-hidden lg:left-[38%]">
      <motion.div className="absolute -inset-y-6 inset-x-0" style={{ y: reducedMotion === false ? y : 0 }}>
        <Image src={homeVisuals.explosiveStrength.src} alt={homeVisuals.explosiveStrength.alt} fill priority sizes="(min-width: 1024px) 65vw, 100vw" className="object-cover object-[35%_center] opacity-45 lg:opacity-90" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/10" />
    </div>
  )
}
