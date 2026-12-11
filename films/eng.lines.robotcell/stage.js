// The own stage of the film "De robotcel rond zijn cyclus / The robot cell round its cycle" (lesson
// eng.lines.robotcell): a pure function of (scene, u). It closes the function opened in the stage library of
// films/eng.lines.robots. Four scenes: an opening, the cycle and the feeding, loose parts and the gripper, the light
// curtain and the safety distance. SID is the scene's picture in the library, MAP the library's beat per beat of the
// film (a name: a list card of its own).
const SID = [0, 5, 7, 6];
const MAP = [null, ['seq', 0, 1, 2, 'feed', 3], [0, 'grip'], [0, 1, 2, 3, 4, 'zones']];
return { render(si, u) { render(SID[si], si, warpU(si, u, designed(si)), MAP[si]); } };
})();
