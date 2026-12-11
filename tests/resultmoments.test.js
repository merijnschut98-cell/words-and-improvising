// UI phase 3 (F2, D2 a): the result moments. The score leads; Andon follows the result (a miss lights
// the middle segment, ochre, and never celebrates); the daily goal is one quiet line with the small
// ring; the same rules hold on the lesson-done card and the micro-lesson finish.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { installFakeDom } from './fixtures/fakedom.js';
import { translator } from '../src/i18n.js';
import { defaultState } from '../src/core/storage.js';
import { MODULES } from '../src/content/courses/index.js';
import { specOf } from '../src/core/practicetest.js';

installFakeDom();
const { celebration, ledByResult } = await import('../src/ui/flairui.js');
const { testResultCard } = await import('../src/ui/practicetest.js');
const { partFinish } = await import('../src/ui/partfinish.js');
const t = translator('nl');
const tEn = translator('en');
const TODAY = '2026-12-11';
const app = (over = {}) => ({ t, lang: 'nl', today: () => TODAY, state: { ...defaultState(), xpDays: { [TODAY]: 30 }, settings: { ...defaultState().settings, ...(over.settings || {}) } }, ...over.app });
const mark = () => { const m = document.createElement('p'); m.className = 'done-mark'; return m; };
const wrap = (nodes) => { const d = document.createElement('div'); d.append(...nodes.filter(Boolean)); return d; };
const seg = (el, cls) => (el.querySelector('.guide').innerHTML.match(new RegExp(`<g class="g-seg ${cls}([^"]*)"`)) || [])[1] || '';

const META = MODULES.find((m) => m.id === 'pm.plan');
const SPEC = specOf(META, 'pm.plan/level/1');
const byTopic = Object.fromEntries(META.topics.slice(0, 2).map((tp) => [tp.id, { correct: 1, total: 3 }]));
const miss = { passed: false, pct: 25, correct: 3, total: 12, xp: 20, goalReached: true, medals: [], titles: [], byTopic, byLevel: {}, gold: false };
const pass = { ...miss, passed: true, pct: 92, correct: 11 };

test('goal reached is one quiet line with the small ring, never a big moment (lesson, test, micro)', () => {
  const el = wrap(celebration(app(), { xp: 20, goalReached: true, medals: [], titles: [] }, { mark: mark(), play: () => {} }).nodes);
  assert.equal(el.querySelectorAll('.celebrate-big').length, 0, 'a lesson with the goal reached has no big goal line');
  const goal = el.querySelector('.result-goal');
  assert.ok(goal.classList.contains('quiet-line'));
  assert.equal(goal.textContent, 'Dagdoel gehaald');
  assert.ok(goal.querySelector('.goal-ring-sm'), 'the small ring');
  assert.equal(el.querySelectorAll('.goal-ring').length, 1, 'one ring only');
  assert.equal(el.querySelector('.celebrate-head .goal-ring'), null, 'no ring beside Andon');
});

test('goal not reached yet: the quiet line says what is left', () => {
  const a = app({ app: { state: { ...defaultState(), xpDays: { [TODAY]: 18 } } } });
  const el = wrap(celebration(a, { xp: 8, goalReached: false, medals: [], titles: [] }, { mark: mark(), play: () => {} }).nodes);
  assert.equal(el.querySelector('.result-goal').textContent, 'Nog 12 XP tot je dagdoel.');
});

test('a miss: Andon lights the middle segment only, no celebration, no big moment, no sound, goal as a quiet line', () => {
  const plays = [];
  const c = celebration(app({ settings: { cheer: true } }), miss, { mark: mark(), play: (n) => plays.push(n), outcome: 'miss' });
  const el = wrap(c.nodes);
  assert.match(seg(el, 'g-mid'), /warn/);
  assert.doesNotMatch(seg(el, 'g-top'), /\bon\b/);
  assert.doesNotMatch(seg(el, 'g-low'), /\bon\b/);
  assert.match(el.querySelector('.guide').innerHTML, /s-wrong/);
  assert.equal(el.querySelectorAll('.celebrate-big').length, 0);
  assert.equal(c.big, null);
  assert.deepEqual(plays, []);
  assert.equal(el.querySelector('.result-goal').textContent, 'Dagdoel gehaald');
  assert.equal(el.querySelector('.result-xp').textContent, '+20 XP');
});

test('a miss still tells a medal or title earned on the way, as a quiet line, without a big moment or sound', () => {
  const plays = [];
  const res = { ...miss, medals: [{ subject: 'pm', moduleId: 'pm.plan', tier: 'bronze' }], titles: [{ subject: 'pm', rank: 2 }] };
  const c = celebration(app({ settings: { cheer: true } }), res, { mark: mark(), play: (n) => plays.push(n), outcome: 'miss' });
  const el = wrap(c.nodes);
  assert.equal(el.querySelectorAll('.celebrate-big').length, 0);
  assert.deepEqual(plays, []);
  const lines = el.querySelectorAll('.quiet-line').filter((x) => !x.className.includes('result-')).map((x) => x.textContent);
  assert.equal(lines.length, 2, 'title and medal as quiet lines');
  assert.match(c.summary, /Brons/);
});

test('a miss with the guide off: no figure and no mark (the score card says it)', () => {
  const el = wrap(celebration(app({ settings: { guide: false } }), miss, { mark: mark(), play: () => {}, outcome: 'miss' }).nodes);
  assert.equal(el.querySelector('.guide'), null);
  assert.equal(el.querySelector('.done-mark'), null);
});

test('a pass: Andon lights all three segments', () => {
  const el = wrap(celebration(app(), pass, { mark: mark(), play: () => {}, outcome: 'pass' }).nodes);
  for (const s of ['g-low', 'g-mid', 'g-top']) assert.match(seg(el, s), /\bon\b/, s);
});

test('the test result card: the score leads, then the sentence, the count, and only then Andon', () => {
  for (const [res, word] of [[miss, 'Nog niet gehaald'], [pass, 'Toets gehaald']]) {
    const a = app();
    const card = testResultCard(a, res, { meta: META, spec: SPEC, subject: 'pm' });
    const kids = card.children;
    assert.ok(kids[0].classList.contains('result-score'), 'first child is the score');
    assert.equal(kids[0].querySelector('.result-figure').textContent, `${res.pct}%`);
    assert.ok(kids[0].querySelector('.result-bar'), 'the bar');
    assert.match(kids[0].querySelector('.result-bar .result-mark').getAttribute('style'), /left:80%/, 'the 80% pass mark');
    assert.equal(kids[1].textContent, word, 'the sentence is next');
    assert.match(kids[2].querySelector('[aria-hidden="true"]').textContent, /^\d+ van 12 goed$/);
    assert.equal(kids[2].querySelector('.sr').textContent, `${res.correct} van 12 goed (${res.pct}%)`, 'the score as text after the focused heading');
    assert.equal(kids[0].getAttribute('aria-hidden'), 'true', 'figure and bar are visual; the count line carries the score');
    const order = (sel) => kids.findIndex((k) => k.matches?.(sel) || k.querySelector?.(sel));
    assert.ok(order('.guide') > order('.result-score'), 'Andon after the score');
    assert.ok(order('.result-goal') > order('.guide'), 'the goal line after Andon');
    assert.ok(order('.result-goal') > order('.test-bars'), 'the goal line under the topic bars (F2)');
    assert.ok(kids[kids.length - 1].classList.contains('result-goal'), 'the goal line closes the card');
  }
});

test('the test result card: Andon follows pass or miss, never the goal', () => {
  const a = app();
  const m = testResultCard(a, miss, { meta: META, spec: SPEC, subject: 'pm' });
  assert.match(m.querySelector('.guide').innerHTML, /s-wrong/);
  assert.equal(m.querySelectorAll('.celebrate-big').length, 0);
  assert.ok(!m.classList.contains('celebrate'));
  assert.ok(m.classList.contains('missed'));
  assert.match(m.textContent, /Je haalt het vanaf 80%/);
  const p = testResultCard(a, pass, { meta: META, spec: SPEC, subject: 'pm' });
  assert.match(p.querySelector('.guide').innerHTML, /s-celebrate/);
  assert.ok(p.classList.contains('celebrate'));
  assert.doesNotMatch(p.textContent, /Je haalt het vanaf/);
  assert.equal(p.querySelector('.guide-say'), null, 'no lesson done line ("Les binnen") on a test');
  assert.equal(p.querySelectorAll('.goal-ring').length, 1);
});

test('the goal line sits under the result on lessons too: ledByResult puts the lead first when there is a moment', () => {
  const c = celebration(app(), { xp: 20, goalReached: true, medals: [], titles: [] }, { mark: mark(), play: () => {} });
  const lead = document.createElement('h2');
  const el = wrap(ledByResult(c, [lead]));
  assert.equal(el.children[0], lead);
  assert.ok(el.children[1].classList.contains('celebrate-head'));
  const retake = celebration(app(), { xp: 0, medals: [], titles: [] }, { mark: mark(), play: () => {} });
  assert.equal(wrap(ledByResult(retake, [lead])).children[0].className, 'done-mark', 'a retake keeps its mark first');
});

test('micro finish: the sentence comes before the XP, the goal is a quiet line', () => {
  const el = partFinish({ t, lang: 'nl', state: defaultState(), today: () => TODAY }, { index: 0, total: 4, doneBefore: 0, doneAfter: 1, xp: 4, goalReached: true, next: { title: 'kW en kWh' }, onNext() {}, onLater() {} }, { play: () => {} });
  const kids = el.children;
  const at = (sel) => kids.findIndex((k) => k.matches?.(sel));
  assert.ok(at('.part-title') < at('.part-xp'), 'sentence before XP');
  assert.ok(at('.part-ring') < at('.part-title'));
  assert.ok(el.querySelector('.part-goal.quiet-line'));
});

test('copy exists in nl and en, no exclamation marks', () => {
  for (const tr of [t, tEn]) {
    assert.notEqual(tr('testCount', 3, 12), 'testCount');
    assert.doesNotMatch(tr('testCount', 3, 12), /!/);
  }
  assert.equal(t('testCount', 3, 12), '3 van 12 goed');
  assert.equal(tEn('testCount', 3, 12), '3 of 12 right');
});

test('the CSS keeps the phase 2 rules for the new classes (tokens, no uppercase, no heavy weights)', () => {
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  for (const cls of ['.result-score', '.result-figure', '.result-bar', '.result-goal', '.result-xp']) assert.ok(css.includes(cls), cls);
  const figure = (css.match(/\.result-figure\s*\{([^}]*)\}/) || [])[1] || '';
  assert.match(figure, /font-size:\s*var\(--text-2xl\)/);
  assert.doesNotMatch(css.match(/\.result-[a-z-]+\s*\{[^}]*\}/g).join(''), /uppercase/);
});
