// The stage of the film "Conditiemonitoring / Condition monitoring" (lesson eng.maintenance.condition): a pure
// function of (scene, u). Inlined into the page after the anatomy kit
// (iso-kit functions in scope) and a preamble from build.mjs that defines P
// (projection), C (world constants and the model's data), CAM (one camera move
// per scene), W and H. Moves are placed per caption beat (beatStarts), so the
// video's narration timing (films/_kit/beatwarp.js) keeps them in step.
/* global P, C, CAM, W, H, iso, span, beatStarts */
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
  const f2 = (v) => v.toFixed(2);
  const at = (p) => iso(p, P);
  const fmt = (pts) => (pts.length ? 'M' + pts.map(([x, y]) => f1(x) + ' ' + f1(y)).join('L') : '');
  const show = (e, on) => { const want = on ? '' : 'none'; if (e.style.display !== want) e.style.display = want; };
  const set = (e, html) => { if (e.__h !== html) { e.innerHTML = html; e.__h = html; } };
  const fade = (e, a) => { const v = a >= 0.999 ? '' : Math.max(0, a).toFixed(3); if (e.style.opacity !== v) e.style.opacity = v; };
  const flag = (e, name, on) => { if (e.hasAttribute(name) !== !!on) e.toggleAttribute(name, !!on); };
  const dec = (v, d) => (NL ? v.toFixed(d).replace('.', ',') : v.toFixed(d));
  const txt = (x, y, t, size = 21, anchor = 'start', cls = 'mf-txt') => `<text class="${cls}" x="${f1(x)}" y="${f1(y)}" font-size="${size}" text-anchor="${anchor}">${t}</text>`;
  const rect = (x, y, w, h, cls = 'mf-panel', r = 8) => `<rect class="${cls}" x="${f1(x)}" y="${f1(y)}" width="${f1(Math.max(0, w))}" height="${f1(Math.max(0, h))}" rx="${r}"/>`;
  const line = (x0, y0, x1, y1, cls = 'mf-axis') => `<path class="${cls}" d="M${f1(x0)} ${f1(y0)}L${f1(x1)} ${f1(y1)}"/>`;
  const dot = (x, y, r = 5, cls = 'mf-dot') => `<circle class="${cls}" cx="${f1(x)}" cy="${f1(y)}" r="${r}"/>`;
  const cross = (x, y, s = 8) => `<path class="mf-accl" d="M${f1(x - s)} ${f1(y - s)}L${f1(x + s)} ${f1(y + s)}M${f1(x - s)} ${f1(y + s)}L${f1(x + s)} ${f1(y - s)}"/>`;
  const EX = tr('voorbeeld', 'example');
  const exTag = (x = 620, y = 40) => txt(x, y, EX, 20, 'end', 'mf-mute');
  const PANEL = () => rect(204, 12, 428, 376);
  const MARKS = [E['mk-stud'], E['mk-sight']].filter(Boolean);

  // the beat on screen and its progress, from the caption beats of the scene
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
    const k = span(u, c.a ?? 0, c.b ?? 1);
    const cx = lerp(c.from[0], c.to[0], k);
    const cy = lerp(c.from[1], c.to[1], k);
    const s = W / lerp(c.from[2], c.to[2], k);
    const t = `translate(${f1(W / 2)} ${f1(H / 2)}) scale(${s.toFixed(4)}) translate(${f1(-cx)} ${f1(-cy)})`;
    if (E.world.__t !== t) { E.world.setAttribute('transform', t); E.world.__t = t; }
    // the part markers: a radius of 18 stage units whatever the zoom (the kit draws circles with a non-scaling stroke)
    for (const m of MARKS) m.setAttribute('r', f1(18 / s));
  }

  // ------------------------------------------------------------ the world's live parts
  const level = (t) => C.V0 + C.DRIFT * t + (t > C.T0 ? C.AMP * (Math.exp((t - C.T0) / C.TAU) - 1) : 0);
  // the fan behind the cowl's grille: seven blades
  function fanPath(phase) {
    let d = '';
    for (let i = 0; i < 7; i++) {
      const t = phase + (i / 7) * Math.PI * 2;
      const a = at([C.COWL_X, 2.6 * Math.cos(t), C.ZC + 2.6 * Math.sin(t)]);
      const b = at([C.COWL_X, 11 * Math.cos(t + 0.35), C.ZC + 11 * Math.sin(t + 0.35)]);
      d += `M${f2(a[0])} ${f2(a[1])}L${f2(b[0])} ${f2(b[1])}`;
    }
    return d;
  }
  // the panel's screen (flat coordinates of the face plane: x, −z): the curve up to week wk
  const sx = (wk) => C.PLOT.x0 + ((C.PLOT.x1 - C.PLOT.x0) * wk) / C.WEEKS;
  const sz = (v) => -(C.PLOT.z0 + ((C.PLOT.z1 - C.PLOT.z0) * Math.min(v, C.PLOT.vmax)) / C.PLOT.vmax);
  function screen(wk) {
    if (wk <= 0) return '';
    const pts = [];
    for (let w = 0; w <= wk + 1e-9; w += 0.5) pts.push([sx(w), sz(level(w))]);
    pts.push([sx(wk), sz(level(wk))]);
    const [nx, ny] = pts[pts.length - 1];
    return `<path class="mf-scr" d="${pts.map(([x, y], i) => (i ? 'L' : 'M') + f2(x) + ' ' + f2(y)).join('')}"/><circle class="mf-now" cx="${f2(nx)}" cy="${f2(ny)}" r="0.6"/>`;
  }

  // ------------------------------------------------------------ s4: the vibration spectrum and the ISO limits
  const VX0 = 244;
  const VX1 = 612;
  const VY1 = 232;
  const VY0 = 84;
  const vx = (f) => lerp(VX0, VX1, f);
  const FAULTS = [[0.1, 0.3], [0.22, 0.26], [0.36, 0.22], [0.6, 0.5], [0.82, 0.34]]; // frequency (share of the axis), height
  function vibBase() {
    let out = PANEL() + exTag(620, 40) + line(VX0, VY0 - 10, VX0, VY1) + line(VX0, VY1, VX1, VY1);
    out += txt(VX0 + 8, 40, tr('trilling', 'vibration'), 20, 'start', 'mf-mute') + txt(VX1, VY1 + 28, tr('frequentie →', 'frequency →'), 20, 'end', 'mf-mute');
    return out;
  }
  // the spectrum with its first n fault peaks (n 0: the healthy one, only the running speed); each peak is named
  function spectrumSvg(n, grow) {
    const peak = (f, pf, ph) => ph * Math.exp(-(((f - pf) / 0.007) ** 2));
    const h = (f) => peak(f, 0.1, 0.12) + FAULTS.slice(0, n).reduce((a, [pf, ph], i) => a + peak(f, pf, ph * (i === n - 1 ? grow : 1)), 0);
    const pts = [];
    for (let i = 0; i <= 184; i++) { const f = i / 184; pts.push([vx(f), VY1 - (VY1 - VY0) * (0.03 + 0.016 * Math.sin(i * 2.7) * Math.sin(i * 0.9) + h(f))]); }
    let out = `<path class="mf-line" d="${fmt(pts)}"/>`;
    const names = [tr('onbalans', 'unbalance'), tr('uitlijning', 'misalignment'), tr('losheid', 'looseness'), tr('lager', 'bearing'), tr('tandwiel', 'gear')];
    FAULTS.slice(0, n).forEach(([pf, ph], i) => {
      const a = i === n - 1 ? grow : 1;
      const top = VY1 - (VY1 - VY0) * (0.03 + ph + (i === 0 ? 0.12 : 0));
      if (a > 0.3) out += txt(vx(pf), top - 8 - (i % 2) * 22, names[i], 19, 'middle', 'mf-big');
    });
    return out;
  }
  // the scale of the vibration level in mm/s RMS, with the two limits of ISO 10816-3
  function gaugeSvg(lim) {
    const x0 = 244;
    const x1 = 612;
    const y = 292;
    const hh = 28;
    const gx = (v) => x0 + ((x1 - x0) * v) / 6;
    let out = txt(x0, y - 26, 'mm/s RMS', 22, 'start', 'mf-txt');
    out += rect(x0, y, x1 - x0, hh, 'mf-tile', 4);
    for (const v of [0, 2, 4, 6]) out += line(gx(v), y + hh, gx(v), y + hh + 8, 'mf-axis') + txt(gx(v), y + hh + 28, String(v), 19, 'middle', 'mf-mute');
    if (lim >= 1) {
      out += `<rect class="mf-band" x="${f1(gx(C.WARN))}" y="${y}" width="${f1(gx(C.ACT) - gx(C.WARN))}" height="${hh}"/>` + `<rect class="mf-accf" x="${f1(gx(C.ACT))}" y="${y}" width="${f1(x1 - gx(C.ACT))}" height="${hh}"/>`;
      out += line(gx(C.WARN), y - 10, gx(C.WARN), y + hh, 'mf-lim') + txt(gx(C.WARN), y - 16, dec(C.WARN, 1), 22, 'middle', 'mf-big') + txt((gx(C.WARN) + gx(C.ACT)) / 2, y + 19, tr('waarschuwing', 'warning'), 16, 'middle', 'mf-txt');
    }
    if (lim >= 2) {
      out += line(gx(C.ACT), y - 10, gx(C.ACT), y + hh, 'mf-lim') + txt(gx(C.ACT), y - 16, dec(C.ACT, 1), 22, 'middle', 'mf-big') + txt((gx(C.ACT) + x1) / 2, y + 19, tr('actie', 'action'), 16, 'middle', 'mf-on');
      out += txt(x0, y + hh + 62, tr('15 tot 300 kW, stijve fundatie', '15 to 300 kW, rigid base', 400), 19, 'start', 'mf-mute') + txt(x1, y + hh + 62, 'ISO 10816-3', 19, 'end', 'mf-mute');
    }
    return out;
  }

  // ------------------------------------------------------------ s5: three phases in a thermal image, the load, the oil
  const HX = [262, 382, 502];
  const HB = 232;
  const HT = [58, 62, 118]; // bar heights: the third connection runs hot
  function heatBase() {
    return PANEL() + exTag(620, 40) + txt(224, 40, tr('warmtebeeld', 'thermal image'), 20, 'start', 'mf-mute');
  }
  function phasesSvg(a) {
    let out = '';
    HX.forEach((x, i) => {
      out += rect(x, HB + 8, 96, 36, 'mf-tile', 4) + txt(x + 48, HB + 34, `L${i + 1}`, 21, 'middle', 'mf-big');
      out += `<rect class="${i === 2 ? 'mf-accf' : 'mf-band'}" x="${x + 26}" y="${HB - HT[i] * a}" width="44" height="${f1(HT[i] * a)}" rx="3"/>`;
    });
    return out;
  }
  function hotSvg(a) {
    if (a <= 0.01) return '';
    const y0 = HB - HT[0];
    const y1 = HB - HT[2];
    return `<g style="opacity:${a.toFixed(2)}">${line(HX[0] + 72, y0, HX[2] + 26, y0, 'mf-lim')}<path class="mf-accl" d="M${HX[2] + 18} ${y0}L${HX[2] + 18} ${y1}M${HX[2] + 12} ${y1 + 8}L${HX[2] + 18} ${y1}L${HX[2] + 24} ${y1 + 8}"/>`
      + txt(HX[2] + 78, (y0 + y1) / 2 + 8, tr('> 15 °C', '> 15 °C'), 24, 'start', 'mf-on') + txt(HX[0] + 80, y0 - 10, tr('zelfde verbinding, andere fase', 'same connection, other phase', 380), 17, 'start', 'mf-mute') + '</g>';
  }
  function listSvg(n) {
    const rows = [tr('losse verbinding', 'loose connection'), tr('overbelaste kabel', 'overloaded cable'), tr('ongelijke fasen', 'unequal phases'), tr('verstopte koeler', 'blocked cooler')];
    let out = '';
    rows.forEach((r, i) => {
      if (i >= n) return;
      const x = 224 + (i % 2) * 204;
      const y = 306 + Math.floor(i / 2) * 44;
      out += rect(x, y, 196, 36, 'mf-tile', 6) + txt(x + 98, y + 25, r, 18, 'middle', 'mf-txt');
    });
    return out;
  }
  // the load at the scan: at least 40 % of the normal current
  function loadSvg(a) {
    if (a <= 0.01) return '';
    const x0 = 244;
    const x1 = 612;
    const y = 316;
    const lx = (v) => x0 + ((x1 - x0) * v) / 100;
    return `<g style="opacity:${a.toFixed(2)}">${txt(x0, y - 16, tr('belasting bij de scan', 'load during the scan'), 20, 'start', 'mf-txt')}${rect(x0, y, x1 - x0, 24, 'mf-tile', 4)}`
      + `<rect class="mf-accf" x="${f1(lx(40))}" y="${y}" width="${f1(x1 - lx(40))}" height="24"/>${line(lx(40), y - 8, lx(40), y + 32, 'mf-lim')}`
      + txt(lx(40), y + 56, '≥ 40%', 22, 'middle', 'mf-big') + txt(x1, y + 56, '100%', 20, 'end', 'mf-mute') + '</g>';
  }
  function sampleSvg(n) {
    let out = PANEL() + exTag(620, 40) + txt(224, 40, tr('oliemonster', 'oil sample'), 20, 'start', 'mf-mute');
    out += `<path class="mf-tile" d="M262 74L298 74L298 92L322 112L322 232L238 232L238 112L262 92Z"/><path class="mf-band" d="M240 150L320 150L320 230L240 230Z"/>`;
    [[262, 178, 'fe'], [286, 200, 'cu'], [270, 214, 'fe'], [300, 186, 'p'], [254, 196, 'p']].forEach(([x, y, t]) => { out += t === 'cu' ? dot(x, y, 4.4, 'mf-hollow') : t === 'fe' ? dot(x, y, 4.4) : dot(x, y, 2.6); });
    out += `<path class="mf-accl" d="M284 160c-4 7-8 10-8 15a8 8 0 0 0 16 0c0-5-4-8-8-15z" style="stroke-width:1.6"/>`;
    const rows = [[tr('slijtagemetalen', 'wear metals'), 'Fe · Cu'], [tr('deeltjes', 'particles'), ''], [tr('water', 'water'), ''], [tr('viscositeit', 'viscosity'), '']];
    rows.forEach(([name, tag], i) => {
      if (i >= n) return;
      const y = 106 + i * 44;
      out += line(326, 162, 368, y + 8, 'mf-grid') + txt(376, y + 14, name, 21, 'start', 'mf-txt') + (tag ? txt(612, y + 14, tag, 20, 'end', 'mf-big') : '');
    });
    return out;
  }
  // a slow gearbox: the oil sees the wear before the vibration does
  function gearSvg(a) {
    if (a <= 0.01) return '';
    const x0 = 262;
    const x1 = 600;
    const rowsY = [296, 330];
    const starts = [0, 0.38];
    let out = txt(224, 276, tr('langzame tandwielkast', 'slow gearbox'), 20, 'start', 'mf-txt');
    [tr('olie', 'oil'), tr('trilling', 'vibration')].forEach((name, i) => {
      const xs = lerp(x0, x1, starts[i]);
      out += txt(x0 - 10, rowsY[i] + 6, name, 19, 'end', 'mf-mute') + `<path class="mf-line" d="M${f1(xs)} ${rowsY[i]}L${f1(lerp(xs, x1, a))} ${rowsY[i]}"/>` + dot(xs, rowsY[i], 5.5, i === 0 ? 'mf-acc' : 'mf-dot');
    });
    out += txt(x1 + 4, 366, tr('F', 'F'), 22, 'end', 'mf-big') + line(x1, 282, x1, 346, 'mf-lim');
    return `<g style="opacity:${Math.min(1, a * 3).toFixed(2)}">${out}</g>`;
  }

  // ------------------------------------------------------------ s6: the ultrasound band, what it finds, a leak, the alarms
  const UX0 = 250;
  const UX1 = 604;
  const ux = (kHz) => lerp(UX0, UX1, kHz / 120);
  function ultraBase() {
    return PANEL() + exTag(620, 40) + txt(224, 40, 'ultrasoon', 20, 'start', 'mf-mute');
  }
  function bandSvg(a) {
    let out = line(UX0, 120, UX1, 120) + `<rect class="mf-band" x="${f1(UX0)}" y="84" width="${f1(ux(20) - UX0)}" height="36"/>`;
    out += `<rect class="mf-accf" x="${f1(ux(20))}" y="84" width="${f1((ux(100) - ux(20)) * a)}" height="36"/>`;
    for (const v of [0, 20, 100]) out += line(ux(v), 120, ux(v), 130, 'mf-axis') + txt(ux(v), 152, String(v), 20, 'middle', 'mf-big');
    out += txt(UX1, 152, 'kHz', 20, 'end', 'mf-mute') + txt(UX0 + 4, 74, tr('ons gehoor', 'our hearing'), 18, 'start', 'mf-mute') + txt(ux(60), 108, tr('detector', 'detector'), 21, 'middle', a > 0.9 ? 'mf-on' : 'mf-txt');
    return out;
  }
  function findsSvg(n) {
    let out = '';
    const at3 = [292, 412, 532];
    const names = [tr('persluchtlek', 'air leak'), tr('droog lager', 'dry bearing'), tr('ontlading', 'discharge')];
    at3.forEach((x, i) => {
      if (i >= n) return;
      if (i === 0) out += `<path class="mf-tile" d="M${x - 40} 210L${x + 10} 210L${x + 10} 226L${x - 40} 226Z"/><path class="mf-accl" d="M${x + 16} 212L${x + 40} 202M${x + 18} 218L${x + 44} 218M${x + 16} 224L${x + 40} 234" style="stroke-width:2"/>`;
      if (i === 1) out += `<circle class="mf-tile" cx="${x}" cy="218" r="26"/><circle class="mf-panel" cx="${x}" cy="218" r="14"/><path class="mf-accl" d="M${x - 8} 186A34 34 0 0 1 ${x + 8} 186" style="stroke-width:2"/>`;
      if (i === 2) out += `<rect class="mf-tile" x="${x - 30}" y="196" width="60" height="44" rx="4"/><path class="mf-accl" d="M${x - 8} 200L${x + 6} 214L${x - 6} 218L${x + 8} 236" style="stroke-width:2.4"/>`;
      out += txt(x, 262, names[i], 18, 'middle', 'mf-txt');
    });
    return out;
  }
  const euro = (v) => '€' + v.toLocaleString(NL ? 'nl-NL' : 'en-US');
  function leakSvg(n, cost) {
    if (n <= 0.01) return '';
    const x0 = 250;
    const x1 = 604;
    let out = txt(x0, 304, tr('lek 3 mm, 7 bar', 'leak 3 mm, 7 bar'), 20, 'start', 'mf-txt') + rect(x0, 314, x1 - x0, 20, 'mf-tile', 4);
    out += `<rect class="mf-meter" x="${x0}" y="314" width="${f1((x1 - x0) * 0.4 * n)}" height="20" rx="4" style="fill:var(--anatomy-mid)"/>` + txt(x1, 304, '4 kW', 22, 'end', 'mf-big');
    if (cost > 0.01) {
      const cx = (v) => lerp(x0, x1, v / 6000);
      out += txt(x0, 358, tr('per jaar, dag en nacht', 'a year, day and night'), 18, 'start', 'mf-mute');
      out += `<rect class="mf-accf" x="${f1(cx(2000))}" y="344" width="${f1((cx(5000) - cx(2000)) * cost)}" height="14" rx="3"/>`;
      if (cost > 0.9) out += txt(cx(2000), 380, euro(2000), 20, 'middle', 'mf-big') + txt(cx(5000), 380, euro(5000), 20, 'middle', 'mf-big');
    }
    return out;
  }
  function alarmSvg(a) {
    if (a <= 0.01) return '';
    const x0 = 250;
    let out = txt(x0, 296, tr('wie leest ze?', 'who reads them?'), 21, 'start', 'mf-txt');
    out += txt(x0, 330, tr('alarmen', 'alarms'), 20, 'start', 'mf-mute') + `<rect class="mf-tile" x="${x0 + 110}" y="314" width="${f1(240 * a)}" height="22" rx="4"/>`;
    out += txt(x0, 364, tr('werkorders', 'work orders'), 20, 'start', 'mf-mute') + `<rect class="mf-accf" x="${x0 + 110}" y="348" width="${f1(70 * a)}" height="22" rx="4"/>` + txt(x0 + 196, 366, '?', 26, 'start', 'mf-big');
    return out;
  }

  // ------------------------------------------------------------ s6/s7: the P-F curve
  const PX0 = 256;
  const PX1 = 612;
  const PY0 = 64;
  const PY1 = 216;
  const px = (wk) => lerp(PX0, PX1, wk / C.WEEKS);
  const py = (v) => PY1 - (PY1 - PY0) * Math.min(v, 12) / 12;
  // a ball bearing seen end on, with a pit in its outer race that grows from P
  function bearing(cx, cy, pit) {
    let o = `<circle class="mf-tile" cx="${cx}" cy="${cy}" r="30"/><circle class="mf-panel" cx="${cx}" cy="${cy}" r="22"/><circle class="mf-tile" cx="${cx}" cy="${cy}" r="12"/><circle class="mf-panel" cx="${cx}" cy="${cy}" r="6"/>`;
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; o += dot(cx + 17 * Math.cos(a), cy + 17 * Math.sin(a), 4.2, 'mf-hollow'); }
    if (pit > 0.01) { const a0 = -Math.PI / 2 - 0.5 * pit; const a1 = -Math.PI / 2 + 0.5 * pit; o += `<path class="mf-accl" d="M${f1(cx + 25 * Math.cos(a0))} ${f1(cy + 25 * Math.sin(a0))}A25 25 0 0 1 ${f1(cx + 25 * Math.cos(a1))} ${f1(cy + 25 * Math.sin(a1))}"/>`; }
    return o;
  }
  function pfBase() {
    let out = PANEL() + exTag(620, 40);
    out += line(PX0, PY0 - 10, PX0, PY1) + line(PX0, PY1, PX1, PY1);
    out += line(PX0, py(C.ACT), PX1, py(C.ACT), 'mf-lim');
    out += txt(PX0 - 8, PY0 + 8, tr('tril-', 'vibr-'), 20, 'end', 'mf-mute') + txt(PX0 - 8, PY0 + 30, tr('ling', 'ation'), 20, 'end', 'mf-mute');
    out += txt(PX0, PY1 + 26, tr('nieuw', 'new'), 20, 'start', 'mf-mute') + txt(px(30), PY1 + 26, tr('weken →', 'weeks →'), 20, 'end', 'mf-mute');
    return out;
  }
  function pfCurve(wk, marks) {
    const pts = [];
    for (let w = 0; w <= Math.min(wk, C.F_WK) + 1e-9; w += 0.5) pts.push([px(w), py(level(w))]);
    let out = pts.length > 1 ? `<path class="mf-line" d="${fmt(pts)}"/>` : '';
    if (wk >= C.P_WK) out += dot(px(C.P_WK), py(level(C.P_WK)), 6, 'mf-acc') + txt(px(C.P_WK) - 10, py(level(C.P_WK)) - 12, tr('P', 'P'), 22, 'end', 'mf-on');
    if (wk >= C.F_WK) out += cross(px(C.F_WK), py(level(C.F_WK))) + txt(px(C.F_WK) + 14, py(level(C.F_WK)) + 8, tr('F', 'F'), 22, 'start', 'mf-big');
    out += marks;
    return out;
  }
  function pfBracket(a) {
    if (a <= 0.01) return '';
    const y = PY1 + 52;
    return `<g style="opacity:${a.toFixed(2)}"><path class="mf-line" d="M${f1(px(C.P_WK))} ${y - 8}L${f1(px(C.P_WK))} ${y + 8}M${f1(px(C.P_WK))} ${y}L${f1(px(C.F_WK))} ${y}M${f1(px(C.F_WK))} ${y - 8}L${f1(px(C.F_WK))} ${y + 8}"/>`
      + `<rect class="mf-band" x="${f1(px(C.P_WK))}" y="${PY0}" width="${f1(px(C.F_WK) - px(C.P_WK))}" height="${PY1 - PY0}"/>`
      + txt((px(C.P_WK) + px(C.F_WK)) / 2, y + 30, tr('P-F', 'P-F'), 21, 'middle', 'mf-txt') + '</g>';
  }
  // inspections every `every` weeks: hollow ticks, the first one inside the window lit
  function inspections(every, upto) {
    let out = '';
    let found = false;
    for (let w = every; w <= Math.min(upto, C.WEEKS); w += every) {
      const inside = w >= C.P_WK && w < C.F_WK && !found;
      if (inside) found = true;
      out += line(px(w), PY1 - 8, px(w), PY1 + 8, inside ? 'mf-accl' : 'mf-axis') + dot(px(w), PY1, inside ? 6 : 4, inside ? 'mf-acc' : 'mf-hollow');
    }
    return out;
  }
  const METH = [['mUs', tr('ultrasoon', 'ultrasound')], ['mVib', tr('trilling', 'vibration')], ['mOil', tr('olie', 'oil')], ['mIr', tr('thermografie', 'thermography')], ['mHand', tr('hand', 'hand')]];
  function methRow(i, a) {
    if (a <= 0.01) return '';
    const wk = C.TECH[i][1];
    const y = 264 + i * 25;
    const x0 = px(C.F_WK - wk);
    return `<g style="opacity:${a.toFixed(2)}">${txt(x0 - 8, y + 7, `${METH[i][1]} ${wk}`, 20, 'end', 'mf-txt')}<path class="mf-line" d="M${f1(x0)} ${y}L${f1(px(C.F_WK))} ${y}"/>${dot(x0, y, 5)}</g>`;
  }

  // ------------------------------------------------------------ s8: the monthly trend
  const RX0 = 270;
  const RX1 = 612;
  const RY0 = 58;
  const RY1 = 300;
  const rx = (m) => lerp(RX0, RX1, m / 6);
  const ry = (v) => RY1 - (RY1 - RY0) * v / 5;
  function trendSvg(n, ext, stop, dense) {
    let out = PANEL() + exTag(620, 380);
    out += line(RX0, RY0 - 8, RX0, RY1) + line(RX0, RY1, RX1, RY1);
    out += txt(RX0 - 8, RY0 + 8, 'mm/s', 20, 'end', 'mf-mute');
    for (const v of [0, 1, 2, 3, 4]) out += txt(RX0 - 8, ry(v) + 7, String(v), 20, 'end', 'mf-mute');
    const mon = NL ? ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun'] : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    mon.forEach((m, i) => { out += txt(rx(i + 0.5), RY1 + 26, m, 20, 'middle', 'mf-mute'); });
    out += line(RX0, ry(C.ACT), RX1, ry(C.ACT), 'mf-lim') + txt(RX0 + 8, ry(C.ACT) - 8, `${tr('actiegrens', 'action level')} ${dec(C.ACT, 1)}`, 20, 'start', 'mf-txt');
    out += line(RX0, ry(C.WARN), RX1, ry(C.WARN), 'mf-grid') + txt(RX1, ry(C.WARN) - 8, dec(C.WARN, 1), 20, 'end', 'mf-mute');
    const pts = C.TREND.slice(0, Math.ceil(n)).map((v, i) => [rx(i + 0.5), ry(v)]);
    const k = Math.floor(n);
    if (pts.length > 1) out += `<path class="mf-line" d="${fmt(pts.slice(0, Math.max(1, k + (n - k > 0.5 ? 1 : 0))))}"/>`;
    pts.forEach(([x, y], i) => { out += `<g style="opacity:${(i < k ? 1 : n - k).toFixed(2)}">${dot(x, y, 5.5)}${txt(x, y - 14, dec(C.TREND[i], 1), 20, 'middle', 'mf-big')}</g>`; });
    if (ext > 0.01) {
      const m0 = 3.5;
      const m1 = m0 + C.MONTHS * ext;
      out += `<path class="mf-dash" d="M${f1(rx(m0))} ${f1(ry(C.TREND[3]))}L${f1(rx(m1))} ${f1(ry(C.TREND[3] + C.RATE * (m1 - m0)))}"/>`;
      if (ext > 0.98) out += dot(rx(m0 + C.MONTHS), ry(C.ACT), 6, 'mf-acc');
    }
    if (stop > 0.01) {
      out += `<g style="opacity:${stop.toFixed(2)}"><rect class="mf-accf" x="${f1(rx(4.4))}" y="${RY0}" width="${f1(rx(4.6) - rx(4.4))}" height="${RY1 - RY0}" rx="3"/>`
        + txt(rx(4.5), RY1 + 54, tr('stop half mei', 'stop mid-May'), 20, 'middle', 'mf-on') + '</g>';
    }
    if (dense > 0.01) {
      let ticks = '';
      for (let m = 3.5; m <= 5.5; m += 0.5) ticks += line(rx(m), RY1 - 10, rx(m), RY1 + 10, 'mf-accl');
      out += `<g style="opacity:${dense.toFixed(2)}">${ticks}${txt(RX1, RY1 + 54, tr('elke twee weken', 'every two weeks'), 20, 'end', 'mf-on')}</g>`;
    }
    return out;
  }


  // ------------------------------------------------------------ the scenes
  const HUDS = ['pf', 'vib', 'heat', 'oil', 'ultra', 'trend'];
  set(E.pfBase, pfBase());
  set(E.vbBase, vibBase());
  set(E.htBase, heatBase());
  set(E.olBase, sampleSvg(0));
  set(E.ulBase, ultraBase());
  function render(si, u) {
    camera(si, u);
    const { b, p } = beatOf(si, u);
    const clockS = u * C.dur[si];
    const vis = {};
    let running = true;
    let ping = -1; // seconds since the last measurement, or −1
    let tag = false;
    let wk = 0; // the panel screen's week

    if (si === 0) {
      // the panel draws the bearing's curve while the pump runs
      wk = 4 + 22 * span(u, 0.05, 0.9);
      ping = clockS % 2.4;
    } else if (si === 1) {
      vis.pf = span(u, 0, 0.04);
      wk = b === 0 ? 4 + 31 * span(p, 0.05, 0.95) : 35;
      let marks = '';
      if (b === 2) marks = inspections(C.PF / 2, 40 * span(p, 0.1, 0.9)) + txt(612, 372, tr(`venster ${C.PF} wk: meten om de ${C.PF / 2} wk`, `${C.PF} wk window: measure every ${C.PF / 2} wk`), 20, 'end', 'mf-mute');
      if (b === 3) marks = inspections(12, 40 * span(p, 0.1, 0.9)) + txt(612, 372, tr(`venster ${C.PF} wk, ronde om de 12 wk`, `${C.PF} wk window, route every 12 wk`), 20, 'end', 'mf-mute');
      set(E.pfIn, pfCurve(wk, marks) + bearing(300, 296, wk <= C.P_WK ? 0 : 0.2 + 0.8 * (wk - C.P_WK) / C.PF));
      set(E.pfBrIn, pfBracket(b >= 1 ? (b === 1 ? span(p, 0.05, 0.3) : 1) : 0));
      METH.forEach(([key]) => set(E[key], ''));
      running = wk < C.F_WK;
    } else if (si === 2) {
      vis.pf = 1;
      wk = 35;
      set(E.pfIn, pfCurve(35, '') + bearing(300, 296, 1));
      set(E.pfBrIn, '');
      [0, 1, 2, 3, 4].forEach((i) => {
        const beat = i <= 2 ? i : 3;
        const a = b > beat ? 1 : b === beat ? span(p, i === 4 ? 0.55 : 0.05, i === 4 ? 0.75 : 0.3) : 0;
        set(E[METH[i][0]], methRow(i, a));
      });
      running = true;
      if (b <= 1) ping = clockS % 2.4;
    } else if (si === 3) {
      vis.vib = span(u, 0, 0.04);
      wk = 35;
      running = true;
      ping = b <= 1 ? clockS % 2.4 : -1;
      const n = b === 0 ? 0 : b === 1 ? Math.min(5, Math.floor(span(p, 0.05, 0.95) * 5) + 1) : 5;
      const grow = b === 1 ? clamp(span(p, 0.05, 0.95) * 5 - (n - 1), 0, 1) : 1;
      set(E.vbPeaks, spectrumSvg(n, grow));
      set(E.vbGauge, b >= 2 ? gaugeSvg(b === 2 ? 0 : b === 3 ? (p < 0.45 ? 1 : 2) : 2) : '');
    } else if (si === 4) {
      wk = 35;
      running = true;
      vis.heat = b <= 2 ? span(u, 0, 0.04) : 0;
      vis.oil = b >= 3 ? (b === 3 ? span(p, 0, 0.12) : 1) : 0;
      if (b <= 2) {
        set(E.htPhases, phasesSvg(b === 0 ? span(p, 0.1, 0.6) : 1));
        set(E.htList, b === 0 ? listSvg(Math.round(span(p, 0.5, 0.95) * 4)) : '');
        set(E.htLoad, b === 1 ? loadSvg(span(p, 0.08, 0.3)) : b === 2 ? loadSvg(0.35) : '');
        set(E.htHot, b === 2 ? hotSvg(span(p, 0.1, 0.4)) : '');
      } else {
        set(E.olSample, sampleSvg(b === 3 ? Math.round(span(p, 0.25, 0.95) * 4) : 4));
        set(E.olGear, b === 4 ? gearSvg(span(p, 0.1, 0.8)) : '');
      }
    } else if (si === 5) {
      vis.ultra = span(u, 0, 0.04);
      wk = 35;
      running = true;
      set(E.ulBand, bandSvg(b === 0 ? span(p, 0.2, 0.7) : 1));
      set(E.ulFinds, b >= 1 ? findsSvg(b === 1 ? Math.round(span(p, 0.15, 0.85) * 3) : 3) : '');
      set(E.ulLeak, b === 2 ? leakSvg(span(p, 0.1, 0.5), 0) : b === 3 ? leakSvg(1, span(p, 0.1, 0.5)) : '');
      set(E.ulAlarm, b === 4 ? alarmSvg(span(p, 0.1, 0.5)) : '');
    } else if (si === 6) {
      vis.trend = span(u, 0, 0.04);
      wk = 35;
      const n = b === 0 ? 0.5 + span(p, 0.05, 0.9) * 3.5 : 4;
      set(E.trIn, trendSvg(n, b === 2 ? span(p, 0.2, 0.8) : b >= 3 ? 1 : 0, b >= 4 ? (b === 4 ? span(p, 0.4, 0.7) : 1) : 0, b === 5 ? span(p, 0.1, 0.5) : 0));
      if (b === 0) ping = clockS % 2.4;
      tag = b === 4;
    }

    // world parts
    E.fan.setAttribute('d', running ? fanPath(clockS * 2.2) : fanPath(0.4));
    flag(E.lamp, 'data-lit', running);
    if (E.ping) E.ping.style.opacity = ping < 0 ? '0' : (span(ping, 0, 0.1) * Math.exp(-Math.max(0, ping - 0.1) / 0.4)).toFixed(3);
    show(E.tag, tag);
    set(E.scr, screen(wk));
    for (const h of HUDS) { const a = Math.min(1, vis[h] || 0); show(E[h], a > 0.01); fade(E[h], a); }
  }

  return { render };
})();
