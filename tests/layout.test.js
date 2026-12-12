import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  SPEAK_BANDS, DRILL_GROUPS, groupProgress, openGroups, toggleGroup,
  moduleTier, trackProgress, openTrack, cleanOpenGroups,
  speakLayout, cleanSpeakOpen, toggleSpeak,
} from '../src/core/layout.js';
import { DRILLS } from '../src/core/progress.js';
import { MODULES, TRACKS } from '../src/content/courses/index.js';
import { defaultState } from '../src/core/storage.js';

const NOW = new Date(2026, 10, 8, 12).getTime();
const DAY = 86400000;

test('speaking home: four bands in order, each item in exactly one band', () => {
  assert.deepEqual(SPEAK_BANDS.map((b) => b.id), ['today', 'practise', 'challenge', 'real']);
  const items = SPEAK_BANDS.flatMap((b) => b.items);
  assert.equal(new Set(items).size, items.length);
  // The next round is on top; the lesson and a due review follow, the quests come last in the band.
  assert.deepEqual(SPEAK_BANDS[0].items, ['next', 'lesson', 'reviews', 'quests']);
  assert.deepEqual([...SPEAK_BANDS[2].items].sort(), ['boss', 'programme', 'targeted']);
  assert.deepEqual([...SPEAK_BANDS[3].items].sort(), ['conversation', 'finder', 'listen', 'realweek']);
  assert.deepEqual(SPEAK_BANDS[1].items, ['modules', 'quick', 'allDrills']);
});

test('drill groups: four groups that hold every drill exactly once', () => {
  assert.deepEqual(DRILL_GROUPS.map((g) => g.id), ['basics', 'structure', 'conversation', 'pressure']);
  const all = DRILL_GROUPS.flatMap((g) => g.drills);
  assert.equal(new Set(all).size, all.length, 'no drill twice');
  assert.deepEqual([...all].sort(), [...DRILLS].sort());
  assert.ok(DRILL_GROUPS.every((g) => g.drills.length >= 3));
});

test('group progress counts owned and practised drills and gives a share for the bar', () => {
  const g = { id: 'x', drills: ['minute', 'explain', 'story', 'pause'] };
  assert.deepEqual(groupProgress([], g, NOW), { owned: 0, practised: 0, total: 4, share: 0 });
  const round = (drill, daysAgo, rating) => ({ drill, ts: NOW - daysAgo * DAY, rating, metrics: {} });
  // minute owned (three good days), explain practised (three rounds, low score).
  const history = [round('minute', 1, 5), round('minute', 2, 4), round('minute', 3, 4),
    round('explain', 1, 2), round('explain', 1, 2), round('explain', 2, 2)];
  const p = groupProgress(history, g, NOW);
  assert.equal(p.owned, 1);
  assert.equal(p.practised, 1);
  assert.equal(p.total, 4);
  // learn 0, practise 1, own 2, out of 2 per drill.
  assert.equal(p.share, 3 / 8);
});

test('open groups: closed by default, the legacy "More practice open" opens all, a stored list wins', () => {
  assert.deepEqual(openGroups(undefined), []);
  assert.deepEqual(openGroups({}), []);
  assert.deepEqual(openGroups({ moreOpen: true }), DRILL_GROUPS.map((g) => g.id));
  assert.deepEqual(openGroups({ moreOpen: true, drillGroups: ['pressure'] }), ['pressure']);
  assert.deepEqual(openGroups({ drillGroups: ['nope', 'basics'] }), ['basics']);
});

test('toggling a group keeps the others and leaves the rest of ui alone', () => {
  const ui = { subject: 'speak', moreOpen: true };
  const a = toggleGroup(ui, 'basics', false);
  assert.deepEqual(a.drillGroups, ['structure', 'conversation', 'pressure']);
  assert.equal(a.subject, 'speak');
  const b = toggleGroup({}, 'pressure', true);
  assert.deepEqual(b.drillGroups, ['pressure']);
  assert.deepEqual(toggleGroup(b, 'pressure', true).drillGroups, ['pressure'], 'no duplicates');
  assert.deepEqual(toggleGroup(b, 'basics', true).drillGroups, ['basics', 'pressure'], 'in group order');
});

test('stored open groups are cleaned on load', () => {
  assert.deepEqual(cleanOpenGroups(['basics', 3, 'x', 'basics']), ['basics']);
  assert.equal(cleanOpenGroups('basics'), null);
});

test('module difficulty: Instap / Verdieping / Specialist, never the topic level names', () => {
  assert.equal(moduleTier(1), 'intro');
  assert.equal(moduleTier(2), 'deeper');
  assert.equal(moduleTier(3), 'specialist');
  assert.equal(moduleTier(4), 'specialist');
  assert.equal(moduleTier(undefined), 'intro');
});

test('track progress sums passed lessons and levels over the modules of a track', () => {
  const metas = [{ subject: 'eng', lessons: ['a', 'b'] }, { subject: 'eng', lessons: ['c', 'd', 'e', 'f'] }];
  const s = { ...defaultState(), courses: { ...defaultState().courses, eng: { lessons: { a: { passed: 1 }, c: { passed: 1 }, d: { read: 1 } } } } };
  assert.deepEqual(trackProgress(s, metas), { done: 2, total: 6 });
  assert.deepEqual(trackProgress(defaultState(), []), { done: 0, total: 0 });
});

test('the open track is the one with the next step', () => {
  const s = defaultState();
  // A pick that names a module opens its track.
  assert.equal(openTrack(s, 'eng', { reason: 'lesson', moduleId: 'eng.gridops' }), 'grid');
  assert.equal(openTrack(s, 'pm', { reason: 'apply', moduleId: 'pm.agile' }), 'agile');
  // Without a module (due questions, done): the recommended module's track.
  assert.equal(openTrack(s, 'eng', { reason: 'due' }), 'basics');
  // Started in Manufacturing:
  const started = { ...s, courses: { ...s.courses, eng: { ...s.courses.eng, lessons: { [MODULES.find((m) => m.id === 'eng.machining').lessons[0]]: { passed: 1 } } } } };
  // Breadth-first: Basis of every module comes first, so one lesson in Manufacturing does not pull the next step there.
  assert.equal(openTrack(started, 'eng', { reason: 'due' }), 'basics');
  // Everything passed: the first track.
  const all = Object.fromEntries(MODULES.filter((m) => m.subject === 'pm').flatMap((m) => m.lessons).map((id) => [id, { passed: 1 }]));
  assert.equal(openTrack({ ...s, courses: { ...s.courses, pm: { ...s.courses.pm, lessons: all } } }, 'pm', { reason: 'done' }), TRACKS.pm[0]);
});

test('Projecten has two tracks: projects and agile', () => {
  assert.deepEqual(TRACKS.pm, ['project', 'agile']);
  assert.ok(MODULES.some((m) => m.subject === 'pm' && m.track === 'agile'));
});

test('speakLayout: the next round is first and quests and practice start closed', () => {
  const lay = speakLayout(defaultState());
  assert.equal(lay[0].items[0].id, 'next');
  assert.equal(lay[0].items[0].fold, null);
  const flat = lay.flatMap((b) => b.items);
  const quests = flat.find((i) => i.id === 'quests');
  const groups = flat.find((i) => i.id === 'allDrills');
  assert.deepEqual([quests.fold, quests.open], ['quests', false]);
  assert.deepEqual([groups.fold, groups.open], ['practice', false]);
  // Lesson and review are plain, visible items; nothing is dropped.
  assert.ok(['lesson', 'reviews'].every((id) => { const i = flat.find((x) => x.id === id); return i && i.fold === null && i.open; }));
  assert.deepEqual(flat.map((i) => i.id), SPEAK_BANDS.flatMap((b) => b.items));
});

test('speakLayout: what he opened is open, nothing else', () => {
  const st = { ...defaultState(), ui: { speakOpen: ['practice'] } };
  const flat = speakLayout(st).flatMap((b) => b.items);
  assert.equal(flat.find((i) => i.id === 'allDrills').open, true);
  assert.equal(flat.find((i) => i.id === 'quests').open, false);
});

test('ui.speakOpen: only known keys, once each, in order; anything else is dropped', () => {
  assert.deepEqual(cleanSpeakOpen(['practice', 'quests', 'quests', 'x', 7]), ['quests', 'practice']);
  assert.deepEqual(cleanSpeakOpen([]), []);
  assert.equal(cleanSpeakOpen('quests'), null);
  assert.equal(cleanSpeakOpen(undefined), null);
  assert.deepEqual(toggleSpeak({ a: 1 }, 'quests', true), { a: 1, speakOpen: ['quests'] });
  assert.deepEqual(toggleSpeak({ speakOpen: ['quests', 'practice'] }, 'quests', false).speakOpen, ['practice']);
});

test('ui.speakOpen is cleaned on load', async () => {
  const { load, save, KEY } = await import('../src/core/storage.js');
  const mem = new Map();
  const be = { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, v) };
  save(be, { ...defaultState(), ui: { speakOpen: ['practice', 'bogus'] } });
  assert.deepEqual(load(be).ui.speakOpen, ['practice']);
  save(be, { ...defaultState(), ui: { speakOpen: 'nope' } });
  assert.equal('speakOpen' in load(be).ui, false);
});

test('ui.speakOpen: hostile values load safely and a backup round trip keeps a clean list', async () => {
  const { load, parseBackup, KEY } = await import('../src/core/storage.js');
  const at = (ui) => load({ getItem: (k) => (k === KEY ? JSON.stringify({ ...defaultState(), ui }) : null), setItem() {} }).ui;
  // An old save without the key: nothing added, both folds closed.
  assert.equal('speakOpen' in at({ subject: 'speak' }), false);
  assert.ok(speakLayout({ ...defaultState(), ui: at({ subject: 'speak' }) }).flatMap((b) => b.items).every((i) => !i.fold || !i.open));
  for (const bad of [null, 7, 'quests', { quests: true }, true]) assert.equal('speakOpen' in at({ speakOpen: bad }), false, JSON.stringify(bad));
  const huge = Array.from({ length: 100000 }, (_, i) => (i === 99999 ? 'quests' : { x: i }));
  assert.deepEqual(at({ speakOpen: huge }).speakOpen, ['quests']);
  assert.deepEqual(at({ speakOpen: [null, ['quests'], 'practice', 'practice'] }).speakOpen, ['practice']);
  const res = parseBackup(JSON.stringify({ ...defaultState(), ui: { speakOpen: ['practice', 'evil', 'quests'], drillGroups: ['basics'] } }));
  assert.ok(res.ok);
  assert.deepEqual(res.state.ui.speakOpen, ['quests', 'practice']);
  assert.deepEqual(res.state.ui.drillGroups, ['basics']);
});

test('ui.speakOpen stays on this device, like ui.drillGroups: never synced, never overwritten by a merge', async () => {
  const { syncable, mergeStates } = await import('../src/core/sync.js');
  const local = { ...defaultState(), ui: { speakOpen: ['quests'], drillGroups: ['pressure'] } };
  assert.equal(JSON.stringify(syncable(local)).includes('speakOpen'), false);
  const remote = { ...syncable(defaultState()), ui: { speakOpen: ['practice'] } };
  const m = mergeStates(local, remote);
  assert.deepEqual(m.ui.speakOpen, ['quests']);
  assert.deepEqual(m.ui.drillGroups, ['pressure']);
});

test('speakLayout and toggleSpeak read an unclean ui.speakOpen safely (state that never went through load)', () => {
  const flat = (ui) => speakLayout({ ...defaultState(), ui }).flatMap((b) => b.items).filter((i) => i.fold);
  // A string that happens to contain a key does not open that fold; an object does not throw.
  assert.ok(flat({ speakOpen: 'quests practice' }).every((i) => !i.open));
  assert.ok(flat({ speakOpen: { quests: true } }).every((i) => !i.open));
  assert.deepEqual(flat({ speakOpen: ['practice', 'evil'] }).map((i) => i.open), [false, true]);
  assert.deepEqual(toggleSpeak({ speakOpen: 'quests' }, 'practice', true).speakOpen, ['practice']);
  assert.deepEqual(toggleSpeak(null, 'quests', true), { speakOpen: ['quests'] });
});
