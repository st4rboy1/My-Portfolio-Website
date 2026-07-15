import { readFileSync } from 'fs'
import path from 'path'

export const runtime = 'nodejs'

let resumeBuffer: Buffer | null = null

function getResume(): Buffer {
  if (!resumeBuffer) {
    resumeBuffer = readFileSync(path.join(process.cwd(), 'MASANGCAY-RESUME-SINGLE-PAGE.pdf'))
  }
  return resumeBuffer
}

export async function GET(request: Request) {
  const url = new URL(request.url)
  const previewMode = url.searchParams.get('preview') === '1' || url.searchParams.get('preview') === 'true'

  return new Response(new Uint8Array(getResume()), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `${previewMode ? 'inline' : 'attachment'}; filename="Christian-Kyle-Masangcay-Resume.pdf"`,
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
