'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

export function CreatorReveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    const node = ref.current
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!node || preference.matches || !('IntersectionObserver' in window)) return
    if (node.getBoundingClientRect().top > window.innerHeight) setVisible(false)
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect() }
    }, { threshold: 0.05, rootMargin: '60px' })
    const onChange = () => { if (preference.matches) { setVisible(true); observer.disconnect() } }
    observer.observe(node)
    preference.addEventListener('change', onChange)
    return () => { observer.disconnect(); preference.removeEventListener('change', onChange) }
  }, [])
  return <div ref={ref} data-visible={visible} className={cn('group/creator-reveal transition-[opacity,transform] duration-700 motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none', visible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0', className)}>{children}</div>
}
