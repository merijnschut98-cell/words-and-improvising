// The own stage of the film "Van kortsluiting tot uitschakeling / From short circuit to trip" (lesson
// eng.switchgear.protection): a pure function of (scene, u). It closes the function opened in the stage library of this
// folder. Seven scenes: the fault on the feeder, measuring, the relay, overcurrent in two stages, the worked example,
// the earth fault and who owns the settings. SID is the scene's picture in the library (the old scene number minus one),
// MAP the library's beat per beat of the film (null: the same beats).
const SID = [0, 1, 2, 3, 4, 5, 6];
const MAP = [null, null, null, null, null, null, null];
return { render(si, u) { render(SID[si], si, u, MAP[si]); } };
})();
