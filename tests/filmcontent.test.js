// Films against the lessons they serve. Every shipped film page embeds its data
// as JSON; these tests re-run the build's term, number, coverage and language
// checks on that JSON against the current lesson text. A lesson edit that
// removes a number or renames a term fails here until the film is rebuilt.
// A module intro film (v17, data.module) is held to its module instead: the
// module's title, blurb, topic titles and lesson texts, and its map (every
// topic named and shown); a renamed or added topic fails here too.
// A field film (v17, data.field) is held to its field: the field's and its
// modules' text, and its road (every module a station, named in a caption of its
// own scene, in the order of the road); a renamed module, a module moved to
// another field or a module missing from the captions fails here too.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { MODULES, FIELDS, loadModule, placeOf } from '../src/content/courses/index.js';
import { validateModule, filmOwnProblems } from '../src/content/courses/validate.js';
import { filmPageProblems, filmExistProblems, orphanProblems } from '../films/_kit/filmsplit.mjs';
import { readFilmData, checkFilm, checkPointsGate, checkPageSize, BYTES_BEFORE, lessonTextOf, moduleTextOf, fieldTextOf, MAX_BYTES, TILE_UNITS } from '../films/_kit/assert.mjs';

const DIR = 'src/content/courses/films';
// Films whose terms all carry the same name in both languages (pm.agile.scrum:
// the Scrum Guide's names), so no Dutch term can leak into their English; the
// Dutch-in-English probes skip only these, and fail for any other film that
// would have no term to probe with.
const SAME_NAMED = new Set(['pm.agile.scrum']);
const RENDER_PENDING = JSON.parse(fs.readFileSync('tests/fixtures/render-pending.json', 'utf8')).films;
const MANIFEST = JSON.parse(fs.readFileSync(`${DIR}/manifest.json`, 'utf8'));
const films = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter((f) => f.endsWith('.html')).map((f) => f.slice(0, -5)) : [];

const q = (n) => ({ q: `Question ${n}?`, options: ['a', 'b', 'c', 'd'], answer: 'b', why: 'Because b.' });
const lesson = (id, extra = {}) => ({
  id, title: 'A title', pre: [q(0)], teach: ['Block one.', 'Block two.', 'Block three.'],
  example: { kind: 'worked', text: 'A worked example.' }, said: 'What engineers say.', recall: [q(1), q(2), q(3)],
  situation: { scene: 'A scene.', ask: 'Ask?', model: 'A model answer.', rubric: ['one', 'two', 'three'] },
  sayIt: 'Explain it.', terms: [{ term: 'Takt', def: 'Pace.' }, { term: 'WIP', def: 'Work.' }], ...extra,
});
const meta = { id: 'eng.fx', subject: 'eng', track: 'basics', level: 1, lessons: ['eng.fx.a', 'eng.fx.b'], questions: { 'eng.fx.a': 3, 'eng.fx.b': 3 } };
const nl = { lessons: [lesson('eng.fx.a'), lesson('eng.fx.b')] };

test('validateModule: a film is an id with an optional start scene #1–#9', () => {
  for (const film of ['eng.machining.turning', 'eng.machining.turning#3', 'eng.fx.x1#9']) {
    assert.deepEqual(validateModule({ lessons: [lesson('eng.fx.a', { film }), lesson('eng.fx.b')] }, nl, meta), [], film);
  }
  for (const film of ['../evil', 'eng.x#0', 'eng.x#10', 'Eng.x', 'eng', 7, 'eng.x#']) {
    assert.match(validateModule({ lessons: [lesson('eng.fx.a', { film }), lesson('eng.fx.b')] }, nl, meta).join('\n'), /film/, String(film));
  }
});

// A lesson with every occurrence of a number's text removed, also where a
// recall gives its answer as a number (lessonTextOf reads it as text).
function withoutNumber(l, value) {
  const strip = (s) => (typeof s === 'string' ? s.split(value).join('#') : s);
  const asText = (v) => (typeof v === 'number' && String(v).includes(value) ? String(v) : v);
  return JSON.parse(JSON.stringify(l), (k, v) => strip(asText(v)));
}

test('withoutNumber also removes a recall answer given as a number', () => {
  const l = lesson('eng.fx.a', { teach: ['Three, two and one: 3 + 2 + 1 = 6.'], recall: [{ q: 'How many?', number: 6, tolerance: 0.5, unit: '', why: 'Six.' }] });
  assert.ok(lessonTextOf(l).includes('6'));
  assert.ok(!lessonTextOf(withoutNumber(l, '6')).includes('6'));
});

// What a film is checked with: its lessons, and for an intro film its module's
// index entry and the page's stage (the drawing and scripts where a card's words
// stand, without the film data, whose captions and topic titles would always match).
const stageOf = (html) => html.replace(/<script type="application\/json" id="film-data">[\s\S]*?<\/script>/, '');
const fieldOfFilm = (id) => FIELDS.find((x) => x.id === id);
const ctxOf = (data, html, lessons, wiredBy = data.module || data.field ? [] : data.lessons) => ({
  lessons, levelOf: (lid) => (placeOf(lid) || {}).level || 1, wiredBy,
  ...(data.module ? { module: MODULES.find((m) => m.id === data.module), stageText: stageOf(html) } : {}),
  ...(data.field ? { field: fieldOfFilm(data.field), modules: MODULES, stageText: stageOf(html) } : {}),
  // Task 17: a lesson film's checkScope names stage functions, measured in the page's stage script
  ...(data.checkScope ? { stageText: stageOf(html) } : {}),
});

// All lessons, both languages, by id.
async function allLessons() {
  const out = { nl: new Map(), en: new Map() };
  for (const m of MODULES) {
    for (const lang of ['nl', 'en']) for (const l of (await loadModule(m.subject, m.id, lang)).lessons) out[lang].set(l.id, l);
  }
  return out;
}

test('every film a lesson wires exists, is in the shell, and lists that lesson', async () => {
  const lessons = await allLessons();
  const sw = fs.readFileSync('sw.js', 'utf8');
  for (const lang of ['nl', 'en']) {
    for (const l of lessons[lang].values()) {
      if (!l.film) continue;
      const id = l.film.split('#')[0];
      assert.ok(readFilmData(fs.readFileSync(`${DIR}/${id}.html`, 'utf8')).lessons.includes(l.id), `${id} does not list ${l.id}`);
      assert.equal(l.film, lessons[lang === 'nl' ? 'en' : 'nl'].get(l.id).film, `${l.id}: film differs between nl and en`);
    }
  }
  // every film anything wires (lessons, module intros, fields): page, shell entries, video or a render-pending entry
  const wired = new Set([...lessons.nl.values()].filter((l) => l.film).map((l) => l.film.split('#')[0]));
  for (const m of MODULES) if (m.intro) wired.add(m.intro);
  for (const f of FIELDS) if (f.film) wired.add(f.film);
  const errs = filmExistProblems([...wired].sort(), { dir: DIR, sw, manifest: MANIFEST, pending: RENDER_PENDING, exists: fs.existsSync });
  assert.deepEqual(errs, [], errs.join('\n'));
  const shellFiles = [...sw.matchAll(/'src\/content\/courses\/films\/([^']+)'/g)].map((m) => m[1]);
  const orphans = orphanProblems(films, Object.keys(MANIFEST.films), wired, [...fs.readdirSync(DIR), ...shellFiles]);
  assert.deepEqual(orphans, [], orphans.join('\n'));
});

// Film split (design 2026-12-11-film-split-design.md, section 4): one film = one lesson, with ratchet lists that only
// shrink (tests/fixtures/film-split-pending.json, tests/fixtures/render-pending.json). Each list is sorted, has no
// duplicates and names only what still breaks the rule; a split lesson or film must leave its list in the same commit.
const SPLIT = JSON.parse(fs.readFileSync('tests/fixtures/film-split-pending.json', 'utf8'));
const pagesOf = () => new Map(films.map((id) => [id, readFilmData(fs.readFileSync(`${DIR}/${id}.html`, 'utf8'))]));
const none = { lessons: [], startScenes: [], films: [], staleLessons: [] };

test('own film rule: a lesson shows the film of its own id, unless it has filmShared with a reason; the ratchet only shrinks', () => {
  const l = (id, extra = {}) => ({ id, ...extra });
  const has = (errs, re) => assert.match(errs.join('\n'), re);
  assert.deepEqual(filmOwnProblems([l('eng.a.b', { film: 'eng.a.b' }), l('eng.a.c'), l('eng.a.d', { film: 'eng.a.b', filmShared: 'one scene each' })], none), []);
  has(filmOwnProblems([l('eng.a.c', { film: 'eng.a.b' })], none), /eng\.a\.c: shows eng\.a\.b/);              // a new borrower
  assert.deepEqual(filmOwnProblems([l('eng.a.c', { film: 'eng.a.b' })], { ...none, lessons: ['eng.a.c'] }), []);   // an old one is exempt
  has(filmOwnProblems([l('eng.a.b', { film: 'eng.a.b' })], { ...none, lessons: ['eng.a.b'] }), /remove eng\.a\.b from tests\/fixtures\/film-split-pending\.json lessons/); // stale
  has(filmOwnProblems([l('eng.a.b')], { ...none, lessons: ['eng.a.b'] }), /remove eng\.a\.b from .* lessons/);   // listed but has no film
  has(filmOwnProblems([l('eng.a.b', { filmShared: 'why' })], none), /filmShared without a film/);
  has(filmOwnProblems([l('eng.a.b', { film: 'eng.a.b', filmShared: 'why' })], none), /shows its own film/);
  for (const bad of ['', '  ', true, 7]) has(filmOwnProblems([l('eng.a.c', { film: 'eng.a.b', filmShared: bad })], none), /filmShared must be a non-empty reason/);
});

test('start scene rule: #n on a lesson film needs filmShared; the ratchet only shrinks', () => {
  const has = (errs, re) => assert.match(errs.join('\n'), re);
  has(filmOwnProblems([{ id: 'eng.a.b', film: 'eng.a.b#3' }], none), /eng\.a\.b: film eng\.a\.b#3 starts at a scene/);
  assert.deepEqual(filmOwnProblems([{ id: 'eng.a.b', film: 'eng.a.b#3' }], { ...none, startScenes: ['eng.a.b#3'] }), []);
  assert.deepEqual(filmOwnProblems([{ id: 'eng.a.c', film: 'eng.a.b#3', filmShared: 'why' }], none), []);
  has(filmOwnProblems([{ id: 'eng.a.b', film: 'eng.a.b' }], { ...none, startScenes: ['eng.a.b#3'] }), /remove eng\.a\.b#3 from .* startScenes/);
});

test('one film = one lesson: a page serves exactly its own lesson, unless every lesson that wires it has filmShared; the ratchet only shrinks', () => {
  const page = (...lessons) => new Map([['eng.a.b', { lessons }]]);
  const shared = (...ids) => ids.map((id) => ({ id, film: 'eng.a.b', filmShared: 'why' }));
  const has = (errs, re) => assert.match(errs.join('\n'), re);
  assert.deepEqual(filmPageProblems(page('eng.a.b'), [{ id: 'eng.a.b', film: 'eng.a.b' }], none), []);
  has(filmPageProblems(page('eng.a.b', 'eng.a.c'), [{ id: 'eng.a.b', film: 'eng.a.b' }], none), /eng\.a\.b: the page serves eng\.a\.b, eng\.a\.c/);
  const both = [{ id: 'eng.a.b', film: 'eng.a.b' }, { id: 'eng.a.c', film: 'eng.a.b' }];
  assert.deepEqual(filmPageProblems(page('eng.a.b', 'eng.a.c'), both, { ...none, films: ['eng.a.b'] }), []);
  assert.deepEqual(filmPageProblems(page('eng.a.c', 'eng.a.d'), shared('eng.a.c', 'eng.a.d'), none), []);
  has(filmPageProblems(page('eng.a.c', 'eng.a.d'), [...shared('eng.a.c'), { id: 'eng.a.d', film: 'eng.a.b' }], none), /serves/);
  has(filmPageProblems(page('eng.a.b'), [{ id: 'eng.a.b', film: 'eng.a.b' }], { ...none, films: ['eng.a.b'] }), /remove eng\.a\.b from .* films/);
  has(filmPageProblems(new Map(), [], { ...none, films: ['eng.a.b'] }), /remove eng\.a\.b from .* films/);
  // a lesson the page lists that does not show it: also while the page is on the ratchet
  const stale = filmPageProblems(page('eng.a.b', 'eng.a.c'), [{ id: 'eng.a.b', film: 'eng.a.b' }, { id: 'eng.a.c', film: 'eng.a.x' }], { ...none, films: ['eng.a.b'] });
  assert.deepEqual(filmPageProblems(page('eng.a.b', 'eng.a.c'), [{ id: 'eng.a.b', film: 'eng.a.b' }, { id: 'eng.a.c', film: 'eng.a.x' }], { ...none, films: ['eng.a.b'], staleLessons: ['eng.a.b'] }), []);
  has(filmPageProblems(page('eng.a.b'), [{ id: 'eng.a.b', film: 'eng.a.b' }], { ...none, staleLessons: ['eng.a.b'] }), /remove eng\.a\.b from .* staleLessons/);
  has(stale, /eng\.a\.b: lists eng\.a\.c, which does not show it; remove eng\.a\.c from the page's lessons \(rebuild\)/);
  has(filmPageProblems(page('eng.a.b', 'eng.a.q'), [{ id: 'eng.a.b', film: 'eng.a.b#2' }], { ...none, films: ['eng.a.b'] }), /lists eng\.a\.q/);
  // intro and field films are held to their module and field, not to this rule
  assert.deepEqual(filmPageProblems(new Map([['eng.a.intro', { module: 'eng.a', lessons: ['eng.a.b', 'eng.a.c'] }]]), [], none), []);
});

// Lower these numbers when entries leave the lists (as READING_ENTRIES); a list may never grow. render-pending may.
const SPLIT_MAX = { lessons: 51, films: 23, startScenes: 2, staleLessons: 3 };
test('film split ratchets: sorted, no duplicates, never longer than the pinned maximum, and exactly today\'s breaches', async () => {
  const lessons = await allLessons();
  const nlLessons = [...lessons.nl.values()];
  for (const key of Object.keys(SPLIT_MAX)) assert.deepEqual(SPLIT[key], [...new Set(SPLIT[key])].sort(), `film-split-pending.json ${key} is sorted and has no duplicates`);
  for (const key of Object.keys(SPLIT_MAX)) assert.ok(SPLIT[key].length <= SPLIT_MAX[key], `film-split-pending.json ${key} has ${SPLIT[key].length} entries, over ${SPLIT_MAX[key]}; the lists only shrink (lower SPLIT_MAX when entries leave)`);
  assert.deepEqual(RENDER_PENDING, [...new Set(RENDER_PENDING)].sort(), 'render-pending.json is sorted and has no duplicates');
  for (const l of nlLessons) assert.equal(l.filmShared, lessons.en.get(l.id).filmShared, `${l.id}: filmShared differs between nl and en`);
  const errs = [...filmOwnProblems(nlLessons, SPLIT), ...filmPageProblems(pagesOf(), nlLessons, SPLIT)];
  assert.deepEqual(errs, [], errs.join('\n'));
  console.log(`# film split: ${SPLIT.lessons.length} borrowing lessons, ${SPLIT.films.length} multi-lesson pages, ${SPLIT.startScenes.length} start scenes left`);
});

test('every referenced film exists with its page, shell entries and video, or is in render-pending.json exactly while it has no video', () => {
  const args = { dir: DIR, sw: 'S', manifest: { films: {} }, pending: [], exists: () => true };
  const has = (errs, re) => assert.match(errs.join('\n'), re);
  const sw = (...f) => f.map((x) => `'${x}'`).join(',');
  const vid = { dur: 60, vtt: 'x.nl.vtt' };
  const manifest = { films: { 'eng.a.b': { poster: `${DIR}/eng.a.b.jpg`, nl: { ...vid, vtt: `${DIR}/eng.a.b.nl.vtt` }, en: { ...vid, vtt: `${DIR}/eng.a.b.en.vtt` } } } };
  const full = sw(`${DIR}/eng.a.b.html`, `${DIR}/eng.a.b.jpg`, `${DIR}/eng.a.b.nl.vtt`, `${DIR}/eng.a.b.en.vtt`);
  assert.deepEqual(filmExistProblems(['eng.a.b'], { ...args, sw: full, manifest }), []);
  has(filmExistProblems(['eng.a.b'], { ...args, sw: full, manifest, exists: () => false }), /eng\.a\.b\.html missing/);
  has(filmExistProblems(['eng.a.b'], { ...args, sw: sw(`${DIR}/eng.a.b.html`), manifest }), /eng\.a\.b\.jpg missing from sw\.js/);
  has(filmExistProblems(['eng.a.b'], { ...args, sw: full.replace(`'${DIR}/eng.a.b.en.vtt'`, ''), manifest }), /en\.vtt missing from sw\.js/);
  has(filmExistProblems(['eng.a.b'], { ...args, sw: full, manifest: { films: { 'eng.a.b': { ...manifest.films['eng.a.b'], en: undefined } } } }), /no en video/);
  has(filmExistProblems(['eng.a.b'], { ...args, sw: full, manifest, pending: ['eng.a.b'] }), /has a video: remove it from tests\/fixtures\/render-pending\.json/);
  has(filmExistProblems(['eng.a.b'], { ...args, sw: sw(`${DIR}/eng.a.b.html`) }), /has no video and is not in tests\/fixtures\/render-pending\.json/);
  assert.deepEqual(filmExistProblems(['eng.a.b'], { ...args, sw: sw(`${DIR}/eng.a.b.html`), pending: ['eng.a.b'] }), []);
  has(filmExistProblems([], { ...args, pending: ['eng.a.b'] }), /remove eng\.a\.b from tests\/fixtures\/render-pending\.json: no lesson, module or field wires it/);
});

test('no orphans: every film page and manifest entry is wired by a lesson, a module intro or a field', () => {
  assert.deepEqual(orphanProblems(['a', 'b'], ['a'], new Set(['a', 'b'])), []);
  assert.match(orphanProblems(['a', 'b'], ['a', 'c'], new Set(['a'])).join('\n'), /page b is wired by no lesson[\s\S]*manifest entry c is wired by no lesson/);
  // a caption or poster file whose film has no manifest entry
  assert.deepEqual(orphanProblems([], ['a'], new Set(['a']), ['a.nl.vtt', 'a.en.vtt', 'a.jpg', 'a.html', 'manifest.json']), []);
  assert.match(orphanProblems([], ['a'], new Set(['a']), ['z.nl.vtt', 'z.en.vtt', 'z.jpg']).join('\n'), /z\.nl\.vtt has no manifest entry[\s\S]*z\.jpg has no manifest entry/);
});

test('Task 17 gate: a film id that is not already pending cannot join points-pending.json', () => {
  const pages = new Map([['eng.new.own', { id: 'eng.new.own', lessons: ['eng.new.own'] }]]);
  assert.match(checkPointsGate(pages, ['eng.new.own'], ['eng.old.film']).join('\n'), /eng\.new\.own is not one of the lesson films of the Task 17 inventory/);
});

test('every shipped film: its terms, numbers, coverage, language and length still match the lessons', async () => {
  assert.ok(films.length >= 1, 'no films shipped');
  const lessons = await allLessons();
  for (const id of films) {
    const html = fs.readFileSync(`${DIR}/${id}.html`, 'utf8');
    const data = readFilmData(html);
    assert.equal(data.id, id);
    const wiredBy = [...lessons.nl.values()].filter((l) => l.film && l.film.split('#')[0] === id).map((l) => l.id);
    if (data.module) assert.equal((MODULES.find((m) => m.id === data.module) || {}).intro, id, `${id}: module ${data.module} does not name it as its intro`);
    if (data.field) assert.equal((FIELDS.find((f) => f.id === data.field) || {}).film, id, `${id}: field ${data.field} does not name it as its film`);
    const errs = checkFilm(data, ctxOf(data, html, lessons, wiredBy));
    assert.deepEqual(errs, [], `${id}:\n${errs.join('\n')}`);
    assert.ok(Buffer.byteLength(html) <= MAX_BYTES, `${id}: ${Buffer.byteLength(html)} bytes, over the cap`);
    // Task 17: a page with points stays under the 300 KB target (an extended film near or over it: its size before plus 25 KB)
    assert.deepEqual(checkPageSize(data, Buffer.byteLength(html)), [], id);
  }
});

// Task 17 (plan docs/superpowers/plans/2026-11-15-task17-complete-films.md, section 3): every lesson point
// of a lesson wired to a film is claimed by a beat of the film, or left to reading as a pointer or a word
// for word duplicate. checkFilm runs checkPoints on every page with points (above). The rollout gate: a
// lesson film without points must be in tests/fixtures/points-pending.json; the list only shrinks (a film
// whose page has points leaves it, a retired id leaves it, no film outside the Task 17 inventory joins it).
// When it is empty, the file and this gate go.
const PENDING = JSON.parse(fs.readFileSync('tests/fixtures/points-pending.json', 'utf8'));
const INVENTORY_FILMS = JSON.parse(fs.readFileSync('docs/superpowers/reviews/2026-11-15-task17-films.json', 'utf8')).films;
const INVENTORY = INVENTORY_FILMS.map((f) => f.film);
test('Task 17 page size: the 25 KB growth allowance is only for films that are extended or only claimed, never a split one', () => {
  const action = new Map(INVENTORY_FILMS.map((f) => [f.film, f.action]));
  for (const id of Object.keys(BYTES_BEFORE)) assert.ok(['extend', 'extend+room', 'none'].includes(action.get(id)), `${id}: ${action.get(id) || 'not in the inventory'}`);
});
test('Task 17 gate: every lesson film claims its lesson points or is still pending, and the pending list only shrinks', () => {
  const pages = new Map(films.map((id) => [id, readFilmData(fs.readFileSync(`${DIR}/${id}.html`, 'utf8'))]));
  const errs = checkPointsGate(pages, PENDING.films, INVENTORY);
  assert.deepEqual(errs, [], errs.join('\n'));
  assert.deepEqual(PENDING.films, [...PENDING.films].sort(), 'points-pending.json is sorted');
  const done = [...pages].filter(([, d]) => d.points !== undefined).length;
  console.log(`# Task 17: ${done} lesson films claim their points, ${PENDING.films.length} pending`);
});

// The allowlist (D4: pointers and word for word duplicates only) is pinned, so every entry is a visible diff.
const READING_ENTRIES = 0; // eng.moulding.partcost (its pointer entry) left with the film on 6 Dec
test('Task 17: the number of lesson points left to reading is pinned', () => {
  const n = films.reduce((a, id) => a + (readFilmData(fs.readFileSync(`${DIR}/${id}.html`, 'utf8')).reading || []).length, 0);
  console.log(`# Task 17: ${n} lesson points left to reading (pointers and duplicates)`);
  assert.equal(n, READING_ENTRIES, `${n} reading entries; update READING_ENTRIES in this test with the film that adds or drops them`);
});

// v16: every sentence lights the part it explains. The reference film opts in
// with strictFocus; any film that does must pass the focus check on its page.
test('films with strictFocus: every beat has a focus (or null) that names a part of its drawing', async () => {
  const { checkFocus, cueKeysOf } = await import('../films/_kit/assert.mjs');
  const strict = films.map((id) => [id, fs.readFileSync(`${DIR}/${id}.html`, 'utf8')]).filter(([, html]) => readFilmData(html).strictFocus);
  assert.ok(strict.some(([id]) => id === 'eng.switchgear.protection'), 'the reference film eng.switchgear.protection is strict');
  for (const [id, html] of strict) {
    const data = readFilmData(html);
    const r = checkFocus(data, cueKeysOf(html));
    assert.deepEqual(r.errors, [], `${id}:\n${r.errors.join('\n')}`);
    for (const s of data.scenes) s.beats.forEach((b, i) => assert.ok('focus' in b, `${id} ${s.id} beat ${i + 1}`));
    // most sentences point at something; an overview is the exception
    const all = data.scenes.flatMap((s) => s.beats);
    assert.ok(all.filter((b) => b.focus === null).length <= all.length / 4, `${id}: too many overview beats`);
  }
});

test('the sync check catches a renamed term, a removed number and a Dutch word in English', async () => {
  const lessons = await allLessons();
  for (const id of films) {
    const html = fs.readFileSync(`${DIR}/${id}.html`, 'utf8');
    const data = readFilmData(html);
    const ctx = ctxOf(data, html, lessons);
    // a lesson whose first term was renamed
    const t = data.scenes.flatMap((s) => s.terms)[0];
    const renamed = { nl: new Map(lessons.nl), en: lessons.en };
    const l = lessons.nl.get(t.lesson);
    renamed.nl.set(t.lesson, { ...l, terms: l.terms.map((x, i) => (i === t.index ? { ...x, term: `${x.term}x` } : x)) });
    assert.match(checkFilm(data, { ...ctx, lessons: renamed }).join('\n'), /is no longer term \d+ of/);
    // a lesson that no longer has the number (an intro film: none of its module's text has it)
    const n = data.numbers[0];
    // a film without a number (the people field film) has none to remove
    if (n) {
      const gone = { nl: new Map(lessons.nl), en: lessons.en };
      if (data.field) {
        const mods = ctx.field.modules.map((mid) => withoutNumber(MODULES.find((m) => m.id === mid), n.value));
        for (const m of mods) for (const lid of m.lessons) gone.nl.set(lid, withoutNumber(lessons.nl.get(lid), n.value));
        const fld = withoutNumber(ctx.field, n.value);
        assert.ok(!fieldTextOf(fld, mods, gone, 'nl').includes(n.value));
        const others = MODULES.filter((m) => !fld.modules.includes(m.id));
        assert.ok(checkFilm(data, { ...ctx, field: fld, modules: [...others, ...mods], lessons: gone }).some((e) => e.endsWith(`no longer in the text of field ${fld.id}`)), `${id}: removed number ${n.value} not reported`);
      } else if (data.module) {
        for (const lid of ctx.module.lessons) gone.nl.set(lid, withoutNumber(lessons.nl.get(lid), n.value));
        const mod = withoutNumber(ctx.module, n.value);
        assert.ok(!moduleTextOf(mod, gone, 'nl').includes(n.value));
        assert.ok(checkFilm(data, { ...ctx, module: mod, lessons: gone }).some((e) => e.endsWith(`no longer in the text of module ${mod.id}`)), `${id}: removed number ${n.value} not reported`);
      } else {
        const ln = lessons.nl.get(n.lesson);
        gone.nl.set(n.lesson, withoutNumber(ln, n.value));
        assert.ok(!lessonTextOf(gone.nl.get(n.lesson)).includes(n.value));
        assert.ok(checkFilm(data, { ...ctx, lessons: gone }).some((e) => e.endsWith(`no longer in ${n.lesson}`)), `${id}: removed number ${n.value} not reported`);
      }
    }
    // a Dutch term in the English caption (a film whose terms all carry the
    // same name in both languages, as pm.agile.scrum's Scrum Guide names, has none)
    const dutch = data.scenes.flatMap((s) => s.terms).find((x) => x.nl.toLowerCase() !== x.en.toLowerCase());
    assert.ok(Boolean(dutch) !== SAME_NAMED.has(id), `${id}: ${dutch ? 'has a Dutch-named term but is listed in SAME_NAMED' : 'has no Dutch-named term to probe with'}`);
    if (dutch) {
      const bad = JSON.parse(JSON.stringify(data));
      bad.scenes[0].beats[0].text.en += ` ${dutch.nl}`;
      assert.match(checkFilm(bad, ctx).join('\n'), /Dutch term ".*" in the English caption/);
    }
    // a caption that would run past 3 lines in the lesson's film frame
    const long = JSON.parse(JSON.stringify(data));
    const beat = long.scenes[0].beats[0];
    const pad = ' en nog wat meer woorden'.repeat(6);
    beat.seg.nl = [...beat.seg.nl, pad];
    beat.text.nl += pad;
    assert.match(checkFilm(long, ctx).join('\n'), /nl caption has \d+ characters \(max \d+\)/);
  }
});

// v14b: the narration script is held to the lessons like the captions
test('every narrated film: each beat has a script in both languages, and the sync check catches drift in it', async () => {
  const lessons = await allLessons();
  const narrated = films.map((id) => readFilmData(fs.readFileSync(`${DIR}/${id}.html`, 'utf8'))).filter((d) => d.scenes.some((s) => s.beats.some((b) => b.say)));
  assert.ok(narrated.length >= 1, 'no narrated film');
  for (const data of narrated) {
    const ctx = ctxOf(data, fs.readFileSync(`${DIR}/${data.id}.html`, 'utf8'), lessons);
    for (const s of data.scenes) for (const b of s.beats) for (const lang of ['nl', 'en']) assert.ok(b.say[lang].length && b.voice[lang].trim(), `${data.id} ${s.id}: ${lang} narration`);
    // a beat without a script
    const gap = JSON.parse(JSON.stringify(data));
    delete gap.scenes[0].beats[0].say;
    assert.match(checkFilm(gap, ctx).join('\n'), /narration: 1 beats have no script/);
    // a Dutch term in the English narration (none in a film whose terms are named alike in both languages)
    const dutch = data.scenes.flatMap((s) => s.terms).find((x) => x.nl.toLowerCase() !== x.en.toLowerCase());
    assert.ok(Boolean(dutch) !== SAME_NAMED.has(data.id), `${data.id}: ${dutch ? 'has a Dutch-named term but is listed in SAME_NAMED' : 'has no Dutch-named term to probe with'}`);
    if (dutch) {
      const bad = JSON.parse(JSON.stringify(data));
      bad.scenes[0].beats[0].say.en.push(` ${dutch.nl}`);
      assert.match(checkFilm(bad, ctx).join('\n'), /Dutch term ".*" in the English narration/);
    }
    // a narration term whose lesson term was renamed
    const piece = data.scenes.flatMap((s) => s.beats.flatMap((b) => b.say.nl)).find((p) => typeof p !== 'string');
    const [lid, ix] = piece.k.split('#');
    const renamed = { nl: new Map(lessons.nl), en: lessons.en };
    const ln = lessons.nl.get(lid);
    renamed.nl.set(lid, { ...ln, terms: ln.terms.map((x, i) => (i === Number(ix) ? { ...x, term: `Zzz${x.term}` } : x)) });
    assert.match(checkFilm(data, { ...ctx, lessons: renamed }).join('\n'), /narration term ".*" no longer reads as/);
    // the English narration never carries a gloss; the Dutch one glosses a term once
    const gloss = JSON.parse(JSON.stringify(data));
    gloss.scenes[0].beats[0].say.en.push({ t: 'x', k: piece.k, en: 'y' });
    assert.match(checkFilm(gloss, ctx).join('\n'), /English narration carries a gloss/);
    // far too short a script
    const short = JSON.parse(JSON.stringify(data));
    for (const s of short.scenes) for (const b of s.beats) b.voice = { nl: 'Kort.', en: 'Short.' };
    assert.match(checkFilm(short, ctx).join('\n'), /narration nl would take about \d+ s/);
  }
});

// v17: a module intro film is held to its module's map. Every module that names
// an intro ships it (tests/intro.test.js); here each shipped intro page is
// rechecked, and every topic is mutated in turn: a topic renamed or added in the
// index, a title that the captions of its own scene do not carry, a scene with
// one beat, a scene that lights no part of it, fails until the film is rebuilt.
// The narration guard and the drawn labels are rechecked on the page too.
const esc = (v) => v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const clone = (x) => JSON.parse(JSON.stringify(x));
test('every shipped intro film: each topic of its module is still on its map, named, explained and shown', async () => {
  const lessons = await allLessons();
  const intros = films.map((id) => [id, fs.readFileSync(`${DIR}/${id}.html`, 'utf8')]).filter(([, html]) => readFilmData(html).module);
  assert.ok(intros.length >= 1, 'no intro film shipped');
  for (const [id, html] of intros) {
    const data = readFilmData(html);
    assert.equal(id, `${data.module}.intro`, `${id}: an intro film is named <module>.intro`);
    const ctx = ctxOf(data, html, lessons);
    assert.ok(ctx.module, `${id}: module ${data.module} is not in the index`);
    assert.deepEqual(data.lessons, ctx.module.lessons, `${id}: serves all of ${data.module}'s lessons`);
    assert.deepEqual(data.topics.map((t) => t.id), ctx.module.topics.map((t) => t.id), `${id}: one map entry per topic`);
    assert.deepEqual(checkFilm(data, ctx), [], `${id}: the shipped page passes its own checks`);
    // a topic added to the module
    const grown = clone(ctx.module);
    grown.topics.push({ id: 'zz', title: { nl: 'Zz', en: 'Zz' }, levels: [] });
    assert.match(checkFilm(data, { ...ctx, module: grown }).join('\n'), /topic zz of .* is not on the film's map/);
    // every topic in turn, not only the first
    for (const [ti, t] of ctx.module.topics.entries()) {
      const at = `${id}: topic ${t.id}`;
      const ft = data.topics.find((x) => x.id === t.id);
      // renamed in the index
      const renamed = clone(ctx.module);
      renamed.topics[ti].title.en += ' x';
      assert.match(checkFilm(data, { ...ctx, module: renamed }).join('\n'), new RegExp(`topic ${t.id}: title ".*" \\(en\\) is now ".* x"`), at);
      // its title in no caption of its own scene (the other scenes, and any card, keep it)
      for (const lang of ['nl', 'en']) {
        const mute = clone(data);
        const sc = mute.scenes.find((s) => s.id === ft.scene);
        for (const b of sc.beats) { b.text[lang] = b.text[lang].replace(new RegExp(esc(t.title[lang]), 'gi'), '…'); b.seg[lang] = [b.text[lang]]; }
        assert.match(checkFilm(mute, ctx).join('\n'), new RegExp(`topic ${t.id}: ".*" \\(${lang}\\) is in no caption of its scene ${ft.scene}`), `${at} (${lang})`);
      }
      // its scene explains it in one beat only
      const thin = clone(data);
      thin.scenes.find((s) => s.id === ft.scene).beats.length = 1;
      assert.match(checkFilm(thin, ctx).join('\n'), new RegExp(`topic ${t.id}: scene ${ft.scene} has 1 beat, needs at least 2`), at);
      // its scene lights no part of it
      const dark = clone(data);
      for (const b of dark.scenes.find((s) => s.id === ft.scene).beats) { b.cues = (b.cues || []).filter((c) => c !== ft.cue); if (b.focus) b.focus = b.focus.filter((c) => c !== ft.cue); }
      assert.match(checkFilm(dark, ctx).join('\n'), /no beat of scene .* lights its part/, at);
    }
    // the narration guard on the shipped page: a colon, a symbol, a third comma, a misread word
    for (const [bad, what] of [['Zo: dit.', /symbol the voice reads aloud, or a colon/], ['Dat is 5 + 3.', /symbol the voice reads aloud/], ['Een, twee, drie, vier.', /more than two commas/], ['Het deliverable komt.', /Dutch voice misreads/]]) {
      const loud = clone(data);
      loud.scenes[0].beats[0].say.nl = [bad];
      assert.match(checkFilm(loud, ctx).join('\n'), what, bad);
    }
    // a drawn label too long for the panel; a topic title that does not wrap into a tile
    assert.match(checkFilm(data, { ...ctx, stageText: `${ctx.stageText}\ntr('Een veel te lange tekst voor het paneel', 'Short')` }).join('\n'), /units wide, the panel is 284/);
    // held to the width the page declares (tileUnits, pm.intake.intro) or the default, never to any width: the
    // mutated word (306 units) is wider than any width the kit allows (at most 272), and a title of fifteen words
    // wraps past three lines in any of them
    const tile = data.tileUnits ?? TILE_UNITS;
    const wide = clone(data);
    wide.topics[0].title.nl = 'Onderhandelingstechnieken';
    assert.match(checkFilm(wide, ctx).join('\n'), new RegExp(`has a word of \\d+ units, a tile is ${tile}\\b`), data.id);
    const tall = clone(data);
    tall.topics[0].title.en = 'one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen';
    assert.match(checkFilm(tall, ctx).join('\n'), new RegExp(`wraps to \\d+ lines in a tile of ${tile} units`), data.id);
  }
});

// v17: a field film is held to its field's road. Every field that names a film
// ships it, precached; each shipped field page is rechecked against the current
// FIELDS and module text, and every module of its field is mutated in turn: a
// module renamed in the index, moved to another field, or missing from the
// captions of its own scene, fails until the film is rebuilt.
test('every field film in the index is built and in the SHELL', () => {
  const sw = fs.readFileSync('sw.js', 'utf8');
  const named = FIELDS.filter((f) => f.film);
  assert.ok(named.some((f) => f.id === 'pm.field.lifecycle'), 'pm.field.lifecycle names its film');
  for (const f of named) {
    const file = `${DIR}/${f.film}.html`;
    assert.ok(fs.existsSync(file), `${f.id}: ${file} is built`);
    assert.ok(sw.includes(`'${file}'`), `${f.id}: ${file} is in the SHELL`);
    assert.equal(readFilmData(fs.readFileSync(file, 'utf8')).field, f.id, `${file} is the film of ${f.id}`);
  }
});

const word = (title) => new RegExp(`(?<![\\p{L}\\d])${esc(title)}(?![\\p{L}\\d])`, 'giu');
test('every shipped field film: each module of its field is still a station, named, explained, in order, and it ends on the map', async () => {
  const lessons = await allLessons();
  const fieldFilms = films.map((id) => [id, fs.readFileSync(`${DIR}/${id}.html`, 'utf8')]).filter(([, html]) => readFilmData(html).field);
  assert.ok(fieldFilms.length >= 1, 'no field film shipped');
  for (const [id, html] of fieldFilms) {
    const data = readFilmData(html);
    assert.equal(id, data.field, `${id}: a field film is named after its field`);
    const ctx = ctxOf(data, html, lessons);
    assert.ok(ctx.field, `${id}: field ${data.field} is not in the index`);
    const mods = ctx.field.modules.map((mid) => MODULES.find((m) => m.id === mid));
    assert.deepEqual(data.lessons, mods.flatMap((m) => m.lessons), `${id}: serves all lessons of its field's modules`);
    assert.deepEqual(data.stations.map((s) => s.id), ctx.field.modules, `${id}: one station per module, in the order of the road`);
    assert.deepEqual(checkFilm(data, ctx), [], `${id}: the shipped page passes its own checks`);
    // a module added to the field
    const grown = { ...ctx.field, modules: [...ctx.field.modules, 'pm.zz'] };
    assert.match(checkFilm(data, { ...ctx, field: grown }).join('\n'), /module pm\.zz of .* is not on the film's road/);
    for (const mid of ctx.field.modules) {
      const at = `${id}: station ${mid}`;
      const st = data.stations.find((x) => x.id === mid);
      // renamed in the index
      const renamed = MODULES.map((m) => (m.id === mid ? { ...m, title: { ...m.title, en: `${m.title.en} x` } } : m));
      assert.match(checkFilm(data, { ...ctx, modules: renamed }).join('\n'), new RegExp(`station ${esc(mid)}: title ".*" \\(en\\) is now ".* x"`), at);
      // moved to another field
      const moved = { ...ctx.field, modules: ctx.field.modules.filter((x) => x !== mid) };
      assert.match(checkFilm(data, { ...ctx, field: moved }).join('\n'), new RegExp(`station ${esc(mid)} is no longer a module of ${esc(ctx.field.id)}`), at);
      // missing from the captions of its own scene (the map scene and the stage keep it)
      for (const lang of ['nl', 'en']) {
        const mute = clone(data);
        const sc = mute.scenes.find((s) => s.id === st.scene);
        const named = (st.label && st.label[lang]) || st.title[lang]; // a labelled station is named by its label
        for (const b of sc.beats) { b.text[lang] = b.text[lang].replace(word(named), '…'); b.seg[lang] = [b.text[lang]]; }
        assert.match(checkFilm(mute, ctx).join('\n'), new RegExp(`station ${esc(mid)}: ".*" \\(${lang}\\) is in no caption of its scene ${st.scene}`), `${at} (${lang})`);
      }
      // explained in one beat only; lit by no beat
      const thin = clone(data);
      thin.scenes.find((s) => s.id === st.scene).beats.length = 1;
      assert.match(checkFilm(thin, ctx).join('\n'), new RegExp(`station ${esc(mid)}: scene ${st.scene} has 1 beat, needs at least 2`), at);
      const dark = clone(data);
      for (const b of dark.scenes.find((s) => s.id === st.scene).beats) { b.cues = (b.cues || []).filter((c) => c !== st.cue); if (b.focus) b.focus = b.focus.filter((c) => c !== st.cue); }
      assert.match(checkFilm(dark, ctx).join('\n'), /no beat of scene .* lights its part/, at);
    }
    // the map at the end: a place it no longer lights
    const last = ctx.field.modules[ctx.field.modules.length - 1];
    assert.match(checkFilm(data, { ...ctx, stageText: ctx.stageText.replace(` is-lit" data-module="${last}"`, `" data-module="${last}"`) }).join('\n'), new RegExp(`the map does not light ${esc(last)}`));
    // the narration guard and the drawn labels on the shipped page
    for (const [bad, what] of [['Zo: dit.', /symbol the voice reads aloud, or a colon/], ['Een, twee, drie, vier.', /more than two commas/], ['Het deliverable komt.', /Dutch voice misreads/]]) {
      const loud = clone(data);
      loud.scenes[0].beats[0].say.nl = [bad];
      assert.match(checkFilm(loud, ctx).join('\n'), what, bad);
    }
    assert.match(checkFilm(data, { ...ctx, stageText: `${ctx.stageText}\ntr('Een veel te lange tekst voor het paneel', 'Short')` }).join('\n'), /units wide, the panel is 284/);
  }
});
