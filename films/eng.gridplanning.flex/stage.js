// The own stage of the film "Flex: de piek van drie uur / Flex: the three-hour peak" (lesson eng.gridplanning.flex): a
// pure function of (scene, u). It closes the function opened in the stage library of this folder. Six scenes: the peak of
// three hours, congestion management, GOPACS and curtailment, the contracts, the cold store, the limits of flex. SID is
// the scene's picture in the library, MAP the library's beat per beat of the film (null: the same beats).
const SID = [0, 1, 2, 3, 4, 5];
const MAP = [null, null, null, null, null, null];
return { render(si, u) { render(SID[si], si, u, MAP[si]); } };
})();
