  // ------------------------------------------------------------ the film "Nabewerken: ruwheid, spanen en slanke assen" (lesson eng.machining.turnfinish)
  // Scenes: 1 the opening (a pass), 2 nose radius and roughness (the magnifier), 3 the chip breaker, 4 the slender shaft.
  // The room scenes they draw are in OLDI. The magnifier changes its radius while the radius is explained (beat 2) and
  // its feed when the feed that gives the target is named (beat 7 of the film, the last of the scene); this film has no cards.
  function render(i, u) {
    if (OLDI[i] === 4) {
      const fr = FR[i];
      MAG_AT = {
        r: [fr[1] + (fr[2] - fr[1]) * 0.3, fr[1] + (fr[2] - fr[1]) * 0.7, fr[2], fr[2] + 0.04],
        f: [fr[6], fr[6] + (1 - fr[6]) * 0.35],
      };
    }
    renderScene(OLDI[i], u);
    if (OLDI[i] === 0) set(E.vc, ''); // the opening is the pass of the room's first scene; its Vc arrow belongs to the lesson of level 2
    set(E.card, '');
  }
  return { render };
})();
