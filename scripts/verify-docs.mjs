import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolvePath } from '../deploy/docs-worker.mjs';

const apex = 'https://opendeaf.ai';
const host = 'https://docs.opendeaf.ai';
const locales = [['en', ''], ['zh-tw', '/zh-tw'], ['zh-cn', '/zh-cn']];
const source = 'src/devdocs/';
const slugs = readdirSync(source + 'en').filter(f => f.endsWith('.md')).map(f => f.slice(0, -3)).sort();
const read = path => readFileSync('dist' + path + (path.endsWith('/') ? 'index.html' : ''), 'utf8');
const sitemap = read('/docs/sitemap.xml');
assert(slugs.length >= 17);
const ids = new Map();
const urls = new Set();
function verifyLink(value, base) {
  const url = new URL(value.replaceAll('&amp;', '&'), base);
  if (![host, apex].includes(url.origin)) return;
  const path = url.origin === host ? resolvePath(url.pathname)?.path : url.pathname;
  assert(path && existsSync('dist' + path + (path.endsWith('/') ? 'index.html' : '')), base + ' broken link ' + value);
  if (url.hash && path.endsWith('/')) {
    if (!ids.has(path)) ids.set(path, new Set(Array.from(read(path).matchAll(/\bid="([^"]+)"/g), m => m[1])));
    assert(ids.get(path).has(decodeURIComponent(url.hash.slice(1))), base + ' missing anchor ' + value);
  }
}

for (const [locale, prefix] of locales) {
  const root = prefix + '/docs/';
  const base = source + locale;
  assert.deepEqual(readdirSync(base).filter(f => f.endsWith('.md')).sort(), slugs.map(s => s + '.md'));
  const index = read(root + 'llms.txt');
  const full = read(root + 'llms-full.txt');
  const search = JSON.parse(read(root + 'search.json'));
  for (const item of search) verifyLink(item.href, apex + root);
  for (const match of index.matchAll(/\]\((https:\/\/[^)]+)\)/g)) verifyLink(match[1], apex + root);
  for (const slug of slugs) {
    const tail = slug === 'overview' ? '' : slug + '/';
    const route = root + tail;
    const html = read(route);
    const md = read(root + slug + '.md');
    assert(index.includes('/' + slug + '.md)'), 'missing Markdown link ' + route);
    assert(full.includes(md.trim()) && md.startsWith('# '), 'missing aggregate Markdown ' + route);
    assert(search.some(item => item.slug === slug && item.title), 'missing search headings ' + route);
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, route);
    assert.equal((html.match(/hreflang="x-default"/g) ?? []).length, 1, route);
    assert(html.includes('human_or_deaf_validation: false'), 'missing research disclosure ' + route);
    assert(!/(?:\/Users\/|\/Volumes\/|\/private\/tmp\/|\.t3\/userdata)/.test(html + md), 'personal data in ' + route);
    const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
    assert(canonical === host + prefix + '/' + tail || canonical === apex + route, route + ' canonical');
    assert(!urls.has(canonical) && sitemap.includes('<loc>' + canonical + '</loc>'), route + ' sitemap');
    urls.add(canonical);
    for (const ref of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) verifyLink(ref[1], canonical);
    for (const other of ['en', 'zh-Hant-TW', 'zh-Hans-CN']) assert(html.includes('hreflang="' + other + '"'), route);
    // Bare "file=@notice.pdf" can be rewritten by email protection at the CDN.
    assert(!/file=@[\w-]+\./.test(md), 'use file=@./ for local upload paths in ' + route);
    if (slug === 'quickstart' || slug === 'self-hosting') {
      const pinned = md.match(/^git checkout --detach ([a-f0-9]{40})$/m)?.[1];
      assert(pinned && md.includes('/tree/' + pinned + ')'), 'missing tested source checkout ' + route);
    }
    const stripped = md.replace(/^```[^\n]*\n[\s\S]*?^```$/gm, '');
    assert(!stripped.includes('```'), 'unclosed code fence ' + route);
    for (const match of md.matchAll(/^```json\n([\s\S]*?)^```$/gm)) JSON.parse(match[1]);
    assert.equal(resolvePath(prefix + '/' + tail).path, route);
  }
  for (const p of ['', 'api/', 'charter/', 'enterprise/', 'eval/']) {
    const page = read(prefix + '/' + p);
    assert(page.includes('href="' + root + '"') || page.includes('href="' + host + prefix + '/"'), 'missing nav ' + p);
  }
}
assert.equal(read('/llms.txt'), read('/docs/llms.txt'));
assert.equal(read('/llms-full.txt'), read('/docs/llms-full.txt'));
const schema = JSON.parse(read('/docs/openapi.json'));
const fixtures = JSON.parse(readFileSync('src/data/bridge-examples.json', 'utf8'));
for (const { path, body } of Object.values(fixtures)) assert(schema.paths[path][body ? 'post' : 'get']);
assert.equal(fixtures.conflict.response.abstain, true);
assert.equal(fixtures.conflict.response.frames_emitted_allowed, false);
assert.equal(fixtures.notice.response.verification.passed, true);
console.log('Verified ' + urls.size + ' documents, navigation, search, anchors, machine-readable guides and OpenAPI examples.');
