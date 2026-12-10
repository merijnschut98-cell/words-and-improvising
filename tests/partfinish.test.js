// The finish moment of a micro lesson (design 3.3): 900 ms, skippable, reduced motion, sound only when cheer is on.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState } from '../src/core/storage.js';
import { translator } from '../src/i18n.js';
import { cheerOn, CUES } from '../src/core/sound.js';

installFakeDom();
const { partFinish, PART_FINISH_MS } = await import('../src/ui/partfinish.js');

const app = (settings = {}) => ({ t: translator('nl'), lang: 'nl', state: { ...defaultState(), settings: { ...defaultState().settings, ...settings } }, today: () => '2026-12-10' });
const base = { index: 3, total: 6, doneBefore: 3, doneAfter: 4, xp: 3, goalReached: false, next: { title: 'Wat 3 × 25 A betekent' } };
const texts = (el) => el.textContent;

test('the finish moment lasts under 2 seconds', () => {
  assert.equal(PART_FINISH_MS, 900);
  assert.ok(PART_FINISH_MS < 2000);
});

test('it shows the count, the XP and the next title, with two live buttons', () => {
  const calls = [];
  const el = partFinish(app(), { ...base, onNext: () => calls.push('next'), onLater: () => calls.push('later') }, { play: () => {} });
  assert.match(texts(el), /4\/6/);
  assert.match(texts(el), /\+3 XP/);
  assert.match(texts(el), /Microles klaar/);
  assert.match(texts(el), /Volgende: Wat 3 × 25 A betekent/);
  const next = el.querySelector('.part-next-btn');
  const later = el.querySelector('.part-later-btn');
  assert.equal(next.textContent, 'Volgende microles');
  assert.equal(later.textContent, 'Later');
  assert.ok(el.classList.contains('animating'), 'buttons are live from the first frame, while it animates');
  next.click();
  later.click();
  assert.deepEqual(calls, ['next', 'later']);
});

test('one polite line for screen readers, and the animation is hidden from them', () => {
  const el = partFinish(app(), { ...base, onNext() {}, onLater() {} }, { play: () => {} });
  const live = el.querySelector('.sr');
  assert.equal(live.getAttribute('aria-live'), 'polite');
  assert.equal(live.textContent, 'Microles 4 van 6 klaar, plus 3 XP');
  assert.equal(el.querySelector('.part-ring').getAttribute('aria-hidden'), 'true');
});

test('a tap, Enter or Space skips to the final state at once', () => {
  for (const how of [(el) => el.dispatch('click'), (el) => el.dispatch('keydown', { key: 'Enter' }), (el) => el.dispatch('keydown', { key: ' ' })]) {
    const el = partFinish(app(), { ...base, onNext() {}, onLater() {} }, { play: () => {} });
    assert.ok(el.classList.contains('animating'));
    how(el);
    assert.ok(el.classList.contains('settled'));
    assert.ok(!el.classList.contains('animating'));
  }
});

test('it settles by itself after the short animation', async () => {
  const el = partFinish(app(), { ...base, onNext() {}, onLater() {} }, { play: () => {}, ms: 20 });
  assert.ok(el.classList.contains('animating'));
  await new Promise((r) => setTimeout(r, 60));
  assert.ok(el.classList.contains('settled'));
});

test('reduced motion shows the end state at once, with no timers', () => {
  const was = window.matchMedia;
  window.matchMedia = () => ({ matches: true });
  try {
    const el = partFinish(app(), { ...base, onNext() {}, onLater() {} }, { play: () => {} });
    assert.ok(el.classList.contains('settled'));
    assert.ok(!el.classList.contains('animating'));
  } finally { window.matchMedia = was; }
});

test('the part cue plays only when cheerOn', () => {
  const heard = [];
  const play = (cue) => heard.push(cue);
  partFinish(app({ cheer: false }), { ...base, onNext() {}, onLater() {} }, { play });
  partFinish(app({ cheer: true, sound: false }), { ...base, onNext() {}, onLater() {} }, { play });
  assert.deepEqual(heard, []);
  partFinish(app({ cheer: true }), { ...base, onNext() {}, onLater() {} }, { play });
  assert.deepEqual(heard, ['part']);
  assert.ok(CUES.part);
  assert.equal(cheerOn({ cheer: true }), true);
  assert.equal(cheerOn({}), false);
});

test('without a next part there is no next line; with no XP no XP line; the goal shows when reached', () => {
  const el = partFinish(app(), { ...base, xp: 0, next: null, goalReached: true, onNext() {}, onLater() {} }, { play: () => {} });
  assert.ok(!/Volgende:/.test(texts(el)));
  assert.ok(!/\+\d+ XP/.test(texts(el)));
  assert.match(texts(el), /Dagdoel gehaald/);
  assert.equal(el.querySelector('.part-xp'), null);
});

test('a line that is left out leaves no "null" on the screen (seen in the browser at 320 px)', () => {
  for (const over of [{}, { xp: 0 }, { next: null }, { goalReached: true }, { xp: 0, next: null, goalReached: false }]) {
    const el = partFinish(app(), { ...base, ...over, onNext() {}, onLater() {} }, { play: () => {} });
    assert.ok(!/null|undefined/.test(texts(el)), `${JSON.stringify(over)}: ${texts(el)}`);
  }
});
