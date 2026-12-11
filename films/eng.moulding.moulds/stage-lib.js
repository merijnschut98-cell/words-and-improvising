// The stage of the film "De matrijs als gereedschap / The mould as a tool": a pure
// function of (scene, u). Inlined into the page after the anatomy kit (iso-kit
// functions in scope), a preamble from build.mjs that defines P (projection),
// C (world constants, the model, the beat cameras), W and H, and the kit's
// audio warp.
//
// Each scene is a row of beats; the beat on screen (and how far through it)
// comes from the caption beat starts, so a move lands on the line that names
// it. The mould cut open through the sprue is the world (one camera framing
// per beat); the cards over it are drawn in stage space.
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
  const sp = (x, z) => at([x, 0, z]);
  const poly = (pts, closed = true) => pathOf(pts.map(([x, z]) => sp(x, z)), closed);
  const rect = (x0, x1, z0, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
  const flipZ = (pts) => pts.map(([x, z]) => [x, -z]);
  const show = (e, on) => { const want = on ? '' : 'none'; if (e.style.display !== want) e.style.display = want; };
  const set = (e, html) => { if (e.__h !== html) { e.innerHTML = html; e.__h = html; } };
  const attr = (e, name, v) => { if (e['__' + name] !== v) { e.setAttribute(name, v); e['__' + name] = v; } };
  const move = (e, by) => attr(e, 'transform', translateAlong(P, by));
  const fade = (e, a) => { const v = String(Math.round(clamp(a, 0, 1) * 100) / 100); if (e.style.opacity !== v) e.style.opacity = v; };
  const M = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${f1(x)} ${f1(y)}`).join('');
  const mark = (d, cls = 'fp-mark', extra = '') => `<path class="${cls}" d="${d}"${extra}/>`;
  // stage-space text and shapes (cards); sizes are stage units, 640 wide
  const T = (x, y, text, size = 21, anchor = 'middle', cls = 'fp-label') => `<text class="fp-ink fp-tx ${cls}" x="${f1(x)}" y="${f1(y)}" font-size="${size}" text-anchor="${anchor}">${text}</text>`;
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
  const wArrow = (a, b, cls = 'fp-arrow') => { const [x0, y0] = sp(a[0], a[1]); const [x1, y1] = sp(b[0], b[1]); return arrow(x0, y0, x1, y1, (8 * camW) / W, cls); };
  const tick = (x, y) => mark(`M${f1(x)} ${f1(y)}l6 6l12 -14`, 'fp-arrow');
  const cross = (x, y) => mark(`M${f1(x)} ${f1(y - 7)}l14 14M${f1(x + 14)} ${f1(y - 7)}l-14 14`, 'fp-arrow');

  // ------------------------------------------------------------ the melt in the mould
  const { CAV, CORE, HOLE, GATE, RUN, SPRUE, SLIDE, PIN_A, PIN_TAN, OPEN, EJ_STROKE, BAFFLE, HOT } = C;
  const PL = C.PL;
  const BOT = CAV.z0;
  const TOP = CAV.z1;
  const GX = GATE.b[0];
  // the part as the melt reaches it, l along its path (top cavity; mirrored below)
  function partPieces(l, hot) {
    const out = [];
    const t = CAV.t;
    const topWall = (x0, x1) => {
      if (x1 <= x0) return;
      if (x1 <= HOLE.x0 || x0 >= HOLE.x1) { out.push(rect(x0, x1, TOP - t, TOP)); return; }
      if (x0 < HOLE.x0) out.push(rect(x0, HOLE.x0, TOP - t, TOP));
      if (x1 > HOLE.x1) out.push(rect(HOLE.x1, x1, TOP - t, TOP));
    };
    if (!hot) {
      const left = Math.min(l, GX - CAV.x0);
      if (l > 0) out.push(rect(GX - left, Math.min(PL, GX + l), BOT, BOT + t));
      const lb = l - (GX - CAV.x0);
      if (lb > 0) out.push(rect(CAV.x0, CAV.x0 + t, BOT, Math.min(TOP, BOT + lb)));
      const lt = lb - (TOP - BOT);
      if (lt > 0) topWall(CAV.x0, Math.min(PL, CAV.x0 + lt));
    } else {
      const mid = (BOT + TOP) / 2;
      const half = (TOP - BOT) / 2;
      const lb = Math.min(l, half);
      if (l > 0) out.push(rect(CAV.x0, CAV.x0 + t, mid - lb, mid + lb));
      const lw = l - half;
      if (lw > 0) { out.push(rect(CAV.x0, Math.min(PL, CAV.x0 + lw), BOT, BOT + t)); topWall(CAV.x0, Math.min(PL, CAV.x0 + lw)); }
    }
    return out;
  }
  const PATH_COLD = (GX - CAV.x0) + (TOP - BOT) + (PL - CAV.x0);
  const PATH_HOT = (TOP - BOT) / 2 + (PL - CAV.x0);
  const SHARE = { sprue: 0.14, runner: 0.3, gate: 0.36 };
  const sprueR = (x) => SPRUE.r0 + ((x - SPRUE.x0) / (PL - SPRUE.x0)) * (SPRUE.r1 - SPRUE.r0);
  function gatePoly(f) {
    const [ax, az] = GATE.a;
    const [bx, bz] = GATE.b;
    const ex = lerp(ax, bx, f);
    const ez = lerp(az, bz, f);
    const d = Math.hypot(bx - ax, bz - az);
    const nx = -(bz - az) / d;
    const nz = (bx - ax) / d;
    const re = lerp(GATE.ra, GATE.rb, f);
    return [[ax + nx * GATE.ra, az + nz * GATE.ra], [ex + nx * re, ez + nz * re], [ex - nx * re, ez - nz * re], [ax - nx * GATE.ra, az - nz * GATE.ra]];
  }
  // melt: { spr, run, gate, part } path strings for the fill F (0..1)
  function melt(F, hot) {
    const o = { spr: '', run: '', gate: '', part: [] };
    if (F <= 0) return o;
    const both = (pts) => poly(pts) + poly(flipZ(pts));
    if (hot) {
      const l = clamp(F, 0, 1) * PATH_HOT;
      o.part = partPieces(l, true);
      return o;
    }
    const xs = SPRUE.x0;
    const fs = clamp(F / SHARE.sprue, 0, 1);
    const xe = lerp(xs, PL, fs);
    o.spr = poly([[xs, -SPRUE.r0], [xe, -sprueR(xe)], [xe, sprueR(xe)], [xs, SPRUE.r0]]);
    if (F > SHARE.sprue) {
      const fr = clamp((F - SHARE.sprue) / (SHARE.runner - SHARE.sprue), 0, 1);
      const z = fr * RUN.z;
      o.run = poly(rect(-RUN.h, RUN.h, -z, z)) + poly(rect(PL, 10, -4, 4));
    }
    if (F > SHARE.runner) o.gate = both(gatePoly(clamp((F - SHARE.runner) / (SHARE.gate - SHARE.runner), 0, 1)));
    if (F > SHARE.gate) o.part = partPieces(((F - SHARE.gate) / (1 - SHARE.gate)) * PATH_COLD, false);
    return o;
  }
  const partD = (pieces) => pieces.map((p) => poly(p) + poly(flipZ(p))).join('');
  const meltSvg = (d, solid, cls = 'fp-melt') => (d ? `<path class="${cls}" d="${d}"/>${solid > 0 ? `<path class="fp-solid" style="opacity:${(0.85 * solid).toFixed(2)}" d="${d}"/>` : ''}` : '');
  // the flow front marks of a fill simulation: lines across the walls at equal fill times
  function simSvg(a) {
    if (a <= 0) return '';
    const marks = [];
    const t = CAV.t;
    for (let l = 8; l < PATH_COLD; l += 12) {
      let seg = null;
      const lb = l - (GX - CAV.x0);
      if (lb < 0) seg = [[GX - l, BOT], [GX - l, BOT + t]];
      else if (lb < TOP - BOT) seg = [[CAV.x0, BOT + lb], [CAV.x0 + t, BOT + lb]];
      else { const x = CAV.x0 + lb - (TOP - BOT); if (x < PL - 1 && (x < HOLE.x0 - 0.5 || x > HOLE.x1 + 0.5)) seg = [[x, TOP - t], [x, TOP]]; }
      if (seg) marks.push(M(seg.map(([x, z]) => sp(x, z))) + M(seg.map(([x, z]) => sp(x, -z))));
    }
    // the weld line behind the clip hole, where the two fronts meet again
    const wx = HOLE.x1 + 1.2;
    const weld = M([sp(wx, TOP - t - 1), sp(wx, TOP + 1)]) + M([sp(wx, -TOP + t + 1), sp(wx, -TOP - 1)]);
    return `<g style="opacity:${a.toFixed(2)}">${mark(marks.join(''), 'fp-flow')}${mark(weld, 'fp-arrow')}</g>`;
  }

  // ------------------------------------------------------------ marks in the world
  // the vent: a slot (drawn much deeper than it is) from the last corner to fill, along the slide's seat to the open air
  const ventSvg = () => {
    const a = [[PL, TOP], [SLIDE.x1, TOP], [SLIDE.x1, SLIDE.z1 + 10], [SLIDE.x1 + 1.4, SLIDE.z1 + 10], [SLIDE.x1 + 1.4, TOP + 1.4], [PL, TOP + 1.4]];
    return `<path class="fp-glow" d="${poly(a)}${poly(flipZ(a))}"/>` + wArrow([SLIDE.x1 + 0.7, SLIDE.z1 - 4], [SLIDE.x1 + 0.7, SLIDE.z1 + 14]) + wArrow([SLIDE.x1 + 0.7, -SLIDE.z1 + 4], [SLIDE.x1 + 0.7, -SLIDE.z1 - 14]);
  };
  // draft: the core's wall, tapered by much more than 1° so it can be seen
  const draftSvg = () => {
    const z = CORE.z1;
    const ex = 7; // exaggerated
    return mark(M([sp(PL, z), sp(CORE.x0, z)]), 'fp-dash')
      + `<path class="fp-glow" d="${poly([[PL, z], [CORE.x0, z - ex], [CORE.x0, z]])}"/>`
      + mark(M([sp(PL, z), sp(CORE.x0, z - ex)]), 'fp-arrow')
      + T(sp(CORE.x0 - 3, z - 2)[0], sp(CORE.x0 - 3, z - 2)[1], `${C.DRAFT}°`, (20 * camW) / W, 'end', 'fp-big');
  };
  // the undercut: the clip hole lit, and the part's way out (to the right, with the core) blocked by the slide's pin
  const undercutSvg = () => {
    const glow = `<path class="fp-glow" d="${poly(rect(HOLE.x0, HOLE.x1, TOP - CAV.t - 0.5, TOP + 0.5))}${poly(flipZ(rect(HOLE.x0, HOLE.x1, TOP - CAV.t - 0.5, TOP + 0.5)))}"/>`;
    const c = 1.6;
    return glow + [1, -1].map((sg) => {
      const z = sg * (TOP - CAV.t / 2);
      const xk = HOLE.x0 - 3;
      return wArrow([HOLE.x0 - 15, z], [HOLE.x0 - 5.5, z]) + mark(M([sp(xk - c, z - c), sp(xk + c, z + c)]) + M([sp(xk + c, z - c), sp(xk - c, z + c)]), 'fp-arrow');
    }).join('');
  };
  // the tunnel gate named in the close-up (accent: drawn per frame, outside the cue groups)
  const tunnelLabel = () => {
    const [x, y] = sp(-9, GATE.a[1] - 1);
    return T(x, y, 'tunnel', (20 * camW) / W, 'end', 'fp-big fp-acc');
  };

  // water through the baffle: up one side, down the other
  const waterSvg = () => [1, -1].map((s) => wArrow([C.BAFFLE.x1 - 4, s * (BAFFLE.z + 2)], [BAFFLE.x0 + 6, s * (BAFFLE.z + 2)]) + wArrow([BAFFLE.x0 + 6, s * (BAFFLE.z - 2)], [C.BAFFLE.x1 - 4, s * (BAFFLE.z - 2)])).join('');
  // air out of the cavity through the vent
  // the melt arrow from the nozzle in the hot runner
  // ------------------------------------------------------------ cards
  const CX = 380; // left edge of the right-hand cards
  const CWD = 250;
  const MID = CX + CWD / 2;
  function runnerIcon(x, y, w, hot) {
    // a two-part shot seen from the side: sprue, runner, two parts
    let s = '';
    if (!hot) {
      s += R(x + w / 2 - 4, y, 8, 34, 'fp-shape2', 2);
      s += R(x + 26, y + 34, w - 52, 8, 'fp-shape2', 2);
    } else {
      s += R(x + 18, y + 8, w - 36, 22, 'fp-shape', 4);
      s += [x + 34, x + w / 2 - 6, x + w - 46].map((cx) => `<circle class="fp-shape2" cx="${f1(cx + 6)}" cy="${f1(y + 19)}" r="3"/>`).join('');
    }
    s += R(x, y + 42, 50, 30, 'fp-shape', 4) + R(x + w - 50, y + 42, 50, 30, 'fp-shape', 4);
    return s;
  }
  function chCard(kb) {
    let cold = card(CX, 14, CWD, 180) + T(MID, 44, tx('koudkanaal', 'cold runner'), 21, 'middle', 'fp-big');
    cold += runnerIcon(CX + 30, 60, CWD - 60, false);
    cold += T(MID, 170, tx('afval of maalgoed', 'waste or regrind'), 20, 'middle', 'fp-small');
    set(E.chCold, cold);
    let hot = '';
    if (kb >= 1) {
      hot = card(CX, 206, CWD, 180) + T(MID, 236, tx('heetkanaal', 'hot runner'), 21, 'middle', 'fp-big');
      hot += runnerIcon(CX + 30, 250, CWD - 60, true);
      if (kb >= 2) {
        hot += tick(CX + 18, 344) + T(CX + 44, 352, tx('geen afval, sneller', 'no waste, faster'), 19, 'start', 'fp-small');
        hot += cross(CX + 20, 369) + T(CX + 44, 376, tx('duurder, meer storing', 'dearer, more to fail'), 19, 'start', 'fp-small');
      } else hot += T(MID, 362, tx('verwarmd verdeelblok', 'heated manifold'), 20, 'middle', 'fp-small');
    }
    set(E.chHot, hot);
  }
  function tlCard(p) {
    const x0 = CX + 22;
    const x1 = CX + CWD - 22;
    const wk = (w) => lerp(x0, x1, w / 18);
    let s = card(CX, 120, CWD, 266) + T(MID, 150, tx('weken', 'weeks'), 20, 'middle', 'fp-small');
    const y = 200;
    s += mark(M([[x0, y + 24], [x1, y + 24]]));
    s += mark([0, 4, 8, 12, 16].map((w) => M([[wk(w), y + 24], [wk(w), y + 32]])).join(''));
    s += [0, 8, 16].map((w) => T(wk(w), y + 54, String(w), 20)).join('');
    const g = span(p, 0.05, 0.6);
    s += R(x0, y, (wk(C.LEAD[0]) - x0) * Math.min(1, g * 1.6), 20, 'fp-meter', 3);
    if (g > 0.6) s += R(wk(C.LEAD[0]), y, (wk(C.LEAD[1]) - wk(C.LEAD[0])) * span(g, 0.6, 1), 20, 'fp-band2', 3);
    s += T(MID, y + 90, tx(`${C.LEAD[0]}–${C.LEAD[1]} weken bouwen`, `${C.LEAD[0]}–${C.LEAD[1]} weeks to build`), 20, 'middle', 'fp-small');
    if (p > 0.55) {
      const xf = wk(C.LEAD[1]);
      s += mark(M([[xf, y - 4], [xf, y - 34]])) + `<path class="fp-shape2" d="M${f1(xf)} ${y - 34}l16 6l-16 6z"/>` + T(xf - 6, y - 16, 'T1', 21, 'end', 'fp-big');
    }
    s += T(MID, y + 130, tx('T1: de eerste proef', 'T1: the first trial'), 20, 'middle', 'fp-big');
    s += T(MID, y + 162, tx('daarna T2, T3', 'then T2, T3'), 20, 'middle', 'fp-small');
    return s;
  }
  function counterRow(x, y, value, w = 200) {
    const digits = String(Math.floor(value)).padStart(6, '0');
    const dw = w / 6;
    let s = R(x - 6, y - 6, w + 12, 58, 'fp-shape', 6);
    for (let i = 0; i < 6; i++) s += R(x + i * dw + 2, y, dw - 4, 46, 'fp-shape2', 3) + T(x + i * dw + dw / 2, y + 33, digits[i], 26, 'middle', 'fp-big');
    return s;
  }
  function cntCard(value) {
    let s = card(CX, 14, CWD, 132) + T(MID, 42, tx('shotteller', 'shot counter'), 20, 'middle', 'fp-small');
    s += counterRow(CX + 25, 62, value);
    return s;
  }
  function pmCard(p) {
    let s = card(CX, 158, CWD, 228);
    s += T(MID, 188, `${num(C.PM_RANGE[0])}–${num(C.PM_RANGE[1])} shots`, 21, 'middle', 'fp-big');
    const items = [tx('ontluchting schoon', 'clean the vents'), tx('pennen nakijken', 'check the pins'), tx('koeling ontkalken', 'descale cooling'), tx('deellijn nakijken', 'check parting line')];
    items.forEach((it, i) => {
      const y = 228 + i * 40;
      if (p > 0.1 + i * 0.15) s += tick(CX + 18, y - 6);
      s += T(CX + 48, y + 2, it, 19, 'start', 'fp-small');
    });
    return s;
  }
  function smCard(kb, p) {
    const x0 = CX + 20;
    const xs = (m) => x0 + (m / 90) * (CWD - 40);
    let s = card(CX, 64, CWD, 322) + T(MID, 94, tx('één wissel', 'one change'), 20, 'middle', 'fp-small');
    s += R(x0, 112, xs(C.SMED.before) - x0, 26, 'fp-meter2', 3) + T(x0, 162, `${C.SMED.before} min`, 20, 'start');
    const g = kb >= 4 ? 1 : span(p, 0.15, 0.7);
    s += R(x0, 180, (xs(C.SMED.after) - x0) * g, 26, 'fp-meter', 3) + T(x0, 230, `SMED: ${C.SMED.after} min`, 20, 'start', 'fp-big');
    if (kb >= 4) {
      s += mark(M([[CX + 14, 254], [CX + CWD - 14, 254]]), 'fp-dash');
      if (kb >= 5) {
        s += T(MID, 284, tx('investering', 'investment'), 19, 'middle', 'fp-small') + T(MID, 314, `€ ${num(55000)}`, 24, 'middle', 'fp-big');
        s += T(MID, 346, tx('terugverdiend in', 'paid back in'), 19, 'middle', 'fp-small') + T(MID, 372, `${num(23)} ${tx('weken', 'weeks')}`, 24, 'middle', 'fp-big');
      } else {
        s += T(MID, 292, `${C.SMED_H} ${tx('uur per week vrij', 'h a week freed')}`, 22, 'middle', 'fp-big');
        s += T(MID, 336, `€ ${num(C.SMED_H * C.SMED.rate)} ${tx('per week', 'a week')}`, 22, 'middle', 'fp-big');
      }
    } else {
      s += T(MID, 290, tx('voorwarmen', 'pre-heat'), 19, 'middle', 'fp-small') + T(MID, 320, tx('standaard opspanplaten', 'standard clamp plates'), 19, 'middle', 'fp-small') + T(MID, 350, tx('snelkoppelingen', 'quick couplings'), 19, 'middle', 'fp-small');
    }
    return s;
  }
  function shCard(p) {
    const x0 = CX + 20;
    const total = C.SHOT_G;
    const xs = (g) => x0 + (g / total) * (CWD - 40);
    let s = card(CX, 64, CWD, 322) + T(MID, 96, tx('één shot', 'one shot'), 20, 'middle', 'fp-small');
    const g = span(p, 0.05, 0.6);
    const y = 124;
    s += R(x0, y, (xs(C.SHOT.part) - x0) * Math.min(1, g * 3), 34, 'fp-meter2', 3);
    if (g > 0.33) s += R(xs(C.SHOT.part) + 2, y, (xs(2 * C.SHOT.part) - xs(C.SHOT.part) - 2) * Math.min(1, (g - 0.33) * 3), 34, 'fp-meter2', 3);
    if (g > 0.66) s += R(xs(2 * C.SHOT.part) + 2, y, (xs(total) - xs(2 * C.SHOT.part) - 2) * Math.min(1, (g - 0.66) * 3), 34, 'fp-meter', 3);
    s += T((x0 + xs(C.SHOT.part)) / 2, y + 62, String(C.SHOT.part), 21) + T((xs(C.SHOT.part) + xs(2 * C.SHOT.part)) / 2, y + 62, String(C.SHOT.part), 21) + T((xs(2 * C.SHOT.part) + xs(total)) / 2, y + 62, String(C.SHOT.runner), 21, 'middle', 'fp-big');
    s += T(MID, y + 106, `${total} g`, 26, 'middle', 'fp-big');
    s += mark(M([[CX + 14, y + 128], [CX + CWD - 14, y + 128]]), 'fp-dash');
    s += T(MID, y + 164, `${C.RUNNER_PCT} % ${tx('aanspuitmateriaal', 'runner material')}`, 21, 'middle', 'fp-big');
    s += T(MID, y + 198, tx('maalgoed tot 15 %: past', 'regrind up to 15 %: fits'), 19, 'middle', 'fp-small');
    s += T(MID, y + 228, tx('tot 10 %: deels afval', 'up to 10 %: part waste'), 19, 'middle', 'fp-small');
    return s;
  }
  // who pays and who keeps the mould; then the contract and the logbook of each mould
  function ownCard(kb, p) {
    let s = card(CX, 64, CWD, 322);
    if (kb === 0) {
      s += T(MID, 96, tx('de matrijs', 'the mould'), 20, 'middle', 'fp-small');
      s += R(CX + 20, 116, CWD - 40, 74, 'fp-shape', 6) + T(MID, 148, tx('klant', 'customer'), 21, 'middle', 'fp-big') + T(MID, 174, tx('betaalt en is eigenaar', 'pays and owns'), 19, 'middle', 'fp-small');
      s += R(CX + 20, 206, CWD - 40, 74, 'fp-shape2', 6) + T(MID, 238, tx('spuitgieter', 'moulder'), 21, 'middle', 'fp-big') + T(MID, 264, tx('bewaart en onderhoudt', 'stores and maintains'), 17, 'middle', 'fp-small');
      s += T(MID, 318, tx('wie betaalt een', 'who pays a'), 19, 'middle', 'fp-small') + T(MID, 346, tx('versleten deellijn?', 'worn parting line?'), 21, 'middle', 'fp-big');
    } else {
      s += T(MID, 96, tx('logboek per matrijs', 'logbook per mould'), 20, 'middle', 'fp-small');
      [tx('shots', 'shots'), tx('reparaties', 'repairs'), tx('reservedelen', 'spare parts')].forEach((it, i) => {
        const y = 140 + i * 44;
        if (p > 0.1 + i * 0.15) s += tick(CX + 18, y - 6);
        s += T(CX + 48, y + 2, it, 20, 'start', 'fp-small');
      });
      s += T(MID, 312, tx('waar staat de matrijs', 'where is this mould'), 19, 'middle', 'fp-small') + T(MID, 340, tx('in zijn levensduur?', 'in its life?'), 21, 'middle', 'fp-big');
    }
    return s;
  }
  // ------------------------------------------------------------ what each scene shows
  const HUD = ['chC', 'tlC', 'pmC', 'cntC', 'smC', 'shC', 'owC'];
  const hudOnly = (list) => { for (const key of HUD) show(E[key], list.includes(key)); };
  const FILM = JSON.parse(document.getElementById('film-data').textContent);
  const designed = (si) => { const s = FILM.scenes[si]; return beatStarts(s, 'nl').map((t) => t / s.dur); };

  // One frame of the mould: st carries what is on show (open, ej, drop, runDrop, F fill, solid, hot, vent, draft,
  // undercut, water, snap, tunnel, count, hud, and the card progress cp, chK, smK) and kb, p the beat and how far through it.
  function paint(kb, p, st) {
    const { open = 0, ej = 0, drop = 0, runDrop = -1, F = 1, solid = 1, hot = false, vent = false, draft = false, undercut = false, water = false, snap = false, tunnel = false, count = 0, hud = [], cp = p, chK = kb, smK = kb } = st;
    const off = OPEN * open;
    const lift = PIN_TAN * Math.min(off, PIN_A.b[0] - SLIDE.x0);
    move(E.mov, [off, 0, 0]);
    move(E.pins, [off - EJ_STROKE * ej, 0, 0]);
    move(E.slideT, [off, 0, lift]);
    move(E.slideB, [off, 0, -lift]);
    const m = melt(F, hot);
    set(E.sprM, meltSvg(m.spr, solid));
    set(E.runM, meltSvg(m.run, solid));
    const ring = tunnel ? [1, -1].map((s) => { const [cx, cy] = sp(-1.5, s * 47); return `<circle class="fp-dash" cx="${f1(cx)}" cy="${f1(cy)}" r="${f1((9 * camW) / W * 3)}"/>`; }).join('') : '';
    set(E.gateM, meltSvg(m.gate, solid) + ring);
    set(E.partM, meltSvg(partD(m.part), solid));
    const ejx = off - EJ_STROKE * ej;
    move(E.meltAll, [ejx, 0, 0]);
    const rd = runDrop < 0 ? drop : runDrop;
    move(E.partFall, [snap ? -2 : 0, 0, -260 * drop * drop]);
    fade(E.partFall, 1 - span(drop, 0.5, 1));
    move(E.runFall, [0, 0, -260 * rd * rd]);
    fade(E.runFall, 1 - span(rd, 0.5, 1));
    show(E.hot, hot);
    show(E.hotTop, hot);
    show(E.bush, !hot);
    set(E.vent, vent && off < 1 ? ventSvg() : '');
    set(E.draft, draft ? draftSvg() : '');
    move(E.draft, [off, 0, 0]);
    set(E.undercut, undercut ? undercutSvg() : '');
    set(E.edge, tunnel ? tunnelLabel() : '');
    set(E.fillC, simSvg(0));
    set(E.flow, water ? waterSvg() : '');
    move(E.flow, [off, 0, 0]);
    if (hud.includes('chC')) chCard(chK);
    if (hud.includes('tlC')) set(E.tlBody, tlCard(cp));
    if (hud.includes('cntC')) set(E.cntBody, cntCard(count));
    if (hud.includes('pmC')) set(E.pmBody, pmCard(cp));
    if (hud.includes('smC')) set(E.smBody, smCard(smK, cp));
    if (hud.includes('owC')) set(E.owBody, ownCard(kb, cp));
    if (hud.includes('shC')) set(E.shBody, shCard(cp));
    hudOnly(hud);
  }
