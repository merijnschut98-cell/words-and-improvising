// Dev tool, not shipped. Builds the lesson film "Loadflow in gewone woorden / A load flow in plain words" for the lesson
// eng.gridplanning.loadflow (level 2 of the topic Belasting en prognose of Netplanning en de energietransitie). Film
// split (11 Dec 2026): the old film (this id, "Loadflow en N-1") served two lessons; the head lesson keeps the id and
// carries every point of the loadflow lesson: the one question a load flow answers, the rating of a cable and its rule
// of thumb, the feeder against the station, the voltage and the band, the two worst moments and the worked example of
// the food factory. Its sister is films/eng.gridplanning.redundancy (N-1). The street, the substation and the stage
// library are in this folder (room.mjs, stage-lib.js); scenes.mjs holds the old scenes the two films pick from.
//
//   node films/eng.gridplanning.loadflow/build.mjs            build the page
//   node films/eng.gridplanning.loadflow/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.gridplanning.loadflow.html: one offline page.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFilm, CAM } from './room.mjs';
import { scene, LF } from './scenes.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const spec = {
  id: LF,
  title: { nl: 'Loadflow in gewone woorden', en: 'A load flow in plain words' },
  lessons: [LF],
  checkScope: { scenes: ['s1', 's2', 's3', 's4', 's5'], stageFns: [] },
  scenes: [
    scene(0, LF, 2, {
      1: { points: ['t1.1'] },
      2: { points: ['t1.2'], say: {
        nl: 'Per kabel en trafo krijg je twee getallen terug. De {t:Belasting|belasting} is de stroom in procent van wat hij mag dragen, en de spanning staat in procent van nominaal. Rood is boven {n:100} procent of buiten de band.',
        en: 'Per cable and transformer you get two numbers back. The {t:Loading|loading} is the current as a percentage of what it may carry, and the voltage is a percentage of nominal. Red is above {n:100} percent or outside the band.' } },
    }),
    scene(1, LF, 2, {
      0: { points: ['t2.1'], say: {
        nl: '{t:Belastbaarheid|Belastbaarheid} is de stroom die een kabel of trafo continu draagt zonder te warm te worden. Bij een kabel hangt dat af van de doorsnede, de grondsoort, de grondtemperatuur en de kabels ernaast.',
        en: '{t:Rating|Rating} is the current a cable or transformer carries continuously without overheating. For a cable it depends on cross-section, soil type, soil temperature and nearby cables.' } },
      1: { points: ['t2.2'],
        nl: 'Vuistregel: een aluminium MS-kabel ({n:10} of {n:20} kV) draagt grofweg {n:250} tot {n:300} A, zo’n {n:4} tot {n:5} MVA.',
        en: 'Rule of thumb: an aluminium MV cable ({n:10} or {n:20} kV) carries roughly {n:250} to {n:300} A, about {n:4} to {n:5} MVA.',
        say: {
          nl: 'Als vuistregel draagt een gangbare aluminium middenspanningskabel voor {n:10} of {n:20} kilovolt grofweg {n:250} tot {n:300} ampère. Op {n:10} kilovolt is dat zo’n {n:4} tot {n:5} megavoltampère, ongeveer evenveel megawatt.',
          en: 'As a rule of thumb a common aluminium medium-voltage cable for {n:10} or {n:20} kilovolts carries roughly {n:250} to {n:300} amps. At {n:10} kilovolts that is about {n:4} to {n:5} megavolt amperes, about as many megawatts.' } },
      2: { points: ['t2.2'], say: {
        nl: 'Bij een bekend vermogen hoort een bekende stroom. {n:2.5} megavoltampère op {n:10} kilovolt is zo’n {n:144} ampère. Dat getal heb je nodig om een aanvraag naast de belastbaarheid van de kabel te leggen.',
        en: 'A known power goes with a known current. {n:2.5} megavolt amperes at {n:10} kilovolts is about {n:144} amps. You need that number to set a request next to the rating of the cable.' } },
    }),
    scene(2, LF, 2, {
      0: { points: ['t4.1'], say: {
        nl: 'Deze kabel is een {t:Streng|streng}, één uitgaande route uit het onderstation met netstations erop.',
        en: 'This cable is a {t:Feeder|feeder}, one outgoing route from the substation with stations on it.' } },
      1: { points: ['t4.1'], say: {
        nl: 'De stationstrafo draagt de som van strengen die niet tegelijk pieken. Eén streng met een bedrijventerrein of drie zonneparken zit op {n:100} procent terwijl de rest op {n:40} zit.',
        en: 'The station transformer carries the sum of feeders that do not peak together. One feeder with a business park or three solar farms sits at {n:100} percent while the rest sit at {n:40}.' } },
      2: { points: ['t4.2'] },
    }),
    scene(3, LF, 2, {
      0: { points: ['t3.1'] },
      1: { points: ['t3.1'] },
      2: { points: ['t3.2'], say: {
        nl: 'Bij de klant moet het gemiddelde over tien minuten vrijwel altijd tussen {n:207} en {n:253} volt blijven, volgens EN 50160. Dat is {n:230} volt plus of min {n:10} procent, de {t:Spanningsband|spanningsband}.',
        en: 'At the customer the ten-minute average must nearly always stay between {n:207} and {n:253} volts, under a European standard. That is {n:230} volts plus or minus {n:10} percent, the {t:Voltage band|voltage band}.' } },
      3: { points: ['t3.2'] },
      4: { points: ['t5.1'], say: {
        nl: 'Er zijn twee slechtste momenten. Voor afname is dat de winteravondpiek, met warmtepompen, laadpalen en weinig zon. Voor invoeding is het een zonnige voorjaarsmiddag met weinig verbruik.',
        en: 'There are two worst moments. For offtake it is the winter evening peak, with heat pumps, chargers and little sun. For feed-in it is a sunny spring afternoon with low demand.' } },
      5: { points: ['t5.2'], say: {
        nl: 'Dat geeft afnamecongestie en invoedingscongestie. Vraag in elk overleg wat hier maatgevend is, afname of invoeding.',
        en: 'That gives offtake congestion and feed-in congestion. In every meeting ask which one is decisive here, offtake or feed-in.' } },
    }),
    scene(4, LF, 2, {
      0: { points: ['ex.text.1'] },
      1: { points: ['ex.text.1'], say: {
        nl: 'Een fabriek van voedingsmiddelen aan het eind vraagt er {n:2.5} megavoltampère bij, vooral ’s avonds. Sales zegt dat het station amper half vol is.',
        en: 'A food factory at the end wants {n:2.5} megavolt amperes more, mostly in the evenings. Sales says the station is barely half full.' } },
      2: { points: ['ex.text.2'], say: {
        nl: 'Die fabriek vraagt zo’n {n:144} ampère. De streng komt dan op {n:354} ampère, {n:118} procent van wat hij mag dragen. De streng is de beperking, niet het station. Controleer daarna de spanning aan het eind.',
        en: 'That factory asks for about {n:144} amps. The feeder then peaks at {n:354} amps, {n:118} percent of what it may carry. The feeder is the limit, not the station. Then check the voltage at the end.' } },
      3: { points: ['ex.text.2'], say: {
        nl: 'Er zijn drie opties. Het normaal openpunt verleggen, de open schakelaar naar de buurstreng, zodat die een deel overneemt. Een eigen kabel vanaf het station. Of tot de verzwaring non-firm aanbieden, dus terugregelbaar, of buiten de avondpiek.',
        en: 'There are three options. Move the normally open point, the open switch to the next feeder, so it takes some load. A dedicated cable from the station. Or until the reinforcement offer it non-firm, so it can be curtailed, or outside the evening peak.' } },
    }),
  ],
  skip: [],
};
const label = {
  nl: 'Een maquette van een stuk net: links een onderstation van hoog- naar middenspanning met twee vermogenstransformatoren in olieopvangbakken, de middenspanningsinstallatie en de rail op isolatoren. Een middenspanningsstreng loopt langs de stoep naar een netstation met open deuren en verder naar een fabriek met koelunits aan het eind van de straat; vanuit het netstation voedt een laagspanningskabel drie rijtjeshuizen met zonnepanelen, een warmtepomp en een omvormer. Kaarten tonen de loadflow van de streng, de belastbaarheid van een kabel, het station tegenover zijn strengen, het spanningsverloop met de spanningsband, de twee slechtste momenten en het rekenvoorbeeld van de fabriek.',
  en: 'A model of a piece of grid: on the left a substation from high to medium voltage with two power transformers in oil bunds, the medium-voltage switchgear and the busbar on insulators. A medium-voltage feeder runs along the pavement to a distribution substation with open doors and on to a factory with cooling units at the end of the street; from the distribution substation a low-voltage cable feeds three terraced houses with solar panels, a heat pump and an inverter. Cards show the feeder’s load flow, a cable’s rating, the station against its feeders, the voltage profile with the voltage band, the two worst moments and the factory example.',
};
await buildFilm(spec, { cams: CAM.slice(0, 5), label, stage: join(HERE, 'stage.js'), audit: process.argv.includes('--audit') });
