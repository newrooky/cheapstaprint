// Cloudflare Worker entry: /api/* runs the tab fetcher, everything else is the app.
import { onRequestGet as search } from '../functions/api/search'
import { onRequestGet as tab } from '../functions/api/tab'

interface Env {
  ASSETS: { fetch(req: Request): Promise<Response> }
}
interface ExecCtx {
  waitUntil(p: Promise<unknown>): void
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecCtx): Promise<Response> {
    const { pathname } = new URL(request.url)
    const c = { request, waitUntil: (p: Promise<unknown>) => ctx.waitUntil(p) }
    if (pathname === '/api/search') return search(c)
    if (pathname === '/api/tab') return tab(c)
    if (pathname.startsWith('/api/')) return new Response('Not found', { status: 404 })
    return env.ASSETS.fetch(request)
  },
}
