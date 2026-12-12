// The own stage of the film "Sensoren, interlock en controleren / Sensors, interlock and inspecting" (lesson
// eng.lines.pokayoke): a pure function of (scene, u). It closes the function opened in the stage library of
// films/eng.lines.errorproof. Three scenes: an opening, sensors and the PLC, the interlock and inspecting. SID is the
// scene's picture in the library, MAP the library's beat per beat of the film (a name: a note panel of its own).
const SID = [4, 3, 4];
const MAP = [[0], ['levels', 0, 1, 'camera', 2], [0, 1, 2, 'second', 3, 4, 'floor', 'ask']];
return { render(si, u) { render(SID[si], si, u, MAP[si]); } };
})();
