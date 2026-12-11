// The own stage of the film "De matrijs als gereedschap / The mould as a tool" (lesson eng.moulding.tooling): a pure
// function of (scene, u). It closes the function opened in the stage library of films/eng.moulding.moulds. Five
// scenes: how a mould works, cold or hot runner, buying and servicing, faster changes, who pays and who keeps the log.
function render(si, u) {
  const d = designed(si);
  const { k: kb, p } = introBeat(u, d);
  camW = introCamera(E.world, C.KEYS[si], d, u, W, H).w;
  const st = {};
  if (si === 0) {
    st.F = 0; st.solid = 0;
    if (kb === 1) st.F = lerp(0, 0.14, span(p, 0.1, 0.8));
    if (kb === 2) st.F = lerp(0.14, 0.38, span(p, 0.05, 0.75));
    if (kb === 3) { st.F = lerp(0.38, 1, span(p, 0.02, 0.7)); st.solid = 0.5 * span(p, 0.5, 1); st.vent = true; }
    if (kb === 4) { st.F = 1; st.solid = 0.5 + 0.5 * span(p, 0, 0.2); st.open = span(p, 0.2, 0.55); st.ej = span(p, 0.62, 0.8); }
  }
  if (si === 1) {
    st.hud = ['chC'];
    if (kb === 0) { st.open = span(p, 0.1, 0.35); st.ej = span(p, 0.4, 0.55); st.drop = span(p, 0.6, 0.95); st.chK = 0; }
    if (kb >= 1) { st.hot = true; st.F = kb === 1 ? span(p, 0.2, 0.8) : 1; st.solid = kb === 1 ? 0 : 0.6; st.chK = kb === 1 ? 1 : 2; }
  }
  if (si === 2) {
    if (kb === 0) { st.hud = ['tlC']; st.F = span(p, 0.55, 0.85); st.solid = 0; }
    if (kb === 1 || kb === 2) {
      st.hud = kb === 1 ? ['cntC'] : ['cntC', 'pmC'];
      const cyc = kb === 1 ? (p * 2.5) % 1 : 0.9;
      st.open = kb === 1 ? span(cyc, 0.55, 0.7) - span(cyc, 0.85, 0.98) : 0;
      st.count = kb === 1 ? 49820 + Math.floor(p * 2.5) * 2 : 50000;
    }
  }
  if (si === 3) {
    if (kb === 0) st.open = span(p, 0.1, 0.8);
    if (kb === 1) { st.hud = ['smC']; st.smK = 3; }
    if (kb === 2) { st.hud = ['smC']; st.smK = 4; }
    if (kb >= 3) { st.hud = ['smC']; st.smK = 5; }
  }
  if (si === 4) st.hud = ['owC'];
  paint(kb, p, st);
}
return { render(si, u) { render(si, warpU(si, u, designed(si))); } };
})();
