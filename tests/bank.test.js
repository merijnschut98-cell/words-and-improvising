import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { KINDS, kindOf } from '../src/core/questionkinds.js';
import { meta, lessons, bankEn, bankNl, blueprint } from './fixtures/bank/tiny.js';
import {
  MAX_CALC_ITEMS, calcItems, calcProblems, checkBank, checkBankItem, checkBlueprint, checkModuleBank, bankProblems, normText, quoteOccurs, MIN_PER_TOPIC, MIN_PER_TOPIC_LEVEL,
} from '../src/content/courses/validatebank.js';
import { lintBank } from '../scripts/lintquestions.js';
import { loadBank, loadBlueprint, BANKS, hasBank, bankQuestionId, isBankQuestion, lessonOf, moduleOf } from '../src/content/courses/index.js';
import { questionById } from '../src/core/course.js';

const clone = (x) => structuredClone(x);
const run = (en = bankEn, nl = bankNl, bp = blueprint, ls = lessons) => checkBank(en, nl, bp, meta, ls);
const item = (b, id) => b.items.find((x) => x.id === id);
const has = (errors, re) => assert.ok(errors.some((e) => re.test(e)), `expected an error matching ${re}, got:\n${errors.join('\n')}`);

test('the fixture bank is valid and holds every kind', () => {
  const r = run();
  assert.deepEqual(r.errors, []);
  const kinds = new Set(bankEn.items.map(kindOf));
  assert.deepEqual([...kinds].sort(), [...KINDS].sort());
  assert.equal(r.warnings.some((w) => /^no \w+ item/.test(w)), false);
});

test('the kinds in the fixture: mc, num, best, all, gap, order, match', () => {
  const ids = Object.fromEntries(bankEn.items.map((x) => [x.id, x]));
  assert.ok(ids.b1.options && !ids.b1.kind);
  assert.ok('number' in ids.b2);
  assert.ok(ids.b3.close);
  assert.ok(ids.b4.answers);
  assert.ok(ids.b5.accept);
  assert.ok(ids.b6.items);
  assert.ok(ids.b7.pairs);
});

test('shortfalls are warnings, not errors', () => {
  const r = run();
  assert.equal(r.errors.length, 0);
  assert.ok(r.warnings.some((w) => /topic alpha: 4 items, the topic test needs /.test(w)), r.warnings.join('\n'));
  assert.ok(r.warnings.some((w) => /level test 1/.test(w)));
  assert.ok(r.warnings.some((w) => /topic beta level 1: 1 items, needs /.test(w)));
  assert.ok(MIN_PER_TOPIC >= 8 && MIN_PER_TOPIC_LEVEL >= 2);
});

test('a missing kind is a warning', () => {
  const en = clone(bankEn); const nl = clone(bankNl);
  en.items = en.items.filter((x) => x.id !== 'b7'); nl.items = nl.items.filter((x) => x.id !== 'b7');
  en.retired = ['b7']; nl.retired = ['b7'];
  const r = run(en, nl);
  assert.deepEqual(r.errors, []);
  assert.ok(r.warnings.includes('no match item in the bank'));
});

// ---- the shared question rules ----
test('items go through checkQuestion (a bad mc is rejected)', () => {
  const en = clone(bankEn); item(en, 'b1').options = ['a', 'b', 'c'];
  has(run(en).errors, /en bank b1: needs 4 options/);
});

test('the new kinds are checked too (gap without a gap, best without close)', () => {
  const en = clone(bankEn); item(en, 'b5').text = 'No gap here.'; delete item(en, 'b3').close;
  const { errors } = run(en);
  has(errors, /en bank b5: gap text needs exactly one/);
  has(errors, /en bank b3: best answer needs close/);
});

test('every item needs an id of the form b<n>, unique and not retired', () => {
  let en = clone(bankEn); item(en, 'b2').id = 'q2';
  has(run(en).errors, /id must look like b1/);
  en = clone(bankEn); item(en, 'b2').id = 'b1';
  has(run(en).errors, /duplicate id/);
  en = clone(bankEn); en.retired = ['b8'];
  has(run(en).errors, /en bank b8: id was retired/);
});

test('retired ids: no holes in the numbering, the same list in nl and en', () => {
  // b8 removed without retiring it, then b9 added: b8 is a hole
  let en = clone(bankEn); let nl = clone(bankNl);
  for (const b of [en, nl]) { const x = item(b, 'b8'); x.id = 'b9'; }
  has(run(en, nl).errors, /en: b8 neither an item nor retired/);
  // retired in both: fine
  en.retired = ['b8']; nl.retired = ['b8'];
  assert.deepEqual(run(en, nl).errors, []);
  // retired in one language only
  nl = clone(nl); nl.retired = [];
  has(run(en, nl).errors, /retired differs between en \(b8\) and nl \(none\)/);
  // retired must hold ids
  en = clone(bankEn); en.retired = ['eight'];
  has(run(en).errors, /en: retired must be a list of ids/);
  en = clone(bankEn); en.retired = ['b9', 'b9']; const nl2 = clone(bankNl); nl2.retired = ['b9'];
  has(run(en, nl2).errors, /en: retired has a duplicate/);
});

test('not every select-all item may have the same number of keys', () => {
  const en = clone(bankEn); const nl = clone(bankNl);
  for (const b of [en, nl]) b.items.push({ ...clone(item(b, 'b4')), id: 'b9', topic: 'alpha', level: 4 });
  has(run(en, nl).errors, /every select-all question has 3 correct answers/);
});

// ---- topic, level, source ----
test('topic and level must exist in the module', () => {
  let en = clone(bankEn); item(en, 'b1').topic = 'gamma';
  has(run(en).errors, /topic "gamma" is not a topic/);
  en = clone(bankEn); item(en, 'b1').level = 5;
  has(run(en).errors, /level must be 1, 2, 3 or 4/);
});

test('the source lesson is the lesson of that topic at that level', () => {
  const en = clone(bankEn); item(en, 'b1').source = { lesson: 'tiny.mod.a2', quote: lessons.en[1].teach[0] };
  has(run(en).errors, /source lesson tiny.mod.a2 is not the level 1 lesson of topic alpha/);
  const en2 = clone(bankEn); item(en2, 'b1').source = { lesson: 'tiny.mod.zzz', quote: 'whatever the text says here' };
  has(run(en2).errors, /source lesson tiny.mod.zzz is not in the module/);
  const en3 = clone(bankEn); delete item(en3, 'b1').source;
  has(run(en3).errors, /source needs \{ lesson, quote \}/);
});

test('the source quote must occur in the lesson text', () => {
  const en = clone(bankEn); item(en, 'b1').source.quote = 'This sentence is nowhere in the lesson at all.';
  has(run(en).errors, /en bank b1: source quote does not occur in the text of tiny.mod.a1/);
});

test('a source is found in teach, the example and the terms; whitespace and quotes do not matter', () => {
  const l = lessons.en[0];
  assert.ok(quoteOccurs(l, l.teach[1]));
  assert.ok(quoteOccurs(l, l.example.text));
  assert.ok(quoteOccurs(l, l.terms[0].def));
  assert.ok(quoteOccurs({ teach: ['He said “it’s  fine” – really.'] }, "He said \"it's fine\" - really."));
  assert.ok(quoteOccurs({ teach: ["He said \"it's fine\" - really."] }, 'He said  “it’s fine”\n— really.'));
  assert.equal(normText('a  b\n c'), 'a b c');
  // a quote may not straddle two blocks
  assert.ok(!quoteOccurs(l, `${l.teach[0]} ${l.teach[1]}`));
  const en = clone(bankEn); item(en, 'b1').source.quote = `  ${l.teach[0].replace(' ', '   ')} `;
  assert.deepEqual(run(en).errors.filter((e) => /b1/.test(e)), []);
});

test('the quote must be in the language of the bank, and be a real sentence', () => {
  const en = clone(bankEn); item(en, 'b1').source.quote = lessons.nl[0].teach[0];
  has(run(en).errors, /en bank b1: source quote does not occur/);
  const nl = clone(bankNl); item(nl, 'b1').source.quote = 'De wachtrij van tiny.mod.a1 groeit';
  has(run(bankEn, nl).errors, /nl bank b1: source quote is under 6 words/);
});

test('a source may quote the gist, not said (the misconception); case, soft hyphens and non-breaking spaces do not matter', () => {
  const l = { title: 'T', gist: 'Een basislijn is de goedgekeurde versie van de scope.', said: 'Je hoort vaak dat plannen tot op de week moet.', teach: ['De sponsor tekent\u00a0de basis\u00adlijn met een datum erbij.'] };
  assert.ok(quoteOccurs(l, l.gist));
  assert.ok(!quoteOccurs(l, l.said));
  assert.ok(quoteOccurs(l, 'de goedgekeurde versie van de scope'));
  assert.ok(quoteOccurs(l, 'Goedgekeurde versie van de scope.'));
  assert.ok(quoteOccurs(l, 'De sponsor tekent de basislijn met een datum erbij.'));
});

test('checkBankItem checks one item without the id rules (for generated items)', () => {
  const it = { ...clone(item(bankEn, 'b1')), id: 'g1' };
  assert.deepEqual(checkBankItem(it, meta, lessons.en, 'en'), []);
  has(checkBankItem({ ...it, level: 2 }, meta, lessons.en, 'en'), /not the level 2 lesson of topic alpha/);
  has(checkBankItem({ ...it, source: { lesson: 'tiny.mod.a1', quote: 'A sentence that the lesson never says at all.' } }, meta, lessons.en, 'en'), /does not occur/);
  has(checkBankItem(it, meta, lessons.nl, 'nl'), /does not occur in the text of tiny.mod.a1 \(nl\)/);
});

test('bank question ids: <lessonId>#b<n>, never found as a review question', () => {
  const it = item(bankEn, 'b3');
  const id = bankQuestionId(it);
  assert.equal(id, 'tiny.mod.a3#b3');
  assert.equal(lessonOf(id), 'tiny.mod.a3');
  assert.equal(moduleOf(id), 'tiny.mod');
  assert.ok(isBankQuestion(id));
  assert.ok(!isBankQuestion('tiny.mod.a3#r3'));
  assert.ok(!isBankQuestion('tiny.mod.a3#p0'));
  const modules = [{ lessons: lessons.en.map((l) => ({ ...l, recall: [item(bankEn, 'b1')] })) }];
  assert.equal(questionById(modules, id), null);
  assert.ok(questionById(modules, 'tiny.mod.a3#r0'));
});

// ---- parity ----
test('nl and en carry the same ids', () => {
  const nl = clone(bankNl); nl.items = nl.items.filter((x) => x.id !== 'b8');
  has(run(bankEn, nl).errors, /bank b8: missing in nl/);
  const en = clone(bankEn); en.items = en.items.filter((x) => x.id !== 'b2');
  has(run(en).errors, /bank b2: missing in en/);
});

test('parity: kind, topic, level, key positions, counts', () => {
  let nl = clone(bankNl); item(nl, 'b2').options = ['a', 'b', 'c', 'd']; item(nl, 'b2').answer = 'a'; delete item(nl, 'b2').number; delete item(nl, 'b2').tolerance; delete item(nl, 'b2').unit;
  has(run(bankEn, nl).errors, /bank b2: kind differs between en and nl/);
  nl = clone(bankNl); item(nl, 'b1').options = ['Hij blijft gelijk', 'Hij groeit snel', 'Hij krimpt', 'Hij verdwijnt'];
  has(run(bankEn, nl).errors, /bank b1: answer position differs/);
  nl = clone(bankNl); item(nl, 'b3').close = item(nl, 'b3').options[3];
  has(run(bankEn, nl).errors, /bank b3: runner-up position differs/);
  nl = clone(bankNl); item(nl, 'b4').answers = ['Een buffer', 'Reserveonderdelen'];
  has(run(bankEn, nl).errors, /bank b4: answer positions differ/);
  nl = clone(bankNl); item(nl, 'b6').items.push('Borgen');
  has(run(bankEn, nl).errors, /bank b6: item counts differ/);
  nl = clone(bankNl); item(nl, 'b7').pairs.push(['Extra', 'Extra rechts']);
  has(run(bankEn, nl).errors, /bank b7: pair counts differ/);
  nl = clone(bankNl); item(nl, 'b2').number = 11;
  has(run(bankEn, nl).errors, /bank b2: numbers differ/);
  nl = clone(bankNl); item(nl, 'b2').tolerance = 1;
  has(run(bankEn, nl).errors, /bank b2: tolerances differ/);
  let en = clone(bankEn); nl = clone(bankNl);
  item(en, 'b5').choices = ['buffer', 'queue', 'line', 'stock']; item(nl, 'b5').choices = ['buffer', 'wachtrij', 'lijn', 'voorraad', 'machine'];
  has(run(en, nl).errors, /bank b5: word bank sizes differ/);
  en = clone(bankEn); item(en, 'b5').choices = ['buffer', 'queue', 'line', 'stock'];
  has(run(en, bankNl).errors, /bank b5: word bank in one language only/);
  // the checks run both ways: a change on the en side is caught as well
  en = clone(bankEn); item(en, 'b6').items.push('Sustain');
  has(run(en).errors, /bank b6: item counts differ/);
  en = clone(bankEn); item(en, 'b3').close = item(en, 'b3').options[2];
  has(run(en).errors, /bank b3: runner-up position differs/);
  nl = clone(bankNl); item(nl, 'b8').level = 3;
  has(run(bankEn, nl).errors, /bank b8: level differs/);
  nl = clone(bankNl); item(nl, 'b5').accept = ['buffervoorraad']; // wording of a gap is free
  assert.deepEqual(run(bankEn, nl).errors, []);
});

// ---- blueprint ----
test('the fixture blueprint is complete', () => assert.deepEqual(checkBlueprint(blueprint, meta), []));

test('blueprint completeness', () => {
  let bp = clone(blueprint); delete bp.topics.beta;
  has(checkBlueprint(bp, meta), /topic beta missing/);
  bp = clone(blueprint); delete bp.topics.alpha[3];
  has(checkBlueprint(bp, meta), /alpha level 3: missing/);
  bp = clone(blueprint); bp.topics.alpha[2].traps.en = ['one', 'two'];
  has(checkBlueprint(bp, meta), /alpha level 2: traps en needs 3–6 texts/);
  bp = clone(blueprint); bp.topics.alpha[2].aims.nl = [];
  has(checkBlueprint(bp, meta), /aims nl needs 1–2 texts/);
  bp = clone(blueprint); bp.topics.alpha[1].traps.nl.push('Misvatting 4');
  has(checkBlueprint(bp, meta), /traps count differs between nl and en/);
  bp = clone(blueprint); bp.topics.gamma = bp.topics.alpha;
  has(checkBlueprint(bp, meta), /unknown topic gamma/);
  bp = clone(blueprint); bp.module = 'other.mod';
  has(checkBlueprint(bp, meta), /module must be 'tiny.mod'/);
  assert.deepEqual(checkBlueprint(null, meta), ['blueprint tiny.mod: missing']);
  assert.ok(run(bankEn, bankNl, null).errors.length > 0);
});

// ---- a module without a bank passes ----
test('a module without a bank passes; a half bank does not', async () => {
  const none = await checkModuleBank(meta, async () => null, async () => []);
  assert.deepEqual(none, { errors: [], warnings: [], present: false });
  const half = await checkModuleBank(meta, async (w) => (w === 'en' ? bankEn : null), async () => []);
  has(half.errors, /bank file for nl missing/);
  has(half.errors, /blueprint file missing/);
  const all = await checkModuleBank(meta, async (w) => ({ en: bankEn, nl: bankNl, blueprint }[w]), async (lang) => lessons[lang]);
  assert.deepEqual(all.errors, []);
  assert.equal(all.present, true);
});

test('loadBank and loadBlueprint resolve null for a module without a bank', async () => {
  assert.equal(hasBank('pm.nonexistent'), false);
  assert.equal(await loadBank('pm.nonexistent', 'nl'), null);
  assert.equal(await loadBlueprint('pm.nonexistent'), null);
});

test('for a module listed in BANKS a failed load throws, so it is not mistaken for "no bank"', async () => {
  BANKS.push('pm.nonexistent');
  try {
    await assert.rejects(loadBank('pm.nonexistent', 'nl'));
    await assert.rejects(loadBlueprint('pm.nonexistent'));
  } finally { BANKS.pop(); }
});

test('the real banks, when there are any, come as nl, en and blueprint together and are valid', async () => {
  const dir = new URL('../src/content/courses/banks/', import.meta.url);
  const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.js')) : [];
  const ids = new Set(files.map((f) => f.split('.').slice(0, 2).join('.')));
  assert.deepEqual([...ids].sort(), [...BANKS].sort(), 'banklist.js lists exactly the modules with bank files');
  const { MODULES, loadModule } = await import('../src/content/courses/index.js');
  for (const id of ids) {
    const m = MODULES.find((x) => x.id === id);
    assert.ok(m, `${id}: bank for an unknown module`);
    const r = await checkModuleBank(m, async (w) => (w === 'blueprint' ? loadBlueprint(id) : loadBank(id, w)), async (lang) => (await loadModule(m.subject, id, lang)).lessons);
    // Copies listed in the ratchet (bank-copies-pending.json) are allowed until rewritten; bankProblems applies it.
    const pending = JSON.parse(fs.readFileSync('tests/fixtures/bank-copies-pending.json', 'utf8')).items.filter((x) => x.startsWith(`${id}:`)).map((x) => x.slice(id.length + 1));
    const rest = r.errors.filter((e) => !pending.some((b) => e.includes(`bank ${b}: copy:`)));
    assert.deepEqual(rest, [], `${id}: ${rest.join('\n')}`);
    assert.deepEqual(await bankProblems(m), [], `${id}: the validator's line`);
  }
});

// ---- the lint can read a bank ----
test('lintBank lints bank items like recall questions (absolute word only in a distractor)', () => {
  const en = clone(bankEn);
  item(en, 'b1').options = ['It grows fast', 'It always stays equal', 'It never shrinks', 'It disappears'];
  const f = lintBank(en, meta, 'en', lessons.en);
  assert.ok(f.some((x) => x.id === 'tiny.mod.a1#b1' && x.rule === 'absolute'), JSON.stringify(f));
  assert.deepEqual(lintBank(bankEn, meta, 'en', lessons.en).filter((x) => x.rule === 'absolute'), []);
});

// ---- service worker shell ----
test('every bank file under src is in the service worker shell', () => {
  const sw = fs.readFileSync('sw.js', 'utf8');
  assert.ok(sw.includes("'src/content/courses/validatebank.js'"), 'validatebank.js missing from sw.js');
  assert.ok(sw.includes("'src/content/courses/banklist.js'"), 'banklist.js missing from sw.js');
  const dir = 'src/content/courses/banks';
  const files = fs.existsSync(dir) ? fs.readdirSync(dir) : [];
  for (const f of files) assert.ok(sw.includes(`'${dir}/${f}'`), `${dir}/${f} missing from the SHELL in sw.js`);
});

// ---- 0 percent repetition (Merijn, 6 Dec): copies and variants ----

const withRecall = (lang, recall) => lessons[lang].map((l) => (l.id === 'tiny.mod.a2' ? { ...l, recall } : l));
const numQ = (q, number) => ({ q, number, tolerance: 0.5, unit: '%', why: 'w' });
const withItem2 = (bank, patch) => ({ ...bank, items: bank.items.map((x) => (x.id === 'b2' ? { ...x, ...patch } : x)) });
const ORIG = { en: 'A machine is booked for 70 percent of the shift. What share of the shift is still free?', nl: 'Een machine is voor 70 procent van de dienst ingepland. Welk deel van de dienst is nog vrij?' };
const RLS = { en: withRecall('en', [numQ(ORIG.en, 30)]), nl: withRecall('nl', [numQ(ORIG.nl, 30)]) };
const V = 'tiny.mod.a2#r0';
const NEW85 = { en: 'A machine is booked for 85 percent of the shift. What share of the shift is still free?', nl: 'Een machine is voor 85 procent van de dienst ingepland. Welk deel van de dienst is nog vrij?' };
const both = (patchEn, patchNl) => run(withItem2(bankEn, patchEn), withItem2(bankNl, patchNl), blueprint, RLS).errors;

test('a bank item that is a new question passes the copy check', () => {
  assert.deepEqual(run(bankEn, bankNl, blueprint, RLS).errors, []);
});

test('a bank item that copies a lesson question without a variant is an error', () => {
  const errs = both({ q: ORIG.en, number: 30 }, { q: ORIG.nl, number: 30 });
  assert.ok(errs.some((e) => /bank b2: copy: .*tiny\.mod\.a2#r0/.test(e)), errs.join('\n'));
});

test('a variant must name a lesson question of the module and change every number', () => {
  assert.deepEqual(both({ variant: V, q: NEW85.en, number: 15 }, { variant: V, q: NEW85.nl, number: 15 }), []);
  assert.ok(both({ variant: 'tiny.mod.a2#r9', q: NEW85.en, number: 15 }, { variant: 'tiny.mod.a2#r9', q: NEW85.nl, number: 15 }).some((e) => /not a recall question id/.test(e)));
  const keepStem = both({ variant: V, q: 'A machine is booked for 70 percent for 5 hours. Free?', number: 15 }, { variant: V, q: 'Een machine is 70 procent ingepland, 5 uur. Vrij?', number: 15 });
  assert.ok(keepStem.some((e) => /keeps the number/.test(e)), keepStem.join('\n'));
  const keepAnswer = both({ variant: V, q: NEW85.en, number: 30 }, { variant: V, q: NEW85.nl, number: 30 });
  assert.ok(keepAnswer.some((e) => /keeps the number/.test(e)), keepAnswer.join('\n'));
});

test('variants are at most 20 percent of a bank', () => {
  const mark = (bank, ids) => ({ ...bank, items: bank.items.map((x) => (ids.includes(x.id) ? { ...x, variant: V } : x)) });
  const errs = run(mark(bankEn, ['b1', 'b2']), mark(bankNl, ['b1', 'b2']), blueprint, RLS).errors;
  assert.ok(errs.some((e) => /2 of 8 items are variants; at most 1/.test(e)), errs.join('\n'));
});

test('the copy ratchet file is sorted and only names Projects bank items', () => {
  const pending = JSON.parse(fs.readFileSync('tests/fixtures/bank-copies-pending.json', 'utf8')).items;
  assert.deepEqual(pending, [...pending].sort());
  assert.ok(pending.every((x) => /^pm\.[a-z]+:b\d+$/.test(x)));
});

test('the same question with other numbers and no variant field is a copy, also when the numbers make the word overlap low', () => {
  // A short stem: two of its words are numbers, so plain word overlap stays under the near-duplicate line.
  const SHORT = { en: 'Booked 70 percent of 8 hours. Free share?', nl: 'Geboekt 70 procent van 8 uur. Vrij deel?' };
  const rls = { en: withRecall('en', [numQ(SHORT.en, 30)]), nl: withRecall('nl', [numQ(SHORT.nl, 30)]) };
  const errs = run(withItem2(bankEn, { q: 'Booked 85 percent of 6 hours. Free share?', number: 15 }), withItem2(bankNl, { q: 'Geboekt 85 procent van 6 uur. Vrij deel?', number: 15 }), blueprint, rls).errors;
  assert.ok(errs.some((e) => /bank b2: copy: .*tiny\.mod\.a2#r0/.test(e)), errs.join('\n'));
});

test('a variant names a recall question (not a pre question) that has numbers to change', () => {
  const pre = (lang, q) => lessons[lang].map((l) => (l.id === 'tiny.mod.a2' ? { ...l, pre: [numQ(q, 30)] } : l));
  const rp = { en: pre('en', ORIG.en), nl: pre('nl', ORIG.nl) };
  const errs = run(withItem2(bankEn, { variant: 'tiny.mod.a2#p0', q: NEW85.en, number: 15 }), withItem2(bankNl, { variant: 'tiny.mod.a2#p0', q: NEW85.nl, number: 15 }), blueprint, rp).errors;
  assert.ok(errs.some((e) => /not a recall question id/.test(e)), errs.join('\n'));
  // A recall question without numbers has nothing to vary: a "variant" of it is an error.
  const WORDS = { en: 'What does the queue of a line do when the line is almost full?', nl: 'Wat doet de wachtrij van een lijn als de lijn bijna vol is?' };
  const rw = { en: withRecall('en', [{ q: WORDS.en, options: ['grows', 'shrinks', 'stops', 'moves'], answer: 'grows', why: 'w' }]), nl: withRecall('nl', [{ q: WORDS.nl, options: ['groeit', 'krimpt', 'stopt', 'beweegt'], answer: 'groeit', why: 'w' }]) };
  const e2 = run(withItem2(bankEn, { variant: V, q: NEW85.en, number: 15 }), withItem2(bankNl, { variant: V, q: NEW85.nl, number: 15 }), blueprint, rw).errors;
  assert.ok(e2.some((e) => /bank b2: .*has no number/.test(e)), e2.join('\n'));
});

// ---- eng.gridbasics: the practice-test bank (Merijn, 6 Dec: nothing of the module comes back, variants at most 20 percent) ----

test('eng.gridbasics bank: 40 items, spread over four topics and four levels, kinds and keys balanced', async () => {
  assert.ok(BANKS.includes('eng.gridbasics'), 'eng.gridbasics is in banklist.js');
  const { MODULES, loadModule } = await import('../src/content/courses/index.js');
  const m = MODULES.find((x) => x.id === 'eng.gridbasics');
  for (const lang of ['en', 'nl']) {
    const items = (await loadBank('eng.gridbasics', lang)).items;
    assert.equal(items.length, 40, `${lang}: 40 items`);
    for (const t of m.topics) {
      const mine = items.filter((x) => x.topic === t.id);
      assert.ok(mine.length >= 8 && mine.length <= 12, `${lang} ${t.id}: ${mine.length} items`);
      assert.ok(new Set(mine.map(kindOf)).size >= 3, `${lang} ${t.id}: at least 3 kinds`);
      for (const level of [1, 2, 3, 4]) assert.ok(mine.filter((x) => x.level === level).length >= MIN_PER_TOPIC_LEVEL, `${lang} ${t.id} level ${level}`);
    }
    assert.deepEqual([...new Set(items.map(kindOf))].sort(), [...KINDS].sort(), `${lang}: every kind is used`);
    // variants: the same lesson question with every number changed; the validator caps them at a fifth, fewer is better
    assert.ok(items.filter((x) => x.variant).length <= 4, `${lang}: at most 4 variants`);
    // single-answer items: the key is the strictly longest option in 12 to 20 percent, never over 1.2x the next, and every position is used about equally
    const single = items.filter((x) => Array.isArray(x.options) && x.answer !== undefined);
    const lens = (x) => x.options.map((o) => o.length);
    const longest = single.filter((x) => { const l = lens(x); const k = l[x.options.indexOf(x.answer)]; const s = [...l].sort((a, b) => b - a); return k === s[0] && s[0] > s[1]; });
    assert.ok(longest.length / single.length >= 0.12 && longest.length / single.length <= 0.2, `${lang}: key strictly longest in ${longest.length} of ${single.length}`);
    for (const x of single) {
      const l = lens(x); const at = x.options.indexOf(x.answer);
      assert.ok(l[at] <= 1.2 * Math.max(...l.filter((_, i) => i !== at)), `${lang} ${x.id}: key over 1.2x the next option`);
    }
    const pos = [0, 1, 2, 3].map((p) => single.filter((x) => x.options.indexOf(x.answer) === p).length);
    assert.ok(pos.every((n) => n / single.length >= 0.15 && n / single.length <= 0.35), `${lang}: key positions ${pos}`);
    // the lint (absolute words, length, echo, off-topic options, short stems at level 3-4) finds nothing
    const found = lintBank({ items }, m, lang, (await loadModule(m.subject, m.id, lang)).lessons).map((f) => `${f.id} ${f.rule}: ${f.detail || ''}`);
    assert.deepEqual(found, [], `${lang}: lint`);
  }
});

// ---- eng.switchgear: the practice-test bank (Merijn, 6 Dec: nothing of the module comes back, variants at most 20 percent) ----

test('eng.switchgear bank: 40 items, spread over four topics and four levels, kinds and keys balanced', async () => {
  assert.ok(BANKS.includes('eng.switchgear'), 'eng.switchgear is in banklist.js');
  const { MODULES, loadModule } = await import('../src/content/courses/index.js');
  const m = MODULES.find((x) => x.id === 'eng.switchgear');
  for (const lang of ['en', 'nl']) {
    const items = (await loadBank('eng.switchgear', lang)).items;
    assert.equal(items.length, 40, `${lang}: 40 items`);
    for (const t of m.topics) {
      const mine = items.filter((x) => x.topic === t.id);
      assert.ok(mine.length >= 8 && mine.length <= 12, `${lang} ${t.id}: ${mine.length} items`);
      assert.ok(new Set(mine.map(kindOf)).size >= 3, `${lang} ${t.id}: at least 3 kinds`);
      for (const level of [1, 2, 3, 4]) assert.ok(mine.filter((x) => x.level === level).length >= MIN_PER_TOPIC_LEVEL, `${lang} ${t.id} level ${level}`);
    }
    assert.deepEqual([...new Set(items.map(kindOf))].sort(), [...KINDS].sort(), `${lang}: every kind is used`);
    // variants: the same lesson question with every number changed; the validator caps them at a fifth, fewer is better
    assert.ok(items.filter((x) => x.variant).length <= 4, `${lang}: at most 4 variants`);
    // single-answer items: the key is the strictly longest option in 12 to 20 percent, never over 1.2x the next, and every position is used about equally
    const single = items.filter((x) => Array.isArray(x.options) && x.answer !== undefined);
    const lens = (x) => x.options.map((o) => o.length);
    const longest = single.filter((x) => { const l = lens(x); const k = l[x.options.indexOf(x.answer)]; const s = [...l].sort((a, b) => b - a); return k === s[0] && s[0] > s[1]; });
    assert.ok(longest.length / single.length >= 0.12 && longest.length / single.length <= 0.2, `${lang}: key strictly longest in ${longest.length} of ${single.length}`);
    for (const x of single) {
      const l = lens(x); const at = x.options.indexOf(x.answer);
      assert.ok(l[at] <= 1.2 * Math.max(...l.filter((_, i) => i !== at)), `${lang} ${x.id}: key over 1.2x the next option`);
    }
    const pos = [0, 1, 2, 3].map((p) => single.filter((x) => x.options.indexOf(x.answer) === p).length);
    assert.ok(pos.every((n) => n / single.length >= 0.15 && n / single.length <= 0.35), `${lang}: key positions ${pos}`);
    // the lint (absolute words, length, echo, off-topic options, short stems at level 3-4) finds nothing
    const found = lintBank({ items }, m, lang, (await loadModule(m.subject, m.id, lang)).lessons).map((f) => `${f.id} ${f.rule}: ${f.detail || ''}`);
    assert.deepEqual(found, [], `${lang}: lint`);
  }
});

// ---- eng.transformers: the practice-test bank (Merijn, 6 Dec: nothing of the module comes back, variants at most 20 percent) ----

test('eng.transformers bank: 40 items, spread over four topics and four levels, kinds and keys balanced', async () => {
  assert.ok(BANKS.includes('eng.transformers'), 'eng.transformers is in banklist.js');
  const { MODULES, loadModule } = await import('../src/content/courses/index.js');
  const m = MODULES.find((x) => x.id === 'eng.transformers');
  for (const lang of ['en', 'nl']) {
    const items = (await loadBank('eng.transformers', lang)).items;
    assert.equal(items.length, 40, `${lang}: 40 items`);
    for (const t of m.topics) {
      const mine = items.filter((x) => x.topic === t.id);
      assert.ok(mine.length >= 8 && mine.length <= 12, `${lang} ${t.id}: ${mine.length} items`);
      assert.ok(new Set(mine.map(kindOf)).size >= 3, `${lang} ${t.id}: at least 3 kinds`);
      for (const level of [1, 2, 3, 4]) assert.ok(mine.filter((x) => x.level === level).length >= MIN_PER_TOPIC_LEVEL, `${lang} ${t.id} level ${level}`);
    }
    assert.deepEqual([...new Set(items.map(kindOf))].sort(), [...KINDS].sort(), `${lang}: every kind is used`);
    // variants: the same lesson question with every number changed; the validator caps them at a fifth, fewer is better
    assert.ok(items.filter((x) => x.variant).length <= 4, `${lang}: at most 4 variants`);
    // single-answer items: the key is the strictly longest option in 12 to 20 percent, never over 1.2x the next, and every position is used about equally
    const single = items.filter((x) => Array.isArray(x.options) && x.answer !== undefined);
    const lens = (x) => x.options.map((o) => o.length);
    const longest = single.filter((x) => { const l = lens(x); const k = l[x.options.indexOf(x.answer)]; const s = [...l].sort((a, b) => b - a); return k === s[0] && s[0] > s[1]; });
    assert.ok(longest.length / single.length >= 0.12 && longest.length / single.length <= 0.2, `${lang}: key strictly longest in ${longest.length} of ${single.length}`);
    for (const x of single) {
      const l = lens(x); const at = x.options.indexOf(x.answer);
      assert.ok(l[at] <= 1.2 * Math.max(...l.filter((_, i) => i !== at)), `${lang} ${x.id}: key over 1.2x the next option`);
    }
    const pos = [0, 1, 2, 3].map((p) => single.filter((x) => x.options.indexOf(x.answer) === p).length);
    assert.ok(pos.every((n) => n / single.length >= 0.15 && n / single.length <= 0.35), `${lang}: key positions ${pos}`);
    // the lint (absolute words, length, echo, off-topic options, short stems at level 3-4) finds nothing
    const found = lintBank({ items }, m, lang, (await loadModule(m.subject, m.id, lang)).lessons).map((f) => `${f.id} ${f.rule}: ${f.detail || ''}`);
    assert.deepEqual(found, [], `${lang}: lint`);
  }
});

// ---- eng.power: the practice-test bank (Merijn, 6 Dec: nothing of the module comes back, variants at most 20 percent) ----

test('eng.power bank: 40 items, spread over four topics and four levels, kinds and keys balanced', async () => {
  assert.ok(BANKS.includes('eng.power'), 'eng.power is in banklist.js');
  const { MODULES, loadModule } = await import('../src/content/courses/index.js');
  const m = MODULES.find((x) => x.id === 'eng.power');
  for (const lang of ['en', 'nl']) {
    const items = (await loadBank('eng.power', lang)).items;
    assert.equal(items.length, 40, `${lang}: 40 items`);
    for (const t of m.topics) {
      const mine = items.filter((x) => x.topic === t.id);
      assert.ok(mine.length >= 8 && mine.length <= 12, `${lang} ${t.id}: ${mine.length} items`);
      assert.ok(new Set(mine.map(kindOf)).size >= 3, `${lang} ${t.id}: at least 3 kinds`);
      for (const level of [1, 2, 3, 4]) assert.ok(mine.filter((x) => x.level === level).length >= MIN_PER_TOPIC_LEVEL, `${lang} ${t.id} level ${level}`);
    }
    assert.deepEqual([...new Set(items.map(kindOf))].sort(), [...KINDS].sort(), `${lang}: every kind is used`);
    // variants: the same lesson question with every number changed; the validator caps them at a fifth, fewer is better
    assert.ok(items.filter((x) => x.variant).length <= 4, `${lang}: at most 4 variants`);
    // single-answer items: the key is the strictly longest option in 12 to 20 percent, never over 1.2x the next, and every position is used about equally
    const single = items.filter((x) => Array.isArray(x.options) && x.answer !== undefined);
    const lens = (x) => x.options.map((o) => o.length);
    const longest = single.filter((x) => { const l = lens(x); const k = l[x.options.indexOf(x.answer)]; const s = [...l].sort((a, b) => b - a); return k === s[0] && s[0] > s[1]; });
    assert.ok(longest.length / single.length >= 0.12 && longest.length / single.length <= 0.2, `${lang}: key strictly longest in ${longest.length} of ${single.length}`);
    for (const x of single) {
      const l = lens(x); const at = x.options.indexOf(x.answer);
      assert.ok(l[at] <= 1.2 * Math.max(...l.filter((_, i) => i !== at)), `${lang} ${x.id}: key over 1.2x the next option`);
    }
    const pos = [0, 1, 2, 3].map((p) => single.filter((x) => x.options.indexOf(x.answer) === p).length);
    assert.ok(pos.every((n) => n / single.length >= 0.15 && n / single.length <= 0.35), `${lang}: key positions ${pos}`);
    // the lint (absolute words, length, echo, off-topic options, short stems at level 3-4) finds nothing
    const found = lintBank({ items }, m, lang, (await loadModule(m.subject, m.id, lang)).lessons).map((f) => `${f.id} ${f.rule}: ${f.detail || ''}`);
    assert.deepEqual(found, [], `${lang}: lint`);
  }
});

// ---- eng.fluids: the practice-test bank (Merijn, 6 Dec: nothing of the module comes back, variants at most 20 percent) ----

test('eng.fluids bank: 40 items, spread over four topics and four levels, kinds and keys balanced', async () => {
  assert.ok(BANKS.includes('eng.fluids'), 'eng.fluids is in banklist.js');
  const { MODULES, loadModule } = await import('../src/content/courses/index.js');
  const m = MODULES.find((x) => x.id === 'eng.fluids');
  for (const lang of ['en', 'nl']) {
    const items = (await loadBank('eng.fluids', lang)).items;
    assert.equal(items.length, 40, `${lang}: 40 items`);
    for (const t of m.topics) {
      const mine = items.filter((x) => x.topic === t.id);
      assert.ok(mine.length >= 8 && mine.length <= 12, `${lang} ${t.id}: ${mine.length} items`);
      assert.ok(new Set(mine.map(kindOf)).size >= 3, `${lang} ${t.id}: at least 3 kinds`);
      for (const level of [1, 2, 3, 4]) assert.ok(mine.filter((x) => x.level === level).length >= MIN_PER_TOPIC_LEVEL, `${lang} ${t.id} level ${level}`);
    }
    assert.deepEqual([...new Set(items.map(kindOf))].sort(), [...KINDS].sort(), `${lang}: every kind is used`);
    // variants: the same lesson question with every number changed; the validator caps them at a fifth, fewer is better
    assert.ok(items.filter((x) => x.variant).length <= 4, `${lang}: at most 4 variants`);
    assert.ok(items.filter((x) => x.level === 1).length >= 10, `${lang}: at least 10 items at level 1`);
    // single-answer items: the key is the strictly longest option in 12 to 20 percent, never over 1.2x the next, and every position is used about equally
    const single = items.filter((x) => Array.isArray(x.options) && x.answer !== undefined);
    const lens = (x) => x.options.map((o) => o.length);
    const longest = single.filter((x) => { const l = lens(x); const k = l[x.options.indexOf(x.answer)]; const s = [...l].sort((a, b) => b - a); return k === s[0] && s[0] > s[1]; });
    assert.ok(longest.length / single.length >= 0.12 && longest.length / single.length <= 0.2, `${lang}: key strictly longest in ${longest.length} of ${single.length}`);
    for (const x of single) {
      const l = lens(x); const at = x.options.indexOf(x.answer);
      assert.ok(l[at] <= 1.2 * Math.max(...l.filter((_, i) => i !== at)), `${lang} ${x.id}: key over 1.2x the next option`);
    }
    const pos = [0, 1, 2, 3].map((p) => single.filter((x) => x.options.indexOf(x.answer) === p).length);
    assert.ok(pos.every((n) => n / single.length >= 0.15 && n / single.length <= 0.35), `${lang}: key positions ${pos}`);
    // the lint (absolute words, length, echo, off-topic options, short stems at level 3-4) finds nothing
    const found = lintBank({ items }, m, lang, (await loadModule(m.subject, m.id, lang)).lessons).map((f) => `${f.id} ${f.rule}: ${f.detail || ''}`);
    assert.deepEqual(found, [], `${lang}: lint`);
  }
});

// ---- eng.gridops: the practice-test bank (Merijn, 6 Dec: nothing of the module comes back, variants at most 20 percent) ----

test('eng.gridops bank: 40 items, spread over four topics and four levels, kinds and keys balanced', async () => {
  assert.ok(BANKS.includes('eng.gridops'), 'eng.gridops is in banklist.js');
  const { MODULES, loadModule } = await import('../src/content/courses/index.js');
  const m = MODULES.find((x) => x.id === 'eng.gridops');
  for (const lang of ['en', 'nl']) {
    const items = (await loadBank('eng.gridops', lang)).items;
    assert.equal(items.length, 40, `${lang}: 40 items`);
    for (const t of m.topics) {
      const mine = items.filter((x) => x.topic === t.id);
      assert.ok(mine.length >= 8 && mine.length <= 12, `${lang} ${t.id}: ${mine.length} items`);
      assert.ok(new Set(mine.map(kindOf)).size >= 3, `${lang} ${t.id}: at least 3 kinds`);
      for (const level of [1, 2, 3, 4]) assert.ok(mine.filter((x) => x.level === level).length >= MIN_PER_TOPIC_LEVEL, `${lang} ${t.id} level ${level}`);
    }
    assert.deepEqual([...new Set(items.map(kindOf))].sort(), [...KINDS].sort(), `${lang}: every kind is used`);
    // variants: the same lesson question with every number changed; the validator caps them at a fifth, fewer is better
    assert.ok(items.filter((x) => x.variant).length <= 4, `${lang}: at most 4 variants`);
    assert.ok(items.filter((x) => x.level === 1).length >= 10, `${lang}: at least 10 items at level 1`);
    // single-answer items: the key is the strictly longest option in 12 to 20 percent, never over 1.2x the next, and every position is used about equally
    const single = items.filter((x) => Array.isArray(x.options) && x.answer !== undefined);
    const lens = (x) => x.options.map((o) => o.length);
    const longest = single.filter((x) => { const l = lens(x); const k = l[x.options.indexOf(x.answer)]; const s = [...l].sort((a, b) => b - a); return k === s[0] && s[0] > s[1]; });
    assert.ok(longest.length / single.length >= 0.12 && longest.length / single.length <= 0.2, `${lang}: key strictly longest in ${longest.length} of ${single.length}`);
    for (const x of single) {
      const l = lens(x); const at = x.options.indexOf(x.answer);
      assert.ok(l[at] <= 1.2 * Math.max(...l.filter((_, i) => i !== at)), `${lang} ${x.id}: key over 1.2x the next option`);
    }
    const pos = [0, 1, 2, 3].map((p) => single.filter((x) => x.options.indexOf(x.answer) === p).length);
    assert.ok(pos.every((n) => n / single.length >= 0.15 && n / single.length <= 0.35), `${lang}: key positions ${pos}`);
    // the lint (absolute words, length, echo, off-topic options, short stems at level 3-4) finds nothing
    const found = lintBank({ items }, m, lang, (await loadModule(m.subject, m.id, lang)).lessons).map((f) => `${f.id} ${f.rule}: ${f.detail || ''}`);
    assert.deepEqual(found, [], `${lang}: lint`);
  }
});

// ---- eng.improve: the practice-test bank (fresh situations, no lesson echo; no calculation items) ----

test('eng.improve bank: 40 items, spread over four topics and four levels, no tell in key length or position', async () => {
  assert.ok(BANKS.includes('eng.improve'), 'eng.improve is in banklist.js');
  const { MODULES, loadModule } = await import('../src/content/courses/index.js');
  const m = MODULES.find((x) => x.id === 'eng.improve');
  for (const lang of ['en', 'nl']) {
    const items = (await loadBank('eng.improve', lang)).items;
    assert.equal(items.length, 40, `${lang}: 40 items`);
    for (const t of m.topics) {
      const mine = items.filter((x) => x.topic === t.id);
      assert.equal(mine.length, 10, `${lang} ${t.id}: ${mine.length} items`);
      assert.ok(new Set(mine.map(kindOf)).size >= 3, `${lang} ${t.id}: at least 3 kinds`);
      for (const level of [1, 2, 3, 4]) assert.ok(mine.filter((x) => x.level === level).length >= MIN_PER_TOPIC_LEVEL, `${lang} ${t.id} level ${level}`);
    }
    assert.equal(items.filter((x) => x.variant).length, 0, `${lang}: no variants`);
    assert.equal(calcItems(items).length, 0, `${lang}: no calculation items`);
    assert.ok(items.every((x) => kindOf(x) !== 'num'), `${lang}: no typed number answers`);
    // single-answer items: the key is never the unique longest or the unique shortest option, and every position is used about equally
    const single = items.filter((x) => Array.isArray(x.options) && x.answer !== undefined);
    for (const x of single) {
      const l = x.options.map((o) => o.length); const k = l[x.options.indexOf(x.answer)];
      assert.ok(!(k === Math.max(...l) && l.filter((n) => n === k).length === 1), `${lang} ${x.id}: key is the unique longest option`);
      assert.ok(!(k === Math.min(...l) && l.filter((n) => n === k).length === 1), `${lang} ${x.id}: key is the unique shortest option`);
    }
    const pos = [0, 1, 2, 3].map((p) => single.filter((x) => x.options.indexOf(x.answer) === p).length);
    assert.ok(pos.every((n) => n / single.length >= 0.15 && n / single.length <= 0.35), `${lang}: key positions ${pos}`);
    const found = lintBank({ items }, m, lang, (await loadModule(m.subject, m.id, lang)).lessons).map((f) => `${f.id} ${f.rule}: ${f.detail || ''}`);
    assert.deepEqual(found, [], `${lang}: lint`);
  }
});

// ---- Calculation cap (Merijn, 7 Dec): at most 2 calculation items per Engineering bank ----
test('a calculation item is a num item or a gap whose answer is a number', () => {
  assert.equal(MAX_CALC_ITEMS, 2);
  assert.deepEqual(calcItems(bankEn.items).map((x) => x.id), ['b2']);
  assert.equal(calcItems([{ kind: 'gap', text: 'Ratio is ___ to one', accept: ['4,5'] }]).length, 1);
  assert.equal(calcItems([{ kind: 'gap', text: 'A ___ trips', accept: ['relay'] }]).length, 0);
});

test('an Engineering bank with 3 calculation items fails unless listed; Projects banks are exempt', () => {
  const num = (id) => ({ id, kind: 'num', number: 1 });
  const three = { items: [num('b1'), num('b2'), num('b3')] };
  assert.deepEqual(calcProblems('eng.x', three, ['eng.x']), []);
  assert.ok(calcProblems('eng.x', three, []).some((e) => /3 calculation items; at most 2/.test(e)));
  assert.deepEqual(calcProblems('pm.x', three, []), []);
  assert.deepEqual(calcProblems('eng.x', { items: [num('b1'), num('b2')] }, []), []);
  assert.ok(calcProblems('eng.x', { items: [num('b1')] }, ['eng.x']).some((e) => /bank-calc-pending\.json but is within the cap/.test(e)));
});

test('the calc ratchet file is sorted, names only listed Engineering banks, and never lists a bank within the cap', () => {
  const j = JSON.parse(fs.readFileSync('tests/fixtures/bank-calc-pending.json', 'utf8'));
  assert.deepEqual(j.banks, [...j.banks].sort());
  assert.ok(j.banks.every((x) => /^eng\.[a-z]+$/.test(x) && BANKS.includes(x)));
  assert.ok(!j.banks.includes('eng.gridops') && !j.banks.includes('eng.gridbasics'));
});

test('checkBankItem refuses the text "undefined" or "null" anywhere in an item (a lost stem)', () => {
  const it = { ...clone(item(bankEn, 'b1')), id: 'g1' };
  has(checkBankItem({ ...it, q: 'undefined' }, meta, lessons.en, 'en'), /undefined or null as text/);
  has(checkBankItem({ ...it, why: 'null' }, meta, lessons.en, 'en'), /undefined or null as text/);
});

// ---- pm.measure and pm.analyse: the DMAIC banks (Merijn, 7 and 8 Dec: Projects keeps simple project-lead sums, but typing is rare on a phone) ----

for (const [id, size] of [['pm.measure', 45], ['pm.analyse', 40]]) {
  test(`${id} bank: spread over topics and levels, kinds and keys balanced, lint clean, only a few one-step sums`, async () => {
    assert.ok(BANKS.includes(id), `${id} is in banklist.js`);
    const { MODULES, loadModule } = await import('../src/content/courses/index.js');
    const m = MODULES.find((x) => x.id === id);
    for (const lang of ['en', 'nl']) {
      const { items } = (await import(`../src/content/courses/banks/${id}.${lang}.js`)).default;
      assert.equal(items.length, size, `${lang}: ${size} items`);
      for (const t of m.topics) {
        const mine = items.filter((x) => x.topic === t.id);
        assert.ok(new Set(mine.map(kindOf)).size >= 3, `${lang} ${t.id}: at least 3 kinds`);
        for (const level of [1, 2, 3, 4]) assert.ok(mine.filter((x) => x.level === level).length >= MIN_PER_TOPIC_LEVEL, `${lang} ${t.id} level ${level}`);
      }
      assert.deepEqual([...new Set(items.map(kindOf))].sort(), [...KINDS].sort(), `${lang}: every kind is used`);
      // a few simple sums: at most 4 calculation items, and no typed item at level 4 (the senior level judges, it does not compute)
      const calc = calcItems(items);
      assert.ok(calc.length <= 4, `${lang}: ${calc.length} calculation items (${calc.map((x) => x.id).join(', ')}); at most 4`);
      assert.deepEqual(calc.filter((x) => x.level === 4).map((x) => x.id), [], `${lang}: no calculation at level 4`);
      const single = items.filter((x) => Array.isArray(x.options) && x.answer !== undefined);
      const lens = (x) => x.options.map((o) => o.length);
      const longest = single.filter((x) => { const l = lens(x); const k = l[x.options.indexOf(x.answer)]; const s = [...l].sort((a, b) => b - a); return k === s[0] && s[0] > s[1]; });
      assert.ok(longest.length / single.length <= 0.2, `${lang}: key strictly longest in ${longest.length} of ${single.length}`);
      for (const x of single) {
        const l = lens(x); const at = x.options.indexOf(x.answer);
        assert.ok(l[at] <= 1.2 * Math.max(...l.filter((_, i) => i !== at)), `${lang} ${x.id}: key over 1.2x the next option`);
      }
      const pos = [0, 1, 2, 3].map((p) => single.filter((x) => x.options.indexOf(x.answer) === p).length);
      assert.ok(pos.every((n) => n / single.length >= 0.15 && n / single.length <= 0.35), `${lang}: key positions ${pos}`);
      const found = lintBank({ items }, m, lang, (await loadModule(m.subject, m.id, lang)).lessons).map((f) => `${f.id} ${f.rule}: ${f.detail || ''}`);
      assert.deepEqual(found, [], `${lang}: lint`);
    }
  });
}
