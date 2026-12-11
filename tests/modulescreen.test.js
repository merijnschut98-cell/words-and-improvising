import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState } from '../src/core/storage.js';
import { MODULES } from '../src/content/courses/index.js';
import { introSeen, markIntroSeen } from '../src/core/course.js';
import { STRINGS } from '../src/i18n.js';

installFakeDom();
const { moduleModel, moduleFor } = await import('../src/ui/modulescreen.js');
const byId = (id) => MODULES.find((m) => m.id === id);
const withIntro = { ...MODULES.find((m) => m.id === 'eng.machining'), intro: 'eng.machining.intro' };
// a module as it is without its intro (pm.intake has one since the Intake intro film)
const { intro: _intro, ...noIntro } = MODULES.find((m) => m.id === 'pm.intake');

test('moduleModel: a module with an intro reports it and whether it was seen', () => {
  const s = defaultState();
  const m = moduleModel(s, withIntro, 'nl');
  assert.equal(m.hasIntro, true);
  assert.equal(m.introSeen, false);
  const after = moduleModel(markIntroSeen(s, withIntro.id), withIntro, 'nl');
  assert.equal(after.introSeen, true);
  assert.equal(after.hasIntro, true);
});

test('moduleModel: a module without an intro has hasIntro false and still lists its topics', () => {
  const m = moduleModel(defaultState(), noIntro, 'nl');
  assert.equal(m.hasIntro, false);
  assert.equal(m.introSeen, false);
  assert.equal(m.topics.length, noIntro.topics.length);
  assert.ok(m.next);
});

test('moduleModel: field for a pm and an eng module; titles in the asked language', () => {
  const pm = moduleModel(defaultState(), byId('pm.plan'), 'nl');
  assert.equal(pm.field.id, 'pm.field.lifecycle');
  assert.equal(moduleModel(defaultState(), byId('eng.machining'), 'nl').field.id, 'eng.field.making');
  assert.equal(pm.title, byId('pm.plan').title.nl);
  assert.equal(pm.titleEn, byId('pm.plan').title.en);
  assert.equal(pm.blurb, byId('pm.plan').blurb.nl);
  const en = moduleModel(defaultState(), byId('pm.plan'), 'en');
  assert.equal(en.titleEn, null);
  assert.equal(en.title, byId('pm.plan').title.en);
  assert.equal(en.blurb, byId('pm.plan').blurb.en);
});

test('moduleModel: no English line when both titles are the same', () => {
  const same = { ...byId('pm.intake'), title: { en: 'Intake', nl: 'Intake' } };
  assert.equal(moduleModel(defaultState(), same, 'nl').titleEn, null);
});

test('moduleFor: a known id gives the module, an unknown id null (the screen then goes home)', () => {
  assert.equal(moduleFor('pm.intake').id, 'pm.intake');
  assert.equal(moduleFor('pm.nope'), null);
  assert.equal(moduleFor(undefined), null);
  assert.equal(moduleFor(null), null);
});

test('markIntroSeen: idempotent, returns a new state, keeps the other course state', () => {
  const base = defaultState();
  const s0 = { ...base, courses: { ...base.courses, pm: { ...base.courses.pm, lessons: { 'pm.intake.ask': { passed: 5 } }, sessions: [{ ts: 1, day: 'd', kind: 'lesson' }], medals: { 'pm.intake': { tier: 1 } } } } };
  const s1 = markIntroSeen(s0, 'pm.intake');
  assert.notEqual(s1, s0);
  assert.equal(introSeen(s0, 'pm.intake'), false, 'the old state is untouched');
  assert.equal(introSeen(s1, 'pm.intake'), true);
  assert.deepEqual(s1.courses.pm.lessons, s0.courses.pm.lessons);
  assert.deepEqual(s1.courses.pm.sessions, s0.courses.pm.sessions);
  assert.deepEqual(s1.courses.pm.medals, s0.courses.pm.medals);
  assert.deepEqual(s1.courses.eng, s0.courses.eng);
  assert.deepEqual(markIntroSeen(s1, 'pm.intake').courses.pm.seenIntros, ['pm.intake']);
  assert.equal(introSeen(s1, 'pm.plan'), false);
});

test('markIntroSeen: caps at 200, newest kept; a state without seenIntros works', () => {
  const s0 = defaultState();
  delete s0.courses.pm.seenIntros;
  assert.equal(introSeen(s0, 'pm.intake'), false);
  let s = s0;
  for (let i = 0; i < 205; i++) s = markIntroSeen(s, `pm.m${i}`);
  assert.equal(s.courses.pm.seenIntros.length, 200);
  assert.equal(introSeen(s, 'pm.m204'), true);
  assert.equal(introSeen(s, 'pm.m0'), false);
});

test('the module screen has words in both languages', () => {
  for (const lang of ['en', 'nl']) for (const k of ['moduleIntro', 'moduleContinue', 'moduleContinueAt', 'backToCourse']) assert.ok(STRINGS[lang][k], `${lang}: ${k}`);
});

// ---- renderModule: navigation (review) ----
const { renderModule } = await import('../src/ui/modulescreen.js');
const { translator } = await import('../src/i18n.js');
function fakeApp(state = defaultState()) {
  const calls = [];
  const app = {
    t: translator('nl'), lang: 'nl', state, today: () => '2026-11-14',
    go: (screen, params) => calls.push(['go', screen, params]),
    setSubject: (id, screen) => calls.push(['setSubject', id, screen]),
    setState(s) { this.state = s; },
  };
  return { app, calls };
}
const fakeRoot = () => document.createElement('div');

test('renderModule: the back control goes to the module\'s own subject, whatever subject the params name', () => {
  const { app, calls } = fakeApp();
  const root = fakeRoot();
  renderModule(app, { subject: 'eng', moduleId: 'pm.intake' }, root);
  root.querySelector('.lesson-back').click();
  assert.deepEqual(calls.at(-1).slice(0, 2), ['setSubject', 'pm']);
});

test('renderModule: an unknown module id opens the course home of the named subject, or home without one', () => {
  const a = fakeApp();
  renderModule(a.app, { subject: 'pm', moduleId: 'pm.gone' }, fakeRoot());
  assert.deepEqual(a.calls.map((c) => c.slice(0, 2)), [['setSubject', 'pm']]);
  const b = fakeApp();
  renderModule(b.app, { moduleId: 'pm.gone' }, fakeRoot());
  assert.deepEqual(b.calls.map((c) => c.slice(0, 2)), [['go', 'home']]);
  const c = fakeApp();
  renderModule(c.app, { subject: 'cooking', moduleId: 'x' }, fakeRoot());
  assert.deepEqual(c.calls.map((x) => x.slice(0, 2)), [['go', 'home']]);
});

test('renderModule: one filled button, and a cleanup that closes the film when he leaves', () => {
  const { app } = fakeApp();
  const root = fakeRoot();
  const cleanup = renderModule(app, { subject: 'pm', moduleId: 'pm.intake' }, root);
  assert.equal(root.querySelectorAll('.btn-primary').length, 1);
  assert.equal(typeof cleanup, 'function', 'like the lesson screen: leaving closes an open film');
  cleanup();
});

// v17 Task 12 part 2: a module's title is one line; the English name sits small
// under it (its own line), never inline after it.
const { modSummary } = await import('../src/ui/coursehome.js');
const { MODULES: ALL } = await import('../src/content/courses/index.js');
const pmPlan = ALL.find((m) => m.id === 'pm.plan');

test('module row (nl): title on its own line, English name on a second small line, not inline', () => {
  const row = modSummary({ lang: 'nl' }, pmPlan, 'button', {});
  const title = row.querySelector('.module-title');
  assert.equal(title.textContent, pmPlan.title.nl, 'the title line holds only the Dutch title');
  const en = row.querySelector('.module-en-line');
  assert.ok(en, 'an English line');
  assert.equal(en.textContent, pmPlan.title.en);
  assert.equal(en.getAttribute('lang'), 'en');
  assert.equal(en.getAttribute('aria-hidden'), 'true', 'screen readers get the Dutch title once, not both');
  assert.ok(!row.querySelector('.module-en'), 'no inline English span any more');
  const kids = row.children.map((c) => c.className);
  assert.ok(kids.indexOf('module-title') < kids.findIndex((c) => c.includes('module-en-line')), 'English line under the title');
});

test('module row (en): only the English title, no second line', () => {
  const row = modSummary({ lang: 'en' }, pmPlan, 'button', {});
  assert.equal(row.querySelector('.module-title').textContent, pmPlan.title.en);
  assert.equal(row.querySelector('.module-en-line'), null);
});

test('module row (nl): no English line when it equals the Dutch title', () => {
  const same = { ...pmPlan, title: { nl: 'Agile', en: 'Agile' } };
  assert.equal(modSummary({ lang: 'nl' }, same, 'button', {}).querySelector('.module-en-line'), null);
});

test('module screen: the English line is hidden from screen readers', async () => {
  const fs = await import('node:fs');
  const src = fs.readFileSync(new URL('../src/ui/modulescreen.js', import.meta.url), 'utf8');
  assert.match(src, /module-en-line[^)]*aria-hidden/);
});

test('styles: a module row title is one line with an ellipsis; the English line is small and muted', async () => {
  const fs = await import('node:fs');
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  const m = css.match(/\.module-row \.module-title, \.module-row \.module-en-line \{([^}]*)\}/);
  assert.ok(m, 'one rule for title and English line');
  assert.match(m[1], /white-space:\s*nowrap/);
  assert.match(m[1], /text-overflow:\s*ellipsis/);
  assert.match(m[1], /overflow:\s*hidden/);
  const en = css.match(/\n\.module-row \.module-en-line \{([^}]*)\}/);
  assert.ok(en && /font-size/.test(en[1]) && /var\(--muted/.test(en[1]), 'small and muted');
});

// Review of Task 12 part 2: a one-line ellipsis cut 8 of 26 Engineering titles at 320 px.
// Phones get a slightly smaller title (still above the small-text size) and below 375 px
// a title may take a second line (never more), so no title is ever cut off.
test('styles: narrow screens shrink the title a little, and below 375 px let it take two lines', async () => {
  const fs = await import('node:fs');
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  const small = css.match(/@media \(max-width: 479px\) \{[^@]*?\.module-row \.module-title \{([^}]*)\}/);
  assert.ok(small, 'a phone rule for the row title');
  // The phone title sits one step below the desktop one on the type scale: --text-sm (14 px), not below it.
  assert.match(small[1], /font-size:\s*var\(--text-sm\)/, 'phone title one step smaller (14 px), not below');
  const narrow = css.match(/@media \(max-width: 374px\) \{([\s\S]*?)\n\}/);
  assert.ok(narrow, 'a rule below 375 px');
  assert.match(narrow[1], /white-space:\s*normal/);
  assert.match(narrow[1], /-webkit-line-clamp:\s*2/, 'two lines at most');
  assert.match(narrow[1], /\.module-en-line/, 'the English line may wrap too');
});

test('module row: the title text is complete in the DOM (the ellipsis is only visual)', () => {
  const long = { ...pmPlan, title: { nl: 'Veilig werken op de vloer en in het station', en: 'Safety on the floor and in the substation' } };
  const row = modSummary({ lang: 'nl' }, long, 'button', {});
  assert.equal(row.querySelector('.module-title').textContent, long.title.nl);
});

// ---- the field film lives inside the field (12 Dec: the list of field films on the home is gone) ----
test('moduleModel: the field film of the module\'s field, or null for a field without one', () => {
  assert.equal(moduleModel(defaultState(), byId('pm.plan'), 'nl').fieldFilm, 'pm.field.lifecycle');
  assert.equal(moduleModel(defaultState(), byId('eng.machining'), 'nl').fieldFilm, 'eng.field.making');
  const none = { ...byId('pm.plan'), id: 'pm.nowhere' };
  assert.equal(moduleModel(defaultState(), none, 'nl').fieldFilm, null);
});

test('renderModule: the field film button sits under the field name, quiet (never primary); both languages have its label', () => {
  const { app } = fakeApp();
  const root = fakeRoot();
  renderModule(app, { subject: 'pm', moduleId: 'pm.plan' }, root);
  const head = root.querySelector('.module-head');
  assert.ok(head.querySelector('.module-field'), 'the field name');
  const btn = head.querySelector('.field-film .film-btn');
  assert.ok(btn, 'the field film button is in the module head');
  assert.doesNotMatch(btn.className, /btn-primary/);
  assert.equal(root.querySelectorAll('.btn-primary').length, 1, 'still one primary button');
  for (const lang of ['nl', 'en']) assert.ok(STRINGS[lang].fieldFilmWatch, lang);
});

test('renderModule review: a Speaking module still to come never opens; it goes to the Speaking home', () => {
  const a = fakeApp();
  renderModule(a.app, { subject: 'speak', moduleId: 'speak.words' }, fakeRoot());
  assert.deepEqual(a.calls.map((c) => c.slice(0, 2)), [['setSubject', 'speak']]);
});
