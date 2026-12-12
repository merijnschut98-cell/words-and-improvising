// The module check screen is gone (11 Dec): the Expert level test is the final test. Old links and
// saved routes to 'check' must land on the module screen (or home), and old check records in saved
// state and in the cloud must still load, merge and sync, with the medal they earned.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { legacyRoute } from '../src/core/moduleexit.js';
import { load, defaultState, KEY } from '../src/core/storage.js';
import { mergeStates, syncable } from '../src/core/sync.js';
import { medalFor } from '../src/core/flair.js';
import { MODULES } from '../src/content/courses/index.js';

test('an old check route lands on the module screen, or home without a known module', () => {
  assert.deepEqual(legacyRoute('check', { subject: 'eng', moduleId: 'eng.flow', from: 'module' }), ['module', { subject: 'eng', moduleId: 'eng.flow' }]);
  assert.deepEqual(legacyRoute('check', { moduleId: 'eng.flow' }), ['module', { subject: 'eng', moduleId: 'eng.flow' }], 'the module wins over a missing subject');
  assert.deepEqual(legacyRoute('check', { subject: 'eng', moduleId: 'eng.nope' }), ['home', {}]);
  assert.deepEqual(legacyRoute('check', {}), ['home', {}]);
  assert.deepEqual(legacyRoute('check'), ['home', {}]);
  assert.deepEqual(legacyRoute('check', null), ['home', {}]);
});

test('other routes pass through unchanged', () => {
  const p = { subject: 'eng', moduleId: 'eng.flow' };
  assert.deepEqual(legacyRoute('module', p), ['module', p]);
  assert.deepEqual(legacyRoute('home'), ['home', {}]);
});

test('the app no longer has a check screen file or entry', () => {
  assert.equal(fs.existsSync('src/ui/modulecheck.js'), false);
  assert.equal(fs.existsSync('src/core/modulecheck.js'), false);
  assert.doesNotMatch(fs.readFileSync('src/ui/flairui.js', 'utf8'), /checkEntry|check-btn/);
  assert.doesNotMatch(fs.readFileSync('src/app.js', 'utf8'), /renderCheck/);
  assert.match(fs.readFileSync('src/app.js', 'utf8'), /\[screen, params\] = legacyRoute\(screen, params\)/, 'app.go resolves old routes first');
});

const meta = MODULES.find((m) => m.id === 'eng.flow');
const oldState = () => {
  const d = defaultState();
  const lessons = Object.fromEntries(meta.lessons.map((id) => [id, { passed: 1, perfect: 5 }]));
  return { ...d, courses: { ...d.courses, eng: { ...d.courses.eng, lessons, medals: { 'eng.flow': { tier: 'gold', ts: 7 } }, checks: { 'eng.flow': { last: '2026-11-01', best: 10, total: 10, perfect: 5 } } } } };
};

test('an old state with a perfect check keeps its check record and its gold through load, sync and merge', () => {
  const mem = {};
  const backend = { getItem: (k) => mem[k] ?? null, setItem: (k, v) => { mem[k] = String(v); } };
  backend.setItem(KEY, JSON.stringify(oldState()));
  const loaded = load(backend);
  assert.deepEqual(loaded.courses.eng.checks['eng.flow'], { last: '2026-11-01', best: 10, total: 10, perfect: 5 });
  assert.equal(loaded.courses.eng.medals['eng.flow'].tier, 'gold');
  assert.equal(medalFor(loaded, meta), 'gold', 'the rules still give gold for the old perfect check');
  // Cloud: a device with the record merges with one without it, both ways.
  const fresh = defaultState();
  const a = mergeStates(fresh, syncable(loaded));
  const b = mergeStates(loaded, syncable(fresh));
  for (const m of [a, b]) {
    assert.equal(m.courses.eng.checks['eng.flow'].perfect, 5);
    assert.equal(m.courses.eng.medals['eng.flow'].tier, 'gold');
  }
});
