import { meterShouldTurnOff } from '../core/loudness.js';
import {
  micConflict, soundHeard, anyHeard, rmsWindows, MIN_SCORED_WORDS, isAndroid, micRoute, deviceTrackInput, keepTrackInput,
} from '../core/micshare.js';
import { roundSeconds, replyAfter } from '../core/pressure.js';
import { h, DRILL_ICON, fmtTime } from './dom.js';

// 15 → "15s", 90 → "1:30".
const secs = (s) => (s >= 60 ? fmtTime(s) : `${fmtTime(s)}s`);
import { ico } from './icons.js';
import { drillTiming, twistEvery, debateSide, CUED_DRILLS } from '../core/progress.js';
import { createRecognizer, speechSupported, joinText, probeTrackInput, refreshOnDevice } from '../core/speech.js';
import { say, hush, voiceSupported, speakCapMs } from '../core/voice.js';
import { prepSecondsUsed } from '../core/quests.js';
import TIPS from '../content/tips.js';
import { play } from '../core/sound.js';
import { createRecorder, recorderSupported } from '../core/recorder.js';
import { tokenize, analyze, cleanRun } from '../core/metrics.js';
import { countPauses } from '../core/pauses.js';
import { pickModifier, applyModifierTiming, wordBudget, takeQueuedModifier } from '../core/modifiers.js';

// Optional loudness meter (settings.voiceStats), on the round's shared mic
// stream when there is one, else on a stream of its own.
// Samples RMS every 100 ms. Any failure leaves samples empty; it never throws
// and never waits on anything the speech recogniser needs.
function startMeter(shared = null) {
  const samples = [];
  let stopped = false;
  let stream = null;
  let ctx = null;
  let timer = null;
  let opened = false; // the mic stream really opened
  function stop() {
    stopped = true;
    if (timer) { clearInterval(timer); timer = null; }
    if (stream && stream !== shared) { try { stream.getTracks().forEach((tr) => tr.stop()); } catch { /* ignore */ } }
    stream = null;
    if (ctx) { try { ctx.close().catch(() => {}); } catch { /* ignore */ } ctx = null; }
  }
  (async () => {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC || (!shared && !(navigator.mediaDevices && navigator.mediaDevices.getUserMedia))) return;
      const s = shared || await navigator.mediaDevices.getUserMedia({ audio: true });
      if (stopped) { if (s !== shared) s.getTracks().forEach((tr) => tr.stop()); return; }
      stream = s;
      opened = true;
      ctx = new AC();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 2048;
      ctx.createMediaStreamSource(stream).connect(analyser);
      const buf = new Float32Array(analyser.fftSize);
      timer = setInterval(() => {
        try {
          analyser.getFloatTimeDomainData(buf);
          let sum = 0;
          for (let i = 0; i < buf.length; i += 1) sum += buf[i] * buf[i];
          samples.push(Math.sqrt(sum / buf.length));
        } catch { stop(); }
      }, 100);
    } catch {
      stop();
    }
  })();
  return { samples, stop, get opened() { return opened; } };
}

// Loudness of a recorded blob in 100 ms windows, or null when it cannot be
// decoded (in time). Used to tell a silent speaker from a starved recogniser.
async function blobLevels(blob) {
  try {
    const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!OAC || !blob || !blob.arrayBuffer) return null;
    const ctx = new OAC(1, 1, 16000);
    const data = await blob.arrayBuffer();
    const buf = await Promise.race([ctx.decodeAudioData(data), new Promise((r) => { setTimeout(() => r(null), 2000); })]);
    if (!buf) return null;
    return rmsWindows(buf.getChannelData(0), Math.max(1, Math.round(buf.sampleRate / 10)));
  } catch {
    return null;
  }
}

const RING_R = 52;
const RING_C = 2 * Math.PI * RING_R;

function ring() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 120 120');
  svg.setAttribute('class', 'ring');
  svg.innerHTML = `<circle class="ring-bg" cx="60" cy="60" r="${RING_R}"/>`
    + `<circle class="ring-fg" cx="60" cy="60" r="${RING_R}" stroke-dasharray="${RING_C}" stroke-dashoffset="0"/>`;
  const fg = svg.querySelector('.ring-fg');
  const label = h('div', { class: 'ring-label' });
  const wrap = h('div', { class: 'ring-wrap' }, svg, label);
  return {
    el: wrap,
    set(fraction, text) {
      fg.setAttribute('stroke-dashoffset', String(RING_C * (1 - Math.max(0, Math.min(1, fraction)))));
      label.textContent = text;
    },
  };
}

// Word Bridge: is a target word (or phrase) present in the transcript?
function hasWord(text, word) {
  const toks = tokenize(text);
  const target = tokenize(word);
  return toks.some((_, i) => target.every((w, k) => (toks[i + k] || '').startsWith(w)));
}

function promptCard(app, prompt, state) {
  const t = app.t;
  const x = prompt.extra || {};
  const card = h('section', { class: `card prompt-card prompt-${prompt.drill}` });
  if (x.shadow) {
    // Shadowing: the model is shown (and spoken), then hidden; he says it from memory.
    state.statementEl = h('p', { class: 'prompt-sub shadow-model', hidden: true }, x.model);
    state.cueEl = h('p', { class: 'prompt-main cue-text' }, ico('headphones'), ' …');
    card.append(h('p', { class: 'prompt-sub' }, ico('headphones'), ' ', t('shadowLabel')), state.statementEl, state.cueEl,
      h('p', { class: 'cue-hint' }, t('shadowHint')));
    return card;
  }
  switch (prompt.drill) {
    case 'explain':
      // Native append prints null as text: keep only the lines that exist.
      card.append(...[h('p', { class: 'prompt-main' }, prompt.body),
        x.audience ? h('p', { class: 'prompt-sub' }, `${t('for')}: `, h('b', {}, x.audience)) : null,
        x.course ? h('p', { class: 'prompt-sub' }, `${t('useTerms')}: `, h('b', {}, (x.course.terms || []).join(', '))) : null].filter(Boolean));
      break;
    case 'prep':
      card.append(h('p', { class: 'prompt-main' }, prompt.body),
        h('div', { class: 'scaffold' }, t('prepScaffold').map((s, i) => h('span', { class: 'chip' }, `${i + 1}. ${s}`))));
      break;
    case 'bridge':
      state.wordChips = x.words.map((w) => h('span', { class: 'chip word' }, w));
      card.append(h('p', { class: 'prompt-main' }, prompt.body),
        h('p', { class: 'prompt-sub' }, t('words')), h('div', { class: 'scaffold' }, state.wordChips));
      break;
    case 'smalltalk':
      card.append(h('p', { class: 'prompt-sub' }, `${t('situation')}: ${x.setting}`),
        h('p', { class: 'bubble' }, `“${prompt.body}”`));
      break;
    case 'boss':
      state.sideEl = h('div', { class: 'side-banner' }, ico('thumbs-up'), ` ${app.t('sideFor')}`);
      state.side = 'for';
      state.wordChips = x.words.map((w) => h('span', { class: 'chip word' }, w));
      state.twistChip = h('div', { class: 'twist', hidden: true });
      card.append(h('p', { class: 'prompt-main' }, prompt.body),
        h('div', { class: 'scaffold' }, state.wordChips), state.sideEl, state.twistChip);
      break;
    case 'debate':
      state.sideEl = h('div', { class: 'side-banner' }, ico('thumbs-up'), ` ${app.t('sideFor')}`);
      state.side = 'for';
      card.append(h('p', { class: 'prompt-main' }, prompt.body), state.sideEl);
      break;
    case 'pause':
      state.pauseEl = h('b', {}, '0');
      state.fillerEl = h('b', {}, '0');
      card.append(h('p', { class: 'prompt-main' }, prompt.body),
        h('div', { class: 'pause-counters' },
          h('div', { class: 'counter good' }, h('span', {}, ico('pause'), ' ', app.t('pausesLabel')), state.pauseEl),
          h('div', { class: 'counter' }, h('span', {}, ico('x'), ' ', app.t('fillersLabel')), state.fillerEl)));
      break;
    case 'story':
      state.twistChip = h('div', { class: 'twist', hidden: true });
      card.append(h('p', { class: 'prompt-main story-start' }, prompt.body), state.twistChip);
      break;
    case 'real':
      card.append(h('p', { class: 'prompt-sub' }, ico(x.kind === 'captain' ? 'users' : 'briefcase'), ' ', x.kind === 'captain' ? t('realCaptain') : t('realWork')),
        h('p', { class: 'prompt-main real-text' }, prompt.body));
      if (x.constraint === 'sbi') card.append(h('div', { class: 'scaffold' }, t('con_sbi').map((s, i) => h('span', { class: 'chip' }, `${i + 1}. ${s}`))));
      else if (x.constraint) card.append(h('p', { class: 'cue-hint' }, t(`con_${x.constraint}`)));
      break;
    case 'frame': {
      card.append(h('p', { class: 'prompt-main' }, prompt.body));
      const name = (f) => t(`frameName_${f}`);
      const level = app.state.drillLevels.frame || 1;
      if (level >= 3 && !state.framePick) {
        // He chooses the frame first; picking reveals the right one and its steps.
        card.append(h('p', { class: 'cue-hint' }, t('framePick')),
          h('div', { class: 'frame-pick' }, x.options.map((f) => h('button', {
            class: 'btn btn-ghost small',
            onclick: () => {
              state.framePick = f;
              if (state.onFramePick) state.onFramePick();
              else card.replaceWith(promptCard(app, prompt, state));
            },
          }, name(f)))));
      } else {
        if (state.framePick) card.append(h('p', { class: state.framePick === x.frame ? 'good-text' : 'note' },
          state.framePick === x.frame ? t('frameRight') : t('frameWrong', name(state.framePick))));
        card.append(h('p', { class: 'frame-name' }, ico('compass'), ' ', name(x.frame)),
          h('div', { class: 'scaffold' }, t(`frameSteps_${x.frame}`).map((s, i) => h('span', { class: 'chip' }, `${i + 1}. ${s}`))));
      }
      break;
    }
    case 'yesAnd':
    case 'expert':
    case 'followUp':
    case 'pressure':
      if (prompt.drill === 'expert') card.append(h('p', { class: 'prompt-sub' }, t('expertOn', prompt.body)));
      state.cueDots = x.cues.map((_, i) => h('i', { class: i === 0 ? 'on' : '' }));
      state.cueEl = h('p', { class: 'prompt-main cue-text' }, '…');
      card.append(h('div', { class: 'rapid-dots' }, state.cueDots), state.cueEl);
      if (prompt.drill === 'yesAnd') card.append(h('p', { class: 'cue-hint' }, t('yesAndStart')));
      if (prompt.drill === 'followUp') card.append(h('p', { class: 'cue-hint' }, t('followUpHint')));
      if (prompt.drill === 'pressure') card.append(h('p', { class: 'cue-hint' }, t('pressureHint')));
      break;
    case 'listen':
      state.statementEl = h('p', { class: 'prompt-sub listen-statement', hidden: true }, x.statement);
      state.cueEl = h('p', { class: 'prompt-main cue-text' }, ico('ear'), ' …');
      card.append(state.statementEl, state.cueEl, h('p', { class: 'cue-hint' }, t('listenHint')));
      break;
    case 'rapid':
      state.rapidQ = h('p', { class: 'prompt-main' }, x.questions[0]);
      state.rapidDots = x.questions.map((_, i) => h('i', { class: i === 0 ? 'on' : '' }));
      card.append(h('div', { class: 'rapid-dots' }, state.rapidDots), state.rapidQ);
      break;
    default:
      card.append(h('p', { class: 'prompt-main' }, prompt.body));
  }
  return card;
}

export function renderRound(app, { prompt, notice = '', previous = null, timing: timingOverride = null, modifier = undefined }, root) {
  const t = app.t;
  const settings = app.state.settings;
  // Ask now (lazily, never at boot) whether this browser recognises speech on the phone; the recogniser uses the answer.
  if (speechSupported) refreshOnDevice(app.lang).catch(() => {});
  const timing = timingOverride || prompt.timing || drillTiming(prompt.drill, app.state.drillLevels[prompt.drill]);
  const totalS = roundSeconds(timing, prompt);
  const st = {
    mode: speechSupported ? settings.mode : 'type',
    notice: [notice, speechSupported || settings.mode !== 'speak' ? '' : t('noSpeech')].filter(Boolean).join(' '),
    phase: 'intro',
    timer: null,
    transcript: '',
    twistsShown: [],
    growth: [],
    timeline: [], // [ms, words] samples for pace over time
    itemBase: [], // transcript so far when each cued item started (pressure: the reply)
    lastLive: '',
  };
  let recognizer = null;
  let recorder = null;
  let meter = null; // loudness meter (settings.voiceStats)
  let finished = false;
  let disposed = false; // set when the screen is left
  // The microphone, decided in begin() (micshare.micRoute). On Android a second
  // mic stream starves live speech recognition without an error. Where the
  // recogniser takes a track, the round opens the mic once and hands the same
  // track to the recogniser, the recorder and the meter; where it cannot, the
  // recorder and meter stay off on Android.
  let mic = null; // the round's shared getUserMedia stream
  let micTrack = null; // its audio track, for the recogniser ('track' route)
  let meterOk = false; // the meter may run this round

  const stopMic = () => {
    if (mic) { try { mic.getTracks().forEach((tr) => tr.stop()); } catch { /* ignore */ } }
    mic = null;
    micTrack = null;
  };
  const audioTrack = (s) => (s && typeof s.getAudioTracks === 'function' ? s.getAudioTracks()[0] || null : null);
  async function openMic() {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return null;
      return await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch { return null; }
  }

  async function setUpMic({ wantRecord, wantMeter }) {
    const android = isAndroid(navigator);
    let trackInput = deviceTrackInput(localStorage, navigator);
    let route = micRoute({ android, trackInput, extras: wantRecord || wantMeter });
    st.micRoute = route;
    if (route === 'mic' || route === 'speech-only') return;
    mic = await openMic();
    if (disposed) { stopMic(); return; }
    if (!mic) return; // no mic for the extras; the recogniser tries on its own
    if (route === 'probe') {
      trackInput = probeTrackInput(audioTrack(mic));
      keepTrackInput(localStorage, navigator, trackInput);
      route = micRoute({ android, trackInput, extras: true });
    }
    st.micRoute = route;
    if (route === 'speech-only') { stopMic(); return; }
    if (route === 'track') micTrack = audioTrack(mic);
    meterOk = wantMeter;
    if (wantRecord) {
      recorder = createRecorder();
      st.recording = await recorder.start(mic);
    }
  }

  const sess = app.session;
  const quit = h('button', { class: 'icon-btn', 'aria-label': t('close'), onclick: () => app.go('home') }, ico('x'));
  const header = h('header', { class: 'top round-top' }, quit,
    h('div', { class: 'round-title' }, ico(DRILL_ICON[prompt.drill]), ' ', t(`drill_${prompt.drill}`)),
    h('div', { class: 'muted small' }, sess ? t('roundOf', sess.index + 1, sess.prompts.length) : ''));
  const main = h('main', { class: 'screen round' });
  root.append(header, main);

  // replaceChildren() would render null as the text "null"
  const fill = (...nodes) => main.replaceChildren(...nodes.filter(Boolean));

  function clearTimer() {
    if (st.timer) clearInterval(st.timer);
    st.timer = null;
  }

  function countdown(seconds, onTick, onDone) {
    const start = performance.now();
    clearTimer();
    const tick = () => {
      const elapsed = (performance.now() - start) / 1000;
      onTick(elapsed);
      if (elapsed >= seconds) { clearTimer(); onDone(elapsed); }
    };
    st.timer = setInterval(tick, 100);
    tick();
    return start;
  }

  // Varied conditions: sometimes added automatically, or on demand.
  // A point he chose while listening back comes first; it is used up once the round starts.
  if (st.modifier === undefined) {
    const queued = modifier === undefined ? takeQueuedModifier(app.state) : { modifier: null };
    if (queued.modifier) { st.modifier = queued.modifier; st.modFrom = queued.from; }
    else st.modifier = modifier !== undefined ? modifier : pickModifier(Math.random, app.state.drillLevels[prompt.drill] || 1, false, prompt.drill);
  }
  const prepFor = () => applyModifierTiming(timing, st.modifier).prepS;

  // 30-second micro-lesson: open the first time for a drill, then folded away.
  function tipBlock() {
    const tip = TIPS.tips[prompt.drill] && TIPS.tips[prompt.drill][app.lang];
    if (!tip) return null;
    // Decide once per round, so redrawing the intro (speak/type toggle) keeps it open.
    if (st.tipOpen === undefined) {
      st.tipOpen = !((app.state.ui || {}).tipsSeen || {})[prompt.drill];
      if (st.tipOpen) app.setState({ ...app.state, ui: { ...(app.state.ui || {}), tipsSeen: { ...((app.state.ui || {}).tipsSeen || {}), [prompt.drill]: true } } });
    }
    return h('details', { class: 'tip', open: st.tipOpen },
      h('summary', {}, ico('notebook-pen'), ' ', t('tipTitle')),
      h('p', {}, tip.tip),
      h('p', { class: 'tip-before' }, h('b', {}, `${t('tipBefore')}: `), tip.before),
      h('p', { class: 'tip-after' }, h('b', {}, `${t('tipAfter')}: `), tip.after));
  }

  function showIntro() {
    const toggle = h('div', { class: 'segmented', role: 'radiogroup' },
      ['speak', 'type'].map((m) => h('button', {
        class: st.mode === m ? 'on' : '',
        role: 'radio',
        'aria-checked': String(st.mode === m),
        disabled: m === 'speak' && !speechSupported,
        onclick: () => { st.mode = m; showIntro(); },
      }, ico(m === 'speak' ? 'mic' : 'keyboard'), ' ', m === 'speak' ? t('speak') : t('type'))));
    fill(
      h('section', { class: 'card intro-card' },
        h('div', { class: 'intro-icon' }, ico(DRILL_ICON[prompt.drill])),
        h('h1', {}, t(`drill_${prompt.drill}`)),
        h('p', {}, t(`how_${prompt.drill}`)),
        prompt.focus ? h('p', { class: 'focus' }, ico('crosshair'), ' ', prompt.focus) : null,
        tipBlock(),
        (app.state.ui || {}).nextFix ? h('p', { class: 'fix-chip' }, ico('wrench'), ` ${t('yourFix')}: ${app.state.ui.nextFix.text}`) : null,
        prompt.reason && prompt.reason !== 'random' ? h('p', { class: 'reason-chip' }, t(`reason_${prompt.reason}`)) : null,
        st.modifier ? h('div', { class: 'modifier-chip' },
          h('b', {}, `${t('harderOnPurpose')}: ${t(`mod_${st.modifier}`)}`),
          h('span', {}, t(`modHow_${st.modifier}`)),
          st.modFrom === 'listen' ? h('small', { class: 'mod-from' }, ico('headphones'), ' ', t('lbFromListen')) : null) : null,
        h('p', { class: 'muted small timing-line' },
          prepFor() ? [ico('hourglass'), ` ${t('timingThink', secs(prepFor()))} · `] : null, ico('mic'), ` ${t('timingSpeak', secs(totalS))}`)),
      toggle,
      h('button', {
        class: `btn btn-ghost small harder${st.modifier ? ' on' : ''}`,
        onclick: () => { st.modifier = st.modifier ? null : pickModifier(Math.random, 5, true, prompt.drill); st.modFrom = null; showIntro(); },
      }, ico(st.modifier ? 'undo-2' : 'zap'), ' ', st.modifier ? t('harderOff') : t('harderOn')),
      st.notice ? h('p', { class: 'note' }, st.notice) : null,
      // Pinned to the bottom of the screen, so Start is visible without scrolling past the tip.
      h('div', { class: 'sticky-cta' },
        h('button', { class: 'btn btn-primary btn-big', onclick: (e) => { e.currentTarget.disabled = true; begin(); } }, t('start'))),
    );
  }

  async function begin() {
    if ((app.state.ui || {}).nextModifier && modifier === undefined) app.setState(takeQueuedModifier(app.state).state);
    // Spoken-cue drills would record the app's own voice: no recording there,
    // and no meter (it starts with the answer, which cued drills run per item).
    if (st.mode === 'speak' && !cued) {
      await setUpMic({ wantRecord: !!settings.record && recorderSupported, wantMeter: !!settings.voiceStats });
      if (disposed) { if (recorder) recorder.stop(); stopMic(); return; }
    }
    // Frames drill from level 3: he picks the frame first, off the clock.
    if (prompt.drill === 'frame' && !(prompt.extra && prompt.extra.shadow) && (app.state.drillLevels.frame || 1) >= 3 && !st.framePick) {
      st.phase = 'pick';
      st.onFramePick = () => { st.onFramePick = null; startTimed(); };
      fill(promptCard(app, prompt, st));
      return;
    }
    startTimed();
  }

  function startTimed() {
    st.prepStart = performance.now();
    if (prepFor() > 0) showPrep();
    else showAnswer();
  }

  function showPrep() {
    st.phase = 'prep';
    const r = ring();
    fill(
      promptCard(app, prompt, st),
      h('div', { class: 'phase-label' }, t('prepTime')),
      r.el,
      h('button', { class: 'btn btn-primary btn-big', onclick: () => { clearTimer(); showAnswer(); } }, t('goNow')),
    );
    const prepS = prepFor();
    countdown(prepS, (el) => r.set(1 - el / prepS, fmtTime(prepS - el)), () => showAnswer());
  }

  function updateLive(text, interim = '') {
    st.transcript = text;
    // Any change in the recognized text means he is speaking; long gaps are pauses.
    const live = `${text} ${interim}`.trim();
    const n = tokenize(live).length;
    if (st.budgetEl) {
      st.budgetEl.replaceChildren(ico('ruler'), ` ${n} / ${st.budget} ${t('m_words')}`);
      st.budgetEl.classList.toggle('near', n >= st.budget * 0.85 && n <= st.budget);
      st.budgetEl.classList.toggle('over', n > st.budget);
    }
    if (n > (st.timeline.length ? st.timeline[st.timeline.length - 1][1] : 0)) st.timeline.push([performance.now(), n]);
    if (st.mode === 'speak' && live && live !== st.lastLive) {
      st.growth.push(performance.now());
      st.lastLive = live;
    }
    if (st.cleanEl) {
      const cr = cleanRun(tokenize(live), app.lang);
      st.cleanEl.replaceChildren(ico('eraser'), ` ${t('cleanRun')}: ${cr.current} · ${t('best')} ${cr.max}`);
      if (cr.max > (st.cleanBest || 0) && cr.max >= 10 && cr.max === cr.current) {
        st.cleanEl.classList.remove('pop');
        void st.cleanEl.offsetWidth;
        st.cleanEl.classList.add('pop');
      }
      st.cleanBest = cr.max;
    }
    if (st.pauseEl) {
      const fillers = analyze(`${text} ${interim}`, 1, app.lang).fillerCount;
      if (String(fillers) !== st.fillerEl.textContent) {
        st.fillerEl.textContent = String(fillers);
        st.fillerEl.parentElement.classList.toggle('bad', fillers > 0);
        if (fillers > 0 && navigator.vibrate) navigator.vibrate(30);
      }
      st.pauseEl.textContent = String(countPauses(st.growth));
    }
    if (st.live) {
      st.live.replaceChildren(text, interim ? h('span', { class: 'interim' }, ` ${interim}`) : '');
      st.live.scrollTop = st.live.scrollHeight;
    }
    if (st.wordChips) {
      const all = `${text} ${interim}`;
      st.wordChips.forEach((chip) => chip.classList.toggle('hit', hasWord(all, chip.textContent)));
    }
  }

  const cued = CUED_DRILLS.includes(prompt.drill) || !!(prompt.extra && prompt.extra.shadow);
  const sleep = (ms) => new Promise((r) => { setTimeout(r, ms); });

  // Spoken-cue drills restart recognition per item; st.base holds earlier items.
  function startListening() {
    recognizer = createRecognizer({
      lang: app.lang,
      track: micTrack && micTrack.readyState !== 'ended' ? micTrack : null,
      onText: (full, interim) => updateLive(joinText(st.base || '', full), interim),
      onError: (code) => {
        if (finished) return;
        st.mode = 'type';
        st.notice = code === 'not-allowed' || code === 'service-not-allowed' ? t('micDenied') : t('speechFailed');
        if (meterShouldTurnOff(code, !!meter)) {
          // The extra mic stream for voice variety probably broke recognition on this phone.
          app.updateSettings({ voiceStats: false });
          st.notice = `${st.notice} ${t('voiceStatsOff')}`;
        }
        switchToTyping();
      },
    });
    recognizer.start();
  }

  // One item of a cued drill: stop listening, speak (or show) the cue, then
  // listen and time this item. The mic is off while the app talks.
  async function runCue(i, r) {
    const x = prompt.extra;
    const cue = x.cues[i];
    st.phase = 'cue';
    st.label.replaceChildren(ico(voiceSupported ? 'volume-2' : 'book-open'), ' ', voiceSupported ? t('cueListening') : t('cueRead'));
    st.label.classList.remove('go');
    const itemS = (x.itemS && x.itemS[i]) || timing.answerS; // pressure: opening, then reply
    r.set(1, fmtTime(itemS));
    if (prompt.drill === 'pressure' && i === 1 && st.cueEl) {
      st.cueEl.classList.add('interrupt');
      if (navigator.vibrate) navigator.vibrate([60, 40, 60]);
    }
    if (st.cueDots) st.cueDots.forEach((d, k) => d.classList.toggle('on', k <= i));
    if (recognizer) {
      const rec = recognizer;
      recognizer = null;
      st.base = joinText(st.base || '', await rec.stop());
    }
    if (finished) return;
    if (x.shadow) {
      st.statementEl.hidden = false; // read along while it is spoken
      st.cueEl.replaceChildren(ico('headphones'), ' …');
    } else if (prompt.drill === 'listen') {
      if (!voiceSupported) st.statementEl.hidden = false;
      if (voiceSupported) st.cueEl.replaceChildren(ico('ear'), ' …');
      else st.cueEl.textContent = x.question;
    } else {
      st.cueEl.textContent = cue;
    }
    const heard = voiceSupported ? await Promise.race([say(cue, app.lang), sleep(speakCapMs(cue)).then(() => 'spoken')]) : 'failed';
    hush();
    if (finished) return;
    if (heard === 'failed') {
      // No speech (unsupported, or no voice for this language): show the text long enough to read.
      if (prompt.drill === 'listen') {
        st.statementEl.hidden = false;
        st.cueEl.textContent = x.question;
      }
      st.label.replaceChildren(ico('book-open'), ' ', t('cueRead'));
      await sleep(prompt.drill === 'listen' || x.shadow ? Math.max(3000, cue.split(/\s+/).length * 300) : 3000);
    }
    if (finished) return;
    if (prompt.drill === 'listen') {
      st.statementEl.hidden = true;
      st.cueEl.textContent = x.question;
    }
    if (x.shadow) {
      st.statementEl.hidden = true;
      st.cueEl.textContent = t('shadowNow');
    }
    st.phase = 'answer';
    st.label.textContent = st.mode === 'speak' ? t('speakNow') : t('typeNow');
    st.label.classList.add('go');
    if (st.mode === 'speak') startListening();
    st.itemBase[i] = st.mode === 'speak' ? (st.base || '') : (st.textarea ? st.textarea.value : '');
    const done = st.answeredS;
    const start = countdown(itemS, (el) => r.set(1 - el / itemS, fmtTime(itemS - el)), () => {
      st.answeredS += itemS;
      if (i + 1 < timing.questions) runCue(i + 1, r);
      else finish(st.answeredS);
    });
    st.answerStart = start - done * 1000;
  }

  function showAnswer() {
    st.prepUsedS = (performance.now() - (st.prepStart || performance.now())) / 1000;
    st.phase = 'answer';
    const r = ring();
    const card = promptCard(app, prompt, st);
    let input;
    if (st.mode === 'speak') {
      st.live = h('div', { class: 'live', 'aria-live': 'polite' }, h('span', { class: 'muted' }, t('listening')));
      st.cleanEl = h('div', { class: 'clean-chip' }, ico('eraser'), ` ${t('cleanRun')}: 0`);
      input = h('div', {}, st.cleanEl, st.live);
      if (!cued) {
        startListening();
        if (meterOk) meter = startMeter(mic);
      }
    } else {
      input = typingArea();
    }
    st.inputSlot = h('div', { class: 'input-slot' }, input);
    // Word budget: a live counter; it never ends the round by itself.
    st.budget = st.modifier === 'budget' ? wordBudget(app.state.drillLevels[prompt.drill] || 1) : 0;
    st.budgetEl = st.budget ? h('div', { class: 'budget-chip' }, ico('ruler'), ` 0 / ${st.budget} ${t('m_words')}`) : null;
    st.label = h('div', { class: 'phase-label go' }, st.mode === 'speak' ? t('speakNow') : t('typeNow'));
    fill(
      card,
      h('div', { class: 'answer-row' }, r.el, st.label),
      st.notice ? h('p', { class: 'note' }, st.notice) : null,
      st.budgetEl,
      st.inputSlot,
      h('button', { class: 'btn btn-primary btn-big', onclick: () => finish() }, t('done')),
    );
    if (st.textarea) st.textarea.focus();
    st.answerStart = performance.now();
    if (cued) {
      st.answeredS = 0;
      runCue(0, r);
      return;
    }
    st.answerStart = countdown(totalS, (el) => {
      r.set(1 - el / totalS, fmtTime(totalS - el));
      if (prompt.drill === 'boss' && st.twistChip && el >= 30 && !st.twistsShown.length) {
        const twist = prompt.extra.twists[0];
        st.twistsShown.push(twist);
        st.twistChip.hidden = false;
        st.twistChip.replaceChildren(h('small', {}, ico('zap'), ` ${t('twist')}`), h('b', {}, twist));
        st.twistChip.classList.add('pop');
        play('twist', settings);
        if (navigator.vibrate) navigator.vibrate(60);
      }
      if ((prompt.drill === 'debate' || prompt.drill === 'boss') && st.sideEl) {
        const side = debateSide(el, totalS);
        if (side !== st.side) {
          st.side = side;
          st.sideEl.replaceChildren(ico('thumbs-down'), ` ${t('sideAgainst')}`);
          st.sideEl.classList.add('against', 'pop');
          play('switch', settings);
          if (navigator.vibrate) navigator.vibrate([80, 60, 80]);
        }
      }
      if (prompt.drill === 'story') {
        const every = twistEvery(app.state.drillLevels.story);
        const n = Math.min(prompt.extra.twists.length, Math.floor(el / every));
        if (n > st.twistsShown.length && st.twistChip) {
          const twist = prompt.extra.twists[n - 1];
          st.twistsShown.push(twist);
          st.twistChip.hidden = false;
          st.twistChip.replaceChildren(h('small', {}, ico('zap'), ` ${t('twist')} ${n}`), h('b', {}, twist));
          st.twistChip.classList.remove('pop');
          void st.twistChip.offsetWidth; // restart the animation
          st.twistChip.classList.add('pop');
          play('twist', settings);
          if (navigator.vibrate) navigator.vibrate(60);
        }
      }
      if (prompt.drill === 'rapid') {
        const qi = Math.min(timing.questions - 1, Math.floor(el / timing.answerS));
        if (st.rapidQ && st.rapidQ.textContent !== prompt.extra.questions[qi]) {
          st.rapidQ.textContent = prompt.extra.questions[qi];
          st.rapidDots.forEach((d, i) => d.classList.toggle('on', i <= qi));
          if (navigator.vibrate) navigator.vibrate(40);
        }
      }
    }, (el) => finish(el));
  }

  function typingArea() {
    st.textarea = h('textarea', {
      class: 'type-input',
      placeholder: t('typeHere'),
      rows: 6,
      oninput: (e) => updateLive(e.target.value),
    });
    return st.textarea;
  }

  function switchToTyping() {
    if (recognizer) { recognizer.stop(); recognizer = null; }
    if (meter) { meter.stop(); meter = null; }
    st.live = null;
    st.cleanEl = null;
    const ta = typingArea();
    ta.value = st.transcript;
    if (st.inputSlot) st.inputSlot.replaceChildren(h('p', { class: 'note' }, st.notice), ta);
    ta.focus();
  }

  async function finish(elapsed) {
    if (finished) return;
    finished = true;
    clearTimer();
    hush();
    const loudness = meter && st.mode === 'speak' ? meter.samples : null;
    const meterOn = !!meter && meter.opened && st.mode === 'speak';
    if (meter) { meter.stop(); meter = null; }
    const durationS = elapsed ?? (cued && st.phase === 'cue' ? st.answeredS : (performance.now() - st.answerStart) / 1000);
    main.querySelectorAll('button').forEach((b) => { b.disabled = true; });
    quit.disabled = true;
    let transcript = st.transcript;
    if (recognizer) transcript = joinText(st.base || '', await recognizer.stop());
    if (st.textarea) transcript = st.textarea.value;
    let audio = recorder ? await recorder.stop() : null;
    stopMic();
    // Recognition heard (almost) nothing while the recorder or meter held the mic
    // too: that other stream most likely starved it. Switch it off and offer a
    // retry; the empty attempt is not scored.
    let micClash = null;
    const recorderOn = !!st.recording && st.mode === 'speak';
    const spokenWords = tokenize(transcript).length;
    if (!cued && (recorderOn || meterOn) && spokenWords < MIN_SCORED_WORDS) {
      const meterHeard = soundHeard(loudness);
      const blobHeard = audio && meterHeard !== true ? soundHeard(await blobLevels(audio)) : null;
      micClash = micConflict({ transcriptWords: spokenWords, recorderOn, meterOn, heardSound: anyHeard(meterHeard, blobHeard) });
    }
    if (disposed) return;
    if (micClash) {
      // The shared track did not reach the recogniser after all: do not try it again on this browser.
      if (st.micRoute === 'track') keepTrackInput(localStorage, navigator, false);
      app.updateSettings(Object.fromEntries(micClash.map((k) => [k, false])));
      audio = null;
    }
    const shown = prompt.drill === 'story' || prompt.drill === 'boss' ? { ...prompt, extra: { ...prompt.extra, twistsShown: st.twistsShown } }
      : prompt.drill === 'frame' ? { ...prompt, extra: { ...prompt.extra, framePick: st.framePick || null } }
        : prompt.drill === 'pressure' && !(prompt.extra && prompt.extra.shadow) ? { ...prompt, extra: { ...prompt.extra, interrupted: st.itemBase.length > 1, reply: st.itemBase.length > 1 ? replyAfter(st.itemBase[1], transcript) : '' } } : prompt;
    app.go('feedback', {
      pauses: st.mode === 'speak' && !cued ? countPauses(st.growth) : null,
      pace: cued || st.mode !== 'speak' ? null : { timeline: st.timeline, start: st.answerStart },
      loudness,
      fixUsed: !!(app.state.ui || {}).nextFix,
      prepS: prepSecondsUsed(st.prepUsedS),
      modifier: st.modifier || null,
      prompt: shown, transcript, durationS: Math.min(durationS, totalS), targetS: totalS, audio, mode: st.mode, previous,
      micClash,
    });
  }

  showIntro();

  return () => {
    disposed = true;
    finished = true;
    clearTimer();
    hush();
    if (recognizer) recognizer.stop();
    if (recorder) recorder.stop().then(stopMic);
    else stopMic();
    if (meter) { meter.stop(); meter = null; }
  };
}
