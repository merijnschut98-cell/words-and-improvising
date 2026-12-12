// The module screen (v17): the home of one module. The big picture first (the
// intro film, or the blurb when there is none; a text intro folds after its first
// paragraph), then the one button that continues, the topics with their level paths,
// the level tests and the medal.
import { h } from './dom.js';
import { ico } from './icons.js';
import { metaOf, fieldOf, SUBJECTS, isComing } from '../content/courses/index.js';
import { phaseOf } from '../content/courses/maps/index.js';
import { STRINGS } from '../i18n.js';
import { introSeen, markIntroSeen, openerText, introTextOf } from '../core/course.js';
import { loadOpeners, loadIntroTexts } from '../content/courses/index.js';
import { openerInline } from './opener.js';
import { pathModel } from './pathmap.js';
import { filmStep, introFilm, closeFilms, filmButton } from './film.js';
import { guideIntro, guideIntroSeen } from './flairui.js';
import { drillTile } from './home.js';
import { speakModuleModel, comingTopicsOf } from '../core/speakmodules.js';
import { topicsSection, moduleEnd, levelTestRows, continueButton } from './coursehome.js';

// The module of an id, or null (a deep link or a restored session may point at
// one that no longer exists).
export const moduleFor = (moduleId) => metaOf(moduleId) || null;

// What the screen shows, from the state and the index alone. Pure.
export function moduleModel(state, meta, lang) {
  const l = lang === 'en' ? 'en' : 'nl';
  const path = pathModel(state, meta, l);
  const en = meta.title.en;
  // D2: the DMAIC phase of a road module, as a pill over the title ("Define · Intake").
  const ph = phaseOf(meta.id);
  const title = meta.title[l] || meta.title.en;
  const phaseName = ph && (ph.id === 'all' ? STRINGS[l].phaseAll : (ph.label[l] || ph.label.en));
  return {
    // a module named after its phase (Measure, Analyse in English) shows the phase once, not "Measure · Measure"
    phase: ph ? (phaseName === title ? phaseName : STRINGS[l].phasePill(phaseName, title)) : null,
    title: meta.title[l] || meta.title.en,
    // In Dutch, the English name too: he needs both words at work.
    titleEn: l === 'nl' && en && en !== meta.title.nl ? en : null,
    blurb: meta.blurb[l] || meta.blurb.en,
    field: fieldOf(meta.id),
    // The field's own film: reachable from inside the field (12 Dec), not as a list on the subject home.
    fieldFilm: (fieldOf(meta.id) || {}).film || null,
    hasIntro: !!introFilm(meta),
    introSeen: introSeen(state, meta.id),
    topics: path.topics,
    next: path.next,
  };
}

// The paragraphs of a text introduction (UI phase 5, F8): the first stays open, the rest and the start line sit
// behind "Read more" so the path and the continue button are not pushed off the phone. One paragraph and no
// start line: no fold. The paragraphs stay in the page (a closed fold hides them, it does not remove them).
export function introFold(app, paragraphs, start) {
  const [first, ...rest] = paragraphs;
  const more = [...rest.map((p) => h('p', { class: 'module-intro-p' }, p)), start ? h('p', { class: 'module-intro-p module-intro-start' }, start) : null].filter(Boolean);
  return h('div', { class: 'module-intro-body' },
    h('p', { class: 'module-intro-p' }, first),
    more.length ? h('details', { class: 'intro-more' }, h('summary', { class: 'intro-more-sum' }, app.t('introMore')), ...more) : null);
}

// A module without an intro film opens with a short text introduction: the
// blurb at once, then (when the text file has loaded) what the module is about,
// its topics in order and where to start. A failed load leaves the blurb.
function textIntro(app, meta, model, blurb) {
  const sec = h('section', { class: 'module-intro module-intro-text' },
    h('h2', { class: 'topic-title module-intro-title' }, app.t('moduleIntro')), blurb());
  loadIntroTexts().then((texts) => {
    const ps = introTextOf(texts, meta.id, app.lang);
    if (!ps.length) return;
    const first = meta.topics[0];
    const topic = first.title[app.lang] || first.title.en;
    sec.replaceChildren(
      h('h2', { class: 'topic-title module-intro-title' }, app.t('moduleIntro')),
      introFold(app, ps, STRINGS[app.lang === 'en' ? 'en' : 'nl'].introStart(topic)));
  }, () => {});
  return sec;
}

// A Speaking module's topics still to be written: a quiet list under the written ones, never a button.
export function comingTopicsList(app, meta) {
  const list = comingTopicsOf(meta, app.lang);
  if (!list.length) return null;
  return h('section', { class: 'topics-coming', 'aria-labelledby': 'topics-coming-title' },
    h('h3', { class: 'topic-title', id: 'topics-coming-title' }, app.t('topicsComingTitle')),
    h('ul', { class: 'coming-list' }, list.map((x) => h('li', { class: 'coming-row muted' }, x.title))));
}

// The drills of a Speaking module under its topics, as on the old home: the same tile, the same round.
export function moduleDrills(app, meta) {
  if (meta.subject !== 'speak') return null;
  const { drills } = speakModuleModel(app.state, meta);
  if (!drills.length) return null;
  return h('section', { class: 'module-drills', 'aria-labelledby': 'module-drills-title' },
    h('h3', { class: 'topic-title', id: 'module-drills-title' }, app.t('moduleDrills')),
    h('div', { class: 'drill-grid' }, drills.map((d) => drillTile(app, d.drill))));
}

export function renderModule(app, { subject, moduleId } = {}, root) {
  const meta = moduleFor(moduleId);
  // A module that no longer exists: the course home of the subject he came
  // from, or home when that is unknown too.
  if (!meta) { if (SUBJECTS.includes(subject)) app.setSubject(subject); else app.go('home'); return; }
  // A module still to come (Speaking pilot) has nothing to open: its subject's home, where it is listed.
  if (isComing(meta)) { app.setSubject(meta.subject); return; }
  const t = app.t;
  const model = moduleModel(app.state, meta, app.lang);
  const blurb = () => h('p', { class: 'module-blurb-text' }, model.blurb);

  // Andon stands beside the heading with one line; the video's end lights his
  // top segment in place. With the guide off the heading stands alone.
  const heading = h('h2', { class: 'topic-title module-intro-title' }, t('moduleIntro'));
  const andon = model.hasIntro ? guideIntro(app, meta, heading) : null;
  const intro = model.hasIntro
    ? h('section', { class: 'module-intro' },
      andon || heading,
      filmStep(app, { film: meta.intro }, null, {
        text: blurb,
        onSeen: () => { app.setState(markIntroSeen(app.state, meta.id)); guideIntroSeen(andon); },
      }))
    : textIntro(app, meta, model, blurb);

  // The info button on a level of the path reads that level's opener again,
  // inline under the topic's path. It never changes what is seen. A second tap
  // on the same button (or Close) puts it away and the focus back on the button.
  const topicsEl = topicsSection(app, meta, { next: model.next, topics: model.topics }, (topic, level, btn) => {
    const slot = topicsEl.querySelector(`.opener-slot[data-topic="${topic.id}"]`);
    if (!slot) return;
    // Only this topic's buttons: another topic's card may stay open.
    const close = () => {
      slot.replaceChildren();
      slot.parentNode.querySelectorAll('.path-info').forEach((b) => b.setAttribute('aria-expanded', 'false'));
      if (typeof btn.focus === 'function') btn.focus();
    };
    if (btn.getAttribute('aria-expanded') === 'true') { close(); return; }
    loadOpeners(meta.subject).then((openers) => {
      const text = openerText(openers, `${meta.id}/${topic.id}`, level, app.lang);
      if (!text) return;
      const card = openerInline(t, { level, text, onClose: close });
      slot.replaceChildren(card.el);
      slot.parentNode.querySelectorAll('.path-info').forEach((b) => b.setAttribute('aria-expanded', b === btn ? 'true' : 'false'));
      if (typeof card.title.focus === 'function') card.title.focus({ preventScroll: true });
    }, () => {});
  });
  root.append(h('main', { class: 'screen module-screen' },
    h('button', { class: 'btn btn-quiet small lesson-back', onclick: () => app.setSubject(meta.subject) },
      ico('chevron-left'), ' ', t('backToCourse')),
    h('header', { class: 'module-head' },
      model.phase ? h('p', { class: 'module-phase' }, model.phase) : null,
      h('h1', { class: 'module-screen-title' }, model.title),
      model.titleEn ? h('p', { class: 'term-en module-en-line', lang: 'en', 'aria-hidden': 'true' }, model.titleEn) : null,
      model.field ? h('p', { class: 'module-field muted small' }, model.field.title[app.lang] || model.field.title.en) : null,
      model.fieldFilm ? h('div', { class: 'field-film' },
        filmButton(app, model.fieldFilm, null, { video: true, labelKey: 'fieldFilmWatch', text: () => h('p', { class: 'muted small' }, model.field.blurb[app.lang] || model.field.blurb.en) })) : null),
    intro,
    // The next step sits right under the intro (UI phase 5, F8), not after the path and the tests.
    continueButton(app, meta, model.next, 'btn btn-primary module-continue'),
    topicsEl,
    comingTopicsList(app, meta),
    moduleDrills(app, meta),
    levelTestRows(app, meta),
    moduleEnd(app, meta)));
  // Leaving the screen closes an open film, as in a lesson.
  return () => closeFilms();
}
