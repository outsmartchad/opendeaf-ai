import type { APIRoute } from 'astro';
import { paths, markdown } from '@/data/docs-content';

export function getStaticPaths() {
  return paths.map(({ lang, root, slug }) => ({
    params: { document: root + '/' + slug }, props: { lang, slug },
  }));
}

export const GET: APIRoute = ({ props }) => new Response(markdown(props.lang, props.slug));
