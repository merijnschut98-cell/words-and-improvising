  // ------------------------------------------------------------ the film "Passende gaten en schroefdraad" (lesson eng.machining.holes)
  // Scenes: 1 the opening, 2 reaming and 3 the H7 band (room scene 3, reaming to H7, in parts), 4 the fit (its end, under cards),
  // 5 tapping and 6 boring (room scene 4, in parts), 7 the example (the end of room scene 4 held under cards). SPAN is the part of the
  // room scene each film scene plays; the cards are this film's own.
  const SPAN = [[0, 0.15], [0.15, 0.5], [0.5, 0.85], [0.85, 1], [0, 0.6], [0.6, 1], [0.995, 1]];
  function cardsOf(i, k, p) {
    if (i === 3 && k === 0) {
      return cardSvg(tr('twee passingen', 'two fits', 308), [tr('H7/g6: spelingspassing', 'H7/g6: clearance fit', 308), tr('de pen schuift erin', 'the pin slides in', 308), tr('H7/p6: perspassing', 'H7/p6: interference fit', 308), tr('de pen wordt erin geperst', 'the pin is pressed in', 308)], p);
    }
    if (i === 3 && k === 1) {
      return cardSvg(tr('gaat/gaat-niet-kaliber', 'go/no-go gauge', 308), [tr('ene pen erin, andere niet', 'one pin in, the other not', 308), tr('geen getal aflezen', 'no number to read', 308), tr('snel, moeilijk fout', 'quick, hard to get wrong', 308)], p);
    }
    if (i === 6 && k === 0) {
      return cardSvg(tr('plaat in staal', 'steel plate', 308), [tr('2 paspengaten Ø10 H7', '2 dowel holes Ø10 H7', 308), tr('4 draadgaten M8', '4 threaded holes M8', 308)], p);
    }
    if (i === 6 && k === 1) {
      return cardSvg(tr('paspengaten', 'dowel holes', 308), [tr('aanboren', 'spot', 308), tr('boren Ø9,8', 'drill Ø9.8', 308), tr('ruimen Ø10 H7', 'ream Ø10 H7', 308), tr('10,000 tot 10,015 mm', '10.000 to 10.015 mm', 308)], p);
    }
    if (i === 6 && k === 2) {
      return cardSvg(tr('draadgaten', 'threaded holes', 308), [tr('aanboren, kerngat Ø6,8', 'spot, tap drill Ø6.8', 308), tr('tappen M8', 'tap M8', 308), tr('controle: pen, draadkaliber', 'check: pin, thread gauge', 308), tr('5 gereedschappen, 6 gaten', '5 tools, 6 holes', 308)], p);
    }
    return '';
  }

  // the scenes under cards sit lower and wider, so the card at the top right covers none of the hole
  function render(i, u) {
    const [a, b] = SPAN[i];
    const old = OLDI[i];
    const keep = CAM[old];
    const carded = i === 3 || i === 6;
    if (carded) {
      const lower = (c) => [c[0] + c[2] * 0.2, c[1] - c[2] * 0.12, c[2] * 1.4];
      CAM[old] = { ...keep, from: lower(keep.to), to: lower(keep.to) };
    }
    renderScene(old, carded && i === 6 ? b : a + (b - a) * u);
    CAM[old] = keep;
    const { k, p } = beat(i, u);
    set(E.card, cardsOf(i, k, span(p, 0, 0.6)));
  }
  return { render };
})();
