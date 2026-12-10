// Speaking pilot: the voice log (small numbers per take, never audio), the comparison with his own
// earlier take, the capture tier and when a voice part counts as done.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseVoiceText, voiceFacts, cleanVoiceLog, addTake, lastTake, baselineTake, compareTakes, captureTier, voiceDone, VOICE_LOG_CAP } from '../src/core/voicelog.js';
import { defaultState, load, save, KEY } from '../src/core/storage.js';
import { mergeStates, syncable } from '../src/core/sync.js';

const stats = (o = {}) => ({ seconds: 40, voiced: 30, phonation: 0.75, pauses: 4, longPauses: 0, meanPause: 0.5, phrases: 5, medianPhrase: 6, rate: 4.5, pitchHz: 190, pitchRange: 5, falling: 3, rising: 0, volSpread: 8, endDrop: -2, ...o });
const take = (ts, o = {}) => ({ ts, lessonId: 'speak.voice.pace', partId: 'measure', kind: 'read', lang: 'nl', stats: stats(), ...o });

test('cleanVoiceLog keeps well-formed takes, drops the rest and caps the list, newest first', () => {
  assert.deepEqual(cleanVoiceLog(undefined), []);
  assert.deepEqual(cleanVoiceLog('x'), []);
  const junk = [take(5), null, 7, { ts: 'x' }, { ...take(6), stats: 'x' }, { ...take(7), lessonId: 3 }];
  assert.deepEqual(cleanVoiceLog(junk).map((t) => t.ts), [5]);
  const many = Array.from({ length: VOICE_LOG_CAP + 30 }, (_, i) => take(i + 1));
  const out = cleanVoiceLog(many);
  assert.equal(out.length, VOICE_LOG_CAP);
  assert.equal(out[0].ts, VOICE_LOG_CAP + 30);
});

test('cleanVoiceLog keeps numbers only in stats: nothing that could carry audio or text', () => {
  const t = take(1, { stats: { ...stats(), blob: 'data:audio/webm;base64,AAAA', note: 'hi', pauses: 'many' } });
  const [c] = cleanVoiceLog([t]);
  assert.ok(!('blob' in c.stats) && !('note' in c.stats));
  assert.equal(c.stats.pauses, null);
  assert.equal(c.stats.rate, 4.5);
});

test('addTake adds one take, caps the log and leaves the rest of the state alone', () => {
  const s = defaultState();
  const s2 = addTake(s, take(10));
  assert.equal(s2.voiceLog.length, 1);
  assert.equal(s.voiceLog.length, 0, 'the old state is not changed');
  assert.deepEqual({ ...s2, voiceLog: [] }, { ...s, voiceLog: [] });
  let x = s;
  for (let i = 0; i < VOICE_LOG_CAP + 5; i++) x = addTake(x, take(i + 1));
  assert.equal(x.voiceLog.length, VOICE_LOG_CAP);
});

test('lastTake finds the latest take of the same kind of exercise; baselineTake the latest baseline read', () => {
  let s = defaultState();
  s = addTake(s, take(1, { partId: 'measure', baseline: true }));
  s = addTake(s, take(2, { lessonId: 'speak.voice.pause', partId: 'read' }));
  s = addTake(s, take(3, { lessonId: 'speak.voice.pause', partId: 'free', kind: 'free' }));
  s = addTake(s, take(4, { partId: 'measure', baseline: true, stats: stats({ pauses: 6 }) }));
  assert.equal(lastTake(s, { kind: 'free' }).ts, 3);
  assert.equal(lastTake(s, { kind: 'read', before: 4 }).ts, 2);
  assert.equal(lastTake(s, { kind: 'shadow' }), null);
  // review: a part compares only with its own earlier take (the same text), never with another part's
  assert.equal(lastTake(s, { kind: 'read', lessonId: 'speak.voice.pause', partId: 'read' }).ts, 2);
  assert.equal(lastTake(s, { kind: 'read', lessonId: 'speak.voice.chunk', partId: 'standup' }), null);
  assert.equal(baselineTake(s).ts, 4);
  assert.equal(baselineTake(defaultState()), null);
});

test('compareTakes: says what moved against his own earlier take and never produces a pass or fail', () => {
  const prev = stats();
  const cur = stats({ pauses: 7, medianPhrase: 4, rate: 4.4, pitchRange: 8, volSpread: 8.5 });
  const c = compareTakes(prev, cur);
  const by = Object.fromEntries(c.map((x) => [x.key, x.change]));
  assert.equal(by.pauses, 'up');
  assert.equal(by.medianPhrase, 'down');
  assert.equal(by.rate, 'same');
  assert.equal(by.pitchRange, 'up');
  assert.equal(by.volSpread, 'same');
  for (const x of c) { assert.ok(['up', 'down', 'same'].includes(x.change)); assert.ok(!('pass' in x) && !('ok' in x)); }
  assert.deepEqual(compareTakes(null, cur), []);
  assert.deepEqual(compareTakes(prev, null), []);
  // a measure that is missing on either side is left out
  assert.ok(!compareTakes(stats({ pitchRange: null }), cur).some((x) => x.key === 'pitchRange'));
});

test('captureTier: full recording and analysis only where the browser can; otherwise say it aloud', () => {
  const ok = { secure: true, getUserMedia: true, MediaRecorder: true, AudioContext: true };
  assert.equal(captureTier(ok), 'full');
  assert.equal(captureTier({ ...ok, secure: false }), 'self');
  assert.equal(captureTier({ ...ok, getUserMedia: false }), 'self');
  assert.equal(captureTier({ ...ok, MediaRecorder: false }), 'self');
  assert.equal(captureTier({ ...ok, AudioContext: false }), 'self');
  assert.equal(captureTier(null), 'self');
  assert.equal(captureTier({}), 'self');
});

test('voiceDone: three seconds of sound, or "I said it out loud"; never a number target', () => {
  assert.equal(voiceDone({ voicedSeconds: 3.2 }, false), true);
  assert.equal(voiceDone({ voicedSeconds: 2.9 }, false), false);
  assert.equal(voiceDone({ voicedSeconds: 0 }, true), true);
  assert.equal(voiceDone(null, false), false);
  assert.equal(voiceDone(null, true), true);
});

test('storage: the voice log is part of the state, loads clean and survives a save', () => {
  assert.deepEqual(defaultState().voiceLog, []);
  const mem = new Map();
  const backend = { getItem: (k) => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, String(v)), removeItem: (k) => mem.delete(k) };
  const s = addTake(defaultState(), take(10));
  save(backend, s);
  const back = load(backend);
  assert.equal(back.voiceLog.length, 1);
  assert.equal(back.voiceLog[0].stats.rate, 4.5);
  backend.setItem(KEY, JSON.stringify({ ...s, voiceLog: 'broken' }));
  assert.deepEqual(load(backend).voiceLog, []);
});

test('sync: two devices merge their takes by time, capped, and the numbers travel (they are small)', () => {
  const a = addTake(defaultState(), take(10));
  const b = addTake(defaultState(), take(20));
  const m = mergeStates(a, syncable(b));
  assert.deepEqual(m.voiceLog.map((t) => t.ts), [20, 10]);
  const again = mergeStates(m, syncable(b));
  assert.equal(again.voiceLog.length, 2);
});

test('sync review: junk from the other side never pushes good takes out of the cap', () => {
  const good = Array.from({ length: 50 }, (_, i) => take(1000 + i));
  const junk = Array.from({ length: VOICE_LOG_CAP }, (_, i) => ({ ts: 1e6 + i, lessonId: 7, stats: 'x' }));
  const m = mergeStates({ ...defaultState(), voiceLog: good }, { ...syncable(defaultState()), voiceLog: junk });
  assert.equal(m.voiceLog.length, 50);
});

test('sync review: two takes on two devices in the same millisecond are both kept', () => {
  const a = addTake(defaultState(), take(10, { partId: 'measure' }));
  const b = addTake(defaultState(), take(10, { lessonId: 'speak.voice.pause', partId: 'read' }));
  assert.equal(mergeStates(a, syncable(b)).voiceLog.length, 2);
  assert.equal(mergeStates(a, syncable(a)).voiceLog.length, 1, 'the same take is one take');
});

test('sync review: merging in any order over three devices loses no take and caps at the newest', () => {
  const dev = (start) => ({ ...defaultState(), voiceLog: cleanVoiceLog(Array.from({ length: 90 }, (_, i) => take(start + i * 3))) });
  const [a, b, c] = [dev(1), dev(2), dev(3)];
  const ab = mergeStates(mergeStates(a, syncable(b)), syncable(c));
  const ca = mergeStates(mergeStates(c, syncable(a)), syncable(b));
  assert.equal(ab.voiceLog.length, VOICE_LOG_CAP);
  assert.deepEqual(ab.voiceLog.map((t) => t.ts), ca.voiceLog.map((t) => t.ts));
  const all = [...a.voiceLog, ...b.voiceLog, ...c.voiceLog].map((t) => t.ts).sort((x, y) => y - x).slice(0, VOICE_LOG_CAP);
  assert.deepEqual(ab.voiceLog.map((t) => t.ts), all);
});

test('cleanVoiceLog review: a time that is not a real moment is dropped; ids are short strings', () => {
  assert.deepEqual(cleanVoiceLog([take(-5), take(0), take(Infinity), take(8.64e15 + 1)]), []);
  const [c] = cleanVoiceLog([take(9, { lessonId: 'x'.repeat(500), kind: 'k'.repeat(50) })]);
  assert.ok(c.lessonId.length <= 80 && c.kind.length <= 12);
});

test('voiceFacts: one line per asked measure, none for a measure that could not be read', () => {
  const a = { pauses: { count: 3, long: 1 }, syllableRate: 4.46, phrases: { count: 4, medianSec: 5.04 }, pitch: { rangeSt: 6.26 }, volume: { spreadDb: 7.1 }, phraseEndDropDb: -3.33, endings: { falling: 2, rising: 1, flat: 1 }, phonation: 0.734 };
  assert.deepEqual(voiceFacts(a, ['pauses', 'pace', 'phrases']), [['pauses', 3, 1], ['pace', 4.5], ['phrases', 4, 5]]);
  assert.deepEqual(voiceFacts(a, ['pitch', 'volume', 'endings', 'phonation']), [['pitch', 6.3], ['volume', 7.1, -3.3], ['endings', 2, 1, 1], ['phonation', 73]]);
  assert.deepEqual(voiceFacts({ ...a, pitch: null, syllableRate: null }, ['pitch', 'pace']), []);
  assert.deepEqual(voiceFacts(null, ['pauses']), []);
});

test('parseVoiceText: pause bars and bold key words become their own pieces', () => {
  assert.deepEqual(parseVoiceText('Good morning. | Three points, and **this is the key** one.'), [
    { type: 'text', text: 'Good morning. ' }, { type: 'bar' }, { type: 'text', text: ' Three points, and ' },
    { type: 'bold', text: 'this is the key' }, { type: 'text', text: ' one.' }]);
  assert.deepEqual(parseVoiceText(''), []);
  assert.deepEqual(parseVoiceText('plain'), [{ type: 'text', text: 'plain' }]);
});
