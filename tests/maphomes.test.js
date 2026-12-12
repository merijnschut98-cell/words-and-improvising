// UI phase 5 (F6, F8): the map homes and the module screen.
//  - one list row under the map, not a list that repeats it;
//  - progress on the map (a bar per place, a count per zone), 12 px labels at 360;
//  - the module screen: an intro fold, the continue button up under it, locked tests as one line;
//  - the level labels of a path never break inside a word.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState } from '../src/core/storage.js';
import { MODULES } from '../src/content/courses/index.js';
import { STRINGS, translator } from '../src/i18n.js';
import pmMap from '../src/content/courses/maps/pm.js';
import engMap from '../src/content/courses/maps/eng.js';
import { mapSvg } from '../src/ui/subjectmap.js';

installFakeDom();
const { mapProgress, allModulesRow } = await import('../src/ui/coursehome.js');
const { renderModule, introFold } = await import('../src/ui/modulescreen.js');
const { testRows } = await import('../src/ui/practicetest.js');
const CSS = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');

const passedState = (ids) => {
  const base = defaultState();
  const sub = (s) => base.courses[s] || { lessons: {} };
  const lessons = Object.fromEntries(ids.map((id) => [id, { passed: 1 }]));
  return { ...base, courses: { ...base.courses, eng: { ...sub('eng'), lessons: { ...sub('eng').lessons, ...lessons } }, pm: { ...sub('pm'), lessons: { ...sub('pm').lessons, ...lessons } } } };
};
const app = (state = defaultState(), lang = 'nl') => {
  const calls = [];
  return { t: translator(lang), lang, state, calls, today: () => '2026-12-11', go: (s, p) => calls.push([s, p]), setSubject() {}, setState(s) { this.state = s; } };
};

// ---- progress on the map ----
test('mapProgress: a count of passed levels for every place and every zone, from the state alone', () => {
  const flow = MODULES.find((m) => m.id === 'eng.flow');
  const two = flow.lessons.slice(0, 2);
  const p = mapProgress(passedState(two), 'eng', engMap, translator('nl'));
  assert.deepEqual([p.places['eng.flow'].done, p.places['eng.flow'].total], [2, flow.lessons.length]);
  assert.equal(p.places['eng.quality'].done, 0);
  assert.equal(Object.keys(p.places).length, 26);
  assert.deepEqual(p.zones['eng.field.run'].done, 2);
  assert.equal(Object.keys(p.zones).length, 5);
  assert.match(p.places['eng.flow'].label, /2 van 16 niveaus/);
  assert.match(mapProgress(passedState(two), 'eng', engMap, translator('en')).places['eng.flow'].label, /2 of 16 levels/);
});

test('mapSvg with progress: a gauge in every place (phone and wide) and a "done/total" count on every zone', () => {
  const flow = MODULES.find((m) => m.id === 'eng.flow');
  const progress = mapProgress(passedState(flow.lessons.slice(0, 4)), 'eng', engMap, translator('nl'));
  for (const layout of [null, 'phone']) {
    const svg = mapSvg(engMap, { lang: 'nl', progress, layout, interactive: true });
    assert.equal((svg.match(/class="map-prog( is-done)?"/g) || []).length, 26, `${layout} gauges`);
    assert.equal((svg.match(/class="map-zone-count"/g) || []).length, 5, `${layout} zone counts`);
    assert.match(svg, />4\/\d+<\/text>/, 'the first zone counts its four passed levels');
    assert.match(svg, /aria-label="Capaciteit en flow, 4 van 16 niveaus gehaald"/);
    assert.equal((svg.match(/class="map-prog-fill"/g) || []).length, 1, 'a fill only where something is passed');
  }
});

test('mapSvg without progress is what it was (the films and the pins rely on it)', () => {
  for (const m of [pmMap, engMap]) {
    assert.doesNotMatch(mapSvg(m, { lang: 'nl' }), /map-prog|map-zone-count/);
    assert.doesNotMatch(mapSvg(m, { lang: 'nl', layout: 'phone', interactive: true }), /map-prog|map-zone-count/);
  }
});

test('a finished module shows its gauge full and marked done', () => {
  const m = MODULES.find((x) => x.id === 'eng.machining');
  const svg = mapSvg(engMap, { lang: 'nl', progress: mapProgress(passedState(m.lessons), 'eng', engMap, translator('nl')), layout: 'phone' });
  assert.match(svg, /class="map-prog is-done"/);
});

test('the gauge finds a free spot: under the title on the wide map, a corner on the phone, under the title where the corners are taken', () => {
  const progress = mapProgress(defaultState(), 'pm', pmMap, translator('nl'));
  const spot = (svg, id) => {
    const g = svg.slice(svg.indexOf(`data-module="${id}"`));
    const [, y] = g.match(/class="map-prog-track" x="[^"]+" y="([^"]+)"/);
    const ys = [...g.slice(0, g.indexOf('</text>')).matchAll(/<tspan x="[^"]+" y="([^"]+)"/g)].map((m) => +m[1]);
    return { y: +y, lastLine: Math.max(...ys) };
  };
  const wide = mapSvg(pmMap, { lang: 'nl', progress });
  for (const id of ['pm.intake', 'pm.plan', 'pm.lead']) { const s = spot(wide, id); assert.ok(s.y > s.lastLine, `${id} wide: under its title`); }
  const phone = mapSvg(pmMap, { lang: 'nl', progress, layout: 'phone' });
  const intake = pmMap.phone.places.find((p) => p.module === 'pm.intake');
  assert.equal(spot(phone, 'pm.intake').y, intake.y + 6, 'phone: the top corner');
  // Afsluiten: the contract fills the top right corner and the phase letter the top left, so the bar goes under the title
  const close = spot(phone, 'pm.close');
  assert.ok(close.y > close.lastLine, 'pm.close phone: under its title');
});

test('a full gauge takes --ok-text (3:1 on every zone tint), not the lighter --ok', () => {
  assert.match(CSS, /\.subject-map-wrap \.map-prog\.is-done \.map-prog-fill\s*\{\s*fill:\s*var\(--ok-text\)/);
});

// ---- 12 px floor ----
test('the phone labels are 12 px or more at a 360 px phone (card 294) in both maps, and the CSS says the same size', () => {
  for (const m of [pmMap, engMap]) assert.ok(m.phone.font * 294 / m.phone.view.w >= 12, m.subject);
  assert.match(CSS, new RegExp(`\\.subject-map-wrap \\.subject-map-phone \\.map-label\\s*\\{[^}]*font-size:\\s*${engMap.phone.font}px`));
  assert.match(CSS, new RegExp(`\\.subject-map-wrap \\.subject-map-phone \\.map-zone-count\\s*\\{[^}]*font-size:\\s*${engMap.phone.font}px`));
});

test('the gauge and count rules start with .subject-map-wrap, so the film kit does not carry them', () => {
  for (const sel of ['.map-prog-track', '.map-prog-fill', '.map-zone-count']) {
    const rules = CSS.replace(/\/\*[\s\S]*?\*\//g, '').match(new RegExp(`[^{}]*${sel.replace('.', '\\.')}[^{}]*\\{[^}]*\\}`, 'g')) || [];
    assert.ok(rules.length, sel);
    for (const r of rules) assert.match(r.trim(), /^\.subject-map-wrap /, r.trim());
  }
});

// ---- one list row under the map ----
test('allModulesRow: one fold titled "Alle modules als lijst", with every module of the subject listed in the map\'s zones', () => {
  for (const [subject, map, n] of [['eng', engMap, 26], ['pm', pmMap, 20]]) {
    const a = app();
    const row = allModulesRow(a, subject, map);
    assert.equal(row.tagName, 'DETAILS');
    assert.match(row.className, /all-modules/);
    assert.match(row.querySelector('summary').textContent, /Alle modules als lijst/);
    assert.equal(row.querySelectorAll('.module-row').length, n);
    assert.equal(row.querySelectorAll('.zone-list').length, map.zones.length);
    assert.equal(row.querySelectorAll('details.track').length, 0, 'no folds inside: one fold, one list');
    row.querySelectorAll('.module-row')[0].click();
    assert.equal(a.calls[0][0], 'module');
  }
  assert.match(allModulesRow(app(defaultState(), 'en'), 'eng', engMap).querySelector('summary').textContent, /All modules as a list/);
});

test('allModulesRow: the summary carries the subject\'s progress, and a zone head its own', () => {
  const row = allModulesRow(app(passedState(MODULES.find((m) => m.id === 'eng.flow').lessons.slice(0, 3))), 'eng', engMap);
  assert.match(row.querySelector('summary').textContent, /3\/\d+ klaar/);
  assert.match(row.querySelectorAll('.zone-list')[0].textContent, /3\/64 klaar/);
});

test('the course home no longer builds the zone folds under the map', () => {
  const src = fs.readFileSync(new URL('../src/ui/coursehome.js', import.meta.url), 'utf8');
  assert.doesNotMatch(src, /function zoneSection/);
  assert.match(src, /allModulesRow\(app, subject, map\)/);
});

test('words for the map home exist in both languages', () => {
  for (const lang of ['nl', 'en']) for (const k of ['allModules', 'mapPlaceProgress', 'introMore', 'testsLockedLine']) assert.ok(STRINGS[lang][k], `${lang}: ${k}`);
});

// ---- the module screen ----
test('introFold: the first paragraph stays open, the rest and the start line sit behind "Lees meer"', () => {
  const a = app();
  const el = introFold(a, ['Eerste.', 'Tweede.', 'Derde.'], 'Begin met X.');
  const open = [...el.children].filter((c) => c.tagName === 'P');
  assert.equal(open.length, 1);
  assert.equal(open[0].textContent, 'Eerste.');
  const more = el.querySelector('details.intro-more');
  assert.ok(more);
  assert.match(more.querySelector('summary').textContent, /Lees meer/);
  assert.deepEqual(more.querySelectorAll('.module-intro-p').map((p) => p.textContent), ['Tweede.', 'Derde.', 'Begin met X.']);
  assert.equal(more.querySelectorAll('.module-intro-start').length, 1);
  // one paragraph and no start line: no fold at all
  assert.equal(introFold(a, ['Alleen.'], '').querySelector('details'), null);
});

test('the module screen: the continue button comes right after the intro, before the topics and the tests', () => {
  const a = app();
  const root = document.createElement('div');
  renderModule(a, { subject: 'eng', moduleId: 'eng.flow' }, root);
  const main = root.querySelector('.module-screen');
  const kids = main.children.map((c) => (c.classList.contains('module-intro') ? 'intro' : c.classList.contains('module-continue') ? 'continue' : c.classList.contains('topics') ? 'topics' : c.classList.contains('tests') || c.classList.contains('tests-locked') ? 'tests' : c.classList.contains('path-end') ? 'end' : ''));
  assert.ok(kids.indexOf('intro') >= 0 && kids.indexOf('continue') === kids.indexOf('intro') + 1, kids.join());
  assert.ok(kids.indexOf('continue') < kids.indexOf('topics'));
  assert.equal(kids.filter((k) => k === 'continue').length, 1, 'once, not also at the bottom');
});

test('the module screen: with every lesson passed there is nothing to continue and no continue button', () => {
  const meta = MODULES.find((m) => m.id === 'pm.intake');
  const root = document.createElement('div');
  renderModule(app(passedState(meta.lessons)), { subject: 'pm', moduleId: meta.id }, root);
  assert.equal(root.querySelectorAll('.module-continue').length, 0);
});

// ---- locked tests as one line ----
test('testRows: while no test is open it is one muted line, no heading and no chips', () => {
  const meta = MODULES.find((m) => m.id === 'eng.flow');
  const el = testRows(translator('nl'), defaultState(), meta, () => {}, 'nl');
  assert.match(el.className, /tests-locked/);
  assert.equal(el.querySelectorAll('button').length, 0);
  assert.equal(el.querySelectorAll('.test-chip').length, 0);
  assert.equal(el.textContent, STRINGS.nl.testsLockedLine);
  assert.equal(testRows(translator('en'), defaultState(), meta, () => {}, 'en').textContent, STRINGS.en.testsLockedLine);
});

test('testRows: once one test is open the four rows show again (open as buttons, locked as text)', () => {
  const meta = MODULES.find((m) => m.id === 'pm.intake');
  const st = passedState(meta.topics.flatMap((t) => t.levels.slice(0, 2)));
  const el = testRows(translator('nl'), st, meta, () => {}, 'nl');
  assert.equal(el.querySelectorAll('li').length, 4);
  assert.ok(el.querySelectorAll('button').length >= 1);
});

// ---- the path ----
test('"+N" says what it counts: "+3 niveaus" / "+3 levels"', () => {
  assert.equal(STRINGS.nl.pathMoreShort(3), '+3 niveaus');
  assert.equal(STRINGS.nl.pathMoreShort(1), '+1 niveau');
  assert.equal(STRINGS.en.pathMoreShort(3), '+3 levels');
  assert.equal(STRINGS.en.pathMoreShort(1), '+1 level');
});

test('the path labels never break inside a word (Werkkennis at 320), and a long stub stays on one line', () => {
  const css = CSS.replace(/\/\*[\s\S]*?\*\//g, '');
  const rule = (sel) => [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter((m) => m[1].split(',').map((x) => x.trim()).includes(sel)).map((m) => m[2]).join(';');
  const label = rule('.path-label');
  assert.doesNotMatch(label, /overflow-wrap:\s*anywhere|word-break:\s*(break-all|break-word)|overflow-wrap:\s*break-word/);
  assert.match(rule('.path-stub'), /white-space:\s*nowrap/);
});
