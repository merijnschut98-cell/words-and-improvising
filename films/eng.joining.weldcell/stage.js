  // ------------------------------------------------------------ the film "De lasrobotcel / The welding robot cell" (lesson eng.joining.weldcell)
  // Scenes: 1 what is in the cell, 2 the fixture, the positioner and the two stations (with the numbers of the frame
  // cell), 3 cleaning, extraction, safety and what a consultant measures. The cards of this film are cardsOf (every label
  // tr('nl', 'en', width)).

  // the list card of the last beat
  function cardsOf(si, k, p) {
    const W2 = 292;
    if (si === 2 && k === 3) return listCard(tr('wat een consultant meet', 'what a consultant measures', W2), [tr('hoe lang brandt de boog', 'how long the arc burns', W2), tr('hoe lang laadt de operator', 'how long loading takes', W2), tr('wie wacht op wie', 'who waits for whom', W2)], p, { x: 158, w: 324, y: 80 });
    return '';
  }

  // the three times of the frame cell as bars on the minute axis of the cycle card
  function cycleSet(g) {
    let s = '';
    [[tr('lassen', 'welding', 150), C.CELL.weld, 'wf-on', 112], [tr('laden', 'loading', 150), C.CELL.load, 'wf-fill', 176], [tr('tafel draaien', 'turning', 150), C.CELL.turn, 'wf-idle', 240]].forEach(([name, m, cls, y], i) => {
      const a = span(g, i * 0.25, i * 0.25 + 0.4);
      s += T(40, y - 8, name, 20, 'start', 'fp-label');
      if (a > 0) s += rect(GX(0), y, (GX(m) - GX(0)) * a, 26, cls, 4);
      if (a > 0.95) s += T(GX(m) + 12, y + 20, `${num(m, m < 1 ? 1 : 0)} min`, 20, 'start', 'fp-big');
    });
    return s;
  }

  function render(si, u) {
    const { k, p } = look(si, u);
    let st = running(u);
    let hud = [];
    let list = '';
    if (si === 0) {
      if (k === 3) { hud = ['progC']; set(E.progBody, progCard(p)); }
    }
    if (si === 1) {
      if (k === 2) {
        // the robot finishes and goes home; the table turns half a turn
        const th = Math.PI * span(p, 0.3, 0.8);
        st = { theta: th, tcp: HOME, arc: false, u, stations: [{ bars: 5, clamps: true, beads: allBeads() }, { bars: 5, clamps: true, beads: [] }] };
      }
      if (k >= 3) {
        hud = ['scrim', 'cycleC'];
        set(E.cycleOne, k === 3 ? cycleSet(span(p, 0.05, 0.8)) : k >= 4 ? cycleOne(k === 4 ? span(p, 0.05, 0.7) : 1) : '');
        set(E.cycleTwo, k >= 5 ? cycleTwo(k === 5 ? span(p, 0.05, 0.7) : 1) : '');
        set(E.cycleText, k === 6 ? tag(320, 316, 260, tx(`+${C.CELL.gain}% output`, `+${C.CELL.gain}% output`), 20, 'middle') : '');
      }
    }
    if (si === 2) {
      if (k === 0) {
        // the robot leaves the weld and dips the torch into the cleaning station
        const top = [C.CLEAN[0] - 3, C.CLEAN[1], 76];
        const above = add(top, [0, 0, 12]);
        const go = span(p, 0.05, 0.4);
        const dip = span(p, 0.45, 0.6) - span(p, 0.8, 0.95);
        const tcp = go < 1 ? lerpCyl(HOME, above, go) : lerp(above, top, dip);
        st = { ...running(0.3), tcp, arc: false, u };
      }
      if (k === 1) st.fumes = 1;
      if (k === 3) { hud = ['scrim', 'listC']; list = cardsOf(si, k, span(p, 0, 0.8)); }
    }
    set(E.listBody, list);
    draw(st, hud);
  }

  return {
    render(si, u) { render(si, warpU(si, u, designed(si))); },
  };
})();
