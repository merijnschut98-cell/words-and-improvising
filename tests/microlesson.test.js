// A split lesson in the lesson screen (design 3.1, section 8): opens at nextPart, the part bar,
// the finish moment, the lesson's end. Driven through the fake DOM with the sample module.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState } from '../src/core/storage.js';
import { translator } from '../src/i18n.js';
import { normaliseModule } from '../src/content/courses/index.js';
import { LESSON_ID, PART_IDS, sampleModule, sampleLesson } from './fixtures/micro-sample.js';

installFakeDom();
const { renderLesson, partBar, partFilmText } = await import('../src/ui/lesson.js');

const tick = () => new Promise((r) => setTimeout(r, 0));
const mod = normaliseModule(sampleModule('nl'));
const lessonNl = mod.lessons[0];
const t = translator('nl');

function fakeApp(state = defaultState()) {
  const calls = [];
  const app = {
    t, lang: 'nl', state, navSeq: 1, today: () => '2026-12-10',
    go: (screen, params) => calls.push([screen, params]),
    setSubject() {}, setState(s) { this.state = s; },
    openModule: () => Promise.resolve(mod), openModuleTerms: () => Promise.resolve(mod),
    startSayIt() {},
  };
  return { app, calls };
}
const params = { subject: 'eng', moduleId: 'eng.sample', lessonId: LESSON_ID };
const withParts = (parts) => ({ ...defaultState(), courses: { ...defaultState().courses, eng: { ...defaultState().courses.eng, lessons: { [LESSON_ID]: { opened: 1, parts } } } } });
const done = (...ids) => Object.fromEntries(ids.map((id, i) => [id, { ts: 100 + i, ok: true }]));
const primary = (root) => root.querySelectorAll('.btn-primary').at(-1);
const bar = (root) => root.querySelector('.part-bar');
const segs = (root) => bar(root).querySelectorAll('li');
const label = (root) => root.querySelector('.part-bar-label').textContent;

// Answers a quiz screen with the right answer for the sample's mc and best questions.
const all = [...lessonNl.recall, ...lessonNl.practice, ...lessonNl.pre];
function answerQuestion(root) {
  const q = all.find((x) => x.q === root.querySelector('.quiz-q').textContent);
  const opt = root.querySelectorAll('.opt').find((o) => o.textContent === q.answer);
  opt.click();
}
// Plays screens until the quiz of the part is finished (read screens, then right answers and the review).
async function playPart(root, { maxSteps = 40 } = {}) {
  for (let i = 0; i < maxSteps; i++) {
    if (root.querySelector('.part-finish') || root.querySelector('.lesson-done')) return;
    if (root.querySelector('.quiz-card')) answerQuestion(root);
    else if (root.querySelector('.quiz-review')) root.querySelector('.quiz-review .btn-primary').click();
    else if (root.querySelector('.pre-card')) {
      const opt = root.querySelector('.opt');
      if (opt) opt.click(); else primary(root).click();
    } else primary(root).click();
    await tick();
  }
  throw new Error('part did not finish');
}

test('a split lesson opens at nextPart: the first part not done, with the part bar', async () => {
  const { app } = fakeApp(withParts(done('push', 'kwh')));
  const root = document.createElement('div');
  renderLesson(app, params, root);
  await tick();
  assert.equal(segs(root).length, 4);
  assert.deepEqual(segs(root).map((s) => s.className), ['part part-done', 'part part-done', 'part part-current', 'part part-todo']);
  assert.equal(label(root), `Microles 3 van 4: ${lessonNl.parts[2].title}`);
  assert.equal(root.querySelector('.pre-card'), null, 'only the first part starts with the guess');
  assert.equal(root.querySelector('.steps'), null, 'the old step row is not shown for a split lesson');
});

test('a fresh split lesson starts with the guess at part 1', async () => {
  const { app } = fakeApp();
  const root = document.createElement('div');
  renderLesson(app, params, root);
  await tick();
  assert.ok(root.querySelector('.pre-card'));
  assert.deepEqual(segs(root).map((s) => s.className), ['part part-current', 'part part-todo', 'part part-todo', 'part part-todo']);
});

test('the part bar marks done parts as buttons that jump back without XP', async () => {
  const state = withParts(done('push', 'kwh'));
  const { app } = fakeApp(state);
  const root = document.createElement('div');
  renderLesson(app, params, root);
  await tick();
  const jumps = root.querySelectorAll('button.part-jump');
  assert.equal(jumps.length, 2);
  assert.equal(jumps[0].getAttribute('aria-label'), `Terug naar microles 1: ${lessonNl.parts[0].title}`);
  jumps[0].click();
  await tick();
  assert.equal(label(root), `Microles 1 van 4: ${lessonNl.parts[0].title}`);
  const xp = app.state.xp;
  await playPart(root);
  assert.equal(app.state.xp, xp, 'a part he did already gives no XP');
  assert.ok(root.querySelector('.part-finish'));
});

test('finishing a part shows the finish moment with the XP and the next title; Volgende goes on, nothing starts by itself', async () => {
  const { app, calls } = fakeApp();
  const root = document.createElement('div');
  renderLesson(app, params, root);
  await tick();
  await playPart(root);
  const fin = root.querySelector('.part-finish');
  assert.ok(fin, 'the finish moment');
  assert.match(fin.textContent, /\+4 XP/);
  assert.match(fin.textContent, new RegExp(`Volgende: ${lessonNl.parts[1].title}`));
  assert.match(fin.textContent, /1\/4/);
  assert.deepEqual(Object.keys(app.state.courses.eng.lessons[LESSON_ID].parts), ['push']);
  assert.equal(app.state.xp, 4);
  // the bar shows part 1 done and no current part
  assert.equal(segs(root)[0].className, 'part part-done');
  assert.equal(root.querySelector('.part-bar .part-current'), null);
  await new Promise((r) => setTimeout(r, 1000)); // longer than the finish moment: it does not move on by itself
  assert.ok(root.querySelector('.part-finish'));
  assert.equal(calls.length, 0);
  root.querySelector('.part-next-btn').click();
  await tick();
  assert.equal(label(root), `Microles 2 van 4: ${lessonNl.parts[1].title}`);
  assert.ok(!root.querySelector('.part-finish'));
});

test('Later leaves the lesson; the part stays saved', async () => {
  const { app, calls } = fakeApp();
  const root = document.createElement('div');
  renderLesson(app, params, root);
  await tick();
  await playPart(root);
  root.querySelector('.part-later-btn').click();
  assert.deepEqual(calls.at(-1), ['home', undefined], 'back to where he came from (exitTarget)');
  assert.ok(app.state.courses.eng.lessons[LESSON_ID].parts.push);
});

test('the last part ends in the lesson card with the bonus, and the lesson is passed', async () => {
  // the sample with its last part asking a plain multiple-choice question (the tap driver cannot play a match)
  const swapped = normaliseModule(sampleModule('nl', (l) => { l.parts[3].ask = ['r0']; l.parts[0].ask = ['r3', 'c0']; }));
  const { app, calls } = fakeApp(withParts(done('push', 'kwh', 'phases')));
  app.openModule = () => Promise.resolve(swapped);
  app.openModuleTerms = () => Promise.resolve(swapped);
  const root = document.createElement('div');
  renderLesson(app, params, root);
  await tick();
  assert.equal(label(root), `Microles 4 van 4: ${lessonNl.parts[3].title}`);
  await playPart(root);
  assert.equal(root.querySelector('.part-finish'), null, 'no finish moment after the last part: the lesson card');
  const card = root.querySelector('.lesson-done');
  assert.ok(card);
  assert.match(card.textContent, /\+3 XP · \+5 bonus/);
  const rec = app.state.courses.eng.lessons[LESSON_ID];
  assert.ok(rec.passed && rec.read);
  assert.equal(app.state.xp, 8);
  assert.equal(calls.length, 0);
});

test('partBar: states, labels and the jump callback', () => {
  const parts = sampleLesson('nl').parts;
  const jumped = [];
  const el = partBar(t, parts, new Set(['push']), 1, (i) => jumped.push(i));
  assert.deepEqual(el.querySelectorAll('li').map((l) => l.className), ['part part-done', 'part part-current', 'part part-todo', 'part part-todo']);
  assert.equal(el.querySelector('li.part-current').getAttribute('aria-current'), 'step');
  el.querySelector('button.part-jump').click();
  assert.deepEqual(jumped, [0]);
  assert.equal(el.querySelectorAll('button').length, 1, 'only a done part is a button');
  assert.equal(el.querySelector('.part-bar-label').textContent, `Microles 2 van 4: ${parts[1].title}`);
  const noCurrent = partBar(t, parts, new Set(['push']), null, () => {});
  assert.equal(noCurrent.querySelector('.part-bar-label').textContent, 'Microlessen');
});

test('an unsplit lesson still runs as before, with the step row', async () => {
  const plain = { id: 'eng.sample.plain', title: 'Plain', gist: 'x.', pre: [{ q: 'P?', options: ['a', 'b', 'c', 'd'], answer: 'a', why: 'w' }], teach: ['one', 'two', 'three'], example: { kind: 'worked', text: 'ex' }, said: 's', recall: [], terms: [] };
  const m = { lessons: [plain] };
  const { app } = fakeApp();
  app.openModule = () => Promise.resolve(m);
  app.openModuleTerms = () => Promise.resolve(m);
  const root = document.createElement('div');
  renderLesson(app, { ...params, lessonId: 'eng.sample.plain' }, root);
  await tick();
  assert.ok(root.querySelector('.steps'));
  assert.equal(root.querySelector('.part-bar'), null);
});

test('a film part with only an example still has text when no film can play', () => {
  // eng.gridbasics.load: the film plays in the station part, which has an example and no teach blocks
  assert.equal(partFilmText({ id: 'station', film: true, example: { kind: 'worked', text: 'A station gets heat pumps.' } }), 'A station gets heat pumps.');
  assert.equal(partFilmText({ id: 'x', film: true, teach: ['One.', 'Two.'] }), 'One.\n\nTwo.');
  assert.equal(partFilmText({ id: 'y', film: true, teach: ['One.'], example: { kind: 'worked', text: 'Ex.' } }), 'One.\n\nEx.');
});
