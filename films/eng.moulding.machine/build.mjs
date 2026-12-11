// Dev tool, not shipped. Builds the lesson film "De spuitgietmachine / The moulding machine" for the lesson
// eng.moulding.machine (level 1 of the topic De machine of Spuitgieten). Film split (11 Dec 2026): the old film served
// four lessons (machine, screw, clamp, electric) and ran 338 s; it is split. This one keeps the id and carries every
// point of its own lesson (the old scenes s1 to s3 and a scene on planning presses and moulds). Its sister is
// films/eng.moulding.screw; clamp and electric became text lessons. The press and the stage library are in this
// folder (room.mjs, stage-lib.js).
//
//   node films/eng.moulding.machine/build.mjs            build the page
//   node films/eng.moulding.machine/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.moulding.machine.html: one offline page. The worked example of the lesson runs
// through it: a housing of 15 by 20 cm in ABS at 0,4 t per cm² (120 t), two cavities (240 t), a press of 280 or 300 t
// and not the free 200-tonner.
import { join } from 'node:path';
import { buildFilm, HERE, FILM_CAMS } from './room.mjs';

const ID = 'eng.moulding.machine';
const L1 = 'eng.moulding.machine';
const { WHOLE, INJ, CLAMPV, MOULD, MOULD_L } = FILM_CAMS;

const spec = {
  id: ID,
  title: { nl: 'De spuitgietmachine', en: 'The moulding machine' },
  lessons: [L1],
  checkScope: { scenes: ['s1', 's2', 's3', 's4'], stageFns: ['planCard'] },
  scenes: [
    {
      id: 's1', lesson: L1, level: 1, still: 0.5, title: { nl: 'Hoe de pers werkt', en: 'How the press works' },
      beats: [
        { nl: 'Een spuitgietmachine, “de pers”, spuit gesmolten kunststof in een stalen matrijs van twee helften.', en: 'An injection moulding machine, “the press”, injects molten plastic into a two-half steel mould.', focus: null, points: ['t1.1'],
          say: { nl: 'Dit is een spuitgietmachine, op de vloer gewoon de pers. Hij spuit gesmolten kunststof in een stalen matrijs van twee helften en laat die stollen.', en: 'This is an injection moulding machine, on the shop floor simply the press. It injects molten plastic into a steel mould of two halves and lets it set.' } },
        { nl: 'Korrels vallen uit de trechter in de verwarmde cilinder; de schroef smelt ze en duwt ze naar voren.', en: 'Pellets drop from the hopper into the heated barrel; the screw melts them and pushes them forward.', focus: ['hopper', 'screw', 'heat'], points: ['t1.2'],
          say: { nl: 'Links de spuitunit. Korrels vallen uit de trechter in de cilinder met verwarmingsbanden. Daarin draait de schroef, een vijzel zoals in een gehaktmolen. Hij smelt de kunststof en duwt hem naar voren.', en: 'On the left the injection unit. Pellets drop from the hopper into the barrel with its heater bands. Inside it turns the screw, an auger like the one in a meat grinder. It melts the plastic and pushes it forward.' } },
        { nl: 'De bewegende plaat schuift over vier {t:Geleidekolommen|geleidekolommen} naar de vaste plaat.', en: 'The moving platen slides along four {t:Tie bars|tie bars} towards the fixed platen.', cue: { Geleidekolommen: 'ties' }, focus: ['ties'], points: ['t2.1'],
          say: { nl: 'Rechts de sluitunit. De ene matrijshelft zit op de vaste plaat, de andere op de bewegende plaat. Die schuift over vier dikke {t:Geleidekolommen|geleidekolommen} op de hoeken.', en: 'On the right the clamp unit. One mould half sits on the fixed platen, the other on the moving platen. That one slides along four thick {t:Tie bars|tie bars} at the corners.' } },
        { nl: 'De smelt stroomt door het {t:Aanspuitpunt|aanspuitpunt} de holte in; de helften sluiten op de {t:Deellijn|deellijn}.', en: 'The melt flows through the {t:Gate|gate} into the cavity; the halves meet at the {t:Parting line|parting line}.', cue: { Aanspuitpunt: 'gate', Deellijn: 'parting' }, focus: ['gate', 'parting'],
          say: { nl: 'In de matrijs zit de holte, de vorm van het product. De smelt stroomt erin door een kleine opening, het {t:Aanspuitpunt|aanspuitpunt}. De helften sluiten op de {t:Deellijn|deellijn}.', en: 'Inside the mould is the cavity, the shape of the product. The melt flows in through a small opening, the {t:Gate|gate}. The halves meet at the {t:Parting line|parting line}.' } },
        { nl: 'Een grote, nauwkeurige pers met een verwarmde spuit: hydraulisch sist en bromt hij, elektrisch zoemt hij.', en: 'A big, precise press with a heated injector: hydraulic ones hiss and hum, electric ones mostly buzz.', focus: ['hyd'], points: ['t2.2'],
          say: { nl: 'Het is dus een grote, nauwkeurige pers met een verwarmde injectiespuit. Hydraulische persen sissen en brommen, elektrische zoemen vooral.', en: 'So it is a big, precise press with a heated injector. Hydraulic presses hiss and hum, electric ones mostly buzz.' } },
      ],
    },
    {
      id: 's2', lesson: L1, level: 1, still: 0.5, title: { nl: 'Eén shot', en: 'One shot' },
      beats: [
        { nl: 'Eén cyclus is een shot. De matrijs sluit en de schroef schuift als een zuiger naar voren: inspuiten.', en: 'One cycle is a shot. The mould closes and the screw slides forward like a piston: injection.', focus: ['screw', 'gate'], points: ['t3.1'],
          say: { nl: 'Eén cyclus heet een shot en heeft zes stappen. De matrijs sluit. De schroef schuift als een zuiger naar voren en duwt de smelt via het aanspuitpunt de holte in. Dat is inspuiten.', en: 'One cycle is called a shot and has six steps. The mould closes. The screw slides forward like a piston and pushes the melt through the gate into the cavity. That is injection.' } },
        { nl: 'De {t:Nadruk|nadruk} perst kunststof na terwijl het product krimpt, tot het aanspuitpunt bevriest.', en: '{t:Holding pressure|Holding pressure} packs in more plastic while the part shrinks, until the gate freezes.', cue: { Nadruk: 'pack' }, focus: ['pack'], points: ['t3.1'],
          say: { nl: 'Daarna blijft hij drukken. Dat is de {t:Nadruk|nadruk}. Het product krimpt, dus de schroef perst kunststof na tot het aanspuitpunt bevriest.', en: 'Then it keeps pushing. That is the {t:Holding pressure|holding pressure}. The part shrinks, so the screw packs in more plastic until the gate freezes.' } },
        { nl: 'Het product koelt; intussen draait de schroef terug en doseert het volgende shot.', en: 'The part cools; meanwhile the screw turns back and doses the next shot.', focus: ['cool', 'screw'], points: ['t3.2'],
          say: { nl: 'Het product koelt. Intussen draait de schroef terug en doseert, dat is afmeten, het volgende shot.', en: 'The part cools in the mould. Meanwhile the screw turns back and doses, which means measures out, the next shot.' } },
        { nl: 'De matrijs gaat open en uitwerppennen duwen het product eruit. En opnieuw.', en: 'The mould opens and ejector pins push the part out. And again.', focus: ['pins'], points: ['t3.2'],
          say: { nl: 'Dan gaat de matrijs open en duwen uitwerppennen, stalen staafjes, het product eruit. En opnieuw.', en: 'Then the mould opens and ejector pins, steel rods, push the part out. And again.' } },
      ],
    },
    {
      id: 's3', lesson: L1, level: 1, still: 0.5, title: { nl: 'Sluitkracht', en: 'Clamp force' },
      beats: [
        { nl: 'De smelt drukt de helften met honderden bar uit elkaar; de {t:Sluitkracht|sluitkracht} houdt ze dicht.', en: 'The melt pushes the halves apart at hundreds of bar; the {t:Clamp force|clamp force} holds them shut.', cue: { Sluitkracht: 'force' }, focus: ['press', 'force'], points: ['t4.1'],
          read: { nl: '{n:400} bar ≈ {n:0.4} t per cm²', en: '{n:400} bar ≈ {n:0.4} t per cm²' },
          say: { nl: 'Machines worden ingedeeld op {t:Sluitkracht|sluitkracht}, in ton. Dat is de kracht die de helften dichthoudt tegen de smelt, die ze met honderden bar uit elkaar drukt. Eén bar is ongeveer een kilo per vierkante centimeter. Bij {n:400} bar is dat al {n:0.4} ton op elke vierkante centimeter.', en: 'Presses are rated by {t:Clamp force|clamp force}, in tonnes. That is the force that holds the halves shut against the melt, which pushes them apart at hundreds of bar. One bar is about a kilo per square centimetre. At {n:400} bar that is already {n:0.4} tonnes on every square centimetre.' } },
        { nl: 'Het {t:Geprojecteerd oppervlak|geprojecteerd oppervlak} is de schaduw van het product: hier {n:15} bij {n:20} cm, {n:300} cm².', en: 'The {t:Projected area|projected area} is the part’s shadow: here {n:15} by {n:20} cm, {n:300} cm².', cue: { 'Geprojecteerd oppervlak': 'shadow' }, focus: ['shadow'], points: ['ex.text.1'],
          say: { nl: 'Het {t:Geprojecteerd oppervlak|geprojecteerd oppervlak} is de schaduw van het product, gezien vanuit de persrichting. Deze behuizing is {n:15} bij {n:20} centimeter en werpt dus een schaduw van {n:300} vierkante centimeter.', en: 'The {t:Projected area|projected area} is the shadow of the part, seen from the press direction. This housing is {n:15} by {n:20} centimetres and so casts a shadow of {n:300} square centimetres.' } },
        { nl: 'Vuistregel {n:0.3} tot {n:0.6} t per cm²; voor ABS, {n:0.4} t per cm², is dat ongeveer {n:120} t.', en: 'Rule of thumb {n:0.3} to {n:0.6} t per cm²; for ABS, {n:0.4} t per cm², that is about {n:120} t.', focus: ['shadow', 'force'], points: ['t4.2', 'ex.text.1'],
          say: { nl: 'De vuistregel is {n:0.3} tot {n:0.6} ton per vierkante centimeter, afhankelijk van de kunststof. Voor ABS, een stijve kunststof, rekent de engineer met {n:0.4} ton per vierkante centimeter. Deze behuizing komt dan op ongeveer {n:120} ton.', en: 'The rule of thumb is {n:0.3} to {n:0.6} tonnes per square centimetre, depending on the plastic. For ABS, a stiff plastic, the engineer uses {n:0.4} tonnes per square centimetre. This housing then comes to about {n:120} tonnes.' } },
        { nl: '{n:2} holtes: dubbel oppervlak, dubbele kracht; met marge een pers van {n:280} of {n:300} t.', en: '{n:2} cavities: double the area, double the force; with margin a {n:280} or {n:300} t press.', focus: ['shadow'], points: ['ex.text.2'],
          read: { nl: '{n:240} t + marge → pers van {n:280} of {n:300} t', en: '{n:240} t + margin → a {n:280} or {n:300} t press' },
          say: { nl: 'Twee holtes maken twee producten per shot. Het oppervlak en de kracht verdubbelen, dus zo’n {n:240} ton. Met een marge van tien tot twintig procent hoort hij op een pers van {n:280} of {n:300} ton.', en: 'Two cavities make two products per shot. The area and the force double, so about {n:240} tonnes. With a margin of ten to twenty percent it belongs on a {n:280} or {n:300} tonne press.' } },
        { nl: 'Te weinig kracht: de matrijs wijkt op de deellijn en kunststof lekt eruit als braam.', en: 'Too little force: the mould parts at the parting line and plastic leaks out as flash.', focus: ['parting', 'press'], points: ['t4.2', 'ex.text.2'],
          read: { nl: 'pers van {n:200} t: te weinig → braam', en: 'a {n:200} t press: too little → flash' },
          say: { nl: 'Te weinig kracht, en de matrijs gaat een haarbreed open op de deellijn. De kunststof lekt eruit als braam, een dun vliesje. Dus niet op de {n:200} tonner die toevallig vrij is.', en: 'Too little force, and the mould opens a hair’s breadth at the parting line. The plastic leaks out as flash, a thin film. So not on the {n:200} tonne press that happens to be free.' } },
      ],
    },
    {
      id: 's4', lesson: L1, level: 1, still: 0.9, title: { nl: 'Persen en matrijzen plannen', en: 'Planning presses and moulds' },
      beats: [
        { nl: 'De matrijs is het dure, productspecifieke deel; de machine is generiek: één pers draait veel matrijzen.', en: 'The mould is the dear, product-specific part; the machine is generic: one press runs many moulds.', focus: ['plan'], points: ['t5.1'],
          say: { nl: 'De matrijs is het dure deel en hoort bij één product. De machine is generiek, dus één pers draait veel matrijzen.', en: 'The mould is the expensive part and belongs to one product. The machine is generic, so one press runs many moulds.' } },
        { nl: 'Een spuitgieterij plant met twee lijsten: tonnage en maat per pers, en welke matrijs op welke pers past.', en: 'A moulding shop plans with two lists: tonnage and size per press, and which mould fits which press.', focus: ['plan'], points: ['t5.1'],
          say: { nl: 'Daarom plant een spuitgieterij met twee lijsten. De eerste zegt welke tonnage en maat elke pers heeft. De tweede zegt welke matrijs op welke persen past.', en: 'That is why a moulding shop plans with two lists. The first says which tonnage and size each press has. The second says which mould fits which presses.' } },
        { nl: 'Een matrijs die maar op één pers past, maakt die pers een knelpunt.', en: 'A mould that fits only one press makes that press a bottleneck.', focus: ['plan'], points: ['t5.1'],
          say: { nl: 'Past een matrijs maar op één pers, dan wordt die pers een knelpunt.', en: 'If a mould fits only one press, that press becomes a bottleneck.' } },
        { nl: 'Te groot kost energie en uurtarief, te klein geeft braam. Vraag: op welke persen is hij vrijgegeven?', en: 'Too big costs energy and hourly rate, too small gives flash. Ask: on which presses is it released?', focus: ['plan'], points: ['t5.2'],
          say: { nl: 'Engineers discussiëren over de match. Een te grote pers kost energie en een hoger uurtarief. Een te kleine geeft braam. Een goede vraag is dan op welke persen deze matrijs is vrijgegeven, en waarom.', en: 'Engineers argue about the match. A press that is too big costs energy and a higher hourly rate. One that is too small gives flash. A good question is then on which presses this mould is released, and why.' } },
      ],
    },
  ],
  skip: [],
};

// one framing per beat: [cx, cy, w]
const KEYS = [
  [WHOLE, INJ, CLAMPV, MOULD, WHOLE], // s1 how the press works
  [WHOLE, MOULD, INJ, CLAMPV], // s2 one shot
  [MOULD_L, MOULD_L, MOULD_L, MOULD_L, MOULD], // s3 clamp force
  [WHOLE, WHOLE, WHOLE, WHOLE], // s4 planning
];

const label = {
  nl: 'Een spuitgietpers in doorsnede: links de spuitunit met de hydraulische inspuitcilinder, de trechter met korrels en de schroef in de verwarmde cilinder; in het midden de matrijs tussen de vaste en de bewegende plaat op de geleidekolommen, met aanspuitpunt, holte, koelkanalen en uitwerppennen; rechts de achterplaat en de hydraulische sluitcilinder. Daarover kaarten met het geprojecteerd oppervlak en de lijst van persen en matrijzen.',
  en: 'An injection moulding press cut open: on the left the injection unit with the hydraulic injection cylinder, the hopper with pellets and the screw in the heated barrel; in the middle the mould between the fixed and the moving platen on the tie bars, with gate, cavity, cooling channels and ejector pins; on the right the rear platen and the hydraulic clamp cylinder. Over it cards with the projected area and the list of presses and moulds.',
};

await buildFilm(spec, { keys: KEYS, label, stage: join(HERE, 'stage.js'), audit: process.argv.includes('--audit') });
