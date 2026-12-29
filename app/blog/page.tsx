import type { Metadata } from 'next'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: { absolute: 'Blog — SMACKGYM' },
  description: 'Training science, performance coaching and athlete stories from the SMACKGYM team.',
  alternates: { canonical: '/blog' },
}

type Post = {
  id: string
  title: string
  summary: string
  body: string
  kind: string
  brand: string
  mediaUrl: string
  created: string
}

async function fetchPosts(): Promise<Post[]> {
  try {
    const base = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, '') ?? ''
    const response = await fetch(`${base}/api/public/content`, { cache: 'no-store' })
    if (!response.ok) return []
    const payload = (await response.json()) as { ok?: boolean; items?: Post[] }
    return payload.ok ? (payload.items ?? []) : []
  } catch {
    return []
  }
}

function renderBody(body: string) {
  return body
    .split(/\r?\n/)
    .filter((line) => line.trim() !== '')
    .map((line, index) =>
      line.startsWith('# ') ? (
        <h2 key={index} className="mt-6 text-lg font-extrabold text-[#17232c]">{line.slice(2)}</h2>
      ) : (
        <p key={index} className="mb-3 text-sm leading-6 text-[#4a5866]">{line}</p>
      ),
    )
}

export default async function BlogPage() {
  const posts = await fetchPosts()

  return (
    <div className="mx-auto max-w-3xl px-5 py-14">
      <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#83bd00]">SMACKGYM</p>
      <h1 className="mt-2 text-3xl font-black tracking-tight text-[#17232c]">Blog</h1>
      <p className="mt-2 max-w-xl text-sm leading-6 text-[#4a5866]">
        Training science, performance coaching and athlete stories from the SMACKGYM team.
      </p>

      {posts.length === 0 ? (
        <div className="mt-10 rounded-[15px] border border-dashed border-[#e6eaf0] bg-white px-6 py-12 text-center">
          <p className="text-sm font-bold text-[#17232c]">No published posts yet</p>
          <p className="mt-1 text-xs text-[#8997a5]">
            When a post is marked Published in the dashboard Content Studio, it appears here automatically.
          </p>
          <Link href="/" className="mt-4 inline-block text-xs font-extrabold text-[#3d5a10] underline">
            ← Back to SMACKGYM
          </Link>
        </div>
      ) : (
        <div className="mt-10 space-y-8">
          {posts.map((post) => (
            <article key={post.id} className="rounded-[15px] border border-[#e6eaf0] bg-white p-7">
              <p className="text-[10px] font-extrabold uppercase tracking-wide text-[#8997a5]">
                {post.kind || 'Blog'} · {post.brand} · {post.created || '—'}
              </p>
              <h2 className="mt-1.5 text-xl font-black tracking-tight text-[#17232c]">{post.title}</h2>
              {post.mediaUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={post.mediaUrl} alt={post.title} className="mt-4 max-h-80 w-full rounded-[10px] object-cover" />
              )}
              {post.summary && <p className="mt-3 text-sm font-semibold leading-6 text-[#394957]">{post.summary}</p>}
              {post.body && <div className="mt-3">{renderBody(post.body)}</div>}
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
