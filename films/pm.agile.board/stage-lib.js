// The stage library of the kanban films (film split, step 1, 11 Dec 2026): the text and shape helpers of the panel's
// cards, the camera, and the kanban board in the room (its cards, the WIP limits in the header strips, the week strip
// and the helper's walk). Each film adds its own cards (its stage.js, appended to this file by the build; the closing
// of the function is there). A pure function of (scene, u). Inlined into the page after the anatomy kit and a preamble
// from the film that defines C (the board's columns and card states, the limits, the week strip, the helper's walk),
// CAM (one camera move per scene), W and H. Moves are placed per Dutch caption beat (beatStarts), so the video's
// narration timing (films/_kit/beatwarp.js) keeps them in step. The panel at the right gets one card per scene, each
// block in its own cue group (o[key] goes into data-k "p_<key>"), all text at 22 units (a video film); a card that
// needs more room turns a page within its scene. The kanban board on the back wall has five columns; its cards move
// between them per beat (C.BOARD), with flags for blocked (a red sticker), ageing (a dark card), faint (counted, not
// named) and tracked (the accent card). The header strip of a column shows its WIP limit as slots, filled by the cards
// in it, and turns to the accent colour when the column is full. Left of the board, on the wall, the queue of requests
// that wait before the board; on the side wall a strip of eight weeks.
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
  const X0 = 334;
  const X1 = 618;
  const CW = X1 - X0;
  const card = (y, h, cls = 'pm-card') => rect(X0 - 6, y, CW + 12, h, cls, 8);
  const lines = (y, list, x = X0) => list.map(([t, cls], i) => (t ? txt(x, y + i * 26, t, cls || 'pm-txt') : '')).join('');
  const box = (y, head, rest, hot = false, cls) => {
    const more = rest.map((t) => (Array.isArray(t) ? t : [t])).filter(([t]) => t);
    return card(y, 20 + 26 * (more.length + 1), cls || (hot ? 'pm-hot' : 'pm-card')) + lines(y + 28, [[head, hot ? 'pm-on' : 'pm-big'], ...more], X0 + 4);
  };
  const cross = (x, y) => path(`M${f1(x - 7)} ${f1(y - 7)}l14 14M${f1(x + 7)} ${f1(y - 7)}l-14 14`, 'pm-strike');
  const at = (b, p, k, a = 0.05, c = 0.3) => (b > k ? 1 : b < k ? 0 : span(p, a, c));
  const page = (b, p, k0, k1) => (b < k0 ? 0 : b === k0 && k0 > 0 ? span(p, 0.02, 0.2) : b < k1 || k1 < 0 ? 1 : b === k1 ? 1 - span(p, 0, 0.12) : 0);
  const DIA = tr('schema', 'diagram');
  const EX = tr('voorbeeld', 'example');
  const sticker = (x, y) => `<circle class="pm-red" cx="${f1(x)}" cy="${f1(y)}" r="7"/>`;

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

  // ---------------------------------------------------------------- the board
  // A beat's state: "cols|flags", one character per card; cols: 0-4 a column,
  // . hidden, s scattered (the loose notes), q in the queue left of the board;
  // flags: b blocked, a ageing, f faint, h tracked, space none. A beat may hold
  // a list of states, played one after the other over the beat.
  const N = C.N;
  const parse = (s) => { const [c, f = ''] = s.split('|'); return { c, f: f.padEnd(N, ' ') }; };
  function stateAt(si, b, p) {
    const s = C.BOARD[si];
    const e = s[Math.min(b, s.length - 1)];
    const list = Array.isArray(e) ? e : [e];
    const k = Math.min(list.length - 1, Math.floor(p * list.length));
    const lp = p * list.length - k;
    let was;
    if (k > 0) was = list[k - 1];
    else if (b > 0) { const pe = s[Math.min(b - 1, s.length - 1)]; was = Array.isArray(pe) ? pe[pe.length - 1] : pe; } else if (si > 0) { const ps = C.BOARD[si - 1]; const pe = ps[ps.length - 1]; was = Array.isArray(pe) ? pe[pe.length - 1] : pe; } else was = list[0];
    return { now: parse(list[k]), was: parse(was), t: span(list.length > 1 ? lp : p, list.length > 1 ? 0.1 : 0.15, list.length > 1 ? 0.7 : 0.6) };
  }
  function spot(st, i) {
    const c = st.c[i];
    if (c === '.' || c === undefined) return null;
    if (c === 's') return C.SC[i];
    let j = 0;
    for (let n = 0; n < i; n++) if (st.c[n] === c) j++;
    if (c === 'q') return [C.Q.x0, -C.BA.z1 + 17 + j * 13];
    const col = C.COLS[Number(c)];
    return [col.x0 + 2 + (j % 2) * (C.CARD.w + 2), -C.BA.z1 + 17 + Math.floor(j / 2) * C.CARD.py];
  }
  function board(si, b, p) {
    const { now, was, t } = stateAt(si, b, p);
    let s = '';
    for (let i = 0; i < N; i++) {
      const a = spot(was, i);
      const z = spot(now, i);
      let pos;
      let alpha = 1;
      if (z && a) pos = [lerp(a[0], z[0], t), lerp(a[1], z[1], t)];
      else if (z) { pos = z; alpha = t; } else if (a) { pos = a; alpha = 1 - t; } else continue;
      const fl = (t > 0.5 ? now : was).f[i];
      if (fl === 'f') alpha *= 0.45;
      if (alpha <= 0.01) continue;
      const cls = fl === 'h' ? 'pm-note2' : fl === 'a' ? 'pm-old' : 'pm-note';
      s += op(alpha, rect(pos[0], pos[1], C.CARD.w, C.CARD.h, cls, 1) + (fl === 'b' ? `<circle class="pm-red" cx="${f1(pos[0] + C.CARD.w - 3)}" cy="${f1(pos[1] + 3)}" r="2.6"/>` : ''));
    }
    return s;
  }
  // limits: "LLLLL" digits per column (0 none), or "sN": one limit N on the
  // columns in progress (1 to 3)
  function limits(si, b, p) {
    const L = C.LIM[si][Math.min(b, C.LIM[si].length - 1)];
    const prev = b > 0 ? C.LIM[si][Math.min(b - 1, C.LIM[si].length - 1)] : L;
    const a = L === prev ? 1 : span(p, 0.05, 0.3);
    if (!L || L === '00000') return '';
    const { now } = stateAt(si, b, p);
    const count = (c) => [...now.c].filter((x) => x === String(c)).length;
    const y = -C.BA.z1 + 3;
    let s = '';
    const slots = (x0, x1, n, filled) => {
      const w = Math.min(7, (x1 - x0 - 4) / n - 1.5);
      let out = '';
      for (let k = 0; k < n; k++) out += rect(x0 + 2 + k * (w + 1.5), y + 1.5, w, 7, k < filled ? 'pm-blk' : 'pm-slot', 1);
      return out;
    };
    if (L[0] === 's') {
      const n = Number(L.slice(1));
      const x0 = C.COLS[1].x0;
      const x1 = C.COLS[3].x1;
      const c = count(1) + count(2) + count(3);
      s += rect(x0, y - 1, x1 - x0, 12, c >= n ? 'pm-full' : 'pm-slotbar', 1) + slots(x0 + (x1 - x0) / 2 - n * 4.5, x1, n, c);
    } else {
      for (let k = 0; k < 5; k++) {
        const n = Number(L[k]);
        if (!n) continue;
        const col = C.COLS[k];
        const c = count(k);
        s += rect(col.x0, y - 1, col.x1 - col.x0, 12, c >= n ? 'pm-full' : 'pm-slotbar', 1) + slots(col.x0, col.x1, n, c);
      }
    }
    return op(a, s);
  }
  function weeks(si, b, p) {
    const e = C.WEEKS[si][Math.min(b, C.WEEKS[si].length - 1)];
    const [w0, w1] = Array.isArray(e) ? e : [e, e];
    const n = lerp(w0, w1, span(p, 0.1, 0.9));
    let s = '';
    for (let i = 0; i < C.CELLS.length; i++) {
      const fa = clamp(n - i, 0, 1);
      if (fa <= 0.01) continue;
      const [x0, y0, x1, y1] = C.CELLS[i];
      s += op(fa, rect(x0 + 1, y0 + 1, x1 - x0 - 2, y1 - y0 - 2, 'pm-blk', 1));
    }
    return s;
  }
  function helper(si, b, p) {
    const s = C.HELP[si];
    const h1 = s[Math.min(b, s.length - 1)];
    const h0 = b > 0 ? s[Math.min(b - 1, s.length - 1)] : si > 0 ? C.HELP[si - 1][C.HELP[si - 1].length - 1] : h1;
    const h = lerp(h0, h1, span(p, 0.1, 0.6));
    move(E.helper, `translate(${f1(C.HV[0] * h)} ${f1(C.HV[1] * h)})`);
  }

