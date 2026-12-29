const byId = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const { copy, copied, failed, link } = document.body.dataset;
const announce = byId('announcement');
const locale = byId<HTMLDetailsElement>('locale');
const desktop = matchMedia('(min-width: 941px)');
const sidebar = byId('sidebar');
const toggle = byId('open-nav');
const shade = byId('shade');
const search = byId<HTMLDialogElement>('search');
const input = byId<HTMLInputElement>('query');
const results = byId('matches');
const count = byId('hit-count');

function drawer(show: boolean, restore = false) {
  const expanded = show && !desktop.matches;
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
  if (locale.open && !locale.contains(e.target as Node)) locale.open = false;
});
document.querySelectorAll('.compact-toc a').forEach(a => a.addEventListener('click', () => {
  const element = a.closest('details');
  if (element) element.open = false;
}));

function icon(name: string) {
  return byId<HTMLTemplateElement>(name + '-icon').content.cloneNode(true);
}
const timers = new WeakMap<HTMLElement, number>();
async function write(button: HTMLElement, value: string) {
  if (!value) return;
  const label = button.querySelector('span');
  const original = button.dataset.original ?? label?.textContent ?? '';
  button.dataset.original = original;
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
    button.removeAttribute('title');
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
  a, target: document.getElementById(decodeURIComponent(a.hash.slice(1))),
})).filter(item => item.target);
function markSection() {
  let current = 0;
  toc.forEach(({ target }, i) => { if (target!.getBoundingClientRect().top < 125) current = i; });
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) current = toc.length - 1;
  toc.forEach(({ a }, i) => {
    if (i === current) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
}
addEventListener('scroll', markSection, { passive: true });
addEventListener('resize', markSection);
markSection();

// Search at section granularity, retaining exact API identifiers and two-character CJK terms.
interface Hit { name: string; slug: string; title: string; text: string; href: string; }
let index: Hit[] | undefined;
let selected = 0;
let composing = false;
const suggestions = ['quickstart', 'playground', 'languages', 'models', 'self-hosting', 'inspector'];
const normalize = (s: string) => s.normalize('NFKC').toLowerCase();
function keywords(q: string) {
  const parts = q.match(/[\p{Script=Han}]+|[a-z0-9_.-]+/gu) ?? [];
  return [...new Set(parts.flatMap(part => {
    if (/^\p{Script=Han}/u.test(part) && part.length > 2) {
      return Array.from({ length: part.length - 1 }, (_, i) => part.slice(i, i + 2));
    }
    return [part];
  }).filter(w => !['how','do','i','the','in','a','to','is','and','for','my','can','on','an','of','with'].includes(w)))];
}
function score(hit: Hit, q: string, words: string[]) {
  const name = normalize(hit.name + ' ' + hit.slug);
  const title = normalize(hit.title);
  const body = normalize(hit.text);
  let value = (name.includes(q) ? 22 : 0) + (title.includes(q) ? 14 : 0) + (body.includes(q) ? 8 : 0);
  for (const word of words) value += (name.includes(word) ? 5 : 0) + (title.includes(word) ? 4 : 0) + (body.includes(word) ? 2 : 0);
  if (value && !title) value += 1;
  return value;
}
function highlight(next: number, scroll = true) {
  const items = results.children;
  if (!items.length) return;
  selected = (next + items.length) % items.length;
  Array.from(items).forEach((el, i) => el.setAttribute('aria-selected', String(i === selected)));
  const item = items[selected];
  input.setAttribute('aria-activedescendant', item.id);
  if (scroll) item.scrollIntoView({ block: 'nearest' });
}
function findMatches() {
  if (!index || composing) return;
  results.replaceChildren();
  input.removeAttribute('aria-activedescendant');
  const q = normalize(input.value.trim());
  const terms = keywords(q);
  const hits = q ? index.map(hit => ({ hit, rank: score(hit, q, terms) }))
    .filter(x => x.rank > 0).sort((a, b) => b.rank - a.rank).slice(0, 24).map(x => x.hit)
    : suggestions.map(slug => index!.find(hit => hit.slug === slug && !hit.title)!);
  count.textContent = (q ? (hits.length ? search.dataset.results : search.dataset.empty) : search.dataset.suggest)!;
  hits.forEach((hit, i) => {
    const a = document.createElement('a');
    a.href = hit.href;
    a.id = 'result-' + i;
    a.setAttribute('role', 'option');
    a.tabIndex = -1;
    const h = document.createElement('strong');
    h.textContent = [hit.name, hit.title].filter(Boolean).join(' / ');
    const excerpt = document.createElement('span');
    const body = normalize(hit.text);
    const key = [q, ...terms].find(term => body.includes(term)) ?? '';
    const start = Math.max(0, body.indexOf(key) - 36);
    excerpt.textContent = (start ? '…' : '') + hit.text.slice(start, start + 150);
    a.append(h, excerpt);
    a.addEventListener('pointermove', () => highlight(i, false));
    a.addEventListener('click', () => search.close());
    results.append(a);
  });
  highlight(0);
}
async function showSearch() {
  if (search.open) return;
  locale.open = false;
  drawer(false);
  input.value = '';
  search.showModal();
  input.focus();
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
    if (locale.open) { locale.open = false; locale.querySelector('summary')!.focus(); }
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
