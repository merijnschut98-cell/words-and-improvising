// The stage of the film "Hoe een fout ontstaat / How a defect forms": a pure
// function of (scene, u). Inlined into the page after the anatomy kit (iso-kit
// functions in scope), a preamble from build.mjs that defines P (projection),
// C (world constants, the model, the beat cameras), W and H, and the kit's
// audio warp.
//
// The world is an open mould half lying parting face up, so the melt, its flow
// front and every defect are drawn per frame on the parting plane (z = 0);
// beside it a cover warps on a measuring plate. Cards over it are drawn in
// stage space. The beat on screen (and how far through it) comes from the
// caption beat starts, so a move lands on the line that names it.
/* global P, C, W, H, iso, pathOf, translateAlong, span, beatStarts, warpU, introBeat, introCamera */
const STAGE = (() => {
  const svg = document.querySelector('.fp-stage svg');
  const E = {};
  svg.querySelectorAll('[data-k]').forEach((el) => { E[el.getAttribute('data-k')] = el; });
  const EN = document.documentElement.getAttribute('lang') === 'en';
  const tx = (nl, en) => (EN ? en : nl);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const f1 = (v) => (Math.round(v * 10) / 10).toString();
  const num = (v, dec = 0) => {
    const [i, d] = Math.abs(v).toFixed(dec).split('.');
    const grouped = i.length >= 4 ? i.replace(/\B(?=(\d{3})+(?!\d))/g, EN ? ',' : '.') : i;
    return (v < 0 ? '−' : '') + grouped + (d ? (EN ? '.' : ',') + d : '');
  };
  const at = (p) => iso(p, P);
  const show = (e, on) => { const want = on ? '' : 'none'; if (e.style.display !== want) e.style.display = want; };
  const set = (e, html) => { if (e.__h !== html) { e.innerHTML = html; e.__h = html; } };
  const attr = (e, name, v) => { if (e['__' + name] !== v) { e.setAttribute(name, v); e['__' + name] = v; } };
  const move = (e, by) => attr(e, 'transform', translateAlong(P, by));
  const fade = (e, a) => { const v = String(Math.round(clamp(a, 0, 1) * 100) / 100); if (e.style.opacity !== v) e.style.opacity = v; };
  const M = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${f1(x)} ${f1(y)}`).join('');
  const mark = (d, cls = 'fp-mark', extra = '') => (d ? `<path class="${cls}" d="${d}"${extra}/>` : '');
  // world helpers on a plane z
  const onZ = (pts, z, closed = true) => pathOf(pts.map(([x, y]) => at([x, y, z])), closed);
  const ringXY = (cx, cy, r, n = 20) => Array.from({ length: n }, (_, i) => [cx + r * Math.cos((i / n) * Math.PI * 2), cy + r * Math.sin((i / n) * Math.PI * 2)]);
  // stage-space text and shapes (cards); sizes are stage units, 640 wide
  const T = (x, y, text, size = 20, anchor = 'middle', cls = 'fp-label') => `<text class="fp-ink fp-tx ${cls}" x="${f1(x)}" y="${f1(y)}" font-size="${size}" text-anchor="${anchor}">${text}</text>`;
  const card = (x, y, w, h, r = 12) => `<rect class="fp-hud-bg" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/><rect class="fp-frame" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
  const R = (x, y, w, h, cls, rx = 3) => `<rect class="${cls}" x="${f1(x)}" y="${f1(y)}" width="${f1(Math.max(0, w))}" height="${f1(Math.max(0, h))}" rx="${rx}"/>`;
  const head = (x0, y0, x1, y1, len) => {
    const dx = x1 - x0;
    const dy = y1 - y0;
    const d = Math.hypot(dx, dy) || 1;
    const ux = dx / d;
    const uy = dy / d;
    return `M${f1(x1 - ux * len - uy * len * 0.55)} ${f1(y1 - uy * len + ux * len * 0.55)}L${f1(x1)} ${f1(y1)}L${f1(x1 - ux * len + uy * len * 0.55)} ${f1(y1 - uy * len - ux * len * 0.55)}`;
  };
  const arrow = (x0, y0, x1, y1, len = 9, cls = 'fp-arrow') => mark(`M${f1(x0)} ${f1(y0)}L${f1(x1)} ${f1(y1)}${head(x0, y0, x1, y1, len)}`, cls);
  let camW = W;
  const wArrow = (a, b, cls = 'fp-arrow') => { const [x0, y0] = at(a); const [x1, y1] = at(b); return arrow(x0, y0, x1, y1, (8 * camW) / W, cls); };
  const tick = (x, y) => mark(`M${f1(x)} ${f1(y)}l6 6l12 -14`, 'fp-arrow');

  // ------------------------------------------------------------ the melt in the cavity
  const { CAV, RUN, GATE, PIN, RIBS, VENTS } = C;
  const GX = CAV.x0; // the gate, centre of the radial flow
  const LFULL = Math.hypot(CAV.x1 - CAV.x0, CAV.y1);
  const RUN_SHARE = 0.08;
  const Lof = (F) => (F <= RUN_SHARE ? 0 : ((F - RUN_SHARE) / (1 - RUN_SHARE)) * LFULL);
  const Fof = (L) => RUN_SHARE + (L / LFULL) * (1 - RUN_SHARE);
  const PIN_BACK = PIN.x + PIN.r;
  // the front at height y for flow length L: radial from the gate, lagging in the pin's shadow
  function frontX(y, L) {
    if (Math.abs(y) >= L) return null;
    let x = GX + Math.sqrt(L * L - y * y);
    if (x > PIN_BACK) x -= 22 * Math.exp(-((y / PIN.r) ** 2)) * clamp(1 - (x - PIN_BACK) / 55, 0, 1);
    return Math.min(CAV.x1, Math.max(GX, x));
  }
  const YS = Array.from({ length: 49 }, (_, i) => CAV.y0 + ((CAV.y1 - CAV.y0) * i) / 48);
  function meltSvg(F, solid) {
    if (F <= 0) return '';
    let d = '';
    // runner, from the sprue puller to the gate
    const xr = lerp(RUN.x0, GATE.x1, clamp(F / RUN_SHARE, 0, 1));
    d += onZ(ringXY(RUN.x0, 0, 6.2, 16), 0.02);
    d += onZ([[RUN.x0, -RUN.h], [Math.min(xr, RUN.x1), -RUN.h], [Math.min(xr, RUN.x1), RUN.h], [RUN.x0, RUN.h]], 0.02);
    if (xr > GATE.x0) d += onZ([[GATE.x0, -GATE.h], [xr, -GATE.h], [xr, GATE.h], [GATE.x0, GATE.h]], 0.02);
    const L = Lof(F);
    let front = '';
    if (L > 0.5) {
      const ym = Math.min(L, CAV.y1);
      const pts = [[GX, -ym]];
      const fr = [];
      let run = [];
      for (const y of YS) {
        if (Math.abs(y) > ym) continue;
        const x = frontX(y, L);
        pts.push([x, y]);
        if (x < CAV.x1 - 0.3 && x > GX + 0.3) run.push([x, y]); else if (run.length) { fr.push(run); run = []; }
      }
      if (run.length) fr.push(run);
      pts.push([GX, ym]);
      d += onZ(pts, 0.02);
      front = fr.filter((r) => r.length > 1).map((r) => onZ(r, 0.06, false)).join('');
    }
    const so = solid > 0 ? `<path class="fp-solid" style="opacity:${(0.85 * solid).toFixed(2)}" d="${d}"/>` : '';
    return { melt: `<path class="fp-melt" d="${d}"/>${so}`, front };
  }
  // air still in the cavity ahead of the front, as stipple
  const AIR = (() => { const out = []; for (let x = 52; x <= 98; x += 5.5) for (let y = -46; y <= 46; y += 6.5) out.push([x + ((y * 7) % 3), y]); return out; })();
  function airSvg(L, push = 0) {
    const pts = AIR.filter(([x, y]) => { const f = frontX(y, L); return f === null ? x > GX + L + 4 : x > f + 3; })
      .map(([x, y]) => [x + push * (VENTS.some((v) => Math.abs(v - y) < 8) ? 30 : 0), y]);
    return pts.map(([x, y]) => { const [sx, sy] = at([x, y, 0.1]); return `<circle class="fp-airdot" cx="${f1(sx)}" cy="${f1(sy)}" r="1"/>`; }).join('');
  }
  const blob = (cx, cy, r, seed) => ringXY(cx, cy, 1, 14).map(([x, y], i) => [cx + (x - cx) * r * (0.75 + 0.35 * Math.sin(i * 2.3 + seed)), cy + (y - cy) * r * (0.75 + 0.35 * Math.cos(i * 1.7 + seed))]);
  const burnSvg = (a) => (a > 0.02 ? [[CAV.x1 - 4, CAV.y0 + 4, 1], [CAV.x1 - 4, CAV.y1 - 4, 2], [CAV.x1 - 3, 22, 3]].map(([x, y, s]) => `<path class="fp-burn" style="opacity:${(0.9 * a).toFixed(2)}" d="${onZ(blob(x, y, 2 + 5 * a, s), 0.08)}"/>`).join('') : '');
  // flash: a thin fin out of the cavity onto the parting face at the worn corner
  const FC = [CAV.x1, CAV.y0];
  function flashSvg(a) {
    if (a <= 0.02) return '';
    const [cx, cy] = FC;
    const pts = [[cx - 30, cy], [cx - 24, cy - 6 * a], [cx - 10, cy - 14 * a], [cx + 6 * a, cy - 17 * a], [cx + 16 * a, cy - 8 * a], [cx + 17 * a, cy + 8], [cx + 9 * a, cy + 22], [cx, cy + 30], [cx, cy]];
    return `<path class="fp-film" d="${onZ(pts, 0.12)}"/>`;
  }
  const wearSvg = (a) => (a > 0.02 ? `<path class="fp-wear" d="${onZ(blob(FC[0] + 2, FC[1] - 2, 6 + 17 * a, 0.6), 0.04)}"/>` : '');
  // silver streaks fanning out from the gate
  function splaySvg(a) {
    if (a <= 0.02) return '';
    const segs = [];
    for (let i = 0; i < 11; i++) {
      const ang = -0.95 + (1.9 * i) / 10;
      const r0 = 10 + (i % 3) * 5;
      const r1 = r0 + (26 + ((i * 13) % 22)) * a;
      segs.push(onZ([[GX + r0 * Math.cos(ang), r0 * Math.sin(ang)], [GX + r1 * Math.cos(ang), r1 * Math.sin(ang)]], 0.1, false));
    }
    return `<path class="fp-splay" d="${segs.join('')}"/>`;
  }
  // the weld line behind the core pin, once the two fronts have met
  function weldSvg(L) {
    const xf = frontX(0, L);
    if (xf === null || xf < PIN_BACK + 3) return '';
    const x1 = Math.min(xf - 1, 72);
    return x1 > PIN_BACK + 1 ? mark(onZ([[PIN_BACK + 0.5, 0], [x1, 0]], 0.1, false), 'fp-mark fp-weld') : '';
  }
  const ribSvg = () => RIBS.map((x) => `<path class="fp-zone" d="${onZ([[x, CAV.y0], [x + 6, CAV.y0], [x + 6, CAV.y1], [x, CAV.y1]], 0.1)}"/>`).join('');
  const clogSvg = () => VENTS.map((y) => `<path class="fp-clog" d="${onZ([[CAV.x1, y - 5], [CAV.x1 + 14, y - 5], [CAV.x1 + 14, y + 5], [CAV.x1, y + 5]], 0.03)}"/>`).join('');
  // holding pressure: arrows push melt in through the gate
  const packSvg = (a) => (a > 0.02 ? `<g style="opacity:${a.toFixed(2)}">${wArrow([RUN.x0 + 8, 0, 3], [GATE.x0 - 2, 0, 3])}${[-22, 0, 22].map((y) => wArrow([GX + 8, y * 0.3, 3], [GX + 40, y, 3])).join('')}</g>` : '');

  // ------------------------------------------------------------ the cover on the measuring plate
  const PC = { x: 336, y: 0 }; // its centre
  function partSvg(bow, fibres) {
    const N = 20;
    const t = 4;
    const z0 = C.MP_TOP;
    const xs = Array.from({ length: N + 1 }, (_, i) => -100 + (200 * i) / N);
    const zb = (x) => z0 + bow * (x / 100) ** 2;
    const P3 = (x, y, z) => at([PC.x + x, PC.y + y, z]);
    const topPts = [...xs.map((x) => P3(x, -50, zb(x) + t)), ...xs.slice().reverse().map((x) => P3(x, 50, zb(x) + t))];
    const frontPts = [...xs.map((x) => P3(x, 50, zb(x))), ...xs.slice().reverse().map((x) => P3(x, 50, zb(x) + t))];
    const endPts = [P3(100, -50, zb(100)), P3(100, 50, zb(100)), P3(100, 50, zb(100) + t), P3(100, -50, zb(100) + t)];
    let s = `<path class="fp-ps" d="${pathOf(frontPts, true)}"/><path class="fp-ps" d="${pathOf(endPts, true)}"/><path class="fp-pt" d="${pathOf(topPts, true)}"/>`;
    // the hole and the gate vestige on top
    s += `<path class="fp-mark" d="${pathOf(ringXY(-20, 0, 12, 20).map(([x, y]) => P3(x, y, zb(x) + t + 0.05)), true)}"/>`;
    if (fibres > 0) {
      const segs = [];
      for (let y = -40; y <= 40; y += 10) for (let x = -94 + ((y / 10) % 2 ? 6 : 0); x < 90; x += 16) segs.push(pathOf([P3(x, y, zb(x) + t + 0.1), P3(x + 9, y, zb(x + 9) + t + 0.1)]));
      s += `<path class="fp-fibre" style="opacity:${fibres.toFixed(2)}" d="${segs.join('')}"/>`;
    }
    return s;
  }

  // ------------------------------------------------------------ cards
  const CX = 380;
  const CWD = 250;
  function sinkBase() {
    return card(CX, 14, CWD, 330) + T(CX + CWD / 2, 44, tx('doorsnede over een rib', 'section through a rib'), 20, 'middle', 'fp-small');
  }
  // the wall over a rib: the skin freezes inward, the hot core keeps shrinking and pulls a dent
  function sinkBody(p) {
    const x0 = CX + 22;
    const x1 = CX + CWD - 22;
    const rx0 = CX + CWD / 2 - 26;
    const rx1 = CX + CWD / 2 + 26;
    const y0 = 104;
    const y1 = 146;
    const yb = 300;
    const dent = 15 * span(p, 0.25, 0.95);
    const yTop = (x) => y0 + dent * Math.exp(-(((x - (rx0 + rx1) / 2) / 30) ** 2));
    const topEdge = [];
    for (let x = x0; x <= x1 + 0.1; x += 6) topEdge.push([x, yTop(x)]);
    const outline = [...topEdge, [x1, y1], [rx1, y1], [rx1, yb], [rx0, yb], [rx0, y1], [x0, y1]];
    const s0 = 3 + 9 * span(p, 0, 0.8);
    let s = `<path class="fp-shape2" d="${M(outline)}Z"/>`;
    // the hot core: what is still molten inside the frozen skin
    const core = [];
    const wallCore = y1 - s0 > y0 + s0 + dent * 0.6;
    if (wallCore) {
      for (let x = x0 + s0; x <= x1 - s0 + 0.1; x += 6) core.push([x, yTop(x) + s0]);
      core.push([x1 - s0, y1 - s0], [rx1 - s0, y1 - s0]);
    } else core.push([rx1 - s0, (y0 + y1) / 2 + dent * 0.7]);
    core.push([rx1 - s0, yb - s0], [rx0 + s0, yb - s0]);
    if (wallCore) core.push([rx0 + s0, y1 - s0], [x0 + s0, y1 - s0]); else core.push([rx0 + s0, (y0 + y1) / 2 + dent * 0.7]);
    s += `<path class="fp-hot" d="${M(core)}Z"/>`;
    // the shrinking core pulls the skin above it down: the dent
    const xm = (rx0 + rx1) / 2;
    s += arrow(xm, y0 + dent + 10, xm, 196, 7);
    s += T(x0, y0 - 14, dent > 4 ? tx('deukje', 'dent') : '', 20, 'start', 'fp-big') + (dent > 4 ? mark(M([[x0 + 64, y0 - 18], [xm - 12, y0 + dent * 0.6]]), 'fp-dash') : '');
    s += T(x0, y1 + 34, tx('huid', 'skin'), 20, 'start');
    s += T(rx1 + 8, 226, tx('hete kern', 'hot core'), 20, 'start');
    return s;
  }
  const voidBody = (a) => (a > 0.02 ? `<ellipse class="fp-bore" cx="${CX + CWD / 2}" cy="244" rx="${f1(7 * a)}" ry="${f1(14 * a)}"/>${T(CX + CWD - 16, 318, tx('vacuümbel', 'void'), 20, 'end', 'fp-big')}${mark(M([[CX + CWD - 60, 300], [CX + CWD / 2 + 8, 254]]), 'fp-dash')}` : '');
  function shrinkBody(p, kb = 9) {
    let s = card(CX, 76, CWD, 310) + T(CX + CWD / 2, 106, tx('krimp per richting', 'shrinkage per direction'), 20, 'middle', 'fp-small');
    const x = CX + 40;
    const y = 128;
    const w = 170;
    const h = 86;
    const e = span(p, 0.1, 0.7);
    // the steel (dashed) and the part after shrinking, the difference drawn 25 × enlarged
    s += R(x, y, w, h, 'fp-dash', 3);
    const dl = ((C.STEEL.L - C.PART.L) / C.SH.L) * 25 * w * e;
    const dw = ((C.STEEL.W - C.PART.W) / C.SH.W) * 25 * h * e;
    s += R(x + dl / 2, y + dw / 2, w - dl, h - dw, 'fp-shape', 3);
    s += mark([0, 1, 2, 3, 4].map((i) => M([[x + 20 + dl / 2, y + 16 + i * 14], [x + w - 20 - dl / 2, y + 16 + i * 14]])).join(''), 'fp-dash');
    s += arrow(x - 26, y + h / 2, x - 4, y + h / 2, 7);
    if (kb >= 1) s += T(CX + CWD / 2, 254, tx(`langs ${num(C.SH.along * 100, 1)}% · dwars ${num(C.SH.across * 100, 1)}%`, `along ${num(C.SH.along * 100, 1)}% · across ${num(C.SH.across * 100, 1)}%`), 19);
    if (kb >= 2) s += T(CX + CWD / 2, 296, tx(`staal ${num(C.STEEL.L, 1)} → ${num(C.PART.L, 1)} mm`, `steel ${num(C.STEEL.L, 1)} → ${num(C.PART.L, 1)} mm`), 20, 'middle', 'fp-big');
    if (kb >= 3) s += T(CX + CWD / 2, 334, tx(`staal ${num(C.STEEL.W, 1)} → ${num(C.PART.W, 1)} mm`, `steel ${num(C.STEEL.W, 1)} → ${num(C.PART.W, 1)} mm`), 20, 'middle', 'fp-big');
    if (kb >= 2) s += T(CX + CWD / 2, 368, tx('verschil 25 × vergroot', 'difference 25 × enlarged'), 19, 'middle', 'fp-small');
    return s;
  }
  // the three sources of uneven shrinkage, one picture per beat: a thick rib, two mould halves, fibres along and across
  function srcBody(kb, p) {
    const cx = CX + CWD / 2;
    const e = span(p, 0.1, 0.7);
    let s = card(CX, 76, CWD, 310) + T(cx, 106, tx(['', 'dikte', 'temperatuur', 'oriëntatie'][kb] || '', ['', 'thickness', 'temperature', 'orientation'][kb] || ''), 20, 'middle', 'fp-small');
    if (kb === 1) {
      const x0 = CX + 30;
      const w = CWD - 60;
      const y = 280;
      s += R(x0, y - 26, w, 26, 'fp-shape', 2) + R(cx - 34, y - 96, 68, 96, 'fp-hot', 2);
      s += arrow(cx + 34 + 34 * e, y - 50, cx + 34 + 4, y - 50, 8) + arrow(cx - 34 - 34 * e, y - 50, cx - 34 - 4, y - 50, 8);
      s += T(cx, 146, tx('dik: blijft langer heet', 'thick: stays hot longer'), 19, 'middle', 'fp-big') + T(cx, 170, tx('krimpt meer', 'shrinks more'), 19, 'middle', 'fp-small');
      s += T(x0 + 40, y + 30, tx('dun', 'thin'), 19, 'middle', 'fp-small') + T(cx, y + 30, tx('dik', 'thick'), 19, 'middle', 'fp-small');
    } else if (kb === 2) {
      const bow = 22 * e;
      s += R(CX + 22, 130, 54, 170, 'fp-shape2', 4) + R(CX + CWD - 76, 130, 54, 170, 'fp-hot', 4);
      s += mark(`M${f1(cx)} 140Q${f1(cx + 2 * bow)} 215 ${f1(cx)} 290`, 'fp-arrow');
      s += T(CX + 49, 328, tx('koeler', 'cooler'), 19, 'middle', 'fp-small') + T(CX + CWD - 49, 328, tx('warmer', 'hotter'), 19, 'middle', 'fp-small');
      s += T(cx, 358, tx('zo’n 10 °C verschil', 'about 10 °C apart'), 19, 'middle', 'fp-big');
    } else if (kb === 3) {
      const x0 = CX + 56;
      const w = CWD - 112;
      s += R(x0, 176, w, 96, 'fp-shape', 3);
      s += mark([0, 1, 2, 3].map((i) => M([[x0 + 12, 192 + i * 22], [x0 + w - 12, 192 + i * 22]])).join(''), 'fp-dash');
      s += arrow(x0 - 26, 224, x0 - 4, 224, 8) + arrow(x0 + w + 26, 224, x0 + w + 4, 224, 8);
      s += arrow(cx, 134, cx, 172, 8) + arrow(cx, 314, cx, 276, 8);
      s += T(cx, 338, tx('langs: weinig krimp', 'along: little shrinkage'), 19, 'middle', 'fp-small') + T(cx, 364, tx('dwars: 2 tot 3 × zoveel', 'across: 2 to 3 times as much'), 19, 'middle', 'fp-big');
    }
    return s;
  }
  // a box in section: the core, the part's walls, the hot inside corners; the walls lean in
  function cornerBody(p) {
    let s = card(CX, 76, CWD, 310) + T(CX + CWD / 2, 106, tx('bak in doorsnede', 'box in section'), 20, 'middle', 'fp-small');
    const cx = CX + CWD / 2;
    const yb = 296;
    const out = span(p, 0.45, 0.75);
    const lean = 7 * span(p, 0.55, 0.95) * Math.PI / 180;
    const wallH = 140;
    const half = 80;
    const t = 12;
    // the core, pulled out of the part as the beat goes on
    s += `<g style="opacity:${f1(1 - out)}">${R(cx - half + t, yb - wallH - 30 - 60 * out, 2 * (half - t), wallH + 30 - t, 'fp-shape', 2)}</g>`;
    const wall = (sx) => {
      const bx = cx + sx * half;
      const ix = bx - sx * t;
      const topOff = Math.sin(lean) * wallH;
      return `<path class="fp-shape2" d="${M([[bx, yb], [ix, yb - t], [ix - sx * topOff, yb - wallH], [bx - sx * topOff, yb - wallH]])}Z"/>`;
    };
    s += R(cx - half, yb - t, 2 * half, t, 'fp-shape2', 0) + wall(-1) + wall(1);
    s += `<circle class="fp-zone" cx="${cx - half + t + 6}" cy="${yb - t - 6}" r="13"/><circle class="fp-zone" cx="${cx + half - t - 6}" cy="${yb - t - 6}" r="13"/>`;
    if (lean > 0.01) s += T(cx, yb + 38, tx('ontworpen op 90°,', 'designed at 90°,'), 19, 'middle', 'fp-small') + T(cx, yb + 64, tx('wanden naar binnen', 'walls lean in'), 19, 'middle', 'fp-big');
    else s += T(cx, yb + 38, tx('warmte hoopt zich op', 'heat builds up'), 19, 'middle', 'fp-small') + T(cx, yb + 64, tx('in de binnenhoek', 'in the inside corner'), 19, 'middle', 'fp-big');
    return s;
  }
  function condBody(p) {
    let s = card(CX, 76, CWD, 310) + T(CX + CWD / 2, 106, tx('klimaatkast', 'climate cabinet'), 20, 'middle', 'fp-small');
    const x = CX + 34;
    const y = 124;
    s += R(x, y, 120, 184, 'fp-shape', 6) + R(x + 8, y + 8, 104, 168, 'fp-shape2', 3);
    s += [0, 1, 2].map((i) => mark(M([[x + 12, y + 56 + i * 46], [x + 108, y + 56 + i * 46]])) + R(x + 22, y + 44 + i * 46, 76, 10, 'fp-shape', 2)).join('');
    s += R(x + 126, y + 10, 76, 36, 'fp-shape2', 4);
    s += T(x + 164, y + 34, `${C.COND.T} °C`, 19, 'middle', 'fp-big') + T(x + 164, y + 74, `${C.COND.rh}%`, 20, 'middle', 'fp-big');
    // the clock: a fixed time (the lesson gives no number; ISO 291 sets the climate, not this time)
    const a = -Math.PI / 2 + span(p, 0.1, 0.9) * Math.PI * 2;
    s += `<circle class="fp-shape2" cx="${x + 164}" cy="${y + 124}" r="24"/>` + mark(M([[x + 164, y + 124], [x + 164 + 18 * Math.cos(a), y + 124 + 18 * Math.sin(a)]]), 'fp-arrow');
    s += T(x + 164, y + 166, tx('vaste', 'fixed'), 19, 'middle', 'fp-big') + T(x + 164, y + 188, tx('tijd', 'time'), 19, 'middle', 'fp-big');
    s += T(CX + CWD / 2, 362, tx('daarna meten', 'then measure'), 19, 'middle', 'fp-small');
    return s;
  }
  function clockBody(p) {
    const cx = CX + CWD - 54;
    const cy = 74;
    const h = Math.round(span(p, 0.05, 0.85) * C.WAIT_H);
    const a = -Math.PI / 2 + (h / 12) * Math.PI * 2;
    return card(cx - 60, 14, 120, 120) + `<circle class="fp-shape2" cx="${cx}" cy="${cy - 6}" r="30"/>` + mark(M([[cx, cy - 6], [cx + 22 * Math.cos(a), cy - 6 + 22 * Math.sin(a)]]), 'fp-arrow') + T(cx, cy + 50, `${h} h`, 20, 'middle', 'fp-big');
  }
  // ------------------------------------------------------------ what each scene shows
  const HUD = ['sinkC', 'shrinkC', 'cornerC', 'srcC', 'condC', 'clockC'];
  const hudOnly = (list) => { for (const key of HUD) show(E[key], list.includes(key)); };
  const FILM = JSON.parse(document.getElementById('film-data').textContent);
  const designed = (si) => { const s = FILM.scenes[si]; return beatStarts(s, 'nl').map((t) => t / s.dur); };
  const SHORT = Fof(152);

  // One frame of the mould half and the cover: st carries what is on show (F fill, solid, lift, air, airPush, clog,
  // burn, flash, wear, splay, rib, pack, bow, fibres, hud) and kb, p the beat and how far through it.
  function paint(kb, p, st) {
    const { F = 1, solid = 0, lift = 0, air = false, airPush = 0, clog = false, burn = 0, flash = 0, wear = 0, splay = 0, rib = false, pack = 0, bow = 0, fibres = 0, hud = [] } = st;
    const L = Lof(F);
    const m = meltSvg(F, solid);
    set(E.melt, m ? m.melt : '');
    set(E.front, m && F < 0.999 ? mark(m.front) : '');
    move(E.melt, [0, 0, 60 * lift]);
    fade(E.melt, 1 - span(lift, 0.6, 1));
    set(E.air, air ? airSvg(L, airPush) + (clog ? clogSvg() : '') : '');
    set(E.burn, burnSvg(burn));
    set(E.flash, flashSvg(flash));
    set(E.wear, wearSvg(wear));
    set(E.splay, splaySvg(splay));
    set(E.weld, F > 0.2 && lift < 0.1 ? weldSvg(L) : '');
    set(E.rib, rib ? ribSvg() : '');
    set(E.pack, packSvg(pack));
    set(E.part, partSvg(bow, fibres));
    if (hud.includes('sinkC')) { set(E.sinkBase, sinkBase()); set(E.sinkBody, sinkBody(kb === 0 ? p : 1)); set(E.voidBody, voidBody(kb === 1 ? span(p, 0.2, 0.7) : 0)); }
    if (hud.includes('shrinkC')) set(E.shrinkBody, shrinkBody(p, kb));
    if (hud.includes('srcC')) set(E.srcBody, srcBody(kb, p));
    if (hud.includes('cornerC')) set(E.cornerBody, cornerBody(p));
    if (hud.includes('condC')) set(E.condBody, condBody(p));
    if (hud.includes('clockC')) set(E.clockBody, clockBody(p));
    hudOnly(hud);
  }
