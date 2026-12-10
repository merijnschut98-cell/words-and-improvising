// The validator's rules for split lessons (design 2026-12-10, section 5): each with a failing and a passing sample.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { checkParts, validateModule, lessonCalcProblems, calcItems, MAX_LESSON_CALC, MAX_MODULE_CALC, checkModulePictures } from '../src/content/courses/validate.js';
import { MODULES, loadModule, normaliseModule } from '../src/content/courses/index.js';
import { LESSON_ID, SAMPLE_META, sampleLesson, sampleModule } from './fixtures/micro-sample.js';

const metaWith = (over = {}) => ({ ...SAMPLE_META, ...over });
const problems = (edit, meta = SAMPLE_META, lang = 'en') => { const errs = []; checkParts(sampleLesson(lang, edit), meta, lang, errs); return errs; };
const module2 = (editEn = null, editNl = null, meta = SAMPLE_META) => validateModule(sampleModule('en', editEn), sampleModule('nl', editNl), meta);
const has = (errs, re) => assert.ok(errs.some((e) => re.test(e)), `expected a problem matching ${re}, got:\n${errs.join('\n')}`);

test('the sample split lesson is valid in both languages', () => {
  assert.deepEqual(module2(), []);
  assert.deepEqual(problems(null), []);
});

test('3 to 8 parts', () => {
  has(problems((l) => { l.parts = l.parts.slice(0, 2); }), /needs 3–8 parts/);
  has(problems((l) => { l.parts = [...l.parts, ...l.parts, ...l.parts]; }), /needs 3–8 parts/);
});

test('part ids: pattern, unique, and equal to the index in the same order', () => {
  has(problems((l) => { l.parts[0].id = 'Push!'; }), /must match/);
  has(problems((l) => { l.parts[1].id = 'push'; }), /duplicate part id/);
  has(problems(null, metaWith({ parts: { [LESSON_ID]: ['push', 'kwh', 'peak', 'phases'] } })), /differ from the index/);
  has(problems(null, metaWith({ parts: {} })), /index has no parts/);
  // the index lists parts but the lesson has none, and the other way round
  const plain = { lessons: [{ ...sampleLesson('en'), parts: undefined }] };
  has(validateModule(plain, plain, SAMPLE_META), /index lists parts for it but the lesson has none/);
  has(validateModule(sampleModule('en'), sampleModule('nl'), metaWith({ parts: { [LESSON_ID]: ['push', 'kwh', 'phases', 'peak'], 'eng.sample.gone': ['a', 'b', 'c'] } })), /not a lesson of the module/);
});

test('a part has a title of at most 6 words and 1 or 2 teach blocks of at most 90 words', () => {
  has(problems((l) => { l.parts[0].title = 'one two three four five six seven'; }), /title has 7 words/);
  has(problems((l) => { l.parts[0].title = ''; }), /title missing/);
  has(problems((l) => { l.parts[0].teach = ['a', 'b', 'c']; }), /teach needs 1 or 2 blocks/);
  has(problems((l) => { l.parts[0].teach = []; }), /needs 1 or 2 teach blocks, or the example/);
  has(problems((l) => { l.parts[0].teach = [Array(91).fill('word').join(' ')]; }), /has 91 words/);
  assert.deepEqual(problems((l) => { l.parts[3].teach = []; }), [], 'a part with the example may have no teach');
});

test('exactly one part has the example; the kind follows the level as before', () => {
  has(problems((l) => { l.parts[0].example = { kind: 'worked', text: 'x' }; }), /exactly one part has the example \(has 2\)/);
  has(problems((l) => { delete l.parts[3].example; l.parts[3].teach = ['x']; }), /exactly one part has the example \(has 0\)/);
  has(module2((l) => { l.parts[3].example = { kind: 'faded', text: 'x', ask: 'a?', reveal: 'b' }; }), /level 3–4 uses a faded|faded example only/);
});

test('film: at most one part, only with a lesson film, and a lesson film needs exactly one', () => {
  has(problems((l) => { l.parts[0].film = true; }), /has film: true but the lesson has no film/);
  has(problems((l) => { l.film = 'eng.sample.grid'; }), /needs exactly one part with film: true/);
  has(problems((l) => { l.film = 'eng.sample.grid'; l.parts[0].film = true; l.parts[1].film = true; }), /at most one part has film: true/);
  assert.deepEqual(problems((l) => { l.film = 'eng.sample.grid'; l.parts[3].film = true; }), []);
});

test('each part asks 1 to 3 refs that exist; every question is asked exactly once; every part asks a recall question', () => {
  has(problems((l) => { l.parts[0].ask = []; }), /ask needs 1 to 3/);
  has(problems((l) => { l.parts[0].ask = ['r0', 'c0', 'c1', 'r1']; }), /ask needs 1 to 3/);
  has(problems((l) => { l.parts[0].ask = ['r9', 'c0']; }), /ask r9 does not exist/);
  has(problems((l) => { l.parts[0].ask = ['x1']; }), /must look like r0/);
  has(problems((l) => { l.parts[0].ask = ['r0', 'c0']; l.parts[1].ask = ['r0', 'r1', 'r4']; }), /recall r0 must be asked by exactly one part \(asked 2 times\)/);
  has(problems((l) => { l.parts[1].ask = ['r1']; }), /recall r4 must be asked by exactly one part \(asked 0 times\)/);
  has(problems((l) => { l.parts[2].ask = ['c1']; l.parts[1].ask = ['r1', 'r4', 'r2']; }), /asks no recall question/);
  has(problems((l) => { l.parts[0].ask = ['r0']; }), /practice c0 must be asked by exactly one part/);
});

test('recall has 4 to 8 questions and the index count matches; practice 0 to 6', () => {
  has(module2((l) => { l.recall = l.recall.slice(0, 3); l.parts[1].ask = ['r1']; l.parts[3].ask = ['r2']; l.parts[2].ask = ['c1']; }, null), /needs 4–8 recall questions/);
  has(validateModule(sampleModule('en'), sampleModule('nl'), metaWith({ questions: { [LESSON_ID]: 4 } })), /differs from the index count 4/);
  has(module2((l) => { l.practice = [...l.practice, ...l.practice, ...l.practice, ...l.practice]; }), /practice needs 0–6/);
});

test('the kinds mix: 3 kinds, 2 puzzle kinds, 80 percent taps, at most 1 gap', () => {
  const allMc = (l) => { l.recall = l.recall.map((q) => ({ q: q.q, options: ['a', 'b', 'c', 'd'], answer: 'a', why: 'w' })); l.practice = []; l.parts[0].ask = ['r0']; l.parts[2].ask = ['r2']; };
  has(problems(allMc, SAMPLE_META), /at least 3 different question kinds/);
  has(problems(allMc, SAMPLE_META), /at least 2 questions of kind all, order, match or gap/);
  const twoGaps = (l) => { l.practice[0] = { ...l.practice[1] }; };
  has(problems(twoGaps), /at most 1 gap question per lesson/);
  // 80 percent: 2 typed of 7 is 29 percent
  const typed = (l) => { l.practice[0] = { ...l.practice[1] }; };
  has(problems(typed), /at most 20 percent of the questions may need typing/);
  assert.ok(!problems(null).some((e) => /typing|gap question|different question kinds|kind all/.test(e)));
});

test('a gap answer is one word; order has at most 5 items; match at most 4 pairs', () => {
  has(problems((l) => { l.practice[1].accept = ['two words']; }), /gap answer is one word/);
  has(problems((l) => { l.practice[1].accept = ['abcdefghijklmnopqrstu']; }), /gap answer is one word of at most 20/);
  has(problems((l) => { l.recall[2].items = ['a', 'b', 'c', 'd', 'e', 'f']; }), /order question has at most 5 items/);
  has(problems((l) => { l.recall[3].pairs = [['a', '1'], ['b', '2'], ['c', '3'], ['d', '4'], ['e', '5']]; }), /match question has at most 4 pairs/);
});

test('practice questions get today’s question checks, and are not allowed in an unsplit lesson', () => {
  has(module2((l) => { l.practice[0].why = ''; }), /practice 0: why missing/);
  has(module2((l) => { l.practice[0].options = ['a', 'a', 'b', 'c']; }), /practice 0: options must be distinct|answer not in options/);
  const unsplit = { lessons: [{ ...sampleLesson('en'), parts: undefined, teach: ['a', 'b', 'c'], example: { kind: 'worked', text: 'x' } }] };
  has(validateModule(unsplit, unsplit, { ...SAMPLE_META, parts: undefined }), /practice questions belong to a split lesson/);
});

test('en and nl agree on parts (ids, order, ask, film, example), practice count and kinds', () => {
  has(module2(null, (l) => { l.parts[0].id = 'duw'; }), /parts differ between en and nl/);
  has(module2(null, (l) => { l.parts[0].ask = ['c0', 'r0']; }), /parts differ between en and nl/);
  has(module2(null, (l) => { l.parts[1].teach = [l.parts[1].teach[0]]; }), /parts differ between en and nl/);
  has(module2(null, (l) => { l.practice = [l.practice[0]]; l.parts[2].ask = ['r2']; }), /practice counts differ/);
  has(module2(null, (l) => { l.practice[0] = { q: 'q', options: ['a', 'b', 'c', 'd'], answer: 'a', why: 'w' }; }), /practice 0: kind differs between en and nl/);
});

test('practice joins the select-all spread rule', () => {
  const allWith = (n) => (l) => {
    l.recall[1] = { ...l.recall[1], options: ['a', 'b', 'c', 'd', 'e'], answers: ['a', 'b', 'c'].slice(0, n) };
    l.practice[0] = { q: 'Which apply?', kind: 'all', options: ['a', 'b', 'c', 'd', 'e'], answers: ['a', 'b', 'c'].slice(0, n), why: 'w' };
  };
  has(module2(allWith(2), allWith(2)), /every select-all question has 2 correct answers/);
});

test('picture ids and positions of a split lesson are checked on the flattened lesson', () => {
  const pictures = { 'eng.sample.phases': { kind: 'flow', steps: [{ nl: 'duw', en: 'push' }, { nl: 'stroming', en: 'flow' }] } };
  const edit = (l) => { l.parts[0].pictures = [{ id: 'eng.sample.phases', alt: 'Push and flow.' }]; };
  const en = sampleModule('en', edit);
  const nl = sampleModule('nl', edit);
  assert.deepEqual(checkModulePictures(en, nl, pictures, 'eng.sample'), [], 'labels: push is in the teach text; flow too');
  const noFile = checkModulePictures(en, nl, {}, 'eng.sample');
  assert.ok(noFile.some((e) => /not in pictures\/eng\.sample\.js/.test(e)));
  const tooMany = sampleModule('en', (l) => { l.parts[0].pictures = [{ id: 'eng.sample.a', alt: 'a' }, { id: 'eng.sample.b', alt: 'b' }, { id: 'eng.sample.c', alt: 'c' }]; });
  assert.ok(checkModulePictures(tooMany, tooMany, {}, 'eng.sample').some((e) => /pictures needs 1 to 2 entries/.test(e)));
});

// ---- Engineering calculations (5.2) ----
const num = (n) => ({ q: `Q${n}?`, number: n, tolerance: 1, unit: 'kW', why: 'w' });
const lessonWithCalcs = (n) => ({ ...sampleLesson('en', (l) => { l.recall[0] = n >= 1 ? num(1) : l.recall[0]; l.recall[4] = n >= 2 ? num(2) : l.recall[4]; l.practice[0] = n >= 3 ? num(3) : l.practice[0]; }) });

test('calcItems counts num items and gaps with a number as answer', () => {
  assert.equal(calcItems([num(1), { kind: 'gap', text: 'x ___', accept: ['12'], why: 'w', q: 'q' }, { kind: 'gap', text: 'x ___', accept: ['watt'] }, { options: [], answer: 'a' }]).length, 2);
  assert.equal(MAX_LESSON_CALC, 1);
  assert.equal(MAX_MODULE_CALC, 4);
});

test('a split Engineering lesson has at most 1 calculation item (pre, recall and practice)', () => {
  assert.deepEqual(lessonCalcProblems([lessonWithCalcs(1)], SAMPLE_META, 'en'), []);
  has(lessonCalcProblems([lessonWithCalcs(2)], SAMPLE_META, 'en'), /2 calculation items; a split Engineering lesson has at most 1/);
  has(lessonCalcProblems([lessonWithCalcs(3)], SAMPLE_META, 'en'), /3 calculation items/);
  const inPre = sampleLesson('en', (l) => { l.pre = [num(1)]; l.recall[0] = num(2); });
  has(lessonCalcProblems([inPre], SAMPLE_META, 'en'), /2 calculation items/);
});

test('Projects is exempt from the calculation cap', () => {
  const pm = { ...SAMPLE_META, id: 'pm.sample', subject: 'pm' };
  assert.deepEqual(lessonCalcProblems([lessonWithCalcs(3)], pm, 'en'), []);
});

test('a module whose lessons are all split has at most 4 calculation items', () => {
  const ids = ['a', 'b', 'c', 'd', 'e'].map((x) => `eng.sample.${x}`);
  const meta = { ...SAMPLE_META, lessons: ids };
  const lessons = ids.map((id) => ({ ...lessonWithCalcs(1), id }));
  has(lessonCalcProblems(lessons, meta, 'en'), /5 calculation items in the module; at most 4/);
  assert.deepEqual(lessonCalcProblems(lessons.slice(0, 4), { ...meta, lessons: ids.slice(0, 4) }, 'en'), []);
  // a module with an unsplit lesson is not capped as a whole yet (it is being split lesson by lesson)
  const mixed = [...lessons.slice(0, 4), { ...lessons[4], parts: undefined }];
  assert.ok(!lessonCalcProblems(mixed, meta, 'en', ['eng.sample.e']).some((e) => /in the module/.test(e)));
});

test('the pending list: an unsplit lesson over the cap must be listed, a listed one may not be split or within the cap', () => {
  const unsplit = { ...lessonWithCalcs(2), parts: undefined, teach: ['a'], example: { kind: 'worked', text: 'x' } };
  has(lessonCalcProblems([unsplit], SAMPLE_META, 'en', []), /not in lesson-calc-pending\.json/);
  assert.deepEqual(lessonCalcProblems([unsplit], SAMPLE_META, 'en', [LESSON_ID]), []);
  has(lessonCalcProblems([lessonWithCalcs(1)], SAMPLE_META, 'en', [LESSON_ID]), /is split, so it may not be in lesson-calc-pending/);
  has(lessonCalcProblems([{ ...unsplit, recall: [unsplit.recall[1]], pre: [] }], SAMPLE_META, 'en', [LESSON_ID]), /within the cap; remove it/);
});

test('lesson-calc-pending.json lists only real, unsplit, over-the-cap Engineering lessons (the ratchet)', async () => {
  const pending = JSON.parse(fs.readFileSync(new URL('./fixtures/lesson-calc-pending.json', import.meta.url), 'utf8')).lessons;
  assert.ok(pending.length > 0);
  assert.equal(new Set(pending).size, pending.length);
  const eng = MODULES.filter((m) => m.subject === 'eng');
  for (const id of pending) assert.ok(eng.some((m) => m.lessons.includes(id)), `${id} is not an Engineering lesson`);
  for (const m of eng) {
    for (const lang of ['en', 'nl']) {
      const mod = await loadModule(m.subject, m.id, lang);
      assert.deepEqual(lessonCalcProblems(mod.lessons, m, lang, pending), [], `${m.id} ${lang}`);
    }
  }
});

test('a split lesson has no teach, example or pictures of its own: flatLesson would hide them', () => {
  has(problems((l) => { l.teach = ['An old block left behind.']; }), /teach, example and pictures belong in the parts/);
  has(problems((l) => { l.example = { kind: 'worked', text: 'Left behind.' }; }), /teach, example and pictures belong in the parts/);
  has(problems((l) => { l.pictures = [{ id: 'eng.sample.phases', alt: 'x', after: 0 }]; }), /teach, example and pictures belong in the parts/);
  assert.deepEqual(problems(null), []);
  // the same lesson after loadModule (normaliseModule) carries the derived fields: still valid
  const loaded = (lang) => normaliseModule(sampleModule(lang));
  assert.ok(loaded('en').lessons[0].teach.length);
  assert.deepEqual(validateModule(loaded('en'), loaded('nl'), SAMPLE_META), []);
});
