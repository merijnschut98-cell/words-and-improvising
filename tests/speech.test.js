import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sessionText, joinText, onDeviceStatus, voiceRecognitionAllowed, speechTag } from '../src/core/speech.js';

const r = (transcript, isFinal) => Object.assign([{ transcript }], { isFinal });

test('finals are joined, interims kept separate', () => {
  const out = sessionText([r('hello there', true), r(' my friend', true), r('how are', false)]);
  assert.equal(out.final, 'hello there my friend');
  assert.equal(out.interim, 'how are');
});

test('android cumulative finals are not duplicated', () => {
  const out = sessionText([r('I think', true), r('I think that lean', true), r('I think that lean is great', true)]);
  assert.equal(out.final, 'I think that lean is great');
});

test('interim only leaves final empty', () => {
  assert.deepEqual(sessionText([r('maybe', false)]), { final: '', interim: 'maybe' });
});

test('joinText trims and single-spaces', () => {
  assert.equal(joinText('  a ', '', ' b  c'), 'a b c');
});

test('short final followed by a word with the same prefix is kept', () => {
  assert.equal(sessionText([r('so', true), r('something else', true)]).final, 'so something else');
  assert.equal(sessionText([r('I', true), r('Indeed it works', true)]).final, 'I Indeed it works');
});

test('cumulative final equal to previous is not duplicated', () => {
  assert.equal(sessionText([r('yes and', true), r('yes and', true)]).final, 'yes and');
});

import { isFatalSpeechError } from '../src/core/speech.js';

test('fatal speech errors stop restarts', () => {
  for (const c of ['not-allowed', 'service-not-allowed', 'network', 'audio-capture', 'language-not-supported']) assert.ok(isFatalSpeechError(c), c);
  for (const c of ['no-speech', 'aborted']) assert.ok(!isFatalSpeechError(c), c);
});

// v189: the recogniser can listen to a MediaStreamTrack the page already holds.
function fakeRecognition({ track = true } = {}) {
  const made = [];
  class Rec {
    constructor() { made.push(this); this.starts = []; }
    start(t) {
      if (track && t !== undefined && t.readyState !== 'live') { const e = new Error('ended'); e.name = 'InvalidStateError'; throw e; }
      this.starts.push(t);
    }
    stop() { setTimeout(() => this.onend && this.onend(), 0); }
    abort() { this.aborted = true; }
  }
  return { Rec, made };
}
const liveTrack = () => ({ kind: 'audio', readyState: 'live', clone() { return { kind: 'audio', readyState: 'live', stop() { this.readyState = 'ended'; } }; } });

test('createRecognizer feeds the same track to every restart', async () => {
  const { Rec, made } = fakeRecognition();
  globalThis.window = { SpeechRecognition: Rec };
  const { createRecognizer } = await import(`../src/core/speech.js?track=${Math.random()}`);
  const track = liveTrack();
  const rec = createRecognizer({ lang: 'nl', onText() {}, track });
  assert.equal(rec.start(), true);
  made[0].onend(); // Android ends the session on silence
  assert.equal(made.length, 2);
  assert.equal(made[0].starts[0], track);
  assert.equal(made[1].starts[0], track);
  assert.equal(rec.trackInUse(), true);
  delete globalThis.window;
});

test('createRecognizer falls back to the plain mic when start(track) throws', async () => {
  const plain = [];
  class Old { start(t) { if (t) throw new TypeError('no overload'); plain.push(this); } stop() {} }
  globalThis.window = { SpeechRecognition: Old };
  const { createRecognizer } = await import(`../src/core/speech.js?old=${Math.random()}`);
  const rec = createRecognizer({ lang: 'nl', onText() {}, track: liveTrack() });
  assert.equal(rec.start(), true);
  assert.equal(plain.length, 1);
  assert.equal(rec.trackInUse(), false);
  delete globalThis.window;
});

test('probeTrackInput: an ended clone throws InvalidStateError where track input works', async () => {
  const { Rec, made } = fakeRecognition();
  globalThis.window = { SpeechRecognition: Rec };
  const { probeTrackInput } = await import(`../src/core/speech.js?probe=${Math.random()}`);
  assert.equal(probeTrackInput(liveTrack()), true);
  assert.equal(made[0].starts.length, 0); // nothing started
  delete globalThis.window;
});

test('probeTrackInput: an engine that ignores the argument starts on the mic, so it is aborted and the answer is no', async () => {
  const { Rec, made } = fakeRecognition({ track: false });
  globalThis.window = { SpeechRecognition: Rec };
  const { probeTrackInput } = await import(`../src/core/speech.js?ignore=${Math.random()}`);
  assert.equal(probeTrackInput(liveTrack()), false);
  assert.equal(made[0].aborted, true);
  assert.equal(probeTrackInput(null), false);
  assert.equal(probeTrackInput({ kind: 'audio' }), false); // no clone(): cannot test
  delete globalThis.window;
});

test('on-device recognition: only a browser that says "available" for the language counts as on the phone', async () => {
  const withAvail = (answer) => ({ available: async (o) => { assert.deepEqual(o, { langs: ['nl-NL'], processLocally: true }); return answer; } });
  assert.equal(await onDeviceStatus('nl', withAvail('available')), 'available');
  assert.equal(await onDeviceStatus('nl', withAvail('downloadable')), 'downloadable');
  assert.equal(await onDeviceStatus('nl', withAvail('downloading')), 'downloadable');
  assert.equal(await onDeviceStatus('nl', withAvail('unavailable')), 'unavailable');
  assert.equal(await onDeviceStatus('nl', { available: async () => { throw new Error('x'); } }), 'unknown');
  // an engine with the switch but no way to ask is not confirmed
  function Old() {}
  Old.prototype.processLocally = false;
  assert.equal(await onDeviceStatus('en', Old), 'unknown');
  assert.equal(await onDeviceStatus('en', function Plain() {}), 'unavailable');
  assert.equal(await onDeviceStatus('en', undefined), 'unavailable');
  assert.equal(speechTag('en'), 'en-US');
});

test('voice lessons use recognition only when on-device recognition is confirmed', () => {
  for (const s of ['downloadable', 'unavailable', 'unknown', undefined]) assert.equal(voiceRecognitionAllowed(s), false);
  assert.equal(voiceRecognitionAllowed('available'), true);
});

// Review (Speaking pilot): asking the browser about on-device recognition must never crash or stall a start.
// It is asked lazily (a round, a conversation, the situation finder or Settings), at most once at a time per
// language, with a timeout, and never in an automated browser.
test('refreshOnDevice: a browser that never answers gives "unknown" after the timeout, never a hang', async () => {
  const { refreshOnDevice } = await import('../src/core/speech.js');
  const hang = { available: () => new Promise(() => {}) };
  const t0 = Date.now();
  assert.equal(await refreshOnDevice('nl', { Ctor: hang, nav: {}, timeoutMs: 30, fresh: true }), 'unknown');
  assert.ok(Date.now() - t0 < 1000);
});

test('refreshOnDevice: a throw (even a synchronous one) gives "unknown"; an automated browser is never asked', async () => {
  const { refreshOnDevice, onDeviceKnown } = await import('../src/core/speech.js');
  const boom = { available: () => { throw new Error('crash'); } };
  assert.equal(await refreshOnDevice('en', { Ctor: boom, nav: {}, fresh: true }), 'unknown');
  let asked = 0;
  const counted = { available: async () => { asked++; return 'available'; } };
  assert.equal(await refreshOnDevice('en', { Ctor: counted, nav: { webdriver: true }, fresh: true }), 'unknown');
  assert.equal(asked, 0);
  assert.equal(await refreshOnDevice('en', { Ctor: counted, nav: {}, fresh: true }), 'available');
  assert.equal(onDeviceKnown('en'), 'available');
});

test('refreshOnDevice: calls at the same time ask the browser once; a settled answer is kept', async () => {
  const { refreshOnDevice } = await import('../src/core/speech.js');
  let asked = 0;
  const slow = { available: () => { asked++; return new Promise((r) => setTimeout(() => r('unavailable'), 20)); } };
  const [a, b] = await Promise.all([refreshOnDevice('nl', { Ctor: slow, nav: {}, fresh: true }), refreshOnDevice('nl', { Ctor: slow, nav: {} })]);
  assert.deepEqual([a, b], ['unavailable', 'unavailable']);
  assert.equal(await refreshOnDevice('nl', { Ctor: slow, nav: {} }), 'unavailable');
  assert.equal(asked, 1, 'a settled "unavailable" is not asked again');
});

test('the app does not ask about on-device recognition at boot; a round and Settings ask lazily', async () => {
  const fs = await import('node:fs');
  const app = fs.readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
  assert.ok(!/^refreshOnDevice\(/m.test(app), 'no top-level call in app.js');
  for (const f of ['round.js', 'settings.js']) assert.match(fs.readFileSync(new URL(`../src/ui/${f}`, import.meta.url), 'utf8'), /refreshOnDevice\(/, f);
});
