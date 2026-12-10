// Speaking pilot, step 3: voicestats.js is pure and runs on a recorded take on the device. These
// tests build the signals themselves (tones, glides, silences, noise), so every measure is checked
// against something whose answer is known.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { analyseTake, summarise, MIN_SECONDS } from '../src/core/voicestats.js';

const SR = 44100;
const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg || ''} ${a} is not within ${tol} of ${b}`);

// Deterministic noise: a small LCG, so a failure repeats.
function rng(seed = 7) { let s = seed; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296 - 0.5; }; }

// A segment is a Float32Array. tone: constant frequency; glide: constant semitone rate from f0 to f1;
// gap: silence; fade: tone whose level falls by `db` dB over its length.
const n = (sec) => Math.round(sec * SR);
function tone(sec, f = 200, amp = 0.3) {
  const out = new Float32Array(n(sec));
  for (let i = 0; i < out.length; i++) out[i] = amp * Math.sin(2 * Math.PI * f * i / SR);
  return out;
}
function glide(sec, f0, f1, amp = 0.3) {
  const out = new Float32Array(n(sec));
  let ph = 0;
  for (let i = 0; i < out.length; i++) {
    const f = f0 * Math.pow(f1 / f0, i / out.length);
    ph += 2 * Math.PI * f / SR;
    out[i] = amp * Math.sin(ph);
  }
  return out;
}
const gap = (sec) => new Float32Array(n(sec));
function fade(sec, db, f = 200, amp = 0.3) {
  const out = tone(sec, f, amp);
  for (let i = 0; i < out.length; i++) out[i] *= Math.pow(10, -db * (i / out.length) / 20);
  return out;
}
function cat(...parts) {
  const out = new Float32Array(parts.reduce((a, p) => a + p.length, 0));
  let o = 0;
  for (const p of parts) { out.set(p, o); o += p.length; }
  return out;
}
const noise = (sec, rms, seed) => { const r = rng(seed); const o = new Float32Array(n(sec)); for (let i = 0; i < o.length; i++) o[i] = (r() * Math.sqrt(12)) * rms; return o; };
const mix = (a, b) => { const o = new Float32Array(a.length); for (let i = 0; i < a.length; i++) o[i] = a[i] + b[i]; return o; };
const scale = (a, k) => a.map((x) => x * k);

test('too short or empty input gives null, never a number', () => {
  assert.equal(analyseTake(null, SR), null);
  assert.equal(analyseTake(new Float32Array(0), SR), null);
  assert.equal(analyseTake(tone(0.3), SR), null);
  assert.equal(analyseTake(tone(2), 0), null);
  assert.ok(MIN_SECONDS >= 1);
});

test('pitch: a 200 Hz sine reads 200 Hz within 2 Hz, with almost no range', () => {
  const r = analyseTake(tone(3, 200), SR);
  near(r.pitch.medianHz, 200, 2, 'median');
  assert.ok(r.pitch.rangeSt < 0.5, `range ${r.pitch.rangeSt}`);
});

test('pitch: a glide from 150 to 300 Hz spans 12 semitones (10 to 90 percent range about 9.6)', () => {
  const r = analyseTake(glide(4, 150, 300), SR);
  near(r.pitch.spanSt, 12, 0.9, 'span');
  near(r.pitch.rangeSt, 9.6, 0.7, 'range');
  near(r.pitch.medianHz, 212, 8, 'median is the geometric middle');
});

test('pauses: tone, silence, tone counts one pause; a gap under 250 ms is not a pause', () => {
  const one = analyseTake(cat(tone(1.2), gap(0.6), tone(1.2)), SR);
  assert.equal(one.pauses.count, 1);
  assert.equal(one.pauses.long, 0);
  assert.equal(one.phrases.count, 2);
  assert.equal(one.segments.length, 2);
  near(one.segments[0][1], 1.2, 0.05);
  near(one.segments[1][0], 1.8, 0.05);
  near(one.pauses.meanSec, 0.6, 0.12);
  const none = analyseTake(cat(tone(1.2), gap(0.18), tone(1.2)), SR);
  assert.equal(none.pauses.count, 0);
  assert.equal(none.phrases.count, 1);
});

test('pauses: a silence of a second or more is a deliberate (long) pause; the edges do not count', () => {
  const r = analyseTake(cat(gap(0.8), tone(1.5), gap(1.3), tone(1.5), gap(0.8)), SR);
  assert.equal(r.pauses.count, 1);
  assert.equal(r.pauses.long, 1);
  assert.equal(r.phrases.count, 2);
  near(r.phrases.medianSec, 1.5, 0.2);
});

test('phonation time: the share of the take that holds sound', () => {
  const r = analyseTake(cat(tone(2), gap(2)), SR);
  near(r.phonation, 0.5, 0.08);
  near(r.voicedSeconds, 2, 0.25);
  near(r.seconds, 4, 0.01);
});

test('syllable rate: bursts four times a second read four per second', () => {
  const burst = cat(tone(0.1), gap(0.15));
  const parts = []; for (let i = 0; i < 12; i++) parts.push(burst);
  const r = analyseTake(cat(...parts), SR);
  near(r.syllableRate, 4, 0.5);
  // the same bursts at six a second are faster
  const quick = cat(tone(0.07), gap(0.0967));
  const q = []; for (let i = 0; i < 18; i++) q.push(quick);
  const r6 = analyseTake(cat(...q), SR);
  assert.ok(r6.syllableRate > r.syllableRate + 1, `${r6.syllableRate} vs ${r.syllableRate}`);
});

test('sentence endings: falling, rising and flat are told apart', () => {
  const phrase = (end) => cat(tone(0.8, 220), end);
  const take = cat(phrase(glide(0.3, 220, 160)), gap(0.5), phrase(glide(0.3, 220, 300)), gap(0.5), phrase(tone(0.3, 220)));
  const r = analyseTake(take, SR);
  assert.equal(r.phrases.count, 3);
  assert.deepEqual([r.endings.falling, r.endings.rising, r.endings.flat], [1, 1, 1]);
});

test('trailing off: a tone that fades drops at the end of its phrase, a steady one does not', () => {
  const fading = analyseTake(fade(3, 30), SR);
  const steady = analyseTake(tone(3), SR);
  assert.ok(fading.phraseEndDropDb < -4, `fading ${fading.phraseEndDropDb}`);
  assert.ok(steady.phraseEndDropDb > -1.5, `steady ${steady.phraseEndDropDb}`);
});

test('volume is relative: the same take at half the level gives the same spread and drop', () => {
  const base = cat(tone(1, 200, 0.3), gap(0.5), tone(1, 200, 0.1), gap(0.5), fade(1, 12));
  const a = analyseTake(base, SR);
  const b = analyseTake(scale(base, 0.5), SR);
  near(a.volume.spreadDb, b.volume.spreadDb, 0.6);
  near(a.phraseEndDropDb, b.phraseEndDropDb, 0.6);
  assert.equal(a.phrases.count, b.phrases.count);
  assert.ok(a.volume.spreadDb > 3, 'two levels show as a spread');
});

test('noise: a tone with noise at 20 dB signal to noise still reads 200 Hz', () => {
  const sig = tone(3, 200, 0.3);
  const rmsSig = 0.3 / Math.SQRT2;
  const r = analyseTake(mix(sig, noise(3, rmsSig / 10, 3)), SR);
  near(r.pitch.medianHz, 200, 3);
  assert.equal(r.phrases.count, 1);
});

test('unvoiced noise gives no pitch and no phrases', () => {
  const r = analyseTake(noise(3, 0.1, 5), SR);
  assert.equal(r.pitch, null);
  assert.equal(r.phrases.count, 0);
  assert.equal(r.phonation, 0);
  assert.equal(r.syllableRate, null);
});

test('silence is a take with no sound, not an error', () => {
  const r = analyseTake(gap(3), SR);
  assert.equal(r.phonation, 0);
  assert.equal(r.phrases.count, 0);
  assert.equal(r.pitch, null);
});

test('a lower sample rate (16 kHz) gives the same answers', () => {
  const sr = 16000;
  const s = new Float32Array(sr * 3);
  for (let i = 0; i < s.length; i++) s[i] = 0.3 * Math.sin(2 * Math.PI * 180 * i / sr);
  near(analyseTake(s, sr).pitch.medianHz, 180, 2);
});

test('summarise keeps only small numbers (no samples) and rounds them', () => {
  const r = analyseTake(cat(tone(1.2), gap(0.6), tone(1.2)), SR);
  const s = summarise(r);
  assert.ok(JSON.stringify(s).length < 600);
  assert.equal(summarise(null), null);
  for (const v of Object.values(s)) assert.ok(typeof v === 'number' || v === null, JSON.stringify(v));
  assert.equal(s.pauses, 1);
});

// ---- review: the cases of the design's test plan (4.4) that were not covered yet ----
test('review: 100 Hz and 300 Hz sines read their own pitch (no octave jump)', () => {
  near(analyseTake(tone(2, 100), SR).pitch.medianHz, 100, 2, '100 Hz');
  near(analyseTake(tone(2, 300), SR).pitch.medianHz, 300, 3, '300 Hz');
});

test('review: tone, 600 ms, tone, 1.2 s, tone gives two pauses, one deliberate, and three phrases of the right length', () => {
  const r = analyseTake(cat(gap(0.3), tone(1), gap(0.6), tone(1.5), gap(1.2), tone(2), gap(0.3)), SR);
  assert.equal(r.pauses.count, 2);
  assert.equal(r.pauses.long, 1);
  assert.equal(r.phrases.count, 3);
  const lens = r.segments.map(([a, b]) => b - a);
  near(lens[0], 1, 0.1, 'first'); near(lens[1], 1.5, 0.1, 'second'); near(lens[2], 2, 0.1, 'third');
});

test('review: with noise at 20 dB SNR, pauses and syllable rate still read, with wider margins', () => {
  const s = cat(gap(0.3), tone(1), gap(0.6), tone(1.5), gap(1.2), tone(2), gap(0.3));
  const r = analyseTake(mix(s, noise(s.length / SR, 0.3 / Math.SQRT2 / 10, 3)), SR);
  assert.equal(r.pauses.count, 2);
  assert.equal(r.phrases.count, 3);
  const burst = cat(tone(0.1), gap(0.15));
  const parts = []; for (let i = 0; i < 12; i++) parts.push(burst);
  const b = cat(...parts);
  near(analyseTake(mix(b, noise(b.length / SR, 0.3 / Math.SQRT2 / 10, 5)), SR).syllableRate, 4, 0.8);
});
