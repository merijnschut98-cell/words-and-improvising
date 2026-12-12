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
