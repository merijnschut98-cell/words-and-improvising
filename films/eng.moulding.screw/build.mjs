// Dev tool, not shipped. Builds the lesson film "De schroef: smelten en doseren / The screw: melting and dosing" for the
// lesson eng.moulding.screw (level 2 of the topic De machine of Spuitgieten). Film split (11 Dec 2026): the old film
// "De spuitgietmachine" served four lessons and is split; this lesson now has its own film: a short opening, the old
// scenes on the screw and on dosing and residence time, and gap beats for the points the old film missed (the 20 to 1
// proportion, back pressure, the check ring and the cushion, dosing against cooling, what too long a stay does and
// what a good setter does at a stop). The press and the stage library are shared with eng.moulding.machine
// (room.mjs, stage-lib.js).
//
//   node films/eng.moulding.screw/build.mjs            build the page
//   node films/eng.moulding.screw/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.moulding.screw.html: one offline page. The worked example of the lesson runs
// through it: 600 g in the barrel, a 150 g shot at 30 s (4 shots, 120 s hot) and a 60 g part (10 shots, 300 s).
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFilm, FILM_CAMS } from '../eng.moulding.machine/room.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ID = 'eng.moulding.screw';
const L2 = 'eng.moulding.screw';
const { INJ, SCREWV, SCREW_L, TIP_L } = FILM_CAMS;

const spec = {
  id: ID,
  title: { nl: 'De schroef: smelten en doseren', en: 'The screw: melting and dosing' },
  lessons: [L2],
  checkScope: { scenes: ['s1', 's2', 's3', 's4'], stageFns: ['recCard', 'degCard'] },
  scenes: [
    {
      id: 's1', lesson: L2, level: 2, still: 0.5, title: { nl: 'Smelten en inspuiten', en: 'Melting and injecting' },
      beats: [
        { nl: 'In de verwarmde cilinder van de spuitunit draait de schroef: draaiend smelt hij de kunststof.', en: 'In the heated barrel of the injection unit turns the screw: turning, it melts the plastic.', focus: ['screw', 'heat'], points: ['t1.1'],
          say: { nl: 'In de spuitunit zit de schroef, in een verwarmde cilinder. Draaiend smelt en transporteert hij de kunststof.', en: 'In the injection unit sits the screw, in a heated barrel. Turning, it melts and conveys the plastic.' } },
        { nl: 'Als een zuiger naar voren schuivend spuit hij in; hij is zo’n {n:20} keer zo lang als dik.', en: 'Sliding forward like a piston it injects; it is about {n:20} times as long as it is thick.', focus: ['screw', 'gate'], points: ['t1.1'],
          say: { nl: 'Naar voren schuivend spuit hij als een zuiger de smelt in. Een gewone schroef is ongeveer {n:20} keer zo lang als hij dik is.', en: 'Sliding forward, it injects the melt like a piston. A normal screw is about {n:20} times as long as it is thick.' } },
      ],
    },
    {
      id: 's2', lesson: L2, level: 2, still: 0.5, title: { nl: 'De zones van de schroef', en: 'The zones of the screw' },
      beats: [
        { nl: 'Achterin de {t:Intrekzone|intrekzone}: diepe gangen trekken de koude korrels naar binnen.', en: 'At the back the {t:Feed zone|feed zone}: deep flights draw the cold pellets in.', cue: { Intrekzone: 'feed' }, focus: ['feed'], points: ['t1.2'],
          say: { nl: 'Achterin de {t:Intrekzone|intrekzone}. Diepe gangen, de spiraalvormige ribben, trekken de koude korrels naar binnen.', en: 'At the back the {t:Feed zone|feed zone}. Deep flights, the spiral ribs, draw the cold pellets in.' } },
        { nl: 'In de {t:Compressiezone|compressiezone} wordt het kanaal ondieper: de kunststof wordt geperst en smelt.', en: 'In the {t:Compression zone|compression zone} the channel gets shallower: the plastic is squeezed and melts.', cue: { Compressiezone: 'comp' }, focus: ['comp'], points: ['t1.2'],
          say: { nl: 'Dan de {t:Compressiezone|compressiezone}. Het kanaal wordt ondieper, dus de kunststof wordt samengeperst en gekneed tot hij smelt.', en: 'Then the {t:Compression zone|compression zone}. The channel gets shallower, so the plastic is squeezed and kneaded until it melts.' } },
        { nl: 'De {t:Doseerzone|doseerzone} voorin maakt de smelt gelijk van temperatuur en menging.', en: 'The {t:Metering zone|metering zone} at the front makes the melt even in temperature and mix.', cue: { Doseerzone: 'meter' }, focus: ['meter'], points: ['t1.2'],
          say: { nl: 'Voorin de {t:Doseerzone|doseerzone}. Die maakt de smelt gelijkmatig van temperatuur en menging.', en: 'At the front the {t:Metering zone|metering zone}. It makes the melt even in temperature and mix.' } },
        { nl: 'De meeste warmte komt van wrijving; de verwarmingsbanden houden de cilinder op temperatuur.', en: 'Most of the heat comes from friction; the heater bands keep the barrel at temperature.', focus: ['heat', 'screw'], points: ['t2.1'],
          say: { nl: 'De meeste warmte komt niet van de verwarmingsbanden maar van wrijving, want de schroef kneedt de kunststof terwijl hij draait. De banden houden vooral de cilinder op temperatuur.', en: 'Most of the heat does not come from the heater bands but from friction, because the screw kneads the plastic as it turns. The bands mainly keep the barrel at temperature.' } },
      ],
    },
    {
      id: 's3', lesson: L2, level: 2, still: 0.5, title: { nl: 'Doseren', en: 'Dosing' },
      beats: [
        { nl: 'Smelt vóór de punt duwt de schroef terug: de {t:Doseerslag|doseerslag} is precies één shot.', en: 'Melt in front of the tip pushes the screw back: the {t:Dosing stroke|dosing stroke} is exactly one shot.', cue: { Doseerslag: 'stroke' }, focus: ['shotv'], points: ['t2.2'],
          say: { nl: 'Bij het doseren draait de schroef en verzamelt smelt zich vóór de punt. Die smelt duwt de schroef terug tot de ingestelde {t:Doseerslag|doseerslag}, de afstand van precies één shot.', en: 'While dosing, the screw turns and melt gathers in front of the tip. That melt pushes the screw back up to the set {t:Dosing stroke|dosing stroke}, the distance of exactly one shot.' } },
        { nl: 'De weerstand bij het terugschuiven heet stuwdruk: dichtere, beter gemengde smelt.', en: 'The resistance to sliding back is back pressure: denser, better mixed melt.', focus: ['back', 'screw'], points: ['t2.2'],
          say: { nl: 'De weerstand waartegen de schroef terugschuift heet stuwdruk. Die maakt de smelt dichter en beter gemengd.', en: 'The resistance the screw slides back against is called back pressure. It makes the melt denser and better mixed.' } },
        { nl: 'De terugslagring laat smelt door bij het doseren en sluit bij het inspuiten.', en: 'The check ring lets melt pass while dosing and closes during injection.', focus: ['screw'], points: ['t3.1'],
          say: { nl: 'Op de punt zit de terugslagring. Bij het doseren laat die smelt door, bij het inspuiten gaat hij dicht, zodat er niets terugstroomt.', en: 'On the tip sits the check ring. While dosing it lets melt through, during injection it closes, so nothing flows back.' } },
        { nl: 'Een versleten ring geeft een wisselend restkussen: de smelt die na het inspuiten overblijft.', en: 'A worn ring gives a varying cushion: the melt left after injection.', focus: ['stroke'], points: ['t3.1'],
          say: { nl: 'Een versleten ring laat smelt terugstromen. Het restkussen, de smelt die na het inspuiten voor de schroef overblijft, springt dan van shot tot shot.', en: 'A worn ring lets melt flow back. The cushion, the melt left in front of the screw after injection, then jumps from shot to shot.' } },
        { nl: 'Doseren gebeurt tijdens het koelen; duurt het langer, dan bepaalt de schroef de cyclus.', en: 'Dosing runs while the part cools; if it takes longer, the screw sets the cycle.', focus: ['rec'], points: ['t3.2'],
          say: { nl: 'Doseren gebeurt terwijl het product koelt, dus het moet binnen de koeltijd passen. Zo niet, dan bepaalt de schroef de cyclus. De pers is dan doseer-gelimiteerd.', en: 'Dosing happens while the part cools, so it has to fit inside the cooling time. If not, the screw sets the cycle. The press is then recovery-limited.' } },
      ],
    },
    {
      id: 's4', lesson: L2, level: 2, still: 0.9, title: { nl: 'Verblijftijd', en: 'Residence time' },
      beats: [
        { nl: '{t:Verblijftijd|Verblijftijd}: hoe lang de kunststof heet in de cilinder zit, ruwweg shots × cyclustijd.', en: '{t:Residence time|Residence time}: how long the plastic sits hot in the barrel, roughly shots × cycle time.', cue: { Verblijftijd: 'res' }, focus: ['res'], points: ['t4.1'],
          say: { nl: 'De {t:Verblijftijd|verblijftijd} is hoe lang de kunststof heet in de cilinder zit voordat hij wordt ingespoten. Grofweg is dat het aantal shots in de cilinder keer de cyclustijd.', en: 'The {t:Residence time|residence time} is how long the plastic sits hot in the barrel before it is injected. Roughly, it is the number of shots in the barrel times the cycle time.' } },
        { nl: 'Cilinder {n:600} g, shot {n:150} g: {n:4} shots, per cyclus {n:30} s, dus {n:120} s heet.', en: 'Barrel {n:600} g, shot {n:150} g: {n:4} shots, {n:30} s a cycle, so {n:120} s hot.', focus: ['res'], points: ['ex.text.1'],
          say: { nl: 'In deze cilinder past {n:600} gram en een shot is {n:150} gram, dus er zitten {n:4} shots in. Bij {n:30} seconden per cyclus zit een korrel zo’n {n:120} seconden heet.', en: 'This barrel holds {n:600} grams and a shot is {n:150} grams, so there are {n:4} shots in it. At {n:30} seconds a cycle a pellet sits hot for about {n:120} seconds.' } },
        { nl: 'Een product van {n:60} g: {n:10} shots, dus {n:300} s heet. Het datablad zegt {n:4} minuten: te lang.', en: 'A {n:60} g part: {n:10} shots, {n:300} s hot. The data sheet says {n:4} minutes: too long.', focus: ['res'], points: ['ex.text.2'],
          say: { nl: 'Een klein product van {n:60} gram geeft {n:10} shots en {n:300} seconden. Staat het maximum in het datablad op {n:4} minuten, dan hoort dat product op een kleinere pers.', en: 'A small product of {n:60} grams gives {n:10} shots and {n:300} seconds. If the data sheet says {n:4} minutes at most, that product belongs on a smaller press.' } },
        { nl: 'Te lang heet: warmtegevoelige kunststoffen als PC en PVC degraderen. Zwarte puntjes, vergeling, bros.', en: 'Too long hot: heat-sensitive plastics like PC and PVC degrade. Black specks, yellowing, brittle.', focus: ['deg'], points: ['t4.2'],
          say: { nl: 'Zit de kunststof te lang heet, dan degraderen warmtegevoelige kunststoffen zoals vlamvertraagd PC of PVC. Je ziet zwarte puntjes, vergeling en brosse producten. Dat gebeurt bij een klein shot in een grote cilinder, of als de pers op volle temperatuur stilstaat.', en: 'If the plastic sits hot too long, heat-sensitive plastics like flame-retardant PC or PVC degrade. You see black specks, yellowing and brittle products. That happens with a small shot in a big barrel, or when the press stands idle at full temperature.' } },
        { nl: 'Bij een lange stop: cilindertemperaturen lager en de oude smelt eruit spoelen (purgen) voor de herstart.', en: 'At a long stop: lower the barrel temperatures and flush the old melt out (purge) before restarting.', focus: ['deg'], points: ['t4.2'],
          say: { nl: 'Een goede insteller zet bij een lange stop de cilindertemperaturen lager en spoelt de oude smelt eruit voor de herstart. Dat heet purgen.', en: 'A good setter lowers the barrel temperatures at a long stop and flushes the old melt out before the restart. That is called purging.' } },
      ],
    },
  ],
  skip: [],
};

// one framing per beat: [cx, cy, w]
const KEYS = [
  [INJ, SCREWV], // s1 melting and injecting
  [SCREWV, SCREWV, SCREWV, SCREWV], // s2 the zones
  [SCREW_L, SCREW_L, TIP_L, TIP_L, SCREW_L], // s3 dosing: the check ring and the cushion in close-up
  [SCREW_L, SCREW_L, SCREW_L, SCREW_L, SCREW_L], // s4 residence time
];

const label = {
  nl: 'Een spuitgietpers in doorsnede met de schroef in de verwarmde cilinder; daarover de schroef op ware verhouding met zijn drie zones, de doseerslag, de verblijftijd in de cilinder, doseren tegenover koelen en wat een te lange verblijftijd en een goede stopprocedure doen.',
  en: 'An injection moulding press cut open with the screw in the heated barrel; over it the screw at its true proportion with its three zones, the dosing stroke, the residence time in the barrel, dosing against cooling and what too long a residence time and a good stop routine do.',
};

await buildFilm(spec, { keys: KEYS, label, stage: join(HERE, 'stage.js'), audit: process.argv.includes('--audit') });
