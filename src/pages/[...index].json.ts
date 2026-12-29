import type { APIRoute } from 'astro';
import { locales } from '@/data/docs';
import { pathRoot, searchIndex } from '@/data/docs-content';

export function getStaticPaths() {
  return locales.map(({ lang }) => ({ params: { index: pathRoot(lang) + '/search' }, props: { lang } }));
}

export const GET: APIRoute = ({ props: { lang } }) => Response.json(searchIndex(lang));
