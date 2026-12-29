'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { LogOut, ShieldCheck, UserRound } from 'lucide-react'
import { threeedit } from '@/lib/threeedit'

type Session = Awaited<ReturnType<typeof threeedit.auth.getSession>>

export function AccountPage() {
  const [session, setSession] = useState<Session>(null)
  const [loading, setLoading] = useState(true)
  const [signingOut, setSigningOut] = useState(false)

  useEffect(() => {
    let active = true
    threeedit.auth.getSession().then((current) => {
      if (!active) return
      setSession(current)
      setLoading(false)
    }).catch(() => {
      if (active) setLoading(false)
    })
    const unsubscribe = threeedit.auth.onSessionChange((current) => {
      if (active) setSession(current)
    })
    return () => { active = false; unsubscribe() }
  }, [])

  async function handleSignOut() {
    setSigningOut(true)
    try {
      await threeedit.auth.logout()
    } catch {
      // ignore — redirect happens regardless
    }
    window.location.href = '/'
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f6f8fb]">
        <p className="text-sm font-bold text-[#657381]">Loading your account…</p>
      </main>
    )
  }

  if (!session) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f6f8fb] px-5">
        <div className="w-full max-w-sm rounded-[16px] border border-[#e6eaf0] bg-white p-8 text-center shadow-[0_8px_28px_rgba(21,34,45,.05)]">
          <h1 className="text-lg font-extrabold text-[#17232c]">You are not signed in</h1>
          <p className="mt-2 text-xs leading-5 text-[#657381]">Sign in to view and manage your SMACKGYM account.</p>
          <Link href="/account/login" className="mt-5 inline-flex h-10 items-center justify-center rounded-[10px] bg-[#c7ff00] px-5 text-sm font-extrabold text-[#1d2a16] transition hover:brightness-95">
            Sign in
          </Link>
        </div>
      </main>
    )
  }

  const isAdmin = threeedit.roles.isAdmin(session)

  return (
    <main className="min-h-screen bg-[#f6f8fb] px-5 py-14">
      <div className="mx-auto max-w-md">
        <p className="mb-6 text-2xl font-black tracking-tighter text-[#17232c]">
          SMACK<span className="text-[#657381]">GYM</span>
        </p>

        <div className="rounded-[16px] border border-[#e6eaf0] bg-white p-7 shadow-[0_8px_28px_rgba(21,34,45,.05)]">
          <div className="flex items-center gap-3.5">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f3f9e3] text-lg font-black text-[#6b8a1e]">
              {(session.name || session.email).slice(0, 1).toUpperCase()}
            </span>
            <div className="min-w-0">
              <p className="truncate text-base font-extrabold text-[#17232c]">{session.name || 'Member'}</p>
              <p className="truncate text-xs text-[#657381]">{session.email}</p>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2 rounded-[10px] bg-[#f6f8fa] px-3.5 py-3">
            {isAdmin ? (
              <>
                <ShieldCheck size={17} className="shrink-0 text-[#6b8a1e]" aria-hidden="true" />
                <span className="text-xs font-bold text-[#394957]">Administrator access</span>
              </>
            ) : (
              <>
                <UserRound size={17} className="shrink-0 text-[#6b8a1e]" aria-hidden="true" />
                <span className="text-xs font-bold text-[#394957]">Member account</span>
              </>
            )}
          </div>

          {isAdmin && (
            <Link
              href="/admin"
              className="mt-3 flex h-10 items-center justify-center rounded-[10px] bg-[#17232c] text-sm font-extrabold text-white transition hover:bg-black"
            >
              Open admin dashboard
            </Link>
          )}

          <button
            type="button"
            onClick={handleSignOut}
            disabled={signingOut}
            className="mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-[10px] border border-[#e6eaf0] bg-white text-sm font-bold text-[#394957] transition hover:bg-[#f6f8fa] disabled:opacity-50"
          >
            <LogOut size={16} aria-hidden="true" />
            {signingOut ? 'Signing out…' : 'Sign out'}
          </button>
        </div>

        <p className="mt-5 text-center">
          <Link href="/" className="text-xs font-semibold text-[#657381] hover:text-[#17232c]">← Back to SMACKGYM</Link>
        </p>
      </div>
    </main>
  )
}
