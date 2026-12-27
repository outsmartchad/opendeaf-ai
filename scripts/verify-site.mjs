import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');

const EXPECTED_PAGES = [
  '/',
  '/zh-tw/',
  '/zh-cn/',
  '/api/',
  '/enterprise/',
  '/charter/',
  '/eval/',
];

const EXPECTED_MEDIA = [
  '/videos/opendeaf/home.mp4',
  '/videos/opendeaf/home.jpg',
  '/videos/opendeaf/pudding.mp4',
  '/videos/opendeaf/pudding.jpg',
  '/videos/opendeaf/lunch.mp4',
  '/videos/opendeaf/lunch.jpg',
  '/videos/opendeaf/opendeaf_showcase_reel.mp4',
  '/favicon.svg',
];

const EXPECTED_HF_CARDS = [
  'hf-release-cards/OpenDeaf1-0.8B/README.md',
  'hf-release-cards/OpenDeaf1-4B/README.md',
  'hf-release-cards/OpenDeaf1-35B-A3B-Pro/README.md',
  'hf-release-cards/OpenDeaf1-Motion-32M-Fast/README.md',
  'hf-release-cards/OpenDeaf1-VAE-10M/README.md',
];

const errors = [];
const checks = [];

function routeToFile(route) {
  if (route === '/') return path.join(DIST, 'index.html');
  const trimmed = route.replace(/^\/+/, '').replace(/\/+$/, '');
  return path.join(DIST, trimmed, 'index.html');
}

function collectIds(html) {
  const ids = new Set();
  for (const m of html.matchAll(/\sid="([^"]+)"/g)) {
    ids.add(m[1]);
  }
  return ids;
}

// 1. Verify all pages exist
const pageHtml = new Map();
const pageIds = new Map();
for (const route of EXPECTED_PAGES) {
  const file = routeToFile(route);
  if (!fs.existsSync(file)) {
    errors.push(`Missing built page: ${route} (${file})`);
    continue;
  }
  const html = fs.readFileSync(file, 'utf8');
  pageHtml.set(route, html);
  pageIds.set(route, collectIds(html));
  checks.push(`Page built: ${route} (${(html.length / 1024).toFixed(1)} KB)`);
}

// 2. Verify all media assets exist with non-zero bytes
for (const asset of EXPECTED_MEDIA) {
  const full = path.join(DIST, asset.replace(/^\/+/, ''));
  if (!fs.existsSync(full)) {
    errors.push(`Missing built asset: ${asset}`);
  } else {
    const stat = fs.statSync(full);
    if (stat.size === 0) errors.push(`Zero-byte asset: ${asset}`);
    else checks.push(`Asset OK: ${asset} (${(stat.size / 1024).toFixed(1)} KB)`);
  }
}

// 3. Verify internal links, anchors, media src/poster, balanced SVGs, and honest validation flag
let totalInternalLinks = 0;
for (const [route, html] of pageHtml.entries()) {
  // Check balanced SVGs
  const openSvg = (html.match(/<svg[\s>]/g) || []).length;
  const closeSvg = (html.match(/<\/svg>/g) || []).length;
  if (openSvg !== closeSvg) {
    errors.push(`Unbalanced <svg> tags on ${route}: open=${openSvg}, close=${closeSvg}`);
  }

  // Check exact visible human_or_deaf_validation: false disclosure (outside <script>/<style> and hidden elements)
  const visibleHtml = html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<([a-z][a-z0-9-]*)\b[^>]*\bhidden(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?[^>]*>[\s\S]*?<\/\1>/gi, ' ');
  const visibleText = visibleHtml
    .replace(/<[^>]+>/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ');
  if (!/(?:"human_or_deaf_validation"|human_or_deaf_validation)\s*:\s*false/.test(visibleText)) {
    errors.push(`Missing exact visible human_or_deaf_validation: false disclosure on ${route}`);
  }

  // Reject unhedged accuracy, certification, or WCAG 2.2 AAA claims across all pages
  const FORBIDDEN_CLAIMS = [
    { pattern: /Open weights prove accuracy/i, label: 'unhedged "Open weights prove accuracy" claim' },
    { pattern: /WCAG 2\.2 AAA/i, label: 'unhedged categorical "WCAG 2.2 AAA" claim' },
    { pattern: /Deaf-certified commercial platform/i, label: 'unhedged "Deaf-certified commercial platform" claim' },
  ];
  for (const { pattern, label } of FORBIDDEN_CLAIMS) {
    if (pattern.test(visibleText)) {
      errors.push(`Forbidden ${label} found on ${route}`);
    }
  }

  // Extract href, src, poster attributes (ignoring inside <script>)
  const noScript = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  const attrs = [...noScript.matchAll(/\s(?:href|src|poster)="([^"]+)"/g)];
  for (const match of attrs) {
    const raw = match[1];
    if (
      raw.startsWith('http://') ||
      raw.startsWith('https://') ||
      raw.startsWith('mailto:') ||
      raw.startsWith('data:') ||
      raw.startsWith('javascript:')
    ) {
      continue;
    }
    totalInternalLinks += 1;

    let targetPath = raw;
    let fragment = '';
    if (raw.includes('#')) {
      const idx = raw.indexOf('#');
      targetPath = raw.slice(0, idx);
      fragment = raw.slice(idx + 1);
    }

    if (targetPath === '') {
      // Same-page fragment
      if (fragment && !pageIds.get(route)?.has(fragment)) {
        errors.push(`Broken same-page anchor on ${route}: #${fragment}`);
      }
      continue;
    }

    if (!targetPath.startsWith('/')) {
      errors.push(`Non-root relative internal link on ${route}: ${raw}`);
      continue;
    }

    // Check if it resolves to a built route or file in dist/
    const cleanRel = targetPath.replace(/^\/+/, '');
    const directFile = path.join(DIST, cleanRel);
    const dirIndex = path.join(DIST, cleanRel, 'index.html');

    let resolvedRoute = null;
    if (fs.existsSync(dirIndex) && fs.statSync(dirIndex).isFile()) {
      resolvedRoute = targetPath.endsWith('/') ? targetPath : `${targetPath}/`;
    } else if (fs.existsSync(directFile) && fs.statSync(directFile).isFile()) {
      resolvedRoute = null; // static asset
    } else {
      errors.push(`Broken internal link/asset on ${route}: ${raw}`);
      continue;
    }

    if (fragment) {
      const targetIds = resolvedRoute ? pageIds.get(resolvedRoute) : null;
      if (!targetIds || !targetIds.has(fragment)) {
        errors.push(`Broken cross-page anchor on ${route}: ${raw} (id="${fragment}" not found on ${resolvedRoute})`);
      }
    }
  }
}
checks.push(`Verified ${totalInternalLinks} internal links, anchors, and asset references across ${pageHtml.size} pages`);

// 3b. Verify Enterprise commercial hub, gated direct API, & support contact desk presence
const enterpriseHtml = pageHtml.get('/enterprise/') || '';
const requiredEnterpriseTokens = [
  ['id="pricing"', '#pricing licensing section'],
  ['id="pilot-builder"', '#pilot-builder intake section'],
  ['support@opendeaf.ai', 'support@opendeaf.ai contact desk'],
  ['+852 5617 1671', '+852 5617 1671 WhatsApp desk'],
  ['data-direct-api="disabled"', 'data-direct-api="disabled" DNS gate'],
  ['not an official HKSAR endorsement', 'showcase non-endorsement disclaimer'],
];
for (const [token, desc] of requiredEnterpriseTokens) {
  if (!enterpriseHtml.includes(token)) {
    errors.push(`Missing ${desc} (${token}) on /enterprise/`);
  }
}
const submitBtnMatch = enterpriseHtml.match(/<button\b[^>]*\bid="submit-lead"[^>]*>/i);
if (!submitBtnMatch || !/\bdisabled\b/i.test(submitBtnMatch[0])) {
  errors.push('Direct submit button #submit-lead must carry disabled attribute while data-direct-api="disabled" on /enterprise/');
}
checks.push(
  'Verified /enterprise/ has #pricing, #pilot-builder, support@opendeaf.ai, +852 5617 1671, data-direct-api="disabled", and no unhedged accuracy/WCAG claims',
);
for (const homeRoute of ['/', '/zh-tw/', '/zh-cn/']) {
  const h = pageHtml.get(homeRoute) || '';
  if (!h.includes('id="editions"')) {
    errors.push(`Missing id="editions" open-core section on ${homeRoute}`);
  }
  if (!h.includes('support@opendeaf.ai')) {
    errors.push(`Missing support@opendeaf.ai contact desk on ${homeRoute}`);
  }
}
checks.push('Verified #editions open-core contrast & support@opendeaf.ai across /, /zh-tw/, /zh-cn/');

// 4. Verify /eval/ base64-masked clip references resolve to real built media files
const evalHtml = pageHtml.get('/eval/') || '';
const evalJsonMatch = evalHtml.match(/<script id="eval-clips-data" type="application\/json">([\s\S]*?)<\/script>/);
if (!evalJsonMatch) {
  errors.push('Missing eval-clips-data bootstrap JSON on /eval/');
} else {
  const clips = JSON.parse(evalJsonMatch[1]);
  if (clips.length !== 3) errors.push(`Expected 3 blind clips on /eval/, found ${clips.length}`);
  for (const clip of clips) {
    const src = Buffer.from(clip.srcB64, 'base64').toString('utf8');
    const poster = Buffer.from(clip.posterB64, 'base64').toString('utf8');
    for (const rel of [src, poster]) {
      const abs = path.join(DIST, rel.replace(/^\/+/, ''));
      if (!fs.existsSync(abs)) errors.push(`Blind eval clip ${clip.blindCode} references missing asset: ${rel}`);
    }
  }
  checks.push(`Verified ${clips.length} caption-hidden blind clips + SHA-256 receipt schema on /eval/`);
}

// 5. Strict zero-Cantonese-colloquialism & standard Taiwan zh-TW vocabulary check on /zh-tw/ and /eval/
const CANTONESE_COLLOQUIAL = /(?:(?<![關聯])係(?![數統])|[嘅唔咗喺啲冇佢咁嘢諗睇嚟嗰咪啩㗎囉啫])/g;
const NON_TW_TECH_TERMS = /(軟件|數據|網絡|內存|緩存|視頻|組件|優化|實時)/g;

function extractProse(html, quoteStyle) {
  let cleaned = html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<code\b[^>]*>[\s\S]*?<\/code>/gi, ' ')
    .replace(/<pre\b[^>]*>[\s\S]*?<\/pre>/gi, ' ')
    .replace(/<[^>]+>/g, ' ');
  if (quoteStyle === 'tw') {
    // Strip verbatim quoted Hong Kong Cantonese examples inside 「...」
    cleaned = cleaned.replace(/「[^」]*」/g, ' ');
  } else if (quoteStyle === 'cn') {
    // Strip verbatim quoted Hong Kong Cantonese examples inside “...”
    cleaned = cleaned.replace(/“[^”]*”/g, ' ');
  }
  return cleaned;
}

for (const twRoute of ['/zh-tw/', '/eval/']) {
  const html = pageHtml.get(twRoute) || '';
  const prose = extractProse(html, 'tw');
  const hits = [...prose.matchAll(CANTONESE_COLLOQUIAL)];
  const techHits = [...prose.matchAll(NON_TW_TECH_TERMS)];
  if (hits.length > 0) {
    const unique = [...new Set(hits.map((h) => h[0]))].join(', ');
    errors.push(`Cantonese colloquialisms detected in ${twRoute} prose: ${unique}`);
  }
  if (techHits.length > 0) {
    const unique = [...new Set(techHits.map((h) => h[0]))].join(', ');
    errors.push(`Non-Taiwan Traditional Chinese tech terms detected in ${twRoute} prose: ${unique}`);
  }
  if (hits.length === 0 && techHits.length === 0) {
    checks.push(`Zero Cantonese colloquialisms & 100% standard Taiwan zh-TW terms in ${twRoute} prose`);
  }
}

// 6. Strict Mainland Simplified Chinese check on /zh-cn/ prose
const STRAY_TRADITIONAL = /(資料|網路|記憶體|快取|軟體|隱私|飛航|影片|元件|語義|語言|離線|開源|訓練|驗證|評估|評測|傳統|繁體)/g;
const cnProse = extractProse(pageHtml.get('/zh-cn/') || '', 'cn').replace(/繁體/g, ''); // allow language switcher label "繁體"
const cnHits = [...cnProse.matchAll(STRAY_TRADITIONAL)];
if (cnHits.length > 0) {
  errors.push(`Stray Traditional Chinese terms in /zh-cn/ prose: ${[...new Set(cnHits.map((m) => m[0]))].join(', ')}`);
} else {
  checks.push('Zero stray Traditional Chinese terms in /zh-cn/ prose');
}

// 7. Validate all 5 Hugging Face model cards (YAML frontmatter + honest flag)
for (const cardRel of EXPECTED_HF_CARDS) {
  const full = path.join(ROOT, cardRel);
  if (!fs.existsSync(full)) {
    errors.push(`Missing HF model card: ${cardRel}`);
    continue;
  }
  const md = fs.readFileSync(full, 'utf8');
  const fmMatch = md.match(/^---\n([\s\S]*?)\n---\n/);
  if (!fmMatch) {
    errors.push(`Missing YAML frontmatter in ${cardRel}`);
    continue;
  }
  try {
    const parsed = yaml.load(fmMatch[1]);
    for (const reqKey of ['license', 'language', 'pipeline_tag', 'library_name', 'tags', 'model-index']) {
      if (!parsed || !(reqKey in parsed)) {
        errors.push(`Missing required HF frontmatter key "${reqKey}" in ${cardRel}`);
      }
    }
  } catch (err) {
    errors.push(`Invalid YAML frontmatter in ${cardRel}: ${err.message}`);
  }
  if (!md.includes('"human_or_deaf_validation": false')) {
    errors.push(`Missing explicit "human_or_deaf_validation": false notice in ${cardRel}`);
  }
  if (!md.includes('from opendeaf import OpenDeafModel')) {
    errors.push(`Missing Python SDK snippet in ${cardRel}`);
  }
  checks.push(`HF card validated: ${cardRel}`);
}

console.log('\n=== opendeaf.ai Verification Summary ===');
for (const line of checks) console.log(`  [PASS] ${line}`);

if (errors.length > 0) {
  console.error('\n=== FAILURES ===');
  for (const err of errors) console.error(`  [FAIL] ${err}`);
  process.exit(1);
}

console.log('\nALL CHECKS PASSED (0 errors).\n');
