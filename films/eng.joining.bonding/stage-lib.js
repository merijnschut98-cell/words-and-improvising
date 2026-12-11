// The stage library of the bonding films (film split, 11 Dec 2026): a pure function of (scene, u) once a film's own
// stage.js (appended to this file by the build; the closing of the function is there) adds its render. Inlined into the
// page after the anatomy kit (iso-kit functions in scope, shaken to what the stage names), a preamble from room.mjs
// that defines P (projection), C (world constants, the camera per beat, the scene lengths), W and H, and the kit's
// audio warp. Each scene is a row of beats; the beat on screen (and how far through it) comes from the caption beat
// starts, so a move lands on the line that names it. The battery-tray corner on the bench is the world (moved by one
// camera per beat); the cards over it (cutaways and charts) are drawn in stage space. Every label a film adds is
// tr('nl', 'en'[, width]), 22 units, so the label fit measures it.
/* global P, C, W, H, iso, pathOf, extrude, solidSvg, roundedPlan, translateAlong, span, beatStarts, warpU, introBeat, introCamera */
const STAGE = (() => {
  const svg = document.querySelector('.fp-stage svg');
  const E = {};
  svg.querySelectorAll('[data-k]').forEach((el) => { E[el.getAttribute('data-k')] = el; });
  const EN = document.documentElement.getAttribute('lang') === 'en';
  const tx = (nl, en) => (EN ? en : nl);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const f1 = (v) => (Math.round(v * 10) / 10).toString();
  const pth = (pts, closed = false) => pathOf(pts, closed);
  const show = (e, on) => { const want = on ? '' : 'none'; if (e.style.display !== want) e.style.display = want; };
  const set = (e, html) => { if (e.__h !== html) { e.innerHTML = html; e.__h = html; } };
  const attr = (e, name, v) => { if (e['__' + name] !== v) { e.setAttribute(name, v); e['__' + name] = v; } };
  const move = (e, by) => attr(e, 'transform', translateAlong(P, by));
  const num = (v, dec = 0) => { const s = v.toFixed(dec); return EN ? s : s.replace('.', ','); };
  const big = (v) => (EN ? v.toLocaleString('en-GB') : String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '.'));
  const T = (x, y, text, size = 20, anchor = 'middle', cls = 'fp-label') => `<text class="fp-ink ${cls}" x="${f1(x)}" y="${f1(y)}" font-size="${size}" text-anchor="${anchor}">${text}</text>`;
  const card = (x, y, w, h, r = 12) => `<rect class="fp-hud-bg" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/><rect class="fp-frame" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
  const tag = (x, y, w, text, size = 19, anchor = 'start') => {
    const x0 = anchor === 'start' ? x - 6 : anchor === 'end' ? x - w + 6 : x - w / 2;
    return `<rect class="fp-hud-bg" x="${f1(x0)}" y="${f1(y - size - 2)}" width="${f1(w)}" height="${f1(size + 10)}" rx="6"/>` + T(x, y, text, size, anchor, 'fp-small');
  };
  const arrow = (x0, y0, x1, y1, head = 9, cls = 'fp-mark', wid = 2.2) => {
    const dx = x1 - x0;
    const dy = y1 - y0;
    const d = Math.hypot(dx, dy) || 1;
    const ux = dx / d;
    const uy = dy / d;
    return `<path class="${cls}" style="stroke-width:${wid}" d="M${f1(x0)} ${f1(y0)}L${f1(x1)} ${f1(y1)}M${f1(x1 - ux * head - uy * head * 0.55)} ${f1(y1 - uy * head + ux * head * 0.55)}L${f1(x1)} ${f1(y1)}L${f1(x1 - ux * head + uy * head * 0.55)} ${f1(y1 - uy * head - ux * head * 0.55)}"/>`;
  };
  const dbl = (x0, y0, x1, y1, head = 7) => { const mx = (x0 + x1) / 2; const my = (y0 + y1) / 2; return arrow(mx, my, x0, y0, head, 'fp-mark', 1.8) + arrow(mx, my, x1, y1, head, 'fp-mark', 1.8); };
  const poly = (pts, cls) => `<path class="${cls}" d="${pth(pts, true)}"/>`;
  const rect = (x, y, w, h, cls, r = 0) => `<rect class="${cls}" x="${f1(x)}" y="${f1(y)}" width="${f1(Math.max(0, w))}" height="${f1(Math.max(0, h))}"${r ? ` rx="${r}"` : ''}/>`;
  const smooth = (t) => { const c = clamp(t, 0, 1); return c * c * (3 - 2 * c); };
  // a sheet as a band between two curves y0(x), y1(x), sampled from xa to xb
  const band = (xa, xb, top, bot, cls, n = 48) => {
    const a = [];
    const b = [];
    for (let i = 0; i <= n; i++) { const x = xa + ((xb - xa) * i) / n; a.push([x, top(x)]); b.push([x, bot(x)]); }
    return poly([...a, ...b.reverse()], cls);
  };

  // ------------------------------------------------------------ s1: the melting points beside the tray
  function meltCard(p) {
    let s = card(384, 24, 236, 352);
    const sy = (t) => 318 - t * 0.12;
    const g = span(p, 0.05, 0.55);
    s += T(502, 58, tx('smeltpunt', 'melting point'), 20, 'middle', 'fp-label');
    [[448, C.MELT.al, 'aluminium'], [560, C.MELT.steel, tx('staal', 'steel')]].forEach(([x, t, name], i) => {
      s += rect(x - 14, sy(1600), 28, sy(0) - sy(1600), 'fp-meter', 14) + `<circle class="fp-meter" cx="${x}" cy="${sy(0) + 6}" r="17"/>`;
      s += rect(x - 8, sy(t * g), 16, sy(0) - sy(t * g) + 6, i ? 'fp-fill' : 'fp-cell-on', 8) + `<circle class="${i ? 'fp-fill' : 'fp-cell-on'}" cx="${x}" cy="${sy(0) + 6}" r="11"/>`;
      if (g > 0.95) s += i ? T(x, sy(t) - 12, `${big(t)} °C`, 20, 'middle', 'fp-big') : T(x + 24, sy(t) + 7, `${big(t)} °C`, 20, 'start', 'fp-big');
      s += T(x, 368, name, 19, 'middle', 'fp-small');
    });
    if (p > 0.6) s += tag(502, 90, 168, tx('gemengd: bros', 'mixed: brittle'), 19, 'middle');
    return s;
  }

  // ------------------------------------------------------------ s2: adhesive families
  function famCard(p) {
    let s = card(30, 24, 580, 352);
    const rows = EN
      ? [['Epoxy', 'stiff and strong', 1], ['Polyurethane (PU)', 'tough, flexible', 1], ['Acrylic', 'cures fast', 1]]
      : [['Epoxy', 'stijf en sterk', 1], ['Polyurethaan (PU)', 'taai, buigzaam', 1], ['Acrylaat', 'hardt snel uit', 1]];
    rows.forEach(([name, what, carry], i) => {
      if (p < 0.02 + i * 0.13) return;
      const y = 120 + i * 84;
      s += rect(52, y - 18, 22, 22, carry ? 'fp-cell-on' : 'fp-bx', 4) + T(88, y, name, 22, 'start', 'fp-big') + T(318, y, what, 19, 'start', 'fp-small');
    });
    return s;
  }

  // ------------------------------------------------------------ s2: a lap joint, in shear or in peel, with the stress in the adhesive under it
  const LJ = { y0: 120, t: 18, gl: 6, base: 320 };
  function lapBase(title) {
    return card(24, 24, 592, 352) + `<path class="fp-mark" d="M60 ${LJ.base}L590 ${LJ.base}"/>` + T(590, LJ.base + 30, title, 19, 'end', 'fp-small');
  }
  function lapShear(g) {
    const yU = LJ.y0;
    const yG = yU + LJ.t;
    const yL = yG + LJ.gl;
    const sh = 7 * g;
    let s = rect(70, yL, 310, LJ.t, 'fp-st') + rect(260 + sh, yU, 310, LJ.t, 'fp-al');
    s += poly([[260, yL], [380, yL], [380 + sh, yG], [260 + sh, yG]], 'fp-glue');
    s += arrow(66, yL + 9, 66 - 28 * g - 4, yL + 9, 9, 'fp-mark', 2.6) + arrow(574 + sh, yU + 9, 578 + sh + 26 * g, yU + 9, 9, 'fp-mark', 2.6);
    // the stress: spread over the whole overlap, a little higher at the ends
    const pts = [];
    for (let x = 260; x <= 380; x += 4) { const q = (2 * (x - 320)) / 120; pts.push([x, LJ.base - g * (30 + 26 * q ** 4)]); }
    s += poly([[260, LJ.base], ...pts, [380, LJ.base]], 'fp-band') + `<path class="fp-sig" d="${pth(pts)}"/>`;
    s += T(320, yL + LJ.t + 30, tx('lijmvlak draagt', 'whole area carries'), 19, 'middle', 'fp-small');
    return s;
  }
  function lapPeel(g) {
    const yU = LJ.y0;
    const yG = yU + LJ.t;
    const yL = yG + LJ.gl;
    const xb = 230 + 70 * span(g, 0.45, 1); // the crack front
    let s = rect(70, yL, 500, LJ.t, 'fp-st');
    s += rect(xb, yG, 570 - xb, LJ.gl, 'fp-glue');
    for (let x = 232; x < xb - 6; x += 14) s += rect(x, yL - 3, 7, 3, 'fp-glue');
    // the top strip: bonded from xb to 570, its free tab bending up from xb
    const th = (Math.PI / 180) * 62 * span(g, 0.05, 0.6);
    const Lt = 80 + (xb - 230) * 0.6;
    const c = [];
    let x = xb;
    let y = yU + LJ.t / 2;
    const n = 24;
    for (let i = 0; i <= n; i++) {
      c.push([x, y]);
      const a = (th * (i + 0.5)) / n;
      x -= (Lt / n) * Math.cos(a);
      y -= (Lt / n) * Math.sin(a);
    }
    const flat = [[570, yU + LJ.t / 2], [xb, yU + LJ.t / 2]];
    const line = [...flat, ...c.slice(1)];
    const up = [];
    const dn = [];
    for (let i = 0; i < line.length; i++) {
      const a = line[Math.max(0, i - 1)];
      const b = line[Math.min(line.length - 1, i + 1)];
      const dx = b[0] - a[0];
      const dy = b[1] - a[1];
      const l = Math.hypot(dx, dy) || 1;
      const nx = -dy / l;
      const ny = dx / l;
      up.push([line[i][0] + (nx * LJ.t) / 2, line[i][1] + (ny * LJ.t) / 2]);
      dn.push([line[i][0] - (nx * LJ.t) / 2, line[i][1] - (ny * LJ.t) / 2]);
    }
    s += poly([...up, ...dn.reverse()], 'fp-al');
    const end = line[line.length - 1];
    const a1 = th;
    s += arrow(end[0], end[1], end[0] - 34 * Math.cos(a1 + 0.3) * 0.4, end[1] - 34, 9, 'fp-mark', 2.6);
    s += arrow(80, yL + LJ.t + 4, 80, yL + LJ.t + 30, 9, 'fp-mark', 2.6);
    // the stress: one tall peak on the line at the crack front
    const pts = [];
    for (let xx = xb; xx <= 570; xx += 3) pts.push([xx, LJ.base - g * 128 * Math.exp(-(xx - xb) / 11)]);
    s += poly([[xb, LJ.base], ...pts, [570, LJ.base]], 'fp-band') + `<path class="fp-sig" d="M${f1(xb)} ${LJ.base}${pth(pts).replace(/^M/, 'L')}"/>`;
    if (g > 0.5) s += tag(xb + 34, LJ.base - 96, 150, tx('alles op een lijn', 'all on one line'), 19, 'start');
    return s;
  }

  // ------------------------------------------------------------ s3/s6: the self-piercing rivet in section (base coordinates, centre x 320)
  const SP = { cx: 320, top: 150, mid: 176, bot: 206, ro: 26, wall: 9, len: 46, head: 10, hr: 36 };
  function sprParts(g, { die = true, punch = true, xa = 112, xb = 528 } = {}) {
    const { cx, top, mid, bot } = SP;
    const a = span(g, 0, 0.55);
    const b = span(g, 0.55, 1);
    const hb = lerp(64, top, a); // head underside
    const tipY = hb + SP.len + 10 * b;
    const bump = (x, R) => (Math.abs(x - cx) < R ? 0.5 + 0.5 * Math.cos((Math.PI * (x - cx)) / R) : 0);
    const D1 = 13 * b;
    const D2 = 20 * b;
    let s = '';
    if (die) {
      const cav = [];
      for (let i = 0; i <= 40; i++) {
        const x = cx - 62 + (124 * i) / 40;
        const q = Math.abs(x - cx) / 62;
        cav.push([x, bot + 24 * Math.sqrt(Math.max(0, 1 - q * q)) - 11 * Math.max(0, 1 - q / 0.32)]);
      }
      s += poly([[214, bot], ...cav, [426, bot], [426, 300], [214, 300]], 'fp-tool');
    }
    s += band(xa, xb, (x) => mid + D1 * bump(x, 64), (x) => bot + D2 * bump(x, 62), 'fp-st');
    const cut = tipY > top + 2;
    if (cut) {
      s += band(xa, cx - SP.ro, () => top, () => mid, 'fp-al', 8) + band(cx + SP.ro, xb, () => top, () => mid, 'fp-al', 8);
      const st = top + Math.min(18, Math.max(0, tipY - top) * 0.25);
      s += band(cx - SP.ro + SP.wall, cx + SP.ro - SP.wall, (x) => st + D1 * bump(x, 64) * 0.6, (x) => st + 24 + D1 * bump(x, 64) * 0.6, 'fp-al', 8);
    } else s += band(xa, xb, () => top, () => mid, 'fp-al', 8);
    // the two legs, flaring out as the die opens them
    for (const sg of [-1, 1]) {
      const o = [];
      const i = [];
      for (let k = 0; k <= 12; k++) {
        const t = k / 12;
        const y = lerp(hb, tipY, t);
        const fl = 16 * b * t * t;
        o.push([cx + sg * (SP.ro + fl), y]);
        i.push([cx + sg * (SP.ro - SP.wall + fl * 1.1), y]);
      }
      s += poly([...o, ...i.reverse()], 'fp-rv');
    }
    s += poly([[cx - SP.hr, hb - SP.head], [cx + SP.hr, hb - SP.head], [cx + SP.hr, hb - 3], [cx + SP.ro, hb], [cx - SP.ro, hb], [cx - SP.hr, hb - 3]], 'fp-rv');
    if (punch) s += rect(cx - 40, 30, 80, hb - SP.head - 30, 'fp-tool', 3);
    return { s, hb, tipY, D2 };
  }
  function sprCard(g) {
    const { s } = sprParts(g);
    return card(24, 24, 592, 352) + s
      + tag(370, 66, 104, tx('stempel', 'punch'), 19) + tag(44, 136, 132, tx('bovenplaat', 'top sheet'), 19) + tag(44, 240, 140, tx('onderplaat', 'bottom sheet'), 19) + tag(436, 286, 90, tx('matrijs', 'die'), 19)
      + (g > 0.6 ? tag(440, 240, 140, tx('poot spreidt', 'leg flares'), 19) : '');
  }
  function sectCard(kb) {
    const sc = 1.8;
    const ox = 300;
    const oy = 200;
    const M = (x, y) => [ox + sc * (x - SP.cx), oy + sc * (y - 176)];
    const { s, hb, tipY } = sprParts(1, { die: false, punch: false, xa: 196, xb: 444 });
    const body = card(24, 24, 592, 352) + `<g transform="translate(${f1(ox - sc * SP.cx)} ${f1(oy - sc * 176)}) scale(${sc})">${s}</g>`
      + T(36 + 8, 56, tx('macroslijp', 'cross-section'), 19, 'start', 'fp-small');
    // head height: from the sheet surface to the top of the head
    const [hx, hy] = M(SP.cx + SP.hr, hb - SP.head);
    const [, sy] = M(0, SP.top);
    const head = `<path class="fp-dash" d="M${f1(hx + 4)} ${f1(hy)}L${f1(hx + 80)} ${f1(hy)}M${f1(hx + 4)} ${f1(sy)}L${f1(hx + 80)} ${f1(sy)}"/>` + dbl(hx + 72, hy - 22, hx + 72, hy, 7) + dbl(hx + 72, sy + 22, hx + 72, sy, 7)
      + tag(hx + 92, (hy + sy) / 2 + 7, 150, tx('kophoogte', 'head height'), 19);
    // interlock: how far the flared leg reaches past the hole in the top sheet
    const [lx0, ly] = M(SP.cx - SP.ro, tipY);
    const [lx1] = M(SP.cx - SP.ro - 16, tipY);
    const lock = `<path class="fp-dash" d="M${f1(lx0)} ${f1(ly - 46)}L${f1(lx0)} ${f1(ly + 30)}M${f1(lx1)} ${f1(ly)}L${f1(lx1)} ${f1(ly + 30)}"/>` + dbl(lx1, ly + 24, lx0, ly + 24, 6)
      + tag(lx0 + 6, ly + 66, 130, tx('insluiting', 'interlock'), 19, 'end');
    // the rest thickness: from the tip of the leg to the underside of the bottom sheet
    const [rx, ry0] = M(SP.cx, tipY);
    const [, ry1] = M(0, SP.bot + 20);
    const rest = `<path class="fp-dash" d="M${f1(rx - 40)} ${f1(ry0)}L${f1(rx + 60)} ${f1(ry0)}M${f1(rx - 40)} ${f1(ry1)}L${f1(rx + 60)} ${f1(ry1)}"/>` + dbl(rx + 50, ry0, rx + 50, ry1, 6)
      + tag(rx + 64, (ry0 + ry1) / 2 + 7, 150, tx('restdikte', 'residual thickness'), 19);
    return { body, head: kb >= 1 ? head : '', lock: kb >= 1 ? lock : '', rest: kb >= 2 ? rest : '' };
  }

  // ------------------------------------------------------------ s3/s7: clinching
  function clinchParts(g) {
    const cx = 320;
    const top = 150;
    const t = 24;
    const D = 46 * span(g, 0.3, 1);
    const prof = (rin, rout) => (x) => D * smooth((rout - Math.abs(x - cx)) / (rout - rin));
    let s = '';
    // the die: a round cavity with a small groove at its floor
    s += poly([[226, top + 2 * t], [cx - 38, top + 2 * t], [cx - 38, top + 2 * t + 40], [cx - 44, top + 2 * t + 46], [cx + 44, top + 2 * t + 46], [cx + 38, top + 2 * t + 40], [cx + 38, top + 2 * t], [414, top + 2 * t], [414, 300], [226, 300]], 'fp-tool');
    const d2 = prof(24, 44);
    const d1 = prof(20, 38);
    const neck = (x) => (Math.abs(Math.abs(x - cx) - 36) < 8 ? 4 * span(g, 0.8, 1) * (1 - Math.abs(Math.abs(x - cx) - 36) / 8) : 0);
    s += band(110, 530, (x) => top + t + d2(x), (x) => top + 2 * t + d2(x) + neck(x), 'fp-st', 120);
    s += band(110, 530, (x) => top + d1(x), (x) => top + t + d1(x), 'fp-al', 120);
    const pb = g < 0.3 ? lerp(60, top, span(g, 0, 0.3)) : top + D;
    s += rect(cx - 20, 30, 40, pb - 30, 'fp-tool', 3);
    return { s, D, cx, top, t };
  }
  function clinchCard(g, dims) {
    const { s, D, cx, top, t } = clinchParts(g);
    let out = card(24, 24, 592, 352) + s + tag(cx + 30, 62, 104, tx('stempel', 'punch'), 19) + tag(428, 288, 90, tx('matrijs', 'die'), 19);
    if (g > 0.85 && !dims) out += tag(cx + 70, top + 2 * t + D - 6, 120, tx('haakt', 'interlocks'), 19) + arrow(cx + 64, top + 2 * t + D - 12, cx + 46, top + 2 * t + D - 12, 7);
    let dim = '';
    if (dims) {
      const y0 = top + D;
      const y1 = top + 2 * t + D;
      dim = `<path class="fp-dash" d="M${cx + 8} ${f1(y0)}L${cx + 112} ${f1(y0)}M${cx + 46} ${f1(y1)}L${cx + 112} ${f1(y1)}"/>` + dbl(cx + 104, y0, cx + 104, y1, 7)
        + tag(cx + 122, (y0 + y1) / 2 + 7, 156, tx('bodemdikte', 'bottom thickness'), 19);
    }
    return { body: out, dim };
  }

  // ------------------------------------------------------------ s3: how engineers choose
  function chooseCard() {
    let s = card(24, 24, 592, 352);
    const rows = EN
      ? [['same steel, high strength', 'welding'], ['mixed materials, sealing', 'adhesive + rivets'], ['must come apart for service', 'bolts']]
      : [['zelfde staal, hoge sterkte', 'lassen'], ['gemengd materiaal, afdichten', 'lijm + nagels'], ['moet los voor service', 'bouten']];
    rows.forEach(([cond, res], i) => {
      const y = 92 + i * 104;
      const x = 52;
      if (i === 0) s += rect(x, y - 4, 40, 14, 'fp-st') + rect(x + 46, y - 4, 40, 14, 'fp-st') + `<path class="fp-sig" d="M${x + 36} ${y - 4}Q${x + 43} ${y - 18} ${x + 50} ${y - 4}"/>`;
      if (i === 1) s += rect(x, y + 2, 60, 12, 'fp-st') + rect(x + 26, y - 14, 60, 12, 'fp-al') + rect(x + 26, y - 2, 34, 4, 'fp-glue') + rect(x + 40, y - 20, 14, 6, 'fp-rv', 2);
      if (i === 2) {
        const hex = [];
        for (let k = 0; k < 6; k++) { const a = Math.PI / 6 + (k * Math.PI) / 3; hex.push([x + 44 + 16 * Math.cos(a), y + 2 + 16 * Math.sin(a)]); }
        s += poly(hex, 'fp-rv') + `<circle class="fp-mark" cx="${x + 44}" cy="${y + 2}" r="7"/>`;
      }
      s += T(x + 104, y + 8, cond, 19, 'start', 'fp-small') + T(596, y + 40, res, 22, 'end', 'fp-big') + arrow(x + 104, y + 33, 596 - 8 - res.length * 12.5, y + 33, 8, 'fp-mark', 1.6);
    });
    return s;
  }

  // ------------------------------------------------------------ s6: the blind rivet, set from one side
  function blindCard(g) {
    const cx = 320;
    const top = 170;
    const mid = 196;
    const bot = 222;
    const a = span(g, 0.05, 0.78);
    const b = span(g, 0.84, 0.97);
    let s = '';
    s += rect(150, top, cx - 18 - 150, mid - top, 'fp-al') + rect(cx + 18, top, 490 - cx - 18, mid - top, 'fp-al');
    s += rect(150, mid, cx - 18 - 150, bot - mid, 'fp-st') + rect(cx + 18, mid, 490 - cx - 18, bot - mid, 'fp-st');
    // the hollow body: flange on top, the sleeve through the hole, the tail upsetting under the sheets
    const tailB = lerp(256, 236, a);
    const bulge = 20 * a;
    const ro = 16;
    const ri = 7;
    for (const sg of [-1, 1]) {
      const o = [[cx + sg * ro, top]];
      for (let k = 0; k <= 10; k++) { const t = k / 10; o.push([cx + sg * (ro + bulge * Math.sin(Math.PI * t)), lerp(bot, tailB, t)]); }
      const i = o.map(([x, y]) => [cx + sg * Math.max(ri, Math.abs(x - cx) - (ro - ri)), y]).reverse();
      s += poly([...o, ...i], 'fp-rv');
    }
    s += rect(cx - 32, top - 12, 64, 12, 'fp-rv', 3);
    // the mandrel: its head pulled up into the tail; it snaps just under the flange
    const lift = 20 * a;
    const head = 262 - lift;
    s += `<ellipse class="fp-rv" cx="${cx}" cy="${f1(head)}" rx="13" ry="9"/>`;
    const brk = top + 4;
    if (b <= 0) s += rect(cx - 5, 128 - lift, 10, head - 6 - (128 - lift), 'fp-tool');
    else s += rect(cx - 5, brk + 2, 10, head - 6 - brk - 2, 'fp-tool') + rect(cx - 5, 128 - lift - 28 * b, 10, brk - 4 - (128 - lift), 'fp-tool');
    // the tool's nose on top, pulling
    s += rect(cx - 34, 108 - 28 * b, 68, top - 12 - 108, 'fp-tool', 4);
    // drawn 1.35 × about the joint, so the rivet reads at phone width
    let out = card(24, 24, 592, 352) + `<g transform="translate(${cx} ${mid}) scale(1.35) translate(${-cx} ${-mid})">${s}</g>`;
    out += arrow(cx + 72, 140, cx + 72, 92, 9, 'fp-mark', 2.4);
    out += tag(cx + 92, 112, 160, tx('doorn trekt', 'mandrel pulls'), 19) + tag(44, 128, 120, tx('één kant', 'one side'), 19) + tag(44, 300, 150, tx('blinde kant', 'blind side'), 19);
    if (a > 0.6) out += tag(cx + 60, 284, 104, tx('kraag', 'tail'), 19);
    if (b > 0.3) out += tag(cx - 62, 84, 124, tx('breekt af', 'snaps'), 19, 'end');
    return out;
  }

  // ------------------------------------------------------------ s7: the force-displacement curve in its window
  const Fs = (x) => (x < 3 ? 14 * (x / 3) ** 0.8 : x < 7 ? 14 + 2 * (x - 3) : 22 + 18 * ((x - 7) / 2) ** 2);
  function curveCard(p, out = 0) {
    let s = card(24, 24, 592, 352);
    const sx = (x) => 84 + x * 52;
    const sy = (f) => 318 - f * 5.2;
    s += `<path class="fp-mark" d="M84 50L84 318L586 318"/>` + T(76, 64, 'kN', 19, 'end', 'fp-small') + T(586, 348, tx('weg van de stempel →', 'punch travel →'), 19, 'end', 'fp-small');
    const up = [];
    const dn = [];
    for (let x = 0; x <= 9; x += 0.25) { up.push([sx(x), sy(Fs(x) + 3.5)]); dn.push([sx(x), sy(Math.max(0, Fs(x) - 3.5))]); }
    s += poly([...up, ...dn.reverse()], 'fp-band');
    s += rect(sx(8.75), sy(C.WIN.hi), sx(9.25) - sx(8.75), sy(C.WIN.lo) - sy(C.WIN.hi), 'fp-bx') + T(sx(8.6), sy(C.WIN.hi) - 8, `${C.WIN.lo}–${C.WIN.hi} kN`, 19, 'end', 'fp-small');
    const end = 9 * span(p, 0.05, 0.75);
    const pts = [];
    for (let x = 0; x <= end + 1e-9; x += 0.1) pts.push([sx(x), sy(Fs(x))]);
    if (pts.length > 1) s += `<path class="fp-sig" d="${pth(pts)}"/>`;
    if (out > 0) {
      const o = [];
      for (let x = 0; x <= 9 * out + 1e-9; x += 0.1) o.push([sx(x), sy(Fs(x) + (x > 3.5 ? 9 * Math.min(1, (x - 3.5) / 3) : 0))]);
      s += `<path class="fp-sig2" style="stroke-dasharray:8 6" d="${pth(o)}"/>`;
      if (out > 0.95) s += tag(sx(4.6), sy(Fs(9) + 10) + 40, 292, tx('erbuiten: de cel stopt', 'outside: the cell stops'), 19, 'middle');
    }
    const ph = EN ? [[1.5, 'pierce'], [5, 'flare'], [7.6, 'set']] : [[1.5, 'snijden'], [5, 'spreiden'], [7.6, 'zetten']];
    ph.forEach(([x, name]) => { if (end > x) s += T(sx(x), sy(Fs(x)) - 16, name, 19, x > 7 ? 'end' : 'middle', 'fp-small'); });
    return s;
  }

  // ------------------------------------------------------------ s7: the drifting mean
  function driftCard(kb, p) {
    let s = card(24, 24, 592, 352);
    const sx = (n) => 92 + (n + 2000) * 0.083;
    const sy = (f) => 300 - (f - 35) * 24;
    s += `<path class="fp-mark" d="M92 46L92 318L590 318"/>` + T(84, 62, 'kN', 19, 'end', 'fp-small');
    for (const f of [C.WIN.lo, C.WIN.hi]) s += `<path class="fp-dash" d="M92 ${f1(sy(f))}L588 ${f1(sy(f))}"/>` + T(84, sy(f) + 6, `${f}`, 19, 'end', 'fp-small');
    s += rect(92, sy(C.WIN.hi), 496, sy(C.WIN.lo) - sy(C.WIN.hi), 'fp-win');
    const mean = (n) => C.WIN.mean + (C.WIN.drift * n) / 1000;
    const g1 = kb === 1 ? span(p, 0.05, 0.7) : 1;
    let dots = '';
    for (let i = 0; i <= 40; i++) {
      const n = -2000 + i * 50;
      if (i / 40 > g1) break;
      const j = Math.sin(i * 12.9898) * 43758.5453;
      dots += `<circle class="fp-ink" cx="${f1(sx(n))}" cy="${f1(sy(mean(n) + ((j - Math.floor(j)) - 0.5) * 1.1))}" r="2.6"/>`;
    }
    s += dots + `<path class="fp-sig" d="M${f1(sx(-2000))} ${f1(sy(mean(-2000)))}L${f1(sx(-2000 + 2000 * g1))} ${f1(sy(mean(-2000 + 2000 * g1)))}"/>`;
    s += `<path class="fp-mark" d="M${f1(sx(0))} 318L${f1(sx(0))} 326"/>` + T(sx(0), 346, tx('nu', 'now'), 19, 'middle', 'fp-small');
    if (g1 > 0.95) s += tag(sx(0) - 10, sy(C.WIN.mean) + 34, 74, num(C.WIN.mean, 1), 20, 'end');
    if (kb === 1 && g1 > 0.95) s += tag(104, 214, 310, tx('slijtage van stempel of matrijs', 'wear of punch or die'), 19, 'start') + tag(104, 254, 310, tx('nieuwe plaatpartij', 'a new sheet batch'), 19, 'start');
    if (kb === 2) {
      s += tag(104, 254, 372, tx(`+${num(C.WIN.drift, 1)} kN per ${big(1000)} nagels`, `+${num(C.WIN.drift, 1)} kN per ${big(1000)} rivets`), 19, 'start');
      const g2 = span(p, 0.05, 0.5);
      const n = C.WIN.toLimit * g2;
      s += `<path class="fp-sig" style="stroke-dasharray:8 6" d="M${f1(sx(0))} ${f1(sy(mean(0)))}L${f1(sx(n))} ${f1(sy(mean(n)))}"/>`;
      if (g2 > 0.95) s += `<circle class="fp-cell-on" cx="${f1(sx(C.WIN.toLimit))}" cy="${f1(sy(C.WIN.hi))}" r="8"/>` + `<path class="fp-mark" d="M${f1(sx(C.WIN.toLimit))} 318L${f1(sx(C.WIN.toLimit))} 326"/>`
        + T(sx(C.WIN.toLimit), 346, big(C.WIN.toLimit), 19, 'middle', 'fp-small') + tag(sx(C.WIN.toLimit) - 6, sy(C.WIN.hi) - 22, 164, tx('één ploeg', 'one shift'), 19, 'end');
    }
    return s;
  }

  // a list card (stage space): a title and rows, already in the page language; p: 0..1 how far the rows have come in
  const cardText = (x, y, text, size, anchor, cls) => `<text class="fp-ink ${cls}" x="${f1(x)}" y="${f1(y)}" font-size="${size}" text-anchor="${anchor}">${text}</text>`;
  function listCard(title, rows, p, o = {}) {
    const x = o.x === undefined ? 300 : o.x;
    const y = o.y === undefined ? 30 : o.y;
    const w = o.w || 320;
    const h = 70 + 34 * rows.length;
    const lines = rows.map((s, i) => {
      const a = span(p, i * 0.14, i * 0.14 + 0.12);
      return a <= 0.001 ? '' : `<g style="opacity:${a.toFixed(2)}">${cardText(x + 16, y + 84 + 34 * i, s, 20, 'start', 'fp-small')}</g>`;
    }).join('');
    return `<rect class="fp-card" x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="10"/>${cardText(x + 16, y + 36, title, 22, 'start', 'fp-label')}${lines}`;
  }


  // ------------------------------------------------------------ what every scene does at the end of its frame
  const HUD = ['scrim', 'meltC', 'famC', 'lapC', 'sprC', 'clinchC', 'chooseC', 'blindC', 'sectC', 'curveC', 'driftC', 'listC'];
  function hudOnly(list) { for (const k of HUD) show(E[k], list.includes(k)); }
  const FILM = JSON.parse(document.getElementById('film-data').textContent);
  const designed = (si) => { const s = FILM.scenes[si]; return beatStarts(s, 'nl').map((t) => t / s.dur); };
  const tr = tx;
  // the camera of scene si at u, and the caption beat u falls in (k) with how far through it (p)
  function look(si, u) {
    const d = designed(si);
    const { k, p } = introBeat(u, d);
    introCamera(E.world, C.KEYS[si], d, u, W, H);
    return { k, p };
  }
  // the moving parts of the world and the cards that show: o = { setterUp, hud }
  function draw(o) {
    move(E.setter, [0, 0, o.setterUp === undefined ? C.UP.setter : o.setterUp]);
    hudOnly(o.hud || []);
  }

