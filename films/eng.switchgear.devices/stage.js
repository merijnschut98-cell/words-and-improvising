// The own stage of the film "Wat kan deze schakelaar? / What can this switch do?" (lesson eng.switchgear.devices): a pure
// function of (scene, u). It closes the function opened in the stage library of this folder. Six scenes: an opening on the
// station, the circuit breaker, the fault level, the load-break switch and the fuse, isolating and earthing, and the table of
// what each switch can do. SID is the scene's picture in the library (the old scene number minus one), MAP the library's beat
// per beat of the film (null: the same beats).
const SID = [0, 1, 2, 3, 4, 7];
const MAP = [null, null, null, null, null, null];
return { render(si, u) { render(SID[si], si, u, MAP[si]); } };
})();
