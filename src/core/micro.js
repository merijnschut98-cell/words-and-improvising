// Micro lessons (design 2026-12-10): a lesson split into 3 to 8 parts. Pure, and
// it imports nothing, so storage, sync, flair, the course engine and the content
// index can all use it without an import cycle.
//
// Progress lives in the lesson record: lessons[id].parts = { partId: { ts, ok } }.
// `passed` stays THE done flag; a passed lesson counts every part as done.

// A lesson gives 20 XP in all (as before the split): 15 shared over the parts,
// and 5 as a bonus when the whole lesson is done (Merijn, 10 Dec).
export const LESSON_TOTAL_XP = 20;
export const LESSON_BONUS_XP = 5;
export const PARTS_XP = LESSON_TOTAL_XP - LESSON_BONUS_XP;
// The XP of part i of n: the 15 split as evenly as it goes, the extra points to
// the first parts. The index decides, never the time, so every device agrees.
export const partXp = (n, i) => (n > 0 ? Math.floor(PARTS_XP / n) + (i < PARTS_XP % n ? 1 : 0) : 0);

const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const isTs = (v) => typeof v === 'number' && Number.isFinite(v);

// One part record as stored and synced; anything else is dropped.
export const validPart = (p) => isObj(p) && isTs(p.ts) && typeof p.ok === 'boolean';
// The well-formed entries of a parts map, as { ts, ok } only. A non-object gives {}.
export const cleanParts = (v) => Object.fromEntries(Object.entries(isObj(v) ? v : {}).filter(([, p]) => validPart(p)).map(([k, p]) => [k, { ts: p.ts, ok: p.ok }]));

// ---- The content shape ----

// A lesson with `parts` also gets the fields old readers expect (design 1.4):
// teach = every part's blocks in order, example = the one part's example,
// pictures with `after` set to the global block index (or 'example'), and
// partOfBlock[i] = the part index of block i. A lesson without parts is returned
// as it is. Pure and idempotent: it always derives from `parts`.
export function flatLesson(lesson) {
  if (!lesson || !Array.isArray(lesson.parts)) return lesson;
  const teach = [];
  const partOfBlock = [];
  const pictures = [];
  let example;
  lesson.parts.forEach((p, pi) => {
    const own = Array.isArray(p && p.teach) ? p.teach : [];
    own.forEach((b) => { teach.push(b); partOfBlock.push(pi); });
    if (p && p.example && example === undefined) example = p.example;
    // After the part's last teach block; a part with only an example: after the example.
    const after = own.length ? teach.length - 1 : 'example';
    for (const pic of (p && Array.isArray(p.pictures) ? p.pictures : [])) pictures.push({ ...pic, after });
  });
  const out = { ...lesson, teach, partOfBlock };
  if (example !== undefined) out.example = example; else delete out.example;
  if (pictures.length) out.pictures = pictures; else delete out.pictures;
  return out;
}

// The part ids of a lesson from the index (meta.parts), or null for an unsplit lesson.
export const partIdsOf = (meta, lessonId) => {
  const ids = meta && meta.parts && meta.parts[lessonId];
  return Array.isArray(ids) && ids.length ? ids : null;
};

// ---- Progress ----

const recOf = (lessons, lessonId) => (lessons && lessons[lessonId]) || {};

// Done: the lesson is passed (every part, also one added later), or the part is recorded.
export const partDone = (lessons, lessonId, partId) => {
  const rec = recOf(lessons, lessonId);
  return !!(rec.passed || (isObj(rec.parts) && validPart(rec.parts[partId])));
};
// How many of the parts are done, for "3/6".
export const partsDone = (lessons, lessonId, partIds) => (partIds || []).filter((id) => partDone(lessons, lessonId, id)).length;
// The index of the first part not done; 0 for a passed lesson (a retake starts at the top)
// and for a lesson with no part done.
export function nextPart(lessons, lessonId, partIds) {
  if (recOf(lessons, lessonId).passed) return 0;
  const i = (partIds || []).findIndex((id) => !partDone(lessons, lessonId, id));
  return i < 0 ? 0 : i;
}
// The most recent time a part was done in this lesson record, or 0.
export const lastPartTs = (rec) => (rec && isObj(rec.parts) ? Math.max(0, ...Object.values(rec.parts).filter(validPart).map((p) => p.ts)) : 0);
// Has he done any part of this lesson?
export const anyPart = (rec) => !!(rec && isObj(rec.parts) && Object.values(rec.parts).some(validPart));

// Two devices that each did half a lesson: when every part of a split lesson is
// recorded but the lesson is not passed, it is passed now (read and passed at the
// last part's time, perfect when every part was ok). No XP: the parts' XP was
// counted on each device, and nothing is made up during a merge. Never lowers
// anything. `modules` carry the part ids (meta.parts). Returns the same state
// object when nothing changed.
export function settleParts(state, modules) {
  let courses = null;
  for (const m of modules || []) {
    if (!m || !m.parts) continue;
    const subject = m.subject;
    const c = ((courses || (state && state.courses)) || {})[subject];
    if (!c || !isObj(c.lessons)) continue;
    let lessons = null;
    for (const [lessonId, ids] of Object.entries(m.parts)) {
      const rec = (lessons || c.lessons)[lessonId];
      if (!rec || rec.passed || !isObj(rec.parts) || !Array.isArray(ids) || !ids.length) continue;
      if (!ids.every((id) => validPart(rec.parts[id]))) continue;
      const at = Math.max(...ids.map((id) => rec.parts[id].ts));
      const next = { ...rec, read: rec.read || at, passed: at };
      if (rec.perfect || ids.every((id) => rec.parts[id].ok)) next.perfect = rec.perfect || at;
      lessons = { ...(lessons || c.lessons), [lessonId]: next };
    }
    if (lessons) courses = { ...(courses || state.courses), [subject]: { ...c, lessons } };
  }
  return courses ? { ...state, courses } : state;
}
