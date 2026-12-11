// Dev tool, not shipped. Builds the lesson film "De matrijs als gereedschap / The mould as a tool" for the lesson
// eng.moulding.tooling (level 1 of the topic Matrijzen of Spuitgieten). Film split (11 Dec 2026): the old film
// (id eng.moulding.moulds) served four lessons (tooling, mouldparts, mouldcare, newmould) and is retired; this film
// carries every point of the tooling lesson (what a mould is and costs, cold and hot runner with their risks, lead time
// and T1, the shot counter and maintenance, a change and SMED with the worked example and its investment, who pays and
// the logbook). Its sister is films/eng.moulding.mouldparts; mouldcare and newmould became text lessons. The mould and
// the stage library are in films/eng.moulding.moulds (room.mjs, stage-lib.js).
//
//   node films/eng.moulding.tooling/build.mjs            build the page
//   node films/eng.moulding.tooling/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.moulding.tooling.html: one offline page.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFilm, FILM_CAMS } from '../eng.moulding.moulds/room.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const TO = 'eng.moulding.tooling';
const { WHOLE, SPRV, RUNV, CAVV, OPENV, LEFT_M, LEFT_O, FAR } = FILM_CAMS;
const KEYS = [
  [WHOLE, SPRV, RUNV, CAVV, OPENV], // s1 how a mould works
  [LEFT_O, LEFT_M, LEFT_M, LEFT_M], // s2 cold or hot runner
  [LEFT_M, LEFT_M, LEFT_M], // s3 buying and servicing
  [LEFT_M, LEFT_M, LEFT_M, LEFT_M], // s4 faster changes
  [FAR, FAR], // s5 who pays
];
const spec = {
  id: TO,
  title: { nl: 'De matrijs als gereedschap', en: 'The mould as a tool' },
  lessons: [TO],
  checkScope: { scenes: ['s1', 's2', 's3', 's4', 's5'], stageFns: [] },
  scenes: [
    {
      id: 's1', lesson: TO, level: 1, still: 0.5, title: { nl: 'Hoe een matrijs werkt', en: 'How a mould works' },
      beats: [
        { nl: 'Een matrijs: gehard staal in twee helften; eenvoudig vanaf € {n:20000}, groot € {n:100000} tot € {n:300000}.', en: 'A mould: hardened steel in two halves; simple from € {n:20000}, large € {n:100000} to € {n:300000}.', focus: ['parting'], points: ['t1.1'],
          say: { nl: 'Een matrijs is precisiegereedschap van gehard staal. Hij heeft holtes, koelkanalen, uitwerppennen en ontluchting. Hij weegt vaak honderden kilo’s en bestaat uit twee helften die op de deellijn sluiten. Een eenvoudige matrijs kost meestal vanaf twintigduizend euro. Een meervoudige of grote automatrijs al snel honderdduizend tot driehonderdduizend euro.', en: 'A mould is precision tooling of hardened steel. It has cavities, cooling channels, ejector pins and vents. It often weighs hundreds of kilos and has two halves that meet at the parting line. A simple mould usually costs from about twenty thousand euros. A multi-cavity or large automotive mould quickly runs to a hundred to three hundred thousand euros.' } },
        { nl: 'De smelt komt de matrijs in door de aanspuitkegel, een kegelvormig kanaal.', en: 'The melt enters the mould through the sprue, a cone-shaped channel.', focus: ['sprue'],
          say: { nl: 'De smelt komt de matrijs in door de aanspuitkegel, een kegelvormig kanaal. De spuitmond, de neus van de cilinder, zet zich daar tegenaan.', en: 'The melt enters the mould through the sprue, a cone-shaped channel. The nozzle, the nose of the barrel, presses against it.' } },
        { nl: 'Verdeelkanalen brengen hem naar de holtes; het smalle aanspuitpunt laat hem binnen.', en: 'Runners carry it to the cavities; the narrow gate lets it in.', focus: ['runner', 'gate'],
          say: { nl: 'Verdeelkanalen brengen de smelt naar de holtes. Het aanspuitpunt, de smalle ingang van elke holte, laat hem binnen.', en: 'Runners carry the melt to the cavities. The gate, the narrow entrance of each cavity, lets it in.' } },
        { nl: 'Koelwater haalt de warmte weg; heel ondiepe ontluchting laat de lucht eruit.', en: 'Cooling water takes the heat away; very shallow vents let the air out.', focus: ['cool', 'vent'],
          say: { nl: 'Koelwater in het staal haalt de warmte weg. Heel ondiepe sleufjes, de ontluchting, laten de lucht eruit.', en: 'Cooling water in the steel takes the heat away. Very shallow slots, the vents, let the air out.' } },
        { nl: 'De matrijs gaat open; een uitwerppen duwt het product van de kern.', en: 'The mould opens; an ejector pin pushes the part off the core.', focus: ['pins'],
          say: { nl: 'Dan gaat de matrijs open. Een uitwerppen duwt het product van de kern.', en: 'Then the mould opens. An ejector pin pushes the part off the core.' } },
      ],
    },
    {
      id: 's2', lesson: TO, level: 1, still: 0.5, title: { nl: 'Koud of heet kanaal', en: 'Cold or hot runner' },
      beats: [
        { nl: 'Een {t:Koudkanaal|koudkanaal} stolt mee en wordt met de producten uitgeworpen.', en: 'A {t:Cold runner|cold runner} sets with the parts and is ejected with them.', cue: { Koudkanaal: 'cold' }, focus: ['cold'], points: ['t2.1'],
          say: { nl: 'Het aanspuitsysteem is het kanalenstelsel dat de kunststof van de spuitmond naar de holtes brengt. Een {t:Koudkanaal|koudkanaal} stolt mee met de producten en wordt uitgeworpen, als afval of maalgoed.', en: 'The runner system is the network of channels that brings the plastic from the nozzle to the cavities. A {t:Cold runner|cold runner} sets along with the parts and is ejected, as waste or regrind.' } },
        { nl: 'Een {t:Heetkanaal|heetkanaal} houdt de smelt vloeibaar in een verwarmd verdeelblok.', en: 'A {t:Hot runner|hot runner} keeps the melt molten in a heated manifold.', cue: { Heetkanaal: 'hot' }, focus: ['hot'], points: ['t2.2'],
          say: { nl: 'Een {t:Heetkanaal|heetkanaal} houdt de kunststof vloeibaar in de matrijs, in een verwarmd verdeelblok. Dat is een stalen blok met kanalen en verwarming.', en: 'A {t:Hot runner|hot runner} keeps the plastic molten in the mould, in a heated manifold. That is a steel block with channels and heating.' } },
        { nl: 'Geen aanspuitafval en vaak een kortere cyclus, maar een duurdere matrijs.', en: 'No runner waste and often a shorter cycle, but a dearer mould.', focus: ['hot', 'cold'], points: ['t2.2'],
          say: { nl: 'Er blijft geen aanspuitafval over en de cyclus is vaak korter. Maar de matrijs is duurder.', en: 'There is no runner waste and the cycle is often shorter. But the mould is dearer.' } },
        { nl: 'Meer dat kapot kan: een verwarmingszone kan doorbranden en het blok kan lekken.', en: 'More can fail: a heating zone can burn out and the block can leak.', focus: ['hot'], points: ['t2.2'],
          say: { nl: 'En er is meer dat kapot kan. Elke verwarmingszone, een apart geregeld verwarmingselement, kan doorbranden. Ook het blok kan lekken.', en: 'And more can fail. Each heating zone, a separately controlled heating element, can burn out. The block can also leak.' } },
      ],
    },
    {
      id: 's3', lesson: TO, level: 1, still: 0.5, title: { nl: 'Kopen en onderhouden', en: 'Buying and servicing' },
      beats: [
        { nl: 'Een nieuwe matrijs: meestal {n:10} tot {n:16} weken, dan {t:T1}, de eerste proef.', en: 'A new mould: typically {n:10} to {n:16} weeks, then {t:T1}, the first trial.', cue: { T1: 't1' }, focus: ['t1'], points: ['t1.2'],
          say: { nl: 'De levertijd is meestal {n:10} tot {n:16} weken, plus proefspuitingen. {t:T1} is de eerste proef, de eerste shots uit de nieuwe matrijs. Na correcties volgen T2 en T3, tot de klant de producten vrijgeeft.', en: 'The lead time is usually {n:10} to {n:16} weeks, plus trial shots. {t:T1} is the first trial, the first shots from the new mould. After corrections come T2 and T3, until the customer releases the parts.' } },
        { nl: 'De {t:Shotteller|shotteller} telt elke cyclus: zo weet je wanneer hij aan de beurt is.', en: 'The {t:Shot counter|shot counter} counts every cycle, so you know when it is due.', cue: { Shotteller: 'counter' }, focus: ['counter'], points: ['t3.2'],
          say: { nl: 'De {t:Shotteller|shotteller} is een teller op de matrijs die er bij elke cyclus één bijtelt. Zo weet je wanneer onderhoud aan de beurt is. Een productiematrijs van gehard staal wordt vaak gebouwd voor een miljoen shots of meer.', en: 'The {t:Shot counter|shot counter} is a counter on the mould that adds one every cycle. That tells you when maintenance is due. A production mould of hardened steel is often built for a million shots or more.' } },
        { nl: '{t:Preventief onderhoud|Preventief onderhoud}: meestal elke {n:50000} tot {n:100000} shots.', en: '{t:Preventive maintenance|Preventive maintenance}: typically every {n:50000} to {n:100000} shots.', cue: { 'Preventief onderhoud': 'pm' }, focus: ['pm', 'vent', 'pins'], points: ['t3.1', 't3.2'],
          say: { nl: '{t:Preventief onderhoud|Preventief onderhoud} is gepland voordat de matrijs stukgaat, meestal elke vijftigduizend tot honderdduizend shots. Dan maak je de ontluchting schoon, check je de uitwerppennen, ontkalk je de koelkanalen en controleer je de deellijn. Onderhoud overslaan zie je later terug als braam, short shots en langere cycli.', en: '{t:Preventive maintenance|Preventive maintenance} is planned before the mould breaks down, usually every fifty thousand to a hundred thousand shots. Then you clean the vents, check the ejector pins, descale the cooling channels and inspect the parting line. Skipping maintenance shows up later as flash, short shots and longer cycles.' } },
      ],
    },
    {
      id: 's4', lesson: TO, level: 1, still: 0.5, title: { nl: 'Sneller wisselen', en: 'Faster changes' },
      beats: [
        { nl: 'Een matrijswissel duurt meestal {n:1} tot {n:2} uur.', en: 'A mould change usually takes {n:1} to {n:2} hours.', focus: null, points: ['t4.1'],
          say: { nl: 'Een matrijswissel duurt meestal een tot twee uur. Je koppelt water en heetkanaal los en takelt de matrijs eruit. Dan span je de nieuwe op, warm je hem op en laat je de eerste producten goedkeuren.', en: 'A mould change usually takes one to two hours. You disconnect water and hot runner and hoist the mould out. Then you clamp the new one, heat it up and have the first parts approved.' } },
        { nl: 'Met {t:SMED} vaak {n:15} tot {n:30} minuten.', en: 'With {t:SMED} often {n:15} to {n:30} minutes.', cue: { SMED: 'smed' }, focus: ['smed'], points: ['t4.2'],
          say: { nl: 'Met {t:SMED}, single-minute exchange of die, breng je dat naar {n:15} tot {n:30} minuten. Je warmt de volgende matrijs voor en gebruikt standaard opspanplaten, zodat elke matrijs op dezelfde manier vastgaat. Snelkoppelingen voor water en stroom helpen ook. En alles wat kan, doe je al terwijl de pers nog draait.', en: 'With {t:SMED}, single-minute exchange of die, you bring that down to {n:15} to {n:30} minutes. You pre-heat the next mould and use standard clamp plates, so every mould is fixed the same way. Quick couplings for water and power also help. And everything that can be done, you do while the press is still running.' } },
        { nl: '{n:40} wissels van {n:90} naar {n:30} minuten: {n:40} uur per week vrij.', en: '{n:40} changes from {n:90} to {n:30} minutes: {n:40} hours a week freed.', focus: ['smed'], points: ['ex.text.1'], read: { nl: '{n:40} uur × € {n:60} = € {n:2400} per week', en: '{n:40} h × € {n:60} = € {n:2400} a week' },
          say: { nl: 'Een spuitgieterij doet {n:40} matrijswissels per week van {n:90} minuten, dat is {n:60} uur perstijd. Een SMED-project brengt ze naar {n:30} minuten en bespaart {n:40} uur per week. Bij een machinetarief van € {n:60} per uur is dat € {n:2400} per week, of zo’n honderdtienduizend euro per jaar.', en: 'A moulding shop does {n:40} mould changes a week of {n:90} minutes, which is {n:60} hours of press time. A SMED project brings them to {n:30} minutes and saves {n:40} hours a week. At a machine rate of € {n:60} an hour that is € {n:2400} a week, or about a hundred and ten thousand euros a year.' } },
        { nl: 'Snelkoppelingen en opspanplaten € {n:40000}, voorwarmstation € {n:15000}: terugverdiend in {n:23} weken.', en: 'Quick couplings and clamp plates € {n:40000}, pre-heat station € {n:15000}: paid back in {n:23} weeks.', focus: ['smed'], points: ['ex.text.2'], read: { nl: '€ {n:55000} / € {n:2400} ≈ {n:23} weken', en: '€ {n:55000} / € {n:2400} ≈ {n:23} weeks' },
          say: { nl: 'De investering is snelkoppelingen en opspanplaten voor veertigduizend euro en een voorwarmstation voor vijftienduizend. Samen vijfenvijftigduizend euro. Dat verdien je terug in zo’n {n:23} weken, ongeveer een half jaar. En kleinere series worden mogelijk.', en: 'The investment is quick couplings and clamp plates for forty thousand euros and a pre-heat station for fifteen thousand. Together fifty-five thousand euros. You earn that back in about {n:23} weeks, roughly half a year. And smaller runs become possible.' } },
      ],
    },
    {
      id: 's5', lesson: TO, level: 1, still: 0.5, title: { nl: 'Wie betaalt en wie houdt het bij', en: 'Who pays and who keeps the log' },
      beats: [
        { nl: 'De klant betaalt de matrijs meestal en is eigenaar; de spuitgieter bewaart en onderhoudt hem.', en: 'The customer usually pays for the mould and owns it; the moulder stores and maintains it.', focus: null, points: ['t5.1'],
          say: { nl: 'Meestal betaalt de klant de matrijs en is hij eigenaar. De spuitgieter bewaart en onderhoudt hem. Dat geeft een discussie die engineers goed kennen. Wie betaalt een versleten deellijn of een kapotte schuif, een verschuivend stalen blok in de matrijs? Het onderhoud, of de klant als eigenaar?', en: 'Usually the customer pays for the mould and owns it. The moulder stores and maintains it. That gives an argument engineers know well. Who pays for a worn parting line or a broken slide, a shifting steel block in the mould? The maintenance, or the customer as owner?' } },
        { nl: 'Leg het vast in het contract en houd per matrijs een logboek bij.', en: 'Fix it in the contract and keep a logbook for each mould.', focus: null, points: ['t5.2'],
          say: { nl: 'Goede bedrijven leggen het vast in het contract. En ze houden per matrijs een logboek bij met shots, reparaties en reservedelen. Een scherpe vraag is waar deze matrijs staat in zijn levensduur, en wat de volgende grote reparatie is.', en: 'Good companies fix it in the contract. And they keep a logbook for each mould with shots, repairs and spare parts. A sharp question is where this mould stands in its life, and what the next big repair is.' } },
      ],
    },
  ],
  skip: [],
};

const label = {
  nl: 'Een matrijs met twee holtes in doorsnede, zoals hij in een liggende pers hangt: links de spuitmond van de machine en de vaste helft, rechts de bewegende helft met uitwerppennen en klemplaat, een schuif met schuine pen, koelkanalen en ontluchting. Kaarten tonen koud- en heetkanaal, de levertijd tot T1, de shotteller met het onderhoud en een matrijswissel met SMED.',
  en: 'A two-cavity mould in section, as it hangs in a horizontal press: on the left the machine’s nozzle and the fixed half, on the right the moving half with ejector pins and clamp plate, a slide with an angled pin, cooling channels and vents. Cards show cold and hot runner, the lead time to T1, the shot counter with maintenance and a mould change with SMED.',
};
await buildFilm(spec, { keys: KEYS, label, stage: join(HERE, 'stage.js'), audit: process.argv.includes('--audit') });
