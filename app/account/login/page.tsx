import type { Metadata } from 'next'
import { Suspense } from 'react'
import { AuthForm } from '@/components/account/AuthForm'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Sign In — SMACKGYM',
  description: 'Sign in to your SMACKGYM account to continue your performance journey.',
  robots: { index: false, follow: false },
}

function LoginContent() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-5 py-14 text-[#17232c]">
      <AuthForm mode="login" />
    </main>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginContent />
    </Suspense>
  )
}
