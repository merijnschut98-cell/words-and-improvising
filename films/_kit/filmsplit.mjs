// Film split checks (design docs/superpowers/plans/2026-12-11-film-split-design.md, section 4): pure functions on
// the built pages, the lessons, the manifest and sw.js, run by tests/filmcontent.test.js. The own film rule on the
// lessons is in src/content/courses/validate.js (filmOwnProblems), which also runs in the content validator.
import { ratchetProblems, SPLIT_FILE } from '../../src/content/courses/validate.js';

export const RENDER_FILE = 'tests/fixtures/render-pending.json';

// Every lesson a page lists must show that page (ratchet staleLessons: the gridbasics trims). One film = one lesson: a lesson film page serves exactly its own lesson, unless every lesson that wires it has
// filmShared. pages: Map id -> film data; lessons: the lessons of one language. pending: film-split-pending.json.
export function filmPageProblems(pages, lessons, pending) {
  const found = new Map();
  const lists = new Map();
  for (const [id, d] of pages) {
    if (d.module !== undefined || d.field !== undefined) continue; // intro and field films serve their module or field
    // whether or not the page is on the ratchet: every lesson it lists must show it
    const lost = d.lessons.find((lid) => !lessons.some((l) => l.id === lid && l.film && l.film.split('#')[0] === id));
    if (lost) lists.set(id, `${id}: lists ${lost}, which does not show it; remove ${lost} from the page's lessons (rebuild)`);
    const wirers = lessons.filter((l) => l.film && l.film.split('#')[0] === id);
    if ((d.lessons.length === 1 && d.lessons[0] === id) || (wirers.length && wirers.every((l) => l.filmShared))) continue;
    found.set(id, `${id}: the page serves ${d.lessons.join(', ')}; one film is one lesson (id ${id}). Split the film, or give every lesson that wires it filmShared`);
  }
  return [...ratchetProblems(SPLIT_FILE, 'staleLessons', pending.staleLessons, lists, 'every lesson its page lists shows it now'),
    ...ratchetProblems(SPLIT_FILE, 'films', pending.films, found, 'it now serves only its own lesson')];
}

// Every referenced film (ids) exists: its page and the SHELL entry, and either a video (manifest entry with a poster and
// nl and en captions, all on disk and in the SHELL) or an entry in render-pending.json, exactly while it has no video.
export function filmExistProblems(ids, { dir, sw, manifest, pending, exists }) {
  const errs = [];
  const need = (file, who) => {
    if (!exists(file)) errs.push(`${who}: ${file} missing`);
    if (!sw.includes(`'${file}'`)) errs.push(`${who}: ${file} missing from sw.js SHELL`);
  };
  for (const id of ids) {
    need(`${dir}/${id}.html`, id);
    const m = manifest.films[id];
    const listed = pending.includes(id);
    if (!m && !listed) errs.push(`${id}: has no video and is not in ${RENDER_FILE}; render it, or list it there until it is rendered`);
    if (m && listed) errs.push(`${id}: has a video: remove it from ${RENDER_FILE}`);
    if (!m) continue;
    need(m.poster, id);
    for (const lang of ['nl', 'en']) {
      if (!m[lang]) errs.push(`${id}: no ${lang} video in the manifest`);
      else need(m[lang].vtt, id);
    }
  }
  for (const id of pending) if (!ids.includes(id)) errs.push(`remove ${id} from ${RENDER_FILE}: no lesson, module or field wires it`);
  return errs;
}

// No orphans: every page and manifest entry is wired (wired: Set of film ids from lessons, module intros and fields).
// files: names in the film directory and in the SHELL; a caption or poster of a film with no manifest entry is an orphan too.
export function orphanProblems(pageIds, manifestIds, wired, files = []) {
  const stray = [...new Set(files)].filter((f) => /\.(nl\.vtt|en\.vtt|jpg)$/.test(f) && !manifestIds.includes(f.replace(/\.(nl\.vtt|en\.vtt|jpg)$/, '')));
  return [
    ...stray.map((f) => `${f} has no manifest entry; delete it from the film directory and the SHELL`),
    ...pageIds.filter((id) => !wired.has(id)).map((id) => `page ${id} is wired by no lesson, module intro or field; wire it or delete it`),
    ...manifestIds.filter((id) => !wired.has(id)).map((id) => `manifest entry ${id} is wired by no lesson, module intro or field; delete it`),
  ];
}
