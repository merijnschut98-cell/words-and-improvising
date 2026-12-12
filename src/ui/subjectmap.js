// v17: the subject map. One drawn picture of a whole field of study, each
// module a tappable place. `mapSvg` is a pure string (no DOM), so the film kit
// can end a field film on the very same picture; `subjectMap` wraps it for the
// app. Drawn isometric like the guide (azimuth 45°, elevation 30°, three face
// tones, painter's order). Every fill comes from a CSS class, so both themes
// come for free. Progress (UI phase 5) is drawn only when `progress` is given:
// a gauge in each place and a count on each zone; without it the drawing is the
// one the films use.
import { MODULES } from '../content/courses/index.js';
import { pathBox } from '../content/courses/validate.js';

const C = Math.cos(Math.PI / 6);
const S = 0.5;
const f = (n) => Math.round(n * 100) / 100;
const pt = (x, y, z) => `${f((x - y) * C)},${f((x + y) * S - z)}`;

// Where things sit inside a place (view units, from the place's top edge).
const SCALE = 1.2; // objects are drawn small and scaled up
const FLOOR = 44; // the centre of the plinth
const LABEL = 74; // first baseline of the title
const LINE = 17; // line height of the title
const LABEL_FONT_W = 8; // average glyph width at the label size, for wrapping
const MAX_LINES = 4;
// D2: a phase band is BAND_H high and ends 4 units above the places it covers.
const BAND_H = 16;
const BAND_UP = 20;
// The phone layout (map.phone, drawn when the card is narrower than PHONE_BELOW
// px): fewer places per row and a taller picture, so the labels can be bigger.
export const PHONE_BELOW = 460;
const PHONE_GLYPH = 0.58; // average glyph width in em, generous so a line never leaves its place
const PHONE_LINES = 3;

// A box w × d from z0 to z1, its centre at (ox, oy). Tone set k: t (plain),
// p (plinth) or m (a mark in the accent colour). Top, left (y+), right (x+).
function box(w, d, z0, z1, ox = 0, oy = 0, k = 't') {
  const a = w / 2;
  const b = d / 2;
  const P = (x, y, z) => pt(x + ox, y + oy, z);
  return [
    `<path class="${k}-left" d="M${P(-a, b, z0)} L${P(a, b, z0)} L${P(a, b, z1)} L${P(-a, b, z1)} Z"/>`,
    `<path class="${k}-right" d="M${P(a, b, z0)} L${P(a, -b, z0)} L${P(a, -b, z1)} L${P(a, b, z1)} Z"/>`,
    `<path class="${k}-top" d="M${P(-a, -b, z1)} L${P(a, -b, z1)} L${P(a, b, z1)} L${P(-a, b, z1)} Z"/>`,
  ].join('');
}

// The small fixed set of objects, each standing on a plinth (z 0..3), drawn
// back to front. Reused across the map.
const OBJECTS = {
  desk: () => [
    box(3, 3, 3, 13, -12, -7), box(3, 3, 3, 13, 12, -7), box(3, 3, 3, 13, -12, 7), box(3, 3, 3, 13, 12, 7),
    box(32, 20, 13, 16), box(9, 7, 16, 19, -7, -1, 'm'), box(7, 5, 16, 17, 8, 3),
  ],
  board: () => [
    box(4, 4, 3, 9), box(32, 3, 9, 28),
    box(7, 1.4, 21, 26, -10, 2.2, 'm'), box(7, 1.4, 21, 26, 0, 2.2, 'm'), box(7, 1.4, 21, 26, 10, 2.2, 'm'),
    box(7, 1.4, 14, 19, -10, 2.2, 'm'), box(7, 1.4, 14, 19, 0, 2.2, 'm'),
  ],
  whiteboard: () => [
    box(2.5, 2.5, 3, 10, -13, 0), box(2.5, 2.5, 3, 10, 13, 0), box(30, 2.5, 10, 27),
    box(20, 1, 22, 23.6, -2, 1.8, 'm'), box(14, 1, 18, 19.6, -5, 1.8, 'm'), box(9, 1, 14, 15.6, -7, 1.8, 'm'),
  ],
  gate: () => [
    box(5, 5, 3, 25, -15, 0), box(30, 2.6, 18, 22.5, 0, 0, 'm'), box(5, 5, 3, 25, 15, 0),
  ],
  server: () => [
    box(24, 20, 3, 11), box(24, 20, 11, 19), box(24, 20, 19, 27),
    box(3, 1.2, 5.5, 7.5, -8, 10.6, 'm'), box(3, 1.2, 13.5, 15.5, -8, 10.6, 'm'), box(3, 1.2, 21.5, 23.5, -8, 10.6, 'm'),
  ],
  'road-stop': () => [
    box(3, 3, 3, 27), box(20, 2, 16, 28, 0, 0, 'm'),
  ],
  contract: () => [
    box(28, 34, 3, 5), box(26, 32, 5, 7, 1, -1), box(24, 30, 7, 9, 2, -2),
    box(14, 1.6, 9, 9.6, 1, -8, 'm'), box(14, 1.6, 9, 9.6, 1, -3, 'm'), box(9, 9, 9, 14, 7, 8, 'm'),
  ],
  dashboard: () => [
    box(8, 8, 3, 11), box(32, 4, 11, 28),
    box(5, 1.5, 14, 18, -10, 3.2, 'm'), box(5, 1.5, 14, 21, -3.5, 3.2, 'm'), box(5, 1.5, 14, 25, 3.5, 3.2, 'm'), box(5, 1.5, 14, 20, 10, 3.2, 'm'),
  ],
  handshake: () => [
    box(13, 13, 3, 18, -11, 0), box(10, 7, 12, 17, 0, 0, 'm'), box(13, 13, 3, 18, 11, 0),
  ],
  // The Engineering objects (v17), built from the same boxes and drawn back to front.
  conveyor: () => [
    box(3, 3, 3, 9, -14, 0), box(3, 3, 3, 9, 14, 0), box(34, 10, 9, 12),
    box(6, 6, 12, 18, -10, 0), box(6, 6, 12, 16, 1, 0, 'm'), box(6, 6, 12, 19, 12, 0),
  ],
  machine: () => [
    box(30, 22, 3, 10), box(8, 10, 10, 28, -9, -4), box(18, 8, 22, 28, 2, -4), box(6, 6, 10, 15, 6, 5, 'm'),
  ],
  press: () => [
    box(30, 20, 3, 8), box(3, 3, 8, 24, -12, -7), box(3, 3, 8, 24, 12, -7), box(26, 14, 14, 18, 0, 0, 'm'),
    box(3, 3, 8, 24, -12, 7), box(3, 3, 8, 24, 12, 7), box(30, 18, 24, 28),
  ],
  weld: () => [
    box(15, 24, 3, 7, -9, 0), box(15, 24, 3, 7, 9, 0), box(4, 24, 7, 9, 0, 0, 'm'), box(3, 3, 9, 26, -7, 8),
  ],
  beam: () => [
    box(4, 14, 3, 10, -13, 0), box(4, 14, 3, 10, 13, 0), box(32, 12, 10, 13), box(32, 3, 13, 21), box(32, 12, 21, 24), box(6, 6, 24, 29, 0, 0, 'm'),
  ],
  tank: () => [
    box(6, 4, 14, 19, 12, 0), box(20, 20, 3, 25), box(21, 21, 12, 15, 0, 0, 'm'), box(3, 3, 25, 29, 0, 0),
  ],
  pump: () => [
    box(30, 14, 3, 6), box(12, 10, 6, 16, -8, 0), box(10, 10, 6, 14, 8, 0, 'm'), box(3, 3, 14, 22, 8, 0), box(3, 3, 6, 12, 15, 5),
  ],
  motor: () => [
    box(20, 12, 3, 13, -3, 0), box(5, 10, 5, 11, -15, 0, 'm'), box(9, 3, 6, 9, 11, 0), box(20, 16, 3, 5, -3, 0),
  ],
  pylon: () => [
    box(11, 11, 3, 12), box(8, 8, 12, 22), box(3, 3, 22, 31), box(32, 2, 26, 28), box(22, 2, 19, 21),
    box(2, 2, 20, 26, -14, 0, 'm'), box(2, 2, 20, 26, 14, 0, 'm'), box(2, 2, 13, 19, -9, 0, 'm'), box(2, 2, 13, 19, 9, 0, 'm'),
  ],
  transformer: () => [
    box(3, 16, 3, 14, -14, 0), box(22, 18, 3, 16), box(24, 5, 16, 21, 0, -5),
    box(3, 3, 16, 25, -7, 3, 'm'), box(3, 3, 16, 25, 0, 3, 'm'), box(3, 3, 16, 25, 7, 3, 'm'),
  ],
  cabinet: () => [
    box(30, 14, 3, 26), box(8, 1, 6, 22, -9, 7.5), box(8, 1, 6, 22, 0, 7.5), box(8, 1, 6, 22, 9, 7.5), box(3, 1, 23, 25, 0, 7.6, 'm'),
  ],
  arm: () => [
    box(16, 16, 3, 8), box(5, 5, 8, 24, -2, 0), box(20, 4, 22, 26, 7, 0), box(3, 3, 14, 22, 15, 0, 'm'),
  ],
  lock: () => [
    box(3, 3, 16, 25, -6, 0), box(3, 3, 16, 25, 6, 0), box(15, 3, 25, 28), box(20, 12, 3, 16), box(3, 1, 7, 12, 0, 6.2, 'm'),
  ],
};

export const MAP_OBJECTS = Object.keys(OBJECTS);

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const slug = (id) => String(id).split('.').pop().replace(/[^a-z0-9]/g, '');

// Greedy word wrap to about `max` characters, at most MAX_LINES lines; a title
// that still doesn't fit ends in an ellipsis (the full title stays in aria-label).
function wrap(text, max, maxLines = MAX_LINES) {
  const lines = [];
  let line = '';
  for (const word of String(text).split(/\s+/).filter(Boolean)) {
    if (line && (line + ' ' + word).length > max) { lines.push(line); line = word; } else line = line ? `${line} ${word}` : word;
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    const keep = lines.slice(0, maxLines);
    keep[maxLines - 1] = `${keep[maxLines - 1].replace(/[\s,;:.]+$/, '')}…`;
    return keep;
  }
  return lines;
}

// A title wrapped for a place of width w in the phone layout: three lines at most.
export function wrapLabel(title, w, phone) {
  return wrap(title, Math.max(4, Math.floor(w / (phone.font * PHONE_GLYPH))), PHONE_LINES);
}

const titleOf = (id, lang) => {
  const m = MODULES.find((x) => x.id === id);
  return m ? (m.title[lang] || m.title.en) : id;
};

// The gauge of one place: a short bar that fills from the left as levels are passed and, full, is marked done
// (phone 24 x 4 units, wide 36 x 5). It takes the first spot that is free: on the phone the top right corner, the
// top left corner or centred under the title; on the wide map (big objects, room under the titles) under the title
// first, then the corners; last a corner pushed up to the place's edge. Free means inside the place and clear of every face of the object (`parts`,
// drawn at `cx, cy` and `scale`) and of the phase letter (top left on the phone road). The road runs at the
// object's height, below the corners and above the title, so no spot meets it.
const boxesOf = (parts, cx, cy, scale) => parts.flatMap((s) => [...s.matchAll(/d="([^"]+)"/g)].map((m) => {
  const n = m[1].match(/-?[\d.]+/g).map(Number);
  const xs = n.filter((_, i) => i % 2 === 0).map((v) => cx + v * scale);
  const ys = n.filter((_, i) => i % 2 === 1).map((v) => cy + v * scale);
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
}));
function gaugeSpot(p, gw, gh, { phone, parts, cx, cy, scale, mark, labelBottom }) {
  const top = p.y + (phone ? 6 : 8);
  const under = [f(p.x + (p.w - gw) / 2), labelBottom + (phone ? 4 : 5)];
  const corners = [[p.x + p.w - 8 - gw, top], [p.x + 8, top]];
  const spots = [...(phone ? [...corners, under] : [under, ...corners]), [p.x + p.w - 8 - gw, p.y + 3], [p.x + 8, p.y + 3]];
  const taken = boxesOf(parts, cx, cy, scale);
  if (mark) taken.push([p.x + 1, p.y + 1, p.x + 17, p.y + 17]);
  const free = ([x, y]) => x >= p.x + 4 && x + gw <= p.x + p.w - 4 && y + gh <= p.y + p.h - 2
    && taken.every(([l, t, r, b]) => r < x - 1 || l > x + gw + 1 || b < y - 1 || t > y + gh + 1);
  return spots.find(free) || spots[0];
}
function gauge(p, { done, total }, spotOf, phone) {
  const [gw, gh] = phone ? [24, 4] : [36, 5];
  const [x, y] = spotOf(gw, gh);
  const fill = total ? Math.min(gw, Math.round((gw * done) / total)) : 0;
  return `<g class="map-prog${total && done >= total ? ' is-done' : ''}" aria-hidden="true"><rect class="map-prog-track" x="${x}" y="${y}" width="${gw}" height="${gh}" rx="${gh / 2}"/>`
    + (fill ? `<rect class="map-prog-fill" x="${x}" y="${y}" width="${fill}" height="${gh}" rx="${gh / 2}"/>` : '') + '</g>';
}

// The whole map as one SVG string. `next` lights one place; `interactive` adds
// button semantics for the app (the film kit leaves it off). Pure.
// `progress` = { places: { moduleId: { done, total, label } }, zones: { fieldId: { done, total } } }.
export function mapSvg(full, { lang = 'en', next = null, theme = null, interactive = false, layout = null, progress = null } = {}) {
  // layout 'phone' draws map.phone (when the map has one); the default is untouched.
  const phone = layout === 'phone' && full.phone ? full.phone : null;
  const map = phone ? { subject: full.subject, ...phone } : full;
  const { w, h } = map.view;
  const byId = new Map(map.places.map((p) => [p.module, p]));
  // the phone layout sets its own object size, floor, zone label spot and road arrow; the default keeps the constants
  const scale = phone && phone.scale ? phone.scale : SCALE;
  const floor = phone && phone.floor ? phone.floor : FLOOR;
  const [zdx, zdy] = phone && phone.zoneLabel ? phone.zoneLabel : [16, 18];
  const arrowDx = phone && phone.arrow ? phone.arrow : 40;
  const out = [`<svg class="subject-map${phone ? ' subject-map-phone' : ''}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" focusable="false"${theme ? ` data-theme="${esc(theme)}"` : ''}>`];

  for (const z of map.zones) {
    const box0 = pathBox(z.path) || [0, 0, 0, 0];
    out.push(`<g class="map-zone z-${slug(z.field)}"><path class="map-zone-area" d="${z.path}"/>`
      + `<text class="map-zone-label" x="${box0[0] + zdx}" y="${box0[1] + zdy}">${esc(z.label[lang] || z.label.en)}</text>`
      + (progress && progress.zones && progress.zones[z.field] ? `<text class="map-zone-count" text-anchor="end" x="${box0[2] - zdx}" y="${box0[1] + zdy}">${progress.zones[z.field].done}/${progress.zones[z.field].total}</text>` : '')
      + '</g>');
  }

  // D2: a labelled band over the places of each phase (and of the toolbox), on the wide map
  // only; one band per row a phase has places on. A map without phases draws none.
  if (!phone) {
    const groups = [...(map.phases || []).map((ph) => ({ cls: `map-phase ph-${slug(ph.id)}`, text: ph.letter ? `${ph.letter} · ${ph.label[lang] || ph.label.en}` : (ph.label[lang] || ph.label.en), modules: ph.modules })),
      ...(map.toolbox ? [{ cls: 'map-phase map-toolbox', text: map.toolbox.label[lang] || map.toolbox.label.en, modules: map.toolbox.modules }] : [])];
    for (const g of groups) {
      const rows = new Map();
      for (const p of g.modules.map((id) => byId.get(id)).filter(Boolean)) rows.set(p.y, [...(rows.get(p.y) || []), p]);
      for (const [y, ps] of rows) {
        const x0 = Math.min(...ps.map((p) => p.x));
        const x1 = Math.max(...ps.map((p) => p.x + p.w));
        const by = y - BAND_UP;
        out.push(`<g class="${g.cls}"><rect class="map-phase-band" x="${x0}" y="${by}" width="${x1 - x0}" height="${BAND_H}" rx="${BAND_H / 2}"/>`
          + `<text class="map-phase-label" text-anchor="middle" x="${f((x0 + x1) / 2)}" y="${by + 12}">${esc(g.text)}</text></g>`);
      }
    }
  }
  const letterOf = new Map(phone ? (map.phases || []).filter((ph) => ph.letter).flatMap((ph) => ph.modules.map((m) => [m, ph.letter])) : []);

  for (const [a, b] of map.routes || []) {
    const p = byId.get(a);
    const q = byId.get(b);
    if (!p || !q) continue;
    const d = `M${f(p.x + p.w / 2)} ${p.y + floor} L${f(q.x + q.w / 2)} ${q.y + floor}`;
    out.push(`<path class="map-road" d="${d}"/><path class="map-road-line" d="${d}"/>`);
    if (!map.routes.some(([from]) => from === b)) { // the end of the road: an arrow
      const ex = f(q.x + q.w / 2 + arrowDx);
      const ey = q.y + floor;
      out.push(`<path class="map-road-arrow" d="M${ex} ${ey - 10} L${f(ex + 16)} ${ey} L${ex} ${ey + 10} Z"/>`);
    }
  }

  // Far places first (painter's order): top to bottom, then left to right.
  const order = [...map.places].sort((p, q) => (p.y - q.y) || (p.x - q.x));
  for (const p of order) {
    const title = titleOf(p.module, lang);
    const field = (map.zones.find((z) => {
      const bx = pathBox(z.path);
      return bx && p.x >= bx[0] && p.y >= bx[1] && p.x + p.w <= bx[2] && p.y + p.h <= bx[3];
    }) || {}).field;
    const cx = f(p.x + p.w / 2);
    const lines = phone ? wrapLabel(title, p.w, phone) : wrap(title, Math.floor((p.w + 4) / LABEL_FONT_W));
    const top = phone ? phone.labelTop : LABEL;
    const step = phone ? phone.lineHeight : LINE;
    const prog = progress && progress.places && progress.places[p.module];
    const parts = [box(34, 26, 0, 3, 0, 0, 'p'), ...(OBJECTS[p.draw] || OBJECTS.desk)()];
    const a11y = interactive ? ` role="button" tabindex="0" aria-label="${esc(prog && prog.label ? `${title}, ${prog.label}` : title)}"` : '';
    out.push(`<g class="map-place${p.module === next ? ' is-next' : ''}" data-module="${esc(p.module)}"${a11y}>`
      + `<rect class="map-hit" x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="10"/>`
      + `<g class="map-obj${field ? ` z-${slug(field)}` : ''}" transform="translate(${cx} ${p.y + floor}) scale(${scale})">`
      + `<g class="map-plinth">${parts[0]}</g>${parts.slice(1).join('')}</g>`
      + `<text class="map-label" text-anchor="middle">${lines.map((l, i) => `<tspan x="${cx}" y="${p.y + top + i * step}">${esc(l)}</tspan>`).join('')}</text>`
      + (prog ? gauge(p, prog, (gw, gh) => gaugeSpot(p, gw, gh, { phone: Boolean(phone), parts, cx, cy: p.y + floor, scale, mark: letterOf.has(p.module), labelBottom: p.y + top + (lines.length - 1) * step }), Boolean(phone)) : '')
      + (letterOf.has(p.module) ? `<g class="map-phase-mark" aria-hidden="true"><circle cx="${p.x + 9}" cy="${p.y + 9}" r="6.5"/><text text-anchor="middle" x="${p.x + 9}" y="${f(p.y + 11.9)}">${esc(letterOf.get(p.module))}</text></g>` : '')
      + '</g>');
  }
  out.push('</svg>');
  return out.join('');
}

// The map for the app: the SVG in a wrapper, each place a button. `onPlace`
// gets the module id on click, Enter and Space.
export function subjectMap(app, map, { onPlace, lang, next = null, progress = null } = {}) {
  const wrap = document.createElement('div');
  wrap.className = 'subject-map-wrap';
  const language = lang || (app && app.lang) || (app && app.settings && app.settings.lang) || 'en';
  // Draw (or redraw) the SVG; a redraw keeps the focused place focused.
  const draw = (layout) => {
    const active = document.activeElement;
    const kept = active && wrap.contains(active) && active.closest ? active.closest('.map-place') : null;
    const id = kept && kept.getAttribute('data-module');
    const t = document.createElement('div');
    t.innerHTML = mapSvg(map, { lang: language, next, interactive: true, layout, progress });
    const old = wrap.querySelector('svg.subject-map');
    if (old) old.replaceWith(t.firstElementChild); else wrap.append(t.firstElementChild);
    if (id) { const again = wrap.querySelector(`.map-place[data-module="${id}"]`); if (again) again.focus(); }
  };
  let layout = null;
  draw(layout);
  // A card narrower than PHONE_BELOW gets the phone layout. The observer's first
  // report comes after layout and before the first paint, so the wide drawing is
  // never seen on a phone; later reports (rotation, resize) swap it in place.
  // It watches a ruler of no height rather than the wrapper: a swap changes the
  // wrapper's height, which would report again in the same frame (a "ResizeObserver
  // loop" error). Once the map leaves the page (a report of size 0) it lets go.
  if (map.phone && typeof ResizeObserver !== 'undefined') {
    const ruler = document.createElement('div');
    ruler.className = 'subject-map-ruler';
    ruler.setAttribute('aria-hidden', 'true');
    wrap.prepend(ruler);
    const watch = new ResizeObserver(() => {
      if (!wrap.isConnected) { watch.disconnect(); return; }
      const width = ruler.clientWidth;
      if (!width) return;
      const want = width < PHONE_BELOW ? 'phone' : null;
      if (want !== layout) { layout = want; draw(layout); }
    });
    watch.observe(ruler);
  }
  const fire = (g) => { if (onPlace) onPlace(g.getAttribute('data-module')); };
  wrap.addEventListener('click', (e) => {
    const g = e.target && e.target.closest && e.target.closest('.map-place');
    if (g) fire(g);
  });
  wrap.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ' && e.key !== 'Spacebar') return;
    const g = e.target && e.target.closest && e.target.closest('.map-place');
    if (!g) return;
    e.preventDefault();
    fire(g);
  });
  return wrap;
}
