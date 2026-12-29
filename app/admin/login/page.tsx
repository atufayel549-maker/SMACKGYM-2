'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { threeedit } from '@/lib/threeedit'

export default function AdminLoginPage() {
  const [mode, setMode] = useState<'login' | 'create'>('create')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    setBusy(true)
    setError('')
    setNotice('')
    try {
      const result =
        mode === 'create'
          ? await threeedit.auth.register({ name, email, password })
          : await threeedit.auth.login(email, password)

      if (!result.ok) {
        setError(result.error || 'Something went wrong. Please try again.')
        return
      }
      if (result.needsEmailConfirmation) {
        setNotice('Check your inbox — we sent a confirmation link. Click it, then sign in here.')
        return
      }
      const session = result.session
      if (!session) {
        setError('Please try again.')
        return
      }
      if (!threeedit.roles.isAdmin(session)) {
        setError('This account does not have administrator access. Ask an existing admin to grant it, or use the first account on this site.')
        return
      }
      window.location.href = '/admin'
    } catch {
      setError('Sign in is temporarily unavailable. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f6f8fb] px-5">
      <div className="w-full max-w-sm">
        <Link href="/" className="mb-8 inline-block">
          <span className="text-2xl font-black tracking-tighter text-[#17232c]">
            SMACK<span className="text-[#657381]">COMMAND</span>
          </span>
        </Link>

        <div className="rounded-[15px] border border-[#e6eaf0] bg-white p-8 shadow-[0_6px_24px_rgba(21,34,45,.035)]">
          <h1 className="text-lg font-extrabold text-[#17232c]">
            {mode === 'create' ? 'Create the admin account' : 'Admin sign in'}
          </h1>
          <p className="mt-1 text-xs leading-5 text-[#657381]">
            {mode === 'create'
              ? 'Authorised staff only. The first account created on this site becomes the administrator.'
              : 'Authorised staff only. Access is limited to administrators and all activity is audited.'}
          </p>

          <div className="mt-5 grid grid-cols-2 gap-1 rounded-[10px] bg-[#f6f8fa] p-1">
            <button
              type="button"
              onClick={() => { setMode('create'); setError(''); setNotice('') }}
              className={`h-8 rounded-lg text-xs font-extrabold transition ${mode === 'create' ? 'bg-white text-[#17232c] shadow-sm' : 'text-[#657381]'}`}
            >
              Create admin
            </button>
            <button
              type="button"
              onClick={() => { setMode('login'); setError(''); setNotice('') }}
              className={`h-8 rounded-lg text-xs font-extrabold transition ${mode === 'login' ? 'bg-white text-[#17232c] shadow-sm' : 'text-[#657381]'}`}
            >
              Sign in
            </button>
          </div>

          {notice && (
            <div className="mt-4 rounded-lg bg-[#eef8d1] px-3 py-2.5 text-xs leading-5 text-[#3d5a10]">{notice}</div>
          )}
          {error && (
            <div className="mt-4 rounded-lg bg-[#ffe6e6] px-3 py-2.5 text-xs leading-5 text-[#8a2b2b]">{error}</div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {mode === 'create' && (
              <div>
                <label htmlFor="admin-name" className="mb-1.5 block text-[11px] font-bold uppercase tracking-wide text-[#657381]">
                  Full name
                </label>
                <input
                  id="admin-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="h-10 w-full rounded-[10px] border border-[#e6eaf0] bg-[#f6f8fa] px-3 text-sm text-[#17232c] outline-none focus:border-[#83bd00] focus:ring-2 focus:ring-[#c7ff00]/40"
                  placeholder="Your name"
                />
              </div>
            )}

            <div>
              <label htmlFor="admin-email" className="mb-1.5 block text-[11px] font-bold uppercase tracking-wide text-[#657381]">
                Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="h-10 w-full rounded-[10px] border border-[#e6eaf0] bg-[#f6f8fa] px-3 text-sm text-[#17232c] outline-none focus:border-[#83bd00] focus:ring-2 focus:ring-[#c7ff00]/40"
                placeholder="you@smackgym.com"
              />
            </div>

            <div>
              <label htmlFor="admin-password" className="mb-1.5 block text-[11px] font-bold uppercase tracking-wide text-[#657381]">
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                minLength={8}
                autoComplete={mode === 'create' ? 'new-password' : 'current-password'}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="h-10 w-full rounded-[10px] border border-[#e6eaf0] bg-[#f6f8fa] px-3 text-sm text-[#17232c] outline-none focus:border-[#83bd00] focus:ring-2 focus:ring-[#c7ff00]/40"
                placeholder="At least 8 characters"
              />
            </div>

            <button
              type="submit"
              disabled={busy}
              className="h-10 w-full rounded-[10px] bg-[#c7ff00] text-sm font-extrabold text-[#1d2a16] transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {busy ? 'Please wait…' : mode === 'create' ? 'Create admin account' : 'Sign in to Command'}
            </button>
          </form>

          <p className="mt-5 text-center text-[11px] leading-5 text-[#8997a5]">
            {mode === 'create'
              ? 'Use a private work email — this becomes your admin login.'
              : <>New here? <button type="button" onClick={() => setMode('create')} className="font-bold text-[#17232c] hover:underline">Create the admin account</button></>}
          </p>
        </div>

        <p className="mt-6 text-center">
          <Link href="/" className="text-xs font-semibold text-[#657381] hover:text-[#17232c]">← Back to SMACKGYM</Link>
        </p>
      </div>
    </div>
  )
}
