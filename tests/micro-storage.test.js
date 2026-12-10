// Micro lessons (design 2.3): parts in a lesson record load and clean.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { load, defaultState, KEY, cleanLessonParts } from '../src/core/storage.js';
import { afterSync } from '../src/core/flair.js';

const rawWith = (lessons) => JSON.stringify({ ...defaultState(), courses: { eng: { lessons, sessions: [], plans: [], prepped: [] }, pm: { lessons: {}, sessions: [], plans: [], prepped: [] } } });
const loadRaw = (raw, modules) => load({ getItem: (k) => (k === KEY ? raw : null), setItem() {} }, modules);

test('load keeps valid parts and drops malformed entries', () => {
  const s = loadRaw(rawWith({
    'eng.sample.grid': { opened: 3, parts: { push: { ts: 5, ok: true }, kwh: { ts: 'x', ok: true }, phases: null, peak: { ts: 9, ok: 'no' } } },
    'eng.sample.other': { passed: 4, parts: 'nope' },
    'eng.sample.plain': { passed: 4, read: 4 },
  }));
  assert.deepEqual(s.courses.eng.lessons['eng.sample.grid'], { opened: 3, parts: { push: { ts: 5, ok: true } } });
  assert.deepEqual(s.courses.eng.lessons['eng.sample.other'], { passed: 4 }, 'a non-object parts is dropped');
  assert.deepEqual(s.courses.eng.lessons['eng.sample.plain'], { passed: 4, read: 4 }, 'a record without parts is unchanged');
  assert.deepEqual(cleanLessonParts({ a: 1, parts: { x: { ts: 1, ok: false } } }), { a: 1, parts: { x: { ts: 1, ok: false } } });
});

test('load runs settleParts for a split lesson whose parts are all there', () => {
  const meta = { id: 'eng.sample', subject: 'eng', parts: { 'eng.sample.grid': ['push', 'kwh'] } };
  const raw = rawWith({ 'eng.sample.grid': { parts: { push: { ts: 5, ok: true }, kwh: { ts: 9, ok: true } } } });
  const s = loadRaw(raw, [meta]);
  assert.equal(s.courses.eng.lessons['eng.sample.grid'].passed, 9);
  assert.equal(s.xp, 0, 'no XP');
  const real = loadRaw(raw); // the real index has no such lesson: nothing is settled
  assert.equal(real.courses.eng.lessons['eng.sample.grid'].passed, undefined);
});

test('afterSync settles a lesson whose parts came from two devices, before the flair is awarded', () => {
  const meta = { id: 'eng.sample', subject: 'eng', track: 'grid', level: 1, lessons: ['eng.sample.grid'], questions: { 'eng.sample.grid': 4 }, parts: { 'eng.sample.grid': ['push', 'kwh'] } };
  const state = { ...defaultState(), courses: { ...defaultState().courses, eng: { ...defaultState().courses.eng, lessons: { 'eng.sample.grid': { parts: { push: { ts: 5, ok: true }, kwh: { ts: 9, ok: true } } } } } } };
  const out = afterSync(state, 100, [meta]);
  assert.equal(out.courses.eng.lessons['eng.sample.grid'].passed, 9);
  assert.equal(out.courses.eng.medals['eng.sample'].tier, 'silver', 'the lesson counted and every part was ok, so the module earned silver');
  assert.equal(out.xp, 0);
});

test('a full Engineering parts record stays under 200 KB', () => {
  const lessons = {};
  for (let m = 0; m < 26; m++) {
    for (let l = 0; l < 16; l++) {
      lessons[`eng.module${m}.lesson${l}`] = { opened: 1765360000000, read: 1765360000000, passed: 1765360000000, perfect: 1765360000000, parts: Object.fromEntries(Array.from({ length: 8 }, (_, p) => [`part${p}`, { ts: 1765360100000 + p, ok: p % 2 === 0 }])) };
    }
  }
  const added = JSON.stringify(Object.values(lessons).map((r) => r.parts)).length;
  assert.ok(added < 200 * 1024, `parts add ${added} bytes`);
  assert.equal(Object.keys(loadRaw(rawWith(lessons)).courses.eng.lessons).length, 26 * 16);
});
