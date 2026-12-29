'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, ChevronDown, LogOut, Menu, UserRound, X } from 'lucide-react'
import { Brand } from '@/components/Brand'
import { cn } from '@/lib/cn'
import { threeedit } from '@/lib/threeedit'

const NAV_LINKS = [
  { label: 'How It Works', href: '/#how-it-works', match: '/' },
  { label: 'Performance Check', href: '/assessment', match: '/assessment' },
  { label: '30 Days Free', href: '/30-days', match: '/30-days' },
  { label: 'For Coaches', href: '/coaches', match: '/coaches' },
  { label: 'For Organisations', href: '/partners', match: '/partners' },
  { label: 'For Creators', href: '/creators', match: '/creators' },
]

export function Header() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [session, setSession] = useState<{ name: string; email: string } | null>(null)
  const [accountOpen, setAccountOpen] = useState(false)
  const accountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let active = true
    if (typeof window === 'undefined') return
    void threeedit.auth.getSession().then((current) => {
      if (!active || !current) return
      setSession({ name: current.name, email: current.email })
    }).catch(() => {
      // ignore — header simply stays signed-out until a session appears
    })
    const unsubscribe = threeedit.auth.onSessionChange((current) => {
      if (active) setSession(current ? { name: current.name, email: current.email } : null)
    })
    return () => { active = false; unsubscribe() }
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setAccountOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!accountOpen) return
    function onClick(event: MouseEvent) {
      if (accountRef.current && !accountRef.current.contains(event.target as Node)) setAccountOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [accountOpen])

  const isActive = (match: string) => {
    if (match === '/') {
      return pathname === '/'
    }
    return pathname.startsWith(match)
  }

  if (pathname.startsWith('/admin')) {
    return null
  }

  async function handleSignOut() {
    setAccountOpen(false)
    try {
      await threeedit.auth.logout()
    } catch {
      // ignore — redirect happens regardless
    }
    window.location.href = '/'
  }

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line/70 bg-ink/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 max-[374px]:px-4 sm:px-8 lg:px-10">
        <Brand className="shrink-0 max-[374px]:gap-1.5 max-[374px]:text-lg" />

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 xl:flex"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={cn(
                'text-sm font-medium transition-colors hover:text-white',
                isActive(link.match) ? 'text-white' : 'text-muted',
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/early-access"
            className="inline-flex items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.12em] text-ink transition hover:bg-white"
          >
            Join the waiting list
            <ArrowUpRight size={15} strokeWidth={2.8} aria-hidden="true" />
          </Link>

          {session ? (
            <div className="relative" ref={accountRef}>
              <button
                type="button"
                onClick={() => setAccountOpen((open) => !open)}
                aria-expanded={accountOpen}
                className="flex items-center gap-2 rounded-full border border-line px-3 py-2 text-xs font-bold text-white transition hover:border-lime"
              >
                <UserRound size={15} aria-hidden="true" />
                <span className="max-w-[90px] truncate">{session.name || 'Account'}</span>
                <ChevronDown size={14} aria-hidden="true" />
              </button>
              {accountOpen && (
                <div className="absolute right-0 top-full mt-2 w-52 overflow-hidden rounded-xl border border-line bg-ink shadow-card">
                  <p className="border-b border-line/70 px-4 py-3 text-xs font-bold text-white">{session.name || 'Account'}</p>
                  <Link href="/account" onClick={() => setAccountOpen(false)} className="flex items-center gap-2.5 px-4 py-3 text-sm font-semibold text-muted transition hover:bg-surface hover:text-white">
                    <UserRound size={16} aria-hidden="true" /> Your account
                  </Link>
                  <button type="button" onClick={handleSignOut} className="flex w-full items-center gap-2.5 px-4 py-3 text-left text-sm font-semibold text-muted transition hover:bg-surface hover:text-white">
                    <LogOut size={16} aria-hidden="true" /> Sign out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link href="/account/login" className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-xs font-extrabold uppercase tracking-[0.12em] text-white transition hover:border-lime">
              Sign in
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-2 xl:hidden">
          <Link
            href="/early-access"
            onClick={() => setMenuOpen(false)}
            className="inline-flex min-h-11 w-24 items-center justify-center rounded-full bg-lime px-2 py-2 text-center text-[0.65rem] font-extrabold uppercase leading-4 tracking-[0.04em] text-ink transition hover:bg-white"
          >
            Join the waiting list
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface text-white transition hover:border-lime"
          >
            {menuOpen ? (
              <X size={22} aria-hidden="true" />
            ) : (
              <Menu size={22} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div
          id="mobile-menu"
          className="border-t border-line bg-ink px-5 pb-6 pt-4 shadow-card xl:hidden"
        >
          <nav aria-label="Mobile navigation" className="mx-auto flex max-w-7xl flex-col">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between border-b border-line/70 py-4 text-base font-semibold text-white"
              >
                {link.label}
                <ArrowUpRight size={17} className="text-muted" aria-hidden="true" />
              </Link>
            ))}
            <Link
              href="/early-access"
              onClick={() => setMenuOpen(false)}
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-lime px-5 py-3.5 text-sm font-extrabold uppercase tracking-[0.12em] text-ink"
            >
              Join the waiting list
              <ArrowUpRight size={17} strokeWidth={2.8} aria-hidden="true" />
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
