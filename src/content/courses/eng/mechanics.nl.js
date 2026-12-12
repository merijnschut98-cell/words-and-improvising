// eng.mechanics (NL): Materialen en sterkte, 4 onderwerpen × 4 niveaus: krachten, momenten en spanning; materiaalsterkte en beproeving; vermoeiing en breuk; warmtebehandeling en materiaalkeuze.
export default {
  lessons: [
    // Onderwerp: Krachten, momenten en spanning
    {
      id: 'eng.mechanics.forces',
      gist: 'Gewicht is massa × 9,81 m/s² en een moment is kracht × arm; dynamische en stootbelastingen kunnen een veelvoud van het statische gewicht zijn.',
      title: 'Kracht, gewicht en moment',
      pre: [
        {
          q: 'Een kist met een massa van 100 kg hangt stil aan een haak. Hoe groot is de kracht op de haak ongeveer?',
          options: [
            'Ongeveer 10.000 N',
            'Ongeveer 10 N',
            'Ongeveer 100 N (0,1 kN)',
            'Ongeveer 1.000 N (1 kN)',
          ],
          answer: 'Ongeveer 1.000 N (1 kN)',
          why: 'Gewicht = massa × 9,81 m/s²: 100 × 9,81 = 981 N, ongeveer 1 kN.',
        },
      ],
      parts: [
        {
          id: 'weight',
          title: 'Massa, gewicht en newton',
          teach: [
            'Kracht is duwen of trekken, en meet je in newton (N). Massa is hoeveel materiaal er is, in kilogram. Gewicht is de kracht die de zwaartekracht op een massa uitoefent: massa × 9,81 m/s². Een kist van 100 kg trekt dus met zo’n 981 N aan zijn haak; engineers ronden af naar “1 kN per 100 kg” (een kilonewton, kN, is 1.000 N).\n\nTekeningen en datasheets geven belastingen (loads), de krachten die een onderdeel moet dragen, in N of kN.',
          ],
          why: [
            'De aarde trekt aan elke kilogram met dezelfde kracht, zo’n 9,81 N. Dubbele massa geeft dus een dubbele trek. Gewicht is daarom een kracht die met de massa meegroeit, geen eigenschap van het materiaal.',
          ],
          simpler: [
            'Denk aan een boodschappentas. Wat erin zit, is de hoeveelheid spullen: de massa. Hoe hard de tas aan je hand trekt, is het gewicht. Op de maan zit er evenveel in, maar hij trekt veel minder.',
          ],
          ask: ['r0'],
        },
        {
          id: 'moment',
          title: 'Moment: kracht maal arm',
          teach: [
            'Een moment is een draaiende kracht: kracht × arm, de afstand van het draaipunt tot waar de kracht aangrijpt. Bij motoren heet het meestal koppel. Met 200 N duwen aan een sleutel van 0,25 m geeft 50 Nm (newtonmeter).\n\nVerdubbel de arm en je hebt de helft van de kracht nodig voor hetzelfde moment. Bouten worden aangehaald op een voorgeschreven moment, motoren leveren koppel aan hun as, en een tandwielkast (gearbox) ruilt toerental in voor koppel: langzamer eruit, meer koppel.',
          ],
          why: [
            'Een hefboom vergroot je kracht. Aan het eind van een lange arm duw je minder hard voor hetzelfde draaieffect. Het draaieffect hangt dus af van hoe ver je van het draaipunt duwt, niet alleen van hoe hard.',
          ],
          simpler: [
            'Denk aan een deur. Duw je vlak bij de scharnieren, dan kost het veel kracht. Duw je aan de rand, bij de klink, dan gaat hij makkelijk open. Hoe verder van het draaipunt, hoe minder kracht je nodig hebt.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'balance',
          title: 'Evenwicht: wat draagt elke steun?',
          teach: [
            'Een onderdeel dat niet beweegt, is in evenwicht: al zijn krachten en momenten heffen elkaar op. Met die simpele regel rekenen engineers uit wat elke steun, bout of lager (bearing) draagt.\n\nEen last precies in het midden van een balk op twee steunpunten zet de helft van zijn gewicht op elke steun. Schuif hem dicht naar één steun en die draagt bijna alles. Het totaal blijft gelijk; de verdeling verandert.',
          ],
          why: [
            'Beweegt iets niet, dan duwen en trekken alle krachten precies tegen elkaar in. Wat de last naar beneden duwt, moeten de steunen samen omhoog duwen. Hoe dat over de steunen verdeeld is, volgt uit waar de last ligt.',
          ],
          simpler: [
            'Denk aan een plank die je met een vriend draagt, met een zware emmer erop. Staat de emmer in het midden, dan voel je allebei hetzelfde. Staat hij vlak bij jou, dan voel jij bijna alles en je vriend bijna niets.',
          ],
          ask: ['r2'],
        },
        {
          id: 'kinds',
          title: 'Statisch, dynamisch en stoot',
          teach: [
            'Belastingen zijn er in soorten, en elke soort heeft een bekend voorbeeld. Een statische belasting is constant, zoals een tank op zijn poten. Een dynamische belasting verandert in de tijd, zoals een persslag of een trillende motor. Een stootbelasting (impact load) is een plotselinge klap: een vallende last, een noodstop.\n\nDynamische en stootbelastingen kunnen een veelvoud van het statische gewicht zijn. Ontwerpers vermenigvuldigen het gewicht met een dynamische factor, vaak tussen 1,1 en 2. Zegt iemand “het weegt maar 200 kg”, vraag dan hoe het belast wordt.',
          ],
          why: [
            'Een last die plotseling komt, krijgt geen tijd om rustig op te bouwen: het onderdeel moet hem in één keer opvangen. Een wisselende last duwt het onderdeel steeds opnieuw. Dezelfde massa kan zo veel harder belasten dan wanneer hij stilstaat.',
          ],
          simpler: [
            'Denk aan een rugzak. Sta je stil, dan drukt hij rustig op je schouders. Loop je, dan stuitert hij bij elke stap mee en voel je steeds extra trek. Spring je van een trede af, dan voel je een klap die veel groter is dan zijn gewicht.',
          ],
          pictures: [
            {
              id: 'eng.mechanics.forces.loads',
              alt: 'Tabel met drie soorten belasting en een voorbeeld van elk: statisch, dynamisch en stoot.',
            },
          ],
          ask: ['r3'],
        },
        {
          id: 'lift',
          title: 'Hijsmiddelen en de werklast',
          teach: [
            'Hijsmiddelen zoals stroppen (slings), sluitingen (shackles: U-beugels met een bout) en takels hebben een werklast (WLL): de maximale last die ze bij normaal gebruik mogen heffen, op een label of ingeslagen in het onderdeel. De breuklast ligt een paar keer hoger, meestal 4 à 7 keer, maar die marge is niet voor jou.\n\nEen veelgemaakte fout: de hoek van de stroppen vergeten: met twee poten die 120° uit elkaar staan, draagt elke poot de volle last. Vraag op de vloer: waar zit het WLL-label, en wie heeft de hoek gecheckt?',
          ],
          why: [
            'Een schuine poot van een strop moet naast omhoog ook zijwaarts trekken. Hoe schuiner de poot staat, hoe harder hij moet trekken om de last te dragen. Daarom draagt elke poot meer dan zijn eigen deel van het gewicht.',
          ],
          simpler: [
            'Denk aan een hangmat tussen bomen. Hang je hem strak, dan trekken de touwen veel harder aan de bomen dan wanneer hij ver doorzakt. Stroppen die wijd uit elkaar staan, worden zo ook zwaarder belast dan de last zelf doet vermoeden.',
          ],
          ask: ['r4'],
        },
        {
          id: 'motor',
          title: 'Een motor aan de muur',
          pictures: [
            {
              id: 'eng.mechanics.forces.moment',
              alt: 'Stroomschema van het voorbeeld: gewicht 490 N, moment bij de muur 196 Nm, en bij 0,8 m uit de muur 392 Nm.',
            },
          ],
          example: {
            kind: 'worked',
            text: 'Een motor van 50 kg hangt aan een wandconsole, met zijn zwaartepunt 0,4 m van de muur. Gewicht: 50 × 9,81 = 490 N. Het moment bij de muur: 490 N × 0,4 m = 196 Nm, en de bovenste bouten vangen dat op als trek.\n\nIn een nieuw ontwerp schuift de motor naar 0,8 m: het moment verdubbelt naar 392 Nm, met dezelfde motor. Omdat de motor trilt, rekent de engineer er ook nog een factor voor de dynamische belasting bovenop. Het gewicht veranderde niet; de arm en de manier van belasten wel.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Het is maar vijftig kilo, maar hij hangt tachtig centimeter uit de muur en hij trilt. Reken die bouten na.”',
      recall: [
        {
          q: 'Een last heeft een massa van 250 kg. Met g = 9,81 m/s²: wat is het gewicht, in newton?',
          number: 2452.5,
          tolerance: 10,
          unit: 'N',
          hint: 'Vermenigvuldig de massa in kg met de valversnelling.',
          why: '250 × 9,81 = 2.452,5 N.',
        },
        {
          q: 'Een bout moet met 60 Nm worden aangedraaid. De monteur pakt een sleutel die twee keer zo lang is. Wat klopt?',
          options: [
            'Het moment op de bout wordt twee keer zo groot',
            'Hij heeft twee keer zoveel kracht nodig',
            'Er verandert niets, want het moment hangt niet van de sleutel af',
            'Hij haalt hetzelfde moment met ongeveer de helft van de kracht',
          ],
          answer: 'Hij haalt hetzelfde moment met ongeveer de helft van de kracht',
          why: 'Moment is kracht maal arm. Met een arm die twee keer zo lang is, is voor hetzelfde moment de helft van de kracht genoeg.',
        },
        {
          q: 'Een balk ligt op twee steunpunten. Een zware last ligt vlak bij het linker steunpunt. Wat gebeurt er met de krachten op de steunpunten?',
          options: [
            'Het linker steunpunt draagt bijna de hele last, het rechter bijna niets',
            'Beide steunpunten blijven de helft van de last dragen',
            'Het rechter steunpunt draagt het meest, want het is verder weg',
            'Samen dragen ze minder dan de last, want de balk draagt zelf mee',
          ],
          answer: 'Het linker steunpunt draagt bijna de hele last, het rechter bijna niets',
          why: 'Samen moeten de steunen de hele last dragen. Ligt de last vlak bij één steun, dan draagt die bijna alles; het totaal blijft gelijk.',
        },
        {
          q: 'Een pers slaat de hele dag één keer per seconde op een onderdeel. Wat voor belasting is dat voor het persframe?',
          options: ['Statisch', 'Dynamisch', 'Geen belasting', 'Alleen een gewichtsbelasting'],
          answer: 'Dynamisch',
          why: 'De belasting verandert bij elke slag; steeds wisselende belastingen zijn dynamisch.',
        },
        {
          q: 'Een ploeg hijst een machinedeel met een strop met twee poten. Welke vragen horen bij een goede controle vooraf? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Wat is de werklast (WLL) op het label?',
            'Hoeveel kWh gebruikt de takel per jaar?',
            'Welke hoek maken de twee poten met elkaar?',
            'Hoe oud is de verf op de haak?',
            'Wie heeft het label en de hoek gecontroleerd?',
            'Hoe zwaar is de last die eraan hangt?',
          ],
          answers: [
            'Wat is de werklast (WLL) op het label?',
            'Welke hoek maken de twee poten met elkaar?',
            'Wie heeft het label en de hoek gecontroleerd?',
            'Hoe zwaar is de last die eraan hangt?',
          ],
          why: 'De werklast op het label en de hoek van de poten bepalen wat de stroppen dragen, en iemand moet dat gecontroleerd hebben. Energiegebruik en verf zeggen niets over de draagkracht.',
        },
        {
          q: 'Zet de stappen op volgorde om te beoordelen of een wandconsole een trillende motor aankan.',
          kind: 'order',
          items: [
            'Bereken het gewicht van de motor',
            'Vermenigvuldig het gewicht met de afstand tot de muur: dat is het moment',
            'Reken er een dynamische factor voor de trilling bovenop',
            'Vergelijk het resultaat met wat de bouten en de muur aankunnen',
          ],
          why: 'Je begint bij het gewicht, maakt er met de arm een moment van, telt de trilling mee en vergelijkt het resultaat met wat de bevestiging aankan.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke grootheid aan haar eenheid.',
          kind: 'match',
          pairs: [
            ['Massa', 'Kilogram (kg)'],
            ['Gewicht, een kracht', 'Newton (N)'],
            ['Moment', 'Newtonmeter (Nm)'],
            ['Duizend newton', 'Kilonewton (kN)'],
          ],
          why: 'Massa meet je in kilogram, een kracht zoals gewicht in newton, een moment in newtonmeter en duizend newton is een kilonewton.',
        },
      ],
      situation: {
        scene: 'Je zit bij een fabriek waar onderhoud een nieuwe elektrische takel van 400 kg aan een bestaande dakligger wil hangen, “want de oude was 300 kg en dat ging ook goed”.',
        ask: 'Wat vraag je voordat hij wordt opgehangen?',
        model: 'Voor welke belasting is de ligger ontworpen, en wie heeft dat nagerekend? De takel weegt 400 kg, maar wat gaat hij daarbovenop tillen, en hoe hard kan een last afremmen of slingeren: de dynamische belasting kan flink boven het statische gewicht liggen. Waar op de ligger hangt hij: bij een steunpunt of midden in de overspanning, de afstand tussen de steunpunten? En wat is de werklast (WLL) van ligger en takel? Iemand die daarvoor bevoegd is moet de berekening aftekenen.',
        rubric: [
          'Vraagt naar de toelaatbare belasting van de ligger en een berekening, niet naar een vergelijking met de oude takel',
          'Telt de gehesen last en dynamische effecten mee, niet alleen het gewicht van de takel',
          'Vraagt waar in de overspanning de last hangt',
        ],
      },
      sayIt: 'Leg een productieleider in 60 seconden het verschil uit tussen massa, gewicht en moment.',
      terms: [
        {
          term: 'Newton',
          def: 'Eenheid van kracht (N); 100 kg weegt ongeveer 1.000 N, oftewel 1 kN.',
        },
        {
          term: 'Moment',
          def: 'Draaiende kracht: kracht × arm, in Nm. Bij motoren heet het koppel.',
        },
        {
          term: 'Evenwicht',
          def: 'Alle krachten en momenten op een onderdeel dat niet beweegt heffen elkaar op; zo reken je uit wat elke steun draagt.',
        },
        {
          term: 'Statische belasting',
          def: 'Een belasting die constant blijft, zoals een tank op zijn poten.',
        },
        {
          term: 'Dynamische belasting',
          def: 'Een belasting die in de tijd verandert; kan een veelvoud van het statische gewicht zijn.',
        },
        {
          term: 'Werklast (WLL)',
          def: 'De maximale last die een hijsmiddel bij normaal gebruik mag dragen, aangegeven op het hijsmiddel.',
        },
      ],
    },
    {
      id: 'eng.mechanics.stress',
      gist: 'Spanning (F / A, in MPa) bepaalt of een onderdeel bezwijkt; stijfheid is iets anders dan sterkte, want sterker staal heeft bijna dezelfde E.',
      film: 'eng.mechanics.stress',
      title: 'Spanning, rek en stijfheid',
      pre: [
        {
          q: 'Twee staven met dezelfde diameter, één van staal en één van aluminium, dragen dezelfde trekkracht. Allebei blijven ze elastisch. Welke rekt het meest uit?',
          options: [
            'De aluminium staaf',
            'De stalen staaf',
            'Allebei precies evenveel',
            'Geen van beide: elastisch is geen rek',
          ],
          answer: 'De aluminium staaf',
          why: 'Aluminium is ongeveer een derde zo stijf als staal (E zo’n 70.000 tegen 210.000 MPa).',
        },
      ],
      parts: [
        {
          id: 'sigma',
          title: 'Spanning: kracht per oppervlak',
          teach: [
            'Spanning is kracht per oppervlak: σ = F / A. Het oppervlak is de doorsnede: het vlak dat je ziet als je het onderdeel recht doorzaagt. Spanning meet je in N/mm², en dat is hetzelfde als MPa (megapascal). Let op: hier gaat het om mechanische spanning, niet om elektrische (voltage). 10 kN trek op een staaf met een doorsnede van 100 mm² geeft 100 MPa.\n\nSpanning, niet kracht, bepaalt of een onderdeel bezwijkt: dezelfde kracht is onschuldig voor een dikke staaf en fataal voor een dunne.',
          ],
          why: [
            'Dezelfde kracht verdeelt zich over het oppervlak van de doorsnede. Is dat oppervlak klein, dan draagt elk stukje materiaal veel en bezwijkt het daar. Daarom beslist de kracht per oppervlak, en niet de kracht alleen.',
          ],
          simpler: [
            'Denk aan naaldhakken. Iemand op naaldhakken zakt door een zachte vloer, terwijl een olifant er met brede voeten niet doorheen zakt, hoewel de olifant veel zwaarder is. Dezelfde kracht op een klein vlak is voor het materiaal veel zwaarder dan verdeeld over een groot vlak.',
          ],
          ask: ['r0'],
        },
        {
          id: 'strain',
          title: 'Rek en het elastische gebied',
          teach: [
            'Rek is hoeveel een onderdeel uitrekt ten opzichte van zijn lengte: ε = ΔL / L, de lengteverandering gedeeld door de oorspronkelijke lengte. Een staaf van 1.000 mm die 0,5 mm langer wordt, heeft een rek van 0,0005.\n\nTot een grens gedragen metalen zich als een veer: trek harder en ze rekken verder uit, laat los en ze veren terug. Dat is het elastische gebied (elastic range).',
          ],
          why: [
            'Metaal bestaat uit atomen die door krachten aan elkaar vastzitten, als bolletjes met veertjes ertussen. Trek je een beetje, dan rekken de veertjes en trekken ze terug als je loslaat. Pas bij te veel gaan de atomen over elkaar schuiven.',
          ],
          simpler: [
            'Denk aan een elastiekje. Trek je er voorzichtig aan, dan veert het terug als je loslaat. Trek je veel te ver, dan blijft het slap of knapt het. Metaal doet hetzelfde, alleen heb je een veel grotere kracht nodig.',
          ],
          ask: ['r1'],
        },
        {
          id: 'modulus',
          title: 'E: de stijfheid van het materiaal',
          teach: [
            'In het elastische gebied geldt: spanning = E × rek. E, de elasticiteitsmodulus, is de stijfheid van het materiaal zelf: zo’n 210.000 MPa (210 GPa) voor staal, 70.000 voor aluminium, 2.000 tot 3.000 voor veel kunststoffen.\n\nBij dezelfde spanning rekt aluminium dus drie keer zoveel uit als staal, en kunststof zo’n honderd keer zoveel. E verandert nauwelijks tussen staalsoorten: goedkoop en duur staal hebben bijna dezelfde E.',
          ],
          why: [
            'E hangt af van hoe stevig de atomen aan elkaar vastzitten: hoe stijver die binding, hoe minder je ze uit elkaar trekt. Staalsoorten zijn grotendeels ijzer, dus blijft E bijna gelijk, ook als het staal sterker wordt.',
          ],
          simpler: [
            'Denk aan een stalen draad en een rubberen draad van dezelfde dikte. Hang je er hetzelfde gewicht aan, dan rekt de rubberen draad veel verder uit. Het materiaal zelf is slapper. Dat zegt E: hoe stug het materiaal is, los van de vorm.',
          ],
          ask: ['r4'],
        },
        {
          id: 'stiff',
          title: 'Stijfheid is niet sterkte',
          teach: [
            'Stijfheid en sterkte zijn twee verschillende dingen. Stijfheid is hoe weinig een onderdeel doorbuigt of uitrekt onder belasting; sterkte is hoeveel belasting het aankan voordat het blijvend vervormt of breekt.\n\nHogesterktestaal is veel sterker dan gewoon constructiestaal (mild steel), maar precies even stijf: dezelfde E. Buigt een frame te veel door, dan helpt een sterkere kwaliteit niet; meer materiaal of een betere vorm wel.',
          ],
          why: [
            'Stijfheid gaat over het elastische gebied: hoeveel een onderdeel meebuigt voordat er iets blijvends gebeurt. Sterkte gaat over de grens van dat gebied. Een sterkere kwaliteit schuift die grens op, maar niet de helling, en dus niet de stijfheid.',
          ],
          simpler: [
            'Denk aan een liniaal die over de rand van de tafel steekt. Hij breekt niet, maar buigt wel door onder een gummetje. Een liniaal van sterker materiaal buigt net zo ver door. Zet je hem op zijn kant, dan buigt hij nauwelijks.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'shape',
          title: 'Vorm telt net zo zwaar',
          teach: [
            'Vorm doet er net zoveel toe als materiaal. De buigstijfheid van een balk groeit met de hoogte tot de derde macht: een balk die twee keer zo hoog is, is acht keer zo stijf. Daarom zijn liggers I-vormig, en wint een buis het van een massieve staaf met hetzelfde gewicht.\n\nIn de praktijk zie je het als een frame dat schudt als de machine draait, of een meetklok (dial gauge) waarvan de naald beweegt als iemand op de tafel leunt. De scherpe vraag: gaat dit over breken, of over bewegen?',
          ],
          why: [
            'Bij buigen worden de buitenste lagen het meest uitgerekt of ingedrukt, de middelste nauwelijks. Materiaal ver van het midden doet dus het meeste werk. Daarom is een hoog profiel stijver dan een plat profiel met evenveel staal.',
          ],
          simpler: [
            'Denk aan een stapel papier. Als losse vellen buigen ze vrijwel zonder kracht. Lijm je ze tot een dikke stapel op elkaar, dan voelt hij stug. Dezelfde hoeveelheid materiaal, maar hoger: daar komt de stijfheid vandaan.',
          ],
          ask: ['r3'],
        },
        {
          id: 'rod',
          title: 'De trekstang in staal en aluminium',
          film: true,
          example: {
            kind: 'worked',
            text: 'Een stalen trekstang, een stang die alleen op trek wordt belast, van Ø20 mm (20 mm diameter) heeft een doorsnede van 314 mm². Hij draagt 31,4 kN: spanning = 31.400 / 314 = 100 MPa. Rek = 100 / 210.000 = 0,000476. Over zijn lengte van 2.000 mm is dat 0,95 mm uitrekking.\n\nDezelfde stang in aluminium: 100 / 70.000 × 2.000 = 2,86 mm. Allebei zitten ze ruim onder hun vloeigrens, de spanning waarbij ze blijvend zouden gaan verbuigen (uitgaande van constructiestaal en een constructieve aluminiumlegering als 6082), dus allebei zijn ze sterk genoeg.\n\nMaar als de stang een machine uitgelijnd moet houden, beweegt de aluminium versie drie keer zoveel. De vraag was nooit alleen “breekt hij?”, maar ook “hoeveel beweegt hij?”',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Sterkte is het probleem niet, stijfheid wel. Hogesterktestaal helpt niks; we hebben een hoger profiel nodig.”',
      recall: [
        {
          q: 'Een staaf met een doorsnede van 400 mm² draagt een trekkracht van 20 kN. Wat is de spanning, in MPa (N/mm²)?',
          number: 50,
          tolerance: 0.5,
          unit: 'MPa',
          hint: 'Reken kN om naar N en deel door de doorsnede in mm².',
          why: '20.000 N / 400 mm² = 50 N/mm² = 50 MPa.',
        },
        {
          q: 'Een monteur trekt een stalen staaf een stukje uit en laat los: hij veert helemaal terug naar zijn oude lengte. Wat zegt dat?',
          options: [
            'De spanning bleef binnen het elastische gebied',
            'De spanning kwam boven de vloeigrens uit en het staal herstelde zich',
            'De staaf rekte niet uit, want staal is te stijf om te rekken',
            'De staaf is stijver geworden door het trekken',
          ],
          answer: 'De spanning bleef binnen het elastische gebied',
          why: 'Terugveren is het kenmerk van het elastische gebied. Boven de vloeigrens blijft een deel van de vervorming zitten, ook als je loslaat.',
        },
        {
          q: 'Een stalen machineframe buigt onder belasting te veel door, maar er breekt niks. Wat helpt?',
          options: [
            'Overstappen op hogesterktestaal met dezelfde afmetingen',
            'Het profiel hoger maken of verstijvingen toevoegen',
            'Het verven tegen corrosieschade aan het frame',
            'Alle framebouten een stuk harder aandraaien dan eerst',
          ],
          answer: 'Het profiel hoger maken of verstijvingen toevoegen',
          why: 'Alle staalsoorten hebben ongeveer dezelfde E; alleen meer materiaal op de goede plek maakt het stijver.',
        },
        {
          q: 'Een balk wordt twee keer zo hoog gemaakt, met dezelfde breedte en hetzelfde materiaal. Wat gebeurt er met de buigstijfheid?',
          options: [
            'Die verdubbelt',
            'Die wordt vier keer zo groot',
            'Die wordt acht keer zo groot',
            'Die blijft gelijk, alleen de breedte telt',
          ],
          answer: 'Die wordt acht keer zo groot',
          why: 'Buigstijfheid groeit met de hoogte tot de derde macht: 2 × 2 × 2 = 8.',
        },
        {
          q: 'Welke uitspraken over E, de elasticiteitsmodulus, kloppen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Staal heeft een hogere E dan aluminium',
            'Een sterkere staalsoort heeft een veel hogere E',
            'Bij dezelfde spanning rekt kunststof veel verder uit dan staal',
            'E zegt hoe stijf het materiaal zelf is',
            'E is de kracht die een onderdeel kan dragen voor het breekt',
          ],
          answers: [
            'Staal heeft een hogere E dan aluminium',
            'Bij dezelfde spanning rekt kunststof veel verder uit dan staal',
            'E zegt hoe stijf het materiaal zelf is',
          ],
          why: 'E is de stijfheid van het materiaal: staal is stijver dan aluminium en veel stijver dan kunststof. E verandert nauwelijks tussen staalsoorten, en de draagkracht is een andere eigenschap.',
        },
        {
          q: 'Een aluminium trekstang haalt de sterktecheck ruim. Wat is de beste volgende vraag voordat hij een stalen stang vervangt die een machine uitgelijnd houdt?',
          kind: 'best',
          options: [
            'Is de vloeigrens van de legering hoog genoeg voor deze last?',
            'Kan de stang dikker, zodat de spanning nog lager wordt?',
            'Hoeveel rekt de stang uit, nu aluminium ongeveer drie keer zo slap is?',
            'Heeft aluminium een vermoeiingsgrens, net als staal?',
          ],
          answer: 'Hoeveel rekt de stang uit, nu aluminium ongeveer drie keer zo slap is?',
          close: 'Kan de stang dikker, zodat de spanning nog lager wordt?',
          why: 'De sterkte is al gecheckt. Wat overblijft is de stijfheid: met een derde van de E rekt de stang drie keer zo ver uit. Een dikkere stang kan helpen, maar dan weet je pas of dat nodig is nadat je de rek kent.',
        },
      ],
      practice: [
        {
          q: 'Koppel elk begrip aan wat het beschrijft.',
          kind: 'match',
          pairs: [
            ['Sterkte', 'Hoeveel belasting een onderdeel aankan voordat het blijvend vervormt of breekt'],
            ['Stijfheid', 'Hoe weinig een onderdeel doorbuigt of uitrekt onder belasting'],
            ['Spanning', 'De kracht per oppervlak van de doorsnede'],
            ['Rek', 'De uitrekking ten opzichte van de oorspronkelijke lengte'],
          ],
          why: 'Sterkte gaat over de grens waarna iets blijvend vervormt of breekt, stijfheid over hoeveel het meebuigt, spanning over kracht per oppervlak en rek over uitrekking ten opzichte van de lengte.',
        },
      ],
      situation: {
        scene: 'Je zit bij een machinebouwer. Om gewicht te besparen stelt een engineer voor een stalen console waar een camera aan hangt te vervangen door een aluminium console met precies dezelfde afmetingen. De lijn heeft al last van trillingen.',
        ask: 'Wat vraag je?',
        model: 'Aluminium is ongeveer een derde zo stijf als staal: met dezelfde afmetingen buigt en trilt de console ongeveer drie keer zoveel. Zit die console er voor de sterkte of voor de stijfheid? Voor een camera tellen stijfheid en trillingen het zwaarst. Kan de aluminium versie een hoger of kokervormig profiel krijgen om dezelfde stijfheid te halen, en scheelt het dan nog gewicht?',
        rubric: [
          'Weet dat aluminium ongeveer een derde zo stijf is als staal',
          'Scheidt de sterktevraag van de stijfheids- en trillingsvraag',
          'Stelt een andere vorm voor om de stijfheid terug te winnen en checkt de gewichtswinst opnieuw',
        ],
      },
      sayIt: 'Leg een projectmanager in 60 seconden het verschil uit tussen stijfheid en sterkte.',
      terms: [
        {
          term: 'Spanning',
          def: 'Mechanische spanning: kracht per oppervlak, in N/mm² of MPa.',
        },
        {
          term: 'Doorsnede',
          def: 'Het vlak dat je ziet als je een onderdeel recht doorzaagt; dat oppervlak draagt de belasting.',
        },
        {
          term: 'Rek',
          def: 'Uitrekking ten opzichte van de oorspronkelijke lengte: ΔL / L.',
        },
        {
          term: 'Elasticiteitsmodulus',
          def: 'E: de stijfheid van een materiaal, spanning gedeeld door rek in het elastische gebied; zo’n 210.000 MPa voor staal.',
        },
        {
          term: 'Stijfheid',
          def: 'Hoe weinig een onderdeel doorbuigt onder belasting; bepaald door de E van het materiaal en de vorm.',
        },
        {
          term: 'Sterkte',
          def: 'Hoeveel belasting een onderdeel aankan voordat het blijvend vervormt of breekt.',
        },
      ],
    },
    {
      id: 'eng.mechanics.bending',
      gist: 'Buigspanning is moment gedeeld door weerstandsmoment (M / W); bij een last op de punt groeit de doorbuiging met de lengte tot de derde.',
      title: 'Buiging en torsie in balken en assen',
      pre: [
        {
          q: 'Een platte stalen strip, 60 mm breed en 20 mm dik, buigt makkelijk als je hem op de platte kant belast, maar nauwelijks als je hem op zijn kant zet. Waarom?',
          options: [
            'Op zijn kant is de strip hoger in de lastrichting',
            'Op zijn kant is het staal harder omdat het zo gewalst is',
            'Op zijn kant verdeelt de last zich over meer steunpunten',
            'Het is dezelfde strip, hij voelt alleen stijver',
          ],
          answer: 'Op zijn kant is de strip hoger in de lastrichting',
          why: 'Buigsterkte groeit met de hoogte in het kwadraat en stijfheid met de hoogte tot de derde; op zijn kant is de hoogte in de lastrichting 60 mm in plaats van 20 mm.',
        },
      ],
      parts: [
        {
          id: 'moment',
          title: 'Buigend moment bij de inklemming',
          teach: [
            'De meeste machinedelen worden niet gewoon uitgetrokken; ze buigen of wringen. Een buigend moment (bending moment) is het draaiende effect dat een balk buigt: kracht × afstand. Een uitkragende ligger (cantilever, op de vloer vaak console), een balk die aan één kant vastzit en aan de andere kant vrij is, zoals een wandbeugel, heeft het grootste buigend moment bij de wand: 2 kN op 0,5 m geeft 1 kNm.\n\nDaarom scheuren beugels bij de wand of bij de eerste las, niet bij de punt.',
          ],
          why: [
            'Een last aan het vrije eind trekt met een lange arm aan de plek waar de balk vastzit. Die plek vangt al het draaieffect op. Daar is het moment het grootst en daar scheurt hij.',
          ],
          simpler: [
            'Denk aan een wandplank met boeken. Het gewicht hangt aan het uiteinde, maar het zwaarst wordt de plank belast waar hij aan de muur zit. Raakt hij overbelast, dan breekt hij bij de muur, niet bij de boeken.',
          ],
          ask: ['r0'],
        },
        {
          id: 'section',
          title: 'Buigspanning en weerstandsmoment',
          teach: [
            'Buigspanning is σ = M / W: het buigend moment gedeeld door het weerstandsmoment W (section modulus), een getal dat zegt hoe goed een doorsnede weerstand biedt tegen buigen. Voor een rechthoek W = b × h² / 6 (b de breedte, h de hoogte in de lastrichting); voor een massieve ronde as W ≈ 0,1 × d³.\n\nReken in N en mm: een moment in Nm × 1.000 geeft Nmm, en Nmm / mm³ geeft MPa. De meeste rekenfouten zijn eenheidsfouten.',
          ],
          why: [
            'Bij buigen doen de buitenste vezels het zwaarste werk, de middelste nauwelijks. Een hoge doorsnede brengt materiaal ver van het midden, waar het het meest meedraagt. Daarom telt de hoogte in het kwadraat mee in het weerstandsmoment.',
          ],
          simpler: [
            'Denk aan een stuk karton. Leg je het als open vel over een gat tussen bakstenen, dan zakt het door. Vouw je de randen omhoog tot een soort dak, dan houdt het veel meer vast. Materiaal ver van het midden maakt de doorsnede sterker tegen buigen.',
          ],
          ask: ['r1'],
        },
        {
          id: 'torsion',
          title: 'Torsie: een as die wringt',
          teach: [
            'Torsie is wringing: een as die een pomp aandrijft, draagt het koppel van de motor. De schuifspanning (shear stress), de spanning die lagen materiaal langs elkaar probeert te schuiven, is τ = T / Wp, met Wp ≈ 0,2 × d³ voor een massieve as.\n\nOmdat d tot de derde gaat, helpt een iets dikkere as veel: van 40 naar 50 mm halveert de spanning ongeveer. Een vermoeiingsscheur door torsie loopt vaak onder 45° om de as, als een spiraal.',
          ],
          why: [
            'Bij wringing draait de ene laag van de as ten opzichte van de andere, het meest aan de buitenkant. Een dikkere as heeft meer materiaal verder van het midden, en die effecten vermenigvuldigen. Daarom telt de diameter tot de derde.',
          ],
          simpler: [
            'Denk aan een washandje dat je uitwringt. De stof aan de buitenkant draait het verst mee, die in het midden nauwelijks. Bij een as is dat net zo: de buitenste laag krijgt de meeste spanning, dus een iets dikkere as helpt veel.',
          ],
          ask: ['r2'],
        },
        {
          id: 'deflect',
          title: 'Doorbuiging: de lengte telt het zwaarst',
          teach: [
            'Doorbuiging (deflection) is hoe ver een balk onder last beweegt. Voor een uitkragende ligger met een last op de punt is δ = F × L³ / (3 × E × I). I is het traagheidsmoment, preciezer het oppervlaktetraagheidsmoment (second moment of area): de weerstand van de doorsnede tegen doorbuigen, b × h³ / 12 voor een rechthoek.\n\nOok de lengte gaat tot de derde: een twee keer zo lange beugel buigt acht keer zo ver door. Een camera-arm of sensorhouder faalt meestal op doorbuiging lang voordat de spanning telt.',
          ],
          why: [
            'Een langere balk heeft een langere hefboom, dus een groter moment. Dat moment buigt elk stukje iets door, en die kleine hoekjes tellen over de hele lengte op. Beide effecten groeien met de lengte, samen tot de derde macht.',
          ],
          simpler: [
            'Denk aan een lange hengel. Houd je hem uitgestoken met een gewicht aan het eind, dan zakt de punt veel verder door dan bij een korte hengel. Een langere uitkraging geeft een veel groter effect dan je zou denken.',
          ],
          ask: ['r3'],
        },
        {
          id: 'check',
          title: 'Wat controleert een engineer?',
          teach: [
            'In de praktijk controleert een engineer drie dingen: spanning tegen de vloeigrens met een veiligheidsfactor, doorbuiging tegen wat de functie toelaat (voor uitlijning vaak een fractie van een millimeter), en vermoeiing als de last wisselt.\n\nWat je kunt vragen zonder te rekenen: waar zit het grootste moment, hoe is het profiel gedraaid, en is het onderdeel door de wijziging langer of dunner geworden? Die drie vragen vangen de meeste verrassingen.',
          ],
          why: [
            'Een onderdeel kan op drie manieren falen: de spanning komt boven de grens, het buigt te veel door, of een wisselende last laat een scheur groeien. Elke controle vangt één van die manieren, en geen enkele dekt alle andere.',
          ],
          simpler: [
            'Een inspecteur vraagt niet alleen of een brug instort. Hij kijkt ook of de brug niet te veel doorzakt en of er na jaren scheurtjes zijn. Elke vraag past bij een eigen soort falen, en alleen samen geven ze het hele beeld.',
          ],
          example: {
            kind: 'faded',
            text: 'Een stalen beugel van S235, een platte strip van 20 mm breed en 60 mm hoog, steekt 500 mm uit een kolom en draagt 2 kN op de punt. Het moment bij de kolom is 1.000.000 Nmm. Met een weerstandsmoment van 12.000 mm³ is de buigspanning 83 MPa. S235 garandeert bij 20 mm dikte maar 225 MPa vloeigrens: een veiligheidsfactor van 2,7.\n\nBij een ombouw zet een monteur dezelfde strip plat, 60 mm breed en 20 mm hoog, omdat dat beter past. Het weerstandsmoment is dan een derde: 4.000 mm³. De buigspanning komt zo op 250 MPa en de doorbuiging wordt negen keer zo groot.',
            ask: 'Mag de strip zo blijven zitten, en wat vraag je de monteur?',
            reveal: 'Nee. Met 250 MPa zit de spanning boven de vloeigrens van 225 MPa: de strip buigt blijvend door. De veiligheidsfactor van 2,7 is nu onder 1 gezakt.\n\nZelfde strip, zelfde last, 90° gedraaid: alleen de hoogte in de lastrichting veranderde. Vraag waarom de strip is gedraaid, wie die wijziging heeft beoordeeld en of hij terug op zijn kant kan. Past dat niet, kies dan een ander profiel met dezelfde hoogte.',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Het is dezelfde strip, maar je hebt hem op zijn slappe as gezet. Zet hem op zijn kant, anders vouwt hij.”',
      recall: [
        {
          q: 'Een uitkragende beugel draagt een last aan het vrije eind. Waar is het buigend moment het grootst?',
          options: [
            'Op de helft van de beugel',
            'Bij het vrije eind, waar de last hangt',
            'Overal even groot langs de beugel',
            'Bij de inklemming, waar hij vastzit',
          ],
          answer: 'Bij de inklemming, waar hij vastzit',
          why: 'Het moment is kracht maal de afstand tot de plek die je bekijkt. Die afstand is het grootst bij de inklemming, dus daar is het moment het grootst.',
        },
        {
          q: 'Een engineer rekent buigspanning uit met σ = M / W. De doorsnede wordt twee keer zo hoog, bij dezelfde breedte en hetzelfde moment. Wat gebeurt er ongeveer met de spanning?',
          options: [
            'De buigspanning halveert',
            'De buigspanning blijft gelijk',
            'De buigspanning wordt ongeveer een kwart',
            'De buigspanning wordt ongeveer acht keer zo klein',
          ],
          answer: 'De buigspanning wordt ongeveer een kwart',
          why: 'Het weerstandsmoment van een rechthoek groeit met de hoogte in het kwadraat: twee keer zo hoog geeft vier keer zo groot W, dus ongeveer een kwart van de spanning.',
        },
        {
          q: 'Een massieve as wordt dikker gemaakt, van 40 naar 50 mm diameter, bij hetzelfde koppel. Wat gebeurt er met de schuifspanning door torsie?',
          options: [
            'Die daalt zo’n 20%, net als de diameter stijgt',
            'Die daalt tot ongeveer een kwart',
            'Die blijft gelijk, want het koppel is hetzelfde',
            'Die daalt tot ongeveer de helft van wat hij was',
          ],
          answer: 'Die daalt tot ongeveer de helft van wat hij was',
          why: 'Wp groeit met d³: (40 / 50)³ = 0,51, dus de spanning halveert ongeveer.',
        },
        {
          q: 'Een sensorarm wordt twee keer zo lang gemaakt, met hetzelfde profiel en dezelfde last op de punt. Wat gebeurt er met de doorbuiging aan de punt?',
          options: [
            'Ongeveer acht keer zo groot als eerst',
            'Die verdubbelt, net als de lengte',
            'Die wordt vier keer zo groot',
            'Die blijft gelijk, want de last is gelijk',
          ],
          answer: 'Ongeveer acht keer zo groot als eerst',
          why: 'De doorbuiging van een uitkragende ligger groeit met de lengte tot de derde: 2³ = 8.',
        },
        {
          q: 'Welke vragen kun je zonder te rekenen stellen bij een wijziging aan een beugel? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Hoe mooi is de verf op de beugel?',
            'Waar zit het grootste moment?',
            'Welk merk bout zit in de beugel?',
            'Hoe is het profiel gedraaid?',
          ],
          answers: ['Waar zit het grootste moment?', 'Hoe is het profiel gedraaid?'],
          why: 'Het moment en de draairichting van het profiel bepalen samen de spanning en de doorbuiging. Het merk van de bout en de verf doen daar niets aan af.',
        },
      ],
      practice: [
        {
          q: 'Koppel elk begrip aan wat het beschrijft.',
          kind: 'match',
          pairs: [
            ['Buigend moment', 'Het draaiende effect dat een balk buigt'],
            ['Weerstandsmoment', 'Hoe goed een doorsnede buigspanning weerstaat'],
            ['Schuifspanning', 'Lagen materiaal die langs elkaar proberen te schuiven'],
            ['Doorbuiging', 'Hoe ver een balk onder last beweegt'],
          ],
          why: 'Het buigend moment is het draaiende effect, het weerstandsmoment de weerstand van de doorsnede, schuifspanning het schuiven van lagen en doorbuiging de afstand die de balk beweegt.',
        },
      ],
      situation: {
        scene: 'Je loopt een gemba walk bij een bottelarij. Om operators meer ruimte te geven, wil het team een visiecamera 300 mm verder naar buiten zetten op de bestaande aluminium arm. Niemand heeft het over een berekening.',
        ask: 'Wat vraag je de engineer?',
        model: 'Een langere arm verhoogt het buigend moment bij de klem evenredig met de lengte, en de doorbuiging met de lengte tot de derde: van bijvoorbeeld 400 naar 700 mm is dat (700 / 400)³, ruim vijf keer zoveel doorbuiging. Kan de camera dat hebben, met een trillende transportband eronder? Staat de arm op zijn sterke kant, en is de klem nog sterk genoeg? Kunnen we hem verstijven met een hoger profiel of een schoor?',
        rubric: [
          'Koppelt een langere arm aan een groter moment en een veel grotere doorbuiging',
          'Vraagt of de camerafunctie de extra beweging en trilling verdraagt',
          'Stelt een stijver profiel of een schoor voor en een snelle check van de klem',
        ],
      },
      sayIt: 'Leg een teamleider in 60 seconden uit waarom een beugel die langer wordt of plat gedraaid wordt ineens kan buigen of trillen.',
      terms: [
        {
          term: 'Buigend moment',
          def: 'Het draaiende effect dat een balk buigt: kracht × afstand, het grootst bij de inklemming van een uitkragende ligger.',
        },
        {
          term: 'Uitkragende ligger',
          def: 'Een balk die aan één kant vastzit en aan de andere kant vrij is, zoals een wandbeugel of sensorarm.',
        },
        {
          term: 'Weerstandsmoment',
          def: 'W: hoe goed een doorsnede weerstand biedt tegen buigspanning; b × h² / 6 voor een rechthoek. Buigspanning = M / W.',
        },
        {
          term: 'Torsie',
          def: 'Wringing van een as door een koppel; geeft schuifspanning τ = T / Wp.',
        },
        {
          term: 'Doorbuiging',
          def: 'Hoe ver een balk onder last beweegt; bij een uitkragende ligger groeit die met de lengte tot de derde.',
        },
        {
          term: 'Traagheidsmoment',
          def: 'I, het oppervlaktetraagheidsmoment: de weerstand van een doorsnede tegen doorbuigen; b × h³ / 12 voor een rechthoek.',
        },
      ],
    },
    {
      id: 'eng.mechanics.calccheck',
      gist: 'Een FEM-plot is zo goed als zijn invoer: vraag naar lasten en opleggingen, controleer met een handberekening, en wantrouw pieken die bij verfijnen blijven klimmen.',
      title: 'Een sterkteberekening en een FEM-plot lezen',
      pre: [
        {
          q: 'Een engineer laat een kleurrijke FEM-plot van een frame zien met één rode vlek. Wat zegt die rode vlek op zichzelf?',
          options: [
            'Dat het frame op die plek gaat scheuren in bedrijf',
            'Dat het staal daar van een lagere kwaliteit is dan elders',
            'Weinig, zonder schaal, lasten en opleggingen',
            'Dat het frame te grof is gemodelleerd',
          ],
          answer: 'Weinig, zonder schaal, lasten en opleggingen',
          why: 'Kleur toont alleen de hoogste waarde van die berekening. Of het ertoe doet, hangt af van de kleurschaal, wat er belast en vastgezet is, en waarmee de spanning vergeleken wordt.',
        },
      ],
      parts: [
        {
          id: 'fem',
          title: 'Wat een FEM-plot is',
          teach: [
            'Een FEM-berekening (FEA, finite element analysis) knipt een 3D-model van een onderdeel in duizenden kleine stukjes en berekent in elk de spanning. Het resultaat is een kleurenplot: blauw laag, rood hoog.\n\nDe stukjes samen vormen het mesh. Een grof mesh, met grote elementen, strijkt pieken glad; een fijn mesh op de juiste plekken vangt ze. Een plot is zo goed als zijn invoer: de geometrie, het materiaal, de belastingen en hoe het onderdeel vastzit.',
          ],
          why: [
            'Een computer kan een ingewikkelde vorm niet in één keer doorrekenen. Daarom knipt hij die in blokjes en rekent per blokje, met de vorm, het materiaal en de lasten die jij invoert. Een fout in de invoer zit overal.',
          ],
          simpler: [
            'Denk aan een rekenmachine waar je een som in toetst. Toets je een verkeerd getal in, dan geeft hij toch met grote overtuiging een antwoord. Een FEM-plot is zo: kleurig en overtuigend, maar de uitkomst is alleen zo goed als wat erin is gestopt.',
          ],
          ask: ['r2'],
        },
        {
          id: 'mises',
          title: 'De von Mises-spanning',
          teach: [
            'De plot toont meestal de von Mises-spanning: één getal dat trek, buiging en afschuiving combineert tot een vergelijkingsspanning die je met de vloeigrens kunt vergelijken. Voor buiging plus torsie in een as is σv = √(σ² + 3τ²).\n\n80 MPa buiging plus 40 MPa schuifspanning door torsie geeft dus zo’n 106 MPa, geen 120. Ook de eenheid op de kleurbalk telt: MPa, Pa of psi.',
          ],
          why: [
            'Een stuk materiaal kan tegelijk worden getrokken, gebogen en geschoven. Die spanningen werken in verschillende richtingen en tellen niet gewoon op. Von Mises combineert ze tot één getal dat zegt hoe zwaar het materiaal het in totaal heeft.',
          ],
          simpler: [
            'Denk aan een koffer die tegelijk wordt getrokken, gedraaid en ingedrukt. Elke kracht geeft zijn eigen belasting, maar de koffer voelt ze samen. Von Mises is het ene cijfer dat zegt hoe zwaar de koffer het in totaal heeft.',
          ],
          ask: ['r0'],
        },
        {
          id: 'bc',
          title: 'Randvoorwaarden',
          teach: [
            'De randvoorwaarden zijn hoe het model vastgezet en belast is: welke vlakken vastzitten, waar de krachten aangrijpen en hoe groot ze zijn. Een frame dat in het model star aan zijn voeten vastzit, terwijl het in het echt op rubberen dempers staat, geeft een ander antwoord.\n\nDe meeste foute FEM-resultaten komen van de randvoorwaarden, niet van de software. Vraag ernaar, en naar de belastinggevallen (load cases), de combinaties van belastingen die zijn doorgerekend.',
          ],
          why: [
            'Hoe een onderdeel zich gedraagt, hangt af van hoe het vastzit. Een stijve oplegging laat niets bewegen, een rubberen blok wel. Het model weet dat alleen als jij het zegt, dus een andere oplegging geeft een ander antwoord.',
          ],
          simpler: [
            'Denk aan een schommelbank. Zit hij vast aan een stevige balk, dan zwiept hij niet, hangt hij aan een elastiek, dan wel. Rekent de computer alsof hij stevig vastzit terwijl hij in het echt aan een elastiek hangt, dan klopt de uitkomst niet.',
          ],
          ask: ['r3'],
        },
        {
          id: 'singular',
          title: 'Singulariteit: een valse piek',
          teach: [
            'Een singulariteit is een plek waar het model een spanning toont die niet echt is: meestal een volmaakt scherpe binnenhoek of een puntlast. Maak het mesh fijner en de piek blijft klimmen, 300, 450, 700 MPa, zonder te stabiliseren.\n\nEngineers lossen het op door de echte afronding te modelleren, of de spanning op kleine afstand af te lezen. Een piek die stabiliseert bij een fijner mesh is echt; een die blijft klimmen, zit in het model.',
          ],
          why: [
            'In een volmaakt scherpe hoek is de straal nul, en daar loopt de spanning in theorie op naar oneindig. Een fijner mesh komt dichter bij dat punt, dus de waarde blijft stijgen. Echte hoeken hebben altijd een kleine afronding.',
          ],
          simpler: [
            'Denk aan het puntje van een punaise. Hoe scherper het puntje, hoe groter de druk onder de punt. Bij een volmaakt scherpe punt rekent de computer naar oneindig. Een echt hoekje is altijd een beetje rond, dus de echte druk blijft eindig.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'hand',
          title: 'De handberekening als controle',
          teach: [
            'Een goede engineer controleert FEM met een handberekening: een snelle som met σ = F / A of M / W die de juiste orde van grootte moet geven. Zegt de FEM 500 MPa en de handberekening 120, dan klopt er één niet, vaak een eenheid of een last die 1.000 keer te groot is ingevoerd.\n\nAls consultant beoordeel je het mesh niet. Je vraagt: welke belastingen en opleggingen, welke spanning vergeleken met wat, en klopt een handcontrole?',
          ],
          why: [
            'Een handsom met grove formules trapt niet in een verkeerde eenheid of een instelfout in het model. Komen beide in dezelfde orde van grootte uit, dan is dat goed. Wijken ze ver af, dan klopt er één niet.',
          ],
          simpler: [
            'Denk aan een wandelaar die de afstand tot het volgende dorp eerst schat voordat hij het bordje leest. Komt het bordje in de buurt van zijn schatting, dan vertrouwt hij het. Is het ver ernaast, dan klopt er iets niet.',
          ],
          example: {
            kind: 'faded',
            text: 'Een uitgaande as van een tandwielkast (gearbox), van 42CrMo4 veredeld, heeft een diameter van 60 mm. Op de zwaarst belaste doorsnede is de buigspanning 80 MPa en de schuifspanning door torsie 40 MPa. Samen met von Mises geeft dat zo’n 106 MPa. De materiaalnorm geeft voor deze diameter een minimale vloeigrens van 650 MPa: een statische veiligheidsfactor van ruim 6.\n\nDe FEM-plot toont een rode piek van 410 MPa in de scherpe hoek van een asovergang (shoulder), de stap waar de diameter verandert. In het model is die hoek volmaakt scherp, zonder afronding.',
            ask: 'Is de as veilig, en hoe lees je de piek van 410 MPa?',
            reveal: 'Statisch bezwijken is onwaarschijnlijk: 106 MPa tegen een vloeigrens van 650 MPa. De piek zit in een volmaakt scherpe hoek en is waarschijnlijk een singulariteit. Vraag om een berekening met de echte afronding van de tekening.\n\nOmdat de as draait, blijft de echte vraag vermoeiing bij die asovergang, niet vloeien. Vraag dus naar de afronding op de tekening, het aantal lastwisselingen en een handcontrole van de spanning in die hoek.',
          },
          ask: ['r1'],
        },
      ],
      said: 'Wat engineers zeggen: “Die rode vlek is een singulariteit, het is een scherpe hoek in het model. Zet de echte radius erin en reken opnieuw.”',
      recall: [
        {
          q: 'Een as krijgt buiging en torsie tegelijk. Waar gebruikt een engineer de von Mises-spanning voor?',
          options: [
            'Voor de som van de buigspanning en de schuifspanning',
            'Voor één vergelijkingsgetal dat je tegen de vloeigrens houdt',
            'Voor de spanning waarbij de as vermoeit',
            'Voor de gemiddelde spanning over de doorsnede',
          ],
          answer: 'Voor één vergelijkingsgetal dat je tegen de vloeigrens houdt',
          why: 'Von Mises combineert trek, buiging en afschuiving tot één getal dat je met de vloeigrens kunt vergelijken. Het is niet de som, want de spanningen werken in verschillende richtingen.',
        },
        {
          q: 'De FEM geeft 520 MPa in een doorsnede, jouw handberekening 120 MPa. Wat doe je?',
          options: [
            'De handberekening nemen, want een lager getal is veiliger',
            'Het gemiddelde van de FEM en de handberekening nemen',
            'De FEM nemen, want een computer rekent nauwkeuriger dan een handberekening',
            'Zoeken naar een fout in een van beide: eenheden, lasten of randvoorwaarden',
          ],
          answer: 'Zoeken naar een fout in een van beide: eenheden, lasten of randvoorwaarden',
          why: 'Zo’n groot verschil is geen kwestie van nauwkeurigheid. Een van beide klopt niet, vaak door een eenheid, een last die te groot is ingevoerd of een verkeerde oplegging.',
        },
        {
          q: 'De piekspanning in een scherpe binnenhoek stijgt van 280 naar 410 naar 590 MPa bij elke verfijning van het mesh. Wat is de beste lezing?',
          options: [
            'Een singulariteit: zet de echte afronding erin',
            'Het onderdeel krijgt echt 590 MPa en vloeit meteen',
            'Het fijnste mesh heeft altijd gelijk, dus 590 MPa is de ontwerpwaarde',
            'De software is onbetrouwbaar en FEM moet eruit',
          ],
          answer: 'Een singulariteit: zet de echte afronding erin',
          why: 'Een echte piek stabiliseert bij een fijner mesh; een die blijft klimmen in een scherpe hoek is een artefact van het model.',
        },
        {
          q: 'Je mag vóór een ontwerpreview maar één vraag stellen over een FEM-resultaat. Welke geeft het meeste inzicht?',
          options: [
            'Hoeveel elementen had het mesh in totaal?',
            'Welk softwarepakket en welke versie is gebruikt?',
            'Is de plot in kleur of in grijstinten gemaakt?',
            'Welke lasten en opleggingen, vergeleken met wat?',
          ],
          answer: 'Welke lasten en opleggingen, vergeleken met wat?',
          why: 'De meeste foute resultaten komen van randvoorwaarden en van vergelijken met de verkeerde grens; het aantal elementen of de software zegt op zichzelf weinig.',
        },
        {
          q: 'Zet de stappen op volgorde om een FEM-plot kritisch te lezen.',
          kind: 'order',
          items: [
            'Vraag welke belastingen en opleggingen zijn gebruikt',
            'Vraag waarmee de spanning wordt vergeleken',
            'Kijk of een piek stabiliseert bij een fijner mesh',
            'Laat een handberekening de orde van grootte controleren',
          ],
          why: 'Je begint bij de invoer, dan bij de maatstaf, dan bij de pieken, en je sluit af met een onafhankelijke handcontrole.',
        },
      ],
      practice: [
        {
          q: 'Welke dingen kunnen een FEM-resultaat fout maken? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De kleuren in de FEM-plot',
            'Een last die 1.000 keer te groot is ingevoerd',
            'Een oplegging die star is in het model, maar rubber in het echt',
            'De naam van het bestand met de plot',
            'Een volmaakt scherpe binnenhoek in het model',
          ],
          answers: [
            'Een last die 1.000 keer te groot is ingevoerd',
            'Een oplegging die star is in het model, maar rubber in het echt',
            'Een volmaakt scherpe binnenhoek in het model',
          ],
          why: 'Verkeerde lasten, verkeerde opleggingen en scherpe hoeken zonder afronding geven een fout resultaat. De kleur of de bestandsnaam veranderen niets aan de berekening.',
        },
      ],
      situation: {
        scene: 'Bij een machinebouwer loopt een ontwerpreview voor een lichter frame vast. De engineer zegt dat de FEM “alles groen, max 140 MPa” laat zien. De productiemanager wil het vandaag vrijgeven.',
        ask: 'Wat vraag je vóór de vrijgave?',
        model: 'Welke belastinggevallen zijn doorgerekend: alleen het eigen gewicht, of ook de dynamische belastingen als de machine start, stopt en trilt? Hoe zit het frame in het model vast vergeleken met de echte voeten of dempers? Waarmee wordt de 140 MPa vergeleken: de vloeigrens met een veiligheidsfactor, of een vermoeiingsgrens voor de lassen? En is er een handcontrole die in dezelfde orde uitkomt? Zijn die antwoorden goed, dan kan het vrij; zo niet, dan is het een dag extra werk.',
        rubric: [
          'Vraagt welke belastinggevallen, ook dynamische, zijn doorgerekend',
          'Vraagt hoe de opleggingen in het model kloppen met de werkelijkheid',
          'Vraagt waarmee de spanning vergeleken wordt en of een handcontrole klopt',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit waarom “de FEM is groen” nog geen reden is om een ontwerp vrij te geven.',
      terms: [
        {
          term: 'FEM',
          def: 'Eindige-elementenmethode: een computermodel dat een onderdeel in kleine elementen opdeelt en in elk de spanning berekent.',
        },
        {
          term: 'Mesh',
          def: 'Het netwerk van kleine elementen in een FEM-model; fijner waar spanningen snel veranderen.',
        },
        {
          term: 'Von Mises-spanning',
          def: 'Eén vergelijkingsspanning die trek, buiging en afschuiving combineert, om met de vloeigrens te vergelijken.',
        },
        {
          term: 'Randvoorwaarden',
          def: 'Hoe een FEM-model vastgezet en belast is: vaste vlakken, krachten en waar ze aangrijpen.',
        },
        {
          term: 'Singulariteit',
          def: 'Een valse spanningspiek in een model, in een volmaakt scherpe hoek of bij een puntlast, die blijft stijgen als het mesh fijner wordt.',
        },
        {
          term: 'Handberekening',
          def: 'Een snelle som met basisformules, om te controleren of een FEM-resultaat de juiste orde van grootte heeft.',
        },
      ],
    },
    // Onderwerp: Materiaalsterkte en beproeving
    {
      id: 'eng.mechanics.strength',
      gist: 'De veiligheidsfactor is de vloeigrens gedeeld door de werkspanning; vraag altijd: veiligheidsfactor tegen wat, en op welke belasting?',
      film: 'eng.mechanics.strength',
      title: 'Vloeigrens, treksterkte en veiligheidsfactor',
      pre: [
        {
          q: 'Een constructiestaal heet S355. Waar staat die 355 voor?',
          options: [
            'Het koolstofgehalte, in honderdsten van een procent',
            'De maximale gebruikstemperatuur in °C',
            'Het jaar waarin de soort genormeerd werd',
            'Een minimale vloeigrens van 355 MPa',
          ],
          answer: 'Een minimale vloeigrens van 355 MPa',
          why: 'Europese constructiestaalsoorten dragen hun minimale vloeigrens in de naam.',
        },
      ],
      parts: [
        {
          id: 'curve',
          title: 'De trekproef: de curve',
          teach: [
            'Bij een trekproef trek je een proefstaaf tot hij breekt en zet je spanning uit tegen rek. Eerst loopt de lijn recht: elastisch, de staaf veert terug als je loslaat.\n\nBij de vloeigrens begint het materiaal blijvend te vervormen. Trek je door, dan stijgt de spanning nog tot het hoogste punt: de treksterkte (UTS). Daarna snoert de staaf in, hij wordt op één plek zichtbaar dunner, en breekt.',
          ],
          why: [
            'Eerst rekken de atoomverbindingen elastisch. Boven de vloeigrens schuiven lagen atomen over elkaar en blijft de vervorming. Pas na het hoogste punt snoert de staaf in op één plek, en daar breekt hij.',
          ],
          simpler: [
            'Denk aan het hengsel van een plastic tas dat je uitrekt. Eerst veert het terug als je loslaat. Trek je harder, dan blijft het langer en wordt het op één plek dunner, tot het knapt.',
          ],
          ask: ['r3'],
        },
        {
          id: 'names',
          title: 'Het getal in de naam',
          teach: [
            'Ontwerpers houden de spanning onder de vloeigrens, want een onderdeel dat blijvend verbuigt, is meestal al kapot. Europese constructiestaalsoorten dragen hun minimale vloeigrens in de naam: S235 vloeit bij 235 MPa of meer, S355 bij 355 MPa, voor plaat tot 16 mm dik; dikkere plaat zit iets lager.\n\nBouten hebben een sterkteklasse (property class, ISO 898-1). Bij 8.8 is het eerste getal × 100 de treksterkte in MPa (800); het tweede getal × 10 de vloeigrens als percentage daarvan (80%), dus 640 MPa: de nominale waarden waarmee je rekent.',
          ],
          why: [
            'De staalfabriek test haar staal en garandeert dat elke plaat minstens een bepaalde vloeigrens haalt. Dat gegarandeerde minimum staat in de naam of klasse, zodat je de grens van een label leest. Het is een ondergrens, geen gemeten waarde.',
          ],
          simpler: [
            'Denk aan het wasvoorschrift in een trui. Het getal staat erin zodat je niet hoeft na te vragen hoe heet je hem mag wassen. De staalnaam geeft op dezelfde manier de grens waar het materiaal tegen kan.',
          ],
          ask: ['r1'],
        },
        {
          id: 'ductile',
          title: 'Taai of bros',
          teach: [
            'Een taai materiaal rekt flink uit voordat het breekt, en dat geeft een waarschuwing: het buigt, snoert in, zakt door. De meeste staalsoorten, aluminium en koper zijn taai. Een bros materiaal breekt bijna zonder waarschuwing: gietijzer, glas, keramiek, heel hard staal.\n\nKou maakt sommige staalsoorten bros. Daarom staat op materiaalcertificaten een kerfslagproef (impact test): een staafje met een kerf wordt met een slingerhamer stukgeslagen en je meet hoeveel energie het opneemt, bijvoorbeeld minstens 27 J bij −20 °C.',
          ],
          why: [
            'Een taai metaal laat lagen atomen langs elkaar schuiven en neemt zo veel energie op voordat het breekt. Een bros materiaal kan dat niet en scheurt in één keer. Kou maakt dat schuiven in sommige staalsoorten moeilijker.',
          ],
          simpler: [
            'Denk aan een koekje en een stuk kauwgom. Het koekje breekt zonder waarschuwing; de kauwgom rek je eerst flink uit voordat hij scheurt. Het koekje is bros, de kauwgom taai. Een taai materiaal waarschuwt voordat het faalt.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'safety',
          title: 'De veiligheidsfactor',
          teach: [
            'De veiligheidsfactor is de marge tussen sterkte en de verwachte spanning: vloeigrens gedeeld door de werkspanning, de spanning die het onderdeel bij normaal gebruik krijgt. Gangbare waarden lopen van zo’n 1,5 bij goed bekende statische belastingen tot 3 of meer bij onzekere of dynamische belastingen. Hijsmiddelen gebruiken 4 à 7 tegen breuk, afhankelijk van het type.\n\nEen veiligheidsfactor dekt het onbekende af: spreiding in het materiaal, een belasting die niemand voorzag, een slordige las. Het is geen reservecapaciteit voor extra belasting.',
          ],
          why: [
            'Niemand kent de echte spanning precies. De belasting kan hoger uitvallen, het materiaal kan zwakker zijn en een las kan slordig zijn. De veiligheidsfactor is de marge die zulke onzekerheden opvangt, geen reserve voor extra last.',
          ],
          simpler: [
            'Denk aan een lift met een bord voor het maximale gewicht. De kabel kan veel meer dan dat bord zegt. Dat verschil is de marge voor onverwachte dingen, zoals een stel zware passagiers of een slechte plek in de kabel.',
          ],
          ask: ['r0'],
        },
        {
          id: 'cert',
          title: 'Het materiaalcertificaat',
          teach: [
            'Bij elke partij staal hoort een materiaalcertificaat, vaak een 3.1-certificaat (EN 10204): de gemeten vloeigrens, treksterkte, rek bij breuk (hoeveel het uitrekt voor het breekt) en kerfslagwaarde van die partij. Vraag erom bij veiligheidskritische onderdelen.\n\nEen veelgemaakte fout: iemand noemt een veiligheidsfactor van 2, maar tegen breuk in plaats van vloeien, of op het statische gewicht terwijl de belasting dynamisch is. Experts discussiëren minder over het getal dan over waar het tegen afgezet is. De scherpe vraag: “Veiligheidsfactor tegen wat, en op welke belasting?”',
          ],
          why: [
            'Staal uit één smelt heeft dezelfde samenstelling en eigenschappen, maar een andere smelt kan afwijken. Het certificaat geldt dus voor die ene charge. Wie weet wat zijn onderdeel kan, moet de eigenschappen van díe charge kennen.',
          ],
          simpler: [
            'Denk aan het etiket op een fles wijn: het zegt van welke oogst en welke wijngaard hij komt. Een certificaat zegt hetzelfde over staal: van welke partij het komt en wat die partij kan. Zonder etiket weet je dat niet.',
          ],
          ask: ['r4'],
        },
        {
          id: 'console',
          title: 'Een console die dubbel belast wordt',
          film: true,
          example: {
            kind: 'worked',
            text: 'Een console van S235 heeft een werkspanning van 120 MPa. Veiligheidsfactor: 235 / 120 = 1,96, prima bij een rustige belasting. Na een proceswijziging verdubbelt de belasting: 240 MPa, boven de vloeigrens. De console gaat blijvend verbuigen.\n\nOverstappen op S355 geeft 355 / 240 = 1,48: hij houdt het, maar de marge is krap als de belasting trilt, en dan wordt vermoeiing, scheuren door herhaalde belasting, misschien het volgende probleem. Een dikkere console in S235, die de spanning terugbrengt naar 120 MPa, herstelt de oorspronkelijke marge. De vraag is altijd: wat is de spanning nu, en welke marge hebben we nodig voor dit soort belasting?',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Het gaat er niet om of hij breekt. Bij die belasting gaat hij vloeien, en dan is hij hoe dan ook afgekeurd.”',
      recall: [
        {
          q: 'Een onderdeel van S355 (vloeigrens 355 MPa) heeft een werkspanning van 142 MPa. Wat is de veiligheidsfactor tegen vloeien?',
          number: 2.5,
          tolerance: 0.02,
          unit: '',
          hint: 'Deel de vloeigrens door de werkspanning.',
          why: '355 / 142 = 2,5.',
        },
        {
          q: 'Een monteur vervangt een bout van klasse 10.9 door een bout van klasse 8.8, “want die lag in de la”. Wat gaat daarmee omlaag?',
          options: [
            'De afmeting van de bout',
            'De treksterkte, maar niet de vloeigrens',
            'De vloeigrens, maar niet de treksterkte',
            'De treksterkte en de vloeigrens',
          ],
          answer: 'De treksterkte en de vloeigrens',
          why: 'Het eerste getal van de klasse geeft de treksterkte en het tweede de vloeigrens als deel daarvan. Met 8.8 zijn beide lager dan met 10.9.',
        },
        {
          q: 'Welk van deze materialen breekt met de minste waarschuwing?',
          options: ['Constructiestaal', 'Aluminium', 'Gietijzer', 'Koper'],
          answer: 'Gietijzer',
          why: 'Grijs gietijzer is bros: het rekt nauwelijks uit voordat het breekt.',
        },
        {
          q: 'Wat markeert de vloeigrens?',
          options: [
            'De spanning waarbij het onderdeel uiteindelijk in tweeën breekt',
            'De spanning waarbij blijvende vervorming begint',
            'De hoogste werkspanning die de ontwerper toestaat',
            'De stijfheid van het materiaal in het elastische gebied',
          ],
          answer: 'De spanning waarbij blijvende vervorming begint',
          why: 'Onder de vloeigrens veert het materiaal terug; erboven blijft het verbogen.',
        },
        {
          q: 'Wat staat er op een 3.1-certificaat van een partij staal? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De verkoopprijs van de geleverde partij',
            'De gemeten vloeigrens van die partij',
            'De rek bij breuk',
            'De gemeten treksterkte van die partij',
            'De kerfslagwaarde',
          ],
          answers: [
            'De gemeten vloeigrens van die partij',
            'De rek bij breuk',
            'De gemeten treksterkte van die partij',
            'De kerfslagwaarde',
          ],
          why: 'Een 3.1-certificaat geeft de gemeten waarden van de geleverde partij: vloeigrens, treksterkte, rek bij breuk en kerfslagwaarde. Een verkoopprijs hoort er niet op.',
        },
        {
          q: 'De belasting op een console van S235 verdubbelt, en de nieuwe spanning ligt boven de vloeigrens. Wat is de beste reactie?',
          kind: 'best',
          options: [
            'Direct overstappen op S355, want die heeft een hogere vloeigrens',
            'Eerst de nieuwe spanning bepalen en kijken welke marge deze belasting nodig heeft',
            'De console laten zitten, want hij heeft het tot nu toe gehouden',
            'De bouten van de console harder aanhalen',
          ],
          answer: 'Eerst de nieuwe spanning bepalen en kijken welke marge deze belasting nodig heeft',
          close: 'Direct overstappen op S355, want die heeft een hogere vloeigrens',
          why: 'De vraag is altijd wat de spanning nu is en welke marge dit soort belasting vraagt. Overstappen op S355 kan een deel van de oplossing zijn, maar zonder die vraag weet je niet of de marge genoeg is.',
        },
      ],
      practice: [
        {
          q: 'Koppel elk begrip aan zijn omschrijving.',
          kind: 'match',
          pairs: [
            ['Vloeigrens', 'De spanning waarbij blijvende vervorming begint'],
            ['Treksterkte', 'De hoogste spanning voordat de staaf insnoert en breekt'],
            ['Taai', 'Rekt flink uit voordat het breekt'],
            ['Bros', 'Breekt bijna zonder waarschuwing'],
          ],
          why: 'De vloeigrens is waar blijvende vervorming begint, de treksterkte de hoogste spanning, een taai materiaal rekt voor het breekt en een bros materiaal breekt bijna zonder waarschuwing.',
        },
      ],
      situation: {
        scene: 'Je zit bij een voedingsfabriek. Een bout in de aandrijving van een menger is gebroken. Onderhoud heeft hem vervangen door “wat er in de la lag” en de lijn weer opgestart.',
        ask: 'Wat vraag je?',
        model: 'Welke klasse had de oorspronkelijke bout, bijvoorbeeld 8.8 of 10.9, en welke klasse zit er nu in? Een lagere klasse heeft een lagere vloeigrens en kan bij hetzelfde aanhaalmoment uitrekken of breken. Is hij aangehaald op het voorgeschreven moment? En waarom brak de eerste: overbelasting, vermoeiing door trillingen, of corrosie? Hem één op één vervangen zonder dat te weten, herhaalt misschien gewoon de breuk. (De module Lassen en verbinden behandelt boutklassen, voorspanning en aanhalen uitgebreid.)',
        rubric: [
          'Vraagt naar de boutklasse van de oude en de nieuwe bout',
          'Brengt het aanhaalmoment in',
          'Vraagt waarom de eerste bout bezweek voordat het issue wordt gesloten',
        ],
      },
      sayIt: 'Leg een onderhoudsmonteur in 60 seconden uit wat de vloeigrens en een veiligheidsfactor zijn.',
      terms: [
        {
          term: 'Trekproef',
          def: 'Een proefstaaf uittrekken tot hij breekt en daarbij spanning uitzetten tegen rek.',
        },
        {
          term: 'Vloeigrens',
          def: 'De spanning waarbij blijvende vervorming begint.',
        },
        {
          term: 'Treksterkte',
          def: 'UTS: de hoogste spanning die een materiaal haalt voordat het insnoert en breekt.',
        },
        {
          term: 'Taai',
          def: 'Rekt flink uit voordat het breekt, en geeft zo een waarschuwing; de meeste staalsoorten, aluminium, koper.',
        },
        {
          term: 'Bros',
          def: 'Breekt bijna zonder waarschuwing; gietijzer, glas, heel hard staal.',
        },
        {
          term: 'Veiligheidsfactor',
          def: 'Sterkte gedeeld door de werkspanning: de marge voor het onbekende.',
        },
      ],
    },
    {
      id: 'eng.mechanics.testing',
      gist: 'De trekproef geeft treksterkte, vloeigrens en rek van een partij; hardheid is een goedkope screening en een omgerekende sterkte blijft een benadering.',
      title: 'De trekproef en hardheidsmetingen in de praktijk',
      pre: [
        {
          q: 'Aluminium en veel geharde staalsoorten hebben geen duidelijk punt waarop ze gaan vloeien. Welke waarde rapporteert het lab dan?',
          options: [
            'Alleen de treksterkte, want vloeien is niet te meten',
            'De hardheid, omgerekend naar een vloeiwaarde',
            'De spanning op het moment dat de staaf breekt',
            'De spanning die 0,2% blijvende rek achterlaat',
          ],
          answer: 'De spanning die 0,2% blijvende rek achterlaat',
          why: 'Voor materialen zonder duidelijk vloeipunt gebruikt EN ISO 6892-1 de 0,2%-rekgrens, Rp0,2.',
        },
      ],
      parts: [
        {
          id: 'setup',
          title: 'Hoe een trekproef werkt',
          teach: [
            'De trekproef gaat volgens EN ISO 6892-1. Een proefstaaf, een bewerkte ronde of platte staaf uit het materiaal, wordt in een trekbank geklemd en met een geregelde snelheid uitgetrokken, terwijl kracht en rek worden vastgelegd.\n\nDe meetlengte is de gemarkeerde lengte waarover de rek wordt gemeten. Bij ronde staven is die meestal proportioneel: 5,65 × √(doorsnede), dus 50 mm voor een proefstaaf van 10 mm diameter.',
          ],
          why: [
            'Een staaf die langzaam en gelijkmatig wordt uitgetrokken, laat zien wat het materiaal zelf doet. De norm schrijft vorm en snelheid daarom voor, zodat twee labs dezelfde uitkomst krijgen en jouw partij met een andere vergeleken kan worden.',
          ],
          simpler: [
            'Denk aan een zwemwedstrijd: altijd hetzelfde bad en dezelfde start, zodat de tijden vergelijkbaar zijn. Een trekproef doet dat met staal: een genormeerde staaf, op een genormeerde manier uitgetrokken, zodat elk lab hetzelfde meet.',
          ],
          ask: ['r4'],
        },
        {
          id: 'report',
          title: 'Wat het rapport zegt',
          teach: [
            'Het rapport geeft een paar waarden. Rm, de treksterkte: maximale kracht / oorspronkelijke doorsnede. ReH, de bovenste vloeigrens, voor staal met een duidelijk vloeipunt; anders Rp0,2, de rekgrens: de spanning die 0,2% blijvende rek achterlaat.\n\nA, de rek bij breuk: hoeveel langer de meetlengte na de breuk is, in %. Z, de insnoering (reduction of area) bij de hals. A en Z laten zien hoe vervormbaar (ductiel) de partij is.',
          ],
          why: [
            'Uit één curve volgt meer dan één getal. De hoogste kracht geeft de treksterkte, het punt waar het blijvend vervormt geeft de vloeigrens, en hoeveel langer de staaf wordt, zegt hoe vervormbaar hij is.',
          ],
          simpler: [
            'Denk aan een rapportcijfer met meerdere vakken. Een curve geeft meer cijfers: de hoogste kracht, het punt waar het blijvend vervormt en hoeveel de staaf rekt. Elk getal zegt iets anders over dezelfde staaf.',
          ],
          example: {
            kind: 'worked',
            text: 'Een partij S355-plaat wordt beproefd. De ronde proefstaaf heeft een diameter van 10 mm: een doorsnede van 78,5 mm² en een meetlengte van 50 mm. De kracht bij vloeien is 29,0 kN: 29.000 / 78,5 = 369 MPa, boven het minimum van 355 MPa. De maximale kracht is 41,6 kN: 41.600 / 78,5 = 530 MPa, binnen het bereik van 470 tot 630 MPa voor deze plaat.\n\nNa de breuk liggen de meetstreepjes 61 mm uit elkaar: (61 − 50) / 50 = 22% rek, net genoeg voor het minimum van 22%. Op het certificaat komt deze partij erdoor, zonder veel marge op de rek.',
          },
          ask: ['r0', 'r1'],
        },
        {
          id: 'hardness',
          title: 'Hardheid meten met een indruk',
          teach: [
            'Hardheidsmetingen drukken een indringer in het oppervlak. Brinell (ISO 6506): een hardmetalen kogel van 10 mm, vaak met 3.000 kgf, en je meet de diameter van de indruk; geschreven als HBW. Vickers (ISO 6507): een diamanten piramide, je meet de diagonalen, elke last van piepklein tot groot, geschreven als HV10 voor 10 kgf.\n\nRockwell (ISO 6508): een diamanten kegel voor HRC, de diepte wordt automatisch gemeten. Snel, dus geschikt voor de werkvloer.',
          ],
          why: [
            'Hard materiaal laat zich moeilijk indrukken. De indringer laat dus een kleinere indruk achter, of zakt minder diep. Zo meet je hardheid zonder een staaf te breken, in seconden.',
          ],
          simpler: [
            'Denk aan je voetafdruk in nat zand en op een aangestampt pad. In het natte zand laat je een diepe afdruk achter, op het pad maar een vage. Hardheidsmeters doen dat met een indringer en meten de indruk.',
          ],
          ask: ['r5'],
        },
        {
          id: 'place',
          title: 'Welke meting waar',
          teach: [
            'Elke meting heeft zijn plek. Brinell middelt over een grote indruk: goed voor gietstukken en grof materiaal. Vickers met een kleine last meet dunne lagen en de hardingsdiepte (case depth) op een doorgezaagde doorsnede. Rockwell is snel, maar het deel moet dik genoeg zijn, heel grof tien keer de indrukdiepte, met een schone, vlakke plek.\n\nEen ontkoolde huid (decarburised skin), waar het oppervlak in de oven koolstof verloor, meet zacht. Slijp die eerst weg, anders liegt de meting.',
          ],
          why: [
            'Een indruk moet passen bij wat je meet. Een grote kogel middelt over een gietstuk, een kleine piramide past in een dunne laag. Een zachte huid geeft een lage waarde die niets over de kern zegt.',
          ],
          simpler: [
            'Denk aan een kaart. Een kaart van het hele land laat grote lijnen zien, een stadsplattegrond één straat. De goede schaal hangt af van wat je wilt zien. Zo past een grote indruk bij grof materiaal en een kleine bij een dunne laag.',
          ],
          ask: ['r2'],
        },
        {
          id: 'convert',
          title: 'Hardheid omrekenen naar sterkte',
          teach: [
            'Een hardheidsomrekening vertaalt de ene schaal naar een andere, of naar een geschatte treksterkte, met tabellen uit ISO 18265; voor staal heel grof Rm ≈ 3,4 × HB (in MPa). De norm waarschuwt zelf dat die omrekeningen benaderingen zijn en het minst betrouwbaar voor sterkte.\n\nEen hardheidsmeting is dus een goedkope screening: prima om een zachte partij te vinden, geen vervanging van een trekproef als de sterkte ertoe doet. Een scherpe vraag: “Omgerekend of gemeten?”',
          ],
          why: [
            'Hardheid en sterkte hangen samen, maar niet met één vaste formule. Een omrekening is een gemiddelde over veel proeven, en jouw partij kan daar flink van afwijken. Daarom blijft een omgerekende waarde een schatting.',
          ],
          simpler: [
            'Denk aan een schoenmaat die je schat uit iemands lengte. Meestal klopt het ongeveer, maar sommige mensen hebben grotere of kleinere voeten dan gemiddeld. Een omgerekende sterkte is zo’n schatting: voor jouw partij kan hij ernaast zitten.',
          ],
          ask: ['r3', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Is die 260 HB gemeten, of omgerekend uit HRC? Omgerekend is een gok; ik wil een echte trekproef op deze charge.”',
      recall: [
        {
          q: 'In een trekproefrapport staat “Rm = 520 MPa”. Wat is Rm?',
          options: [
            'De spanning waarbij het materiaal begint te vloeien',
            'De treksterkte: de maximale kracht gedeeld door de oorspronkelijke doorsnede',
            'De rek bij breuk, in procenten',
            'De hardheid, omgerekend naar MPa',
          ],
          answer: 'De treksterkte: de maximale kracht gedeeld door de oorspronkelijke doorsnede',
          why: 'Rm is de treksterkte: de hoogste kracht uit de proef gedeeld door de oorspronkelijke doorsnede. De vloeigrens heet ReH of Rp0,2.',
        },
        {
          q: 'Welk getal in een trekproefrapport zegt hoeveel langer de proefstaaf is geworden voordat hij brak?',
          options: [
            'Rm, de treksterkte',
            'ReH, de bovenste vloeigrens',
            'A, de rek bij breuk',
            'Rp0,2, de rekgrens',
          ],
          answer: 'A, de rek bij breuk',
          why: 'A is de rek bij breuk: hoeveel langer de meetlengte na de breuk is, in procenten. Rm, ReH en Rp0,2 zijn spanningen, geen uitrekking.',
        },
        {
          q: 'Je moet de hardheid controleren van een geharde laag van 0,5 mm diep, op een doorgezaagde, gepolijste doorsnede van een tandwiel. Welke meting past?',
          options: [
            'Brinell met een kogel van 10 mm, voor een grote gemiddelde indruk',
            'Rockwell C op de buitenkant van de tand',
            'Vickers met een kleine last',
            'Een vijltest door de operator',
          ],
          answer: 'Vickers met een kleine last',
          why: 'Een kleine Vickers-indruk past in een dunne laag en kan in stapjes van het oppervlak naar binnen worden gezet.',
        },
        {
          q: 'Een ingangscontrole meet 200 HB op een stalen staaf, en een tabel rekent dat om naar zo’n 675 MPa treksterkte. Hoe behandel je die 675 MPa?',
          options: [
            'Een schatting: bevestig met een trekproef als het moet',
            'Als een gemeten waarde, even goed als een trekproef',
            'Als de vloeigrens, voor de sterkteberekening',
            'Als zinloos: hardheid zegt helemaal niets over sterkte',
          ],
          answer: 'Een schatting: bevestig met een trekproef als het moet',
          why: 'Omrekeningen volgens ISO 18265 zijn benaderingen; ze screenen een partij maar vervangen geen trekproef.',
        },
        {
          q: 'Wat hoort bij een trekproef volgens EN ISO 6892-1? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Een slingerhamer breekt de staaf',
            'Kracht en rek worden vastgelegd',
            'De staaf wordt met een geregelde snelheid uitgetrokken',
            'De staaf wordt eerst roodgloeiend gemaakt',
            'Een bewerkte proefstaaf wordt in een trekbank geklemd',
          ],
          answers: [
            'Kracht en rek worden vastgelegd',
            'De staaf wordt met een geregelde snelheid uitgetrokken',
            'Een bewerkte proefstaaf wordt in een trekbank geklemd',
          ],
          why: 'Een bewerkte staaf gaat in een trekbank en wordt met een geregelde snelheid uitgetrokken, terwijl kracht en rek worden vastgelegd. De slingerhamer hoort bij de kerfslagproef.',
        },
        {
          q: 'Koppel elke hardheidsmeting aan zijn kenmerk.',
          kind: 'match',
          pairs: [
            ['Brinell (HBW)', 'Een grote hardmetalen kogel; je meet de diameter van de indruk'],
            ['Vickers (HV)', 'Een diamanten piramide; je meet de diagonalen, elke last'],
            ['Rockwell (HRC)', 'Een diamanten kegel; de diepte wordt automatisch gemeten'],
          ],
          why: 'Brinell gebruikt een grote kogel en meet de diameter van de indruk, Vickers een diamanten piramide waarvan je de diagonalen meet, en Rockwell een diamanten kegel waarvan de diepte automatisch wordt gemeten.',
        },
      ],
      practice: [
        {
          q: 'Een leverancier geeft een treksterkte die uit een hardheidsmeting is omgerekend. Wat is de beste reactie als de sterkte ertoe doet?',
          kind: 'best',
          options: [
            'Het getal accepteren, want hardheid en sterkte zijn hetzelfde',
            'Vragen of de omrekening is bevestigd met een trekproef op deze partij',
            'Het getal accepteren, want hardheid is nauwkeuriger dan een trekproef',
            'Vragen welke hardheidsmeter gebruikt is',
          ],
          answer: 'Vragen of de omrekening is bevestigd met een trekproef op deze partij',
          close: 'Vragen welke hardheidsmeter gebruikt is',
          why: 'Een omrekening is een schatting. Als de sterkte ertoe doet, vraag je een gemeten trekproef. Het merk van de meter zegt daar weinig over.',
        },
      ],
      situation: {
        scene: 'Bij een leveranciersaudit voor gesmede flenzen laat de kwaliteitsmanager trots zien dat elk smeedstuk een Rockwell-meting krijgt, en dat de uitkomst wordt omgerekend naar een treksterkte voor het certificaat. Trekproeven worden niet gedaan.',
        ask: 'Wat vraag je?',
        model: 'Wat eist de order of de materiaalnorm: een gemeten trekproef per charge, of is hardheid toegestaan? Omgerekende sterkte is een schatting, dus als de klantspecificatie om Rm, Rp0,2 en rek vraagt, voldoet een omrekening niet. Waar op het smeedstuk wordt de hardheid gemeten, en gaat de huid er eerst af? Hardheid is een goede 100%-screening; vraag of er per charge of per partij een trekproef bij kan.',
        rubric: [
          'Onderscheidt gemeten trekwaarden van omgerekende schattingen',
          'Controleert de eis in de order of de norm',
          'Houdt hardheid als screening en vraagt naar de voorbereiding van het oppervlak',
        ],
      },
      sayIt: 'Leg een inkoper in 60 seconden uit wat een trekproefrapport je vertelt en waarom een omgerekende hardheid niet hetzelfde is.',
      terms: [
        {
          term: 'Proefstaaf',
          def: 'Een bewerkte staaf uit het materiaal, die bij de trekproef wordt uitgetrokken.',
        },
        {
          term: 'Meetlengte',
          def: 'De gemarkeerde lengte waarover bij de trekproef de rek wordt gemeten; meestal 5,65 × √(doorsnede).',
        },
        {
          term: 'Rekgrens',
          def: 'Rp0,2: de spanning die 0,2% blijvende rek achterlaat; gebruikt als er geen duidelijk vloeipunt is.',
        },
        {
          term: 'Rek bij breuk',
          def: 'A: hoeveel langer de meetlengte na de breuk is, in %; een maat voor vervormbaarheid (ductility).',
        },
        {
          term: 'Vickers',
          def: 'Hardheidsmeting met een diamanten piramide (HV); kleine lasten kunnen dunne lagen meten.',
        },
        {
          term: 'Hardheidsomrekening',
          def: 'De ene hardheidsschaal vertalen naar een andere, of naar een geschatte treksterkte, met tabellen uit ISO 18265; een benadering.',
        },
      ],
    },
    {
      id: 'eng.mechanics.toughness',
      gist: 'Taaiheid is de energie (J) die een materiaal opneemt voor het breekt (kerfslagproef); koolstofstaal wordt bros onder een bepaalde temperatuur, austenitisch rvs niet.',
      title: 'Taaiheid, brosse breuk en de kerfslagproef',
      pre: [
        {
          q: 'Twee constructiestaalsoorten heten S355JR en S355J2. Wat is het verschil?',
          options: [
            'J2 is kerfslaggetest bij −20 °C, JR bij +20 °C',
            'J2 heeft een hogere vloeigrens dan JR, zo’n 10% meer',
            'J2 bevat meer chroom, dus het roest minder',
            'JR is om te lassen, J2 alleen om te bouten',
          ],
          answer: 'J2 is kerfslaggetest bij −20 °C, JR bij +20 °C',
          why: 'Beide moeten 27 J halen in de kerfslagproef; JR bij +20 °C, J2 bij −20 °C (EN 10025-2). De vloeigrens is gelijk.',
        },
      ],
      parts: [
        {
          id: 'charpy',
          title: 'Taaiheid en de kerfslagproef',
          teach: [
            'Taaiheid is de energie die een materiaal opneemt voordat het breekt, en zijn weerstand tegen een scheur die erdoorheen loopt. Sterkte en taaiheid zijn verschillend: heel hard staal is sterk maar vaak niet taai.\n\nDe kerfslagproef (Charpy test, EN ISO 148-1) meet het. Een staafje van 10 × 10 × 55 mm met een V-kerf van 2 mm wordt door een slingerende hamer gebroken; de opgenomen energie, in joule (J), is de kerfslagwaarde.',
          ],
          why: [
            'Een scheur loopt door als er genoeg energie is om steeds nieuw materiaal te scheuren. Taai materiaal verbruikt veel energie aan vervorming rond de scheurpunt, bros materiaal nauwelijks. De kerfslagproef meet dat verschil met één klap.',
          ],
          simpler: [
            'Denk aan een glas en een plastic beker die je laat vallen. Het glas breekt meteen in stukken; de beker deukt en blijft heel. Taaiheid is hoeveel klap een materiaal opvangt voordat het breekt.',
          ],
          ask: ['r4'],
        },
        {
          id: 'grades',
          title: 'JR, J0, J2 en K2',
          teach: [
            'Constructiestaal heeft na het vloeigrensgetal een kwaliteitsklasse: JR betekent minstens 27 J bij +20 °C, J0 bij 0 °C, J2 bij −20 °C, en K2 betekent 40 J bij −20 °C (EN 10025-2).\n\nHet certificaat toont drie staafjes per proef. EN 10025 legt het gemiddelde naast het minimum, en staat toe dat één waarde eronder zakt, maar niet onder 70% van het minimum.',
          ],
          why: [
            'Staal wordt brosser in de kou, dus de proef gebeurt bij een vaste temperatuur om klassen te vergelijken. Elke klasse legt een temperatuur en een minimum vast. De letters zeggen dus iets over kou en klappen, niet over sterkte.',
          ],
          simpler: [
            'Denk aan een jas voor een koude winter: je kiest hem op de laagste temperatuur waarin je buiten loopt. De letters achter de staalnaam zijn zo’n jaslabel: het staal is getest bij een bepaalde kou.',
          ],
          example: {
            kind: 'faded',
            text: 'Een staalleverancier levert S355J2-plaat voor een transportbrug buiten. Het 3.1-certificaat toont drie kerfslagwaarden (Charpy V) bij −20 °C: 31, 24 en 35 J. Het gemiddelde is 30 J, boven de 27 J die J2 vraagt. De laagste losse waarde is 24 J. De ondergrens voor een losse waarde is 70% van 27 J, ongeveer 19 J.',
            ask: 'Voldoet de partij aan J2, en is dat genoeg voor deze brug?',
            reveal: 'Ja, de partij voldoet: het gemiddelde zit boven het minimum en geen losse waarde zakt onder de ondergrens. De marge is wel klein, 3 J op het gemiddelde.\n\nVoor een brug buiten in een Nederlandse winter is J2 prima. Krijgt een onderdeel in de kou klappen, vraag dan om K2 (40 J) en vraag wie de laagste gebruikstemperatuur heeft vastgelegd.',
          },
          ask: ['r0', 'r1', 'c0'],
        },
        {
          id: 'transition',
          title: 'De taai-brosovergang',
          teach: [
            'Gewoon koolstofstaal heeft een taai-brosovergang (ductile-to-brittle transition): boven een bepaalde temperatuur breekt het taai en vezelig, eronder breekt het als glas met weinig energie. De Liberty-schepen uit de Tweede Wereldoorlog, waarvan sommige in koude zeeën scheurden, maakten dit beroemd.\n\nAustenitisch rvs zoals 304 en 316, en aluminium, hebben zo’n overgang niet: ze blijven taai in de kou. Daarom gebruiken cryogene tanks die.',
          ],
          why: [
            'In koolstofstaal schuiven lagen atomen in de kou minder makkelijk langs elkaar. Bij warmte schuiven ze en vervormt het staal taai; bij kou breekt het in plaats van te schuiven. Austenitisch rvs en aluminium blijven schuiven.',
          ],
          simpler: [
            'Denk aan chocolade. Uit de koelkast breekt het in scherpe stukken, op kamertemperatuur buigt het eerst nog. Koolstofstaal gedraagt zich zo: in de kou breekt het plotseling. Rvs blijft in de kou taai.',
          ],
          ask: ['r2'],
        },
        {
          id: 'risk',
          title: 'Wanneer brosse breuk dreigt',
          teach: [
            'Brosse breuk wordt waarschijnlijker bij lage temperatuur, dikke doorsneden, snelle belasting zoals een klap, en een scherpe kerf of scheur. Een kraan op een kade buiten in de winter, of een dik gelast frame met een scheur bij een las, heeft ze allemaal.\n\nBreuktaaiheid (fracture toughness), een materiaaleigenschap die vaak als KIc wordt geschreven, zegt hoe grote scheur een onderdeel bij een gegeven spanning verdraagt. Dat telt voor zware, hoog belaste delen; de meeste fabrieksengineers zien het alleen in schaderapporten.',
          ],
          why: [
            'Brosse breuk heeft een scherpe plek nodig waar de spanning zich verzamelt, en een snelle klap waarbij het materiaal geen tijd heeft om te vervormen. In dik materiaal kan het midden niet opzij uitwijken. Kou maakt het erger.',
          ],
          simpler: [
            'Denk aan een ijsplaat op een sloot. Een rustige voet houdt hem, maar een harde klap op één plek laat hem splijten, zeker als er al een barst in zit.',
          ],
          ask: ['r5'],
        },
        {
          id: 'hydrogen',
          title: 'Waterstofbrosheid',
          teach: [
            'Waterstofbrosheid (hydrogen embrittlement) is een aparte valkuil. Hogesterktestaal, grofweg boven 1.000 MPa treksterkte zoals bouten 10.9 en 12.9, kan bij beitsen of galvaniseren (electroplating) waterstof opnemen en uren of dagen na het aanhalen scheuren, zonder enige overbelasting.\n\nISO 4042 beschrijft uitstoken (baking) na het galvaniseren; dat verkleint het risico maar haalt het niet weg. Thermisch verzinkte bouten stoppen bij klasse 10.9 (ISO 10684). Waterstofscheuren in lassen behandelt Lassen en verbinden. De scherpe vraag bij gebroken verzinkte bouten: “Welke klasse, welke coating, en is er uitgestookt?”',
          ],
          why: [
            'Waterstof is zo klein dat het tussen de atomen van het staal kruipt. Bij spanning verzamelt het zich op zwakke plekken en maakt het staal bros, soms pas na uren. Sterker staal staat onder meer spanning.',
          ],
          simpler: [
            'Denk aan een houten hek dat regen heeft opgezogen en pas na dagen kromtrekt en scheurt. Waterstof sluipt zo in hard staal bij het galvaniseren. Pas later, onder de spanning van de bout, begint een scheur.',
          ],
          ask: ['r3'],
        },
      ],
      said: 'Wat engineers zeggen: “Het staat buiten en de heftrucks rammen ertegen. Ik wil minstens J2, en geen verzinkte 12.9-bouten op die beugel.”',
      recall: [
        {
          q: 'Een J2-plaat geeft drie kerfslagwaarden bij −20 °C: 41, 38 en 11 J. Het gemiddelde is 30 J, boven het minimum van 27 J. Hoe lees je dat?',
          options: [
            'De partij haalt het, want het gemiddelde ligt boven het minimum',
            'De partij valt af: één waarde ligt onder 70% van het minimum',
            'De partij haalt het, want 11 J is één staafje van de drie',
            'De 11 J valt weg, want de laagste van de drie telt niet mee',
          ],
          answer: 'De partij valt af: één waarde ligt onder 70% van het minimum',
          why: 'Het gemiddelde haalt 27 J, maar J2 begrenst ook een losse waarde: die mag lager zijn dan het minimum, maar niet onder 70% ervan, zo’n 19 J. Met 11 J valt de partij af.',
        },
        {
          q: 'Een leverancier biedt plaat in J2 of in K2 aan voor een brug in de kou. Waarin verschillen die twee klassen?',
          options: [
            'K2 vraagt meer kerfslagenergie bij dezelfde temperatuur',
            'K2 is bestemd voor een hogere temperatuur dan J2',
            'K2 en J2 verschillen in sterkte, niet in taaiheid',
            'K2 en J2 vragen dezelfde energie in de kerfslagproef',
          ],
          answer: 'K2 vraagt meer kerfslagenergie bij dezelfde temperatuur',
          why: 'J2 en K2 worden beide bij −20 °C getest, maar K2 vraagt meer energie (40 J tegen 27 J). Het verschil zit dus in taaiheid, niet in sterkte.',
        },
        {
          q: 'Welk van deze materialen heeft geen taai-brosovergang en blijft taai in diepe kou?',
          options: [
            'Constructiestaal S235JR',
            'Grijs gietijzer, zoals voor machinebedden',
            'Austenitisch roestvast staal 304',
            'Gereedschapsstaal van 60 HRC',
          ],
          answer: 'Austenitisch roestvast staal 304',
          why: 'Austenitisch rvs en aluminium houden hun taaiheid bij lage temperatuur; koolstofstaal en gietijzer verliezen die.',
        },
        {
          q: 'Elektrolytisch verzinkte 12.9-bouten op een persgereedschap scheuren twee dagen na de montage, zonder overbelasting. Wat is de meest waarschijnlijke oorzaak?',
          options: [
            'Vermoeiing door de persslagen in twee dagen',
            'Een aanhaalmoment dat te laag stond',
            'Kruip van het boutstaal bij kamertemperatuur',
            'Waterstofbrosheid door het verzinken',
          ],
          answer: 'Waterstofbrosheid door het verzinken',
          why: 'Hogesterktebouten kunnen bij het galvaniseren waterstof opnemen en later onder hun eigen voorspanning scheuren; uitstoken na het galvaniseren verkleint dat risico.',
        },
        {
          q: 'Welke uitspraken over taaiheid en de kerfslagproef kloppen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Sterk en taai betekenen hetzelfde',
            'Een gekerfd staafje wordt door een slinger gebroken',
            'De kerfslagwaarde zegt hoe hard het staal is',
            'Heel hard staal is vaak sterk, maar niet taai',
            'De opgenomen energie wordt in joule gemeten',
          ],
          answers: [
            'Een gekerfd staafje wordt door een slinger gebroken',
            'Heel hard staal is vaak sterk, maar niet taai',
            'De opgenomen energie wordt in joule gemeten',
          ],
          why: 'De proef breekt een gekerfd staafje met een slingerhamer en meet de opgenomen energie in joule. Sterkte en taaiheid zijn verschillend, en hardheid is een andere meting.',
        },
        {
          q: 'Welke combinatie van materiaal, dikte, temperatuur en belasting maakt een brosse breuk het waarschijnlijkst?',
          options: [
            'Koolstofstaal, dikke doorsnede, vorst, een klap en een scherpe scheur',
            'Austenitisch rvs, dunne plaat, vorst en een rustige last',
            'Koolstofstaal, dunne plaat, zomerweer en een rustige last',
            'Aluminium, dikke doorsnede, vorst en een klap op de scherpe scheur',
          ],
          answer: 'Koolstofstaal, dikke doorsnede, vorst, een klap en een scherpe scheur',
          why: 'Brosse breuk vraagt koolstofstaal onder de overgangstemperatuur, een dikke doorsnede, een snelle klap en een scherpe kerf. Rvs en aluminium blijven in de kou taai.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke staalklasse aan zijn kerfslageis.',
          kind: 'match',
          pairs: [
            ['JR', 'Minstens 27 J bij +20 °C'],
            ['J0', 'Minstens 27 J bij 0 °C'],
            ['J2', 'Minstens 27 J bij −20 °C'],
            ['K2', 'Minstens 40 J bij −20 °C'],
          ],
          why: 'JR, J0 en J2 vragen 27 J bij steeds lagere temperatuur (+20, 0 en −20 °C), en K2 vraagt 40 J bij −20 °C.',
        },
      ],
      situation: {
        scene: 'Bij een staalbouwer wil inkoop het staal voor de frames van laadbruggen buiten omzetten van S355J2 naar S355JR, dat goedkoper is en op voorraad ligt. De bruggen worden de hele winter gebruikt en krijgen klappen van heftrucks.',
        ask: 'Wat vraag je?',
        model: 'JR wordt alleen kerfslaggetest bij +20 °C; J2 bij −20 °C. De bruggen staan buiten in de winter en krijgen klappen, precies waar het risico op brosse breuk zit. Vraagt de ontwerpnorm of de klant om J2? Wat zegt de constructeur over de laagste gebruikstemperatuur? Als de besparing per brug klein is, is het dat risico waard? Elke wijziging moet door engineering worden goedgekeurd, niet door inkoop alleen.',
        rubric: [
          'Legt uit dat JR en J2 verschillen in proeftemperatuur, niet in sterkte',
          'Koppelt winterse buitenomstandigheden en klappen aan het risico op brosse breuk',
          'Vraagt om goedkeuring door engineering en de eis in de ontwerpnorm',
        ],
      },
      sayIt: 'Leg een inkoper in 60 seconden uit waarom S355JR en S355J2 even sterk zijn maar niet uitwisselbaar.',
      terms: [
        {
          term: 'Taaiheid',
          def: 'De energie die een materiaal opneemt voordat het breekt; zijn weerstand tegen een doorlopende scheur.',
        },
        {
          term: 'Kerfslagproef',
          def: 'Slagproef (EN ISO 148-1): een gekerfd staafje wordt door een slinger gebroken en de opgenomen energie, in J, wordt gemeten.',
        },
        {
          term: 'Kerfslagwaarde',
          def: 'De energie in joule die een kerfslagstaafje opneemt als het breekt.',
        },
        {
          term: 'Taai-brosovergang',
          def: 'Het temperatuurgebied waarin koolstofstaal overgaat van taaie naar brosse breuk.',
        },
        {
          term: 'Breuktaaiheid',
          def: 'KIc: hoe grote scheur een materiaal bij een gegeven spanning verdraagt voordat hij doorloopt.',
        },
        {
          term: 'Waterstofbrosheid',
          def: 'Vertraagde scheurvorming in hogesterktestaal dat waterstof heeft opgenomen, bijvoorbeeld bij galvaniseren.',
        },
      ],
    },
    {
      id: 'eng.mechanics.traceability',
      gist: 'Een materiaalcertificaat bewijst alleen iets zolang het chargenummer met het onderdeel meegaat; PMI vangt veel verwisselingen, maar XRF ziet koolstof slecht.',
      title: 'Materiaalcertificaten, traceerbaarheid en verwisselingen',
      pre: [
        {
          q: 'Op het eind van een stalen staaf staat een geverfde code als “H 4417852”. Wat is dat?',
          options: [
            'Het ordernummer van de klant, voor de expeditie',
            'Het gewicht van de staaf in gram, voor het voorraadbeheersysteem',
            'Het chargenummer, dat de staaf aan zijn certificaat koppelt',
            'De prijscode van de staalhandel',
          ],
          answer: 'Het chargenummer, dat de staaf aan zijn certificaat koppelt',
          why: 'Het chargenummer identificeert de smelt waar het staal uit kwam; het certificaat geeft de beproeving van die charge.',
        },
      ],
      parts: [
        {
          id: 'docs',
          title: 'Soorten certificaten',
          teach: [
            'EN 10204 bepaalt de soorten keuringsdocumenten. Een 2.1 is alleen een verklaring dat het product aan de order voldoet. Een 2.2-testrapport geeft uitslagen van de routinecontroles van de maker, niet per se van jouw partij. Een inspectiecertificaat 3.1 geeft uitslagen van de geleverde partij zelf, getekend door de keurder van de maker, onafhankelijk van de productie. Een 3.2 is ook getekend door een keurder van de koper of een derde partij.\n\nVeiligheidskritische delen vragen meestal 3.1; drukapparatuur en offshore vaak 3.2.',
          ],
          why: [
            'Hoe meer een document bewijst, hoe meer partijen ervoor tekenen. Een 2.1 is een belofte van de maker, een 3.1 toont uitslagen van jouw partij, getekend door de keurder van de maker, en een 3.2 voegt een onafhankelijke keurder toe.',
          ],
          simpler: [
            'Denk aan een garantiebewijs bij een fiets. Een stempel van de winkel zegt weinig, een rapport van de monteur over jouw fiets zegt meer. Zo gaat het met certificaten: hoe meer handtekeningen over jouw partij, hoe meer bewijs.',
          ],
          ask: ['r1'],
        },
        {
          id: 'heat',
          title: 'Het chargenummer',
          teach: [
            'Het chargenummer (heat number) is de identiteit van de smelt, de partij staal die in de staalfabriek is gegoten. Het staat gestempeld of geverfd op de staaf en gedrukt op het certificaat.\n\nTraceerbaarheid betekent dat je dat nummer kunt volgen van certificaat via zagen, verspanen en montage tot het eindproduct. Elke keer dat een staaf gezaagd wordt, moet het nummer mee naar de stukken; is het weg, dan bewijst het certificaat niets meer over het onderdeel.',
          ],
          why: [
            'Elke smelt heeft haar eigen samenstelling en eigenschappen. Het nummer is de enige schakel tussen het metaal in je hand en de beproeving op papier. Valt het weg bij het zagen, dan bewijst het certificaat niets meer over dat stuk.',
          ],
          simpler: [
            'Denk aan het volglabel op een pakket: het nummer verbindt het pakket met zijn gegevens. Haal je het label eraf, dan weet niemand meer bij welke gegevens het pakket hoort. Zo hoort het nummer op elk stuk te blijven.',
          ],
          ask: ['r4'],
        },
        {
          id: 'read',
          title: 'Een certificaat lezen',
          teach: [
            'Een certificaat lezen: noemt het de juiste soort, maat en leveringstoestand, bijvoorbeeld 42CrMo4 veredeld, Ø50? Liggen de gemeten vloeigrens, treksterkte, rek en kerfslagwaarden boven de minima van de norm voor die maat? Klopt de chemische samenstelling?\n\nEen certificaat kan ook fout zijn of zelfs vervalst. Lijken getallen te rond, of zijn ze gelijk over verschillende charges, stel dan vragen.',
          ],
          why: [
            'Een certificaat is alleen zinvol als het klopt met wat je bestelde. Je vergelijkt soort, maat en toestand met de bestelling, en de gemeten waarden met de minima. Te ronde of gelijke getallen wijzen op een kopie of fout.',
          ],
          simpler: [
            'Denk aan een kassabon die je naloopt voor je de winkel verlaat. Staat alles erop wat je kocht, kloppen de bedragen? Zo loop je een certificaat na: staat er wat je bestelde, en halen de getallen de eisen?',
          ],
          ask: ['r3'],
        },
        {
          id: 'mixup',
          title: 'Verwisseling en PMI',
          teach: [
            'Een materiaalverwisseling (mix-up) komt vaak voor en is onzichtbaar: C45 en 42CrMo4 zien er hetzelfde uit, net als 304 en 316. PMI (positive material identification) controleert de legering ter plekke, vaak met een handheld XRF-analyser, een pistool dat in seconden de elementen leest.\n\nXRF ziet chroom, nikkel en molybdeen goed, maar lichte elementen zoals koolstof slecht; vonkspectrometrie (OES) kan koolstof meten. XRF onderscheidt dus 304 van 316, maar geen laag- van middelkoolstofstaal.',
          ],
          why: [
            'Sommige staalsoorten lijken op het oog identiek maar verschillen in legering. Een XRF-pistool meet de elementen door ze met röntgen aan te slaan. Zware elementen geeft het goed, maar koolstof is zo licht dat het signaal ontbreekt.',
          ],
          simpler: [
            'Denk aan suiker en zout in gelijke potten. Je ziet het verschil niet, tot je proeft. Een PMI-meting is die proefhap voor staal: ze leest de legering ter plekke, maar proeft niet alle ingrediënten even goed.',
          ],
          ask: ['r2', 'r0'],
        },
        {
          id: 'action',
          title: 'Wat doe je bij een verwisseling',
          teach: [
            'Wordt er een verwisseling gevonden, dan volgt de aanpak het chargenummer: elke staaf van die charge in quarantaine, nagaan welke onderdelen er al van gemaakt zijn, en de leverancier om de oorzaak vragen.\n\nExperts discussiëren over de kosten: 100% PMI op binnenkomende staven kost tijd; overslaan kost een terugroepactie. Veel fabrieken doen 100% PMI op rvs en gelegeerd staal voor kritische delen, en steekproeven elders. Een scherpe vraag: “Kun je me het chargenummer op dit onderdeel laten zien, en het certificaat erachter?”',
          ],
          why: [
            'Eén verwisseling betekent dat meer staven kunnen kloppen met het certificaat, maar niet met de charge. Daarom volg je het chargenummer: je zet de charge vast, zoekt wat er al van gemaakt is en laat de leverancier de oorzaak uitzoeken.',
          ],
          simpler: [
            'Denk aan een terugroepactie van voedsel: één verkeerde partij en alles met hetzelfde batchnummer gaat van de plank. Bij staal doe je hetzelfde: de hele charge vast, en nagaan wat er al van gemaakt is.',
          ],
          example: {
            kind: 'faded',
            text: 'Een verspaner ontvangt 40 staven 42CrMo4 veredeld, Ø60, voor aandrijfassen. Het 3.1-certificaat toont Rp0,2 760 MPa en Rm 980 MPa; de norm vraagt bij deze maat minstens 650 MPa en 900 tot 1.100 MPa, dus de waarden kloppen. Een PMI-controle met een handheld XRF op alle 40 staven vindt 3 staven met bijna geen chroom en geen molybdeen. Dat is 7,5% van de staven.',
            ask: 'Wat zijn die drie staven waarschijnlijk, en wat doe je met de levering?',
            reveal: 'Zonder chroom en molybdeen is het waarschijnlijk gewoon koolstofstaal zoals C45. XRF laat het ontbrekende chroom en molybdeen goed zien, maar kan niet zeggen hoeveel koolstof erin zit.\n\nZet de hele levering in quarantaine, markeer de drie staven, kijk of er al assen uit deze levering gezaagd zijn en test die, en vraag de staalhandel hoe de staven verwisseld zijn. Het certificaat klopte voor de charge; de staven waren niet allemaal van die charge.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Het certificaat is goed, maar drie staven hebben geen chroom. Iemand heeft de stellingen door elkaar gehaald.”',
      recall: [
        {
          q: 'Een PMI-controle op 120 binnenkomende rvs-staven vindt er 8 die 304 zijn in plaats van 316. Welk deel van de staven is fout, in %?',
          number: 6.67,
          tolerance: 0.1,
          unit: '%',
          hint: 'Deel de foute staven door alle gecontroleerde staven en maak er een percentage van.',
          why: '8 / 120 = 0,0667 = 6,67%.',
        },
        {
          q: 'Welk EN 10204-document geeft uitslagen van de geleverde partij zelf, getekend door de keurder van de maker die onafhankelijk is van de productie?',
          options: [
            'Inspectiecertificaat 3.1',
            'Testrapport 2.2',
            'Verklaring van overeenstemming 2.1',
            'Een pakbon met de staalsoort erop',
          ],
          answer: 'Inspectiecertificaat 3.1',
          why: 'Een 3.1 geeft specifieke uitslagen van de partij; een 2.2 niet-specifieke uitslagen, een 2.1 helemaal geen.',
        },
        {
          q: 'Welke verwisseling kan een handheld XRF-analyser niet betrouwbaar vinden?',
          options: [
            '304 geleverd in plaats van 316, allebei rvs',
            'Messing geleverd in plaats van brons',
            'Aluminium geleverd in plaats van rvs, of andersom',
            'Een laagkoolstofstaal in plaats van C45',
          ],
          answer: 'Een laagkoolstofstaal in plaats van C45',
          why: 'XRF leest zwaardere elementen zoals Cr, Ni en Mo goed, maar geen koolstof; C45 en een laagkoolstofstaal verschillen vooral in koolstof.',
        },
        {
          q: 'Een 3.1-certificaat voor 42CrMo4 veredeld, Ø60, toont Rp0,2 = 620 MPa, terwijl de norm bij deze maat minstens 650 MPa vraagt. Wat doe je?',
          options: [
            'Accepteren: 620 ligt dicht genoeg bij 650 voor het meeste gebruik',
            'Accepteren, maar de bouten iets minder aanhalen',
            'De partij blokkeren: hij zakt voor zijn eigen certificaat',
            'De hardheid opnieuw meten en die gebruiken',
          ],
          answer: 'De partij blokkeren: hij zakt voor zijn eigen certificaat',
          why: 'Het certificaat zelf toont een afwijking; de partij gaat op hold tot engineering en de leverancier beslissen.',
        },
        {
          q: 'Wat hoort bij goede traceerbaarheid van staal? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Het certificaat noemt het ordernummer van de klant, niet het chargenummer',
            'Het nummer staat gestempeld of geverfd op het onderdeel',
            'Na het zagen mag het nummer wegvallen, het certificaat blijft geldig',
            'Het certificaat is gekoppeld aan het chargenummer in het orderdossier',
            'Het nummer is te volgen van certificaat tot eindproduct',
          ],
          answers: [
            'Het nummer staat gestempeld of geverfd op het onderdeel',
            'Het certificaat is gekoppeld aan het chargenummer in het orderdossier',
            'Het nummer is te volgen van certificaat tot eindproduct',
          ],
          why: 'Traceerbaarheid betekent dat het chargenummer op het onderdeel staat en te volgen is van certificaat tot eindproduct. Valt het weg bij het zagen, dan bewijst het certificaat niets meer.',
        },
        {
          q: 'Een staaf komt binnen bij goederenontvangst met een 3.1-certificaat. Zet de controles in de goede volgorde.',
          kind: 'order',
          items: [
            'Het chargenummer op de staaf en op het certificaat opzoeken',
            'Nagaan of soort, maat en toestand kloppen met de bestelling',
            'De gemeten waarden vergelijken met de minima van de norm',
            'Een PMI-controle op een paar staven doen om de legering te bevestigen',
          ],
          why: 'Eerst koppel je de staaf aan zijn certificaat via het chargenummer. Dan kijk je of het certificaat beschrijft wat je bestelde, dan of de waarden de minima halen, en tot slot bevestigt een PMI-controle ter plekke dat het metaal is wat het papier zegt.',
        },
      ],
      practice: [
        {
          q: 'Bij een haakblok dat faalde is niet meer te vinden uit welke charge het staal kwam. Wat is de beste verbetering van het proces?',
          kind: 'best',
          options: [
            'Een extra keurder bij de proefbelasting inzetten',
            'De haken vaker laten proefbelasten',
            'Het chargenummer bij het zagen op de stukken zetten',
            'Het certificaat bij de leverancier laten bewaren',
          ],
          answer: 'Het chargenummer bij het zagen op de stukken zetten',
          close: 'Een extra keurder bij de proefbelasting inzetten',
          why: 'Het nummer ging verloren bij het zagen. Je lost het op waar het misging: een vaste stap die het nummer meeneemt naar elk stuk.',
        },
      ],
      situation: {
        scene: 'Bij een maker van hijsmiddelen faalde een haakblok bij een proefbelasting. Tijdens het onderzoek kan niemand vinden uit welke charge staal de haak gemaakt is: de staafeinden zijn afgezaagd en weggegooid.',
        ask: 'Wat stel je voor het proces voor?',
        model: 'De traceerbaarheid brak bij de zaag. Kunnen we het overzetten van het chargenummer een vaste stap maken bij elke zaagsnede, met een eenvoudige controle, bijvoorbeeld het nummer op elk stuk slaan of op de routekaart houden? Veiligheidskritische delen moeten het nummer tot het eind dragen, en het certificaat hoort gekoppeld in het orderdossier. PMI op binnenkomend gelegeerd staal is goedkoop vergeleken met dit onderzoek. Daarna kunnen we terugzoeken naar andere delen uit dezelfde stelling.',
        rubric: [
          'Vindt het punt waar de traceerbaarheid verloren ging',
          'Stelt een standaardstap voor om het chargenummer bij elke snede over te zetten',
          'Stelt PMI of certificaatcontrole bij de goederenontvangst voor op kritisch materiaal',
        ],
      },
      sayIt: 'Leg een magazijnchef in 60 seconden uit waarom het geverfde nummer op het eind van een staaf ertoe doet.',
      terms: [
        {
          term: 'EN 10204',
          def: 'De norm voor soorten keuringsdocumenten voor metalen producten: 2.1, 2.2, 3.1 en 3.2.',
        },
        {
          term: 'Inspectiecertificaat 3.1',
          def: 'Document met uitslagen van de geleverde partij, getekend door de keurder van de maker, onafhankelijk van de productie.',
        },
        {
          term: 'Chargenummer',
          def: 'De identiteit van de smelt waar het staal uit kwam; koppelt een staaf aan zijn certificaat.',
        },
        {
          term: 'Traceerbaarheid',
          def: 'Materiaal kunnen volgen van zijn certificaat via elke stap tot het eindproduct.',
        },
        {
          term: 'PMI',
          def: 'Positive material identification: de legering ter plekke controleren, vaak met een handheld XRF-analyser.',
        },
        {
          term: 'Materiaalverwisseling',
          def: 'Een verkeerde staalsoort geleverd of gebruikt, vaak onzichtbaar omdat de soorten op elkaar lijken.',
        },
      ],
    },
    // Onderwerp: Vermoeiing en breuk
    {
      id: 'eng.mechanics.fatigue',
      gist: 'Vermoeiing breekt een onderdeel door herhaalde spanning onder de vloeigrens, meestal bij een kerf; sterker materiaal helpt weinig, de kerf wegnemen wel.',
      film: 'eng.mechanics.fatigue',
      title: 'Vermoeiing en kerfwerking',
      pre: [
        {
          q: 'Een as breekt na twee jaar in bedrijf. De berekende spanning lag altijd ruim onder de vloeigrens. Wat is het meest waarschijnlijke mechanisme?',
          options: [
            'Vermoeiing: miljoenen lastwisselingen lieten een scheur groeien',
            'Eén overbelasting die boven de vloeigrens uitkwam',
            'Het staal is zacht geworden door de warmte uit het lager ernaast',
            'Alleen corrosie van de verflaag',
          ],
          answer: 'Vermoeiing: miljoenen lastwisselingen lieten een scheur groeien',
          why: 'Herhaalde spanning ver onder de vloeigrens kan op den duur toch een scheur laten groeien.',
        },
      ],
      parts: [
        {
          id: 'cycles',
          title: 'Miljoenen kleine wisselingen',
          teach: [
            'Vermoeiing is volgens veel schattingen de meest voorkomende reden dat machineonderdelen breken: een belasting die miljoenen keren terugkomt, laat een kleine scheur groeien tot het onderdeel knapt, ook al blijft de spanning ruim onder de vloeigrens.\n\nElke herhaling is één lastwisseling: bij een draaiende as die doorbuigt, is één omwenteling één wisseling. Een as op 1.500 toeren per minuut krijgt meer dan 2 miljoen lastwisselingen per dag.',
          ],
          why: [
            'Bij elke wisseling schuift het metaal op microscopisch niveau een heel klein stukje, ook ruim onder de vloeigrens. Eén keer is onschuldig, maar de schade telt op tot een scheur. Een doorbuigende, draaiende as haalt zo miljoenen wisselingen per dag.',
          ],
          simpler: [
            'Denk aan een paperclip die je heen en weer buigt. Buig je hem even, dan gebeurt er niets, maar na genoeg keren breekt hij, ook al buig je nooit hard. Vermoeiing werkt zo: kleine buigingen tellen op tot een breuk.',
          ],
          ask: ['r0'],
        },
        {
          id: 'marks',
          title: 'Rustlijnen in het breukvlak',
          teach: [
            'Een vermoeiingsbreuk heeft een typisch uiterlijk. Rustlijnen, gebogen ringen zoals de lijnen die een golf op het strand achterlaat, waaieren uit vanaf het startpunt van de scheur. De scheur groeit in elke periode van draaien een stukje, en elke stop of lastverandering laat een ring achter.\n\nAan het eind is het overgebleven metaal te klein en breekt het in één keer: een ruwe, korrelige restbreuk. Een kleine restbreuk betekent dat de spanning laag was; de scheur had de tijd om te groeien.',
          ],
          why: [
            'De scheur groeit alleen terwijl de last er is. Elke periode van draaien duwt de scheurpunt een stukje verder en laat een ring achter. Wordt de rest te dun, dan geeft hij in één klap mee: de ruwe restbreuk.',
          ],
          simpler: [
            'Denk aan de ringen in een boomstam: elke ring is een periode van groei, en samen vertellen ze het verhaal vanaf het midden. Een vermoeiingsbreuk laat zo ringen zien, uitgewaaierd vanaf het punt waar de scheur begon.',
          ],
          ask: ['r1'],
        },
        {
          id: 'curve',
          title: 'De Wöhlerkromme',
          teach: [
            'De Wöhlerkromme zet spanning uit tegen het aantal wisselingen tot breuk: hoe lager de spanning, hoe meer wisselingen een onderdeel overleeft. Veel staalsoorten hebben een vermoeiingsgrens: onder ruwweg de helft van de treksterkte halen gepolijste proefstaven 10 miljoen wisselingen, en rekent men met een oneindige levensduur.\n\nAluminium heeft geen echte grens: het bezwijkt uiteindelijk bij elke herhaalde spanning, dus ontwerpen geven een levensduur in wisselingen. Onderzoekers zien ook staal ver na 10 miljoen wisselingen nog breken; “oneindige levensduur” is een handige benadering, geen natuurwet.',
          ],
          why: [
            'Hoe lager de spanning, hoe kleiner de schade per wisseling, dus hoe meer wisselingen tot breuk. Bij staal blijft onder een drempel de schade zo klein dat er geen scheur start. Aluminium heeft zo’n drempel niet.',
          ],
          simpler: [
            'Denk aan traplopen: een trap merk je niet, maar talloze trappen maken je benen moe. En in een rustig tempo houd je het veel langer vol dan rennend. Zo hangt de levensduur van een onderdeel af van de spanning.',
          ],
          ask: ['r4'],
        },
        {
          id: 'notch',
          title: 'Kerfwerking',
          teach: [
            'Scheuren beginnen waar kerfwerking (spanningsconcentratie) optreedt: de vorm laat de spanning daar plaatselijk oplopen. Denk aan scherpe hoeken, gaten, spiebanen (keyways: de sleuf in een as voor een spie, een stalen blokje dat een tandwiel vastzet), schroefdraad, lasovergangen (waar lasmetaal en plaat elkaar raken), krassen en putcorrosie.\n\nEen klein rond gat in een brede plaat verdrievoudigt plaatselijk de spanning. Een ruime afronding waar een as dunner wordt, een glad oppervlak en kogelstralen (shot peening: stralen met staalkogeltjes, wat de huid samendrukt) kunnen de levensduur flink verlengen.',
          ],
          why: [
            'Een kerf dwingt de kracht om een bocht te maken, en bij de punt van de kerf stapelt hij zich op. Daar loopt de spanning plaatselijk veel hoger op dan in de rest, dus daar start de scheur.',
          ],
          simpler: [
            'Denk aan een chipszakje dat je opent bij het inkepinkje. Het scheurt precies daar, met weinig kracht, omdat de spanning zich bij de inkeping verzamelt. Een kerf in staal werkt zo.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'real',
          title: 'Waarom echte delen eerder breken',
          teach: [
            'De echte vermoeiingssterkte ligt veel lager dan de waarde van een gepolijste proefstaaf: ruwe oppervlakken, grotere afmetingen, corrosie en lassen halen er allemaal wat af. Een statische berekening die zegt “sterk genoeg” bewijst dus niks voor een trillend onderdeel.\n\nOp locatie vind je scheuren met penetrant (dye penetrant): een rode vloeistof die in scheuren trekt en ze laat zien op een witte laag. Breekt een onderdeel opnieuw na vervanging door een sterker exemplaar, denk dan aan vermoeiing en vraag naar de wisselingen, de trillingen en de afrondingsstraal.',
          ],
          why: [
            'Een gepolijste proefstaaf heeft geen kerven en geen ruwheid. Een echt onderdeel heeft een ruwe huid, een grote afmeting, corrosie en lassen: elk geeft een zwakke plek waar een scheur start. Zo ligt de echte grens veel lager.',
          ],
          simpler: [
            'Denk aan een touw dat langs een ruwe rand schuurt. Op papier is het even sterk, maar de schuurplek is de zwakke plek waar het gaat rafelen. Zo brengt ruwheid de vermoeiingssterkte omlaag.',
          ],
          ask: ['r3'],
        },
        {
          id: 'shaft',
          title: 'Een roerwerkas die twee keer brak',
          film: true,
          example: {
            kind: 'worked',
            text: 'De as van een roerwerk (agitator), een menger in een tank, brak in 18 maanden twee keer aan het eind van de spiebaan. Na de eerste breuk kwam er een sterkere staalsoort in; hij brak opnieuw op dezelfde plek. Het breukvlak laat rustlijnen zien die beginnen bij de scherpe hoek van de spiebaan.\n\nTwee dingen komen samen: de vloeistof duwt de roerder, de mengschoepen op de as, steeds naar één kant, dus de as buigt door en elke omwenteling wisselt trek en druk; en de scherpe hoek van de spiebaan concentreert die spanning. Een roerder uit balans laat de as bovendien trillen. De oplossing: een afgeronde spiebaan, een uitlijncontrole en een gebalanceerde roerder. Alleen sterker staal hielp weinig, want hogesterktestaal is vaak juist gevoeliger voor kerven. Hoe vaak zulke storingen terugkomen en wat dat over de installatie zegt, staat in de module Betrouwbaarheid en assetstrategie.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Kijk die rustlijnen. Hij is begonnen in de hoek van de spiebaan. Sterker staal lost geen scherpe hoek op.”',
      recall: [
        {
          q: 'Een doorbuigende as draait 1.500 toeren per minuut. Waarom krijgt hij binnen enkele dagen miljoenen lastwisselingen?',
          options: [
            'Starten en stoppen tellen als lastwisseling, niet het draaien',
            'Elke omwenteling brengt een punt aan de rand van trek naar druk en terug',
            'Een lastwisseling wordt per uur draaien geteld, niet per omwenteling',
            'Bij hogere toeren wordt de as sterker en telt hij minder wisselingen',
          ],
          answer: 'Elke omwenteling brengt een punt aan de rand van trek naar druk en terug',
          why: 'Op een doorbuigende as gaat een punt aan de rand bij elke omwenteling van trek naar druk en terug. Eén omwenteling is dus één lastwisseling, en bij 1.500 toeren per minuut loopt dat snel op.',
        },
        {
          q: 'Wat laat een vermoeiingsbreukvlak meestal zien?',
          options: [
            'Een uitgerekte, ingesnoerde breuk met een kom- en kegelvorm, zoals na één overbelasting',
            'Rustlijnen die uitwaaieren vanaf een startpunt, met een kleine ruwe restbreuk',
            'Een vlakke, glanzende breuk met pijlvormige tekens over het hele vlak',
            'Glad, gesmolten metaal langs de rand, zoals na oververhitting',
          ],
          answer: 'Rustlijnen die uitwaaieren vanaf een startpunt, met een kleine ruwe restbreuk',
          why: 'De scheur groeit stap voor stap en laat ringen achter, tot de rest in één keer breekt.',
        },
        {
          q: 'Waar op een as begint een vermoeiingsscheur het waarschijnlijkst?',
          options: [
            'Midden in een glad, gepolijst stuk',
            'In de scherpe hoek van een spiebaan',
            'In het hart van de as',
            'Op het geverfde oppervlak ver van elke vormverandering',
          ],
          answer: 'In de scherpe hoek van een spiebaan',
          why: 'Scherpe vormovergangen concentreren spanning, en daar beginnen scheuren.',
        },
        {
          q: 'Een onderdeel bezwijkt opnieuw door vermoeiing nadat het is vervangen door een sterkere kwaliteit. Wat is de beste volgende stap?',
          options: [
            'Een nog sterkere staalsoort nemen en het ontwerp laten zoals het is',
            'De kerf en de trilling weghalen: afronding, afwerking, balanceren',
            'Het onderdeel verven zodat scheuren niet aan het oppervlak beginnen',
            'Het ontwerp houden maar het onderdeel twee keer zo vaak vervangen',
          ],
          answer: 'De kerf en de trilling weghalen: afronding, afwerking, balanceren',
          why: 'Vermoeiing komt door herhaalde spanning bij een kerf; een van beide wegnemen werkt beter dan een sterker materiaal.',
        },
        {
          q: 'Wat klopt over de Wöhlerkromme en de vermoeiingsgrens? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Lagere spanning geeft meer wisselingen tot breuk',
            'Aluminium heeft een echte vermoeiingsgrens',
            'Veel staalsoorten hebben een vermoeiingsgrens bij gepolijste proefstaven',
            'Een hogere spanning verlengt de levensduur',
            'Oneindige levensduur is een benadering, geen natuurwet',
          ],
          answers: [
            'Lagere spanning geeft meer wisselingen tot breuk',
            'Veel staalsoorten hebben een vermoeiingsgrens bij gepolijste proefstaven',
            'Oneindige levensduur is een benadering, geen natuurwet',
          ],
          why: 'Lagere spanning geeft meer wisselingen tot breuk. Veel staalsoorten hebben een grens bij gepolijste staven, maar oneindige levensduur is een benadering. Aluminium heeft geen echte grens.',
        },
        {
          q: 'Een statische berekening zegt dat een trillende beugel sterk genoeg is. Wat is de beste reactie?',
          kind: 'best',
          options: [
            'Accepteren: de spanning ligt onder de vloeigrens',
            'Een sterkere staalsoort kiezen en verder niets veranderen',
            'De beugel dikker maken, zodat de spanning daalt',
            'Vragen naar het aantal wisselingen, de spanningswijdte en de kerven',
          ],
          answer: 'Vragen naar het aantal wisselingen, de spanningswijdte en de kerven',
          close: 'De beugel dikker maken, zodat de spanning daalt',
          why: 'Een statische berekening zegt niets over herhaalde lasten. Vraag naar de wisselingen, de spanningswijdte en de kerven. Dikker maken helpt wel, maar pakt de kerf niet aan.',
        },
      ],
      practice: [
        {
          q: 'Koppel elk kenmerk van een as aan wat het betekent.',
          kind: 'match',
          pairs: [
            ['Een ruwe, korrelige restbreuk', 'Het overgebleven metaal brak in één klap'],
            ['Een kleine restbreuk', 'De spanning was laag en de scheur had de tijd'],
            ['Een gepolijst proefstaafje', 'De grens uit de proef ligt hoger dan bij een echt onderdeel'],
          ],
          why: 'Een ruwe restbreuk is de klap waarmee de rest bezweek, een kleine restbreuk wijst op lage spanning, en een gepolijste staaf geeft een hogere grens dan een echt onderdeel.',
        },
      ],
      situation: {
        scene: 'Je zit bij een verpakkingsklant. De lassen in het frame van een transportband scheuren om de paar maanden. Elke keer slijpt een lasser de scheur uit en last hem opnieuw.',
        ask: 'Wat vraag je?',
        model: 'Waar beginnen de scheuren precies: bij de overgang van de las, en steeds op dezelfde plek? Wat laat dat frame steeds weer trillen of belast het herhaaldelijk: een aandrijving, een rol uit balans, een start-stopcyclus? Hoeveel wisselingen per dag zijn dat? Opnieuw lassen zet de scheur terug op nul, maar niet de oorzaak; kunnen we de trilling verminderen, de las weghalen uit de spanningspiek, of een knieplaat (gusset), een verstijvingsplaat, met vloeiende overgangen toevoegen?',
        rubric: [
          'Herkent steeds terugkerende scheuren bij lassen als waarschijnlijke vermoeiing',
          'Vraagt naar de bron en de frequentie van de herhaalde belasting',
          'Stelt een ontwerp- of trillingsoplossing voor in plaats van alleen opnieuw lassen',
        ],
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit wat vermoeiing is, en waarom een sterker onderdeel niet altijd helpt.',
      terms: [
        {
          term: 'Vermoeiing',
          def: 'Bezwijken door een scheur die groeit onder herhaalde belasting, onder de vloeigrens.',
        },
        {
          term: 'Lastwisseling',
          def: 'Eén herhaling van een wisselende belasting; bij een doorbuigende, draaiende as één omwenteling.',
        },
        {
          term: 'Rustlijnen',
          def: 'Gebogen ringen op een vermoeiingsbreuk, die uitwaaieren vanaf het startpunt van de scheur.',
        },
        {
          term: 'Wöhlerkromme',
          def: 'Spanning uitgezet tegen het aantal wisselingen tot breuk (S-N-curve).',
        },
        {
          term: 'Vermoeiingsgrens',
          def: 'De spanning waaronder veel staalsoorten 10 miljoen wisselingen halen, en men met een oneindige levensduur rekent; aluminium heeft er geen.',
        },
        {
          term: 'Kerfwerking',
          def: 'Een plaatselijke spanningspiek bij een gat, hoek, spiebaan of lasovergang.',
        },
      ],
    },
    {
      id: 'eng.mechanics.fracture',
      gist: 'Het breukvlak vertelt hoe een onderdeel bezweek: insnoering wijst op taaie overbelasting, rustlijnen op vermoeiing; houd de helften droog en apart voor het lab.',
      title: 'Een gebroken onderdeel lezen',
      pre: [
        {
          q: 'Een stalen bout is gebroken. Het breukvlak is dof grijs en vezelig, en de bout is vlak naast de breuk zichtbaar dunner. Wat is er waarschijnlijk gebeurd?',
          options: [
            'Vermoeiing over vele maanden van trilling en last',
            'Brosse breuk in de kou, zonder enige waarschuwing',
            'Waterstofbrosheid na het galvaniseren',
            'Taaie overbelasting: één keer te zwaar',
          ],
          answer: 'Taaie overbelasting: één keer te zwaar',
          why: 'Insnoering en een dof, vezelig breukvlak zijn de kenmerken van een taaie overbelastingsbreuk.',
        },
      ],
      parts: [
        {
          id: 'types',
          title: 'Het breukvlak vertelt',
          teach: [
            'Het breukvlak, het vlak van de breuk, vertelt hoe een onderdeel bezweek. Fractografie is de studie ervan, van het blote oog en de loep tot een elektronenmicroscoop in een lab.\n\nDrie basistypen: een overbelastingsbreuk, één last die te hoog was voor het deel; een vermoeiingsbreuk, een scheur die groeide onder herhaalde lasten; en breuk geholpen door de omgeving, zoals corrosie of waterstof. Elk laat zijn eigen sporen achter.',
          ],
          why: [
            'Een breuk is het laatste moment van een proces, en dat proces laat sporen na op het vlak. Een eenmalige overbelasting, een scheur die groeit en een aantasting door de omgeving breken het metaal elk op een eigen manier.',
          ],
          simpler: [
            'Denk aan een röntgenfoto bij de dokter. De arts ziet aan de breuklijn of het bot door een klap brak of door een stressbreuk van lang lopen. Een breukvlak in metaal vertelt zo hoe het onderdeel bezweek.',
          ],
          ask: ['r4'],
        },
        {
          id: 'ductile',
          title: 'Taai of bros overbelast',
          teach: [
            'Een taaie overbelastingsbreuk toont insnoering, het deel werd dunner voordat het brak, en een dof, grijs, vezelig vlak. Een ronde staaf breekt vaak als kom en kegel (cup and cone): de ene helft hol, de andere puntig.\n\nEen brosse overbelastingsbreuk is vlak, vaak glanzend of korrelig, met nauwelijks vervorming. Chevronlijnen, V-vormige richels op het vlak, wijzen terug naar waar de scheur begon, als pijlen.',
          ],
          why: [
            'Taai metaal rekt eerst en wordt dunner voor het scheurt, dus ontstaat insnoering en een vezelig vlak. Bros metaal rekt niet, en de scheur snelt met een vlak vlak door. De V-richels wijzen terug naar het startpunt.',
          ],
          simpler: [
            'Denk aan natte klei en een droge kleiklomp. Trek je aan de natte klei, dan wordt hij dun en rekt hij uit. De droge klomp breekt plat zonder te rekken. Taai en bros staal gedragen zich zo.',
          ],
          ask: ['r3'],
        },
        {
          id: 'fatigue',
          title: 'Vermoeiing lezen',
          teach: [
            'Een vermoeiingsbreuk toont rustlijnen die uitwaaieren vanaf het begin, en een ruwe restbreuk waar de rest in één keer brak. De grootte van die restbreuk toont de last: klein betekent een lage nominale spanning en een lange levensduur; groot betekent een hoge spanning.\n\nRatchetlijnen (ratchet marks), kleine trapjes aan de rand tussen meerdere scheurstarts, wijzen op meerdere startpunten: een hoge spanning of een scherpe kerfwerking rondom, zoals een scherpe asovergang.',
          ],
          why: [
            'Een grote last laat de scheur snel groeien tot een grote rest breekt, een kleine last laat hem lang groeien. De restbreuk is dus een maat voor de spanning. Meerdere startpunten wijzen op een hoge spanning of scherpe kerf rondom.',
          ],
          simpler: [
            'Denk aan een ruit waar een steentje tegenaan vloog. Raakt een steentje de ruit, dan ontstaat een ster van scheuren. Zie je meerdere sterren, dan raakten meerdere steentjes de ruit. Zo wijzen ratchetlijnen op meerdere startpunten.',
          ],
          example: {
            kind: 'worked',
            text: 'De aandrijfas van een transportband brak na 14 maanden. Achter de tandwielkast draait de as zo’n 58 tpm, 24 uur per dag: in 14 maanden zijn dat ongeveer 35 miljoen lastwisselingen.\n\nHet breukvlak toont rustlijnen vanaf één startpunt aan het eind van een spiebaan en een kleine restbreuk, zo’n 15% van de doorsnede. Lezing: één scheurstart, een lage nominale spanning, lang gegroeid. Dat wijst naar de hoek van de spiebaan en een buigbelasting, misschien een slecht uitgelijnde koppeling, niet naar te zwak materiaal.',
          },
          ask: ['r0', 'r1', 'c0'],
        },
        {
          id: 'aid',
          title: 'Eerste hulp bij een breuk',
          teach: [
            'Eerste hulp bij een gebroken onderdeel telt meer dan de analyse. Houd beide helften droog en zet ze niet tegen elkaar: dan beschadigen de vlakken. Niet staalborstelen, schoonmaken of oliën. Fotografeer het deel ter plekke voordat het eruit gaat.\n\nNoteer de draaiuren, de last en alles wat ongewoon was voor de breuk, en bewaar een zusterdeel (sister part), een heel onderdeel uit dezelfde partij, om te vergelijken. Een lab kan alleen lezen wat er over is.',
          ],
          why: [
            'De fijne sporen op het vlak zijn dun en breekbaar. Aanraking, borstel of olie wist ze. De breuk laat zich niet opnieuw lezen, dus je bewaart hem zoals hij is en legt vast wat er voor de breuk gebeurde.',
          ],
          simpler: [
            'Denk aan een vaas die in stukken is gevallen en die je wilt lijmen. Je zet de scherven niet tegen elkaar, want dan schuren de randen. Zo bewaar je ook een gebroken as: droog, apart en met foto’s.',
          ],
          ask: ['r2'],
        },
        {
          id: 'lab',
          title: 'Het lab en de scherpe vraag',
          teach: [
            'Een schadeonderzoek in een lab voegt meestal een hardheidsmeting toe, een blik door de microscoop op de structuur van het staal, en een chemische analyse, om te zien of materiaal en warmtebehandeling klopten. Reken op dagen tot weken, en kosten vaak in de lage duizenden euro’s.\n\nDe module Betrouwbaarheid en assetstrategie laat zien of storingen toevallig zijn of door slijtage komen. Hier leer je één gebroken deel lezen. De scherpe vraag: “Waar begon de scheur, en waarom daar?”',
          ],
          why: [
            'Een lab leest wat de breuk zelf niet toont: de hardheid, de structuur en de samenstelling. Het kost tijd en geld, maar zonder weet je niet of het materiaal, de warmtebehandeling of het ontwerp de oorzaak was.',
          ],
          simpler: [
            'Denk aan een tuinman met een zieke plant. De bladeren vertellen iets, maar een grondmonster laat zien wat de bladeren niet tonen. Het duurt langer, maar het wijst naar de echte oorzaak. Een lab doet dat voor een gebroken onderdeel.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Niet aan het breukvlak komen. Beide helften in een zak, foto’s maken, en zoek een zusteras uit dezelfde partij.”',
      recall: [
        {
          q: 'Een as breekt door vermoeiing en toont een kleine restbreuk. Wat zegt dat over de belasting?',
          options: [
            'De spanning was hoog en de scheur groeide snel',
            'De nominale spanning was laag en de scheur had de tijd om te groeien',
            'Het onderdeel is door één klap overbelast',
            'Het onderdeel was te taai voor de belasting',
          ],
          answer: 'De nominale spanning was laag en de scheur had de tijd om te groeien',
          why: 'Een grote restbreuk betekent dat de scheur snel bezweek bij hoge spanning. Een kleine restbreuk betekent dat de scheur lang kon groeien bij een lage nominale spanning.',
        },
        {
          q: 'Een vermoeiingsbreuk bij een asovergang toont ratchetlijnen rondom de rand. Waar wijzen die op?',
          options: [
            'Veel scheurstarts: een hoge spanning of een scherpe kerf rondom',
            'Eén scheurstart, met een heel lage spanning over lange tijd',
            'Een brosse overbelasting in de kou, door één enkele klap of stoot',
            'Alleen corrosie, zonder wisselende last',
          ],
          answer: 'Veel scheurstarts: een hoge spanning of een scherpe kerf rondom',
          why: 'Ratchetlijnen scheiden meerdere scheurstarts; veel scheurstarts betekenen dat de spanning aan de rand overal hoog was.',
        },
        {
          q: 'Een as in een tandwielkast is net gebroken. Wat moeten de monteurs eerst met de twee helften doen?',
          options: [
            'Ze tegen elkaar zetten om te zien of ze passen',
            'Ze eerst schoonborstelen',
            'Droog en apart houden, en ze fotograferen',
            'Ze oliën tegen roest, tot het lab ze ziet',
          ],
          answer: 'Droog en apart houden, en ze fotograferen',
          why: 'Passen, borstelen of oliën vernielt de fijne sporen die een lab nodig heeft om de breuk te lezen.',
        },
        {
          q: 'Een vlak, korrelig breukvlak op een koud stalen onderdeel toont chevronlijnen. Wat laten die zien?',
          options: [
            'Hoeveel lastwisselingen het deel heeft gehad',
            'De hardheid van het staal vlak onder het oppervlak',
            'De richting waarin de las is gelegd',
            'Waar de brosse scheur begon',
          ],
          answer: 'Waar de brosse scheur begon',
          why: 'Chevronlijnen zijn V-vormige richels op een brosse breuk die terugwijzen naar het startpunt.',
        },
        {
          q: 'Welke uitspraken over het lezen van een breuk kloppen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Een overbelastingsbreuk komt door één te hoge last',
            'Een vermoeiingsbreuk komt door één klap in de kou',
            'Een vermoeiingsbreuk komt door een scheur die groeit onder herhaalde lasten',
            'Corrosie of waterstof kunnen een breuk helpen',
            'Het breukvlak toont niets zonder lab',
          ],
          answers: [
            'Een overbelastingsbreuk komt door één te hoge last',
            'Een vermoeiingsbreuk komt door een scheur die groeit onder herhaalde lasten',
            'Corrosie of waterstof kunnen een breuk helpen',
          ],
          why: 'De drie basistypen zijn overbelasting door één te hoge last, vermoeiing door herhaalde lasten, en breuk geholpen door de omgeving. Het breukvlak vertelt al veel voordat een lab eraan te pas komt.',
        },
        {
          q: 'Een leverancier zegt: “Dat labonderzoek kost duizenden euro’s, we vervangen de as gewoon.” Wat is de beste reactie?',
          kind: 'best',
          options: [
            'Akkoord, een nieuwe as is goedkoper dan het onderzoek van het breukvlak',
            'Eerst vragen waar de scheur begon en waarom daar, anders breekt de volgende as ook',
            'Een sterkere as bestellen en het ontwerp laten zoals het is',
            'De gebroken as vooral netjes schoonmaken en bewaren',
          ],
          answer: 'Eerst vragen waar de scheur begon en waarom daar, anders breekt de volgende as ook',
          close: 'Een sterkere as bestellen en het ontwerp laten zoals het is',
          why: 'Zonder te weten waar de scheur begon en waarom daar, kan dezelfde fout de volgende as breken. Een sterkere as zonder oorzaak is een gok.',
        },
      ],
      practice: [
        {
          q: 'Koppel elk breukbeeld aan wat het zegt.',
          kind: 'match',
          pairs: [
            ['Insnoering en een dof, vezelig vlak', 'Taaie overbelasting'],
            ['Chevronlijnen op een vlak vlak', 'Brosse breuk; ze wijzen naar het startpunt'],
            ['Ratchetlijnen rondom de rand', 'Meerdere scheurstarts'],
          ],
          why: 'Insnoering en een vezelig vlak horen bij taaie overbelasting, chevronlijnen wijzen terug naar het startpunt van een brosse breuk, en ratchetlijnen scheiden meerdere scheurstarts.',
        },
      ],
      situation: {
        scene: 'Bij een mengvoerfabriek brak ’s nachts de as van een jakobsladder (bucket elevator). De ochtendploeg heeft de stukken al schoongemaakt, in de schrootbak gegooid en een nieuwe as gemonteerd. De fabrieksmanager vraagt je waarom het steeds gebeurt.',
        ask: 'Wat vraag en stel je voor?',
        model: 'Kunnen we de stukken terughalen uit de schrootbak, ook al zijn ze schoongemaakt? Waar begon de scheur: bij een spiebaan, een asovergang, een las? Waren er rustlijnen en een kleine restbreuk, of was het één overbelasting? Hoeveel uur draaide de as, en wat veranderde er vooraf? Spreek voor de volgende keer een eenvoudige regel af: een gebroken deel gaat in een zak met label en foto’s, niet in de bak, en iemand die er verstand van heeft kijkt ernaar voordat het weg mag.',
        rubric: [
          'Probeert het bewijs terug te halen en leest het startpunt en het breuktype',
          'Vraagt naar draaiuren en wijzigingen voor de breuk',
          'Stelt een standaard voor om gebroken delen te bewaren',
        ],
      },
      sayIt: 'Leg een ploegleider in 60 seconden uit waarom je een gebroken onderdeel nooit schoonmaakt of in elkaar past voordat iemand ernaar gekeken heeft.',
      terms: [
        {
          term: 'Breukvlak',
          def: 'Het vlak van een breuk; de sporen erop laten zien hoe en waar het deel bezweek.',
        },
        {
          term: 'Fractografie',
          def: 'De studie van breukvlakken, van het blote oog tot de elektronenmicroscoop.',
        },
        {
          term: 'Overbelastingsbreuk',
          def: 'Een breuk door één last die te hoog was voor het deel; taai met insnoering, of bros en vlak.',
        },
        {
          term: 'Chevronlijnen',
          def: 'V-vormige richels op een brosse breuk die terugwijzen naar waar de scheur begon.',
        },
        {
          term: 'Ratchetlijnen',
          def: 'Kleine trapjes aan de rand van een vermoeiingsbreuk tussen meerdere scheurstarts.',
        },
        {
          term: 'Zusterdeel',
          def: 'Een heel onderdeel uit dezelfde partij, bewaard om met het gebroken deel te vergelijken.',
        },
      ],
    },
    {
      id: 'eng.mechanics.snlife',
      gist: 'Bij gelaste staaldetails (helling 3) geeft 20% minder spanningswijdte ongeveer twee keer de levensduur; Miner telt schade op tot D = 1.',
      title: 'Vermoeiingslevensduur berekenen',
      pre: [
        {
          q: 'Een onderdeel trilt met dezelfde spanningsslag als eerst, maar nu komt er een constante trekspanning bovenop. Wat gebeurt er met de vermoeiingslevensduur?',
          options: [
            'Die wordt korter',
            'Die blijft gelijk, want alleen de slag telt',
            'Die wordt langer, want het deel staat strak',
            'Die wordt onbeperkt, want de last is rustiger',
          ],
          answer: 'Die wordt korter',
          why: 'Bij niet-gelaste delen verlaagt een trekkende middenspanning de spanningsslag die een deel overleeft (Goodman en vergelijkbare regels).',
        },
      ],
      parts: [
        {
          id: 'range',
          title: 'Wijdte, amplitude en midden',
          teach: [
            'Een vermoeiingsberekening begint bij de spanningscyclus. De spanningswijdte (stress range) Δσ is het verschil tussen de hoogste en laagste spanning: σmax − σmin. De spanningsamplitude is de helft daarvan, en de middenspanning (mean stress) is het midden: (σmax + σmin) / 2.\n\nEen as die van −100 naar +100 MPa slingert, heeft een wijdte van 200, een amplitude van 100 en een middenspanning van 0. Een bout die van 400 naar 460 gaat, heeft een wijdte van maar 60 maar een hoge middenspanning.',
          ],
          why: [
            'Een spanningscyclus heeft een hoogste en een laagste punt. Het verschil is de wijdte, de helft daarvan de amplitude, en het midden de middenspanning. Dezelfde wijdte kan bij een ander midden horen, met andere schade.',
          ],
          simpler: [
            'Denk aan eb en vloed. Het verschil tussen laagste en hoogste waterstand is de wijdte, het midden is het gemiddelde peil. Havens kunnen dezelfde wijdte hebben maar een heel ander midden.',
          ],
          ask: ['r2'],
        },
        {
          id: 'mean',
          title: 'Middenspanning en lassen',
          teach: [
            'Bij niet-gelaste delen verlaagt een trekkende middenspanning de amplitude die een deel overleeft; de Goodman-lijn is de klassieke correctie. Een drukkende middenspanning helpt, daarom gaan kogelgestraalde delen en gerolde schroefdraad langer mee.\n\nLassen gedragen zich anders: ze bevatten trekkende restspanningen (residual stresses) tot rond de vloeigrens, dus normen voor lassen gebruiken alleen de spanningswijdte en negeren de middenspanning.',
          ],
          why: [
            'Een trekkende middenspanning houdt scheurtjes open, dus ze groeien sneller. Drukspanning sluit ze. Lassen hebben van het afkoelen al trekspanning tot de vloeigrens, dus de middenspanning doet er niet meer toe.',
          ],
          simpler: [
            'Denk aan een tentdoek dat al strak staat: kleine windstoten doen daar meer schade dan op een slap doek. Zo maakt een trekkende middenspanning de wisselingen schadelijker. Drukspanning werkt als een slap doek.',
          ],
          ask: ['r4'],
        },
        {
          id: 'slope',
          title: 'De S-N-curve en de helling',
          teach: [
            'Op een dubbellogaritmische grafiek is de S-N-curve bijna een rechte lijn: N = Nref × (Sref / S)^m. De helling m zegt hoe gevoelig de levensduur is voor spanning. Voor gelaste staaldetails is m = 3: 20% minder spanning geeft ongeveer twee keer de levensduur. Gladde, verspaande delen hebben een vlakkere curve, een grotere m, dus nog gevoeliger.\n\nDe vermoeiingslevensduur is het aantal lastwisselingen dat een deel bij een spanningsniveau overleeft, afgelezen van die curve.',
          ],
          why: [
            'Op een dubbellogaritmische grafiek is de curve een rechte lijn. De helling zegt hoe sterk de levensduur met de spanning verandert. Bij helling 3 geeft een kleine daling van de spanning een flinke winst in wisselingen.',
          ],
          simpler: [
            'Denk aan een gloeilamp op iets minder spanning: hij gaat veel langer mee. Een kleine verlaging geeft een grote winst in levensduur. Een S-N-curve zegt hoe groot die winst is bij een onderdeel.',
          ],
          ask: ['r0'],
        },
        {
          id: 'miner',
          title: 'Schade optellen volgens Miner',
          teach: [
            'Echte delen krijgen een mix van lasten: veel kleine wisselingen en een paar grote. De regel van Miner (Palmgren-Miner) telt de schade op: per niveau aantal wisselingen / wisselingen tot breuk, opgeteld tot D. Bij D = 1 wordt breuk voorspeld.\n\nHet is een grove regel: proeven laten breuken zien ergens tussen ongeveer D = 0,3 en 3, en de volgorde van de lasten telt. Sommige ontwerpers gebruiken D = 0,5 voor de zekerheid; normen gebruiken D = 1 met veiligheidsfactoren op de spanning.',
          ],
          why: [
            'Elke wisseling gebruikt een stukje van de levensduur van dat spanningsniveau. Wisselingen gedeeld door wisselingen tot breuk geeft dat stukje, en de stukjes tellen op. Bij het totaal D = 1 is het deel op, bij benadering.',
          ],
          simpler: [
            'Denk aan een bidon die je telkens met slokjes leegdrinkt: kleine slokken en soms een grote. Elke slok maakt hem een stukje leger. Zo verbruikt elk lastniveau een deel van de levensduur, tot de bidon leeg is.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'marin',
          title: 'Waarom het slechts een schatting is',
          teach: [
            'De vermoeiingsgrens van gepolijste proefstaven gaat voor echte delen omlaag: de Marin-factoren uit Shigley verlagen hem voor oppervlakteruwheid, grootte, belastingsoort, temperatuur en betrouwbaarheid. Een verspaand oppervlak verliest meestal 10 tot 30%, meer bij sterker staal; een ruw gesmeed oppervlak soms meer dan de helft.\n\nEen vermoeiingsberekening heeft dus grote onzekerheid: een factor twee in levensduur is normaal. Engineers discussiëren minder over de formule dan over het lastspectrum (load spectrum). De scherpe vraag: “Waar komen de lastgegevens vandaan: gemeten of aangenomen?”',
          ],
          why: [
            'Een proefstaaf is glad, klein en bij kamertemperatuur gemaakt. Een echt deel heeft een ruwe huid, een grote afmeting, een andere temperatuur en een minder zeker lastspectrum. Elke afwijking verlaagt de grens, dus de onzekerheid blijft groot.',
          ],
          simpler: [
            'Denk aan het verbruik van een auto volgens de fabriek. Op de weg met een dakkoffer en regen ligt het hoger. Zo is een levensduur uit de berekening een schatting die in het echt kan afwijken.',
          ],
          example: {
            kind: 'faded',
            text: 'Een gelast machinedeel volgt de S-N-lijn N = 2.000.000 × (80 / Δσ)³. Per jaar krijgt het 200.000 wisselingen van 120 MPa (starts en stops) en 1.000.000 wisselingen van 80 MPa (normaal draaien). Bij 120 MPa overleeft het 592.593 wisselingen, dus de starts en stops geven 0,34 schade per jaar. Normaal draaien geeft 0,50. Samen is dat 0,84 schade per jaar.',
            ask: 'Hoe lang gaat het deel ongeveer mee, en wat levert meer levensduur op: een sterkere staalsoort of minder starts en stops?',
            reveal: 'Bij D = 0,84 per jaar is de levensduur ongeveer 1 / 0,84 = 1,2 jaar. De starts en stops doen 40% van de schade, hoewel ze maar een zesde van de wisselingen zijn.\n\nMinder stops of een zachtere start levert meer levensduur op dan een sterker materiaal, want de S-N-lijn hangt vooral af van de spanningswijdte.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “De normale last is onschuldig. Het zijn de starts en stops: vijftig per dag op vol koppel vreten het grootste deel van de levensduur op.”',
      recall: [
        {
          q: 'Een herontwerp verlaagt de spanningswijdte van een gelast detail met 20%. De S-N-helling is 3. Wat gebeurt er ongeveer met de levensduur?',
          options: [
            'De levensduur wordt 20% langer',
            'De levensduur wordt ongeveer twee keer zo lang',
            'De levensduur wordt ongeveer vijf keer zo lang',
            'De levensduur blijft gelijk, want de helling bepaalt het',
          ],
          answer: 'De levensduur wordt ongeveer twee keer zo lang',
          why: 'Bij helling 3 groeit de levensduur met (1 / 0,8)³, ongeveer 1,95. Een daling van 20% in spanning geeft dus ongeveer een verdubbeling van de levensduur.',
        },
        {
          q: 'Een deel krijgt veel kleine en soms grote wisselingen, op verschillende lastniveaus. Wat telt de regel van Miner bij elkaar op?',
          options: [
            'De spanningen van de niveaus, bij elkaar opgeteld',
            'De wisselingen van de niveaus, opgeteld zonder te delen',
            'De amplitudes gedeeld door de vloeigrens',
            'Per niveau de wisselingen gedeeld door de wisselingen tot breuk',
          ],
          answer: 'Per niveau de wisselingen gedeeld door de wisselingen tot breuk',
          why: 'Per lastniveau deel je het aantal wisselingen door de wisselingen tot breuk. Die breuken tel je op tot D. Bij D = 1 voorspelt Miner breuk.',
        },
        {
          q: 'De spanning in een punt slingert tussen 50 en 150 MPa. Wat zijn de spanningsamplitude en de middenspanning?',
          options: [
            'Amplitude 100 MPa, middenspanning 50 MPa',
            'Amplitude 150 MPa, middenspanning 100 MPa',
            'Amplitude 50 MPa, middenspanning 100 MPa',
            'Amplitude 100 MPa, middenspanning 100 MPa',
          ],
          answer: 'Amplitude 50 MPa, middenspanning 100 MPa',
          why: 'Wijdte 150 − 50 = 100, amplitude de helft = 50; middenspanning (150 + 50) / 2 = 100 MPa.',
        },
        {
          q: 'Een Miner-berekening geeft D = 1 aan het eind van de geplande levensduur. Wat betekent dat?',
          options: [
            'Voorspelde breuk, met veel spreiding in het echt',
            'Het deel houdt gegarandeerd precies de geplande levensduur',
            'Het deel heeft nog niets van zijn levensduur verbruikt',
            'De spanning ligt precies op de vermoeiingsgrens van het deel',
          ],
          answer: 'Voorspelde breuk, met veel spreiding in het echt',
          why: 'De regel van Miner is een benadering; breuken in proeven liggen grofweg tussen D = 0,3 en 3.',
        },
        {
          q: 'Welke uitspraken over middenspanning, restspanning en vermoeiing van gelaste en niet-gelaste delen kloppen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Gelaste delen hebben geen restspanning',
            'Een trekkende middenspanning verlaagt de amplitude die een niet-gelast deel overleeft',
            'Een drukkende middenspanning verkort de levensduur',
            'Kogelstralen en gerolde schroefdraad helpen door drukspanning',
            'Normen voor lassen kijken naar de wijdte en laten de middenspanning buiten beschouwing',
          ],
          answers: [
            'Een trekkende middenspanning verlaagt de amplitude die een niet-gelast deel overleeft',
            'Kogelstralen en gerolde schroefdraad helpen door drukspanning',
            'Normen voor lassen kijken naar de wijdte en laten de middenspanning buiten beschouwing',
          ],
          why: 'Een trekkende middenspanning verlaagt de amplitude die een niet-gelast deel overleeft en drukspanning helpt. Lassen hebben restspanning, dus normen gebruiken de wijdte en negeren de middenspanning.',
        },
        {
          q: 'Een collega geeft een vermoeiingslevensduur voor een as, zonder te zeggen waar de belastingen vandaan komen. Wat is de beste vervolgvraag?',
          kind: 'best',
          options: [
            'Hoeveel decimalen geeft de S-N-curve in de berekening?',
            'Welke staalsoort heb je gekozen voor de lastwisselingen?',
            'Zijn de lastgegevens gemeten of geschat?',
            'Welke rekenmachine heb je gebruikt voor de wisselingen?',
          ],
          answer: 'Zijn de lastgegevens gemeten of geschat?',
          close: 'Welke staalsoort heb je gekozen voor de lastwisselingen?',
          why: 'De grootste onzekerheid zit in het lastspectrum, niet in de formule. Vraag dus waar de lastgegevens vandaan komen: gemeten of geschat.',
        },
      ],
      practice: [
        {
          q: 'Zet de stappen van een levensduurberekening in de goede volgorde.',
          kind: 'order',
          items: [
            'De spanningswijdte per lastniveau bepalen',
            'Per niveau de wisselingen tot breuk van de S-N-curve lezen',
            'De wisselingen delen door die levensduur',
            'De schade van de niveaus optellen tot D',
          ],
          why: 'Eerst de spanningswijdte per niveau, dan de wisselingen tot breuk uit de curve, dan de verhouding met het werkelijke aantal wisselingen, en tot slot optellen tot D.',
        },
      ],
      situation: {
        scene: 'Bij een verpakkingsfabriek zegt een vermoeiingsberekening van de machinebouwer dat de nieuwe grijperarm van de robot “22 jaar” meegaat. De fabriek wil de robotsnelheid verdubbelen voor meer output.',
        ask: 'Wat vraag je?',
        model: 'Dubbele snelheid geeft dubbel zoveel wisselingen per jaar, dus bij dezelfde spanning halveert de levensduur ongeveer, naar 11 jaar. Maar sneller bewegen betekent ook hogere versnellingen en dus hogere spanningen: met m = 3 halveert 26% meer spanning de levensduur nog een keer. Welk lastspectrum zat in de berekening: gemeten of aangenomen? Kan de bouwer opnieuw rekenen met de nieuwe snelheid en versnellingen? En hoe controleren we: een inspectie op scheuren bij de las of klem na de eerste maanden?',
        rubric: [
          'Ziet dat meer wisselingen per jaar de levensduur in jaren verkort',
          'Merkt op dat hogere versnellingen de spanning verhogen, wat de levensduur sterk verkort',
          'Vraagt om een herberekening met echte lasten en een inspectieplan',
        ],
      },
      sayIt: 'Leg een operations manager in 60 seconden uit waarom een vermoeiingslevensduur van “22 jaar” geen belofte is.',
      terms: [
        {
          term: 'Spanningswijdte',
          def: 'Δσ: het verschil tussen de hoogste en laagste spanning in een lastwisseling.',
        },
        {
          term: 'Spanningsamplitude',
          def: 'De helft van de spanningswijdte: hoe ver de spanning vanuit het midden uitslaat.',
        },
        {
          term: 'Middenspanning',
          def: 'Het midden van de spanningscyclus; een trekkende middenspanning verlaagt de vermoeiingssterkte van niet-gelaste delen.',
        },
        {
          term: 'Vermoeiingslevensduur',
          def: 'Het aantal lastwisselingen dat een deel bij een gegeven spanningsniveau overleeft.',
        },
        {
          term: 'Regel van Miner',
          def: 'Telt vermoeiingsschade op over lastniveaus: de som van wisselingen / wisselingen tot breuk; breuk voorspeld bij D = 1.',
        },
      ],
    },
    {
      id: 'eng.mechanics.weldfatigue',
      gist: 'Bij gelaste details tellen de detailcategorie en de spanningswijdte, niet de staalsoort; met helling 3 is de levensduur 2 miljoen × (FAT / Δσ)³.',
      title: 'Vermoeiing van gelaste constructies',
      pre: [
        {
          q: 'Waarom begint op een trillend frame een vermoeiingsscheur bijna altijd bij een las en niet in de plaat ernaast?',
          options: [
            'Lasmetaal is altijd zachter dan de plaat',
            'Lassen zijn slechter geverfd en roesten',
            'De las is het dunste deel van het frame',
            'De lasteen is een kerf, met restspanning',
          ],
          answer: 'De lasteen is een kerf, met restspanning',
          why: 'De lasteen is een scherpe vormovergang, de las laat trekkende restspanning achter, en kleine fouten zijn kant-en-klare scheurstarts.',
        },
      ],
      parts: [
        {
          id: 'weak',
          title: 'Waarom lassen zwak zijn',
          teach: [
            'Lassen zijn de zwakke plekken van een constructie bij vermoeiing. De lasteen (weld toe), waar lasmetaal en plaat elkaar raken, is een kerf; lassen laat restspanning achter, spanning die bij het afkoelen is ingevroren, vaak tot rond de vloeigrens; en kleine fouten werken als kant-en-klare scheuren.\n\nGelaste details worden dus alleen op spanningswijdte ontworpen, met S-N-curves uit normen zoals EN 1993-1-9 (Eurocode 3) of de IIW-aanbevelingen van het International Institute of Welding.',
          ],
          why: [
            'Bij de lasteen loopt de vorm scherp van plaat naar las: een kerf. Het lassen laat bovendien trekspanning achter tot rond de vloeigrens, en kleine fouten zijn al scheurtjes. Zo start een scheur er zonder tijd te verliezen.',
          ],
          simpler: [
            'Denk aan de naad van een broek: de plek waar stukken stof aan elkaar zitten scheurt het snelst. Een las is zo’n naad in staal, met een scherpe overgang en spanning die erin is gebleven.',
          ],
          ask: ['r4'],
        },
        {
          id: 'fat',
          title: 'De detailcategorie FAT',
          teach: [
            'Elk type las krijgt een detailcategorie, ook geschreven als FAT: de spanningswijdte in MPa die hij 2 miljoen wisselingen overleeft. Een vlak geslepen stompe las is misschien FAT 100 of meer, een met hoeklassen opgelast hulpstuk 71 of 80, een slecht detail 36.\n\nMet helling 3 is de levensduur = 2 miljoen × (FAT / Δσ)³. Een beter detail wint van sterker staal: gelaste details hebben in S235 ongeveer dezelfde vermoeiingssterkte als in S690.',
          ],
          why: [
            'Een lasdetail heeft een eigen S-N-curve, vastgelegd in een getal: de spanningswijdte waarbij hij 2 miljoen wisselingen haalt. Een betere vorm heeft een hoger getal. De staalsoort doet er nauwelijks toe, want de kerf en de restspanning bepalen het.',
          ],
          simpler: [
            'Denk aan de sterren van een hotel. Het getal zegt hoe goed het hotel presteert, onafhankelijk van wat het kostte om te bouwen. Een FAT-waarde zegt zo hoe goed een lasdetail tegen vermoeiing kan.',
          ],
          example: {
            kind: 'faded',
            text: 'Het frame van een trilzeef heeft een met hoeklassen bevestigde beugel, detailcategorie 71. Rekstrookjes meten een spanningswijdte van 60 MPa en de zeef maakt zo’n 3 miljoen wisselingen per jaar. Volgens de formule is de levensduur 3,3 miljoen wisselingen, ongeveer 1,1 jaar. De leverancier stelt voor het frame in S690 te maken. De engineer stelt een herontwerp voor met een gladde, geslepen overgang, detailcategorie 90, en een verstijving die de spanningswijdte naar 45 MPa brengt. Dat is goed voor 16 miljoen wisselingen, ongeveer 5,3 jaar.',
            ask: 'Welk voorstel verlengt de levensduur, en wat doet S690 ervoor?',
            reveal: 'Het herontwerp verlengt de levensduur van 1,1 naar 5,3 jaar: een beter detail en een lagere spanningswijdte vermenigvuldigen de levensduur.\n\nS690 verandert bijna niets: de vermoeiingssterkte van een gelast detail hangt nauwelijks af van de staalsoort, dus de levensduur blijft zo’n 1,1 jaar.',
          },
          ask: ['r0', 'r1'],
        },
        {
          id: 'hotspot',
          title: 'De hot-spotspanning',
          teach: [
            'Echte normen voegen meer toe: een vlakkere helling of een afkapgrens bij lage spanningswijdtes, partiële veiligheidsfactoren, en een diktecorrectie voor dikke plaat. De constante helling van 3 is een vereenvoudiging voor een eerste blik.\n\nVoor ingewikkelde vormen waar geen categorie past, gebruiken engineers de hot-spotspanning (hot-spot stress): de spanning bij de lasteen, op een vaste manier afgelezen uit FEM of rekstrookjes (strain gauges), vergeleken met een hot-spot-S-N-curve.',
          ],
          why: [
            'Bij een ingewikkelde vorm past geen categorie. Dan lees je de spanning vlak bij de lasteen af op een vaste manier, uit FEM of rekstrookjes, en vergelijk je die met een curve die voor die manier van lezen is gemaakt.',
          ],
          simpler: [
            'Denk aan koorts meten: altijd op dezelfde plek, bijvoorbeeld onder de tong. Meet je op een andere plek, dan kun je de getallen niet vergelijken. Een hot-spotspanning werkt zo: een vaste leesplek bij de lasteen.',
          ],
          ask: ['r5'],
        },
        {
          id: 'treat',
          title: 'Nabehandeling van de las',
          teach: [
            'Een nabehandeling van de las (post-weld treatment) kan de vermoeiingssterkte van een bestaande lasteen verhogen: gladslijpen, TIG-nasmelten (TIG dressing: de teen opnieuw omsmelten), of hameren en HFMI (high-frequency mechanical impact), die drukspanning achterlaten. Het IIW staat daarvoor onder voorwaarden een hogere FAT-waarde toe; het vraagt een procedure en inspectie.\n\nGoedkoper is meestal het ontwerp: houd lassen uit zones met hoge spanning, laat opgelaste hulpstukken niet eindigen op een flens die op trek staat, en geef overgangen een geleidelijke vorm.',
          ],
          why: [
            'Gladslijpen haalt de scherpe kerf weg, nasmelten maakt de overgang zachter en hameren met HFMI duwt de huid samen tot drukspanning. Zo wordt de startplek van de scheur sterker.',
          ],
          simpler: [
            'Denk aan een tegel met een scherpe rand die je afvijlt. Door de rand af te ronden blijft er geen punt over waar hij kan afsplinteren. Gladslijpen van een lasteen werkt zo.',
          ],
          ask: ['r2'],
        },
        {
          id: 'plan',
          title: 'Inspectie en terugkerende scheuren',
          teach: [
            'Gelaste frames die trillen hebben een inspectieplan nodig: waar scheuren het eerst komen, hoe vaak je kijkt, en met welke methode. Visueel en penetrant vinden oppervlaktescheuren; de module Lassen en verbinden legt de NDO-methoden (NDT) uit.\n\nEen scheur die wordt uitgeslepen en dichtgelast zonder het detail of de spanning te veranderen, komt meestal terug, vaak sneller. De scherpe vraag: “Welke detailcategorie is dit, wat is de spanningswijdte, en wie controleert het?”',
          ],
          why: [
            'Een uitgeslepen en dichtgelaste scheur heeft dezelfde kerf, dezelfde restspanning en dezelfde last, dus hij komt terug. Zonder inspectieplan weet je niet waar je moet kijken en hoe vaak.',
          ],
          simpler: [
            'Denk aan een controle bij de tandarts. Hij kijkt op vaste momenten naar dezelfde plekken, zodat hij kleine problemen vindt voordat ze pijn doen. Een trillend frame heeft zo’n plan nodig.',
          ],
          ask: ['r3', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “S690 helpt een hoeklas niet bij vermoeiing. Verander het detail of breng de spanningswijdte omlaag.”',
      recall: [
        {
          q: 'Een lasdetail heeft FAT 80 en krijgt een spanningswijdte van 100 MPa. Wat zegt dat over de levensduur?',
          options: [
            'De levensduur ligt boven 2 miljoen wisselingen, want 100 is groter dan 80',
            'De levensduur ligt onder 2 miljoen wisselingen, want 100 is hoger dan de FAT-waarde',
            'De levensduur is gelijk aan 2 miljoen wisselingen, want dat betekent FAT',
            'De levensduur hangt vooral af van de staalsoort, niet van de spanningswijdte',
          ],
          answer: 'De levensduur ligt onder 2 miljoen wisselingen, want 100 is hoger dan de FAT-waarde',
          why: 'FAT is de spanningswijdte die bij 2 miljoen wisselingen hoort. Is de echte wijdte hoger dan FAT, dan is de levensduur korter dan 2 miljoen. Hier is hij ongeveer 1 miljoen.',
        },
        {
          q: 'Een met hoeklassen gelast frame scheurt door vermoeiing. De leverancier stelt hetzelfde ontwerp voor in S960 in plaats van S355. Wat doet dat voor de vermoeiing bij de lassen?',
          options: [
            'Weinig of niets, bij gelaste details',
            'Het verdubbelt de levensduur, net als de vloeigrens',
            'Het haalt de restspanning van het lassen weg',
            'Het maakt de lassen ongevoelig voor scheuren',
          ],
          answer: 'Weinig of niets, bij gelaste details',
          why: 'De kerf van de lasteen en de restspanningen bepalen het; normen geven dezelfde detailcategorie voor alle constructiestaalsoorten.',
        },
        {
          q: 'Welke behandeling verhoogt de vermoeiingssterkte van een bestaande lasteen?',
          options: [
            'De las verven met een dikke laag',
            'Er een extra laslaag bovenop leggen',
            'De teen gladslijpen, of HFMI-hameren',
            'De las roodgloeiend maken en in water afkoelen',
          ],
          answer: 'De teen gladslijpen, of HFMI-hameren',
          why: 'Slijpen haalt de kerf en fouten weg; hameren brengt drukspanning aan. Beide erkent het IIW, onder voorwaarden.',
        },
        {
          q: 'Een nieuwe beugel moet 5 miljoen wisselingen overleven bij een spanningswijdte van 50 MPa. Detailcategorie FAT 71 geeft volgens de formule ongeveer 5,7 miljoen. Wat is het oordeel?',
          options: [
            'Ruim voldoende, dus verder controleren is niet nodig',
            'Net voldoende: de marge is klein, dus controleer de spanning',
            'Onvoldoende, want de levensduur is korter dan nodig',
            'Niet te beoordelen zonder de staalsoort',
          ],
          answer: 'Net voldoende: de marge is klein, dus controleer de spanning',
          why: '5,7 miljoen ligt net boven 5 miljoen. Dat voldoet, maar de marge is klein, en de spanningswijdte en de lasdetails hebben spreiding. Je controleert dus de gemeten spanning.',
        },
        {
          q: 'Waarom zijn gelaste verbindingen op een trillend frame gevoeliger voor vermoeiing dan de plaat ernaast? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Lasmetaal is te zacht om herhaalde lasten te dragen',
            'De lasteen werkt als kerf',
            'Het lassen laat trekspanning tot rond de vloeigrens achter',
            'Het lassen maakt het staal dikker en dus stijver',
            'Kleine lasfouten werken als kant-en-klare scheuren',
          ],
          answers: [
            'De lasteen werkt als kerf',
            'Het lassen laat trekspanning tot rond de vloeigrens achter',
            'Kleine lasfouten werken als kant-en-klare scheuren',
          ],
          why: 'De lasteen is een kerf, het lassen laat restspanning tot rond de vloeigrens achter, en kleine fouten werken als scheuren. Daarom ontwerp je lassen op spanningswijdte.',
        },
        {
          q: 'Voor een ingewikkelde vorm past geen detailcategorie. Hoe krijg je toch een levensduur?',
          options: [
            'De hoogste spanning uit een FEM-plot nemen, ook in een singulariteit',
            'Een detailcategorie schatten uit het gewicht van het frame',
            'De treksterkte van de plaat als FAT-waarde gebruiken',
            'De hot-spotspanning bij de lasteen lezen en de hot-spotcurve gebruiken',
          ],
          answer: 'De hot-spotspanning bij de lasteen lezen en de hot-spotcurve gebruiken',
          why: 'Bij ingewikkelde vormen lees je de hot-spotspanning bij de lasteen op een vaste manier af en vergelijk je die met een hot-spot-S-N-curve.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke maatregel aan wat hij doet.',
          kind: 'match',
          pairs: [
            ['Gladslijpen van de lasteen', 'Haalt de scherpe kerf en kleine fouten weg'],
            ['HFMI-hameren', 'Laat drukspanning achter in de huid'],
            ['Een stijver ontwerp met een zachtere overgang', 'Verlaagt de spanningswijdte bij het detail'],
          ],
          why: 'Gladslijpen haalt de kerf weg, HFMI laat drukspanning achter, en een ander ontwerp verlaagt de spanningswijdte zelf. Dat laatste is meestal de goedkoopste winst.',
        },
      ],
      situation: {
        scene: 'Bij een recyclingbedrijf scheuren de lassen van een schudtafel elke drie à vier maanden. Onderhoud slijpt ze uit en last ze dicht. De fabrieksmanager wil een nieuwe tafel kopen in hogesterktestaal.',
        ask: 'Wat stel je voor voordat er gekocht wordt?',
        model: 'Sterker staal verhoogt de vermoeiingssterkte van de lassen niet. Waar beginnen de scheuren precies, en welk detail is dat? Kunnen we de spanningswijdte meten met rekstrookjes, of de maker ernaar vragen? De oplossing zit meestal in het detail en de spanning: een gladdere overgang, de las uit de piek, een verstijving, en misschien de teen slijpen. Daarna een inspectieplan met penetrant op de bekende plekken, zodat scheuren vroeg gevonden worden.',
        rubric: [
          'Legt uit dat hogesterktestaal niet helpt bij vermoeiing van lassen',
          'Vraagt naar de plek van de scheur, het detail en de spanningswijdte',
          'Stelt een herontwerp van het detail voor, eventueel een teenbehandeling, en een inspectieplan',
        ],
      },
      sayIt: 'Leg een fabrieksmanager in 60 seconden uit waarom een vermoeiingsscheur dichtlassen, of sterker staal kopen, hem niet tegenhoudt.',
      terms: [
        {
          term: 'Restspanning',
          def: 'Spanning die door lassen of andere processen in een deel is ingevroren, zonder belasting van buiten.',
        },
        {
          term: 'Detailcategorie',
          def: 'FAT: de spanningswijdte in MPa die een lasdetail 2 miljoen wisselingen overleeft in een vermoeiingsnorm.',
        },
        {
          term: 'EN 1993-1-9',
          def: 'Het Eurocode-deel voor vermoeiing van staalconstructies, met detailcategorieën en S-N-curves.',
        },
        {
          term: 'Hot-spotspanning',
          def: 'De spanning bij een lasteen, op een vaste manier afgelezen uit FEM of rekstrookjes, voor ingewikkelde vormen.',
        },
        {
          term: 'Nabehandeling van de las',
          def: 'Een lasteen slijpen, TIG-overgloeien of hameren om de vermoeiingssterkte te verhogen.',
        },
      ],
    },
    // Onderwerp: Warmtebehandeling en materiaalkeuze
    {
      id: 'eng.mechanics.materials',
      gist: 'Kies het materiaal naar de omgeving: rvs 316 weerstaat chloriden beter dan 304, en twee verschillende metalen in nat contact geven galvanische corrosie.',
      title: 'Veelgebruikte constructiematerialen',
      pre: [
        {
          q: 'Een stalen onderdeel weegt 3 kg. Hoeveel weegt een aluminium onderdeel met precies dezelfde vorm ongeveer?',
          options: ['3 kg, want de vorm is gelijk', 'Ongeveer 2 kg', 'Ongeveer 1 kg', 'Ongeveer 0,3 kg'],
          answer: 'Ongeveer 1 kg',
          why: 'Aluminium (2.700 kg/m³) heeft ongeveer een derde van de dichtheid van staal (7.850 kg/m³).',
        },
      ],
      parts: [
        {
          id: 'steel',
          title: 'Koolstofstaal, het werkpaard',
          teach: [
            'Koolstofstaal is het werkpaard: ijzer met een beetje koolstof, sterk, stijf, goedkoop en lasbaar, met een dichtheid (density, massa per volume) van zo’n 7.850 kg/m³. Meer koolstof betekent harder en sterker, maar lastiger te lassen.\n\nHet roest, dus het wordt geverfd, verzinkt (met een zinklaag) of geolied. Constructiestaal zoals S235 en S355 gaat in frames; middelkoolstof- en gelegeerd staal zoals C45 of 42CrMo4 in assen en tandwielen.',
          ],
          why: [
            'Een beetje koolstof in ijzer maakt het sterk en stijf, en meer koolstof maakt het harder maar lastiger te lassen. IJzer verbindt zich met zuurstof en vocht tot roest, dus staal heeft altijd een beschermlaag nodig.',
          ],
          simpler: [
            'Denk aan een tuinhek van ijzer: sterk en goedkoop, maar zonder verf wordt het snel bruin. Koolstofstaal is zo’n hek: het draagt veel, maar je moet het beschermen met verf, zink of olie.',
          ],
          ask: ['r0'],
        },
        {
          id: 'stainless',
          title: 'Roestvast staal',
          teach: [
            'Roestvast staal (rvs) bevat minstens zo’n 10,5% chroom, dat een dun, onzichtbaar oxidelaagje vormt dat het beschermt. 304 (1.4301 in de Europese nummering) is de gangbare soort; 316 (1.4401) bevat ook molybdeen en kan beter tegen chloriden: zout en veel reinigings- en desinfectiemiddelen. Daarom schrijven voedings- en farmafabrieken vaak 316 voor.\n\nRvs is duurder, lastiger te verspanen en kan toch corroderen: als putcorrosie (pitting, kleine diepe gaatjes) of in spleten, smalle kieren waar het oxidelaagje zich niet herstelt.',
          ],
          why: [
            'Het chroom in rvs vormt een dun oxidelaagje dat het staal afsluit. Beschadigt het laagje, dan herstelt het zichzelf zolang er zuurstof bij kan. Chloriden doorbreken het laagje, en in smalle kieren komt geen zuurstof bij.',
          ],
          simpler: [
            'Denk aan een schaafwond die zelf dichtgroeit. Rvs herstelt zijn beschermlaagje als er lucht bij kan. Zit de plek afgesloten, in een smalle kier, dan kan het niet herstellen en tast het staal toch aan.',
          ],
          ask: ['r1'],
        },
        {
          id: 'aluminium',
          title: 'Aluminium',
          teach: [
            'Aluminium weegt ongeveer een derde van staal (2.700 kg/m³) en is ongeveer een derde zo stijf. Legeringen als 6082 of 7075 kunnen in sterkte tippen aan gewoon constructiestaal. Het verspaant snel en roest niet.\n\nMaar het heeft geen vermoeiingsgrens, verliest sterkte naast lassen, en wordt aangetast door sterk alkalische reinigers zoals natronloog (caustic soda). Het oxidelaagje beschermt in neutrale omstandigheden, niet in sterke loog.',
          ],
          why: [
            'Aluminium heeft een lage dichtheid en dus weinig gewicht, maar ook weinig stijfheid. Het oxidelaagje houdt vocht tegen, behalve in sterke loog. Zonder vermoeiingsgrens en met sterkteverlies naast lassen is het niet voor elke last geschikt.',
          ],
          simpler: [
            'Denk aan een doos piepschuimballetjes en een doos zand van dezelfde maat: het zand weegt veel meer. Aluminium is de doos ballen naast staal: licht, maar ook minder stijf en met zijn eigen zwakke plekken.',
          ],
          ask: ['r4'],
        },
        {
          id: 'cast',
          title: 'Gietijzer en kunststof',
          teach: [
            'Gietijzer is ijzer met veel koolstof, in een vorm gegoten. Het is goedkoop, laat zich in complexe vormen gieten en dempt trillingen goed, dus het zit in machinebedden en pomphuizen, maar grijs gietijzer is bros.\n\nKunststoffen als PA (nylon), POM (acetaal) en PE-UHMW (polyetheen met ultrahoog moleculegewicht) worden gebruikt voor slijtstrips en geleidingen: licht en stil, maar veel minder stijf dan metaal. Onder een constante belasting vertonen ze kruip: ze blijven weken of maanden langzaam vervormen. Warmte versnelt dat.',
          ],
          why: [
            'Gietijzer bevat veel koolstof in plaatjes die trillingen opvangen, maar die plaatjes laten het ook breken zonder te rekken. Kunststofketens glijden onder constante last langzaam langs elkaar, en warmte versnelt dat: kruip.',
          ],
          simpler: [
            'Denk aan een tafel op een dik tapijt: het tapijt dempt het trillen. Gietijzer doet dat in een machine. Denk ook aan een waslijn die onder nat wasgoed langzaam doorzakt: kunststof zakt zo onder een vaste last.',
          ],
          ask: ['r2', 'r5'],
        },
        {
          id: 'galvanic',
          title: 'Galvanische corrosie',
          teach: [
            'Galvanische corrosie: zet twee verschillende metalen in een natte omgeving tegen elkaar en ze vormen een batterij. Het minder edele metaal, dat makkelijker elektronen afstaat, corrodeert snel: aluminium of zink tegen rvs bijvoorbeeld.\n\nOp locatie zie je wit poeder rond rvs-bouten in een aluminium frame. De oplossing is de stroomkring onderbreken: isolerende ringen en bussen, kit, of het droog houden. De scherpe vraag: welke metalen raken elkaar hier, en wordt het nat?',
          ],
          why: [
            'Twee verschillende metalen met vocht ertussen vormen een batterij. Het minder edele metaal staat elektronen af en lost op, het edele metaal blijft heel. Haal je het vocht of het contact weg, dan stopt de stroom.',
          ],
          simpler: [
            'Denk aan een aardappelbatterij: verschillende metalen spijkers in een natte aardappel geven stroom. Bij een alu-frame met rvs-bouten gebeurt hetzelfde, en het aluminium lost op in plaats van de aardappel.',
          ],
          example: {
            kind: 'worked',
            text: 'Een voedingsklant kiest het framemateriaal voor een nieuwe machine die dagelijks nat wordt gereinigd met gechloreerd schuim en soms met natronloog. Geverfd koolstofstaal: verfschilfers kunnen in het product komen, niet acceptabel in de productzone. Aluminium: licht, maar loog tast het aan.\n\nRvs 304: gangbaar, maar chloriden in het schuim kunnen op den duur putcorrosie geven. Rvs 316: beter tegen chloriden, maar merkbaar duurder dan 304 (het verschil beweegt mee met de nikkel- en molybdeenprijs). De engineer kiest 316 in de spatzone en 304 voor de delen die ver van het product zitten. Voor de kunststof geleiders en slijtstrips legt de module Spuitgieten uit hoe kunststoffen zich gedragen.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Met elke dag gechloreerd schuim krijg je putjes in 304 in de spatzone. Daar 316 voorschrijven, eronder is 304 prima.”',
      recall: [
        {
          q: 'Waarom weegt een aluminium onderdeel met dezelfde vorm als een stalen onderdeel een stuk minder?',
          options: [
            'Aluminium is zachter, dus er zit minder materiaal in',
            'De dichtheid van aluminium is ongeveer een derde van die van staal',
            'Aluminium onderdelen krijgen een dunnere wand',
            'Aluminium bevat veel lucht-insluitingen',
          ],
          answer: 'De dichtheid van aluminium is ongeveer een derde van die van staal',
          why: 'Bij dezelfde vorm heb je hetzelfde volume. Aluminium heeft een dichtheid van ongeveer 2.700 kg/m³ tegen 7.850 voor staal, dus het weegt ongeveer een derde.',
        },
        {
          q: 'Waarom schrijven voedingsfabrieken vaak rvs 316 voor in plaats van 304?',
          options: [
            '316 is goedkoper, en makkelijker te krijgen in plaat, staf en buis',
            'Het molybdeen erin weerstaat chloriden uit zout en reiniger beter',
            '316 is magnetisch, dus een metaaldetector vindt de deeltjes',
            '316 last veel makkelijker dan elke andere roestvaste soort op de markt',
          ],
          answer: 'Het molybdeen erin weerstaat chloriden uit zout en reiniger beter',
          why: 'Chloriden veroorzaken putcorrosie; molybdeen verbetert de weerstand daartegen.',
        },
        {
          q: 'Een kunststof console met een constante belasting zakt in een paar maanden langzaam door. Hoe heet dat?',
          options: ['Vermoeiing', 'Kruip', 'Corrosie', 'Vloeien'],
          answer: 'Kruip',
          why: 'Kruip is langzame vervorming onder een constante belasting, veel voorkomend bij kunststoffen.',
        },
        {
          q: 'Rvs-bouten houden buiten een aluminium frame bij elkaar. Na een jaar is het aluminium rond de bouten flink gecorrodeerd. Waarom?',
          options: [
            'De bouten zaten te strak en hebben het aluminium eromheen geplet',
            'Galvanische corrosie: nat contact met rvs tast het aluminium aan',
            'Aluminium corrodeert buiten toch al zo snel, met of zonder bouten',
            'De rvs-bouten zijn gaan roesten en de roest vrat in het frame',
          ],
          answer: 'Galvanische corrosie: nat contact met rvs tast het aluminium aan',
          why: 'Twee verschillende metalen plus vocht vormen een cel; het minst edele metaal corrodeert.',
        },
        {
          q: 'Wat klopt over aluminium als constructiemateriaal? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Natronloog tast aluminium niet aan',
            'Het weegt ongeveer een derde van staal en is ongeveer een derde zo stijf',
            'Aluminium roest net als staal',
            'Het heeft geen echte vermoeiingsgrens',
            'Naast een las verliest het een deel van zijn sterkte',
          ],
          answers: [
            'Het weegt ongeveer een derde van staal en is ongeveer een derde zo stijf',
            'Het heeft geen echte vermoeiingsgrens',
            'Naast een las verliest het een deel van zijn sterkte',
          ],
          why: 'Aluminium weegt ongeveer een derde van staal en is ongeveer een derde zo stijf, heeft geen echte vermoeiingsgrens en verliest sterkte naast lassen. Het roest niet, maar sterke loog tast het aan.',
        },
        {
          q: 'Een pomp op een nieuw machinebed schudt de hele werkplaats. Het bed moet dat opvangen en niet te duur zijn. Wat is het beste materiaal?',
          kind: 'best',
          options: [
            'PE-UHMW, want het is licht en stil',
            'Aluminium, want het is licht',
            'Gehard gereedschapsstaal, want het is hard en sterk',
            'Grijs gietijzer, want het dempt trillingen',
          ],
          answer: 'Grijs gietijzer, want het dempt trillingen',
          close: 'Aluminium, want het is licht',
          why: 'Grijs gietijzer is goedkoop, laat zich in complexe vormen gieten en dempt trillingen goed, vandaar de machinebedden. Aluminium is licht maar dempt minder.',
        },
      ],
      practice: [
        {
          q: 'Koppel elk materiaal aan zijn zwakke punt.',
          kind: 'match',
          pairs: [
            ['Koolstofstaal', 'Roest zonder bescherming'],
            ['Rvs 304', 'Putcorrosie door chloriden'],
            ['Aluminium', 'Wordt aangetast door natronloog'],
            ['PE-UHMW', 'Kruip onder constante last'],
          ],
          why: 'Koolstofstaal roest, rvs 304 krijgt putcorrosie door chloriden, aluminium lost op in sterke loog, en kunststof zoals PE-UHMW kruipt onder constante last.',
        },
      ],
      situation: {
        scene: 'Je zit bij een machinebouwer. Om gewicht en kosten te besparen wil het team het stalen frame van een nat te reinigen vulmachine in aluminium uitvoeren.',
        ask: 'Wat vraag je?',
        model: 'Welke reinigingsmiddelen gebruikt de klant? Loog tast aluminium aan, en gechloreerde middelen zijn er ook niet goed voor. Het frame wordt met hetzelfde profiel ongeveer een derde zo stijf: maakt dat uit voor trillingen en de uitlijning van de vuller? Hoe verbinden we het met rvs-delen zonder galvanische corrosie? En verzwakt het lassen de legering op de plekken waar het frame belast wordt?',
        rubric: [
          'Vraagt naar de reinigingsmiddelen en corrosie',
          'Noemt de daling in stijfheid',
          'Noemt galvanische corrosie en de sterkte bij lassen',
        ],
      },
      sayIt: 'Leg een inkoper in 60 seconden uit waarom “neem gewoon aluminium, dat is lichter” geen simpele wissel is.',
      terms: [
        {
          term: 'Koolstofstaal',
          def: 'IJzer met een beetje koolstof: sterk, stijf, goedkoop en lasbaar, maar het roest.',
        },
        {
          term: 'Roestvast staal (rvs)',
          def: 'Staal met minstens zo’n 10,5% chroom; 316 bevat molybdeen voor bestendigheid tegen chloriden.',
        },
        {
          term: 'Aluminium',
          def: 'Een derde van het gewicht en een derde van de stijfheid van staal; geen vermoeiingsgrens, aangetast door loog.',
        },
        {
          term: 'Gietijzer',
          def: 'IJzer met veel koolstof, in vorm gegoten; dempt trillingen goed, maar grijs gietijzer is bros.',
        },
        {
          term: 'Kruip',
          def: 'Langzame vervorming onder een constante belasting, vooral bij kunststoffen en hoge temperaturen.',
        },
        {
          term: 'Galvanische corrosie',
          def: 'Snelle corrosie van het minst edele metaal als twee verschillende metalen elkaar in een natte omgeving raken.',
        },
      ],
    },
    {
      id: 'eng.mechanics.heattreat',
      gist: 'Harden maakt staal met genoeg koolstof hard maar bros, ontlaten ruilt hardheid in voor taaiheid; spanningsarmgloeien na lassen helpt krom trekken achteraf voorkomen.',
      film: 'eng.mechanics.heattreat',
      title: 'Hardheid en warmtebehandeling',
      pre: [
        {
          q: 'Een as van koolstofstaal met een middelhoog koolstofgehalte wordt roodgloeiend verhit en dan in water afgeschrikt. Wat gebeurt er?',
          options: [
            'Hij wordt zacht en makkelijk te verspanen',
            'Er verandert niks; alleen langzaam afkoelen telt',
            'Hij wordt roestvast aan het oppervlak',
            'Hij wordt heel hard en bros',
          ],
          answer: 'Hij wordt heel hard en bros',
          why: 'Snel afkoelen vanaf de hardingstemperatuur legt een harde, brosse structuur vast; daarna moet hij worden ontlaten.',
        },
      ],
      parts: [
        {
          id: 'hardness',
          title: 'Hardheid meten',
          teach: [
            'Hardheid is de weerstand van een materiaal tegen indrukken. Een hardheidsmeter drukt een harde kogel, diamant of kegel in het oppervlak en meet de indruk. Drie gangbare schalen: Brinell (HB) voor zachter staal en gietwerk, Vickers (HV) voor elk materiaal en dunne lagen, Rockwell C (HRC) voor gehard staal.\n\nGewoon constructiestaal zit rond 120 HB; gehard gereedschapsstaal op 60 HRC of meer. Hardheid loopt op met sterkte en slijtvastheid, en de meting is snel en goedkoop, dus een veelgebruikte ingangscontrole.',
          ],
          why: [
            'Een harde indringer drukt een kuiltje in het oppervlak. Hoe harder het materiaal, hoe kleiner het kuiltje. De schaal hangt af van de indringer: een grote kogel voor zacht staal, een diamanten kegel voor gehard staal.',
          ],
          simpler: [
            'Denk aan een knikker die je in boter en in harde kaas drukt. In de boter zakt hij diep weg, in de kaas maakt hij een klein kuiltje. Een hardheidsmeter doet dat met staal en meet de afmeting.',
          ],
          ask: ['r0'],
        },
        {
          id: 'quench',
          title: 'Harden door afschrikken',
          teach: [
            'Staal met genoeg koolstof, ruwweg 0,3% of meer, kun je harden. Verhit het tot grofweg 800 à 900 °C, tot de inwendige structuur verandert, en koel het dan heel snel af. Dat snelle afkoelen heet afschrikken: het onderdeel in water, olie of een polymeeroplossing dompelen. Het staal wordt heel hard, maar ook bros.\n\nAfschrikken geeft ook vervorming (distortion) en soms hardingsscheuren, vooral bij scherpe hoeken en plotselinge diktesprongen.',
          ],
          why: [
            'Verhit staal verandert van structuur. Koel je langzaam af, dan keert die zacht terug, koel je snel af, dan bevriest een harde, brosse vorm. Het snelle krimpen geeft vervorming en soms scheuren.',
          ],
          simpler: [
            'Denk aan karamel: warm is hij vloeibaar, maar koel je hem snel af, dan wordt hij hard en breekbaar. Afschrikken maakt staal hard op dezelfde manier, en ook breekbaar.',
          ],
          ask: ['r4'],
        },
        {
          id: 'temper',
          title: 'Ontlaten',
          teach: [
            'Daarna volgt ontlaten: opnieuw verwarmen tot meestal 150 à 650 °C, waarmee je wat hardheid inlevert voor taaiheid (toughness), het vermogen een klap op te vangen zonder te scheuren. Laag ontlaten houdt het hard (gereedschap); hoog ontlaten maakt het taai (assen).\n\nHarden en ontlaten samen geven assen, tandwielen en gereedschappen hun eigenschappen; harden met hoog ontlaten heet veredelen. Een afgeschrikt onderdeel dat nooit ontlaten wordt, kan vanzelf scheuren, soms dagen later.',
          ],
          why: [
            'Afgeschrikt staal zit vol spanning en is te bros. Opnieuw verwarmen laat die spanning deels los en maakt de structuur wat zachter. Je ruilt zo wat hardheid in voor taaiheid, en hoe hoger je ontlaat, hoe taaier het wordt.',
          ],
          simpler: [
            'Denk aan een smid die een mes na het harden weer wat verwarmt. Het mes blijft scherp maar breekt niet meer af bij het minste klapje. Ontlaten maakt gehard staal bruikbaar.',
          ],
          ask: ['r1'],
        },
        {
          id: 'anneal',
          title: 'Gloeien en spanningsarmgloeien',
          teach: [
            'Gloeien doet het omgekeerde: verhitten en dan langzaam afkoelen maakt staal zacht en makkelijk te verspanen of te vervormen. Spanningsarmgloeien is een mildere behandeling, voor staal meestal rond 550 à 650 °C, die inwendige spanningen weghaalt na lassen of voorbewerken, zodat onderdelen later niet trekken (krom gaan). De module Lassen en verbinden legt uit wat lashitte met het staal doet.\n\nJe ziet dat het nodig was als een gelast frame na het verspanen beweegt: de spanningen die het lassen erin heeft gezet, komen vrij als er materiaal weggaat.',
          ],
          why: [
            'Langzaam afkoelen geeft de atomen tijd om hun zachte rustvorm te vinden. Spanningsarmgloeien laat de ingevroren spanning van lassen los. Verspaan je zonder, dan komt de spanning vrij en trekt het deel krom.',
          ],
          simpler: [
            'Denk aan een betonplaat die langzaam droogt onder een natte doek. Droogt hij snel in de zon, dan scheurt hij van de spanning. Staal na het lassen krijgt zo een rustige afkoeling, zodat de spanning verdwijnt.',
          ],
          ask: ['r2'],
        },
        {
          id: 'surface',
          title: 'Oppervlakteharden',
          teach: [
            'Oppervlakteharden geeft een harde huid op een taaie kern: inzetharden (koolstof in het oppervlak brengen bij zo’n 900 °C, dan afschrikken), nitreren (stikstof in het oppervlak bij zo’n 500 °C, weinig vervorming) en inductieharden (alleen het oppervlak verhitten met een elektrische spoel, dan afschrikken). Tandwielen en lagerzittingen worden zo behandeld.\n\nEen tekeningnotitie als “58–62 HRC, hardingsdiepte 0,8–1,2 mm” is een eis om te controleren, geen versiering. De scherpe vraag aan een leverancier: “Laat me het hardheidsverloop en de ovenregistratie van deze partij zien.”',
          ],
          why: [
            'Slijtage en vermoeiing starten aan het oppervlak, maar een klap moet de kern opvangen. Daarom maak je alleen de buitenlaag hard en laat je de kern taai. Een tandwiel krijgt zo een harde huid en een taai midden.',
          ],
          simpler: [
            'Denk aan een brood met een harde korst en een zachte kruim. De korst weerstaat het krassen, de kruim vangt een knijp op. Oppervlakteharden geeft staal zo’n korst op een taaie kern.',
          ],
          ask: ['r3'],
        },
        {
          id: 'gears',
          title: 'Tandwielen die te snel slijten',
          film: true,
          example: {
            kind: 'worked',
            text: 'Tandwielen van een nieuwe leverancier slijten binnen een paar weken. Op de tekening staat “ingezet en gehard, 58–62 HRC, hardingsdiepte 0,8–1,2 mm”. De ingangscontrole meet 48 HRC aan het oppervlak.\n\nMogelijke oorzaken: het inzetten is overgeslagen of te kort geweest, het oppervlak heeft in de oven koolstof verloren, of het afschrikken ging te langzaam. Acties: de voorraad blokkeren, één tandwiel doorzagen en het hardheidsverloop in HV van het oppervlak naar binnen meten om de echte hardingsdiepte te zien, en de leverancier om de ovenregistratie en het warmtebehandelingscertificaat van die partij vragen.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Op tekening 58 tot 62 HRC, wij meten 48. Met 48 is dat tandwiel gewoon zacht; dat gaat nooit lang mee. Zaag er eentje door en check de hardingsdiepte.”',
      recall: [
        {
          q: 'Welke hardheidsschaal gebruik je meestal voor gehard staal?',
          options: ['Brinell (HB)', 'Rockwell C (HRC)', 'Shore A (voor rubber)', 'Mohs (voor mineralen)'],
          answer: 'Rockwell C (HRC)',
          why: 'HRC is de standaardschaal voor gehard staal; HB voor zachter staal en gietwerk.',
        },
        {
          q: 'Waarom wordt staal na het afschrikken ontlaten?',
          options: [
            'Om het nog harder te maken, want afschrikken alleen laat het zacht',
            'Om taaiheid terug te winnen, want afgeschrikt staal is te bros',
            'Om de walshuid van het oppervlak te halen voor het verven',
            'Om het oppervlak roestvast te maken zodat het buiten niet roest',
          ],
          answer: 'Om taaiheid terug te winnen, want afgeschrikt staal is te bros',
          why: 'Ontlaten ruilt wat hardheid in voor taaiheid.',
        },
        {
          q: 'Een gelast stalen frame trekt krom nadat het is verspaand. Welke stap vóór het verspanen had dat het waarschijnlijkst voorkomen?',
          options: [
            'Het frame verven voor het verspanen',
            'Spanningsarmgloeien na het lassen',
            'Het frame afschrikken in koud water',
            'Een hardheidsmeting op elk van de lassen',
          ],
          answer: 'Spanningsarmgloeien na het lassen',
          why: 'Lassen laat inwendige spanningen achter; verspanen laat ze los en het onderdeel trekt. Spanningsarmgloeien haalt ze eerst weg.',
        },
        {
          q: 'Welke behandeling geeft een hard oppervlak op een taaie kern?',
          options: [
            'Gloeien: verwarmen en langzaam afkoelen zodat het hele deel zacht wordt',
            'Oppervlakteharden, zoals inzetharden of inductieharden',
            'Spanningsarmgloeien rond 600 °C na lassen of verspanen',
            'Verzinken: het deel in een bad met gesmolten zink dompelen',
          ],
          answer: 'Oppervlakteharden, zoals inzetharden of inductieharden',
          why: 'Oppervlakteharden hardt alleen de buitenlaag, de kern blijft taai.',
        },
        {
          q: 'Welke uitspraken over harden kloppen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Een afgeschrikt staal is taai',
            'Staal met genoeg koolstof kan gehard worden',
            'Afschrikken geeft vervorming en soms hardingsscheuren',
            'Staal zonder koolstof wordt het hardst',
            'Een afgeschrikt onderdeel dat niet ontlaten wordt, kan vanzelf scheuren',
          ],
          answers: [
            'Staal met genoeg koolstof kan gehard worden',
            'Afschrikken geeft vervorming en soms hardingsscheuren',
            'Een afgeschrikt onderdeel dat niet ontlaten wordt, kan vanzelf scheuren',
          ],
          why: 'Staal met genoeg koolstof wordt hard door afschrikken, maar ook bros: het kan vervormen, scheuren of vanzelf breken zonder ontlaten.',
        },
        {
          q: 'Bij de ingangscontrole geeft een as die “gehard, 60 HRC” moet zijn een waarde van 120 HB. Wat is de beste conclusie?',
          kind: 'best',
          options: [
            'De as is waarschijnlijk niet gehard: blokkeren en navragen',
            'De Brinell-meter is niet geschikt voor gehard staal',
            'Dat is normaal voor gehard staal',
            'De as is te hard en moet opnieuw ontlaten worden',
          ],
          answer: 'De as is waarschijnlijk niet gehard: blokkeren en navragen',
          close: 'De Brinell-meter is niet geschikt voor gehard staal',
          why: '120 HB hoort bij gewoon constructiestaal, niet bij gehard staal van 60 HRC. De as is dus waarschijnlijk niet gehard. Blokkeren en navragen is de logische stap.',
        },
      ],
      practice: [
        {
          q: 'Zet de stappen van veredelen in de goede volgorde.',
          kind: 'order',
          items: [
            'Het staal verhitten tot grofweg 800 à 900 °C',
            'Snel afschrikken in water of olie',
            'Ontlaten op een lagere temperatuur',
            'De hardheid controleren',
          ],
          why: 'Je verhit het staal, schrikt het snel af, ontlaat het voor taaiheid en controleert tot slot de hardheid.',
        },
      ],
      situation: {
        scene: 'Je zit bij een machinebouwer. Een leverancier stelt voor de nitreerstap op een set geleidingsassen te schrappen, “om kosten en twee weken levertijd te besparen”.',
        ask: 'Wat vraag je?',
        model: 'Waarom is nitreren voorgeschreven: voor slijtvastheid, voor vermoeiingssterkte, of allebei? Welke oppervlaktehardheid en diepte vraagt de tekening, en wat hebben de assen zonder? Heeft iemand de levensduur van onbehandelde assen in deze toepassing getest? Als ze sneller slijten, wat kost een vervanging bij de klant vergeleken met de besparing? Een wijziging in de warmtebehandeling moet engineering schriftelijk goedkeuren.',
        rubric: [
          'Vraagt welke functie het nitreren heeft',
          'Vraagt naar de eis en het effect op hardheid, slijtage en levensduur',
          'Zet de besparing af tegen de kosten van eerder falen en vraagt om formele goedkeuring',
        ],
      },
      sayIt: 'Leg een inkoper in 60 seconden uit wat harden en ontlaten doen, en waarom een warmtebehandeling op een tekening ertoe doet.',
      terms: [
        {
          term: 'Hardheid',
          def: 'Weerstand tegen indrukken, gemeten op de schaal van Brinell (HB), Vickers (HV) of Rockwell C (HRC).',
        },
        {
          term: 'Afschrikken',
          def: 'Heet staal heel snel afkoelen in water, olie of polymeer om het te harden; daarna is het hard maar bros.',
        },
        {
          term: 'Ontlaten',
          def: 'Afgeschrikt staal opnieuw verwarmen tot 150–650 °C om wat hardheid in te ruilen voor taaiheid.',
        },
        {
          term: 'Gloeien',
          def: 'Staal verhitten en langzaam laten afkoelen om het zacht en makkelijk bewerkbaar te maken.',
        },
        {
          term: 'Spanningsarmgloeien',
          def: 'Een milde warmtebehandeling die inwendige spanningen weghaalt na lassen of voorbewerken.',
        },
        {
          term: 'Oppervlakteharden',
          def: 'Alleen de buitenlaag harden: inzetharden, nitreren of inductieharden.',
        },
      ],
    },
    {
      id: 'eng.mechanics.designation',
      gist: 'Een staalnaam geeft de soort en de samenstelling of vloeigrens; soort, toestand en maat horen alle drie op de order.',
      title: 'Staalnamen lezen: EN 10027 en materiaalnummers',
      pre: [
        {
          q: 'Een tekening vraagt om S355J2+N. Wat zegt de “+N”?',
          options: [
            'Dat het staal stikstof bevat',
            'Dat het vernikkeld moet zijn',
            'De leveringstoestand: normaalgegloeid',
            'Dat het een nieuwe soort is, van na 2019',
          ],
          answer: 'De leveringstoestand: normaalgegloeid',
          why: 'Na het plusteken komt de leveringstoestand; N betekent normaalgegloeid, een warmtebehandeling die een gelijkmatige, fijne structuur geeft.',
        },
      ],
      parts: [
        {
          id: 'usage',
          title: 'Namen naar gebruik',
          teach: [
            'EN 10027-1 legt vast hoe Europese staalnamen zijn opgebouwd. Staal dat naar gebruik heet, begint met een letter: S constructiestaal, E machinestaal, P voor drukapparatuur. Het getal is de minimale vloeigrens in MPa voor de dunste producten: S355, P265.\n\nDaarna volgt de kwaliteitsklasse (quality grade): JR, J0, J2 of K2 voor de kerfslagproef. Na een plusteken komt de leveringstoestand (delivery condition), hoe het staal geleverd wordt: +N normaalgegloeid, +AR walsruw, +QT veredeld (gehard en ontlaten).',
          ],
          why: [
            'Een naam naar gebruik zegt wat je met het staal doet en welke vloeigrens je minimaal krijgt. De letter geeft het doel, het getal de minimale vloeigrens, en de klasse en toestand zeggen hoe het geleverd wordt.',
          ],
          simpler: [
            'Denk aan een postcode: letters en cijfers samen wijzen een plek aan. Een staalnaam werkt zo: elke letter en elk cijfer zegt iets over het doel, de sterkte of de levering.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'composition',
          title: 'Namen naar samenstelling',
          teach: [
            'Staal dat naar samenstelling heet, vertelt wat erin zit. Ongelegeerd: C45 is koolstofstaal met 0,45% koolstof. Laaggelegeerd: 42CrMo4 heeft 0,42% koolstof; de 4 hoort bij chroom, gedeeld door een factor 4: zo’n 1% chroom, plus wat molybdeen. De factor is 4 voor Cr, Ni, Mn en Si, 10 voor Mo, V en Cu, 100 voor P, S en N.\n\nHooggelegeerd begint met X: X5CrNi18-10 heeft 0,05% koolstof, 18% chroom, 10% nikkel, gewoon in procenten.',
          ],
          why: [
            'Hier vertelt de naam wat er in het staal zit. Het getal voor de letters is de koolstof in honderdsten procent. Het getal na de elementen deel je door een factor per element: het is niet het percentage zelf.',
          ],
          simpler: [
            'Denk aan de ingrediëntenlijst op een pak. Je leest wat erin zit, en vaak in welke volgorde van meeste naar minste. Een staalnaam naar samenstelling is zo’n lijst, in letters en cijfers.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'number',
          title: 'Het materiaalnummer',
          teach: [
            'EN 10027-2 geeft elk staal een materiaalnummer: 1.0577 voor S355J2, 1.7225 voor 42CrMo4, 1.4301 voor X5CrNi18-10, dat de Amerikanen 304 noemen. Het nummer is kort, eenduidig en makkelijk te zoeken in een voorraadsysteem.\n\nAmerikaanse namen zoals AISI 4140 of 316L hoor je veel op de vloer. 4140 ligt dicht bij 42CrMo4, maar dichtbij is niet gelijk: samenstellingsgrenzen en beproevingseisen verschillen.',
          ],
          why: [
            'Elke staalsoort krijgt een kort, eenduidig nummer. Dat nummer is makkelijk te zoeken in een voorraadsysteem, terwijl namen verschillen per norm of leverancier. Een Amerikaanse naam ligt dichtbij maar is niet identiek.',
          ],
          simpler: [
            'Denk aan een ISBN van een boek: een nummer dat overal ter wereld hetzelfde boek aanwijst, ook als de titel verschilt. Een materiaalnummer wijst zo één staalsoort aan.',
          ],
          ask: ['r5'],
        },
        {
          id: 'aluminium',
          title: 'Aluminium: legering en toestand',
          teach: [
            'Aluminium heeft een eigen systeem: EN AW-6082 is een kneedlegering (AW) uit de 6000-serie, aluminium met magnesium en silicium. De toestandsaanduiding erachter zegt hoe het behandeld is: O gegloeid en zacht, T6 oplosgegloeid en kunstmatig verouderd, de sterke toestand.\n\nLassen maakt T6 plaatselijk kapot: naast de las kan de legering een groot deel van haar sterkte verliezen. De module Lassen en verbinden legt de warmte-beïnvloede zone (HAZ) uit.',
          ],
          why: [
            'De serie zegt welk element de legering sterk maakt, de toestand hoe het is behandeld. T6 is oplosgegloeid en kunstmatig verouderd en daarmee sterk. De hitte van het lassen breekt die toestand plaatselijk af.',
          ],
          simpler: [
            'Denk aan een ei: rauw of hardgekookt, hetzelfde ei in een andere toestand. Zo is dezelfde legering zacht na gegloeid en sterk na verouderen. Hitte van lassen maakt de sterke toestand rond de las weer zwakker.',
          ],
          ask: ['r4'],
        },
        {
          id: 'order',
          title: 'Soort, toestand en maat',
          teach: [
            'Naam, nummer en toestand horen bij elkaar. 42CrMo4 gegloeid en 42CrMo4+QT zijn hetzelfde staal, maar het eerste is zacht om te verspanen en het tweede heeft grofweg anderhalf keer de vloeigrens, of meer.\n\nEen veelgemaakte fout: op de order staat alleen “42CrMo4”, en de staalhandel levert wat er in de stelling ligt. En S355 haalt 355 MPa alleen tot 16 mm dik; bij 16 tot 40 mm is het minimum 345. De scherpe vraag: “Soort, toestand en maat: staan ze alle drie op de order?”',
          ],
          why: [
            'Eenzelfde naam kan een zacht of een sterk materiaal zijn, en de minimale vloeigrens daalt bij dikkere plaat. Daarom zijn soort, toestand en maat samen de bestelling. Ontbreekt er één, dan levert de handel wat er toevallig ligt.',
          ],
          simpler: [
            'Denk aan gordijnen bestellen: breedte, lengte en stof horen allemaal in de bestelling. Zonder breedte krijg je wat de winkel heeft liggen. Bij staal horen soort, toestand en maat samen op de order.',
          ],
          example: {
            kind: 'faded',
            text: 'Op een tekening voor een aandrijfas staat: “42CrMo4+QT (1.7225), Ø80”. Dat is 0,42% koolstof, zo’n 1% chroom, wat molybdeen en toestand veredeld. De norm geeft hiervoor een treksterkte van 900 tot 1.100 MPa. Een staalhandel biedt “AISI 4140, gegloeid, Ø80” uit voorraad aan, om kosten en levertijd te besparen. Gegloeid staal is zacht, ruim onder 900 MPa.',
            ask: 'Is dit aanbod een gelijkwaardige vervanging, en wat vraag je aan de staalhandel?',
            reveal: 'Nee. De samenstelling komt dichtbij, maar gegloeid is zacht en de as is ontworpen voor minstens 900 MPa. Zo’n as zou doorbuigen of snel slijten.\n\nVraag 4140 in toestand +QT met een certificaat, of 42CrMo4+QT zelf. Of laat de werkplaats het harden en ontlaten met een certificaat. Engineering keurt elke vervanging schriftelijk goed.',
          },
          ask: ['r1'],
        },
      ],
      said: 'Wat engineers zeggen: “4140 gegloeid is geen 42CrMo4 veredeld. Zelfde familie, een stuk slapper. Naar de harderij ermee, of niet gebruiken.”',
      recall: [
        {
          q: 'In het laaggelegeerde staal 34CrNiMo6 hoort de 6 bij chroom, met factor 4. Hoeveel chroom zit er ongeveer in?',
          options: ['Ongeveer 6%', 'Ongeveer 1,5%', 'Ongeveer 0,6%', 'Ongeveer 24%'],
          answer: 'Ongeveer 1,5%',
          why: 'Het getal na de elementen deel je door de factor van chroom, dus 6 door 4. Dat is zo’n 1,5% chroom, niet 6%.',
        },
        {
          q: 'Een beugel is gemaakt van S355-plaat van 30 mm dik. Welke vloeigrens gebruik je voor de berekening?',
          options: [
            '355 MPa, want dat staat in de naam',
            'Ruim boven 355 MPa, want dikker plaat is sterker',
            '345 MPa, uit de tabel voor 16 tot 40 mm',
            'Een willekeurige waarde, want de vloeigrens hangt niet van de dikte af',
          ],
          answer: '345 MPa, uit de tabel voor 16 tot 40 mm',
          why: 'Het getal in de naam geldt voor de dunste producten. Bij 16 tot 40 mm dikte geeft de norm een minimum van 345 MPa. Dat gebruik je voor de beugel.',
        },
        {
          q: 'Wat betekent “+QT” achter een staalnaam?',
          options: [
            'Veredeld: gehard en ontlaten',
            'Kwaliteit getest door een derde partij',
            'Snel draaibaar, een automatenstaal',
            'Kwarthard, een toestand zoals bij aluminium',
          ],
          answer: 'Veredeld: gehard en ontlaten',
          why: 'QT (quenched and tempered) is de leveringstoestand veredeld: gehard en daarna ontlaten voor taaiheid.',
        },
        {
          q: 'Wat vertelt de naam X2CrNiMo17-12-2 je?',
          options: [
            'Een laaggelegeerd staal met 2% koolstof, 17% nikkel en wat chroom',
            'Een gereedschapsstaal om mee te snijden, gehard tot 17 HRC',
            'Een aluminiumlegering uit de 2000-serie',
            'Een roestvast staal: 17% chroom, 12% nikkel, 2% molybdeen',
          ],
          answer: 'Een roestvast staal: 17% chroom, 12% nikkel, 2% molybdeen',
          why: 'X staat voor hooggelegeerd staal met gewone procenten; de 2 vooraan is 0,02% koolstof. Het is 1.4404, bekend als 316L.',
        },
        {
          q: 'Een ontwerper kiest EN AW-6082-T6 voor een gelast aluminium frame. Wat klopt er over de naam en het lassen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'T6 betekent gegloeid en zacht',
            'Het is een kneedlegering uit de 6000-serie met magnesium en silicium',
            'AW staat voor een gietlegering',
            'T6 is de sterke toestand: oplosgegloeid en kunstmatig verouderd',
            'Lassen kan de sterkte naast de las flink verlagen',
          ],
          answers: [
            'Het is een kneedlegering uit de 6000-serie met magnesium en silicium',
            'T6 is de sterke toestand: oplosgegloeid en kunstmatig verouderd',
            'Lassen kan de sterkte naast de las flink verlagen',
          ],
          why: 'EN AW-6082 is een kneedlegering met magnesium en silicium. T6 is de sterke toestand, en lassen verlaagt de sterkte naast de las.',
        },
        {
          q: 'Een inkoper zoekt 42CrMo4 in het voorraadsysteem en vindt niets onder die naam. Waarom helpt het materiaalnummer 1.7225 dan beter?',
          options: [
            'Het nummer is kort en eenduidig, dus makkelijk te zoeken',
            'Het nummer vertelt ook de leveringstoestand en de maat',
            'Het nummer is een prijscode van de staalhandel',
            'Het nummer vervangt de kwaliteitsklasse',
          ],
          answer: 'Het nummer is kort en eenduidig, dus makkelijk te zoeken',
          why: 'EN 10027-2 geeft elk staal een kort, eenduidig nummer dat makkelijk te zoeken is, terwijl namen per norm of leverancier verschillen. De toestand en de maat staan er niet in.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke beginletter van een staalnaam aan zijn gebruik.',
          kind: 'match',
          pairs: [
            ['S', 'Constructiestaal'],
            ['E', 'Machinestaal'],
            ['P', 'Staal voor drukapparatuur'],
          ],
          why: 'S staat voor constructiestaal, E voor machinestaal en P voor drukapparatuur. Het getal erachter is de minimale vloeigrens in MPa.',
        },
      ],
      situation: {
        scene: 'Bij de goederenontvangst van een machinebouwer zie je staven met alleen “42CrMo4” erop die voor aandrijfassen in voorraad worden geboekt. Op de tekening staat 42CrMo4+QT. De ontvangstmedewerker zegt: “Het is het goede staal.”',
        ask: 'Wat vraag je?',
        model: 'Welke leveringstoestand hebben we ontvangen: veredeld of gegloeid? De naam is gelijk, maar de veredelde staaf heeft grofweg anderhalf keer de vloeigrens of meer. Staan de toestand en de trekwaarden voor deze maat op het certificaat? Staan soort, toestand en maat op de inkooporder, en controleert de ontvangst alle drie? Ontbreekt de toestand, dan horen deze staven op hold tot het duidelijk is, voordat ze assen worden.',
        rubric: [
          'Merkt op dat de leveringstoestand ontbreekt',
          'Legt uit dat de toestand de sterkte flink verandert',
          'Vraagt om controles op order en ontvangst van soort, toestand en maat',
        ],
      },
      sayIt: 'Leg een inkoper in 60 seconden uit hoe je een staalnaam als S355J2+N of 42CrMo4+QT leest.',
      terms: [
        {
          term: 'EN 10027',
          def: 'De Europese norm voor staalnamen (deel 1) en materiaalnummers (deel 2).',
        },
        {
          term: 'Kwaliteitsklasse',
          def: 'De letters na het vloeigrensgetal van constructiestaal, zoals JR of J2, die de kerfslagproef vastleggen.',
        },
        {
          term: 'Leveringstoestand',
          def: 'Hoe het staal geleverd wordt, na een plusteken: +N normaalgegloeid, +AR walsruw, +QT veredeld.',
        },
        {
          term: 'Materiaalnummer',
          def: 'Het EN 10027-2-nummer van een staal, zoals 1.7225 voor 42CrMo4.',
        },
        {
          term: 'Toestandsaanduiding',
          def: 'De letters na een aluminiumlegering, zoals O of T6, die zeggen hoe ze behandeld is.',
        },
      ],
    },
    {
      id: 'eng.mechanics.selection',
      gist: 'Materiaalkeuze weegt functie, proces, levering en kosten per stuk; een vervanging is een ontwerpwijziging, want equivalent uit een andere norm is zelden gelijk.',
      title: 'Materialen kiezen en vervangen',
      pre: [
        {
          q: 'Aluminium kost per kg een paar keer zoveel als constructiestaal. Kan een aluminium onderdeel toch de goedkopere keuze zijn?',
          options: [
            'Ja, per stuk: minder massa, sneller verspanen',
            'Nee: de prijs per kg beslist uiteindelijk altijd',
            'Alleen als het gelast wordt in plaats van verspaand',
            'Alleen voor onderdelen onder 100 gram',
          ],
          answer: 'Ja, per stuk: minder massa, sneller verspanen',
          why: 'Aluminium weegt zo’n derde van staal en verspaant veel sneller, dus de kosten per stuk kunnen lager uitvallen.',
        },
      ],
      parts: [
        {
          id: 'function',
          title: 'Kiezen op functie en kosten',
          teach: [
            'Materiaalkeuze begint bij de functie: sterkte, stijfheid, slijtage, corrosie, temperatuur, gewicht. Dan het proces: kan het in jouw werkplaats verspaand, gelast, omgevormd en warmtebehandeld worden? Dan de levering: standaardmaten, levertijd, meer dan één bron. Dan de kosten per stuk, niet per kg.\n\nDe methode van Michael Ashby, uit zijn boek over materiaalkeuze, rangschikt materialen op zulke combinaties, bijvoorbeeld sterkte per kg of stijfheid per euro.',
          ],
          why: [
            'De prijs per kilo zegt weinig over de prijs per onderdeel. Een lichter of sneller te verspanen materiaal kan het stuk goedkoper maken, ook bij een duurdere kilo. Functie en proces gaan voor de prijs.',
          ],
          simpler: [
            'Denk aan een pizza halen: de pizza zelf is goedkoop, maar de bezorger telt mee. Je kijkt naar de totale prijs per pizza, niet naar de prijs van het deeg. Bij materiaal kijk je zo naar de prijs per stuk.',
          ],
          example: {
            kind: 'faded',
            text: 'Een verspaande beugel is gemaakt van S355: 2,4 kg, staal à € 1,50 per kg, verspanen 12 minuten tegen een machine-uurtarief van € 80. Dat is € 3,60 materiaal plus € 16,00 verspanen: € 19,60 per stuk. Het voorstel: dezelfde vorm in aluminium EN AW-6082-T6. Die weegt 0,83 kg à € 5,00 per kg, € 4,15, en verspaant in 6 minuten voor € 8,00. Samen € 12,15 per stuk.',
            ask: 'Is de overstap een goed idee, en wat moet je controleren voor je hem maakt?',
            reveal: 'Aluminium is € 7,45 per stuk goedkoper. Maar bij dezelfde vorm is het een derde zo stijf, heeft het geen vermoeiingsgrens en moet het geïsoleerd worden van rvs-bouten.\n\nControleer doorbuiging, de lastwisselingen en corrosie, en keur het goed als ontwerpwijziging. Pas dan is de besparing echt.',
          },
          ask: ['r0'],
        },
        {
          id: 'stiffness',
          title: 'Stijfheid per kilo',
          teach: [
            'Specifieke stijfheid (specific stiffness), E gedeeld door dichtheid, is bijna gelijk voor staal, aluminium en titaan: zo’n 26 GPa per 1.000 kg/m³. Voor een trekstaaf geeft aluminium dus geen gewichtswinst bij gelijke stijfheid.\n\nBij buigen wel: stijfheid groeit met de dikte tot de derde, dus een aluminium plaat die zo’n 44% dikker is, evenaart staal bij ongeveer de helft van het gewicht. Vorm en belastingsgeval beslissen, niet het materiaal alleen.',
          ],
          why: [
            'Staal, aluminium en titaan hebben bijna dezelfde stijfheid per kilo. Bij trek levert aluminium dus geen winst op. Bij buigen telt de dikte tot de derde: een iets dikkere aluminium plaat is al even stijf en toch lichter.',
          ],
          simpler: [
            'Denk aan een bamboestok: hol, licht en toch stevig. De vorm doet het werk. Zo maakt een iets dikkere aluminium plaat staal bij buigen evenaren, terwijl een trekstaaf geen winst oplevert.',
          ],
          ask: ['r1', 'r5'],
        },
        {
          id: 'machining',
          title: 'Verspaanbaarheid en lasbaarheid',
          teach: [
            'Verspaanbaarheid is hoe makkelijk een materiaal snijdt: standtijd (tool life), snelheid, spanen. Automatenstaal (free-cutting steel) met toegevoegd zwavel, zoals 11SMnPb30, snijdt snel maar last slecht. Rvs 303 verspaant beter dan 304, maar is minder corrosiebestendig en niet bedoeld om te lassen.\n\nLasbaarheid is hoe makkelijk een staal zonder scheuren last; die daalt met koolstof- en legeringsgehalte. De module Lassen en verbinden legt het koolstofequivalent uit dat engineers daarvoor gebruiken.',
          ],
          why: [
            'Toevoegingen die het snijden makkelijker maken, zoals zwavel, maken het materiaal ook zwakker bij lassen en corrosie. Meer koolstof en legering maken staal harder en gevoeliger voor scheuren bij het lassen.',
          ],
          simpler: [
            'Denk aan een grasmaaier in kort droog gras en in dik nat gras. In het droge gras glijdt hij door, in het natte gras sputtert hij. Wat het snijden helpt, kan het materiaal zwakker maken: zwavel in staal snijdt prettig maar last slecht.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'swap',
          title: 'Materiaal vervangen',
          teach: [
            'Materiaalvervanging (substitution), het ene materiaal ruilen voor een ander in een bestaand onderdeel, is geliefd in kostenbesparingsprojecten. Controleer alle functies, niet alleen sterkte: stijfheid, vermoeiing, corrosie, temperatuur, slijtage, en de processen erna zoals warmtebehandeling, lasmethode en coating.\n\nEen equivalente soort uit een andere norm, zoals AISI 4140 voor 42CrMo4, ligt dichtbij maar is zelden gelijk. Behandel elke vervanging als een ontwerpwijziging.',
          ],
          why: [
            'Een ander materiaal verandert meer dan de sterkte. Het gedrag bij stijfheid, vermoeiing, corrosie, temperatuur en slijtage verandert mee, net als de processen erna. Een tabel die zegt dat twee soorten equivalent zijn, controleert dat niet.',
          ],
          simpler: [
            'Denk aan room vervangen door melk in een kookboek: het lijkt hetzelfde, maar de saus wordt dunner en de smaak verandert. Bij staal vervang je zo meer dan alleen de naam.',
          ],
          ask: ['r3'],
        },
        {
          id: 'approval',
          title: 'Goedkeuring en vastleggen',
          teach: [
            'In de automotive en andere gereguleerde sectoren moet de klant een materiaalwijziging goedkeuren, vaak via een nieuwe PPAP-indiening (production part approval process); de module Kwaliteit: de basis legt PPAP uit. Elders gaat het via engineering change control, met een proef waar een eigenschap kritisch is.\n\nExperts discussiëren over hoeveel testen genoeg is. Een degelijk minimum: vergelijk de datasheets per functie, doe de kritische proef, en leg de beslissing vast. De scherpe vraag: “Welke functies hebben we gecontroleerd, en wie heeft getekend?”',
          ],
          why: [
            'Een wijziging moet worden gecontroleerd door wie de gevolgen draagt. Bij een gereguleerde klant gaat dat via goedkeuring, elders via engineering change control. De beslissing leg je vast, zodat de redenering later te volgen is.',
          ],
          simpler: [
            'Denk aan een verbouwing waarvoor je de gemeente om toestemming vraagt. De tekening gaat erbij, dan de handtekening. Zo laat je bij een materiaalwijziging eerst de klant of engineering akkoord geven voordat je begint.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Goedkoper per stuk, prima. Laat me nu de doorbuiging en de vermoeiingscheck zien voordat het op de machine gaat.”',
      recall: [
        {
          q: 'Een kunststof geleidestrip kost € 2,50 per stuk tegen € 9,00 voor een rvs strip. Hij draagt de hele dag een constante last in een warme spoelzone. Wat bepaalt de keuze?',
          options: [
            'De stuksprijs, want kunststof is veel goedkoper per stuk',
            'Of de strip zijn taak aankan onder die last, hitte en slijtage',
            'Het gewicht, want een lichtere strip is beter',
            'De prijs per kilo, want die bepaalt de prijs van de strip',
          ],
          answer: 'Of de strip zijn taak aankan onder die last, hitte en slijtage',
          why: 'De stuksprijs is maar één criterium. De strip moet zijn taak aankunnen onder de last, de hitte en de slijtage, anders is de goedkope versie een dure fout.',
        },
        {
          q: 'Een stalen afdekplaat wordt in aluminium gemaakt met dezelfde buigstijfheid. Wat gebeurt er met de dikte en het gewicht?',
          options: [
            'Ongeveer 44% dikker, en ongeveer de helft van het gewicht',
            'Ongeveer drie keer zo dik, dus geen gewichtswinst',
            'Even dik, want de vorm blijft hetzelfde',
            'Ongeveer 10% dikker, en ongeveer een derde van het gewicht',
          ],
          answer: 'Ongeveer 44% dikker, en ongeveer de helft van het gewicht',
          why: 'Buigstijfheid gaat met E × dikte³. Aluminium is ongeveer een derde zo stijf, dus de dikte groeit met ongeveer de derdemachtswortel van drie: zo’n 44%. Het gewicht is dan nog ongeveer de helft.',
        },
        {
          q: 'Om sneller te verspanen stelt iemand rvs 303 voor in plaats van 316, voor delen in een natte reinigingszone die aan het frame gelast worden. Wat is het antwoord?',
          options: [
            'Ja: 303 is hetzelfde staal, net goedkoper',
            'Ja, als ze gepolijst worden',
            'Alleen als de lassen geverfd worden',
            'Nee: 303 roest sneller en last slechter',
          ],
          answer: 'Nee: 303 roest sneller en last slechter',
          why: 'Het toegevoegde zwavel waardoor 303 goed snijdt, verlaagt de corrosiebestendigheid en de lasbaarheid.',
        },
        {
          q: 'Een kostenbesparingsteam wil een as omzetten van 42CrMo4+QT naar een goedkopere equivalente soort uit een andere norm. Hoe moet de wijziging lopen?',
          options: [
            'De inkoper beslist, want de soorten zijn volgens de tabel equivalent',
            'Productie probeert het eerst op één machine en beslist dan',
            'Als ontwerpwijziging: functies checken, testen, goedkeuren',
            'Er is niets nodig zolang de hardheid maar overeenkomt',
          ],
          answer: 'Als ontwerpwijziging: functies checken, testen, goedkeuren',
          why: 'Equivalente soorten liggen dichtbij, niet gelijk; een vervanging vraagt een review door engineering, proeven op kritische eigenschappen en goedkeuring door de klant waar dat moet.',
        },
        {
          q: 'Welke stappen horen bij een materiaalwijziging bij een gereguleerde klant? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De equivalentietabel volgen zonder controle',
            'De datasheets per functie vergelijken',
            'De klant achteraf informeren',
            'Een kritische proef doen',
            'De beslissing vastleggen met een handtekening',
          ],
          answers: [
            'De datasheets per functie vergelijken',
            'Een kritische proef doen',
            'De beslissing vastleggen met een handtekening',
          ],
          why: 'Je vergelijkt de datasheets per functie, doet de kritische proef en legt de beslissing vast. De klant keurt de wijziging vooraf goed, niet achteraf.',
        },
        {
          q: 'Een ontwerper wil een stalen trekstaaf in aluminium maken om gewicht te winnen, bij gelijke stijfheid. Wat is de beste reactie?',
          kind: 'best',
          options: [
            'Dezelfde doorsnede in aluminium nemen, dan is het drie keer lichter',
            'Een dunnere doorsnede in aluminium nemen, want het is sterker',
            'De doorsnede gelijk houden en de stijfheid achteraf nakijken',
            'Weinig winst verwachten: de specifieke stijfheid is bijna gelijk',
          ],
          answer: 'Weinig winst verwachten: de specifieke stijfheid is bijna gelijk',
          close: 'De doorsnede gelijk houden en de stijfheid achteraf nakijken',
          why: 'Bij trek is E gedeeld door dichtheid bijna gelijk voor staal en aluminium. Dezelfde doorsnede in aluminium is veel minder stijf, en voor gelijke stijfheid heb je meer doorsnede nodig.',
        },
      ],
      practice: [
        {
          q: 'Koppel elk materiaal of elke eigenschap aan wat erbij hoort.',
          kind: 'match',
          pairs: [
            ['Automatenstaal 11SMnPb30', 'Snijdt snel, last slecht'],
            ['Rvs 303', 'Verspaant beter dan 304, minder corrosiebestendig'],
            ['Staal met veel koolstof', 'Lastiger te lassen'],
          ],
          why: 'Automatenstaal snijdt snel maar last slecht, rvs 303 verspaant beter dan 304 maar is minder corrosiebestendig, en meer koolstof maakt lassen lastiger.',
        },
      ],
      situation: {
        scene: 'In een kostenbesparingsworkshop bij een automotive toeleverancier stelt het team voor een as van 42CrMo4 te vervangen door C45, “want de spanningen zijn toch laag”. De besparing is € 0,80 per stuk op 200.000 stuks per jaar.',
        ask: 'Wat vraag je voordat het in het plan komt?',
        model: 'De besparing is € 160.000 per jaar, de moeite waard om te bekijken. Welke functies heeft de as: statische sterkte, vermoeiing bij de asovergang, slijtage bij de lagerzitting, en hoe reageert hij op harden? C45 hardt minder diep door dan 42CrMo4, dus een dikkere as kan van binnen zachter uitvallen. Wie heeft de vermoeiing gecontroleerd, en op welke lasten? En omdat het automotive is, moet de klant een materiaalwijziging goedkeuren, vaak met een nieuwe PPAP; hoe lang duurt dat, en eet dat de besparing op?',
        rubric: [
          'Rekent de besparing uit en neemt die serieus',
          'Vraagt naar alle functies, ook vermoeiing en hardbaarheid',
          'Brengt klantgoedkeuring in, met doorlooptijd en kosten',
        ],
      },
      sayIt: 'Leg een kostenbesparingsteam in 60 seconden uit wat je moet controleren voordat je een materiaal vervangt.',
      terms: [
        {
          term: 'Specifieke stijfheid',
          def: 'E gedeeld door dichtheid; ongeveer gelijk voor staal, aluminium en titaan.',
        },
        {
          term: 'Verspaanbaarheid',
          def: 'Hoe makkelijk een materiaal snijdt: standtijd, snelheid en spaanvorm.',
        },
        {
          term: 'Lasbaarheid',
          def: 'Hoe makkelijk een materiaal zonder scheuren last; die daalt met koolstof- en legeringsgehalte.',
        },
        {
          term: 'Materiaalvervanging',
          def: 'Het ene materiaal ruilen voor een ander in een bestaand onderdeel; behandeld als ontwerpwijziging.',
        },
        {
          term: 'Equivalente soort',
          def: 'Een soort uit een andere norm met vergelijkbare eigenschappen, zoals AISI 4140 voor 42CrMo4; dichtbij maar zelden gelijk.',
        },
        {
          term: 'PPAP',
          def: 'Production part approval process: de automotive-procedure om klantgoedkeuring te krijgen voor een nieuw of gewijzigd onderdeel.',
        },
      ],
    },
  ],
};
