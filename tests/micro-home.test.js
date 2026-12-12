// Where micro progress shows (design 3.2): the path stops and the Today card, from the index alone.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { translator } from '../src/i18n.js';
import { defaultState } from '../src/core/storage.js';
import { MODULES } from '../src/content/courses/index.js';

installFakeDom();
const { pathModel, topicPath } = await import('../src/ui/pathmap.js');
const { pickWhy } = await import('../src/ui/coursehome.js');
const { courseTodayPick } = await import('../src/core/course.js');

const t = translator('nl');
const FLOW = MODULES.find((m) => m.id === 'eng.flow');
const IDS = ['a', 'b', 'c', 'd', 'e', 'f'];
// the real module with its first lesson split into six
const META = { ...FLOW, parts: { 'eng.flow.takt': IDS } };
const stateWith = (rec) => ({ ...defaultState(), courses: { ...defaultState().courses, eng: { ...defaultState().courses.eng, lessons: { 'eng.flow.takt': rec } } } });
const parts = (n) => Object.fromEntries(IDS.slice(0, n).map((id, i) => [id, { ts: 10 + i, ok: true }]));
const stopOf = (model) => model.topics[0].stops[0];

test('a half-done split lesson shows a partial stop 3/6 with its aria label', () => {
  const model = pathModel(stateWith({ opened: 1, parts: parts(3) }), META, 'nl');
  assert.deepEqual(stopOf(model).partial, { done: 3, total: 6 });
  assert.equal(stopOf(model).state, 'todo');
  const el = topicPath(t, 'Takt en lijnbalans', model.topics[0], () => {});
  const stop = el.querySelector('button.path-stop');
  assert.ok(stop.classList.contains('s-partial'));
  assert.match(stop.getAttribute('aria-label'), /3 van 6 microlessen klaar/);
  assert.match(el.querySelector('.path-partial').textContent, /3\/6/);
  assert.ok(el.querySelector('.part-arc'), 'a thin ring arc around the stop');
});

test('a passed split lesson shows as passed with no partial', () => {
  const model = pathModel(stateWith({ opened: 1, parts: parts(3), read: 5, passed: 6 }), META, 'nl');
  assert.equal(stopOf(model).partial, undefined);
  assert.equal(stopOf(model).state, 'passed');
  const el = topicPath(t, 'Takt en lijnbalans', model.topics[0], () => {});
  assert.equal(el.querySelector('.s-partial'), null);
  assert.equal(el.querySelector('.path-partial'), null);
});

test('a stop with no part done, or an unsplit lesson, looks as today', () => {
  assert.equal(stopOf(pathModel(stateWith({ opened: 1 }), META, 'nl')).partial, undefined);
  assert.equal(stopOf(pathModel(stateWith({ opened: 1, parts: parts(2) }), FLOW, 'nl')).partial, undefined, 'the index has no parts for it');
  const el = topicPath(t, 'Takt', pathModel(stateWith({}), META, 'nl').topics[0], () => {});
  assert.equal(el.querySelector('.path-partial'), null);
});

test('the Today card names the part to resume, and a fresh split lesson says how many parts it has', () => {
  const modules = MODULES.map((m) => (m.id === 'eng.flow' ? META : m));
  const resume = courseTodayPick(stateWith({ opened: 1, parts: parts(3) }), 'eng', 'nl', '2026-12-10', modules);
  assert.equal(resume.reason, 'lesson');
  assert.equal(resume.why, 'resume');
  assert.equal(resume.lessonId, 'eng.flow.takt');
  assert.deepEqual(resume.part, { index: 3, total: 6, partId: 'd', resume: true });
  assert.match(pickWhy(t, 'nl', resume, META, modules), /Ga verder waar je was/);
  assert.match(pickWhy(t, 'nl', resume, META, modules), /Microles 4 van 6/);
  const fresh = courseTodayPick(stateWith({}), 'eng', 'nl', '2026-12-10', modules);
  assert.deepEqual(fresh.part, { index: 0, total: 6, partId: 'a', resume: false });
  assert.match(pickWhy(t, 'nl', fresh, META, modules), /6 microlessen/);
  // a pick with no part reads as before
  const plain = courseTodayPick(stateWith({}), 'eng', 'nl', '2026-12-10', MODULES);
  assert.equal(plain.part, undefined);
  assert.ok(!/microles/i.test(pickWhy(t, 'nl', plain, FLOW, MODULES)));
});
