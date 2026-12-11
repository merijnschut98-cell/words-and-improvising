  // ------------------------------------------------------------ the film "Nabewerken: ruwheid, spanen en slanke assen" (lesson eng.machining.turnfinish)
  // Scenes: 1 the opening (a pass), 2 nose radius and roughness (the magnifier), 3 the chip breaker, 4 the slender shaft.
  // The room scenes they draw are in OLDI. The magnifier changes its radius while the radius is explained (beat 2) and
  // its feed when the feed is worked back (beat 7); this film has no cards.
  function render(i, u) {
    if (OLDI[i] === 4) {
      const fr = FR[i];
      MAG_AT = {
        r: [fr[1] + (fr[2] - fr[1]) * 0.3, fr[1] + (fr[2] - fr[1]) * 0.7, fr[2], fr[2] + 0.04],
        f: [fr[6], fr[6] + (fr[7] - fr[6]) * 0.5],
      };
    }
    renderScene(OLDI[i], u);
    set(E.card, '');
  }
  return { render };
})();
