import type { Metadata } from 'next'
import { Suspense } from 'react'
import { AuthForm } from '@/components/account/AuthForm'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Create Account — SMACKGYM',
  description: 'Create your SMACKGYM account to save your profile and track your performance journey.',
  robots: { index: false, follow: false },
}

function SignupContent() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-5 py-14 text-[#17232c]">
      <AuthForm mode="signup" />
    </main>
  )
}

export default function SignupPage() {
  return (
    <Suspense fallback={null}>
      <SignupContent />
    </Suspense>
  )
}
