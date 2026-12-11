  // ------------------------------------------------------------ the film "Twee veren / Two springs" (lesson eng.joining.jointdesign)
  // Scenes: 1 the engine mount and its two springs (the opening), 2 the load factor and the residual clamp load, 3 fatigue,
  // 4 VDI 2230 and what a manager weighs. The joint diagram and the section are in the library; the cards of this film are
  // cardsOf, crackSvg and classBars (every label tr('nl', 'en', width)).

  // the list cards: a joint that opens, what a manager weighs, hydrogen and the question
  function cardsOf(si, k, p) {
    if (si === 0 && k === 0) {
      return listCard(tr('één bout van de steun', 'one bolt of the mount', 292), [tr('voorspanning ≥ 18,75 kN', 'preload ≥ 18.75 kN', 292), tr('trekkracht 0 tot 10 kN', 'pull 0 to 10 kN', 292), tr('doorsnede 58 mm²', 'stress area 58 mm²', 292)], p, { x: 158, y: 70, w: 324 });
    }
    if (si === 1 && k === 2) {
      return listCard(tr('restklemkracht nul', 'no residual clamp load', 292), [tr('de delen gaan open', 'the parts open', 292), tr('bout ziet de volle kracht', 'bolt sees the full force', 292), tr('amplitude veel groter', 'amplitude much larger', 292)], p, { x: 158, y: 70, w: 324 });
    }
    if (si === 3 && k === 1) {
      return listCard(tr('wat een manager weegt', 'what a manager weighs', 292), [tr('betere methode: tools', 'better method: tools', 292), tr('grotere bout: gewicht', 'bigger bolt: weight, space', 292), tr('sterkere klasse: geen hulp', 'stronger class: no help', 292)], p, { x: 158, y: 60, w: 324 });
    }
    if (si === 3 && k === 2) {
      return listCard(tr('klasse 12.9', 'class 12.9', 292), [tr('galvanisch verzinken', 'galvanising', 292), tr('waterstof: bros worden', 'hydrogen: turns brittle', 292)], p, { x: 158, y: 90, w: 324 });
    }
    if (si === 3 && k === 3) {
      return listCard(tr('de goede vraag', 'the good question', 292), [tr('welke restklemkracht?', 'residual clamp load?', 292), tr('welke amplitude?', 'what amplitude?', 292)], p, { x: 158, y: 90, w: 324 });
    }
    return '';
  }
  // the crack that starts in the first loaded thread under the nut, on the section
  function crackSvg(p) {
    const g = span(p, 0.15, 0.8);
    const x = mx(-B.r);
    const y = mz(B.zW0 - 1);
    return `<path class="fp-sig" style="stroke-width:3" d="M${f1(x)} ${f1(y)}L${f1(x + 22 * g)} ${f1(y + 7 * g)}L${f1(x + 40 * g)} ${f1(y + 2 * g)}"/>`
      + (g > 0.5 ? T(150, 326, tr('eerste draadgang', 'first thread', 280), 19, 'middle', 'fp-small') : '');
  }
  // the stress amplitude the thread takes, by class: about the same
  function classBars(p) {
    const g = span(p, 0.05, 0.6);
    let s = card(158, 56, 324, 260);
    s += T(176, 98, tr('toelaatbare amplitude', 'allowed amplitude', 290), 20, 'start', 'fp-label');
    [['8.8', 50], ['10.9', 54]].forEach(([cls, v], i) => {
      const y = 138 + i * 84;
      s += T(238, y + 30, cls, 24, 'end', 'fp-big') + `<rect class="fp-fill" x="250" y="${y}" width="${f1(v * 3.8 * g)}" height="40" rx="4"/>`;
    });
    if (g > 0.95) s += T(444, 298, tr('zo’n 50 MPa', 'about 50 MPa', 250), 21, 'end', 'fp-big');
    return s;
  }

  function render(si, u) {
    const { k, p } = look(si, u);
    const o = { hud: [] };
    let list = '';
    const diag = (lines, phi, resid, amp, plain) => {
      set(E.diagLines, diagLines(lines));
      set(E.diagPhi, phi > 0 ? diagPhi(phi, plain) : '');
      set(E.diagResid, resid > 0 ? diagResid(resid) : '');
      set(E.diagAmp, amp ? diagAmp(p) : '');
    };

    if (si === 0) {
      if (k === 0 && p > 0.3) { o.hud = ['scrim', 'listC']; list = cardsOf(si, k, span(p, 0.3, 0.9)); }
      if (k === 1) { o.hud = ['scrim', 'sect']; sect(170, span(p, 0.1, 0.8), { sClamp: sectClamp(span(p, 0.1, 0.9)) }); }
      if (k === 2) { o.hud = ['scrim', 'diagC']; diag(span(p, 0.05, 0.8), 0, 0, false); }
      if (k === 3) { o.hud = ['scrim', 'diagC']; diag(1, span(p, 0.1, 0.7), 0, false, true); }
    } else if (si === 1) {
      o.hud = ['scrim', 'diagC'];
      if (k === 0) diag(1, span(p, 0.1, 0.6), 0, false);
      if (k === 1) diag(1, 1, span(p, 0.05, 0.8), false);
      if (k === 2) { o.hud = ['scrim', 'listC']; list = cardsOf(si, k, span(p, 0, 0.8)); }
    } else if (si === 2) {
      if (k === 0) { o.hud = ['scrim', 'sect']; sect(170, 1, { sText: crackSvg(p) }); }
      if (k === 1) { o.hud = ['scrim', 'diagC']; diag(1, 1, 1, true); }
      if (k === 2) { o.hud = ['scrim', 'listC']; list = classBars(p); }
      if (k === 3) { o.hud = ['scrim', 'sect']; sect(170, 1, { sGrip: sectGrip() }); }
    } else if (si === 3) {
      if (k === 0) o.hud = ['scrim', 'vdiC'];
      if (k >= 1) { o.hud = ['scrim', 'listC']; list = cardsOf(si, k, span(p, 0, 0.8)); }
    }
    set(E.listBody, list);
    draw(o);
  }

  return {
    render(si, u) { render(si, warpU(si, u, designed(si))); },
  };
})();
