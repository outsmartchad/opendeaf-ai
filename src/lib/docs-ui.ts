import { excerpt, keywords, localHref, localPicker, normalize, rank, type Hit } from './docs-search';

const byId = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const { copy, copied, failed, link } = document.body.dataset;
const announce = byId('announcement');
const locale = byId<HTMLDetailsElement>('locale');
const outline = byId<HTMLDetailsElement>('outline');
const bar = document.querySelector<HTMLElement>('.bar')!;
const desktop = matchMedia('(min-width: 941px)');
const sidebar = byId('sidebar');
const toggle = byId('open-nav');
const shade = byId('shade');
const search = byId<HTMLDialogElement>('search');
const input = byId<HTMLInputElement>('query');
const results = byId('matches');
const count = byId('hit-count');
const copyMatch = byId<HTMLButtonElement>('copy-match');
const aiPick = byId<HTMLButtonElement>('ai-pick');
const picker = localPicker(window as Window & Parameters<typeof localPicker>[0], document.documentElement.lang);
if (location.origin === 'https://opendeaf.ai') {
  for (const a of document.querySelectorAll<HTMLAnchorElement>('a[href^="https://docs.opendeaf.ai/"]')) {
    a.href = localHref(a.href, location.origin);
  }
}

function drawer(show: boolean, restore = false) {
  const expanded = show && !desktop.matches;
  if (expanded) outline.open = locale.open = false;
  sidebar.classList.toggle('open', expanded);
  sidebar.inert = !expanded && !desktop.matches;
  shade.hidden = !expanded;
  document.body.classList.toggle('drawer-open', expanded);
  toggle.setAttribute('aria-expanded', String(expanded));
  for (const el of document.querySelectorAll<HTMLElement>('.bar, main, .skip')) el.inert = expanded;
  if (expanded) byId('close-nav').focus();
  else if (restore) toggle.focus();
}
function revealActive() {
  const active = sidebar.querySelector<HTMLElement>('[aria-current]');
  if (active && active.getBoundingClientRect().bottom > innerHeight - 32) {
    sidebar.scrollTop = active.offsetTop - sidebar.clientHeight / 2;
  }
}
toggle.addEventListener('click', () => { drawer(true); revealActive(); });
shade.addEventListener('click', () => drawer(false, true));
byId('close-nav').addEventListener('click', () => drawer(false, true));
desktop.addEventListener('change', () => drawer(false));
drawer(false);
if (desktop.matches) revealActive();
document.documentElement.classList.add('enhanced');
byId('theme').addEventListener('click', () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('opendeaf-theme', root.dataset.theme); } catch { /* Storage is optional. */ }
});
document.addEventListener('click', e => {
  for (const panel of [locale, outline]) {
    if (panel.open && !panel.contains(e.target as Node)) panel.open = false;
  }
});
outline.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  outline.open = false;
}));
matchMedia('(min-width: 1151px)').addEventListener('change', () => { outline.open = false; });

function icon(name: string) {
  return byId<HTMLTemplateElement>(name + '-icon').content.cloneNode(true);
}
const timers = new WeakMap<HTMLElement, number>();
async function write(button: HTMLElement, value: string) {
  if (!value) return;
  const label = button.querySelector('span');
  const original = button.dataset.original ?? label?.textContent ?? '';
  button.dataset.original = original;
  const originalTitle = button.dataset.title ?? button.title;
  button.dataset.title = originalTitle;
  let notice: string;
  try {
    await navigator.clipboard.writeText(value);
    notice = copied!;
  } catch {
    notice = failed!;
    window.prompt(copy!, value);
  }
  announce.textContent = notice;
  if (label) label.textContent = notice;
  button.classList.add('feedback');
  button.title = notice;
  window.clearTimeout(timers.get(button));
  timers.set(button, window.setTimeout(() => {
    if (label) label.textContent = original;
    button.classList.remove('feedback');
    if (originalTitle) button.title = originalTitle;
    else button.removeAttribute('title');
    announce.textContent = '';
  }, 1650));
}
byId('copy-page').addEventListener('click', () => void write(byId('copy-page'), byId<HTMLTemplateElement>('page-source').content.textContent ?? ''));
document.querySelectorAll<HTMLButtonElement>('[data-code]').forEach(button =>
  button.addEventListener('click', () => void write(button, byId(button.dataset.code!).textContent ?? '')));
for (const pre of document.querySelectorAll<HTMLPreElement>('.prose pre')) {
  const parent = document.createElement('div');
  parent.className = 'code-window';
  const bar = document.createElement('div');
  bar.className = 'code-bar';
  const lang = document.createElement('span');
  lang.textContent = pre.dataset.language ?? 'code';
  const button = document.createElement('button');
  const label = document.createElement('span');
  label.textContent = copy!;
  button.className = 'copy-code';
  button.append(icon('copy'), label);
  button.addEventListener('click', () => void write(button, pre.textContent ?? ''));
  bar.append(lang, button);
  pre.before(parent);
  parent.append(bar, pre);
}
for (const table of document.querySelectorAll('.prose table')) {
  const box = document.createElement('div');
  box.className = 'table-scroll';
  box.tabIndex = 0;
  box.setAttribute('role', 'region');
  const label = table.closest('.prose')?.querySelector('h2');
  let prev = table.previousElementSibling;
  while (prev && !prev.matches('h2,h3')) prev = prev.previousElementSibling;
  box.setAttribute('aria-labelledby', prev?.id || label?.id || 'title');
  table.before(box);
  box.append(table);
}
for (const h of document.querySelectorAll<HTMLElement>('article h2[id],article h3[id]')) {
  const anchor = document.createElement('button');
  anchor.className = 'anchor';
  anchor.setAttribute('aria-label', link + ' · ' + h.textContent);
  anchor.append(icon('link'));
  anchor.addEventListener('click', () => {
    const url = new URL(location.href);
    url.hash = h.id;
    void write(anchor, url.href);
  });
  h.append(anchor);
}
const toc = Array.from(document.querySelectorAll<HTMLAnchorElement>('.toc nav a')).map(a => ({
  links: [a, ...Array.from(outline.querySelectorAll('a')).filter(link => link.hash === a.hash)],
  target: document.getElementById(decodeURIComponent(a.hash.slice(1))),
})).filter(item => item.target);
let activeSection = -1;
function markSection() {
  const top = bar.getBoundingClientRect().bottom + 28;
  let current = 0;
  toc.forEach(({ target }, i) => { if (target!.getBoundingClientRect().top <= top) current = i; });
  if (scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2) {
    // Short final sections can share the same scroll position. Honor an explicit jump.
    const linked = toc.findIndex(({ links, target }) =>
      links[0].hash === location.hash && target!.getBoundingClientRect().top >= top - 5);
    current = linked >= 0 ? linked : toc.length - 1;
  }
  if (activeSection === current) return;
  activeSection = current;
  toc.forEach(({ links }, i) => {
    for (const a of links) {
      if (i === current) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    }
  });
}
// Preserve the section being read when a visitor switches languages. Above the
// first heading, retain the clean page URL so the translated introduction is visible.
locale.addEventListener('toggle', () => {
  if (!locale.open) return;
  const first = toc[0]?.target?.getBoundingClientRect().top ?? Infinity;
  const inside = scrollY > 0 && first <= bar.getBoundingClientRect().bottom + 28;
  for (const a of locale.querySelectorAll<HTMLAnchorElement>('a[data-sections]')) {
    const sections: string[] = JSON.parse(a.dataset.sections!);
    a.hash = inside && sections.length === toc.length ? sections[activeSection] ?? '' : '';
  }
});
addEventListener('scroll', markSection, { passive: true });
addEventListener('hashchange', markSection);
addEventListener('resize', markSection);
markSection();

// Search at section granularity, retaining exact API identifiers and two-character CJK terms.
let index: Hit[] | undefined;
let hits: Hit[] = [];
let selected = 0;
let composing = false;
let available = false;
let attempt: AbortController | undefined;
function highlight(next: number, scroll = true) {
  const items = results.children;
  if (!items.length) return;
  selected = (next + items.length) % items.length;
  Array.from(items).forEach((el, i) => el.setAttribute('aria-selected', String(i === selected)));
  const item = items[selected];
  input.setAttribute('aria-activedescendant', item.id);
  if (scroll) item.scrollIntoView({ block: 'nearest' });
}
function cancelPick() {
  attempt?.abort();
  attempt = undefined;
  aiPick.disabled = false;
}
function findMatches() {
  cancelPick();
  if (!index || composing) return;
  hits = rank(index, input.value);
  showMatches();
}
function showMatches() {
  results.replaceChildren();
  input.removeAttribute('aria-activedescendant');
  const q = normalize(input.value.trim());
  const terms = keywords(q);
  count.textContent = (q ? (hits.length ? search.dataset.results : search.dataset.empty) : search.dataset.suggest)!;
  aiPick.hidden = !q || !available;
  copyMatch.hidden = !q || !hits.length;
  hits.forEach((hit, i) => {
    const a = document.createElement('a');
    a.href = localHref(hit.href, location.origin);
    a.id = 'result-' + i;
    a.setAttribute('role', 'option');
    a.tabIndex = -1;
    const h = document.createElement('strong');
    h.textContent = [hit.name, hit.title].filter(Boolean).join(' / ');
    const preview = document.createElement('span');
    const plainText = excerpt(hit.text);
    const body = normalize(plainText);
    const key = [q, ...terms].find(term => body.includes(term)) ?? '';
    const start = Math.max(0, body.indexOf(key) - 36);
    preview.textContent = (start ? '…' : '') + plainText.slice(start, start + 150);
    a.append(h, preview);
    a.addEventListener('pointermove', () => highlight(i, false));
    a.addEventListener('click', () => search.close());
    results.append(a);
  });
  results.scrollTop = 0;
  highlight(0);
}
copyMatch.addEventListener('click', () => {
  const hit = hits[selected];
  if (!hit || composing || !input.value.trim()) return;
  void write(copyMatch, [
    copyMatch.dataset.prompt, input.value.trim(),
    [hit.name, hit.title].filter(Boolean).join(' / '), hit.href, hit.text,
  ].join('\n\n'));
});
aiPick.addEventListener('click', async () => {
  const query = input.value.trim();
  if (!query || !index || composing || attempt) return;
  const task = new AbortController();
  attempt = task;
  aiPick.disabled = true;
  count.textContent = aiPick.dataset.busy!;
  const timer = window.setTimeout(() => {
    if (attempt !== task) return;
    cancelPick();
    count.textContent = aiPick.dataset.none!;
  }, 15000);
  try {
    const hit = await picker.pick(index, query, task.signal).catch(() => undefined);
    if (task.signal.aborted || !search.open || query !== input.value.trim()) return;
    hits = rank(index, query);
    if (hit) hits = [hit, ...hits.filter(row => row !== hit)].slice(0, 24);
    showMatches();
    count.textContent = (hit ? aiPick.dataset.found : aiPick.dataset.none)!;
  } finally {
    clearTimeout(timer);
    if (attempt === task) {
      attempt = undefined;
      aiPick.disabled = false;
    }
  }
});
search.addEventListener('close', cancelPick);
async function showSearch() {
  if (search.open) return;
  locale.open = outline.open = false;
  drawer(false);
  input.value = '';
  search.showModal();
  input.focus();
  void picker.ready().then(ready => {
    available = ready;
    aiPick.hidden = !ready || !index || !input.value.trim();
  });
  if (!index) {
    count.textContent = search.dataset.loading!;
    try {
      const response = await fetch(search.dataset.src!, { credentials: 'omit' });
      if (!response.ok) throw new Error();
      index = await response.json();
    } catch {
      count.textContent = search.dataset.unavailable!;
      return;
    }
  }
  findMatches();
}
byId('open-search').addEventListener('click', showSearch);
byId('close-search').addEventListener('click', () => search.close());
if (!/Mac|iPhone|iPad/.test(navigator.userAgent)) byId('hotkey').textContent = 'Ctrl K';
search.addEventListener('click', event => {
  const b = search.getBoundingClientRect();
  if (event.target === search && (event.clientX < b.left || event.clientX > b.right || event.clientY < b.top || event.clientY > b.bottom)) search.close();
});
input.addEventListener('input', findMatches);
input.addEventListener('compositionstart', () => composing = true);
input.addEventListener('compositionend', () => { composing = false; findMatches(); });
document.addEventListener('keydown', e => {
  if (e.isComposing || composing) return;
  if (e.key === 'Escape') {
    if (search.open) { e.preventDefault(); search.close(); return; }
    for (const panel of [locale, outline]) {
      if (panel.open) { panel.open = false; panel.querySelector('summary')!.focus(); }
    }
    if (!shade.hidden) drawer(false, true);
    return;
  }
  const field = (e.target as HTMLElement)?.closest('textarea,input,select,[contenteditable]');
  if (((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') || (e.key === '/' && !field)) {
    e.preventDefault();
    void showSearch();
    return;
  }
  if (e.target !== input || !search.open) return;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    highlight(selected + (e.key === 'ArrowDown' ? 1 : -1));
  } else if (e.key === 'Enter') {
    e.preventDefault();
    (results.children[selected] as HTMLElement | undefined)?.click();
  }
});
