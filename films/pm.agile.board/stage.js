// The stage of the film "Kanban: het werk zichtbaar maken / Kanban: making the work visible" (lesson pm.agile.board): the cards of its scenes, appended to the stage library
// stage-lib.js of this family (which opens the function and holds the helpers and the kanban board). A pure function
// of (scene, u). The panel carries one card per scene (Toyota's card and bin, the board and the work item, the machine builder); the board in the room moves its cards per beat.
  // s1: Toyota's card and bin, pull, knowledge work; the Kanban Guide's definition
  function s1(b, p) {
    const o = { head: ['Kanban', DIA] };
    const A = page(b, p, 0, 3);
    let bin = rect(X0 + 4, 110, 112, 44, 'pm-card', 4);
    for (let i = 0; i < 5; i++) bin += `<circle class="pm-ring" cx="${X0 + 18 + i * 21}" cy="132" r="8"/>`;
    bin += rect(X0 + 70, 84, 34, 44, 'pm-hot', 3) + path(`M${X0 + 76} 98h22M${X0 + 76} 108h22M${X0 + 76} 118h14`, 'pm-line');
    o.toyota = op(A, txt(X0, 72, tr('Toyota · Taiichi Ohno', 'Toyota · Taiichi Ohno'), 'pm-big') + bin
      + lines(118, [[tr('kaart bij', 'a card with'), 'pm-txt'], [tr('een bak', 'a bin'), 'pm-txt']], X0 + 132));
    if (b >= 1) o.pull = op(A * at(b, p, 1), lines(196, [[tr('bak leeg → kaart terug', 'bin empty → card back')], [tr('= maak bij', '= make more')], [tr('verbruik trekt: pull', 'use pulls: pull'), 'pm-on'], [tr('geen overproductie', 'no overproduction'), 'pm-mute']]));
    if (b >= 2) o.anderson = op(A * at(b, p, 2), lines(306, [[tr('kenniswerk: stroom', 'knowledge work: flow'), 'pm-big'], [tr('zichtbaar en sturen', 'visible, and steered')], [tr('Anderson: vanaf 2004,', 'Anderson: from 2004,'), 'pm-mute']]));
    if (b >= 2) o.anderson += op(A * at(b, p, 2), txt(X0, 384, tr('boek 2010', 'book 2010'), 'pm-mute'));
    const B = page(b, p, 3, -1);
    if (b >= 3) o.guide = op(B, box(54, 'Kanban Guide 2020', [tr('strategie: de stroom', 'a strategy: optimise'), tr('van waarde door een', 'the flow of value'), tr('proces optimaliseren', 'through a process'), [tr('visueel, met pull', 'visual, pull-based'), 'pm-on']], true));
    return o;
  }

  // s2: the board and the work item; start where you are; the Definition of
  // Workflow; blocked cards and the andon
  // Workflow; blocked cards and the andon
  function s2(b, p) {
    const o = { head: [tr('kanbanbord', 'Kanban board'), DIA] };
    const A = page(b, p, 0, 2);
    o.cols = op(A, lines(80, [[tr('een kolom per stap:', 'a column per step:'), b === 0 ? 'pm-on' : 'pm-big'], [tr('te doen · analyse', 'to do · analysis')], [tr('bouwen · testen', 'build · test')], [tr('klaar', 'done')]]));
    if (b >= 1) o.item = op(A * at(b, p, 1), box(196, tr('werkitem = kaart', 'work item = card'), [tr('een wens, een storing', 'a request, a fault'), tr('schuift naar rechts →', 'moves to the right →')], b === 1));
    const B = page(b, p, 2, 4);
    if (b >= 2) o.start = op(B, box(54, tr('begin waar je bent', 'start where you are'), [tr('teken het werk zoals', 'draw the work as it'), tr('het echt loopt', 'really flows'), [tr('niet zoals op papier', 'not as on paper'), 'pm-mute'], [tr('geen vaste rollen of', 'no fixed roles or'), 'pm-mute'], [tr('sprints; ook naast Scrum', 'sprints; fine with Scrum'), 'pm-mute']], b === 2));
    if (b >= 3) o.dow = op(B * at(b, p, 3), lines(258, [['Definition of Workflow', b === 3 ? 'pm-on' : 'pm-big'], [tr('wat is een werkitem?', 'what is a work item?')], [tr('begin en klaar, stappen', 'start, done, steps')], [tr('WIP-grens, regels', 'WIP limits, rules')], [tr('hoe lang meestal?', 'how long, usually?')]]));
    const Cp = page(b, p, 4, -1);
    if (b >= 4) o.blk = op(Cp, box(54, tr('geblokkeerd', 'blocked'), [tr('wacht op leverancier,', 'waits on a supplier,'), tr('besluit, testomgeving', 'decision, test system'), [tr('rode sticker', 'red sticker'), 'pm-on'], tr('goudmijn: waar het', 'gold mine: where the'), tr('systeem hapert', 'system stutters')], b === 4) + sticker(X1 - 12, 76));
    if (b >= 5) o.andon = op(Cp * at(b, p, 5), box(240, tr('Lean-blik', 'Lean view'), [tr('visueel managementbord', 'visual management board'), tr('geblokkeerd = andon:', 'blocked = andon:'), [tr('de lijn staat stil', 'the line has stopped'), 'pm-on']], b === 5));
    return o;
  }

  // s3: the honest difference and the mistake; then the machine builder
  // s3: the honest difference and the mistake; then the machine builder
  function s3(b, p) {
    const o = { head: [tr('machinebouwer', 'machine builder'), b >= 2 ? EX : DIA] };
    const A = page(b, p, 0, 2);
    o.diff = op(A, box(54, tr('anders dan Toyota', 'unlike Toyota'), [tr('daar: standaarddeel', 'there: a standard part'), tr('hier: elk item anders', 'here: every item differs'), [tr('kaart = werk,', 'card = work,'), 'pm-on'], [tr('geen voorraad', 'not stock'), 'pm-on']], b === 0));
    if (b >= 1) o.mistake = op(A * at(b, p, 1), box(216, tr('fout: geen grens', 'mistake: no limit'), [tr('takenlijst aan de muur,', 'a to-do list on a wall,'), tr('nog geen pullsysteem', 'not yet a pull system'), [tr('begonnen? klaar?', 'started? done?'), 'pm-on']], b === 1) + cross(X1 - 14, 240));
    const B = page(b, p, 2, 5);
    if (b >= 2) o.mb = op(B, lines(72, [[tr('whiteboard, 40 losse', 'whiteboard, 40 loose'), b === 2 ? 'pm-on' : 'pm-big'], [tr('post-its: wat loopt er?', 'notes: what’s running?')]]));
    if (b >= 3) o.cols5 = op(B * at(b, p, 3), lines(140, [[tr('aangevraagd', 'requested')], [tr('ontwerp', 'design')], [tr('controle (2e engineer)', 'check (2nd engineer)')], [tr('wacht op klant', 'waiting for customer')], [tr('vrijgegeven', 'released')]]));
    if (b >= 4) o.count = op(B * at(b, p, 4), lines(282, [[tr('ontwerp 12 · wacht 9', 'design 12 · waiting 9'), 'pm-big'], [tr('6 al > 3 weken', '6 for > 3 weeks'), 'pm-on'], [tr('19 in andere kolommen,', '19 in other columns,'), 'pm-mute'], [tr('verdeling: voorbeeld', 'split: illustrative'), 'pm-mute']]));
    const Cp = page(b, p, 5, -1);
    if (b >= 5) {
      o.blk4 = op(Cp, box(54, tr('4 geblokkeerd', '4 blocked'), [tr('klantspecificatie mist', 'no customer spec')], true) + sticker(X1 - 12, 76)
        + box(166, tr('afspraak', 'agreement'), [tr('begonnen: engineer', 'started: an engineer'), tr('pakt de kaart', 'takes the card'), tr('klaar: de tekening', 'done: the drawing'), tr('is vrijgegeven', 'is released')]));
    }
    return o;
  }

  // s4: WIP and the WIP limit; context switching, and work lying idle
  const CARDS = [s1, s2, s3];

  function render(si, u) {
    camera(si, u);
    const { b, p } = beatOf(si, u);
    const o = CARDS[si](b, p);
    set(E.pHead, txt(X0, 38, o.head[0], 'pm-big') + txt(X1, 38, o.head[1], 'pm-mute', 'end'));
    for (const c of C.CUES) set(E[`p_${c}`], o[c] || '');
    set(E.bCards, board(si, b, p));
    set(E.bLim, limits(si, b, p));
    set(E.cMarks, weeks(si, b, p));
    helper(si, b, p);
  }

  return { render };
})();
