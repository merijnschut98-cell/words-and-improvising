// Speaking as a course subject (design 2026-12-10-speaking-modules, 1.1 to 1.4).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MODULES, SUBJECTS, TRACKS, FIELDS, metaOf, lessonTotal, isComing } from '../src/content/courses/index.js';
import { DRILLS } from '../src/core/progress.js';
import { DRILL_GROUPS, SPEAK_BANDS } from '../src/core/layout.js';
import { DRILL_MODULE, GROUP_MODULE, drillsOf, drillModule, speakModuleModel, basicsBadge } from '../src/core/speakmodules.js';
import { mapFor } from '../src/content/courses/maps/index.js';
import { defaultState } from '../src/core/storage.js';

const SPEAK = ['speak.words', 'speak.voice', 'speak.structure', 'speak.talk', 'speak.pressure'];

test('speak is a course subject with five modules in three tracks, one open', () => {
  assert.ok(SUBJECTS.includes('speak'));
  assert.deepEqual(TRACKS.speak, ['core', 'use', 'pressure']);
  const own = MODULES.filter((m) => m.subject === 'speak');
  assert.deepEqual(own.map((m) => m.id), SPEAK);
  assert.deepEqual(own.filter((m) => !isComing(m)).map((m) => m.id), ['speak.voice']);
  assert.deepEqual(own.map((m) => [m.id, m.track, m.level]), [['speak.words', 'core', 1], ['speak.voice', 'core', 1], ['speak.structure', 'use', 2], ['speak.talk', 'use', 2], ['speak.pressure', 'pressure', 3]]);
  assert.equal(metaOf('speak.voice').topics[0].id, 'pace');
  assert.equal(metaOf('speak.voice').comingTopics.length, 3, 'the other three voice topics are listed as coming');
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
