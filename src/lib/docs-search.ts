export interface Hit {
  name: string;
  pageTitle?: string;
  slug: string;
  title: string;
  href: string;
  text: string;
}

export const normalize = (s: string) => s.normalize('NFKC').toLowerCase();
export const excerpt = (s: string) => s.replace(/^\x60{3}[\w-]*$/gm, '')
  .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[\x60*|#]/g, ' ').replace(/\s+/g, ' ').trim();

export function keywords(q: string) {
  const parts = q.match(/[\p{Script=Han}]+|[a-z0-9_.-]+/gu) ?? [];
  return [...new Set(parts.flatMap(part => {
    if (/^\p{Script=Han}/u.test(part) && part.length > 2) {
      return Array.from({ length: part.length - 1 }, (_, i) => part.slice(i, i + 2));
    }
    return [part];
  }).filter(w => !['how','do','i','the','in','a','to','is','and','for','my','can','on','an','of','with'].includes(w)))];
}

const suggestions = ['quickstart', 'mission', 'how-it-works', 'contents', 'playground', 'inspector'];
const chapterNames: [RegExp, string][] = [
  [/^(?:toc|table of contents|目錄|目录)$/, 'contents'],
  [/^(?:how does opendeaf work\??|how it works|運作原理|工作原理)$/, 'how-it-works'],
  [/^(?:why opendeaf\??|mission|使命)$/, 'mission'],
  [/^(?:what is opendeaf\??|introduction|簡介|简介)$/, 'overview'],
];
const topics: [RegExp, string][] = [
  [/\b(mission|purpose|why opendeaf)\b|使命|宗旨/, 'mission'],
  [/\b(toc|table of contents|full index)\b|目錄|目录/, 'contents'],
  [/\b(how it works|how does opendeaf work|from words to movement)\b|運作原理|工作原理|手語動作|手语动作/, 'how-it-works'],
  [/\b(what is opendeaf|introduction|welcome to opendeaf)\b|簡介|简介/, 'overview'],
  [/\b(hksl|asl|bsl|csl|tsl|international sign)\b|^is$|美國手語|美国手语|英國手語|英国手语|國際手語|国际手语/, 'languages'],
  [/\b(pdf|docx|ocr)\b/, 'documents'],
  [/\b(asr|vtt|srt|webvtt|captions?|subtitles?)\b|字幕|錄音|录音|語音|语音/, 'speech-captions'],
  [/\b(install|getting started|get started|setup)\b|入門|入门|安裝|安装/, 'quickstart'],
  [/\b(start|run|launch|host|configure)\b.*\b(bridge|server)\b|啟動服務|啟動橋接|启动服务|启动桥接|自架|自托管/, 'self-hosting'],
  [/\b(iphone|ipad|ios|xcode)\b/, 'ios'],
  [/\b(license|licensing|commercial)\b|授權|授权|商用|许可/, 'evaluation'],
];

// Keep the original Markdown separate from the short, plain-text preview.
export function rank(index: Hit[], query: string): Hit[] {
  const q = normalize(query.trim());
  if (!q) return suggestions.flatMap(slug => index.filter(hit => hit.slug === slug && !hit.title));
  const terms = keywords(q);
  const landing = chapterNames.find(([pattern]) => pattern.test(q))?.[1];
  const topicsMatched = topics.filter(([pattern]) => pattern.test(q)).map(([, slug]) => slug);
  const languageCode = /^(is|bsl|asl|csl|hksl|tsl)$/.test(q);
  const codePattern = languageCode ? new RegExp('\\b' + q + '\\b') : null;
  const formats = terms.filter(term => ['pdf', 'docx', 'ocr', 'vtt', 'srt', 'asr', 'vrm55', 'od3m'].includes(term));
  const score = (hit: Hit) => {
    // A chapter's visible title can be different from its shorter navigation label.
    if (!hit.title && (hit.slug === landing || [hit.name, hit.pageTitle, hit.slug].some(label => label && normalize(label) === q))) return 80;
    const name = normalize([hit.name, hit.slug, hit.pageTitle].filter(Boolean).join(' '));
    const title = normalize(hit.title);
    const body = normalize(excerpt(hit.text));
    const matrix = hit.slug === 'languages' && hit.text.includes('|');
    if (/^(?:getting started|get started|(?:快速)?入[門门])$/.test(q) && hit.slug === 'quickstart' && !title) return 40;
    // Short language codes can otherwise match fragments of unrelated words such as "this".
    if (codePattern) {
      const present = codePattern.test(body + ' ' + title);
      if (matrix && present) return 40;
      return (present ? 8 : 0) + (hit.slug === 'languages' && (present || !title) ? 20 : 0);
    }
    let value = (name.includes(q) ? 22 : 0) + (title.includes(q) ? 14 : 0) + (body.includes(q) ? 8 : 0);
    for (const word of terms) value += (name.includes(word) ? 5 : 0) + (title.includes(word) ? 4 : 0) + (body.includes(word) ? 2 : 0);
    if (value && !title) value += 1;
    if (formats.some(format => title.includes(format))) value += 10;
    if (topicsMatched.includes(hit.slug)) {
      if (value || !title) value += 9;
      if (matrix) value += 12;
      if (hit.slug === 'self-hosting' && /install|啟動|启动/.test(title)) value += 8;
      if (hit.slug === 'quickstart' && /prerequisite|前置/.test(title)) value += 8;
    }
    return value;
  };
  return index.map(hit => ({ hit, rank: score(hit) })).filter(x => x.rank > 0)
    .sort((a, b) => b.rank - a.rank).slice(0, 24).map(x => x.hit);
}

// Keep visitors on the working host, including when using the Pages fallback.
export function localHref(href: string, origin: string) {
  if (origin !== 'https://opendeaf.ai') return href;
  const url = new URL(href, origin);
  if (url.origin !== 'https://docs.opendeaf.ai') return href;
  return origin + url.pathname.replace(/^(\/zh-(?:cn|tw))?\//, '$1/docs/') + url.hash;
}

interface ModelSession {
  prompt(text: string, options: { signal: AbortSignal; responseConstraint: RegExp }): Promise<string>;
  destroy(): void;
}
interface LanguageOptions {
  expectedInputs: { type: 'text'; languages: string[] }[];
  expectedOutputs: { type: 'text'; languages: string[] }[];
}
interface BrowserModel {
  availability(options: LanguageOptions): Promise<string>;
  create(options: LanguageOptions & { signal: AbortSignal }): Promise<ModelSession>;
}

// No API key, remote fallback or download prompt. Only an already available browser
// model may select a numbered section. Generated content never becomes HTML or a URL.
export function localPicker(browser: { LanguageModel?: BrowserModel }, lang: string) {
  const model = browser.LanguageModel;
  const options: LanguageOptions = {
    expectedInputs: [{ type: 'text', languages: lang === 'en' ? ['en'] : ['en', lang] }],
    expectedOutputs: [{ type: 'text', languages: ['en'] }],
  };
  const ready = async () => {
    try {
      return !!model && (await model.availability(options)) === 'available';
    } catch { return false; }
  };
  const pick = async (index: Hit[], query: string, signal: AbortSignal) => {
    if (!model || !(await ready()) || signal.aborted) return;
    const sections = index.filter(hit => hit.title);
    const choices = sections.map((hit, i) => (i + 1) + '. ' + hit.name + ' / ' + hit.title);
    const session = await model.create({ ...options, signal });
    try {
      if (signal.aborted) return;
      const reply = await session.prompt([
        'Find the best OpenDeaf documentation section for the question below.',
        'Return only its integer number. Return 0 if no heading fits.',
        ...choices, 'Question ' + JSON.stringify(query),
      ].join('\n'), { signal, responseConstraint: /[0-9]{1,3}/ });
      if (signal.aborted || !/^[1-9]\d{0,2}$/.test(reply.trim())) return;
      return sections[Number(reply) - 1];
    } finally {
      session.destroy();
    }
  };
  return { ready, pick };
}
