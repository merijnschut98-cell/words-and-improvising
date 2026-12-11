// The own stage of the film "Loadflow in gewone woorden / A load flow in plain words" (lesson eng.gridplanning.loadflow): a
// pure function of (scene, u). It closes the function opened in the stage library of this folder. Five scenes: what a
// load flow computes, the rating, station and feeder, the voltage and the worst moments, the factory example. SID is the
// scene's picture in the library, MAP the library's beat per beat of the film (null: the same beats).
const SID = [0, 1, 2, 3, 4];
const MAP = [null, null, null, null, null];
return { render(si, u) { render(SID[si], si, u, MAP[si]); } };
})();
