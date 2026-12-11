// The own stage of the film "Buffers: blocked en starved / Buffers: blocked and starved" (lesson eng.lines.buffers):
// a pure function of (scene, u). It closes the function opened in the stage library of films/eng.lines.design. Three
// scenes: the line of the example, blocked and starved with the size of a buffer, filling up again.
function render(si, u) {
  const kb0 = introBeat(u, designed(si)).k;
  // the refill card runs over the first 15 minutes (beat 3) and then on to 40 (beat 4); the WIP counter closes
  const hud = si === 2 && (kb0 === 2 || kb0 === 3) ? ['levelC'] : si === 2 && kb0 === 5 ? ['wipC'] : [];
  const { kb, p, list } = frame(si, u, NAMES.abc, hud);
  cards(hud, si === 2 ? kb - 2 : kb, p, list);
}
return { render(si, u) { render(si, warpU(si, u, designed(si))); } };
})();
