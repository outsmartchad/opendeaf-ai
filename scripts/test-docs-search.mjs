import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { excerpt, localHref, localPicker, rank } from '../src/lib/docs-search.ts';

const docs = 'https://docs.opendeaf.ai';
const site = 'https://opendeaf.ai';
const indexes = ['', '/zh-tw', '/zh-cn'].map(prefix =>
  JSON.parse(readFileSync('dist' + prefix + '/docs/search.json', 'utf8')));

for (const index of indexes) {
  assert.equal(rank(index, '')[0].slug, 'quickstart');
  assert.equal(rank(index, 'zzzzz_nothing').length, 0);
  assert.equal(rank(index, 'PDF')[0].slug, 'documents');
  for (const code of ['HKSL', 'ASL', 'BSL', 'CSL', 'TSL', 'IS']) {
    const hit = rank(index, code)[0];
    assert.equal(hit.slug, 'languages', code);
    assert.match(hit.text, new RegExp('\\b' + code + '\\b'));
  }
  for (const { href } of index) {
    const local = localHref(href, site);
    assert.equal(localHref(href, docs), href);
    assert.equal(new URL(local).origin, site);
    assert.equal(new URL(local).hash, new URL(href).hash);
    assert(new URL(local).pathname.includes('/docs/'));
  }
}
const [en, tw, cn] = indexes;
assert.match(rank(en, 'How do I upload a PDF?')[0].title, /PDF/);
assert.equal(rank(en, 'How to start the server?')[0].slug, 'self-hosting');
assert.equal(rank(tw, '封包檢查器')[0].slug, 'inspector');
assert.equal(rank(tw, '點樣支援英國手語？')[0].slug, 'languages');
assert.equal(rank(cn, '如何启动服务')[0].slug, 'self-hosting');
assert.equal(rank(cn, '字幕')[0].slug, 'speech-captions');
assert.equal(localHref(docs + '/zh-tw/quickstart/#a', site), site + '/zh-tw/docs/quickstart/#a');
assert.equal(localHref('https://docs.opendeaf.ai.example.org/', site), 'https://docs.opendeaf.ai.example.org/');
assert.equal(excerpt('Example [link](https://example.org)'), 'Example link');

let created = 0;
let destroyed = 0;
let reply = '1';
let available = 'downloadable';
let received;
const model = localPicker({ LanguageModel: {
  async availability() { return available; },
  async create() {
    created++;
    return {
      async prompt(text) {
        received = text;
        if (reply === 'error') throw new Error('Failed inference');
        return reply;
      },
      destroy() { destroyed++; },
    };
  },
} }, 'en');
const task = new AbortController();
assert.equal(await localPicker({}, 'en').ready(), false);
for (available of ['unavailable', 'downloadable', 'downloading']) {
  assert.equal(await model.ready(), false);
  assert.equal(await model.pick(en, 'question', task.signal), undefined);
}
assert.equal(created, 0);
available = 'available';
assert.equal(await model.ready(), true);
assert.equal(await model.pick(en, 'question', task.signal), en.find(hit => hit.title));
assert(received.includes('question'));
assert(!received.includes('curl -fsS'));
for (reply of ['0', '-1', '999', '', 'https://example.org', '1<script>']) {
  assert.equal(await model.pick(en, 'question', task.signal), undefined);
}
reply = 'error';
await assert.rejects(model.pick(en, 'question', task.signal), /Failed inference/);
assert.equal(destroyed, created);
task.abort();
const before = created;
assert.equal(await model.pick(en, 'question', task.signal), undefined);
assert.equal(created, before);
console.log('Verified trilingual search, source links and optional on-device search controls.');
