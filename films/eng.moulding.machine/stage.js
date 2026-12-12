  // ------------------------------------------------------------ the film "De spuitgietmachine / The moulding machine" (lesson eng.moulding.machine)
  // Scenes: 1 how the press works (the units, the screw, the platens, the gate and the parting line), 2 one shot,
  // 3 clamp force (the bar, the projected area, the rule of thumb, the example, flash), 4 planning presses and moulds.
  const tr = tx;
  // the two lists of a moulding shop: the presses with their tonnage, the moulds and the presses each one fits
  const PRESS = [{ y: 92, t: '200 t' }, { y: 160, t: '300 t' }, { y: 228, t: '450 t' }];
  const MOULDS = [{ y: 92, n: 'A', on: [0, 1] }, { y: 160, n: 'B', on: [0, 1, 2] }, { y: 228, n: 'C', on: [2] }];
  function planCard(kb, p) {
    const x = CX;
    let s = card(x, 14, CWD, 330);
    s += T(x + 66, 50, tr('persen', 'presses', 110), 20, 'middle', 'fp-small') + T(x + 188, 50, tr('matrijzen', 'moulds', 110), 20, 'middle', 'fp-small');
    // the links of the second list: which mould fits on which press (drawn from beat 2)
    if (kb >= 1) {
      const a = span(p, 0, 0.3);
      for (const m of MOULDS) for (const i of m.on) {
        const only = m.on.length === 1;
        const lit = kb >= 2 && only;
        s += mark(M([[x + 150, m.y + 18], [x + 112, PRESS[i].y + 18]]), lit ? 'fp-arrow' : 'fp-dash', ` style="opacity:${(kb === 1 ? a : 1).toFixed(2)}"`);
      }
    }
    for (const q of PRESS) s += R(x + 22, q.y, 90, 36, kb >= 2 && q === PRESS[2] ? 'fp-shape2' : 'fp-shape', 6) + T(x + 67, q.y + 26, q.t, 21, 'middle', 'fp-big');
    for (const m of MOULDS) s += R(x + 150, m.y, 76, 36, 'fp-shape', 6) + T(x + 188, m.y + 26, m.n, 21, 'middle', 'fp-big');
    if (kb >= 2) s += T(x + CWD / 2, 292, tr('knelpunt', 'bottleneck', 230), 20, 'middle', 'fp-small');
    if (kb >= 3) {
      s += T(x + CWD / 2, 316, tr('te groot: energie', 'too big: energy', 230), 20, 'middle', 'fp-small');
      s += T(x + CWD / 2, 338, tr('te klein: braam', 'too small: flash', 230), 20, 'middle', 'fp-small');
    }
    return s;
  }

  function render(si, u) {
    const d = designed(si);
    const { k: kb, p } = introBeat(u, d);
    camW = introCamera(E.world, C.KEYS[si], d, u, W, H).w;
    const clockS = u * C.dur[si];
    const st = { hud: [], zones: {} };
    if (si === 0) {
      if (kb === 0) st.open = 0.5 - 0.5 * Math.cos(p * Math.PI * 2);
      if (kb === 1) { st.rot = clockS * 0.5; st.ringOpen = 1; }
      if (kb === 2) st.open = span(p, 0.1, 0.45) - span(p, 0.6, 0.95);
      if (kb === 3) { st.F = span(p, 0.05, 0.6); st.s = lerp(C.STROKE, 6, st.F); }
      if (kb === 4) { st.F = 1; st.solid = 1; st.s = 6; st.open = 0.5 - 0.5 * Math.cos(p * Math.PI * 2); }
    }
    if (si === 1) {
      if (kb === 0) { st.open = 1 - span(p, 0, 0.3); st.F = span(p, 0.35, 0.9); st.s = lerp(C.STROKE, 6, st.F); }
      if (kb === 1) { st.F = 1; st.s = lerp(6, 4, span(p, 0, 0.7)); st.pack = 1 - span(p, 0.75, 0.95); st.solid = 0.3 * p; }
      if (kb === 2) { st.F = 1; st.solid = 0.3 + 0.7 * span(p, 0, 0.9); st.s = lerp(4, C.STROKE, span(p, 0.1, 0.9)); st.rot = clockS * 0.6; st.ringOpen = 1; }
      if (kb === 3) { st.F = 1; st.solid = 1; st.open = span(p, 0.05, 0.4); st.ej = span(p, 0.45, 0.62); st.drop = span(p, 0.65, 0.95); }
    }
    if (si === 2) {
      st.F = 1; st.solid = 0.6; st.s = 6; st.press = kb === 0 || kb === 4; st.force = kb !== 1 && kb !== 2;
      if (kb >= 1 && kb <= 3) st.hud = ['shadowC'];
      if (kb === 4) { st.flash = span(p, 0.15, 0.7); st.open = 0.04 * span(p, 0.1, 0.5); }
    }
    if (si === 3) { st.F = 1; st.solid = 1; st.s = 6; st.hud = ['planC']; }
    paint(kb, p, st);
    if (si === 3) set(E.planBody, planCard(kb, p));
  }

  return {
    render(si, u) { render(si, warpU(si, u, designed(si))); },
  };
})();
