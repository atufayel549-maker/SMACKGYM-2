import { creatorPayload, parseCreatorDraft, validateCreatorDraft } from './creators'

interface SubmissionDependencies {
  live: boolean
  save: (payload: Record<string, unknown>) => Promise<{ ok: boolean }>
}

function answer(status: number, body: Record<string, unknown>) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } })
}

export async function submitCreatorApplication(request: Request, dependencies: SubmissionDependencies): Promise<Response> {
  try {
    const origin = request.headers.get('origin')
    if (!origin || origin !== new URL(request.url).origin) return answer(403, { ok: false, error: 'Please submit through the SMACKGYM application form.' })
    if (!request.headers.get('content-type')?.startsWith('application/json')) return answer(415, { ok: false, error: 'Unsupported application format.' })
    if (!request.body) return answer(400, { ok: false, error: 'Your application is empty.' })
    const reader = request.body.getReader()
    const chunks: Uint8Array[] = []
    let size = 0
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      size += value.byteLength
      if (size > 16000) { await reader.cancel(); return answer(413, { ok: false, error: 'Your application is too large. Please shorten the additional information.' }) }
      chunks.push(value)
    }
    const bytes = new Uint8Array(size)
    let offset = 0
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength }
    let input: unknown
    try { input = JSON.parse(new TextDecoder().decode(bytes)) } catch { return answer(400, { ok: false, error: 'Invalid application format.' }) }
    if (input && typeof input === 'object' && 'website' in input && input.website) return answer(400, { ok: false, error: 'Your application could not be submitted.' })
    const draft = parseCreatorDraft(input)
    if (!draft) return answer(400, { ok: false, error: 'Please complete all application fields.' })
    const errors = validateCreatorDraft(draft)
    if (Object.keys(errors).length) return answer(422, { ok: false, error: 'Please check the highlighted application fields.', errors })
    // The preview adapter can acknowledge local writes. Never represent those as live receipt.
    if (!dependencies.live) return answer(503, { ok: false, error: 'Applications are not open for submission yet. Your details have not been saved or sent. Please return when the programme opens.' })
    const saved = await dependencies.save(creatorPayload(draft))
    if (!saved.ok) return answer(503, { ok: false, error: 'We could not save your application. Please try again later.' })
    return answer(201, { ok: true })
  } catch {
    // Do not log or return the applicant payload or provider errors.
    return answer(503, { ok: false, error: 'We could not confirm receipt. Please try again later.' })
  }
}
