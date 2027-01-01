'use client'

import { threeedit } from '@/lib/threeedit'

// Only attach the current session to this application's administrator API.
export async function adminFetch(path: string, init: RequestInit = {}): Promise<Response> {
  try {
    if (!path.startsWith('/api/admin/') || path.includes('\\') || path.includes('..')) throw new Error('Invalid administrator endpoint.')
    const session = await threeedit.auth.getSession()
    if (!session) return Response.json({ ok: false, error: 'Sign in to continue.' }, { status: 401 })
    const headers = new Headers(init.headers)
    headers.set('Authorization', `Bearer ${session.accessToken}`)
    return await fetch(path, { ...init, headers, cache: 'no-store', redirect: 'error', credentials: 'same-origin' })
  } catch {
    return Response.json({ ok: false, error: 'The request could not be completed. Your changes have not been confirmed.' }, { status: 503 })
  }
}
