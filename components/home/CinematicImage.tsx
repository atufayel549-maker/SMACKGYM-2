'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/cn'
import type { HomeVisual } from './home-visuals'

interface CinematicImageProps {
  image: HomeVisual
  sizes: string
  fit?: 'cover' | 'contain'
  className?: string
  zoomOnHover?: boolean
}

export function CinematicImage({ image, sizes, fit = 'cover', className, zoomOnHover }: CinematicImageProps) {
  const ref = useRef<HTMLDivElement>(null)
  // Visible in server HTML and when JavaScript, motion or observers are unavailable.
  const [revealed, setRevealed] = useState(true)

  useEffect(() => {
    const node = ref.current
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!node || motion.matches || !('IntersectionObserver' in window)) return

    if (node.getBoundingClientRect().top > window.innerHeight) setRevealed(false)
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setRevealed(true)
        observer.disconnect()
      }
    }, { rootMargin: '80px', threshold: 0.05 })
    const onMotionChange = () => {
      if (motion.matches) {
        setRevealed(true)
        observer.disconnect()
      }
    }
    observer.observe(node)
    motion.addEventListener('change', onMotionChange)
    return () => {
      observer.disconnect()
      motion.removeEventListener('change', onMotionChange)
    }
  }, [])

  return (
    <div
      ref={ref}
      className={cn(
        'absolute inset-0 transition-[opacity,transform] duration-[1400ms] ease-out motion-reduce:transform-none motion-reduce:transition-none',
        revealed ? 'scale-100 opacity-100' : 'scale-[1.035] opacity-0',
      )}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        loading="lazy"
        sizes={sizes}
        className={cn(
          'saturate-[0.35]',
          fit === 'contain' ? 'object-contain' : 'object-cover',
          zoomOnHover && 'transition-transform duration-1000 motion-safe:group-hover:scale-[1.035] motion-reduce:transition-none',
          className,
        )}
      />
    </div>
  )
}
