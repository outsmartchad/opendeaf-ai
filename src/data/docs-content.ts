import type { MarkdownInstance } from 'astro';
import type { SiteLang } from './models';
import { absolute, docsRoot, docsUrl, entry, groups, locales, pages, pageTitle, revision, repository, select, type Slug } from './docs';
import { localePrefix } from './routes';

const files = import.meta.glob<MarkdownInstance<Record<string, unknown>>>('../devdocs/*/*.md', { eager: true });

export function article(lang: SiteLang, slug: Slug) {
  const file = files['../devdocs/' + lang.toLowerCase() + '/' + slug + '.md'];
  if (!file) throw new Error('Missing article: ' + lang + '/' + slug);
  return file;
}

export const pathRoot = (lang: SiteLang) => (localePrefix(lang) + '/docs').slice(1);
export const paths = locales.flatMap(({ lang }) => pages(lang).map(({ slug }) => ({
  lang, slug, root: pathRoot(lang),
})));

export function markdown(lang: SiteLang, slug: Slug) {
  const page = entry(lang, slug);
  const t = select(lang);
  const content = article(lang, slug).rawContent();
  const extra = slug === 'overview' ? groups(lang).map(({ label, entries }) =>
    '## ' + label + '\n\n' + entries.filter(p => p.slug !== 'overview').map(p =>
      '- [' + p.name + '](' + absolute(docsUrl(lang, p.slug)) + ') — ' + p.description).join('\n')
  ).join('\n\n') : '';
  return [
    '# ' + pageTitle(page), page.description, absolute(docsUrl(lang, slug)),
    extra, content.trim(), '[' + t('Public source', '公開原始碼', '公开源代码') + '](' + repository + '/tree/' + revision + ') · `human_or_deaf_validation: false`',
  ].filter(Boolean).join('\n\n') + '\n';
}

export function indexText(lang: SiteLang) {
  const root = absolute(docsRoot(lang));
  const t = select(lang);
  return [
    '# OpenDeaf',
    '> ' + t('Local sign planning, motion streaming and avatar integration. Public research previews. No hosted inference key required for local examples.', '本機手語規劃、動作串流和虛擬角色整合。公開研究預覽。本機範例無需雲端推理金鑰。', '本地手语规划、动作流和虚拟角色集成。公开研究预览。本地示例无需云端推理密钥。'),
    ...groups(lang).map(({ label, entries }) =>
      '## ' + label + '\n\n' + entries.map(page => '- [' + page.name + '](' + root + page.slug + '.md): ' + page.description).join('\n')
    ),
    '## ' + t('Resources', '資源', '资源'),
    '- [llms-full.txt](' + root + 'llms-full.txt)\n- [OpenAPI](' + absolute(docsRoot('en')) + 'openapi.json)\n- [GitHub](' + repository + '/tree/' + revision + ')',
  ].join('\n\n') + '\n';
}

export function searchIndex(lang: SiteLang) {
  return pages(lang).flatMap(page => {
    const file = article(lang, page.slug);
    const headings = file.getHeadings().filter(h => h.depth === 2);
    const sections = file.rawContent().replace(/^```[a-z0-9_-]*$/gmi, '').split(/^## .+$/gm).slice(1);
    if (headings.length !== sections.length) throw new Error('Heading mismatch: ' + page.slug);
    const route = { name: page.name, href: docsUrl(lang, page.slug), slug: page.slug };
    return [
      { ...route, title: '', text: page.description },
      ...sections.map((section, i) => ({
        ...route, href: route.href + '#' + headings[i].slug, title: headings[i].text,
        text: section.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[`*|#]/g, ' ').replace(/\s+/g, ' ').trim(),
      })),
    ];
  });
}
