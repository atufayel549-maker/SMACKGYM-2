export const CONTENT_ENTITY = 'contentitem'
export const LIVE_CONTENT_ROUTES = [
  '/admin/content', '/admin/content/content-queue', '/admin/content/create-content',
  '/admin/content/blogs', '/admin/content/publish',
] as const
export function isLiveContentRoute(route: string): boolean {
  return LIVE_CONTENT_ROUTES.some(item => item === route)
}
export const CONTENT_KINDS = ['Blog', 'Article', 'Video', 'Guide', 'Campaign'] as const
export const REVIEW_DEPENDENCY = 'Publishing requires evidence, confirmed rights and approval from a different administrator for this exact revision.'
export const CONTENT_STATUSES = ['Draft', 'In review', 'Changes requested', 'Approved', 'Scheduled', 'Published', 'Archived'] as const
export interface ContentRow {
  id: string; title: string; slug: string; kind: string; summary: string; body: string
  status: string; destination: string; owner: string; brand: string; created: string; updatedAt: string
  version: number; revision: number; authorId: string; lastEditorId: string; evidence: string[]; rightsConfirmed: boolean
  publishedRevision: number | null; publishedAt: string; scheduledAt: string; scheduleTimezone: string
}
export interface ContentDraft { title: string; slug: string; kind: string; summary: string; body: string; destination: string; brand: string; evidence: string[]; rightsConfirmed: boolean }
export const EMPTY_DRAFT: ContentDraft = { title: '', slug: '', kind: 'Blog', summary: '', body: '', destination: 'Website', brand: 'SMACKGYM', evidence: [], rightsConfirmed: false }
export const slugify = (title: string) => title.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 120)

export function parseDraft(input: Record<string, unknown>): { ok: true; draft: ContentDraft } | { ok: false; error: string } {
  if (input.status != null && input.status !== 'Draft') return { ok: false, error: REVIEW_DEPENDENCY }
  const limits = { title: 200, slug: 120, kind: 30, summary: 1000, body: 100000, destination: 100, brand: 100 }
  const draft = { ...EMPTY_DRAFT }
  for (const key of Object.keys(limits) as (keyof typeof limits)[]) {
    if (typeof input[key] !== 'string' || input[key].length > limits[key]) return { ok: false, error: `Check ${key}; it must be text within ${limits[key]} characters.` }
    draft[key] = input[key].trim()
  }
  if (!draft.title) return { ok: false, error: 'Give this draft a title.' }
  if (!CONTENT_KINDS.some(kind => kind === draft.kind)) return { ok: false, error: 'Select a supported content format.' }
  draft.slug = draft.slug || slugify(draft.title)
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(draft.slug)) return { ok: false, error: 'Use lowercase letters, numbers and single hyphens in the slug.' }
  if (!draft.brand || !draft.destination) return { ok: false, error: 'Choose a brand and intended destination.' }
  if (!Array.isArray(input.evidence) || input.evidence.length > 30 || typeof input.rightsConfirmed !== 'boolean') return { ok: false, error: 'Check the evidence links and rights confirmation.' }
  const evidence: string[] = []
  for (const link of input.evidence) {
    try {
      if (typeof link !== 'string' || link.length > 2000) throw new Error('Invalid link')
      const url = new URL(link)
      if (url.protocol !== 'https:' || url.username || url.password) throw new Error('Invalid link')
      evidence.push(url.href)
    } catch { return { ok: false, error: 'Use complete HTTPS evidence links without embedded login details.' } }
  }
  draft.evidence = [...new Set(evidence)]
  draft.rightsConfirmed = input.rightsConfirmed
  return { ok: true, draft }
}

export function toContentRow(record: Record<string, unknown>): ContentRow {
  const value = (key: string) => typeof record[key] === 'string' ? record[key] as string : ''
  return {
    id: value('id'), title: value('title'), slug: value('slug'), kind: value('kind'), summary: value('summary'), body: value('body'),
    status: value('status') || 'Draft', destination: value('destination'), owner: value('owner'), brand: value('brand'),
    created: value('created_at'), updatedAt: value('updated_at'),
    version: Number(record.version) || 0, revision: Number(record.revision) || 0,
    authorId: value('author_id'), lastEditorId: value('last_editor_id'),
    evidence: Array.isArray(record.evidence) ? record.evidence.filter((link): link is string => typeof link === 'string') : [],
    rightsConfirmed: record.rights_confirmed === true,
    publishedRevision: typeof record.published_revision === 'number' ? record.published_revision : null,
    publishedAt: value('published_at'), scheduledAt: value('scheduled_at'), scheduleTimezone: value('schedule_timezone'),
  }
}
