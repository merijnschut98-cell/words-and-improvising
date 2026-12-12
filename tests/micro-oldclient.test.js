// Micro lessons, review (design 7, the opus points): no merge order and no old client may lose a part.
// The old client is the real code of the last release before micro lessons (frozen in
// tests/fixtures/v18-client), so these tests show what a phone on the old service-worker cache does
// with a lesson record that has `parts`, a field it does not know.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { mergeStates, syncable } from '../src/core/sync.js';
import { load, save, defaultState, KEY } from '../src/core/storage.js';
import { settleParts } from '../src/core/micro.js';
import { mergeStates as oldMerge, syncable as oldSyncable } from './fixtures/v18-client/sync.js';
import { load as oldLoad, save as oldSave, KEY as OLD_KEY } from './fixtures/v18-client/storage.js';

const ID = 'eng.sample.grid';
const withLesson = (rec) => ({ ...defaultState(), courses: { ...defaultState().courses, eng: { ...defaultState().courses.eng, lessons: { [ID]: rec } } } });
const partsOf = (s) => (s.courses.eng.lessons[ID] || {}).parts;
const mem = () => { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, v) }; };
// A round trip through a device's own storage: what it would keep after a reload.
const reloadNew = (s) => { const b = mem(); save(b, s); return load(b, []); };
const reloadOld = (s) => { const b = mem(); oldSave(b, s); return oldLoad(b); };
// One sync as the syncer runs it: pull, merge (local first), push the merged state.
const syncNew = (local, cloud) => { const m = mergeStates(local, cloud); return { local: m, cloud: syncable(m) }; };
const syncOld = (local, cloud) => { const m = oldMerge(local, cloud); return { local: m, cloud: oldSyncable(m) }; };

test('the old client keeps parts it does not know through its own load and save', () => {
  assert.equal(OLD_KEY, KEY);
  const s = withLesson({ opened: 3, parts: { push: { ts: 5, ok: true }, kwh: { ts: 9, ok: false } } });
  assert.deepEqual(partsOf(reloadOld(s)), { push: { ts: 5, ok: true }, kwh: { ts: 9, ok: false } });
});

test('an old client with no copy of the lesson carries the cloud parts through its merge and push', () => {
  const a = withLesson({ opened: 1, parts: { push: { ts: 5, ok: true }, kwh: { ts: 9, ok: true } } });
  let cloud = syncable(a);
  const b = withLesson({ opened: 2 }); // the old phone opened the lesson but never saw a part
  ({ cloud } = syncOld(reloadOld(b), cloud));
  assert.deepEqual(partsOf(cloud), partsOf(a), 'the old client pushed the parts on unchanged');
  const old = withLesson({ passed: 7 });
  delete old.courses.eng.lessons[ID];
  ({ cloud } = syncOld(old, syncable(a)));
  assert.deepEqual(partsOf(cloud), partsOf(a), 'no record at all: the remote record is taken whole');
});

test('an old client with a stale copy pushes it back; the new device heals the cloud on its next sync', () => {
  // A and B are in step with { push }; then A does kwh and syncs; then B (old) syncs.
  let a = withLesson({ opened: 1, parts: { push: { ts: 5, ok: true } } });
  let cloud = syncable(a);
  let b = reloadOld(syncOld(withLesson({}), cloud).local);
  a = withLesson({ opened: 1, parts: { push: { ts: 5, ok: true }, kwh: { ts: 9, ok: true } } });
  ({ local: a, cloud } = syncNew(a, cloud));
  ({ local: b, cloud } = syncOld(b, cloud));
  assert.deepEqual(Object.keys(partsOf(cloud)), ['push'], 'the known limit (design 7): the old client wins inside the record');
  ({ local: a, cloud } = syncNew(reloadNew(a), cloud));
  assert.deepEqual(partsOf(cloud), { push: { ts: 5, ok: true }, kwh: { ts: 9, ok: true } }, 'healed');
  assert.deepEqual(partsOf(a), partsOf(cloud));
  // and the old phone gets the healed record on its next sync, because it never had kwh
  ({ local: b } = syncOld(b, cloud));
  assert.deepEqual(Object.keys(partsOf(b)), ['push'], 'the old phone keeps its own stale copy (it cannot know better) ...');
  assert.deepEqual(partsOf(mergeStates(a, syncable(b))), partsOf(a), '... and that never lowers the new device');
});

test('a lesson an old client passes keeps the parts the new device did, and passed comes through', () => {
  const a = withLesson({ opened: 1, parts: { push: { ts: 5, ok: true } } });
  let cloud = syncable(a);
  const b = reloadOld(syncOld(withLesson({}), cloud).local);
  // the old phone runs the lesson whole (its content is unsplit) and passes it
  const passed = { ...b, courses: { ...b.courses, eng: { ...b.courses.eng, lessons: { [ID]: { ...b.courses.eng.lessons[ID], read: 20, passed: 20 } } } } };
  ({ cloud } = syncOld(passed, cloud));
  const m = mergeStates(a, cloud).courses.eng.lessons[ID];
  assert.equal(m.passed, 20);
  assert.deepEqual(m.parts, { push: { ts: 5, ok: true } });
});

// A small deterministic generator, so a failure can be replayed.
function rng(seed) { let x = seed >>> 0; return () => { x = (x * 1664525 + 1013904223) >>> 0; return x / 2 ** 32; }; }
const IDS = ['a', 'b', 'c', 'd', 'e', 'f'];
function device(r) {
  const parts = {};
  for (const id of IDS) if (r() < 0.5) parts[id] = { ts: 1 + Math.floor(r() * 50), ok: r() < 0.5 };
  const rec = { opened: 1 + Math.floor(r() * 9) };
  if (Object.keys(parts).length || r() < 0.5) rec.parts = parts;
  if (r() < 0.2) rec.passed = 30 + Math.floor(r() * 9);
  return withLesson(rec);
}
const perms = (xs) => (xs.length <= 1 ? [xs] : xs.flatMap((x, i) => perms([...xs.slice(0, i), ...xs.slice(i + 1)]).map((p) => [x, ...p])));
const want = (ds) => {
  const out = {};
  for (const d of ds) for (const [k, p] of Object.entries(partsOf(d) || {})) out[k] = out[k] ? { ts: Math.min(out[k].ts, p.ts), ok: out[k].ok || p.ok } : { ...p };
  return out;
};
const sorted = (o) => Object.fromEntries(Object.entries(o || {}).sort(([x], [y]) => (x < y ? -1 : 1)));

test('no merge order of three devices loses a part, its earliest ts or its ok (200 random cases)', () => {
  const r = rng(20261210);
  for (let n = 0; n < 200; n++) {
    const ds = [device(r), device(r), device(r)];
    const union = want(ds);
    for (const [x, y, z] of perms(ds)) {
      // folded through a cloud row, in every order, and as a tree
      const viaCloud = mergeStates(z, syncable(mergeStates(y, syncable(x))));
      const tree = mergeStates(mergeStates(x, y), mergeStates(z, x));
      for (const s of [viaCloud, tree]) assert.deepEqual(sorted(partsOf(s) || {}), sorted(union), `case ${n}`);
    }
  }
});

test('parts never make settleParts lower anything, whatever arrives from a merge', () => {
  const r = rng(7);
  const meta = { id: 'eng.sample', subject: 'eng', lessons: [ID], parts: { [ID]: IDS } };
  for (let n = 0; n < 200; n++) {
    const s = mergeStates(device(r), syncable(device(r)));
    const before = s.courses.eng.lessons[ID];
    const after = settleParts(s, [meta]).courses.eng.lessons[ID];
    for (const k of ['read', 'passed', 'perfect']) if (before[k] != null) assert.equal(after[k], before[k], `case ${n}: ${k} kept`);
    assert.deepEqual(after.parts, before.parts);
    const all = IDS.every((id) => before.parts && before.parts[id]);
    assert.equal(!!after.passed, !!before.passed || all, `case ${n}: passed only with every part`);
  }
});

test('v18 state loads the same under the new storage as under the old one', () => {
  const raw = fs.readFileSync(new URL('./fixtures/v18-state-before-micro.json', import.meta.url), 'utf8');
  const b = { getItem: (k) => (k === KEY ? raw : null), setItem() {} };
  // v19 Speaking is a course subject: its empty record is the only difference an old client does not know
  const now = load(b);
  assert.deepEqual(now.courses.speak, defaultState().courses.speak);
  // and so is the voice log (numbers per recorded take), empty for him
  assert.deepEqual(now.voiceLog, []);
  const { speak, ...rest } = now.courses;
  // and the Snap ik niet taps (help ladder step 2), empty for him
  assert.deepEqual(now.unclear, {});
  const { voiceLog, unclear, ...others } = now;
  assert.deepEqual({ ...others, courses: rest }, oldLoad(b));
});
