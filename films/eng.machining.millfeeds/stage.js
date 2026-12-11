  // ------------------------------------------------------------ the film "Snijwaarden bij frezen" (lesson eng.machining.millfeeds)
  // Scenes: 1 the opening, 2 the spindle speed, 3 the feed per tooth and the table feed, 4 the width, the depth and the volume,
  // 5 what goes wrong on the shop floor, 6 the example (the last two hold the end of the pass under cards). All draw room scene 4
  // (the Ø12 cutter along the front of the steel block); SPAN is the part of it each film scene plays. The cards are this film's own.
  const SPAN = [[0, 0.12], [0.12, 0.4], [0.4, 0.65], [0.65, 0.95], [0.97, 1], [0.97, 1]];
  function cardsOf(i, k, p) {
    if (i === 4 && k === 0) {
      return cardSvg(tr('toerental omhoog, F gelijk', 'speed up, F unchanged', 308), [tr('voeding per tand zakt', 'feed per tooth drops', 308), tr('de kant schraapt', 'the edge rubs', 308), tr('warmte, slijtage, trilling', 'heat, wear, chatter', 308), tr('te grote fz: de kant breekt', 'fz too large: edge breaks', 308)], p);
    }
    if (i === 4 && k === 1) {
      return cardSvg(tr('vraag het de engineer', 'ask the engineer', 308), [tr('denk in fz en Vc', 'think in fz and Vc', 308), tr('niet in F en S', 'not in F and S', 308), tr('welke fz in de catalogus?', 'which fz in the catalogue?', 308), tr('en welke draaien jullie echt?', 'and which do you run?', 308)], p);
    }
    if (i === 5 && k === 0) {
      return cardSvg(tr('kamer in staal', 'pocket in steel', 308), [tr('60 × 40 × 10 mm', '60 × 40 × 10 mm', 308), tr('vingerfrees Ø12, 3 tanden', 'end mill Ø12, 3 teeth', 308), tr('Vc 150 m/min', 'Vc 150 m/min', 308), tr('fz 0,05 mm', 'fz 0.05 mm', 308)], p);
    }
    if (i === 5 && k === 1) {
      return cardSvg(tr('de waarden', 'the values', 308), [tr('toerental 3.980 omw/min', 'speed 3,980 rpm', 308), tr('tafelvoeding 597 mm/min', 'table feed 597 mm/min', 308), tr('ap 10 mm, ae 3 mm', 'ap 10 mm, ae 3 mm', 308), tr('Q 17,9 cm³/min', 'Q 17.9 cm³/min', 308)], p);
    }
    if (i === 5 && k === 2) {
      return cardSvg(tr('de kamer', 'the pocket', 308), [tr('inhoud 24 cm³', 'volume 24 cm³', 308), tr('Q 17,9 cm³/min', 'Q 17.9 cm³/min', 308), tr('minstens 1,3 min', 'at least 1.3 min', 308), tr('plus in- en uitlopen', 'plus run-in and run-out', 308)], p);
    }
    return '';
  }

  // the held scenes sit lower and wider, so the card at the top right covers none of the block
  const CARD_SHIFT = [0, -55];
  function render(i, u) {
    const [a, b] = SPAN[i];
    if (i >= 4) {
      const keep = CAM[3];
      const to = keep.to;
      const w = to[2] * 1.3;
      CAM[3] = { from: [to[0] + CARD_SHIFT[0], to[1] + CARD_SHIFT[1], w], to: [to[0] + CARD_SHIFT[0], to[1] + CARD_SHIFT[1], w] };
      renderScene(OLDI[i], b);
      CAM[3] = keep;
    } else renderScene(OLDI[i], a + (b - a) * u);
    const { k, p } = beat(i, u);
    set(E.card, cardsOf(i, k, span(p, 0, 0.6)));
  }
  return { render };
})();
