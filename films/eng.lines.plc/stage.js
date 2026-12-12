// The own stage of the film "Hoe een machine denkt / How a machine thinks" (lesson eng.lines.plc): a pure function of
// (scene, u). It closes the function opened in the stage library of films/eng.lines.control. Three scenes: eyes, brain
// and hands; the scan cycle; step 3. SID is the scene's picture in the library (the old scene number minus one), MAP the
// library's beat per beat of the film, or the name of a note panel for a beat of its own.
const SID = [0, 1, 2];
const MAP = [[0, 1, 2, 3, 'analog'], [0, 1, 2, 'langs', 3], [0, 1, 'interlock', 2, 3]];
return { render(si, u) { render(SID[si], si, u, MAP[si]); } };
})();
