// Checks one course module (both languages) against the lesson schema. Used by
// the content tests and by whoever writes content. Returns a list of problems;
// an empty list means the module is valid. Pure.
import { containsAnswer } from '../../core/hint.js';
import { KINDS, kindOf, gapKey } from '../../core/questionkinds.js';
import { KINDS as PICTURE_KINDS, pictureLabels } from '../../ui/picture.js';
import { flatLesson } from '../../core/micro.js';

const MAX_BLOCK_WORDS = 90;
const MAX_HINT_WORDS = 25;
const words = (s) => String(s).trim().split(/\s+/).filter(Boolean).length;
const str = (v) => typeof v === 'string' && v.trim().length > 0;

// Every string anywhere in the lesson, for the markup check.
function strings(v, out = []) {
  if (typeof v === 'string') out.push(v);
  else if (Array.isArray(v)) v.forEach((x) => strings(x, out));
  else if (v && typeof v === 'object') Object.values(v).forEach((x) => strings(x, out));
  return out;
}

// A question's shape by kind (v18, design 2.3). No `kind` = mc, or num when it
// has `number`. lang ('en'|'nl') only sharpens the best-answer stem check.
const BEST_STEM = { nl: /\bbeste\b/i, en: /\bbest\b/i };
const distinct = (a) => new Set(a).size === a.length;
const list = (a, lo, hi) => Array.isArray(a) && a.length >= lo && a.length <= hi && a.every(str);

export function checkQuestion(qn, where, errs, lang = null) {
  if (!str(qn.q)) errs.push(`${where}: question text missing`);
  if (!str(qn.why)) errs.push(`${where}: why missing`);
  if ('kind' in qn && !KINDS.includes(qn.kind)) { errs.push(`${where}: unknown kind ${JSON.stringify(qn.kind)}`); return; }
  const kind = kindOf(qn);
  // the screens and the hint take a question with `number` as numeric, whatever its kind
  if (kind !== 'num' && 'number' in qn) errs.push(`${where}: a ${kind} question may not have a number field (only numeric questions do)`);
  if (kind === 'num') {
    if (typeof qn.number !== 'number' || !Number.isFinite(qn.number)) errs.push(`${where}: number must be a number`);
    if (!(typeof qn.tolerance === 'number' && qn.tolerance > 0)) errs.push(`${where}: numeric question needs a tolerance > 0`);
    if (typeof qn.unit !== 'string') errs.push(`${where}: numeric question needs a unit (may be empty)`);
  } else if (kind === 'mc' || kind === 'best') {
    if (!Array.isArray(qn.options) || qn.options.length !== 4 || !qn.options.every(str)) errs.push(`${where}: needs 4 options`);
    else if (new Set(qn.options).size !== 4) errs.push(`${where}: options must be distinct`);
    if (!Array.isArray(qn.options) || !qn.options.includes(qn.answer)) errs.push(`${where}: answer not in options`);
    if (kind === 'best') {
      if (!Array.isArray(qn.options) || !qn.options.includes(qn.close)) errs.push(`${where}: best answer needs close (the runner-up) among the options`);
      else if (qn.close === qn.answer) errs.push(`${where}: close must differ from answer`);
      const stem = lang ? BEST_STEM[lang] : /\b(beste|best)\b/i;
      if (str(qn.q) && !stem.test(qn.q)) errs.push(`${where}: a best-answer stem must say "${lang === 'nl' ? 'beste' : lang === 'en' ? 'best' : 'beste/best'}"`);
    }
  } else if (kind === 'all') {
    if (!list(qn.options, 4, 6)) errs.push(`${where}: select-all needs 4–6 options`);
    else if (!distinct(qn.options)) errs.push(`${where}: options must be distinct`);
    else if (!Array.isArray(qn.answers) || !qn.answers.length || qn.answers.length >= qn.options.length || !distinct(qn.answers) || !qn.answers.every((a) => qn.options.includes(a))) {
      errs.push(`${where}: answers must be 1 to ${qn.options.length - 1} distinct options`);
    }
  } else if (kind === 'gap') {
    if (!str(qn.text) || qn.text.split('___').length !== 2) errs.push(`${where}: gap text needs exactly one ___`);
    if (!list(qn.accept, 1, 4)) errs.push(`${where}: gap needs 1–4 accepted words`);
    else if (!qn.accept.every((a) => gapKey(a))) errs.push(`${where}: every accepted word needs a letter or a digit`);
    if ('choices' in qn && qn.choices !== null) {
      if (!list(qn.choices, 4, 6) || !distinct(qn.choices)) errs.push(`${where}: choices must be 4–6 distinct words`);
      else if (Array.isArray(qn.accept) && !qn.choices.includes(qn.accept[0])) errs.push(`${where}: choices must include the first accepted word`);
      else if (Array.isArray(qn.accept)) {
        // a distractor that reads as an accepted word would be judged right
        const keys = new Set(qn.accept.map(gapKey));
        const same = qn.choices.filter((c) => !qn.accept.includes(c) && keys.has(gapKey(c)));
        if (same.length) errs.push(`${where}: choice ${JSON.stringify(same[0])} reads the same as an accepted word; make it a different word or put it in accept`);
      }
    }
  } else if (kind === 'order') {
    if (!list(qn.items, 3, 6) || !distinct(qn.items)) errs.push(`${where}: order needs 3–6 distinct items`);
  } else if (kind === 'match') {
    const pairs = qn.pairs;
    if (!Array.isArray(pairs) || pairs.length < 3 || pairs.length > 5 || !pairs.every((p) => Array.isArray(p) && p.length === 2 && p.every(str))) errs.push(`${where}: match needs 3–5 pairs of two texts`);
    else if (!distinct(pairs.map((p) => p[0])) || !distinct(pairs.map((p) => p[1]))) errs.push(`${where}: match sides must each be distinct`);
  }
  // Optional: the question's own hint, shown instead of the generated one.
  if ('hint' in qn) {
    if (!str(qn.hint)) errs.push(`${where}: hint must be text`);
    else if (words(qn.hint) > MAX_HINT_WORDS) errs.push(`${where}: hint has ${words(qn.hint)} words (max ${MAX_HINT_WORDS})`);
    else if (containsAnswer(qn, qn.hint)) errs.push(`${where}: hint gives the answer`);
  }
}

// "They push back": two objections in the other person's voice, a calm firm
// reply and a 3-line rubric. Required on project lessons, optional elsewhere.
function checkPushback(p, at, errs) {
  if (!p || typeof p !== 'object') { errs.push(`${at}: situation needs a pushback`); return; }
  if (!Array.isArray(p.lines) || p.lines.length !== 2 || !p.lines.every(str)) errs.push(`${at}: pushback needs exactly 2 lines`);
  else p.lines.forEach((x, i) => { if (words(x) > 40) errs.push(`${at}: pushback line ${i} has ${words(x)} words (max 40)`); });
  if (!str(p.model)) errs.push(`${at}: pushback model missing`);
  else if (words(p.model) > 70) errs.push(`${at}: pushback model has ${words(p.model)} words (max 70)`);
  if (!Array.isArray(p.rubric) || p.rubric.length !== 3 || !p.rubric.every(str)) errs.push(`${at}: pushback rubric needs exactly 3 lines`);
}

// tier: the lesson's level, from its place in a topic, else the module level.
function checkLesson(l, meta, lang, errs, tier = meta.level) {
  const at = `${lang} ${l.id}`;
  if (!str(l.title)) errs.push(`${at}: title missing`);
  const pre = l.pre || [];
  if (pre.length < 1 || pre.length > 2) errs.push(`${at}: needs 1–2 pre questions`);
  pre.forEach((qn, i) => {
    checkQuestion(qn, `${at} pre ${i}`, errs, lang);
    // the pre card is a single tap or a number; the puzzle kinds belong in recall and the banks
    if (qn && !['mc', 'num', 'best'].includes(kindOf(qn))) errs.push(`${at} pre ${i}: kind ${kindOf(qn)} is not supported in a pre question`);
  });
  // A split lesson (micro lessons) has its blocks in parts: 3 to 12 in all, and checkParts judges each part.
  const split = Array.isArray(l.parts);
  const teach = l.teach || [];
  if (split ? teach.length < 3 || teach.length > 12 : teach.length < 3 || teach.length > 5) errs.push(`${at}: needs ${split ? '3–12' : '3–5'} teach blocks`);
  teach.forEach((b, i) => {
    if (!str(b)) errs.push(`${at}: teach ${i} empty`);
    else if (words(b) > MAX_BLOCK_WORDS) errs.push(`${at}: teach ${i} has ${words(b)} words (max ${MAX_BLOCK_WORDS})`);
  });
  const ex = l.example || {};
  if (!['worked', 'faded'].includes(ex.kind)) errs.push(`${at}: example kind must be worked or faded`);
  if (ex.kind === 'faded' && tier < 3) errs.push(`${at}: faded example only at level 3–4`);
  if (ex.kind === 'worked' && tier >= 3) errs.push(`${at}: level 3–4 uses a faded example`);
  if (!str(ex.text)) errs.push(`${at}: example text missing`);
  if (ex.kind === 'faded' && !(str(ex.ask) && str(ex.reveal))) errs.push(`${at}: faded example needs ask and reveal`);
  if (!str(l.said)) errs.push(`${at}: said missing`);
  // the kernzin (17 Nov): optional during the rollout (tests/gist.test.js), one sentence of at most 25 words
  if ('gist' in l && !(str(l.gist) && words(l.gist) <= 25 && /[.!?]$/.test(l.gist.trim()))) errs.push(`${at}: gist must be one sentence of at most 25 words`);
  const recall = l.recall || [];
  if (split ? recall.length < 4 || recall.length > 8 : recall.length < 3 || recall.length > 5) errs.push(`${at}: needs ${split ? '4–8' : '3–5'} recall questions`);
  recall.forEach((qn, i) => checkQuestion(qn, `${at} recall ${i}`, errs, lang));
  // practice (#c): checks inside a part that are never spaced; only a split lesson has them
  if ('practice' in l) {
    const practice = l.practice;
    if (!split) errs.push(`${at}: practice questions belong to a split lesson (parts)`);
    else if (!Array.isArray(practice) || practice.length > 6) errs.push(`${at}: practice needs 0–6 questions`);
    else practice.forEach((qn, i) => checkQuestion(qn, `${at} practice ${i}`, errs, lang));
  }
  if (meta.questions && meta.questions[l.id] !== recall.length) errs.push(`${at}: recall count ${recall.length} differs from the index count ${meta.questions[l.id]}`);
  const s = l.situation || {};
  if (!(str(s.scene) && str(s.ask) && str(s.model))) errs.push(`${at}: situation needs scene, ask and model`);
  if (!Array.isArray(s.rubric) || s.rubric.length !== 3 || !s.rubric.every(str)) errs.push(`${at}: situation rubric needs exactly 3 lines`);
  if ('pushback' in s || meta.subject === 'pm') checkPushback(s.pushback, at, errs);
  if (!str(l.sayIt)) errs.push(`${at}: sayIt missing`);
  const terms = l.terms || [];
  if (terms.length < 2 || terms.length > 6 || !terms.every((x) => x && str(x.term) && str(x.def))) errs.push(`${at}: needs 2–6 terms with term and def`);
  if (strings(l).some((x) => /[<>]/.test(x))) errs.push(`${at}: no < or > allowed in text`);
  if ('figure' in l && !(typeof l.figure === 'string' && /^[a-z]+(\.[a-z0-9]+)+$/.test(l.figure))) errs.push(`${at}: figure must be an id like eng.flow.line`);
  // An explainer film, optionally opened at a start scene: eng.machining.turning#3.
  if ('film' in l && !(typeof l.film === 'string' && /^[a-z]+(\.[a-z0-9_]+)+(#[1-9])?$/.test(l.film))) errs.push(`${at}: film must be an id like eng.machining.turning, optionally #1–#9`);
}

// ---- Film split (design 2026-12-11, section 4): one film = one lesson ----
export const SPLIT_FILE = 'tests/fixtures/film-split-pending.json';
// A ratchet list: `listed` are the ids that may still break a rule, `found` maps each id that breaks it today to its
// message. A new breach fails with its message; a listed id that no longer breaks the rule fails too, so the list only shrinks.
export function ratchetProblems(file, key, listed, found, nowFine) {
  const errs = [];
  for (const [id, msg] of found) if (!listed.includes(id)) errs.push(msg);
  for (const id of listed) if (!found.has(id)) errs.push(`remove ${id} from ${file} ${key}: ${nowFine}`);
  return errs;
}

// The own film rule and the start scene rule on a list of lessons (one language). A lesson's film id, without #n, is
// the lesson's id unless it has filmShared: '<reason>'; a start scene #n is only for filmShared. pending: { lessons,
// startScenes } of film-split-pending.json (today's borrowers and start scenes; they only shrink).
export function filmOwnProblems(lessons, pending) {
  const errs = [];
  const borrow = new Map();
  const starts = new Map();
  for (const l of lessons) {
    const shared = 'filmShared' in l;
    if (shared && !(typeof l.filmShared === 'string' && l.filmShared.trim())) errs.push(`${l.id}: filmShared must be a non-empty reason string`);
    if (!l.film) { if (shared) errs.push(`${l.id}: filmShared without a film; remove it`); continue; }
    const [id, scene] = l.film.split('#');
    if (shared && id === l.id) errs.push(`${l.id}: shows its own film, so remove filmShared`);
    if (shared) continue;
    if (id !== l.id) borrow.set(l.id, `${l.id}: shows ${id}, not its own film (id ${l.id}). Give the lesson its own film, make it a text lesson, or add filmShared: '<reason>'`);
    if (scene) starts.set(l.film, `${l.id}: film ${l.film} starts at a scene; an own film starts at its beginning (only filmShared lessons may use #n)`);
  }
  return [...errs,
    ...ratchetProblems(SPLIT_FILE, 'lessons', pending.lessons, borrow, 'it now shows its own film (or has none)'),
    ...ratchetProblems(SPLIT_FILE, 'startScenes', pending.startScenes, starts, 'it no longer starts at a scene')];
}

// ---- Clarity standard (docs/superpowers/specs/2026-12-12-clarity-standard.md, rule 3) ----
// A lesson never points at text the learner was not shown. The phrases below always point somewhere else;
// a "same formula" is fine only when the formula stands earlier in the same text (an "=" before it).
// Ratchet: DANGLING_FILE lists today's hits as "<lang> <lessonId>"; the list only shrinks.
export const DANGLING_FILE = 'tests/fixtures/dangling-pending.json';
const DANGLING = {
  nl: [/\b(?:de)?zelfde formule\b/i, /\b(?:zie|zoals) hierboven\b/i, /\bzoals eerder (?:gezegd|genoemd|uitgelegd|beschreven)\b/i, /\beerder genoemde?\b/i, /\bzoals gezegd\b/i],
  en: [/\bthe same formula\b/i, /\bsee above\b/i, /\bas (?:shown|said|described) above\b/i, /\bas (?:mentioned|explained|said) (?:earlier|before|above)\b/i, /\bmentioned earlier\b/i],
};
const SAME_FORMULA = /zelfde formule|same formula/i;
// The dangling phrases in one lesson (flat or split), in the lesson's language; [] when there are none.
export function danglingRefs(l, lang) {
  const hits = [];
  const flat = flatLesson(l);
  const whys = (l.parts || []).flatMap((p) => [...((p && p.why) || []), ...((p && p.whyMore) || []), ...((p && p.simpler) || [])]).filter((x) => typeof x === 'string');
  for (const s of new Set([...strings({ ...flat, parts: undefined }), ...whys])) {
    for (const re of DANGLING[lang] || []) {
      const m = re.exec(s);
      if (!m) continue;
      if (SAME_FORMULA.test(m[0]) && s.slice(0, m.index).includes('=')) continue;
      hits.push(m[0]);
      break; // one hit per text is enough
    }
  }
  return [...new Set(hits)];
}
// found: Map "<lang> <lessonId>" → message, pending: the ratchet list.
export function danglingProblems(found, pending) {
  return ratchetProblems(DANGLING_FILE, 'lessons', pending, found, 'it no longer points at text the learner was not shown');
}

// ---- Micro lessons (design 2026-12-10, section 5) ----
const PART_ID = /^[a-z0-9]+$/;
const MAX_PART_TITLE_WORDS = 6;
const GAP_WORD_MAX = 20;
const ORDER_MAX_ITEMS = 5;
const MATCH_MAX_PAIRS = 4;
export const MAX_LESSON_CALC = 1; // Merijn, 10 Dec (Q1 B): at most one basic one-step sum per Engineering lesson ...
export const MAX_MODULE_CALC = 4; // ... and four per module

// A calculation item: kind num, or a gap whose answer is a number (Engineering banks and lessons are capped).
export const calcItems = (items) => (items || []).filter((q) => q && typeof q === 'object' && (kindOf(q) === 'num'
  || (kindOf(q) === 'gap' && Array.isArray(q.accept) && /^\s*-?\d+(?:[.,]\d+)?\s*$/.test(String(q.accept[0] ?? '')))));

// The calculation items of a lesson: pre, recall and practice.
const lessonCalcs = (l) => calcItems([...(l.pre || []), ...(l.recall || []), ...(l.practice || [])]).length;

// The questions a split lesson asks, kind by kind: the mix rules of design 4.2.
function checkKindMix(l, at, errs) {
  const qs = [...(l.recall || []), ...(l.practice || [])].filter((q) => q && typeof q === 'object');
  if (!qs.length) return;
  const kinds = qs.map((q) => kindOf(q));
  if (new Set(kinds).size < 3) errs.push(`${at}: needs at least 3 different question kinds across recall and practice (has ${[...new Set(kinds)].join(', ')})`);
  if (kinds.filter((k) => ['all', 'order', 'match', 'gap'].includes(k)).length < 2) errs.push(`${at}: needs at least 2 questions of kind all, order, match or gap`);
  const typed = kinds.filter((k) => k === 'gap' || k === 'num').length;
  if ((qs.length - typed) / qs.length < 0.8) errs.push(`${at}: at most 20 percent of the questions may need typing (gap, num); ${typed} of ${qs.length} do`);
  if (kinds.filter((k) => k === 'gap').length > 1) errs.push(`${at}: at most 1 gap question per lesson`);
  qs.forEach((q, i) => {
    const k = kindOf(q);
    const name = `${at} ${i < (l.recall || []).length ? `recall ${i}` : `practice ${i - (l.recall || []).length}`}`;
    if (k === 'gap' && Array.isArray(q.accept) && q.accept.some((a) => typeof a !== 'string' || /\s/.test(a.trim()) || a.trim().length > GAP_WORD_MAX)) errs.push(`${name}: a gap answer is one word of at most ${GAP_WORD_MAX} characters`);
    if (k === 'order' && Array.isArray(q.items) && q.items.length > ORDER_MAX_ITEMS) errs.push(`${name}: an order question has at most ${ORDER_MAX_ITEMS} items on a phone`);
    if (k === 'match' && Array.isArray(q.pairs) && q.pairs.length > MATCH_MAX_PAIRS) errs.push(`${name}: a match question has at most ${MATCH_MAX_PAIRS} pairs on a phone`);
  });
}

// ---- Voice parts (Speaking pilot, design 4.2) ----
// A part may carry a `voice` take: he records, sees the picture, listens back and ticks a self-check.
// It never fails on a measured number. The fixed lists live here and in i18n (voice_check_<id>).
export const VOICE_KINDS = ['read', 'hold', 'glide', 'free', 'shadow'];
export const VOICE_MEASURES = ['pauses', 'pace', 'phrases', 'pitch', 'volume', 'endings', 'phonation'];
export const VOICE_CHECKS = ['calmPace', 'pauseAtMarks', 'pauseAtKey', 'fewFillers', 'wholePhrases', 'slowKey', 'twoCounts', 'clearEnd', 'heardBack', 'steadyTone', 'keyWord', 'fallEnd', 'lowerSlower', 'moreMelody'];
export const VOICE_COMPARE = ['previous', 'baseline', 'none'];
export const VOICE_SECONDS = [5, 120];

export function checkVoice(v, w, errs) {
  if (!v || typeof v !== 'object' || Array.isArray(v)) { errs.push(`${w}: voice must be an object`); return; }
  if (!VOICE_KINDS.includes(v.kind)) errs.push(`${w}: voice kind must be one of ${VOICE_KINDS.join(', ')}`);
  if ((v.kind === 'read' || v.kind === 'shadow') && !str(v.text)) errs.push(`${w}: a ${v.kind} voice part needs text`);
  if (v.kind !== 'read' && v.kind !== 'shadow' && 'text' in v) errs.push(`${w}: only read and shadow take text`);
  if (!(Number.isInteger(v.seconds) && v.seconds >= VOICE_SECONDS[0] && v.seconds <= VOICE_SECONDS[1])) errs.push(`${w}: voice seconds must be a whole number from ${VOICE_SECONDS[0]} to ${VOICE_SECONDS[1]}`);
  if (!Array.isArray(v.measure) || !v.measure.length || !v.measure.every((m) => VOICE_MEASURES.includes(m)) || !distinct(v.measure)) errs.push(`${w}: voice measure must list known measures (${VOICE_MEASURES.join(', ')})`);
  if (!Array.isArray(v.check) || !v.check.length || v.check.length > 3 || !v.check.every((c) => VOICE_CHECKS.includes(c)) || !distinct(v.check)) errs.push(`${w}: voice check must list 1 to 3 known self-check items (${VOICE_CHECKS.join(', ')})`);
  if ('compare' in v && !VOICE_COMPARE.includes(v.compare)) errs.push(`${w}: voice compare must be one of ${VOICE_COMPARE.join(', ')}`);
  for (const k of Object.keys(v)) if (!['kind', 'text', 'seconds', 'measure', 'check', 'compare', 'baseline'].includes(k)) errs.push(`${w}: unknown voice field ${k}`);
  if ('baseline' in v && v.baseline !== true) errs.push(`${w}: voice baseline must be true`);
}

// Every lesson of the voice module has at least one voice part, and en and nl agree on them.
export function checkVoiceModule(en, nl, meta) {
  const errs = [];
  if (meta.id !== 'speak.voice') return errs;
  for (const [lang, file] of [['en', en], ['nl', nl]]) {
    for (const l of (file && file.lessons) || []) {
      if (!l || !Array.isArray(l.parts)) continue;
      if (!l.parts.some((p) => p && p.voice)) errs.push(`${lang} ${l.id}: a lesson of the voice module has at least one voice part`);
    }
  }
  for (const id of meta.lessons) {
    const a = ((en && en.lessons) || []).find((l) => l && l.id === id);
    const b = ((nl && nl.lessons) || []).find((l) => l && l.id === id);
    if (!a || !b || !Array.isArray(a.parts) || !Array.isArray(b.parts)) continue;
    const shape = (l) => JSON.stringify(l.parts.map((p) => (p.voice ? [p.voice.kind, p.voice.seconds, p.voice.measure, p.voice.check, p.voice.compare || null, !!p.voice.baseline] : null)));
    if (shape(a) !== shape(b)) errs.push(`${id}: voice parts differ between en and nl (kind, seconds, measure, check, compare and baseline must match)`);
  }
  return errs;
}

// ---- The why (design 2026-12-12-why-design.md, sections 5 and 6) ----
// Every teach block of a split lesson opens with a why: `why[k]`, one to three sentences of 6 to 40 words, and
// optionally `whyMore[k]` (null or up to 50 words) behind "Waarom precies". They sit next to `teach` as parallel
// arrays, so the teach strings stay as film fingerprints and bank quotes pin them.
export const WHY_FILE = 'tests/fixtures/why-pending.json';
const WHY_MIN_WORDS = 6;
const WHY_MAX_WORDS = 40;
const WHY_MORE_MAX_WORDS = 50;
const sentences = (s) => String(s).trim().split(/(?<=[.!?])\s+/).filter(Boolean);
const plain = (s) => String(s).toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, '').replace(/\s+/g, ' ').trim();
// required: false for a lesson still on the ratchet list; a why that is there is always checked.
export function checkWhy(p, w, errs, required = true) {
  const teach = Array.isArray(p.teach) ? p.teach : [];
  const has = p.why !== undefined;
  if (!teach.length) {
    if (has || p.whyMore !== undefined) errs.push(`${w}: a part with no teach blocks has no why (the example asks its own question)`);
    return;
  }
  if (!has) {
    if (required) errs.push(`${w}: why missing; every teach block opens with its why`);
  } else if (!Array.isArray(p.why) || p.why.length !== teach.length) errs.push(`${w}: why needs ${teach.length} entries, one per teach block`);
  else {
    p.why.forEach((x, k) => {
      if (!str(x)) { errs.push(`${w}: why ${k} empty`); return; }
      const n = words(x);
      if (n < WHY_MIN_WORDS || n > WHY_MAX_WORDS) errs.push(`${w}: why ${k} has ${n} words (${WHY_MIN_WORDS}–${WHY_MAX_WORDS})`);
      const ss = sentences(x);
      if (ss.length > 3) errs.push(`${w}: why ${k} has ${ss.length} sentences (at most 3)`);
      if (!/[.?]$/.test(x.trim())) errs.push(`${w}: why ${k} must end with . or ?`);
      const first = sentences(String(teach[k]).split(/\n\s*\n/)[0])[0];
      if (first && ss.some((y) => plain(y) === plain(first))) errs.push(`${w}: why ${k} repeats the first sentence of its block; give the cause behind it instead`);
    });
  }
  if (p.whyMore !== undefined) {
    if (!Array.isArray(p.whyMore) || p.whyMore.length !== teach.length) errs.push(`${w}: whyMore needs ${teach.length} entries, one per teach block (null where there is none)`);
    else p.whyMore.forEach((x, k) => {
      if (x === null) return;
      if (!str(x)) errs.push(`${w}: whyMore ${k} must be null or a text`);
      else if (words(x) > WHY_MORE_MAX_WORDS) errs.push(`${w}: whyMore ${k} has ${words(x)} words (max ${WHY_MORE_MAX_WORDS})`);
      else if (!(Array.isArray(p.why) && str(p.why[k]))) errs.push(`${w}: whyMore ${k} needs a why next to it`);
    });
  }
}
// ---- "Snap ik niet": the simpler text (help ladder design 2026-12-12, section 5) ----
// `simpler[k]` sits next to `teach`, `why` and `whyMore`: null, or 20 to 60 words in at most two paragraphs with one
// everyday comparison. It explains the same thing with fewer terms and adds no new numbers. Written only on demand.
const SIMPLER_MIN_WORDS = 20;
const SIMPLER_MAX_WORDS = 60;
const SIMPLER_MAX_OVERLAP = 0.6;
const numbersIn = (s) => (String(s).match(/\d+(?:[.,]\d+)?/g) || []).map((x) => x.replace(',', '.'));
const trigrams = (s) => { const w = plain(s).split(' ').filter(Boolean); const out = new Set(); for (let i = 0; i + 2 < w.length; i++) out.add(w.slice(i, i + 3).join(' ')); return out; };
export function checkSimpler(p, w, errs) {
  if (p.simpler === undefined) return;
  const teach = Array.isArray(p.teach) ? p.teach : [];
  if (!teach.length) { errs.push(`${w}: a part with no teach blocks has no simpler text`); return; }
  if (!Array.isArray(p.simpler) || p.simpler.length !== teach.length) { errs.push(`${w}: simpler needs ${teach.length} entries, one per teach block (null where there is none)`); return; }
  p.simpler.forEach((x, k) => {
    if (x === null) return;
    if (!str(x)) { errs.push(`${w}: simpler ${k} must be null or a text`); return; }
    const n = words(x);
    if (n < SIMPLER_MIN_WORDS || n > SIMPLER_MAX_WORDS) errs.push(`${w}: simpler ${k} has ${n} words (${SIMPLER_MIN_WORDS}–${SIMPLER_MAX_WORDS})`);
    const paras = String(x).trim().split(/\n\s*\n/).filter((y) => y.trim());
    if (paras.length > 2) errs.push(`${w}: simpler ${k} has ${paras.length} paragraphs (at most 2)`);
    if (/[<>*_#`]|\]\(/.test(x)) errs.push(`${w}: simpler ${k} must be plain text, no markup`);
    if (!/[.?]$/.test(x.trim())) errs.push(`${w}: simpler ${k} must end with . or ?`);
    const block = String(teach[k]);
    if (plain(x) === plain(block)) errs.push(`${w}: simpler ${k} is a copy of its block`);
    const tg = trigrams(x);
    if (tg.size) {
      const own = trigrams(block);
      const shared = [...tg].filter((g) => own.has(g)).length / tg.size;
      if (shared >= SIMPLER_MAX_OVERLAP) errs.push(`${w}: simpler ${k} shares ${Math.round(shared * 100)}% of its word groups with its block; say it with a comparison, not the same words`);
    }
    const known = new Set([...numbersIn(block), ...numbersIn(Array.isArray(p.why) ? p.why[k] : '')]);
    const fresh = [...new Set(numbersIn(x))].filter((y) => !known.has(y));
    if (fresh.length) errs.push(`${w}: simpler ${k} brings new numbers (${fresh.join(', ')}); every number must stand in its block or its why`);
  });
}
// Does every part of a split lesson that has teach blocks have its why? (An unsplit lesson gets its why when it is split.)
export function whyComplete(l) {
  if (!l || !Array.isArray(l.parts)) return true;
  return l.parts.every((p) => !p || !Array.isArray(p.teach) || !p.teach.length || (Array.isArray(p.why) && p.why.length === p.teach.length && p.why.every(str)));
}
// found: Map lessonId → message for each split lesson without its full why; pending: the ratchet list. It only shrinks.
export function whyProblems(found, pending) {
  return ratchetProblems(WHY_FILE, 'lessons', pending, found, 'it now has every why');
}

// One split lesson, raw (as written, with `parts`). meta.parts of the index must list the same ids in the same order.
// whyPending: the lessons still on tests/fixtures/why-pending.json; given, a lesson not on it must have every why.
export function checkParts(l, meta, lang, errs, whyPending = undefined) {
  const at = `${lang} ${l.id}`;
  const parts = l.parts;
  if (!Array.isArray(parts)) { errs.push(`${at}: parts must be an array`); return; }
  // flatLesson derives these from the parts, so a lesson-level copy as written would be silently dropped.
  // (A lesson that came through loadModule carries exactly the derived ones, which is fine.)
  const derived = flatLesson(l);
  for (const k of ['teach', 'example', 'pictures']) if (k in l && JSON.stringify(l[k]) !== JSON.stringify(derived[k])) errs.push(`${at}: has its own ${k}; in a split lesson teach, example and pictures belong in the parts`);
  if (parts.length < 3 || parts.length > 8) errs.push(`${at}: needs 3–8 parts (has ${parts.length})`);
  const ids = parts.map((p) => p && p.id);
  ids.forEach((id) => { if (typeof id !== 'string' || !PART_ID.test(id)) errs.push(`${at}: part id ${JSON.stringify(id)} must match [a-z0-9]+`); });
  if (new Set(ids).size !== ids.length) errs.push(`${at}: duplicate part id`);
  const indexed = meta && meta.parts && meta.parts[l.id];
  if (!Array.isArray(indexed)) errs.push(`${at}: has parts but the index has no parts for it (meta.parts)`);
  else if (indexed.join() !== ids.join()) errs.push(`${at}: part ids [${ids.join(', ')}] differ from the index [${indexed.join(', ')}]; same ids in the same order`);
  const recallN = (l.recall || []).length;
  const practiceN = (l.practice || []).length;
  const asked = new Map();
  let examples = 0;
  let films = 0;
  parts.forEach((p, i) => {
    const w = `${at} part ${i}${typeof (p && p.id) === 'string' ? ` (${p.id})` : ''}`;
    if (!p || typeof p !== 'object') { errs.push(`${w}: must be an object`); return; }
    if (!str(p.title)) errs.push(`${w}: title missing`);
    else if (words(p.title) > MAX_PART_TITLE_WORDS) errs.push(`${w}: title has ${words(p.title)} words (max ${MAX_PART_TITLE_WORDS})`);
    const teach = p.teach === undefined ? [] : p.teach;
    if (!Array.isArray(teach) || teach.length > 2) errs.push(`${w}: teach needs 1 or 2 blocks`);
    else {
      if (!teach.length && !p.example) errs.push(`${w}: needs 1 or 2 teach blocks, or the example`);
      teach.forEach((b, k) => {
        if (!str(b)) errs.push(`${w}: teach ${k} empty`);
        else if (words(b) > MAX_BLOCK_WORDS) errs.push(`${w}: teach ${k} has ${words(b)} words (max ${MAX_BLOCK_WORDS})`);
      });
    }
    if ('example' in p) examples += 1;
    if ('film' in p) {
      if (p.film !== true) errs.push(`${w}: film must be true`);
      else films += 1;
    }
    if ('voice' in p) checkVoice(p.voice, w, errs);
    checkWhy(p, w, errs, Array.isArray(whyPending) && !whyPending.includes(l.id));
    checkSimpler(p, w, errs);
    const ask = p.ask;
    if (!Array.isArray(ask) || ask.length < 1 || ask.length > 3) { errs.push(`${w}: ask needs 1 to 3 questions`); return; }
    let hasRecall = false;
    for (const ref of ask) {
      const m = typeof ref === 'string' && /^([rc])(\d+)$/.exec(ref);
      if (!m) { errs.push(`${w}: ask ${JSON.stringify(ref)} must look like r0 (recall) or c0 (practice)`); continue; }
      const n = Number(m[2]);
      if (n >= (m[1] === 'r' ? recallN : practiceN)) errs.push(`${w}: ask ${ref} does not exist (${m[1] === 'r' ? `${recallN} recall` : `${practiceN} practice`} questions)`);
      asked.set(ref, (asked.get(ref) || 0) + 1);
      if (m[1] === 'r') hasRecall = true;
    }
    if (!hasRecall) errs.push(`${w}: asks no recall question; every part feeds the review queue with at least one`);
  });
  if (examples !== 1) errs.push(`${at}: exactly one part has the example (has ${examples})`);
  if (films > 1) errs.push(`${at}: at most one part has film: true`);
  if (films && !l.film) errs.push(`${at}: a part has film: true but the lesson has no film`);
  if (l.film && films !== 1) errs.push(`${at}: a lesson with a film needs exactly one part with film: true (has ${films})`);
  for (let n = 0; n < recallN; n++) if ((asked.get(`r${n}`) || 0) !== 1) errs.push(`${at}: recall r${n} must be asked by exactly one part (asked ${asked.get(`r${n}`) || 0} times)`);
  for (let n = 0; n < practiceN; n++) if ((asked.get(`c${n}`) || 0) !== 1) errs.push(`${at}: practice c${n} must be asked by exactly one part (asked ${asked.get(`c${n}`) || 0} times)`);
  if (recallN < 4 || recallN > 8) errs.push(`${at}: a split lesson needs 4–8 recall questions (has ${recallN})`);
  if (meta && meta.questions && meta.questions[l.id] !== recallN) errs.push(`${at}: recall count ${recallN} differs from the index count ${meta.questions[l.id]}`);
  checkKindMix(l, at, errs);
}

// Engineering lessons have no advanced calculations (Merijn, 7 and 10 Dec). A split lesson has at most MAX_LESSON_CALC
// calculation items, and a module whose lessons are all split at most MAX_MODULE_CALC. pending: the ids of unsplit
// Engineering lessons that are over the cap today (tests/fixtures/lesson-calc-pending.json): a ratchet that only
// shrinks. A split lesson may never be on it, an unsplit one is on it exactly while it is over the cap.
// Projects (pm.*) is exempt. lessons: the module's lessons in one language.
export function lessonCalcProblems(lessons, meta, lang, pending = []) {
  if (!meta || !String(meta.id).startsWith('eng.')) return [];
  const errs = [];
  const own = (lessons || []).filter((l) => l && meta.lessons.includes(l.id));
  for (const l of own) {
    const n = lessonCalcs(l);
    const listed = pending.includes(l.id);
    const split = Array.isArray(l.parts);
    if (split && listed) errs.push(`${lang} ${l.id}: is split, so it may not be in lesson-calc-pending.json; remove it from the list`);
    else if (split && n > MAX_LESSON_CALC) errs.push(`${lang} ${l.id}: ${n} calculation items; a split Engineering lesson has at most ${MAX_LESSON_CALC} (num items and gaps with a number as answer). Turn the rest into explanation questions`);
    else if (!split && n > MAX_LESSON_CALC && !listed) errs.push(`${lang} ${l.id}: ${n} calculation items and not in lesson-calc-pending.json; a new lesson has at most ${MAX_LESSON_CALC}`);
    else if (!split && n <= MAX_LESSON_CALC && listed) errs.push(`${lang} ${l.id}: is in lesson-calc-pending.json but is within the cap; remove it from the list`);
  }
  if (own.length && own.every((l) => Array.isArray(l.parts))) {
    const total = own.reduce((a, l) => a + lessonCalcs(l), 0);
    if (total > MAX_MODULE_CALC) errs.push(`${lang} ${meta.id}: ${total} calculation items in the module; at most ${MAX_MODULE_CALC}`);
  }
  return errs;
}

const TOPIC_ID = /^[a-z0-9]+$/;

// A pilot module's topics still to be written (Speaking): 1 to 4 of them, each a slug id (not one of the
// written topics) with a title in en and nl. A module with `coming: true` has no lessons at all and lists
// its 4 topics here; it has no files, so nothing else of it is checked.
export function checkComing(meta) {
  const errs = [];
  const coming = meta && meta.comingTopics;
  if (meta && meta.coming === true) {
    if (Array.isArray(meta.lessons) && meta.lessons.length) errs.push(`${meta.id}: a coming module has no lessons`);
    if (Array.isArray(meta.topics) && meta.topics.length) errs.push(`${meta.id}: a coming module has no topics yet (list them in comingTopics)`);
    if (!Array.isArray(coming) || coming.length < 2) errs.push(`${meta.id}: a coming module lists its topics in comingTopics`);
  }
  if (coming === undefined) return errs;
  if (!Array.isArray(coming)) return [...errs, `${meta.id}: comingTopics must be a list`];
  const written = new Set((Array.isArray(meta.topics) ? meta.topics : []).map((t) => t && t.id));
  const seen = new Set();
  for (const t of coming) {
    const id = t && t.id;
    if (typeof id !== 'string' || !TOPIC_ID.test(id)) errs.push(`${meta.id}: coming topic id ${id} must match [a-z0-9]+`);
    else if (seen.has(id) || written.has(id)) errs.push(`${meta.id}: coming topic ${id} is a duplicate or already written`);
    seen.add(id);
    if (!(t && t.title && str(t.title.en) && str(t.title.nl))) errs.push(`${meta.id}: coming topic ${id} needs a title in en and nl`);
  }
  return errs;
}

// v17: a module's intro film, played at the top of the module before its
// topics. Named after the module, and always from the start.
export function checkIntro(meta) {
  if (!meta || !('intro' in meta)) return [];
  return meta.intro === `${meta.id}.intro` ? [] : [`${meta && meta.id}: intro must be '${meta && meta.id}.intro'`];
}

// v17: the fields of the course index. Each is `<subject>.field.<slug>` with a
// title and blurb in both languages and modules of its own subject; a module sits
// in one field only; a subject that has fields has all its modules in them; a
// field's film, when set, is its own id. Pure.
export function checkFields(fields, modules) {
  const errs = [];
  const seen = new Map();
  const bySubject = new Set();
  for (const f of Array.isArray(fields) ? fields : []) {
    const at = `field ${f && f.id}`;
    if (!f || typeof f.id !== 'string' || !new RegExp(`^${f.subject}\\.field\\.[a-z0-9]+$`).test(f.id)) { errs.push(`${at}: id must be <subject>.field.<slug>`); continue; }
    bySubject.add(f.subject);
    for (const key of ['title', 'blurb']) {
      if (!f[key] || !str(f[key].en) || !str(f[key].nl)) errs.push(`${at}: ${key} needs en and nl`);
    }
    if ('film' in f && f.film !== f.id) errs.push(`${at}: film must be the field's own id`);
    for (const id of Array.isArray(f.modules) ? f.modules : []) {
      const m = modules.find((x) => x.id === id);
      if (!m) { errs.push(`${at}: unknown module ${id}`); continue; }
      if (m.subject !== f.subject) errs.push(`${at}: ${id} is not in subject ${f.subject}`);
      if (seen.has(id)) errs.push(`${at}: ${id} is in two fields (${seen.get(id)} and ${f.id})`);
      else seen.set(id, f.id);
    }
  }
  for (const subject of bySubject) {
    for (const m of modules.filter((x) => x.subject === subject)) {
      if (!seen.has(m.id)) errs.push(`${subject}: module ${m.id} has no field`);
    }
  }
  return errs;
}

// The bounding box [x0, y0, x1, y1] of an absolute SVG path (M L H V Q C A Z),
// or null when it has no points. Control points count: zones are drawn with
// plain rounded corners, so the box is the zone's extent.
export function pathBox(d) {
  const tokens = String(d || '').match(/[A-Za-z]|-?\d*\.?\d+(?:e-?\d+)?/g) || [];
  const xs = [];
  const ys = [];
  const pairs = { M: 1, L: 1, T: 1, Q: 2, C: 3 };
  let cmd = '';
  let i = 0;
  while (i < tokens.length) {
    if (/[A-Za-z]/.test(tokens[i])) { cmd = tokens[i++]; continue; }
    if (cmd === 'H') xs.push(+tokens[i++]);
    else if (cmd === 'V') ys.push(+tokens[i++]);
    else if (cmd === 'A') { xs.push(+tokens[i + 5]); ys.push(+tokens[i + 6]); i += 7; }
    else if (pairs[cmd]) {
      for (let k = 0; k < pairs[cmd]; k++) { xs.push(+tokens[i++]); ys.push(+tokens[i++]); }
    } else i++;
  }
  return xs.length && ys.length ? [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)] : null;
}

// v17: a subject map. Every module of the subject is exactly one place, no
// place names an unknown module, each place sits inside the zone of its
// module's field, is at least 44 px wide and high on a 390 px screen, and no
// two places overlap. Pure.
export function checkMap(map, modules, fields) {
  const errs = [];
  const view = (map && map.view) || {};
  const places = Array.isArray(map && map.places) ? map.places : [];
  const zones = Array.isArray(map && map.zones) ? map.zones : [];
  const mine = modules.filter((m) => m.subject === map.subject);
  const seen = new Set();
  for (const p of places) {
    const at = `map ${map.subject}: place ${p.module}`;
    if (!mine.some((m) => m.id === p.module)) { errs.push(`${at}: not a module of ${map.subject}`); continue; }
    if (seen.has(p.module)) errs.push(`${at}: placed twice`);
    seen.add(p.module);
    if (p.w * 390 / view.w < 44 || p.h * 390 / view.w < 44) errs.push(`${at}: under 44 px at 390 px wide`);
    const field = (fields || []).find((f) => f.modules.includes(p.module));
    const zone = field && zones.find((z) => z.field === field.id);
    const box = zone && pathBox(zone.path);
    if (!field) errs.push(`${at}: module has no field`);
    else if (!box) errs.push(`${at}: no zone for ${field.id}`);
    else if (p.x < box[0] || p.y < box[1] || p.x + p.w > box[2] || p.y + p.h > box[3]) errs.push(`${at}: outside the zone of ${field.id}`);
  }
  for (const m of mine) if (!seen.has(m.id)) errs.push(`map ${map.subject}: module ${m.id} has no place`);
  for (let a = 0; a < places.length; a++) {
    for (let b = a + 1; b < places.length; b++) {
      const p = places[a];
      const q = places[b];
      if (p.x < q.x + q.w && q.x < p.x + p.w && p.y < q.y + q.h && q.y < p.y + p.h) errs.push(`map ${map.subject}: ${p.module} overlaps ${q.module}`);
    }
  }
  if (map.phases !== undefined || map.toolbox !== undefined) errs.push(...checkPhases(map, mine, places));
  return errs;
}

// D2 (DMAIC road): the phase rule. Phases are optional; when a map has them, every phase has a
// slug id used once, a label in en and nl, a letter (may be empty) and at least one module; every
// phase module is a module of the subject and on the road (the legs of `routes`, in order); no
// module is in two phases; the phases follow road order; only the start of the road may go
// without a phase. A `toolbox` holds placed modules that serve every phase: off the road, in no phase.
function checkPhases(map, mine, places) {
  const errs = [];
  const at = `map ${map.subject}`;
  const road = [...new Set((map.routes || []).flat())];
  const phases = map.phases === undefined ? [] : map.phases;
  if (!Array.isArray(phases)) return [`${at}: phases must be a list`];
  const ids = new Set();
  const inPhase = new Set();
  let last = -1;
  for (const ph of phases) {
    const id = ph && ph.id;
    if (typeof id !== 'string' || !TOPIC_ID.test(id)) errs.push(`${at}: phase id ${id} must match [a-z0-9]+`);
    else if (ids.has(id)) errs.push(`${at}: phase ${id} is listed twice (duplicate id)`);
    ids.add(id);
    if (!(ph && ph.label && str(ph.label.en) && str(ph.label.nl))) errs.push(`${at}: phase ${id} needs a label in en and nl`);
    if (!(ph && typeof ph.letter === 'string')) errs.push(`${at}: phase ${id} needs a letter (may be empty)`);
    const list = ph && Array.isArray(ph.modules) ? ph.modules : [];
    if (!list.length) errs.push(`${at}: phase ${id} has no module`);
    for (const m of list) {
      if (!mine.some((x) => x.id === m)) { errs.push(`${at}: phase ${id}: ${m} is not a module of ${map.subject}`); continue; }
      if (inPhase.has(m)) { errs.push(`${at}: phase ${id}: ${m} is in more than one phase (or twice)`); continue; }
      inPhase.add(m);
      const i = road.indexOf(m);
      if (i < 0) { errs.push(`${at}: phase ${id}: ${m} is not on the road`); continue; }
      if (i < last) errs.push(`${at}: phase ${id}: ${m} is out of road order`);
      last = Math.max(last, i);
    }
  }
  if (phases.length) {
    const first = road.findIndex((m) => inPhase.has(m));
    for (const m of road.slice(Math.max(first, 0))) if (!inPhase.has(m)) errs.push(`${at}: road module ${m} has no phase (only the start of the road may go without)`);
  }
  const box = map.toolbox;
  if (box !== undefined) {
    if (!(box && box.label && str(box.label.en) && str(box.label.nl))) errs.push(`${at}: the toolbox needs a label in en and nl`);
    if (!(box && Array.isArray(box.modules) && box.modules.length)) errs.push(`${at}: the toolbox needs a list of at least one module`);
    for (const m of box && Array.isArray(box.modules) ? box.modules : []) {
      if (!mine.some((x) => x.id === m)) errs.push(`${at}: toolbox: ${m} is not a module of ${map.subject}`);
      else if (!places.some((p) => p.module === m)) errs.push(`${at}: toolbox: ${m} has no place`);
      else if (road.includes(m) || inPhase.has(m)) errs.push(`${at}: toolbox: ${m} is on the road or in a phase`);
    }
  }
  return errs;
}

// The topic table of a topic module: 2–8 topics, each a slug id unique in the
// module, a title in both languages and exactly 4 distinct lessons as levels
// 1–4; every lesson in exactly one topic; lessons in topic order.
export function checkTopics(meta) {
  const errs = [];
  const topics = meta && meta.topics;
  // A pilot module (Speaking) with comingTopics may have written only one topic so far; the others are listed as coming.
  const written = Array.isArray(meta && meta.comingTopics) && meta.comingTopics.length ? 1 : 2;
  if (!Array.isArray(topics) || topics.length < written || topics.length + ((meta && meta.comingTopics) || []).length > 8) {
    errs.push(`${meta && meta.id}: needs ${written}–8 topics`);
    if (!Array.isArray(topics)) return errs;
  }
  const lessons = (meta && meta.lessons) || [];
  const seen = new Set();
  const where = new Map();
  for (const t of topics) {
    const id = t && t.id;
    if (typeof id !== 'string' || !TOPIC_ID.test(id)) errs.push(`${meta.id}: topic id ${id} must match [a-z0-9]+`);
    else if (seen.has(id)) errs.push(`${meta.id}: duplicate topic id ${id}`);
    seen.add(id);
    if (!(t && t.title && str(t.title.en) && str(t.title.nl))) errs.push(`${meta.id}: topic ${id} needs a title in en and nl`);
    const levels = (t && t.levels) || [];
    if (!Array.isArray(levels) || levels.length !== 4 || new Set(levels).size !== 4) errs.push(`${meta.id}: topic ${id} needs exactly 4 levels`);
    for (const lid of Array.isArray(levels) ? levels : []) {
      if (!lessons.includes(lid)) errs.push(`${meta.id}: level ${lid} of topic ${id} is not in lessons`);
      where.set(lid, [...(where.get(lid) || []), id]);
    }
  }
  for (const lid of lessons) {
    const n = (where.get(lid) || []).length;
    if (n === 0) errs.push(`${meta.id}: lesson ${lid} is in no topic`);
    else if (n > 1) errs.push(`${meta.id}: lesson ${lid} is in more than one topic`);
  }
  if (lessons.join() !== topics.flatMap((t) => (t && Array.isArray(t.levels) ? t.levels : [])).join()) errs.push(`${meta.id}: lessons must follow topic order`);
  return errs;
}

// Lesson id -> its level in its topic (topic modules only).
function tiersOf(meta) {
  const tiers = new Map();
  for (const t of Array.isArray(meta.topics) ? meta.topics : []) ((t && t.levels) || []).forEach((id, i) => { if (!tiers.has(id)) tiers.set(id, i + 1); });
  return tiers;
}

// en/nl parity of the v18 kinds: the same kind per slot; best has the key and
// the runner-up at the same positions; all has the same key positions; order
// the same item count; match the same pair count. gap accept lists are free.
export function checkKindParity(qa, qb, where, errs) {
  if (!qa || !qb) return;
  if (kindOf(qa) !== kindOf(qb)) { errs.push(`${where}: kind differs between en and nl (${kindOf(qa)} / ${kindOf(qb)})`); return; }
  const kind = kindOf(qa);
  const at = (q, k) => (Array.isArray(q.options) ? q.options.indexOf(q[k]) : -1);
  if (kind === 'best' && at(qa, 'close') !== at(qb, 'close')) errs.push(`${where}: runner-up position differs between en and nl`);
  if (kind === 'all') {
    const keys = (q) => (Array.isArray(q.options) && Array.isArray(q.answers) ? q.options.map((o, i) => (q.answers.includes(o) ? i : -1)).filter((i) => i >= 0).join() : '');
    if ((qa.options || []).length !== (qb.options || []).length) errs.push(`${where}: option counts differ between en and nl`);
    else if (keys(qa) !== keys(qb)) errs.push(`${where}: answer positions differ between en and nl`);
  }
  if (kind === 'order' && (qa.items || []).length !== (qb.items || []).length) errs.push(`${where}: item counts differ between en and nl`);
  if (kind === 'match' && (qa.pairs || []).length !== (qb.pairs || []).length) errs.push(`${where}: pair counts differ between en and nl`);
  if (kind === 'gap' && !!(qa.choices) !== !!(qb.choices)) errs.push(`${where}: word bank in one language only`);
}

// Across a module the select-all items may not all have the same number of
// keys, or "always two" becomes a tell.
export function checkSelectAllSpread(lessons, lang, errs) {
  const counts = [];
  for (const l of lessons) for (const qn of [...(l.pre || []), ...(l.recall || []), ...(l.practice || [])]) if (qn && kindOf(qn) === 'all' && Array.isArray(qn.answers)) counts.push(qn.answers.length);
  if (counts.length >= 2 && new Set(counts).size === 1) errs.push(`${lang}: every select-all question has ${counts[0]} correct answers; vary the number`);
}

// A select-all item whose right options are the first ones in the list (and that has a wrong one) gives the answer
// away: the quiz shows the options in written order. Merijn, 11 Dec. selectAllPrefix is true for such an item.
export function selectAllPrefix(q) {
  if (!q || kindOf(q) !== 'all' || !Array.isArray(q.options) || !Array.isArray(q.answers)) return false;
  const k = q.answers.length;
  if (k < 1 || k >= q.options.length) return false;
  const head = new Set(q.options.slice(0, k));
  return q.answers.every((a) => head.has(a));
}
export const SELECTALL_FILE = 'tests/fixtures/selectall-order-pending.json';
// Findings of one module as Map(key -> message): lessons (pre, recall, practice; en and nl) and the bank items
// (banks: { en: items[], nl: items[] } or null). Keys: <module>:<lesson>:<section><n> and <module>:bank:<item id>.
export function selectAllOrderFindings(moduleId, files, banks) {
  const found = new Map();
  for (const lang of ['en', 'nl']) {
    for (const l0 of (files && files[lang] && files[lang].lessons) || []) {
      if (!l0) continue;
      const l = flatLesson(l0);
      for (const sec of ['pre', 'recall', 'practice']) (l[sec] || []).forEach((q, i) => {
        const key = `${moduleId}:${l.id}:${sec}${i}`;
        if (selectAllPrefix(q)) found.set(key, `${found.has(key) ? 'en and nl' : lang} ${l.id} ${sec} ${i}: the right select-all options are the first ones in the list; spread the wrong options between them`);
      });
    }
    for (const q of (banks && banks[lang]) || []) {
      const key = `${moduleId}:bank:${q.id}`;
      if (selectAllPrefix(q)) found.set(key, `${found.has(key) ? 'en and nl' : lang} bank ${q.id}: the right select-all options are the first ones in the list; spread the wrong options between them`);
    }
  }
  return found;
}
export function selectAllOrderProblems(moduleId, files, banks, pending = []) {
  const mine = pending.filter((k) => k.startsWith(`${moduleId}:`));
  return ratchetProblems(SELECTALL_FILE, 'items', mine, selectAllOrderFindings(moduleId, files, banks), 'it no longer has its right options first');
}

export function validateModule(en, nl, meta, opts = {}) {
  const errs = [];
  const topical = Array.isArray(meta.topics);
  if (topical) errs.push(...checkTopics(meta));
  errs.push(...checkIntro(meta));
  errs.push(...checkVoiceModule(en, nl, meta));
  for (const id of Object.keys(meta.parts || {})) if (!meta.lessons.includes(id)) errs.push(`${meta.id}: parts lists ${id}, which is not a lesson of the module`);
  const tiers = tiersOf(meta);
  const byLang = { en, nl };
  for (const lang of ['en', 'nl']) {
    const lessons = (byLang[lang] && byLang[lang].lessons) || [];
    const ids = lessons.map((l) => l && l.id);
    for (const id of meta.lessons) if (!ids.includes(id)) errs.push(`${lang}: lesson ${id} missing`);
    for (const id of ids) if (!meta.lessons.includes(id)) errs.push(`${lang}: lesson ${id} not in the index`);
    if (ids.join() !== meta.lessons.filter((id) => ids.includes(id)).join()) errs.push(`${lang}: lessons out of index order`);
    for (const l of lessons) {
      if (!l || !meta.lessons.includes(l.id)) continue;
      if (Array.isArray(l.parts)) checkParts(l, meta, lang, errs, opts.whyPending); // micro lessons: the parts first, then today's checks on the flattened lesson
      else if (meta.parts && meta.parts[l.id]) errs.push(`${lang} ${l.id}: the index lists parts for it but the lesson has none`);
      checkLesson(flatLesson(l), meta, lang, errs, tiers.get(l.id) ?? meta.level);
    }
    checkSelectAllSpread(lessons.filter(Boolean), lang, errs);
    // A topic module defines each term once (in the lowest level that uses it);
    // the lesson screen makes every term of the module tappable.
    if (topical) {
      const first = new Map();
      for (const l of lessons) {
        if (!l || !meta.lessons.includes(l.id)) continue;
        for (const x of l.terms || []) {
          const key = x && typeof x.term === 'string' ? x.term.trim().toLowerCase() : '';
          if (!key) continue;
          if (first.has(key)) errs.push(`${lang}: term "${key}" defined in ${first.get(key)} and ${l.id}`);
          else first.set(key, l.id);
        }
      }
    }
  }
  // Same shape in both languages: question counts and numeric answers match.
  for (const id of meta.lessons) {
    const a = ((en && en.lessons) || []).find((l) => l.id === id);
    const b = ((nl && nl.lessons) || []).find((l) => l.id === id);
    if (!a || !b) continue;
    if ((a.recall || []).length !== (b.recall || []).length) errs.push(`${id}: recall counts differ between en and nl`);
    if ((a.pre || []).length !== (b.pre || []).length) errs.push(`${id}: pre counts differ between en and nl`);
    if ((a.practice || []).length !== (b.practice || []).length) errs.push(`${id}: practice counts differ between en and nl`);
    // Micro lessons: the same parts (ids, order, what each asks, where the film plays) in both languages.
    if (Array.isArray(a.parts) || Array.isArray(b.parts)) {
      const shape = (l) => JSON.stringify((l.parts || []).map((p) => [p && p.id, p && p.ask, !!(p && p.film), !!(p && p.example), ((p && p.teach) || []).length, ((p && p.teach) || []).map((_, k) => [!!(p.why && p.why[k]), !!(p.whyMore && p.whyMore[k]), !!(p.simpler && p.simpler[k])])]));
      if (shape(a) !== shape(b)) errs.push(`${id}: parts differ between en and nl (ids, order, ask, film, example, number of teach blocks, and where a why, a whyMore and a simpler text are must match)`);
    }
    (a.practice || []).forEach((qa, i) => {
      const qb = (b.practice || [])[i];
      if (qb && ('number' in qa) !== ('number' in qb)) errs.push(`${id} practice ${i}: numeric in one language only`);
      if (qb && qa.options && qb.options && qa.options.indexOf(qa.answer) !== qb.options.indexOf(qb.answer)) errs.push(`${id} practice ${i}: answer position differs between en and nl`);
      checkKindParity(qa, qb, `${id} practice ${i}`, errs);
    });
    // The Dutch screen pairs terms with their English word by position.
    if ((a.terms || []).length !== (b.terms || []).length) errs.push(`${id}: terms counts differ between en and nl`);
    (a.pre || []).forEach((qa, i) => {
      const qb = (b.pre || [])[i];
      checkKindParity(qa, qb, `${id} pre ${i}`, errs);
      // best has its key at the same position in both languages, in pre as in recall (design 2.3)
      if (qb && kindOf(qa) === 'best' && kindOf(qb) === 'best' && qa.options && qb.options && qa.options.indexOf(qa.answer) !== qb.options.indexOf(qb.answer)) errs.push(`${id} pre ${i}: answer position differs between en and nl`);
    });
    (a.recall || []).forEach((qa, i) => {
      const qb = (b.recall || [])[i];
      if (qb && ('number' in qa) !== ('number' in qb)) errs.push(`${id} recall ${i}: numeric in one language only`);
      if (qb && 'number' in qa && qa.number !== qb.number) errs.push(`${id} recall ${i}: numbers differ between en and nl`);
      if (qb && qa.options && qb.options && qa.options.indexOf(qa.answer) !== qb.options.indexOf(qb.answer)) errs.push(`${id} recall ${i}: answer position differs between en and nl`);
      checkKindParity(qa, qb, `${id} recall ${i}`, errs);
    });
  }
  return errs;
}

// v17 Task 19: level openers. `openers` is { [topicKey]: { 2|3|4: { nl, en } } }
// with topicKey '<moduleId>/<topicId>'. Every topic needs an opener for each
// level 2 to 4 that has a lesson, in both languages: two to four sentences,
// no colons, at most OPENER_MAX_CHARS, the level named in the app's words, the
// same number of sentences in nl and en, and nothing for level 1. Pure.
export const OPENER_MAX_CHARS = 320;
export const OPENER_LEVEL_WORDS = {
  2: { nl: 'Werkkennis', en: 'Working knowledge' },
  3: { nl: 'Gevorderd', en: 'Advanced' },
  4: { nl: 'Expert', en: 'Expert' },
};
export const openerKey = (moduleId, topicId) => `${moduleId}/${topicId}`;
export const openerSentences = (text) => String(text).trim().split(/(?<=[.!?])\s+/).filter(Boolean);

export function checkOpeners(modules, openers) {
  const errs = [];
  const data = openers || {};
  const expected = new Set();
  for (const m of modules) {
    for (const t of Array.isArray(m.topics) ? m.topics : []) {
      const key = openerKey(m.id, t.id);
      expected.add(key);
      const entry = data[key];
      if (!entry) { errs.push(`opener ${key}: missing`); continue; }
      if ('1' in entry) errs.push(`opener ${key}: level 1 has no opener (Basis has the module intro)`);
      for (const level of [2, 3, 4]) {
        const has = Array.isArray(t.levels) && t.levels[level - 1];
        const o = entry[level];
        if (!has) { if (o) errs.push(`opener ${key} level ${level}: no lesson at this level`); continue; }
        if (!o) { errs.push(`opener ${key} level ${level}: missing`); continue; }
        const counts = {};
        for (const lang of ['nl', 'en']) {
          const at = `opener ${key} level ${level} ${lang}`;
          const text = o[lang];
          if (!str(text)) { errs.push(`${at}: text missing`); continue; }
          const n = openerSentences(text).length;
          counts[lang] = n;
          if (n < 2 || n > 4) errs.push(`${at}: ${n} sentences (needs 2 to 4)`);
          if (text.length > OPENER_MAX_CHARS) errs.push(`${at}: ${text.length} characters (max ${OPENER_MAX_CHARS})`);
          if (text.includes(':')) errs.push(`${at}: contains a colon`);
          if (!text.includes(OPENER_LEVEL_WORDS[level][lang])) errs.push(`${at}: does not name the level "${OPENER_LEVEL_WORDS[level][lang]}"`);
          if (/\b(?:les|lesson|level|niveau)\s+\d/i.test(text) || /\b(?:eng|pm)\.[a-z0-9]+\.[a-z0-9]+/.test(text)) errs.push(`${at}: names a lesson number or id`);
        }
        if (counts.nl && counts.en && counts.nl !== counts.en) errs.push(`opener ${key} level ${level}: ${counts.nl} sentences in nl but ${counts.en} in en`);
      }
    }
  }
  for (const key of Object.keys(data)) if (!expected.has(key)) errs.push(`opener ${key}: no such topic`);
  return errs;
}

// v18 G1: lesson pictures. `lesson.pictures` is [{ id, after, alt }]: after is a
// teach block index or 'example', at most two, alt at most 30 words (per language
// file). `pictures` is the module's picture file (pictures/<moduleId>.js) or null
// when it has none. Small and self-contained on purpose.
export const MAX_PICTURES = 2;
export const MAX_ALT_WORDS = 30;
const PICTURE_NAME = /^[a-z0-9]+(\.[a-z0-9]+)*$/;
const isL = (l) => l && typeof l === 'object' && str(l.nl) && str(l.en);
const labelOk = (l) => (Array.isArray(l) ? l.length > 0 && l.every(isL) : isL(l));

// The shape of one picture: its kind, and that every label has both languages.
export function checkPictureData(pic, at, errs) {
  if (!pic || !PICTURE_KINDS.includes(pic.kind)) { errs.push(`${at}: picture kind must be one of ${PICTURE_KINDS.join(', ')}`); return; }
  const bad = [];
  const add = (l) => { if (l != null && !labelOk(l)) bad.push(JSON.stringify(l)); };
  const node = (n) => { add(n.label); (n.children || []).forEach(node); };
  if (pic.kind === 'table') { (pic.head || []).forEach(add); (pic.rows || []).forEach((r) => r.forEach(add)); }
  else if (pic.kind === 'grid') { (pic.cols || []).forEach(add); (pic.rows || []).forEach(add); (pic.cells || []).forEach((r) => r.forEach(add)); add(pic.xTitle); add(pic.yTitle); }
  else if (pic.kind === 'cycle') { (pic.steps || []).forEach(add); add(pic.center); }
  else if (pic.kind === 'flow') (pic.steps || []).forEach((s) => (s && s.label ? (add(s.label), add(s.note)) : add(s)));
  else if (pic.kind === 'tree') { if (pic.root) node(pic.root); else bad.push('no root'); }
  else if (pic.kind === 'timeline') (pic.events || []).forEach((e) => { add(e.at); add(e.label); });
  if (bad.length) errs.push(`${at}: labels need nl and en text: ${bad.slice(0, 3).join(' ')}`);
  if (!pictureLabels(pic, 'nl').length) errs.push(`${at}: picture has no labels`);
  if (pic.kind === 'grid' && !((pic.cells || []).length && pic.cells.length === (pic.rows || []).length)) errs.push(`${at}: grid needs one row of cells per row label`);
  if (pic.kind === 'cycle' && !((pic.steps || []).length >= 3 && pic.steps.length <= 8)) errs.push(`${at}: a cycle has 3 to 8 steps`);
}

// The lessons of one language file against the module's picture file.
export function checkPictures(lessons, pictures, moduleId, lang, errs) {
  for (const l of lessons) {
    if (!l || !('pictures' in l)) continue;
    const at = `${lang} ${l.id}`;
    const ps = l.pictures;
    if (!Array.isArray(ps) || ps.length < 1 || ps.length > MAX_PICTURES) { errs.push(`${at}: pictures needs 1 to ${MAX_PICTURES} entries`); continue; }
    const teach = (l.teach || []).length;
    ps.forEach((p, i) => {
      const w = `${at} picture ${i}`;
      if (!p || typeof p.id !== 'string' || !p.id.startsWith(`${moduleId}.`) || !PICTURE_NAME.test(p.id)) errs.push(`${w}: id must be like ${moduleId}.<name>`);
      if (!(p && (p.after === 'example' || (Number.isInteger(p.after) && p.after >= 0 && p.after < teach)))) errs.push(`${w}: after must be a teach block 0 to ${teach - 1} or 'example'`);
      if (!(p && str(p.alt))) errs.push(`${w}: alt text missing`);
      else if (words(p.alt) > MAX_ALT_WORDS) errs.push(`${w}: alt has ${words(p.alt)} words (max ${MAX_ALT_WORDS})`);
      if (p && typeof p.id === 'string' && !(pictures && pictures[p.id])) errs.push(`${w}: picture ${p.id} is not in pictures/${moduleId}.js`);
    });
    if (new Set(ps.map((p) => p && p.id)).size !== ps.length) errs.push(`${at}: the same picture twice`);
  }
}

// en and nl show the same pictures in the same places.
export function checkPicturesParity(en, nl, errs) {
  for (const a of en) {
    const b = nl.find((x) => x && x.id === a.id);
    if (!b) continue;
    const key = (l) => JSON.stringify((l.pictures || []).map((p) => [p.id, p.after]));
    if (key(a) !== key(b)) errs.push(`${a.id}: pictures differ between en and nl (id and after must match)`);
  }
}

// The text of a lesson that supports its pictures: teach, example and terms.
export function lessonText(l) {
  const ex = l.example || {};
  return [...(l.teach || []), ex.text, ex.ask, ex.reveal, ...(l.terms || []).flatMap((x) => [x.term, x.def])].filter(Boolean).join('\n').toLowerCase();
}
// Every label of a lesson's pictures occurs in that lesson's text, in the same language.
export function checkPictureLabels(lesson, pictures, lang, errs) {
  const text = lessonText(lesson);
  for (const p of lesson.pictures || []) {
    const pic = pictures && pictures[p.id];
    if (!pic) continue;
    for (const label of pictureLabels(pic, lang)) if (!text.includes(label.toLowerCase())) errs.push(`${lang} ${lesson.id}: picture label "${label}" does not occur in the lesson text`);
  }
}

// All the picture checks of one module in both languages (validateModule and runAll call this).
export function checkModulePictures(en, nl, pictures, moduleId) {
  const errs = [];
  const files = { en: ((en && en.lessons) || []).map(flatLesson), nl: ((nl && nl.lessons) || []).map(flatLesson) }; // a split lesson's pictures sit in its parts
  for (const lang of ['en', 'nl']) {
    checkPictures(files[lang], pictures, moduleId, lang, errs);
    for (const l of files[lang]) if (l && l.pictures) checkPictureLabels(l, pictures, lang, errs);
  }
  checkPicturesParity(files.en, files.nl, errs);
  for (const [id, pic] of Object.entries(pictures || {})) checkPictureData(pic, `picture ${id}`, errs);
  return errs;
}

// `node src/content/courses/validate.js` is the content validator the integrator
// runs before every push. It runs every check in this file, not only the
// openers: each module in both languages (validateModule), its intro and
// topics, the fields, the subject maps (wide and phone layout), the figure
// files, and the level openers. It prints every problem and exits 1 on any.
// Before Task 19 the file had no command-line part: running it did nothing.
export async function runAll() {
  const fs = await import('node:fs');
  const { MODULES, SUBJECTS, FIELDS, loadModule, loadPictures } = await import('./index.js');
  const { mapFor } = await import('./maps/index.js');
  const root = new URL('../../../', import.meta.url);
  const problems = [];
  const report = (label, errs) => {
    errs.forEach((e) => problems.push(`${label}: ${e}`));
    console.log(`${label}: ${errs.length} problems`);
  };
  const nlLessons = [];
  const dangling = new Map(); // clarity standard, rule 3
  const whyPending = JSON.parse(fs.readFileSync(new URL(WHY_FILE, root), 'utf8')).lessons;
  const whyFound = new Map(); // split lessons without their full why
  report('fields', checkFields(FIELDS, MODULES));
  for (const subject of SUBJECTS) {
    const map = mapFor(subject);
    if (!map) continue;
    report(`map ${subject}`, checkMap(map, MODULES, FIELDS));
    if (map.phone) report(`map ${subject} phone`, checkMap({ subject: map.subject, ...map.phone }, MODULES, FIELDS));
  }
  for (const m of MODULES) {
    if (m.coming) { report(`module ${m.id} (coming)`, checkComing(m)); continue; }
    const [en, nl] = [await loadModule(m.subject, m.id, 'en'), await loadModule(m.subject, m.id, 'nl')];
    // The files as written (loadModule derives a split lesson's flat fields, which would hide a stray copy).
    const raw = async (lang) => (await import(`./${m.subject}/${m.id.split('.')[1]}.${lang}.js`)).default;
    const errs = [...checkIntro(m), ...checkComing(m), ...validateModule(await raw('en'), await raw('nl'), m, { whyPending })]; // validateModule includes checkTopics
    errs.push(...checkModulePictures(en, nl, fs.existsSync(new URL(`src/content/courses/pictures/${m.id}.js`, root)) ? await loadPictures(m.id) : null, m.id)); // v18 G1
    for (const lang of [en, nl]) {
      for (const l of lang.lessons.filter((x) => x.figure)) {
        if (!fs.existsSync(new URL(`src/content/courses/figures/${l.figure}.html`, root))) errs.push(`${l.id}: figure ${l.figure} missing`);
      }
    }
    errs.push(...await (await import('./validatebank.js')).bankProblems(m)); // a module without a bank passes
    const calcPending = JSON.parse(fs.readFileSync(new URL('tests/fixtures/lesson-calc-pending.json', root), 'utf8')).lessons;
    for (const [lang, file] of [['en', en], ['nl', nl]]) errs.push(...lessonCalcProblems(file.lessons, m, lang, calcPending));
    {
      const bdir = new URL('src/content/courses/banks/', root);
      const bank = async (lang) => (fs.existsSync(new URL(`${m.id}.${lang}.js`, bdir)) ? (await import(new URL(`${m.id}.${lang}.js`, bdir).href)).default.items : []);
      const saPending = JSON.parse(fs.readFileSync(new URL(SELECTALL_FILE, root), 'utf8')).items;
      errs.push(...selectAllOrderProblems(m.id, { en, nl }, { en: await bank('en'), nl: await bank('nl') }, saPending));
    }
    nlLessons.push(...nl.lessons);
    for (const [lang, file] of [['en', en], ['nl', nl]]) for (const l of file.lessons) {
      if (Array.isArray(l.parts) && !whyComplete(l)) whyFound.set(l.id, `${l.id}: every part with teach blocks needs its why`);
      const hits = danglingRefs(l, lang);
      if (hits.length) dangling.set(`${lang} ${l.id}`, `${lang} ${l.id}: "${hits.join('", "')}" points at text the learner was not shown; name the thing itself`);
    }
    report(`module ${m.id}`, errs);
  }
  report('dangling references', danglingProblems(dangling, JSON.parse(fs.readFileSync(new URL(DANGLING_FILE, root), 'utf8')).lessons));
  report('why', whyProblems(whyFound, whyPending));
  report('film split', filmOwnProblems(nlLessons, JSON.parse(fs.readFileSync(new URL(SPLIT_FILE, root), 'utf8'))));
  for (const subject of SUBJECTS) {
    const openers = (await import(`./openers.${subject}.js`)).default;
    report(`openers ${subject} (${Object.keys(openers).length} topics)`, checkOpeners(MODULES.filter((m) => m.subject === subject), openers));
  }
  console.log(problems.length ? `\n${problems.length} problems in total:\n${problems.join('\n')}` : '\nvalidate: all content checks passed');
  return problems.length;
}

// The browser also loads this file (src/ui/subjectmap.js), so nothing Node-only
// is imported until we know we are the program being run.
if (typeof process !== 'undefined' && process.argv && process.argv[1]) {
  // Not a top-level await: runAll loads validatebank.js, which imports this file, and a
  // module that is still awaiting at the top level would wait on itself.
  import('node:url').then(({ pathToFileURL }) => {
    if (import.meta.url === pathToFileURL(process.argv[1]).href) return runAll().then((n) => { process.exitCode = n ? 1 : 0; });
  });
}
