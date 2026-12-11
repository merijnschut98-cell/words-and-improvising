// The stage library of the spot-welding films (film split pilot, 11 Dec 2026): the gun and its parts, the loupe, the
// HUD cards and the camera. Each film adds its own scenes (its stage.js, appended to this file by the build; the
// closing of the function is there). A pure function of (scene, u), time-keyed by `beat`. Inlined into the page
// after the anatomy kit (iso-kit functions in scope, shaken to what the stage names) and a preamble from the film
// that defines P (projection), C (world constants, the beat starts and lengths per scene), CAM (one camera move per
// scene), W and H. Every drawn label is tr('nl', 'en'[, width]), 22 units, so the label fit measures it.
/* global P, C, CAM, W, H, iso, pathOf, translateAlong, span, beatStarts */
const STAGE = (() => {
  const svg = document.querySelector('.fp-stage svg');
  const el = (k) => svg.querySelector(`[data-k="${k}"]`);
  const E = {};
  ['world', 'dentsB', 'gunBack', 'hosesLow', 'flowLow', 'lowerEl', 'upperEl', 'capU', 'gunTop', 'hoses', 'flow', 'glow', 'current', 'sparks', 'cutter',
    'lead', 'loupe', 'lclipc', 'lbg', 'lBody', 'lNug', 'lFace', 'lSpat', 'lAlign', 'lRing',
    'biw', 'timeline', 'heat', 'stepper', 'counter', 'imprint', 'rule', 'check'].forEach((k) => { E[k] = el(k); });
  const EN = document.documentElement.getAttribute('lang') === 'en';
  const tr = (nl, en) => (EN ? en : nl);
  const D = JSON.parse(document.getElementById('film-data').textContent);
  const FR = D.scenes.map((sc) => beatStarts(sc, 'nl').map((x) => x / sc.dur));
  const TAU = Math.PI * 2;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const f1 = (v) => (Math.round(v * 10) / 10).toString();
  const num = (v, dec = 0) => { const s = v.toFixed(dec); return EN ? s : s.replace('.', ','); };
  const at = (p) => iso(p, P);
  const show = (e, on) => { const want = on ? '' : 'none'; if (e.style.display !== want) e.style.display = want; };
  const set = (e, html) => { if (e.__h !== html) { e.innerHTML = html; e.__h = html; } };
  const op = (e, v) => { const s = String(Math.round(v * 100) / 100); if (e.__o !== s) { e.style.opacity = s; e.__o = s; } };
  const move = (e, by) => { const t = translateAlong(P, by); if (e.__t !== t) { e.setAttribute('transform', t); e.__t = t; } };
  const pth = (pts, closed = false) => pathOf(pts, closed);
  const seeded = (i) => { const s = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return s - Math.floor(s); };
  const txt = (x, y, text, size = 22, anchor = 'middle', cls = 'fp-label') => `<text class="fp-ink ${cls}" x="${f1(x)}" y="${f1(y)}" font-size="${f1(size)}" text-anchor="${anchor}">${text}</text>`;
  const mark = (d, extra = '') => `<path class="fp-mark" d="${d}"${extra}/>`;
  const line = (x0, y0, x1, y1) => `M${f1(x0)} ${f1(y0)}L${f1(x1)} ${f1(y1)}`;
  const rect = (x, y, w, h, cls = 'fp-card', rx = 10) => `<rect class="${cls}" x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${rx}"/>`;
  const fadeG = (o, body) => (o <= 0.001 ? '' : `<g style="opacity:${o.toFixed(2)}">${body}</g>`);
  const { SB, ST, T, STROKE, DRESS_X, WELDS } = C;
  // units and symbols that read the same in both languages
  const KA = 'kA';
  const DIA = 'Ø';
  const ROOT = '√';

  // which caption beat u falls in, and how far through it (0..1)
  function beat(si, u) {
    const fr = FR[si];
    let k = 0;
    for (let i = 0; i < fr.length; i++) if (u >= fr[i] - 1e-9) k = i;
    const end = k + 1 < fr.length ? fr[k + 1] : 1;
    return { k, p: end > fr[k] ? clamp((u - fr[k]) / (end - fr[k]), 0, 1) : 1 };
  }
  // one weld: close, squeeze, current, hold, open
  function cycle(p) {
    const open = p < 0.2 ? 1 - span(p, 0, 0.2) : p > 0.9 ? span(p, 0.9, 1) : 0;
    const cur = p > 0.35 && p < 0.75 ? 1 : 0;
    return { open, cur, grow: span(p, 0.35, 0.75), done: p >= 0.75, heat: p > 0.35 ? Math.max(0, 1 - Math.max(0, p - 0.75) / 0.2) : 0 };
  }

  // ------------------------------------------------------------ camera
  let camW = W;
  let camNow = { cx: W / 2, cy: H / 2, s: 1 };
  function applyCam(cx, cy, w) {
    camW = w;
    const s = W / w;
    const t = `translate(${f1(W / 2)} ${f1(H / 2)}) scale(${s.toFixed(4)}) translate(${f1(-cx)} ${f1(-cy)})`;
    if (E.world.__t !== t) { E.world.setAttribute('transform', t); E.world.__t = t; }
    camNow = { cx, cy, s };
  }
  // a scene's camera: one move from c.from to c.to over u in a..b; an `intro` scene frames each beat in turn (C.INTRO)
  function camera(si, u) {
    const c = CAM[si];
    if (c.intro) {
      const { k, p } = beat(si, u);
      const from = C.INTRO[Math.max(0, k - 1)];
      const to = C.INTRO[k];
      const e = span(p, 0, 0.3);
      applyCam(lerp(from[0], to[0], e), lerp(from[1], to[1], e), lerp(from[2], to[2], e));
      return;
    }
    const kk = span(u, c.a ?? 0, c.b ?? 1);
    applyCam(lerp(c.from[0], c.to[0], kk), lerp(c.from[1], c.to[1], kk), lerp(c.from[2], c.to[2], kk));
  }
  const toHud = (p) => { const [x, y] = at(p); return [(x - camNow.cx) * camNow.s + W / 2, (y - camNow.cy) * camNow.s + H / 2]; };

  // ------------------------------------------------------------ the world's live parts
  function dentSvg(x) {
    const ring = (r, z) => { const pts = []; for (let i = 0; i < 20; i++) { const a = (i / 20) * TAU; pts.push(at([x + Math.cos(a) * r, Math.sin(a) * r, z])); } return pth(pts, true); };
    return `<path class="fp-dent" d="${ring(5.2, ST + 0.05)}"/><path class="fp-hatch" d="${ring(3.2, ST + 0.06)}"/>`;
  }
  function sparksSvg(o, amount, clockS) {
    if (amount <= 0.01) return '';
    const n = Math.round(10 + 34 * amount);
    const lines = [];
    for (let i = 0; i < n; i++) {
      const a = seeded(i) * TAU;
      const life = (clockS * (1.6 + seeded(i + 9)) + seeded(i + 3)) % 1;
      const reach = (14 + 46 * seeded(i + 5)) * (0.5 + 0.5 * amount);
      const r0 = 6 + reach * life;
      const r1 = r0 + 4 + 8 * amount;
      const lift = 10 * life * (1 - life) * 4 * seeded(i + 7);
      const pt = (r) => at([o[0] + Math.cos(a) * r, o[1] + Math.sin(a) * r, o[2] + lift + (r - 6) * 0.15]);
      lines.push(pth([pt(r0), pt(r1)]));
    }
    return `<path class="fp-spark" d="${lines.join('')}"/>`;
  }
  function glowSvg(o, v) {
    if (v <= 0.01) return '';
    const [x, y] = at(o);
    return `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(14 * v)}" ry="${f1(9 * v)}" fill="url(#fp-glow)" style="opacity:${v.toFixed(2)}"/>`;
  }
  function flowSvg(list, gx, clockS) {
    return list.map((h) => `<path class="fp-flow" style="stroke-dashoffset:${f1(-clockS * 14)}" d="${pth(h.map(([x, y, z]) => at([x + gx, y, z])))}"/>`).join('');
  }
  function currentSvg(gx, clockS) {
    return `<path class="fp-cur" style="stroke-dashoffset:${f1(-clockS * 16)}" d="${pth([at([gx, 0, ST + 36]), at([gx, 0, SB - 22])])}"/>`;
  }
  function cutterSvg(spin) {
    const c = [DRESS_X, 0, ST + 0.1];
    const ring = (r) => { const pts = []; for (let i = 0; i < 28; i++) { const a = (i / 28) * TAU; pts.push(at([c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r, c[2]])); } return pth(pts, true); };
    const blades = [0, 1, 2].map((i) => { const a = spin + (i / 3) * TAU; return pth([at([c[0] + Math.cos(a) * 3, Math.sin(a) * 3, c[2]]), at([c[0] + Math.cos(a) * 11, Math.sin(a) * 11, c[2]])]); }).join('');
    return `<path class="fp-disp" d="${ring(12)}"/><path class="fp-hatch" d="${blades}"/><path class="fp-frame" d="${ring(4.5)}"/>`;
  }

  // ------------------------------------------------------------ the loupe: a section through the tips and the sheets
  // o: { wear 0..1 (mushroom), nug mm, grow 0..1, spat 0..1, stick, align 0..1, cutter, face, tag, min mm, label }
  const MM = 10; // px per mm in the loupe
  // a cap in section: the tip face (half-width a mm), a mushroom lip when worn,
  // a 45° flank out to the body (Ø16), the body running out of the loupe
  function capPath(cx, yF, isUpper, a) {
    const s = isUpper ? -1 : 1;
    const A = a * MM;
    const Lp = Math.max(0, a - 3) * 0.7 * MM;
    const R = 8 * MM;
    const h1 = Lp * 0.45;
    const h2 = h1 + (R - A - Lp) * 0.8;
    const pts = [[cx - A, yF], [cx + A, yF], [cx + A + Lp, yF + s * h1], [cx + R, yF + s * h2], [cx + R, yF + s * 200], [cx - R, yF + s * 200], [cx - R, yF + s * h2], [cx - A - Lp, yF + s * h1]];
    return `M${pts.map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L')}Z`;
  }
  // section hatch over a box, clipped to a path
  function hatched(id, d, cls, x0, y0, w, h, step, dir) {
    const lines = [];
    for (let k = -h; k < w; k += step) lines.push(dir > 0 ? line(x0 + k, y0 + h, x0 + k + h, y0) : line(x0 + k, y0, x0 + k + h, y0 + h));
    return `<clipPath id="${id}"><path d="${d}"/></clipPath><path class="${cls}" d="${d}"/><path class="fp-hatch" clip-path="url(#${id})" d="${lines.join('')}"/>`;
  }
  // a label on a plate, centred at (x, y)
  const tag = (x, y, w, text) => `<rect class="fp-hud-bg" x="${f1(x - w / 2)}" y="${f1(y - 21)}" width="${f1(w)}" height="30" rx="5"/>${txt(x, y, text, 22, 'middle', 'fp-label')}`;
  function loupeSvg(cx, cy, r, o) {
    const t = 1.2 * MM;
    const a = 3 + 0.75 * (o.wear || 0);
    const body = [];
    const box = (x, y, w, h) => `M${f1(x)} ${f1(y)}h${f1(w)}v${f1(h)}h${f1(-w)}Z`;
    // sheets (or the dresser's cutter plate)
    if (o.cutter) {
      body.push(hatched('fp-hc', box(cx - r, cy - t, 2 * r, 2 * t), 'fp-steel2', cx - r, cy - t, 2 * r, 2 * t, 8, 1));
      body.push(`<path class="fp-mark" d="${line(cx - 6 * MM, cy - t, cx + 6 * MM, cy - t)}${line(cx - 6 * MM, cy + t, cx + 6 * MM, cy + t)}"/>`);
      body.push(tag(cx + r * 0.34, cy + 7, 104, tr('frees', 'cutter')));
    } else {
      body.push(hatched('fp-hl', box(cx - r, cy, 2 * r, t), 'fp-steel', cx - r, cy, 2 * r, t, 7, 1));
      body.push(hatched('fp-hu', box(cx - r, cy - t, 2 * r, t), 'fp-steel2', cx - r, cy - t, 2 * r, t, 7, -1));
    }
    // caps: copper in section, each with its cooling-water bore
    const dx = (o.align || 0) * 1.6 * MM;
    const rot = (o.align || 0) * 7;
    const bore = (y, h) => `<rect class="fp-hud-bg" x="${f1(cx - 2.5 * MM)}" y="${f1(y)}" width="${f1(5 * MM)}" height="${f1(h)}" rx="3"/><path class="fp-flow" d="${line(cx, y + 4, cx, y + h - 4)}"/>`;
    const upper = `<g transform="translate(${f1(dx)} 0) rotate(${f1(rot)} ${f1(cx)} ${f1(cy - t)})">${hatched('fp-hcu', capPath(cx, cy - t, true, a), 'fp-cu', cx - r, cy - r, 2 * r, r - t, 9, 1)}${bore(cy - t - 4 * MM - 150, 150)}</g>`;
    const lower = hatched('fp-hcl', capPath(cx, cy + t, false, a), 'fp-cu', cx - r, cy + t, 2 * r, r, 9, 1) + bore(cy + t + 4 * MM, 150);
    body.push(upper, lower);
    set(E.lBody, body.join(''));
    // the nugget
    let nug = '';
    const g = o.grow ?? 1;
    if (g > 0.01 && !o.cutter) {
      const d = o.nug * g;
      const rx = (d / 2) * MM * (o.align ? 1 - 0.18 * o.align : 1);
      const ry = Math.min(t * 0.78, rx * 0.42) * (o.stick ? 0.6 : 1);
      const ncx = cx + dx * 0.4;
      nug = `<ellipse class="${(o.hot ?? 0) > 0.3 ? 'fp-nug' : 'fp-nugc'}" cx="${f1(ncx)}" cy="${f1(cy)}" rx="${f1(rx)}" ry="${f1(ry)}"/>`;
      if (o.tag) nug += tag(ncx, cy + t + 33, 150, o.tag);
      // the minimum lens of the rule 4 × √t: two dashed marks across the sheets
      if (o.min) nug += mark(line(ncx - (o.min / 2) * MM, cy - t - 6, ncx - (o.min / 2) * MM, cy + t + 6) + line(ncx + (o.min / 2) * MM, cy - t - 6, ncx + (o.min / 2) * MM, cy + t + 6), ' style="stroke-dasharray:3 3;stroke-width:2"');
    }
    set(E.lNug, nug);
    // the tip face and the current through it
    let face = '';
    if (o.face) {
      const y0 = cy - t;
      const n = 7;
      const lines = [];
      for (let i = 0; i < n; i++) { const x = cx - a * MM * 0.9 + (i / (n - 1)) * a * MM * 1.8; lines.push(line(x, y0 - 1.5 * MM, x, cy + t + 1.5 * MM)); }
      face = `<path class="fp-cur" style="stroke-dashoffset:${f1(-o.clock * 20)}" d="${lines.join('')}"/>`
        + mark(line(cx - a * MM, y0 - 3.4 * MM, cx + a * MM, y0 - 3.4 * MM) + line(cx - a * MM, y0 - 2.6 * MM, cx - a * MM, y0 - 4.2 * MM) + line(cx + a * MM, y0 - 2.6 * MM, cx + a * MM, y0 - 4.2 * MM))
        + tag(cx, y0 - 3.4 * MM - 9, 128, `${DIA}${num(2 * a, a > 3.01 ? 1 : 0)} mm`);
    }
    set(E.lFace, face);
    // expulsion: molten drops squirt out along the interface
    let sp = '';
    if ((o.spat || 0) > 0.01) {
      const drops = [];
      for (let i = 0; i < 22; i++) {
        const side = i % 2 ? 1 : -1;
        const life = ((o.clock || 0) * (1.3 + seeded(i)) + seeded(i + 4)) % 1;
        const x = cx + side * ((o.nug / 2) * MM + life * (r - (o.nug / 2) * MM) * 1.1);
        const y = cy + (seeded(i + 8) - 0.5) * 30 * life;
        drops.push(`<circle class="fp-drop fp-ink" cx="${f1(x)}" cy="${f1(y)}" r="${f1(1.6 + 1.4 * (1 - life))}"/>`);
      }
      sp = fadeG(o.spat, `<path class="fp-spark" d="${line(cx - r, cy, cx - (o.nug / 2) * MM, cy)}${line(cx + (o.nug / 2) * MM, cy, cx + r, cy)}"/>${drops.join('')}`);
    }
    set(E.lSpat, sp);
    set(E.lAlign, o.align ? fadeG(o.align, mark(line(cx, cy - r, cx, cy + r), ' style="stroke-dasharray:4 4"') + mark(line(cx + dx - Math.sin(rot * Math.PI / 180) * r, cy - r, cx + dx, cy - t))) : '');
    set(E.lRing, `<circle class="fp-frame" cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}"/>${o.label ? tag(cx, cy + r - 42, 164, o.label) : ''}`);
  }
  function placeLoupe(cx, cy, r) {
    for (const e of [E.lclipc, E.lbg]) { e.setAttribute('cx', cx); e.setAttribute('cy', cy); e.setAttribute('r', r); }
  }
  function leadTo(p, cx, cy, r) {
    const [tx, ty] = toHud(p);
    const ang = Math.atan2(ty - cy, tx - cx);
    set(E.lead, `<path class="fp-mark" d="${line(tx, ty, cx + Math.cos(ang) * r, cy + Math.sin(ang) * r)}"/><circle class="fp-ink" cx="${f1(tx)}" cy="${f1(ty)}" r="2.5"/>`);
  }

  // ------------------------------------------------------------ HUD cards
  // body-in-white: a car body seen from the side, its welds appearing
  const BIW = { x: 318, y: 26, w: 304, h: 214 };
  const carPts = [[14, 132], [10, 104], [26, 92], [70, 86], [104, 58], [150, 50], [196, 52], [232, 82], [272, 90], [290, 104], [288, 132]];
  const wheel = (cx) => `M${cx - 26} 132A26 26 0 0 1 ${cx + 26} 132`;
  const BIW_DOTS = (() => {
    const out = [];
    const seg = (a, b, n) => { for (let i = 0; i < n; i++) out.push([lerp(a[0], b[0], (i + 0.5) / n), lerp(a[1], b[1], (i + 0.5) / n)]); };
    seg([84, 132], [210, 132], 14); seg([104, 60], [196, 54], 10); seg([70, 88], [104, 60], 4); seg([196, 54], [232, 82], 4);
    seg([148, 52], [150, 128], 8); seg([106, 62], [100, 128], 7); seg([228, 82], [232, 128], 5); seg([26, 94], [70, 88], 5); seg([234, 84], [286, 102], 5);
    seg([16, 120], [52, 132], 3); seg([254, 132], [286, 124], 3);
    return out;
  })();
  function biwSvg(p, o) {
    const { x, y, w, h } = BIW;
    const tx = (q) => [x + 6 + q[0], y + 34 + q[1] * 0.9];
    const outline = carPts.map(tx);
    const n = Math.round(BIW_DOTS.length * p);
    const dots = BIW_DOTS.slice(0, n).map((q) => { const [a, b] = tx(q); return `<circle class="fp-ink" cx="${f1(a)}" cy="${f1(b)}" r="1.9"/>`; }).join('');
    const count = Math.round(lerp(0, 4500, p) / 50) * 50;
    const fmt = (v) => (EN ? v.toLocaleString('en-GB') : String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '.'));
    return fadeG(o, rect(x, y, w, h) + `<path class="fp-trace" d="${pth(outline)}"/><g transform="translate(${x + 6} ${y + 34}) scale(1 0.9)"><path class="fp-mark" d="${wheel(60)}${wheel(232)}"/></g>`
      + dots + txt(x + w / 2, y + h - 16, `${fmt(count)} ${tr('punten', 'welds')}`, 22) + txt(x + 14, y + 28, tr('body-in-white', 'body-in-white'), 22, 'start', 'fp-small'));
  }
  // squeeze, weld, hold: force and current against time, with a playhead
  const CARD = { x: 322, y: 268, w: 312, h: 124 };
  function timelineSvg(p, o) {
    const { x, y, w, h } = CARD;
    const x0 = x + 16;
    const x1 = x + w - 16;
    const yb = y + h - 36;
    const ph = [0, 0.2, 0.35, 0.75, 0.9, 1];
    const X = (q) => lerp(x0, x1, q);
    const force = pth([[X(0), yb], [X(0.12), yb], [X(0.2), yb - 38], [X(0.9), yb - 38], [X(0.97), yb]]);
    const cur = pth([[X(0), yb], [X(0.35), yb], [X(0.35), yb - 54], [X(0.75), yb - 54], [X(0.75), yb], [X(1), yb]]);
    const lab = [[tr('knijpen', 'squeeze', 100), 0.13], [tr('stroom', 'weld', 100), 0.55], [tr('houden', 'hold', 100), 0.86]];
    return fadeG(o, rect(x, y, w, h) + `<path class="fp-grid" d="${ph.slice(1, 5).map((q) => line(X(q), y + 40, X(q), yb)).join('')}${line(x0, yb, x1, yb)}"/>`
      + `<path class="fp-trace2" d="${force}"/><path class="fp-trace" d="${cur}"/>`
      + lab.map(([s, q]) => txt(X(q), yb + 26, s, 22, 'middle', 'fp-small')).join('')
      + txt(X(0.55), y + 30, `${num(9.5, 1)} ${KA} · 300 ms`, 22, 'middle', 'fp-small')
      + mark(line(X(p), y + 40, X(p), yb + 2), ' style="stroke-width:2"'));
  }
  function heatSvg(p, o) {
    const { x, y, w, h } = CARD;
    const yb = y + h - 36;
    const bar = (bx, v, lab, cls) => `<rect class="${cls}" x="${f1(bx)}" y="${f1(yb - v)}" width="34" height="${f1(v)}"/>${txt(bx + 17, yb - v - 8, lab, 22, 'middle', 'fp-small')}`;
    const g1 = lerp(34, 38, span(p, 0.2, 0.6));
    const g2 = lerp(34, 41, span(p, 0.2, 0.6));
    return fadeG(o, rect(x, y, w, h) + `<path class="fp-grid" d="${line(x + 14, yb, x + w - 14, yb)}"/>`
      + bar(x + 36, 34, '100', 'fp-meter') + bar(x + 76, g1, `${Math.round(100 + 10 * span(p, 0.2, 0.6))}`, 'fp-fill')
      + bar(x + 176, 34, '100', 'fp-meter') + bar(x + 216, g2, `${Math.round(100 + 21 * span(p, 0.2, 0.6))}`, 'fp-fill')
      + txt(x + 73, yb + 26, tr('stroom', 'current', 120), 22, 'middle', 'fp-small') + txt(x + 213, yb + 26, tr('warmte', 'heat', 120), 22, 'middle', 'fp-small'));
  }
  // the stepper: current in steps against welds since dressing; it drops back when the tips are dressed.
  // box: the card; p: how much of the 750 welds is drawn; extra: a dashed line at a current beyond the chart (kA);
  // sub: a line under the title (the tip face of the beat)
  function stepperSvg(box, p, o, extra, sub) {
    const { x, y, w, h } = box;
    const x0 = x + 72;
    const x1 = x + w - 16;
    const y0 = y + (sub ? 84 : 52);
    const yb = y + h - 38;
    const top = extra ? 15 : 11;
    const I = (kA) => lerp(yb - 6, y0 + 6, (kA - 8.6) / (top - 8.6));
    const N = (n) => lerp(x0, x1, n / 750);
    const pts = [];
    for (let c = 0; c < 3; c++) {
      for (let s = 0; s < 5; s++) {
        const n0 = c * 250 + s * 50;
        const kA = 9 * Math.pow(1 + (0.5 / 6) * (s / 4), 2);
        pts.push([N(n0), I(kA)], [N(n0 + 50), I(kA)]);
      }
    }
    const shown = pts.filter(([px]) => px <= lerp(x0, x1, p) + 0.01);
    if (shown.length && shown[shown.length - 1][0] < lerp(x0, x1, p)) shown.push([lerp(x0, x1, p), shown[shown.length - 1][1]]);
    const ex = extra ? mark(line(x0, I(extra), x1, I(extra)), ' style="stroke-dasharray:5 4"') + txt(x1, I(extra) - 8, `${num(extra, 1)} ${KA}`, 22, 'end', 'fp-small') : '';
    return fadeG(o, rect(x, y, w, h) + `<path class="fp-grid" d="${line(x0, I(9), x1, I(9))}${line(x0, I(10.6), x1, I(10.6))}${line(x0, yb, x1, yb)}${line(x0, y0, x0, yb)}"/>`
      + txt(x0 - 8, I(9) + 8, num(9, 1), 22, 'end', 'fp-small') + txt(x0 - 8, I(10.6) + 8, num(10.6, 1), 22, 'end', 'fp-small')
      + txt(x + 14, y + 30, KA, 22, 'start', 'fp-small') + txt(x1, y + 30, tr('punten sinds frezen', 'welds since dressing', 250), 22, 'end', 'fp-small')
      + [250, 500].map((n) => txt(N(n), yb + 28, String(n), 22, 'middle', 'fp-small')).join('')
      + (sub ? txt(x + 14, y + 62, sub, 22, 'start', 'fp-label') : '')
      + (shown.length > 1 ? `<path class="fp-trace" d="${pth(shown)}"/>` : '') + ex);
  }
  // the weld counter of the control: welds since the last dressing, out of 200
  function counterSvg(n, o) {
    const x = 366;
    const y = 22;
    const label = n >= 200 ? tr('FREZEN', 'DRESS', 130) : `${String(n).padStart(3, '0')} / 200`;
    return fadeG(o, rect(x, y, 256, 100, 'fp-card') + rect(x + 14, y + 44, 228, 44, 'fp-disp', 4)
      + txt(x + 14, y + 30, tr('puntenteller', 'weld counter', 228), 22, 'start', 'fp-small')
      + txt(x + 128, y + 76, label, 28, 'middle', 'fp-mono'));
  }
  // the tip imprint on carbon paper: a good one is round and true to size, a bad one oval and off-centre
  function imprintSvg(p, o) {
    const x = 380;
    const y = 26;
    const w = 244;
    const h = 196;
    const good = span(p, 0.05, 0.35);
    const bad = span(p, 0.45, 0.75);
    const ring = (cx, cy, rx, ry) => `<ellipse class="fp-print" cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(rx)}" ry="${f1(ry)}"/>`;
    const ref = (cx, cy) => `<circle class="fp-zone2" cx="${cx}" cy="${cy}" r="26"/>${mark(line(cx - 32, cy, cx + 32, cy) + line(cx, cy - 32, cx, cy + 32), ' style="opacity:.5"')}`;
    return fadeG(o, `<path class="fp-paper" d="M${x} ${y}h${w}v${h - 14}l-14 14h-${w - 14}z"/>`
      + ref(x + 64, y + 90) + ref(x + 180, y + 90)
      + fadeG(good, ring(x + 64, y + 90, 26, 26)) + fadeG(bad, ring(x + 188, y + 94, 30, 21))
      + fadeG(good, txt(x + 64, y + 148, tr('rond', 'round', 110), 22, 'middle', 'fp-small') + txt(x + 64, y + 176, tr('op maat', 'true size', 112), 22, 'middle', 'fp-small'))
      + fadeG(bad, txt(x + 180, y + 148, tr('ovaal', 'oval', 110), 22, 'middle', 'fp-small') + txt(x + 180, y + 176, tr('scheef', 'skewed', 112), 22, 'middle', 'fp-small'))
      + txt(x + 14, y + 28, tr('kapafdruk', 'tip imprint', 200), 22, 'start', 'fp-small'));
  }
  // the lens rule: the minimum lens is 4 × √t, t the thinnest sheet; k picks what the beat shows
  function ruleSvg(k, o) {
    const { x, y, w, h } = { x: 322, y: 262, w: 312, h: 134 };
    const row = (i, body, vis) => fadeG(vis, txt(x + 16, y + 62 + 30 * i, body, 22, 'start', 'fp-small'));
    const rows = [
      [tr('1 mm → 4 mm', '1 mm → 4 mm'), k === 1 ? 1 : 0],
      [`2 mm → ${num(5.7, 1)} mm`, k === 1 ? 1 : 0],
      [tr('soms 5 × √t', 'sometimes 5 × √t', 280), k === 1 ? 1 : 0],
      [tr('proefstuk breken', 'break a test piece', 280), k === 2 ? 1 : 0],
      [tr('of ultrageluid', 'or ultrasound', 280), k === 2 ? 1 : 0],
      [tr('t = dunste plaat', 't = thinnest sheet', 280), k === 0 ? 1 : 0],
    ];
    const head = k === 0 ? `4 × ${ROOT}t` : k === 1 ? tr('lens minstens', 'lens at least', 280) : tr('lens meten', 'measure the lens', 280);
    return fadeG(o, rect(x, y, w, h) + txt(x + 16, y + 32, head, 26, 'start', 'fp-label') + rows.map(([body, vis], i) => row(k === 0 ? 0 : i % 3, body, vis)).join(''));
  }
  // the order of a good setter: tips, dresser, water, alignment, force, and only then the current
  function checkSvg(p, o) {
    const x = 322;
    const y = 24;
    const w = 312;
    const h = 232;
    const items = [tr('kappen', 'tips', 280), tr('frees', 'dresser', 280), tr('koelwater', 'cooling water', 280), tr('uitlijning', 'alignment', 280), tr('tangkracht', 'gun force', 280), tr('dan de stroom', 'then the current', 280)];
    const rows = items.map((s, i) => fadeG(span(p, i * 0.14, i * 0.14 + 0.08), txt(x + 16, y + 68 + 28 * i, `${i + 1}  ${s}`, 22, 'start', i === 5 ? 'fp-label' : 'fp-small'))).join('');
    return fadeG(o, rect(x, y, w, h) + txt(x + 16, y + 32, tr('eerst controleren', 'check first', 280), 22, 'start', 'fp-label') + rows);
  }

  // ------------------------------------------------------------ the gun, the loupe and the world, from one state
  // s: { gx, gz, open, cur, spat, flow, currentOn, capOff, capO, cutSpin, done: [weld indices], loupe: { on, ... } }
  function drawWorld(si, u, clockS, s) {
    for (const key of ['gunBack', 'hosesLow', 'lowerEl', 'gunTop', 'hoses']) move(E[key], [s.gx, 0, s.gz]);
    move(E.upperEl, [s.gx, 0, s.gz + s.open * STROKE]);
    move(E.capU, [s.gx + s.capOff, 0, s.gz + s.open * STROKE]);
    op(E.capU, s.capO);
    set(E.dentsB, s.done.filter((i, j, a) => a.indexOf(i) === j && !(s.cur > 0 && WELDS[i] === s.gx)).map((i) => dentSvg(WELDS[i])).join(''));
    const tip = [s.gx, 0, SB + T];
    set(E.glow, glowSvg(tip, s.cur));
    set(E.sparks, sparksSvg(tip, s.spat, clockS));
    set(E.current, s.currentOn ? currentSvg(s.gx, clockS) : '');
    set(E.flowLow, s.flow ? flowSvg(C.HOSES.slice(0, 2), s.gx, clockS) : '');
    set(E.flow, s.flow ? flowSvg(C.HOSES.slice(2), s.gx, clockS) : '');
    set(E.cutter, s.cutter ? cutterSvg(s.cutSpin) : '');
    const lp = s.loupe;
    show(E.loupe, lp.on);
    show(E.lead, lp.on);
    if (lp.on) {
      placeLoupe(lp.cx, lp.cy, lp.r);
      loupeSvg(lp.cx, lp.cy, lp.r, lp);
      leadTo(tip, lp.cx, lp.cy, lp.r);
    }
  }
  // the state of a scene before its own rules: the gun parked at the last weld, open, nothing lit
  const base = (done) => ({ gx: WELDS[7], gz: 0, open: 1, cur: 0, spat: 0, flow: false, currentOn: false, capOff: 0, capO: 1, cutSpin: 0, cutter: false, done: [...done], loupe: { on: false } });
  const LOUPE = { cx: 470, cy: 150, r: 112 };
  // what a scene shows: the HUD pieces in `keys` are on, every other one of `all` off (reset when the scene changes)
  let shown = -1;
  function scene(si, all, keys) {
    if (si === shown) return;
    shown = si;
    for (const key of all) if (E[key]) show(E[key], keys.includes(key));
  }
