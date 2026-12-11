// Dev tool, not shipped. Builds the lesson film "Hoe een fout ontstaat / How a defect forms" for the lesson
// eng.moulding.defects (level 1 of the topic Fouten of Spuitgieten). Film split (11 Dec 2026): the old film served
// four lessons (defects, diagnose, warpage, defectdata); it is split. This one keeps the id and carries every point of
// its own lesson (the old scenes s1 to s5 and a beat on the mouldmaker's balance). Its sister is
// films/eng.moulding.warpage; diagnose and defectdata became text lessons. The mould half and the stage library are in
// this folder (room.mjs, stage-lib.js).
//
//   node films/eng.moulding.defects/build.mjs            build the page
//   node films/eng.moulding.defects/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.moulding.defects.html: one offline page.
import { join } from 'node:path';
import { buildFilm, HERE, FILM_CAMS } from './room.mjs';

const DE = 'eng.moulding.defects';
const { MOULD, CAVV, CAV_L, END, GATEV, CORNER, PARTV, WHOLE } = FILM_CAMS;
const KEYS = [
  [MOULD, CAVV, END, CAVV], // s1 how the cavity fills
  [CAVV, END, END], // s2 short shot, vents, burn marks
  [CORNER, CORNER, CORNER, CORNER], // s3 flash
  [CAV_L, CAV_L, CAVV, GATEV], // s4 sink, voids, weld line, splay
  [WHOLE, PARTV, MOULD], // s5 warpage
];
const spec = {
  id: DE,
  title: { nl: 'Hoe een fout ontstaat', en: 'How a defect forms' },
  lessons: [DE],
  checkScope: { scenes: ['s1', 's2', 's3', 's4', 's5'], stageFns: [] },
  scenes: [
    {
      id: 's1', lesson: DE, level: 1, still: 0.5, title: { nl: 'Hoe de holte vol loopt', en: 'How the cavity fills' },
      beats: [
        { nl: 'Een open matrijshelft: het verdeelkanaal, het aanspuitpunt en de holte, de vorm van het product.', en: 'An open mould half: the runner, the gate and the cavity, the shape of the part.', focus: ['cavity', 'gate'],
          say: { nl: 'Via het verdeelkanaal en het aanspuitpunt komt de smelt in de holte. Hier is dat een plat deksel met een gat en twee ribben.', en: 'Through the runner and the gate the melt enters the cavity. Here that is a flat cover with a hole and two ribs.' } },
        { nl: 'De smelt stroomt vanaf het aanspuitpunt en de voorkant heet het vloeifront.', en: 'The melt flows out from the gate and its leading edge is the flow front.', focus: ['front'],
          say: { nl: 'De smelt stroomt vanaf het aanspuitpunt. De voorkant heet het vloeifront. Het laatste punt is het eind van de vloeiweg.', en: 'The melt flows out from the gate. Its leading edge is the flow front. The last spot is the end of the flow path.' } },
        { nl: 'De lucht in de holte moet eruit, via de {t:Ontluchting|ontluchting} op de deellijn.', en: 'The air in the cavity has to escape, through the {t:Vents|vents} at the parting line.', cue: { Ontluchting: 'vent' }, focus: ['vent'], read: { nl: 'meestal {n:0.01} tot {n:0.05} mm diep', en: 'typically {n:0.01} to {n:0.05} mm deep' },
          say: { nl: 'De lucht ontsnapt via de {t:Ontluchting|ontluchting}. Dat zijn sleufjes op de deellijn, meestal {n:0.01} tot {n:0.05} millimeter diep, afhankelijk van de kunststof. Te dun voor kunststof maar open voor lucht.', en: 'The air escapes through the {t:Vents|vents}. These are slots at the parting line, typically {n:0.01} to {n:0.05} millimetres deep, depending on the plastic. Too thin for plastic but open for air.' } },
        { nl: 'Dan nadruk, koelen en uitwerpen. Elke fout ontstaat in een van deze stappen.', en: 'Then holding pressure, cooling and ejection. Every defect forms in one of these steps.', focus: ['pack'], read: { nl: 'vullen → nadrukken → koelen → uitwerpen', en: 'fill → pack → cool → eject' },
          say: { nl: 'Dan perst de nadruk kunststof na tegen de krimp. Het product koelt en wordt uitgeworpen. In elk van die stappen kan een fout ontstaan.', en: 'Then holding pressure packs in more plastic against the shrinkage. The part cools and is ejected. A defect can form in each of those steps.' } },
      ],
    },
    {
      id: 's2', lesson: DE, level: 1, still: 0.5, title: { nl: 'Short shot en brandplekken', en: 'Short shots and burn marks' },
      beats: [
        { nl: 'Een {t:Short shot|short shot}: het vloeifront haalt het eind van de vloeiweg niet.', en: 'A {t:Short shot|short shot}: the flow front does not reach the end of the flow path.', cue: { 'Short shot': 'short' }, focus: ['short', 'front'],
          say: { nl: 'Een {t:Short shot|short shot} is niet helemaal vol. Het vloeifront haalt het eind van de vloeiweg niet, het punt het verst van het aanspuitpunt. Oorzaken zijn te weinig dosering, te lage druk of snelheid, te koud of opgesloten lucht.', en: 'A {t:Short shot|short shot} is not completely full. The flow front does not reach the end of the flow path, the point furthest from the gate. Causes are too little dosing, too low pressure or speed, too cold or trapped air.' } },
        { nl: 'Dichte ontluchting: de lucht kan niet weg en houdt de kunststof tegen.', en: 'Clogged vents: the air cannot escape and holds the plastic back.', focus: ['vent', 'air'],
          say: { nl: 'De ontluchting slibt dicht. Een matrijs die vorige maand vol liep, geeft dan vandaag short shots. Check dus eerst de ontluchting en pas daarna de druk.', en: 'The vents clog. A mould that filled last month can short-shot today. So check the vents first and the pressure later.' } },
        { nl: 'Brandplekken: samengeperste lucht wordt zo heet dat de kunststof verschroeit.', en: 'Burn marks: compressed air gets so hot that it scorches the plastic.', focus: ['burn'],
          say: { nl: 'Kan de lucht niet weg, dan wordt hij samengeperst en heet. De kunststof verschroeit tot zwarte of bruine brandplekken, aan het eind van de vloeiweg.', en: 'If the air cannot get out it is compressed and heats up. The plastic scorches into black or brown burn marks, at the end of the flow path.' } },
      ],
    },
    {
      id: 's3', lesson: DE, level: 1, still: 0.5, title: { nl: 'Braam', en: 'Flash' },
      beats: [
        { nl: '{t:Braam|Braam} is het omgekeerde: kunststof lekt als een dun vliesje uit op de deellijn.', en: '{t:Flash|Flash} is the opposite: plastic leaks out as a thin fin at the parting line.', cue: { Braam: 'flash' }, focus: ['flash'],
          say: { nl: '{t:Braam|Braam} is het omgekeerde. Kunststof komt waar hij niet hoort, als een dun vliesje op de deellijn of rond uitwerppennen. Oorzaken zijn te hoge druk, te weinig sluitkracht, te hete kunststof of een versleten matrijs.', en: '{t:Flash|Flash} is the opposite. Plastic comes where it does not belong, as a thin fin at the parting line or around ejector pins. Causes are too much pressure, too little clamp force, hot plastic or a worn mould.' } },
        { nl: 'Braam begint in spleetjes net breder dan de ontluchting: open voor lucht, dicht voor kunststof.', en: 'Flash starts in gaps just wider than the vents: open for air, tight for plastic.', focus: ['vent', 'flash'],
          say: { nl: 'Braam begint in spleetjes die nauwelijks breder zijn dan de ontluchting. Dat is de balans van de matrijzenmaker, de vakman die matrijzen bouwt en repareert. Open genoeg voor lucht en dicht genoeg voor kunststof.', en: 'Flash starts in gaps barely wider than the vents. That is the balance of the mouldmaker, the craftsman who builds and repairs moulds. Open enough for air and tight enough for plastic.' } },
        { nl: 'Een krat geeft na {n:80000} shots braam op één hoek. Meer sluitkracht, en hij is weg.', en: 'A crate starts flashing at one corner after {n:80000} shots. More clamp force, and it is gone.', focus: ['flash'], read: { nl: 'sluitkracht {n:180} → {n:220} t', en: 'clamp force {n:180} → {n:220} t' },
          say: { nl: 'Een PP-krat geeft na tachtigduizend shots braam op één hoek. De insteller, de technicus die de pers bijstelt, zet de sluitkracht van {n:180} naar {n:220} ton. De braam is weg.', en: 'A PP crate starts flashing at one corner after eighty thousand shots. The setter, the technician who adjusts the press, raises the clamp force from {n:180} to {n:220} tonnes. The flash is gone.' } },
        { nl: 'Twee weken later is hij terug: de deellijn is versleten. Repareren, en weer op {n:180} ton.', en: 'Two weeks later it is back: the parting line is worn. Repair it, and back to {n:180} tonnes.', focus: ['wear'], read: { nl: 'deellijn gerepareerd, {n:180} t', en: 'parting line repaired, {n:180} t' },
          say: { nl: 'Twee weken later is hij terug, erger. De echte oorzaak is de versleten deellijn. Meer sluitkracht verstopte het alleen en geeft extra slijtage. De matrijs gaat eruit, de gereedschapmakerij repareert de deellijn en de pers draait weer op {n:180} ton.', en: 'Two weeks later it is back, worse. The real cause is the worn parting line. More clamp force only hid it and adds wear. The mould comes out, the toolroom repairs the parting line and the press runs on {n:180} tonnes again.' } },
      ],
    },
    {
      id: 's4', lesson: DE, level: 1, still: 0.5, title: { nl: 'Inzakplek en bindnaad', en: 'Sink marks and weld lines' },
      beats: [
        { nl: 'Een {t:Inzakplek|inzakplek}: boven een dikke rib trekt de krimpende kern de huid naar binnen.', en: 'A {t:Sink mark|sink mark}: above a thick rib the shrinking core pulls the skin inwards.', cue: { Inzakplek: 'sink' }, focus: ['sink', 'rib'],
          say: { nl: 'Een {t:Inzakplek|inzakplek} is een deukje boven een dik deel, zoals een rib. De huid stolt eerst. De hete kern blijft krimpen en trekt de huid naar binnen.', en: 'A {t:Sink mark|sink mark} is a dent above a thick section, such as a rib. The skin sets first. The hot core keeps shrinking and pulls the skin inwards.' } },
        { nl: 'Te weinig nadruk, of een aanspuitpunt dat te vroeg bevriest. Binnenin: vacuümbellen.', en: 'Too little holding pressure, or a gate that freezes too early. Inside: voids.', focus: ['void'],
          say: { nl: 'De oorzaak is te weinig nadruk, een aanspuitpunt dat te vroeg bevriest, of een ontwerp met dikke ribben en bussen. Binnenin geeft dat vacuümbellen. Die zie je pas op een röntgenfoto of in een doorgezaagd product.', en: 'The cause is too little holding pressure, a gate that freezes too early, or a design with thick ribs and bosses. Inside, that gives voids. You only see them on an X-ray or in a sawn-through part.' } },
        { nl: 'Een {t:Bindnaad|bindnaad}: achter het gat komen twee vloeifronten samen in een dun lijntje.', en: 'A {t:Weld line|weld line}: behind the hole two flow fronts meet in a thin line.', cue: { Bindnaad: 'weld' }, focus: ['weld'],
          say: { nl: 'Achter het gat komen twee vloeifronten weer samen in een {t:Bindnaad|bindnaad}. Dat is een dun lijntje, een zwakke en soms zichtbare plek.', en: 'Behind the hole two flow fronts meet again in a {t:Weld line|weld line}. That is a thin line, a weak and sometimes visible spot.' } },
        { nl: 'Zilverstrepen vanaf het aanspuitpunt wijzen meestal op nat materiaal.', en: 'Silver streaks fanning out from the gate usually point to wet material.', focus: ['splay'],
          say: { nl: 'Zilverstrepen vanaf het aanspuitpunt zijn meestal vocht uit nat materiaal. Dan zit de oorzaak in de droger.', en: 'Silver streaks from the gate are usually moisture from wet material. Then the cause is in the dryer.' } },
      ],
    },
    {
      id: 's5', lesson: DE, level: 1, still: 0.5, title: { nl: 'Kromtrekken', en: 'Warpage' },
      beats: [
        { nl: '{t:Kromtrekken|Kromtrekken}: na het uitwerpen buigt het product, omdat het ongelijk krimpt.', en: '{t:Warpage|Warpage}: after ejection the part bends, because it shrinks unevenly.', cue: { Kromtrekken: 'warp' }, focus: ['warp'],
          say: { nl: 'Bij {t:Kromtrekken|kromtrekken} buigt het product na het uitwerpen omdat het ongelijk krimpt. Oorzaken zijn ongelijke wanddikte, een warmere matrijshelft, glasvezels die één kant op liggen of te warm uitwerpen.', en: 'In {t:Warpage|warpage} the part bends after ejection because it shrinks unevenly. Causes are uneven wall thickness, a hotter mould half, glass fibres that all lie one way or ejecting too hot.' } },
        { nl: 'Vaak pas uren later. Meet gevoelige producten na een vaste wachttijd, bijvoorbeeld {n:24} uur.', en: 'Often only hours later. Measure sensitive parts after a fixed wait, for example {n:24} hours.', focus: ['warp'],
          say: { nl: 'Het komt vaak pas uren later, als het product afkoelt tot kamertemperatuur. Goed bij de machine, afgekeurd bij de klant. Meet daarom na een vaste wachttijd, bijvoorbeeld {n:24} uur.', en: 'It often shows only hours later, as the part cools to room temperature. Good at the machine, rejected at the customer. So measure after a fixed wait, for example {n:24} hours.' } },
        { nl: 'Voordat je aan de instellingen komt: welke holte, waar op het product, en sinds wanneer?', en: 'Before touching the settings: which cavity, where on the part, and since when?', focus: ['cavity'],
          say: { nl: 'Elke fout wijst naar een paar oorzaken. Voordat goede engineers aan de instellingen zitten, vragen ze welke holte, waar op het product en sinds wanneer.', en: 'Every defect points to a few causes. Before good engineers touch the settings they ask which cavity, where on the part and since when.' } },
      ],
    },
  ],
  skip: [],
};

const POINTS = [
  [[], [], ['t1.2'], []],
  [['t1.1'], ['t1.2'], ['t5.1']],
  [['t2.1'], ['t2.2'], ['ex.text.1'], ['ex.text.2']],
  [['t3.1'], ['t3.2'], ['t5.1'], []],
  [['t4.1'], ['t4.2'], ['t5.2']],
];
spec.scenes.forEach((s, si) => s.beats.forEach((b, bi) => { if (POINTS[si][bi].length) b.points = POINTS[si][bi]; }));

const label = {
  nl: 'Een open matrijshelft op de werkbank, met de deellijn naar boven: het verdeelkanaal, het aanspuitpunt en de holte van een plat deksel met een kernpen voor een gat, twee ribben, uitwerppennen en ontluchting. De smelt vult de holte met een zichtbaar vloeifront; short shot, brandplekken, braam, inzakplek, bindnaad en zilverstrepen ontstaan op de plek waar ze in de praktijk ontstaan. Ernaast een meetplaat waarop het product kromtrekt.',
  en: 'An open mould half on the bench, parting face up: the runner, the gate and the cavity of a flat cover with a core pin for a hole, two ribs, ejector pins and vents. The melt fills the cavity with a visible flow front; short shot, burn marks, flash, sink, weld line and silver streaks form where they form in practice. Beside it a measuring plate where the part warps.',
};
await buildFilm(spec, { keys: KEYS, label, stage: join(HERE, 'stage.js'), audit: process.argv.includes('--audit') });
