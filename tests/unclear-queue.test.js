// The rewrite queue from the taps CSV (help ladder design, section 6).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { parseCsv, parseKey, threshold, buildQueue, renderQueue, contentFinder } from '../scripts/unclear-queue.mjs';
import { unclearKey } from '../src/core/unclear.js';

const realFind = await contentFinder();
// every block of the voltage lesson has a simpler text now (12 Dec); the "Write simpler" cases need one that has none,
// so the first block of "drop" is shown without it here
const find = (...a) => { const r = realFind(...a); return r && a[2] === 'drop' && a[3] === 0 ? { ...r, simpler: false } : r; };
const L = 'eng.gridbasics.voltage';
const keyOf = (part, k, lang = 'nl') => { const i = find(lang, L, part, k); return unclearKey(lang, L, part, k, i.text); };

test('parseCsv reads a header, quoted fields and CRLF', () => {
  assert.deepEqual(parseCsv('block,learners\r\n"a|b,c",2\r\n\r\nx,3\r\n'), [{ block: 'a|b,c', learners: '2' }, { block: 'x', learners: '3' }]);
  assert.deepEqual(parseCsv(''), []);
});

test('parseKey takes apart a valid key and refuses a bad one', () => {
  assert.deepEqual(parseKey('nl|eng.gridbasics.voltage|band|0|3f9a1c2d'), { lang: 'nl', lessonId: 'eng.gridbasics.voltage', partId: 'band', k: 0, version: '3f9a1c2d' });
  assert.equal(parseKey('nl|x|y'), null);
});

test('the threshold: one learner in a small group, 10% (at least 2) above 20', () => {
  assert.equal(threshold(5, 0), 1);
  assert.equal(threshold(20, 0), 1);
  assert.equal(threshold(21, 100), 10);
  assert.equal(threshold(40, 5), 2);
});

test('the real content: a block without a simpler text is "Write simpler", with one and no help from it "Watch", after a simpler text "Rewrite block"', () => {
  const rows = [
    { block: keyOf('drop', 0), learners: '2', after_simpler: '0', first_tap: '2026-12-08' },
    { block: keyOf('band', 0), learners: '1', after_simpler: '0', first_tap: '2026-12-09' },
    { block: keyOf('rise', 0), learners: '3', after_simpler: '2', first_tap: '2026-12-10' },
  ];
  const q = buildQueue(rows, new Map(), find);
  assert.deepEqual(q.map((x) => [x.part, x.status]), [['Teruglevering keert het om', 'Rewrite block'], ['Weerstand en spanningsdaling', 'Write simpler'], ['De spanningsband', 'Watch']]);
  assert.equal(q[0].words.split(' ').length, 10);
  assert.equal(q[1].module, 'Het elektriciteitsnet');
  assert.equal(q[1].current, true);
});

test('3 AI questions on a block make it "Rewrite block"; an old version or a vanished block is "Watch"', () => {
  const k = keyOf('drop', 1);
  const old = 'nl|eng.gridbasics.voltage|drop|0|00000000';
  const gone = 'nl|eng.gridbasics.nosuch|x|0|0000000a';
  const q = buildQueue([{ block: k, learners: '1', after_simpler: '0' }, { block: old, learners: '1', after_simpler: '0' }, { block: gone, learners: '4', after_simpler: '0' }, { block: 'junk', learners: '9' }], new Map([[k, 3]]), find);
  assert.deepEqual(q.map((x) => [x.block, x.status]), [[k, 'Rewrite block'], [gone, 'Watch'], [old, 'Watch']]);
  assert.equal(q[1].words, '(block no longer exists)');
  assert.equal(q[1].current, false);
});

test('above 20 learners a block needs 10% of those who opened the lesson', () => {
  const rows = [{ block: keyOf('drop', 0), learners: '1', after_simpler: '0', opened: '50' }, { block: keyOf('drop', 1), learners: '5', after_simpler: '0', opened: '50' }];
  assert.deepEqual(buildQueue(rows, new Map(), find, { learners: 30 }).map((x) => x.k), [1]);
});

test('renderQueue writes a table, and says so when it is empty', () => {
  const md = renderQueue(buildQueue([{ block: keyOf('drop', 0), learners: '2', after_simpler: '0' }], new Map(), find), { date: '2026-12-12' });
  assert.match(md, /^# Unclear queue \(2026-12-12\)/);
  assert.match(md, /\| Write simpler \| Het elektriciteitsnet \| .* \| Weerstand en spanningsdaling \| 1 \| Een kabel werkt de stroom een beetje tegen/);
  assert.match(renderQueue([]), /No blocks in the queue/);
});

test('the script on a CSV fixture writes the queue file; the fixture has no user data', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'queue-'));
  const csv = path.join(dir, 'taps.csv');
  const out = path.join(dir, 'queue.md');
  fs.copyFileSync(new URL('./fixtures/unclear-taps.csv', import.meta.url), csv);
  fs.appendFileSync(csv, `${keyOf('band', 1)},2,0,2026-12-11\n`);
  const q = path.join(dir, 'q.csv');
  fs.writeFileSync(q, `block,questions\n${keyOf('band', 1)},4\n`);
  const log = execFileSync('node', [new URL('../scripts/unclear-queue.mjs', import.meta.url).pathname, csv, q, '--out', out], { encoding: 'utf8' });
  assert.match(log, /3 block\(s\) in the queue/);
  const md = fs.readFileSync(out, 'utf8');
  assert.match(md, /\| Rewrite block \|.*\| De spanningsband \| 2 \|.*\| 2 \| 0 \| 4 \| yes \|/);
  assert.match(md, /\| Watch \|.*Weerstand en spanningsdaling \| 1 \|.*\| no \|/);
  assert.doesNotMatch(fs.readFileSync(new URL('./fixtures/unclear-taps.csv', import.meta.url), 'utf8'), /@|user/i);
});
