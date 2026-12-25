import Link from 'next/link'
import { Activity } from 'lucide-react'
import { cn } from '@/lib/cn'

interface BrandProps {
  className?: string
}

export function Brand({ className }: BrandProps) {
  return (
    <Link
      href="/"
      aria-label="SMACKGYM home"
      className={cn(
        'inline-flex items-center gap-2.5 font-display text-[1.55rem] uppercase leading-none tracking-[0.045em] text-white',
        className,
      )}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-lime text-ink">
        <Activity size={22} strokeWidth={2.7} aria-hidden="true" />
      </span>
      <span>
        SMACK<span className="text-lime">GYM</span>
      </span>
    </Link>
  )
}
