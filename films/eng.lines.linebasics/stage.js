// The own stage of the film "Een lijn lezen / Reading a line" (lesson eng.lines.linebasics): a pure function of
// (scene, u). It closes the function opened in the stage library of films/eng.lines.design. Three scenes: along the
// line, person or machine, time every station.
function render(si, u) {
  const hud = si === 2 ? ['cycC'] : [];
  const { kb, p, list } = frame(si, u, NAMES.l1, hud);
  cards(hud, kb, p, list);
}
return { render(si, u) { render(si, warpU(si, u, designed(si))); } };
})();
