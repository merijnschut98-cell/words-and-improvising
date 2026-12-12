  // ------------------------------------------------------------ the film "Een puntlas in 300 ms / A spot weld in 300 ms" (lesson eng.joining.spot)
  // Scenes: 1 how spot welding works, 2 thousands of welds, 3 squeeze, weld, hold, 4 too much and too little, 5 how big
  // the lens must be, 6 the tips wear (the dresser and the stepper close it).
  const ALL = ['lead', 'loupe', 'biw', 'timeline', 'heat', 'stepper', 'rule'];
  const VIS = [
    [],
    ['biw'],
    ['lead', 'loupe', 'timeline'],
    ['lead', 'loupe', 'heat'],
    ['lead', 'loupe', 'rule'],
    ['lead', 'loupe', 'stepper'],
  ];
  const DONE = [[], [0], [0, 1, 2], [0, 1, 2, 3], [0, 1, 2, 3, 4], [0, 1, 2, 3, 4, 5]];
  const STEPPER = { x: 322, y: 130, w: 312, h: 262 };

  function render(si, u) {
    scene(si, ALL, VIS[si]);
    camera(si, u);
    const clockS = u * C.dur[si];
    const { k, p } = beat(si, u);
    const s = base(DONE[si]);
    const lp = s.loupe;

    if (si === 0) {
      // the five framings of the first beats; the weld in beat 4
      s.gx = WELDS[0];
      if (k === 3) {
        const c = cycle(span(p, 0.05, 0.95));
        s.open = c.open;
        s.cur = c.cur;
        s.currentOn = c.cur > 0;
        if (c.done) s.done.push(0);
      }
    } else if (si === 1) {
      // two welds along the joint while the body-in-white fills with its welds
      const q = span(u, 0.04, 0.96) * 2;
      const i = Math.min(1, Math.floor(q));
      const f = q - i;
      s.gx = lerp(WELDS[i], WELDS[i + 1], span(f, 0, 0.25));
      const c = cycle(span(f, 0.25, 1));
      s.open = f < 0.25 ? 1 : c.open;
      s.cur = f < 0.25 ? 0 : c.cur;
      s.spat = s.cur * 0.25;
      if (i === 1 || (f >= 0.25 && c.done)) s.done.push(1);
      if (i === 1 && f >= 0.25 && c.done) s.done.push(2);
      set(E.biw, biwSvg(span(u, 0.05, FR[1][1] || 0.5), 1));
    } else if (si === 2) {
      // one weld, slowed down: squeeze in beat 1, the nugget grows in beat 2, held and measured in beat 3
      s.gx = lerp(WELDS[2], WELDS[3], span(u, 0, 0.06));
      const pc = k === 0 ? lerp(0, 0.35, span(p, 0.15, 1)) : k === 1 ? lerp(0.35, 0.75, span(p, 0.05, 0.9)) : lerp(0.75, 0.88, span(p, 0, 0.4));
      const c = cycle(pc);
      s.open = u < 0.06 ? 1 : c.open;
      s.cur = c.cur;
      if (c.done) s.done.push(3);
      Object.assign(lp, { on: true, ...LOUPE, nug: C.NUG[0], grow: c.grow, hot: c.heat, face: k === 2, clock: clockS, tag: k >= 1 && c.grow > 0.95 ? `${DIA}${num(C.NUG[0], 1)} mm` : '' });
      set(E.timeline, timelineSvg(pc, span(u, 0.02, 0.08)));
    } else if (si === 3) {
      // heat is current squared; too much heat splashes, too little sticks
      s.gx = lerp(WELDS[3], WELDS[4], span(u, 0, 0.06));
      let c;
      if (k === 0) { c = cycle(lerp(0, 0.85, span(p, 0.1, 1))); Object.assign(lp, { nug: C.NUG[0], grow: c.grow, hot: c.heat }); } else if (k === 1) {
        c = { open: 0, cur: 1, done: false };
        s.spat = span(p, 0.1, 0.25) * (1 - span(p, 0.9, 1));
        Object.assign(lp, { nug: 6.6, grow: 1, hot: 1, spat: s.spat });
      } else {
        c = { open: span(p, 0, 0.2), cur: 0, done: true };
        Object.assign(lp, { nug: 1.6, grow: span(p, 0.1, 0.4), hot: 0, stick: true, label: tr('plakpunt', 'stick weld') });
      }
      s.open = u < 0.06 ? 1 : c.open;
      s.cur = c.cur;
      if (c.done) s.done.push(4);
      Object.assign(lp, { on: true, ...LOUPE, clock: clockS });
      set(E.heat, heatSvg(k === 0 ? p : 1, k === 0 ? span(p, 0, 0.12) : 1 - span(u, FR[3][1], FR[3][1] + 0.05)));
    } else if (si === 4) {
      // the finished weld in the loupe, and the rule for its size
      s.gx = lerp(WELDS[3], WELDS[4], span(u, 0, 0.06));
      s.open = 1 - span(u, 0, 0.06);
      Object.assign(lp, { on: true, ...LOUPE, nug: C.NUG[0], grow: 1, hot: 0, clock: clockS, tag: `${DIA}${num(C.NUG[0], 1)} mm` });
      set(E.rule, ruleSvg(k, span(u, 0, 0.06)));
    } else if (si === 5) {
      // the tip mushrooms over 500 welds (beat 1), the gun goes to the dresser (2), the stepper (3), then the example back at the weld:
      // the dresser jams and the lens shrinks (4), it drops under its minimum (5), and the check on the dresser (6)
      let wear = 0;
      s.cutter = true;
      if (k === 0 || k >= 3) {
        const back = k === 3 ? span(p, 0, 0.2) : 1;
        s.gx = lerp(DRESS_X, WELDS[5], back);
        const c = cycle((p * (k === 0 ? 5 : 2)) % 1);
        s.open = back < 1 ? 1 : k === 5 ? 1 : c.open;
        s.cur = back < 1 || k === 5 ? 0 : c.cur;
        wear = k === 0 ? span(p, 0.05, 0.95) : k === 3 ? 0.85 + span(p, 0.05, 0.95) * 0.15 : 1;
        const count = Math.round((k === 0 ? wear : 1) * 500);
        Object.assign(lp, { on: k <= 4, ...LOUPE, wear, nug: lerp(C.NUG[0], C.NUG[1], wear), grow: 1, hot: 0, face: k <= 3, clock: clockS, label: k <= 3 ? `${count} ${tr('punten', 'welds')}` : '' });
        if (k === 4) Object.assign(lp, { min: 4.4, tag: `${DIA}${num(C.NUG[1], 1)} mm` });
      } else {
        // over to the dresser, close on the cutter, spin, open
        const m = k === 1 ? span(p, 0, 0.35) : 1;
        s.gx = lerp(WELDS[5], DRESS_X, m);
        s.gz = -3 * Math.sin(Math.PI * m);
        const dc = k === 1 ? span(p, 0.4, 0.95) : 1;
        s.open = k === 1 ? (dc < 0.15 ? 1 - span(dc, 0, 0.15) : dc > 0.85 ? span(dc, 0.85, 1) : 0) : 1;
        s.cutSpin = k === 1 && dc > 0.15 && dc < 0.85 ? clockS * 9 : 0;
        wear = k === 1 ? 1 - span(dc, 0.2, 0.8) : 0;
        Object.assign(lp, { on: k === 1 && m > 0.95, ...LOUPE, wear, cutter: true, grow: 0, clock: clockS, label: tr('frezen', 'dressing') });
      }
      set(E.stepper, stepperSvg(STEPPER, k === 2 ? span(p, 0.05, 0.9) : 1, k === 2 ? span(p, 0, 0.08) : k === 5 ? 1 : 0, 0, '', { cycle: 200, labels: false }));
    }
    drawWorld(si, u, clockS, s);
  }
  return { render };
})();
