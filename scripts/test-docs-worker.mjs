import assert from 'node:assert/strict';
import worker, { resolvePath } from '../deploy/docs-worker.mjs';

assert.equal(resolvePath('/').path, '/docs/');
assert.equal(resolvePath('/zh-tw/').path, '/zh-tw/docs/');
assert.equal(resolvePath('/zh-cn/quickstart.md').path, '/zh-cn/docs/quickstart.md');
assert.equal(resolvePath('/llms-full.txt').path, '/docs/llms-full.txt');
assert.equal(resolvePath('/get-started').redirect, '/');
assert.equal(resolvePath('/rest-api').redirect, '/rest-api/');
assert.equal(resolvePath('/docs/theme.js').path, '/docs/theme.js');
assert.equal(resolvePath('/_astro/_...docs_.page.js').path, '/_astro/_...docs_.page.js');
for (const chapter of ['welcome', 'mission', 'motion']) {
  for (const size of ['', '-small']) {
    const art = '/docs/art/' + chapter + size + '.webp';
    assert.equal(resolvePath(art).path, art);
  }
}
for (const path of ['/docs/art/unknown.webp', '/docs/art/welcome.png', '/docs/art/welcome.webp/secret', '/docs/art/../welcome.webp', '/docs/art/test.svg', '/api/v3/status', '/api/health', '//evil.example', '/..', '/%2e%2e/', '/_astro/../a.js']) assert.equal(resolvePath(path), null);

const upstream = globalThis.fetch;
let received;
globalThis.fetch = async (url, options) => {
  received = { url, options };
  return new Response('docs', { headers: { 'Content-Type': 'text/html', 'Set-Cookie': 'private=1' } });
};
try {
  const site = 'https://docs.opendeaf.ai/';
  const call = (path, options) => worker.fetch(new Request(site + path, options));
  assert.equal((await call('', {method:'POST'})).status, 405);
  assert.equal((await call('api/plan-sign')).status, 404);
  assert.equal((await call('get-started/')).headers.get('Location'), site);
  assert.equal(received, undefined);
  const res = await call('zh-tw/inspector/?secret=x', {headers:{Authorization:'private', Cookie:'private'}});
  assert.equal(received.url, 'https://opendeaf.ai/zh-tw/docs/inspector/');
  assert.equal(received.options.headers, undefined);
  assert.equal(received.options.body, undefined);
  assert.equal(received.options.redirect, 'manual');
  assert.equal(res.headers.has('Set-Cookie'), false);
  assert.match(res.headers.get('Cache-Control'), /no-transform/);
  assert.equal(res.headers.get('X-Content-Type-Options'), 'nosniff');
  assert.equal(await res.text(), 'docs');
  const image = await call('docs/art/welcome.webp?ref=unused', { headers: { Cookie: 'private' } });
  assert.equal(received.url, 'https://opendeaf.ai/docs/art/welcome.webp');
  assert.equal(received.options.headers, undefined);
  assert.equal(image.headers.get('Content-Type'), 'image/webp');
  assert.equal(image.headers.has('Set-Cookie'), false);
  assert.match(image.headers.get('Content-Security-Policy'), /default-src 'self'/);
  await call('openapi.json', { method: 'HEAD' });
  assert.equal(received.options.method, 'HEAD');
  globalThis.fetch = async () => Response.redirect('https://example.org');
  assert.equal((await call('')).status, 502);
} finally {
  globalThis.fetch = upstream;
}
console.log('Verified dedicated domain paths and read-only origin isolation.');
