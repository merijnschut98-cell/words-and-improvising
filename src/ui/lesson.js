// A lesson: guess first (prequestions), read in short blocks (or, with a film,
// watch it), see an example (not after a film: the film shows it), then the quiz. Passing unlocks the situation and the say-it round.
import { exitTarget, nextParams, FROM_MODULE } from '../core/moduleexit.js';
import { h } from './dom.js';
import { ico } from './icons.js';
import { renderQuiz } from './quiz.js';
import { celebration, ledByResult } from './flairui.js';
import { applyLesson, applyPart, partQuiz, partDone, partsDone, nextPart, markOpened, openerDue, markLevelSeen, openerToShow, openerWithin, lessonEndNext, savePlanDraft, commitPlanDraft, newPlanId, lessonPhases, filmIsMain, filmAtEnd, picturesAfter, lessonSteps, lessonQuiz, guessFeedback, lessonBack, paragraphs, linkTerms, glossary } from '../core/course.js';
import { metaOf, placeOf, loadOpeners, loadPictures } from '../content/courses/index.js';
import { pictureSvg } from './picture.js';
import { openerCard } from './opener.js';
import { placeLabel } from './coursehome.js';
import { runExplain, runExplainBack } from '../core/coursecoach.js';
import { figureFrame } from './figure.js';
import { filmStep, filmButton, closeFilms } from './film.js';
import { partFinish } from './partfinish.js';
import { voicePart } from './voicepart.js';
import { unclearKey, hasUnclear, markUnclear } from '../core/unclear.js';

// Where he is in the lesson: Guess · Read (or Film) · Example · Check, the current one
// marked. With onJump, a step already done is a button back to it.
// Learning text: one <p> per paragraph (a blank line in the content).
// Learning text: one <p> per paragraph (a blank line in the content). With
// terms, the first use of each glossary term is a button; a tap shows what it
// means right under that paragraph.
export function prose(cls, text, terms = []) {
  return h('div', { class: cls }, paragraphs(text).map((para) => {
    const def = h('p', { class: 'term-def muted small', hidden: true, 'aria-live': 'polite' });
    let open = null;
    const parts = linkTerms(para, terms).map((seg) => {
      if (!seg.term) return seg.text;
      const btn = h('button', { type: 'button', class: 'term', 'aria-expanded': 'false' }, seg.text);
      // The English word right after the Dutch term, highlighted.
      const en = seg.en && seg.enInline ? h('span', { class: 'term-en', lang: 'en' }, ` (${seg.en})`) : null;
      btn.onclick = () => {
        const same = open === btn;
        if (open) open.setAttribute('aria-expanded', 'false');
        open = same ? null : btn;
        def.hidden = same;
        if (!same) {
          btn.setAttribute('aria-expanded', 'true');
          def.replaceChildren(h('b', {}, seg.term), seg.en ? h('span', { class: 'term-en', lang: 'en' }, ` · EN: ${seg.en}`) : null, ': ', seg.def);
        }
      };
      return en ? [btn, en] : btn;
    });
    return [h('p', {}, parts), def];
  }));
}

// The why of one teach block (design 2026-12-12-why-design.md, section 8): a small label, one or two sentences
// in the display face, then a hairline. When the block has a deeper why, a quiet button unfolds it. Null when the
// part has no why for this block. Nothing about it is saved: the panel is closed on every visit.
export function whyBlock(t, part, k) {
  const text = part && Array.isArray(part.why) ? part.why[k] : null;
  if (!text) return null;
  const more = Array.isArray(part.whyMore) ? part.whyMore[k] : null;
  const id = `why-more-${part.id}-${k}`;
  let btn = null;
  let panel = null;
  if (more) {
    panel = h('div', { class: 'why-more', id, hidden: true }, h('p', {}, more));
    btn = h('button', { type: 'button', class: 'why-btn', 'aria-expanded': 'false', 'aria-controls': id }, t('whyMore'), ' ', ico('chevron-down'));
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      panel.hidden = !open;
    });
  }
  return [
    h('div', { class: 'why' }, h('p', { class: 'why-text' }, h('span', { class: 'why-label' }, t('whyLabel')), ' ', text), btn, panel),
    h('hr', { class: 'why-rule' }),
  ];
}

// "Snap ik niet" (help ladder step 2, design 2026-12-12-help-ladder-design.md): the andon cord under the teach text.
// One tap records the block as unclear (at once, offline, never taken back) and unfolds a panel: the simpler text
// where one was written, otherwise "Genoteerd" and the ways forward. `extra` is the place for the next step of the
// ladder (the ask): a node shown under the panel, null for now. Nothing about the open panel is saved.
export function helpBlock(app, lesson, part, k, { terms = [], extra = null } = {}) {
  const t = app.t;
  const blockText = part && Array.isArray(part.teach) ? part.teach[k] : null;
  if (!blockText || !lesson || !lesson.id) return null;
  const simpler = Array.isArray(part.simpler) && typeof part.simpler[k] === 'string' && part.simpler[k].trim() ? part.simpler[k] : null;
  const key = unclearKey(app.lang, lesson.id, part.id, k, blockText);
  const id = `help-${part.id}-${k}`;
  const hasTerms = paragraphs(blockText).some((para) => linkTerms(para, terms).some((seg) => seg.term));
  const card = h('div', { class: 'help-panel' },
    simpler
      ? [h('span', { class: 'help-label' }, t('helpSimplerLabel')), paragraphs(simpler).map((para) => h('p', {}, para))]
      : [h('p', {}, t('helpNoSimpler')), hasTerms ? h('p', { class: 'help-note' }, t('helpMeanwhile')) : null]);
  const panel = h('div', { class: 'help-open', id, hidden: true }, card, simpler ? h('p', { class: 'help-note' }, t('helpNoted')) : null);
  const btn = h('button', { type: 'button', class: 'help-btn', 'aria-expanded': 'false', 'aria-controls': id }, t('helpUnclear'), ' ', ico('chevron-down'));
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    panel.hidden = !open;
    if (!hasUnclear(app.state, key)) app.setState(markUnclear(app.state, key, !!simpler, Date.now()));
  });
  return h('div', { class: 'help' }, btn, panel, extra);
}

// The lesson quiz (v16): 5–8 questions by level from the lesson's recall,
// its terms and the earlier levels of its topic, then his guess back as the
// last question. terms: the module glossary (distractors for term questions).
export function quizFor(t, lesson, mod, terms = [], guesses = []) {
  const place = placeOf(lesson.id);
  const earlier = place ? place.topic.levels.slice(0, place.level - 1).map((id) => (mod.lessons || []).find((l) => l.id === id)).filter(Boolean) : [];
  return lessonQuiz(lesson, { level: place ? place.level : null, ask: (d) => t('termQ', d), pool: terms, earlier, guesses });
}

export function stepIndicator(t, phases, current, onJump = null) {
  return h('ol', { class: 'steps', 'aria-label': t('stepsLabel') }, lessonSteps(phases, current).map((st, i) => {
    const label = [st.state === 'done' ? ico('check') : null, h('span', {}, t(`step_${st.id}`))];
    const inner = onJump && st.state === 'done'
      ? h('button', { class: 'step-jump', 'aria-label': t('stepGoTo', t(`step_${st.id}`)), onclick: () => onJump(i) }, ...label)
      : label;
    return h('li', { class: `step step-${st.state}`, 'aria-current': st.state === 'current' ? 'step' : null }, ...[].concat(inner));
  }));
}

// The questions of micro lesson i: its asks, and on the last part the guess back and one question
// from the level below (partQuiz).
export function partQuizFor(lesson, i, mod, guesses = []) {
  const place = placeOf(lesson.id);
  const earlier = place ? place.topic.levels.slice(0, place.level - 1).map((id) => (mod.lessons || []).find((l) => l.id === id)).filter(Boolean) : [];
  return partQuiz(lesson, i, { earlier, guesses });
}

// The text a film part shows when no film can play: its teach blocks, then its example (a film
// part may hold only the example, as eng.gridbasics.load's station part does).
export const partFilmText = (part) => [...(part.teach || []), ...(part.example ? [part.example.text] : [])].join('\n\n');

// The bar of a split lesson: one short segment per micro lesson, done ones filled, the current one
// marked. A done segment is a button back to that part (a review: no XP the second time).
// current: the index, or null on the finish moment (the one just done shows as done).
export function partBar(t, parts, doneSet, current, onJump = null) {
  const label = current != null ? t('partOfTitle', current + 1, parts.length, parts[current].title) : t('partsLabel');
  return h('div', { class: 'part-bar-wrap' },
    h('ol', { class: 'part-bar', 'aria-label': t('partsLabel') }, parts.map((p, i) => {
      const state = i === current ? 'current' : doneSet.has(p.id) ? 'done' : 'todo';
      const inner = onJump && state === 'done'
        ? h('button', { type: 'button', class: 'part-jump', 'aria-label': t('partGoTo', i + 1, p.title), onclick: () => onJump(i) })
        : h('span', { class: 'part-seg', 'aria-hidden': 'true' });
      return h('li', { class: `part part-${state}`, 'aria-current': state === 'current' ? 'step' : null }, inner);
    })),
    h('p', { class: 'part-bar-label small muted', 'aria-live': 'polite' }, label));
}

// How long the lesson waits for the level openers to load before it starts without one.
export const OPENER_WAIT = 2500;

export function renderLesson(app, params, root) {
  const { subject, moduleId, lessonId } = params;
  const exit = () => app.go(...exitTarget(params));
  const t = app.t;
  const seq = app.navSeq;
  const title = h('div', { class: 'round-title' }, t('lessonTitle'));
  const main = h('main', { class: 'screen lesson' }, h('p', { class: 'muted loading' }, '…'));
  let onLeave = null; // the plan from the done card is saved on the way out
  let voiceLive = null; // the voice part on screen: its microphone and recording go when the screen changes
  root.append(
    h('header', { class: 'top round-top' },
      h('button', { class: 'icon-btn', 'aria-label': t('close'), onclick: exit }, ico('x')),
      title, h('div', {})),
    main);

  const fail = () => {
    if (seq !== app.navSeq) return;
    main.replaceChildren(h('section', { class: 'card load-error' },
      h('p', {}, t('loadError')),
      h('div', { class: 'row' },
        h('button', { class: 'btn btn-primary', onclick: () => app.go('lesson', nextParams(params, { subject, moduleId, lessonId })) }, t('retry')),
        h('button', { class: 'btn btn-ghost', onclick: exit }, t('backToCourse')))));
  };

  app.openModuleTerms(subject, moduleId).then((mod) => {
    if (seq !== app.navSeq) return;
    const lesson = mod.lessons.find((l) => l.id === lessonId);
    if (!lesson) { fail(); return; }
    const meta = metaOf(moduleId);
    title.textContent = lesson.title;
    // v18 G1: the pictures load only for a lesson that lists them; without them the reading stands alone
    const pics = lesson.pictures && lesson.pictures.length ? loadPictures(moduleId).catch(() => ({})) : Promise.resolve({});
    return pics.then((pictures) => { if (seq === app.navSeq) run(lesson, meta, glossary([{ ...mod, id: moduleId }]), mod, pictures); });
  }).catch(fail);
  return () => { closeFilms(); if (voiceLive) { voiceLive.cleanup(); voiceLive = null; } if (onLeave) onLeave(); };

  function run(lesson, meta, terms = [], mod = { lessons: [] }, pictures = {}) {
    // The pictures that sit after a teach block (or 'example'): figure with the drawing, alt text on the svg.
    const picturesOf = (after) => picturesAfter(lesson, after).filter((p) => pictures[p.id]).map((p) => h('figure', { class: 'picture', html: pictureSvg(pictures[p.id], app.lang, p.alt) }));
    const filmLink = (level) => (filmAtEnd(lesson) ? h('div', { class: 'film-end' }, filmButton(app, lesson.film, level, { video: true, labelKey: 'filmAlso' })) : null);
    // Remembered, so the course home can bring him back here if he leaves (v16).
    app.setState(markOpened(app.state, subject, lesson.id, Date.now()));
    const phases = lessonPhases(lesson);
    // Micro lessons: a split lesson runs its parts (design 3.1); an unsplit one runs as before.
    const parts = Array.isArray(lesson.parts) && lesson.parts.length ? lesson.parts : null;
    const partIds = parts ? parts.map((x) => x.id) : [];
    const lessonsNow = () => ((app.state.courses || {})[subject] || {}).lessons || {};
    let pi = 0; // the part he is in
    let stage = 'read'; // in a part: 'pre' (the guess, first part only), 'read' or 'check'
    let item = 0; // the read screen within the part
    let p = 0;
    let block = 0;
    let pre = 0;
    let finished = false;
    const guesses = []; // his first guesses; going back shows them, never changes them
    let planDraft = '';
    let planTimer = null;
    // While he types the draft is kept on this device; leaving turns it into the plan.
    const keepDraft = () => { clearTimeout(planTimer); planTimer = null; app.setState(savePlanDraft(app.state, { subject, lessonId: lesson.id, text: planDraft })); };
    onLeave = () => {
      onLeave = null;
      if (planTimer) keepDraft();
      app.setState(commitPlanDraft(app.state, app.today(), newPlanId()));
    };
    const next = () => { p += 1; block = 0; draw(); };
    const jump = (i) => { finished = false; p = i; block = 0; if (phases[i] === 'pre') pre = 0; draw(); };
    const goBack = () => { const b = lessonBack({ p, block, pre }, phases, lesson); if (b) { ({ p, block, pre } = b); draw(); } };
    const backBtn = () => (lessonBack({ p, block, pre }, phases, lesson)
      ? h('button', { class: 'btn btn-quiet lesson-back', onclick: goBack }, ico('chevron-left'), ' ', t('lessonBack'))
      : null);
    const dots = (n, i) => h('div', { class: 'dots', 'aria-hidden': 'true' }, Array.from({ length: n }, (_, k) => h('i', { class: k <= i ? 'on' : '' })));
    // Every step starts with the indicator; the rest of the screen follows it.
    // A topic lesson says where it sits ("Draaien · Gevorderd") above the steps.
    const place = placeOf(lesson.id);
    const placeText = place ? placeLabel(t, app.lang, lesson.id) : '';
    const doneSet = () => new Set(partIds.filter((id) => partDone(lessonsNow(), lesson.id, id)));
    const show = (...nodes) => main.replaceChildren(...[
      placeText ? h('p', { class: 'lesson-place muted small' }, placeText) : null,
      parts ? partBar(t, parts, doneSet(), finished ? null : pi, goPart) : stepIndicator(t, phases, finished ? 'done' : phases[p], jump), ...nodes].filter(Boolean));

    // Micro lessons: where each button leads.
    const goPart = (i) => { finished = false; pi = i; stage = 'read'; item = 0; draw(); };
    const afterPre = () => { if (pre + 1 < lesson.pre.length) { pre += 1; draw(); } else if (parts) { stage = 'read'; item = 0; draw(); } else next(); };
    const back = () => (parts ? partBackBtn() : backBtn());
    const partBack = () => {
      if (stage === 'pre') return pre > 0 ? () => { pre -= 1; draw(); } : null;
      if (stage === 'check') return () => { stage = 'read'; item = partItems(pi).length - 1; draw(); };
      if (item > 0) return () => { item -= 1; draw(); };
      return null;
    };
    const partBackBtn = () => {
      const go = partBack();
      return go ? h('button', { class: 'btn btn-quiet lesson-back', onclick: go }, ico('chevron-left'), ' ', t('lessonBack')) : null;
    };
    // The global index of each part's first teach block (flatLesson put the blocks in order).
    const starts = (() => { let n = 0; return (parts || []).map((x) => { const at = n; n += (x.teach || []).length; return at; }); })();
    // The read screens of part i: its blocks, then its example. A main film is the part's one screen.
    function partItems(i) {
      const part = parts[i];
      if (part.film && filmIsMain(lesson)) return [{ kind: 'film' }];
      return [...(part.teach || []).map((text, k) => ({ kind: 'teach', g: starts[i] + k, k, text })), ...(part.voice ? [{ kind: 'voice' }] : []), ...(part.example ? [{ kind: 'example' }] : [])];
    }

    function draw() {
      closeFilms(); // a film never plays on under another step
      if (voiceLive) { voiceLive.cleanup(); voiceLive = null; }
      const phase = parts ? (stage === 'pre' ? 'pre' : 'part') : phases[p];
      window.scrollTo(0, 0);
      if (phase === 'part') { drawPart(); return; }
      if (phase === 'pre') {
        const q = lesson.pre[pre];
        const pick = (o) => {
          if (guesses[pre] == null) guesses[pre] = o;
          show(h('section', { class: 'card pre-card' },
            h('p', { class: 'quiz-q' }, q.q),
            h('p', { class: 'muted' }, t('preGuessed', guesses[pre]))),
          h('button', {
            class: 'btn btn-primary btn-big pre-next',
            onclick: afterPre,
          }, t('quizNext')), back());
        };
        if (guesses[pre] != null) { pick(guesses[pre]); return; }
        if ('number' in q) {
          const input = h('input', { type: 'text', inputmode: 'decimal', class: 'text-input quiz-num', placeholder: t('numericPh'), 'aria-label': t('numericPh') });
          show(h('section', { class: 'card pre-card' },
            h('p', { class: 'muted small' }, t('preHint')),
            h('p', { class: 'quiz-q' }, q.q),
            h('div', { class: 'quiz-num-row' }, input, q.unit ? h('span', { class: 'quiz-unit' }, q.unit) : null)),
          h('button', { class: 'btn btn-primary btn-big pre-next', onclick: () => pick(input.value.trim() || '?') }, t('quizNext')), back());
          return;
        }
        show(h('section', { class: 'card pre-card' },
          h('p', { class: 'muted small' }, t('preHint')),
          h('p', { class: 'quiz-q' }, q.q),
          h('div', { class: 'quiz-opts' }, q.options.map((o) => h('button', { class: 'opt', onclick: () => pick(o) }, o)))), back());
        return;
      }
      if (phase === 'teach') {
        const last = block === lesson.teach.length - 1;
        show(
          h('section', { class: 'card teach-card' }, dots(lesson.teach.length, block),
            // a text-first film (17 Nov): the reading leads, the film is offered on the first block
            block === 0 && lesson.gist ? h('p', { class: 'gist' }, lesson.gist) : null,
            block === 0 && lesson.film && !filmAtEnd(lesson) ? filmButton(app, lesson.film, place && place.level, { video: true }) : null,
            prose('teach-text', lesson.teach[block], terms),
            picturesOf(block),
            last ? h('p', { class: 'said' }, lesson.said) : null,
            last && lesson.figure ? figureFrame(app, lesson.figure, place && place.level) : null,
            last && app.state.settings.apiKey ? explainBox(lesson) : null),
          h('button', {
            class: 'btn btn-primary btn-big',
            onclick: () => { if (last) next(); else { block += 1; draw(); } },
          }, t('quizNext')), backBtn());
        return;
      }
      if (phase === 'film') {
        // the film replaces the reading (v14b): the video, "Lees mee" under it,
        // and the lesson's text only when no film can be shown
        show(
          h('section', { class: 'card film-card' },
            lesson.gist ? h('p', { class: 'gist' }, lesson.gist) : null,
            filmStep(app, lesson, place && place.level, { text: () => prose('teach-text', lesson.teach.join('\n\n'), terms) }),
            lesson.teach.map((_, i) => picturesOf(i)), picturesOf('example'),
            lesson.said ? h('p', { class: 'said' }, lesson.said) : null,
            lesson.figure ? figureFrame(app, lesson.figure, place && place.level) : null,
            app.state.settings.apiKey ? explainBox(lesson) : null),
          h('button', { class: 'btn btn-primary btn-big film-next', onclick: next }, t('quizNext')), backBtn());
        return;
      }
      if (phase === 'example') {
        show(...exampleNodes(next, backBtn()));
        return;
      }
      if (phase === 'quiz') {
        const box = h('div', {});
        show(box);
        renderQuiz(app, {
          questions: quizFor(t, lesson, mod, terms, guesses),
          termsOf: () => terms,
          onBack: goBack,
          onDone: (firstTry, sure) => {
            const res = applyLesson(app.state, { subject, lessonId: lesson.id, firstTry, sure, lang: app.lang }, app.today(), Date.now());
            app.setState(res.state);
            done(res);
          },
        }, box);
      }
    }

    // The example: a card, and its way on. A faded example asks first and reveals; a worked one just goes on.
    function exampleNodes(onNext, back) {
      const ex = lesson.example;
      const level = place && place.level;
      if (ex.kind === 'faded') {
        const input = h('textarea', { class: 'text-input', rows: 3, placeholder: t('lessonWhatNextPh'), 'aria-label': ex.ask });
        const reveal = h('div', {});
        return [h('section', { class: 'card example-card' },
          prose('teach-text', ex.text, terms), picturesOf('example'),
          h('p', { class: 'example-ask' }, h('b', {}, ex.ask)),
          input,
          reveal, filmLink(level),
          h('button', {
            class: 'btn btn-primary reveal-btn',
            onclick: (e) => {
              e.currentTarget.remove();
              reveal.replaceChildren(prose('teach-text reveal', ex.reveal, terms),
                h('button', { class: 'btn btn-primary', onclick: onNext }, t('quizNext')));
            },
          }, t('reveal'))), back];
      }
      return [h('section', { class: 'card example-card' },
        prose('teach-text', ex.text, terms), picturesOf('example'), filmLink(level)),
      h('button', { class: 'btn btn-primary btn-big', onclick: onNext }, t('quizNext')), back];
    }

    // ---- Micro lessons (design 3.1): one part at a time ----
    // Read (one screen per block, then the example), then the part's questions, then the finish moment.
    function drawPart() {
      const part = parts[pi];
      const level = place && place.level;
      if (stage === 'check') {
        const box = h('div', {});
        show(box);
        renderQuiz(app, {
          questions: partQuizFor(lesson, pi, mod, guesses),
          termsOf: () => terms,
          onBack: () => { stage = 'read'; item = partItems(pi).length - 1; draw(); },
          onDone: (firstTry, sure) => finishPart(firstTry, sure),
        }, box);
        return;
      }
      const items = partItems(pi);
      const it = items[item];
      const lastItem = item === items.length - 1;
      const lastPart = pi === parts.length - 1;
      const goOn = () => { if (lastItem) { stage = 'check'; item = 0; draw(); } else { item += 1; draw(); } };
      if (it.kind === 'example') { show(...exampleNodes(goOn, back()).filter(Boolean)); return; }
      if (it.kind === 'voice') {
        // Record or say it aloud, look at the take, check yourself; the button is there once that is done.
        const next = h('button', { class: 'btn btn-primary btn-big', disabled: true, onclick: goOn }, t('quizNext'));
        voiceLive = voicePart(app, { lessonId: lesson.id, part, onChange: (ok) => { next.disabled = !ok; } });
        show(voiceLive.el, next, back());
        return;
      }
      if (it.kind === 'film') {
        const whyHere = whyBlock(t, part, 0);
        // A main film is the "watch" step of its own part: the video, "Lees mee" under it, the part's text when no film can play.
        show(h('section', { class: 'card film-card' },
          pi === 0 && lesson.gist ? h('p', { class: whyHere ? 'gist gist-plain' : 'gist' }, lesson.gist) : null,
          whyHere,
          filmStep(app, lesson, level, { text: () => prose('teach-text', partFilmText(part), terms) }),
          (part.teach || []).map((_, k) => picturesOf(starts[pi] + k)),
          lastPart && lesson.said ? h('p', { class: 'said' }, lesson.said) : null),
        h('button', { class: 'btn btn-primary btn-big film-next', onclick: goOn }, t('quizNext')), back());
        return;
      }
      const filmHere = part.film && lesson.film;
      const whyHere = whyBlock(t, part, it.k);
      show(
        h('section', { class: 'card teach-card' }, dots(items.length, item),
          item === 0 && pi === 0 && lesson.gist ? h('p', { class: whyHere ? 'gist gist-plain' : 'gist' }, lesson.gist) : null,
          // a text-first film: offered at the start of the part it belongs to
          item === 0 && filmHere && !filmAtEnd(lesson) ? filmButton(app, lesson.film, level, { video: true }) : null,
          whyHere,
          prose('teach-text', it.text, terms),
          picturesOf(it.g),
          helpBlock(app, lesson, part, it.k, { terms }),
          lastItem && filmHere && filmAtEnd(lesson) ? filmLink(level) : null,
          lastItem && lastPart ? h('p', { class: 'said' }, lesson.said) : null,
          lastItem && lastPart && lesson.figure ? figureFrame(app, lesson.figure, level) : null,
          lastItem && lastPart && app.state.settings.apiKey ? explainBox(lesson) : null),
        h('button', { class: 'btn btn-primary btn-big', onclick: goOn }, t('quizNext')), back());
    }

    // A part's questions are answered: record it, then the finish moment, or the lesson's done card after the last.
    function finishPart(firstTry, sure) {
      const before = partsDone(lessonsNow(), lesson.id, partIds);
      const res = applyPart(app.state, { subject, lessonId: lesson.id, partId: parts[pi].id, partIds, firstTry, sure, lang: app.lang }, app.today(), Date.now());
      app.setState(res.state);
      const passed = !!(lessonsNow()[lesson.id] || {}).passed;
      const to = passed ? pi + 1 : nextPart(lessonsNow(), lesson.id, partIds);
      if (res.lessonDone || to >= parts.length || to === pi) { done(res); return; }
      finished = true; // the bar shows this part as done; no part is the current one
      show(partFinish(app, {
        index: pi, total: parts.length, doneBefore: before, doneAfter: partsDone(lessonsNow(), lesson.id, partIds),
        xp: res.xp, goalReached: res.goalReached, next: { title: parts[to].title },
        onNext: () => { finished = false; pi = to; stage = 'read'; item = 0; draw(); },
        onLater: exit,
      }));
      const card = main.querySelector('.part-finish');
      if (card && card.focus) card.focus({ preventScroll: true });
    }

    // With a key: one line about his own context, and the coach relates the lesson to it.
    function explainBox(lesson) {
      const out = h('div', { class: 'explain-out' });
      const open = h('button', {
        class: 'btn btn-ghost small',
        onclick: () => {
          const input = h('input', { type: 'text', class: 'text-input', maxlength: 200, placeholder: t('explainCtxPh'), 'aria-label': t('explainCtxPh') });
          input.value = String(app.state.settings.context || '').slice(0, 200);
          const go = h('button', {
            class: 'btn btn-ghost small',
            onclick: async () => {
              if (!input.value.trim()) { input.focus(); return; }
              go.disabled = true;
              out.replaceChildren(h('p', { class: 'muted small' }, t('coachThinking')));
              const res = await runExplain(app.state.settings.apiKey, { lesson, context: input.value.trim(), lang: app.lang, model: app.state.settings.model });
              if (!out.isConnected) return;
              go.disabled = false;
              out.replaceChildren(res.ok ? h('p', { class: 'said' }, res.text) : h('p', { class: 'note' }, t('loadError')));
            },
          }, t('explainGo'));
          open.replaceWith(h('div', { class: 'explain-ask' }, input, go));
        },
      }, t('explainMine'));
      return h('div', { class: 'explain' }, open, out);
    }

    // The guesses from the start, now with the answer: the gap is the lesson.
    function guessCard() {
      const fb = guessFeedback(lesson, guesses);
      if (!fb.length) return null;
      return h('section', { class: 'card guess-review' },
        h('h2', { class: 'card-title' }, t('guessTitle')),
        fb.map(({ q, guess, answer, ok, why }) => h('div', { class: `review-row${ok ? ' ok' : ' miss'}` },
          h('p', { class: 'quiz-q' }, h('span', { class: 'mark' }, ico(ok ? 'check' : 'x')), ' ', q),
          ok ? null : h('p', { class: 'small' }, t('guessYours', guess)),
          h('p', { class: 'small' }, h('b', {}, answer)),
          h('p', { class: 'muted small' }, why))));
    }

    // Where he will use it: an if-then plan, optional, no extra button. A quiet
    // "Saved" once he pauses typing.
    function planCard() {
      const status = h('span', { class: 'plan-saved small', 'aria-live': 'polite' });
      return h('section', { class: 'card plan-card' },
        h('label', { class: 'plan-label', for: 'plan-input' }, t('planLabel')),
        h('textarea', {
          id: 'plan-input', class: 'text-input plan-input', rows: 2, maxlength: 160, placeholder: t('planPh'),
          oninput: (e) => {
            planDraft = e.currentTarget.value;
            status.replaceChildren();
            clearTimeout(planTimer);
            planTimer = setTimeout(() => {
              keepDraft();
              if (status.isConnected && planDraft.trim()) status.replaceChildren(ico('check'), ' ', t('planSaved'));
            }, 700);
          },
        }, planDraft),
        h('div', { class: 'plan-foot' }, h('p', { class: 'muted small' }, t('planHint')), status));
    }

    // Explain-back on the done card: he explains first. With a key the coach
    // grades three points and asks about one gap; without one he ticks the
    // terms he used. Practice only: no XP, not a round.
    function explainBack() {
      const ta = h('textarea', { class: 'text-input eb-text', rows: 4, placeholder: t('ebPh'), 'aria-label': t('ebPh') });
      const key = app.state.settings.apiKey;
      let body;
      if (key) {
        const out = h('div', { class: 'eb-out', 'aria-live': 'polite' });
        const go = h('button', {
          class: 'btn btn-ghost small eb-check',
          onclick: async () => {
            if (!ta.value.trim()) { ta.focus(); return; }
            go.disabled = true;
            out.replaceChildren(h('p', { class: 'muted small' }, t('coachThinking')));
            const res = await runExplainBack(key, { lesson, text: ta.value.trim(), lang: app.lang, model: app.state.settings.model });
            if (!out.isConnected) return;
            go.disabled = false;
            out.replaceChildren(res.ok
              ? h('div', {}, h('p', { class: 'xp-line' }, t('ebPoints', res.points.reduce((a, b) => a + b, 0), 3)), res.question ? h('p', { class: 'said' }, res.question) : null)
              : h('p', { class: 'note' }, t('loadError')));
          },
        }, t('ebCheck'));
        body = [ta, go, out];
      } else {
        const terms = lesson.terms || [];
        const count = h('p', { class: 'muted small eb-count', 'aria-live': 'polite' }, t('ebPoints', 0, terms.length));
        const boxes = terms.map((x) => h('label', { class: 'rubric-line' },
          h('input', { type: 'checkbox', onchange: () => { count.textContent = t('ebPoints', boxes.filter((b) => b.querySelector('input').checked).length, terms.length); } }),
          h('span', {}, x.term)));
        body = [ta, h('p', { class: 'quiz-q' }, t('ebSelf')), boxes, count];
      }
      return h('details', { class: 'card explain-back' }, h('summary', {}, t('ebTitle')), body);
    }

    // In a topic module: the suggested next lesson, quiet (the primary stays the
    // situation). From the module screen the module's own next; from a home the
    // subject's next step, as the start card says (another module's title first).
    function nextLevelBtn() {
      if (!place) return null;
      const next = !meta ? null : lessonEndNext(app.state, meta, lesson.id, (params || {}).from === FROM_MODULE);
      if (!next) return null;
      const other = next.moduleId !== meta.id ? metaOf(next.moduleId) : null;
      const at = placeLabel(t, app.lang, next.lessonId);
      const label = other ? [other.title[app.lang] || other.title.en, at].filter(Boolean).join(' · ') : at;
      return h('button', { class: 'btn btn-ghost next-level', onclick: () => app.go('lesson', nextParams(params, { subject, moduleId: next.moduleId, lessonId: next.lessonId })) },
        ico('chevron-right'), ' ', t('nextLevel', label));
    }

    // The done card: the celebration lives inside it (v16 flair); a retake
    // passes quietly with the existing mark.
    function done(res) {
      finished = true;
      const xp = res.xp;
      const c = celebration(app, res, { mark: h('p', { class: 'done-mark' }, ico('graduation-cap')), subject });
      show(h('section', { class: `card lesson-done${c.big ? ' celebrate' : ''}` },
        ...ledByResult(c, [
          h('h2', { class: 'card-title' }, t('lessonPassed')),
          xp ? h('p', { class: 'xp-line xp-rise' }, res.bonusXp ? t('lessonBonusLine', res.partXp, res.bonusXp) : `+${xp} XP`) : h('p', { class: 'muted' }, t('lessonRetake'))]),
        h('p', { class: 'muted small' }, t('lessonComesBack'))),
      planCard(),
      guessCard(),
      explainBack(),
      h('button', { class: 'btn btn-primary btn-big', onclick: () => app.go('situation', nextParams(params, { subject, moduleId, lessonId: lesson.id })) }, ico('drama'), ' ', t('openSituation')),
      nextLevelBtn(),
      h('button', { class: 'btn btn-ghost', onclick: () => app.startSayIt(subject, moduleId, lesson.id) }, ico('mic'), ' ', t('openSayIt')),
      h('button', { class: 'btn btn-ghost', onclick: exit }, t('backToCourse')));
    }

    // v17 Task 19: the first time he opens a lesson at level 2 to 4 of a topic,
    // the level opener comes before the first step. Pressing its button marks
    // it seen and starts the lesson; leaving without pressing leaves it unseen.
    // A level he passed before the openers existed counts as seen. The texts
    // load on demand (from the cache offline); if they cannot, or take longer
    // than OPENER_WAIT, the lesson just starts and the opener waits for next time.
    // A split lesson opens at the first part not done (a passed one at the top); only the first part starts with the guess.
    if (parts) { pi = nextPart(lessonsNow(), lesson.id, partIds); stage = pi === 0 && (lesson.pre || []).length ? 'pre' : 'read'; }
    const topicKey = place ? `${place.moduleId}/${place.topicId}` : null;
    if (!place || !openerDue(app.state, subject, topicKey, place.level, lesson.id)) { draw(); return; }
    openerWithin(() => loadOpeners(subject), OPENER_WAIT).then((openers) => {
      if (seq !== app.navSeq) return;
      const text = openerToShow(app.state, subject, topicKey, place.level, openers, app.lang, lesson.id);
      if (!text) { draw(); return; }
      window.scrollTo(0, 0);
      const nodes = openerCard(app, {
        subject, level: place.level, text,
        onBegin: () => { app.setState(markLevelSeen(app.state, subject, topicKey, place.level)); draw(); },
      });
      main.replaceChildren(placeText ? h('p', { class: 'lesson-place muted small' }, placeText) : null, ...nodes);
      const heading = main.querySelector('.opener-title');
      if (heading && typeof heading.focus === 'function') heading.focus({ preventScroll: true });
    });
  }
}
