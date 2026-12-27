import type { SiteLang } from '@/data/models';

export type PageKey = 'home' | 'enterprise' | 'api' | 'eval' | 'charter';

export function localePrefix(lang: SiteLang): string {
  return lang === 'zh-TW' ? '/zh-tw' : lang === 'zh-CN' ? '/zh-cn' : '';
}

export function routeFor(page: PageKey, lang: SiteLang, hash?: string): string {
  const prefix = localePrefix(lang);
  const base = page === 'home' ? (prefix ? `${prefix}/` : '/') : `${prefix}/${page}/`;
  if (!hash) return base;
  const cleanHash = hash.startsWith('#') ? hash : `#${hash}`;
  return `${base}${cleanHash}`;
}

export function pageKeyFromPath(currentPath: string): PageKey {
  const norm = currentPath.replace(/^\/(zh-tw|zh-cn)(?=\/|$)/, '') || '/';
  if (norm.startsWith('/enterprise')) return 'enterprise';
  if (norm.startsWith('/api')) return 'api';
  if (norm.startsWith('/eval')) return 'eval';
  if (norm.startsWith('/charter')) return 'charter';
  return 'home';
}

export function switchLocaleHref(currentPath: string, targetLang: SiteLang): string {
  return routeFor(pageKeyFromPath(currentPath), targetLang);
}
