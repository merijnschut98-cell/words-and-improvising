// The simpler text of "Snap ik niet" (help ladder design 2026-12-12, section 5): the validator rule checkSimpler.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkSimpler, checkParts, danglingRefs, validateModule } from '../src/content/courses/validate.js';
import { SAMPLE_META, LESSON_ID, sampleLesson, sampleModule } from './fixtures/micro-sample.js';

const W = (n, w = 'tuinslang') => Array(n).fill(w).join(' ');
const BLOCK = 'Apparaten zijn gebouwd voor 230 V, maar kunnen wat speling aan. Daarom is er een afgesproken marge: de spanningsband. Bij elke klant moet de spanning tussen 207 en 253 V blijven.';
const GOOD = 'Denk aan de bandenspanning van je auto. Het boekje noemt geen exact getal maar een marge. Te zacht en de auto stuurt slecht, te hard en de banden slijten.\n\nBij spanning werkt het net zo: alles tussen 207 en 253 V is goed.';
const part = (over = {}) => ({ id: 'x', title: 'Titel', teach: [BLOCK], why: ['Zonder vaste marge weet niemand wanneer de spanning een probleem is.'], simpler: [GOOD], ask: ['r0'], ...over });
const errsOf = (p) => { const e = []; checkSimpler(p, 'w', e); return e; };

test('checkSimpler accepts a good simpler text, null entries and no simpler at all', () => {
  assert.deepEqual(errsOf(part()), []);
  assert.deepEqual(errsOf(part({ teach: [BLOCK, 'Tweede blok.'], simpler: [GOOD, null] })), []);
  assert.deepEqual(errsOf(part({ simpler: undefined })), []);
});

test('checkSimpler: the same length as teach', () => {
  assert.match(errsOf(part({ simpler: [GOOD, null] })).join(), /simpler needs 1 entries/);
  assert.match(errsOf(part({ simpler: [] })).join(), /simpler needs 1 entries/);
  assert.match(errsOf(part({ simpler: 'x' })).join(), /simpler needs 1 entries/);
  assert.match(errsOf({ id: 'e', title: 'T', example: { kind: 'worked', text: 'x' }, simpler: [], ask: ['r0'] }).join(), /no teach blocks/);
});

test('checkSimpler: entries are null or a text of 20 to 60 words', () => {
  assert.match(errsOf(part({ simpler: [5] })).join(), /simpler 0 must be null or a text/);
  assert.match(errsOf(part({ simpler: [''] })).join(), /simpler 0 must be null or a text/);
  assert.match(errsOf(part({ simpler: [`${W(19)}.`] })).join(), /19 words/);
  assert.match(errsOf(part({ simpler: [`${W(61)}.`] })).join(), /61 words/);
  assert.ok(!/words/.test(errsOf(part({ simpler: [`${W(20)}.`] })).join()));
  assert.ok(!/words/.test(errsOf(part({ simpler: [`${W(60)}.`] })).join()));
});

test('checkSimpler: at most two paragraphs, plain text, a full stop', () => {
  assert.match(errsOf(part({ simpler: [`${W(8)}.\n\n${W(8)}.\n\n${W(8)}.`] })).join(), /3 paragraphs/);
  assert.match(errsOf(part({ simpler: [`${W(25)} **dik**.`] })).join(), /no markup/);
  assert.match(errsOf(part({ simpler: [`${W(25)}`] })).join(), /end with/);
  assert.deepEqual(errsOf(part({ simpler: [`${W(25)}?`] })), []);
});

test('checkSimpler: not a copy of the block, and under 60% shared word groups', () => {
  assert.match(errsOf(part({ teach: [BLOCK], simpler: [BLOCK] })).join(), /copy of its block/);
  const trimmed = 'Apparaten zijn gebouwd voor 230 V, maar kunnen wat speling aan. Daarom is er een afgesproken marge: de spanningsband. Bij elke klant moet de spanning blijven.';
  assert.match(errsOf(part({ simpler: [trimmed] })).join(), /shares \d+% of its word groups/);
});

test('checkSimpler: no new numbers, a number from the block or the why is fine', () => {
  assert.match(errsOf(part({ simpler: [GOOD.replace('207', '195')] })).join(), /new numbers \(195\)/);
  assert.deepEqual(errsOf(part({ why: ['Wie 12 volt verliest merkt het aan de lampen, ook in een lange straat.'], simpler: [GOOD.replace('207', '12')] })), [], 'a number from the why counts');
  assert.deepEqual(errsOf(part({ teach: [BLOCK.replace('207', '2,5')], simpler: [GOOD.replace('207', '2,5')] })), [], 'a decimal comma matches');
});

test('checkSimpler runs from checkParts, and danglingRefs reads simpler', () => {
  const run = (lesson) => { const e = []; checkParts(lesson, SAMPLE_META, 'nl', e, [LESSON_ID]); return e.filter((x) => /simpler/.test(x)); };
  const ok = sampleLesson('nl', (x) => { x.parts[0].simpler = ['Denk aan een tuinslang met een kleine kraan. Het water komt er rustig uit en dat is precies de bedoeling van de zaak, zo gaat dat ook bij de stroom in huis.']; });
  assert.deepEqual(run(ok), []);
  const bad = sampleLesson('nl', (x) => { x.parts[0].simpler = ['Te kort.']; });
  assert.match(run(bad).join(), /simpler 0 has 2 words/);
  const dang = sampleLesson('nl', (x) => { x.parts[0].simpler = [`${W(20)} zie hierboven.`]; });
  assert.ok(danglingRefs(dang, 'nl').some((h) => /hierboven/i.test(h)));
});

test('en/nl parity: where a simpler text is must match', () => {
  const text = `${W(24)}.`;
  const withS = (lang, s) => sampleModule(lang, (x) => { x.parts[0].simpler = [s]; });
  assert.deepEqual(validateModule(withS('en', text), withS('nl', text), SAMPLE_META).filter((e) => /parts differ/.test(e)), []);
  assert.match(validateModule(withS('en', null), withS('nl', text), SAMPLE_META).join('\n'), /parts differ between en and nl/);
  assert.match(validateModule(sampleModule('en'), withS('nl', text), SAMPLE_META).join('\n'), /parts differ between en and nl/);
});

// Modules reworked to the 12 Dec standard; a new module is added here in the commit that gives it simpler texts.
const SIMPLER_MODULES = ['eng.gridbasics', 'pm.portfolio', 'pm.consult', 'pm.intake', 'pm.approach', 'pm.analyse', 'pm.measure', 'pm.run', 'pm.plan', 'pm.land', 'pm.close', 'pm.formats', 'eng.mechanics', 'eng.machining', 'eng.process', 'eng.drawings'];

test('the reworked modules (SIMPLER_MODULES) have simpler texts in nl and en, in the same places, and no other module has any', async () => {
  const { MODULES, loadModule } = await import('../src/content/courses/index.js');
  const where = {};
  for (const lang of ['nl', 'en']) {
    where[lang] = [];
    for (const m of MODULES.filter((x) => !x.coming)) {
      for (const l of (await loadModule(m.subject, m.id, lang)).lessons) {
        (l.parts || []).forEach((p) => (p.simpler || []).forEach((x, k) => { if (x) where[lang].push(`${l.id}/${p.id}/${k}`); }));
      }
    }
  }
  assert.deepEqual(where.nl, where.en);
  assert.ok(where.nl.length >= 4);
  assert.ok(where.nl.every((x) => SIMPLER_MODULES.some((m) => x.startsWith(`${m}.`))), where.nl.join());
  for (const id of ['voltage', 'levels', 'path', 'balance', 'backbone', 'roles', 'law', 'contract', 'regulation', 'congestion', 'scarcity', 'options', 'transition']) assert.ok(where.nl.some((x) => x.startsWith(`eng.gridbasics.${id}/`)), `${id} has simpler texts`);
});
