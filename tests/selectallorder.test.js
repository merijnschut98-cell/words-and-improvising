// Select-all items: the right options may not be the first ones in the list (the quiz shows written order).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { selectAllPrefix, selectAllOrderFindings, selectAllOrderProblems, SELECTALL_FILE } from '../src/content/courses/validate.js';
import { MODULES, loadModule } from '../src/content/courses/index.js';

const all = (options, answers) => ({ q: 'q', kind: 'all', options, answers, why: 'w' });

test('prefix rule: right options first and at least one wrong option', () => {
  assert.equal(selectAllPrefix(all(['a', 'b', 'c', 'd'], ['a', 'b'])), true);
  assert.equal(selectAllPrefix(all(['a', 'b', 'c', 'd'], ['a', 'c'])), false);
  assert.equal(selectAllPrefix(all(['a', 'b', 'c', 'd'], ['c', 'd'])), false);
  assert.equal(selectAllPrefix(all(['a', 'b'], ['a', 'b'])), false); // no wrong option
  assert.equal(selectAllPrefix({ q: 'q', options: ['a', 'b'], answers: ['a'] }), false); // not kind all
});

test('lessons (pre, recall, practice, split parts) and bank items are found, per module', () => {
  const bad = all(['a', 'b', 'c'], ['a']);
  const files = { en: { lessons: [{ id: 'm.x', pre: [bad], recall: [all(['a', 'b', 'c'], ['b'])], practice: [bad] }] }, nl: { lessons: [] } };
  const f = selectAllOrderFindings('m', files, { en: [{ ...bad, id: 'b3' }], nl: [] });
  assert.deepEqual([...f.keys()].sort(), ['m:bank:b3', 'm:m.x:pre0', 'm:m.x:practice0'].sort());
});

test('ratchet: a new finding fails, a listed one that is fixed fails', () => {
  const files = { en: { lessons: [{ id: 'm.x', recall: [all(['a', 'b', 'c'], ['a'])] }] }, nl: { lessons: [] } };
  assert.match(selectAllOrderProblems('m', files, null, [])[0], /first ones/);
  assert.deepEqual(selectAllOrderProblems('m', files, null, ['m:m.x:recall0']), []);
  assert.match(selectAllOrderProblems('m', { en: { lessons: [] }, nl: { lessons: [] } }, null, ['m:m.x:recall0'])[0], /remove m:m.x:recall0/);
});

test('all real lessons are spread; only banks are on the pending list', async () => {
  const pending = JSON.parse(fs.readFileSync(new URL('../' + SELECTALL_FILE, import.meta.url), 'utf8')).items;
  assert.deepEqual(pending.filter((k) => !k.includes(':bank:') && !k.startsWith('eng.fluids:')), []);
  const errs = [];
  for (const m of MODULES) {
    if (m.coming) continue;
    const files = { en: await loadModule(m.subject, m.id, 'en'), nl: await loadModule(m.subject, m.id, 'nl') };
    const banks = {};
    for (const lang of ['en', 'nl']) {
      const f = new URL(`../src/content/courses/banks/${m.id}.${lang}.js`, import.meta.url);
      banks[lang] = fs.existsSync(f) ? (await import(f.href)).default.items : [];
    }
    errs.push(...selectAllOrderProblems(m.id, files, banks, pending));
  }
  assert.deepEqual(errs, []);
  // A listed key of a module that is gone or not live would never be checked: it must not stay on the list.
  const live = new Set(MODULES.filter((m) => !m.coming).map((m) => m.id));
  assert.deepEqual(pending.filter((k) => !live.has(k.split(':')[0])), []);
});

test('a finding in both languages says so once', () => {
  const lesson = { id: 'm.x', recall: [all(['a', 'b', 'c'], ['a'])] };
  const f = selectAllOrderFindings('m', { en: { lessons: [lesson] }, nl: { lessons: [lesson] } }, { en: [{ ...all(['a', 'b'], ['a']), id: 'b1' }], nl: [{ ...all(['a', 'b'], ['a']), id: 'b1' }] });
  assert.match(f.get('m:m.x:recall0'), /^en and nl /);
  assert.match(f.get('m:bank:b1'), /^en and nl /);
});
