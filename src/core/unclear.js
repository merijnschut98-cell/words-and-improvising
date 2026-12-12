// "Snap ik niet" (help ladder, step 2; design 2026-12-12-help-ladder-design.md, section 4): the andon taps.
// state.unclear is a map  'lang|lessonId|partId|blockIndex|version' -> { ts, s }.
//   ts: the first tap. s: 1 when a simpler text was shown, 0 when there was none.
// Nothing else is stored: no free text, no answers. A tap is never removed.
const CAP = 500;
const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const KEY = /^(nl|en)\|[a-z0-9.]+\|[a-z0-9]+\|\d{1,3}\|[0-9a-f]{8}$/;

// FNV-1a (32 bit) of the block's teach text, 8 hex characters: a rewritten block gets a new version.
export function blockVersion(text) {
  let x = 0x811c9dc5;
  for (const c of String(text)) {
    x ^= c.codePointAt(0);
    x = Math.imul(x, 0x01000193) >>> 0;
  }
  return x.toString(16).padStart(8, '0');
}

export const unclearKey = (lang, lessonId, partId, k, text) => `${lang}|${lessonId}|${partId}|${k}|${blockVersion(text)}`;

const validEntry = (e) => isObj(e) && Number.isFinite(e.ts) && e.ts >= 0 && (e.s === 0 || e.s === 1);

function cap(map) {
  const entries = Object.entries(map);
  if (entries.length <= CAP) return map;
  return Object.fromEntries(entries.sort((a, b) => b[1].ts - a[1].ts).slice(0, CAP));
}

// Drops entries with a malformed key, ts or s; keeps the newest 500.
export function cleanUnclear(v) {
  return cap(Object.fromEntries(Object.entries(isObj(v) ? v : {}).filter(([k, e]) => KEY.test(k) && validEntry(e)).map(([k, e]) => [k, { ts: e.ts, s: e.s }])));
}

export const hasUnclear = (state, key) => isObj(state && state.unclear) && key in state.unclear;

// Records the tap: idempotent, a second tap on the same block and version changes nothing (the same state object comes back).
export function markUnclear(state, key, shown, now) {
  if (hasUnclear(state, key)) return state;
  return { ...state, unclear: cap({ ...cleanUnclear(state.unclear), [key]: { ts: now, s: shown ? 1 : 0 } }) };
}

// Union by key; the earliest ts wins, s is the maximum.
export function mergeUnclear(a, b) {
  const x = cleanUnclear(a);
  const out = { ...x };
  for (const [k, e] of Object.entries(cleanUnclear(b))) {
    out[k] = k in out ? { ts: Math.min(out[k].ts, e.ts), s: Math.max(out[k].s, e.s) } : e;
  }
  return cap(out);
}
