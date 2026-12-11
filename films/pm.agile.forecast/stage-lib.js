// The stage library of the forecasting films (film split, step 1, 11 Dec 2026): the text and shape helpers of the
// panel's cards, the camera, the row of labelled boxes and the board's notes. Each film adds its own cards and charts
// (its stage.js, appended to this file by the build; the closing of the function is there). A pure function of
// (scene, u), time-keyed by the Dutch beat starts. Inlined into the page after the anatomy kit and a preamble from the
// film that defines C (the panel's blocks, the strip's parts, the board's note grid, the week cells, the data of the
// charts), CAM (one camera move per scene), W and H. Moves are placed per Dutch caption beat (beatStarts), so the
// video's narration timing (films/_kit/beatwarp.js) keeps them in step. The panel at the top right gets one card per
// scene, each block in its own cue group (o[key] goes into data-k "p_<key>"), all text at 22 units (a video film); a
// card that needs more room turns a page within its scene. The strip along the bottom carries the scene's chart.
// done; one item ages in test), the week strip its marks.
/* global C, CAM, W, H, span, beatStarts */
const STAGE = (() => {
  const svg = document.querySelector('.fp-stage svg');
  const E = {};
  svg.querySelectorAll('[data-k]').forEach((el) => { E[el.getAttribute('data-k')] = el; });
  const D = JSON.parse(document.getElementById('film-data').textContent);
  const NL = document.documentElement.getAttribute('lang') !== 'en';
  const tr = (nl, en) => (NL ? nl : en);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const f1 = (v) => (Math.round(v * 10) / 10).toString();
  const set = (e, html) => { if (e.__h !== html) { e.innerHTML = html; e.__h = html; } };
  const move = (e, t) => { if (e.__t !== t) { e.setAttribute('transform', t); e.__t = t; } };
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const txt = (x, y, t, cls = 'pm-txt', anchor = 'start') => `<text class="${cls}" x="${f1(x)}" y="${f1(y)}" font-size="22" text-anchor="${anchor}">${esc(t)}</text>`;
  const rect = (x, y, w, h, cls, r = 6) => `<rect class="${cls}" x="${f1(x)}" y="${f1(y)}" width="${f1(Math.max(0, w))}" height="${f1(Math.max(0, h))}" rx="${r}"/>`;
  const path = (d, cls) => `<path class="${cls}" d="${d}"/>`;
  const op = (a, body) => (a <= 0.01 || !body ? '' : a >= 0.999 ? body : `<g style="opacity:${a.toFixed(2)}">${body}</g>`);
  const X0 = 340;
  const X1 = 620;
  const CW = X1 - X0;
  const card = (y, h, cls = 'pm-card') => rect(X0 - 6, y, CW + 12, h, cls, 8);
  // lines of [text, class] from y down, 26 apart
  const lines = (y, list, x = X0) => list.map(([t, cls], i) => (t ? txt(x, y + i * 26, t, cls || 'pm-txt') : '')).join('');
  // a card from y with a first line in bold (accent when hot) and more lines below
  const box = (y, head, rest, hot = false) => {
    const more = rest.map((t) => (Array.isArray(t) ? t : [t])).filter(([t]) => t);
    return card(y, 20 + 26 * (more.length + 1), hot ? 'pm-hot' : 'pm-card') + lines(y + 28, [[head, hot ? 'pm-on' : 'pm-big'], ...more], X0 + 4);
  };
  // b at or after beat k: 1; before: 0; in beat k: the eased progress from a to c
  const at = (b, p, k, a = 0.05, c = 0.3) => (b > k ? 1 : b < k ? 0 : span(p, a, c));
  // a page of the card that shows from beat k0 and gives way at beat k1 (-1: never)
  const page = (b, p, k0, k1) => (b < k0 ? 0 : b === k0 && k0 > 0 ? span(p, 0.02, 0.2) : b < k1 || k1 < 0 ? 1 : b === k1 ? 1 - span(p, 0, 0.12) : 0);
  const DIA = tr('schema', 'diagram');
  const EX = tr('voorbeeld', 'example');

  function beatOf(si, u) {
    const sc = D.scenes[si];
    const fr = beatStarts(sc, 'nl').map((x) => x / sc.dur);
    let b = 0;
    for (let i = 0; i < fr.length; i++) if (u >= fr[i] - 1e-9) b = i;
    const a0 = fr[b];
    const a1 = b + 1 < fr.length ? fr[b + 1] : 1;
    return { b, p: clamp((u - a0) / Math.max(1e-6, a1 - a0), 0, 1) };
  }
  function camera(si, u) {
    const c = CAM[si];
    const kk = span(u, 0, 1);
    const cx = lerp(c.from[0], c.to[0], kk);
    const cy = lerp(c.from[1], c.to[1], kk);
    const s = lerp(c.from[2], c.to[2], kk);
    move(E.world, `translate(${f1(cx)} ${f1(cy)}) scale(${s.toFixed(4)}) translate(${f1(-cx)} ${f1(-cy)})`);
  }

  const BASE = 386;
  // a row of labels laid out by their length (about 13 units a lower-case
  // character at 22 units, bold; 16 a capital), centred in the strip, arrows
  // between them, each in a box
  const wOf = (t) => [...t].reduce((a, ch) => a + (/[A-Z%]/.test(ch) ? 16 : /[ ?.,:]/.test(ch) ? 7 : 13), 0);
  const row = (items, hot = -1) => {
    const gap = 46;
    const ws = items.map((t) => wOf(t) + 20);
    let x = 320 - (ws.reduce((a, v) => a + v, 0) + gap * (items.length - 1)) / 2;
    return items.map((t, i) => {
      const w = ws[i];
      let out = '';
      if (i > 0) out += path(`M${f1(x - 32)} 345h18M${f1(x - 19)} 340l5 5l-5 5`, 'pm-line');
      out += rect(x, 326, w, 38, i === hot ? 'pm-barhot' : 'pm-blk', 5) + txt(x + w / 2, 352, t, 'pm-big', 'middle');
      x += w + gap;
      return out;
    }).join('');
  };

  // ---------------------------------------------------------------- the board's notes and the weeks
  const N = C.NOTES;
  const note = (c, r, cls) => { const u = N.u0 + c * N.du; const v = N.v0 + r * N.dv; return `<rect class="${cls}" x="${f1(u)}" y="${f1(v)}" width="${N.w}" height="${N.h}" rx=".6"/>`; };
  const col = (c, n, cls) => { let s = ''; for (let r = 0; r < n; r++) s += note(c, r, typeof cls === 'function' ? cls(r) : cls); return s; };
  const cell = (i, cls) => { const [a, bb, c, d] = C.CELLS[i]; return `<rect class="${cls}" x="${f1(a)}" y="${f1(bb)}" width="${f1(c - a)}" height="${f1(d - bb)}"/>`; };
