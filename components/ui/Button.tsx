import Link from 'next/link'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'
type ButtonSize = 'default' | 'small'

export function buttonClasses(
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'default',
  className?: string,
) {
  return cn(
    'inline-flex items-center justify-center gap-2 rounded-full font-extrabold uppercase tracking-[0.11em] transition duration-200 disabled:cursor-not-allowed disabled:opacity-45',
    size === 'default' ? 'min-h-12 px-6 py-3 text-xs' : 'min-h-10 px-4 py-2.5 text-[0.68rem]',
    variant === 'primary' &&
      'bg-lime text-ink shadow-glow hover:bg-white hover:shadow-none',
    variant === 'secondary' &&
      'border border-line bg-surface text-white hover:border-lime hover:text-lime',
    variant === 'ghost' && 'text-muted hover:text-lime',
    className,
  )
}

interface ButtonLinkProps {
  href: string
  children: ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  ariaLabel?: string
}

export function ButtonLink({
  href,
  children,
  variant = 'primary',
  size = 'default',
  className,
  ariaLabel,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      className={buttonClasses(variant, size, className)}
    >
      {children}
    </Link>
  )
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
}

export function Button({
  variant = 'primary',
  size = 'default',
  className,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses(variant, size, className)}
      {...props}
    />
  )
}
