  // ------------------------------------------------------------ the film "Boren" (lesson eng.machining.drill)
  // Scenes: 1 spot first (the first part of room scene 1), 2 the twist drill and its speed (the rest), 3 the point angle and 4 the blind
  // hole (room scene 2 in two parts), 5 the example (the end of room scene 2 held under cards). SPAN is the part of the room scene each
  // film scene plays; the cards are this film's own.
  const SPAN = [[0, 0.6], [0.6, 1], [0, 0.5], [0.5, 1], [0.995, 1]];
  function cardsOf(i, k, p) {
    if (i === 3 && k === 0) {
      return cardSvg(tr('een gat op tekening', 'a hole on the drawing', 308), [tr('doorgaand gat', 'through hole', 308), tr('blind gat, met bodem', 'blind hole, with a floor', 308), tr('gat voor schroefdraad', 'hole for a thread', 308), tr('passend gat voor een pen', 'fitted hole for a pin', 308)], p);
    }
    if (i === 3 && k === 1) {
      return cardSvg(tr('een geboord gat', 'a drilled hole', 308), [tr('goedkoop', 'cheap', 308), tr('niet precies', 'not precise', 308), tr('honderdsten te groot', 'hundredths too big', 308), tr('plek schuift een beetje', 'position shifts a little', 308), tr('dan nog een gereedschap', 'then another tool', 308)], p);
    }
    if (i === 4 && k === 0) {
      return cardSvg(tr('vier gaten in een plaat', 'four holes in a plate', 308), [tr('staal, doorgaand Ø8', 'steel, through Ø8', 308), tr('20 mm diep', '20 mm deep', 308), tr('bewerkingscentrum', 'machining centre', 308)], p);
    }
    if (i === 4 && k === 1) {
      return cardSvg(tr('per gat, HSS Ø8', 'per hole, HSS Ø8', 308), [tr('1: aanboren, paar seconden', '1: spot, a few seconds', 308), tr('2: 25 m/min, 995 omw/min', '2: 25 m/min, 995 rpm', 308), tr('f 0,15: 149 mm/min', 'f 0.15: 149 mm/min', 308), tr('zo’n 8 seconden', 'about 8 seconds', 308)], p);
    }
    if (i === 4 && k === 2) {
      return cardSvg(tr('hardmetaal', 'carbide', 308), [tr('100 m/min', '100 m/min', 308), tr('3.980 omw/min', '3,980 rpm', 308), tr('597 mm/min: 2 seconden', '597 mm/min: 2 seconds', 308), tr('4 × sneller, boor duurder', '4 × faster, dearer drill', 308)], p);
    }
    return '';
  }

  // the example holds the end of the blind-hole scene, lower and wider, so the card at the top right covers none of the block
  function render(i, u) {
    const [a, b] = SPAN[i];
    const old = OLDI[i];
    const keep = CAM[old];
    if (i === 3 || i === 4) {
      const lower = (c) => [c[0] + c[2] * 0.2, c[1] - c[2] * 0.12, c[2] * 1.4];
      CAM[old] = { ...keep, from: lower(keep.to), to: lower(keep.to) };
    }
    renderScene(old, i === 4 ? b : a + (b - a) * u);
    CAM[old] = keep;
    const { k, p } = beat(i, u);
    set(E.card, cardsOf(i, k, span(p, 0, 0.6)));
  }
  return { render };
})();
