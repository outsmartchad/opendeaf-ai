// A fixed, read-only origin keeps the custom domain in sync with each Pages release.
// Never forward a Bridge call, query string, cookie, credential, or request body.
const hostname = 'docs.opendeaf.ai';
const origin = 'https://opendeaf.ai';
const staticPath = /^\/(?:favicon\.svg|apple-touch-icon\.png|_astro\/[\w.-]+\.(?:js|css|woff2?))$/;
const chapterArt = /^\/docs\/art\/(?:welcome|mission|motion)(?:-small)?\.webp$/;
const pathPattern = /^(\/(?:zh-tw|zh-cn))?(?:\/docs)?\/(?:([a-z0-9-]+)(\/|\.md)?|((?:llms|llms-full)\.txt|(?:openapi|search)\.json|theme\.js|sitemap\.xml))?$/;

export function resolvePath(pathname) {
  if (staticPath.test(pathname) || chapterArt.test(pathname)) return { path: pathname };
  if (/^\/(zh-tw|zh-cn)$/.test(pathname)) return { redirect: pathname + '/' };
  if (pathname === '/docs') return { redirect: '/' };
  const match = pathPattern.exec(pathname);
  if (!match) return null;
  const [, locale = '', page, suffix, file] = match;
  if (page === 'get-started' || page === 'overview' && suffix !== '.md') {
    return { redirect: locale + '/' };
  }
  if (page && !suffix) return { redirect: locale + '/' + page + '/' };
  const tail = file || (page ? page + suffix : '');
  return { path: locale + '/docs/' + tail };
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.hostname !== hostname) return new Response('Not found', { status: 404 });
    if (!['GET', 'HEAD'].includes(request.method)) {
      return new Response('Method not allowed', { status: 405, headers: { Allow: 'GET, HEAD' } });
    }
    if (url.pathname === '/robots.txt') {
      return new Response(request.method === 'HEAD' ? null : 'User-agent: *\nAllow: /\nSitemap: https://' + hostname + '/sitemap.xml\n');
    }
    const route = resolvePath(url.pathname);
    if (!route) return new Response('Not found', { status: 404 });
    if (route.redirect || url.protocol !== 'https:') {
      return Response.redirect('https://' + hostname + (route.redirect || url.pathname), 308);
    }
    const upstream = await fetch(origin + route.path, {
      method: request.method, redirect: 'manual',
    });
    if (upstream.status !== 200) {
      const missing = upstream.status === 404;
      return new Response(missing ? 'Page not found. Visit https://docs.opendeaf.ai/' : 'Documentation temporarily unavailable.',
        { status: missing ? 404 : 502, headers: { 'Cache-Control': 'no-store' } });
    }
    const headers = new Headers();
    for (const key of ['Content-Type', 'ETag', 'Last-Modified', 'Content-Encoding']) {
      const value = upstream.headers.get(key);
      if (value) headers.set(key, value);
    }
    if (route.path.endsWith('.md')) headers.set('Content-Type', 'text/plain; charset=utf-8');
    if (chapterArt.test(route.path)) headers.set('Content-Type', 'image/webp');
    if (route.path.endsWith('.js')) headers.set('Content-Type', 'text/javascript; charset=utf-8');
    // Keep curl's file=@notice.pdf intact. Edge email obfuscation corrupts the command.
    headers.set('Cache-Control', route.path.startsWith('/_astro/')
      ? 'public, max-age=31536000, immutable, no-transform'
      : 'public, max-age=120, no-transform');
    headers.set('X-Content-Type-Options', 'nosniff');
    headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    headers.set('Content-Security-Policy', "default-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; style-src 'self' 'unsafe-inline'; form-action 'none'");
    return new Response(upstream.body, { headers });
  },
};
