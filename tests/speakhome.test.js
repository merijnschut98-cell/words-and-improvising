import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { installFakeDom } from './fixtures/fakedom.js';
import { translator } from '../src/i18n.js';

// Unslop phase 4 (11 Dec): the speaking home has two card types, an action card
// and a row, the four sections stay, and Andon introduces himself only on the start screen.
installFakeDom();
const { renderHome } = await import('../src/ui/home.js');
const { defaultState } = await import('../src/core/storage.js');
const promptsNl = (await import('../src/content/prompts.nl.js')).default;
const tNl = translator('nl');
const tEn = translator('en');
const TODAY = '2026-11-02';

const mkApp = (state, subject = 'speak', t = tNl, lang = 'nl') => ({
  t, lang, today: () => TODAY, state, subject, content: promptsNl, session: null, saved: [],
  setState(s) { this.state = s; this.saved.push(s); }, go() {}, setSubject() {}, openModule: () => new Promise(() => {}), dueReviews: () => [],
  startDrill() {}, startLesson() {}, startQuick() {}, startReviews() {},
});
const render = (app) => { const root = document.createElement('div'); renderHome(app, {}, root); return root; };
const fresh = () => ({ ...defaultState(), onboarded: true });
const returning = () => ({ ...defaultState(), onboarded: true, ui: { andonIntro: true }, xpDays: { [TODAY]: 12 }, xp: 200 });
const bandsOf = (root) => [...root.querySelectorAll('.band')];
const kidsOf = (band) => band.children.filter((c) => !c.classList.contains('band-title'));

test('the four sections stay, in order, each with a heading', () => {
  const root = render(mkApp(returning()));
  const bands = bandsOf(root);
  assert.deepEqual(bands.map((b) => b.className.split(' ').find((c) => c.startsWith('band-'))), ['band-today', 'band-practise', 'band-challenge', 'band-real']);
  assert.deepEqual(bands.map((b) => b.querySelector('.band-title').textContent), ['Vandaag', 'Oefenen', 'Uitdagen', 'Echt en terugkijken']);
});

test('two card types: every block in a section is an action card, a row (or a group of rows) or a fold (details)', () => {
  for (const st of [fresh(), returning(), { ...returning(), events: [{ id: 'e', type: 'presentation', date: '2099-01-01', text: 'A3', reflection: null }] }]) {
    const root = render(mkApp(st));
    for (const band of bandsOf(root)) {
      for (const kid of kidsOf(band)) {
        const types = ['action-card', 'row-card', 'row-group'].filter((c) => kid.classList.contains(c)).concat(kid.tagName === 'DETAILS' ? ['fold'] : []);
        assert.equal(types.length, 1, `${band.className} > ${kid.className}`);
      }
    }
  }
});

test('an action card has a title, one line and exactly one button; a row has icon, label and chevron', () => {
  const root = render(mkApp(returning()));
  const actions = root.querySelectorAll('.action-card');
  assert.ok(actions.length >= 2, 'next round and the programme');
  for (const a of actions) {
    assert.ok(a.querySelector('.action-title'), `title in ${a.className}`);
    assert.ok(a.querySelector('.action-line'), `one line in ${a.className}`);
    assert.equal(a.querySelectorAll('.btn').filter((b) => !b.classList.contains('btn-quiet')).length, 1, `one button in ${a.className}`);
  }
  const rows = root.querySelectorAll('.row-card');
  assert.ok(rows.length >= 5, 'lesson, quick round, modules, challenge and real-life entries are rows');
  for (const r of rows) {
    assert.ok(r.querySelector('.row-icon'), `icon in ${r.className}`);
    assert.ok(r.querySelector('.row-label'), `label in ${r.className}`);
    assert.ok(r.querySelector('.row-chev'), `chevron in ${r.className}`);
  }
});

test('Vandaag holds the next round, then the lesson of today, and the quests fold last; the quick round is a row', () => {
  const root = render(mkApp(returning()));
  const today = kidsOf(bandsOf(root)[0]);
  assert.ok(today[0].classList.contains('today-card') && today[0].classList.contains('action-card'));
  assert.ok(today[1].classList.contains('btn-hero') && today[1].classList.contains('row-card'));
  assert.ok(today[today.length - 1].classList.contains('quest-card'));
  const quick = root.querySelector('.quick-btn');
  assert.ok(quick.classList.contains('row-card'));
  assert.ok(!quick.classList.contains('btn-ghost'), 'not a third button style');
});

test('Oefenen shows the modules as rows', () => {
  const root = render(mkApp(returning()));
  const mods = root.querySelectorAll('.band-practise .speak-modules .module-row');
  assert.equal(mods.length, 5);
});

test('Andon: no introduction on the speaking home, and the intro is not used up there', () => {
  const app = mkApp(fresh());
  const root = render(app);
  assert.equal(root.querySelector('[data-line="intro"]'), null);
  assert.equal(root.querySelector('.guide-say'), null, 'no speech bubble on a subject home');
  assert.ok(!app.saved.some((s) => s.ui && s.ui.andonIntro), 'the intro is still to come on the start screen');
  assert.equal(app.andonIntroLive || false, false);
});

test('Andon: on the speaking home he speaks only with the goal line, once there is XP today', () => {
  const quiet = render(mkApp(returning()));
  assert.equal(quiet.querySelector('.guide-say'), null);
  assert.ok(quiet.querySelector('.goal-line'));
  assert.match(quiet.querySelector('.goal-line').textContent, /Nog 18 XP/);
  const none = render(mkApp({ ...returning(), xpDays: {} }));
  assert.equal(none.querySelector('.goal-line'), null);
  assert.equal(none.querySelector('.guide-greeting'), null, 'nothing to say: no Andon row');
});

test('Andon: the start screen still introduces him', () => {
  const root = render(mkApp(fresh(), 'start'));
  const g = root.querySelector('.guide-greeting');
  assert.ok(g);
  assert.equal(g.getAttribute('data-line'), 'intro');
});

test('English renders the same structure', () => {
  const root = render(mkApp(returning(), 'speak', tEn, 'en'));
  assert.deepEqual(bandsOf(root).map((b) => b.querySelector('.band-title').textContent), ['Today', 'Practise', 'Challenge', 'Real life and looking back']);
  assert.ok(root.querySelectorAll('.row-card').length >= 5);
});

test('styles: both card types are defined, the old quick button treatment is gone', () => {
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  assert.match(css, /\.row-card \{/);
  assert.match(css, /\.action-card/);
  assert.doesNotMatch(css, /\.quick-btn \{ width: 100%; \}/);
});

test('a running programme lists the week\'s drills as buttons on its card (Merijn, 12 Dec)', () => {
  const started = []; const app = mkApp({ ...returning(), programme: { start: TODAY, baseline: { drill: 'minute', promptId: 'x', lang: 'nl' } } });
  app.startDrill = (d) => started.push(d);
  const card = render(app).querySelector('.programme-card');
  const btns = card.querySelectorAll('.prog-drills .btn');
  assert.equal(btns.length, 3);
  btns[0].click();
  assert.deepEqual(started, ['frame']);
});
