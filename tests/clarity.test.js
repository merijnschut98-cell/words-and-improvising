// The clarity standard (docs/superpowers/specs/2026-12-12-clarity-standard.md, rule 3): a lesson never
// points at something the learner has not been shown. The cheap, mechanical part of that rule: phrases
// such as "dezelfde formule", "zie hierboven" or "as mentioned earlier" in a lesson's text. A "same
// formula" is fine when the formula stands earlier in the same text (an "=" before the phrase).
// Ratchet: tests/fixtures/dangling-pending.json lists today's hits ("<lang> <lessonId>"); the list only
// shrinks.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { danglingRefs, danglingProblems, DANGLING_FILE } from '../src/content/courses/validate.js';
import { MODULES, loadModule } from '../src/content/courses/index.js';

const lesson = (teach, extra = {}) => ({ id: 'eng.x.a', teach: [teach], recall: [], ...extra });

test('dangling: a phrase that points at text the learner was not shown is found', () => {
  assert.deepEqual(danglingRefs(lesson('De spanning stijgt, met dezelfde formule.'), 'nl'), ['dezelfde formule']);
  assert.deepEqual(danglingRefs(lesson('Voltage rises, with the same formula.'), 'en'), ['the same formula']);
  for (const s of ['Zie hierboven voor de grens.', 'Zoals eerder gezegd is dat 253 V.', 'De eerder genoemde grens geldt.', 'Zoals hierboven staat.']) {
    assert.equal(danglingRefs(lesson(s), 'nl').length, 1, s);
  }
  for (const s of ['See above for the limit.', 'As mentioned earlier, it is 253 V.', 'As shown above, it rises.']) {
    assert.equal(danglingRefs(lesson(s), 'en').length, 1, s);
  }
  // in a question too
  const q = { q: 'Wat geeft dezelfde formule?', options: ['a', 'b', 'c', 'd'], answer: 'a', why: 'w' };
  assert.equal(danglingRefs(lesson('Gewone tekst.', { recall: [q] }), 'nl').length, 1);
});

test('dangling: the formula in the same text, or ordinary words, are fine', () => {
  assert.deepEqual(danglingRefs(lesson('n = Vc × 1.000 / (π × D), dezelfde formule als bij draaien.'), 'nl'), []);
  assert.deepEqual(danglingRefs(lesson('Option C works above about 10% of site use, as above.'), 'en'), [], 'bare "as above" is not on the list');
  assert.deepEqual(danglingRefs(lesson('De spanning komt boven 253 V. Daarboven schakelt de omvormer af.'), 'nl'), []);
  assert.deepEqual(danglingRefs(lesson('It is the same as before the fault.'), 'en'), [], '"as before" is too common to flag');
});

test('dangling: the ratchet only shrinks', () => {
  const found = new Map([['nl eng.x.a', 'nl eng.x.a: "dezelfde formule"']]);
  assert.deepEqual(danglingProblems(found, ['nl eng.x.a']), []);
  assert.match(danglingProblems(found, []).join(), /dezelfde formule/);
  assert.match(danglingProblems(new Map(), ['nl eng.x.a']).join(), /remove nl eng\.x\.a/);
});

test('dangling: the real content matches tests/fixtures/dangling-pending.json', async () => {
  const pending = JSON.parse(fs.readFileSync(DANGLING_FILE, 'utf8')).lessons;
  assert.deepEqual(pending, [...new Set(pending)].sort(), 'sorted, no duplicates');
  const found = new Map();
  for (const m of MODULES.filter((x) => !x.coming)) {
    for (const lang of ['nl', 'en']) {
      for (const l of (await loadModule(m.subject, m.id, lang)).lessons) {
        const hits = danglingRefs(l, lang);
        if (hits.length) found.set(`${lang} ${l.id}`, `${lang} ${l.id}: "${hits.join('", "')}" points at text the learner was not shown; name the thing itself`);
      }
    }
  }
  assert.deepEqual(danglingProblems(found, pending), []);
});
