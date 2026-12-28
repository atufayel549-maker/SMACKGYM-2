import { threeedit } from '@/lib/threeedit'
import { APPLICATION_ENTITY, CREATOR_INTAKE_ENABLED } from '@/lib/creators'
import { submitCreatorApplication } from '@/lib/creator-submission'

export const runtime = 'nodejs'

export function POST(request: Request) {
  return submitCreatorApplication(request, {
    live: CREATOR_INTAKE_ENABLED && threeedit.config.isLive && Boolean(threeedit.config.entityMap[APPLICATION_ENTITY]),
    save: (payload) => threeedit.data.create(APPLICATION_ENTITY, payload),
  }).catch(() => Response.json({ ok: false, error: 'Applications are temporarily unavailable.' }, { status: 503 }))
}
