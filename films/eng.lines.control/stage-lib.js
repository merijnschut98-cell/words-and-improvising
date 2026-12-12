// The stage library of the two control films "Hoe een machine denkt / How a machine thinks" (eng.lines.plc and
// eng.lines.oee_auto): the drawings and one render function of a picture, a pure function of (picture, scene, u, map).
// Inlined into the page after the anatomy kit (iso-kit functions in scope, the lathe module as G) and a preamble that
// defines P (projection), C (world constants, this film's cameras CAM and scene lengths dur), W and H. Moves are placed
// per caption beat (beatStarts), so the video's narration timing (films/_kit/beatwarp.js) keeps them in step. The film's
// own stage.js maps its scenes to pictures and closes the function.
/* global G, P, C, CAM, W, H, iso, solidSvg, lineSvg, dotsSvg, slabOf, cylinder, sideSeam, corners, segment, lineOnTop, haloOf, pathOf, depthOf, translateAlong, span, beatStarts */
const STAGE = (() => {
  const svg = document.querySelector('.fp-stage svg');
  // ------------------------------------------------------------ repeated parts, drawn once at load
  // The guard fence (posts, frames, mesh) and the bottling line (bed, rails,
  // six identical machines with their hoods and signal lamps) are static, but
  // repeated: drawing them here instead of in the page keeps the page small.
  {
    const box = (plan, z0, z1, style = {}, bevel = 0.4, steps = 1) => solidSvg(slabOf({ r: 0.6, ...plan }, z0, z1 - z0, P, steps, bevel), { tone: 'mid', ...style });
    const post = (cx, cy, r, z0, z1, style = {}, steps = 12) => solidSvg(cylinder(cx, cy, r, z0, z1 - z0, P, steps, 0), { tone: 'mid', ...style });
    const seam = (plan, z, inset = 2) => lineSvg(sideSeam({ r: 0.6, ...plan }, z, P, inset), { tone: 'faint' });
    const screws = (plan, z, inset) => dotsSvg(corners(plan, inset).map(([x, y]) => iso([x, y, z], P)), { size: 0.45 });
    const g = (key, body) => `<g data-k="${key}">${body}</g>`;
    // the fence
    const FY = C.FENCE_Y;
    const POSTS = [-58, -28, 4, C.DOOR.x0, C.DOOR.x1, 86];
    let fence = '';
    for (const x of POSTS) fence += box({ x: x - 1.6, y: FY - 1.6, w: 3.2, d: 3.2, r: 0.3 }, 0, 86, {}, 0.2, 1);
    for (let i = 0; i + 1 < POSTS.length; i++) {
      const [x0, x1] = [POSTS[i], POSTS[i + 1]];
      if (x0 === C.DOOR.x0) continue;
      const mesh = [];
      for (let x = x0 + 6; x < x1 - 2; x += 6) mesh.push(segment([x, FY, 10], [x, FY, 80], P));
      for (let z = 18; z < 80; z += 8) mesh.push(segment([x0 + 1.6, FY, z], [x1 - 1.6, FY, z], P));
      fence += lineSvg(mesh.join(''), { tone: 'faint' }) + lineSvg(segment([x0 + 1.6, FY, 10], [x1 - 1.6, FY, 10], P) + segment([x0 + 1.6, FY, 80], [x1 - 1.6, FY, 80], P), { tone: 'mid' });
    }
    svg.querySelector('[data-k="fence"]').innerHTML = fence;
    // the bottling line
    const BZ = C.BELT_Z;
    const BED = { x: 132, y: -9, w: 428, d: 18, r: 1 };
    let line = `<path class="iso-halo" d="${haloOf({ x: 128, y: -70, w: 436, d: 82, r: 3 }, 0, 2, P)}"/>`;
    for (const x of [140, 210, 280, 350, 420, 490, 552]) line += box({ x: x - 2, y: -7, w: 4, d: 4, r: 0.3 }, 0, BZ - 6, { tone: 'lo' }, 0, 1);
    line += box(BED, BZ - 6, BZ, { inner: seam(BED, BZ - 3) }, 0.3, 2);
    line += lineSvg([-5, 0, 5].map((y) => lineOnTop([BED.x + 2, y], [BED.x + BED.w - 2, y], BZ, P)).join(''), { tone: 'faint' });
    line += box({ x: BED.x, y: -8, w: BED.w, d: 1.4, r: 0.2 }, BZ + 6, BZ + 8, { crease: 'none' }, 0, 1);
    C.MACH.forEach((cx, i) => {
      const b = { x: cx - 26, y: -66, w: 52, d: 50, r: 1.5 };
      const face = b.y + b.d;
      const glass = pathOf([[cx - 20, face, 30], [cx + 4, face, 30], [cx + 4, face, 58], [cx - 20, face, 58]].map((p) => iso(p, P)), true);
      const body = box(b, 0, 76, { inner: seam(b, 70, 3) + seam(b, 8, 3) }, 0.6, 2)
        + `<path class="lc-glass" d="${glass}"/>` + lineSvg(segment([cx + 8, face, 30], [cx + 8, face, 58], P) + segment([cx + 12, face, 30], [cx + 12, face, 58], P), { tone: 'lo' })
        + dotsSvg([[cx + 10, face, 62], [cx + 10, face, 26]].map((p) => iso(p, P)), { size: 0.5 })
        + screws(b, 76, 3)
        + post(cx + 16, -56, 2.6, 76, 78, { tone: 'lo' })
        + g('lamp' + i, post(cx + 16, -56, 2.2, 78, 82, { crease: 'lo' })) + g('lampB' + i, post(cx + 16, -56, 2.2, 82, 86, { crease: 'lo' }))
        + post(cx + 16, -56, 2.4, 86, 87, {});
      line += i === 3 ? `<g data-cue="lab">${body}</g>` : body;
    });
    line += g('bottles', '');
    C.MACH.forEach((cx, i) => {
      const h = { x: cx - 22, y: -16, w: 44, d: 30, r: 1 };
      const hood = box(h, 64, 76, { inner: seam(h, 70, 2) }, 0.4, 2) + screws(h, 76, 2);
      line += i === 3 ? `<g data-cue="lab">${hood}</g>` : hood;
    });
    line += box({ x: BED.x, y: 7, w: BED.w, d: 1.4, r: 0.2 }, BZ + 6, BZ + 8, { crease: 'none' }, 0, 1);
    for (const x of [150, 260, 370, 480]) line += box({ x, y: 7.4, w: 2, d: 1.2, r: 0.2 }, BZ, BZ + 6, { tone: 'lo' }, 0, 1);
    svg.querySelector('[data-k="line"]').innerHTML = line;
  }
  const E = {};
  svg.querySelectorAll('[data-k]').forEach((el) => { E[el.getAttribute('data-k')] = el; });
  const LED = {};
  svg.querySelectorAll('[data-led]').forEach((el) => { LED[el.getAttribute('data-led')] = el; });
  const FLAG = [...svg.querySelectorAll('[data-flag]')];
  const D = JSON.parse(document.getElementById('film-data').textContent);
  const NL = document.documentElement.getAttribute('lang') !== 'en';
  const tr = (nl, en) => (NL ? nl : en);
  const X = [1, 0, 0];
  const Z = [0, 0, 1];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const f1 = (v) => (Math.round(v * 10) / 10).toString();
  const f2 = (v) => v.toFixed(2);
  const at = (p) => iso(p, P);
  const fmt = (pts) => (pts.length ? 'M' + pts.map(([x, y]) => f2(x) + ' ' + f2(y)).join('L') : '');
  const show = (e, on) => { const want = on ? '' : 'none'; if (e.style.display !== want) e.style.display = want; };
  const set = (e, html) => { if (e.__h !== html) { e.innerHTML = html; e.__h = html; } };
  const move = (e, by) => { const t = translateAlong(P, by); if (e.__t !== t) { e.setAttribute('transform', t); e.__t = t; } };
  const fade = (e, a) => { const v = a >= 0.999 ? '' : Math.max(0, a).toFixed(3); if (e.style.opacity !== v) e.style.opacity = v; };
  const flag = (e, name, on) => { if (e.hasAttribute(name) !== !!on) e.toggleAttribute(name, !!on); };
  const num = (v) => (NL ? String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '.') : String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ','));
  const txt = (x, y, t, size = 21, anchor = 'start', cls = 'lc-txt') => `<text class="${cls}" x="${f1(x)}" y="${f1(y)}" font-size="${size}" text-anchor="${anchor}">${t}</text>`;
  const rect = (x, y, w, h, cls = 'lc-panel', r = 8) => `<rect class="${cls}" x="${f1(x)}" y="${f1(y)}" width="${f1(Math.max(0, w))}" height="${f1(Math.max(0, h))}" rx="${r}"/>`;
  const line = (x0, y0, x1, y1, cls = 'lc-axis') => `<path class="${cls}" d="M${f1(x0)} ${f1(y0)}L${f1(x1)} ${f1(y1)}"/>`;
  const S = (paths, style = {}) => solidSvg(paths, { tone: 'mid', ...style });
  const EXAMPLE = tr('voorbeeld', 'example');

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

  let view = { cx: 0, cy: 0, s: 1 };
  function camera(si, u) {
    const c = CAM[si];
    const k = span(u, c.a ?? 0, c.b ?? 1);
    const cx = lerp(c.from[0], c.to[0], k);
    const cy = lerp(c.from[1], c.to[1], k);
    const s = W / lerp(c.from[2], c.to[2], k);
    view = { cx, cy, s };
    const t = `translate(${f1(W / 2)} ${f1(H / 2)}) scale(${s.toFixed(4)}) translate(${f1(-cx)} ${f1(-cy)})`;
    if (E.world.__t !== t) { E.world.setAttribute('transform', t); E.world.__t = t; }
  }
  // a world point on the stage (for a marker in the HUD)
  const toStage = (p) => { const [x, y] = at(p); return [(x - view.cx) * view.s + W / 2, (y - view.cy) * view.s + H / 2]; };

  // ------------------------------------------------------------ the station
  // st: { jaw 0..1, ram 0..1, part, leds: {key: on}, tower: 0 run | 1 wait | 2 stop | -1 off, chainCut, estop 0..1, hmi }
  function hmiFace(state) {
    // small rule lines on the console screen: the step bar, lit at the current step
    const y = C.ESTOP[1] - 3 + 0.01;
    let out = '';
    for (let i = 0; i < 5; i++) {
      const x0 = -236 + i * 4.6;
      const pts = [[x0, y, C.CON_Z + 14], [x0 + 3.6, y, C.CON_Z + 14], [x0 + 3.6, y, C.CON_Z + 17], [x0, y, C.CON_Z + 17]].map(at);
      out += `<path class="${i + 1 === state ? 'lc-acc' : 'lc-card'}" d="${fmt(pts)}Z"/>`;
    }
    const rows = [[-236, -218], [-236, -222], [-236, -226]];
    rows.forEach(([a, b], i) => { out += `<path class="lc-dim" style="stroke-width:1" d="${fmt([at([a, y, C.CON_Z + 10 - i * 2.4]), at([b, y, C.CON_Z + 10 - i * 2.4])])}"/>`; });
    return out;
  }
  function renderStation(st) {
    move(E.jaw, [-C.JAW.stroke * (st.jaw || 0), 0, 0]);
    move(E.ram, [0, 0, -C.RAM_STROKE * (st.ram || 0)]);
    show(E.part, st.part !== false);
    for (const key in LED) flag(LED[key], 'data-on', !!(st.leds || {})[key]);
    FLAG.forEach((f) => flag(f, 'data-on', !!st.k12));
    [0, 1, 2].forEach((i) => { const seg = E['seg' + i]; flag(seg, 'data-lit', st.tower === i); });
    show(E.chainWhole, !st.chainCut);
    show(E.chainCut, !!st.chainCut);
    move(E.estopHead, [0, 0, -1.6 * (st.estop || 0)]);
    set(E.hmiTxt, hmiFace(st.hmi || 0));
  }

  // ------------------------------------------------------------ the robot cell
  const norm = (v) => { const l = Math.hypot(...v); return v.map((c) => c / l); };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const add = (a, b) => a.map((v, i) => v + b[i]);
  const mul = (a, s) => a.map((v) => v * s);
  // a round bar from p0 to p1
  function bar(p0, p1, r, style = {}) {
    const d = [p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]];
    const len = Math.hypot(...d);
    const a = norm(d);
    const b = Math.abs(a[2]) > 0.95 ? norm(cross(a, X)) : norm(cross(a, Z));
    const c = cross(a, b);
    return S(G.disc(0, len, r, G.frameOf(p0, a, b, c), P, { steps: 18 }), style);
  }
  // a short disc along a horizontal axis (a joint housing)
  function joint(o, axis, r, w, style = {}) {
    const a = norm(axis);
    const b = norm(cross(a, Z));
    return S(G.disc(-w / 2, w / 2, r, G.frameOf(o, a, b, Z), P, { steps: 24 }), style);
  }
  function robotSvg(phi, lift) {
    const [rx, ry] = C.ROBOT;
    const dir = [Math.cos(phi), Math.sin(phi), 0];
    const side = [-Math.sin(phi), Math.cos(phi), 0];
    const sh = [rx, ry, 34];
    const up = 0.9 - 0.25 * lift;
    const elbow = add(sh, add(mul(dir, 40 * Math.cos(up)), [0, 0, 40 * Math.sin(up)]));
    const fa = -0.35 - 0.3 * lift;
    const wrist = add(elbow, add(mul(dir, 34 * Math.cos(fa)), [0, 0, 34 * Math.sin(fa)]));
    const tool = add(wrist, [0, 0, -10]);
    let out = S(cylinder(rx, ry, 9, 22, 6, P, 28, 0), { tone: 'mid', crease: 'lo' });
    out += joint(sh, side, 8, 14, { tone: 'mid' });
    out += bar(sh, elbow, 5, { tone: 'hi', crease: 'lo' });
    out += joint(elbow, side, 5.6, 11, { tone: 'mid' });
    out += bar(elbow, wrist, 3.6, { tone: 'hi', crease: 'lo' });
    out += joint(wrist, side, 3.8, 8, { tone: 'mid' });
    out += bar(wrist, tool, 2.2, { tone: 'mid' });
    out += bar(add(tool, mul(side, -3.4)), add(tool, add(mul(side, -3.4), [0, 0, -6])), 1, { tone: 'hi' });
    out += bar(add(tool, mul(side, 3.4)), add(tool, add(mul(side, 3.4), [0, 0, -6])), 1, { tone: 'hi' });
    return out;
  }
  // the door, hinged at x1, swinging out toward the viewer by th (rad)
  function doorSvg(th) {
    const h = [C.DOOR.x1, C.FENCE_Y, 0];
    const u = [-Math.cos(th), Math.sin(th), 0];
    const n = [Math.sin(th), Math.cos(th), 0];
    const F = G.frameOf(h, n, u, Z);
    const w = C.DOOR.x1 - C.DOOR.x0;
    const pr = (b0, b1, c0, c1, tone = 'mid') => S(G.prismOf(F, [[b0, c0], [b1, c0], [b1, c1], [b0, c1]], -0.8, 0.8, P), { tone, crease: 'lo' });
    const pt = (b, c) => add(h, add(mul(u, b), [0, 0, c]));
    const mesh = [];
    for (let b = 6; b < w - 3; b += 4) mesh.push(fmt([at(pt(b, 12)), at(pt(b, 78))]));
    for (let c = 16; c < 78; c += 6) mesh.push(fmt([at(pt(3.6, c)), at(pt(w - 3.6, c))]));
    return `<path class="iso-line" data-tone="faint" style="stroke:var(--anatomy-faint);stroke-width:.8;fill:none" d="${mesh.join('')}"/>`
      + pr(1.6, w - 1.6, 8, 12) + pr(1.6, w - 1.6, 78, 82) + pr(1.6, 4.4, 12, 78) + pr(w - 4.4, w - 1.6, 12, 78)
      + pr(2, 4.6, 48, 54, 'hi');
  }

  // ------------------------------------------------------------ the bottling line
  function bottleSvg(x) {
    const z = C.BELT_Z;
    return S(cylinder(x, 0, 3.4, z, 12, P, 16, 0.6), { tone: 'mid', crease: 'lo' })
      + S(cylinder(x, 0, 1.7, z + 12, 5, P, 12, 0), { tone: 'mid' })
      + S(cylinder(x, 0, 1.9, z + 17, 2, P, 12, 0), { tone: 'hi', crease: 'lo' });
  }
  const LAB = C.MACH[3];
  function bottlesSvg(mode, clockS) {
    const xs = [];
    if (mode === 'flow') {
      // the labeller stops now and then (micro-stops); bottles queue up in front of it
      const T = 5;
      const runFor = 3.6;
      const cyc = Math.floor(clockS / T);
      const inCyc = clockS - cyc * T;
      const moved = cyc * runFor + Math.min(inCyc, runFor);
      const dn = (moved * 9) % 20;
      for (let x = LAB + 18 + dn; x < 552; x += 20) xs.push(x);
      const upn = (moved * 4) % 10;
      for (let x = LAB - 20 + upn - 10; x > 140; x -= 10) xs.push(x);
    } else {
      for (let x = 146; x < 552; x += 15) xs.push(x);
    }
    xs.sort((a, b) => depthOf([a, 0, 0], P) - depthOf([b, 0, 0], P));
    return xs.map((x) => bottleSvg(Math.round(x * 2) / 2)).join('');
  }
  function labRunning(clockS) { return clockS % 5 < 3.6; }

  // ------------------------------------------------------------ HUD panels
  // the scan cycle: three boxes in a loop, with a dot going round
  function scanSvg(prog, ms) {
    const x0 = 392;
    const labels = [tr('lees ingangen', 'read inputs'), tr('programma', 'run program'), tr('zet uitgangen', 'write outputs')];
    let out = rect(376, 20, 256, 268);
    const k = Math.floor(prog * 3) % 3;
    labels.forEach((t, i) => {
      const y = 36 + i * 70;
      out += rect(x0, y, 186, 48, i === k ? 'lc-row' : 'lc-panel', 6) + txt(x0 + 14, y + 32, `${i + 1}  ${t}`, 21);
      if (i < 2) out += line(x0 + 93, y + 48, x0 + 93, y + 70, 'lc-line');
    });
    out += `<path class="lc-line" d="M${x0 + 186} 200L${x0 + 216} 200L${x0 + 216} 60L${x0 + 186} 60"/>`;
    out += `<path class="lc-line" d="M${x0 + 194} 54L${x0 + 186} 60L${x0 + 194} 66"/>`;
    out += txt(504, 272, ms, 24, 'middle', 'lc-big');
    return out;
  }
  // one ladder rung: part present, not stop → close clamp
  function ladderSvg(flow) {
    let out = rect(16, 270, 616, 122);
    out += txt(620, 296, EXAMPLE, 21, 'end', 'lc-mute');
    const y = 352;
    const xs = [40, 150, 190, 300, 340, 470, 540, 600];
    out += line(40, 300, 40, 384, 'lc-axis') + line(600, 300, 600, 384, 'lc-axis');
    // wires between the parts, petrol as the rung conducts
    const segs = [[40, 150], [190, 300], [340, 470], [540, 600]];
    segs.forEach(([a, b], i) => {
      const on = flow > i / 4;
      out += line(a, y, b, y, on ? 'lc-accl' : 'lc-line');
    });
    // contacts | | and |/|, the coil ( )
    const contact = (x, nc, on) => `<path class="${on ? 'lc-accl' : 'lc-line'}" d="M${x} ${y - 16}L${x} ${y + 16}M${x + 40} ${y - 16}L${x + 40} ${y + 16}${nc ? `M${x + 6} ${y + 14}L${x + 34} ${y - 14}` : ''}"/>`;
    out += contact(150, false, flow > 0.25) + contact(300, true, flow > 0.5);
    const coilOn = flow > 0.75;
    out += `<path class="${coilOn ? 'lc-accl' : 'lc-line'}" d="M480 ${y - 18}Q468 ${y} 480 ${y + 18}M530 ${y - 18}Q542 ${y} 530 ${y + 18}"/>`;
    out += line(470, y, 476, y, coilOn ? 'lc-accl' : 'lc-line') + line(534, y, 540, y, coilOn ? 'lc-accl' : 'lc-line');
    out += txt(170, 322, tr('onderdeel', 'part'), 21, 'middle') + txt(320, 322, tr('stop', 'stop'), 21, 'middle') + txt(505, 322, tr('klem sluiten', 'close clamp'), 21, 'middle');
    return out;
  }
  // the HMI, large: the program's steps, the current one marked
  function hmiSvg(step, wait) {
    const rows = NL
      ? ['wacht op onderdeel', 'klem sluiten', 'wacht op klem dicht', 'persen', 'loslaten']
      : ['wait for part', 'close clamp', 'wait for clamp closed', 'press', 'release'];
    let out = rect(352, 20, 280, 292);
    out += rect(364, 32, 256, 40, 'lc-card', 4) + txt(376, 60, wait ? tr(`Stap ${step} · wacht`, `Step ${step} · waiting`) : tr(`Stap ${step}`, `Step ${step}`), 22, 'start', 'lc-big');
    rows.forEach((t, i) => {
      const y = 84 + i * 44;
      if (i + 1 === step) out += rect(364, y, 256, 38, 'lc-row', 4);
      out += txt(376, y + 27, `${i + 1}  ${t}`, 21, 'start', i + 1 === step ? 'lc-txt' : 'lc-mute');
    });
    return out;
  }
  // the line OEE and the machine numbers 1–6
  function oeeSvg(oee) {
    let out = rect(12, 276, 250, 112);
    out += txt(26, 310, tr('per machine', 'per machine'), 21, 'start', 'lc-mute') + txt(248, 310, '> 90%', 22, 'end', 'lc-big');
    out += txt(26, 364, tr('lijn-OEE', 'line OEE'), 21, 'start', 'lc-txt') + txt(248, 368, `${Math.round(oee)}%`, 40, 'end', 'lc-big');
    return out;
  }
  // stopped: the labeller is in a micro-stop now; a "stop" flag beside its tag
  function tagsSvg(a, legend, stopped) {
    let out = '';
    C.MACH.forEach((cx, i) => {
      const [x, y] = toStage([cx + 16, -56, 100]);
      out += `<circle class="${i === 3 && legend === 2 ? 'lc-row' : 'lc-panel'}" cx="${f1(x)}" cy="${f1(y)}" r="15"/>` + txt(x, y + 7.5, String(i + 1), 21, 'middle', 'lc-big');
      if (i === 3 && stopped) out += rect(x + 20, y - 38, 62, 30, 'lc-row', 6) + txt(x + 51, y - 16, 'stop', 20, 'middle', 'lc-txt');
    });
    if (legend) {
      out += rect(276, 12, 352, 50);
      out += txt(290, 45, tr('2 vuller · 3 sluiter · 4 etiketteerder', '2 filler · 3 capper · 4 labeller'), 21, 'start', 'lc-txt');
    }
    return `<g style="opacity:${a.toFixed(2)}">${out}</g>`;
  }
  // machine states over a week, one bar per machine
  function statesSvg(prog, mark) {
    const rows = [
      [tr('2 vuller', '2 filler'), [[0, C.STATES.filler.run], [3, C.STATES.filler.blocked], [4, 100 - C.STATES.filler.run - C.STATES.filler.blocked]]],
      [tr('3 sluiter', '3 capper'), [[0, C.STATES.capper.run], [3, C.STATES.capper.blocked], [4, 100 - C.STATES.capper.run - C.STATES.capper.blocked]]],
      [tr('4 etiketteerder', '4 labeller'), [[0, C.STATES.labeller.run], [1, C.STATES.labeller.fault], [2, C.STATES.labeller.starved], [3, C.STATES.labeller.blocked]]],
    ];
    const x0 = 196;
    const x1 = 616;
    let out = rect(12, 216, 620, 180);
    rows.forEach(([name, segs], r) => {
      const y = 232 + r * 44;
      if (mark && r === 2) out += rect(16, y - 4, 612, 40, 'lc-row', 6);
      out += txt(26, y + 24, name, 21, 'start', 'lc-txt');
      let x = x0;
      for (const [s, v] of segs) {
        const w = ((x1 - x0) * v * clamp(prog * 3 - r, 0, 1)) / 100;
        out += `<rect class="lc-s${s}" x="${f1(x)}" y="${y}" width="${f1(Math.max(0, w - 1))}" height="32"/>`;
        if (v >= 20 && w > 40) out += txt(x + 8, y + 24, `${v}%`, 21, 'start', s === 0 ? 'lc-inv0' : s === 1 ? 'lc-inv1' : 'lc-txt');
        x += w;
      }
    });
    const keys = [[0, tr('draaien', 'running')], [1, tr('storing', 'faulted')], [2, 'starved'], [3, 'blocked'], [4, tr('overig', 'other')]];
    let lx = 26;
    for (const [s, t] of keys) {
      out += `<rect class="lc-s${s}" x="${lx}" y="${364}" width="18" height="18"/>` + txt(lx + 24, 380, t, 21, 'start', 'lc-mute');
      lx += 24 + t.length * 11 + 20;
    }
    return out;
  }

  // ------------------------------------------------------------ the pictures
  const HUDS = ['scan', 'ladder', 'hmiz', 'oee', 'tags', 'states', 'note'];
  const RUN = { leds: { psu: 1, run: 1, k0a: 1, k0b: 1, k0p: 1 }, tower: 0, k12: true };
  // ------------------------------------------------------------ the film's own beats
  // A beat of the film's own shows a picture of its scene (pic: the picture's beat, p: its progress, held), draws what
  // the voice names over it (draw, a function of the beat's progress) and hides the HUD cards it would cover (hide).
  const noteRows = (x, y, w, list, p) => {
    const n = Math.min(list.length, 1 + Math.floor(span(p, 0.05, 0.85) * list.length));
    let out = rect(x, y, w, 22 + n * 38);
    list.slice(0, n).forEach(([nl, en], i) => { out += txt(x + 16, y + 34 + i * 38, tr(nl, en), 20, 'start', i === 0 ? 'lc-on' : 'lc-txt'); });
    return out;
  };
  const fadeIn = (a, body) => (a <= 0.01 ? '' : `<g style="opacity:${Math.min(1, a).toFixed(2)}">${body}</g>`);
  // digital against analog: a square wave and a smooth value
  function analogSvg(p) {
    let out = rect(392, 12, 236, 200);
    out += txt(408, 42, tr('digitaal', 'digital'), 21, 'start', 'lc-on') + txt(612, 42, tr('aan / uit', 'on / off'), 20, 'end', 'lc-mute');
    const sq = [[408, 92], [440, 92], [440, 58], [500, 58], [500, 92], [540, 92], [540, 58], [612, 58]];
    out += `<path class="lc-accl" d="M${sq.map(([x, y]) => `${x} ${y}`).join('L')}"/>`;
    let an = txt(408, 138, tr('analoog', 'analog'), 21, 'start', 'lc-on') + txt(612, 138, tr('een waarde', 'a value'), 20, 'end', 'lc-mute');
    const pts = [];
    for (let x = 408; x <= 612; x += 6) pts.push([x, 176 - 18 * Math.sin((x - 408) / 34) - 6 * Math.sin((x - 408) / 11)]);
    an += `<path class="lc-accl" d="M${pts.map(([x, y]) => `${x} ${f1(y)}`).join('L')}"/>`;
    return out + fadeIn(span(p, 0.3, 0.45), an);
  }
  // the same rung as structured text, the other language of the standard
  function stTextSvg(p) {
    let out = rect(316, 62, 312, 168);
    out += txt(332, 92, tr('gestructureerde tekst', 'structured text'), 21, 'start', 'lc-big');
    out += fadeIn(span(p, 0.1, 0.25), txt(332, 130, tr('klem_sluiten :=', 'close_clamp :='), 20, 'start', 'lc-mono') + txt(348, 162, tr('onderdeel AND NOT stop;', 'part AND NOT stop;'), 20, 'start', 'lc-mono'));
    out += fadeIn(span(p, 0.45, 0.6), txt(332, 208, tr('norm IEC 61131-3', 'standard IEC 61131-3'), 20, 'start', 'lc-mute'));
    return out;
  }
  // the interlock: a bar under step 3 that step 4 cannot pass until every check is OK
  function interlockSvg(p) {
    const a = span(p, 0.1, 0.3);
    return fadeIn(a, `<rect class="lc-acc" x="364" y="211" width="256" height="4"/>` + rect(352, 320, 280, 44) + txt(366, 349, tr('interlock: alle checks OK?', 'interlock: all checks OK?'), 20, 'start', 'lc-txt'));
  }
  // starved and blocked: the two keys of the chart and the blocked share of filler and capper
  function waitSvg(p) {
    const box = (x, y, w, h) => `<rect class="lc-accl" x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="4"/>`;
    const seg = (r, run, v) => box(196 + 4.2 * run, 228 + r * 44, 4.2 * v, 40);
    return fadeIn(span(p, 0.05, 0.2), box(262, 358, 112, 30)) + fadeIn(span(p, 0.45, 0.6), box(383, 358, 112, 30) + seg(0, C.STATES.filler.run, C.STATES.filler.blocked) + seg(1, C.STATES.capper.run, C.STATES.capper.blocked));
  }
  // an hour of machine data: many short stops, little downtime in all
  function hourSvg(p) {
    let out = rect(12, 216, 620, 180) + txt(26, 248, tr('een uur machinedata', 'an hour of machine data'), 21, 'start', 'lc-txt');
    out += rect(40, 270, 560, 36, 'lc-panel', 4);
    const STOPS = [22, 61, 88, 120, 151, 166, 210, 247, 262, 301, 338, 371, 395, 430, 452, 489, 521, 546];
    const n = Math.floor(span(p, 0.05, 0.6) * STOPS.length + 1e-6);
    STOPS.slice(0, n).forEach((x) => { out += `<rect class="lc-s1" x="${40 + x}" y="272" width="5" height="32"/>`; });
    out += txt(40, 330, '0', 20, 'start', 'lc-mute') + txt(600, 330, tr('60 min', '60 min'), 20, 'end', 'lc-mute');
    out += fadeIn(span(p, 0.6, 0.75), txt(26, 372, tr('tel de stops per uur, niet alleen de uren stilstand', 'count stops per hour, not only hours of downtime'), 20, 'start', 'lc-txt'));
    return out;
  }
  // a bigger buffer before the labeller, on the conveyor between 3 and 4
  function bufferSvg(p) {
    const [x, y] = toStage([(C.MACH[2] + C.MACH[3]) / 2, 0, C.BELT_Z + 6]);
    const mark = `<ellipse class="lc-accl" style="stroke-dasharray:6 5" cx="${f1(x)}" cy="${f1(y)}" rx="34" ry="18"/>` + rect(x - 150, y + 6, 100, 30, 'lc-row', 6) + txt(x - 100, y + 28, tr('buffer?', 'buffer?'), 20, 'middle', 'lc-txt');
    return noteRows(12, 270, 480, [['log een week de stopredenen', 'log the stop reasons for a week'], ['los de top twee op', 'fix the top two']], span(p, 0, 0.5)) + fadeIn(span(p, 0.6, 0.7), mark);
  }
  // machines in series without buffers: the availabilities multiply
  function seriesSvg(p) {
    let out = rect(12, 216, 620, 180);
    const row = (y, n, each, res, a) => {
      let g = '';
      for (let i = 0; i < n; i++) g += (i ? line(26 + i * 76 - 12, y + 16, 26 + i * 76, y + 16, 'lc-line') : '') + rect(26 + i * 76, y, 64, 32, 'lc-card', 4) + txt(58 + i * 76, y + 23, each, 20, 'middle', 'lc-txt');
      g += txt(26 + n * 76 + 8, y + 24, '→', 21, 'start', 'lc-mute') + txt(26 + n * 76 + 40, y + 26, res, 24, 'start', 'lc-big');
      return fadeIn(a, g);
    };
    out += row(234, 4, '90%', tr('lijn 66%', 'line 66%'), span(p, 0.05, 0.2));
    out += row(290, 5, '95%', tr('lijn 77%', 'line 77%'), span(p, 0.35, 0.5));
    out += fadeIn(span(p, 0.7, 0.8), txt(26, 370, tr('buffers winnen een deel terug', 'buffers win a part back'), 20, 'start', 'lc-mute'));
    return out;
  }
  // where to measure: at the bottleneck, or at the end of the line
  function measureSvg(p) {
    const pin = (i, label, a, left) => {
      const [x, y] = toStage([C.MACH[i] + 16, -56, 100]);
      const x0 = left ? x - 148 : x + 20;
      return fadeIn(a, rect(x0, y - 38, 128, 30, 'lc-row', 6) + txt(x0 + 64, y - 16, label, 20, 'middle', 'lc-txt'));
    };
    return pin(3, tr('meet hier', 'measure here'), span(p, 0.05, 0.15)) + pin(5, tr('of hier', 'or here'), span(p, 0.3, 0.4), true)
      + fadeIn(span(p, 0.55, 0.65), rect(12, 330, 480, 54) + txt(28, 364, tr('tegen zijn ideale cyclus', 'against its ideal cycle'), 20, 'start', 'lc-txt'));
  }
  // a robot station against a person, products an hour
  function robotBarsSvg(p) {
    let out = rect(12, 216, 620, 180) + txt(26, 246, tr('producten per uur', 'products an hour'), 21, 'start', 'lc-txt') + txt(616, 246, EXAMPLE, 20, 'end', 'lc-mute');
    const bars = [[tr('robot, op papier', 'robot, on paper'), 100, 'lc-s2', 0.05], [tr('robot, echt', 'robot, real'), 75, 'lc-s1', 0.35], [tr('mens, 45 s', 'person, 45 s'), 80, 'lc-s0', 0.65]];
    bars.forEach(([name, v, cls, a0], i) => {
      const y = 266 + i * 42;
      const w = 3.2 * v * span(p, a0, a0 + 0.15);
      out += fadeIn(span(p, a0, a0 + 0.05), txt(26, y + 24, name, 20, 'start', 'lc-txt') + `<rect class="${cls}" x="200" y="${y}" width="${f1(w)}" height="32"/>` + txt(208 + w, y + 24, String(v), 21, 'start', 'lc-big'));
    });
    return out;
  }
  const NOTES = {
    analog: { pic: 3, draw: analogSvg },
    langs: { pic: 2, p: 1, draw: stTextSvg },
    interlock: { pic: 1, p: 1, draw: interlockSvg },
    micro: { pic: 2, hide: ['oee'], draw: (p) => noteRows(12, 222, 316, [['onderdeel vast in de toevoer', 'part stuck in the feeder'], ['sensor leest verkeerd', 'sensor misreads'], ['operator drukt op reset', 'operator presses reset'], ['10 tot 20% van de output', '10 to 20% of the output']], p) },
    wait: { pic: 0, p: 1, draw: waitSvg },
    count: { pic: 1, hide: ['states'], draw: hourSvg },
    next: { pic: 2, hide: ['states'], legend: 2, draw: bufferSvg },
    series: { pic: 0, hide: ['states'], draw: seriesSvg },
    measure: { pic: 0, hide: ['states'], legend: 2, draw: measureSvg },
    robot: { pic: 0, hide: ['states'], draw: robotBarsSvg },
    ask: { pic: 0, hide: ['states'], draw: (p) => noteRows(12, 270, 480, [['hoeveel stops per uur?', 'how many stops an hour?'], ['hoe lang duurt elke stop?', 'how long does each stop last?']], p) },
  };
  // sid: the picture (the old scene number minus one), si: the scene of this film, map: per beat of the film the
  // picture's own beat (a number) or the name of a note panel for a beat of its own
  function render(sid, si, u, map) {
    camera(si, u);
    const { b: bRaw, p: pBeat } = beatOf(si, u);
    let b = map ? map[bRaw] : bRaw;
    const note = typeof b === 'string' ? NOTES[b] : null;
    if (note) b = note.pic;
    const p = note && note.p !== undefined ? note.p : pBeat;
    const clockS = u * C.dur[si];
    const vis = {};
    const st = { ...RUN, leds: { ...RUN.leds }, jaw: 0, ram: 0, hmi: 1 };
    let phi = -0.6 + 0.5 * Math.sin(clockS * 0.5);
    let lift = 0.5 + 0.5 * Math.sin(clockS * 0.8);
    let bottles = 'still';
    const lamps = [1, 1, 1, 1, 1, 1];

    // one press cycle on the station's own clock: part, clamp, press, release
    const cycle = (t) => {
      const c = t % 8;
      st.part = true;
      st.jaw = span(c, 1, 1.8) - span(c, 5.4, 6.2);
      st.ram = span(c, 2.6, 3.6) - span(c, 4.2, 5.2);
      st.leds.i0 = 1;
      st.leds.b0 = 1;
      st.leds.i1 = st.jaw > 0.98 ? 1 : 0;
      st.leds.b1 = st.leds.i1;
      st.leds.q0 = c > 0.8 && c < 5.4 ? 1 : 0;
      st.leds.y1 = st.leds.q0;
      st.leds.q1 = c > 2.4 && c < 4.2 ? 1 : 0;
      st.leds.y2 = st.leds.q1;
      st.hmi = c < 0.8 ? 1 : c < 1.8 ? 2 : c < 2.6 ? 3 : c < 5.2 ? 4 : 5;
    };

    if (sid === 0) {
      cycle(clockS);
    } else if (sid === 1) {
      vis.scan = b <= 1 ? span(u, 0, 0.03) * (b === 1 ? 1 - span(p, 0.9, 1) : 1) : 0;
      if (vis.scan > 0.01) set(E.scan, scanSvg((clockS * 0.9) % 1, b === 1 ? '10 ms' : tr('en opnieuw', 'and again')));
      vis.ladder = b >= 2 ? span(p, 0, 0.12) + (b === 3 ? 1 : 0) : 0;
      const flow = b === 3 ? span(p, 0.05, 0.6) : 0;
      if (vis.ladder > 0.01) set(E.ladder, ladderSvg(flow));
      st.part = true;
      st.leds.i0 = 1;
      st.leds.b0 = 1;
      st.jaw = b === 3 ? span(p, 0.62, 0.85) : 0;
      st.leds.q0 = b === 3 && p > 0.6 ? 1 : 0;
      st.leds.y1 = st.leds.q0;
      st.leds.i1 = st.jaw > 0.98 ? 1 : 0;
      st.leds.b1 = st.leds.i1;
      st.hmi = st.jaw > 0 ? 2 : 1;
    } else if (sid === 2) {
      // the clamp closes, but "klem dicht" never comes: hang in step 3
      st.part = true;
      st.leds.i0 = 1;
      st.leds.b0 = 1;
      const step = b === 0 ? 1 : b === 1 ? 1 + Math.min(2, Math.floor(span(p, 0.1, 0.9) * 3)) : 3;
      st.hmi = step;
      st.jaw = step >= 2 ? (b === 1 ? span(p, 0.35, 0.6) : 1) : 0;
      st.leds.q0 = step >= 2 ? 1 : 0;
      st.leds.y1 = st.leds.q0;
      st.tower = b >= 2 ? 1 : 0;
      vis.hmiz = b >= 1 && b <= 2 ? span(p, 0, 0.1) + (b === 2 ? 1 : 0) : 0;
      if (vis.hmiz > 0.01) set(E.hmiz, hmiSvg(step, b === 2));
    } else if (sid === 5 || sid === 6) {
      bottles = 'flow';
      const running = labRunning(clockS);
      if (sid === 5) {
        vis.tags = span(u, 0, 0.04);
        set(E.tags, tagsSvg(1, b === 0 ? 1 : b === 2 ? 2 : 0, b >= 2 && !running));
        vis.oee = b >= 1 ? (b === 1 ? span(p, 0, 0.15) : 1) : 0;
        if (vis.oee > 0.01) set(E.oee, oeeSvg(b === 1 ? lerp(92, 58, span(p, 0.4, 0.8)) : 58));
      } else {
        vis.tags = 1;
        set(E.tags, tagsSvg(1, note ? note.legend || 0 : b >= 2 ? 2 : 0, !running));
        vis.states = span(u, 0, 0.03);
        set(E.states, statesSvg(b === 0 ? span(p, 0.1, 0.9) : 1, b >= 2));
      }
      lamps[3] = running ? 1 : 0;
      if (!running) { lamps[4] = 0; lamps[5] = 0; }
    }
    if (note) {
      // a beat of the film's own: the picture of its scene, and over it what the voice names
      vis.note = 1;
      set(E.note, note.draw(pBeat));
      for (const h of note.hide || []) vis[h] = 0;
    }

    renderStation(st);
    set(E.robot, robotSvg(phi, lift));
    set(E.door, doorSvg(0));
    set(E.doorFront, '');
    set(E.bottles, bottlesSvg(bottles, clockS));
    lamps.forEach((on, i) => { flag(E['lamp' + i], 'data-lit', on && sid >= 5 && sid <= 6); flag(E['lampB' + i], 'data-lit', !on && sid >= 5 && sid <= 6); });
    for (const h of HUDS) { const a = Math.min(1, vis[h] || 0); show(E[h], a > 0.01); fade(E[h], a); }
  }
