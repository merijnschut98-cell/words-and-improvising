// The why in a micro lesson (design 2026-12-12-why-design.md): the validator rule checkWhy, the ratchet
// tests/fixtures/why-pending.json, and the lesson screen (teach text, then the why fold, then help).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState } from '../src/core/storage.js';
import { translator, STRINGS } from '../src/i18n.js';
import { normaliseModule, MODULES, loadModule } from '../src/content/courses/index.js';
import { checkWhy, checkParts, danglingRefs, whyComplete, whyProblems, WHY_FILE, validateModule } from '../src/content/courses/validate.js';
import { LESSON_ID, SAMPLE_META, sampleLesson, sampleModule } from './fixtures/micro-sample.js';

const W = (n, w = 'woord') => Array(n).fill(w).join(' ');
const GOOD = 'Zonder vaste marge weet niemand wanneer de spanning een probleem is. Deze band is de grens waar elke netbeheerder op stuurt.';
const part = (over = {}) => ({ id: 'x', title: 'Titel', teach: ['Een kabel heeft weerstand. Daardoor zakt de spanning.'], why: [GOOD], ask: ['r0'], ...over });
const errsOf = (p, required = true) => { const e = []; checkWhy(p, 'w', e, required); return e; };

// ---- the validator rule ----

test('checkWhy accepts a good why, with and without a deeper why', () => {
  assert.deepEqual(errsOf(part()), []);
  assert.deepEqual(errsOf(part({ whyMore: ['Een dikkere kabel, een andere stand van de transformator: elke maatregel wil binnen de band blijven.'] })), []);
  assert.deepEqual(errsOf(part({ teach: ['Een.', 'Twee.'], why: [GOOD, GOOD], whyMore: [null, 'Meer diepte hier.'] })), []);
});

test('checkWhy: a part with teach blocks needs a why of the same length', () => {
  assert.match(errsOf(part({ why: undefined })).join(), /why missing/);
  assert.match(errsOf(part({ why: [GOOD, GOOD] })).join(), /why needs 1 entries/);
  assert.match(errsOf(part({ why: [] })).join(), /why needs 1 entries/);
  assert.deepEqual(errsOf(part({ why: undefined }), false), [], 'a lesson on the ratchet list may still lack its why');
  assert.deepEqual(errsOf({ id: 'e', title: 'T', example: { kind: 'worked', text: 'x' }, ask: ['r0'] }), [], 'an example-only part needs no why');
});

test('checkWhy: 6 to 40 words, at most three sentences, a full stop', () => {
  assert.match(errsOf(part({ why: ['Te kort.'] })).join(), /why 0 has 2 words/);
  assert.match(errsOf(part({ why: [`${W(41)}.`] })).join(), /why 0 has 41 words/);
  assert.deepEqual(errsOf(part({ why: [`${W(40)}.`] })), []);
  assert.deepEqual(errsOf(part({ why: [`${W(6)}.`] })), []);
  assert.match(errsOf(part({ why: ['Een zin hier. Twee zin hier. Drie zin hier erbij. Vier zin hier ook.'] })).join(), /sentences \(at most 3\)/);
  assert.match(errsOf(part({ why: [W(8)] })).join(), /end with/);
  assert.match(errsOf(part({ why: [''] })).join(), /why 0/);
  assert.deepEqual(errsOf(part({ why: ['Waarom zou je dit willen weten van een kabel?'] })), [], 'a question mark ends it too');
});

test('checkWhy: a why is not the first sentence of its block', () => {
  const p = part({ teach: ['Een kabel heeft weerstand, dus zakt de spanning. Meer tekst.'], why: ['Een kabel heeft weerstand, dus zakt de spanning!'] });
  assert.match(errsOf(p).join(), /repeats the first sentence/);
  const q = part({ teach: ['Een kabel heeft weerstand, dus zakt de spanning. Meer tekst.'], why: ['Dat is zo. EEN KABEL heeft weerstand dus zakt de spanning.'] });
  assert.match(errsOf(q).join(), /repeats the first sentence/);
});

test('checkWhy: whyMore has the length of teach, entries up to 50 words or null, and needs a why', () => {
  assert.match(errsOf(part({ whyMore: [null, null] })).join(), /whyMore needs 1 entries/);
  assert.match(errsOf(part({ whyMore: [W(51)] })).join(), /whyMore 0 has 51 words/);
  assert.deepEqual(errsOf(part({ whyMore: [W(50)] })), []);
  assert.match(errsOf(part({ whyMore: [5] })).join(), /whyMore 0/);
  assert.match(errsOf(part({ whyMore: [''] })).join(), /whyMore 0/);
  assert.match(errsOf(part({ why: undefined, whyMore: ['Iets.'] }), false).join(), /whyMore 0 needs a why/);
});

test('checkWhy runs from checkParts, and on the ratchet list a missing why is tolerated', () => {
  const l = sampleLesson('nl');
  const run = (lesson, pending) => { const e = []; checkParts(lesson, SAMPLE_META, 'nl', e, pending); return e.filter((x) => /why/.test(x)); };
  assert.deepEqual(run(l), [], 'no pending list given: a missing why is not asked for');
  assert.ok(run(l, []).length >= 3, 'not on the list: every teach part needs its why');
  assert.deepEqual(run(l, [LESSON_ID]), []);
  const bad = sampleLesson('nl', (x) => { x.parts[0].why = ['Te kort.']; });
  assert.match(run(bad, [LESSON_ID]).join(), /why 0 has 2 words/, 'a why that is there is always checked');
});

test('danglingRefs also reads why and whyMore', () => {
  const l = sampleLesson('nl', (x) => { x.parts[0].why = [GOOD.replace('Deze band', 'Zie hierboven: deze band')]; x.parts[1].why = [GOOD, GOOD]; x.parts[1].whyMore = [null, 'Zoals eerder gezegd, geldt dat ook hier.']; });
  const hits = danglingRefs(l, 'nl');
  assert.ok(hits.some((x) => /hierboven/i.test(x)));
  assert.ok(hits.some((x) => /eerder gezegd/i.test(x)));
});

test('en/nl parity: where a why and a whyMore are must match', () => {
  const withWhy = (lang, more) => sampleModule(lang, (x) => { x.parts[0].why = [GOOD]; if (more) x.parts[0].whyMore = [more]; });
  const meta = SAMPLE_META;
  const same = validateModule(withWhy('en', 'Deeper.'), withWhy('nl', 'Dieper.'), meta).filter((e) => /parts differ/.test(e));
  assert.deepEqual(same, []);
  assert.match(validateModule(withWhy('en', null), withWhy('nl', 'Dieper.'), meta).join('\n'), /parts differ between en and nl/);
  assert.match(validateModule(sampleModule('en'), withWhy('nl', null), meta).join('\n'), /parts differ between en and nl/);
});

// ---- the ratchet ----

test('whyComplete: every part with teach blocks has a why of the right length', () => {
  assert.equal(whyComplete(sampleLesson('nl')), false);
  const full = sampleLesson('nl', (x) => { x.parts.forEach((p) => { if (p.teach) p.why = p.teach.map(() => GOOD); }); });
  assert.equal(whyComplete(full), true);
  assert.equal(whyComplete({ id: 'a', teach: ['x'] }), true, 'an unsplit lesson gets its why when it is split');
});

test('the ratchet: a listed lesson that is now complete fails, an unlisted incomplete one fails', () => {
  assert.deepEqual(whyProblems(new Map([['a', 'a: no why']]), ['a']), []);
  assert.match(whyProblems(new Map([['a', 'a: no why']]), []).join(), /no why/);
  assert.match(whyProblems(new Map(), ['a']).join(), /remove a from tests\/fixtures\/why-pending\.json/);
});

test('the real content matches tests/fixtures/why-pending.json, and the power topic of eng.gridbasics has left it', async () => {
  const pending = JSON.parse(fs.readFileSync(WHY_FILE, 'utf8')).lessons;
  assert.deepEqual(pending, [...new Set(pending)].sort(), 'sorted, no duplicates');
  // The list only shrinks: 112 split lessons were on it when the power topic of eng.gridbasics left it (12 Dec). A newly
  // split lesson gets its why in the same commit, so it is never added; lower this number when lessons leave.
  assert.ok(pending.length <= 112, `the why ratchet only shrinks (${pending.length} > 112)`);
  const found = new Map();
  const split = new Set();
  for (const m of MODULES.filter((x) => !x.coming)) {
    for (const lang of ['nl', 'en']) {
      for (const l of (await loadModule(m.subject, m.id, lang)).lessons) {
        if (!Array.isArray(l.parts)) continue;
        split.add(l.id);
        if (!whyComplete(l)) found.set(l.id, `${l.id}: every part with teach blocks needs its why`);
      }
    }
  }
  assert.deepEqual(whyProblems(found, pending), []);
  for (const id of pending) assert.ok(split.has(id), `${id} on the list is a split lesson`);
  for (const id of ['basics', 'load', 'voltage', 'profile']) assert.ok(!pending.includes(`eng.gridbasics.${id}`), `${id} has its why`);
});

// ---- the screen ----

installFakeDom();
const { renderLesson } = await import('../src/ui/lesson.js');
const tick = () => new Promise((r) => setTimeout(r, 0));
const withWhy = (lang) => sampleModule(lang, (x) => {
  x.parts[0].why = [GOOD];
  x.parts[1].why = [GOOD, 'Het net kijkt naar het drukste moment, niet naar het jaar.'];
  x.parts[1].whyMore = ['Een lange tweede uitleg over waarom de piek telt.', null];
  x.parts[0].whyMore = [null];
});
const mod = normaliseModule(withWhy('nl'));
const t = translator('nl');
function setup() {
  const app = { t, lang: 'nl', state: defaultState(), navSeq: 1, today: () => '2026-12-12', go() {}, setSubject() {}, setState(s) { this.state = s; }, openModule: () => Promise.resolve(mod), openModuleTerms: () => Promise.resolve(mod), startSayIt() {} };
  return app;
}
const params = { subject: 'eng', moduleId: 'eng.sample', lessonId: LESSON_ID };
const primary = (root) => root.querySelectorAll('.btn-primary').at(-1);
// Plays to the n-th teach screen (0 = first screen of part 1, which opens with the guess).
async function toTeach(root, n) {
  for (let i = 0; i < 6 && root.querySelector('.pre-card'); i++) { const o = root.querySelector('.opt'); if (o) o.click(); else primary(root).click(); await tick(); }
  for (let k = 0; k < n; k++) { primary(root).click(); await tick(); }
}

test('the strings exist in both languages', () => {
  for (const lang of ['nl', 'en']) { assert.ok(STRINGS[lang].whyLabel); }
  assert.equal(translator('nl')('whyLabel'), 'Waarom werkt het zo?');
  assert.equal(translator('en')('whyLabel'), 'Why does it work this way?');
});

test('the why fold sits under the teach text and before the help; closed; the gist is bold again', async () => {
  const root = document.createElement('div');
  renderLesson(setup(), params, root);
  await tick();
  await toTeach(root, 0);
  const card = root.querySelector('.teach-card');
  assert.ok(card, 'a teach screen');
  const why = card.querySelector('.why');
  assert.ok(why);
  const kids = card.children.map((c) => c.className.split(' ')[0]);
  assert.ok(kids.indexOf('teach-text') < kids.indexOf('why'), `teach text before the why: ${kids}`);
  if (kids.includes('help')) assert.ok(kids.indexOf('why') < kids.indexOf('help'), `why before help: ${kids}`);
  const btn = why.querySelector('.why-btn');
  assert.equal(btn.textContent.trim(), 'Waarom werkt het zo?');
  assert.equal(btn.getAttribute('aria-expanded'), 'false');
  const panel = why.querySelector('.why-more');
  assert.equal(panel.hidden, true, 'closed by default');
  assert.ok(panel.textContent.includes(GOOD));
  assert.equal(root.querySelector('.gist-plain'), null, 'the gist is the bold lead again');
  assert.ok(!card.querySelector('.gist') || card.querySelector('.gist').className === 'gist');
});

test('the why fold is a real button: aria-expanded, aria-controls, a toggle', async () => {
  const root = document.createElement('div');
  renderLesson(setup(), params, root);
  await tick();
  await toTeach(root, 1); // part 1 has one block; Verder goes to the questions, so go through the part
  // finish part 1 quickly: play the quiz
  const all = [...mod.lessons[0].recall, ...mod.lessons[0].practice, ...mod.lessons[0].pre];
  for (let i = 0; i < 40 && !root.querySelector('.part-finish'); i++) {
    if (root.querySelector('.quiz-card')) { const q = all.find((x) => x.q === root.querySelector('.quiz-q').textContent); root.querySelectorAll('.opt').find((o) => o.textContent === q.answer).click(); }
    else if (root.querySelector('.quiz-review')) root.querySelector('.quiz-review .btn-primary').click();
    else primary(root).click();
    await tick();
  }
  root.querySelector('.part-next-btn').click();
  await tick();
  const card = root.querySelector('.teach-card');
  const btn = card.querySelector('.why-btn');
  assert.ok(btn, 'part 2 block 1 has a why fold');
  assert.equal(btn.tagName.toLowerCase(), 'button');
  assert.equal(btn.getAttribute('type'), 'button');
  assert.equal(btn.getAttribute('aria-expanded'), 'false');
    const panel = card.querySelectorAll('.why-more').find((e) => e.getAttribute('id') === btn.getAttribute('aria-controls'));
  assert.ok(panel, 'aria-controls points at the panel');
  assert.equal(panel.hidden, true);
  btn.click();
  assert.equal(btn.getAttribute('aria-expanded'), 'true');
  assert.equal(panel.hidden, false);
  assert.ok(panel.textContent.includes('Een lange tweede uitleg'));
  assert.equal(panel.querySelectorAll('p').length, 2, 'the whyMore is a second paragraph');
  btn.click();
  assert.equal(btn.getAttribute('aria-expanded'), 'false');
  assert.equal(panel.hidden, true);
});

test('no why element when the part has none, and none on the example screen', async () => {
  const plain = normaliseModule(sampleModule('nl'));
  const app = { ...setup(), openModule: () => Promise.resolve(plain), openModuleTerms: () => Promise.resolve(plain) };
  const root = document.createElement('div');
  renderLesson(app, params, root);
  await tick();
  await toTeach(root, 0);
  assert.equal(root.querySelector('.why'), null);
  assert.ok(root.querySelector('.gist'), 'without a why the gist stays as it was');
});

test('why ids are unique per part and block', () => {
  const l = mod.lessons[0];
  const ids = [];
  l.parts.forEach((p, i) => (p.why || []).forEach((_, k) => ids.push(`why-more-${p.id}-${k}`)));
  assert.equal(new Set(ids).size, ids.length);
});
