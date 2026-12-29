import Link from 'next/link'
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
      <img
        src="/images/3edit-managed/chatgpt-image-27-sept-2026-18-37-00-7a16c767f6ee6077f645.png"
        alt="SMACKGYM logo"
        data-3edit-logo="full"
        className="h-10 w-auto object-contain"
      />
    </Link>
  )
}
