// The stage of the film "Binnen in de matrijs / Inside the mould": a pure
// function of (scene, u). Inlined into the page after the anatomy kit (iso-kit
// functions in scope) and a preamble from build.mjs that defines P
// (projection), C (world constants and the model), CAM (one camera move per
// scene), W and H. span and ease come from the player's timeline.
/* global P, C, CAM, W, H, iso, pathOf, translateAlong, span, beatStarts, warpU, introBeat, introCamera */
const STAGE = (() => {
  const svg = document.querySelector('.fp-stage svg');
  const el = (k) => svg.querySelector(`[data-k="${k}"]`);
  const E = {};
  ['world', 'scale', 'lid', 'piston', 'ratioMark', 'screw', 'ring', 'cushion', 'fill', 'front', 'drop', 'speed', 'back',
    'sheet', 'ruler', 'rulerBody', 'rulerSw', 'rulerMk', 'clock', 'win', 'dec', 'ratioHud', 'visc', 'bars', 'barsBody', 'barsLimit', 'gfs',
    'cards', 'cardsBody', 'cardsIq', 'spc', 'reval', 'lens', 'lensClip'].forEach((k) => { E[k] = el(k); });
  // the boot script sets lang="en" from the URL or, under srcdoc, the frame name
  const EN = document.documentElement.getAttribute('lang') === 'en';
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const f1 = (v) => (Math.round(v * 10) / 10).toString();
  // numbers in the drawing follow the language: 4,820 / 4.820 and 1.500 / 1,500
  const num = (v, dec = 0) => {
    const [i, d] = Math.abs(v).toFixed(dec).split('.');
    const grouped = i.length >= 4 ? i.replace(/\B(?=(\d{3})+(?!\d))/g, EN ? ',' : '.') : i;
    return (v < 0 ? '−' : '') + grouped + (d ? (EN ? '.' : ',') + d : '');
  };
  const at = (p) => iso(p, P);
  const sp = (x, z) => at([x, 0, z]);
  const poly = (pts, closed = true) => pathOf(pts.map(([x, z]) => sp(x, z)), closed);
  const rect = (x0, x1, z0, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
  const show = (e, on) => { const want = on ? '' : 'none'; if (e.style.display !== want) e.style.display = want; };
  const set = (e, html) => { if (e.__h !== html) { e.innerHTML = html; e.__h = html; } };
  const move = (e, by) => { const t = translateAlong(P, by); if (e.__t !== t) { e.setAttribute('transform', t); e.__t = t; } };
  const fade = (e, a) => { const v = String(Math.round(clamp(a, 0, 1) * 100) / 100); if (e.style.opacity !== v) e.style.opacity = v; };
  let camW = W;
  const label = (x, y, text, size = 22, anchor = 'middle', hud = false, cls = 'fp-label') => `<text class="fp-ink ${cls}" x="${f1(x)}" y="${f1(y)}" font-size="${f1(hud ? size : size * camW / W)}" text-anchor="${anchor}">${text}</text>`;
  const hudText = (x, y, text, size = 21, anchor = 'middle', cls = 'fp-num') => `<text class="fp-ink ${cls}" x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}">${text}</text>`;
  const mark = (d, extra = '') => `<path class="fp-mark" d="${d}"${extra}/>`;
  const arrowHead = (from, to, len, hud = false) => {
    const dx = to[0] - from[0];
    const dy = to[1] - from[1];
    const d = Math.hypot(dx, dy) || 1;
    const ux = dx / d;
    const uy = dy / d;
    const l = hud ? len : len * camW / W;
    return `M${f1(to[0] - ux * l - uy * l * 0.55)} ${f1(to[1] - uy * l + ux * l * 0.55)}L${f1(to[0])} ${f1(to[1])}L${f1(to[0] - ux * l + uy * l * 0.55)} ${f1(to[1] - uy * l - ux * l * 0.55)}`;
  };
  const M = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${f1(x)} ${f1(y)}`).join('');
  const panel = (x0, y0, x1, y1) => `<rect class="fp-hud-bg" x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" rx="10"/>`;

  // ------------------------------------------------------------ static HUD, written once (the player reads the cues after this)
  // the setting sheet on its clipboard: five groups of settings
  const ROWS = [['T', `${C.CARD.Tm} · ${C.CARD.Tw} °C`], ['v', `${C.CARD.v} mm/s`], ['s', `${C.CARD.sw} mm`], ['p', `${C.CARD.ph} bar · ${C.CARD.th} s`], ['t', `${C.CARD.tc} s`]];
  set(E.sheet, panel(436, 10, 630, 250)
    + '<rect class="fp-hud-bg" x="446" y="22" width="174" height="218" rx="6" style="opacity:1"/>'
    + `<rect class="fp-bar2" x="507" y="14" width="52" height="16" rx="4"/>`
    + mark(M([[458, 44], [608, 44]])) + mark(M([[458, 52], [570, 52]]), ' style="opacity:.6"')
    + ROWS.map(([s, v], i) => {
      const y = 86 + i * 34;
      const row = `<g data-row="${i}">${hudText(456, y, s, 19, 'start', 'fp-label')}${hudText(612, y, v, 17, 'end')}${mark(M([[458, y + 10], [610, y + 10]]), ' style="opacity:.35"')}</g>`;
      return i === 0 ? `<g data-cue="heat">${row}</g>` : row;
    }).join(''));
  const sheetRows = [...E.sheet.querySelectorAll('[data-row]')];

  // the stroke ruler: screw position from 60 mm (dosed) to 0
  const RX0 = 430;
  const RX1 = 606;
  const RY = 58;
  const rx = (s) => lerp(RX0, RX1, 1 - s / C.CARD.stroke);
  set(E.rulerBody, panel(402, 10, 630, 100) + mark(M([[RX0, RY], [RX1, RY]]))
    + mark([0, 12, 24, 36, 48, 60].map((s) => M([[rx(s), RY - 6], [rx(s), RY + 6]])).join(''))
    + hudText(RX0, RY + 30, '60', 20) + hudText(RX1, RY + 30, '0', 20) + hudText(RX0 - 2, RY - 16, 'mm', 17, 'start', 'fp-label'));
  set(E.rulerSw, mark(M([[rx(12), RY - 14], [rx(12), RY + 12]]), ' style="stroke-width:2.4"') + hudText(rx(12), RY + 30, '12', 20)
    + `<path class="fp-ink" d="M${f1(rx(12))} ${RY - 14}L${f1(rx(12) + 14)} ${RY - 19}L${f1(rx(12))} ${RY - 24}Z"/>`);

  // ------------------------------------------------------------ the screw in section
  const PITCH = 26;
  function screwSvg(xt, rot, open, leak) {
    const r = C.BORE.r;
    let out = '';
    // melt in the metering and transition zones, pellets in the feed zone
    out += `<path class="fp-melt" d="${poly(rect(-205, C.BORE.x1 + 0.2, -r, r))}"/>`;
    out += `<path class="fp-melt" style="opacity:.45" d="${poly(rect(-232, -205, -r, r))}"/>`;
    const pel = [];
    for (let i = 0; i < 30; i++) {
      const x = -278 + ((i * 37) % 52);
      const z = (i % 2 ? 1 : -1) * (10.5 + ((i * 13) % 5));
      pel.push(sp(x, z));
    }
    out += `<g class="fp-pellet">${pel.map(([x, y]) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="1.25"/>`).join('')}</g>`;
    // root, flights (a turning helix cut along its axis), seat, neck and tip
    const parts = [];
    parts.push(rect(xt - 330, xt - 30, -9, 9));
    const frac = ((rot % 1) + 1) % 1;
    for (let j = -1; j < 14; j++) {
      const top = xt - 44 - j * PITCH + frac * PITCH;
      const bot = top - PITCH / 2;
      if (top < xt - 36) parts.push([[top - 4, 9], [top + 1, 9], [top + 4, r - 0.5], [top - 1, r - 0.5]]);
      if (bot < xt - 36) parts.push([[bot - 4, -9], [bot + 1, -9], [bot + 4, -r + 0.5], [bot - 1, -r + 0.5]]);
    }
    parts.push([[xt - 30, -14.5], [xt - 24, -14.5], [xt - 24, 14.5], [xt - 30, 14.5]]);
    parts.push(rect(xt - 25, xt - 13, -5, 5));
    parts.push([[xt - 14, -8.5], [xt, 0], [xt - 14, 8.5]]);
    out += parts.map((p) => `<path class="fp-screw" d="${poly(p)}"/>`).join('');
    // the check ring slides between the seat (closed) and the tip (open)
    const o = 5 * open;
    const ring = (sgn) => [[xt - 24 + o, sgn * 6], [xt - 17 + o, sgn * 6], [xt - 17 + o, sgn * (r - 0.4)], [xt - 24 + o, sgn * (r - 0.4)]];
    let rh = `<path class="fp-steel" d="${poly(ring(1))}"/><path class="fp-steel" d="${poly(ring(-1))}"/>`;
    if (open > 0.5) {
      // melt flows forward through the open ring while dosing
      for (const sgn of [1, -1]) {
        const a = sp(xt - 34, sgn * 12);
        const b = sp(xt - 9, sgn * 12);
        rh += mark(M([a, b])) + mark(arrowHead(a, b, 5));
      }
    }
    if (leak > 0) {
      // a worn ring lets melt slip backwards past it
      for (const sgn of [1, -1]) {
        const a = sp(xt - 8, sgn * 14);
        const b = sp(xt - 34, sgn * 14);
        rh += `<g style="opacity:${leak.toFixed(2)}">${mark(M([a, b]))}${mark(arrowHead(a, b, 5))}</g>`;
      }
    }
    return { screw: out, ring: rh };
  }

  // ------------------------------------------------------------ the melt inside the mould
  const { SPRUE, GATEN, CAV, PL } = C;
  const PLATE = CAV.h;
  const PATH = CAV.h + CAV.skirt; // flow length per side, from the gate
  const SPRUE_SHARE = 0.1;
  const sprueR = (x) => SPRUE.r0 + ((x - SPRUE.x0) / (SPRUE.x1 - SPRUE.x0)) * (SPRUE.r1 - SPRUE.r0);
  function mouldFill(F, skin, frozenGate, solid, packing) {
    let melt = '';
    let front = '';
    const xs = SPRUE.x0;
    if (F <= SPRUE_SHARE) {
      const xf = lerp(xs, GATEN.x1, F / SPRUE_SHARE);
      if (F > 0) {
        const xe = Math.min(xf, SPRUE.x1);
        melt += poly([[xs, -SPRUE.r0], [xe, -sprueR(xe)], [xe, sprueR(xe)], [xs, SPRUE.r0]]);
        if (xf > SPRUE.x1) melt += poly(rect(SPRUE.x1, xf, -GATEN.r, GATEN.r));
        const rr = xf > SPRUE.x1 ? GATEN.r : sprueR(xf);
        front = M([sp(xf - 1.5, -rr), sp(xf + 1, 0), sp(xf - 1.5, rr)]);
      }
      return { melt, front, pack: '', skin: '', solid: '' };
    }
    melt += poly([[xs, -SPRUE.r0], [SPRUE.x1, -SPRUE.r1], [SPRUE.x1, SPRUE.r1], [xs, SPRUE.r0]]);
    melt += poly([[SPRUE.x1, -SPRUE.r1], [GATEN.x0 + 2, -GATEN.r], [GATEN.x1, -GATEN.r], [GATEN.x1, GATEN.r], [GATEN.x0 + 2, GATEN.r], [SPRUE.x1, SPRUE.r1]]);
    const l = ((F - SPRUE_SHARE) / (1 - SPRUE_SHARE)) * PATH;
    const zp = Math.min(l, PLATE);
    melt += poly(rect(CAV.x0, CAV.x1, -zp, zp));
    const fr = [];
    if (l < PLATE - 0.5) {
      for (const sgn of [1, -1]) fr.push(M([sp(CAV.x0, sgn * (zp - 2.5)), sp((CAV.x0 + CAV.x1) / 2, sgn * (zp + 1.2)), sp(CAV.x1, sgn * (zp - 2.5))]));
    } else {
      const xk = PL + Math.min(CAV.skirt, l - PLATE);
      for (const sgn of [1, -1]) {
        melt += poly(rect(PL - 0.2, xk, sgn > 0 ? CAV.h - CAV.t : -CAV.h, sgn > 0 ? CAV.h : -CAV.h + CAV.t));
        if (l < PATH - 0.3) fr.push(M([sp(xk - 2.5, sgn * (CAV.h - CAV.t)), sp(xk + 1.2, sgn * (CAV.h - CAV.t / 2)), sp(xk - 2.5, sgn * CAV.h)]));
      }
    }
    front = fr.join('');
    // the frozen skin against the steel, inside the filled length
    let sk = '';
    if (skin > 0) {
      const t = 0.4 + 2 * skin;
      const z = Math.max(0, zp - 3);
      sk += M([sp(CAV.x0 + t, -z), sp(CAV.x0 + t, z)]) + M([sp(CAV.x1 - t, -z), sp(CAV.x1 - t, z)]);
    }
    let so = '';
    if (frozenGate > 0) so += `<path class="fp-solid" style="opacity:${frozenGate.toFixed(2)}" d="${poly([[GATEN.x0 + 1, -GATEN.r - 0.6], [GATEN.x1 + 0.4, -GATEN.r - 0.6], [GATEN.x1 + 0.4, GATEN.r + 0.6], [GATEN.x0 + 1, GATEN.r + 0.6]])}"/>`;
    if (solid > 0) {
      so += `<path class="fp-solid" style="opacity:${(0.85 * solid).toFixed(2)}" d="${poly(rect(CAV.x0, CAV.x1, -zp, zp)) + (l >= PLATE ? poly(rect(PL - 0.2, PL + CAV.skirt, CAV.h - CAV.t, CAV.h)) + poly(rect(PL - 0.2, PL + CAV.skirt, -CAV.h, -CAV.h + CAV.t)) : '')}"/>`;
    }
    let pack = '';
    if (packing > 0) {
      // holding pressure: small arrows push melt in through the gate
      for (const sgn of [1, -1]) {
        const a = sp(CAV.x1 + 9, sgn * 6);
        const b = sp(CAV.x1 + 9, sgn * 34);
        pack += `<g style="opacity:${packing.toFixed(2)}">${mark(M([a, b]))}${mark(arrowHead(a, b, 6))}</g>`;
      }
    }
    return { melt, front, pack, skin: sk, solid: so };
  }

  // ------------------------------------------------------------ camera
  let cam = { cx: 0, cy: 0, s: 1 };
  // reduced motion shows one still per scene while the captions run on: a
  // scene whose camera moves on a caption then frames what that caption names
  const isStill = () => document.querySelector('.fp').dataset.motion === 'reduce';
  const cueOn = (name) => !!svg.querySelector(`[data-cue="${name}"][data-on]`);
  function camera(si, u) {
    const c = CAM[si];
    let k = span(u, c.a ?? 0, c.b ?? 1);
    if (isStill() && si === 0) k = cueOn('heat') ? 1 : 0;
    if (isStill() && si === 4) k = cueOn('back') ? 0 : 1;
    const cx = lerp(c.from[0], c.to[0], k);
    const cy = lerp(c.from[1], c.to[1], k);
    const w = lerp(c.from[2], c.to[2], k);
    camW = w;
    const s = W / w;
    cam = { cx, cy, s };
    const t = `translate(${f1(W / 2)} ${f1(H / 2)}) scale(${s.toFixed(4)}) translate(${f1(-cx)} ${f1(-cy)})`;
    if (E.world.__t !== t) { E.world.setAttribute('transform', t); E.world.__t = t; }
  }

  // ------------------------------------------------------------ the lens: a close-up of a small part
  // p: world point in the section plane; w: how wide the lens looks (projection
  // units); (lx, ly, r): where it sits on the stage; a: opacity
  function lens(p, w, lx, ly, r, a) {
    if (a <= 0.01) { set(E.lens, ''); return; }
    const [px, py] = at(p);
    const z = (2 * r) / w;
    const c = E.lensClip;
    if (c.__k !== `${lx},${ly},${r}`) { c.setAttribute('cx', lx); c.setAttribute('cy', ly); c.setAttribute('r', r); c.__k = `${lx},${ly},${r}`; }
    // where the part is on the stage now, under the camera
    const qx = W / 2 + (px - cam.cx) * cam.s;
    const qy = H / 2 + (py - cam.cy) * cam.s;
    const d = Math.hypot(qx - lx, qy - ly) || 1;
    const ex = lx + ((qx - lx) / d) * r;
    const ey = ly + ((qy - ly) / d) * r;
    const lead = d > r + 14 ? `<path class="fp-lens-lead" d="M${f1(ex)} ${f1(ey)}L${f1(qx)} ${f1(qy)}"/><circle class="fp-lens-ring" cx="${f1(qx)}" cy="${f1(qy)}" r="9"/>` : '';
    set(E.lens, `<g style="opacity:${(Math.round(clamp(a, 0, 1) * 100) / 100)}">${lead}<circle class="fp-lens-bg" cx="${lx}" cy="${ly}" r="${r}"/>`
      + `<g clip-path="url(#fm-lens)"><use href="#fm-w" transform="translate(${lx} ${ly}) scale(${z.toFixed(4)}) translate(${f1(-px)} ${f1(-py)})"/></g>`
      + `<circle class="fp-lens-ring" cx="${lx}" cy="${ly}" r="${r}"/></g>`);
  }

  // ------------------------------------------------------------ HUD drawings that change
  function rulerMarker(s) {
    const x = rx(s);
    return `<rect class="fp-bar2" x="${RX0}" y="${RY - 3}" width="${f1(Math.max(0, x - RX0))}" height="6" rx="2"/>`
      + `<path class="fp-ink" d="M${f1(x)} ${RY + 4}L${f1(x - 7)} ${RY + 16}L${f1(x + 7)} ${RY + 16}Z"/>`;
  }
  function clockSvg(sec, total, which) {
    const cx = 586;
    const cy = 152;
    const r = 34;
    const a = clamp(sec / total, 0, 1) * Math.PI * 2;
    const arc = a >= Math.PI * 2 - 1e-3
      ? `M${cx} ${cy - r}A${r} ${r} 0 1 1 ${cx - 0.01} ${cy - r}`
      : `M${cx} ${cy - r}A${r} ${r} 0 ${a > Math.PI ? 1 : 0} 1 ${f1(cx + Math.sin(a) * r)} ${f1(cy - Math.cos(a) * r)}`;
    return panel(532, 106, 630, 206) + `<circle class="fp-faintline" cx="${cx}" cy="${cy}" r="${r}" fill="none"/>`
      + (sec > 0 ? mark(arc, ' style="stroke-width:5"') : '')
      + hudText(cx, cy + 8, `${num(sec, 0)} s`, 21) + hudText(cx, cy - r - 8 < 112 ? 200 : cy - r - 8, which, 15, 'middle', 'fp-label');
  }

  // the typical fault of three settings, one by one; then the same three settings linked: they influence each other
  function faultsSvg(n, link) {
    const rows = EN
      ? [['switching too late', 'flash'], ['holding too short', 'sink marks'], ['cooling too short', 'warpage']]
      : [['te laat omschakelen', 'braam'], ['nadruk te kort', 'inzakplek'], ['koeltijd te kort', 'kromtrekken']];
    const names = EN ? ['switch-over', 'holding', 'cooling'] : ['omschakelpunt', 'nadruk', 'koeltijd'];
    let s = panel(424, 34, 630, 206);
    for (let i = 0; i < 3; i++) {
      const y = 70 + i * 50;
      if (link) {
        s += hudText(527, y + 8, names[i], 20, 'middle', 'fp-num');
        if (i < 2) s += mark(M([[527, y + 16], [527, y + 34]])) + mark(arrowHead([527, y + 22], [527, y + 14], 7, true)) + mark(arrowHead([527, y + 28], [527, y + 36], 7, true));
      } else if (i < n) {
        s += hudText(436, y, rows[i][0], 17, 'start', 'fp-label') + hudText(436, y + 24, '→ ' + rows[i][1], 20, 'start', 'fp-num');
      }
    }
    return s;
  }

  // ------------------------------------------------------------ what each scene shows
  const ALL = ['scale', 'lid', 'ratioMark', 'cushion', 'drop', 'speed', 'back', 'sheet', 'ruler', 'clock', 'win', 'dec', 'ratioHud', 'visc', 'bars', 'gfs', 'cards', 'spc', 'reval'];
  const VIS = [
    ['sheet'],
    ['ruler', 'speed'],
    ['ruler'],
    ['ruler', 'clock'],
    ['ruler', 'back', 'cushion'],
    [],
    [],
    ['scale', 'lid'],
  ];
  let shown = -1;
  const B = (si, i) => C.BEATS[si][i] ?? 1;

  function render(si, u) {
    if (si !== shown) {
      shown = si;
      for (const k of ALL) show(E[k], VIS[si].includes(k));
    }
    camera(si, u);
    // state of the press: s = screw position (mm of stroke left), F = fill of the
    // mould (0..1 along the flow path), and the rest
    let s = 60;
    let rot = 0;
    let open = 1;
    let leak = 0;
    let F = 0;
    let skin = 0;
    let gateF = 0;
    let solid = 0;
    let packing = 0;
    const clockS = u * C.dur[si];
    let lensOn = null;

    if (si === 0) {
      // the sheet's rows come in one by one
      sheetRows.forEach((r, i) => fade(r, span(u, 0.06 + i * 0.06, 0.12 + i * 0.06)));
    } else if (si === 1) {
      const k = span(u, 0.06, 0.86);
      s = lerp(60, 12.6, k);
      open = 1 - span(u, 0, 0.06);
      F = C.FULL * ((60 - s) / 48);
      skin = 0.35 * k;
      // the speed arrow rides over the barrel with the screw
      const xt = C.TIP0 - s;
      const a = sp(xt - 70, -50);
      const b = sp(xt - 22, -50);
      const lp = sp(xt - 46, -64);
      set(E.speed, mark(M([a, b]), ' style="stroke-width:2"') + mark(arrowHead(a, b, 9)) + label(lp[0], lp[1], `${C.CARD.v} mm/s`, 18, 'middle', false, 'fp-num'));
      // close-up of the gate: the front enters the cavity and a skin forms on the steel
      lensOn = [[56, 0, 20], 36, 530, 288, 84, span(u, B(1, 1) - 0.03, B(1, 1)) * (1 - span(u, 0.9, 0.95))];
    } else if (si === 2) {
      open = 0;
      s = u < 0.3 ? lerp(12.6, 12, span(u, 0, 0.3)) : lerp(12, 11, span(u, 0.3, 1));
      F = s >= 12 ? C.FULL * ((60 - s) / 48) : lerp(C.FULL, 0.985, (12 - s));
      skin = 0.4;
    } else if (si === 3) {
      open = 0;
      const bc = B(si, 2);
      const bd = B(si, 3);
      const hold = span(u, 0.02, bc - 0.02);
      s = lerp(11, C.CUSHION.nominal, hold);
      F = lerp(0.985, 1, span(u, 0.02, 0.3));
      packing = span(u, 0.02, 0.08) * (1 - span(u, bc - 0.08, bc - 0.02));
      skin = 0.4 + 0.6 * span(u, 0, bc);
      gateF = span(u, B(si, 1) + 0.05, bc - 0.02);
      lensOn = [[49, 0, 1], 15, 530, 288, 84, span(u, 0.02, 0.06) * (1 - span(u, B(si, 2) - 0.02, B(si, 2) + 0.02))];
      solid = span(u, bc, bd);
      const cool = u > bc;
      set(E.clock, cool
        ? clockSvg(span(u, bc, bd - 0.02) * C.CARD.tc, C.CARD.tc, EN ? 'cool' : 'koel')
        : clockSvg(hold * C.CARD.th, C.CARD.th, EN ? 'hold' : 'nadruk'));
      show(E.ruler, u < bd);
      if (u >= bd) {
        const b5 = B(si, 4);
        const n = 1 + (u > bd + (b5 - bd) / 3 ? 1 : 0) + (u > bd + (2 * (b5 - bd)) / 3 ? 1 : 0);
        set(E.clock, faultsSvg(n, u >= b5));
      }
    } else if (si === 4) {
      F = 1;
      solid = 1;
      gateF = 1;
      const b1 = B(si, 1);
      let cushion = C.CUSHION.nominal;
      let leakOn = false;
      if (u < b1) {
        // dosing: the screw turns and is pushed back by the melt it conveys
        const k = span(u, 0.04, b1 - 0.02);
        s = lerp(C.CUSHION.nominal, 60, k);
        rot = clockS * 0.9;
        open = 1;
        const xt = C.TIP0 - s;
        const a = sp(xt - 30, 62);
        const b = sp(xt - 76, 62);
        const pa = sp(xt - 4, 62);
        const pb = sp(xt - 26, 62);
        set(E.back, `<g style="opacity:.55">${mark(M([a, b]))}${mark(arrowHead(a, b, 8))}</g>`
          + mark(M([pa, pb]), ' style="stroke-width:3"') + mark(arrowHead(pb, pa, 9)) + label(sp(xt - 15, 76)[0], sp(xt - 15, 76)[1], 'p', 20));
      } else {
        // three shots with a leaking ring: the cushion wanders
        const k = (u - b1) / (1 - b1);
        const n = Math.min(2, Math.floor(k * 3));
        const v = k * 3 - n;
        cushion = C.CUSHION.leak[n];
        if (v < 0.45) { s = lerp(60, cushion, span(v, 0.02, 0.43)); open = 0; leak = span(v, 0.05, 0.15) * (1 - span(v, 0.4, 0.45)); leakOn = true; }
        else if (v < 0.75) { s = cushion; open = 0; }
        else { s = lerp(cushion, 60, span(v, 0.77, 0.99)); open = 1; rot = clockS * 0.9; }
        set(E.back, '');
      }
      void leakOn;
      // the cushion: melt left between the tip and the barrel head, measured
      // once the screw has stopped (not counted down while it moves)
      const xt = C.TIP0 - s;
      const settled = u >= b1 && (() => { const k = (u - b1) / (1 - b1); const v = k * 3 - Math.min(2, Math.floor(k * 3)); return v >= 0.43 && v < 0.75; })();
      if (settled) {
        const z = -46;
        const a = sp(xt, z);
        const b = sp(C.BORE.x1, z);
        // the value sits right of the dimension line, so it stays on the stage in the close-up
        const lp = sp(C.BORE.x1 + 5, z - 3);
        set(E.cushion, mark(M([sp(xt, -36), sp(xt, z - 5)])) + mark(M([sp(C.BORE.x1, -36), sp(C.BORE.x1, z - 5)])) + mark(M([a, b])) + label(lp[0], lp[1], `${num(s, 0)} mm`, 18, 'start', false, 'fp-num'));
      } else set(E.cushion, '');
    } else if (si === 7) {
      // only used by the opening: the lid drops from the open mould onto the scale
      s = 60;
      F = 1;
      solid = 1;
      gateF = 1;
      const drop = span(u, 0.02, 0.14);
      move(E.lid, [0, 0, 70 * (1 - drop)]);
      fade(E.lid, span(u, 0, 0.05));
    }

    // the moving parts of the injection unit
    const xt = C.TIP0 - s;
    const sc = screwSvg(xt, rot, open, leak);
    set(E.screw, sc.screw);
    set(E.ring, `<g clip-path="url(#fm-bore)">${sc.ring}</g>`);
    const pf = xt - 250;
    set(E.piston, `<path class="fp-steel" d="${poly(rect(-404, pf - 14, -6, 6))}"/><path class="fp-screw" d="${poly(rect(pf, C.CYL.x1 + 4, -9, 9))}"/><path class="fp-screw" d="${poly(rect(pf - 14, pf, -C.CYL.bore + 0.4, C.CYL.bore - 0.4))}"/>`
      + `<path class="fp-cutline" d="${poly(rect(pf - 11, pf - 8, -C.CYL.bore + 0.4, C.CYL.bore - 0.4))}"/>`);
    const m = mouldFill(F, skin, gateF, solid, packing);
    set(E.fill, (m.melt ? `<path class="fp-melt" d="${m.melt}"/>` : '') + (m.skin ? `<path class="fp-skin" d="${m.skin}"/>` : '') + m.solid);
    set(E.front, si >= 1 && si <= 5 ? (m.front ? mark(m.front, ' style="stroke-width:2"') : '') + m.pack : '');
    if (si >= 1 && si <= 4) set(E.rulerMk, rulerMarker(s));
    if (lensOn) lens(...lensOn); else set(E.lens, '');
  }

  // ------------------------------------------------------------ v14b: the intro, and the audio warp
  // Scene 1 of the film is a "how it works" tour of the press, built from the
  // stage's own states; the scenes after it are the stage's own scenes, one
  // index on. In a video render each scene's progress is warped so the moves
  // land on the spoken lines (designed: the Dutch beat shares, as C.BEATS).
  const FILM = JSON.parse(document.getElementById('film-data').textContent);
  const designed = (si) => { const s = FILM.scenes[si]; return beatStarts(s, 'nl').map((t) => t / s.dur); };
  const hud = svg.querySelector('[data-k="hud"]');
  const lensG = E.lens;
  function intro(u) {
    const d = designed(0);
    const { k, p } = introBeat(u, d);
    // the press at rest, dosing, injecting, cooling, and the lid dropping onto the scale
    if (k === 0) render(0, 0);
    else if (k === 1) render(4, lerp(0.04, C.BEATS[4][1] - 0.04, p));
    else if (k === 2) render(1, lerp(0.06, 0.86, span(p, 0.1, 0.9)));
    else if (k === 3) render(3, lerp(0.55, 0.95, p));
    else render(7, lerp(0, 0.16, p));
    set(E.lens, '');
    introCamera(E.world, C.INTRO, d, u, W, H);
  }
  return {
    render(si, u) {
      show(hud, si !== 0);
      show(lensG, si !== 0);
      if (si === 0) intro(warpU(0, u, designed(0)));
      else render(si - 1, warpU(si, u, designed(si)));
    },
  };
})();
