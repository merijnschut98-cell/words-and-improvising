// The own stage of the film "Robottypes, payload en de echte cyclus / Robot types, payload and the real cycle" (lesson
// eng.lines.robots): a pure function of (scene, u). It closes the function opened in the stage library of this folder.
// Five scenes: an opening, robot types, payload, the real cycle against the datasheet, guarding. SID is the scene's
// picture in the library, MAP the library's beat per beat of the film (a name: a list card of its own).
const SID = [0, 4, 3, -1, 4];
const MAP = [null, [0, 'jobs', 1, 'delta', 2], null, ['real0', 'real1', 'real1'], [3, 'guard']];
return { render(si, u) { render(SID[si], si, warpU(si, u, designed(si)), MAP[si]); } };
})();
