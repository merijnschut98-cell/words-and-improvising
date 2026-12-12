// Speaking pilot, topic 2 "Toonhoogte en melodie" (pitch): the module index, the micro lessons, XP per part and that
// nothing earned in topic 1 (pace) or kept from before is lost when pitch parts are done. Same checks as topic 1.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { metaOf } from '../src/content/courses/index.js';
import { defaultState, load, save } from '../src/core/storage.js';
import { mergeStates, syncable } from '../src/core/sync.js';
import { partXp, partDone, partsDone, LESSON_BONUS_XP, partIdsOf } from '../src/core/micro.js';
import { applyPart } from '../src/core/course.js';
import { whyComplete, checkVoice } from '../src/content/courses/validate.js';

const PITCH = ['speak.voice.pitch', 'speak.voice.stress', 'speak.voice.endings', 'speak.voice.melody'];
const PACE = ['speak.voice.pace', 'speak.voice.pause', 'speak.voice.chunk', 'speak.voice.silence'];
const meta = metaOf('speak.voice');
const raw = async (lang) => (await import(`../src/content/courses/speak/voice.${lang}.js`)).default.lessons;

test('the module index lists the pitch topic with four levels, after the pace topic', () => {
  assert.deepEqual(meta.topics.map((t) => t.id), ['pace', 'pitch']);
  assert.deepEqual(meta.topics[1].levels, PITCH);
  assert.deepEqual(meta.lessons, [...PACE, ...PITCH]);
  assert.ok(!meta.comingTopics.some((t) => t.id === 'pitch'), 'a written topic is not listed as coming');
  for (const id of PITCH) assert.equal(meta.questions[id], 5);
});

test('every pitch lesson is a micro lesson of 3 to 8 parts that matches the index, in nl and en', async () => {
  for (const lang of ['nl', 'en']) {
    const lessons = await raw(lang);
    for (const id of PITCH) {
      const l = lessons.find((x) => x.id === id);
      assert.ok(l, `${lang} ${id}`);
      const ids = l.parts.map((p) => p.id);
      assert.deepEqual(ids, partIdsOf(meta, id), `${lang} ${id}: part ids follow the index`);
      assert.ok(ids.length >= 3 && ids.length <= 8, `${lang} ${id}: ${ids.length} parts`);
      assert.equal(l.parts.filter((p) => p.example).length, 1, `${lang} ${id}: one example`);
      assert.ok(l.parts.some((p) => p.voice), `${lang} ${id}: a voice part`);
      assert.ok(whyComplete(l), `${lang} ${id}: every teach block has its why`);
      assert.ok(!l.parts.some((p) => p.film), `${lang} ${id}: no film`);
      assert.equal((l.recall || []).length, 5);
    }
  }
});

test('the voice parts of the pitch lessons are valid, and nl and en agree on them', async () => {
  const [nl, en] = [await raw('nl'), await raw('en')];
  for (const id of PITCH) {
    const a = nl.find((l) => l.id === id).parts, b = en.find((l) => l.id === id).parts;
    a.forEach((p, i) => {
      assert.equal(!!p.voice, !!b[i].voice, `${id} ${p.id}`);
      if (!p.voice) return;
      const errs = [];
      checkVoice(p.voice, id, errs); checkVoice(b[i].voice, id, errs);
      assert.deepEqual(errs, []);
      assert.deepEqual({ ...p.voice, text: undefined }, { ...b[i].voice, text: undefined }, `${id} ${p.id}: same kind, seconds, measure, check, compare`);
      assert.ok(!p.voice.baseline, 'only the pace lesson records the baseline');
    });
  }
  // the exercises the design asks for: a hold, a glide, reads and free speech, using the measures the app really has
  const kinds = PITCH.flatMap((id) => nl.find((l) => l.id === id).parts.filter((p) => p.voice).map((p) => p.voice.kind));
  assert.deepEqual([...new Set(kinds)].sort(), ['free', 'glide', 'hold', 'read']);
});

test('XP per micro lesson: parts share 15, the lesson bonus is 5, for every pitch lesson', () => {
  for (const id of PITCH) {
    const n = partIdsOf(meta, id).length;
    const sum = Array.from({ length: n }, (_, i) => partXp(n, i)).reduce((a, b) => a + b, 0);
    assert.equal(sum, 15, id);
  }
  assert.equal(LESSON_BONUS_XP, 5);
});

function doPart(state, lessonId, partId, now) {
  const ids = partIdsOf(meta, lessonId);
  return applyPart(state, { subject: 'speak', lessonId, partId, partIds: ids, firstTry: { [`${lessonId}#r0`]: true }, sure: {}, lang: 'nl' }, '2026-12-12', now).state;
}

test('progress is kept: doing pitch parts leaves the pace record and the old state untouched, and survives save, load and sync', () => {
  const fx = JSON.parse(fs.readFileSync(new URL('./fixtures/v19-state-before-speak-modules.json', import.meta.url), 'utf8'));
  let s = load({ getItem: () => JSON.stringify(fx.state), setItem() {} });
  // topic 1 progress first
  const paceIds = partIdsOf(meta, 'speak.voice.pace');
  paceIds.forEach((id, i) => { s = doPart(s, 'speak.voice.pace', id, 100 + i); });
  assert.ok(s.courses.speak.lessons['speak.voice.pace'].passed, 'pace is finished');
  const paceBefore = JSON.stringify(s.courses.speak.lessons['speak.voice.pace']);
  const xpBefore = s.xp;
  // then two parts of the pitch lesson
  s = doPart(s, 'speak.voice.pitch', 'melody', 200);
  s = doPart(s, 'speak.voice.pitch', 'comfort', 201);
  assert.equal(JSON.stringify(s.courses.speak.lessons['speak.voice.pace']), paceBefore, 'topic 1 is untouched');
  assert.equal(partsDone(s.courses.speak.lessons, 'speak.voice.pitch', partIdsOf(meta, 'speak.voice.pitch')), 2);
  assert.ok(partDone(s.courses.speak.lessons, 'speak.voice.pitch', 'melody'));
  assert.ok(!partDone(s.courses.speak.lessons, 'speak.voice.pitch', 'siren'));
  assert.ok(s.xp > xpBefore, 'the parts earn XP');
  for (const k of ['history', 'drillLevels', 'reviews', 'speakMedals', 'titles']) assert.deepEqual(s[k], fx.state[k], k);
  // save and load
  const box = new Map();
  save({ getItem: (k) => (box.has(k) ? box.get(k) : null), setItem: (k, v) => box.set(k, v) }, s);
  const back = load({ getItem: (k) => (box.has(k) ? box.get(k) : null), setItem() {} });
  assert.deepEqual(back.courses.speak.lessons['speak.voice.pitch'].parts, s.courses.speak.lessons['speak.voice.pitch'].parts);
  assert.equal(back.courses.speak.lessons['speak.voice.pace'].passed, s.courses.speak.lessons['speak.voice.pace'].passed);
  // sync with a phone that has only topic 1
  const other = defaultState();
  const merged = mergeStates(s, syncable(other));
  assert.ok(partDone(merged.courses.speak.lessons, 'speak.voice.pitch', 'comfort'));
  const m2 = mergeStates(other, syncable(s));
  assert.ok(partDone(m2.courses.speak.lessons, 'speak.voice.pitch', 'melody'), 'a new phone pulls the pitch parts');
  assert.ok(m2.courses.speak.lessons['speak.voice.pace'].passed);
});

test('a part id removed from the index would break the pins: the pitch part ids are pinned', () => {
  const pins = JSON.parse(fs.readFileSync(new URL('./fixtures/micro-parts-pins.json', import.meta.url), 'utf8')).lessons;
  for (const id of PITCH) assert.deepEqual(pins[id], partIdsOf(meta, id), id);
});

test('the pitch lessons are not on the why-pending list (they were written with their why)', () => {
  const pending = JSON.parse(fs.readFileSync(new URL('./fixtures/why-pending.json', import.meta.url), 'utf8')).lessons;
  for (const id of PITCH) assert.ok(!pending.includes(id), id);
});
