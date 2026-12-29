'use client'

import { useEffect, useState, type FormEvent } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { CheckCircle2 } from 'lucide-react'
import { SiApple, SiGoogle } from '@icons-pack/react-simple-icons'
import { threeedit } from '@/lib/threeedit'

type Mode = 'login' | 'signup'

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter()
  useSearchParams()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)
  const [nextPath, setNextPath] = useState<string | null>(null)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const next = params.get('next')
    if (next && next.startsWith('/') && !next.startsWith('//')) setNextPath(next)
  }, [])

  function destinationFor(): string {
    if (nextPath) return nextPath
    return mode === 'signup' ? '/early-access' : '/'
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    setBusy(true)
    setError('')
    setNotice('')
    try {
      const result =
        mode === 'signup'
          ? await threeedit.auth.register({ name, email, password })
          : await threeedit.auth.login(email, password)

      if (!result.ok) {
        setError(result.error || 'Something went wrong. Please try again.')
        return
      }
      if (result.needsEmailConfirmation) {
        setNotice('Check your inbox. We sent a confirmation link — click it, then sign in here.')
        setBusy(false)
        return
      }

      const session = result.session
      if (!session) {
        setError('Please try again.')
        return
      }
      const isAdmin = threeedit.roles.isAdmin(session)
      router.push(isAdmin ? '/admin' : destinationFor())
    } catch {
      setError('Something went wrong. Please try again.')
      setBusy(false)
    }
  }

  const socialNote = 'Google and Apple sign-in activate once the site is published with your provider credentials.'

  return (
    <div className="w-full max-w-sm">
      <Link href="/" className="mb-7 inline-block text-2xl font-black tracking-tighter text-[#17232c]">
        SMACK<span className="text-[#657381]">GYM</span>
      </Link>

      <div className="rounded-[16px] border border-[#e6eaf0] bg-white p-7 shadow-[0_8px_28px_rgba(21,34,45,.05)]">
        <h1 className="text-lg font-extrabold text-[#17232c]">
          {mode === 'signup' ? 'Create your account' : 'Sign in'}
        </h1>
        <p className="mt-1 text-xs leading-5 text-[#657381]">
          {mode === 'signup'
            ? 'Join SMACKGYM to save your profile and track your performance journey.'
            : 'Welcome back. Sign in to continue where you left off.'}
        </p>

        <div className="mt-5 grid gap-2.5">
          <button
            type="button"
            disabled
            title={socialNote}
            className="flex h-11 w-full items-center justify-center gap-2.5 rounded-[10px] border border-[#e6eaf0] bg-white text-sm font-bold text-[#8997a5]"
          >
            <SiGoogle size={18} aria-hidden="true" className="opacity-40" />
            Continue with Google
            <span className="ml-auto rounded-full bg-[#f3f9e3] px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-[#6b8a1e]">Soon</span>
          </button>
          <button
            type="button"
            disabled
            title={socialNote}
            className="flex h-11 w-full items-center justify-center gap-2.5 rounded-[10px] border border-[#e6eaf0] bg-white text-sm font-bold text-[#8997a5]"
          >
            <SiApple size={18} aria-hidden="true" className="opacity-40" />
            Continue with Apple
            <span className="ml-auto rounded-full bg-[#f3f9e3] px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-[#6b8a1e]">Soon</span>
          </button>
        </div>

        <div className="my-5 flex items-center gap-3">
          <span aria-hidden="true" className="h-px flex-1 bg-[#eef1f5]" />
          <span className="text-[10px] font-bold uppercase tracking-wide text-[#a7b2bd]">or with email</span>
          <span aria-hidden="true" className="h-px flex-1 bg-[#eef1f5]" />
        </div>

        {notice && (
          <div className="mb-4 flex items-start gap-2 rounded-lg bg-[#eef8d1] px-3 py-2.5 text-xs leading-5 text-[#3d5a10]">
            <CheckCircle2 size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
            <span>{notice}</span>
          </div>
        )}
        {error && (
          <div className="mb-4 rounded-lg bg-[#ffe6e6] px-3 py-2.5 text-xs leading-5 text-[#8a2b2b]">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <div>
              <label htmlFor="auth-name" className="mb-1.5 block text-[11px] font-bold uppercase tracking-wide text-[#657381]">
                Full name
              </label>
              <input
                id="auth-name"
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="h-10 w-full rounded-[10px] border border-[#e6eaf0] bg-[#f6f8fa] px-3 text-sm outline-none focus:border-[#83bd00] focus:ring-2 focus:ring-[#c7ff00]/40"
                placeholder="Your name"
              />
            </div>
          )}
          <div>
            <label htmlFor="auth-email" className="mb-1.5 block text-[11px] font-bold uppercase tracking-wide text-[#657381]">
              Email
            </label>
            <input
              id="auth-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="h-10 w-full rounded-[10px] border border-[#e6eaf0] bg-[#f6f8fa] px-3 text-sm outline-none focus:border-[#83bd00] focus:ring-2 focus:ring-[#c7ff00]/40"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label htmlFor="auth-password" className="mb-1.5 block text-[11px] font-bold uppercase tracking-wide text-[#657381]">
              Password
            </label>
            <input
              id="auth-password"
              type="password"
              required
              minLength={8}
              autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="h-10 w-full rounded-[10px] border border-[#e6eaf0] bg-[#f6f8fa] px-3 text-sm outline-none focus:border-[#83bd00] focus:ring-2 focus:ring-[#c7ff00]/40"
              placeholder="At least 8 characters"
            />
          </div>
          <button
            type="submit"
            disabled={busy}
            className="h-10 w-full rounded-[10px] bg-[#c7ff00] text-sm font-extrabold text-[#1d2a16] transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {busy ? 'Please wait…' : mode === 'signup' ? 'Create account' : 'Sign in'}
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-[#657381]">
          {mode === 'signup' ? (
            <>Already have an account? <Link href="/account/login" className="font-bold text-[#17232c] hover:underline">Sign in</Link></>
          ) : (
            <>New to SMACKGYM? <Link href="/account/signup" className="font-bold text-[#17232c] hover:underline">Create an account</Link></>
          )}
        </p>
      </div>

      <p className="mt-5 text-center text-[11px] leading-5 text-[#8997a5]">
        By continuing you agree to our draft{' '}
        <Link href="/terms" className="font-semibold text-[#657381] hover:text-[#17232c]">terms</Link> and{' '}
        <Link href="/privacy" className="font-semibold text-[#657381] hover:text-[#17232c]">privacy information</Link>.
      </p>
    </div>
  )
}
