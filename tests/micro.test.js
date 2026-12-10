// Micro lessons (design 2026-12-10, section 8): the pure engine.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { defaultState } from '../src/core/storage.js';
import { MODULES, loadModule } from '../src/content/courses/index.js';
import {
  flatLesson, partXp, partDone, partsDone, nextPart, settleParts, cleanParts,
  LESSON_BONUS_XP, PARTS_XP,
} from '../src/core/micro.js';
import {
  applyPart, applyLesson, partQuiz, lessonQuiz, resumeLesson, courseTodayPick, openerDue,
  nextCourseLesson, moduleMastery, LESSON_XP,
} from '../src/core/course.js';
import { LESSON_ID, PART_IDS, SAMPLE_META, sampleLesson } from './fixtures/micro-sample.js';

const SUBJECT = 'eng';
const TODAY = '2026-12-10';
const meta = SAMPLE_META;
const modules = [meta];
const lessonOf = (s) => s.courses.eng.lessons[LESSON_ID] || {};
const fresh = () => defaultState();
const allRight = (ids) => Object.fromEntries(ids.map((id) => [id, true]));
const doPart = (state, partId, { ok = true, now = 1000, today = TODAY } = {}) => {
  const lesson = sampleLesson('en');
  const part = lesson.parts.find((p) => p.id === partId);
  const ids = part.ask.map((r) => `${LESSON_ID}#${r}`);
  return applyPart(state, {
    subject: SUBJECT, lessonId: LESSON_ID, partId, partIds: PART_IDS,
    firstTry: Object.fromEntries(ids.map((id) => [id, ok])), sure: Object.fromEntries(ids.map((id) => [id, true])), lang: 'en',
  }, today, now);
};

test('flatLesson gives teach, example and picture positions from the parts', () => {
  const lesson = sampleLesson('en', (l) => { l.parts[2].pictures = [{ id: 'eng.sample.phases', alt: 'Phases.' }]; l.parts[3].pictures = [{ id: 'eng.sample.peak', alt: 'Peak.' }]; });
  const flat = flatLesson(lesson);
  assert.equal(flat.teach.length, 4);
  assert.deepEqual(flat.partOfBlock, [0, 1, 1, 2]);
  assert.equal(flat.example.kind, 'worked');
  assert.deepEqual(flat.pictures.map((p) => [p.id, p.after]), [['eng.sample.phases', 3], ['eng.sample.peak', 'example']]);
  assert.equal(flat.parts.length, 4, 'parts stay');
  assert.deepEqual(flatLesson(flat), flat, 'idempotent');
  const plain = { id: 'x', teach: ['a'], example: { kind: 'worked' } };
  assert.equal(flatLesson(plain), plain, 'an unsplit lesson is returned as it is');
});

test('every split lesson loaded via loadModule has teach, example and picture positions', async () => {
  for (const m of MODULES) {
    if (!m.parts) continue;
    for (const lang of ['en', 'nl']) {
      const mod = await loadModule(m.subject, m.id, lang);
      for (const id of Object.keys(m.parts)) {
        const l = mod.lessons.find((x) => x.id === id);
        assert.ok(l.teach.length && l.example, `${lang} ${id}`);
        assert.deepEqual(l.parts.map((p) => p.id), m.parts[id]);
      }
    }
  }
});

test('partXp splits 15 over n parts and the lesson totals 20 with the bonus', () => {
  assert.equal(LESSON_XP, 20);
  assert.equal(PARTS_XP + LESSON_BONUS_XP, LESSON_XP);
  for (let n = 3; n <= 8; n++) {
    const xp = Array.from({ length: n }, (_, i) => partXp(n, i));
    assert.equal(xp.reduce((a, b) => a + b, 0), 15, `n=${n}`);
    assert.ok(xp.every((x, i) => i === 0 || xp[i - 1] >= x), 'the extra points go to the first parts');
    assert.ok(Math.max(...xp) - Math.min(...xp) <= 1);
  }
  assert.deepEqual([3, 4, 6].map((n) => Array.from({ length: n }, (_, i) => partXp(n, i))), [[5, 5, 5], [4, 4, 4, 3], [3, 3, 3, 2, 2, 2]]);
});

test('applyPart gives part XP once; a second run of the same part gives 0', () => {
  const a = doPart(fresh(), 'push');
  assert.equal(a.partXp, partXp(4, 0));
  assert.equal(a.xp, partXp(4, 0));
  assert.equal(a.state.xp, partXp(4, 0));
  assert.deepEqual(Object.keys(lessonOf(a.state).parts), ['push']);
  const b = doPart(a.state, 'push', { now: 2000 });
  assert.equal(b.xp, 0);
  assert.equal(b.state.xp, a.state.xp);
  assert.equal(lessonOf(b.state).parts.push.ts, 1000, 'the first completion time is kept');
  assert.equal(b.state.courses.eng.sessions.length, 0, 'no session for a part, and no second one');
});

test('applyPart schedules only the part’s #r answers; #c never enters courseReviews', () => {
  const a = doPart(fresh(), 'push'); // asks r0 and c0
  const keys = Object.keys(a.state.courseReviews);
  assert.deepEqual(keys, [`en|${LESSON_ID}#r0`]);
});

test('the last part sets passed, read and perfect (all ok) and gives the bonus once', () => {
  let s = fresh();
  let total = 0;
  PART_IDS.forEach((id, i) => {
    const r = doPart(s, id, { now: 1000 + i });
    s = r.state; total += r.xp;
    assert.equal(r.lessonDone, i === PART_IDS.length - 1);
    if (i < PART_IDS.length - 1) { assert.equal(lessonOf(s).passed, undefined); assert.equal(r.bonusXp, 0); }
  });
  assert.equal(total, 20);
  assert.equal(s.xp, 20);
  const rec = lessonOf(s);
  assert.equal(rec.passed, 1003); assert.equal(rec.read, 1003); assert.equal(rec.perfect, 1003);
  assert.equal(s.courses.eng.sessions.length, 1);
  assert.equal(s.courses.eng.sessions[0].kind, 'lesson');
  // doing the last part again: nothing more
  const again = doPart(s, 'peak', { now: 5000 });
  assert.equal(again.xp, 0);
  assert.equal(again.bonusXp, 0);
  assert.equal(again.lessonDone, false);
  assert.equal(again.state.courses.eng.sessions.length, 1);
  assert.equal(lessonOf(again.state).passed, 1003);
});

test('a lesson with a part answered wrong first time passes but is not perfect', () => {
  let s = fresh();
  PART_IDS.forEach((id, i) => { s = doPart(s, id, { ok: id !== 'kwh', now: 10 + i }).state; });
  assert.ok(lessonOf(s).passed);
  assert.equal(lessonOf(s).perfect, undefined);
  assert.equal(lessonOf(s).parts.kwh.ok, false);
});

test('applyPart does not add to days until the lesson is done; the streak moves with the first part', () => {
  let s = fresh();
  s = doPart(s, 'push').state;
  assert.equal(s.days[TODAY] || 0, 0);
  assert.equal(s.streak.lastDay, TODAY);
  assert.equal(s.streak.count, 1);
  for (const id of PART_IDS.slice(1)) s = doPart(s, id).state;
  assert.equal(s.days[TODAY], 1);
  assert.equal(s.streak.count, 1);
});

test('nextPart resumes at the first part not done; a passed lesson resumes at 0', () => {
  const lessons = { [LESSON_ID]: { parts: { push: { ts: 1, ok: true }, kwh: { ts: 2, ok: true } } } };
  assert.equal(nextPart(lessons, LESSON_ID, PART_IDS), 2);
  assert.equal(nextPart({}, LESSON_ID, PART_IDS), 0);
  assert.equal(nextPart({ [LESSON_ID]: { passed: 5 } }, LESSON_ID, PART_IDS), 0);
  // a gap: parts 0 and 2 done -> the first not done is 1
  assert.equal(nextPart({ [LESSON_ID]: { parts: { push: { ts: 1, ok: true }, phases: { ts: 2, ok: true } } } }, LESSON_ID, PART_IDS), 1);
  assert.equal(partsDone(lessons, LESSON_ID, PART_IDS), 2);
});

test('partDone is true for every part of a passed lesson, also a part added later', () => {
  const lessons = { [LESSON_ID]: { passed: 5 } };
  for (const id of [...PART_IDS, 'addedlater']) assert.equal(partDone(lessons, LESSON_ID, id), true);
  assert.equal(partsDone(lessons, LESSON_ID, [...PART_IDS, 'addedlater']), 5);
  assert.equal(partDone({ [LESSON_ID]: { parts: { push: { ts: 'x', ok: true } } } }, LESSON_ID, 'push'), false, 'a malformed entry is not done');
});

test('settleParts completes a lesson whose parts came from two devices, with no XP', () => {
  const rec = { opened: 1, parts: { push: { ts: 10, ok: true }, kwh: { ts: 20, ok: true }, phases: { ts: 30, ok: true }, peak: { ts: 40, ok: true } } };
  const state = { ...fresh(), xp: 7, courses: { ...fresh().courses, eng: { ...fresh().courses.eng, lessons: { [LESSON_ID]: rec } } } };
  const out = settleParts(state, modules);
  assert.equal(lessonOf(out).passed, 40);
  assert.equal(lessonOf(out).read, 40);
  assert.equal(lessonOf(out).perfect, 40);
  assert.equal(out.xp, 7, 'no XP');
  // a half lesson is left alone, and nothing is ever lowered
  const half = { ...state, courses: { ...state.courses, eng: { ...state.courses.eng, lessons: { [LESSON_ID]: { parts: { push: { ts: 1, ok: true } } } } } } };
  assert.equal(settleParts(half, modules), half, 'same object when nothing changes');
  const passed = { ...state, courses: { ...state.courses, eng: { ...state.courses.eng, lessons: { [LESSON_ID]: { ...rec, passed: 5 } } } } };
  assert.equal(lessonOf(settleParts(passed, modules)).passed, 5);
  // one part not ok: passed but not perfect
  const notOk = { ...state, courses: { ...state.courses, eng: { ...state.courses.eng, lessons: { [LESSON_ID]: { parts: { ...rec.parts, kwh: { ts: 20, ok: false } } } } } } };
  assert.equal(lessonOf(settleParts(notOk, modules)).perfect, undefined);
});

test('resumeLesson and courseTodayPick resume a half-done split lesson, with its part index', () => {
  let s = fresh();
  s = { ...s, courses: { ...s.courses, eng: { ...s.courses.eng, lessons: { [LESSON_ID]: { opened: 500 } } } } };
  s = doPart(s, 'push', { now: 1000 }).state;
  s = doPart(s, 'kwh', { now: 2000 }).state;
  // opened earlier than the last part: the part time counts as touched
  assert.deepEqual(resumeLesson(s, SUBJECT, modules), { moduleId: 'eng.sample', lessonId: LESSON_ID });
  const pick = courseTodayPick(s, SUBJECT, 'en', TODAY, modules);
  assert.equal(pick.reason, 'lesson');
  assert.equal(pick.why, 'resume');
  assert.deepEqual(pick.part, { index: 2, total: 4, partId: 'phases', resume: true });
  // a fresh start offers the count
  const fresh1 = courseTodayPick(fresh(), SUBJECT, 'en', TODAY, modules);
  assert.deepEqual(fresh1.part, { index: 0, total: 4, partId: 'push', resume: false });
  // an unsplit module has no part
  const plain = [{ ...meta, id: 'eng.plain', lessons: ['eng.plain.a'], questions: { 'eng.plain.a': 4 }, parts: undefined }];
  assert.equal(courseTodayPick(fresh(), SUBJECT, 'en', TODAY, plain).part, undefined);
});

test('a lesson left halfway counts for nextCourseLesson and keeps its level open', () => {
  const s = doPart(fresh(), 'push').state;
  assert.deepEqual(nextCourseLesson(s, SUBJECT, modules), { moduleId: 'eng.sample', lessonId: LESSON_ID });
  assert.equal(moduleMastery(s, meta, 'en'), 'learn');
});

test('openerDue is false once any part of the lesson is done', () => {
  const s = fresh();
  assert.equal(openerDue(s, SUBJECT, 'eng.sample/t', 2, LESSON_ID), true);
  const half = doPart(s, 'push').state;
  assert.equal(openerDue(half, SUBJECT, 'eng.sample/t', 2, LESSON_ID), false);
});

test('partQuiz: the part’s asks in order; the last part adds the guess and one earlier-level recall; no term questions', () => {
  const lesson = sampleLesson('en');
  const q0 = partQuiz(lesson, 0, {});
  assert.deepEqual(q0.map((q) => q.id), [`${LESSON_ID}#r0`, `${LESSON_ID}#c0`]);
  assert.equal(q0[0].q, lesson.recall[0].q);
  assert.equal(q0[1].q, lesson.practice[0].q);
  const earlier = [{ id: 'eng.sample.low', recall: [{ q: 'E0', options: ['a', 'b', 'c', 'd'], answer: 'a', why: 'w' }, { q: 'E1', options: ['a', 'b', 'c', 'd'], answer: 'a', why: 'w' }] }];
  const last = partQuiz(lesson, 3, { earlier, guesses: ['Joule'] });
  assert.deepEqual(last.map((q) => q.id), [`${LESSON_ID}#r3`, 'eng.sample.low#r0', `${LESSON_ID}#p0`]);
  assert.equal(last[2].guess, 'Joule');
  assert.ok(!partQuiz(lesson, 1, { earlier }).some((q) => /#t\d/.test(q.id)), 'no generated term questions');
  assert.equal(partQuiz(lesson, 1, { earlier }).length, 2, 'earlier and guess only on the last part');
});

test('unsplit lessons run through applyLesson and lessonQuiz unchanged', () => {
  const lesson = { id: 'eng.plain.a', recall: [{ q: 'A', options: ['x', 'y', 'z', 'w'], answer: 'x', why: 'w' }], terms: [], pre: [] };
  assert.deepEqual(lessonQuiz(lesson).map((q) => q.id), ['eng.plain.a#r0']);
  const r = applyLesson(fresh(), { subject: SUBJECT, lessonId: 'eng.plain.a', firstTry: { 'eng.plain.a#r0': true }, sure: {}, lang: 'en' }, TODAY, 100);
  assert.equal(r.xp, 20);
  assert.equal(r.state.xp, 20);
  assert.equal(r.state.days[TODAY], 1);
  assert.equal(r.state.courses.eng.lessons['eng.plain.a'].passed, 100);
});

test('cleanParts keeps well-formed entries only', () => {
  assert.deepEqual(cleanParts({ a: { ts: 1, ok: true, extra: 1 }, b: { ts: 'x', ok: true }, c: null, d: { ts: 2, ok: 'yes' }, e: { ts: NaN, ok: false } }), { a: { ts: 1, ok: true } });
  assert.deepEqual(cleanParts('nope'), {});
  assert.deepEqual(cleanParts([1]), {});
});

test('applyPart with an unknown part id changes nothing', () => {
  const s = fresh();
  const r = applyPart(s, { subject: SUBJECT, lessonId: LESSON_ID, partId: 'nope', partIds: PART_IDS, firstTry: {}, lang: 'en' }, TODAY, 5);
  assert.equal(r.state, s);
  assert.equal(r.xp, 0);
});

test('a retake of a passed split lesson gives no XP and keeps passed', () => {
  let s = fresh();
  PART_IDS.forEach((id, i) => { s = doPart(s, id, { now: 10 + i }).state; });
  const xp = s.xp;
  const r = doPart(s, 'kwh', { now: 99 });
  assert.equal(r.xp, 0);
  assert.equal(r.state.xp, xp);
  assert.equal(lessonOf(r.state).passed, 13);
});
