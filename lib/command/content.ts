export const CONTENT_ENTITY = 'contentitem'
export const CONTENT_KINDS = ['Blog', 'Article', 'Video', 'Guide', 'Campaign'] as const
export const REVIEW_DEPENDENCY = 'Publishing and review decisions are unavailable until version history, review records and publication jobs are connected. You can save drafts.'
export interface ContentRow {
  id: string; title: string; slug: string; kind: string; summary: string; body: string
  status: string; destination: string; owner: string; brand: string; created: string; updatedAt: string
}
export interface ContentDraft { title: string; slug: string; kind: string; summary: string; body: string; destination: string; brand: string }
export const EMPTY_DRAFT: ContentDraft = { title: '', slug: '', kind: 'Blog', summary: '', body: '', destination: 'Website', brand: 'SMACKGYM' }
export const slugify = (title: string) => title.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 120)

export function parseDraft(input: Record<string, unknown>): { ok: true; draft: ContentDraft } | { ok: false; error: string } {
  if (input.status != null && input.status !== 'Draft') return { ok: false, error: REVIEW_DEPENDENCY }
  const limits = { title: 200, slug: 120, kind: 30, summary: 1000, body: 100000, destination: 100, brand: 100 }
  const draft = { ...EMPTY_DRAFT }
  for (const key of Object.keys(limits) as (keyof ContentDraft)[]) {
    if (typeof input[key] !== 'string' || input[key].length > limits[key]) return { ok: false, error: `Check ${key}; it must be text within ${limits[key]} characters.` }
    draft[key] = input[key].trim()
  }
  if (!draft.title) return { ok: false, error: 'Give this draft a title.' }
  if (!CONTENT_KINDS.some(kind => kind === draft.kind)) return { ok: false, error: 'Select a supported content format.' }
  draft.slug = draft.slug || slugify(draft.title)
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(draft.slug)) return { ok: false, error: 'Use lowercase letters, numbers and single hyphens in the slug.' }
  if (!draft.brand || !draft.destination) return { ok: false, error: 'Choose a brand and intended destination.' }
  return { ok: true, draft }
}

export function toContentRow(record: Record<string, unknown>): ContentRow {
  const value = (key: string) => typeof record[key] === 'string' ? record[key] as string : ''
  return {
    id: value('id'), title: value('title'), slug: value('slug'), kind: value('kind'), summary: value('summary'), body: value('body'),
    status: value('status') || 'Draft', destination: value('destination'), owner: value('owner'), brand: value('brand'),
    created: value('created_at'), updatedAt: value('updated_at'),
  }
}
