// Film cleanup (10 Dec): a module without an intro film opens with a short text
// introduction (what the module is about, its topics in order), then the app adds
// where to start. The text lives in src/content/courses/introtext.js and loads
// lazily like the level openers.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { MODULES, loadIntroTexts, isComing } from '../src/content/courses/index.js';
import { introTextOf } from '../src/core/course.js';
import { STRINGS } from '../src/i18n.js';

const TEXTS = await loadIntroTexts();
const norm = (s) => String(s).replace(/[’‘]/g, "'").toLowerCase();

test('introTextOf: the paragraphs of a module in a language, or an empty list', () => {
  const t = { 'pm.fx': { nl: ['a', ' b '], en: ['c'] } };
  assert.deepEqual(introTextOf(t, 'pm.fx', 'nl'), ['a', 'b']);
  assert.deepEqual(introTextOf(t, 'pm.fx', 'en'), ['c']);
  assert.deepEqual(introTextOf(t, 'pm.fx', 'de'), ['a', 'b'], 'any other language reads Dutch, like the openers');
  assert.deepEqual(introTextOf(t, 'pm.nope', 'nl'), []);
  assert.deepEqual(introTextOf(null, 'pm.fx', 'nl'), []);
  assert.deepEqual(introTextOf({ 'pm.fx': { nl: 'x' } }, 'pm.fx', 'nl'), []);
});

// A module still to come (Speaking pilot) never opens its screen, so it has no introduction.
const OPEN = MODULES.filter((m) => !isComing(m));

test('every module without an intro film has a text introduction in both languages', () => {
  for (const m of OPEN) {
    if (m.intro) continue;
    for (const lang of ['nl', 'en']) {
      const ps = introTextOf(TEXTS, m.id, lang);
      assert.ok(ps.length >= 2 && ps.length <= 3, `${m.id} ${lang}: two or three short paragraphs`);
      for (const p of ps) assert.ok(p.length >= 60 && p.length <= 520, `${m.id} ${lang}: paragraph of ${p.length} characters`);
    }
  }
});

test('the route paragraph names every topic, in the order of the path', () => {
  for (const m of OPEN) {
    if (m.intro) continue;
    for (const lang of ['nl', 'en']) {
      const route = norm(introTextOf(TEXTS, m.id, lang)[1]);
      let at = -1;
      for (const t of m.topics) {
        const i = route.indexOf(norm(t.title[lang]), at + 1);
        assert.ok(i > at, `${m.id} ${lang}: topic "${t.title[lang]}" missing or out of order in the route paragraph`);
        at = i;
      }
    }
  }
});

test('no text for a module that keeps its film or does not exist; no leftovers', () => {
  const ids = new Set(OPEN.map((m) => m.id));
  for (const id of Object.keys(TEXTS)) {
    assert.ok(ids.has(id), `${id}: not a module`);
    assert.ok(!MODULES.find((m) => m.id === id).intro, `${id}: keeps its film, so no text introduction`);
  }
});

test('the paragraphs carry no dashes as sentence glue', () => {
  for (const [id, byLang] of Object.entries(TEXTS)) {
    for (const lang of ['nl', 'en']) for (const p of byLang[lang]) {
      assert.ok(!/ - | – | — /.test(p), `${id} ${lang}: dash`);
    }
  }
});

test('the start line has words in both languages and names the topic', () => {
  for (const lang of ['nl', 'en']) {
    const line = STRINGS[lang].introStart('Takt');
    assert.match(line, /Takt/);
    assert.ok(STRINGS[lang].introStart('X') !== STRINGS[lang === 'nl' ? 'en' : 'nl'].introStart('X'));
  }
});

test('the kept intro films are exactly the ones that are shipped, and none is dropped without cleaning up', () => {
  const kept = MODULES.filter((m) => m.intro).map((m) => m.intro);
  assert.deepEqual(kept.sort(), ['eng.machining.intro', 'eng.moulding.intro']);
  const dir = 'src/content/courses/films';
  const pages = fs.readdirSync(dir).filter((f) => /\.intro\.html$/.test(f)).map((f) => f.slice(0, -5));
  assert.deepEqual(pages.sort(), kept, 'every other intro page is gone');
  const manifest = JSON.parse(fs.readFileSync(`${dir}/manifest.json`, 'utf8')).films;
  assert.deepEqual(Object.keys(manifest).filter((k) => /\.intro$/.test(k)).sort(), kept, 'manifest keeps only those intros');
  const sw = fs.readFileSync('sw.js', 'utf8');
  assert.equal((sw.match(/\.intro\.[a-z.]*'/g) || []).length, kept.length * 4, 'SHELL: page, poster and two VTTs per kept intro, plus nothing else');
});
