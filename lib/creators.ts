export const CREATOR_TYPES = [
  { id: 'affiliate', label: 'Affiliate Partner', description: 'Connect your community to performance.', interests: ['Referral partnerships', 'Community education', 'Product storytelling'], audience: true, organisation: false },
  { id: 'content', label: 'Content Creator', description: 'Turn your perspective into powerful stories.', interests: ['Short-form video', 'Photography', 'Long-form content', 'Sponsored content'], audience: true, organisation: false },
  { id: 'media', label: 'Media Partner', description: 'Bring the story to a wider audience.', interests: ['Media distribution', 'Editorial features', 'Sports coverage'], audience: false, organisation: true },
  { id: 'ambassador', label: 'Brand Ambassador', description: 'Represent a new era of performance.', interests: ['Brand campaigns', 'Events', 'Community leadership'], audience: true, organisation: false },
  { id: 'coach', label: 'Coach Creator', description: 'Share expertise. Inspire better training.', interests: ['Educational content', 'Training content', 'Coaching collaborations'], audience: true, organisation: false },
  { id: 'strategic', label: 'Strategic Partner', description: 'Build opportunities that go further.', interests: ['Commercial partnerships', 'Sports partnerships', 'Brand campaigns'], audience: false, organisation: true },
] as const

export type CreatorType = typeof CREATOR_TYPES[number]['id']
export const PLATFORM_OPTIONS = ['Instagram', 'TikTok', 'YouTube', 'Website', 'Podcast', 'Newsletter', 'Other']
export const AUDIENCE_OPTIONS = ['Under 1,000', '1,000–9,999', '10,000–49,999', '50,000–99,999', '100,000+', 'Not applicable']
export const CREATOR_PRIVACY_VERSION = '2026-12-28'
export const APPLICATION_ENTITY = 'creatorapplication'
export const REVIEW_ENTITY = 'creatorreview'
// Enable only after live persistence, access-policy checks and the final privacy notice are verified.
export const CREATOR_INTAKE_ENABLED = false

export interface CreatorDraft {
  type: string
  name: string
  organisation: string
  email: string
  country: string
  platform: string
  profileUrl: string
  audience: string
  interests: string[]
  additionalInfo: string
  adult: boolean
  privacy: boolean
}

export type CreatorErrors = Partial<Record<keyof CreatorDraft, string>>

export function emptyCreatorDraft(): CreatorDraft {
  return { type: '', name: '', organisation: '', email: '', country: '', platform: '', profileUrl: '', audience: '', interests: [], additionalInfo: '', adult: false, privacy: false }
}

export function creatorType(value: string) {
  return CREATOR_TYPES.find((item) => item.id === value)
}

export function validateCreatorDraft(draft: CreatorDraft, stage?: number): CreatorErrors {
  const errors: CreatorErrors = {}
  const selected = creatorType(draft.type)
  if ((!stage || stage === 1) && !selected) errors.type = 'Choose a partnership type.'
  if (!stage || stage === 2) {
    if (draft.name.trim().length < 2 || draft.name.length > 100) errors.name = 'Enter your name (2–100 characters).'
    if (draft.organisation.length > 160 || (selected?.organisation && draft.organisation.trim().length < 2)) errors.organisation = 'Enter your organisation (2–160 characters).'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim()) || draft.email.length > 254) errors.email = 'Enter a valid email address.'
    if (draft.country.trim().length < 2 || draft.country.length > 100) errors.country = 'Enter your country (2–100 characters).'
  }
  if (!stage || stage === 3) {
    if (!PLATFORM_OPTIONS.includes(draft.platform)) errors.platform = 'Choose your primary platform.'
    try {
      const url = new URL(draft.profileUrl)
      if (url.protocol !== 'https:' || !url.hostname.includes('.') || url.username || url.password || draft.profileUrl.length > 500) throw new Error('Invalid URL')
    } catch {
      errors.profileUrl = 'Enter a public profile or website URL starting with https://.'
    }
    if (selected?.audience && !AUDIENCE_OPTIONS.includes(draft.audience)) errors.audience = 'Choose an audience size or Not applicable.'
    if (!draft.interests.length || !draft.interests.every((interest) => selected?.interests.some((option) => option === interest))) errors.interests = 'Choose at least one relevant partnership interest.'
    if (draft.additionalInfo.length > 2000) errors.additionalInfo = 'Keep additional information under 2,000 characters.'
    if (!draft.adult) errors.adult = 'You must confirm that you are aged 18 or over.'
    if (!draft.privacy) errors.privacy = 'Please read and acknowledge the application privacy information.'
  }
  return errors
}

// Runtime parsing is shared by the form and server; extra properties are never persisted.
export function parseCreatorDraft(input: unknown): CreatorDraft | null {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null
  const record = input as Record<string, unknown>
  const draft = emptyCreatorDraft()
  for (const key of ['type', 'name', 'organisation', 'email', 'country', 'platform', 'profileUrl', 'audience', 'additionalInfo'] as const) {
    if (typeof record[key] !== 'string') return null
    draft[key] = record[key].trim()
  }
  if (!Array.isArray(record.interests) || record.interests.length > 6 || !record.interests.every((item) => typeof item === 'string')) return null
  draft.interests = [...new Set(record.interests as string[])]
  draft.adult = record.adult === true
  draft.privacy = record.privacy === true
  return draft
}

export function creatorPayload(draft: CreatorDraft) {
  const selected = creatorType(draft.type)
  return {
    partnership_type: draft.type,
    full_name: draft.name.trim(),
    organisation: draft.organisation.trim() || null,
    email: draft.email.trim().toLowerCase(),
    country: draft.country.trim(),
    primary_platform: draft.platform,
    profile_url: draft.profileUrl.trim(),
    audience_size: selected?.audience ? draft.audience : null,
    interests: draft.interests.join('; '),
    additional_information: draft.additionalInfo.trim() || null,
    adult_confirmed: draft.adult,
    privacy_acknowledged: draft.privacy,
    privacy_version: CREATOR_PRIVACY_VERSION,
  }
}

export function calculateCommission(subscribers: number, netRevenue: number, percent: number) {
  if (![subscribers, netRevenue, percent].every(Number.isFinite) || subscribers < 0 || !Number.isInteger(subscribers) || subscribers > 1000000 || netRevenue < 0 || netRevenue > 10000 || percent < 0 || percent > 100) return null
  const monthly = Math.round(subscribers * netRevenue * percent) / 100
  return { monthly, annual: Math.round(monthly * 12 * 100) / 100 }
}
