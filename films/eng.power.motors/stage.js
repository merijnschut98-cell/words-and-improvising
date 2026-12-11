// The stage of the film "Het draaiveld / The rotating field": a pure function
// of (scene, u). Inlined into the page after the anatomy kit (iso-kit
// functions in scope) and a preamble from build.mjs that defines P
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
  const fmt = (pts) => (pts.length ? 'M' + pts.map(([x, y]) => f1(x) + ' ' + f1(y)).join('L') : '');
  const show = (e, on) => { const want = on ? '' : 'none'; if (e.style.display !== want) e.style.display = want; };
  const set = (e, html) => { if (e.__h !== html) { e.innerHTML = html; e.__h = html; } };
  const fade = (e, a) => { const v = a >= 0.999 ? '' : Math.max(0, a).toFixed(3); if (e.style.opacity !== v) e.style.opacity = v; };
  const flag = (e, name, on) => { if (e.hasAttribute(name) !== !!on) e.toggleAttribute(name, !!on); };
  const dec = (v, d) => (NL ? v.toFixed(d).replace('.', ',') : v.toFixed(d));
  const grp = (v) => { const s = String(Math.round(v)); return s.length >= 4 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, NL ? '.' : ',') : s; };
  const txt = (x, y, t, size = 21, anchor = 'start', cls = 'mf-txt') => `<text class="${cls}" x="${f1(x)}" y="${f1(y)}" font-size="${size}" text-anchor="${anchor}">${t}</text>`;
  const rect = (x, y, w, h, cls = 'mf-panel', r = 8) => `<rect class="${cls}" x="${f1(x)}" y="${f1(y)}" width="${f1(Math.max(0, w))}" height="${f1(Math.max(0, h))}" rx="${r}"/>`;
  const line = (x0, y0, x1, y1, cls = 'mf-axis') => `<path class="${cls}" d="M${f1(x0)} ${f1(y0)}L${f1(x1)} ${f1(y1)}"/>`;
  const dot = (x, y, r = 5, cls = 'mf-dot') => `<circle class="${cls}" cx="${f1(x)}" cy="${f1(y)}" r="${r}"/>`;
  const op = (a, body) => (a <= 0.01 ? '' : a >= 0.999 ? body : `<g style="opacity:${a.toFixed(2)}">${body}</g>`);
  const EX = tr('voorbeeld', 'example');
  const exTag = (x = 620, y = 40) => txt(x, y, EX, 20, 'end', 'mf-mute');
  const PANEL = () => rect(204, 12, 428, 376);
  const MARKS = [E['mk-plate']].filter(Boolean);
  const on = (b, i, p, a = 0.05, z = 0.3) => (b > i ? 1 : b === i ? span(p, a, z) : 0);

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
    // the part marker: a radius of 18 stage units whatever the zoom (the kit draws circles with a non-scaling stroke)
    for (const m of MARKS) m.setAttribute('r', f1(18 / s));
  }

  // ------------------------------------------------------------ the world's live parts
  // the fan behind the cowl's grille: seven blades
  const at = (p) => iso(p, P);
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
  // ------------------------------------------------------------ s5–s7: a section through the motor
  const SC = [318, 204];
  const RO = 114;
  const RB = 80;
  const RR = 72;
  const SLOTS = 12;
  function sectBase() {
    return PANEL() + txt(222, 352, tr('schema, 2-polig', 'diagram, 2-pole'), 20, 'start', 'mf-mute') + txt(222, 380, tr('vertraagd, slip overdreven', 'slowed, slip exaggerated'), 20, 'start', 'mf-mute');
  }
  // the stator: a ring with twelve slots; each slot's copper lit by its phase current (positive petrol, negative grey)
  function statorSvg(wt, cur) {
    let out = `<path class="mf-iron" fill-rule="evenodd" d="M${SC[0] + RO} ${SC[1]}A${RO} ${RO} 0 1 0 ${SC[0] - RO} ${SC[1]}A${RO} ${RO} 0 1 0 ${SC[0] + RO} ${SC[1]}ZM${SC[0] + RB} ${SC[1]}A${RB} ${RB} 0 1 0 ${SC[0] - RB} ${SC[1]}A${RB} ${RB} 0 1 0 ${SC[0] + RB} ${SC[1]}Z"/>`;
    for (let i = 0; i < SLOTS; i++) {
      const a = (i / SLOTS) * 2 * Math.PI;
      const c = Math.cos(wt - a);
      const pts = [[RB + 3, -0.11], [RB + 26, -0.13], [RB + 26, 0.13], [RB + 3, 0.11]].map(([r, d]) => [SC[0] + r * Math.cos(a + d), SC[1] + r * Math.sin(a + d)]);
      out += `<path class="mf-panel" d="${fmt(pts)}Z"/>`;
      if (cur > 0.01) out += `<path class="${c >= 0 ? 'mf-cu' : 'mf-cuN'}" style="opacity:${(cur * (0.15 + 0.85 * Math.abs(c))).toFixed(2)}" d="${fmt(pts)}Z"/>`;
    }
    // the three phases' names at their slots
    ['U', 'V', 'W'].forEach((n, k) => { const a = (k * 2 * Math.PI) / 3 - Math.PI / 2; out += txt(SC[0] + (RO + 16) * Math.cos(a), SC[1] + (RO + 16) * Math.sin(a) + 7, n, 20, 'middle', 'mf-mute'); });
    return out;
  }
  // the cage rotor: laminations, 16 bars and the shaft with its key, turned by th
  function rotorSvg(th) {
    let out = `<circle class="mf-tile" cx="${SC[0]}" cy="${SC[1]}" r="${RR}"/>`;
    for (let i = 0; i < 16; i++) { const a = th + (i / 16) * 2 * Math.PI; out += dot(SC[0] + (RR - 10) * Math.cos(a), SC[1] + (RR - 10) * Math.sin(a), 4.5, 'mf-hollow'); }
    out += `<circle class="mf-iron" cx="${SC[0]}" cy="${SC[1]}" r="17"/>`;
    out += line(SC[0] + 17 * Math.cos(th), SC[1] + 17 * Math.sin(th), SC[0] + (RR - 22) * Math.cos(th), SC[1] + (RR - 22) * Math.sin(th), 'mf-line');
    return out;
  }
  // the field: an arrow across the bore, N at its head
  function fieldSvg(ang, a) {
    if (a <= 0.01) return '';
    const L = RB - 6;
    const hx = SC[0] + L * Math.cos(ang);
    const hy = SC[1] + L * Math.sin(ang);
    const head = [[hx, hy], [hx - 24 * Math.cos(ang - 0.42), hy - 24 * Math.sin(ang - 0.42)], [hx - 24 * Math.cos(ang + 0.42), hy - 24 * Math.sin(ang + 0.42)]];
    return op(a, `<path class="mf-accl" style="stroke-width:4" d="M${f1(SC[0] - L * Math.cos(ang))} ${f1(SC[1] - L * Math.sin(ang))}L${f1(hx - 14 * Math.cos(ang))} ${f1(hy - 14 * Math.sin(ang))}"/>` + `<path class="mf-acc" d="${fmt(head)}Z"/>`);
  }
  function sideSvg(lines) {
    return lines.map(([t, a, cls, y]) => op(a, txt(458, y, t, 21, 'start', cls || 'mf-txt'))).join('');
  }

  // ------------------------------------------------------------ s4: a pair of gears (the gearbox)
  const G1 = [290, 205];
  const G2 = [450, 205];
  const R1 = 40;
  const R2 = 120;
  const T1 = 8;
  const T2 = 24;
  function gearPath(c, r, teeth, th) {
    const pts = [];
    const n = teeth * 4;
    for (let i = 0; i < n; i++) {
      const a = th + (i / n) * 2 * Math.PI;
      const rr = i % 4 < 2 ? r + 7 : r - 4;
      pts.push([c[0] + rr * Math.cos(a), c[1] + rr * Math.sin(a)]);
    }
    return fmt(pts) + 'Z';
  }
  function gearBase() { return PANEL(); }
  function gearIn(clock, a) {
    // the small gear turns three times for one turn of the big one, the other way round, and the teeth mesh
    const th1 = clock * 1.5;
    const p1 = (2 * Math.PI) / T1;
    const p2 = (2 * Math.PI) / T2;
    const th2 = Math.PI - 0.75 * p2 - (th1 + p1 / 4) / 3;
    let out = `<path class="mf-iron" d="${gearPath(G1, R1, T1, th1)}"/><circle class="mf-tile" cx="${G1[0]}" cy="${G1[1]}" r="12"/>`;
    out += `<path class="mf-iron" d="${gearPath(G2, R2, T2, th2)}"/><circle class="mf-tile" cx="${G2[0]}" cy="${G2[1]}" r="36"/>`;
    out += line(G1[0], G1[1], G1[0] + 12 * Math.cos(th1), G1[1] + 12 * Math.sin(th1), 'mf-line') + line(G2[0], G2[1], G2[0] + 36 * Math.cos(th2), G2[1] + 36 * Math.sin(th2), 'mf-line');
    out += txt(222, 54, tr('motor: snel, weinig koppel', 'motor: fast, little torque', 420), 22, 'start', 'mf-txt');
    out += op(a, txt(222, 352, tr('as eruit: langzamer, meer koppel', 'shaft out: slower, more torque', 420), 22, 'start', 'mf-on') + txt(222, 378, tr('min de verliezen van de kast', 'minus the losses of the gearbox', 420), 20, 'start', 'mf-mute'));
    return out;
  }

  // ------------------------------------------------------------ s6: how motors fail
  const WB = [258, 578];
  function wearBase() {
    let out = PANEL() + rect(232, 56, 372, 100, 'mf-tile', 12) + rect(216, 100, 404, 12, 'mf-iron', 3);
    out += `<path class="mf-cuN" d="M330 66h176v26h-176zM330 120h176v26h-176z"/>`;
    for (const x of WB) out += `<circle class="mf-hollow" cx="${x}" cy="106" r="15"/>` + dot(x, 106, 4);
    out += txt(WB[0], 184, tr('lager', 'bearing'), 20, 'middle', 'mf-mute') + txt(418, 184, tr('wikkeling', 'winding'), 20, 'middle', 'mf-mute') + txt(WB[1], 184, tr('lager', 'bearing'), 20, 'middle', 'mf-mute');
    return out;
  }
  function bearIn(hi, wave, clock) {
    let out = '';
    if (hi > 0.01) out += op(hi, WB.map((x) => `<circle class="mf-accf" cx="${x}" cy="106" r="22"/>`).join('') + `<path class="mf-accf" d="M330 66h176v26h-176zM330 120h176v26h-176z"/>`);
    if (wave) {
      const ph = (clock * 1.2) % 1;
      for (let i = 0; i < 3; i++) {
        const q = (i + ph) % 3;
        const r = 26 + q * 13;
        out += op(1 - q / 3, `<path class="mf-accl" d="M${f1(WB[0] + r * Math.cos(-0.9))} ${f1(106 + r * Math.sin(-0.9))}A${r} ${r} 0 0 1 ${f1(WB[0] + r * Math.cos(0.9))} ${f1(106 + r * Math.sin(0.9))}"/>`);
      }
      out += txt(222, 250, tr('gerommel of gejank', 'rumbling or whining'), 22, 'start', 'mf-on') + txt(222, 284, tr('warmte: voel de behuizing', 'heat: feel the housing', 420), 22, 'start', 'mf-txt');
    }
    return out;
  }
  function isolIn(scale, life) {
    let out = '';
    if (scale > 0.01) {
      const X0 = 232;
      const X1 = 604;
      const tx = (t) => X0 + ((X1 - X0) * (t - 40)) / 160;
      out += op(scale, line(X0, 258, X1, 258, 'mf-axis') + [40, 80, 120, 160, 200].map((t) => line(tx(t), 252, tx(t), 264) + txt(tx(t), 290, String(t), 18, 'middle', 'mf-mute')).join('')
        + `<rect class="mf-accf" x="${f1(tx(155) - 2)}" y="240" width="4" height="36"/>` + txt(tx(155), 226, tr('klasse F: 155 °C', 'class F: 155 °C'), 22, 'middle', 'mf-on') + txt(222, 330, tr('hoogste temperatuur voor de isolatie', 'highest temperature for the insulation', 420), 20, 'start', 'mf-mute'));
    }
    if (life > 0.01) {
      const rows = [[tr('op de grens', 'at the limit'), 1], ['+10 °C', 0.5], ['+20 °C', 0.25]];
      rows.forEach(([name, v], i) => {
        const y = 222 + i * 40;
        const a = i === 0 ? 1 : span(life, i * 0.3, i * 0.3 + 0.35);
        out += op(a * life, txt(232, y + 16, name, 21, 'start', 'mf-txt') + `<rect class="fp-meter"${i === 0 ? ' data-top=""' : ''} x="360" y="${y}" width="${f1(244 * v)}" height="20" rx="3"/>`);
      });
      out += op(life, txt(222, 350, tr('levensduur van de wikkeling', 'life of the winding', 420), 20, 'start', 'mf-mute'));
    }
    return out;
  }
  function askIn(a) {
    const rows = [tr('temperatuur', 'temperature'), tr('trillingen', 'vibration'), tr('starts per uur', 'starts per hour')];
    return op(a, txt(222, 230, tr('herwikkelen of nieuwe IE3?', 'rewind or new IE3?', 420), 23, 'start', 'mf-on')
      + rows.map((t, i) => dot(240, 274 + i * 40 - 7, 5, 'mf-acc') + txt(258, 274 + i * 40, t, 22, 'start', 'mf-txt')).join(''));
  }

  // ------------------------------------------------------------ s9: the IE classes
  function ieBase() { return PANEL() + exTag(620, 380); }
  function ieLadder(mark) {
    let out = '';
    for (let i = 0; i < 5; i++) {
      const x = 222 + i * 78;
      const lit = i === 2 && mark > 0.5;
      out += rect(x, 40, 70, 42, lit ? 'mf-accf' : 'mf-tile', 5) + txt(x + 35, 69, `IE${i + 1}`, 21, 'middle', lit ? 'mf-on' : 'mf-mono');
    }
    out += op(mark, txt(222, 112, tr('EU, de meeste nieuwe motoren:', 'EU, most new motors:'), 20, 'start', 'mf-mute')
      + txt(222, 138, tr('IE3 sinds 2021: 0,75 tot 1.000 kW', 'IE3 since 2021: 0.75 to 1,000 kW'), 20, 'start', 'mf-txt')
      + txt(222, 164, tr('IE4 sinds 2023: 75 tot 200 kW', 'IE4 since 2023: 75 to 200 kW'), 20, 'start', 'mf-txt'));
    return out;
  }
  function ieIn(bars, save, hours) {
    let out = '';
    const W0 = 390;
    const row = (y, name, v, a, top) => op(a, txt(222, y, name, 21, 'start', 'mf-txt') + txt(612, y, `${dec(v, 1)} kW`, 21, 'end', 'mf-big')
      + `<rect class="fp-meter"${top ? ' data-top=""' : ''} x="222" y="${y + 10}" width="${f1(W0 * v / C.IN1 * a)}" height="16" rx="3"/>`);
    out += row(196, tr('IE1, zo’n 90%', 'IE1, about 90%'), C.IN1, span(bars, 0, 0.5), false);
    out += row(254, `IE3, ${dec(93.6, 1)}%`, C.IN3, span(bars, 0.4, 0.9), false);
    if (bars > 0.95) out += `<rect class="mf-accf" x="${f1(222 + W0 * C.IN3 / C.IN1)}" y="206" width="${f1(W0 * (1 - C.IN3 / C.IN1))}" height="16" rx="2"/>`;
    out += op(save, txt(222, 318, `${dec(1.1, 1)} kW × ${grp(C.YEAR_H)} ${tr('uur', 'h')} ≈ ${grp(6400)} kWh`, 22, 'start', 'mf-on') + txt(222, 348, tr('≈ €960 per jaar, bij €0,15', '≈ €960 a year, at €0.15'), 20, 'start', 'mf-txt'));
    out += op(hours, txt(222, 222, tr('1% van 75 kW', '1% of 75 kW'), 23, 'start', 'mf-txt') + txt(222, 262, `× ${grp(C.YEAR_H)} ${tr('uur', 'h')}`, 23, 'start', 'mf-txt') + txt(222, 308, `= ${grp(4500)} kWh ${tr('per jaar', 'a year')}`, 26, 'start', 'mf-on'));
    return out;
  }

  // ------------------------------------------------------------ the scenes
  const HUDS = ['sect', 'gear', 'ie', 'wear'];
  set(E.scBase, sectBase());
  set(E.grBase, gearBase());
  set(E.ieBase, ieBase());
  set(E.wrBase, wearBase());
  const SLOW = 2 * Math.PI * 0.22; // the drawn field turns 0,22 times a second
  const SLIPV = 0.18; // the drawn slip, much larger than 2 % so the eye can see it
  function render(si, u) {
    camera(si, u);
    const { b, p } = beatOf(si, u);
    const clockS = u * C.dur[si];
    const vis = {};

    if (si <= 3) {
      const wt = clockS * SLOW;
      // s4's gear beat swaps the section for the gears, and back
      const gear = si === 3 && b === 1 ? Math.min(span(p, 0, 0.07), 1 - span(p, 0.93, 1)) : 0;
      vis.sect = (si === 0 ? span(u, 0.2, 0.3) : span(u, 0, 0.04)) * (1 - gear);
      vis.gear = gear;
      const cur = si === 0 ? on(b, 1, p, 0.3, 0.6) : 1;
      const fieldA = si === 0 ? on(b, 2, p, 0.05, 0.25) : 1;
      // s1: the rotor turns with the field once the field is shown; from s2 on it visibly slips behind
      const rot = wt * (1 - SLIPV) - Math.PI / 2;
      set(E.scStator, statorSvg(wt, cur));
      set(E.scRotor, rotorSvg(fieldA > 0.5 || si > 0 ? rot : -Math.PI / 2));
      set(E.scField, fieldSvg(wt - Math.PI / 2, fieldA));
      let side = [];
      let slip = [];
      let sync = [];
      if (si === 0) {
        side = [[tr('50 Hz', '50 Hz'), on(b, 3, p, 0.2, 0.4), 'mf-big', 70], [tr('2, 4, 6 polen', '2, 4, 6 poles'), on(b, 3, p, 0.4, 0.6), 'mf-txt', 100]];
      } else if (si === 1) {
        side = [[tr('rotor: kooi', 'rotor: cage'), on(b, 0, p, 0.2, 0.5), 'mf-txt', 70], [tr('veld sleept', 'field drags'), on(b, 1, p, 0.3, 0.6), 'mf-on', 120], [tr('de rotor mee', 'the rotor along'), on(b, 1, p, 0.3, 0.6), 'mf-on', 148]];
        slip = [[tr('rotor trager', 'rotor slower'), on(b, 2, p, 0.2, 0.5), 'mf-txt', 250], [tr('slip 1 tot 5%', 'slip 1 to 5%'), on(b, 2, p, 0.4, 0.7), 'mf-big', 280],
          [tr('meer last,', 'more load,'), on(b, 3, p, 0.4, 0.7), 'mf-txt', 330], [tr('meer slip', 'more slip'), on(b, 3, p, 0.4, 0.7), 'mf-txt', 358]];
      } else if (si === 2) {
        sync = [['120 × 50 / 4', 1, 'mf-mono', 60], [tr('= 1.500 tpm', '= 1,500 rpm'), on(b, 0, p, 0.4, 0.7), 'mf-on', 90],
          [tr('2 polen: 3.000', '2 poles: 3,000'), on(b, 1, p, 0.1, 0.4), 'mf-txt', 138],
          [tr('4 polen: 1.500', '4 poles: 1,500'), on(b, 1, p, 0.1, 0.4), 'mf-txt', 164],
          [tr('6 polen: 1.000', '6 poles: 1,000'), on(b, 1, p, 0.3, 0.6), 'mf-txt', 190],
          [tr('8 polen: 750', '8 poles: 750'), on(b, 1, p, 0.5, 0.8), 'mf-txt', 216]];
        slip = [[tr('rotor 1.470', 'rotor 1,470'), on(b, 2, p, 0.1, 0.4), 'mf-txt', 262], [`slip ${Math.round(C.SLIP * 100)}%`, on(b, 2, p, 0.5, 0.8), 'mf-big', 292]];
      } else {
        const ex = b === 0 ? [['98 Nm', tr('bij 15 kW', 'at 15 kW'), tr('op 1.460 tpm', 'at 1,460 rpm')]] : b >= 2 ? [['195 Nm', tr('bij 30 kW', 'at 30 kW'), tr('op 1.470 tpm', 'at 1,470 rpm')]] : [];
        const a = b === 0 ? span(p, 0.5, 0.8) : b === 2 ? span(p, 0.3, 0.6) : b === 3 ? 1 : 0;
        side = ex.length ? [[ex[0][0], a, 'mf-big', 70], [ex[0][1], a, 'mf-txt', 100], [ex[0][2], a, 'mf-txt', 128]] : [];
      }
      set(E.scSide, sideSvg(side));
      set(E.scSlip, sideSvg(slip));
      set(E.scSync, sideSvg(sync));
      set(E.grIn, gearIn(clockS, b === 1 ? span(p, 0.5, 0.8) : 0));
    } else if (si === 4) {
      vis.ie = span(u, 0, 0.04);
      set(E.ieLadder, ieLadder(on(b, 1, p, 0.1, 0.4)));
      set(E.ieIn, ieIn(b >= 3 ? on(b, 3, p, 0.05, 0.8) : 0, b === 4 ? span(p, 0.1, 0.5) : 0, b === 2 ? span(p, 0.15, 0.55) : 0));
    } else if (si === 5) {
      vis.wear = span(u, 0, 0.04);
      set(E.wrBear, bearIn(b === 0 ? span(p, 0.3, 0.7) : 0, b === 3, clockS));
      set(E.wrIsol, isolIn(b === 1 ? span(p, 0.1, 0.5) : 0, b === 2 ? span(p, 0.1, 0.9) : 0));
      set(E.wrAsk, askIn(b === 4 ? span(p, 0.1, 0.5) : 0));
    }

    // world parts
    E.fan.setAttribute('d', fanPath(clockS * 2.2));
    for (const h of HUDS) { const a = Math.min(1, vis[h] || 0); show(E[h], a > 0.01); fade(E[h], a); }
  }

  return { render };
})();
