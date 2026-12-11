  // ------------------------------------------------------------ the film "Mal, naad en krimp / Fixture, seam and shrinkage" (lesson eng.joining.fixturing)
  // Scenes: 1 the beam of the example, the blind robot and the fixture, 2 seam finding and seam tracking, 3 tack welding,
  // the welding sequence, the shrinkage, the fix, presetting and what clamping costs. The cards of this film are cardsOf
  // (every label tr('nl', 'en', width)); the beam, the seam and the cycle cards are in the library.

  // the list cards, by scene and beat
  function cardsOf(si, k, p) {
    const W2 = 292;
    const at = { x: 158, w: 324, y: 80 };
    if (si === 0 && k === 2) return listCard(tr('de lasmal', 'the welding fixture', W2), [tr('aanslagen: één plek per deel', 'stops: one place per part', W2), tr('3-2-1: zes steunpunten', '3-2-1: six support points', W2), tr('klemmen houden het daar', 'clamps hold it there', W2)], p, at);
    if (si === 1 && k === 2) return listCard(tr('naadzoeken en -volgen', 'seam finding and tracking', W2), [tr('kosten tijd op elk stuk', 'cost time on every part', W2), tr('een goede mal is goedkoper', 'a good fixture is cheaper', W2)], p, { ...at, y: 90 });
    if (si === 2 && k === 3) return listCard(tr('de oplossing', 'the fix', W2), [tr('mal en zagen 3 mm langer', 'fixture and saw lengths 3 mm longer', W2), tr('lasvolgorde vastleggen', 'fix the welding sequence', W2), tr('midden naar uiteinden', 'centre to the ends', W2)], p, at);
    if (si === 2 && k === 5) return listCard(tr('veel inklemmen', 'clamping hard', W2), [tr('het werkstuk blijft recht', 'the workpiece stays straight', W2), tr('de spanning blijft erin', 'the stress stays in', W2), tr('later scheuren of vervormen', 'later cracks or distorts', W2)], p, at);
    if (si === 2 && k === 6) return listCard(tr('bij vervorming vraag je', 'with distortion you ask', W2), [tr('wat zeggen de eerste stukken?', 'what do the first pieces say?', W2), tr('ligt de volgorde vast?', 'is the sequence fixed?', W2)], p, { ...at, y: 90 });
    return '';
  }

  function render(si, u) {
    const { k, p } = look(si, u);
    let st = running(u);
    let hud = [];
    let list = '';
    if (si === 0) {
      if (k === 0 && p > 0.3) {
        hud = ['scrim', 'beamC'];
        set(E.beamBase, card(24, 24, 592, 352) + T(320, 62, tr('ligger: 7 delen, 6 stompe lassen', 'beam: 7 pieces, 6 butt welds', 540), 20, 'middle', 'fp-label') + beamBase());
        set(E.beamTack, ''); set(E.beamSeq, ''); set(E.beamPreset, '');
        set(E.beamShrink, line([[BX0, 268], [BX0, 300]]) + line([[BX1, 268], [BX1, 300]]) + dbl(BX0, 284, BX1, 284) + tag(320, 270, 120, `${C.BEAM.len} m`, 19, 'middle') + (p > 0.6 ? tag(320, 340, 380, `${num(3, 0)} mm ${tx('te kort', 'short')}`, 20, 'middle') : ''));
      }
      if (k === 1) {
        const w = weldPath(0.05 + 0.12 * p, 0);
        st = { ...running(0), tcp: w.tcp, arc: w.arc, u, stations: [{ bars: 5, clamps: true, beads: weldingBeads(0.05 + 0.12 * p), hot: 0 }, loadingState(1)] };
        if (p > 0.55) { hud = ['scrim', 'seamC']; set(E.seamTol, seamTol(span(p, 0.55, 1))); set(E.seamTouch, ''); set(E.seamTrack, ''); }
      }
      if (k === 2) { hud = ['scrim', 'listC']; list = cardsOf(si, k, span(p, 0, 0.8)); }
    } else if (si === 1) {
      if (k <= 1) {
        hud = ['scrim', 'seamC'];
        set(E.seamTol, '');
        set(E.seamTouch, k === 0 ? seamTouch(p) : '');
        set(E.seamTrack, k === 1 ? seamTrack(p) : '');
      }
      if (k === 2) { hud = ['scrim', 'listC']; list = cardsOf(si, k, span(p, 0, 0.8)); }
    } else if (si === 2) {
      if (k <= 4) {
        hud = ['scrim', 'beamC'];
        const shrinkOn = k === 2;
        const presetOn = k === 4;
        let base = beamBase();
        if (presetOn) base = beamBase(1 + 0.04 * (1 - span(p, 0.1, 0.45))) + beamBase(1, BY, true).replace(/wf-idle/g, 'wf-dash');
        if (shrinkOn) base = beamBase(1 - 0.04 * span(p, 0.05, 0.4)) + (p > 0.1 ? beamBase(1, BY, true).replace(/wf-idle/g, 'wf-dash') : '');
        if (k === 3) base = beamBase(1.04) + beamBase(1, BY, true).replace(/wf-idle/g, 'wf-dash');
        set(E.beamBase, card(24, 24, 592, 352) + T(320, 62, tr('ligger: 7 delen, 6 stompe lassen', 'beam: 7 pieces, 6 butt welds', 540), 20, 'middle', 'fp-label') + base);
        set(E.beamTack, k === 0 ? beamTack(p) : '');
        set(E.beamSeq, k === 1 ? beamSeq(p) : '');
        set(E.beamShrink, shrinkOn ? beamShrink(p) : '');
        set(E.beamPreset, presetOn ? beamPreset(p) : '');
      }
      if (k >= 3 && k !== 4) { hud = ['scrim', 'listC']; list = cardsOf(si, k, span(p, 0, 0.8)); }
    }
    set(E.listBody, list);
    draw(st, hud);
  }

  return {
    render(si, u) { render(si, warpU(si, u, designed(si))); },
  };
})();
