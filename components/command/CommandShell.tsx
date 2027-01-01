'use client'

import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import Link from 'next/link'
import { Search } from 'lucide-react'
import { threeedit } from '@/lib/threeedit'
import { COMMAND_MANIFEST, findDepartment, findViewByRoute } from '@/lib/command'
import { CommandView } from '@/components/command/CommandView'
import { LiveApplications } from '@/components/command/LiveApplications'
import { LiveContentStudio } from '@/components/command/LiveContentStudio'
import { isLiveContentRoute } from '@/lib/command/content'

type Access = 'loading' | 'offline' | 'login' | 'denied' | 'admin'

export function CommandShell({ pathname }: { pathname: string }) {
  const [access, setAccess] = useState<Access>('loading')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [query, setQuery] = useState('')
  const [navigationOpen, setNavigationOpen] = useState(false)
  const epoch = useRef(0)

  useEffect(() => {
    setNavigationOpen(false)
    setQuery('')
  }, [pathname])

  const load = useCallback(async () => {
    const version = ++epoch.current
    setAccess('loading')
    try {
      if (!threeedit.config.isLive) {
        setAccess('offline')
        return
      }
      const session = await threeedit.auth.getSession()
      if (version !== epoch.current) return
      if (!session) {
        setAccess('login')
        return
      }
      if (!threeedit.roles.isAdmin(session)) {
        setAccess('denied')
        return
      }
      setName(session.name || 'Administrator')
      setEmail(session.email)
      setAccess('admin')
    } catch {
      if (version === epoch.current) setAccess('denied')
    }
  }, [])

  useEffect(() => {
    void load()
    const unsubscribe = threeedit.auth.onSessionChange(() => { void load() })
    return () => { ++epoch.current; unsubscribe() }
  }, [load])

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    setBusy(true)
    setError('')
    try {
      const result = await threeedit.auth.login(email, password)
      if (!result.ok) {
        setError(result.error || 'Sign in failed. Check your email and password.')
        return
      }
      if (result.session && !threeedit.roles.isAdmin(result.session)) {
        setError('This account does not have administrator access.')
        return
      }
      await load()
    } catch {
      setError('Sign in is temporarily unavailable. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  async function handleLogout() {
    if (busy) return
    setBusy(true)
    setError('')
    try {
      await threeedit.auth.logout()
      ++epoch.current
      setPassword('')
      setName('')
      setAccess('login')
    } catch {
      setError('Sign out could not be confirmed. Please retry.')
    } finally {
      setBusy(false)
    }
  }

  if (access === 'loading' || access === 'offline' || access === 'login' || access === 'denied') {
    return <GateScreen access={access} email={email} password={password} error={error} busy={busy} onEmail={(value) => setEmail(value)} onPassword={(value) => setPassword(value)} onSubmit={handleLogin} />
  }

  const currentView = findViewByRoute(pathname) ?? COMMAND_MANIFEST.views[0]
  if (!currentView) return null
  const department = findDepartment(currentView.dept) ?? COMMAND_MANIFEST.departments[0]

  const results = query.trim()
    ? COMMAND_MANIFEST.views.filter((view) =>
        `${view.label} ${view.route} ${departmentName(view.dept)}`.toLowerCase().includes(query.trim().toLowerCase()),
      ).slice(0, 8)
    : []

  return (
    <div className="-mt-[72px] min-h-screen bg-[#f6f8fb] text-[13px] text-[#17232c]">
      <aside className="relative z-20 flex w-full flex-col border-b border-[#e6eaf0] bg-white lg:fixed lg:inset-y-0 lg:left-0 lg:w-[262px] lg:border-b-0 lg:border-r">
        <div className="border-b border-[#e6eaf0] px-[22px] pb-4 pt-7">
          <p className="text-[22px] font-black tracking-[-1.2px] text-[#17232c]">
            SMACK<span className="pl-1 text-xs font-bold tracking-tight text-[#657381]">COMMAND</span>
          </p>
          <span className="mt-2.5 inline-block rounded-lg bg-[#eff8d4] px-2.5 py-1.5 text-[10px] font-extrabold tracking-wide text-[#3d5a10]">
            {COMMAND_MANIFEST.version.toUpperCase()} · PRE-LAUNCH
          </span>
        </div>

        <button
          type="button"
          onClick={() => setNavigationOpen(open => !open)}
          aria-expanded={navigationOpen}
          aria-controls="command-departments"
          className="m-3 rounded-lg border border-[#e6eaf0] px-4 py-3 text-left text-xs font-bold lg:hidden"
        >
          {navigationOpen ? 'Close departments' : 'Browse departments'}
        </button>
        <nav id="command-departments" className={`${navigationOpen ? 'block' : 'hidden'} max-h-[60vh] flex-1 overflow-y-auto px-2.5 pb-7 pt-3 lg:block lg:max-h-none`} aria-label="Departments">
          {COMMAND_MANIFEST.departments.map((dept) => (
            <DeptNav
              key={`${dept.key}:${currentView.dept}`}
              dept={dept}
              activeKey={currentView.dept}
              currentRoute={currentView.route}
            />
          ))}
        </nav>

        <div className="hidden border-t border-[#e6eaf0] px-4 py-4 text-[11px] text-[#657381] lg:block">
          <span aria-hidden="true" className="mr-1.5 inline-block h-[7px] w-[7px] rounded-full bg-[#68bd62]" />
          {name} · {department.role}
        </div>
      </aside>

      <div className="min-w-0 lg:ml-[262px]">
        <header className="sticky top-0 z-10 flex h-[75px] items-center gap-3 border-b border-[#e6eaf0] bg-white px-4 sm:gap-5 sm:px-7">
          <div className="relative max-w-[540px] flex-1">
            <Search size={15} aria-hidden="true" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#83909d]" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={`Search ${COMMAND_MANIFEST.route_count} screens…`}
              aria-label="Search screens"
              className="h-[41px] w-full rounded-[10px] border-0 bg-[#f6f8fa] pl-10 pr-3 text-xs text-[#17232c] outline-none placeholder:text-[#83909d]"
            />
            {results.length > 0 && (
              <div className="absolute left-0 right-0 top-[45px] overflow-hidden rounded-[10px] border border-[#e6eaf0] bg-white shadow-lg">
                {results.map((view) => (
                  <Link key={view.route} href={view.route} onClick={() => setQuery('')} className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs hover:bg-[#f6f8fa]">
                    <span className="font-bold text-[#17232c]">{view.label}</span>
                    <span className="text-[10px] font-semibold uppercase tracking-wide text-[#8997a5]">{departmentName(view.dept)}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="ml-auto flex items-center gap-2.5">
            <span className="hidden rounded-lg border border-[#e6eaf0] bg-[#f3f9e3] px-3 py-1.5 text-[11px] font-extrabold tracking-wide text-[#3d5a10] sm:inline-block">
              {COMMAND_MANIFEST.stage.toUpperCase()}
            </span>
            <button
              type="button"
              onClick={handleLogout}
              disabled={busy}
              className="rounded-lg border border-[#e6eaf0] px-3 py-1.5 text-[11px] font-bold text-[#394957] hover:bg-[#f6f8fa]"
            >
              {busy ? 'Signing out…' : 'Sign out'}
            </button>
          </div>
        </header>

        <main className="mx-auto max-w-[1200px] px-4 py-7 sm:px-7">
          {error && <p role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-red-800">{error}</p>}
          <div className="mb-5 flex flex-wrap items-center gap-2 text-[11px] font-semibold text-[#8997a5]">
            <span>Command</span>
            <span aria-hidden="true">/</span>
            <span>{department.name}</span>
            <span aria-hidden="true">/</span>
            <span className="text-[#17232c]">{currentView.label}</span>
          </div>

          <details className="mb-5 rounded-xl border border-[#e6eaf0] bg-white p-4">
            <summary className="cursor-pointer text-xs font-bold text-[#657381]">Design reference · example metrics, not live business figures</summary>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {department.metrics.map((metric) => (
                <MetricCard key={metric[0]} metric={{ label: metric[0], value: metric[1], note: metric[2] }} />
              ))}
            </div>
          </details>

          {currentView.route === '/admin/partnerships/applications' ? (
            <LiveApplications />
          ) : isLiveContentRoute(currentView.route) ? (
            <LiveContentStudio key={currentView.route} route={currentView.route} />
          ) : (
            <CommandView key={currentView.route} view={currentView} />
          )}

          <div className="mt-6 grid gap-3 md:grid-cols-3">
            <InfoCard title="Navigation" text={department.nav} />
            <InfoCard title="Planned workflow" text={department.workflow} />
            <InfoCard title="Planned access rules" text={department.guard} />
          </div>
        </main>
      </div>
    </div>
  )
}

function departmentName(key: string): string {
  return findDepartment(key)?.name ?? key
}

function DeptNav({ dept, activeKey, currentRoute }: {
  dept: (typeof COMMAND_MANIFEST.departments)[number]
  activeKey: string
  currentRoute: string
}) {
  const [open, setOpen] = useState(activeKey === dept.key)
  const isActive = activeKey === dept.key

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(value => !value)}
        aria-expanded={open}
        className={`flex w-full items-center gap-2.5 rounded-[9px] px-2.5 py-2.5 text-left text-xs font-semibold ${isActive ? 'bg-[#eef8d1] text-[#1d2a16]' : 'text-[#394957] hover:bg-[#f2f5f7]'}`}
      >
        <span aria-hidden="true" className="w-[18px] text-center text-[11px] text-[#8997a5]">{dept.name.slice(0, 1)}</span>
        <span className="min-w-0 flex-1 truncate">{dept.name}</span>
      </button>
      {open && (
        <div className="mb-2 ml-[31px] mt-0.5 grid gap-0.5 border-l border-[#e6eaf0] pl-1.5">
          {dept.tabs.map((tab) => (
            <Link
              key={tab.route}
              href={tab.route}
              aria-current={tab.route === currentRoute ? 'page' : undefined}
              className={`block rounded-[7px] px-2.5 py-[7px] text-[11px] ${tab.route === currentRoute ? 'bg-[#f4fae7] font-bold text-[#222f17]' : 'text-[#667583] hover:bg-[#f6f8fa]'}`}
            >
              {tab.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

function MetricCard({ metric }: { metric: { label: string; value: string; note: string } }) {
  return (
    <div className="rounded-[15px] border border-[#e6eaf0] bg-white p-4 shadow-[0_6px_24px_rgba(21,34,45,.035)]">
      <p className="text-[11px] font-bold uppercase tracking-wide text-[#8997a5]">{metric.label}</p>
      <p className="mt-1.5 text-xl font-black tracking-tight text-[#17232c]">{metric.value}</p>
      <p className="mt-0.5 text-[11px] font-semibold text-[#657381]">{metric.note}</p>
    </div>
  )
}

function InfoCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-[15px] border border-[#e6eaf0] bg-white p-4">
      <p className="text-[10px] font-extrabold uppercase tracking-wide text-[#8997a5]">{title}</p>
      <p className="mt-1.5 text-xs leading-5 text-[#394957]">{text}</p>
    </div>
  )
}

function GateScreen({ access, email, password, error, busy, onEmail, onPassword, onSubmit }: {
  access: Access
  email: string
  password: string
  error: string
  busy: boolean
  onEmail: (value: string) => void
  onPassword: (value: string) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}) {
  if (access === 'loading') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f6f8fb]">
        <p className="text-sm font-bold text-[#657381]">Checking access…</p>
      </div>
    )
  }

  if (access === 'offline') {
    return (
      <GateCard title="Live sign in is not connected" body="This preview does not have a live backend, so real accounts are unavailable. Connect the backend and publish to enable administrator sign in." />
    )
  }

  if (access === 'denied') {
    return (
      <GateCard title="Administrator access required" body={error || 'Your account is signed in but does not have administrator permissions for this workspace.'} />
    )
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f6f8fb] px-5">
      <div className="w-full max-w-sm">
        <p className="mb-8 text-2xl font-black tracking-tighter text-[#17232c]">
          SMACK<span className="text-[#657381]">COMMAND</span>
        </p>
        <div className="rounded-[15px] border border-[#e6eaf0] bg-white p-8 shadow-[0_6px_24px_rgba(21,34,45,.035)]">
          <h1 className="text-lg font-extrabold text-[#17232c]">Admin sign in</h1>
          <p className="mt-1 text-xs leading-5 text-[#657381]">
            Authorised administrators only. Each administrator API request checks your account permissions.
          </p>

          {error && (
            <div className="mt-4 rounded-lg bg-[#ffe6e6] px-3 py-2.5 text-xs leading-5 text-[#8a2b2b]">{error}</div>
          )}

          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="gate-email" className="mb-1.5 block text-[11px] font-bold uppercase tracking-wide text-[#657381]">Email</label>
              <input
                id="gate-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(event) => onEmail(event.target.value)}
                className="h-10 w-full rounded-[10px] border border-[#e6eaf0] bg-[#f6f8fa] px-3 text-sm outline-none focus:border-[#83bd00] focus:ring-2 focus:ring-[#c7ff00]/40"
                placeholder="you@smackgym.com"
              />
            </div>
            <div>
              <label htmlFor="gate-password" className="mb-1.5 block text-[11px] font-bold uppercase tracking-wide text-[#657381]">Password</label>
              <input
                id="gate-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(event) => onPassword(event.target.value)}
                className="h-10 w-full rounded-[10px] border border-[#e6eaf0] bg-[#f6f8fa] px-3 text-sm outline-none focus:border-[#83bd00] focus:ring-2 focus:ring-[#c7ff00]/40"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              disabled={busy}
              className="h-10 w-full rounded-[10px] bg-[#c7ff00] text-sm font-extrabold text-[#1d2a16] transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {busy ? 'Signing in…' : 'Sign in to Command'}
            </button>
          </form>

          <p className="mt-5 text-center text-[11px] leading-5 text-[#8997a5]">
            The first account created becomes the administrator.
          </p>
        </div>
        <p className="mt-6 text-center">
          <Link href="/" className="text-xs font-semibold text-[#657381] hover:text-[#17232c]">← Back to SMACKGYM</Link>
        </p>
      </div>
    </div>
  )
}

function GateCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f6f8fb] px-5">
      <div className="w-full max-w-md rounded-[15px] border border-[#e6eaf0] bg-white p-8 text-center shadow-[0_6px_24px_rgba(21,34,45,.035)]">
        <h1 className="text-lg font-extrabold text-[#17232c]">{title}</h1>
        <p className="mt-2 text-xs leading-5 text-[#657381]">{body}</p>
        <Link href="/" className="mt-6 inline-block text-xs font-semibold text-[#657381] hover:text-[#17232c]">← Back to SMACKGYM</Link>
      </div>
    </div>
  )
}
