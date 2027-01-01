import Link from 'next/link'

export default function AdminNotFound() {
  return <section className="-mt-[72px] flex min-h-screen items-center justify-center bg-[#F7F8FA] px-6 text-[#101212]">
    <div className="max-w-lg rounded-2xl border bg-white p-8"><p className="text-xs font-bold uppercase tracking-widest text-slate-500">SMACK COMMAND · 404</p><h1 className="mt-3 text-2xl font-bold">Workspace not found</h1><p className="my-5 leading-7 text-slate-600">This address is not registered. Open an existing department or return to Content Studio to find your saved documents.</p><div className="flex flex-wrap gap-3"><Link className="rounded-lg bg-[#C7FF00] px-4 py-3 font-bold" href="/admin">Command overview</Link><Link className="rounded-lg border px-4 py-3 font-bold" href="/admin/content">Content Studio</Link></div></div>
  </section>
}
