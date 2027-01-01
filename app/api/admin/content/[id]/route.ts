import { adminAccess, answer } from '@/lib/command/server'
import { contentCommand, readContent, workflowFailure } from '@/lib/command/content-server'

export const runtime = 'nodejs'
type Context = { params: Promise<{ id: string }> }

export async function PATCH(request: Request, context: Context) {
  try {
    const { id } = await context.params
    return await contentCommand(request, id, 'save')
  } catch { return workflowFailure(null) }
}

export async function GET(request: Request, context: Context) {
  try { return await readContent(request, (await context.params).id) }
  catch { return workflowFailure(null) }
}

export async function DELETE(request: Request) {
  try {
    const access = await adminAccess(request)
    if (!access.ok) return answer(access.status, { ok: false, error: access.error })
    return answer(409, { ok: false, error: 'Use Archive in the document workspace. Permanent deletion is disabled to preserve history.' })
  } catch { return answer(503, { ok: false, error: 'The request could not be completed.' }) }
}
