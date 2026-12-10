// The voice part of a speaking lesson: read or say something aloud, see a plain picture of the take, listen
// back, compare with his own earlier take, and check yourself. Everything stays on the device: the take
// is recorded with the microphone, decoded and analysed here (core/voicestats.js), played back from a
// local blob and thrown away when the part is left. Only a handful of numbers go to the voice log.
// No speech recognition runs in this part. It never fails on a number: it is done with a take of three
// seconds of sound (or "I said it out loud") and the self-check.
import { h } from './dom.js';
import { ico } from './icons.js';
import { analyseTake, summarise } from '../core/voicestats.js';
import { addTake, lastTake, baselineTake, compareTakes, captureTier, voiceDone, voiceFacts, parseVoiceText } from '../core/voicelog.js';

export function captureEnv(win = typeof window !== 'undefined' ? window : {}, nav = typeof navigator !== 'undefined' ? navigator : {}) {
  return {
    secure: win.isSecureContext !== false,
    getUserMedia: Boolean(nav.mediaDevices && nav.mediaDevices.getUserMedia),
    MediaRecorder: typeof win.MediaRecorder === 'function',
    AudioContext: Boolean(win.AudioContext || win.webkitAudioContext),
  };
}

// A strip of the take: blocks for the phrases, gaps for the pauses. A picture, not a score.
export function takeStrip(analysis, t) {
  const NS = 'http://www.w3.org/2000/svg';
  const total = Math.max(1, analysis.seconds);
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 300 36');
  svg.setAttribute('class', 'take-strip');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', t('voiceStripLabel', analysis.phrases.count, analysis.pauses.count));
  const base = document.createElementNS(NS, 'rect');
  for (const [k, v] of Object.entries({ x: 0, y: 14, width: 300, height: 8, rx: 4, class: 'take-strip-bg' })) base.setAttribute(k, v);
  svg.appendChild(base);
  for (const [a, b] of analysis.segments) {
    const r = document.createElementNS(NS, 'rect');
    for (const [k, v] of Object.entries({ x: (a / total) * 300, y: 6, width: Math.max(2, ((b - a) / total) * 300), height: 24, rx: 5, class: 'take-strip-phrase' })) r.setAttribute(k, v);
    svg.appendChild(r);
  }
  return svg;
}

const NODE = { bar: () => h('span', { class: 'vt-bar', 'aria-label': '' }, '|'), bold: (p) => h('strong', { class: 'vt-key' }, p.text), text: (p) => p.text };
export const voiceTextNodes = (text) => parseVoiceText(text).map((p) => NODE[p.type](p));

// part: the lesson part ({id, voice:{kind, text?, seconds, measure, check, compare, baseline?}}).
// Returns { el, cleanup, isDone() }. onChange runs whenever the part becomes done or stops being done.
export function voicePart(app, { lessonId, part, onChange = () => {} }) {
  const t = app.t;
  const v = part.voice;
  let tier = captureTier(captureEnv());
  let analysis = null;
  let said = false;
  let stream = null;
  let recorder = null;
  let timer = null;
  let url = null;
  let notice = '';
  const answers = {}; // self-check id -> true | false
  const root = h('section', { class: 'card voice-part' });

  const isDone = () => voiceDone(analysis, said) && v.check.every((c) => c in answers);
  const release = () => {
    if (timer) { clearInterval(timer); timer = null; }
    if (recorder && recorder.state !== 'inactive') { try { recorder.stop(); } catch { /* already stopped */ } }
    if (stream) { for (const tr of stream.getTracks()) tr.stop(); stream = null; }
  };
  const cleanup = () => { release(); if (url) { URL.revokeObjectURL(url); url = null; } };
  const changed = () => { draw(); onChange(isDone()); };

  async function record() {
    notice = '';
    try {
      // Raw sound: the processing a phone applies for calls would hide exactly what we measure.
      stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    } catch {
      tier = 'self'; notice = t('voiceNoMic'); changed(); return;
    }
    const chunks = [];
    recorder = new MediaRecorder(stream);
    recorder.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
    recorder.onstop = async () => {
      const type = recorder.mimeType || 'audio/webm';
      release();
      try {
        const buf = await new Blob(chunks, { type }).arrayBuffer();
        const Ctx = window.AudioContext || window.webkitAudioContext;
        const ctx = new Ctx();
        const audio = await ctx.decodeAudioData(buf);
        ctx.close();
        const result = analyseTake(audio.getChannelData(0), audio.sampleRate);
        if (url) URL.revokeObjectURL(url);
        url = URL.createObjectURL(new Blob(chunks, { type }));
        analysis = result;
        if (result) {
          const prior = v.compare === 'baseline' ? baselineTake(app.state) : v.compare === 'previous' ? lastTake(app.state, { kind: v.kind }) : null;
          result.previous = prior;
          app.setState(addTake(app.state, { ts: Date.now(), lessonId, partId: part.id, kind: v.kind, lang: app.lang, stats: summarise(result), ...(v.baseline ? { baseline: true } : {}) }));
        } else notice = t('voiceTooShort');
      } catch {
        analysis = null; tier = 'self'; notice = t('voiceDecodeFail');
      }
      changed();
    };
    recorder.start();
    const started = Date.now();
    draw(true, 0);
    timer = setInterval(() => {
      const s = (Date.now() - started) / 1000;
      if (s >= v.seconds) { recorder.stop(); return; }
      draw(true, s);
    }, 250);
  }

  function chooseBox(id) {
    const btn = (val, label) => h('button', { type: 'button', class: `btn btn-ghost small check-${val}`, 'aria-pressed': String(answers[id] === val), onclick: () => { answers[id] = val; changed(); } }, label);
    return h('div', { class: 'voice-check' }, h('p', { class: 'voice-check-q' }, t(`voice_check_${id}`)), h('div', { class: 'row' }, btn(true, t('voiceYes')), btn(false, t('voiceNotYet'))));
  }

  function draw(recording = false, secs = 0) {
    const kids = [];
    if (v.text) kids.push(h('p', { class: 'voice-text', lang: app.lang }, ...voiceTextNodes(v.text)));
    kids.push(h('p', { class: 'muted small voice-privacy' }, t('voicePrivacy')));
    if (notice) kids.push(h('p', { class: 'notice', role: 'status' }, notice));
    if (recording) {
      kids.push(h('p', { class: 'voice-timer', role: 'timer' }, ico('mic'), ' ', `${Math.floor(secs)} / ${v.seconds} s`),
        h('button', { type: 'button', class: 'btn btn-primary btn-big', onclick: () => recorder && recorder.stop() }, ico('square'), ' ', t('voiceStop')));
    } else if (tier === 'full' && !analysis) {
      kids.push(h('button', { type: 'button', class: 'btn btn-primary btn-big', onclick: record }, ico('mic'), ' ', t('voiceRecord')));
    } else if (tier === 'self' && !said) {
      kids.push(h('p', { class: 'muted small' }, t('voiceSelfNote')),
        h('button', { type: 'button', class: 'btn btn-primary btn-big', onclick: () => { said = true; changed(); } }, t('voiceSaidIt')));
    }
    if (analysis) {
      kids.push(takeStrip(analysis, t));
      const facts = voiceFacts(analysis, v.measure);
      if (facts.length) kids.push(h('ul', { class: 'voice-facts' }, facts.map(([k, ...n]) => h('li', {}, t(`voice_fact_${k}`, ...n)))));
      const cmp = analysis.previous ? compareTakes(analysis.previous.stats, summarise(analysis)) : [];
      if (cmp.length) kids.push(h('div', { class: 'voice-compare' }, h('p', { class: 'muted small' }, t(v.compare === 'baseline' ? 'voiceVsBase' : 'voiceVsPrev')),
        h('ul', { class: 'voice-facts' }, cmp.map((c) => h('li', {}, t(`voice_cmp_${c.key}_${c.change}`))))));
      else if (v.compare !== 'none') kids.push(h('p', { class: 'muted small' }, t('voiceFirstTake')));
      if (url) kids.push(h('audio', { class: 'voice-audio', controls: true, src: url, 'aria-label': t('voiceListen') }));
      kids.push(h('button', { type: 'button', class: 'btn btn-ghost small', onclick: () => { analysis = null; if (url) { URL.revokeObjectURL(url); url = null; } changed(); } }, t('voiceAgain')));
    }
    if (voiceDone(analysis, said)) kids.push(h('div', { class: 'voice-checks' }, h('h3', { class: 'small' }, t('voiceCheckTitle')), v.check.map(chooseBox)));
    root.replaceChildren(...kids);
  }

  draw();
  return { el: root, cleanup, isDone };
}
