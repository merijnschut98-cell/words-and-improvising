// D3a: the Projects module pm.measure ("Meten" / "Measure"), the M of the DMAIC road. Structure (four
// topics of four levels, 16 lessons per language), place on the map and in the lifecycle field,
// openers, the bank and the English phase names (proposal 2.1, 2.3 and 8).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MODULES, FIELDS, loadModule, topicsOf } from '../src/content/courses/index.js';
import { validateModule, checkTopics, checkOpeners, checkMap } from '../src/content/courses/validate.js';
import { BANKS } from '../src/content/courses/banklist.js';
import pmMap from '../src/content/courses/maps/pm.js';
import openers from '../src/content/courses/openers.pm.js';
import pictures from '../src/content/courses/pictures/pm.measure.js';

const meta = MODULES.find((m) => m.id === 'pm.measure');
const TOPICS = ['current', 'baseline', 'flow', 'trust'];
const LESSONS = [
  'pm.measure.walk', 'pm.measure.map', 'pm.measure.vsm', 'pm.measure.exposes',
  'pm.measure.baseline', 'pm.measure.plan', 'pm.measure.delivery', 'pm.measure.people',
  'pm.measure.flowbasics', 'pm.measure.little', 'pm.measure.metrics', 'pm.measure.money',
  'pm.measure.trust', 'pm.measure.agree', 'pm.measure.capability', 'pm.measure.challenge',
];
const load = async (lang) => loadModule('pm', 'pm.measure', lang);
const words = (s) => String(s).trim().split(/\s+/).length;

test('pm.measure: a Projects module of level 2 on the project track, four topics of four distinct lessons, right after Intake', () => {
  assert.ok(meta, 'pm.measure is in the index');
  assert.deepEqual([meta.subject, meta.track, meta.level], ['pm', 'project', 2]);
  assert.deepEqual(meta.title, { en: 'Measure', nl: 'Meten' });
  assert.deepEqual(topicsOf(meta).map((t) => t.id), TOPICS);
  assert.deepEqual(checkTopics(meta), []);
  assert.deepEqual(meta.lessons, LESSONS);
  assert.equal(new Set(meta.lessons).size, 16);
  for (const t of meta.topics) assert.equal(t.levels.length, 4);
  for (const id of meta.lessons) assert.equal(meta.questions[id], 4, id);
  const ids = MODULES.map((m) => m.id);
  assert.equal(ids.indexOf('pm.measure'), ids.indexOf('pm.intake') + 1, 'the module after pm.intake in the index');
  const lc = FIELDS.find((f) => f.id === 'pm.field.lifecycle').modules;
  assert.equal(lc[lc.indexOf('pm.intake') + 1], 'pm.measure', 'the module after pm.intake in the lifecycle field');
});

test('pm.measure: both languages validate; gists are at most 25 words; teach blocks under 90 words', async () => {
  const [en, nl] = [await load('en'), await load('nl')];
  assert.deepEqual(validateModule(en, nl, meta), []);
  assert.equal(en.lessons.length, 16);
  assert.equal(nl.lessons.length, 16);
  for (const l of [...en.lessons, ...nl.lessons]) {
    assert.ok(words(l.gist) <= 25, `${l.id} gist ${words(l.gist)} words`);
    for (const b of l.teach) assert.ok(words(b) < 90, `${l.id} teach block of ${words(b)} words`);
    assert.ok(!('film' in l) && !('figure' in l), `${l.id}: films are D4`);
  }
});

test('pm.measure: the Basis lesson of every topic carries a DMAIC sentence, with the English phase name in both languages', async () => {
  for (const lang of ['en', 'nl']) {
    const m = await load(lang);
    for (const t of meta.topics) {
      const basis = m.lessons.find((l) => l.id === t.levels[0]);
      assert.match(basis.teach.join(' '), /DMAIC/, `${lang} ${basis.id}: a DMAIC sentence`);
    }
    const all = m.lessons.map((l) => l.teach.join(' ')).join(' ');
    assert.match(all, /Measure/, `${lang}: the phase is called Measure`);
  }
});

test('pm.measure: the M phase sits between Define and Analyse, the place holds the reserved slot, drawn as a dashboard', () => {
  const ph = pmMap.phases.map((p) => p.id);
  assert.deepEqual(ph.slice(0, 5), ['start', 'define', 'measure', 'analyse', 'improve']);
  const m = pmMap.phases.find((p) => p.id === 'measure');
  assert.deepEqual([m.letter, m.label, m.modules], ['M', { en: 'Measure', nl: 'Measure' }, ['pm.measure']]);
  const place = pmMap.places.find((p) => p.module === 'pm.measure');
  assert.equal(place.draw, 'dashboard');
  assert.ok(pmMap.phone.places.some((p) => p.module === 'pm.measure'));
  assert.deepEqual(checkMap(pmMap, MODULES, FIELDS), []);
  assert.deepEqual(checkMap({ subject: 'pm', ...pmMap.phone }, MODULES, FIELDS), []);
  const legs = (r) => r.map(([a, b]) => `${a}>${b}`);
  assert.deepEqual(legs(pmMap.routes).slice(0, 2), ['pm.approach>pm.intake', 'pm.intake>pm.measure'], 'inserted in order, not appended');
  assert.deepEqual(legs(pmMap.phone.routes).slice(0, 2), ['pm.approach>pm.intake', 'pm.intake>pm.measure']);
});

test('pm.measure: openers for every topic and level 2 to 4, a bank in the list, pictures that name real lessons', () => {
  const mine = Object.fromEntries(Object.entries(openers).filter(([k]) => k.startsWith('pm.measure/')));
  assert.deepEqual(checkOpeners([meta], mine), []);
  for (const t of TOPICS) for (const lv of [2, 3, 4]) assert.ok(openers[`pm.measure/${t}`][lv].nl && openers[`pm.measure/${t}`][lv].en, `${t} ${lv}`);
  assert.ok(BANKS.includes('pm.measure'));
  for (const id of Object.keys(pictures)) assert.ok(LESSONS.includes(id.split('.').slice(0, 3).join('.')), id);
});
