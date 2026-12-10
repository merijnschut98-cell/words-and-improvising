// The stage of the field film "Een project van begin tot eind / A project from
// start to finish": a pure function of (scene, u). Inlined into the page after the
// anatomy kit and a preamble from build.mjs that defines CAM, W, H and MAPZ (the
// centres of the seven stations on the shared map). The story is drawn in hall B
// at the left, as in the pilot: the floor and outline of line 3, line 4 that
// stays, the power cabinet and its cable, the switchboard on the wall and a cast
// that changes per station (the sponsor, the outside installer, the buyer, the
// operators, the team lead). The panel at the right draws the road and each
// station as a schema, labelled "voorbeeld" (the line's move) or "schema" (the
// road). Every part a sentence lights is a static data-cue group (build.mjs); this
// script only fills the panel and shows or hides the room's moving parts.
// The closing scene (the shared Projects map with the seven stations lit: the
// whole road, then the zoom from station to station, and back out) is ONE
// function, closing; the map itself is the kit's mapScene.
// Every label is a tr('nl', 'en') pair, with the width of its box as a third
// argument where it is narrower than the panel (the kit checks that they fit).
// Station titles come from the page data (the index's module titles): the kit
// checks they wrap into two lines of a row of the road (STATION_UNITS, ROW here),
// and the road wraps them with the kit's own wrapUnits, so drawing and check
// agree. The road and the strip follow the number of stations (a field of two
// modules draws two).
/* global CAM, W, H, MAPZ, ROW, HEAD, CW, wrapUnits, span, beatStarts */
const STAGE = (() => {
  const svg = document.querySelector('.fp-stage svg');
  const E = {};
  svg.querySelectorAll('[data-k]').forEach((el) => { E[el.getAttribute('data-k')] = el; });
  const D = JSON.parse(document.getElementById('film-data').textContent);
  const NL = document.documentElement.getAttribute('lang') !== 'en';
  const tr = (nl, en) => (NL ? nl : en);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const f1 = (v) => (Math.round(v * 10) / 10).toString();
  const set = (e, html) => { if (e && e.__h !== html) { e.innerHTML = html; e.__h = html; } };
  const move = (e, t) => { if (e && e.__t !== t) { e.setAttribute('transform', t); e.__t = t; } };
  const show = (e, a) => {
    if (!e) return;
    const v = a <= 0.01 ? 0 : a >= 0.999 ? 1 : Math.round(a * 100) / 100;
    if (e.__a === v) return;
    e.__a = v;
    e.style.display = v === 0 ? 'none' : '';
    e.style.opacity = v === 1 ? '' : String(v);
  };
  const txt = (x, y, t, size = 22, anchor = 'start', cls = 'pm-txt') => `<text class="${cls}" x="${f1(x)}" y="${f1(y)}" font-size="${size}" text-anchor="${anchor}">${t}</text>`;
  const rect = (x, y, w, h, cls, r = 6) => `<rect class="${cls}" x="${f1(x)}" y="${f1(y)}" width="${f1(Math.max(0, w))}" height="${f1(Math.max(0, h))}" rx="${r}"/>`;
  const op = (a, body) => (a <= 0.01 ? '' : a >= 0.999 ? body : `<g style="opacity:${a.toFixed(2)}">${body}</g>`);
  const arrow = (x0, y0, x1, y1) => {
    const up = y1 < y0 ? -1 : 1;
    const horiz = Math.abs(y1 - y0) < 1;
    const head = horiz ? `M${f1(x1 - 6)} ${f1(y1 - 4)}L${f1(x1)} ${f1(y1)}L${f1(x1 - 6)} ${f1(y1 + 4)}` : `M${f1(x1 - 4)} ${f1(y1 - 6 * up)}L${f1(x1)} ${f1(y1)}L${f1(x1 + 4)} ${f1(y1 - 6 * up)}`;
    return `<path class="pm-arrow" d="M${f1(x0)} ${f1(y0)}L${f1(x1)} ${f1(y1)}${head}"/>`;
  };
  const TITLES = D.stations.map((s) => tr(s.title.nl, s.title.en));

  function beatOf(si, u) {
    const sc = D.scenes[si];
    const fr = beatStarts(sc, 'nl').map((x) => x / sc.dur);
    let b = 0;
    for (let i = 0; i < fr.length; i++) if (u >= fr[i] - 1e-9) b = i;
    const a0 = fr[b];
    const a1 = b + 1 < fr.length ? fr[b + 1] : 1;
    return { b, p: clamp((u - a0) / Math.max(1e-6, a1 - a0), 0, 1) };
  }
  // the camera: CAM[si] = { from: [ox, oy, s], to: [ox, oy, s] }, the point (ox, oy) of the hall brought to the
  // middle of the hall's half of the stage (160, 200), at scale s
  function camera(si, u) {
    const c = CAM[si];
    const kk = span(u, 0, 1);
    const s = lerp(c.from[2], c.to[2], kk);
    move(E.world, `translate(${f1(160 - s * lerp(c.from[0], c.to[0], kk))} ${f1(200 - s * lerp(c.from[1], c.to[1], kk))}) scale(${s.toFixed(4)})`);
  }

  // ---- the cast of hall B: who stands there when. [scene, first beat]: present from that beat to the scene's end
  const FROM = { sponsor: [[1, 1], [2, 0], [4, 2], [6, 2], [8, 1], [9, 1]], installer: [[5, 2]], buyer: [[6, 1]], crew: [[3, 2], [7, 1], [8, 2], [9, 1]], lead: [[3, 0], [4, 1], [7, 2], [8, 0], [9, 1]] };
  function cast(si, b, p) {
    for (const who of Object.keys(FROM)) {
      let a = 0;
      for (const [sc, from] of FROM[who]) if (sc === si && b >= from) a = b === from ? span(p, 0, 0.35) : 1;
      show(E[`pp-${who}`], a);
    }
  }
  // the things that change: the cable is connected once the plan is done; line 3 stands in its outline and the
  // switchboard hangs on the wall from Land on (the move happens in the shutdown, while the project runs)
  function things(si) {
    const moved = si >= 7 ? 1 : 0;
    show(E.line3S, moved);
    show(E.swS, moved);
    show(E.swG, 1 - moved);
    const wired = si >= 6 ? 1 : 0;
    show(E.cabOn, wired);
    show(E.cabOff, 1 - wired);
  }

  // ---- the road. s1: one row per station, each a numbered stop on a dashed road with the station's title
  // (wrapped into at most two lines of ROW units). s2 on: a strip of numbered squares under the heading, the
  // scene's own station filled.
  const N = TITLES.length;
  const TOOLBOX = N - 1; // the last module of the field is the toolbox for all phases, drawn off the road
  // rows of variable height: one line of title 34 units, two lines 46 (the road holds nine rows in the panel)
  const rowH = TITLES.map((t) => (wrapUnits(t, ROW, CW).length > 1 ? 46 : 34));
  const rowTop = rowH.map((h, i) => 46 + rowH.slice(0, i).reduce((x, y) => x + y, 0) + (i === TOOLBOX ? 6 : 0));
  function roadRows(a4) {
    const rows = TITLES.map((t, i) => {
      const y = rowTop[i];
      const lines = wrapUnits(t, ROW, CW);
      const two = lines.length > 1;
      const cy = y + (two ? 22 : 17);
      const label = lines.map((ln, j) => txt(380, y + (two ? 14 + j * 24 : 25), ln, 22, 'start', 'pm-big')).join('');
      const mark = i === TOOLBOX
        ? rect(338, cy - 14, 28, 28, 'pm-out', 4) + txt(352, cy + 8, '+', 22, 'middle', 'pm-big')
        : `<circle class="pm-dot" cx="352" cy="${cy}" r="14"/>` + txt(352, cy + 8, String(i + 1), 22, 'middle', 'pm-on');
      return op(a4[i], mark + label);
    });
    const line = `<path class="pm-road" d="M352 ${rowTop[0] + 31}V${rowTop[TOOLBOX - 1] + 3}"/>`;
    return { rows, line: op(a4[0], line) };
  }
  function strip(cur) {
    return TITLES.map((t, i) => rect(334 + i * 24, 72, 22, 22, i === cur ? 'pm-crit' : i === TOOLBOX ? 'pm-out' : 'pm-tile', 4) + txt(334 + i * 24 + 11, 90, i === TOOLBOX ? '+' : String(i + 1), 22, 'middle', i === cur ? 'pm-on' : 'pm-mute'));
  }
  // the dashed card at the foot of each station: what goes wrong without it
  function without(text, a) {
    const cross = '<path class="pm-cross" d="M346 346l16 16M362 346l-16 16"/>';
    return op(a, rect(334, 334, 284, 40, 'pm-out', 6) + cross + txt(374, 362, text, 22, 'start', 'pm-txt'));
  }

  // ---- s1: the goal (as the pilot's first card)
  function goalCard(a, stopOn) {
    let s = rect(334, 56, 284, 92, 'pm-card', 8);
    s += txt(346, 86, tr('Lijn 3 naar hal B', 'Line 3 to hall B', 272), 22, 'start', 'pm-big');
    s += txt(346, 122, tr('weer draaien na de stop', 'running after the stop', 272), 22, 'start', 'pm-txt');
    let cells = '';
    for (let i = 0; i < 12; i++) cells += rect(334 + i * 23.7, 162, 22, 26, i >= 9 ? (stopOn ? 'pm-crit' : 'pm-badge') : 'pm-tile', 3);
    s += cells + txt(618, 206, tr('zomerstop', 'summer shutdown'), 22, 'end', 'pm-mute');
    return op(a, s);
  }

  // ---- s2: approach and tools. The predictive approach with the sponsor's mandate (beat 1), then the two tools as two rows:
  // a task board (columns of cards) and an ERP (a table of hours and money).
  const toolRow = (y, icon, label) => rect(334, y, 284, 48, 'pm-card', 8) + icon + txt(398, y + 33, label, 22, 'start', 'pm-big');
  function approach(b, p) {
    const method = rect(334, 98, 284, 100, 'pm-card', 8) + txt(346, 128, tr('Voorspellend', 'Predictive', 260), 22, 'start', 'pm-big')
      + txt(346, 156, tr('plannen, dan uitvoeren', 'plan, then run', 260), 22, 'start', 'pm-txt')
      + txt(346, 184, tr('Mandaat: de sponsor', 'Mandate: the sponsor', 260), 22, 'start', 'pm-mute');
    const cols = rect(346, 220, 12, 28, 'pm-tile', 2) + rect(361, 220, 12, 20, 'pm-tile', 2) + rect(376, 220, 12, 24, 'pm-tile', 2) + rect(346, 224, 12, 8, 'pm-crit', 2);
    const grid = rect(346, 276, 40, 28, 'pm-range', 3) + `<path class="pm-link" d="M346 285H386M346 295H386M360 276V304"/>`;
    return {
      methodB: op(b >= 1 ? (b === 1 ? span(p, 0, 0.4) : 1) : 0, method),
      tboardB: op(b >= 2 ? (b === 2 ? span(p, 0, 0.4) : 1) : 0, toolRow(210, cols, tr('Takenbord', 'Task board', 210))),
      erpB: op(b >= 2 ? (b === 2 ? span(p, 0.15, 0.55) : 1) : 0, toolRow(266, grid, tr('ERP', 'ERP', 210))),
      withoutB: without(tr('geen route', 'no route', 240), b >= 3 ? span(p, 0, 0.4) : 0),
    };
  }

  // ---- s5: formats and meetings. A format has a purpose, who takes part, a duration and an output (four tiles), then
  // the two tools as two rows: the pre-read (a sheet) and the brown paper (a long sheet of notes).
  function formats(b, p) {
    const T = [tr('Doel', 'Purpose', 128), tr('Wie', 'Who', 128), tr('Duur', 'Duration', 128), tr('Opbrengst', 'Output', 128)];
    let tiles = '';
    T.forEach((l, i) => { tiles += op(b === 1 ? span(p, 0.1 + i * 0.12, 0.4 + i * 0.12) : 1, rect(334 + (i % 2) * 148, 98 + Math.floor(i / 2) * 48, 136, 40, 'pm-card', 6) + txt(342 + (i % 2) * 148, 126 + Math.floor(i / 2) * 48, l, 22, 'start', 'pm-big')); });
    const sheet = rect(348, 218, 24, 32, 'pm-range', 3) + `<path class="pm-link" d="M353 227H367M353 234H367M353 241H362"/>`;
    const brown = rect(342, 276, 44, 28, 'pm-brown', 3) + rect(347, 281, 10, 8, 'pm-note', 1) + rect(361, 288, 10, 8, 'pm-note', 1) + rect(371, 281, 10, 8, 'pm-note', 1);
    return {
      fmtB: op(b >= 1 ? 1 : 0, tiles),
      tpreB: op(b >= 2 ? (b === 2 ? span(p, 0, 0.4) : 1) : 0, toolRow(210, sheet, tr('Voorleesstuk', 'Pre-read', 210))),
      tpaperB: op(b >= 2 ? (b === 2 ? span(p, 0.15, 0.55) : 1) : 0, toolRow(266, brown, tr('Brown paper', 'Brown paper', 210))),
      withoutB: without(tr('geen uitkomst', 'no output', 240), b >= 3 ? span(p, 0, 0.4) : 0),
    };
  }

  // ---- s4: measure. A connection request at a grid operator: 9 days of lead time, 3.6 of them waiting for design; the
  // tools are a swimlane map (lanes and hand-offs) and a baseline (a line, measured the way it is measured again).
  function measure(b, p) {
    const bar = rect(346, 138, 156, 24, 'pm-bar', 4) + rect(502, 138, 104, 24, 'pm-crit', 4);
    const lead = rect(334, 98, 284, 112, 'pm-card', 8) + txt(346, 128, tr('Doorlooptijd: 9 dagen', 'Lead time: 9 days', 262), 22, 'start', 'pm-big') + bar
      + txt(346, 192, tr('3,6 dagen wachten', '3.6 days waiting', 262), 22, 'start', 'pm-txt');
    const lanes = (y) => `<path class="pm-link" d="M346 ${y + 8}H386M346 ${y + 18}H386M346 ${y + 28}H386"/>` + rect(350, y + 2, 10, 8, 'pm-crit', 2) + rect(372, y + 12, 10, 8, 'pm-crit', 2) + rect(358, y + 22, 10, 8, 'pm-crit', 2);
    const line = (y) => `<path class="pm-link" d="M346 ${y + 6}V${y + 38}H388"/><path class="pm-arrow" d="M346 ${y + 24}H388"/>`;
    return {
      leadB: op(b >= 1 ? (b === 1 ? span(p, 0, 0.45) : 1) : 0, lead),
      tswimB: op(b >= 2 ? (b === 2 ? span(p, 0, 0.4) : 1) : 0, toolRow(220, lanes(224), tr('Swimlane-kaart', 'Swimlane map', 210))),
      tbaseB: op(b >= 2 ? (b === 2 ? span(p, 0.15, 0.55) : 1) : 0, toolRow(276, line(274), tr('Nulmeting', 'Baseline', 210))),
      withoutB: without(tr('geen startlijn', 'no starting line', 240), b >= 3 ? span(p, 0, 0.4) : 0),
    };
  }

  // ---- s5: analyse. The 3.6 days of waiting split into two causes (2.5 days of Monday rule, 1.1 days of queue); the tools
  // are a fishbone diagram and a Pareto chart.
  function analyse(b, p) {
    const bar = rect(346, 136, 180, 24, 'pm-crit', 4) + rect(526, 136, 80, 24, 'pm-range', 4);
    const split = rect(334, 98, 284, 128, 'pm-card', 8) + txt(346, 126, tr('Wachten: 3,6 dagen', 'Waiting: 3.6 days', 262), 22, 'start', 'pm-big') + bar
      + txt(346, 188, tr('2,5 dagen op maandag', '2.5 days Monday rule', 262), 22, 'start', 'pm-txt') + txt(346, 214, tr('1,1 dagen wachtrij', '1.1 days queue', 262), 22, 'start', 'pm-mute');
    const fish = (y) => `<path class="pm-link" d="M346 ${y + 24}H388M372 ${y + 24}L362 ${y + 12}M372 ${y + 24}L362 ${y + 36}M384 ${y + 24}L378 ${y + 14}M384 ${y + 24}L378 ${y + 34}"/>`;
    const par = (y) => rect(346, y + 6, 8, 28, 'pm-crit', 1) + rect(358, y + 16, 8, 18, 'pm-bar', 1) + rect(370, y + 24, 8, 10, 'pm-bar', 1) + rect(382, y + 29, 8, 5, 'pm-bar', 1);
    return {
      splitB: op(b >= 1 ? (b === 1 ? span(p, 0, 0.45) : 1) : 0, split),
      tfishB: op(b >= 2 ? (b === 2 ? span(p, 0, 0.4) : 1) : 0, toolRow(234, fish(234), tr('Visgraatdiagram', 'Fishbone diagram', 210))),
      tparetoB: op(b >= 2 ? (b === 2 ? span(p, 0.15, 0.55) : 1) : 0, toolRow(286, par(286), tr('Paretodiagram', 'Pareto chart', 210))),
      withoutB: without(tr('verkeerd gerepareerd', 'the wrong fix', 240), b >= 3 ? span(p, 0, 0.4) : 0),
    };
  }

  // ---- s3: intake. The request, the two questions behind it, the goal with its sponsor.
  function intake(b, p) {
    const ask = rect(334, 98, 284, 40, 'pm-card', 6) + txt(346, 125, tr('Vraag: verhuis lijn 3', 'Ask: move line 3', 270), 22, 'start', 'pm-txt')
      + arrow(400, 142, 400, 156) + arrow(552, 142, 552, 156)
      + rect(334, 158, 138, 38, 'pm-badge', 6) + txt(403, 184, tr('Waarom?', 'Why?', 126), 22, 'middle', 'pm-txt')
      + rect(480, 158, 138, 38, 'pm-badge', 6) + txt(549, 184, tr('Wanneer?', 'When?', 126), 22, 'middle', 'pm-txt');
    const goal = arrow(476, 200, 476, 216) + rect(334, 218, 284, 96, 'pm-crit', 8)
      + txt(346, 246, tr('Doel', 'Goal', 140), 22, 'start', 'pm-mute') + txt(606, 246, tr('sponsor', 'sponsor', 130), 22, 'end', 'pm-on')
      + txt(346, 276, tr('lijn 3 draait in hal B', 'line 3 runs in hall B', 260), 22, 'start', 'pm-big')
      + txt(346, 302, tr('even snel als nu', 'as fast as now', 260), 22, 'start', 'pm-txt');
    return {
      askB: op(b === 0 ? span(p, 0.05, 0.4) : 1, ask),
      goalB: op(b >= 1 ? (b === 1 ? span(p, 0, 0.4) : 1) : 0, goal),
      withoutB: without(tr('verkeerd probleem', 'the wrong problem', 240), b >= 3 ? span(p, 0, 0.4) : 0),
    };
  }

  // ---- s4: plan. The pilot's four topics as four tiles (the work, the order, the duration, the risk), as the
  // narration names them, and the
  // pointer to the Planning intro.
  function plan(b, p) {
    const T = [tr('Werk', 'Work', 128), tr('Volgorde', 'Order', 128), tr('Duur', 'Duration', 128), tr('Risico', 'Risk', 128)];
    let s = '';
    T.forEach((l, i) => {
      const x = 334 + (i % 2) * 148;
      const y = 98 + Math.floor(i / 2) * 96;
      let one = rect(x, y, 136, 86, 'pm-card', 8) + txt(x + 8, y + 26, l, 22, 'start', 'pm-big');
      if (i === 0) one += `<path class="pm-link" d="M${x + 68} ${y + 44}V${y + 52}M${x + 22} ${y + 52}H${x + 114}M${x + 22} ${y + 52}V${y + 64}M${x + 68} ${y + 52}V${y + 64}M${x + 114} ${y + 52}V${y + 64}"/>` + rect(x + 50, y + 36, 36, 10, 'pm-crit', 2);
      if (i === 1) one += rect(x + 12, y + 42, 66, 9, 'pm-crit', 2) + rect(x + 40, y + 56, 76, 9, 'pm-crit', 2) + rect(x + 92, y + 70, 30, 9, 'pm-bar', 2);
      if (i === 2) one += rect(x + 12, y + 44, 60, 12, 'pm-range', 3) + rect(x + 12, y + 64, 88, 12, 'pm-buf', 3);
      if (i === 3) one += `<path class="pm-link" d="M${x + 12} ${y + 46}H${x + 118}M${x + 12} ${y + 60}H${x + 98}M${x + 12} ${y + 74}H${x + 110}"/>`;
      s += op(b === 0 ? span(p, 0.1 + i * 0.12, 0.4 + i * 0.12) : 1, one);
    });
    const more = rect(334, 290, 284, 36, 'pm-badge', 6) + txt(346, 315, tr('Intro van Plannen', 'Intro of Plan', 230), 22, 'start', 'pm-txt') + arrow(586, 308, 606, 308);
    return {
      plan4B: s,
      moreB: op(b >= 1 ? (b === 1 ? span(p, 0.3, 0.7) : 1) : 0, more),
      withoutB: without(tr('stroom te laat klaar', 'power ready too late', 240), b >= 3 ? span(p, 0, 0.4) : 0),
    };
  }

  // ---- s6: run. An honest status with three lights (amber from beat 2), a change request for line 4.
  function run(b, p) {
    const amber = b >= 1 ? (b === 1 ? span(p, 0.3, 0.6) : 1) : 0;
    const lamp = (x, cls, on) => `<circle class="${on ? cls : 'pm-rag'}" cx="${x}" cy="120" r="11"/>`;
    const status = rect(334, 98, 284, 76, 'pm-card', 8) + txt(346, 128, tr('Status', 'Status', 150), 22, 'start', 'pm-mute')
      + lamp(536, 'pm-rag-g', amber < 0.5) + lamp(566, 'pm-rag-a', amber >= 0.5) + lamp(596, 'pm-rag-r', false)
      + txt(346, 160, tr('Schakelkast komt later', 'Switchboard is late', 260), 22, 'start', 'pm-txt');
    const change = rect(334, 186, 284, 128, 'pm-card', 8) + txt(346, 216, tr('Lijn 4 ook meteen?', 'Line 4 as well?', 260), 22, 'start', 'pm-big')
      + txt(346, 248, tr('Wijzigingsverzoek', 'Change request', 260), 22, 'start', 'pm-txt')
      + txt(346, 274, tr('tijd en geld erbij', 'more time and money', 260), 22, 'start', 'pm-mute')
      + txt(346, 302, tr('de sponsor kiest', 'the sponsor chooses', 260), 22, 'start', 'pm-on');
    return {
      statusB: op(b === 0 ? span(p, 0.1, 0.45) : 1, status),
      changeB: op(b === 0 ? span(p, 0.3, 0.65) * 0.45 : b === 1 ? 0.45 : 1, change),
      withoutB: without(tr('te laat rood', 'red too late', 240), b >= 4 ? span(p, 0, 0.4) : 0),
    };
  }

  // ---- s7: land. The work instruction (one sheet: steps and a photo) and training; the handover to the line.
  function land(b, p) {
    let sheet = rect(334, 98, 112, 150, 'pm-card', 4) + rect(346, 110, 40, 32, 'pm-range', 3);
    for (let i = 0; i < 4; i++) sheet += `<path class="pm-link" d="M346 ${160 + i * 20}H${434 - (i % 2) * 22}"/>`;
    const instr = sheet + txt(460, 128, tr('Instructie', 'Instruction', 158), 22, 'start', 'pm-big')
      + txt(460, 162, tr('één A4', 'one page', 158), 22, 'start', 'pm-mute') + txt(460, 204, tr('Training', 'Training', 158), 22, 'start', 'pm-big')
      + txt(460, 236, tr('op de vloer', 'on the floor', 158), 22, 'start', 'pm-mute');
    const hand = rect(334, 264, 118, 44, 'pm-tile', 6) + txt(393, 293, tr('Project', 'Project', 106), 22, 'middle', 'pm-txt')
      + arrow(458, 286, 494, 286) + rect(500, 264, 118, 44, 'pm-crit', 6) + txt(559, 293, tr('Lijn', 'Line', 106), 22, 'middle', 'pm-on');
    return {
      instrB: op(b >= 1 ? (b === 1 ? span(p, 0, 0.4) : 1) : 0, instr),
      handB: op(b >= 2 ? (b === 2 ? span(p, 0, 0.4) : 1) : 0, hand),
      withoutB: without(tr('terug naar oud', 'back to the old way', 240), b >= 4 ? span(p, 0, 0.4) : 0),
    };
  }

  // ---- s8: close. The baseline and the measurement after the shutdown, the sponsor's signature, a retrospective.
  function close(b, p) {
    const grow = b === 1 ? span(p, 0.1, 0.6) : 1;
    const proof = txt(334, 118, tr('Nulmeting, voor de stop', 'Baseline, before', 284), 22, 'start', 'pm-mute') + rect(334, 128, 230, 18, 'pm-bar', 3)
      + txt(334, 172, tr('Na de verhuizing', 'After the move', 284), 22, 'start', 'pm-mute') + rect(334, 182, 230 * grow, 18, 'pm-crit', 3);
    const sign = txt(334, 236, tr('De sponsor tekent', 'The sponsor signs', 204), 22, 'start', 'pm-txt')
      + `<path class="pm-link" d="M552 236c6-16 11-16 10 0s8-14 13-3 8 5 15-3M548 242H612"/>`;
    const retro = rect(334, 252, 284, 66, 'pm-card', 8) + txt(346, 279, tr('Terugblik', 'Retrospective', 260), 22, 'start', 'pm-big')
      + txt(346, 306, tr('herhalen of veranderen', 'repeat or change', 260), 22, 'start', 'pm-mute');
    return {
      proofB: op(b >= 1 ? (b === 1 ? span(p, 0, 0.3) : 1) : 0, proof),
      signB: op(b >= 1 ? (b === 1 ? span(p, 0.55, 0.85) : 1) : 0, sign),
      retroB: op(b >= 2 ? (b === 2 ? span(p, 0, 0.4) : 1) : 0, retro),
      withoutB: without(tr('niemand weet het', 'nobody knows', 240), b >= 4 ? span(p, 0, 0.4) : 0),
    };
  }

  // ---- s9: the closing scene. ONE function. The shared Projects map (the kit's mapScene, the very drawing of the
  // app) with the seven stations lit: first the whole map, then the whole road, then the zoom moves along the
  // road (at 1.5 a lit place's label is 22 units), and at the end back out to the whole map.
  // A view is { s, x, y }: the map scaled by s, its origin at (x, y) of the stage. At 1.5 the view is clamped
  // to the map's edges, so the zoom never shows the empty stage beside the map.
  const WHOLE = { s: 0.77, x: 73.6, y: 0 };
  const ROADV = { s: 1, x: 0, y: 200 - 171.5 };
  const zoom = (cx) => ({ s: 1.5, x: clamp(320 - cx * 1.5, 640 - 640 * 1.5, 0), y: 0 });
  const mid = (i, j) => [(MAPZ[i][0] + MAPZ[j][0]) / 2, (MAPZ[i][1] + MAPZ[j][1]) / 2];
  const at = (i, j = i) => { const [cx, cy] = mid(i, j); return { ...zoom(cx), y: clamp(200 - cy * 1.5, 400 - 520 * 1.5, 0) }; };
  const VIEWS = [ROADV, at(0, 1), at(2, 3), at(4, 5), at(6, 7), at(8), WHOLE];
  function closing(b, p) {
    const from = b === 0 ? WHOLE : VIEWS[b - 1];
    const to = VIEWS[b];
    const z = b === 0 ? span(p, 0.45, 0.95) : span(p, 0, 0.45);
    const v = { s: lerp(from.s, to.s, z), x: lerp(from.x, to.x, z), y: lerp(from.y, to.y, z) };
    move(E.mapG, `translate(${f1(v.x)} ${f1(v.y)}) scale(${v.s.toFixed(4)})`);
  }

  const PANEL = ['methodB', 'tboardB', 'erpB', 'fmtB', 'tpreB', 'tpaperB', 'leadB', 'tswimB', 'tbaseB', 'splitB', 'tfishB', 'tparetoB', 'askB', 'goalB', 'plan4B', 'moreB', 'statusB', 'changeB', 'instrB', 'handB', 'proofB', 'signB', 'retroB', 'withoutB', 'roadB'];
  function render(si, u) {
    camera(si, u);
    const { b, p } = beatOf(si, u);
    cast(si, b, p);
    things(si);
    const o = Object.fromEntries(PANEL.map((k2) => [k2, '']));
    const rd = TITLES.map(() => '');
    let title = '';
    let lab = tr('voorbeeld', 'example');
    const isMap = si === 10;
    // the task board and the desk with the laptop in the approach, the brown paper and the desk with the pre-read in the formats
    show(E['pp-board'], si === 1 && b >= 2 ? (b === 2 ? span(p, 0, 0.35) : 1) : 0);
    show(E['pp-paper'], si === 9 && b >= 2 ? (b === 2 ? span(p, 0, 0.35) : 1) : 0);
    show(E['pp-desk'], (si === 1 || si === 9) && b >= 2 ? (b === 2 ? span(p, 0, 0.35) : 1) : 0);
    show(E['pp-laptop'], si === 1 ? 1 : 0);
    show(E['pp-sheet'], si === 9 ? 1 : 0);
    show(E.world, isMap ? 0 : 1);
    show(E.mapG, isMap ? 1 : 0);
    show(E.hud, isMap ? 0 : 1);
    if (si === 0) {
      if (b === 0) {
        title = tr('Lijn 3', 'Line 3');
        o.goalB = goalCard(span(p, 0.05, 0.4), p > 0.5);
      } else {
        title = tr('De weg', 'The road');
        lab = tr('schema', 'diagram');
        const r = roadRows(TITLES.map((t, i) => (b > 1 ? 1 : span(p, 0.05 + i * 0.12, 0.3 + i * 0.12))));
        r.rows.forEach((x, i) => { rd[i] = x; });
        o.roadB = r.line;
      }
    } else if (si <= 9) {
      title = TITLES[si - 1];
      // the plan's four tiles are the module's map, not the line's move
      if (si === 5) lab = tr('schema', 'diagram');
      strip(si - 1).forEach((x, i) => { rd[i] = x; });
      Object.assign(o, [approach, intake, measure, analyse, plan, run, land, close, formats][si - 1](b, p));
    } else closing(b, p);
    // a station's title wraps over the panel's width (two lines at most, the longest module titles); its label stands at the
    // right of the strip's row (the kit does not measure the heading: the build asserts the titles wrap to two lines)
    const head = isMap ? '' : si >= 1 && si <= 9
      ? wrapUnits(title, HEAD, CW).map((ln, j) => txt(334, 34 + j * 26, ln, 22, 'start', 'pm-big')).join('') + txt(618, 62, lab, 22, 'end', 'pm-mute')
      : txt(334, 38, title, 22, 'start', 'pm-big') + txt(618, 38, lab, 22, 'end', 'pm-mute');
    set(E.pHead, head);
    rd.forEach((x, i) => set(E[`rd${i}`], x));
    for (const k2 of PANEL) set(E[k2], o[k2]);
  }

  return { render };
})();
