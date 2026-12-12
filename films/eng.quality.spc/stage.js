// The own stage of the film "Een regelkaart slaat alarm / A control chart raises the alarm" (lesson eng.quality.spc): it
// closes the function opened in the stage library of this folder. Four scenes, the old scenes 1 to 4 with the beats the lesson
// adds (who made the chart, what the limits sit on, control limits against spec limits, the trade-off of more rules, the
// sharp question at the board).
const MAP = [0, 1, 2, 3];
return { render(si, u) { renderOld(si, MAP[si], u); } };
})();
