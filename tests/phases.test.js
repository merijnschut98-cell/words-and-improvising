// D2 (DMAIC road, docs/superpowers/plans/2026-11-21-dmaic-proposal.md 1.1, 1.2, 5 and 6): the Projects
// road is grouped in phases. The map data has an optional `phases` list (and a `toolbox` for the
// modules that serve every phase); checkMap holds the phase rule; mapSvg draws a labelled band over
// each phase on the wide map and a small letter on each place on the phone; the module screen
// shows a pill "Define · Intake". The lifecycle zone takes two rows; the places of Meten and
// Analyseren are reserved slots until D3 adds the modules.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MODULES, FIELDS } from '../src/content/courses/index.js';
import { checkMap, pathBox } from '../src/content/courses/validate.js';
import pmMap, { SLOTS } from '../src/content/courses/maps/pm.js';
import engMap from '../src/content/courses/maps/eng.js';
import { phaseOf } from '../src/content/courses/maps/index.js';
import { mapSvg } from '../src/ui/subjectmap.js';
import { STRINGS } from '../src/i18n.js';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState } from '../src/core/storage.js';

installFakeDom();
const { moduleModel } = await import('../src/ui/modulescreen.js');

// ---- the phase rule of checkMap, on a small made-up map
const place = (module, x, y = 10) => ({ module, x, y, w: 80, h: 80, draw: 'desk' });
const mods = ['a', 'b', 'c', 'd', 't'].map((s) => ({ id: `pm.${s}`, subject: 'pm' }));
const fields = [{ id: 'pm.field.a', subject: 'pm', modules: mods.map((m) => m.id) }];
const ph = (id, modules, letter = id[0].toUpperCase()) => ({ id, label: { en: id, nl: id }, letter, modules });
const good = () => ({
  subject: 'pm', view: { w: 640, h: 200 },
  zones: [{ field: 'pm.field.a', label: { en: 'a', nl: 'a' }, path: 'M0 0 H640 V200 H0 Z' }],
  places: [place('pm.a', 10), place('pm.b', 100), place('pm.c', 190), place('pm.d', 280), place('pm.t', 400)],
  routes: [['pm.a', 'pm.b'], ['pm.b', 'pm.c'], ['pm.c', 'pm.d']],
  phases: [ph('start', ['pm.a'], ''), ph('define', ['pm.b']), ph('improve', ['pm.c', 'pm.d'])],
  toolbox: { label: { en: 'All phases', nl: 'Alle fasen' }, modules: ['pm.t'] },
});

test('phase rule: a map with phases in road order passes; a map without phases is not asked for any', () => {
  assert.deepEqual(checkMap(good(), mods, fields), []);
  const m = good(); delete m.phases; delete m.toolbox;
  assert.deepEqual(checkMap(m, mods, fields), []);
});
test('phase rule rejects phases out of road order', () => {
  const m = good(); m.phases = [ph('start', ['pm.a'], ''), ph('improve', ['pm.c', 'pm.d']), ph('define', ['pm.b'])];
  assert.ok(checkMap(m, mods, fields).some((e) => /road order/.test(e)), checkMap(m, mods, fields).join('; '));
  const n = good(); n.phases[2] = ph('improve', ['pm.d', 'pm.c']);
  assert.ok(checkMap(n, mods, fields).some((e) => /road order/.test(e)));
});
test('phase rule rejects an unknown module and a module off the road', () => {
  const m = good(); m.phases[1] = ph('define', ['pm.nope']);
  assert.ok(checkMap(m, mods, fields).some((e) => /pm\.nope/.test(e) && /not a module/.test(e)));
  const n = good(); n.phases[2] = ph('improve', ['pm.c', 'pm.d', 'pm.t']);
  assert.ok(checkMap(n, mods, fields).some((e) => /pm\.t/.test(e) && /not on the road/.test(e)));
});
test('phase rule rejects a module in two phases, or twice in one', () => {
  const m = good(); m.phases[1] = ph('define', ['pm.b', 'pm.c']);
  assert.ok(checkMap(m, mods, fields).some((e) => /pm\.c/.test(e) && /more than one phase|twice/.test(e)));
  const n = good(); n.phases[1] = ph('define', ['pm.b', 'pm.b']);
  assert.ok(checkMap(n, mods, fields).some((e) => /pm\.b/.test(e) && /more than one phase|twice/.test(e)));
});
test('phase rule: an empty phase, a double phase id, a missing label and a gap in the middle of the road are rejected', () => {
  const m = good(); m.phases.push(ph('control', []));
  assert.ok(checkMap(m, mods, fields).some((e) => /control/.test(e) && /no module/.test(e)));
  const n = good(); n.phases[2] = { ...ph('define', ['pm.c', 'pm.d']) };
  assert.ok(checkMap(n, mods, fields).some((e) => /define/.test(e) && /twice|duplicate/.test(e)));
  const o = good(); o.phases[1] = { id: 'define', letter: 'D', modules: ['pm.b'], label: { en: 'Define' } };
  assert.ok(checkMap(o, mods, fields).some((e) => /define/.test(e) && /label/.test(e)));
  // only the start of the road may go without a phase (pm.approach before the Start band was one)
  const p = good(); p.phases = [ph('start', ['pm.a'], ''), ph('improve', ['pm.c', 'pm.d'])];
  assert.ok(checkMap(p, mods, fields).some((e) => /pm\.b/.test(e) && /no phase/.test(e)));
  const q = good(); q.phases = [ph('define', ['pm.b']), ph('improve', ['pm.c', 'pm.d'])];
  assert.deepEqual(checkMap(q, mods, fields), []);
});
test('phase rule: a toolbox module is a placed module, off the road and in no phase', () => {
  const m = good(); m.toolbox.modules = ['pm.c'];
  assert.ok(checkMap(m, mods, fields).some((e) => /pm\.c/.test(e) && /toolbox/.test(e)));
  const n = good(); n.toolbox.modules = ['pm.nope'];
  assert.ok(checkMap(n, mods, fields).some((e) => /pm\.nope/.test(e)));
  const o = good(); delete o.toolbox.label;
  assert.ok(checkMap(o, mods, fields).some((e) => /toolbox/.test(e) && /label/.test(e)));
  // the drawer and phaseOf read toolbox.modules as a list: a string or an empty list is refused
  for (const bad of ['pm.t', [], undefined]) {
    const q = good(); q.toolbox.modules = bad;
    assert.ok(checkMap(q, mods, fields).some((e) => /toolbox/.test(e) && /at least one module/.test(e)), String(bad));
  }
});

// ---- the Projects map
const lifecycle = FIELDS.find((f) => f.id === 'pm.field.lifecycle');
const zoneBox = (m, field) => pathBox(m.zones.find((z) => z.field === field).path);
const at = (m, id) => m.places.find((p) => p.module === id);

test('pm map: phases Start, Define, Improve, Control filled; Formats is the toolbox for all phases (Q2 A)', () => {
  assert.deepEqual(pmMap.phases.map((p) => [p.id, p.letter, p.modules]), [
    ['start', '', ['pm.approach']],
    ['define', 'D', ['pm.intake']],
    ['measure', 'M', ['pm.measure']],
    ['analyse', 'A', ['pm.analyse']],
    ['improve', 'I', ['pm.plan', 'pm.run']],
    ['control', 'C', ['pm.land', 'pm.close']],
  ]);
  for (const p of pmMap.phases) assert.equal(p.label.nl, p.label.en, `${p.id}: the English phase name in both languages`);
  assert.deepEqual(pmMap.toolbox.modules, ['pm.formats']);
  assert.equal(pmMap.toolbox.label.nl, STRINGS.nl.phaseAll);
  assert.equal(pmMap.toolbox.label.en, STRINGS.en.phaseAll);
  assert.ok(!pmMap.routes.flat().includes('pm.formats'), 'Formats is off the road');
  assert.deepEqual(checkMap(pmMap, MODULES, FIELDS), []);
  assert.deepEqual(checkMap({ subject: 'pm', ...pmMap.phone }, MODULES, FIELDS), []);
});

test('pm map: the lifecycle zone has two rows that read like text, Start, D (M, A) on the first and I, C and the toolbox on the second', () => {
  const b = zoneBox(pmMap, 'pm.field.lifecycle');
  const mine = pmMap.places.filter((p) => lifecycle.modules.includes(p.module));
  const rows = [...new Set(mine.map((p) => p.y))].sort((x, y) => x - y);
  assert.equal(rows.length, 2);
  const row = (y) => mine.filter((p) => p.y === y).sort((p, q) => p.x - q.x).map((p) => p.module);
  assert.deepEqual(row(rows[0]), ['pm.approach', 'pm.intake', 'pm.measure', 'pm.analyse']);
  assert.deepEqual(row(rows[1]), ['pm.plan', 'pm.run', 'pm.land', 'pm.close', 'pm.formats']);
  for (const p of mine) assert.ok(p.y >= b[1] && p.y + p.h <= b[3]);
  assert.ok(pmMap.view.h > 553 && pmMap.view.h <= 720, `view ${pmMap.view.h} high`);
});

test('pm map: the slots for Meten and Analyseren are reserved after Intake on row 1, free, inside the zone and 44 px at 390', () => {
  assert.deepEqual(Object.keys(SLOTS), ['pm.measure', 'pm.analyse']);
  assert.ok(MODULES.some((m) => m.id === 'pm.measure'), 'D3a adds Meten and takes its slot');
  assert.ok(MODULES.some((m) => m.id === 'pm.analyse'), 'D3b adds Analyseren and takes its slot');
  assert.deepEqual({ x: at(pmMap, 'pm.analyse').x, y: at(pmMap, 'pm.analyse').y, w: at(pmMap, 'pm.analyse').w, h: at(pmMap, 'pm.analyse').h }, SLOTS['pm.analyse']);
  assert.equal(at(pmMap, 'pm.analyse').draw, 'board');
  assert.deepEqual(at(pmMap, 'pm.measure') && { x: at(pmMap, 'pm.measure').x, y: at(pmMap, 'pm.measure').y, w: at(pmMap, 'pm.measure').w, h: at(pmMap, 'pm.measure').h }, SLOTS['pm.measure']);
  assert.equal(at(pmMap, 'pm.measure').draw, 'dashboard');
  const b = zoneBox(pmMap, 'pm.field.lifecycle');
  const intake = at(pmMap, 'pm.intake');
  let x = intake.x + intake.w;
  for (const [id, s] of Object.entries(SLOTS)) {
    assert.equal(s.y, intake.y, `${id} on the row of Intake`);
    assert.ok(s.x >= x, `${id} after the one before`);
    x = s.x + s.w;
    assert.ok(s.x >= b[0] && s.x + s.w <= b[2] && s.y + s.h <= b[3], `${id} inside the lifecycle zone`);
    assert.ok(s.w * 390 / pmMap.view.w >= 44 && s.h * 390 / pmMap.view.w >= 44, `${id} 44 px at 390`);
    for (const p of pmMap.places) {
      const hit = p.x < s.x + s.w && s.x < p.x + p.w && p.y < s.y + s.h && s.y < p.y + p.h;
      assert.ok(!hit || (p.module === id && p.x === s.x && p.y === s.y), `${id} is free (or holds its own place): ${p.module}`);
    }
  }
  // on the phone: Meten is a place on row 1 (D3a), Analyseren a place that starts row 2 (D3b); no slot is left
  const ps = pmMap.phone.slots || {};
  assert.deepEqual(Object.keys(ps), []);
  assert.equal(at(pmMap.phone, 'pm.measure').y, at(pmMap.phone, 'pm.intake').y);
  assert.ok(at(pmMap.phone, 'pm.measure').x > at(pmMap.phone, 'pm.intake').x);
  assert.equal(at(pmMap.phone, 'pm.analyse').y, at(pmMap.phone, 'pm.plan').y);
  assert.ok(at(pmMap.phone, 'pm.analyse').x < at(pmMap.phone, 'pm.plan').x);
  for (const s of Object.values(ps)) for (const p of pmMap.phone.places) assert.ok(!(p.x < s.x + s.w && s.x < p.x + p.w && p.y < s.y + s.h && s.y < p.y + p.h), p.module);
});

test('every place of the Projects map is at least 44 px at 390 px wide, wide (640 units on 390 px) and phone (card 324 px)', () => {
  for (const p of pmMap.places) {
    assert.ok(p.w * 390 / pmMap.view.w >= 44, `${p.module} ${p.w} wide`);
    assert.ok(p.h * 390 / pmMap.view.w >= 44, `${p.module} ${p.h} high`);
  }
  for (const p of pmMap.phone.places) {
    assert.ok(p.w * 324 / pmMap.phone.view.w >= 44, `${p.module} phone ${p.w} wide`);
    assert.ok(p.h * 324 / pmMap.phone.view.w >= 44, `${p.module} phone ${p.h} high`);
  }
});

// ---- the drawing
const count = (s, re) => (s.match(re) || []).length;
test('mapSvg draws one labelled band per phase and one for the toolbox, in nl and en', () => {
  const nl = mapSvg(pmMap, { lang: 'nl' });
  const en = mapSvg(pmMap, { lang: 'en' });
  for (const svg of [nl, en]) {
    assert.equal(count(svg, /class="map-phase-band"/g), 7);
    for (const label of ['>Start<', '>D · Define<', '>M · Measure<', '>A · Analyse<', '>I · Improve<', '>C · Control<']) assert.ok(svg.includes(label), label);
  }
  assert.ok(nl.includes('>Alle fasen<'));
  assert.ok(en.includes('>All phases<'));
  assert.ok(!nl.includes('All phases') && !en.includes('Alle fasen'));
  // a band sits above the stations of its phase, over all of them
  const band = (svg, id) => {
    const m = svg.match(new RegExp(`<g class="map-phase ph-${id}"><rect class="map-phase-band" x="([\\d.]+)" y="([\\d.]+)" width="([\\d.]+)" height="([\\d.]+)"`));
    assert.ok(m, id);
    return m.slice(1).map(Number);
  };
  const [x, y, w, h] = band(en, 'improve');
  const plan = at(pmMap, 'pm.plan');
  const run = at(pmMap, 'pm.run');
  assert.equal(x, plan.x);
  assert.equal(x + w, run.x + run.w);
  assert.ok(y + h <= plan.y);
  assert.equal(count(en, /class="map-phase-mark"/g), 0, 'no letters on the wide map');
});

test('mapSvg on the phone: no bands, a small letter on each place of a lettered phase', () => {
  const svg = mapSvg(pmMap, { lang: 'nl', layout: 'phone' });
  assert.equal(count(svg, /class="map-phase-band"/g), 0);
  assert.equal(count(svg, /class="map-phase-mark"/g), 7); // intake, measure, analyse, plan, run, land, close
  assert.match(svg, /data-module="pm\.intake"[^]*?<g class="map-phase-mark" aria-hidden="true"><circle[^>]*\/><text[^>]*>D<\/text><\/g><\/g>/);
});

test('mapSvg: a map without phases draws no bands (Engineering is unchanged)', () => {
  assert.equal(count(mapSvg(engMap, { lang: 'nl' }), /map-phase/g), 0);
  assert.equal(count(mapSvg(engMap, { lang: 'nl', layout: 'phone' }), /map-phase/g), 0);
  const plain = { ...pmMap }; delete plain.phases; delete plain.toolbox;
  assert.equal(count(mapSvg(plain, { lang: 'nl' }), /map-phase/g), 0);
});

// ---- the pill on the module screen
test('phaseOf: the phase of a road module, the toolbox, or null', () => {
  assert.equal(phaseOf('pm.intake').id, 'define');
  assert.equal(phaseOf('pm.close').id, 'control');
  assert.equal(phaseOf('pm.analyse').id, 'analyse');
  assert.equal(phaseOf('pm.approach').id, 'start');
  assert.equal(phaseOf('pm.formats').id, 'all');
  assert.equal(phaseOf('pm.lead'), null);
  assert.equal(phaseOf('eng.machining'), null);
  assert.equal(phaseOf('pm.nope'), null);
});

test('module screen pill: "Define · Intake", "Improve · Plan", "Alle fasen · Werkvormen en overleggen", none off the road', () => {
  const byId = (id) => MODULES.find((m) => m.id === id);
  const s = defaultState();
  assert.equal(moduleModel(s, byId('pm.intake'), 'nl').phase, 'Define · Intake');
  assert.equal(moduleModel(s, byId('pm.plan'), 'nl').phase, 'Improve · Plannen');
  assert.equal(moduleModel(s, byId('pm.plan'), 'en').phase, 'Improve · Plan');
  assert.equal(moduleModel(s, byId('pm.land'), 'en').phase, 'Control · Land');
  assert.equal(moduleModel(s, byId('pm.approach'), 'nl').phase, 'Start · Aanpak en gereedschap');
  assert.equal(moduleModel(s, byId('pm.formats'), 'nl').phase, 'Alle fasen · Werkvormen en overleggen');
  assert.equal(moduleModel(s, byId('pm.formats'), 'en').phase, 'All phases · Formats and meetings');
  assert.equal(moduleModel(s, byId('pm.lead'), 'nl').phase, null);
  assert.equal(moduleModel(s, byId('eng.machining'), 'en').phase, null);
  assert.equal(STRINGS.nl.phasePill('Define', 'Intake'), 'Define · Intake');
  // a module named after its phase does not repeat the name ("Measure · Measure" in English)
  assert.equal(moduleModel(s, byId('pm.measure'), 'nl').phase, 'Measure · Meten');
  assert.equal(moduleModel(s, byId('pm.measure'), 'en').phase, 'Measure');
  assert.equal(moduleModel(s, byId('pm.analyse'), 'en').phase, 'Analyse');
});
