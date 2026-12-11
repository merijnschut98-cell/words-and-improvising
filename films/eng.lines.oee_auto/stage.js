// The own stage of the film "OEE op een geautomatiseerde lijn / OEE on an automated line" (lesson eng.lines.oee_auto):
// a pure function of (scene, u). It closes the function opened in the stage library of films/eng.lines.control. Five
// scenes: an opening, six machines and the line OEE, the hidden bottleneck, what to do about it, and series, measuring
// and the robot station.
// SID is the scene's picture in the library (the old scene number minus one), MAP the library's beat per beat of the
// film, or the name of a note panel for a beat of its own.
const SID = [5, 5, 6, 6, 6];
const MAP = [[0], [1, 2, 'micro', 3], [0, 'wait', 'count', 1, 1, 2], ['next', 2], ['series', 'measure', 'robot', 'ask']];
return { render(si, u) { render(SID[si], si, u, MAP[si]); } };
})();
