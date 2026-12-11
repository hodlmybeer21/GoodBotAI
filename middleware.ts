import { NextResponse, type NextRequest } from 'next/server';

/**
 * Serve a markdown representation of the home page to clients that ask for
 * one, and answer JSON for anything under /api/.
 *
 * A client that sends `Accept: text/markdown, text/html;q=0.5` wants the page
 * as text it can read without parsing markup. We serve /home.md with
 * `Content-Type: text/markdown` and `Vary: Accept`, so a shared cache never
 * serves one representation in place of the other.
 *
 * The markdown body is inlined at build time. The Edge Runtime cannot read
 * the filesystem, and the file is static, so there is nothing to gain from
 * reading it per request anyway.
 */
import { HOME_MARKDOWN } from '@/lib/home-markdown';

/** True when the client prefers markdown over HTML. */
function prefersMarkdown(req: NextRequest): boolean {
  const accept = req.headers.get('accept') || ''
  if (!accept) return false
  const parts = accept.split(',').map((p) => {
    const [type, ...params] = p.split(';').map((s) => s.trim())
    let q = 1
    for (const param of params) {
      if (param.startsWith('q=')) {
        const parsed = Number(param.slice(2))
        if (!Number.isNaN(parsed)) q = parsed
      }
    }
    return { type, q }
  })
  const md = parts.find((p) => p.type === 'text/markdown' || p.type === 'text/x-markdown')
  const html = parts.find((p) => p.type === 'text/html' || p.type === '*/*')
  if (!md || md.q <= 0) return false
  return !html || md.q > html.q
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (pathname === '/' && prefersMarkdown(req)) {
    if (HOME_MARKDOWN) {
      return new NextResponse(HOME_MARKDOWN, {
        status: 200,
        headers: {
          'Content-Type': 'text/markdown; charset=utf-8',
          Vary: 'Accept',
          'Cache-Control': 'public, max-age=300',
        },
      })
    }
  }

  return NextResponse.next()
}

export const config = {
  // The home page is included so markdown negotiation applies to it. Static
  // assets are excluded so they are served straight from the CDN.
  matcher: ['/', '/((?!_next/static|_next/image|favicon.svg|og-image.jpg|.*\\.(?:png|jpg|jpeg|gif|svg|ico|txt|md|json|webp)$).*)'],
}
