  // ------------------------------------------------------------ the film "De schroef: smelten en doseren / The screw: melting and dosing" (lesson eng.moulding.screw)
  // Scenes: 1 the screw melts and injects (the short opening, the screw at its true proportion), 2 the zones and the
  // friction heat, 3 dosing (the dosing stroke, back pressure, the check ring, the cushion, dosing against cooling),
  // 4 residence time (the barrel in shots, the small part, degradation, the stop routine).
  const tr = tx;
  // dosing and cooling side by side: the screw doses while the part cools, and when dosing takes longer the press waits
  function recCard(p) {
    const x0 = CX + 24;
    const full = CWD - 48;
    const g = span(p, 0.08, 0.7);
    const coolW = full * 0.62 * g;
    const doseW = full * 0.86 * g;
    let s = card(CX, 14, CWD, 250) + T(CX + CWD / 2, 44, tr('doseren en koelen', 'dosing and cooling', 220), 21, 'middle', 'fp-big');
    s += T(x0, 86, tr('koelen', 'cooling', 200), 20, 'start', 'fp-small') + R(x0, 96, coolW, 22, 'fp-meter2', 3);
    s += T(x0, 150, tr('doseren', 'dosing', 200), 20, 'start', 'fp-small') + R(x0, 160, Math.min(doseW, full * 0.62), 22, 'fp-meter', 3);
    if (doseW > full * 0.62) s += R(x0 + full * 0.62, 160, doseW - full * 0.62, 22, 'fp-arrow', 3) + mark(M([[x0 + full * 0.62, 90], [x0 + full * 0.62, 190]]), 'fp-dash');
    if (g >= 1) s += T(CX + CWD / 2, 222, tr('schroef bepaalt', 'screw sets', 220), 20, 'middle', 'fp-small') + T(CX + CWD / 2, 246, tr('de cyclus', 'the cycle', 220), 20, 'middle', 'fp-small');
    return s;
  }
  // what a too long stay hot does, and what a good setter does at a long stop
  function degCard(kb, p) {
    const x = CX + 28;
    let s = card(CX, 14, CWD, 330) + T(CX + CWD / 2, 44, tr('te lang heet', 'too long hot', 220), 21, 'middle', 'fp-big');
    // black specks, yellowing, brittle: three small marks
    const a = span(p, 0.05, 0.4);
    if (kb === 0) {
      s += R(x, 64, 54, 40, 'fp-shape2', 6);
      for (const [dx, dy] of [[12, 12], [34, 18], [22, 28], [42, 10]]) s += `<circle class="fp-meter2" cx="${x + dx}" cy="${74 + dy - 6}" r="3"/>`;
      s += T(x + 70, 92, tr('zwarte puntjes', 'black specks', 170), 21, 'start', 'fp-small');
      s += R(x, 118, 54, 40, 'fp-band2', 6) + T(x + 70, 146, tr('vergeling', 'yellowing', 140), 21, 'start', 'fp-small');
      s += R(x, 172, 54, 40, 'fp-shape2', 6) + mark(M([[x + 14, 172], [x + 26, 190], [x + 20, 202], [x + 34, 212]]), 'fp-arrow') + T(x + 70, 200, tr('bros', 'brittle', 140), 21, 'start', 'fp-small');
      s += T(CX + CWD / 2, 244, tr('klein shot,', 'small shot,', 220), 20, 'middle', 'fp-small') + T(CX + CWD / 2, 268, tr('grote cilinder', 'big barrel', 220), 20, 'middle', 'fp-small');
      s += T(CX + CWD / 2, 304, tr('pers stil, nog heet', 'press idle, hot', 220), 20, 'middle', 'fp-small');
    } else {
      // the setter lowers the barrel temperatures and flushes the old melt out before the restart
      const lo = lerp(60, 150, a);
      s += T(x, 74, tr('temperatuur omlaag', 'temperatures down', 230), 20, 'start', 'fp-small');
      s += mark(M([[x + 8, 88], [x + 8, 148]]) + head(x + 8, 88, x + 8, 148, 9), 'fp-arrow');
      s += R(x + 40, 88, 60, 60 * (1 - a * 0.5), 'fp-meter', 3);
      s += T(x, 192, tr('oude smelt spoelen', 'flush old melt', 230), 20, 'start', 'fp-small');
      s += mark(M([[x, 214], [x + lo, 214]]) + head(x, 214, x + lo, 214, 9), 'fp-arrow');
      s += T(CX + CWD / 2, 280, tr('purgen, herstart', 'purge, restart', 220), 21, 'middle', 'fp-big');
    }
    return s;
  }

  function render(si, u) {
    const d = designed(si);
    const { k: kb, p } = introBeat(u, d);
    camW = introCamera(E.world, C.KEYS[si], d, u, W, H).w;
    const clockS = u * C.dur[si];
    const st = { hud: [], zones: {}, s: 30 };
    if (si === 0) {
      st.rot = clockS * 0.5; st.ringOpen = 1;
      if (kb === 1) {
        // sliding forward like a piston: the screw injects, the ring closes
        st.hud = ['ldC'];
        st.s = lerp(C.STROKE, 6, span(p, 0.1, 0.6));
        st.ringOpen = span(p, 0.1, 0.6) > 0.05 ? 0 : 1;
        st.rot = span(p, 0.1, 0.6) > 0.05 ? 0 : clockS * 0.5;
        st.F = span(p, 0.1, 0.6);
      }
    }
    if (si === 1) {
      st.s = 30; st.rot = clockS * 0.5; st.ringOpen = 1; st.hud = ['ldC'];
      st.zones.feed = kb === 0; st.zones.comp = kb === 1; st.zones.meter = kb === 2;
    }
    if (si === 2) {
      st.rot = clockS * 0.6; st.ringOpen = 1;
      if (kb === 0) { st.s = lerp(6, C.STROKE, span(p, 0.05, 0.85)); st.stroke = true; st.shotv = true; st.hud = ['rulerC']; }
      if (kb === 1) { st.s = C.STROKE * 0.6; st.back = true; st.shotv = true; }
      if (kb === 2) {
        // dosing with the ring open, then injecting with the ring shut
        const dose = p < 0.5;
        st.s = dose ? lerp(6, C.STROKE, span(p, 0.05, 0.45)) : lerp(C.STROKE, 6, span(p, 0.55, 0.95));
        st.ringOpen = dose ? 1 : 0;
        st.rot = dose ? clockS * 0.6 : 0;
        st.F = dose ? 0 : span(p, 0.55, 0.95);
      }
      if (kb === 3) {
        // a worn ring: after each injection the cushion left in front of the tip is another size
        const shot = Math.min(2, Math.floor(p * 3));
        st.s = [6, 2.5, 9][shot]; st.ringOpen = 0; st.rot = 0; st.stroke = true; st.F = 1; st.solid = 1;
      }
      if (kb === 4) { st.s = C.STROKE * 0.5; st.hud = ['recC']; }
    }
    if (si === 3) {
      st.rot = clockS * 0.6; st.ringOpen = 1;
      if (kb <= 2) { st.hud = ['resC']; st.s = C.STROKE; }
      if (kb >= 3) { st.hud = ['degC']; st.s = C.STROKE; }
    }
    paint(si === 3 && kb === 1 ? 1 : si === 3 && kb === 2 ? 2 : 0, si === 3 && kb === 0 ? 0 : si === 3 ? p : 0, st);
    if (si === 2 && kb === 4) set(E.recBody, recCard(p));
    if (si === 3 && kb >= 3) set(E.degBody, degCard(kb - 3, p));
  }

  return {
    render(si, u) { render(si, warpU(si, u, designed(si))); },
  };
})();
