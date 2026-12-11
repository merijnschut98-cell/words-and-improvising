import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { defaultState } from '../src/core/storage.js';
import { installFakeDom } from './fixtures/fakedom.js';
import { translator } from '../src/i18n.js';

// Unslop phase 1 (11 Dec): one primary button, quiet text buttons for hint and back,
// three button variants, one icon per card, upright glosses, scaleX bars.
installFakeDom();
const { renderQuiz } = await import('../src/ui/quiz.js');
const tNl = translator('nl');
const fakeApp = () => ({ t: tNl, lang: 'nl', state: defaultState(), navSeq: 1, today: () => '2026-11-02', go() {}, setState(s) { this.state = s; } });
const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
const rule = (sel) => { const m = css.match(new RegExp(`(?:^|\\n)${sel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*\\{([^}]*)\\}`)); assert.ok(m, `rule ${sel}`); return m[1]; };

const numQs = [
  { id: 'eng.fx.n0', q: 'Hoeveel is 2 + 2?', number: 4, tolerance: 0.01, why: 'w' },
  { id: 'eng.fx.n1', q: 'Hoeveel is 3 + 3?', number: 6, tolerance: 0.01, why: 'w' },
];
const termsOf = () => [{ term: 'optelling', def: 'bij elkaar' }];

test('quiz question: Verder is the only primary button and comes first; hint and back sit in one quiet row after it', () => {
  const box = document.createElement('div');
  renderQuiz(fakeApp(), { questions: numQs, termsOf, onDone() {} }, box);
  box.querySelector('.quiz-num').value = '4';
  box.querySelector('.quiz-actions .btn-primary').click();
  const actions = box.querySelector('.quiz-actions');
  const kids = actions.children;
  assert.ok(kids[0].classList.contains('btn-primary'), 'Verder first (focus order)');
  assert.equal(actions.querySelectorAll('.btn-primary').length, 1);
  const row = kids[1];
  assert.ok(row.classList.contains('quiet-row'));
  const hint = row.querySelector('.quiz-hint-btn');
  const back = row.querySelector('.quiz-back');
  assert.ok(hint && back, 'hint and back live in the quiet row');
  for (const b of [hint, back]) {
    assert.ok(b.classList.contains('btn-quiet'));
    assert.ok(!b.classList.contains('btn-ghost'), 'no outline on a quiet button');
  }
  assert.ok(row.children.indexOf(hint) < row.children.indexOf(back), 'hint before back');
  assert.equal(actions.querySelectorAll('.btn-ghost').length, 0);
});

test('choice question: hint is a quiet text button too', () => {
  const qs = [{ id: 'eng.fx.c0', q: 'q optelling', options: ['a', 'b', 'c', 'd'], answer: 'a', why: 'w' }, { id: 'eng.fx.c1', q: 'q2', options: ['a', 'b', 'c', 'd'], answer: 'a', why: 'w' }];
  const box = document.createElement('div');
  renderQuiz(fakeApp(), { questions: qs, termsOf, onDone() {} }, box);
  const hint = box.querySelector('.quiz-hint-btn');
  assert.ok(hint.classList.contains('btn-quiet'));
  assert.ok(box.querySelector('.quiet-row .quiz-hint-btn'));
});

test('the three button variants are defined together: primary, secondary (outline, .btn-ghost) and quiet (text)', () => {
  assert.match(css, /Button variants/);
  assert.match(rule('.btn-quiet'), /background: transparent/);
  assert.match(rule('.btn-quiet'), /border-color: transparent/);
  assert.match(rule('.btn-quiet'), /min-height: 44px/);
  assert.match(rule('.btn-quiet'), /color: var\(--accent-dark\)/);
  assert.match(rule('.quiet-row'), /display: flex/);
  assert.match(css, /\.btn-quiet\.small \{[^}]*min-height: 44px/);
});

test('no dashed borders on locked test chips; a locked item is not a button', () => {
  assert.doesNotMatch(css, /\.test-chip\.locked \{[^}]*dashed/);
  assert.doesNotMatch(css, /\.test-chip\.coming \{[^}]*dashed/);
});

test('glosses are upright, not italic', () => {
  assert.doesNotMatch(rule('.term-en'), /italic/);
  assert.doesNotMatch(rule('.module-row .module-en-line'), /italic/);
});

test('progress bars scale, they do not animate width', () => {
  assert.doesNotMatch(css, /transition:[^;}]*\bwidth\b/);
  assert.match(rule('.pbar > i'), /transform-origin: left/);
  assert.match(rule('.pbar > i'), /width: 100%/);
});

test('icons: one fixed size, heading or muted colour; petrol only on the next step', () => {
  for (const sel of ['.start-subject .ico', '.btn-hero .hero-title .ico', '.speak-home .review-card .hero-title .ico', '.speak-home .boss-card .hero-title .ico', '.due-card .hero-title .ico', '.rw-entry-title .ico', '.today-what .ico', '.start-meta .ico']) {
    const r = rule(sel);
    assert.doesNotMatch(r, /accent-dark/, sel);
  }
  assert.match(rule('.card-icons .ico, .start-subject .ico, .hero-title .ico, .rw-entry-title .ico'), /width: 18px; height: 18px/);
});

test('a start card has one icon, the subject', () => {
  const src = fs.readFileSync(new URL('../src/ui/home.js', import.meta.url), 'utf8');
  const start = src.slice(src.indexOf('function startCard'), src.indexOf('function breakCard'));
  assert.doesNotMatch(start, /start-what'[^)]*ico\(/);
  assert.doesNotMatch(start, /replaceChildren\(ico/);
});

test('the sparkline has an empty line that says what will appear, and ignores non-numbers', async () => {
  assert.ok(tNl('chartEmpty').length > 10);
  assert.ok(translator('en')('chartEmpty').length > 10);
  const { chartValues } = await import('../src/ui/progress.js');
  assert.deepEqual(chartValues([100, undefined, NaN, null, 120]), [100, 120]);
});

test('welcome dots keep even gaps: the dot changes length without a width animation or a scaled box', () => {
  // a scaled 24 px box leaves 16 px of empty layout next to each short dot, so the gaps differ (review, 11 Dec)
  assert.doesNotMatch(rule('.welcome-dots i'), /scaleX/);
  assert.doesNotMatch(rule('.welcome-dots i'), /transition:[^;]*\bwidth\b/);
  assert.match(rule('.welcome-dots i'), /width: 8px/);
  assert.match(rule('.welcome-dots i.on'), /width: 24px/);
});

test('a quiet button directly on a screen sits centred under the primary, not stretched full width', () => {
  assert.match(rule('.lesson > .btn-quiet'), /align-self: center/);
  assert.match(rule('.practice-test > .btn-quiet'), /align-self: center/);
});
