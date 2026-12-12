// Dev tool, not shipped. Builds the lesson film "Wie schakelt af? / Who trips?" for the lesson eng.switchgear.selectivity
// (level 2 of the topic Beveiliging of Schakelinstallaties en beveiliging). Film split (11 Dec 2026): the old film
// (eng.switchgear.protection) served two lessons; this lesson now has its own film: a short opening on a fault in a street
// cable, selectivity and time grading with the grading margin and the backup protection, and the example of the one wrong
// fuse with the fuse curves. Its sister is films/eng.switchgear.protection. The substation, the street and the stage
// library are shared with it (room.mjs, stage-lib.js).
//
//   node films/eng.switchgear.selectivity/build.mjs            build the page
//   node films/eng.switchgear.selectivity/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.switchgear.selectivity.html: one offline page.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFilm, CAM } from '../eng.switchgear.protection/room.mjs';
import { scene, SEL } from '../eng.switchgear.protection/scenes.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const opening = {
  id: 's1', lesson: SEL, level: 2, still: 0.5, title: { nl: 'Een fout in een straatkabel', en: 'A fault in a street cable' },
  beats: [
    {
      nl: 'Een streng met netstations, en daaronder de straatkabels.', en: 'A feeder with secondary substations, and below them the street cables.', focus: 'feeder',
      say: {
        nl: 'Een streng voedt netstations, en daaronder liggen de straatkabels met hun zekeringen.',
        en: 'A feeder supplies secondary substations, and below them lie the street cables with their fuses.' },
    },
    {
      nl: 'Een fout in één straatkabel: wie moet afschakelen?', en: 'A fault in one street cable: who must trip?', focus: 'feeder',
      say: {
        nl: 'Dan is er een fout in één straatkabel. Welke beveiliging moet afschakelen, en welke zeker niet?',
        en: 'Then there is a fault in one street cable. Which protection must trip, and which must certainly not?' },
    },
  ],
};
const spec = {
  id: SEL,
  title: { nl: 'Wie schakelt af?', en: 'Who trips?' },
  lessons: [SEL],
  strictFocus: true,
  checkScope: { scenes: ['s1', 's2', 's3'], stageFns: [] },
  scenes: [
    opening,
    scene(7, SEL, 2, {
      0: { points: ['t1.1', 't1.2'], say: {
        nl: '{t:Selectiviteit|Selectiviteit} betekent dat alleen de beveiliging het dichtst bij de fout afschakelt. Alles dichter bij de bron blijft aan, dus zo min mogelijk klanten zonder stroom. Een fout in een laagspanningskabel laat zijn zekering in het netstation doorslaan. De middenspanningszekering van de transformator blijft heel, en de vermogensschakelaar in het onderstation ook.',
        en: '{t:Selectivity|Selectivity} means that only the protection closest to the fault trips. Everything closer to the source stays on, so the fewest customers lose power. A fault in a low-voltage cable blows its fuse in the secondary substation. The transformer’s medium-voltage fuse stays intact, and so does the breaker in the substation.' } },
      1: { points: ['t2.1'], say: {
        nl: 'Bij relais is {t:Tijdselectiviteit|tijdselectiviteit} het meest gebruikt. Het dichtstbijzijnde relais is het snelst, en elk relais erboven wacht net wat langer. Zulke relais staan in onderstations, schakelstations en grote klantstations, niet in gewone netstations.',
        en: 'For relays, {t:Time grading|time grading} is the most common method. The closest relay is fastest, and each relay above it waits a little longer. Such relays sit in substations, switching stations and large customer stations, not in ordinary secondary ones.' } },
      2: { points: ['t2.2'], say: {
        nl: 'De extra vertraging per stap heet de {t:Tijdtrap|tijdtrap}. Die is meestal {n:0.3} tot {n:0.4} seconde en dekt de openingstijd van de schakelaar, het naijlen van het relais na de fout en de meetonnauwkeurigheden.',
        en: 'The extra delay per step is the {t:Grading margin|grading margin}, typically {n:0.3} to {n:0.4} seconds. It covers the opening time of the breaker, the run-on of the relay after the fault and the measuring tolerances.' } },
      3: { points: ['t3.1', 't3.2'], say: {
        nl: 'Dat geeft ook {t:Reservebeveiliging|reservebeveiliging}. Opent de dichtstbijzijnde schakelaar niet, dan schakelt de volgende erboven later alsnog af, met meer klanten zonder stroom. De prijs is snelheid, want bij de bron wacht het relais het langst, terwijl daar de foutstroom het hoogst is. Communicerende relais zijn sneller en blijven selectief, maar hoe ver je dat oprekt is omstreden.',
        en: 'That also gives {t:Backup protection|backup protection}. If the closest breaker does not open, the next one up trips later anyway, with more customers off. The price is speed, because near the source the relay waits longest, while the fault current is highest there. Communicating relays are faster and stay selective, but how far to push that is disputed.' } },
    }, [], null, 's2'),
    scene(8, SEL, 2, {
      0: { points: ['t4.1', 't4.2'], cue: { 'Tijd-stroomkarakteristiek': 'fz' }, focus: 'fz',
        nl: 'Stem af op de {t:Tijd-stroomkarakteristiek|tijd-stroomkarakteristiek}: erboven minstens {n:1.6} keer zo groot.',
        en: 'Grade on the {t:Time-current curve|time-current curve}: upstream at least {n:1.6} times larger.',
        say: {
          nl: 'Zekeringen stem je af op grootte en op hun {t:Tijd-stroomkarakteristiek|tijd-stroomkarakteristiek}. Bij laagspanningszekeringen van één type is die erboven als vuistregel minstens zo’n {n:1.6} keer zo groot. De middenspanningszekering leg je met haar karakteristiek naast de laagspanningszekeringen, zodat laagspanning eerst gaat.',
          en: 'Fuses are graded by size and by their {t:Time-current curve|time-current curve}. As a rule of thumb for low-voltage fuses of one type, the upstream one is at least about {n:1.6} times larger. Lay the medium-voltage fuse’s curve beside the low-voltage curves, so low voltage goes first.' } },
      1: { points: ['ex.text.1'] },
      2: { points: ['ex.text.2'] },
      3: { points: ['ex.text.2', 't5.1', 't5.2'], say: {
        nl: 'De oplossing is terug naar {n:250} ampère, en uitzoeken waarom hij steeds doorsloeg. Waarschijnlijk is die kabel overbelast, en moet hij gesplitst of verzwaard worden. Ook een nieuw voedingspunt of een kabelstuk naar een andere ring kan de selectiviteit breken. Dan legt één straatkabel een hele ring met {n:2000} klanten plat. Vraag dus welk apparaat deze fout had moeten afschakelen, en waarom het dat niet deed.',
        en: 'The fix is to go back to {n:250} amps, and to find out why it kept blowing. Probably that cable is overloaded, and must be split or reinforced. A new feed point or a cable section moved to another ring can also break selectivity. Then one street cable takes out a whole ring of {n:2000} customers. So ask which device should have cleared this fault, and why it did not.' } },
    }, [], null, 's3'),
  ],
  skip: [],
};
const label = {
  nl: 'Een veld in een onderstation met de deur van de kabelruimte open: drie kabels met elk een stroomtransformator, de deur van de vermogensschakelaar met een venster, en het beveiligingsrelais. Een streng loopt in een kabelgoot naar een netstation met een RMU, een transformator en een laagspanningsrek met zes zekeringen. Kaarten tonen de selectiviteit langs een streng met de tijdtrap en de zekeringkarakteristieken met het voorbeeld van de verkeerde zekering.',
  en: 'A substation feeder panel with its cable compartment door open: three cables each with a current transformer, the circuit breaker door with a window, and the protection relay. A feeder runs in a cable trench to a secondary substation with an RMU, a transformer and an LV rack with six fuses. Cards show selectivity along a feeder with the grading margin and the fuse curves with the example of the wrong fuse.',
};
await buildFilm(spec, { cams: [CAM[0], CAM[7], CAM[8]], label, stage: join(HERE, 'stage.js'), audit: process.argv.includes('--audit') });
