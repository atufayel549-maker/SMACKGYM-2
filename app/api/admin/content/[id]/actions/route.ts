import { contentCommand, workflowFailure } from '@/lib/command/content-server'

export const runtime = 'nodejs'

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  try { return await contentCommand(request, (await context.params).id) }
  catch { return workflowFailure(null) }
}
