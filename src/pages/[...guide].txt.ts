import type { APIRoute } from 'astro';
import { locales, pages } from '@/data/docs';
import { indexText, markdown, pathRoot } from '@/data/docs-content';

export function getStaticPaths() {
  return locales.flatMap(({ lang }) => {
    const prefixes = [pathRoot(lang) + '/'];
    if (lang === 'en') prefixes.push('');
    return prefixes.flatMap(prefix => [false, true].map(full => ({
      params: { guide: prefix + (full ? 'llms-full' : 'llms') }, props: { lang, full },
    })));
  });
}

export const GET: APIRoute = ({ props: { lang, full } }) => new Response(
  full ? pages(lang).map(({ slug }) => markdown(lang, slug)).join('\n---\n\n') : indexText(lang),
);
