import { test } from 'node:test';
import assert from 'node:assert/strict';
import { defaultState } from '../src/core/storage.js';
import { installFakeDom } from './fixtures/fakedom.js';
import { translator } from '../src/i18n.js';

installFakeDom();
const { renderQuiz } = await import('../src/ui/quiz.js');
const tNl = translator('nl');
const fakeApp = (over = {}) => ({ t: tNl, lang: 'nl', state: defaultState(), navSeq: 1, today: () => '2026-11-02', go() {}, setState(s) { this.state = s; }, ...over });

test('renderQuiz onePass: no hint button, no back button, done after the first review', () => {
  const qs = [{ id: 'eng.fx.a#r0', q: 'q0', options: ['a', 'b', 'c', 'd'], answer: 'a', why: 'w' }, { id: 'eng.fx.b#r0', q: 'q1', options: ['a', 'b', 'c', 'd'], answer: 'a', why: 'w' }];
  const box = document.createElement('div');
  const done = [];
  renderQuiz(fakeApp(), { questions: qs, onePass: true, termsOf: () => [{ term: 'a', def: 'the letter a' }], onDone: (ft, sure) => done.push([ft, sure]) }, box);
  assert.equal(box.querySelector('.quiz-hint-btn'), null);
  assert.equal(box.querySelector('.quiz-back'), null);
  box.querySelectorAll('.opt')[0].click();
  assert.equal(box.querySelector('.quiz-hint-btn'), null);
  assert.equal(box.querySelector('.quiz-back'), null, 'no back on the second question either');
  box.querySelectorAll('.opt')[1].click();
  assert.ok(box.querySelector('.quiz-review'));
  const finish = box.querySelector('.quiz-review .btn-primary');
  assert.equal(finish.textContent, tNl('quizFinish'));
  finish.click();
  assert.equal(done.length, 1);
  assert.deepEqual(done[0][0], { 'eng.fx.a#r0': true, 'eng.fx.b#r0': false });
});
