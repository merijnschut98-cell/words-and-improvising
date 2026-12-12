// The own stage of the film "Lijntypes, buffers en inspectie / Line types, buffers and inspection" (lesson
// eng.lines.layout): a pure function of (scene, u). It closes the function opened in the stage library of
// films/eng.lines.design. Four scenes: a line, paced unpaced or cell, hard-linked and buffers, where to inspect.
function render(si, u) {
  // the inspection scene tags the stations by role: the risky step, the check after it, the dear step, the end test
  const INS = [
    tx(['risico', 'controle', '', ''], ['risk', 'check', '', '']),
    tx(['', 'controle', 'dure stap', ''], ['', 'check', 'dear step', '']),
    tx(['', 'controle', 'bottleneck', ''], ['', 'check', 'bottleneck', '']),
    tx(['', '', '', 'eindtest'], ['', '', '', 'end test']),
  ];
  const names = si === 2 ? NAMES.num : si === 3 ? (kb) => INS[kb] : null;
  const hudFor = si === 1 ? (kb) => (kb === 2 ? ['cellC'] : []) : () => [];
  const d = designed(si);
  const kb0 = introBeat(u, d).k;
  const hud = hudFor(kb0);
  const { kb, p, list } = frame(si, u, names, hud);
  cards(hud, kb, p, list);
}
return { render(si, u) { render(si, warpU(si, u, designed(si))); } };
})();
