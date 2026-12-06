// D3b: the Projects module pm.analyse ("Analyseren" / "Analyse"), the A of the DMAIC road. Structure (four
// topics of four levels, 16 lessons per language), place on the map and in the lifecycle field,
// openers, the bank and the English phase names (proposal 2.2, 2.3, 8 and 9).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MODULES, FIELDS, loadModule, loadBank, topicsOf } from '../src/content/courses/index.js';
import { validateModule, checkTopics, checkOpeners, checkMap } from '../src/content/courses/validate.js';
import { BANKS } from '../src/content/courses/banklist.js';
import pmMap from '../src/content/courses/maps/pm.js';
import openers from '../src/content/courses/openers.pm.js';
import pictures from '../src/content/courses/pictures/pm.analyse.js';
import blueprint from '../src/content/courses/banks/pm.analyse.blueprint.js';

const meta = MODULES.find((m) => m.id === 'pm.analyse');
const TOPICS = ['cause', 'pareto', 'verify', 'flow'];
const LESSONS = [
  'pm.analyse.funnel', 'pm.analyse.choose', 'pm.analyse.delivery', 'pm.analyse.outside',
  'pm.analyse.pareto', 'pm.analyse.split', 'pm.analyse.weighted', 'pm.analyse.rescope',
  'pm.analyse.hypothesis', 'pm.analyse.evidence', 'pm.analyse.traps', 'pm.analyse.tollgate',
  'pm.analyse.valueadd', 'pm.analyse.waiting', 'pm.analyse.constraint', 'pm.analyse.future',
];
const load = async (lang) => loadModule('pm', 'pm.analyse', lang);
const words = (s) => String(s).trim().split(/\s+/).length;

test('pm.analyse: a Projects module of level 2 on the project track, four topics of four distinct lessons, right after Measure', () => {
  assert.ok(meta, 'pm.analyse is in the index');
  assert.deepEqual([meta.subject, meta.track, meta.level], ['pm', 'project', 2]);
  assert.deepEqual(meta.title, { en: 'Analyse', nl: 'Analyseren' });
  assert.deepEqual(topicsOf(meta).map((t) => t.id), TOPICS);
  assert.deepEqual(checkTopics(meta), []);
  assert.deepEqual(meta.lessons, LESSONS);
  assert.equal(new Set(meta.lessons).size, 16);
  for (const t of meta.topics) assert.equal(t.levels.length, 4);
  for (const id of meta.lessons) assert.equal(meta.questions[id], 4, id);
  const ids = MODULES.map((m) => m.id);
  assert.equal(ids.indexOf('pm.analyse'), ids.indexOf('pm.measure') + 1, 'the module after pm.measure in the index');
  const lc = FIELDS.find((f) => f.id === 'pm.field.lifecycle').modules;
  assert.equal(lc[lc.indexOf('pm.measure') + 1], 'pm.analyse', 'the module after pm.measure in the lifecycle field');
});

test('pm.analyse: both languages validate; gists are at most 25 words; teach blocks under 90 words', async () => {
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

test('pm.analyse: the Basis lesson of every topic carries a DMAIC sentence, with the English phase name in both languages', async () => {
  for (const lang of ['en', 'nl']) {
    const m = await load(lang);
    for (const t of meta.topics) {
      const basis = m.lessons.find((l) => l.id === t.levels[0]);
      assert.match(basis.teach.join(' '), /DMAIC/, `${lang} ${basis.id}: a DMAIC sentence`);
    }
    const all = m.lessons.map((l) => l.teach.join(' ')).join(' ');
    assert.match(all, /Analyse/, `${lang}: the phase is called Analyse`);
  }
});

test('pm.analyse: section 9, the Gevorderd lesson of the cause topic is the delivery lesson and the depth decision sits in choose', async () => {
  assert.equal(meta.topics[0].levels[2], 'pm.analyse.delivery');
  assert.ok(!meta.lessons.includes('pm.analyse.depth'), 'no separate depth lesson');
  const nl = await load('nl');
  const en = await load('en');
  const choose = (m) => m.lessons.find((l) => l.id === 'pm.analyse.choose').teach.join(' ');
  assert.match(choose(en), /time-box/i);
  assert.match(choose(en), /quick fix/i);
  assert.match(choose(nl), /tijdsbox/i);
  const outside = (m) => m.lessons.find((l) => l.id === 'pm.analyse.outside').teach.join(' ');
  assert.match(outside(en), /5 why/);
  assert.match(outside(nl), /5 keer waarom/);
});

test('pm.analyse: the A phase sits between Measure and Improve, the place holds the reserved slot, drawn as a board', () => {
  const ph = pmMap.phases.map((p) => p.id);
  assert.deepEqual(ph.slice(0, 5), ['start', 'define', 'measure', 'analyse', 'improve']);
  const a = pmMap.phases.find((p) => p.id === 'analyse');
  assert.deepEqual([a.letter, a.label, a.modules], ['A', { en: 'Analyse', nl: 'Analyse' }, ['pm.analyse']]);
  const place = pmMap.places.find((p) => p.module === 'pm.analyse');
  assert.equal(place.draw, 'board');
  assert.ok(pmMap.phone.places.some((p) => p.module === 'pm.analyse'));
  assert.deepEqual(checkMap(pmMap, MODULES, FIELDS), []);
  assert.deepEqual(checkMap({ subject: 'pm', ...pmMap.phone }, MODULES, FIELDS), []);
  const legs = (r) => r.map(([x, y]) => `${x}>${y}`);
  assert.deepEqual(legs(pmMap.routes).slice(0, 3), ['pm.approach>pm.intake', 'pm.intake>pm.measure', 'pm.measure>pm.analyse'], 'inserted in order, not appended');
  assert.ok(legs(pmMap.phone.routes).includes('pm.analyse>pm.plan'));
});

test('pm.analyse: openers for every topic and level 2 to 4, a bank in the list, pictures that name real lessons', () => {
  const mine = Object.fromEntries(Object.entries(openers).filter(([k]) => k.startsWith('pm.analyse/')));
  assert.deepEqual(checkOpeners([meta], mine), []);
  for (const t of TOPICS) for (const lv of [2, 3, 4]) assert.ok(openers[`pm.analyse/${t}`][lv].nl && openers[`pm.analyse/${t}`][lv].en, `${t} ${lv}`);
  assert.ok(BANKS.includes('pm.analyse'));
  assert.equal(Object.keys(pictures).length, 4);
  for (const id of Object.keys(pictures)) assert.ok(LESSONS.includes(id.split('.').slice(0, 3).join('.')), id);
});

test('pm.analyse: the bank has 40 items per language, 10 per topic, in parity, with a blueprint for every topic and level', async () => {
  const nl = (await loadBank('pm.analyse', 'nl')).items;
  const en = (await loadBank('pm.analyse', 'en')).items;
  assert.equal(nl.length, 40);
  assert.equal(en.length, 40);
  for (const t of TOPICS) assert.equal(nl.filter((i) => i.topic === t).length, 10, t);
  nl.forEach((a, i) => {
    const b = en[i];
    assert.deepEqual([a.id, a.topic, a.level, a.source.lesson, a.kind || 'mc'], [b.id, b.topic, b.level, b.source.lesson, b.kind || 'mc'], a.id);
  });
  assert.equal(blueprint.module, 'pm.analyse');
  for (const t of TOPICS) for (const lv of [1, 2, 3, 4]) {
    const cell = blueprint.topics[t][lv];
    assert.ok(cell.aims.nl.length >= 1 && cell.aims.en.length === cell.aims.nl.length, `${t} ${lv} aims`);
    assert.ok(cell.traps.nl.length >= 3 && cell.traps.en.length === cell.traps.nl.length, `${t} ${lv} traps`);
  }
});
