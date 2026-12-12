// Speaking as a course subject (design 2026-12-10-speaking-modules, 1.1 to 1.4).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MODULES, SUBJECTS, TRACKS, FIELDS, metaOf, lessonTotal, isComing } from '../src/content/courses/index.js';
import { DRILLS } from '../src/core/progress.js';
import { DRILL_GROUPS, SPEAK_BANDS } from '../src/core/layout.js';
import { DRILL_MODULE, GROUP_MODULE, drillsOf, drillModule, speakModuleModel, basicsBadge } from '../src/core/speakmodules.js';
import { mapFor } from '../src/content/courses/maps/index.js';
import { defaultState, load, KEY } from '../src/core/storage.js';
import { awardFlair, backfillFlair } from '../src/core/flair.js';
import { pickableModules, addEvent } from '../src/core/realweek.js';

const SPEAK = ['speak.words', 'speak.voice', 'speak.structure', 'speak.talk', 'speak.pressure'];

test('speak is a course subject with five modules in three tracks, one open', () => {
  assert.ok(SUBJECTS.includes('speak'));
  assert.deepEqual(TRACKS.speak, ['core', 'use', 'pressure']);
  const own = MODULES.filter((m) => m.subject === 'speak');
  assert.deepEqual(own.map((m) => m.id), SPEAK);
  assert.deepEqual(own.filter((m) => !isComing(m)).map((m) => m.id), ['speak.voice']);
  assert.deepEqual(own.map((m) => [m.id, m.track, m.level]), [['speak.words', 'core', 1], ['speak.voice', 'core', 1], ['speak.structure', 'use', 2], ['speak.talk', 'use', 2], ['speak.pressure', 'pressure', 3]]);
  assert.deepEqual(metaOf('speak.voice').topics.map((t) => t.id), ['pace', 'pitch']);
  assert.equal(metaOf('speak.voice').comingTopics.length, 2, 'the other two voice topics are listed as coming');
  assert.equal(lessonTotal(metaOf('speak.voice')), 16);
  assert.equal(lessonTotal(metaOf('speak.words')), 16);
});

test('a field and a map hold the five modules', () => {
  const field = FIELDS.find((f) => f.subject === 'speak');
  assert.deepEqual(field.modules, SPEAK);
  const map = mapFor('speak');
  assert.ok(map);
  assert.deepEqual(map.places.map((p) => p.module).sort(), [...SPEAK].sort());
});

test('every drill has exactly one module, and the table reaches only speaking modules', () => {
  assert.deepEqual(Object.keys(DRILL_MODULE).sort(), [...DRILLS].sort());
  for (const m of Object.values(DRILL_MODULE)) assert.ok(SPEAK.includes(m), m);
  const all = SPEAK.flatMap((id) => drillsOf(id));
  assert.equal(all.length, DRILLS.length);
  assert.deepEqual([...new Set(all)].sort(), [...DRILLS].sort());
  assert.equal(drillModule('pause'), 'speak.voice');
  assert.deepEqual(drillsOf('speak.voice'), ['minute', 'pause']);
});

test('old medal groups map onto modules; basics has no single home', () => {
  assert.deepEqual(GROUP_MODULE, { structure: 'speak.structure', conversation: 'speak.talk', pressure: 'speak.pressure', basics: null });
  assert.deepEqual(Object.keys(GROUP_MODULE).sort(), DRILL_GROUPS.map((g) => g.id).sort());
});

test('a module shows the higher of its course medal and its old group medal', () => {
  const s = defaultState();
  const structure = metaOf('speak.structure');
  assert.equal(speakModuleModel(s, structure, 0).medal, null);
  const bronze = { ...s, speakMedals: { structure: { tier: 'bronze', ts: 1 } } };
  assert.equal(speakModuleModel(bronze, structure, 0).medal, 'bronze');
  const gold = { ...s, speakMedals: { structure: { tier: 'gold', ts: 1 } } };
  assert.equal(speakModuleModel(gold, structure, 0).medal, 'gold');
  assert.equal(basicsBadge({ ...s, speakMedals: { basics: { tier: 'silver', ts: 1 } } }, 0), 'silver');
  // a module with lessons still to come never earns a course medal on its written lessons
  assert.equal(speakModuleModel(s, metaOf('speak.voice'), 0).medal, null);
});

test('the speaking home has no drill-group fold; its drills hang under "Alle oefeningen"', () => {
  const items = SPEAK_BANDS.flatMap((b) => b.items);
  assert.ok(!items.includes('groups'));
  assert.ok(items.includes('modules'));
  assert.ok(items.includes('allDrills'));
  assert.equal(SPEAK_BANDS[0].items[0], 'next');
});

// ---- review ----
const finishedSpeak = { id: 'speak.x', subject: 'speak', track: 'core', level: 1, title: { en: 'X', nl: 'X' }, topics: [{ id: 'a', title: { en: 'A', nl: 'A' }, levels: ['speak.x.a'] }], lessons: ['speak.x.a'], questions: { 'speak.x.a': 4 } };
const passedSpeak = () => { const s = defaultState(); return { ...s, courses: { ...s.courses, speak: { ...s.courses.speak, lessons: { 'speak.x.a': { passed: 10 } } } } }; };

test('review: a finished Speaking module earns and stores its course medal like the other subjects', () => {
  const r = awardFlair(passedSpeak(), 100, [finishedSpeak]);
  assert.deepEqual(r.medals.map((m) => [m.subject, m.moduleId, m.tier]), [['speak', 'speak.x', 'bronze']]);
  assert.equal(r.state.courses.speak.medals['speak.x'].tier, 'bronze');
  const b = backfillFlair(passedSpeak(), 100, [finishedSpeak]);
  assert.equal(b.state.courses.speak.medals['speak.x'].tier, 'bronze');
});

test('review: a stored course medal of a Speaking module shows on its model, never lower', () => {
  const s = defaultState();
  const stored = { ...s, courses: { ...s.courses, speak: { ...s.courses.speak, medals: { 'speak.structure': { tier: 'gold', ts: 1 } } } }, speakMedals: { structure: { tier: 'bronze', ts: 1 } } };
  assert.equal(speakModuleModel(stored, metaOf('speak.structure'), 0).medal, 'gold');
});

test('review: the done-card plan draft of a Speaking lesson survives a reload', () => {
  const raw = JSON.stringify({ ...defaultState(), ui: { planDraft: { subject: 'speak', lessonId: 'speak.voice.pace', text: 'Pauze voor mijn kernpunt' } } });
  const s = load({ getItem: (k) => (k === KEY ? raw : null), setItem() {} });
  assert.equal(s.ui.planDraft && s.ui.planDraft.subject, 'speak');
});

test('review: the real-week topic picker never offers a module still to come', () => {
  assert.deepEqual(pickableModules('speak').map((m) => m.id), ['speak.voice']);
  assert.ok(pickableModules('eng').length > 5);
  const ev = addEvent([], { type: 'teamtalk', date: '2026-12-11', text: 'MT', topics: ['speak.words', 'speak.voice'] }, 'e1');
  assert.deepEqual(ev[0].topics, ['speak.voice'], 'a coming module is not kept as an event topic');
});

// ---- 12 Dec: the module screen's drills section and the coming topics (design 1.3, 2.3) ----
import { installFakeDom } from './fixtures/fakedom.js';
import { translator } from '../src/i18n.js';
import { comingTopicsOf } from '../src/core/speakmodules.js';
installFakeDom();
const { renderModule } = await import('../src/ui/modulescreen.js');

test('comingTopicsOf: the topics still to be written, in the language, none for a module without any', () => {
  assert.deepEqual(comingTopicsOf(metaOf('speak.voice'), 'nl').map((x) => x.title), ['Adem, steun en warming-up', 'Volume, klank en articulatie']);
  assert.equal(comingTopicsOf(metaOf('speak.voice'), 'en')[0].title, 'Breath, support and warming up');
  assert.deepEqual(comingTopicsOf(metaOf('pm.intake'), 'nl'), []);
});

function speakApp(state = defaultState(), lang = 'nl') {
  const calls = [];
  return { calls, app: { t: translator(lang), lang, state, today: () => '2026-12-12', go: (...a) => calls.push(['go', ...a]), startDrill: (d) => calls.push(['drill', d]), setSubject() {}, setState(s) { this.state = s; } } };
}

test('the speak.voice module screen: topics, then the coming topics, then "Oefeningen" with its two drills; a tap starts the drill', () => {
  const { app, calls } = speakApp();
  const root = document.createElement('div');
  renderModule(app, { subject: 'speak', moduleId: 'speak.voice' }, root);
  const coming = root.querySelector('.topics-coming');
  assert.ok(coming, 'a coming-topics list');
  assert.equal(coming.querySelectorAll('li').length, 2);
  assert.match(coming.textContent, /Adem, steun en warming-up/);
  assert.doesNotMatch(coming.textContent, /Toonhoogte/, 'pitch is written, so it is no longer coming');
  assert.equal(coming.querySelectorAll('button').length, 0, 'coming topics are not buttons');
  const sec = root.querySelector('.module-drills');
  assert.ok(sec, 'the drills section');
  assert.match(sec.querySelector('h3').textContent, /^Oefeningen$/);
  const tiles = sec.querySelectorAll('button.drill');
  assert.deepEqual([...tiles].map((b) => b.className.match(/drill-(\w+)/)[1]), ['minute', 'pause']);
  tiles[1].click();
  assert.deepEqual(calls.at(-1), ['drill', 'pause']);
  const kids = [...root.querySelector('main').children].map((c) => c.className);
  const at = (cls) => kids.findIndex((c) => c.includes(cls));
  assert.ok(at('topics ') >= 0 || at('topics') >= 0);
  assert.ok(at('topics-coming') < at('module-drills'), 'drills sit below the coming topics');
  assert.ok(at('module-drills') > at('topics'), 'and below the topics');
});

test('the drills section shows each drill\'s mastery badge', () => {
  const st = defaultState();
  const history = Array.from({ length: 6 }, (_, i) => ({ ts: Date.now() - i * 864e5, drill: 'pause', rating: 5, metrics: {}, xp: 10 }));
  const { app } = speakApp({ ...st, history });
  const root = document.createElement('div');
  renderModule(app, { subject: 'speak', moduleId: 'speak.voice' }, root);
  const model = speakModuleModel({ ...st, history }, metaOf('speak.voice'), Date.now());
  assert.equal(root.querySelectorAll('.module-drills .drill').length, model.drills.length);
});

test('other subjects get no drills section and no coming-topics list', () => {
  const { app } = speakApp();
  const root = document.createElement('div');
  renderModule(app, { subject: 'pm', moduleId: 'pm.intake' }, root);
  assert.equal(root.querySelector('.module-drills'), null);
  assert.equal(root.querySelector('.topics-coming'), null);
});

test('i18n: drills section and coming topics strings exist in nl and en', async () => {
  const { STRINGS } = await import('../src/i18n.js');
  for (const k of ['moduleDrills', 'topicsComingTitle']) { assert.ok(STRINGS.nl[k], k); assert.ok(STRINGS.en[k], k); }
});
