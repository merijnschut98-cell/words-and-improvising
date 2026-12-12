// "Snap ik niet" taps (help ladder step 2): key and version, idempotent tap, clean, cap, sync union.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { blockVersion, unclearKey, markUnclear, cleanUnclear, mergeUnclear } from '../src/core/unclear.js';
import { defaultState, load } from '../src/core/storage.js';
import { mergeStates, syncable } from '../src/core/sync.js';

const K = 'nl|eng.gridbasics.voltage|band|0|k3f9a1c2'.replace('k3f9a1c2', '3f9a1c2d');

test('the version is an 8-character hex hash that changes with the text', () => {
  assert.match(blockVersion('Apparaten zijn gebouwd voor 230 V.'), /^[0-9a-f]{8}$/);
  assert.equal(blockVersion('abc'), blockVersion('abc'));
  assert.notEqual(blockVersion('abc'), blockVersion('abd'));
  assert.equal(blockVersion('a'), 'e40c292c', 'FNV-1a of "a"');
});

test('the key is lang|lesson|part|block|version, and a rewritten block gets a new key', () => {
  const a = unclearKey('nl', 'eng.gridbasics.voltage', 'band', 0, 'oude tekst');
  assert.match(a, /^nl\|eng\.gridbasics\.voltage\|band\|0\|[0-9a-f]{8}$/);
  assert.notEqual(a, unclearKey('nl', 'eng.gridbasics.voltage', 'band', 0, 'nieuwe tekst'));
});

test('a tap is recorded at once; a second tap changes nothing, even with another s', () => {
  const s0 = defaultState();
  const s1 = markUnclear(s0, K, true, 1000);
  assert.deepEqual(s1.unclear[K], { ts: 1000, s: 1 });
  assert.equal(markUnclear(s1, K, false, 2000), s1, 'the same state comes back');
  assert.deepEqual(markUnclear(s0, K, false, 5).unclear[K], { ts: 5, s: 0 });
  assert.deepEqual(s0.unclear, {}, 'the old state is not mutated');
});

test('cleanUnclear drops malformed keys, ts and s', () => {
  const out = cleanUnclear({ [K]: { ts: 1, s: 1 }, 'bad key': { ts: 1, s: 1 }, [`${K}x`]: { ts: 1, s: 1 }, 'nl|a|b|0|3f9a1c2d': { ts: 'x', s: 1 }, 'en|a|b|1|3f9a1c2d': { ts: 2, s: 5 }, 'en|a|b|2|3f9a1c2d': { ts: 3, s: 0, text: 'free text' } });
  assert.deepEqual(Object.keys(out).sort(), [K, 'en|a|b|2|3f9a1c2d'].sort());
  assert.deepEqual(out['en|a|b|2|3f9a1c2d'], { ts: 3, s: 0 }, 'nothing but ts and s survives');
  assert.deepEqual(cleanUnclear(null), {});
  assert.deepEqual(cleanUnclear([1]), {});
});

test('the cap of 500 keeps the newest', () => {
  const big = Object.fromEntries(Array.from({ length: 520 }, (_, i) => [`nl|a|b|${i % 100}|${i.toString(16).padStart(8, '0')}`, { ts: i + 1, s: 0 }]));
  const out = cleanUnclear(big);
  assert.equal(Object.keys(out).length, 500);
  assert.ok(!(`nl|a|b|0|${(0).toString(16).padStart(8, '0')}` in out), 'the oldest is gone');
  assert.ok(`nl|a|b|19|${(519).toString(16).padStart(8, '0')}` in out, 'the newest stays');
});

test('load cleans the stored map and a fresh state has an empty one', () => {
  assert.deepEqual(defaultState().unclear, {});
  const backend = { getItem: () => JSON.stringify({ unclear: { [K]: { ts: 7, s: 1 }, junk: 1 } }), setItem() {} };
  assert.deepEqual(load(backend).unclear, { [K]: { ts: 7, s: 1 } });
});

test('mergeUnclear: union by key, earliest ts, maximum s', () => {
  const B = 'nl|x.y|p|1|00000001';
  const m = mergeUnclear({ [K]: { ts: 500, s: 0 } }, { [K]: { ts: 300, s: 1 }, [B]: { ts: 9, s: 0 } });
  assert.deepEqual(m, { [K]: { ts: 300, s: 1 }, [B]: { ts: 9, s: 0 } });
  assert.deepEqual(mergeUnclear(undefined, undefined), {});
});

test('mergeStates unions the taps of two devices and cleans the remote side; syncable keeps them', () => {
  const local = { ...defaultState(), unclear: { [K]: { ts: 500, s: 0 } } };
  const remote = { ...defaultState(), unclear: { [K]: { ts: 400, s: 1 }, 'en|a|b|0|0000000a': { ts: 2, s: 0 }, junk: { ts: 1, s: 1 } } };
  const m = mergeStates(local, remote);
  assert.deepEqual(m.unclear, { [K]: { ts: 400, s: 1 }, 'en|a|b|0|0000000a': { ts: 2, s: 0 } });
  assert.deepEqual(mergeStates(local, { ...remote, unclear: undefined }).unclear, local.unclear, 'an old device without the key loses nothing');
  assert.ok('unclear' in syncable(local));
});

// Review (storage and sync): real ids, a deterministic cap, merge laws, and the old client on the service-worker cache.
test('every split lesson and part in the content gives a valid key, also ids with an underscore', async () => {
  const { MODULES } = await import('../src/content/courses/index.js');
  const { validKey } = await import('../src/core/unclear.js');
  let n = 0;
  for (const m of MODULES) for (const lang of ['nl', 'en']) {
    let mod;
    try { mod = (await import(`../src/content/courses/${m.subject}/${m.id.split('.')[1]}.${lang}.js`)).default; } catch { continue; }
    for (const l of mod.lessons || []) for (const p of l.parts || []) (p.teach || []).forEach((text, k) => {
      n += 1;
      const key = unclearKey(lang, l.id, p.id, k, text);
      assert.ok(validKey(key), key);
      assert.deepEqual(Object.keys(cleanUnclear({ [key]: { ts: 1, s: 0 } })), [key], `${key} survives a reload`);
    });
  }
  assert.ok(n > 100, `checked ${n} blocks`);
  assert.deepEqual(Object.keys(cleanUnclear({ 'nl|eng.drawings.pid_control|p1|0|0000000a': { ts: 1, s: 0 } })).length, 1);
});

test('markUnclear refuses a key that would not survive a reload', () => {
  const s0 = defaultState();
  assert.equal(markUnclear(s0, 'nl|a b|p|0|0000000a', true, 1), s0);
  assert.equal(markUnclear(s0, K, true, NaN), s0);
});

test('the cap drops the same entries on both devices, also on an equal ts', () => {
  const entries = Array.from({ length: 510 }, (_, i) => [`nl|a|b|${i % 100}|${i.toString(16).padStart(8, '0')}`, { ts: 7, s: 0 }]);
  const one = cleanUnclear(Object.fromEntries(entries));
  const two = cleanUnclear(Object.fromEntries([...entries].reverse()));
  assert.equal(Object.keys(one).length, 500);
  assert.deepEqual(Object.keys(one).sort(), Object.keys(two).sort());
  const half = (from) => Object.fromEntries(entries.filter((_, i) => i % 2 === from));
  assert.deepEqual(Object.keys(mergeUnclear(half(0), half(1))).sort(), Object.keys(mergeUnclear(half(1), half(0))).sort());
});

test('mergeUnclear is commutative and idempotent', () => {
  const a = { [K]: { ts: 50, s: 0 }, 'en|x.y|p|0|00000001': { ts: 3, s: 1 } };
  const b = { [K]: { ts: 40, s: 0 }, 'nl|x.y|q|2|00000002': { ts: 9, s: 0 } };
  const sorted = (o) => Object.fromEntries(Object.entries(o).sort(([x], [y]) => (x < y ? -1 : 1)));
  assert.deepEqual(sorted(mergeUnclear(a, b)), sorted(mergeUnclear(b, a)));
  const ab = mergeUnclear(a, b);
  assert.deepEqual(mergeUnclear(ab, ab), ab);
  assert.deepEqual(mergeUnclear(ab, a), ab);
});

test('an old client (no unclear) never loses a tap for good: its stale push heals on the next new-client sync', async () => {
  const { mergeStates: oldMerge, syncable: oldSyncable } = await import('./fixtures/v18-client/sync.js');
  const { load: oldLoad, save: oldSave, defaultState: oldDefault } = await import('./fixtures/v18-client/storage.js');
  const mem = () => { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, v) }; };
  const reloadOld = (s) => { const b = mem(); oldSave(b, s); return oldLoad(b); };
  const T1 = 'nl|eng.gridbasics.voltage|band|0|00000001';
  const T2 = 'nl|eng.gridbasics.voltage|rise|0|00000002';
  // The new phone taps once and syncs.
  let a = markUnclear(defaultState(), T1, true, 10);
  let cloud = syncable(mergeStates(a, {}));
  // The old tablet syncs: it carries the map it does not know through its merge, its storage and its push.
  let b = reloadOld(oldMerge(reloadOld(oldDefault()), cloud));
  cloud = oldSyncable(oldMerge(b, cloud));
  assert.deepEqual(cloud.unclear, { [T1]: { ts: 10, s: 1 } });
  // The new phone taps again and syncs; then the old tablet pushes its stale copy (local wins in its spread).
  a = markUnclear(mergeStates(a, cloud), T2, false, 20);
  cloud = syncable(mergeStates(a, cloud));
  assert.deepEqual(Object.keys(cloud.unclear).sort(), [T1, T2]);
  b = reloadOld(b);
  cloud = oldSyncable(oldMerge(b, cloud));
  assert.deepEqual(Object.keys(cloud.unclear), [T1], 'the old client rolls the cloud copy back (the same as for voiceLog)');
  // The new phone still has both and puts them back on its next sync: nothing is lost while it keeps its data.
  a = mergeStates(a, cloud);
  cloud = syncable(a);
  assert.deepEqual(Object.keys(cloud.unclear).sort(), [T1, T2]);
  assert.deepEqual(cloud.unclear[T2], { ts: 20, s: 0 });
});
