import type { ContentRow } from './content'

export const CONTENT_ACTIONS = ['submit', 'approve', 'request_changes', 'revise', 'publish', 'schedule', 'cancel_schedule', 'archive'] as const
export type ContentAction = (typeof CONTENT_ACTIONS)[number]
export const ACTION_LABELS: Record<ContentAction, string> = {
  submit: 'Submit for review', approve: 'Approve revision', request_changes: 'Request changes', revise: 'Start a new revision',
  publish: 'Publish to website', schedule: 'Schedule publication', cancel_schedule: 'Cancel schedule', archive: 'Archive document',
}
export const WORKFLOW_ERRORS: Record<string, { status: number; message: string }> = {
  forbidden: { status: 403, message: 'An active administrator with content access is required.' },
  invalid: { status: 422, message: 'Check the document fields and try again.' },
  conflict: { status: 409, message: 'This document changed. Reload the saved version before trying again.' },
  idempotency_conflict: { status: 409, message: 'This request identifier was already used. Reload before making a different change.' },
  not_found: { status: 404, message: 'This document or revision was not found.' },
  transition: { status: 409, message: 'This action is not available in the document’s current state.' },
  evidence: { status: 422, message: 'Add draft text, at least one evidence link, and confirm content rights before review.' },
  independent_review: { status: 403, message: 'A different administrator must review this revision. Its author and last editor cannot approve it.' },
  review_note: { status: 422, message: 'Add a note explaining this review or archive decision.' },
  review_checklist: { status: 422, message: 'Confirm that you checked the evidence and content rights.' },
  approval: { status: 409, message: 'This exact revision needs independent approval before publication.' },
  destination: { status: 422, message: 'Only blogs and articles destined for Website can be published here.' },
  slug_conflict: { status: 409, message: 'Another published article uses this slug. Start a new revision and choose a different slug.' },
  schedule: { status: 422, message: 'Choose a future publication time within two years and a valid timezone.' },
  schedule_conflict: { status: 409, message: 'Another publication is scheduled for this exact time. Choose a different time.' },
}

export function availableActions(item: ContentRow, actorId: string): ContentAction[] {
  const actions: ContentAction[] = []
  if (['Draft', 'Changes requested'].includes(item.status)) actions.push('submit')
  if (item.status === 'In review' && actorId !== item.authorId && actorId !== item.lastEditorId) actions.push('approve', 'request_changes')
  if (['Published', 'Approved', 'Archived', 'In review'].includes(item.status)) actions.push('revise')
  if (item.status === 'Approved' && item.destination === 'Website' && ['Blog', 'Article'].includes(item.kind)) actions.push('publish', 'schedule')
  if (item.status === 'Scheduled') actions.push('cancel_schedule')
  if (item.status !== 'Archived') actions.push('archive')
  return actions
}

export function parseActionPayload(action: ContentAction, input: Record<string, unknown>) {
  const note = typeof input.note === 'string' ? input.note.trim() : ''
  if (note.length > 4000 || (['approve', 'request_changes', 'archive'].includes(action) && !note)) return null
  if (action === 'approve' && (input.evidenceChecked !== true || input.rightsChecked !== true)) return null
  if (action === 'schedule') {
    if (typeof input.scheduledAt !== 'string' || typeof input.timezone !== 'string' || !Number.isFinite(Date.parse(input.scheduledAt))) return null
    try { new Intl.DateTimeFormat('en', { timeZone: input.timezone }).format() } catch { return null }
    return { note, scheduledAt: new Date(input.scheduledAt).toISOString(), timezone: input.timezone }
  }
  return { note, evidenceChecked: input.evidenceChecked === true, rightsChecked: input.rightsChecked === true }
}

export interface ContentHistory {
  item: ContentRow; actorId: string; historical?: ContentRow | null
  versions: { revision: number; editor_id: string; created_at: string; title: string }[]
  reviews: { id: string; revision: number; reviewer_id: string; decision: string; note: string; created_at: string }[]
  audit: { request_id: string; actor_id: string | null; action: string; created_at: string; note: string | null }[]
  jobs: { id: string; revision: number; run_at: string; timezone: string; status: string; error: string | null }[]
}
