// The own stage of the film "Netcongestie in gewone woorden / Grid congestion in plain words" (lesson
// eng.gridbasics.congestion): a pure function of (scene, u). It closes the function opened in the stage library of this
// folder. Six scenes: a full grid, the waiting list, building takes years, only 180 hours, paid to shift and who goes
// first. SID is the scene's picture in the library (the old scene number minus one), MAP the library's beat per beat of
// the film (null: the same beats).
const SID = [0, 1, 2, 3, 4, 5];
const MAP = [null, null, null, null, null, null];
return { render(si, u) { render(SID[si], si, u, MAP[si]); } };
})();
