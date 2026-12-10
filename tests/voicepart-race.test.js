// Review of the voice part (Speaking pilot): the recorder's stop and onstop race, the microphone and the
// blob URLs. With a fake microphone, recorder and decoder: leaving the step mid-take stops every track,
// logs nothing and leaves no URL behind; the cap stops the recorder once; a double tap opens one stream.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { STRINGS } from '../src/i18n.js';
import { defaultState } from '../src/core/storage.js';

installFakeDom();

const SR = 16000;
// 5 s: 200 Hz tone bursts of 1.2 s with 0.4 s silence between, plenty of voiced sound.
function speechLike() {
  const x = new Float32Array(SR * 5);
  for (let i = 0; i < x.length; i++) { const t = i / SR; x[i] = (t % 1.6) < 1.2 ? 0.3 * Math.sin(2 * Math.PI * 200 * t) : 0.0005 * Math.sin(i); }
  return x;
}

const env = { streams: 0, tracksStopped: 0, tracks: 0, recorders: [], ctxOpen: 0, urls: new Set(), created: 0, decodeFails: false, gumDelay: 0 };
function reset() { Object.assign(env, { streams: 0, tracksStopped: 0, tracks: 0, recorders: [], ctxOpen: 0, urls: new Set(), created: 0, decodeFails: false, gumDelay: 0 }); }

class FakeRecorder {
  constructor(stream) { this.stream = stream; this.state = 'inactive'; this.mimeType = 'audio/webm'; this.stops = 0; env.recorders.push(this); }
  start() { this.state = 'recording'; }
  stop() {
    if (this.state === 'inactive') { const e = new Error('InvalidStateError'); e.name = 'InvalidStateError'; throw e; }
    this.state = 'inactive'; this.stops++;
    setTimeout(() => { this.ondataavailable && this.ondataavailable({ data: new Blob([new Uint8Array(64)]) }); this.onstop && this.onstop(); }, 5);
  }
}
class FakeCtx {
  constructor() { env.ctxOpen++; }
  async decodeAudioData() { if (env.decodeFails) throw new Error('decode'); const d = speechLike(); return { sampleRate: SR, getChannelData: () => d }; }
  close() { env.ctxOpen--; return Promise.resolve(); }
}
Object.assign(globalThis.window, { isSecureContext: true, MediaRecorder: FakeRecorder, AudioContext: FakeCtx });
globalThis.MediaRecorder = FakeRecorder;
Object.defineProperty(globalThis.navigator, 'mediaDevices', { configurable: true, value: {
  getUserMedia: async () => {
    if (env.gumDelay) await new Promise((r) => setTimeout(r, env.gumDelay));
    env.streams++; env.tracks++;
    const track = { stop() { env.tracksStopped++; } };
    return { getTracks: () => [track] };
  },
} });
URL.createObjectURL = () => { env.created++; const u = `blob:fake/${env.created}`; env.urls.add(u); return u; };
URL.revokeObjectURL = (u) => { env.urls.delete(u); };

const { voicePart } = await import('../src/ui/voicepart.js');
const t = (k, ...a) => (typeof STRINGS.nl[k] === 'function' ? STRINGS.nl[k](...a) : STRINGS.nl[k]);
const part = (seconds = 60) => ({ id: 'read', voice: { kind: 'read', text: 'Goedemorgen. | Drie punten.', seconds, measure: ['pauses', 'pace'], check: ['pauseAtMarks'], compare: 'previous' } });
const mkApp = () => ({ t, lang: 'nl', state: defaultState(), setState(s) { this.state = s; } });
const btn = (el, label) => el.querySelectorAll('button').find((b) => b.textContent.includes(label));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

test('a whole take: picture, one logged take, a URL that "Record again" and leaving both revoke, mic off', async () => {
  reset();
  const app = mkApp();
  const vp = voicePart(app, { lessonId: 'speak.voice.pause', part: part() });
  btn(vp.el, t('voiceRecord')).click();
  await wait(5);
  btn(vp.el, t('voiceStop')).click();
  await wait(60);
  assert.equal(app.state.voiceLog.length, 1);
  assert.equal(env.tracksStopped, env.tracks, 'the microphone is off after the take');
  assert.equal(env.ctxOpen, 0, 'the decoder is closed');
  assert.equal(env.urls.size, 1, 'one URL for listening back');
  btn(vp.el, t('voiceAgain')).click();
  assert.equal(env.urls.size, 0);
  vp.cleanup();
  assert.equal(env.urls.size, 0);
});

test('leaving the step mid-take: every track stops, nothing is logged or drawn, no URL is left behind', async () => {
  reset();
  const app = mkApp();
  const changes = [];
  const vp = voicePart(app, { lessonId: 'speak.voice.pause', part: part(), onChange: (ok) => changes.push(ok) });
  btn(vp.el, t('voiceRecord')).click();
  await wait(5);
  vp.cleanup();
  await wait(60);
  assert.equal(env.tracksStopped, env.tracks);
  assert.equal(app.state.voiceLog.length, 0, 'a take he walked away from is not logged');
  assert.equal(env.urls.size, 0, 'no blob URL created after leaving');
  assert.deepEqual(changes, [], 'no change reported after leaving');
});

test('leaving while the microphone is still being asked for: the stream that arrives late is closed at once', async () => {
  reset();
  env.gumDelay = 20;
  const app = mkApp();
  const vp = voicePart(app, { lessonId: 'speak.voice.pause', part: part() });
  btn(vp.el, t('voiceRecord')).click();
  vp.cleanup();
  await wait(60);
  assert.equal(env.streams, 1);
  assert.equal(env.tracksStopped, 1);
  assert.equal(env.recorders.length, 0, 'no recorder starts after leaving');
});

test('the cap stops the recorder once, and a second Stop tap does not throw', async () => {
  reset();
  const app = mkApp();
  const vp = voicePart(app, { lessonId: 'speak.voice.pause', part: part(0.2) });
  btn(vp.el, t('voiceRecord')).click();
  await wait(5);
  await wait(700); // several timer ticks past the cap
  assert.equal(env.recorders[0].stops, 1);
  assert.equal(app.state.voiceLog.length, 1);
  vp.cleanup();
  reset();
  const vp2 = voicePart(mkApp(), { lessonId: 'speak.voice.pause', part: part() });
  btn(vp2.el, t('voiceRecord')).click();
  await wait(5);
  const stop = btn(vp2.el, t('voiceStop'));
  stop.click();
  stop.click();
  await wait(40);
  assert.equal(env.recorders[0].stops, 1);
  vp2.cleanup();
});

test('a double tap on Record opens one stream', async () => {
  reset();
  env.gumDelay = 10;
  const vp = voicePart(mkApp(), { lessonId: 'speak.voice.pause', part: part() });
  const rec = btn(vp.el, t('voiceRecord'));
  rec.click();
  rec.click();
  await wait(40);
  assert.equal(env.streams, 1);
  vp.cleanup();
  await wait(30);
  assert.equal(env.tracksStopped, env.tracks);
});

test('a take the phone cannot decode: the decoder is closed and the part falls back to saying it aloud', async () => {
  reset();
  env.decodeFails = true;
  const app = mkApp();
  const vp = voicePart(app, { lessonId: 'speak.voice.pause', part: part() });
  btn(vp.el, t('voiceRecord')).click();
  await wait(5);
  btn(vp.el, t('voiceStop')).click();
  await wait(40);
  assert.equal(env.ctxOpen, 0);
  assert.ok(btn(vp.el, t('voiceSaidIt')), 'the fallback button shows');
  assert.equal(env.tracksStopped, env.tracks);
  vp.cleanup();
});
