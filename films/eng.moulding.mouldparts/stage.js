// The own stage of the film "Delen van de matrijs / Parts of the mould" (lesson eng.moulding.mouldparts): a pure
// function of (scene, u). It closes the function opened in the stage library of films/eng.moulding.moulds. Four
// scenes: the opening, gates and cooling, releasing the part, a housing in two cavities.
function render(si, u) {
  const d = designed(si);
  const { k: kb, p } = introBeat(u, d);
  camW = introCamera(E.world, C.KEYS[si], d, u, W, H).w;
  const st = {};
  if (si === 0) st.open = span(p, 0.15, 0.7);
  if (si === 1) {
    if (kb === 0) { st.F = lerp(0, 0.38, span(p, 0.05, 0.85)); st.solid = 0; }
    if (kb === 1) st.tunnel = true;
    if (kb === 2) { st.open = span(p, 0.05, 0.35); st.ej = span(p, 0.4, 0.6); st.snap = st.open > 0.25; st.drop = span(p, 0.62, 0.95); st.runDrop = span(p, 0.7, 1); }
    if (kb === 3) st.water = true;
  }
  if (si === 2) {
    if (kb === 0) { st.open = span(p, 0.05, 0.35); st.ej = span(p, 0.45, 0.7); }
    if (kb === 1) { st.open = 1; st.ej = 1; st.drop = 1; st.draft = true; }
    if (kb === 2) st.undercut = true;
    if (kb === 3) { st.open = span(p, 0.05, 0.6); st.ej = span(p, 0.72, 0.92); }
    if (kb === 4) { st.open = 1; st.ej = 1; }
  }
  if (si === 3) {
    if (kb === 1) { st.hud = ['shC']; st.cp = p; }
    if (kb === 2) { st.hud = ['shC']; st.cp = 1; }
    if (kb === 3) { st.hot = true; st.solid = 0.6; }
  }
  paint(kb, p, st);
}
return { render(si, u) { render(si, warpU(si, u, designed(si))); } };
})();
