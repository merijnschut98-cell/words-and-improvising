// On-device analysis of one recorded take (Speaking pilot). Pure: samples in, numbers out. No audio is
// kept, sent or decoded here; the caller hands over mono samples and the sample rate, and keeps only
// summarise(result) (a few small numbers) in the voice log.
//
// Everything is relative to the take itself (quietest tenth = its own noise floor, the median level
// = its own loudness), so a quiet room, a far microphone or a different phone give comparable shapes.
// Measures: pauses (silence of 250 ms or more between phrases; 1 s or more is a long, deliberate
// one), phrase length, phonation time, relative volume spread, trailing off at phrase ends, pitch
// median and range (YIN, 70 to 500 Hz), how sentences end (falling, rising, flat) and syllable rate
// (peaks in the energy envelope per second of speaking, pauses left out).

export const MIN_SECONDS = 1;
const HOP_S = 0.01;
const WIN_S = 0.02;
const PAUSE_FRAMES = 25; // 250 ms
const LONG_PAUSE_FRAMES = 100; // 1 s
const MIN_PHRASE_FRAMES = 15; // 150 ms
const END_FRAMES = 30; // the last 300 ms of a phrase
const F_MIN = 70;
const F_MAX = 500;
const YIN_THRESHOLD = 0.15;

const st = (hz) => 12 * Math.log2(hz);
function percentile(arr, p) {
  if (!arr.length) return null;
  const s = Float64Array.from(arr).sort();
  const i = (s.length - 1) * p;
  const lo = Math.floor(i);
  return s[lo] + (s[Math.min(s.length - 1, lo + 1)] - s[lo]) * (i - lo);
}
const mean = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : null);

// YIN on a decimated signal x from index `at`; the fundamental in Hz, or null when there is no clear one.
function yin(x, at, sr, W) {
  const tauMax = Math.floor(sr / F_MIN);
  const tauMin = Math.max(2, Math.floor(sr / F_MAX));
  if (at + W + tauMax >= x.length) return null;
  const d = new Float64Array(tauMax + 1);
  for (let tau = 1; tau <= tauMax; tau++) {
    let sum = 0;
    for (let j = 0; j < W; j++) { const v = x[at + j] - x[at + j + tau]; sum += v * v; }
    d[tau] = sum;
  }
  let run = 0;
  for (let tau = 1; tau <= tauMax; tau++) { run += d[tau]; d[tau] = run === 0 ? 1 : (d[tau] * tau) / run; }
  let pick = -1;
  for (let tau = tauMin; tau < tauMax; tau++) {
    if (d[tau] < YIN_THRESHOLD) {
      while (tau + 1 < tauMax && d[tau + 1] < d[tau]) tau++;
      pick = tau;
      break;
    }
  }
  if (pick < 0) return null;
  let t = pick;
  if (pick > 1 && pick < tauMax) { // parabolic refinement
    const a = d[pick - 1]; const b = d[pick]; const c = d[pick + 1];
    const den = a - 2 * b + c;
    if (den > 1e-12) t = pick + (a - c) / (2 * den);
  }
  const f = sr / t;
  return f >= F_MIN && f <= F_MAX ? f : null;
}

const NO_SOUND = (seconds) => ({
  seconds, voicedSeconds: 0, phonation: 0,
  pauses: { count: 0, long: 0, meanSec: null },
  phrases: { count: 0, medianSec: null },
  segments: [], pitch: null, endings: { falling: 0, rising: 0, flat: 0 },
  volume: null, phraseEndDropDb: null, syllableRate: null,
});

// The analysis of one take; null when the take is too short (or not there) to say anything.
export function analyseTake(samples, sampleRate) {
  if (!samples || !samples.length || !(sampleRate > 0)) return null;
  const seconds = samples.length / sampleRate;
  if (seconds < MIN_SECONDS) return null;

  // Energy per 20 ms window, every 10 ms.
  const hop = Math.round(sampleRate * HOP_S);
  const win = Math.round(sampleRate * WIN_S);
  const nF = Math.floor((samples.length - win) / hop) + 1;
  if (nF < 20) return null;
  const rms = new Float64Array(nF);
  const db = new Float64Array(nF);
  for (let f = 0; f < nF; f++) {
    let sum = 0;
    const o = f * hop;
    for (let i = 0; i < win; i++) { const v = samples[o + i]; sum += v * v; }
    rms[f] = Math.sqrt(sum / win);
    db[f] = 20 * Math.log10(rms[f] + 1e-7);
  }
  const floor = percentile(db, 0.1);
  const peak = percentile(db, 0.95);
  const range = peak - floor;

  // Pitch every second frame, on frames that carry enough energy to be worth asking.
  const d = Math.max(1, Math.round(sampleRate / 12000));
  const sr2 = sampleRate / d;
  const dec = new Float32Array(Math.floor(samples.length / d));
  for (let i = 0; i < dec.length; i++) { let s = 0; for (let k = 0; k < d; k++) s += samples[i * d + k]; dec[i] = s / d; }
  const W = Math.round(sr2 * 0.03);
  const pitch = new Float64Array(nF).fill(NaN);
  let asked = 0;
  let periodic = 0;
  if (peak > -60) {
    for (let f = 0; f < nF; f += 2) {
      if (db[f] < peak - 40) continue;
      asked++;
      const hz = yin(dec, Math.round((f * hop) / d), sr2, W);
      if (hz) { pitch[f] = hz; periodic++; }
    }
  }

  // Which frames carry sound. A take with a clear dynamic range is cut at a level between its floor and
  // its peak; a flat one (a steady tone, or steady noise) counts as sound only when it is periodic.
  let sound;
  if (range >= 12 && peak > -60) {
    const thr = Math.max(floor + 0.4 * range, peak - 35);
    sound = Array.from(db, (v) => v > thr);
  } else if (asked && periodic / asked >= 0.2) {
    sound = new Array(nF).fill(true);
  } else {
    return NO_SOUND(seconds);
  }

  // Runs of sound; a gap shorter than 250 ms belongs to the phrase, and a blip under 150 ms is no phrase.
  const runs = [];
  for (let f = 0; f < nF; f++) {
    if (!sound[f]) continue;
    const last = runs[runs.length - 1];
    if (last && f - last.b - 1 < PAUSE_FRAMES) last.b = f; else runs.push({ a: f, b: f });
  }
  const phrases = runs.filter((r) => r.b - r.a + 1 >= MIN_PHRASE_FRAMES);
  if (!phrases.length) return NO_SOUND(seconds);

  const inPhrase = new Uint8Array(nF);
  for (const p of phrases) for (let f = p.a; f <= p.b; f++) inPhrase[f] = 1;
  const voicedFrames = phrases.reduce((n, p) => { let c = 0; for (let f = p.a; f <= p.b; f++) if (sound[f]) c++; return n + c; }, 0);
  const voicedSeconds = voicedFrames * HOP_S;

  const gaps = [];
  for (let i = 1; i < phrases.length; i++) gaps.push(phrases[i].a - phrases[i - 1].b - 1);
  const phraseSec = phrases.map((p) => (p.b - p.a + 1) * HOP_S + HOP_S);

  // Pitch
  const pitched = [];
  for (let f = 0; f < nF; f++) if (inPhrase[f] && !Number.isNaN(pitch[f])) pitched.push(pitch[f]);
  let pitchOut = null;
  if (pitched.length >= 15) {
    const med = percentile(pitched, 0.5);
    pitchOut = {
      medianHz: med,
      rangeSt: st(percentile(pitched, 0.9)) - st(percentile(pitched, 0.1)),
      spanSt: st(percentile(pitched, 0.98)) - st(percentile(pitched, 0.02)),
    };
  }

  // How each phrase ends: the pitch slope over its last 300 ms.
  const endings = { falling: 0, rising: 0, flat: 0 };
  for (const p of phrases) {
    const pts = [];
    for (let f = Math.max(p.a, p.b - END_FRAMES + 1); f <= p.b; f++) if (!Number.isNaN(pitch[f])) pts.push([f * HOP_S, st(pitch[f])]);
    if (pts.length < 5) continue;
    const mx = mean(pts.map((q) => q[0]));
    const my = mean(pts.map((q) => q[1]));
    let num = 0; let den = 0;
    for (const [x, y] of pts) { num += (x - mx) * (y - my); den += (x - mx) ** 2; }
    const change = den > 0 ? (num / den) * 0.3 : 0;
    if (change < -1.5) endings.falling++; else if (change > 1.5) endings.rising++; else endings.flat++;
  }

  // Volume relative to the take: the spread of the sound frames and the drop at phrase ends.
  const levels = [];
  for (let f = 0; f < nF; f++) if (inPhrase[f] && sound[f]) levels.push(db[f]);
  const drops = [];
  for (const p of phrases) {
    const all = []; const end = [];
    for (let f = p.a; f <= p.b; f++) { if (!sound[f]) continue; all.push(db[f]); if (f > p.b - END_FRAMES) end.push(db[f]); }
    if (all.length >= 30 && end.length) drops.push(mean(end) - percentile(all, 0.5));
  }

  // Syllable rate: peaks in the smoothed envelope, per second of speaking (pauses left out).
  const env = new Float64Array(nF);
  for (let f = 1; f < nF - 1; f++) env[f] = (rms[f - 1] + rms[f] + rms[f + 1]) / 3;
  const envHigh = percentile(Array.from(env).filter((_, f) => inPhrase[f]), 0.95);
  const accepted = [];
  for (const p of phrases) {
    for (let f = Math.max(p.a, 6); f <= Math.min(p.b, nF - 7); f++) {
      let top = env[f] >= 0.25 * envHigh;
      for (let j = 1; top && j <= 5; j++) if (!(env[f] > env[f - j] && env[f] >= env[f + j])) top = false;
      if (!top) continue;
      const last = accepted[accepted.length - 1];
      if (last !== undefined && f - last < 60) {
        let valley = Infinity;
        for (let j = last; j <= f; j++) valley = Math.min(valley, env[j]);
        if (valley > 0.7 * Math.min(env[last], env[f])) { if (env[f] > env[last]) accepted[accepted.length - 1] = f; continue; }
      }
      accepted.push(f);
    }
  }
  const speakingSec = phraseSec.reduce((a, b) => a + b, 0);

  return {
    seconds,
    voicedSeconds,
    phonation: voicedSeconds / seconds,
    pauses: {
      count: gaps.length,
      long: gaps.filter((g) => g >= LONG_PAUSE_FRAMES).length,
      meanSec: gaps.length ? (mean(gaps) + 1) * HOP_S : null,
    },
    phrases: { count: phrases.length, medianSec: percentile(phraseSec, 0.5) },
    // where the phrases are, in seconds from the start: the picture draws them, the log does not keep them
    segments: phrases.map((p) => [Math.round(p.a * HOP_S * 100) / 100, Math.round((p.b + 1) * HOP_S * 100) / 100]),
    pitch: pitchOut,
    endings,
    volume: levels.length ? { spreadDb: percentile(levels, 0.9) - percentile(levels, 0.1) } : null,
    phraseEndDropDb: drops.length ? mean(drops) : null,
    syllableRate: speakingSec > 0.5 ? accepted.length / speakingSec : null,
  };
}

const r1 = (v) => (typeof v === 'number' && Number.isFinite(v) ? Math.round(v * 10) / 10 : null);

// The small record that goes in the voice log: flat, rounded numbers, nothing that could be played back.
export function summarise(a) {
  if (!a) return null;
  return {
    seconds: r1(a.seconds),
    voiced: r1(a.voicedSeconds),
    phonation: typeof a.phonation === 'number' ? Math.round(a.phonation * 100) / 100 : null,
    pauses: a.pauses.count,
    longPauses: a.pauses.long,
    meanPause: r1(a.pauses.meanSec),
    phrases: a.phrases.count,
    medianPhrase: r1(a.phrases.medianSec),
    rate: r1(a.syllableRate),
    pitchHz: a.pitch ? Math.round(a.pitch.medianHz) : null,
    pitchRange: a.pitch ? r1(a.pitch.rangeSt) : null,
    falling: a.endings.falling,
    rising: a.endings.rising,
    volSpread: a.volume ? r1(a.volume.spreadDb) : null,
    endDrop: r1(a.phraseEndDropDb),
  };
}
