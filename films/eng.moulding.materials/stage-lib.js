// The stage library of the two materials films (the room is films/eng.moulding.materials/room.mjs): the cards
// and the live parts of the world. Each film closes the function with its own scenes. Inlined into the page after the anatomy kit (iso-kit
// functions in scope), a preamble from build.mjs that defines P (projection),
// C (world constants, the model, the beat cameras), W and H, and the kit's
// audio warp.
//
// Each scene is a row of beats; the beat on screen (and how far through it)
// comes from the caption beat starts, so a move lands on the line that names
// it. The press and its dryer are the world (one camera framing per beat); the
// cards over it are drawn in stage space, 640 × 400.
/* global P, C, W, H, iso, pathOf, span, beatStarts, warpU, introBeat, introCamera */
const STAGE = (() => {
  const svg = document.querySelector('.fp-stage svg');
  // repeated parts ship once (build.mjs, dedupe): each <g data-r> copies its template
  svg.querySelectorAll('[data-r]').forEach((el) => { el.innerHTML = svg.querySelector(`[data-t="${el.getAttribute('data-r')}"]`).innerHTML; });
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
  const set = (e, html) => { if (e && e.__h !== html) { e.innerHTML = html; e.__h = html; } };
  const M = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${f1(x)} ${f1(y)}`).join('');
  const mark = (d, cls = 'fp-mark', extra = '') => (d ? `<path class="${cls}" d="${d}"${extra}/>` : '');
  const T = (x, y, text, size = 21, anchor = 'middle', cls = 'fp-label') => `<text class="fp-ink fp-tx ${cls}" x="${f1(x)}" y="${f1(y)}" font-size="${size}" text-anchor="${anchor}">${text}</text>`;
  const card = (x, y, w, h, r = 12) => `<rect class="fp-hud-bg" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/><rect class="fp-frame" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
  const R = (x, y, w, h, cls, rx = 3) => `<rect class="${cls}" x="${f1(x)}" y="${f1(y)}" width="${f1(Math.max(0, w))}" height="${f1(Math.max(0, h))}" rx="${rx}"/>`;
  const circ = (x, y, r, cls) => `<circle class="${cls}" cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}"/>`;
  const head = (x0, y0, x1, y1, len) => {
    const dx = x1 - x0;
    const dy = y1 - y0;
    const d = Math.hypot(dx, dy) || 1;
    const ux = dx / d;
    const uy = dy / d;
    return `M${f1(x1 - ux * len - uy * len * 0.55)} ${f1(y1 - uy * len + ux * len * 0.55)}L${f1(x1)} ${f1(y1)}L${f1(x1 - ux * len + uy * len * 0.55)} ${f1(y1 - uy * len - ux * len * 0.55)}`;
  };
  const arrow = (x0, y0, x1, y1, len = 9, cls = 'fp-arrow') => mark(`M${f1(x0)} ${f1(y0)}L${f1(x1)} ${f1(y1)}${head(x0, y0, x1, y1, len)}`, cls);
  const tick = (x, y) => mark(`M${f1(x)} ${f1(y)}l6 6l12 -14`, 'fp-arrow');
  const cross = (x, y) => mark(`M${f1(x)} ${f1(y - 7)}l14 14M${f1(x + 14)} ${f1(y - 7)}l-14 14`, 'fp-arrow');
  // seeded random, so every frame draws the same chains and fibres
  const rng = (seed) => { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); };

  // ------------------------------------------------------------ the right-hand card and the full card
  const CX = 372;
  const CW = 256;
  const CM = CX + CW / 2;
  const rightCard = (y = 14, h = 372) => card(CX, y, CW, h);
  // a full card hides the world behind it completely
  const FULL = (h = 372) => card(14, 14, 612, h).replace('fp-hud-bg', 'fp-hud-bg fp-solid');

  // ------------------------------------------------------------ small drawings
  // a pellet as a short cylinder seen from the side, w × h
  const pellet = (x, y, w, h, cls = 'fp-shape2') => {
    const ry = h * 0.22;
    return `<path class="${cls}" d="M${f1(x)} ${f1(y + ry)}A${f1(w / 2)} ${f1(ry)} 0 0 1 ${f1(x + w)} ${f1(y + ry)}L${f1(x + w)} ${f1(y + h - ry)}A${f1(w / 2)} ${f1(ry)} 0 0 1 ${f1(x)} ${f1(y + h - ry)}Z"/>`
      + `<path class="fp-hatchc" d="M${f1(x)} ${f1(y + ry)}A${f1(w / 2)} ${f1(ry)} 0 0 0 ${f1(x + w)} ${f1(y + ry)}"/>`;
  };
  // a water molecule: one oxygen, two hydrogens
  const water = (x, y, s = 1) => circ(x, y, 3.4 * s, 'fp-water') + circ(x - 4 * s, y + 3.2 * s, 2 * s, 'fp-water') + circ(x + 4 * s, y + 3.2 * s, 2 * s, 'fp-water');
  // a random-walk chain in a box, wiggled by amp (melt) at phase ph
  const CHAINS = {};
  function chainPts(key, n, x0, y0, w, h, seed) {
    if (CHAINS[key]) return CHAINS[key];
    const r = rng(seed);
    const out = [];
    for (let c = 0; c < n; c++) {
      let x = x0 + r() * w;
      let y = y0 + r() * h;
      let a = r() * Math.PI * 2;
      const pts = [];
      for (let i = 0; i < 20; i++) {
        pts.push([x, y]);
        a += (r() - 0.5) * 1.9;
        x += Math.cos(a) * 15;
        y += Math.sin(a) * 15;
        if (x < x0 || x > x0 + w) { a = Math.PI - a; x = clamp(x, x0, x0 + w); }
        if (y < y0 || y > y0 + h) { a = -a; y = clamp(y, y0, y0 + h); }
      }
      out.push(pts);
    }
    CHAINS[key] = out;
    return out;
  }
  const chainSvg = (chains, amp, ph, cls = 'fp-chain') => mark(chains.map((pts) => M(pts.map(([x, y], i) => [x + amp * Math.sin(ph + i * 1.7 + y * 0.05), y + amp * Math.cos(ph * 1.3 + i * 2.1 + x * 0.04)]))).join(''), cls);
  // a crystal: a stack of folded chain segments (a lamella), n folds
  const lamella = (cx, cy, ang, n = 6, len = 34, gap = 6) => {
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const P2 = (u, v) => [cx + u * ca - v * sa, cy + u * sa + v * ca];
    const pts = [];
    for (let i = 0; i < n; i++) {
      const v = (i - (n - 1) / 2) * gap;
      const a = i % 2 ? len / 2 : -len / 2;
      pts.push(P2(a, v), P2(-a, v));
    }
    return M(pts);
  };

  // ------------------------------------------------------------ scene cards
  // the hopper as a column of kilos: hours of use stacked
  // two panels: amorphous (left) and semi-crystalline (right)
  const PA = { x: 30, y: 70, w: 270, h: 200 };
  const PB = { x: 340, y: 70, w: 270, h: 200 };
  const amChains = () => chainPts('am', 11, PA.x + 20, PA.y + 14, PA.w - 40, PA.h - 50, 7);
  const seChains = () => chainPts('se', 7, PB.x + 20, PB.y + 14, PB.w - 40, PB.h - 50, 13);
  const LAM = [[PB.x + 70, PB.y + 60, 0.4], [PB.x + 190, PB.y + 52, -0.6], [PB.x + 120, PB.y + 140, 1.2], [PB.x + 222, PB.y + 150, 0.1], [PB.x + 52, PB.y + 156, -0.3], [PB.x + 160, PB.y + 92, 2.0]];
  const crystals = (n) => mark(LAM.slice(0, n).map(([x, y, a]) => lamella(x, y, a)).join(''), 'fp-xtal');
  function coolCard(kb, p, ph) {
    let base = FULL();
    base += mark(M([[320, 30], [320, 370]]), 'fp-dash');
    let am = T(165, 52, tx('amorf', 'amorphous'), 22, 'middle', 'fp-big');
    let tg = '';
    let semi = T(475, 52, tx('semi-kristallijn', 'semi-crystalline'), 22, 'middle', 'fp-big');
    let cr = '';
    // amorphous: the tangle wiggles while hot and freezes as it cools
    const heatA = kb === 0 ? 1 - span(p, 0.2, 0.8) : kb === 1 ? 0.5 + 0.5 * Math.sin(p * Math.PI * 2 - 1.2) : 0;
    am += chainSvg(amChains(), 5 * heatA, ph);
    am += T(165, 290, tx('geen scherp smeltpunt', 'no sharp melting point'), 19, 'middle', 'fp-small');
    if (kb >= 1) {
      // the glass transition: hard below, rubbery above, then runny
      const x0 = 50;
      const x1 = 290;
      tg += R(x0, 314, x1 - x0, 14, 'fp-shape2', 7);
      tg += T(x0, 352, tx('hard', 'hard'), 19, 'start', 'fp-small') + T(x1, 352, tx('vloeibaar', 'runny'), 19, 'end', 'fp-small');
      const xt = lerp(x0, x1, 0.45);
      tg += mark(M([[xt, 306], [xt, 336]]), 'fp-arrow') + T(xt, 374, `Tg ≈ ${C.FACTS.tgPC} °C`, 19, 'middle', 'fp-big');
      const xn = lerp(x0, x1, heatA * 0.9 + 0.05);
      tg += circ(xn, 321, 7, 'fp-meter');
    }
    // semi-crystalline: melt chains, then crystals as it drops below its melting point
    const heatB = kb === 2 ? 1 - span(p, 0.15, 0.55) : kb < 2 ? 1 : 0;
    semi += chainSvg(seChains(), 5 * heatB, ph + 1);
    if (kb >= 2) {
      const n = kb === 2 ? Math.round(4 * span(p, 0.45, 0.9)) : 4 + Math.round(2 * span(p, 0.2, 0.7));
      semi += crystals(n);
      semi += T(475, 290, `${tx('smeltpunt PA6', 'melting point PA6')} ≈ ${C.FACTS.tmPA6} °C`, 19, 'middle', 'fp-small');
    }
    if (kb === 3) {
      // crystallinity: a cold mould gives fewer crystals than a warm one
      const bx = 425;
      const bw = 110;
      cr += T(475, 336, tx('kristalliniteit', 'crystallinity'), 20, 'middle', 'fp-big');
      cr += R(bx, 348, bw, 18, 'fp-shape2', 4) + R(bx, 348, bw * lerp(0.35, 0.6, span(p, 0.2, 0.7)), 18, 'fp-meter', 4);
      cr += T(bx - 8, 363, tx('koud', 'cold'), 19, 'end', 'fp-small') + T(bx + bw + 8, 363, tx('warm', 'warm'), 19, 'start', 'fp-small');
    }
    return [base, am, tg, semi, cr];
  }
  // a cavity in steel and the part in it, with a zoom on the right-hand end
  function shrinkCard(kb, p) {
    let base = FULL();
    const x0 = 40;
    const len = 300; // 100 mm
    const y = 90;
    const h = 70;
    const pxmm = len / 100;
    // steel block with the cavity (the sizing beats); after that the part
    // itself, out of the mould
    let cav = '';
    if (kb <= 1) {
      base += R(x0 - 16, y - 16, len * 1.015 + 32, h + 32, 'fp-shape', 4);
      base += R(x0, y, C.CAVITY * pxmm, h, 'fp-shape2', 2);
      cav = R(x0, y, C.CAVITY * pxmm, h, 'fp-frame', 2) + T(x0 + (C.CAVITY * pxmm) / 2, y - 26, tx('holte', 'cavity'), 19, 'middle', 'fp-small');
    } else base += T(x0 + 50 * pxmm, y - 10, tx('product', 'part'), 19, 'middle', 'fp-small');
    // the zoom: 99,5 … 102 mm over 210 px
    const zx0 = 390;
    const zx1 = 600;
    const zmm = (mm) => lerp(zx0, zx1, (mm - 99.5) / 2.5);
    if (kb <= 2) {
      base += R(zx0 - 10, 60, zx1 - zx0 + 20, 150, 'fp-frame', 8);
      base += mark([100, 101, 102].map((mm) => M([[zmm(mm), 196], [zmm(mm), 206]])).join('') + M([[zx0, 196], [zx1, 196]]), 'fp-hatchc');
      base += [100, 101, 102].map((mm) => T(zmm(mm), 232, `${mm}`, 19, 'middle', 'fp-small')).join('') + T(zx1 + 4, 258, 'mm', 19, 'end', 'fp-small');
      cav += mark(M([[zmm(C.CAVITY), 70], [zmm(C.CAVITY), 190]]), 'fp-arrow');
      // tolerance band 100 ± 0,2
      base += R(zmm(100 - C.SHRINK.tol), 70, zmm(100 + C.SHRINK.tol) - zmm(100 - C.SHRINK.tol), 120, 'fp-band2', 0);
    }
    const part = kb === 0 ? lerp(C.CAVITY, 100, span(p, 0.15, 0.7)) : kb === 1 ? lerp(C.CAVITY, C.ABS_PART, span(p, 0.15, 0.6)) : 100;
    let mid = '';
    let post = '';
    let crack = '';
    if (kb <= 1) {
      mid += R(x0 + 3, y + 8, part * pxmm - 6, h - 16, 'fp-meter2', 2);
      mid += R(zx0 - 10, 106, zmm(part) - zx0 + 10, 50, 'fp-meter2', 0) + mark(M([[zmm(part), 100], [zmm(part), 162]]), 'fp-arrow');
      const name = kb === 0 ? `PP ${num(C.SHRINK.pp * 100, 1)} %` : `ABS ${num(C.SHRINK.abs * 100, 1)} %`;
      mid += T(170, 230, name, 22, 'middle', 'fp-big');
      mid += T(170, 266, `${tx('holte', 'cavity')} ${num(C.CAVITY, 1)} mm → ${num(part, 1)} mm`, 20, 'middle', 'fp-small');
      if (kb === 1 && p > 0.6) mid += cross(zmm(C.ABS_PART) + 12, 128) + T(170, 302, tx('1 mm te lang', '1 mm too long'), 20, 'middle', 'fp-big');
      if (kb === 0 && p > 0.7) mid += tick(zmm(100) - 34, 126);
    } else if (kb === 2) {
      // post-shrinkage: the end creeps in over days (exaggerated)
      const d = span(p, 0.1, 0.85);
      const end = lerp(100.1, 99.6, d);
      mid += R(x0 + 3, y + 8, 100 * pxmm - 6, h - 16, 'fp-meter2', 2);
      post += R(zx0 - 10, 106, zmm(end) - zx0 + 10, 50, 'fp-meter', 0) + arrow(zmm(100.1) + 30, 131, zmm(end) + 4, 131, 8);
      // a calendar with days ticking
      const cx = 120;
      post += R(cx, 210, 120, 110, 'fp-shape2', 8) + R(cx, 210, 120, 26, 'fp-shape', 8);
      for (let i = 0; i < 14; i++) post += R(cx + 10 + (i % 7) * 15, 246 + Math.floor(i / 7) * 30, 10, 20, i < d * 14 ? 'fp-meter' : 'fp-meter2', 2);
      mid += T(390, 300, tx('bij de pers: past', 'at the press: fits'), 20, 'start', 'fp-small');
      if (p > 0.6) post += T(390, 336, tx('bij de klant: te klein', 'customer: too small'), 20, 'start', 'fp-big');
    } else {
      // stress cracking: a clear cover, a cleaning agent, fine cracks
      mid += R(x0 + 3, y + 8, 100 * pxmm - 6, h - 16, 'fp-meter2', 2);
      const r = rng(53);
      const cr = [];
      const n = Math.round(10 * span(p, 0.3, 0.9));
      for (let i = 0; i < n; i++) {
        const sx = x0 + 30 + r() * 240;
        const sy = y + 14 + r() * 40;
        cr.push(M([[sx, sy], [sx + 6, sy + 5], [sx + 2, sy + 11], [sx + 9, sy + 16]]));
      }
      crack += mark(cr.join(''), 'fp-streak');
      // the spray bottle
      crack += R(470, 150, 44, 80, 'fp-shape2', 6) + R(480, 126, 24, 24, 'fp-shape', 3) + R(456, 130, 24, 8, 'fp-shape', 2);
      for (let i = 0; i < 5; i++) crack += circ(440 - i * 9 - 20 * span(p, 0, 0.4), 134 + (i % 2) * 6, 2.4, 'fp-water');
      mid += T(170, 300, tx('ingevroren spanning', 'frozen-in stress'), 20, 'middle', 'fp-small') + T(170, 336, tx('+ schoonmaakmiddel', '+ cleaning agent'), 20, 'middle', 'fp-small');
    }
    return [base, cav, mid, post, crack];
  }
  function abrCard() {
    const base = rightCard() + T(CM, 46, tx('schroefgang', 'screw flight'), 22, 'middle', 'fp-big');
    // a flight in section: new (dashed) and worn (solid), glass fibres in the melt
    const x = CX + 30;
    let c = mark(`M${x} 230L${x + 40} 230L${x + 60} 110L${x + 140} 110L${x + 160} 230L${x + 196} 230`, 'fp-dash');
    c += `<path class="fp-shape" d="M${x} 230L${x + 44} 230L${x + 66} 128Q${x + 100} 116 ${x + 134} 128L${x + 156} 230L${x + 196} 230L${x + 196} 250L${x} 250Z"/>`;
    const r = rng(61);
    let f = '';
    for (let i = 0; i < 16; i++) { const fx = x + r() * 196; const fy = 76 + r() * 24; const a = (r() - 0.5) * 0.6; f += M([[fx, fy], [fx + 16 * Math.cos(a), fy + 16 * Math.sin(a)]]); }
    c += mark(f, 'fp-streak');
    c += T(CM, 300, tx('glas slijpt als', 'glass grinds like'), 20, 'middle', 'fp-small') + T(CM, 334, tx('schuurpapier', 'sandpaper'), 20, 'middle', 'fp-big');
    return [base, c];
  }
  // a glass-filled plate filling from a gate on the left; the fibres line up with the flow
  const FIB = (() => { const r = rng(71); return Array.from({ length: 150 }, () => [r(), r(), r()]); })();
  function plateCard(kb, p) {
    let base = FULL();
    const x0 = 60;
    const x1 = 480;
    const y0 = 90;
    const y1 = 270;
    const gy = (y0 + y1) / 2;
    base += R(x0, y0, x1 - x0, y1 - y0, 'fp-shape2', 6) + circ(x0 - 8, gy, 8, 'fp-meter') + T(x0 - 8, y1 + 40, tx('aanspuitpunt', 'gate'), 19, 'start', 'fp-small');
    const front = kb === 1 ? lerp(0.05, 1, span(p, 0.05, 0.85)) : 1;
    const xf = lerp(x0, x1, front);
    let melt = R(x0, y0, xf - x0, y1 - y0, 'fp-band2', 6);
    // fibres: random in the gate region, along the flow (x) further on
    const fb = [];
    for (const [u, v, w] of FIB) {
      const x = lerp(x0 + 8, x1 - 20, u);
      if (x > xf - 6) continue;
      const y = lerp(y0 + 8, y1 - 8, v);
      const d = (x - x0) / (x1 - x0);
      const a = (w - 0.5) * Math.PI * clamp(1 - d * 3, 0.08, 1) + (y - gy) / 400;
      fb.push(M([[x, y], [x + 14 * Math.cos(a), y + 14 * Math.sin(a)]]));
    }
    let fib = mark(fb.join(''), 'fp-streak');
    if (kb === 1 && front < 1) melt += mark(M([[xf, y0], [xf, y1]]), 'fp-arrow');
    let an = '';
    if (kb === 2) {
      // shrinkage: small along the fibres, large across
      const g = span(p, 0.1, 0.6);
      an += arrow(x1 + 20, gy, x1 + 20 - 26 * g, gy, 8) + T(560, gy - 30, `${num(C.GF.along, 1)} %`, 22, 'middle', 'fp-big') + T(560, gy - 4, tx('langs', 'along'), 19, 'middle', 'fp-small');
      an += arrow((x0 + x1) / 2, y1 + 18, (x0 + x1) / 2, y1 + 18 - 60 * g, 8);
      an += T((x0 + x1) / 2 + 30, y1 + 50, `${num(C.GF.across, 1)} % ${tx('dwars', 'across')}`, 22, 'start', 'fp-big');
      if (p > 0.65) an += mark(`M${x0} ${y0 - 14}Q${(x0 + x1) / 2} ${y0 - 36} ${x1} ${y0 - 14}`, 'fp-dash') + T((x0 + x1) / 2, y0 - 44, tx('kromtrekken', 'warpage'), 19, 'middle', 'fp-small');
    }
    if (kb === 1) base += T(560, gy + 7, tx('vloeirichting', 'flow'), 19, 'middle', 'fp-small') + arrow(520, gy + 24, 600, gy + 24, 8);
    return [base, melt, fib, an];
  }
  function recyCard(p) {
    const base = rightCard() + T(CM, 46, tx('recyclaat', 'recyclate'), 22, 'middle', 'fp-big');
    let bags = '';
    let mfi = '';
    const vals = [0.55, 0.9, 0.35];
    vals.forEach((v, i) => {
      const x = CX + 28 + i * 72;
      bags += `<path class="fp-shape" d="M${x} 300L${x + 52} 300L${x + 48} 230Q${x + 26} 220 ${x + 4} 230Z"/>` + T(x + 26, 330, `${i + 1}`, 19, 'middle', 'fp-small');
      const h = 110 * v * span(p, 0.3 + i * 0.1, 0.6 + i * 0.1);
      mfi += R(x + 12, 200 - h, 28, h, 'fp-meter', 3);
    });
    mfi += T(CX + 18, 82, tx('smeltindex per batch', 'MFI per batch'), 19, 'start', 'fp-small');
    mfi += R(CX + 20, 200 - 110 * 0.9, CW - 40, 110 * 0.55, 'fp-band2', 2);
    return [base + T(CM, 366, tx('spreiding telt', 'the spread counts'), 19, 'middle', 'fp-big'), bags, mfi];
  }
  function costCard(p) {
    let s = rightCard();
    // a 50 cm³ block, then the scale and the price
    s += R(CX + 30, 50, 70, 70, 'fp-shape2', 4) + mark(M([[CX + 30, 50], [CX + 50, 34], [CX + 120, 34], [CX + 100, 50]]) + M([[CX + 120, 34], [CX + 120, 104], [CX + 100, 120]]), 'fp-hatchc');
    s += T(CX + 140, 92, `${C.BRACKET.cm3} cm³`, 22, 'start', 'fp-big');
    const a = span(p, 0.15, 0.45);
    const b = span(p, 0.45, 0.75);
    s += `<g style="opacity:${a}">${T(CM, 172, `× ${num(C.BRACKET.rho, 2)} g/cm³`, 20, 'middle', 'fp-small')}${T(CM, 214, `= ${C.GRAMS} g`, 26, 'middle', 'fp-big')}</g>`;
    s += `<g style="opacity:${b}">${T(CM, 262, `× € ${num(C.BRACKET.eur, 2)} / kg`, 20, 'middle', 'fp-small')}${T(CM, 312, `≈ € ${num((C.GRAMS / 1000) * C.BRACKET.eur, 3)}`, 28, 'middle', 'fp-big')}${T(CM, 352, tx('per stuk, niet per kilo', 'per part, not per kilo'), 19, 'middle', 'fp-small')}</g>`;
    return s;
  }

  // ------------------------------------------------------------ the world's live parts
  // the pellets behind the sight glass: level lv (0..1 of the rows), the top
  // wet rows drawn in petrol
  const ROWS = Math.max(...C.PEL.map(([, z]) => z));
  const ZMIN = Math.min(...C.PEL.map(([, z]) => z));
  function pelSvg(lv, wet) {
    const top = lerp(ZMIN - 1, ROWS, lv);
    const wetFrom = top - wet * (ROWS - ZMIN);
    let dry = '';
    let w = '';
    for (const [x, z] of C.PEL) {
      if (z > top) continue;
      const c = `<circle cx="${x}" cy="${-z}" r="0.55"/>`;
      if (z > wetFrom) w += c; else dry += c;
    }
    return `<g class="dr-pel">${dry}</g><g class="dr-wet">${w}</g>`;
  }
  // world arrows: dry air into the bottom of the hopper, moist air out at the top
  const wA = (a, b, cw) => { const [x0, y0] = at(a); const [x1, y1] = at(b); return arrow(x0, y0, x1, y1, (9 * cw) / W); };
  function airSvg(cw, ph) {
    const xo = C.HX + C.H_R + 18;
    const xi = C.HX + C.H_R + 5;
    const o = 3 * Math.sin(ph * 2);
    return `<g style="opacity:.95">${wA([xo + o, C.YC + 8, C.IN_Z - 6], [xi + o, C.YC + 8, C.IN_Z - 6], cw)}${wA([xi - o, C.YC + 8, C.OUT_Z + 6], [xo - o, C.YC + 8, C.OUT_Z + 6], cw)}</g>`;
  }

  // ------------------------------------------------------------ what each scene shows
  const FILM = JSON.parse(document.getElementById('film-data').textContent);
  const designed = (si) => { const s = FILM.scenes[si]; return beatStarts(s, 'nl').map((t) => t / s.dur); };
  const SLOTS = Object.keys(E).filter((key) => key.startsWith('c-'));

  // One frame: st carries the base card, the slots (cue key to markup), the hopper level and wet share, the air arrows,
  // the dew point on the dryer display, the phase ph and the camera width cw.
  function paint(st) {
    const { base = '', slots = {}, lv = 0.82, wet = 0, air = false, dew = C.FACTS.dew, ph = 0, cw = W } = st;
    set(E.base, base);
    set(E.top, '');
    for (const key of SLOTS) set(E[key], slots[key] || '');
    set(E.pel, pelSvg(lv, wet));
    set(E.wfx, air ? airSvg(cw, ph) : '');
    set(E.lcdDp, `${num(dew)} °C`);
    set(E.lcdT, '80 °C');
    set(E.lcdM, `${num(0, 3)} g`);
  }
