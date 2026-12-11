  // ------------------------------------------------------------ the film "De kappen in de praktijk / Tips in practice" (lesson eng.joining.spotwear)
  // Scenes: 1 a gun at work (the opening), 2 dressing and changing the tips, 3 the stepper and the worked example,
  // 4 checking: the imprint, the cooling water, the alignment and the order of a good setter.
  const ALL = ['lead', 'loupe', 'counter', 'stepper', 'imprint', 'check'];
  const VIS = [
    [],
    ['lead', 'loupe', 'counter'],
    ['stepper'],
    ['lead', 'loupe', 'imprint', 'check'],
  ];
  const STEPPER = { x: 322, y: 24, w: 312, h: 332 };

  // the weld counter of the control: welds since the last dressing, out of 250
  function counterSvg(n, o) {
    const x = 366;
    const y = 22;
    const label = n >= 250 ? tr('FREZEN', 'DRESS', 130) : `${String(n).padStart(3, '0')} / 250`;
    return fadeG(o, rect(x, y, 256, 100, 'fp-card') + rect(x + 14, y + 44, 228, 44, 'fp-disp', 4)
      + txt(x + 14, y + 30, tr('puntenteller', 'weld counter', 228), 22, 'start', 'fp-small')
      + txt(x + 128, y + 76, label, 28, 'middle', 'fp-mono'));
  }
  // the tip imprint on carbon paper: a good one is round and true to size, a bad one oval and off-centre
  function imprintSvg(p, o) {
    const x = 380;
    const y = 26;
    const w = 244;
    const h = 196;
    const good = span(p, 0.05, 0.35);
    const bad = span(p, 0.45, 0.75);
    const ring = (cx, cy, rx, ry) => `<ellipse class="fp-print" cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(rx)}" ry="${f1(ry)}"/>`;
    const ref = (cx, cy) => `<circle class="fp-zone2" cx="${cx}" cy="${cy}" r="26"/>${mark(line(cx - 32, cy, cx + 32, cy) + line(cx, cy - 32, cx, cy + 32), ' style="opacity:.5"')}`;
    return fadeG(o, `<path class="fp-paper" d="M${x} ${y}h${w}v${h - 14}l-14 14h-${w - 14}z"/>`
      + ref(x + 64, y + 90) + ref(x + 180, y + 90)
      + fadeG(good, ring(x + 64, y + 90, 26, 26)) + fadeG(bad, ring(x + 188, y + 94, 30, 21))
      + fadeG(good, txt(x + 64, y + 148, tr('rond', 'round', 110), 22, 'middle', 'fp-small') + txt(x + 64, y + 176, tr('op maat', 'true size', 112), 22, 'middle', 'fp-small'))
      + fadeG(bad, txt(x + 180, y + 148, tr('ovaal', 'oval', 110), 22, 'middle', 'fp-small') + txt(x + 180, y + 176, tr('scheef', 'skewed', 112), 22, 'middle', 'fp-small'))
      + txt(x + 14, y + 28, tr('kapafdruk', 'tip imprint', 200), 22, 'start', 'fp-small'));
  }
  // the order of a good setter: tips, dresser, water, alignment, force, and only then the current
  function checkSvg(p, o) {
    const x = 322;
    const y = 24;
    const w = 312;
    const h = 232;
    const items = [tr('kappen', 'tips', 280), tr('frees', 'dresser', 280), tr('koelwater', 'cooling water', 280), tr('uitlijning', 'alignment', 280), tr('tangkracht', 'gun force', 280), tr('dan de stroom', 'then the current', 280)];
    const rows = items.map((s, i) => fadeG(span(p, i * 0.14, i * 0.14 + 0.08), txt(x + 16, y + 68 + 28 * i, `${i + 1}  ${s}`, 22, 'start', i === 5 ? 'fp-label' : 'fp-small'))).join('');
    return fadeG(o, rect(x, y, w, h) + txt(x + 16, y + 32, tr('eerst controleren', 'check first', 280), 22, 'start', 'fp-label') + rows);
  }


  function render(si, u) {
    scene(si, ALL, VIS[si]);
    camera(si, u);
    const clockS = u * C.dur[si];
    const { k, p } = beat(si, u);
    const s = base([0, 1, 2, 3, 4, 5, 6, 7]);
    const lp = s.loupe;

    if (si === 0) {
      // the gun welds on at the last spot of the joint
      const c = cycle((u * 4) % 1);
      s.open = c.open;
      s.cur = c.cur;
      s.currentOn = c.cur > 0;
    } else if (si === 1) {
      if (k === 0) {
        // the counter runs up to 250 while the gun welds
        const c = cycle((p * 5) % 1);
        s.open = c.open;
        s.cur = c.cur;
        const n = Math.min(250, Math.round(lerp(150, 250, span(p, 0.1, 0.9))));
        set(E.counter, counterSvg(n, span(p, 0, 0.1)));
      } else {
        // over to the dresser, close on the cutter, spin, open; then the old cap comes off and a new one goes on
        const m = k === 1 ? span(p, 0, 0.3) : 1;
        s.gx = lerp(WELDS[7], DRESS_X, m);
        s.gz = -3 * Math.sin(Math.PI * m);
        const dc = k === 1 ? span(p, 0.35, 0.95) : 1;
        s.open = k === 1 ? (dc < 0.15 ? 1 - span(dc, 0, 0.15) : dc > 0.85 ? span(dc, 0.85, 1) : 0) : 1;
        s.cutter = true;
        s.cutSpin = k === 1 && dc > 0.15 && dc < 0.85 ? clockS * 9 : 0;
        const wear = k === 1 ? 1 - span(dc, 0.2, 0.8) : 0;
        Object.assign(lp, { on: k === 1 && m > 0.95, ...LOUPE, wear, cutter: true, grow: 0, clock: clockS, label: tr('frezen', 'dressing') });
        if (k === 1) set(E.counter, counterSvg(250, 1 - span(p, 0, 0.1)));
        else set(E.counter, '');
        if (k === 2) {
          s.capOff = span(p, 0.1, 0.45) * 40;
          s.capO = p < 0.5 ? 1 - span(p, 0.3, 0.45) : span(p, 0.55, 0.85);
          if (p >= 0.5) s.capOff = 0;
        }
      }
    } else if (si === 2) {
      // the stepper against the welds since dressing; the tip face of the beat under the title
      const c = cycle((u * 6) % 1);
      s.open = c.open;
      s.cur = c.cur;
      const sub = ['', '', `${DIA}${num(6.5, 1)} mm · ${num(33.2, 1)} mm²`, `${DIA}${num(7.5, 1)} mm · ${num(44.2, 1)} mm²`][k];
      const prog = k === 0 ? span(p, 0.05, 0.9) * 0.34 : k === 1 ? 0.34 + span(p, 0.05, 0.9) * 0.66 : 0.34;
      set(E.stepper, stepperSvg(STEPPER, prog, span(u, 0, 0.04), k === 3 ? 14.1 : 0, sub));
      s.gx = WELDS[7];
    } else if (si === 3) {
      s.gx = WELDS[7];
      if (k === 0) {
        // the tip imprint on carbon paper: the gun squeezes the paper, round and true to size
        s.open = 0;
        set(E.imprint, imprintSvg(p, span(p, 0, 0.1)));
      } else if (k === 1) {
        // no cooling water: hoses run dry
        s.flow = true;
        s.open = span(p, 0, 0.2);
      } else if (k === 2) {
        s.open = 0;
        Object.assign(lp, { on: true, cx: 470, cy: 150, r: 112, nug: 4.6, grow: 1, hot: 0, align: span(p, 0.1, 0.4), clock: clockS, label: tr('scheef', 'skewed') });
      } else {
        // more current on a bad tip gives splashes and dents
        const c = cycle((p * 3) % 1);
        s.open = c.open;
        s.cur = c.cur;
        s.currentOn = c.cur > 0;
        s.spat = c.cur * span(p, 0.5, 0.8);
        set(E.check, checkSvg(span(p, 0, 0.7), span(p, 0, 0.08)));
      }
      if (k !== 0) set(E.imprint, '');
      if (k !== 3) set(E.check, '');
    }
    drawWorld(si, u, clockS, s);
  }
  return { render };
})();
