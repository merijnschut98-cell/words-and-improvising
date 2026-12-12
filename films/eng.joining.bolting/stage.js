  // ------------------------------------------------------------ the film "Aandraaien: moment en voorspanning / Tightening: torque and preload" (lesson eng.joining.bolting)
  // Scenes: 1 a bolt as a spring (the opening), 2 torque, class and clamp load, 3 where the torque goes, 4 tools and
  // angle, 5 the audit, 6 why bolts come loose. The joint, its section and the older cards are in the library; the
  // cards of this film are cardsOf, slideSvg and kNText (every label tr('nl', 'en', width)).

  // the list cards: the tools, the spindle log, position monitoring, the remedies and the question
  function cardsOf(si, k, p) {
    if (si === 3 && k === 0) {
      return listCard(tr('gereedschap', 'tools', 270), [tr('klikmomentsleutel', 'click wrench', 270), tr('pulsgereedschap', 'pulse tool', 270), tr('schroefspindel', 'nutrunner', 270)], p, { x: 16, y: 30, w: 304 });
    }
    if (si === 3 && k === 1) {
      return listCard(tr('log van de spindel', 'nutrunner log', 270), [tr('wielen: moment, hoek', 'wheels: torque, angle', 270), tr('remmen: moment, hoek', 'brakes: torque, angle', 270), tr('opgeslagen per auto', 'stored per car', 270)], p, { x: 316, y: 30, w: 304 });
    }
    if (si === 4 && k === 4) {
      return listCard(tr('positiebewaking', 'position monitoring', 270), [tr('elke positie één keer', 'each position once', 270), tr('dubbel: geen OK', 'twice: no OK', 270)], p, { x: 316, y: 30, w: 304 });
    }
    if (si === 5 && k === 3) {
      return listCard(tr('remedies', 'remedies', 270), [tr('de juiste voorspanning', 'the right preload', 270), tr('langere bouten', 'longer bolts', 270), tr('flenskoppen', 'flange heads', 270), tr('geen verf onder de kop', 'no paint under the head', 270)], p, { x: 316, y: 30, w: 304 });
    }
    if (si === 5 && k === 5) {
      return listCard(tr('een goede vraag', 'a good question', 270), [tr('welke voorspanning?', 'what preload?', 270), tr('hoe weten we dat?', 'how do we know?', 270)], p, { x: 316, y: 30, w: 304 });
    }
    return '';
  }
  // sideways arrows on the two plates of the section, and what they do
  function slideSvg(p) {
    const g = span(p, 0.05, 0.4);
    const y1 = mz(76);
    const y2 = mz(56);
    return arrow(mx(-6), y1, mx(-6) + 70 * g, y1, 9) + arrow(mx(6), y2, mx(6) - 70 * g, y2, 9)
      + (g > 0.5 ? T(150, 326, tr('trillingen: schuiven', 'vibration: sliding', 280), 19, 'middle', 'fp-small') : '');
  }
  // the preload readout over the section, and the yield level once it is reached
  function kNText(kn, over) {
    return `<rect class="fp-hud-bg" x="170" y="6" width="122" height="36" rx="8"/>${T(282, 32, `${num(kn)} kN`, 22, 'end', 'fp-big')}`
      + (over ? T(150, 328, tr('vloeit bij 37 kN', 'yields at 37 kN', 280), 19, 'middle', 'fp-small') : '');
  }

  function render(si, u) {
    const { k, p, clockS } = look(si, u);
    const o = { hud: [] };
    let list = '';

    if (si === 0) {
      // the joint, its section with the bolt as a spring, the clamping arrows
      if (k === 0) o.nutA = Math.PI / 6 + 0.6 * span(p, 0.3, 0.9);
      if (k >= 1) { o.hud = ['scrim', 'sect']; sect(170, k === 1 ? span(p, 0.1, 0.8) : 1, { sClamp: k === 2 ? sectClamp(span(p, 0.05, 0.5)) : '' }); }
    } else if (si === 1) {
      if (k === 0) {
        // the spindle comes down, then the torque card
        o.runUp = C.RUN.up * (1 - span(p, 0.1, 0.4));
        o.hud = ['scrim', 'torqueC'];
        set(E.torqueBody, torqueCard(span(p, 0.2, 1)));
      }
      if (k === 1) {
        o.runUp = 0;
        o.hud = ['headC'];
        const kb = p < 0.5 ? 1 : 2;
        const h = headCard('8.8', kb, span(kb === 1 ? p * 2 : p * 2 - 1, 0, 1));
        set(E.hcHead, h.head);
        set(E.hcBars, h.bars);
        set(E.hcText, h.text);
      }
      if (k === 2) {
        o.runUp = 0;
        o.headA = Math.PI / 6 + clockS * 2.2 * (1 - span(p, 0.6, 0.75));
        o.hud = ['sect'];
        const g = span(p, 0.05, 0.6);
        sect(330, g, { sClamp: sectClamp(g), sText: kNText(25 * g + (p > 0.8 ? 12 * span(p, 0.8, 0.95) : 0), p > 0.8) });
      }
    } else if (si === 2) {
      o.hud = ['scrim', 'scatterC'];
      if (k === 0) { o.hud = ['scrim', 'pieC']; set(E.pieBody, pieCard(p)); }
      if (k === 1) set(E.scatterBody, p < 0.5 ? scatterCard(p * 2, false) : scatterCard(p * 2 - 1, 'oil'));
      if (k === 2) set(E.scatterBody, scatterCard(p, true));
    } else if (si === 3) {
      if (k === 0) { o.hud = ['listC']; list = cardsOf(si, k, span(p, 0, 0.8)); }
      if (k === 1) { o.runUp = C.RUN.up * 0.4 * (1 - span(p, 0, 0.5)); o.hud = ['listC']; list = cardsOf(si, k, span(p, 0, 0.8)); }
      if (k === 2) {
        o.runUp = 0;
        o.hud = ['scrim', 'angleC'];
        const up = 60 + 140 * span(p, 0.05, 0.8);
        const step = (Math.PI / 2) * span(p, 0.45, 0.8);
        const turn = 0.25 * span(p, 0.05, 0.4) + step;
        set(E.angleCurve, angleCurve(up, true) + nutTop(510, 120, turn, step));
        o.nutA = Math.PI / 6 + turn;
      }
    } else if (si === 4) {
      if (k === 0) o.runUp = C.RUN.up;
      if (k === 1) { o.paint = true; o.nutA = Math.PI / 6 + 0.45 * span(p, 0.2, 0.8); }
      if (k === 2) { o.hud = ['auditC']; set(E.auditBody, auditCard(span(p, 0, 0.9))); }
      if (k === 3) { o.hud = ['auditC']; set(E.auditBody, auditCard(1) + whyCard()); }
      if (k === 4) { o.hud = ['listC']; list = cardsOf(si, k, span(p, 0, 0.8)); }
    } else if (si === 5) {
      if (k === 0) {
        // the nut turns back while the plates slide
        o.nutA = Math.PI / 6 - 0.9 * span(p, 0.3, 0.9);
        o.hud = ['sect'];
        sect(330, 0, { sText: slideSvg(p) });
      }
      if (k === 1) { o.hud = ['sect']; sect(330, 1, { sSettle: sectSettle(span(p, 0.1, 0.7)) }); }
      if (k === 2) { o.hud = ['sect']; sect(330, 0.25, { sClamp: sectClamp(0.25), sText: T(150, 328, tr('te weinig voorspanning', 'too little preload', 280), 19, 'middle', 'fp-small') }); }
      if (k === 3) { o.hud = ['listC']; list = cardsOf(si, k, span(p, 0, 0.8)); }
      if (k === 4) { o.hud = ['sect']; sect(330, 0, { sLock: sectLock(span(p, 0.05, 0.6)), sText: T(150, 304, tr('veerring: helpt niet', 'spring washer: no help', 280), 19, 'middle', 'fp-small') + T(150, 328, tr('borgmiddel: helpt', 'thread locker: helps', 280), 19, 'middle', 'fp-small') }); }
      if (k === 5) { o.hud = ['listC']; list = cardsOf(si, k, span(p, 0, 0.8)); }
    }
    set(E.listBody, list);
    draw(o);
  }

  return {
    render(si, u) { render(si, warpU(si, u, designed(si))); },
  };
})();
