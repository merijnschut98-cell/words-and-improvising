// The practice test screen and its entry points (v18 T2, design 3.2): the rows of
// level tests on the module screen, the chip of one test, and the screen itself:
// an intro, one pass of questions (no hints, no going back), then the result.
import { exitTarget, FROM_MODULE } from '../core/moduleexit.js';
import { h, aiErrorText } from './dom.js';
import { ico } from './icons.js';
import { renderQuiz } from './quiz.js';
import { guide, guideOn } from './guide.js';
import { celebration } from './flairui.js';
import { progressBar } from './home.js';
import { MODULES, topicsOf, loadBank, loadBlueprint, hasBank } from '../content/courses/index.js';
import {
  EXTRA_SIZE, extraAvailable, generateExtra, readSets, saveSet, setKey, addFlag, applyExtra, extraScore,
} from '../core/testgen.js';
import {
  specOf, testOpen, testRecord, testStatus, levelTests, testPool, composeTest, applyTest, weakestTopic, topicTitleOf, parseTestId, PASS_PCT, GOLD_PCT,
} from '../core/practicetest.js';

const MIN_ITEMS = 4;

// The name of a test: a level (Expert is the final test) or a topic.
export function testLabel(t, meta, status, lang = 'nl') {
  if (status.type === 'level') return status.level === 4 ? t('testFinalName', t('level_4')) : t(`level_${status.level}`);
  return t('testTopicName', topicTitleOf(meta, status.topicId, lang));
}

// One test as a chip: an open test is a button, a locked one is text. Score and tick once tried.
export function testChip(t, status, onOpen, meta = null, lang = 'nl') {
  const name = meta ? testLabel(t, meta, status, lang) : (status.type === 'level' ? t(`level_${status.level}`) : status.topicId);
  const rec = status.record;
  if (!status.open) {
    return h('span', { class: 'test-chip locked', 'aria-label': t('testChipAria', name, t('testRowLocked')) }, name, ' ', h('span', { class: 'muted' }, `(${t('testRowLocked')})`));
  }
  // A module without a bank has no test yet (Merijn, 6 Dec): the chip says so, muted and not "new", and
  // may still open the coming screen. A test already tried or passed keeps its own state.
  const parsed = parseTestId(status.id);
  const coming = !rec && parsed && !hasBank(parsed.moduleId);
  if (coming) {
    return h('button', {
      type: 'button',
      class: 'test-chip coming btn btn-ghost small',
      'aria-label': t('testChipAria', name, t('testChipComing')),
      onclick: () => onOpen(status.id),
    }, name, ' ', h('span', { class: 'muted' }, `(${t('testChipComing')})`));
  }
  const state = status.passed ? t('testStatePassed') : rec ? t('testStateTried') : t('testStateNew');
  const score = rec ? `${rec.best}%` : null;
  return h('button', {
    type: 'button',
    class: `test-chip btn btn-ghost small${status.passed ? ' passed' : ''}`,
    'aria-label': t('testChipAria', name, score ? `${state}, ${score}` : state),
    onclick: () => onOpen(status.id),
  }, status.passed ? ico('check') : null, status.passed ? ' ' : null, name, score ? ` ${score}` : null);
}

// The row of the four level tests under a module's topics: "Basis ✓ · Werkkennis 72% · Gevorderd (op slot) · Expert (op slot)",
// or one muted line while none is open.
export function testRows(t, state, meta, onOpen, lang = 'nl') {
  // A module without a bank has no test (Merijn, 6 Dec): no rows, not even the locked line.
  if (!hasBank(meta.id)) return null;
  const rows = levelTests(state, meta);
  if (!rows.length) return null;
  // While nothing is open the four chips would be four locked words: one muted line says it (UI phase 5, F8).
  if (!rows.some((s) => s.open)) return h('p', { class: 'muted small tests-locked' }, t('testsLockedLine'));
  return h('section', { class: 'tests', 'aria-labelledby': 'tests-title' },
    h('h3', { class: 'topic-title', id: 'tests-title' }, t('testsTitle')),
    h('ul', { class: 'test-rows' }, rows.map((s) => h('li', {}, testChip(t, s, onOpen, meta, lang)))),
    h('p', { class: 'muted small tests-note' }, t('testsNote')));
}

// The bars of a result: one per topic (a level test) or per level (a topic test).
function bars(t, rows) {
  return h('ul', { class: 'test-bars' }, rows.map(({ label, correct, total }) => h('li', { class: 'test-bar' },
    h('span', { class: 'test-bar-label' }, label),
    progressBar(total ? correct / total : 0),
    h('span', { class: 'mono small test-bar-count' }, t('testBarCount', correct, total)))));
}

// The result card (UI phase 3, F2): the score leads (one large figure with a thin bar that marks the
// pass line), then the sentence and the count; Andon follows the result, never the goal: a miss lights
// the middle segment, a pass celebrates. XP and the daily goal are quiet lines under him.
export function testResultCard(app, res, { meta, spec, subject }) {
  const t = app.t;
  const c = celebration(app, { ...res, xp: res.xp || 0 }, { mark: h('p', { class: 'done-mark' }, ico('notebook-pen')), subject, outcome: res.passed ? 'pass' : 'miss', say: false });
  const topics = topicsOf(meta) || [];
  const rows = spec.type === 'topic'
    ? [1, 2, 3, 4].filter((l) => res.byLevel[l]).map((l) => ({ label: t(`level_${l}`), ...res.byLevel[l] }))
    : topics.filter((tp) => res.byTopic[tp.id]).map((tp) => ({ label: tp.title[app.lang] || tp.title.en, ...res.byTopic[tp.id] }));
  const weakId = spec.type === 'level' ? weakestTopic(res.byTopic) : null;
  const pct = Math.max(0, Math.min(100, res.pct));
  return h('section', { class: `card lesson-done test-done ${res.passed ? 'passed' : 'missed'}${res.passed && c.big ? ' celebrate' : ''}` },
    h('div', { class: 'result-score', 'aria-hidden': 'true' },
      h('p', { class: 'result-figure mono' }, `${res.pct}%`),
      h('div', { class: 'result-bar' },
        h('i', { style: `--share:${pct / 100}` }),
        h('b', { class: 'result-mark', style: `left:${PASS_PCT}%` }))),
    h('h2', { class: 'card-title', tabindex: '-1' }, res.passed ? t('testPassed') : t('testFailed')),
    // The figure and the bar are hidden from screen readers; focus lands on the heading, and this line
    // reads the whole score after it ("3 van 12 goed (25%)").
    h('p', { class: 'result-count muted' }, h('span', { 'aria-hidden': 'true' }, t('testCount', res.correct, res.total)), h('span', { class: 'sr' }, t('testScore', res.correct, res.total, res.pct))),
    spec.final ? h('p', { class: 'small' }, res.gold ? t('testGoldReached') : t('testGoldNeeds', GOLD_PCT)) : null,
    res.passed ? null : h('p', { class: 'small muted' }, t('testNeed', PASS_PCT)),
    res.passed && res.xp ? h('p', { class: 'xp-line xp-rise' }, `+${res.xp} XP`) : null,
    ...c.nodes.filter((n) => n !== c.goal),
    h('h3', { class: 'topic-title' }, spec.type === 'topic' ? t('testByLevel') : t('testByTopic')),
    bars(t, rows),
    weakId ? h('p', { class: 'small' }, t('testWeakest', topicTitleOf(meta, weakId, app.lang))) : null,
    c.goal || null); // the goal: one quiet line under the topic bars (F2)
}

export function renderTest(app, params, root) {
  const { subject, moduleId, testId } = params || {};
  const t = app.t;
  const exit = () => app.go(...exitTarget(params));
  const meta = MODULES.find((m) => m.id === moduleId);
  const spec = meta ? specOf(meta, testId) : null;
  if (!meta || !spec) { app.go('home'); return; }
  const main = h('main', { class: 'screen practice-test' });
  root.append(
    h('header', { class: 'top round-top' },
      h('button', { class: 'icon-btn', 'aria-label': t('close'), onclick: exit }, ico('x')),
      h('div', { class: 'round-title' }, ico('notebook-pen'), ' ', t('testTitle')), h('div', {})),
    main);
  const title = spec.type === 'topic' ? topicTitleOf(meta, spec.topicId, app.lang) : `${meta.title[app.lang] || meta.title.en} · ${testLabel(t, meta, spec, app.lang)}`;
  const back = () => h('button', { class: 'btn btn-quiet', onclick: exit }, t('backToCourse'));

  // No bank, no test (Merijn, 6 Dec): the lessons' own questions are never a test.
  if (!hasBank(moduleId)) {
    main.replaceChildren(h('section', { class: 'card test-intro test-coming' },
      h('h1', { class: 'card-title' }, title),
      h('p', {}, t('testComing'))), back());
    return;
  }

  if (!testOpen(app.state, meta, spec)) {
    main.replaceChildren(h('section', { class: 'card test-intro' },
      h('h1', { class: 'card-title' }, title),
      h('p', {}, spec.type === 'topic' ? t('testLockedTopic') : t('testLockedLevel', t(`level_${spec.level}`)))), back());
    return;
  }

  const rec = testRecord(app.state, subject, testId);
  let bankFails = 0;
  const note = h('div', { 'aria-live': 'polite' });
  const start = h('button', { class: 'btn btn-primary btn-big test-start', onclick: () => begin() }, ico('play'), ' ', t('testStart'));
  // The intro promises the number of questions the draw gives, which a thin bank keeps under spec.size, so
  // the line is filled once the bank is in; begin() then serves exactly that draw.
  const introText = (n) => (spec.type === 'topic' ? t('testIntroTopic', n)
    : spec.final ? t('testIntroFinal', n) : t('testIntroLevel', n, t(`level_${spec.level}`)));
  const intro = h('p', { 'aria-live': 'polite' });
  let drawn = null;
  const draw = () => Promise.all([
    app.openModule(subject, moduleId),
    (app.loadBank || loadBank)(moduleId, app.lang, bankFails),
  ]).then(([mod, bank]) => {
    drawn = composeTest(spec, testPool(meta, mod.lessons, bank), { attempt: rec ? rec.attempts : 0, lastIds: rec ? rec.items : [] });
    intro.textContent = introText(drawn.length);
    return drawn;
  });
  // begin() takes this first draw. If it fails before Start is tapped, it counts as a failure (the next load
  // asks for a fresh copy) and is dropped, so the tap retries at once; a draw begin() already took is
  // handled by begin() itself.
  let pending = draw();
  const first = pending;
  first.catch(() => { if (pending === first) { pending = null; bankFails += 1; } });
  main.replaceChildren(
    h('section', { class: 'card test-intro' },
      h('h1', { class: 'card-title' }, title),
      guideOn(app.state) ? h('div', { class: 'guide-line' }, guide(app.state, { mood: 'idle', size: 32 }), h('p', { class: 'small' }, t('guideTest'))) : null,
      intro,
      h('p', { class: 'small muted' }, spec.final ? t('testRulesFinal', PASS_PCT, GOLD_PCT) : t('testRules', PASS_PCT)),
      rec ? h('p', { class: 'small test-best' }, t('testBest', rec.best, rec.attempts)) : null),
    // replaceChildren is the DOM's own: a null child would print "null", so drop the absent AI box.
    ...[note, start, extraBox(), back()].filter(Boolean));

  // The AI extra test (v18 T3, design 3.3): only on a topic test, with a key and a bank. The sets of the last
  // generations stay on this device for offline use. Nothing here shows or logs the key.
  function storage() { try { return localStorage; } catch { return null; } }
  function extraBox() {
    if (spec.type !== 'topic' || !extraAvailable(app.state.settings, moduleId, hasBank)) return null;
    const key = setKey(app.lang, moduleId, spec.topicId);
    const sets = readSets(storage(), key);
    const offline = typeof navigator !== 'undefined' && navigator.onLine === false;
    const msg = h('div', { 'aria-live': 'polite' });
    const go = h('button', { class: 'btn btn-ghost test-extra-btn', disabled: offline, onclick: () => make() }, ico('brain'), ' ', t('testExtraBtn'));
    const when = (ts) => new Date(ts).toLocaleString(app.lang === 'en' ? 'en-GB' : 'nl-NL', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
    async function make() {
      go.disabled = true;
      msg.replaceChildren(h('p', { class: 'muted small' }, t('testExtraBusy')));
      try {
        const [mod, bank, blueprint] = await Promise.all([app.openModule(subject, moduleId), loadBank(moduleId, app.lang), loadBlueprint(moduleId)]);
        const res = await generateExtra({
          apiKey: app.state.settings.apiKey, model: app.state.settings.model, meta, topicId: spec.topicId, lessons: mod.lessons, blueprint, bank, lang: app.lang,
        });
        if (!res.ok) throw res;
        saveSet(storage(), key, res);
        beginExtra(res, mod.lessons);
      } catch (res) {
        go.disabled = false;
        const code = res && res.error;
        msg.replaceChildren(h('p', { class: 'note' }, code === 'offline' ? t('testExtraOffline') : code ? aiErrorText(t, res) : t('testLoadError')));
      }
    }
    async function retake(set) {
      const mod = await app.openModule(subject, moduleId).catch(() => null);
      if (mod) beginExtra(set, mod.lessons);
      else msg.replaceChildren(h('p', { class: 'note' }, t('testLoadError')));
    }
    return h('section', { class: 'card test-extra' },
      h('h2', { class: 'card-title' }, t('testExtraTitle')),
      h('p', { class: 'small muted' }, t('testExtraHelp')),
      offline ? h('p', { class: 'note' }, t('testExtraOffline')) : null,
      go, msg,
      sets.length ? h('div', { class: 'test-extra-sets' },
        h('h3', { class: 'topic-title' }, t('testExtraSets')),
        h('ul', { class: 'test-rows' }, sets.map((set) => h('li', {},
          h('button', { class: 'btn btn-ghost small', onclick: () => retake(set) }, t('testExtraRetake'), ' · ', t('testExtraSetLabel', when(set.ts), set.items.length)))))) : null);
  }

  // One pass through a generated set. A flagged question is left out of the score and goes on the local list
  // (Settings, "Gemelde vragen"). The result is applied when the last question is answered (onScore), like the bank
  // tests: closing on the review card loses nothing. A question flagged later, in the review, still leaves the score
  // shown at Finish; the lesson it pointed at may already be due today, which costs one extra review at most.
  function beginExtra(set, lessons) {
    const questions = set.items;
    const flagged = new Set();
    const box = h('div', {});
    main.replaceChildren(...(set.toppedUp ? [h('p', { class: 'muted small extra-note' }, t('testExtraToppedUp', set.toppedUp, EXTRA_SIZE))] : []), box);
    let results = null;
    renderQuiz(app, {
      questions,
      onePass: true,
      flag: {
        canFlag: (q) => q.src === 'ai',
        isFlagged: (q) => flagged.has(q.id),
        onFlag: (q) => { flagged.add(q.id); addFlag(storage(), { item: q, moduleId, topicId: spec.topicId, lang: app.lang, ts: Date.now() }); },
      },
      onScore: (firstTry) => {
        results = firstTry;
        const res = applyExtra(app.state, { subject, moduleId, topicId: spec.topicId, questions, results, flagged: [...flagged], lang: app.lang, lessons }, app.today(), Date.now());
        app.setState(res.state);
      },
      onDone: () => { if (results) showExtraDone(extraScore(questions, results, flagged), set); },
    }, box);
  }

  function showExtraDone(res, set) {
    main.replaceChildren(h('section', { class: 'card lesson-done test-done test-extra-done' },
      h('h2', { class: 'card-title', tabindex: '-1' }, t('testExtraDone')),
      res.total ? h('p', { class: 'check-score' }, t('testScore', res.correct, res.total, res.pct)) : null,
      set.toppedUp ? h('p', { class: 'small muted' }, t('testExtraToppedUp', set.toppedUp, EXTRA_SIZE)) : null,
      res.flagged ? h('p', { class: 'small' }, t('testExtraFlagged', res.flagged)) : null,
      res.missed.some((id) => /#g\d+$/.test(id)) ? h('p', { class: 'small' }, t('testExtraMissed')) : null,
      h('p', { class: 'small muted' }, t('testExtraNoRecord'))),
    h('button', { class: 'btn btn-primary btn-big', onclick: () => app.go('test', params) }, t('testExtraAgain')),
    h('button', { class: 'btn btn-ghost', onclick: exit }, t('backToCourse')));
    const head = main.querySelector('.test-done .card-title');
    if (head && head.focus) head.focus({ preventScroll: true });
    if (typeof window !== 'undefined' && window.scrollTo) window.scrollTo(0, 0);
  }

  // A module with a bank must load it: a failed load shows the error and a retry, never a test without it.
  function begin() {
    start.disabled = true;
    note.replaceChildren();
    const load = pending || draw();
    pending = null;
    return load.then((questions) => {
      if (questions.length < MIN_ITEMS) {
        // Not a failed load: the bank simply has too few questions for this test yet. Say so, and do not
        // count it as a bank failure (that counter only asks the loader for a fresh copy).
        note.replaceChildren(h('p', { class: 'note test-too-few' }, t('testTooFew')));
        start.disabled = false;
        return;
      }
      const box = h('div', {});
      main.replaceChildren(box);
      // The score is written when the last question is answered (onScore), not at Finish:
      // closing on the review card loses nothing; closing before the last question scores nothing.
      let res = null;
      renderQuiz(app, {
        questions,
        onePass: true,
        onScore: (firstTry) => {
          res = applyTest(app.state, { subject, testId, questions, results: firstTry, lang: app.lang }, app.today(), Date.now());
          app.setState(res.state);
        },
        onDone: () => { if (res) showDone(res); },
      }, box);
    }).catch(() => {
      bankFails += 1;
      note.replaceChildren(h('p', { class: 'note' }, t('testLoadError')));
      start.disabled = false;
    });
  }

  function showDone(res) {
    const card = testResultCard(app, res, { meta, spec, subject });
    const weakId = spec.type === 'level' ? weakestTopic(res.byTopic) : null;
    const weakSpec = weakId ? specOf(meta, `${meta.id}/topic/${weakId}`) : null;
    const weak = weakSpec ? testStatus(app.state, meta, weakSpec) : null;
    main.replaceChildren(card,
    ...(weak && weak.open ? [h('button', { class: 'btn btn-primary btn-big', onclick: () => app.go('test', { subject, moduleId, testId: weak.id, from: params.from === FROM_MODULE ? FROM_MODULE : undefined }) }, t('testWeakestBtn'))] : []),
    h('button', { class: `btn ${weak && weak.open ? 'btn-ghost' : 'btn-primary btn-big'}`, onclick: exit }, t('backToCourse')));
    // The result starts at the top (the review card above it was long), and a keyboard or
    // screen reader user lands on its heading instead of the page body.
    const head = main.querySelector('.test-done .card-title');
    if (head && head.focus) head.focus({ preventScroll: true });
    if (typeof window !== 'undefined' && window.scrollTo) window.scrollTo(0, 0);
  }
}
