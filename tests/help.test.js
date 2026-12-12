// "Snap ik niet" on the lesson screen (help ladder step 2): the control, the two panels, aria, the flag in state.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState } from '../src/core/storage.js';
import { translator, STRINGS } from '../src/i18n.js';
import { normaliseModule } from '../src/content/courses/index.js';
import { unclearKey } from '../src/core/unclear.js';
import { LESSON_ID, sampleModule } from './fixtures/micro-sample.js';

installFakeDom();
const { renderLesson, helpBlock } = await import('../src/ui/lesson.js');
const tick = () => new Promise((r) => setTimeout(r, 0));

const SIMPLER = 'Denk aan een tuinslang met een kleine kraan. Het water komt er rustig uit en dat is precies de bedoeling, zo gaat dat ook met de stroom in huis.';
const mod = normaliseModule(sampleModule('nl', (x) => { x.parts[0].simpler = [SIMPLER]; x.parts[1].simpler = [null, null]; }));
const lesson = mod.lessons[0];
const mk = (lang = 'nl') => ({ t: translator(lang), lang, state: defaultState(), saves: 0, setState(s) { this.state = s; this.saves += 1; } });

test('the strings exist in both languages', () => {
  for (const lang of ['nl', 'en']) for (const k of ['helpUnclear', 'helpSimplerLabel', 'helpNoSimpler', 'helpMeanwhile']) assert.ok(STRINGS[lang][k], `${lang} ${k}`);
  assert.equal(translator('nl')('helpUnclear'), 'Snap ik niet');
  assert.equal(translator('en')('helpUnclear'), "I don't get it");
});

test('a real, closed button with aria-expanded and aria-controls pointing at a hidden panel', () => {
  const el = helpBlock(mk(), lesson, lesson.parts[0], 0);
  const btn = el.querySelector('.help-btn');
  assert.equal(btn.tagName.toLowerCase(), 'button');
  assert.equal(btn.getAttribute('type'), 'button');
  assert.equal(btn.getAttribute('aria-expanded'), 'false');
  assert.equal(btn.textContent.trim(), 'Snap ik niet');
  const panel = el.querySelectorAll('.help-open').find((p) => p.getAttribute('id') === btn.getAttribute('aria-controls'));
  assert.ok(panel, 'aria-controls points at the panel');
  assert.equal(panel.hidden, true);
});

test('with a simpler text: the label and the text, no note about the writers; the flag says s = 1', () => {
  const app = mk();
  const el = helpBlock(app, lesson, lesson.parts[0], 0);
  const btn = el.querySelector('.help-btn');
  btn.click();
  assert.equal(btn.getAttribute('aria-expanded'), 'true');
  const open = el.querySelector('.help-open');
  assert.equal(open.hidden, false);
  assert.equal(open.querySelector('.help-label').textContent, 'Eenvoudiger gezegd');
  assert.ok(open.querySelector('.help-panel').textContent.includes('tuinslang'));
  assert.ok(!open.querySelector('.help-note'), 'the learner is not told the tap was passed on (Merijn, 12 Dec)');
  assert.ok(!open.textContent.includes('Genoteerd') && !open.textContent.includes('schrijvers'));
  assert.deepEqual(Object.values(app.state.unclear).map((e) => e.s), [1]);
  assert.ok(unclearKey('nl', LESSON_ID, 'push', 0, lesson.parts[0].teach[0]) in app.state.unclear);
});

test('without a simpler text: a plain "not yet" and the way forward, nothing about passing it on; the flag says s = 0; no terms clause without terms', () => {
  const app = mk();
  const el = helpBlock(app, lesson, lesson.parts[1], 0, { terms: [] });
  el.querySelector('.help-btn').click();
  const text = el.querySelector('.help-open').textContent;
  assert.ok(text.includes('Voor dit stuk is nog geen eenvoudiger uitleg.'));
  assert.ok(!text.includes('Genoteerd') && !text.includes('lijst') && !text.includes('herschrijven'));
  assert.ok(!text.includes('onderstreept'), 'no underlined words in this block');
  assert.ok(!el.querySelector('.help-label'));
  assert.deepEqual(Object.values(app.state.unclear).map((e) => e.s), [0]);
});

test('the terms clause shows when the block has a glossary term', () => {
  const el = helpBlock(mk(), lesson, lesson.parts[1], 0, { terms: [{ term: 'Energie', def: 'Een hoeveelheid.' }] });
  el.querySelector('.help-btn').click();
  assert.ok(el.querySelector('.help-open').textContent.includes('tik op een onderstreept woord'));
});

test('a second tap only closes the panel: the flag stays and is not written again', () => {
  const app = mk();
  const el = helpBlock(app, lesson, lesson.parts[0], 0);
  const btn = el.querySelector('.help-btn');
  btn.click();
  const first = app.state.unclear;
  btn.click();
  assert.equal(btn.getAttribute('aria-expanded'), 'false');
  assert.equal(el.querySelector('.help-open').hidden, true);
  btn.click();
  assert.equal(app.state.unclear, first, 'the same map');
  assert.equal(app.saves, 1, 'one write for three taps');
});

test('a block flagged on an earlier visit is not flagged again', () => {
  const app = mk();
  helpBlock(app, lesson, lesson.parts[0], 0).querySelector('.help-btn').click();
  const ts = Object.values(app.state.unclear)[0].ts;
  helpBlock(app, lesson, lesson.parts[0], 0).querySelector('.help-btn').click();
  assert.equal(Object.values(app.state.unclear)[0].ts, ts);
  assert.equal(app.saves, 1);
});

test('the key follows the language and the block text; the flag holds no text', () => {
  const app = mk('en');
  helpBlock(app, lesson, lesson.parts[1], 1).querySelector('.help-btn').click();
  const [[key, rec]] = Object.entries(app.state.unclear);
  assert.match(key, /^en\|eng\.sample\.grid\|kwh\|1\|[0-9a-f]{8}$/);
  assert.deepEqual(Object.keys(rec).sort(), ['s', 'ts']);
});

test('ids are unique per part and block; the place for the next step shows under the panel', () => {
  const ids = [];
  lesson.parts.forEach((p) => (p.teach || []).forEach((_, k) => ids.push(helpBlock(mk(), lesson, p, k).querySelector('.help-open').getAttribute('id'))));
  assert.equal(new Set(ids).size, ids.length);
  const slot = document.createElement('div');
  slot.className = 'ask-slot';
  const el = helpBlock(mk(), lesson, lesson.parts[0], 0, { extra: slot });
  assert.equal(el.querySelector('.ask-slot'), slot);
  assert.equal(helpBlock(mk(), lesson, lesson.parts[0], 0).querySelector('.ask-slot'), null, 'nothing visible without it');
});

test('no help for a part without teach blocks', () => {
  assert.equal(helpBlock(mk(), lesson, lesson.parts[3], 0), null);
});

// ---- on the screen ----
const t = translator('nl');
const primary = (root) => root.querySelectorAll('.btn-primary').at(-1);
async function toTeach(root) {
  for (let i = 0; i < 6 && root.querySelector('.pre-card'); i++) { const o = root.querySelector('.opt'); if (o) o.click(); else primary(root).click(); await tick(); }
}
test('every teach screen has the help after the teach text, and no other screen has it', async () => {
  const app = { t, lang: 'nl', state: defaultState(), navSeq: 1, today: () => '2026-12-12', go() {}, setSubject() {}, setState(s) { this.state = s; }, openModule: () => Promise.resolve(mod), openModuleTerms: () => Promise.resolve(mod), startSayIt() {} };
  const root = document.createElement('div');
  renderLesson(app, { subject: 'eng', moduleId: 'eng.sample', lessonId: LESSON_ID }, root);
  await tick();
  assert.equal(root.querySelector('.help'), null, 'not on the guess question');
  await toTeach(root);
  const card = root.querySelector('.teach-card');
  assert.ok(card, 'a teach screen');
  const kids = card.children.map((c) => c.className.split(' ')[0]);
  assert.ok(kids.indexOf('help') > kids.indexOf('teach-text'), `help after the teach text: ${kids}`);
  assert.equal(root.querySelectorAll('.help').length, 1);
  primary(root).click();
  await tick();
  assert.equal(root.querySelector('.help'), null, 'not on the questions');
});
