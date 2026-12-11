  // ------------------------------------------------------------ the film "Het draaifreescentrum" (lesson eng.machining.turncell)
  // Scenes: 1 the opening (a pass), 2 the turn-mill centre in motion (room scene 8), 3 when it wins: the final picture of
  // the machine under cards (room scene 8 held at its end). The cards of scene 3 are this film's own.
  function cardsOf(i, k, p) {
    if (i === 1 && k === 3) {
      return cardSvg(tr('tegenspil', 'sub-spindle', 308), [tr('neemt het werkstuk over', 'takes the part over', 308), tr('achterkant ook af', 'back finished too', 308), tr('niemand draait het om', 'no one turns it over', 308)], p);
    }
    if (i === 2 && k === 0) {
      return cardSvg(tr('onbemand draaien lukt als', 'unmanned running needs', 308), [tr('spanen breken kort', 'chips break short', 308), tr('standtijd bewaakt', 'tool life watched', 308), tr('maat stabiel of gemeten', 'size stable or measured', 308)], p);
    }
    if (i === 2 && k === 1) {
      return cardSvg(tr('hij wint bij', 'it wins when', 308), [tr('afkeur op de positie', 'position scrap', 308), tr('doorlooptijd telt', 'lead time counts', 308), tr('onbemande uren', 'unmanned hours', 308)], p);
    }
    if (i === 2 && k === 2) {
      return cardSvg(tr('goede vragen', 'good questions', 308), [tr('uren per week onbemand?', 'unmanned hours a week?', 308), tr('wat kost de 2e opspanning?', 'cost of the 2nd set-up?', 308), tr('capaciteit voor omstellen?', 'capacity to changeovers?', 308)], p);
    }
    if (i === 2 && k === 3) {
      return cardSvg(tr('twee machines per stuk', 'two machines per part', 308), [tr('draaibank 4,0 min à €70', 'lathe 4.0 min at €70', 308), tr('freesmachine 3,0 min à €80', 'mill 3.0 min at €80', 308), tr('samen €8,67', 'together €8.67', 308)], p);
    }
    if (i === 2 && k === 4) {
      return cardSvg(tr('draaifreescentrum', 'turn-mill centre', 308), [tr('6,0 min à €120', '6.0 min at €120', 308), tr('€12,00 per stuk', '€12.00 per part', 308), tr('duurder', 'more expensive', 308)], p);
    }
    if (i === 2 && k === 5) {
      return cardSvg(tr('gelijk bij', 'break-even at', 308), [tr('€86,70 per uur', '€86.70 an hour', 308), tr('bemand €120: verliest', 'manned €120: loses', 308), tr('onbemand: kan winnen', 'unmanned: can win', 308)], p);
    }
    if (i === 2 && k === 6) {
      return cardSvg(tr('hij wint als', 'it wins when', 308), [tr('veel uren onbemand', 'many unmanned hours', 308), tr('2e opspanning geld kost', '2nd set-up costs money', 308), tr('reken die mee', 'count those in', 308)], p);
    }
    return '';
  }

  function render(i, u) {
    renderScene(OLDI[i], i === 2 ? 0.995 : u);
    const { k, p } = beat(i, u);
    set(E.card, cardsOf(i, k, span(p, 0, 0.6)));
  }
  return { render };
})();
