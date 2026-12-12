// eng.machining (NL): Verspanen: draaien, frezen, boren, slijpen, CNC, snijwaarden, gereedschap, opspanning, kwaliteit.
export default {
  lessons: [
    {
      id: 'eng.machining.processes',
      gist: 'Draaien maakt ronde delen, frezen vlakken en sleuven, boren gaten; slijpen haalt ±0,005 mm of beter, maar is traag en alleen voor waar het moet.',
      film: 'eng.machining.processes',
      title: 'Draaien, frezen, boren, slijpen',
      pre: [
        {
          q: 'Je hebt een ronde stalen as nodig met twee kragen (plekken waar de diameter een stap omhoog of omlaag maakt) en een groef rondom. Welke machine maakt die?',
          options: ['Een freesmachine', 'Een kolomboormachine', 'Een draaibank', 'Een vlakslijpmachine'],
          answer: 'Een draaibank',
          why: 'Ronde delen komen van draaien op een draaibank: het werkstuk draait en een stilstaande beitel geeft het vorm. Een freesmachine laat juist het gereedschap draaien, een kolomboormachine maakt alleen gaten, en een vlakslijpmachine maakt vlakke kanten heel nauwkeurig.',
        },
      ],
      parts: [
        {
          id: 'turn',
          title: 'Verspanen en draaien',
          teach: [
            'Verspanen betekent een onderdeel maken door materiaal weg te snijden in kleine krulletjes, de spanen (chips), tot de vorm van de tekening overblijft. Je begint met een staaf, plaat of gietstuk dat te groot is.\n\nHet is het omgekeerde van gieten of spuitgieten, waar je materiaal in een vorm duwt. Verspanen is nauwkeurig en flexibel, maar elke gram die eraf gaat kost machinetijd en wordt schroot.',
            'Draaien, op een draaibank (lathe): het werkstuk draait en een stilstaande beitel (cutting tool), het snijgereedschap, beweegt erlangs. Zo maak je ronde vormen: assen, bussen (korte buisjes), flenzen (ronde schijven met boutgaten), schroefdraad, groeven en boringen (nauwkeurige gaten in het midden).\n\nOp de vloer hoor je een gelijkmatig gesis en zie je spanen wegvliegen. Veel moderne draaibanken hebben ook aangedreven gereedschap: kleine frezen en boren met een eigen motor, voor een vlak of een dwarsgat (een gat dwars door het werkstuk) zonder naar een andere machine te gaan.',
          ],
          why: [
            'Een snijkant kan alleen materiaal wegschillen, nooit bijmaken. Je begint dus altijd te groot, en alles wat eraf gaat kost tijd en eindigt als spaan.',
            'Draait het werkstuk om zijn eigen as en staat de beitel stil, dan haalt de beitel rondom overal evenveel weg. Daardoor komt er altijd een rond deel uit.',
          ],
          simpler: [
            'Denk aan iemand die een houten eend snijdt uit een blok. Alles wat geen eend is, valt als krullen op de grond. Bij verspanen begin je ook te groot en snijd je weg wat niet bij het onderdeel hoort.',
            'Denk aan een pottenbakker bij een draaiende schijf. De klei draait en de hand blijft er stil tegenaan staan. Daardoor wordt het werkstuk altijd rond. Een draaibank doet dit met metaal, met een stalen beitel in plaats van een hand.',
          ],
          ask: ['r3'],
        },
        {
          id: 'mill',
          title: 'Frezen',
          teach: [
            'Frezen: het gereedschap draait en het werkstuk, vastgezet op de tafel, beweegt eronder. Zo maak je vlakken, kamers (uitsparingen), sleuven en contouren (gebogen omtrekken).\n\nEen typische gefreesde sleuf is een spiebaan: een sleuf in de as waar een spie, een stalen blokje, in valt, zodat een tandwiel of poelie met de as meedraait. Een gewone freesmachine beweegt in drie richtingen, de assen: links-rechts (X), voor-achter (Y), op-neer (Z). Vijfassige machines kantelen ook het werkstuk of de gereedschapskop, voor vormen als pompwaaiers (schoepenwielen).',
          ],
          why: [
            'Een draaiende frees snijdt alleen waar hij het werkstuk raakt. De vorm hangt dus af van hoe het werkstuk eronder schuift: in een rechte lijn geeft dat een vlak of een sleuf.',
          ],
          simpler: [
            'Denk aan een grasmaaier. Het mes draait en jij duwt de maaier langs het gras. Duw je recht, dan komt er een rechte baan; duw je in een boog, dan een boog. Een freesmachine doet dat met metaal, met veel meer kracht.',
          ],
          ask: ['r1'],
        },
        {
          id: 'drill',
          title: 'Boren',
          teach: [
            'Boren: een draaiende boor maakt ronde gaten, meestal op een freesmachine. Een geboord gat wordt een paar honderdsten tot een tiende millimeter te groot.\n\nVoor een nauwkeurig gat boor je iets te klein en ga je erdoor met een ruimer: een gereedschap dat de laatste 0,1 tot 0,3 mm weghaalt. Voor schroefdraad gebruik je een tap, een snijdend schroefje. Gaten dieper dan zo’n vijf keer de diameter worden traag en riskant: spanen lopen vast en boren breken.',
          ],
          why: [
            'In een diep gat kunnen de spanen er niet uit. Ze stapelen zich op, de boor wordt heet en loopt vast. Hoe dieper het gat in verhouding tot de diameter, hoe groter dat probleem.',
          ],
          simpler: [
            'Denk aan een gootsteen met een afvoer vol haren. Het water kan niet weg en blijft staan. In een diep gat kunnen de spanen er ook niet uit: ze blijven zitten, en de boor loopt vast.',
          ],
          ask: ['r0'],
        },
        {
          id: 'grind',
          title: 'Slijpen',
          teach: [
            'Slijpen: een snel draaiende slijpschijf, van harde korrels zoals heel fijn schuurpapier, haalt piepkleine beetjes weg. Zo haal je een nauwe tolerantie, hoeveel de maat van de tekening mag afwijken, en een fijn oppervlak, ook op gehard staal (door warmtebehandeling heel hard gemaakt), waar gewoon gereedschap snel op slijt.\n\nDraaien haalt zo’n ±0,02 mm; slijpen ±0,005 mm of beter. Slijpen is traag en vraagt een eigen machine, dus je slijpt alleen waar de tekening het eist, zoals lagerzittingen: de diameters waar een kogellager op zit.',
          ],
          why: [
            'Een slijpschijf haalt met heel veel kleine korrels telkens een minuscuul beetje weg, zonder grote krachten. Daardoor werkt hij heel nauwkeurig en kan hij ook hard staal aan.',
          ],
          simpler: [
            'Denk aan een nagelvijl: met kleine halen haal je een heel dun laagje weg. Het gaat langzaam, maar je krijgt een glad en precies randje. Zo werkt slijpen op metaal, ook op staal dat hard is.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'route',
          title: 'Een as in route',
          example: {
            kind: 'worked',
            text: 'Een uitgaande as van een tandwielkast. De routing, de lijst met stappen en machines: een stalen staaf van Ø55 mm (55 mm diameter) op lengte zagen (1 minuut). Op een CNC-draaibank, een computergestuurde draaibank, naar Ø50 draaien met kragen, met 0,2 mm extra op de lagerzitting van Ø35 om later te slijpen (6 minuten). Een spiebaan van 10 mm breed frezen (3 minuten).\n\nHarden bij een externe harderij, die het staal verhit en snel afkoelt zodat het hard wordt (3 dagen). De lagerzitting slijpen naar Ø35 k6, een standaard maatklasse die 16 µm toestaat, oftewel 0,016 mm (4 minuten).\n\nBewerkingstijd: 14 minuten. Doorlooptijd, de kalendertijd van start tot klaar: zo’n 6 dagen, bijna allemaal harden, transport en wachten.',
          },
          film: true,
          ask: ['r4', 'c1'],
        },
      ],
      said: 'Wat engineers zeggen: “We draaien hem, frezen de spiebaan, sturen hem weg om te harden, en dan slijpen we de lagerzittingen. Het slijpen is vier minuten, de harderij drie dagen.”',
      recall: [
        {
          q: 'Een gat van Ø8 mm (8 mm diameter) moet 60 mm diep. Diepte gedeeld door diameter: hoeveel keer de diameter is dat?',
          number: 7.5,
          tolerance: 0.05,
          unit: '× D',
          why: '60 / 8 = 7,5: ruim voorbij de 5 × D waar boren traag en riskant wordt.',
        },
        {
          q: 'Met welk proces maak je een spiebaan, de sleuf voor een spie, in een as?',
          options: ['Frezen', 'Draaien', 'Ruimen', 'Slijpen'],
          answer: 'Frezen',
          why: 'Een spiebaan is een sleuf, gemaakt met een draaiende vingerfrees (een frees die met zijn punt en zijkant snijdt).',
        },
        {
          q: 'Een geharde lagerzitting moet binnen ±0,005 mm van de tekeningmaat blijven. Met welk proces werk je hem af?',
          options: ['Boren', 'Voordraaien (snel, grof draaien)', 'Zagen', 'Slijpen'],
          answer: 'Slijpen',
          why: 'Slijpen haalt een paar micron (duizendsten van een millimeter) en werkt op gehard staal.',
        },
        {
          q: 'Wat draait er bij draaien?',
          options: ['Het gereedschap', 'Het werkstuk', 'Allebei', 'Geen van beide, de tafel beweegt'],
          answer: 'Het werkstuk',
          why: 'Op een draaibank draait het werkstuk en beweegt de beitel erlangs. Bij frezen is het andersom.',
        },
        {
          q: 'Een asstekening vraagt maar ±0,1 mm op de hoofddiameter en heeft geen lagerzitting. Een collega wil hem voor de zekerheid laten slijpen. Wat zeg je?',
          options: ['Slijpen is nauwkeuriger, dus voor de zekerheid slijp je de hele as', 'Slijpen kan alleen op assen die eerst gehard zijn', 'Draaien haalt die tolerantie al, dus slijpen kost alleen tijd en geld', 'Slijpen gaat sneller dan draaien en bespaart dus machinetijd'],
          answer: 'Draaien haalt die tolerantie al, dus slijpen kost alleen tijd en geld',
          why: 'Draaien haalt ongeveer ±0,02 mm, ruim binnen ±0,1. Slijpen is traag en heeft een eigen machine nodig, dus je gebruikt het alleen waar de tekening het eist.',
        },
      ],
      practice: [
        {
          q: 'Koppel elk proces aan wat het vooral maakt.',
          kind: 'match',
          pairs: [
            ['Draaien', 'Ronde delen zoals assen en bussen'],
            ['Frezen', 'Vlakken, sleuven en kamers'],
            ['Boren', 'Ronde gaten'],
            ['Slijpen', 'Heel nauwe maten, ook in hard staal'],
          ],
          why: 'Het gereedschap dat draait of het werkstuk dat draait bepaalt de vorm: ronde delen van de draaibank, vlakken en sleuven van de frees, gaten van de boor, en de nauwste maten van de slijpschijf.',
        },
        {
          q: 'Een stalen bus moet een gehard, nauwkeurig lagergat krijgen. Zet de route in een verstandige volgorde.',
          kind: 'order',
          items: ['Zaag de staaf op lengte', 'Draai de bus op maat, met een beetje extra in het gat', 'Laat hem harden', 'Slijp het gat op eindmaat'],
          why: 'Slijpen kan ook op gehard staal en haalt de nauwste maat, dus het komt als laatste. Voor het harden laat je een beetje extra staan om weg te slijpen.',
        },
      ],
      situation: {
        scene: 'Je bent bij een verspaningsbedrijf. Verkoop klaagt dat een standaardas drie weken levertijd heeft, terwijl de bewerkingstijd maar 14 minuten is. De productiemanager zegt dat de machines vol zitten.',
        ask: 'Wat vraag je?',
        model: 'Kunnen we de routing doorlopen: welke stappen, welke machines, en wat gebeurt er tussendoor? Hoeveel van die drie weken is het externe harden, plus het transport en wachten eromheen? En met welke seriegrootte, het aantal stuks dat in één keer gemaakt wordt, draaien we per stap? Een serie van 200 die bij elke machine wacht, voegt dagen toe zonder dat iemand het merkt.',
        rubric: [
          'Vraagt naar de volledige routing, stap voor stap',
          'Vraagt naar uitbestede stappen en het wachten eromheen',
          'Vraagt naar seriegroottes tussen de stappen',
        ],
      },
      sayIt: 'Leg een inkoper in 60 seconden uit welk verspaningsproces welke vorm maakt, en waarom slijpen extra kost.',
      terms: [
        { term: 'Draaien', def: 'Het werkstuk draait tegen een stilstaande beitel; maakt ronde delen. Gebeurt op een draaibank.' },
        { term: 'Frezen', def: 'Een draaiend gereedschap snijdt in een werkstuk dat eronder beweegt; maakt vlakken, kamers en sleuven.' },
        { term: 'Spiebaan', def: 'Een sleuf in een as voor een spie, een stalen blokje, zodat een tandwiel of poelie meedraait.' },
        { term: 'Ruimer', def: 'Gereedschap dat een iets te klein geboord gat op een nauwkeurige maat brengt.' },
        { term: 'Slijpen', def: 'Een slijpschijf haalt piepkleine beetjes weg voor nauwe toleranties en een fijn oppervlak, ook op gehard staal.' },
        { term: 'Tolerantie', def: 'Hoeveel een maat mag afwijken van de tekening, bijvoorbeeld ±0,02 mm.' },
      ],
    },
    {
      id: 'eng.machining.cutting',
      gist: 'Snijsnelheid bepaalt het grootste deel van de warmte en slijtage, dus verhoog eerst voeding en snedediepte en pas daarna de snijsnelheid.',
      film: 'eng.machining.cutting',
      figure: 'eng.machining.lathe',
      title: 'Snijsnelheid, voeding en snedediepte',
      pre: [
        {
          q: 'Snijsnelheid is hoe snel de snijkant door het metaal gaat. Wat is een gangbare snijsnelheid bij het draaien van staal met een hardmetalen wisselplaat, een klein vervangbaar puntje van heel hard materiaal?',
          options: ['Zo’n 2 m/min', 'Zo’n 20 m/min', 'Zo’n 200 m/min', 'Zo’n 2.000 m/min'],
          answer: 'Zo’n 200 m/min',
          why: 'Hardmetaal in staal draait ruwweg 150 tot 300 meter per minuut.',
        },
      ],
      parts: [
        {
          id: 'speed',
          title: 'Snijsnelheid en toerental',
          teach: [
            'Snijsnelheid (Vc, in meter per minuut) is hoe snel de snijkant door het materiaal gaat. Gereedschap en materiaal bepalen hem.\n\nMeestal snij je met een hardmetalen wisselplaat: een klein, vervangbaar puntje van heel hard wolfraamcarbide, vastgeklemd in een houder. Hardmetaal draait 150 tot 300 m/min in staal, 100 tot 200 in rvs, 300 tot 1.000 of meer in aluminium, 40 tot 80 in titanium. Ouder gereedschap van HSS (snelstaal) gaat zo’n 30 in staal.',
            'Het toerental n, in omwentelingen per minuut, volgt uit de diameter D in mm: n = Vc × 1.000 / (π × D). Een werkstuk van Ø50 (50 mm diameter) op 200 m/min vraagt 200.000 / 157 = 1.273 omw/min.\n\nEen kleinere diameter vraagt meer toeren voor dezelfde snijsnelheid. Daarom hoor je een draaibank optoeren als de beitel naar het midden gaat: de besturing houdt Vc gelijk, tot een ingesteld maximumtoerental.',
          ],
          why: [
            'Het materiaal schuurt met die snelheid langs de snijkant. Hoe sneller, hoe meer wrijving en warmte, dus de goede snelheid hangt af van wat je snijdt en waarmee.',
            'Een werkstuk legt per omwenteling zijn omtrek af, en die is kleiner bij een kleinere diameter. Voor dezelfde snelheid langs de snijkant moet een dun werkstuk dus vaker ronddraaien.',
          ],
          simpler: [
            'Denk aan je handen tegen elkaar wrijven. Wrijf je langzaam, dan blijven ze koel; wrijf je snel, dan worden ze heet. Bij de snijkant is het net zo: sneller door het metaal betekent meer warmte.',
            'Denk aan een grote en een kleine draaimolen waarbij je even hard langs de rand wilt razen. Op de kleine draai je vaker rond, want elk rondje is korter. Zo heeft een dun werkstuk meer toeren nodig.',
          ],
          ask: ['r0'],
        },
        {
          id: 'feed',
          title: 'Voeding en snedediepte',
          teach: [
            'Voeding is hoe ver het gereedschap opschuift terwijl het snijdt. Bij draaien in mm per omwenteling (f, zeg 0,25). Bij frezen in mm per tand van de frees (fz, zeg 0,1), dus tafelvoeding in mm/min = fz × aantal tanden × toerental.\n\nSnedediepte (ap) is hoe diep het gereedschap erin gaat, in mm. Het weggehaalde metaal per minuut, in cm³, is Vc (m/min) × ap (mm) × f (mm). Alle drie verhogen dat volume even sterk, maar de snijsnelheid bepaalt ook het meeste van de warmte en de slijtage.',
          ],
          why: [
            'Het gereedschap neemt per omwenteling een stukje op en laat een spoor achter. Hoe verder het opschuift, hoe breder en dieper dat spoor, en hoe ruwer het oppervlak.',
          ],
          simpler: [
            'Denk aan een boer die een veld ploegt. De ploeg gaat diep de grond in en schuift per rondje een stuk op. Meer van allebei verzet veel grond, maar wijd uit elkaar liggende voren zijn grof.',
          ],
          ask: ['r3'],
        },
        {
          id: 'trade',
          title: 'Sneller of langer meegaan',
          teach: [
            'Tijd voor één draaisnede = lengte / (f × n). Een hogere snijsnelheid maakt de cyclustijd korter, maar sloopt de standtijd, hoe lang een snijkant meegaat. Vuistregel bij hardmetaal: 20% sneller halveert die ruwweg. Meer voeding kost minder standtijd, maar geeft een ruwer oppervlak.\n\nDus verhogen engineers eerst voeding en snedediepte, dan pas de snijsnelheid. Voorbewerken haalt het meeste metaal weg; een aparte, rustigere nabewerkingssnede geeft de eindmaat en het oppervlak.',
          ],
          why: [
            'Een snijkant slijt van warmte. Een hogere snijsnelheid maakt veel meer warmte per snede, terwijl meer voeding vooral een dikkere spaan geeft. Daarom kost snelheid veel meer standtijd dan voeding.',
          ],
          simpler: [
            'Denk aan een auto die je steeds op vol gas laat rijden. Hij is eerder thuis, maar de banden en de motor zijn veel sneller op. Zo kost een hogere snijsnelheid veel standtijd; meer voeding kost veel minder.',
          ],
          ask: ['r1', 'r2', 'c0'],
        },
        {
          id: 'floor',
          title: 'Luisteren naar de snede',
          teach: [
            'Op de vloer klinkt een goede snede als een gelijkmatig gesis. Een hoog gejank of gegil is chatter: trilling die een golvend oppervlak achterlaat. Spanen horen te breken in korte krulletjes, in de vorm van een 6 of een 9; lange slierten wikkelen zich om het werkstuk.\n\nEngineers steggelen over de waarden uit de catalogus van de gereedschapsleverancier tegenover “wat altijd werkte”. Goede vraag: wie heeft de huidige waarden bepaald, en wanneer zijn ze voor het laatst getest?',
          ],
          why: [
            'Trilling in snijkant en werkstuk komt als geluid naar buiten en laat een golfpatroon achter. Een goede snede loopt rustig, dus hoor en zie je aan geluid en spanen of het proces klopt.',
          ],
          simpler: [
            'Denk aan een fietsketting. Loopt hij goed, dan hoor je een zacht gezoem; schuurt of piept hij, dan weet je dat er iets mis is. Zo luistert een insteller naar de snede: gelijkmatig gesis is goed, gejank niet.',
          ],
          ask: ['r4', 'c1'],
        },
        {
          id: 'pass',
          title: 'Voordraaien van een as',
          example: {
            kind: 'worked',
            text: 'Voordraaien van een as Ø60 over 200 mm in C45 (een gangbaar middelhard koolstofstaal) met een hardmetalen wisselplaat, Vc 220 m/min, f 0,3 mm/omw. n = 220.000 / (π × 60) = 220.000 / 188,5 = 1.167 omw/min. Voedingssnelheid (feed rate), de afstand die de beitel per minuut aflegt: 0,3 × 1.167 = 350 mm/min. Tijd per snede = 200 / 350 = 0,57 min, 34 seconden.\n\nVerhoog de voeding bij het voordraaien naar 0,4: 467 mm/min, 26 seconden, zo’n 8,6 seconden winst per snede. Met 3 voorbewerkingssneden per stuk (voor het gemak elk met deze zelfde tijd gerekend) en 5.000 stuks per jaar is dat zo’n 36 uur machinetijd per jaar.\n\nDe nabewerkingssnede blijft op 0,15 mm/omw voor het oppervlak.',
          },
          film: true,
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Draai de snijsnelheid niet op, dan vreet je alleen maar wisselplaten. Geef meer voeding op het voordraaien en laat de nabewerking met rust.”',
      recall: [
        {
          q: 'Een beitel draait een staaf af en beweegt naar het midden, terwijl de snijsnelheid gelijk blijft. Wat doet het toerental van de spil?',
          options: ['Het blijft gelijk', 'Het gaat omlaag', 'Het gaat omhoog', 'Het is niet meer te regelen'],
          answer: 'Het gaat omhoog',
          why: 'Een kleinere diameter heeft een kortere omtrek. Voor dezelfde snelheid langs de snijkant moet de spil dus vaker ronddraaien.',
        },
        {
          q: 'Je zet de voeding hoger bij hetzelfde toerental en dezelfde snedelengte. Wat gebeurt er met de tijd van de snede?',
          options: ['Die wordt korter, want het gereedschap schuift sneller op', 'Die wordt langer, want de snede wordt dikker', 'Die blijft gelijk, want het toerental is niet veranderd', 'Die hangt van de snijsnelheid af, niet van de voeding'],
          answer: 'Die wordt korter, want het gereedschap schuift sneller op',
          why: 'De tijd van een snede is de lengte gedeeld door hoe snel het gereedschap opschuift. Meer voeding is sneller opschuiven, dus een kortere snede.',
        },
        {
          q: 'Welke snijwaarde heeft de meeste invloed op de slijtage van het gereedschap?',
          options: ['Snedediepte', 'Snijsnelheid', 'Voeding', 'Lengte van de snede'],
          answer: 'Snijsnelheid',
          why: 'De snijsnelheid bepaalt de warmte op de snijkant, en warmte bepaalt de slijtage.',
        },
        {
          q: 'Wat gebeurt er met het oppervlak als je de voeding verhoogt?',
          options: ['Het wordt gladder', 'Er verandert niets', 'Het wordt ruwer', 'Dat hangt af van de snijsnelheid, niets anders'],
          answer: 'Het wordt ruwer',
          why: 'Een grotere voeding laat bredere, diepere gereedschapssporen achter.',
        },
        {
          q: 'Een operator zegt dat de waarden altijd werkten. De leverancier geeft in de catalogus andere. Welke vraag helpt het meest?',
          options: ['Welke operator draait deze waarden al het langst op de machine?', 'Welke waarden zijn het goedkoopst voor deze snijkant?', 'Welke machine van de leverancier is het nieuwst?', 'Wie heeft de huidige waarden bepaald, en wanneer zijn ze voor het laatst getest?'],
          answer: 'Wie heeft de huidige waarden bepaald, en wanneer zijn ze voor het laatst getest?',
          why: 'Zonder te weten wie de waarden koos en wanneer ze voor het laatst zijn getest, kun je ze niet vergelijken met de catalogus. De andere vragen zeggen niets over de waarden zelf.',
        },
        {
          q: 'Waarom neemt een bedrijf na het voorbewerken vaak een aparte nabewerkingsslag?',
          options: ['Eén slag haalt de goede maat niet, omdat het gereedschap ertussen moet afkoelen', 'Voorbewerken haalt snel het meeste metaal weg; een rustiger slag geeft daarna de maat en het oppervlak', 'Een nabewerking met hogere voeding geeft een gladder oppervlak dan voorbewerken', 'De eerste slag snijdt op de goede maat en de tweede maakt de spanen weg'],
          answer: 'Voorbewerken haalt snel het meeste metaal weg; een rustiger slag geeft daarna de maat en het oppervlak',
          why: 'Voorbewerken draait hard om snel metaal weg te halen en laat een ruw oppervlak achter. Een aparte rustiger slag met lage voeding geeft daarna de eindmaat en het oppervlak, zonder die belasting op het werkstuk.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke verandering aan wat er vooral gebeurt.',
          kind: 'match',
          pairs: [
            ['Meer snijsnelheid', 'Veel minder standtijd'],
            ['Meer voeding', 'Een ruwer oppervlak'],
            ['Kleinere diameter bij dezelfde snijsnelheid', 'Een hoger toerental'],
            ['Meer snedediepte', 'Meer metaal per minuut weg'],
          ],
          why: 'Snelheid kost standtijd, voeding laat bredere sporen achter, een dun werkstuk heeft meer toeren nodig en een diepere snede neemt meer metaal per keer mee.',
        },
        {
          q: 'Je hoort en ziet het volgende bij het draaien. Welke dingen wijzen op een probleem met de snede? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een gelijkmatig gesis', 'Een hoog gejank of gegil', 'Spanen die breken in korte krulletjes', 'Lange spaanslierten die om het werkstuk wikkelen', 'Een golvend oppervlak na de snede'],
          answers: ['Een hoog gejank of gegil', 'Lange spaanslierten die om het werkstuk wikkelen', 'Een golvend oppervlak na de snede'],
          why: 'Gejank wijst op trilling, die een golvend oppervlak achterlaat, en lange slierten wijzen op spanen die niet breken. Een gelijkmatig gesis en korte krulletjes horen bij een goede snede.',
        },
      ],
      situation: {
        scene: 'Je bent bij een klant met een verspanerij. De productiemanager wil alle snijsnelheden in de werkplaats met 30% verhogen, “om meer uit de machines te halen”.',
        ask: 'Wat vraag je?',
        model: 'Welke machines zijn echt de bottleneck, de stap die de totale output beperkt? De rest versnellen levert geen enkel stuk extra op. En 30% sneller kan de standtijd meer dan halveren, dus meer gereedschapswissels en meer kans op afkeur. Kunnen we de bottleneckmachine pakken, eerst naar voeding en snedediepte kijken, en met de gereedschapsleverancier één artikel testen voordat we iets uitrollen?',
        rubric: [
          'Vraagt waar de bottleneck zit',
          'Benoemt de kosten in standtijd en afkeur van een hogere snijsnelheid',
          'Stelt een gecontroleerde test voor, te beginnen bij voeding en snedediepte',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit wat snijsnelheid, voeding en snedediepte zijn, en waarom sneller niet altijd goedkoper is.',
      terms: [
        { term: 'Snijsnelheid', def: 'Vc: snelheid van de snijkant door het materiaal, in m/min.' },
        { term: 'Toerental', def: 'Omwentelingen per minuut, uit snijsnelheid en diameter.' },
        { term: 'Voeding', def: 'Hoe ver het gereedschap opschuift per omwenteling (draaien) of per tand (frezen).' },
        { term: 'Snedediepte', def: 'ap: hoe diep het gereedschap in het materiaal snijdt, in mm.' },
        { term: 'Wisselplaat', def: 'Een klein vervangbaar snijpuntje van hardmetaal, vastgeklemd in een houder.' },
        { term: 'Standtijd', def: 'Hoe lang een snijkant meegaat voordat hij gewisseld moet worden.' },
      ],
    },
    {
      id: 'eng.machining.turnfinish',
      gist: 'Theoretische ruwheid is voeding² gedeeld door hoekradius; overhang boven zo’n 3 × D vraagt de losse kop, boven zo’n 6 × D ook een bril.',
      film: 'eng.machining.turnfinish',
      title: 'Nadraaien: ruwheid, spanen en slanke delen',
      pre: [
        {
          q: 'Je draait een as na: de laatste, fijne snede. Wat bepaalt vooral hoe ruw het oppervlak wordt?',
          options: ['De snijsnelheid', 'De voeding en de ronding van de punt van de wisselplaat', 'De snedediepte', 'De kleur van de koelvloeistof'],
          answer: 'De voeding en de ronding van de punt van de wisselplaat',
          why: 'Bij nadraaien laat de punt van de wisselplaat een fijn schroefspoor achter. De afstand tussen de sporen is de voeding; de ronding van de punt bepaalt hoe diep de groefjes zijn.',
        },
      ],
      parts: [
        {
          id: 'groove',
          title: 'Ruwheid bij nadraaien',
          teach: [
            'Bij nadraaien laat de wisselplaat een spoor achter als de groef in een grammofoonplaat: een fijne schroeflijn. De afstand tussen twee groeven is de voeding per omwenteling.\n\nDe punt van de wisselplaat is afgerond. Die ronding heet de hoekradius, meestal 0,4, 0,8 of 1,2 mm. Een grotere hoekradius maakt de groefjes ondieper, dus het oppervlak gladder. Meer voeding zet de groefjes verder uit elkaar, en maakt ze dieper.\n\nRuwheid geef je op als Ra: de gemiddelde afwijking van de middellijn van het oppervlak, in µm (duizendsten van een millimeter).',
            'De vuistregel uit de vakliteratuur: Ra ≈ f² / (32 × r) × 1.000, met de voeding f in mm/omw, de hoekradius r in mm en Ra in µm. Bij f 0,2 en r 0,8 is dat 0,04 / 25,6 × 1.000 = 1,56 µm.\n\nLet op het kwadraat: halveer je de voeding, dan wordt Ra een kwart. Dit is de theoretische waarde van een scherpe plaat in een stijve opspanning. In de praktijk meet je vaak hoger, tot zo’n twee keer, door slijtage en trilling.',
          ],
          why: [
            'De punt van de plaat trekt een schroeflijn en laat tussen de groeven toppetjes metaal staan. Liggen de groeven verder uit elkaar of is de punt scherper, dan worden die toppetjes hoger.',
            'Een boogje van een cirkel wordt veel hoger naarmate het breder wordt: de hoogte groeit met het kwadraat van de breedte. Daarom telt de voeding kwadratisch mee, en daarom helpt een grotere hoekradius.',
          ],
          simpler: [
            'Denk aan de rijen in een gebreide sjaal. Wijd uit elkaar liggende rijen voelen ruwer dan fijne rijen. Bij nadraaien zijn de groefjes de rijen: hoe verder uit elkaar, hoe ruwer het oppervlak voelt.',
            'Denk aan een knikker die je over een golfplaat rolt. Liggen de golven ver uit elkaar, dan zakt hij diep in elk dal; liggen ze dicht bij elkaar, dan rolt hij bijna recht door. Wijdere groeven geven zo veel diepere dalen.',
          ],
          ask: ['r0', 'r1', 'c0'],
        },
        {
          id: 'chips',
          title: 'Spanen die breken',
          teach: [
            'Op de bovenkant van de wisselplaat zit een vormpje, de spaanbreker, dat de spaan omkrult tot hij breekt. Elke spaanbreker werkt in een venster van voeding en snedediepte; de catalogus tekent dat als een vlakje.\n\nBij nadraaien zit je met weinig voeding en snedediepte vaak onder dat venster: lange slierten die om het werkstuk draaien en het oppervlak krassen. Wat leveranciers aanraden: een wisselplaat met een nabewerkingsspaanbreker, iets meer snedediepte of voeding, of een kleinere hoekradius.',
          ],
          why: [
            'Een spaan breekt pas als hij stevig genoeg omkrult. De spaanbreker krult hem om, maar bij een dunne nabewerkingssnede krult hij te weinig en blijft hij als sliert aan het werkstuk hangen.',
          ],
          simpler: [
            'Denk aan een puntenslijper. Een dikke krul breekt vanzelf af, maar slijp je heel dun, dan komt er een lange sliert uit die niet breekt. Bij nadraaien zijn de spanen dun, dus er ontstaan slierten.',
          ],
          ask: ['r3'],
        },
        {
          id: 'slender',
          title: 'Slanke delen',
          teach: [
            'Een as die ver uit de klauwplaat (chuck) steekt, buigt weg onder de beitel, of gaat trillen. De maat die telt is de slankheid: de uitsteeklengte, hoe ver het deel vrij uitsteekt, gedeeld door de diameter (L/D).\n\nVuistregel van machinebouwers: tot zo’n 3 × D gaat het in de klauwplaat alleen. Daarboven steunt de losse kop het vrije eind met een center. Boven zo’n 6 × D komt er een bril bij: een steun met rollen halverwege.',
          ],
          why: [
            'Een uitstekend deel buigt als een duikplank: hoe langer in verhouding tot de dikte, hoe meer het meegeeft onder de beitel. Daarom zegt de verhouding L/D, niet de lengte alleen, wanneer het deel steun nodig heeft.',
          ],
          simpler: [
            'Denk aan een liniaal die je over de rand van een tafel laat steken. Steekt er weinig uit, dan blijft hij stijf; steekt er veel uit, dan veert hij bij een tik. Een lange as buigt zo onder de beitel.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'shaft',
          title: 'Een as op Ra 1,6',
          example: {
            kind: 'faded',
            text: 'Een as van Ø40 in C45 (een gangbaar middelhard staal) moet Ra 1,6 µm halen; zo staat het op tekening. De insteller draait na met een hoekradius van 0,8 mm en een voeding van 0,25 mm/omw.\n\nTheoretisch: 0,25² / (32 × 0,8) × 1.000 = 0,0625 / 25,6 × 1.000 = 2,4 µm. Te ruw, nog voordat er slijtage bij komt. Het team wil marge en mikt theoretisch op de helft van de tekeningwaarde, 0,8 µm, omdat de praktijk tot twee keer hoger kan uitkomen.',
            ask: 'Welke voeding geeft met deze hoekradius theoretisch 0,8 µm? Reken f terug uit de formule.',
            reveal: 'f = √(Ra × 32 × r / 1.000) = √(0,8 × 32 × 0,8 / 1.000) = √0,02048 = 0,143, dus zo’n 0,14 mm/omw. Controle: 0,14² / 25,6 × 1.000 = 0,77 µm. De nabewerking duurt daardoor 0,25 / 0,14 = 1,8 keer zo lang.\n\nAlternatief: een hoekradius van 1,2 mm met een voeding van 0,18 geeft 0,0324 / 38,4 × 1.000 = 0,84 µm. Maar een grotere radius duwt harder tegen het werkstuk. Op deze stijve as kan dat; op een slanke as vraag je om chatter.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Ra 1,6 haal je niet met 0,25 voeding op een radius van 0,8. Pak de 1,2 en ga naar 0,18, die as is stijf genoeg.”',
      recall: [
        {
          q: 'Je wilt bij nadraaien een gladder oppervlak. Wat doe je met de voeding en de hoekradius?',
          options: ['Minder voeding en een grotere hoekradius', 'De voeding omhoog en de punt scherper', 'Minder voeding en een kleinere hoekradius', 'De voeding omhoog en een grote hoekradius'],
          answer: 'Minder voeding en een grotere hoekradius',
          why: 'Minder voeding zet de groefjes dichter bij elkaar en een grotere hoekradius maakt ze ondieper. Allebei geven een gladder oppervlak.',
        },
        {
          q: 'Je halveert de voeding bij het nadraaien. Wat gebeurt er met de theoretische Ra?',
          options: ['Die halveert', 'Die wordt een kwart', 'Die blijft gelijk', 'Die verdubbelt'],
          answer: 'Die wordt een kwart',
          why: 'De voeding staat in het kwadraat: (1/2)² = 1/4.',
        },
        {
          q: 'Een as van Ø20 steekt 160 mm uit de klauwplaat. Wat heeft hij volgens de vuistregel nodig?',
          options: ['Niets, dat is kort genoeg', 'De losse kop, en een bril erbij', 'Meer spankracht in de klauwplaat', 'Een hogere snijsnelheid'],
          answer: 'De losse kop, en een bril erbij',
          why: '160 / 20 = 8 × D: boven de zo’n 3 × D voor de losse kop, en boven de zo’n 6 × D waar een bril bij komt.',
        },
        {
          q: 'Bij het nadraaien wikkelen lange spaanslierten zich om het werkstuk. Wat probeer je eerst?',
          options: ['De snijsnelheid flink verlagen, zodat de spanen korter worden', 'Veel meer koelvloeistof gebruiken om de slierten weg te spoelen', 'Een nabewerkingsspaanbreker, of iets meer snedediepte of voeding', 'Een grotere hoekradius, zodat de spaan meer krult'],
          answer: 'Een nabewerkingsspaanbreker, of iets meer snedediepte of voeding',
          why: 'Lange spanen betekenen dat je onder het werkvenster van de spaanbreker zit. Een grotere hoekradius maakt het juist erger.',
        },
        {
          q: 'Een bedrijf rekent voor een nabewerking een theoretische Ra van 1,0 µm uit en meet daarna 1,8 µm op het werkstuk. Wat is de verstandigste reactie?',
          options: ['De formule klopt niet, dus niemand moet haar gebruiken', 'Normaal: de formule gaat uit van een scherpe wisselplaat en een stijve opstelling', 'Het meetapparaat moet fout zijn, want de echte Ra kan niet boven de theorie liggen', 'De voeding moet dubbel zo hoog zijn ingesteld als in het programma'],
          answer: 'Normaal: de formule gaat uit van een scherpe wisselplaat en een stijve opstelling',
          why: 'De formule geeft het beste geval: een scherpe wisselplaat in een stijve opstelling. Slijtage en trilling duwen de echte waarde omhoog, in de praktijk tot ongeveer twee keer de theorie.',
        },
      ],
      practice: [
        {
          q: 'Koppel elk begrip aan wat het is.',
          kind: 'match',
          pairs: [
            ['Voeding', 'De afstand tussen twee groeven'],
            ['Hoekradius', 'De afronding van de punt van de wisselplaat'],
            ['Ra', 'De gemiddelde ruwheid van het oppervlak'],
            ['Spaanbreker', 'Een vorm op de plaat die de spaan laat breken'],
          ],
          why: 'De voeding is de afstand tussen groeven, de hoekradius de afronding van de punt, Ra de gemiddelde ruwheid en de spaanbreker het vormpje dat de spaan omkrult.',
        },
        {
          q: 'Een as wordt steeds langer in verhouding tot zijn diameter. Zet de steun in volgorde van korte naar lange uitsteeklengte.',
          kind: 'order',
          items: ['Alleen de klauwplaat', 'De losse kop met een center erbij', 'Ook een bril halverwege'],
          why: 'Tot ongeveer drie keer de diameter gaat het in de klauwplaat alleen, daarboven steunt de losse kop het vrije eind en boven ongeveer zes keer komt er een bril bij.',
        },
      ],
      situation: {
        scene: 'Gembawalk bij een toeleverancier van hydrauliek. Op één draaibank gaat 8% van de zuigerstangen (lange, dunne assen) af op ruwheid, vooral in het midden van de stang. De operator heeft de voeding al twee keer verlaagd.',
        ask: 'Wat vraag je?',
        model: 'Hoe ver steekt de stang uit, en hoe dik is hij: steunt de losse kop hem, en staat er een bril? Zit de afkeur echt in het midden, waar hij het meest kan uitbuigen? Zie of hoor je chatter? Als het een slankheidsprobleem is, helpt lager voeden weinig en kost het wel tijd. Dan is betere ondersteuning, of een kleinere hoekradius die minder hard duwt, de eerste test.',
        rubric: [
          'Vraagt naar uitsteeklengte, diameter en ondersteuning',
          'Koppelt de plek van de afkeur aan uitbuigen of trillen van de stang',
          'Ziet dat steeds lager voeden het echte probleem niet oplost',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit waarom de ruwheid van een gedraaid deel van de voeding en de hoekradius afhangt, en waarom een lange dunne as extra steun nodig heeft.',
      terms: [
        { term: 'Hoekradius', def: 'De ronding van de punt van een wisselplaat, meestal 0,4, 0,8 of 1,2 mm; groter geeft een gladder oppervlak maar meer kracht op het werkstuk.' },
        { term: 'Spaanbreker', def: 'Een vormpje op de wisselplaat dat de spaan omkrult tot hij breekt, binnen een venster van voeding en snedediepte.' },
        { term: 'Slankheid', def: 'De uitsteeklengte gedeeld door de diameter (L/D); hoe hoger, hoe meer een deel wegbuigt en trilt.' },
        { term: 'Uitsteeklengte', def: 'Hoe ver een werkstuk of gereedschap vrij uitsteekt buiten zijn klem of houder.' },
        { term: 'Losse kop', def: 'Het tegenoverliggende deel van een draaibank dat met een center het vrije eind van een lang werkstuk steunt.' },
        { term: 'Bril', def: 'Een steun met rollen die een lange, slanke as halverwege ondersteunt tijdens het draaien.' },
      ],
    },
    {
      id: 'eng.machining.turncell',
      gist: 'Een draaifreescentrum maakt een deel compleet in één machine en wint van twee machines wanneer afkeur door een tweede opspanning, doorlooptijd of onbemande uren meetellen.',
      film: 'eng.machining.turncell',
      title: 'Draaifreescentra: alles in één opspanning',
      pre: [
        {
          q: 'Een flens wordt nu gedraaid op een draaibank, en daarna krijgt hij op een freesmachine zijn boutgaten. Wat is de grootste winst als één machine allebei doet?',
          options: ['Een lager uurtarief, omdat één machine eenvoudiger is', 'Eén opspanning: minder wachten, en de gaten zitten recht ten opzichte van het draaiwerk', 'Voor de tweede bewerking is geen CNC-programma nodig', 'Het gereedschap gaat langer mee als het in één machine blijft'],
          answer: 'Eén opspanning: minder wachten, en de gaten zitten recht ten opzichte van het draaiwerk',
          why: 'Elke keer dat een werkstuk opnieuw wordt vastgezet, kost dat tijd en schuift het een beetje. In één opspanning blijft alles op dezelfde referentie.',
        },
      ],
      parts: [
        {
          id: 'cell',
          title: 'Een draaibank die ook freest',
          teach: [
            'Een draaifreescentrum is een CNC-draaibank die ook kan frezen en boren. Het werkstuk draait in de hoofdspil zoals altijd, maar de revolver (turret), de draaiende schijf met gereedschappen, heeft ook aangedreven gereedschap: frezen en boren met een eigen motortje.\n\nZo maakt één machine een as met een vlak, een spiebaan en dwarsgaten, of een flens met een boutgatenpatroon. Dat heet compleetbewerking: van staaf tot klaar onderdeel in één machine.',
          ],
          why: [
            'Een gereedschap met een eigen motor kan ook draaien als de hoofdspil stilstaat. Daardoor kan een draaibank frezen en boren, zodat het werkstuk niet naar een tweede machine hoeft.',
          ],
          simpler: [
            'Denk aan een zakmes met een mes, een schroevendraaier en een tangetje. Je hoeft voor elk klusje niet naar de gereedschapskist. Een draaifreescentrum is zo’n zakmes: draaien, frezen en boren in dezelfde machine.',
          ],
          ask: ['r0'],
        },
        {
          id: 'axes',
          title: 'C-as, Y-as en tegenspil',
          teach: [
            'Twee extra assen maken dat mogelijk. De C-as zet de hoofdspil op een gestuurde hoek stil, of laat hem langzaam meedraaien: zo boor je zes gaten op precies 60° van elkaar. De Y-as beweegt het gereedschap boven of onder het hart, zodat je een vlak of spiebaan recht kunt frezen.\n\nVeel machines hebben ook een tweede spil, de tegenspil (sub-spindle). Die neemt het werkstuk over, zodat de achterkant ook af komt zonder dat iemand het omdraait.',
          ],
          why: [
            'Een gestuurde hoek van de spil en een zijwaartse beweging van het gereedschap geven je plekken rondom het werkstuk. Zonder die twee kan het gereedschap alleen langs het hart bewegen.',
          ],
          simpler: [
            'Denk aan een draaiplateau midden op tafel. Je zet het stil bij het schaaltje waar je bij wilt, en pakt er wat van. De C-as zet het werkstuk op dezelfde manier stil op een hoek, zodat het gereedschap er rondom bij kan.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'night',
          title: 'Onbemand draaien',
          teach: [
            'Onbemand draaien. Een staafaanvoer duwt een staaf van zo’n 3 meter steeds een stukje verder de spil in. De machine maakt een stuk, steekt het af (snijdt het los) en begint aan het volgende. Zo draait hij na de laatste ploeg door, de nacht in.\n\nDat lukt alleen als drie dingen kloppen: de spanen breken kort, zodat er niets vastloopt; de standtijd wordt bewaakt, met zustergereedschap (identieke reservegereedschappen) klaar; en de maat blijft stabiel, of de machine meet hem zelf.',
          ],
          why: [
            'Een machine kan alleen onbemand draaien als niemand hoeft in te grijpen. Daarom moeten materiaalaanvoer, spaanafvoer en gereedschapsslijtage alle drie vanzelf geregeld zijn.',
          ],
          simpler: [
            'Denk aan een broodbakmachine die je ’s avonds vult en ’s nachts laat draaien. Deeg, tijd en warmte moeten vooraf kloppen, anders staat er ’s ochtends een mislukt brood. Onbemand draaien vraagt dat alles vooraf is geregeld.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'wins',
          title: 'Wanneer wint de complete machine',
          teach: [
            'Wanneer wint één complete machine van twee eenvoudige? Het uurtarief (kosten per machine-uur) van een draaifreescentrum ligt flink hoger, en programmeren en omstellen zijn ingewikkelder. Hij wint als de tweede opspanning afkeur geeft op de positie tussen draai- en freeswerk, als de doorlooptijd telt, of als onbemande uren de kosten per uur omlaag halen.\n\nGoede vragen: hoeveel uur per week draait hij onbemand? Wat kost de tweede opspanning nu aan wachten en afkeur? Hoeveel capaciteit gaat op aan omstellen?',
          ],
          why: [
            'Een complete machine kost per uur meer. Daar staat tegenover dat elke overdracht tussen twee machines wachttijd, omstellen en een nieuwe opspanning kost, en dat staat niet in het uurtarief.',
          ],
          simpler: [
            'Denk aan een verhuizing waarbij je kiest tussen meerdere ritten met kleine busjes of de grote verhuiswagen. De wagen is zelf duurder, maar je bespaart het heen-en-weer, het wachten en de kans dat er iets zoekraakt.',
          ],
          ask: ['r3'],
        },
        {
          id: 'flange',
          title: 'Een flens: een of twee machines',
          example: {
            kind: 'faded',
            text: 'Een flens van Ø80 gaat nu over twee machines: 4,0 minuten op een CNC-draaibank à €70 per uur, en 3,0 minuten op een CNC-freesmachine à €80 per uur (aangenomen uurtarieven). Dat is 4,0 / 60 × 70 + 3,0 / 60 × 80 = €4,67 + €4,00 = €8,67 machinekosten per stuk.\n\nEen draaifreescentrum maakt hem compleet in 6,0 minuten. Neem aan dat het bemande uurtarief €120 is. Dan kost hij 6,0 / 60 × 120 = €12,00 per stuk: duurder.',
            ask: 'Bij welk uurtarief kost het draaifreescentrum per stuk evenveel als de twee machines samen? En wat zegt dat over onbemande uren?',
            reveal: '€8,67 per stuk gedeeld door 6,0 minuten, maal 60: €86,70 per uur. Bemand, à €120, verliest hij op machinekosten.\n\nHij wint als een flink deel van de uren onbemand is, zonder operator in het tarief, of als de tweede opspanning nu echt geld kost: afkeur op de positie van de gaten, een extra omstelling per order, en dagen wachten tussen de machines. Reken die mee voordat je de investering goedkeurt of afwijst.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Op uurtarief verliest hij altijd. Je koopt hem voor de nachten met de staafaanvoer, en omdat de gaten dan eindelijk goed zitten ten opzichte van de draaimaat.”',
      recall: [
        {
          q: 'Waarin verschilt een draaifreescentrum van een gewone CNC-draaibank bij het bewerken van een werkstuk?',
          options: ['Het werkstuk staat stil en het gereedschap draait eromheen', 'De hoofdspil draait veel sneller dan bij een gewone draaibank', 'De revolver heeft aangedreven gereedschap: frezen en boren met een motor', 'Hij heeft een tweede revolver die sneller werkt dan een gewone draaibank'],
          answer: 'De revolver heeft aangedreven gereedschap: frezen en boren met een motor',
          why: 'De revolver draagt gereedschap met een eigen motor. Daardoor kan de machine frezen en boren terwijl het werkstuk in de spil blijft zitten.',
        },
        {
          q: 'Wat doet de C-as op een draaifreescentrum?',
          options: ['Hij beweegt het gereedschap zijwaarts boven het hart', 'Hij zet de spil stil op een vaste hoek voor aangedreven gereedschap', 'Hij duwt de staaf naar voren de spil in', 'Hij klemt het werkstuk vast in de spil'],
          answer: 'Hij zet de spil stil op een vaste hoek voor aangedreven gereedschap',
          why: 'Zonder C-as draait de spil alleen vrij rond. Met C-as kun je hem op een hoek zetten en gaten of vlakken op vaste plekken rondom maken.',
        },
        {
          q: 'Wat is nodig om een draaibank ’s nachts onbemand te laten draaien?',
          options: ['Een sneller programma', 'Een hogere snijsnelheid', 'Een extra operator in de nachtploeg', 'Een staafaanvoer, korte spanen en bewaakte standtijd'],
          answer: 'Een staafaanvoer, korte spanen en bewaakte standtijd',
          why: 'De staafaanvoer levert het materiaal; korte spanen voorkomen vastlopen; bewaakte standtijd met zustergereedschap voorkomt een kapotte snijkant midden in de nacht.',
        },
        {
          q: 'Een draaifreescentrum kost per uur veel meer dan een gewone draaibank. Welke vraag helpt het meest om te beslissen?',
          options: ['Wat kost de tweede opspanning nu aan wachten en afkeur?', 'Welke machine heeft de mooiste besturing?', 'Hoeveel gereedschappen passen er in de revolver?', 'Wat kost de goedkoopste machine van de leverancier?'],
          answer: 'Wat kost de tweede opspanning nu aan wachten en afkeur?',
          why: 'Het hogere uurtarief is pas fout of goed te beoordelen naast wat de tweede opspanning nu kost aan wachten en afkeur. De andere vragen gaan niet over de kosten van de overdracht.',
        },
        {
          q: 'Een werkstuk moet ook aan de achterkant bewerkt worden, zonder dat iemand het met de hand omdraait. Wat heeft de machine nodig?',
          options: ['Een C-as, want die draait het werkstuk om', 'Een grotere revolver met meer aangedreven gereedschap', 'Een tegenspil die het werkstuk overneemt', 'Een staafaanvoer die de staaf verder duwt'],
          answer: 'Een tegenspil die het werkstuk overneemt',
          why: 'Een tegenspil neemt het werkstuk over van de hoofdspil, zodat de achterkant bewerkt wordt zonder dat iemand het omdraait. Een C-as zet de spil alleen stil op een hoek.',
        },
      ],
      practice: [
        {
          q: 'Koppel elk onderdeel aan wat het doet.',
          kind: 'match',
          pairs: [
            ['C-as', 'Zet de hoofdspil stil op een gestuurde hoek'],
            ['Y-as', 'Beweegt het gereedschap boven of onder het hart'],
            ['Tegenspil', 'Neemt het werkstuk over voor de achterkant'],
            ['Aangedreven gereedschap', 'Frezen en boren met een eigen motor in de revolver'],
          ],
          why: 'De C-as stuurt de hoek van de spil, de Y-as beweegt zijwaarts, de tegenspil neemt het werkstuk over en aangedreven gereedschap maakt frezen en boren mogelijk in de draaibank.',
        },
        {
          q: 'Zet de stappen van onbemand draaien met een staafaanvoer in volgorde.',
          kind: 'order',
          items: ['De staafaanvoer duwt de staaf een stukje verder de spil in', 'De machine draait een stuk', 'Hij steekt het stuk af', 'Hij begint aan het volgende stuk'],
          why: 'De aanvoer schuift de staaf op, de machine maakt het stuk, steekt het af en begint opnieuw. Zo loopt het door zonder dat iemand erbij is.',
        },
      ],
      situation: {
        scene: 'Directieoverleg bij een familiebedrijf in de Achterhoek. De werkplaatschef wil een draaifreescentrum kopen om twee oude machines te vervangen. De financieel directeur ziet alleen een veel hoger uurtarief.',
        ask: 'Welke vragen stel je om het gesprek op de goede getallen te krijgen?',
        model: 'Welke onderdelen gaan erop, en hoeveel daarvan lopen nu over twee machines? Wat kost die tweede opspanning ons nu: wachttijd, een extra omstelling per order, afkeur op de positie tussen draai- en freeswerk? Hoeveel uur per week kan hij met een staafaanvoer onbemand draaien, en is ons programmeren daar klaar voor? Dan vergelijken we kosten per stuk, niet het uurtarief.',
        rubric: [
          'Vraagt welke onderdelen nu twee opspanningen hebben',
          'Brengt de kosten van de tweede opspanning in beeld: wachten, omstellen, afkeur',
          'Vraagt naar onbemande uren en vergelijkt kosten per stuk in plaats van uurtarief',
        ],
      },
      sayIt: 'Leg een financieel directeur in 60 seconden uit wanneer één dure draaifreesmachine goedkoper is dan twee eenvoudige machines.',
      terms: [
        { term: 'Draaifreescentrum', def: 'Een CNC-draaibank met aangedreven gereedschap en extra assen, die een onderdeel ook kan frezen en boren.' },
        { term: 'Aangedreven gereedschap', def: 'Frezen en boren met een eigen motor in de revolver van een draaibank.' },
        { term: 'C-as', def: 'De gestuurde draaiing van de hoofdspil, zodat je op een vaste hoek kunt boren of frezen.' },
        { term: 'Y-as', def: 'Op een draaifreescentrum: beweging van het gereedschap boven of onder het hart van het werkstuk.' },
        { term: 'Staafaanvoer', def: 'Een apparaat dat steeds een stuk staaf de spil in duwt, zodat een draaibank zonder operator doordraait.' },
        { term: 'Compleetbewerking', def: 'Een onderdeel helemaal klaar maken in één machine, zonder het naar een tweede machine te brengen.' },
      ],
    },
    {
      id: 'eng.machining.mill',
      gist: 'Een bewerkingscentrum wisselt zelf gereedschap, en een ronde frees laat een binnenhoek achter met minstens de straal van de frees.',
      film: 'eng.machining.mill',
      figure: 'eng.machining.mill',
      title: 'Frezen: het bewerkingscentrum',
      pre: [
        {
          q: 'Wat maakt een bewerkingscentrum anders dan een gewone freesmachine?',
          options: ['Hij is kleiner en goedkoper, gemaakt voor licht werk', 'Hij is CNC-gestuurd en wisselt zelf gereedschap uit een magazijn', 'Het werkstuk draait terwijl het gereedschap blijft staan', 'Hij heeft geen spil, want de tafel doet het snijden'],
          answer: 'Hij is CNC-gestuurd en wisselt zelf gereedschap uit een magazijn',
          why: 'Een bewerkingscentrum is een CNC-freesmachine met een automatische gereedschapswisselaar. Daardoor kan één programma vlakken, kamers frezen, boren en tappen zonder dat iemand ingrijpt.',
        },
      ],
      parts: [
        {
          id: 'centre',
          title: 'Het bewerkingscentrum',
          teach: [
            'De meeste gefreesde delen komen van een bewerkingscentrum: een CNC-freesmachine die zelf zijn gereedschap wisselt. Achter een deur met een raam zit de tafel, met het werkstuk erop vast in een bankschroef of mal. Boven de tafel zit de spil, die het gereedschap laat draaien.\n\nOpzij zit het magazijn met tientallen gereedschappen in houders. Het programma roept een gereedschap op, de gereedschapswisselaar (tool changer) zet het in een paar seconden in de spil, en de volgende bewerking begint.',
            'Drie assen. Bij een verticaal bewerkingscentrum, de meest voorkomende soort, staat de spil rechtop. X is links-rechts, Y voor-achter en Z op-neer; meestal beweegt de tafel in X en Y en de spil in Z.\n\nBij een horizontaal bewerkingscentrum ligt de spil plat en draait de tafel, zodat je vier kanten van een blok bereikt. Die zie je bij series en zwaar werk, vaak met twee pallets: de operator spant het ene werkstuk op terwijl het andere bewerkt wordt.',
          ],
          why: [
            'Een gereedschapswissel kost stilstand, tenzij de machine hem zelf doet. Met een magazijn en een wisselaar volgt de ene bewerking meteen op de andere, zonder dat iemand iets hoeft om te bouwen.',
            'Drie richtingen leggen elke plek in de ruimte vast. De spil kan zo overal bij, maar alleen van één kant; bij een horizontaal centrum draait de tafel mee, en dat geeft meer kanten.',
          ],
          simpler: [
            'Denk aan een jukebox. Hij pakt zelf het plaatje dat je kiest uit de stapel, zet het op de speler, en de muziek begint. Zo pakt een bewerkingscentrum zelf een gereedschap uit het magazijn en zet het in de spil.',
            'Denk aan een grijpmachine op de kermis. De klauw gaat links-rechts, voor-achter en op-neer, en zo kan hij overal in de kist bij. Een freesmachine beweegt op dezelfde manier.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'cutters',
          title: 'Vlakfrees en vingerfrees',
          teach: [
            'Twee soorten frezen. Een vlakfrees is een brede schijf met wisselplaten rondom: hij maakt de bovenkant van een blok in een paar banen vlak. Een vingerfrees is een smalle staaf met snijkanten op de zijkant en de punt: hij maakt sleuven, zijkanten en kamers.\n\nVingerfrezen zijn vaak van massief hardmetaal en hebben een paar snijkanten, die je tanden noemt. Hoe meer tanden, hoe sneller hij kan voeden, maar hoe minder ruimte er is voor de spanen.',
          ],
          why: [
            'Een brede schijf met platen rondom neemt in elke baan een groot vlak mee, terwijl een smalle staaf met snijkanten aan de zijkant en de punt dieper en nauwer snijdt. De vorm bepaalt dus wat je maakt.',
          ],
          simpler: [
            'Denk aan een dunschiller en een puntig mes. Met de brede dunschiller haal je een vlak laagje van een groot oppervlak; met de punt van het puntige mes steek je kleine groefjes uit.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'shapes',
          title: 'Kamers, contouren en hoeken',
          teach: [
            'Wat je freest. Een kamer is een uitsparing met een bodem, zoals een bakje in het werkstuk. Een contour is de omtrek: de vingerfrees loopt met zijn zijkant langs de buitenkant of binnenkant van de vorm.\n\nEen ronde frees maakt nooit een scherpe binnenhoek: de hoek wordt minstens zo rond als de straal van de frees. Een frees van Ø10 laat een binnenhoek met een radius van 5 mm achter. Wil de tekening het scherper, dan wordt het een kleinere, tragere frees, of vonkeroderen (EDM).',
          ],
          why: [
            'De frees heeft zelf een ronde doorsnede. Een ronde vorm past nooit helemaal in een scherpe hoek, dus de hoek wordt minstens zo rond als de frees.',
          ],
          simpler: [
            'Denk aan een ronde lepel waarmee je een vierkante bak leegschept. Hoe scherp je ook probeert, in de hoek blijft een rondje achter. De frees is rond, dus de binnenhoek wordt ook rond.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'lid',
          title: 'Een deksel voor een pomphuis',
          example: {
            kind: 'worked',
            text: 'Een deksel voor een pomphuis uit een aluminium blok van 100 × 80 × 25 mm, op een verticaal bewerkingscentrum. Het programma, met de tijden die de CAM-software (het programma dat de route van het gereedschap plant) voorspelt:\n\nT1, vlakfrees: de bovenkant vlak, 1 minuut. T2, vingerfrees Ø10: een kamer van 60 × 40 mm en 8 mm diep voorfrezen, 3 minuten. T3, vingerfrees Ø8: de kamer en de buitencontour nafrezen, 2 minuten. T4 en T5: vier gaten aanboren (een kort startkuiltje maken) en boren, 1 minuut.\n\nSamen 7 minuten, plus 1 minuut laden en lossen: 8 minuten per stuk. De binnenhoeken van de kamer krijgen een radius van 4 mm, de straal van de Ø8-frees.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Een scherpe binnenhoek gaat niet met een frees van tien. Vraag de klant of er een radius van vijf mag; anders wordt het een klein freesje en een veel langere cyclus.”',
      recall: [
        {
          q: 'Een kamer wordt gefreesd met een vingerfrees van Ø10. Wat is de kleinste radius die de binnenhoeken kunnen krijgen, in mm?',
          number: 5,
          tolerance: 0.1,
          unit: 'mm',
          why: 'De hoek wordt zo rond als de straal van de frees: 10 / 2 = 5 mm.',
        },
        {
          q: 'Welk gereedschap gebruik je om de grote bovenkant van een blok in een paar banen vlak te maken?',
          options: ['Een ruimer', 'Een vlakfrees', 'Een tap', 'Een draaibeitel'],
          answer: 'Een vlakfrees',
          why: 'Een vlakfrees is een brede schijf met wisselplaten rondom, gemaakt om vlakken te frezen.',
        },
        {
          q: 'Wat doet de Z-as op een verticaal bewerkingscentrum?',
          options: ['Tafel links-rechts', 'Tafel voor-achter', 'Spil op en neer', 'Draait het werkstuk rond'],
          answer: 'Spil op en neer',
          why: 'X en Y bewegen meestal de tafel; Z beweegt de spil, en dus het gereedschap, op en neer.',
        },
        {
          q: 'Wat is een kamer bij frezen?',
          options: ['De ruimte achter de machinedeur', 'Een gat dwars door het werkstuk', 'De buitenomtrek van het werkstuk', 'Een uitsparing met een bodem, gefreesd in het werkstuk'],
          answer: 'Een uitsparing met een bodem, gefreesd in het werkstuk',
          why: 'Een kamer is een bakje in het werkstuk; de buitenomtrek heet de contour.',
        },
        {
          q: 'Een klant eist in een gefreesde kamer een scherpe binnenhoek. De kleinste frees die past heeft nog steeds een straal. Wat is de verstandigste reactie?',
          options: ['Zeggen dat het met een grotere frees kan, als je maar langzamer freest', 'Een vlakfrees gebruiken, want die snijdt scherpe hoeken', 'Vragen of een kleine radius mag; een scherpe hoek vraagt vonkeroderen', 'De hoek op de tekening negeren en gewoon de kamer frezen'],
          answer: 'Vragen of een kleine radius mag; een scherpe hoek vraagt vonkeroderen',
          why: 'Een ronde frees laat altijd een radius achter. Wil de klant het scherper, dan kost dat een kleinere, tragere frees of vonkeroderen; vraag dus eerst of een radius mag.',
        },
      ],
      practice: [
        {
          q: 'Koppel elk gereedschap of elke as aan zijn taak.',
          kind: 'match',
          pairs: [
            ['Vlakfrees', 'De bovenkant van een blok in een paar banen vlak maken'],
            ['Vingerfrees', 'Sleuven, zijkanten en kamers maken'],
            ['Z-as', 'De spil op en neer bewegen'],
            ['Gereedschapswisselaar', 'Een gereedschap uit het magazijn in de spil zetten'],
          ],
          why: 'De vlakfrees maakt grote vlakken, de vingerfrees sleuven en kamers, de Z-as beweegt de spil op en neer en de wisselaar zet het gereedschap in de spil.',
        },
        {
          q: 'Zet de stappen van een gereedschapswissel in volgorde.',
          kind: 'order',
          items: ['Het programma roept een gereedschap op', 'De wisselaar pakt het gereedschap uit het magazijn', 'Hij zet het gereedschap in de spil', 'De volgende bewerking begint'],
          why: 'Het programma vraagt het gereedschap, de wisselaar pakt het en zet het in de spil, en dan begint de volgende bewerking, in een paar seconden.',
        },
      ],
      situation: {
        scene: 'Je loopt met een productiemanager door de freesafdeling. Hij wijst naar een bewerkingscentrum met de deur open: “Die staat de helft van de tijd stil, terwijl er werk genoeg ligt.” Een operator is aan het omspannen en zoekt een gereedschapshouder.',
        ask: 'Wat vraag je?',
        model: 'Waar gaat de stilstand heen: omspannen, gereedschap zoeken en inmeten, wachten op een programma of op de eerste-stukcontrole? Hoeveel opspanningen heeft een gemiddeld werkstuk? En staat het gereedschap voor de volgende order al klaar voordat deze klaar is? Laten we één dienst bijhouden wat er gebeurt als de spil niet draait.',
        rubric: [
          'Vraagt waar de stilstand concreet heen gaat',
          'Vraagt naar opspanningen en het klaarzetten van gereedschap',
          'Stelt voor één dienst te meten in plaats van te gissen',
        ],
      },
      sayIt: 'Leg een nieuwe planner in 60 seconden uit wat een bewerkingscentrum is en hoe een freesprogramma een blok in een deksel verandert.',
      terms: [
        { term: 'Bewerkingscentrum', def: 'Een CNC-freesmachine die zelf zijn gereedschap wisselt uit een magazijn.' },
        { term: 'Vlakfrees', def: 'Een brede frees met wisselplaten rondom, om grote vlakken te frezen.' },
        { term: 'Vingerfrees', def: 'Een smalle frees die met zijkant en punt snijdt; voor sleuven, zijkanten en kamers.' },
        { term: 'Kamer', def: 'Een uitsparing met een bodem, gefreesd in het werkstuk.' },
        { term: 'Contour', def: 'De omtrek van een vorm, die de frees met zijn zijkant volgt.' },
      ],
    },
    {
      id: 'eng.machining.millfeeds',
      gist: 'Reken bij frezen in snijsnelheid en voeding per tand, niet in S en F: toerental omhoog met F gelijk laat de frees schrapen.',
      film: 'eng.machining.millfeeds',
      figure: 'eng.machining.mill',
      title: 'Snijwaarden bij frezen',
      pre: [
        {
          q: 'Een frees met 4 tanden draait 1.000 omw/min. Hoe vaak per minuut neemt een snijkant een hapje uit het materiaal?',
          options: ['250 keer', '1.000 keer', '4.000 keer', '40.000 keer'],
          answer: '4.000 keer',
          why: 'Bij elke omwenteling snijdt elke tand één keer: 4 × 1.000 = 4.000 hapjes per minuut.',
        },
      ],
      parts: [
        {
          id: 'speed',
          title: 'Toerental en voeding per tand',
          teach: [
            'Bij frezen draait het gereedschap, dus het toerental volgt uit de diameter van de frees: n = Vc × 1.000 / (π × D), dezelfde formule als bij draaien.\n\nNeem een vingerfrees van Ø12 in staal en een snijsnelheid van 150 m/min, een gangbare startwaarde voor hardmetaal in staal. Dan is n = 150.000 / (π × 12) = 150.000 / 37,7 = 3.980 omw/min. De echte snijsnelheid komt uit de catalogus van de gereedschapsleverancier, per materiaal en per frees.',
            'Voeding per tand (fz) is hoeveel elke snijkant per omwenteling opschuift: de dikte van het hapje dat hij neemt. Meestal een paar honderdsten tot een tiende millimeter.\n\nDe tafelvoeding (vf) is de snelheid waarmee frees en werkstuk langs elkaar bewegen, in mm/min: vf = fz × aantal tanden (z) × toerental (n). Met fz 0,05 mm, 3 tanden en 3.980 omw/min: 0,05 × 3 × 3.980 = 597 mm/min. Dat getal staat als F in het programma.',
          ],
          why: [
            'De snijsnelheid hangt af van de omtrek die langs de snijkant gaat. Een grotere frees heeft een grotere omtrek, dus hij draait trager om dezelfde snelheid langs de snijkant te houden.',
            'Elke tand neemt per omwenteling een hapje. De snelheid waarmee tafel en werkstuk langs elkaar gaan volgt dus uit de dikte van dat hapje, het aantal tanden en hoe vaak de frees ronddraait.',
          ],
          simpler: [
            'Denk aan een meetwiel waarmee je afstanden op de grond meet. Een klein wiel moet vaker rond om dezelfde afstand te halen dan een groot. Zo draait een kleine frees sneller dan een grote.',
            'Denk aan een kaasrasp met veel gaatjes. Elk gaatje neemt bij elke haal een klein stukje kaas mee. Haal je sneller en zijn er meer gaatjes, dan komt er veel meer kaas af.',
          ],
          ask: ['r0'],
        },
        {
          id: 'engage',
          title: 'Snedediepte, snedebreedte en volume',
          teach: [
            'Hoeveel de frees aanpakt, zit in twee maten. De snedediepte (ap) is hoe diep hij in de lengterichting van de frees snijdt. De snedebreedte (ae) is hoe ver hij opzij in het materiaal zit.\n\nHet verspaningsvolume, de hoeveelheid metaal per minuut, is Q = ap × ae × vf / 1.000, in cm³/min. Met ap 10 mm, ae 3 mm en vf 597 mm/min: 10 × 3 × 597 / 1.000 = 17,9 cm³/min. Met dat getal vergelijk je twee aanpakken eerlijk.',
          ],
          why: [
            'Wat de frees per minuut weghaalt, is het volume van de sleuf die hij trekt: breedte, diepte en de afstand die hij aflegt. Daarom bepalen die drie samen het verspaningsvolume.',
          ],
          simpler: [
            'Denk aan een sloot graven. Hoeveel aarde je in dezelfde tijd verzet, hangt af van hoe breed en hoe diep de sloot is en hoe snel je vooruitloopt. Die maten samen bepalen wat er weggaat.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'floor',
          title: 'Waar het op de vloer misgaat',
          teach: [
            'Waar het op de vloer misgaat. Wie het toerental verhoogt en de F in het programma laat staan, verlaagt de voeding per tand. De snijkant schraapt dan in plaats van te snijden: warmte, slijtage, soms chatter. Andersom kan een te grote voeding per tand de snijkant breken.\n\nDaarom denken engineers in fz en Vc, niet in F en S. Goede vraag als iemand zegt dat een frees “niet lang meegaat”: welke fz geeft de catalogus, en welke draaien jullie echt?',
          ],
          why: [
            'De snijkant snijdt pas goed als elke tand een hapje van de juiste dikte neemt. Draait de frees sneller bij gelijke tafelvoeding, dan wordt het hapje dunner, en een te dunne spaan schraapt in plaats van te snijden.',
          ],
          simpler: [
            'Denk aan een verfkrabber. Met genoeg druk komt er een net strookje verf af, maar met te weinig druk schuurt hij alleen over de verf, en wordt hij warm en bot. Een te dunne spaan doet hetzelfde.',
          ],
          ask: ['r2', 'r3', 'c1'],
        },
        {
          id: 'pocket',
          title: 'Een kamer voorfrezen',
          example: {
            kind: 'worked',
            text: 'Een kamer van 60 × 40 mm en 10 mm diep voorfrezen in staal, met een vingerfrees Ø12 met 3 tanden. Aannames uit de catalogus: Vc 150 m/min, fz 0,05 mm.\n\nToerental: 150.000 / (π × 12) = 150.000 / 37,7 = 3.980 omw/min. Tafelvoeding: 0,05 × 3 × 3.980 = 597 mm/min. Met ap 10 mm (de volle diepte) en ae 3 mm (een kwart van de frees): Q = 10 × 3 × 597 / 1.000 = 17,9 cm³/min.\n\nDe kamer is 60 × 40 × 10 = 24.000 mm³ = 24 cm³. Dus minstens 24 / 17,9 = 1,3 minuut verspanen, plus in- en uitlopen.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Je hebt S opgehoogd maar F laten staan, dus hij schraapt. Reken het terug naar voeding per tand, dan zie je dat hij op de helft van de catalogus zit.”',
      recall: [
        {
          q: 'Welke dingen bepalen bij frezen de tafelvoeding?',
          options: ['De diameter van de frees en de snedediepte', 'De snedediepte, de snedebreedte en de koelvloeistofstroom', 'Het materiaal, de coating en de lengte van de frees', 'De voeding per tand, het aantal tanden en het toerental'],
          answer: 'De voeding per tand, het aantal tanden en het toerental',
          why: 'Elke tand neemt een hapje per omwenteling. De tafelvoeding volgt uit de dikte van dat hapje, het aantal tanden en hoe vaak de frees ronddraait.',
        },
        {
          q: 'Waarmee bepaal je hoeveel metaal een frees per minuut weghaalt?',
          options: ['Met het toerental en het aantal tanden van de frees', 'Met de snedediepte, de snedebreedte en de tafelvoeding samen', 'Met de diameter en de lengte van de frees', 'Met het aantal gereedschappen in het magazijn'],
          answer: 'Met de snedediepte, de snedebreedte en de tafelvoeding samen',
          why: 'Het volume per minuut is het volume van de sleuf: hoe diep, hoe breed en hoe ver de frees per minuut vooruitkomt. Die drie samen bepalen het verspaningsvolume.',
        },
        {
          q: 'Een operator verdubbelt het toerental van een frees, maar laat de tafelvoeding F gelijk. Wat gebeurt er met de voeding per tand?',
          options: ['Die verdubbelt, dus de spaan wordt dikker', 'Die blijft gelijk, want de tafelvoeding blijft gelijk', 'Die halveert, dus de snijkant gaat schrapen', 'Die zakt naar een kwart van wat hij was'],
          answer: 'Die halveert, dus de snijkant gaat schrapen',
          why: 'fz = vf / (z × n). Twee keer zoveel toeren bij dezelfde vf geeft de helft van de voeding per tand.',
        },
        {
          q: 'Waarom rekenen engineers met voeding per tand, en niet alleen met de F in het programma?',
          options: ['Omdat fz de spaandikte per snijkant is, en die bepaalt of hij goed snijdt', 'Omdat de F in het programma op welke machine ook hetzelfde is', 'Omdat fz een vast getal is voor welke frees en welk materiaal ook', 'Omdat een tafelvoeding in mm/min de cyclustijd niet beïnvloedt'],
          answer: 'Omdat fz de spaandikte per snijkant is, en die bepaalt of hij goed snijdt',
          why: 'De F hangt af van toerental en aantal tanden; de fz is wat de snijkant echt voelt, en wat de leverancier opgeeft.',
        },
        {
          q: 'Een programmeur verdubbelt de tafelvoeding om tijd te winnen en laat het toerental staan. Wat gebeurt er met de voeding per tand?',
          options: ['Die halveert, dus de frees gaat schrapen', 'Die blijft gelijk, want het toerental is niet veranderd', 'Die verdubbelt, en een te dikke spaan kan de snijkant breken', 'Dat hangt af van de diameter van de frees'],
          answer: 'Die verdubbelt, en een te dikke spaan kan de snijkant breken',
          why: 'De voeding per tand is de tafelvoeding gedeeld door het aantal tanden maal het toerental. Dubbele tafelvoeding bij gelijk toerental is dubbele voeding per tand, en dat kan te veel zijn voor de snijkant.',
        },
      ],
      practice: [
        {
          q: 'Koppel elk symbool aan wat het betekent.',
          kind: 'match',
          pairs: [
            ['fz', 'Voeding per tand'],
            ['vf', 'Tafelvoeding in mm/min'],
            ['ap', 'Snedediepte: hoe diep de frees in de lengterichting snijdt'],
            ['ae', 'Snedebreedte: hoe ver de frees opzij in het materiaal zit'],
          ],
          why: 'fz is de dikte van het hapje per tand, vf de snelheid van tafel en werkstuk, ap hoe diep in de lengterichting en ae hoe ver opzij.',
        },
        {
          q: 'Een operator zet het toerental hoger maar laat F in het programma staan. Wat kan er mis gaan? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De snijkant breekt doordat de spaan te dik is', 'De snijkant schraapt in plaats van te snijden', 'De snijkant blijft langer scherp', 'De snijkant wordt warmer', 'De snijkant slijt sneller'],
          answers: ['De snijkant schraapt in plaats van te snijden', 'De snijkant wordt warmer', 'De snijkant slijt sneller'],
          why: 'Bij een hoger toerental en gelijke F wordt de voeding per tand kleiner: de snijkant schraapt, wordt warmer en slijt sneller. Dat is het omgekeerde van te dikke spanen of een langere standtijd.',
        },
      ],
      situation: {
        scene: 'Een tooling engineer bij een maker van landbouwmachines klaagt dat de nieuwe hardmetalen vingerfrezen “maar een halve dienst meegaan”. De leverancier zegt dat ze drie keer zo lang horen mee te gaan.',
        ask: 'Wat vraag je om het boven tafel te krijgen?',
        model: 'Welke snijsnelheid en voeding per tand geeft de leverancier voor dit materiaal, en wat draaien we echt? Reken de S en F in het programma terug naar Vc en fz. Hoe ver steekt de frees uit, en hoeveel snedebreedte nemen we? Als we op de helft van de voeding uit de catalogus zitten, gaat hij schrapen. Kunnen we één proefsnede draaien met de waarden uit de catalogus, met de leverancier erbij?',
        rubric: [
          'Vraagt naar de waarden uit de catalogus tegenover de echte waarden',
          'Rekent S en F terug naar snijsnelheid en voeding per tand',
          'Stelt een gezamenlijke proefsnede met de leverancier voor',
        ],
      },
      sayIt: 'Leg een operator in 60 seconden uit waarom je bij een hoger toerental ook de tafelvoeding moet verhogen.',
      terms: [
        { term: 'Voeding per tand', def: 'fz: hoeveel elke snijkant van een frees per omwenteling opschuift, de dikte van het hapje, in mm.' },
        { term: 'Tafelvoeding', def: 'vf: hoe snel frees en werkstuk langs elkaar bewegen, in mm/min; vf = fz × z × n.' },
        { term: 'Snedebreedte', def: 'ae: hoe ver de frees opzij in het materiaal zit, in mm.' },
        { term: 'Verspaningsvolume', def: 'Q: de hoeveelheid metaal die per minuut wordt weggehaald, in cm³/min; Q = ap × ae × vf / 1.000.' },
      ],
    },
    {
      id: 'eng.machining.millstrategy',
      gist: 'Meelopend frezen is standaard op moderne CNC-machines; bij kleine snedebreedte corrigeer je de voeding per tand voor spaanverdunning, en trochoïdaal frezen haalt vaak meer volume.',
      film: 'eng.machining.millstrategy',
      figure: 'eng.machining.mill',
      title: 'Freesstrategie: meelopend, spaanverdunning, trochoïdaal',
      pre: [
        {
          q: 'Een frees snijdt maar met 10% van zijn diameter in de zijkant van het werkstuk. Je houdt de voeding per tand gelijk. Wat gebeurt er met de echte spaandikte?',
          options: ['Die wordt dikker', 'Die wordt dunner dan de voeding per tand', 'Die blijft gelijk aan de voeding per tand', 'Die wordt nul'],
          answer: 'Die wordt dunner dan de voeding per tand',
          why: 'Als de frees maar een klein stukje opzij in het materiaal zit, raakt elke tand het metaal onder een flauwe hoek. De spaan wordt dunner dan de ingestelde voeding per tand.',
        },
      ],
      parts: [
        {
          id: 'climb',
          title: 'Meelopend en tegenlopend',
          teach: [
            'Bij meelopend frezen gaat elke tand dik het materiaal in en komt hij er dun uit. Bij tegenlopend frezen is het andersom: de tand begint op nul dikte, schuurt even over het oppervlak en eindigt dik.\n\nOp een moderne CNC-machine is meelopend de standaard: minder warmte, langere standtijd, een beter oppervlak. Tegenlopend kies je nog op een oude machine met speling in de aandrijving van de tafel; meelopend kan die tafel naar voren rukken.',
          ],
          why: [
            'Bij meelopend frezen begint de tand dik, waar hij meteen snijdt. Bij tegenlopend schuurt hij eerst over het oppervlak voordat hij pakt, en dat geeft warmte en slijtage.',
          ],
          simpler: [
            'Denk aan het snijden van een tomaat. Zet je het scherpe mes recht op de schil, dan snijdt het meteen; sleep je het eerst plat over de schil, dan glijdt en kneust het tot het grijpt. Meelopend frezen pakt meteen dik, tegenlopend schuurt eerst.',
          ],
          ask: ['r1', 'r3', 'c0'],
        },
        {
          id: 'thin',
          title: 'Spaanverdunning',
          teach: [
            'Spaanverdunning. Zit de frees maar een klein stukje in het materiaal, dan wordt de spaan dunner dan de voeding per tand. De maximale spaandikte is hex = 2 × fz × √(D × ae − ae²) / D.\n\nBij een frees van Ø10 en een snedebreedte van 1 mm: √(10 − 1) = 3, dus hex = 0,6 × fz. Vul je de fz uit de catalogus gewoon in, dan schraapt de frees; dus verhoog je fz tot de echte spaan klopt.',
          ],
          why: [
            'Een frees die maar een klein stukje opzij zit, snijdt een smalle boog van zijn omtrek. Daardoor is de spaan dun en wordt hij nooit zo dik als de voeding per tand zegt.',
          ],
          simpler: [
            'Denk aan een bijl die een boomstam maar net raakt. Er komt een heel dun spaantje af, veel dunner dan de afstand die de bijl per zwaai opschuift. Zo is de spaan bij kleine snedebreedte dunner dan de voeding per tand.',
          ],
          ask: ['r0'],
        },
        {
          id: 'troch',
          title: 'Trochoïdaal frezen',
          teach: [
            'Trochoïdaal frezen. CAM-software (het programma dat de route van het gereedschap plant) kan een sleuf of kamer frezen met kleine, ronde banen: de frees zit maar zo’n 5 tot 15% van zijn diameter opzij in het materiaal, maar snijdt over bijna zijn hele lengte. Leveranciers noemen het ook adaptief of dynamisch frezen.\n\nOmdat elke tand maar kort snijdt, blijven warmte en kracht laag. Zo gebruik je de hele snijkant in plaats van alleen de punt, met een veel hogere tafelvoeding en een langere standtijd.',
            'Wat de procesengineer afweegt. Een volle sleuf in één keer belast de frees rondom en geeft makkelijk trilling. Trochoïdaal haalt vaak meer volume per minuut, maar het programma wordt langer en de machine moet snel kunnen versnellen in de bochten.\n\nGoede vragen bij een strategiekeuze: is de voeding gecorrigeerd voor de snedebreedte? Hoeveel van de snijlengte gebruiken we? En wat zegt het verspaningsvolume, niet de tafelvoeding, van de oude en de nieuwe aanpak?',
          ],
          why: [
            'Een tand die maar kort in het materiaal zit, heeft tijd om af te koelen voordat hij weer snijdt. Zo kun je diep en snel snijden zonder dat hij te heet wordt.',
            'Een volle sleuf belast de frees rondom tegelijk, wat trilling geeft. Kleine banen verdelen de belasting, maar maken het programma langer en vragen een machine die snel in bochten kan versnellen.',
          ],
          simpler: [
            'Denk aan een bezem. Met korte, snelle halen langs de rand veeg je het vuil weg zonder dat je arm moe wordt. Alles tegelijk door de hele breedte duwen is veel zwaarder. Trochoïdaal frezen neemt telkens een smal stukje.',
            'Denk aan een wandelaar die een steile berg op moet. Recht omhoog is zwaar en hij raakt snel uitgeput; een slingerpad is langer maar veel rustiger. Trochoïdaal frezen is zo’n slingerpad: een langer programma, maar een rustiger proces.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'pocket',
          title: 'Een kamer in staal',
          example: {
            kind: 'faded',
            text: 'Een kamer in staal wordt trochoïdaal gefreesd met een vingerfrees Ø10 met 4 tanden, op 6.000 omw/min en met een snedebreedte van 1 mm. De catalogus geeft een spaandikte van 0,05 mm. De programmeur vult fz 0,05 in: tafelvoeding 0,05 × 4 × 6.000 = 1.200 mm/min.\n\nMaar bij een snedebreedte van 1 mm is de echte spaan 2 × √(10 × 1 − 1) / 10 = 0,6 keer fz: 0,6 × 0,05 = 0,03 mm. De frees schraapt en slijt snel.',
            ask: 'Welke voeding per tand en welke tafelvoeding horen hierbij, zodat de echte spaan weer 0,05 mm is?',
            reveal: 'fz = 0,05 / 0,6 = 0,083 mm. Tafelvoeding: 0,083 × 4 × 6.000 = 2.000 mm/min, zo’n 67% sneller dan eerst.\n\nDat voelt eng voor de operator, maar de frees snijdt nu echt en gaat langer mee. Probeer het op één kamer, kijk naar de spanen en de spilbelasting, en leg de nieuwe waarden vast in de gereedschapsbibliotheek van de CAM-software, zodat de volgende programmeur ze ook gebruikt.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Met een millimeter opzij heb je spaanverdunning, dan moet de voeding omhoog. Op twaalfhonderd schraapt hij, op tweeduizend snijdt hij.”',
      recall: [
        {
          q: 'De frees zit maar een klein stukje opzij in het materiaal en de catalogus geeft een spaandikte. Wat doe je met de voeding per tand?',
          options: ['Die verlaag je, want de snijkant wordt zwaarder belast', 'Die kies je zo klein mogelijk, want een dunne spaan is veilig', 'Die verhoog je, zodat de echte spaan weer zo dik wordt als de catalogus bedoelt', 'Die laat je gelijk aan de catalogus'],
          answer: 'Die verhoog je, zodat de echte spaan weer zo dik wordt als de catalogus bedoelt',
          why: 'Bij een kleine snedebreedte is de echte spaan dunner dan de voeding per tand. Verhoog je de voeding per tand, dan wordt de echte spaan weer zoals bedoeld en schraapt de frees niet.',
        },
        {
          q: 'Wat kenmerkt meelopend frezen?',
          options: ['De tand begint op nul spaandikte en eindigt dik', 'De tand begint dik en eindigt dun', 'De frees draait niet', 'Het werkt op een draaibank, niet op een freesmachine'],
          answer: 'De tand begint dik en eindigt dun',
          why: 'Meelopend: dik erin, dun eruit. Daardoor minder schuren bij het aansnijden, minder warmte en een beter oppervlak.',
        },
        {
          q: 'Waarom gebruikt trochoïdaal frezen een kleine snedebreedte?',
          options: ['Om het programma korter en de machine eenvoudiger te houden', 'Omdat de machine een grotere snedebreedte niet aankan', 'Om koelvloeistof te sparen en de spanen makkelijker te verzamelen', 'Warmte en kracht blijven laag, dus de hele snijkant kan met hoge voeding snijden'],
          answer: 'Warmte en kracht blijven laag, dus de hele snijkant kan met hoge voeding snijden',
          why: 'Elke tand snijdt maar kort, dus hij koelt af tussen twee hapjes. Daardoor kun je diep en snel snijden.',
        },
        {
          q: 'Wanneer kies je nog bewust voor tegenlopend frezen?',
          options: ['Op een oudere machine met speling in de aandrijving van de tafel', 'In aluminium, want de spanen zijn zacht', 'Bij een nabewerking, want dat geeft een fijner oppervlak', 'Op een moderne CNC-machine, want die is stijver'],
          answer: 'Op een oudere machine met speling in de aandrijving van de tafel',
          why: 'Meelopend trekt de tafel naar voren; met speling in de aandrijving kan hij dan schokken. Moderne CNC-machines hebben die speling bijna niet.',
        },
        {
          q: 'Een leverancier zegt dat trochoïdaal frezen twee keer zo snel is, omdat de tafelvoeding in het programma verdubbelt. Welk getal vraag je om dat te controleren?',
          options: ['Het aantal tanden en de diameter van de frees', 'De lengte van het programma in regels code', 'De metaalafname per minuut, in cm³ per minuut', 'De topsnelheid van de assen van de machine'],
          answer: 'De metaalafname per minuut, in cm³ per minuut',
          why: 'Op een smalle baan neemt de frees maar een dun streepje mee, dus een hogere tafelvoeding hoeft niet meer metaal te betekenen. Het volume per minuut combineert diepte, breedte en voeding, en laat zien of de nieuwe aanpak echt meer wegneemt.',
        },
      ],
      practice: [
        {
          q: 'Wat klopt er over meelopend frezen op een moderne CNC-machine? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De tand begint op nul spaandikte', 'Er ontstaat minder warmte', 'De standtijd is langer', 'Het werkt niet bij een kleine snedebreedte', 'Het is verboden op moderne machines'],
          answers: ['Er ontstaat minder warmte', 'De standtijd is langer'],
          why: 'Meelopend gaat dik erin en dun eruit, waardoor er minder warmte is en het gereedschap langer meegaat. Beginnen op nul dikte is juist tegenlopend frezen.',
        },
        {
          q: 'Koppel elk begrip aan wat het betekent.',
          kind: 'match',
          pairs: [
            ['Meelopend', 'Dik erin, dun eruit'],
            ['Tegenlopend', 'Op nul dikte erin, dik eruit'],
            ['Spaanverdunning', 'Een dunnere spaan bij een kleine snedebreedte'],
            ['Trochoïdaal', 'Kleine ronde banen met een kleine snedebreedte'],
          ],
          why: 'Meelopend en tegenlopend verschillen in waar de spaan dik is, spaanverdunning komt van een kleine snedebreedte en trochoïdaal frezen gebruikt juist zulke kleine banen.',
        },
      ],
      situation: {
        scene: 'Overleg met een CAM-programmeur en de teamleider frezen. De programmeur wil alle kamers voortaan trochoïdaal frezen; de teamleider vindt de programma’s “te lang en eng snel”.',
        ask: 'Hoe help je ze tot een besluit te komen?',
        model: 'Laten we het op één veelvoorkomend werkstuk meten: cyclustijd, verspaningsvolume, standtijd van de frees en het oppervlak, oud tegen nieuw. Zijn de voedingen gecorrigeerd voor spaanverdunning, en haalt deze machine die tafelvoeding echt in de bochten? Als het per stuk tijd en gereedschap scheelt, maken we het de standaard voor die machines, en leggen we de operators uit waarom het zo snel mag.',
        rubric: [
          'Stelt een meting op één werkstuk voor, oud tegen nieuw',
          'Vraagt naar spaanverdunning en wat de machine aankan',
          'Denkt aan uitleg voor de operators bij de invoering',
        ],
      },
      sayIt: 'Leg een teamleider in 60 seconden uit waarom een frees die maar een klein stukje opzij snijdt, sneller moet voeden.',
      terms: [
        { term: 'Meelopend frezen', def: 'Frezen waarbij elke tand dik het materiaal in gaat en dun eruit komt; de standaard op moderne CNC-machines.' },
        { term: 'Tegenlopend frezen', def: 'Frezen waarbij elke tand op nul dikte begint en dik eindigt; nog gebruikt op machines met speling.' },
        { term: 'Spaanverdunning', def: 'Bij een kleine snedebreedte wordt de echte spaan dunner dan de voeding per tand, dus moet de voeding omhoog.' },
        { term: 'Trochoïdaal frezen', def: 'Frezen met kleine ronde banen, een kleine snedebreedte en bijna de hele snijlengte, met hoge voeding.' },
      ],
    },
    {
      id: 'eng.machining.fiveaxis',
      gist: 'Een vijfassige machine bespaart opspanningen; 3+2 doen de meeste toeleveranciers, simultaan bewegen is nodig voor vrije vormen zoals pompwaaiers en turbinebladen.',
      film: 'eng.machining.fiveaxis',
      figure: 'eng.machining.fiveaxis',
      title: 'Vijfassig frezen: 3+2 of simultaan',
      pre: [
        {
          q: 'Een blok moet aan vijf kanten bewerkt worden. Op een drieassige machine bereikt de frees alleen de bovenkant. Hoe vaak moet het blok dan minstens omgespannen worden?',
          options: ['Niet één keer', 'Eén keer', 'Vier keer', 'Twee keer'],
          answer: 'Vier keer',
          why: 'Vijf kanten, en per opspanning is er één bereikbaar: de eerste opspanning plus vier keer omspannen.',
        },
      ],
      parts: [
        {
          id: 'machine',
          title: 'Vijf assen en 3+2',
          teach: [
            'Een vijfassige machine heeft naast X, Y en Z twee draaiassen. Meestal zit het werkstuk op een draai-kanteltafel: een tafel die kantelt en ronddraait. Bij grote machines kantelt de spilkop in plaats van de tafel.\n\nZo bereikt de frees vijf kanten van een blok in één opspanning; alleen de onderkant, waar het op vastzit, blijft over.',
            'Bij 3+2-bewerking kantelt de machine het werkstuk naar een vaste hoek, zet de draaiassen vast en freest dan gewoon met X, Y en Z. Dan de volgende hoek. Het programmeren lijkt op drieassig werk, en de vastgezette assen houden de machine stijf.\n\nDit doen de meeste toeleveranciers met een vijfassige machine: blokken, behuizingen, mallen. De winst zit in minder opspanningen en kortere gereedschappen: je kantelt het werkstuk naar de frees toe, in plaats van een lange frees met een grote uitsteeklengte diep in te steken.',
          ],
          why: [
            'Een tafel die kantelt en draait, wijst elke kant van het blok naar de frees. Zo hoeft het werkstuk niet los voor een nieuwe kant.',
            'Staan de draaiassen vast tijdens het frezen, dan is de machine zo stijf als een gewone drieassige. Je profiteert van het kantelen zonder het lastige programmeerwerk van tegelijk bewegen.',
          ],
          simpler: [
            'Denk aan een wereldbol op een standaard. Je draait en kantelt hem en haalt zo elk land naar je toe zonder hem op te pakken. Een kanteltafel doet dat met een werkstuk onder de frees.',
            'Denk aan een fotograaf die eerst het statief op de goede hoek zet, de kop vastdraait en dan pas een foto neemt. Een vaste stand is stabiel. Zo kantelt de machine eerst, zet de assen vast en freest dan.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'sim',
          title: 'Simultaan vijfassig',
          teach: [
            'Bij simultaan vijfassig bewegen alle vijf assen tegelijk, zodat de frees steeds schuin op een gekromd oppervlak blijft staan. Dat is nodig voor vrije vormen: de schoepen van een pompwaaier (het draaiende schoepenwiel in een pomp), turbinebladen, sommige matrijzen (moulds, dies).\n\nHet vraagt duurdere CAM-software, ervaren programmeurs, een simulatie die botsingen vooraf vindt, en een nauwkeurige machine. Voor een blok met een paar schuine gaten is het overkill.',
          ],
          why: [
            'Een gekromd oppervlak heeft op elke plek een andere stand. Houdt de frees steeds dezelfde hoek tot dat oppervlak, dan moeten alle assen tegelijk meebewegen.',
          ],
          simpler: [
            'Denk aan een kapper die rond een rond hoofd knipt. De schaar blijft steeds in een goede hoek, ook als de kapper om het hoofd heen werkt, doordat hand en schaar voortdurend meekantelen.',
          ],
          ask: ['r2'],
        },
        {
          id: 'pay',
          title: 'Wanneer het zich terugbetaalt',
          teach: [
            'Wanneer betaalt het zich terug? Elke opspanning die wegvalt, scheelt ombouwtijd, handelingen per stuk en een kans op positiefouten tussen kenmerken op verschillende kanten. Daar staan een duurdere machine en duurder programmeerwerk tegenover, en vaak een kleiner werkbereik (de ruimte die hij kan bereiken) dan een even grote drieassige machine.\n\nGoede vragen: hoeveel opspanningen hebben onze werkstukken gemiddeld? Hoeveel afkeur zit er op maten tussen twee kanten? En gebruiken we de machine simultaan, of eigenlijk alleen 3+2?',
          ],
          why: [
            'Elke keer dat je een werkstuk losmaakt en opnieuw vastzet, ligt het een fractie anders. Daardoor kloppen maten tussen twee kanten minder goed en kost het tijd.',
          ],
          simpler: [
            'Denk aan een schilderij dat je steeds van de muur haalt en weer ophangt. Telkens hangt het een fractie anders. Zo komt een werkstuk dat telkens opnieuw wordt opgespannen ook net iets anders te liggen.',
          ],
          ask: ['r0', 'r3', 'c1'],
        },
        {
          id: 'housing',
          title: 'Een behuizing op vijf kanten',
          example: {
            kind: 'faded',
            text: 'Een aluminium behuizing heeft kenmerken op vijf kanten. Op een drieassige machine kost hij 4 opspanningen, op een vijfassige 1. Aannames: series van 50 stuks, 40 series per jaar. Elke extra opspanning kost per serie 30 minuten ombouwen en inmeten, plus 3 minuten per stuk om om te spannen.\n\nPer serie scheelt dat 3 × 30 = 90 minuten ombouwen, en 3 × 3 × 50 = 450 minuten omspannen.',
            ask: 'Hoeveel uur per jaar scheelt dat, en wat wil je nog meer weten voordat je de investering steunt?',
            reveal: '90 + 450 = 540 minuten = 9 uur per serie; × 40 series = 360 uur per jaar. Dat is ongeveer een vijfde van de uren van één ploeg van 8 uur in een jaar van 220 werkdagen (1.760 uur).\n\nVraag daarnaast naar de afkeur op maten tussen twee kanten, die bij één opspanning grotendeels verdwijnt, en naar de bezetting: kan de vijfassige machine de vrijgekomen uren vullen? Zet het naast het verschil in machineprijs en uurtarief.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “We hebben een vijfasser, maar eigenlijk draaien we er bijna alles 3+2 op. Simultaan doen we alleen voor de waaiers.”',
      recall: [
        {
          q: 'Een behuizing gaat van vier opspanningen naar één. Waar zit de winst vooral?',
          options: ['Een hogere snijsnelheid van de frees zelf', 'Minder omspannen en minder positiefouten tussen kanten', 'Goedkopere opspanning dan op een drieassige machine', 'Een kleinere spil die minder vermogen vraagt'],
          answer: 'Minder omspannen en minder positiefouten tussen kanten',
          why: 'Elke opspanning die wegvalt scheelt ombouwtijd en handelingen per stuk, en haalt een kans op een positiefout tussen kenmerken op verschillende kanten weg.',
        },
        {
          q: 'Wat betekent 3+2-bewerking?',
          options: ['Drie gereedschappen die in twee slagen snijden', 'De vijf assen bewegen tegelijk tijdens het snijden', 'Het werkstuk kantelt naar een vaste hoek, daarna frees je met X, Y en Z', 'Drie opspanningen op een machine met twee spillen'],
          answer: 'Het werkstuk kantelt naar een vaste hoek, daarna frees je met X, Y en Z',
          why: 'Twee draaiassen zetten de hoek, drie lineaire assen frezen. De draaiassen staan vast tijdens het frezen.',
        },
        {
          q: 'Voor welk werkstuk heb je echt simultaan vijfassig frezen nodig?',
          options: ['De schoepen van een pompwaaier', 'Een rechthoekig blok met vier gaten', 'Een vlakke plaat', 'Een as met een spiebaan'],
          answer: 'De schoepen van een pompwaaier',
          why: 'Gekromde vrije vormen vragen een frees die steeds van hoek verandert; een blok kan prima met 3+2.',
        },
        {
          q: 'Waarom worden maten tussen twee kanten nauwkeuriger als het werkstuk in één opspanning blijft?',
          options: ['Omdat de machine in één opspanning sneller snijdt', 'Omdat het gereedschap in één opspanning scherper blijft', 'Omdat de koeling elke kant beter bereikt', 'Omdat elke keer omspannen een kleine positiefout toevoegt'],
          answer: 'Omdat elke keer omspannen een kleine positiefout toevoegt',
          why: 'In één opspanning delen alle kenmerken hetzelfde nulpunt; bij omspannen telt elke kleine verschuiving op.',
        },
        {
          q: 'Een bedrijf heeft een vijfassige machine gekocht, maar draait er bijna alles 3+2 op. Welke vraag stel je?',
          options: ['Hoeveel opspanningen sparen we, en gebruiken we simultaan bewegen?', 'Waarom draaien we niet gewoon simultaan?', 'Welke leverancier heeft nu de goedkoopste vijfassige machine?', 'Welke operator kan de ingewikkeldste onderdelen programmeren?'],
          answer: 'Hoeveel opspanningen sparen we, en gebruiken we simultaan bewegen?',
          why: 'De goede vraag zet de winst van minder opspanningen naast het echte gebruik van simultaan bewegen. De andere vragen gaan uit van een uitkomst of gaan niet over de kosten en baten.',
        },
      ],
      practice: [
        {
          q: 'Koppel elk begrip aan wat het betekent.',
          kind: 'match',
          pairs: [
            ['Draai-kanteltafel', 'Een tafel die kantelt en ronddraait'],
            ['3+2-bewerking', 'Kantelen naar een vaste hoek, dan frezen met X, Y en Z'],
            ['Simultaan vijfassig', 'Alle vijf assen bewegen tegelijk'],
            ['Werkbereik', 'De ruimte die de machine kan bereiken'],
          ],
          why: 'Een draai-kanteltafel geeft de twee extra assen, 3+2 zet ze vast tijdens het frezen, simultaan beweegt alles tegelijk en het werkbereik is wat de machine kan bereiken.',
        },
        {
          q: 'Je zet de winst van minder opspanningen naast wat een vijfassige machine kost. Welke dingen zet je daar tegenover? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Meer omspantijd per stuk', 'Een duurdere machine', 'Duurder programmeerwerk', 'Een grotere kans op positiefouten', 'Vaak een kleiner werkbereik'],
          answers: ['Een duurdere machine', 'Duurder programmeerwerk', 'Vaak een kleiner werkbereik'],
          why: 'Tegenover de winst staan een duurdere machine, duurder programmeerwerk en vaak een kleiner werkbereik. Meer omspantijd en meer positiefouten horen juist bij meer opspanningen.',
        },
      ],
      situation: {
        scene: 'Investeringsoverleg bij een toeleverancier voor de halfgeleiderindustrie in de regio Eindhoven. Engineering wil een simultaan vijfassige machine; de directeur vraagt jou of dat “de toekomst” is.',
        ask: 'Wat vraag je om het concreet te maken?',
        model: 'Welke werkstukken gaan erop, en hoeveel daarvan hebben echt vrije vormen, tegenover blokken die met 3+2 ook kunnen? Hoeveel opspanningen en ombouwuren besparen we per jaar, en hoeveel afkeur zit er nu op maten tussen kanten? En hebben we de CAM-licenties, de programmeurs en de simulatie om simultaan veilig te draaien? Dan weten we of dit de toekomst is, of een dure 3+2-machine.',
        rubric: [
          'Splitst de werkstukken in vrije vormen en 3+2-werk',
          'Vraagt naar bespaarde opspanningen en afkeur tussen kanten',
          'Vraagt naar CAM, programmeurs en simulatie als voorwaarde',
        ],
      },
      sayIt: 'Leg een directeur in 60 seconden uit wat het verschil is tussen 3+2 en simultaan vijfassig, en wanneer welke loont.',
      terms: [
        { term: 'Draai-kanteltafel', def: 'Een machinetafel die kantelt en ronddraait, zodat de frees vijf kanten van een werkstuk bereikt.' },
        { term: '3+2-bewerking', def: 'Het werkstuk naar een vaste hoek kantelen en dan met X, Y en Z frezen; de draaiassen staan vast.' },
        { term: 'Simultaan vijfassig', def: 'Alle vijf assen bewegen tegelijk; nodig voor gekromde vrije vormen zoals schoepen.' },
      ],
    },
    {
      id: 'eng.machining.drill',
      gist: 'Een spiraalboor maakt goedkope maar onnauwkeurige gaten, een paar honderdsten te groot; lees op de tekening welk gat het moet zijn.',
      film: 'eng.machining.drill',
      figure: 'eng.machining.drill',
      title: 'Boren: de basis',
      pre: [
        {
          q: 'Een boor van Ø6 en een boor van Ø24 boren met dezelfde snijsnelheid. Welke draait sneller?',
          options: ['De Ø24, vier keer zo snel', 'Allebei even snel', 'De Ø6, vier keer zo snel', 'De Ø6, twee keer zo snel'],
          answer: 'De Ø6, vier keer zo snel',
          why: 'Het toerental is omgekeerd evenredig met de diameter: een vier keer dunnere boor moet vier keer zo snel draaien om dezelfde snijsnelheid aan de buitenkant te halen.',
        },
      ],
      parts: [
        {
          id: 'drill',
          title: 'De spiraalboor',
          teach: [
            'Bijna elk onderdeel heeft gaten: voor bouten, pennen, olie of kabels. Het standaardgereedschap is de spiraalboor: een staaf met twee snijkanten aan de punt en twee groeven die er als een spiraal omheen lopen. Langs elke spaangroef draaien de spanen naar buiten.\n\nDe punt is een kegel. De hoek van die kegel heet de tophoek: bij gewone boren van snelstaal (HSS) is dat 118°. Boren van hardmetaal, een veel harder gereedschapsmateriaal, zijn duurder, maar boren veel sneller.',
          ],
          why: [
            'Twee snijkanten aan de punt snijden mee in een kegel, en de spiralen voeren de spanen naar buiten. Zo is de boor een compleet gereedschap voor een rond gat.',
          ],
          simpler: [
            'Denk aan een schroef van Archimedes, de spiraal die water omhoog brengt. De draaiende spiraal voert het water langs de groeven naar boven. Een spiraalboor voert de spanen op dezelfde manier langs zijn groeven af, terwijl de snijkanten aan de punt het snijwerk doen.',
          ],
          ask: ['r2'],
        },
        {
          id: 'walk',
          title: 'Aanboren tegen weglopen',
          teach: [
            'Een boor die op een vlak oppervlak begint, glijdt een fractie opzij voordat hij grijpt. Dat heet weglopen. Daarom zet je eerst een kort kuiltje met een centreerboor: een korte, stijve boor met een brede punt. Daarin vindt de spiraalboor meteen zijn plek.\n\nOp CNC-machines gebruiken ze daar vaak een NC-aanboorder (spot drill) voor; het idee is hetzelfde.',
          ],
          why: [
            'Op een vlak oppervlak heeft de punt geen houvast en glijdt hij opzij voordat hij grijpt. Een kuiltje geeft de punt een plek om in te vallen.',
          ],
          simpler: [
            'Denk aan een wandelstok op gladde tegels. Zonder houvast glijdt de punt weg; staat hij in een kuiltje tussen de tegels, dan blijft hij staan. Zo geeft een aanboorder de boor houvast.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'rpm',
          title: 'Toerental per diameter',
          teach: [
            'Het toerental reken je als bij draaien: n = Vc × 1.000 / (π × D), met Vc de snijsnelheid in m/min en D de diameter in mm. Een HSS-boor loopt in gewoon zacht staal op zo’n 20 tot 30 m/min, een hardmetalen boor op zo’n 80 tot 120.\n\nEen HSS-boor van Ø8 op 25 m/min: 25.000 / (π × 8) = 25.000 / 25,1 = 995 omw/min. Wie één toerental voor alle boren laat staan, verbrandt de dikke en laat de dunne schrapen.',
          ],
          why: [
            'Een dikke boor heeft een grotere omtrek, dus bij hetzelfde toerental snijdt hij veel sneller. Laat je het toerental staan, dan wordt de dikke boor te heet en loopt de dunne te langzaam.',
          ],
          simpler: [
            'Denk aan een plafondventilator. Bij hetzelfde toerental raast de punt van een blad veel sneller door de lucht dan het stuk bij de as. Een brede boor is zo’n bladpunt: hij snijdt sneller en wordt te heet.',
          ],
          ask: ['r0'],
        },
        {
          id: 'holes',
          title: 'Soorten gaten',
          teach: [
            'Een gat is niet zomaar een gat. Op tekening kan het een doorgaand gat zijn of een blind gat, met een bodem. Het kan een gat voor schroefdraad zijn, of een passend gat voor een pen, met een tolerantie van een paar honderdsten.\n\nEen geboord gat is goedkoop maar niet precies: een paar honderdsten te groot, en de plek schuift een beetje. Voor alles wat nauwer moet, komt er een tweede gereedschap achteraan. Lees dus altijd wat er bij het gat op tekening staat.',
          ],
          why: [
            'Een boor snijdt nooit helemaal rond en recht: de punt en de snijkanten wijken een fractie af. Daardoor is een geboord gat wat te groot en niet precies op zijn plek, dus nauwe passingen vragen een tweede gereedschap.',
          ],
          simpler: [
            'Denk aan een broek die in de winkel ruw op lengte is geknipt. Hij is nooit precies goed, dus de kleermaker stikt hem bij op maat. Een geboord gat is ruw op maat, en een vervolgstap maakt hem precies.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'plate',
          title: 'Vier gaten in een plaat',
          example: {
            kind: 'worked',
            text: 'Een stalen plaat krijgt vier doorgaande gaten van Ø8 voor bouten, 20 mm diep, op een bewerkingscentrum.\n\nStap 1: aanboren met een NC-aanboorder, een paar seconden per gat. Stap 2: boren met een HSS-spiraalboor van Ø8 op 25 m/min: 995 omw/min. Bij een voeding van 0,15 mm/omw, aangenomen uit de tabel van de boorleverancier, is de voedingssnelheid 0,15 × 995 = 149 mm/min. Dus 20 / 149 = 0,13 minuut: zo’n 8 seconden per gat.\n\nMet een hardmetalen boor op 100 m/min en dezelfde voeding: 3.980 omw/min, 597 mm/min, 2 seconden per gat. Vier keer sneller, maar de boor kost veel meer.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Eerst aanboren, anders loopt hij weg. En zet die achtjes niet op dezelfde toeren als de drietjes, dan brand je ze op.”',
      recall: [
        {
          q: 'Je boort met kleine en grote boren en laat één toerental staan voor allemaal. Wat gebeurt er?',
          options: ['De dikke boor verbrandt en de dunne schraapt', 'De dunne boor verbrandt en de dikke schraapt', 'De boren snijden even snel, de diameter doet er niet toe', 'De boorsteel wordt warm, de snijkanten blijven koel'],
          answer: 'De dikke boor verbrandt en de dunne schraapt',
          why: 'Een dikke boor heeft een grotere omtrek en snijdt bij hetzelfde toerental veel sneller, dus hij wordt te heet. Een dunne boor snijdt dan te langzaam en schraapt.',
        },
        {
          q: 'Waarom zet je eerst een centreerboor of NC-aanboorder voordat je boort?',
          options: ['Om het gat iets dieper te maken', 'Zodat de spiraalboor bij het aansnijden niet wegloopt', 'Om bij de eerste slag minder koelvloeistof te gebruiken', 'Omdat de boor anders te heet wordt'],
          answer: 'Zodat de spiraalboor bij het aansnijden niet wegloopt',
          why: 'Het kuiltje geeft de punt van de boor meteen een plek, zodat hij niet opzij glijdt.',
        },
        {
          q: 'Wat is de standaard tophoek van een HSS-spiraalboor?',
          options: ['90°', '100°', '118°', '180°'],
          answer: '118°',
          why: '118° is de gangbare punt voor gewone HSS-boren: een goede balans tussen standtijd en stabiel boren.',
        },
        {
          q: 'Op tekening heeft een gat van Ø10 een tolerantie van 0 tot +0,015 mm. Is een gewone boor genoeg?',
          options: ['Ja, een boor van Ø10 maakt een gat van Ø10', 'Ja, als de boor scherp is en het toerental goed', 'Nee, zo’n gat vraagt een grotere boor en een lagere voeding', 'Nee: het gat wordt te ruw, dus er volgt een ruimer of iets dergelijks'],
          answer: 'Nee: het gat wordt te ruw, dus er volgt een ruimer of iets dergelijks',
          why: 'Een geboord gat komt een paar honderdsten tot een tiende te groot uit, meer dan de hele tolerantie van 0,015 mm.',
        },
        {
          q: 'Een order heeft maar een paar gaten, een andere duizenden. Waarom loont een dure hardmetalen boor eerder bij de grote order?',
          options: ['Omdat hardmetaal veel nauwkeuriger boort dan HSS', 'De tijdwinst per gat telt op, tegen een hogere prijs van de boor', 'Omdat HSS-boren boven een bepaalde ordergrootte niet te gebruiken zijn', 'Omdat hardmetaal geen centreerboor of aanboorder nodig heeft'],
          answer: 'De tijdwinst per gat telt op, tegen een hogere prijs van de boor',
          why: 'Een hardmetalen boor is duur maar boort veel sneller. Bij een paar gaten haal je de prijs niet terug, bij duizenden gaten wel.',
        },
      ],
      practice: [
        {
          q: 'Koppel elk begrip aan wat het is.',
          kind: 'match',
          pairs: [
            ['Spiraalboor', 'Twee snijkanten aan de punt en spiraalvormige groeven'],
            ['Tophoek', 'De hoek van de kegelvormige punt'],
            ['Weglopen', 'De boor glijdt opzij voordat hij grijpt'],
            ['Centreerboor', 'Een korte, stijve boor voor een startkuiltje'],
          ],
          why: 'De spiraalboor snijdt met zijn punt, de tophoek is de hoek van die punt, weglopen is het glijden voor het grijpen en de centreerboor maakt het kuiltje dat dat voorkomt.',
        },
        {
          q: 'Zet de stappen om een gewoon boutgat te maken in volgorde.',
          kind: 'order',
          items: ['Zet een startkuiltje met een aanboorder', 'Boor het gat met de spiraalboor', 'Maak het gat zo nodig nauwkeurig met een tweede gereedschap'],
          why: 'Eerst het kuiltje zodat de boor niet wegloopt, dan boren, en alleen als de tekening een nauwe tolerantie vraagt komt er een tweede gereedschap achteraan.',
        },
      ],
      situation: {
        scene: 'Gembawalk in een plaatwerkerij die ook verspaant. Bij een kolomboormachine liggen drie gebroken boren op de werkbank. De operator zegt: “Die boren zijn tegenwoordig rommel.”',
        ask: 'Wat vraag je?',
        model: 'Op welk toerental en met welke voeding boor je, en waar komen die waarden vandaan? Zet je eerst een centreergat? Welke boren breken: de dunne of de dikke, en bij het aansnijden, halverwege of bij het doorboren? Als het toerental voor alle maten gelijk staat, krijgt een dikke boor te veel snijsnelheid en een dunne te weinig. Kunnen we een tabel met toerentallen per diameter aan de machine hangen?',
        rubric: [
          'Vraagt naar toerental en voeding, en waar die vandaan komen',
          'Vraagt naar centreren en het moment van breken',
          'Stelt een simpele toerentaltabel per diameter voor',
        ],
      },
      sayIt: 'Leg een nieuwe collega in 60 seconden uit hoe een spiraalboor werkt en waarom een geboord gat niet altijd goed genoeg is.',
      terms: [
        { term: 'Spiraalboor', def: 'De standaardboor: twee snijkanten aan de punt en twee spiraalvormige groeven voor de spanen.' },
        { term: 'Spaangroef', def: 'De spiraalvormige groef in een boor of frees waarlangs de spanen naar buiten gaan.' },
        { term: 'Tophoek', def: 'De hoek van de kegelvormige punt van een boor; 118° bij gewone HSS-boren.' },
        { term: 'Weglopen', def: 'Een boor die bij het aansnijden een fractie opzij glijdt, waardoor het gat op de verkeerde plek of scheef komt.' },
        { term: 'Centreerboor', def: 'Een korte, stijve boor die een kuiltje maakt, zodat de spiraalboor niet wegloopt.' },
        { term: 'Blind gat', def: 'Een gat met een bodem, dat niet door het werkstuk heen gaat.' },
      ],
    },
    {
      id: 'eng.machining.holes',
      gist: 'Een passend gat krijgt een ISO 286-code zoals H7 (bij Ø10: 0 tot +0,015 mm); boor iets te klein en ruim of kotter op maat.',
      film: 'eng.machining.holes',
      figure: 'eng.machining.drill',
      title: 'Gaten op maat: ruimen, tappen, kotteren',
      pre: [
        {
          q: 'Op een tekening staat bij een gat “Ø10 H7”. Wat betekent H7?',
          options: ['Het gat moet 7 mm diep zijn, met een kleine marge', 'De hardheidsklasse van het materiaal rond het gat', 'Een tolerantieklasse: het gat mag tussen 10,000 en 10,015 mm meten', 'Een patroon van zeven gaten van Ø10'],
          answer: 'Een tolerantieklasse: het gat mag tussen 10,000 en 10,015 mm meten',
          why: 'H7 is een tolerantieklasse uit de norm ISO 286. Bij Ø10 betekent het: niet kleiner dan 10,000 en niet groter dan 10,015 mm.',
        },
      ],
      parts: [
        {
          id: 'h7',
          title: 'De H7-tolerantie',
          teach: [
            'Een passend gat krijgt een tolerantie als een letter met een cijfer, volgens de norm ISO 286. H7 is de meest gebruikte voor gaten: de H zegt dat het gat nooit kleiner mag zijn dan de nominale maat (de kale maat op tekening), het cijfer 7 hoe breed de band is. Bij Ø10 is dat 0 tot +0,015 mm, bij Ø40 0 tot +0,025 mm.\n\nDe as of pen die erin gaat, heeft ook zo’n code. Samen heten ze een passing.',
          ],
          why: [
            'Een pen en een gat moeten op elkaar passen, en dat kan alleen met afspraken over hoe groot elk mag zijn. De letter zegt waar de band begint en het cijfer hoe breed hij is.',
          ],
          simpler: [
            'Denk aan een brievenbus en een brief. De sleuf moet minstens zo groot zijn als de brief, maar ook niet veel groter. De tolerantie van een gat geeft zo de ondergrens en de breedte van de marge.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'fit',
          title: 'Passingen en kalibers',
          teach: [
            'De passing bepaalt hoe het aanvoelt. H7/g6 is een spelingspassing (clearance fit): de pen schuift erin. H7/p6 is een perspassing (interference fit): de pen is iets dikker dan het gat, moet erin geperst worden en zit dan vast.\n\nBij de machine controleer je een H7-gat vaak met een gaat/gaat-niet-kaliber: de ene pen moet erin, de andere niet. Geen getal aflezen, dus snel en moeilijk fout te doen.',
          ],
          why: [
            'Of een pen schuift of vastzit, hangt af van of hij kleiner of groter is dan het gat. Een kaliber toetst dat zonder meten: past de ene pen wel en de andere niet, dan zit het getal binnen de band.',
          ],
          simpler: [
            'Denk aan een sleutel en een slot. Past de sleutel net, dan draait hij soepel; is de sleutel te dik, dan moet je forceren. Een kaliber is zo’n sleutel: past hij wel, dan zit het gat binnen de maat.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'ream',
          title: 'Ruimen en kotteren',
          teach: [
            'Ruimen. Voor een H7-gat boor je iets te klein en haalt een ruimer de laatste 0,1 tot 0,3 mm op de diameter weg. Voor Ø10 H7: boren op Ø9,8, ruimen op Ø10.\n\nKotteren. Grotere passende gaten, zoals Ø40 H7 voor een lager, maak je met een kotterkop (boring head): een gereedschap met één verstelbare snijkant dat het voorgeboorde gat uitdraait. De snijkant is op een paar micron (duizendsten van een millimeter) in te stellen.',
          ],
          why: [
            'Een boor maakt het gat te groot en wat ruw, dus laat je een paar tienden over voor een gereedschap dat alleen nog afwerkt. Een ruimer snijdt dat laatste laagje licht en gelijkmatig weg.',
          ],
          simpler: [
            'Denk aan een zandbak. Eerst schep je ruw het zand weg, daarna haal je met een lat het laatste laagje glad. Zo doet de boor het ruwe werk en haalt de ruimer het laatste laagje weg.',
          ],
          ask: ['r2'],
        },
        {
          id: 'tap',
          title: 'Schroefdraad tappen',
          teach: [
            'Tappen. Voor schroefdraad boor je eerst het kerngat: de maat van de schroef min de spoed (pitch), de afstand tussen twee gangen. Voor M8, met een spoed van 1,25 mm, is dat 8 − 1,25 = 6,75, en in de praktijk een boor van 6,8.\n\nDaarna snijdt een tap de draad. Taps breken makkelijk, vooral in een blind gat waar de spanen niet weg kunnen. Een gebroken tap in een bijna klaar werkstuk betekent vaak afkeur.',
          ],
          why: [
            'Een tap snijdt schroefdraad door materiaal weg te nemen. Het kerngat moet daarom net zo groot zijn als de kern van de schroef, anders blijft er te veel of te weinig materiaal voor de draad over.',
          ],
          simpler: [
            'Denk aan een schroef in een muurplug. Is het boorgat te groot, dan zit de plug los; is het te klein, dan krijg je de plug er niet in en breekt hij. Het gat voor de draad moet net passen.',
          ],
          ask: ['r0'],
        },
        {
          id: 'plate',
          title: 'Paspengaten en draadgaten',
          example: {
            kind: 'worked',
            text: 'Een stalen plaat krijgt twee paspengaten van Ø10 H7, voor pennen die de plaat precies op zijn plek zetten, en vier draadgaten M8.\n\nPaspengaten: aanboren, boren op Ø9,8, ruimen op Ø10 H7. Het gat moet tussen 10,000 en 10,015 mm meten. De ruimer haalt 0,2 mm op de diameter weg, binnen de 0,1 tot 0,3 die leveranciers aanraden.\n\nDraadgaten: aanboren, kerngat Ø6,8, tappen M8. Controle: een gaat/gaat-niet-pen Ø10 H7 voor de paspengaten, een draadkaliber (thread gauge) voor de M8. Vijf gereedschappen voor zes gaten.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Boor hem op negen-acht en ruim hem na, dan zit je midden in de H7. Rechtstreeks met een tienmillimeterboor zit je er zo een paar honderdsten boven.”',
      recall: [
        {
          q: 'Welk kerngat boor je voor M10, met een spoed van 1,5 mm, in mm?',
          number: 8.5,
          tolerance: 0.05,
          unit: 'mm',
          why: '10 − 1,5 = 8,5 mm.',
        },
        {
          q: 'Een gat Ø10 H7 meet 9,995 mm. Mag dat?',
          options: ['Ja, want dat is binnen een honderdste van de maat', 'Ja, want H7 geeft een band om de nominale maat heen', 'Nee, want H betekent dat het gat nooit kleiner mag zijn dan de nominale maat', 'Nee, want H7 laat alleen een kleiner gat toe'],
          answer: 'Nee, want H betekent dat het gat nooit kleiner mag zijn dan de nominale maat',
          why: 'De H in H7 zegt dat het gat nooit kleiner mag zijn dan de nominale maat. De band loopt dus alleen naar boven, van 10,000 tot 10,015 mm.',
        },
        {
          q: 'Hoe maak je een passend gat van Ø40 H7 voor een lager in een behuizing?',
          options: ['Met een tap, want die snijdt een nauwkeurig gat', 'Voorboren en kotteren met een verstelbare kotterkop', 'Met een spiraalboor van Ø40 op een laag toerental', 'Met een aanboorder en een goede koelvloeistofstroom'],
          answer: 'Voorboren en kotteren met een verstelbare kotterkop',
          why: 'Een grote boor is te onnauwkeurig voor 0,025 mm. Een kotterkop draait het gat uit met een fijn instelbare snijkant.',
        },
        {
          q: 'Wat is een passing?',
          options: ['De tolerantie van het gat zelf, zoals H7', 'Het bereik van maten dat één boor kan maken', 'Gat- en astoleranties samen: ze bepalen schuiven of persen', 'De manier waarop een werkstuk voor het boren wordt gespannen'],
          answer: 'Gat- en astoleranties samen: ze bepalen schuiven of persen',
          why: 'H7/g6 schuift, H7/p6 moet erin geperst worden. De twee codes samen vormen de passing.',
        },
        {
          q: 'Een pen moet vrij in een gat schuiven en er makkelijk weer uit komen. Welke passing kies je?',
          options: ['Een perspassing, zoals H7/p6', 'Een nog strakkere passing dan H7/p6, voor de zekerheid', 'Welke passing ook is goed, want de ruimer bepaalt de maat', 'Een spelingspassing, zoals H7/g6'],
          answer: 'Een spelingspassing, zoals H7/g6',
          why: 'Een spelingspassing laat de pen iets kleiner dan het gat, dus hij schuift. Bij een perspassing is de pen iets dikker dan het gat, dus hij moet erin geperst worden en blijft dan zitten.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke code of term aan wat hij betekent.',
          kind: 'match',
          pairs: [
            ['H7', 'Een gat dat niet kleiner mag zijn dan de nominale maat'],
            ['g6', 'Een spelingspassing: de pen schuift erin'],
            ['p6', 'Een perspassing: de pen moet erin geperst worden'],
            ['Gaat/gaat-niet-kaliber', 'De ene pen moet erin, de andere niet'],
          ],
          why: 'H7 is de gattolerantie, g6 geeft speling, p6 geeft een perspassing en het kaliber toetst zonder meten of het gat binnen de band zit.',
        },
        {
          q: 'Welke dingen kunnen misgaan bij tappen in een blind gat? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De tap breekt', 'Het kerngat wordt te groot door de tap', 'De spanen kunnen niet weg', 'Een bijna klaar werkstuk wordt afgekeurd', 'De spoed van de draad verandert'],
          answers: ['De tap breekt', 'De spanen kunnen niet weg', 'Een bijna klaar werkstuk wordt afgekeurd'],
          why: 'Taps breken makkelijk, vooral in een blind gat waar de spanen niet weg kunnen, en een gebroken tap in een bijna klaar werkstuk betekent vaak afkeur. Het kerngat en de spoed veranderen niet door tappen.',
        },
      ],
      situation: {
        scene: 'Een kwaliteitsengineer bij een machinebouwer laat je een bak afgekeurde frames zien: de paspennen gaan er niet in, of zitten los. Het gat staat op tekening als Ø10 H7.',
        ask: 'Wat vraag je?',
        model: 'Hoe wordt het gat nu gemaakt: alleen geboord, of geboord en geruimd? Met welke voorboormaat, dus hoeveel laten we over voor de ruimer? Hoe controleren we het bij de machine, met een gaat/gaat-niet-pen of met een schuifmaat? En welke pen gaat erin, voor een spelingspassing of een perspassing? Als we nu rechtstreeks op Ø10 boren, is boren op 9,8 en ruimen de eerste stap.',
        rubric: [
          'Vraagt naar de bewerkingsvolgorde: boren, ruimen',
          'Vraagt naar de meetmethode bij de machine',
          'Vraagt welke passing de tekening bedoelt',
        ],
      },
      sayIt: 'Leg een inkoper in 60 seconden uit wat H7 betekent en waarom een passend gat meer kost dan een boutgat.',
      terms: [
        { term: 'Passing', def: 'De combinatie van de toleranties van gat en as, die bepaalt of een deel schuift of vastzit.' },
        { term: 'H7', def: 'De meest gebruikte tolerantieklasse voor gaten (ISO 286): nooit kleiner dan nominaal, bij Ø10 tot 0,015 mm groter.' },
        { term: 'Kerngat', def: 'Het gat dat je boort voordat je tapt: schroefmaat min spoed, bijvoorbeeld 6,8 mm voor M8.' },
        { term: 'Tappen', def: 'Schroefdraad in een gat snijden met een tap.' },
        { term: 'Kotteren', def: 'Een voorgeboord gat uitdraaien op een nauwkeurige maat met een verstelbare kotterkop.' },
      ],
    },
    {
      id: 'eng.machining.deephole',
      gist: 'Boven zo’n 3 tot 5 × D draait diep boren om spaanafvoer; onder meer pikken, koeling door de spil en een kanonboor lossen dat op.',
      film: 'eng.machining.deephole',
      figure: 'eng.machining.drill',
      title: 'Diep boren: spanen eruit krijgen',
      pre: [
        {
          q: 'Waarom is een gat van 20 mm diep met Ø2 veel lastiger dan een gat van 20 mm diep met Ø20?',
          options: ['Omdat dunne boren meer kosten en de machine langzamer moet', 'Omdat de koelvloeistof in kleine gaten dunner is', 'Omdat de spil bij dunne boren langzamer moet draaien', 'Het dunne gat is tien keer zo diep als breed, dus de spanen kunnen er niet uit'],
          answer: 'Het dunne gat is tien keer zo diep als breed, dus de spanen kunnen er niet uit',
          why: '20 / 2 = 10 × D tegenover 20 / 20 = 1 × D. De verhouding diepte tot diameter beslist, niet de diepte zelf.',
        },
      ],
      parts: [
        {
          id: 'ld',
          title: 'De verhouding L/D',
          teach: [
            'Het getal dat bij diepe gaten alles bepaalt, is de diepte gedeeld door de diameter: L/D. Een gat van Ø6 en 90 mm diep is 15 × D.\n\nTot zo’n 3 tot 5 × D boort een gewone spiraalboor in één keer door. Daarboven raakt elke spaangroef vol, de spanen lopen vast, de punt wordt heet en de boor breekt of loopt scheef. Boven zo’n 10 × D spreken leveranciers van diepboren, met eigen technieken.',
          ],
          why: [
            'Een boor voert spanen af door zijn groeven. Hoe dieper het gat in verhouding tot de diameter, hoe langer die weg, en hoe eerder de groeven volstoppen.',
          ],
          simpler: [
            'Denk aan een milkshake door een rietje. Door een kort, wijd rietje stroomt alles vlot. Is het rietje lang en smal, dan blijft de dikke massa erin steken. Zo lopen de groeven van een boor dicht in een diep, smal gat.',
          ],
          ask: ['r1'],
        },
        {
          id: 'peck',
          title: 'Pikken en koeling door de spil',
          teach: [
            'Bij pikboren gaat de boor een stukje in, trekt zich terug om de spanen te lossen, en gaat weer verder. In G-code, de taal van het CNC-programma, is dat de boorcyclus G83. Het werkt met gewone boren, maar elke terugtrekking kost tijd.\n\nBij koeling door de spil krijgt een hardmetalen boor met koelkanalen koelvloeistof onder hoge druk door de spil en de boor heen. De vloeistof koelt de punt en spoelt de spanen langs de groeven naar buiten, vaak zonder te pikken.',
          ],
          why: [
            'Terugtrekken haalt de boor uit het gat, zodat de spanen uit de groeven kunnen vallen. Koeling door de spil duwt ze juist onder druk naar buiten, zonder dat de boor hoeft te stoppen.',
          ],
          simpler: [
            'Denk aan een zwabber. Na elk stuk vloer stop je om hem uit te spoelen, en dat kost tijd. Een zwabber die zichzelf schoonspoelt terwijl je doorgaat, scheelt al dat stoppen. Pikken is het stoppen en uitspoelen; koeling door de spil spoelt onderweg door.',
          ],
          ask: ['r0', 'r2', 'c0'],
        },
        {
          id: 'gun',
          title: 'Kanonboor en afweging',
          teach: [
            'Zulke boren halen volgens leveranciers zo’n 12 tot 30 × D, met eerst een korte boor voor een geleidegat (pilot hole). Nog dieper, of extreem recht, wordt het een kanonboor: een boor met één snijkant en een holle schacht. De koelvloeistof gaat met hoge druk door de schacht en neemt de spanen mee via een groef aan de buitenkant.\n\nDiep boren draait dus om spaanafvoer: de spanen eruit krijgen voordat ze vastlopen. De snede zelf is het probleem niet.',
            'Wat de procesengineer afweegt: pikken met een goedkope boor op een machine zonder koeling door de spil, of een dure hardmetalen boor die in één keer doorboort maar een machine met hogedrukkoeling vraagt. Bij een paar stuks wint vaak pikken; bij series meestal koeling door de spil.\n\nKijk ook in de spanenbak: lange slierten of blauw verkleurde spanen betekenen dat de afvoer of de koeling tekortschiet.',
          ],
          why: [
            'Een kanonboor heeft maar een snijkant en volgt zijn eigen gat. Vloeistof onder hoge druk gaat door de holle schacht naar de punt en neemt de spanen mee naar buiten via de groef.',
            'Een goedkope boor met pikken betaalt in tijd per gat. Een dure boor met hogedrukkoeling betaalt vooraf in gereedschap en machine, en wint die tijd terug als er veel stuks zijn.',
          ],
          simpler: [
            'Denk aan iemand die een put boort met een holle buis. Water gaat door de buis omlaag en perst de modder langs de buitenkant omhoog. Zo blijft de bodem schoon, ook als het gat heel diep wordt.',
            'Denk aan een klusser die zo nu en dan een gat in de muur boort: een goedkope handboor is prima. Een aannemer die voortdurend gaten boort, koopt een duur apparaat dat sneller werkt.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'block',
          title: 'Een hydraulisch blok',
          example: {
            kind: 'faded',
            text: 'Een hydraulisch blok krijgt per stuk één gat van Ø6 en 90 mm diep (15 × D); 10.000 stuks per jaar. Optie A: een HSS-boor, pikboren in stappen van 6 mm. Aangenomen voedingssnelheid 100 mm/min: 90 / 100 = 0,9 minuut = 54 seconden snijden. Plus 15 keer terugtrekken en weer insteken, elk zo’n 2 seconden: 30 seconden. Samen 84 seconden.\n\nOptie B: een hardmetalen boor met koeling door de spil, op een aangenomen 400 mm/min, zonder pikken. Het korte geleidegat laten we buiten beschouwing.',
            ask: 'Hoe lang duurt optie B per gat, en hoeveel uur per jaar scheelt het?',
            reveal: 'B: 90 / 400 = 0,225 minuut = 13,5 seconden. Verschil: 84 − 13,5 = 70,5 seconden per gat; × 10.000 = 705.000 seconden = 196 uur per jaar.\n\nDaar staan tegenover: een duurdere boor, een machine met koeling door de spil of een ombouw, en het geleidegat. Bij 196 uur per jaar is dat meestal snel terugverdiend. Vraag wel of de machine die druk echt haalt aan de boor, en of de koelvloeistof goed gefilterd wordt.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Vijftien keer D met een HSS-boor, dan sta je de hele dag te pikken. Zet er een boor met interne koeling in, dan gaat hij er in één keer doorheen.”',
      recall: [
        {
          q: 'Waarom maakt pikboren een diep gat trager dan boren zonder pikken?',
          options: ['De boor draait bij het pikken veel langzamer', 'Elke keer terugtrekken en weer insteken kost tijd zonder te snijden', 'De spanen worden bij het pikken dikker en zwaarder', 'Pikken vraagt een zwaardere spil en meer vermogen'],
          answer: 'Elke keer terugtrekken en weer insteken kost tijd zonder te snijden',
          why: 'Tijdens elke terugtrekking snijdt de boor niet. Bij een diep gat zijn dat veel pikken, en al die stilstand tikt aan.',
        },
        {
          q: 'Een gat is 4 × D diep. Wat heeft een gewone spiraalboor meestal nodig?',
          options: ['Niets bijzonders: hij gaat in één keer door', 'Een kanonboor, want 4 × D is al dieptegatboren', 'Pikken in kleine stappen, want de spanen lopen vast vanaf 2 × D', 'Eerst een ruimer, om het gat open te maken voor het boren'],
          answer: 'Niets bijzonders: hij gaat in één keer door',
          why: 'Tot ongeveer 3 à 5 × D kunnen de groeven de spanen nog afvoeren, dus een gewone spiraalboor gaat in één keer door. Daarboven lopen de spanen vast, en daar komen pikken en koeling om de hoek kijken.',
        },
        {
          q: 'Wat is het belangrijkste werk van koeling door de spil bij diep boren?',
          options: ['De machinetafel schoonhouden na de snede', 'De boor op een hogere snijsnelheid laten draaien', 'De punt koelen en de spanen het gat uit spoelen', 'De belasting op de spillagers verlagen'],
          answer: 'De punt koelen en de spanen het gat uit spoelen',
          why: 'De druk duwt de vloeistof tot aan de punt en de spanen langs de groeven naar buiten.',
        },
        {
          q: 'Een gat moet 40 × D diep en heel recht worden. Waar denk je aan?',
          options: ['Een langere spiraalboor zonder pikken', 'Een kanonboor met hogedrukkoeling', 'Een hardmetalen spiraalboor met extra voeding', 'Een centreerboor gevolgd door een ruimer'],
          answer: 'Een kanonboor met hogedrukkoeling',
          why: '40 × D is voorbij wat de meeste spiraalboren halen; een kanonboor is gemaakt voor heel diepe, rechte gaten.',
        },
        {
          q: 'Een klant bestelt een kleine serie met hetzelfde diepe gat, op een machine zonder koeling door de spil. Wat is meestal het slimste?',
          options: ['Eerst een machine met hogedrukkoeling kopen', 'De HSS-boor zonder pikken in een keer laten doorboren', 'Pikken met een goedkope boor en de extra tijd accepteren', 'De diameter van het gat groter maken'],
          answer: 'Pikken met een goedkope boor en de extra tijd accepteren',
          why: 'Bij een kleine serie telt de tijdwinst van dure koeling niet op. Zonder pikken lopen de groeven vol en breekt de boor.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke techniek aan wat hij doet.',
          kind: 'match',
          pairs: [
            ['Pikboren', 'De boor trekt terug om spanen te lossen'],
            ['Koeling door de spil', 'Vloeistof onder druk spoelt de spanen weg'],
            ['Kanonboor', 'Een snijkant en een holle schacht voor heel diepe gaten'],
            ['Geleidegat', 'Een kort gat dat de lange boor in het spoor zet'],
          ],
          why: 'Pikken lost de spanen door te stoppen, koeling door de spil spoelt ze weg, een kanonboor is gemaakt voor extreem diep en een geleidegat geeft de boor een goed begin.',
        },
        {
          q: 'Waaraan zie je in de spanenbak dat de spaanafvoer of koeling tekortschiet? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Kleine, losse spanen', 'Lange slierten', 'Glanzende, schone spanen', 'Blauw verkleurde spanen', 'Een grote hoop spanen'],
          answers: ['Lange slierten', 'Blauw verkleurde spanen'],
          why: 'Lange slierten laten zien dat de spanen niet breken en blauwe spanen dat het gat te heet is geweest. Losse spaantjes en een hoop zijn normaal.',
        },
      ],
      situation: {
        scene: 'Bij een maker van hydraulische blokken breken op één bewerkingscentrum elke week een paar boren in de lange olieboringen. De teamleider wil de pikstap kleiner zetten, “dan breken ze niet meer”.',
        ask: 'Wat vraag je voordat de pikstap wordt aangepast?',
        model: 'Wat is de L/D van die boringen, en welke boor zit erin: HSS, of hardmetaal met koelkanalen? Heeft de machine koeling door de spil, en welke druk komt er echt aan bij de boor? Hoe zien de spanen eruit? Een kleinere pikstap kost bij elk gat tijd. Als de spanen het probleem zijn, is koeling door de spil vaak de echte oplossing, en die kunnen we doorrekenen.',
        rubric: [
          'Vraagt naar L/D en het type boor',
          'Vraagt naar koeling door de spil en de echte druk',
          'Benoemt dat een kleinere pikstap cyclustijd kost en rekent het alternatief door',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit waarom diepe gaten om spaanafvoer draaien, en wanneer koeling door de spil zich terugverdient.',
      terms: [
        { term: 'Pikboren', def: 'Boren in stapjes: de boor trekt zich steeds terug om de spanen te lossen (cyclus G83).' },
        { term: 'Koeling door de spil', def: 'Koelvloeistof onder hoge druk door de spil en de boor naar de punt, die de spanen naar buiten spoelt.' },
        { term: 'Kanonboor', def: 'Een boor met één snijkant en een holle schacht voor heel diepe, rechte gaten, met koelvloeistof onder hoge druk.' },
        { term: 'Spaanafvoer', def: 'Het afvoeren van de spanen uit het gat; bij diep boren het hoofdprobleem.' },
      ],
    },
    {
      id: 'eng.machining.holequality',
      gist: 'Een gat met de goede maat kan op de verkeerde plek zitten; positie is een diameter, dus check of de CMM diameter of straal rapporteert.',
      figure: 'eng.machining.drill',
      title: 'Gatkwaliteit: positie en haaksheid',
      pre: [
        {
          q: 'Een gat zit 0,03 mm naar rechts en 0,04 mm naar boven van zijn exacte plek. Hoe ver zit het hart van het gat van die plek af?',
          options: ['0,07 mm', '0,05 mm', '0,01 mm', '0,12 mm'],
          answer: '0,05 mm',
          why: 'Pythagoras: √(0,03² + 0,04²) = √0,0025 = 0,05 mm.',
        },
      ],
      parts: [
        {
          id: 'tol',
          title: 'Positietolerantie',
          teach: [
            'Een gat kan de goede maat hebben en toch op de verkeerde plek zitten. Daarvoor heeft de tekening een positietolerantie volgens ISO 1101, de norm voor vorm- en plaatstoleranties: een kader met het teken ⌖, bijvoorbeeld Ø0,1, en de referentievlakken A, B en C (datums): de vlakken waarvandaan je meet.\n\nDe exacte plek staat er als theoretisch exacte maat: een maat in een rechthoekje, zonder eigen tolerantie. De as van het gat moet binnen een cilinder van Ø0,1 rond die exacte plek liggen.',
          ],
          why: [
            'De tolerantie legt een cilinder rond de exacte plek en kijkt alleen naar waar de as van het gat loopt. De maat van het gat zelf doet er daarbij niet toe.',
          ],
          simpler: [
            'Denk aan een dartbord. Het maakt niet uit hoe dik de pijl is; alleen telt waar de punt zit ten opzichte van het midden. Een positietolerantie is zo’n cirkel rond het doel, en het hart van het gat moet erin vallen.',
          ],
          ask: ['r1'],
        },
        {
          id: 'calc',
          title: 'Afstand of positie?',
          teach: [
            'Een meetmachine (CMM) meet de afwijking in X en Y en rekent de positie uit: 2 × √(dx² + dy²). De factor 2 zit erin omdat de tolerantie een diameter is. Een gat dat 0,03 en 0,04 mm verschoven zit, ligt 0,05 mm van de exacte plek: positie 0,10.\n\nValkuil: sommige rapporten geven de afstand tot de exacte plek (een straal), andere de positie als diameter. Een afstand van 0,06 mm is positie 0,12, dus buiten een tolerantie van Ø0,1.',
          ],
          why: [
            'De tolerantie is een diameter, de gemeten afwijking is een afstand vanaf het midden. Een afstand is een straal, en een straal is de helft van een diameter. Daarom wordt hij verdubbeld.',
          ],
          simpler: [
            'Denk aan een pannenkoek op een bord. Je meet hoe ver hij van het midden ligt, de straal. Wil je weten hoe breed de cirkel is waarin hij mag liggen, dan moet je die afstand naar beide kanten rekenen.',
          ],
          pictures: [
            { id: 'eng.machining.holequality.position', alt: 'Dezelfde verschuiving als afstand en als positie: 0,03 en 0,04 mm is een afstand van 0,05 mm en positie 0,10; een afstand van 0,06 mm is positie 0,12.' },
          ],
          ask: ['r0', 'r3', 'c0'],
        },
        {
          id: 'causes',
          title: 'Waarom verschuift een gat?',
          teach: [
            'Haaksheid zegt of het gat recht staat: de as moet loodrecht op referentievlak A staan, binnen bijvoorbeeld een cilinder van Ø0,05 over de diepte. Een boor die op een schuin of ruw oppervlak begint, kan scheef weglopen.\n\nOorzaken van een verschoven positie: een boor die zonder aanboren wegloopt, een grote uitsteeklengte, een mal die niet goed positioneert, een verkeerde offset (een opgeslagen correctiewaarde), en een machine die opwarmt. Opwarmen herken je doordat alle gaten in de loop van de dag langzaam dezelfde kant op schuiven.',
          ],
          why: [
            'Een boor die op een schuin of ruw oppervlak begint, wijkt af. Warmte laat de machine groeien, dus alle gaten schuiven in de loop van de werkdag dezelfde kant op.',
          ],
          simpler: [
            'Denk aan een stalen brug in de zon. Hij wordt warm en wordt langer, waardoor het uiteinde langzaam opschuift. Zo schuiven de gaten mee met een machine die opwarmt.',
          ],
          pictures: [
            { id: 'eng.machining.holequality.causes', alt: 'Oorzaken van een verschoven positie: een boor die wegloopt, een grote uitsteeklengte, een mal die niet goed positioneert, een verkeerde offset en een machine die opwarmt.' },
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'manager',
          title: 'Wat de manager vraagt',
          teach: [
            'Wat de manager weegt. Positie meet je op de CMM; bij series vaak ook met een functioneel kaliber aan de lijn: een plaat met pennen op de exacte plekken, waar het deel op moet passen. Een capabel proces gebruikt maar een deel van de tolerantie; dat meet je met Cpk (hoe ruim de spreiding binnen de tolerantie past), uit de module over kwaliteit.\n\nGoede vragen: welk deel van de tolerantie gebruiken we nu? Rapporteert de CMM diameter of straal? Schuiven de gaten mee met de temperatuur van de machine?',
          ],
          why: [
            'Een functioneel kaliber toont of het deel past, een CMM laat zien hoeveel van de tolerantie al op is. Met die twee antwoorden weet je of het proces ruimte heeft of op de rand zit.',
          ],
          simpler: [
            'Denk aan de incheckbalie van een luchthaven. Een maatbak laat zien of een tas past; de weegschaal laat zien hoe dicht je bij de grens zit. Zo vullen kaliber en meetmachine elkaar aan.',
          ],
          ask: ['r4'],
        },
        {
          id: 'pump',
          title: 'Een pompdeksel',
          example: {
            kind: 'faded',
            text: 'Een pompdeksel heeft vier boutgaten met positie Ø0,1 ten opzichte van A, B en C. De CMM meldt dat gat 3 op 0,04 mm van de exacte plek zit: een afstand, nog geen positie.\n\nIn de ochtend lagen alle gaten binnen een positie van 0,03. In de middag schuiven ze allemaal dezelfde kant op.',
            ask: 'Is gat 3 nog goed, hoeveel van de tolerantie is gebruikt, en wat zegt het patroon?',
            reveal: 'De positie is twee keer de afstand: 2 × 0,04 = 0,08 mm. Nog goed, maar 80% van de tolerantie is op.\n\nAlle gaten die in de loop van de dag dezelfde kant op schuiven, wijzen naar warmte: de machine groeit als hij opwarmt. Vraag of er een opwarmprogramma draait, of de machine thermisch compenseert, en of een tastermeting, waarbij de machine het werkstuk met een taster aanraakt, het nulpunt tussendoor kan bijstellen.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Maat is goed, positie niet. ’s Middags lopen ze allemaal twee honderdsten naar rechts; dat is de machine die warm wordt.”',
      recall: [
        {
          q: 'Waarom wordt de afstand van het gat tot de exacte plek verdubbeld om de positie te krijgen?',
          options: ['De afstand is een straal, terwijl de tolerantie een diameter is', 'De CMM meet maar de helft van het gat zelf', 'Een dubbele meting is veiliger voor de positie van het gat', 'Een boor wijkt aan twee kanten af, dus de positie loopt dubbel op'],
          answer: 'De afstand is een straal, terwijl de tolerantie een diameter is',
          why: 'De gemeten afstand loopt van het midden naar het hart van het gat, een straal. Positie wordt als diameter gegeven, dus 2 × de afstand.',
        },
        {
          q: 'Wat betekent een positietolerantie van Ø0,1?',
          options: ['Het gat mag 0,1 mm groter zijn dan de nominale maat', 'Het gat mag 0,1 mm dieper zijn dan de tekening zegt', 'De as van het gat moet binnen een cilinder van Ø0,1 rond de exacte plek liggen', 'Het gat mag 0,1 mm naar welke kant dan ook schuiven'],
          answer: 'De as van het gat moet binnen een cilinder van Ø0,1 rond de exacte plek liggen',
          why: 'De tolerantie is een diameter: het hart mag hooguit 0,05 mm van de exacte plek liggen, in elke richting.',
        },
        {
          q: 'Gaten op een bewerkingscentrum schuiven in de loop van de dag langzaam allemaal dezelfde kant op. Wat is de waarschijnlijkste oorzaak?',
          options: ['De machine die opwarmt', 'Een versleten boor', 'Een fout in de tekening', 'Een te lage snijsnelheid'],
          answer: 'De machine die opwarmt',
          why: 'Een langzame, gelijke verschuiving van alle gaten past bij warmte; een versleten boor geeft eerder maat- en oppervlakteproblemen.',
        },
        {
          q: 'Een CMM-rapport geeft een afstand van 0,07 mm tot de exacte plek, tegen een positietolerantie van Ø0,1. Goed of fout?',
          options: ['Goed, 0,07 mm is minder dan de tolerantie van 0,1', 'Goed, positie telt niet bij boutgaten', 'Dat kun je niet zeggen zonder de maat van het gat', 'Fout: als diameter is dat 0,14, meer dan 0,1'],
          answer: 'Fout: als diameter is dat 0,14, meer dan 0,1',
          why: 'De positie is 2 × de afstand: 2 × 0,07 = 0,14, buiten Ø0,1.',
        },
        {
          q: 'Een gat zit net buiten de positietolerantie. Welke vraag levert de manager het meeste op?',
          options: ['Wie heeft de boor van dit gat het laatst geslepen, en wanneer?', 'Waarom is de positietolerantie niet gewoon veel groter?', 'Wat kost een nieuwe CMM met een betere taster?', 'Welk deel van de tolerantie gebruiken we, en schuiven de gaten mee met warmte?'],
          answer: 'Welk deel van de tolerantie gebruiken we, en schuiven de gaten mee met warmte?',
          why: 'Die vraag wijst naar de ruimte in het proces en naar warmte als oorzaak. De andere vragen zoeken een schuldige of een andere tolerantie, maar lossen de oorzaak niet op.',
        },
        {
          q: 'Een nieuwe leverancier levert CMM-rapporten waarin elk gat precies de helft is van wat jouw eigen meting geeft. Wat is de waarschijnlijkste verklaring?',
          options: ['Zijn machine is tweemaal zo nauwkeurig als de jouwe in het boren van gaten', 'Zijn rapport toont de afstand tot de exacte plek, het jouwe de positie als diameter', 'Hij boort de gaten op een andere plek dan op de tekening staat', 'Zijn tekening heeft een andere maat voor de gaten in het rapport'],
          answer: 'Zijn rapport toont de afstand tot de exacte plek, het jouwe de positie als diameter',
          why: 'Een afstand is een straal en de positie een diameter, dus de helft van de positie. Controleer dus altijd wat het rapport rapporteert.',
        },
      ],
      practice: [
        {
          q: 'Zet de stappen om de positie van een gat te bepalen in de goede volgorde.',
          kind: 'order',
          items: ['Meet de afwijking in X en in Y', 'Bereken de afstand tot de exacte plek', 'Verdubbel de afstand tot een diameter', 'Vergelijk met de positietolerantie'],
          why: 'Eerst meet je dx en dy, daaruit volgt de afstand, die verdubbel je tot de positie en dan leg je hem naast de tolerantie.',
        },
        {
          q: 'Wat kan de positie van een gat laten verschuiven? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een boor die wegloopt', 'Een grote uitsteeklengte', 'Een te strakke positietolerantie op de tekening', 'Een verkeerde offset', 'Een mal die niet goed positioneert'],
          answers: ['Een boor die wegloopt', 'Een grote uitsteeklengte', 'Een verkeerde offset', 'Een mal die niet goed positioneert'],
          why: 'Wegloop, uitsteeklengte, offsets en een slechte mal verschuiven allemaal het hart van het gat. De dikte van een tekeningslijn doet niets op de machine.',
        },
      ],
      situation: {
        scene: 'Escalatieoverleg bij een toeleverancier: de klant keurt een partij frames af op de positie van vier boutgaten. Volgens de eigen CMM zijn ze goed. De kwaliteitsmanager vraagt jou het gesprek met de klant voor te bereiden.',
        ask: 'Welke vragen zet je op de agenda?',
        model: 'Rapporteren beide meetmachines de positie als diameter, of als afstand? Meten we vanaf dezelfde referentievlakken A, B en C, en spannen we het frame op dezelfde manier op? Hoeveel van de tolerantie gebruiken onze gaten, ook als we goed meten? En is er een patroon in de tijd of per malpositie, zoals opwarmen? Laten we vijf frames aan beide kanten meten met hetzelfde meetplan.',
        rubric: [
          'Vraagt naar diameter tegenover afstand in het rapport',
          'Vraagt naar dezelfde referentievlakken en opspanning bij het meten',
          'Vraagt naar het gebruikte deel van de tolerantie en naar patronen in de tijd',
        ],
      },
      sayIt: 'Leg een accountmanager in 60 seconden uit waarom een gat de goede maat kan hebben en toch afgekeurd wordt.',
      terms: [
        { term: 'Positietolerantie', def: 'Hoe ver de as van een gat van zijn exacte plek mag liggen, als diameter van een cilinder rond die plek (ISO 1101).' },
        { term: 'Theoretisch exacte maat', def: 'Een maat in een rechthoekje op tekening, zonder eigen tolerantie: de exacte plek waar de positietolerantie omheen ligt.' },
        { term: 'Haaksheid', def: 'Hoe loodrecht een gat of vlak op een referentievlak staat, binnen een tolerantiezone.' },
        { term: 'Functioneel kaliber', def: 'Een meetmal met pennen op de exacte plekken: past het deel erop, dan is de positie goed.' },
      ],
    },
    {
      id: 'eng.machining.cnc',
      gist: 'CNC voert een G-code-programma uit; de meeste crashes en afgekeurde eerste stukken komen door verkeerde offsets, dus meet het eerste stuk volledig.',
      film: 'eng.machining.cnc',
      figure: 'eng.machining.gcode',
      title: 'CNC: de basis',
      pre: [
        {
          q: 'Na een omstelling (de machine ombouwen voor een nieuwe order) meet de insteller, die de machine klaarmaakt, het eerste stuk voordat de serie draait. Waarom?',
          options: ['Het is vooral een eis van de klant en geen echte noodzaak', 'Om te controleren of de machine genoeg koelvloeistof heeft voor de serie', 'Zodat de operator het programma op het eerste stuk kan leren', 'Eén verkeerde instelling, gereedschap of programmaregel kan de hele serie verpesten'],
          answer: 'Eén verkeerde instelling, gereedschap of programmaregel kan de hele serie verpesten',
          why: 'Een machine doet precies wat je zegt. Eén fout getal in een omstelling herhaalt zich op elk stuk tot iemand het controleert.',
        },
      ],
      parts: [
        {
          id: 'cnc',
          title: 'Machine, assen en G-code',
          teach: [
            'CNC (computer numerical control) betekent dat een computer de motoren van de machine aanstuurt, volgens een programma. De spil is de draaiende as die het werkstuk (draaibank) of het gereedschap (freesmachine) vasthoudt, aangedreven door een motor van meestal 10 tot 40 kW.\n\nOp een draaibank bepaalt X de diameter en loopt Z langs de spil. Op een freesmachine bewegen X en Y de tafel en beweegt Z de spil op en neer; een vierde en vijfde as draaien het werkstuk of de spilkop.',
            'Het programma is G-code: een lijst korte commando’s. G00 is een ijlgang (snel verplaatsen, niet snijden), G01 een rechte snede, G02 en G03 cirkelbogen. M03 start de spil, M08 de koeling (de koelvloeistof), M06 wisselt het gereedschap. F is de voeding (hoe snel het gereedschap opschuift), S het toerental van de spil, T het gereedschap.\n\nDe meeste programma’s maak je in CAM-software (computer-aided manufacturing), die het 3D-model van het onderdeel omzet in G-code. Dat gaat naar de besturing, de computer op de machine (Fanuc, Siemens, Heidenhain).',
          ],
          why: [
            'De besturing leest het programma regel voor regel en zet elke regel om in beweging van de motoren. De assen hebben vaste richtingen, dus een code als X of Z betekent op elke machine hetzelfde.',
            'CAM-software rekent uit waar de snijkant moet lopen en schrijft dat uit als regels G-code. De besturing hoeft zelf niets te bedenken, hij voert alleen de lijst uit.',
          ],
          simpler: [
            'Denk aan een pianola. De papieren rol met gaatjes bepaalt welke toets wanneer wordt aangeslagen. De machine doet alleen wat de rol voorschrijft. Zo is de G-code de rol voor de machine.',
            'Denk aan een choreograaf die de danspassen opschrijft, waarna de dansers ze uitvoeren. De CAM-software schrijft het pad op, de besturing is de danser die het uitvoert.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'zero',
          title: 'Nulpunten en offsets',
          teach: [
            'Nulpunten. Het machinenulpunt is een vaste thuispositie. Het werkstuknulpunt (G54) vertelt de machine waar het werkstuk op de tafel ligt. Een gereedschapscorrectie bewaart de lengte en radius van een gereedschap, want elk gereedschap steekt anders uit.\n\nDe insteller meet die getallen en typt ze in; samen heten ze de offsets. De meeste crashes (gereedschap raakt werkstuk of klemmen) en afgekeurde eerste stukken komen door verkeerde offsets, niet door verkeerde programma’s.',
          ],
          why: [
            'De machine weet alleen waar haar eigen as staat, niet waar het werkstuk ligt of hoe lang het gereedschap is. Die twee getallen worden met de hand gemeten en ingetypt, dus daar sluipen de fouten in.',
          ],
          simpler: [
            'Denk aan een navigatie-app. Hij weet waar de satelliet je ziet, maar niet dat je voor het verkeerde huisnummer staat als jij het adres verkeerd intypt. Zo vertrouwt de machine op de ingetypte offsets.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'first',
          title: 'De eerste-stukcontrole',
          teach: [
            'Vóór de eerste snede laat een zorgvuldige insteller een nieuw programma in enkelregel lopen (één regel per druk op de knop), met de ijlgang langzamer gezet en een hand op de stopknop.\n\nDan de eerste-stukcontrole: na elke omstelling, programmawijziging of gereedschapswissel meet je het eerste stuk volledig voordat de serie draait. Veel bedrijven controleren ook het laatste stuk. Het kost 10 tot 20 minuten en kan een serie van 200 foute stukken voorkomen.',
          ],
          why: [
            'Een fout in instelling, gereedschap of programma herhaalt zich op elk stuk van de serie. Meet je het eerste stuk meteen, dan gaat hooguit dat ene stuk verloren in plaats van de hele serie.',
          ],
          simpler: [
            'Denk aan een kok die een lepel soep proeft voordat de hele pan wordt opgediend. Zit er te veel zout in, dan merk je dat meteen en is niet de hele pan verpest.',
          ],
          ask: ['r0', 'c1'],
        },
        {
          id: 'master',
          title: 'De masterversie',
          teach: [
            'Waar engineers over steggelen: wijzigingen aan de machine. Als een insteller een programma op de besturing repareert en die fix komt nooit terug in het CAM-bestand, keert de oude fout terug bij de volgende herhaalorder.\n\nGoede vragen: is dit programma beproefd, dus al eerder zonder problemen gedraaid? Waar staat de masterversie? Hoeveel crashes vorig jaar, en wat kostten ze? Een spilcrash kan €5.000 tot €30.000 aan reparatie kosten, plus dagen tot weken stilstand.',
          ],
          why: [
            'Een fix die alleen op de besturing is gemaakt, staat niet in het CAM-bestand. Bij de volgende order wordt het programma opnieuw uit CAM gegenereerd, en dan komt de oude fout terug.',
          ],
          simpler: [
            'Denk aan een gebruiksaanwijzing waarin je een fout met de hand verbetert, terwijl de fabriek hetzelfde boekje opnieuw laat drukken. De verbetering is weg zodra de nieuwe oplage komt.',
          ],
          ask: ['r4'],
        },
        {
          id: 'flange',
          title: 'Een verkeerde boorlengte',
          example: {
            kind: 'worked',
            text: 'Een insteller begint aan een order van 200 flenzen. Hij zet G54 door de bek van de bankschroef (een klem met twee bekken) af te tasten met een taster, een meetpen in de spil.\n\nVoor gereedschap 5, een boor, typt hij een lengte van 112,43 mm in plaats van 121,43. De machine denkt dat de boor 9 mm korter is dan hij is, dus hij boort 9 mm dieper.\n\nDe eerste-stukcontrole vindt een gat dat 9 mm te diep is: één stuk afgekeurd, €35. Zonder die controle: 200 × €35 = €7.000 afkeur, en als het gat net boven een dunne bodem moet stoppen, misschien een gebroken boor en een beschadigde mal (de houder die voor dit werkstuk gemaakt is).',
          },
          film: true,
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Eerste stuk is goed, serie mag draaien. Maar check de lengte van T5 de volgende keer even dubbel, dat is de tweede tikfout deze maand.”',
      recall: [
        {
          q: 'Midden in een serie wisselt een insteller een versleten gereedschap voor een nieuw van hetzelfde type. Wat doet een zorgvuldig bedrijf met het volgende stuk?',
          options: ['Niets bijzonders, want het gereedschap is van hetzelfde type', 'Het laatste stuk van de serie meten', 'Het volledig meten voordat de serie doorgaat', 'Het werkstuknulpunt G54 opnieuw zetten en opnieuw beginnen'],
          answer: 'Het volledig meten voordat de serie doorgaat',
          why: 'Een nieuw gereedschap kan net anders zitten en de lengte wordt met de hand ingevoerd. Na elke gereedschapswissel meet je het eerste stuk volledig, zodat een fout één stuk kost in plaats van de rest van de serie.',
        },
        {
          q: 'Wat vertelt G54 aan de machine?',
          options: ['Het toerental van de spil', 'Waar het werkstuk zit: het werkstuknulpunt', 'Welk gereedschap hij moet gebruiken', 'Dat de koeling aan moet'],
          answer: 'Waar het werkstuk zit: het werkstuknulpunt',
          why: 'G54 is het eerste werkstuknulpunt: het nulpunt van het onderdeel op de tafel.',
        },
        {
          q: 'Wat stuurt de X-as op een CNC-draaibank?',
          options: ['De lengte langs de spil', 'Het toerental', 'De diameter', 'De gereedschapswissel'],
          answer: 'De diameter',
          why: 'X beweegt de beitel naar het hart toe of ervan af; Z loopt langs de spil.',
        },
        {
          q: 'Wat is de meest voorkomende oorzaak van een afgekeurd eerste stuk na een omstelling?',
          options: ['Een verkeerd werkstuknulpunt of gereedschapscorrectie', 'Een bug in de CAM-software', 'Verkeerd materiaal', 'Een versleten spillager (het lager waarin de spil draait)'],
          answer: 'Een verkeerd werkstuknulpunt of gereedschapscorrectie',
          why: 'Offsets worden bij elke omstelling met de hand gemeten en ingetypt; beproefde programma’s kloppen meestal.',
        },
        {
          q: 'Een manager vraagt hoe je het crashrisico van een programma beoordeelt voordat het op de machine draait. Welke vraag zegt het meest?',
          options: ['Wie heeft het programma geschreven, en hoe lang programmeert die al?', 'Hoeveel regels code heeft het programma?', 'Is het beproefd: heeft het eerder zonder problemen gedraaid, en waar staat de master?', 'Welk besturingsmerk draait het programma?'],
          answer: 'Is het beproefd: heeft het eerder zonder problemen gedraaid, en waar staat de master?',
          why: 'Een programma dat eerder zonder problemen heeft gedraaid, is al op de machine getest, en één masterversie voorkomt dat oude fouten terugkomen. Lengte, schrijver en besturingsmerk zeggen weinig over het risico.',
        },
        {
          q: 'Een insteller typt de lengte van een nieuw gereedschap bij een offset een paar millimeter te lang. Wat doet de machine?',
          options: ['De machine meldt een fout zodra het gereedschap gaat bewegen', 'De machine meet het gereedschap bij de eerste snede en corrigeert zichzelf', 'De machine gaat te diep en botst op het werkstuk', 'De machine denkt dat het gereedschap langer is en stopt voor het werkstuk'],
          answer: 'De machine denkt dat het gereedschap langer is en stopt voor het werkstuk',
          why: 'De machine vertrouwt op de ingetypte lengte. Is die te lang, dan stopt de besturing de spil te hoog, zodat het gereedschap lucht snijdt of het werkstuk maar net raakt.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke code of letter aan zijn betekenis.',
          kind: 'match',
          pairs: [
            ['G00', 'Ijlgang, snel verplaatsen zonder te snijden'],
            ['G01', 'Rechte snede op voeding'],
            ['M06', 'Gereedschap wisselen'],
            ['S', 'Toerental van de spil'],
          ],
          why: 'G00 verplaatst zonder te snijden, G01 snijdt rechtdoor, M06 wisselt het gereedschap en S zet het toerental.',
        },
        {
          q: 'Zet in de goede volgorde wat een zorgvuldige insteller na een omstelling doet.',
          kind: 'order',
          items: ['Nulpunt en gereedschapscorrecties meten en invoeren', 'Het programma in enkelregel draaien met trage ijlgang', 'Het eerste stuk volledig meten', 'De serie starten'],
          why: 'Eerst de offsets goed zetten, dan het programma veilig proefdraaien, dan het eerste stuk controleren en pas daarna de serie.',
        },
      ],
      situation: {
        scene: 'Je bent bij een loonbedrijf, een bedrijf dat kleine series op bestelling verspaant voor veel klanten. Eén op de vier omstellingen levert een afgekeurd eerste stuk op. De productiemanager wil de CAM-programmeurs op cursus sturen.',
        ask: 'Wat vraag je voordat die cursus geboekt wordt?',
        model: 'Wat waren de oorzaken van de laatste 20 afgekeurde eerste stukken: programmafouten, offsets, verkeerd gereedschap, problemen met de opspanning? Als het meeste handmatig ingetypte offsets zijn, helpt een cursus voor de programmeurs niet; het werkstuk aftasten en gereedschap voorinstellen op een apart meetapparaat buiten de machine misschien wel. Kunnen we deze week met de instellers de afkeurbonnen doorlopen?',
        rubric: [
          'Vraagt naar de echte oorzaken van afgekeurde eerste stukken',
          'Vraagt zich af of de programmeurs de juiste doelgroep zijn',
          'Stelt voor de instellers erbij te betrekken en naar offsetfouten te kijken',
        ],
      },
      sayIt: 'Leg een nieuwe planner in 60 seconden uit wat een omstelling op een CNC inhoudt en waarom het eerste stuk gecontroleerd wordt.',
      terms: [
        { term: 'Spil', def: 'De draaiende as die het werkstuk (draaibank) of het gereedschap (freesmachine) vasthoudt.' },
        { term: 'G-code', def: 'De programmeertaal van CNC-machines: bewegingen, toerentallen, gereedschapswissels.' },
        { term: 'Werkstuknulpunt', def: 'G54 en verwanten: vertelt de machine waar het nulpunt van het werkstuk ligt.' },
        { term: 'Gereedschapscorrectie', def: 'De opgeslagen lengte en radius van elk gereedschap.' },
        { term: 'Eerste-stukcontrole', def: 'Volledige controle van het eerste stuk na een omstelling, voordat de serie draait.' },
        { term: 'Beproefd', def: 'Een programma dat al eerder zonder problemen gedraaid heeft.' },
      ],
    },
    {
      id: 'eng.machining.gcode',
      gist: 'Lees G-code regel voor regel met de vraag waar het gereedschap nu staat en heen gaat; let op modale codes, G90 tegenover G91 en ijlgangen.',
      film: 'eng.machining.gcode',
      figure: 'eng.machining.gcode',
      title: 'Een G-code-programma lezen',
      pre: [
        {
          q: 'Regel N60 van een programma zegt G01 Z-3 F150. Regel N70 zegt alleen Y40. Hoe beweegt het gereedschap op regel N70?',
          options: ['Als ijlgang, want er staat geen G-code', 'Als rechte snede op voeding, want G01 blijft actief', 'Het beweegt helemaal niet', 'De besturing stopt met een alarm'],
          answer: 'Als rechte snede op voeding, want G01 blijft actief',
          why: 'G01 blijft actief tot een andere bewegingscode hem vervangt. Een regel met alleen coördinaten herhaalt de laatste beweging.',
        },
      ],
      parts: [
        {
          id: 'words',
          title: 'Woorden en regels',
          teach: [
            'Een programma is een lijst regels; elke regel heet een programmaregel (block). De besturing leest ze van boven naar beneden, één regel tegelijk. Een regel begint met een regelnummer (N10, N20) en bevat een paar woorden: een letter plus een getal.\n\nG-woorden zeggen hoe er bewogen wordt, X, Y en Z waarheen. F is de voeding (op een freesmachine in mm/min), S het toerental in omw/min, T het gereedschapsnummer.',
          ],
          why: [
            'De besturing leest elke regel van boven naar beneden. Elk woord bestaat uit een letter die zegt wat het is en een getal dat de waarde geeft, dus F640 zegt dat de voeding 640 is.',
          ],
          simpler: [
            'Denk aan een bestelling bij de koffiebar: ‘cappuccino, groot, havermelk’. Elk woord heeft een vaste plek: wat, welke maat, welke melk. Een woord in een regel is ook zo: een letter die zegt wat het is, met een getal erachter.',
          ],
          ask: ['r0'],
        },
        {
          id: 'modal',
          title: 'Modale codes en absoluut',
          teach: [
            'De meeste codes zijn modaal: ze blijven actief tot een andere code uit dezelfde groep ze vervangt. Schrijf één keer G01, en elke volgende regel met alleen coördinaten is ook een rechte snede met dezelfde F. Dat houdt programma’s kort, maar je moet terug omhoog lezen om te weten wat een regel doet.\n\nG90 zet absoluut programmeren aan: X20 betekent 20 mm vanaf het nulpunt (G54). G91 zet incrementeel programmeren aan: X20 betekent 20 mm verder dan waar het gereedschap nu is. Die twee verwarren is een klassieke crash.',
          ],
          why: [
            'Een modale code blijft staan tot een andere uit dezelfde groep hem vervangt. Bij G91 telt een coördinaat vanaf de plek waar het gereedschap nu staat, bij G90 vanaf het nulpunt.',
          ],
          simpler: [
            'Denk aan een radio die op een zender staat. Hij blijft die zender spelen tot je een andere kiest, ook al raak je hem een tijd niet aan. Een modale code werkt precies zo.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'codes',
          title: 'De bewegings- en M-codes',
          teach: [
            'De bewegingscodes: G00 een ijlgang, zo snel als de machine kan en nooit in het materiaal; G01 een rechte snede op voeding F; G02 een cirkelboog met de klok mee en G03 tegen de klok in, met R de straal.\n\nEen M-functie is een schakelaar van de machine: M03 spil aan met de klok mee, M05 spil stop, M06 gereedschapswissel, M08 koeling aan, M09 koeling uit, M30 einde programma. Elke besturing heeft extra’s, maar deze basis volgt ISO 6983 en is bijna overal gelijk.',
          ],
          why: [
            'G-codes bepalen hoe het gereedschap beweegt, M-codes schakelen onderdelen van de machine aan of uit. Een ijlgang rijdt zo snel als de machine kan, dus hij hoort nooit in het materiaal te eindigen.',
          ],
          simpler: [
            'Denk aan een boot: het roer en de motor bepalen hoe je vaart, de schakelaars voor lampen en pomp zetten iets aan of uit. G-codes zijn het sturen, M-codes de schakelaars.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'read',
          title: 'Een programma lezen',
          teach: [
            'Zo leest een insteller een nieuw programma: eerst de kop (welk nulpunt, welke gereedschappen, welke toerentallen), dan de eerste bewegingen van elk gereedschap, met steeds de vraag: waar staat het gereedschap nu, en waar gaat het heen?\n\nDe gevaarlijke regels zijn ijlgangen vlak bij het werkstuk. Een G00 naar Z2, 2 mm boven het werkstuk, is prima; een G00 naar Z-3 gaat op volle snelheid het materiaal in. Daarom kijkt de insteller bij de eerste run naar de restweg (distance-to-go): hoe ver de huidige beweging nog moet.',
          ],
          why: [
            'Het gereedschap bewaakt zichzelf niet. Een ijlgang het materiaal in gaat daarom op volle snelheid door, tenzij de insteller bij de eerste run ziet dat de restweg niet klopt en op stop drukt.',
          ],
          simpler: [
            'Denk aan iemand die een kast uit een bouwpakket in elkaar zet. Eerst kijk je naar de onderdelenlijst, dan naar de eerste stappen per onderdeel, en bij de stappen waar één verkeerde beweging het hout laat splijten let je extra op. Zo leest een insteller een nieuw programma.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'slot',
          title: 'Een sleuf in een stalen plaat',
          example: {
            kind: 'worked',
            text: 'Een sleuf in een stalen plaat, 3 mm diep, met een vingerfrees van 10 mm (gereedschap 3). Het programma:\n\nN10 G90 G54\nN20 T3 M06\nN30 S3200 M03\nN40 G00 G43 H3 Z25 M08\nN50 X0 Y-10\nN60 G01 Z-3 F150\nN70 Y40 F640\nN80 G02 X20 Y60 R20\nN90 G00 Z25 M09\nN100 M30\n\nN10: absoluut, vanaf nulpunt G54. N20: gereedschap 3 erin. N30: 3.200 omw/min, met de klok mee. N40: in ijlgang naar 25 mm boven het werkstuk, met de gereedschapslengte aan (het volgende niveau legt G43 uit), koeling aan. N50: ijlgang boven het startpunt. N60: op voeding naar 3 mm diep, 150 mm/min. N70: nog steeds G01, een rechte snede van 50 mm (Y-10 naar Y40) op 640 mm/min, aangenomen als 0,05 mm per tand × 4 tanden × 3.200 omw/min. N80: een kwart cirkel met straal 20 mm, met de klok mee. N90: omhoog, koeling uit. N100: einde.\n\nEén verbeterpunt: N60 gaat 28 mm op voeding, van Z25 naar Z-3, op 150 mm/min: 11 seconden, grotendeels door de lucht. Eerst een G00 naar Z2 laat 5 mm op voeding over: 2 seconden. Op 2.000 stuks scheelt dat 9 × 2.000 = 18.000 seconden, 5 uur.',
          },
          film: true,
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “N60 voedt helemaal vanaf vijfentwintig naar beneden. Eerst in ijlgang naar twee, nu snijd je negen seconden per stuk lucht.”',
      recall: [
        {
          q: 'Wat zegt F640 in de regel G01 Y40 F640?',
          options: ['Het toerental waarmee de spil ronddraait', 'De diepte van de snede in het werkstuk', 'De voeding: hoe snel het gereedschap langs het pad opschuift', 'Het nummer van het gereedschap in het magazijn'],
          answer: 'De voeding: hoe snel het gereedschap langs het pad opschuift',
          why: 'F is de voeding, in mm/min op een freesmachine. Het toerental heeft de letter S en het gereedschap de letter T.',
        },
        {
          q: 'Eerder in het programma zijn G90 en G01 gezet. Nu zegt een regel G00 X50. Welke van de twee vervangt hij?',
          options: ['Alleen G90, want G00 gaat over posities', 'Alleen G01: die zit in dezelfde bewegingsgroep, G90 blijft actief', 'Allebei: G00 begint met een schone lei', 'Geen van beide: een G00 geldt alleen voor die ene regel'],
          answer: 'Alleen G01: die zit in dezelfde bewegingsgroep, G90 blijft actief',
          why: 'G00 en G01 zijn allebei bewegingscodes, dus de nieuwe vervangt de oude. G90 hoort bij een andere groep (het soort coördinaten) en blijft actief tot G91 hem vervangt.',
        },
        {
          q: 'De besturing staat in G91 (incrementeel). Een regel zegt X20. Wat gebeurt er?',
          options: ['Het gereedschap gaat naar 20 mm vanaf het nulpunt', 'Het gereedschap gaat 20 mm verder dan waar het nu is', 'De machine wisselt naar gereedschap 20', 'De spil draait 20 omw/min'],
          answer: 'Het gereedschap gaat 20 mm verder dan waar het nu is',
          why: 'Incrementeel is een coördinaat een afstand vanaf de huidige positie, niet vanaf het nulpunt.',
        },
        {
          q: 'Welke regel is het gevaarlijkst om fout te hebben vlak bij het werkstuk?',
          options: ['M08', 'G00 Z-3', 'S3200 M03', 'M30'],
          answer: 'G00 Z-3',
          why: 'G00 is een ijlgang: eindigt hij in het materiaal, dan gaat het gereedschap er op volle snelheid in.',
        },
        {
          q: 'Een programma zet op één regel F300. Drie regels later heeft een G01-beweging geen F. Met welke voeding snijdt hij?',
          options: ['Met ijlgang, want de regel heeft geen voedingswoord', 'Met een voeding die de besturing uit de gereedschapstabel pakt', 'Met F300, want de voeding blijft staan tot hij wordt veranderd', 'Hij beweegt niet: een G01 zonder F geeft een alarm'],
          answer: 'Met F300, want de voeding blijft staan tot hij wordt veranderd',
          why: 'F is modaal, net als G01: eenmaal gezet blijft hij actief tot een andere F hem vervangt. Een regel zonder F snijdt dus gewoon verder met F300.',
        },
        {
          q: 'Een regel zegt G03 X20 Y60 R20. Wat verandert er vergeleken met G02 en dezelfde getallen?',
          options: ['De boog loopt tegen de klok in in plaats van met de klok mee', 'De boog wordt een rechte snede op dezelfde voeding', 'De boog wordt in ijlgang gesneden in plaats van op voeding', 'De boog wordt vanaf de andere kant van het werkstuk gemaakt'],
          answer: 'De boog loopt tegen de klok in in plaats van met de klok mee',
          why: 'G02 snijdt een boog met de klok mee en G03 tegen de klok in, met hetzelfde eindpunt en dezelfde radius. Alleen de looprichting verschilt.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke code aan wat hij doet.',
          kind: 'match',
          pairs: [
            ['G90', 'Coördinaten vanaf het nulpunt'],
            ['G91', 'Coördinaten vanaf de huidige plek'],
            ['M05', 'Spil stop'],
            ['M30', 'Einde van het programma'],
          ],
          why: 'G90 en G91 verschillen in waar een coördinaat vandaan telt, M05 stopt de spil en M30 sluit het programma af.',
        },
        {
          q: 'Zet in de goede volgorde hoe een insteller een nieuw programma leest.',
          kind: 'order',
          items: ['De kop: nulpunt, gereedschappen en toerentallen', 'De eerste bewegingen van elk gereedschap', 'De ijlgangen vlak bij het werkstuk', 'De restweg bij de eerste run'],
          why: 'Je begint met de kop, kijkt dan per gereedschap hoe het begint, let op de gevaarlijke ijlgangen en bewaakt bij de eerste run de restweg.',
        },
      ],
      situation: {
        scene: 'Tijdens een gemba walk bij een loonbedrijf draait een insteller een nieuw programma regel voor regel, één hand op de stopknop. De productiemanager naast je zucht: “Elk nieuw programma kost ons zo een uur.”',
        ask: 'Wat vraag je?',
        model: 'Hoeveel nieuwe programma’s per week, en hoeveel daarvan gaan bij de eerste run echt mis? Welke regels controleert hij het zorgvuldigst: de ijlgangen vlak bij het werkstuk? Wordt het programma gesimuleerd voordat het bij de machine komt? Als een uur voorzichtig draaien één crash voorkomt, is het goedkoop. Als bijna alle programma’s gewoon goed lopen, kunnen simulatie of beproefde sjablonen het korter maken.',
        rubric: [
          'Vraagt hoe vaak een eerste run echt misgaat',
          'Snapt waarom de insteller ijlgangen vlak bij het werkstuk controleert',
          'Vraagt of het programma gecontroleerd wordt voordat het bij de machine komt',
        ],
      },
      sayIt: 'Leg een nieuwe planner in 60 seconden uit hoe je een regel G-code leest, en waarom één regel meer kan betekenen dan er staat.',
      terms: [
        { term: 'Programmaregel', def: 'Eén regel van een CNC-programma, die als één stap gelezen en uitgevoerd wordt.' },
        { term: 'Modaal', def: 'Een code die op de volgende regels actief blijft tot een andere code uit zijn groep hem vervangt.' },
        { term: 'Absoluut programmeren', def: 'G90: coördinaten worden gemeten vanaf het nulpunt.' },
        { term: 'Incrementeel programmeren', def: 'G91: coördinaten zijn afstanden vanaf de huidige positie.' },
        { term: 'M-functie', def: 'Een schakelaar van de machine in het programma: spil, koeling, gereedschapswissel, einde programma.' },
      ],
    },
    {
      id: 'eng.machining.offsets',
      gist: 'Het programma beschrijft het werkstuk, de offsets het gereedschap; crashes komen meestal door een tabel die niet klopt, niet door het programma.',
      film: 'eng.machining.offsets',
      figure: 'eng.machining.gcode',
      title: 'Correcties en offsets: waarom crashes gebeuren',
      pre: [
        {
          q: 'Een insteller meet een nieuwe vingerfrees van 10 mm op 9,98 mm. Waar voert hij dat in, zodat het programma hetzelfde kan blijven?',
          options: ['Hij past de coördinaten in het programma aan', 'In de radiuscorrectie van dat gereedschap, zodat de baan opschuift', 'Hij vraagt de programmeur het programma te herschrijven', 'Nergens: 0,02 mm is te weinig om uit te maken'],
          answer: 'In de radiuscorrectie van dat gereedschap, zodat de baan opschuift',
          why: 'Het programma beschrijft het werkstuk; de tabellen beschrijven het gereedschap. De besturing combineert ze.',
        },
      ],
      parts: [
        {
          id: 'three',
          title: 'De drie correcties',
          teach: [
            'Het programma beschrijft het werkstuk, niet het gereedschap. De besturing voegt het gereedschap toe uit tabellen, de offsets. Drie tellen. Het werkstuknulpunt (G54 tot G59) zegt waar het nulpunt van het werkstuk ligt. De lengtecorrectie (G43 met een H-nummer) telt op hoe ver elk gereedschap uit de spil steekt. De radiuscorrectie (G41 links van de contour, G42 rechts, met een D-nummer) verschuift de baan zijwaarts met de straal van het gereedschap.\n\nG49 en G40 zetten ze weer uit.',
          ],
          why: [
            'Het programma kent alleen de vorm van het werkstuk. Waar dat ligt en hoe lang en breed het gereedschap is, staat in tabellen die de besturing er bij het lopen bij optelt.',
          ],
          simpler: [
            'Denk aan een routeplanner voor een vrachtwagen. De kaart is voor iedereen gelijk; hoe hoog en hoe breed de wagen is, staat in een aparte lijst. Pas je die lijst aan, dan blijft de kaart dezelfde.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'split',
          title: 'Waarom splitsen?',
          teach: [
            'Waarom die splitsing: de programmeur schrijft de contour van het werkstuk één keer. Meet een nieuwe vingerfrees van 10 mm 9,98 mm, dan voert de insteller straal 4,99 in en maakt hetzelfde programma nog steeds de goede maat.\n\nBovenop elke gemeten waarde zit een slijtagecorrectie: een kleine correctie die de operator invoert als maten verlopen. Meet een boring 0,01 mm te klein op de diameter? Dan past hij de radius aan met 0,005 mm, de helft van de fout, want een straal telt twee keer in een diameter.',
          ],
          why: [
            'De programmeur beschrijft de contour van het werkstuk, de insteller de afwijking van dit ene gereedschap. Zo hoeft bij een afwijkende frees alleen een getal te veranderen en niet het hele programma.',
          ],
          simpler: [
            'Denk aan een brilmontuur dat voor iedereen hetzelfde is, terwijl de opticien per persoon alleen de sterkte van de glazen aanpast. Zo blijft het ontwerp gelijk en verandert alleen het getal dat bij jou hoort.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'crash',
          title: 'Waar crashes vandaan komen',
          teach: [
            'Een crash is gereedschap of spil die het werkstuk, de mal of de machine raakt. Typische oorzaken: een fout ingetypt getal (121,43 wordt 112,43), het verkeerde H-nummer (gereedschap 5 met de lengte van gereedschap 3), het verkeerde nulpunt actief (G55 terwijl het werkstuk op G54 ligt), een gereedschap in de verkeerde plek van het magazijn, of een incrementele beweging waar absoluut bedoeld was.\n\nDe rode draad: een tabel die niet klopt met de werkelijkheid. Het programma zelf is meestal goed.',
          ],
          why: [
            'De machine voert de tabel uit zonder zelf na te denken. Staat er een verkeerde lengte, een verkeerd H-nummer of een verkeerd nulpunt, dan beweegt de spil precies naar de verkeerde plek, ook al klopt het programma.',
          ],
          simpler: [
            'Denk aan een keukenweegschaal die niet op nul staat. Alles wat je weegt, komt verkeerd uit, terwijl het recept klopt. De fout zit in de nulstand, niet in wat je doet.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'auto',
          title: 'Metingen automatiseren',
          teach: [
            'Wat de procesengineer beslist: welke getallen met de hand ingetypt worden, en welke gemeten. Een voorinstelapparaat (presetter), een meetopstelling naast de machine, stuurt gereedschapslengtes elektronisch naar de besturing; een taster in de spil zet G54 zelf; een gereedschapsmeter (tool setter) in de machine controleert de lengte na elke wissel.\n\nElke automatische stap haalt een kans op een tikfout weg. De vraag voor de engineer: welke crashes hadden we, en welke stap had elk ervan tegengehouden?',
          ],
          why: [
            'Elk getal dat iemand overtikt, is een kans op een tikfout. Meet een apparaat de waarde en stuurt het die rechtstreeks naar de besturing, dan valt die kans weg.',
          ],
          simpler: [
            'Denk aan een supermarkt waar de kassa de prijs uit een barcode leest in plaats van dat de kassier hem intypt. De scanner maakt geen tikfouten en leest altijd wat er staat.',
          ],
          ask: ['r4'],
        },
        {
          id: 'cell',
          title: 'Een cel met crashes',
          example: {
            kind: 'faded',
            text: 'Een cel had vorig jaar 6 crashes. Oorzaken volgens de rapporten: 3 keer een fout ingetypte gereedschapslengte, 2 keer een verkeerd H-nummer, 1 keer een verkeerd werkstuknulpunt. Elke crash kostte gemiddeld €12.000 aan reparatie en verloren machine-uren (het eigen cijfer van het bedrijf, als aanname).\n\nVoorstel: een voorinstelapparaat dat gereedschapsdata elektronisch naar de besturing stuurt, aangenomen €25.000 inclusief de koppeling. Het haalt ingetypte lengtes en verwisselde H-nummers weg. Voor het werkstuknulpunt doet het niets.',
            ask: 'Welke crashes had het voorkomen, wat bespaart dat per jaar, en wat is de terugverdientijd?',
            reveal: '3 + 2 = 5 van de 6 crashes: 5 × €12.000 = €60.000 per jaar. Terugverdientijd: €25.000 / €60.000 = 0,42 jaar, zo’n 5 maanden.\n\nDe zesde crash, het verkeerde nulpunt, vraagt een andere oplossing: het nulpunt zetten met een taster, of een controle aan het begin van het programma die stopt als het verkeerde nulpunt actief is. Vraag ook of vorig jaar normaal was: zes crashes in één cel is veel.',
          },
          film: true,
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Het programma klopte. Hij riep H3 aan op gereedschap 5, dus hij dacht dat de boor veertig millimeter korter was. Koppel die presetter en niemand typt nog lengtes in.”',
      recall: [
        {
          q: 'Een boring meet te klein op de diameter. Waarom pas je de radiuscorrectie met de helft van die fout aan?',
          options: ['Een straal telt twee keer mee in een diameter', 'De meetmachine rekent bij de diameter dubbel', 'De besturing deelt een correctie door twee', 'Het gereedschap slijt aan twee kanten gelijk'],
          answer: 'Een straal telt twee keer mee in een diameter',
          why: 'De diameter is twee stralen, dus de fout in de diameter is dubbel zo groot als de fout in de radius. De helft in de radiuscorrectie herstelt de maat.',
        },
        {
          q: 'Wat doet G43 H5?',
          options: ['Hij kiest gereedschap 5', 'Hij telt de lengte uit register 5 op bij de Z-bewegingen', 'Hij verschuift de baan met de straal van gereedschap 5', 'Hij zet het werkstuknulpunt op nummer 5'],
          answer: 'Hij telt de lengte uit register 5 op bij de Z-bewegingen',
          why: 'G43 zet de lengtecorrectie aan; H zegt welke opgeslagen lengte.',
        },
        {
          q: 'Gereedschap 5 zit in de spil, maar het programma roept G43 H3 aan: de lengte van een gereedschap dat 40 mm korter is. Wat gebeurt er?',
          options: ['Niets, de besturing controleert het', 'Het gereedschap stopt 40 mm boven het werkstuk en snijdt lucht', 'Het gereedschap gaat 40 mm dieper dan geprogrammeerd: een crash', 'Slechts het toerental verandert'],
          answer: 'Het gereedschap gaat 40 mm dieper dan geprogrammeerd: een crash',
          why: 'De besturing denkt dat het gereedschap 40 mm korter is, dus laat hij de spil 40 mm verder zakken.',
        },
        {
          q: 'Waarom gebruikt de programmeur radiuscorrectie (G41/G42) in plaats van het hart van het gereedschap te programmeren?',
          options: ['Het laat het gereedschap met een hogere voeding snijden', 'Eén programma blijft goed als de echte gereedschapsstraal afwijkt', 'Het voorkomt dat het gereedschap in de hoeken trilt', 'De besturing kan zonder niet langs een baan bewegen'],
          answer: 'Eén programma blijft goed als de echte gereedschapsstraal afwijkt',
          why: 'De insteller voert de echte straal in; de besturing verschuift de baan. Geen nieuw programma nodig.',
        },
        {
          q: 'Waarom helpt een voorinstelapparaat dat gereedschapslengtes elektronisch naar de besturing doorstuurt tegen crashes?',
          options: ['Het maakt de snijkant scherper', 'Het laat de machine sneller draaien', 'Er wordt geen lengte meer met de hand overgetikt', 'Het kiest het goede gereedschap uit het magazijn'],
          answer: 'Er wordt geen lengte meer met de hand overgetikt',
          why: 'Een ingetypt getal is een kans op een tikfout. Een apparaat dat de lengte meet en doorstuurt, haalt die kans weg.',
        },
        {
          q: 'Midden in een serie komt er een nieuw gereedschap in het magazijn. Welke stap vangt een verkeerde lengte op vóór de eerste snede?',
          options: ['Een taster zet het werkstuknulpunt G54 opnieuw', 'Het eerste stuk wordt na de serie gemeten', 'Een gereedschapsmeter in de machine controleert de lengte na de wissel', 'De radiuscorrectie wordt aangezet'],
          answer: 'Een gereedschapsmeter in de machine controleert de lengte na de wissel',
          why: 'Een gereedschapsmeter in de machine meet het gereedschap na elke wissel en werkt de lengte zelf bij, dus er wordt niets ingetypt. Een taster op het nulpunt of de radiuscorrectie zegt niets over de gereedschapslengte.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke code aan zijn correctie.',
          kind: 'match',
          pairs: [
            ['G54', 'Werkstuknulpunt'],
            ['G43', 'Lengtecorrectie aan'],
            ['G41', 'Radiuscorrectie links van de contour'],
            ['G40', 'Radiuscorrectie uit'],
          ],
          why: 'G54 geeft het nulpunt van het werkstuk, G43 telt de lengte op, G41 verschuift de baan zijwaarts en G40 zet die correctie weer uit.',
        },
        {
          q: 'Welke van deze fouten kunnen bij het draaien of frezen een crash veroorzaken? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een verkeerd ingetypte gereedschapslengte', 'Een verkeerd H-nummer', 'Een programma met korte regelnummers', 'Een gereedschap met een scherpe snijkant', 'Het verkeerde nulpunt actief'],
          answers: ['Een verkeerd ingetypte gereedschapslengte', 'Een verkeerd H-nummer', 'Het verkeerde nulpunt actief'],
          why: 'Een verkeerd getal in de tabel en een verkeerd nulpunt laten het gereedschap op de verkeerde plek eindigen. Korte regelnummers en een scherpe snijkant verplaatsen het gereedschap nergens.',
        },
      ],
      situation: {
        scene: 'Bij een toeleverancier van verspaande behuizingen laat de fabrieksdirecteur je de crashlijst zien: zeven dit jaar, allemaal in de nachtploeg. Hij wil een tweede insteller voor de nacht aannemen.',
        ask: 'Wat vraag je voordat hij iemand aanneemt?',
        model: 'Wat was de oorzaak van elke crash: ingetypte lengtes, een verkeerd H-nummer, een verkeerd nulpunt, een gereedschap in de verkeerde plek? Wie heeft die orders ingesteld, en wanneer zijn de getallen ingetypt: ’s nachts, of de middag ervoor? Als het vooral tikfouten zijn, haalt een presetterkoppeling of een tastcyclus de oorzaak weg; een tweede persoon voegt alleen een controle toe. Zullen we de zeven rapporten samen sorteren?',
        rubric: [
          'Vraagt naar de oorzaak van elke crash',
          'Scheidt tikfouten van andere oorzaken',
          'Weegt de tikstap weghalen af tegen een extra persoon',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit waarom de meeste crashes uit de correctietabellen komen en niet uit het programma.',
      terms: [
        { term: 'Lengtecorrectie', def: 'G43 met een H-nummer: de besturing telt de opgeslagen gereedschapslengte op bij elke Z-beweging.' },
        { term: 'Radiuscorrectie', def: 'G41 of G42 met een D-nummer: de besturing verschuift de baan zijwaarts met de straal van het gereedschap.' },
        { term: 'Slijtagecorrectie', def: 'Een kleine correctie bovenop de gemeten gereedschapswaarde, ingevoerd als maten verlopen.' },
        { term: 'Crash', def: 'Gereedschap of spil die het werkstuk, de mal of de machine raakt.' },
      ],
    },
    {
      id: 'eng.machining.cam',
      gist: 'CAM maakt de gereedschapsbaan en een postprocessor vertaalt die per machine naar G-code; simulatie vangt botsingen, maar is zo goed als zijn modellen.',
      film: 'eng.machining.cam',
      figure: 'eng.machining.gcode',
      title: 'CAM, simulatie en proefdraaien',
      pre: [
        {
          q: 'Een nieuw onderdeel kost 6 uur CAM-programmeren op kantoor en 3 uur voorzichtig eerste draaien op de machine. Welk soort uur kost meestal meer per uur?',
          options: ['Een uur CAM: programmeurs kosten meer dan machines', 'Een uur op de machine: daar zit het machinetarief plus de insteller in', 'Ze kosten hetzelfde, want beide zijn betaald werk', 'Geen van beide: programmeeruren zijn overhead'],
          answer: 'Een uur op de machine: daar zit het machinetarief plus de insteller in',
          why: 'Een uur op de machine kost het machinetarief plus de insteller, en de machine maakt in dat uur niets anders.',
        },
      ],
      parts: [
        {
          id: 'post',
          title: 'CAM en de postprocessor',
          teach: [
            'CAM-software (computer-aided manufacturing) maakt van het 3D-model een gereedschapsbaan: de route van het gereedschap, met voedingen en toerentallen, per vormelement gekozen door de programmeur. Een kamer krijgt een adaptieve voorbewerkingsbaan, een gat een boorcyclus, een vlak een nabewerkingssnede.\n\nDaarna vertaalt een postprocessor die baan naar het G-code-dialect van één specifieke machine en besturing. Zelfde onderdeel, twee machines: twee posts, twee programma’s. Een slechte post is een verborgen crashrisico in elk programma dat hij maakt.',
          ],
          why: [
            'Elke besturing spreekt een eigen dialect van G-code. De CAM-baan zelf is neutraal en wordt pas door de post omgezet in de regels die precies deze machine begrijpt.',
          ],
          simpler: [
            'Denk aan een vertaler. Dezelfde tekst gaat naar elk land, maar elk land krijgt hem in zijn eigen taal. Een slechte vertaler maakt in elke vertaling dezelfde fout.',
          ],
          ask: ['r1'],
        },
        {
          id: 'sim',
          title: 'Simulatie',
          teach: [
            'Een simulatie draait de geposte G-code op een digitale kopie van de machine, met de mal, de houders en het ruwe werkstuk. Je ziet botsingen, sneden in de klemmen en achtergebleven materiaal, voordat de echte machine het programma ziet.\n\nHij is zo goed als zijn modellen: een mal die 10 mm te laag getekend is, geeft een schone simulatie en een echte crash. Vraag of de simulatie de echte G-code na de post draait, of alleen de CAM-baan.',
          ],
          why: [
            'Een simulatie controleert het programma tegen een digitaal model, niet tegen de echte machine. Verschilt het model van de werkelijkheid, dan toont de simulatie veilig terwijl de machine botst.',
          ],
          simpler: [
            'Denk aan een vluchtsimulator. Piloten oefenen op een nagebootste cockpit. Klopt de nabootsing niet met het echte vliegtuig, dan leer je gewoontes die in de lucht verkeerd uitpakken.',
          ],
          ask: ['r2'],
        },
        {
          id: 'trial',
          title: 'Proefdraaien en vrijgeven',
          teach: [
            'Proefdraaien is de eerste echte run van een nieuw programma: regel voor regel (single block: de machine stopt na elke regel), ijlgangen langzamer, soms eerst in de lucht. Dan de vrijgave na de eerste-stukcontrole: het eerste stuk volledig gemeten, en het programma vrijgegeven als beproefd. Wijzigingen aan de machine moeten terug in CAM, anders begint de volgende herhaalorder met de oude fout.\n\nGoede bedrijven houden bij hoeveel uur proefdraaien een nieuw programma kost, en waarom. Dat laat zien of het programmeren de bottleneck is, of het vertrouwen erin.',
          ],
          why: [
            'Bij een nieuw programma weet niemand zeker of de simulatie klopt. Regel voor regel lopen en trage ijlgangen geven tijd om te stoppen voordat het gereedschap in het materiaal slaat.',
          ],
          simpler: [
            'Denk aan een toneelrepetitie voor de première. Scène voor scène oefent de cast rustig, zodat fouten niet voor een volle zaal gebeuren. Zo is proefdraaien de repetitie van het programma.',
          ],
          ask: ['r0', 'r3', 'c0'],
        },
        {
          id: 'manage',
          title: 'Wat de manager weegt',
          teach: [
            'Wat een manager afweegt. Programmeertijd groeit met de complexiteit en het aantal nieuwe onderdelen; bij kleine series kan hij groter zijn dan de machinetijd. Hefbomen: sjablonen voor terugkerende vormen, een gevalideerde post per machine, simulatie van de complete machine, en een gereedschapsbibliotheek in CAM die klopt met het echte gereedschapsrek.\n\nGeloofwaardige vragen: hoeveel uur per nieuw programma op de machine? Hoeveel programma’s worden aan de machine gewijzigd en nooit teruggezet? Welke machine heeft een post die niemand vertrouwt?',
          ],
          why: [
            'Programmeertijd en proefdraaitijd zijn kosten per nieuw onderdeel, en bij kleine series wegen ze zwaar. Sjablonen en een gevalideerde post hergebruiken wat al werkt, zodat die uren niet bij elk nieuw onderdeel terugkomen.',
          ],
          simpler: [
            'Denk aan een restaurant dat vaste basissauzen vooraf maakt. Elk nieuw gerecht gebruikt ze weer, dus de kok hoeft ze niet telkens opnieuw te bedenken en uit te proberen.',
          ],
          ask: ['r4', 'c1'],
        },
        {
          id: 'toolshop',
          title: 'Een loonbedrijf',
          example: {
            kind: 'faded',
            text: 'Een loonbedrijf schrijft zo’n 150 nieuwe programma’s per jaar. Nu: CAM 4 uur per programma (programmeur à €70 per uur) en proefdraaien 2,5 uur op de machine (machine en insteller samen à €110 per uur). Dit zijn de eigen cijfers van het bedrijf, als aanname.\n\nVoorstel: simulatiesoftware voor de complete machine, aangenomen €20.000 per jaar inclusief ondersteuning. Het bedrijf verwacht dat proefdraaien naar 1 uur gaat, terwijl de CAM-tijd 0,25 uur stijgt om de simulatie te draaien.',
            ask: 'Wat bespaart het per jaar, na aftrek van de extra programmeertijd, en is het de €20.000 waard?',
            reveal: 'Machine: 1,5 uur × 150 × €110 = €24.750 bespaard. Programmeur: 0,25 × 150 × €70 = €2.625 extra. Netto €22.125 per jaar tegen €20.000: op uren alleen maar €2.125 in de plus.\n\nDe case rust dus op twee andere dingen: de crashes die het voorkomt, en de 225 machine-uren die vrijkomen (1,5 × 150), die alleen tellen als er werk voor is. Vraag naar de crashkosten van vorig jaar voordat je beslist.',
          },
          film: true,
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “De post was goed, het malmodel niet. De simulatie zei schoon, en we raakten de klem in de tweede bewerking.”',
      recall: [
        {
          q: 'Waarom laat een insteller een nieuw programma eerst regel voor regel lopen met trage ijlgangen?',
          options: ['Om het gereedschap rustig in te lopen op de machine', 'Om de simulatie van de baan te vervangen', 'Omdat de besturing een nieuw programma anders niet start', 'Om een fout te stoppen voordat het gereedschap het materiaal raakt'],
          answer: 'Om een fout te stoppen voordat het gereedschap het materiaal raakt',
          why: 'Een nieuw programma is nog nooit echt gelopen. Met trage stappen heeft de insteller tijd om op stop te drukken als een beweging niet klopt.',
        },
        {
          q: 'Wat doet een postprocessor?',
          options: ['Hij meet het eerste stuk op de machine', 'Hij vertaalt de CAM-baan naar de G-code van één machine', 'Hij controleert het programma op botsingen met de mal', 'Hij bewaart de gereedschapslengtes van de machine'],
          answer: 'Hij vertaalt de CAM-baan naar de G-code van één machine',
          why: 'Elke besturing spreekt zijn eigen dialect; de post maakt van één baan de code voor die machine.',
        },
        {
          q: 'De simulatie toonde geen botsing, maar de machine raakte een klem. Wat is de waarschijnlijkste oorzaak?',
          options: ['De besturing maakte een fout bij het lezen van het programma', 'De mal of klem in de simulatie klopt niet met de werkelijkheid', 'De voeding in het programma stond te hoog', 'De koeling stond uit tijdens de beweging'],
          answer: 'De mal of klem in de simulatie klopt niet met de werkelijkheid',
          why: 'Een simulatie controleert tegen zijn modellen; een fout model geeft een vals groen licht.',
        },
        {
          q: 'Een insteller repareert een programma op de besturing, en die fix gaat nooit terug in CAM. Wat gebeurt er bij de volgende herhaalorder?',
          options: ['Niets, de besturing onthoudt de fix', 'Het CAM-programma wordt opnieuw gepost en de oude fout komt terug', 'De postprocessor corrigeert het zelf', 'De simulatie vangt het op vóór de volgende run'],
          answer: 'Het CAM-programma wordt opnieuw gepost en de oude fout komt terug',
          why: 'De master staat in CAM; een wijziging alleen aan de machine gaat verloren bij de volgende post.',
        },
        {
          q: 'Een bedrijf houdt bij hoeveel uur proefdraaien elk nieuw programma kost. Wat laat dat zien?',
          options: ['Of programmeren de bottleneck is, of het vertrouwen in de programma’s', 'Hoe snel de machine kan draaien na het programmeren', 'Welke operator het proefdraaien het snelst doet', 'Hoe lang de gereedschappen in de machine meegaan'],
          answer: 'Of programmeren de bottleneck is, of het vertrouwen in de programma’s',
          why: 'Veel proefdraaiuren wijzen op programma’s waarop niemand vertrouwt, of op een proces dat fouten pas aan de machine vindt. Daar zit dus de verbetering.',
        },
        {
          q: 'Een loonbedrijf maakt vooral kleine series, met veel nieuwe onderdelen. Welke maatregel verlaagt de kosten per programma het meest?',
          options: ['De operators sneller laten lopen met het programma', 'De spil sneller laten draaien tijdens het frezen', 'Sjablonen voor terugkerende vormen en een vertrouwde post', 'De simulatie uitzetten bij kleine programma’s'],
          answer: 'Sjablonen voor terugkerende vormen en een vertrouwde post',
          why: 'Bij kleine series wegen programmeren en proefdraaien het zwaarst. Hergebruik van wat al werkt halveert vaak die uren, anders dan een snellere spil.',
        },
      ],
      practice: [
        {
          q: 'Zet de stappen van een nieuw programma in de goede volgorde.',
          kind: 'order',
          items: ['De baan maken in CAM', 'Posten naar de G-code van de machine', 'Simuleren op het digitale model', 'Proefdraaien op de machine'],
          why: 'Eerst de baan, dan de post voor deze machine, dan de simulatie van die echte G-code en als laatste de proef aan de machine.',
        },
        {
          q: 'Koppel elk begrip aan wat het is.',
          kind: 'match',
          pairs: [
            ['Gereedschapsbaan', 'De route van het gereedschap uit CAM'],
            ['Postprocessor', 'Vertaler naar de G-code van een machine'],
            ['Simulatie', 'Controle tegen een digitaal model'],
            ['Proefdraaien', 'De eerste echte run, regel voor regel'],
          ],
          why: 'De baan komt uit CAM, de post vertaalt hem, de simulatie test hem digitaal en het proefdraaien test hem echt.',
        },
      ],
      situation: {
        scene: 'In een overleg met het hoofd engineering van een machinebouwer. Hij wil een derde CAM-programmeur aannemen, want “programmeren is onze bottleneck”. De planner zegt dat nieuwe orders op de machines wachten, niet op programma’s.',
        ask: 'Wat vraag je om uit te zoeken wie gelijk heeft?',
        model: 'Waar wachten nieuwe orders het langst: in de CAM-wachtrij, of tussen programma klaar en eerste goede stuk? Hoeveel uur proefdraaien kost een nieuw programma op de machine, en hoeveel programma’s worden daar gewijzigd? Als orders wachten op proefdraaien, voegt een derde programmeur alleen programma’s toe aan dezelfde rij; een betrouwbare post en simulatie maken die misschien korter. Zullen we vijf nieuwe orders volgen van bestelling tot eerste goede stuk?',
        rubric: [
          'Vraagt waar nieuwe orders echt wachten',
          'Scheidt CAM-tijd van proefdraaitijd op de machine',
          'Stelt voor echte orders te volgen voordat er gekozen wordt',
        ],
      },
      sayIt: 'Leg een fabrieksdirecteur in 60 seconden uit wat er gebeurt tussen een 3D-model en het eerste goede stuk, en waar de uren zitten.',
      terms: [
        { term: 'CAM', def: 'Computer-aided manufacturing: software die van een 3D-model gereedschapsbanen en een CNC-programma maakt.' },
        { term: 'Gereedschapsbaan', def: 'De route die het gereedschap volgt, met voedingen en toerentallen, zoals gepland in CAM.' },
        { term: 'Postprocessor', def: 'De vertaler van CAM-baan naar de G-code van één specifieke machine en besturing.' },
        { term: 'Simulatie', def: 'Het programma draaien op een digitale kopie van de machine om botsingen te vinden vóór de echte run.' },
        { term: 'Proefdraaien', def: 'De eerste voorzichtige echte run van een nieuw programma, tot een goedgekeurd eerste stuk.' },
      ],
    },
    {
      id: 'eng.machining.toolbasics',
      gist: 'Snijgereedschap moet hard blijven als het heet is: hardmetaal snijdt zo’n drie tot vier keer sneller dan HSS maar is bros.',
      figure: 'eng.machining.insert',
      title: 'Snijgereedschap: materialen, wisselplaten en houders',
      pre: [
        {
          q: 'Waarom verspanen de meeste CNC-bedrijven met hardmetaal en niet met gereedschapsstaal (HSS)?',
          options: ['Hardmetaal is goedkoper in aanschaf en blijft goed in het magazijn', 'Hardmetaal blijft hard bij hitte, dus het snijdt ongeveer drie tot vier keer sneller', 'Hardmetaal is op de werkvloer makkelijker te slijpen', 'HSS is te zacht om welk staal dan ook te snijden'],
          answer: 'Hardmetaal blijft hard bij hitte, dus het snijdt ongeveer drie tot vier keer sneller',
          why: 'In constructiestaal draait een HSS-boor zo’n 20 tot 30 m/min, een massief hardmetalen boor zo’n 80 tot 120 m/min.',
        },
      ],
      parts: [
        {
          id: 'material',
          title: 'HSS, hardmetaal en coating',
          teach: [
            'Snijgereedschap is een harde, scherpe kant die een spaan van een zachter werkstuk afschilt. Die snijkant wordt erg heet, dus het gereedschapsmateriaal moet hard blijven als het heet is.\n\nHSS (snelstaal, high-speed steel) is taai gereedschapsstaal: goedkoop, makkelijk scherp te slijpen, gebruikt voor kleine boren, tappen en speciaal gereedschap. Hardmetaal is piepkleine korrels wolfraamcarbide, gebonden met kobalt: veel harder, en het blijft hard als het heet is, dus het snijdt zo’n drie tot vier keer sneller. Maar het is bros.',
            'Het meeste hardmetalen gereedschap heeft een coating: een laagje van een paar duizendste millimeter dat tegen hitte en slijtage kan. Je ziet het als kleur: goud, grijsviolet, zwart.\n\nDunne lagen (PVD, zo’n 1 tot 7 µm) houden de snijkant scherp en passen bij frezen, waar de snede steeds begint en stopt. Dikkere lagen (CVD, zo’n 5 tot 20 µm) kunnen tegen hitte en passen bij doorlopend draaien van staal.',
          ],
          why: [
            'Een snijkant wordt heet, en de meeste staalsoorten worden dan zacht. Hardmetaal blijft hard bij hitte en snijdt daardoor veel sneller, maar de harde korrels breken sneller dan taai staal.',
            'Een coating is een harde, hittebestendige huid om de snijkant. Ze houdt de warmte en het schuren van de spaan tegen, zodat de kern van de plaat niet zo snel slijt.',
          ],
          simpler: [
            'Denk aan een glazen schaal en een koekenpan. Glas is hard en houdt hitte uit, maar valt het op de grond, dan breekt het. Staal is taai en buigt. Hardmetaal gedraagt zich als het glas.',
            'Denk aan een regenjas. Een dun laagje houdt het water tegen, zonder dat de jas zelf verandert. Een coating beschermt de snijkant tegen hitte en schuren op dezelfde manier.',
          ],
          ask: ['r3'],
        },
        {
          id: 'insert',
          title: 'De wisselplaat',
          teach: [
            'Klein gereedschap is vaak helemaal van hardmetaal: massieve boren en vingerfrezen, die nageslepen worden als ze bot zijn. Voor draaien en grotere frezen gebruiken bedrijven wisselplaten: kleine hardmetalen plaatjes met meerdere snijkanten.\n\nDe wisselplaat zit in een gereedschapshouder: het stalen lichaam dat de plaat vastklemt en in de revolver van een draaibank of de spil van een freesmachine past. Snijkant versleten? Draai de plaat naar de volgende kant. Niet naslijpen, en de maat blijft gelijk.',
          ],
          why: [
            'Een wisselplaat heeft meerdere snijkanten op een plaatje. Is een kant bot, dan draai je het plaatje naar een nieuwe kant. Die zit op dezelfde plek in de houder, dus de maat blijft gelijk.',
          ],
          simpler: [
            'Denk aan een gum met scherpe hoeken. Is een hoek vies, dan draai je hem naar een schone hoek en ga je door. Je hoeft er niets bij te schuren en hij blijft even groot.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'code',
          title: 'De ISO-code lezen',
          teach: [
            'Op de doos staat een ISO-code (ISO 1832), bijvoorbeeld CNMG 120408. Lees hem van links naar rechts. C: de vorm, een ruit met hoeken van 80°. N: geen vrijloophoek onder de snijkant (0°), dus beide kanten bruikbaar. M: de tolerantieklasse. G: een gat om te klemmen en spaanbrekers aan beide kanten. 12: de snijkantlengte in hele millimeters; bij deze ruit een ingeschreven cirkel van 12,7 mm (de grootste cirkel die erin past). 04: de dikte, 4,76 mm. 08: de hoekradius, de afronding van de punt, 0,8 mm.',
          ],
          why: [
            'De code is een rij vaste plaatsen. Elke letter of elk cijfer zegt op zijn plek iets anders over de plaat, zoals vorm, dikte en punt, zodat je de plaat kunt kiezen zonder hem te meten.',
          ],
          simpler: [
            'Denk aan een kenteken. Elke letter en elk cijfer staat op een vaste plek en zegt iets, zoals het type voertuig of de serie. Lees je de rij van links naar rechts, dan weet je wat je hebt.',
          ],
          pictures: [
            { id: 'eng.machining.toolbasics.code', alt: 'De ISO-code CNMG 120408 letter voor letter: C de vorm, N geen vrijloophoek, M de tolerantieklasse, G een klemgat, 12 de lengte, 04 de dikte, 08 de hoekradius.' },
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'group',
          title: 'De materiaalgroepen',
          teach: [
            'De tweede regel op de doos is de soort (grade): het hardmetaal en de coating, gekozen voor een materiaalgroep (ISO 513). P, blauw: staal. M, geel: roestvast staal. K, rood: gietijzer. N, groen: aluminium en andere non-ferrometalen. S, bruin: hittebestendige legeringen en titaan. H, grijs: gehard staal.\n\nEen P-soort in rvs werkt wel, maar slecht. Goede vraag bij de machine: welke materiaalgroep is deze order, en klopt de soort op de doos?',
          ],
          why: [
            'De soort bepaalt hoe hard en hoe taai het hardmetaal is en welke coating erop zit. Een soort die voor staal is gekozen, slijt in roestvast staal snel, omdat dat materiaal anders met de snijkant omgaat.',
          ],
          simpler: [
            'Denk aan afvalbakken met kleuren. Elke kleur is voor een ander soort afval, en gooi je glas in de bak voor papier, dan gaat het mis. Zo hoort elke kleur op de doos bij een andere groep materiaal.',
          ],
          pictures: [
            { id: 'eng.machining.toolbasics.groups', alt: 'De zes materiaalgroepen met hun kleur: P blauw staal, M geel roestvast staal, K rood gietijzer, N groen aluminium, S bruin superlegeringen, H grijs gehard staal.' },
          ],
          ask: ['r2'],
        },
        {
          id: 'shaft',
          title: 'Een stalen as voordraaien',
          example: {
            kind: 'worked',
            text: 'Een insteller zoekt een wisselplaat om een stalen as voor te draaien. De doos op de plank zegt CNMG 120408 met een P-soort. Lees het: ruit van 80°, beide kanten bruikbaar, maat 12,7 mm, 4,76 mm dik, hoekradius 0,8 mm, voor staal. De goede plaat.\n\nDeze vorm heeft twee bruikbare hoeken van 80° per kant, en twee kanten: 4 snijkanten. Neem €14 per plaat aan (de prijs bij dit bedrijf): €3,50 per snijkant. Elke kant doet 70 stuks: €3,50 / 70 = €0,05 aan wisselplaat per stuk.\n\nEen HSS-beitel is goedkoper in aanschaf, maar op zo’n kwart van de snijsnelheid duurt elke snede zo’n vier keer zo lang. Bij €90 per uur machinetijd kost dat veel meer dan vijf cent per stuk.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Dat is een M-soort, die is voor rvs. Pak de blauwe doos, de P-soort, voor deze as.”',
      recall: [
        {
          q: 'Waarom draait een insteller een versleten wisselplaat naar de volgende kant in plaats van hem na te slijpen?',
          options: ['Slijpen vraagt een slijpmachine naast elke draaibank', 'Elke kant is een verse snijkant op dezelfde plek, dus de maat blijft gelijk', 'Het omdraaien bespaart de insteller het lezen van het gereedschapsnummer', 'Een geslepen plaatje heeft een andere dikte en past in geen enkele houder'],
          answer: 'Elke kant is een verse snijkant op dezelfde plek, dus de maat blijft gelijk',
          why: 'Door te draaien komt een verse snijkant op dezelfde plek in de houder, dus de maat verandert niet en de insteller hoeft niets te corrigeren.',
        },
        {
          q: 'Wat vertellen de laatste twee cijfers, 08, in de code CNMG 120408?',
          options: ['De dikte: 8 mm', 'De hoekradius: 0,8 mm', 'Het aantal snijkanten: 8', 'De soort'],
          answer: 'De hoekradius: 0,8 mm',
          why: 'Het laatste cijferpaar is de hoekradius in tienden van een millimeter.',
        },
        {
          q: 'Welke ISO-materiaalgroep en kleur staan voor gewoon staal?',
          options: ['P, blauw', 'M, geel', 'K, rood', 'N, groen'],
          answer: 'P, blauw',
          why: 'P is staal, M roestvast staal, K gietijzer, N non-ferrometalen zoals aluminium.',
        },
        {
          q: 'Waarom wordt HSS nog gebruikt voor kleine boren en tappen?',
          options: ['Ze behouden hun hardheid beter bij hitte', 'Ze zijn taai en goedkoop, en breken minder snel', 'Ze slijten veel langzamer dan hardmetaal', 'Ze zijn het enige materiaal dat in een boorhouder past'],
          answer: 'Ze zijn taai en goedkoop, en breken minder snel',
          why: 'Hardmetaal is bros; een dunne hardmetalen tap of boor knapt sneller als er iets misgaat.',
        },
        {
          q: 'Een insteller moet een hele serie roestvast staal draaien en vindt in de kast alleen dozen met een P-kwaliteit. Wat doet de insteller?',
          options: ['Hij gebruikt de P-soort, de plaat is toch hardmetaal', 'Hij zet de snijsnelheid hoger voor het roestvast staal', 'Hij neemt een HSS-plaat van de beitel', 'Hij zoekt een doos met een soort voor roestvast staal'],
          answer: 'Hij zoekt een doos met een soort voor roestvast staal',
          why: 'Een P-soort werkt wel in rvs maar slijt snel. De soort moet bij de materiaalgroep passen, dus zoek je een plaat voor rvs.',
        },
      ],
      practice: [
        {
          q: 'Koppel elk materiaal aan zijn eigenschap.',
          kind: 'match',
          pairs: [
            ['HSS', 'Taai en goedkoop, voor kleine boren en tappen'],
            ['Hardmetaal', 'Blijft hard bij hitte, maar is bros'],
            ['Coating', 'Beschermt de snijkant tegen hitte en slijtage'],
            ['Gereedschapshouder', 'Stalen lichaam dat de plaat vastklemt'],
          ],
          why: 'HSS is taai, hardmetaal hard en bros, de coating beschermt en de houder klemt de wisselplaat vast.',
        },
        {
          q: 'Wat zegt de ISO-code CNMG 120408 over de plaat? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De vorm van de plaat', 'De dikte van de plaat', 'Het toerental waarop hij draait', 'De prijs van de plaat', 'De hoekradius van de punt'],
          answers: ['De vorm van de plaat', 'De dikte van de plaat', 'De hoekradius van de punt'],
          why: 'De code geeft vorm, dikte en hoekradius. Prijs en toerental staan er niet in.',
        },
      ],
      situation: {
        scene: 'Tijdens een gemba walk op een draaiafdeling zie je bij één machine drie verschillende dozen wisselplaten voor dezelfde order. De insteller zegt dat elke ploeg pakt “wat er in de kast ligt”.',
        ask: 'Wat vraag je?',
        model: 'Welke wisselplaat en soort staan op de gereedschapslijst voor deze order? Waarin verschillen de drie dozen: soort, spaanbreker, hoekradius? Verschillen standtijd of afkeur per ploeg? Als de gereedschapslijst duidelijk is en er alleen de voorgeschreven platen in de kast liggen, draait elke ploeg de order op dezelfde manier en kun je de resultaten eerlijk vergelijken.',
        rubric: [
          'Vraagt wat de gereedschapslijst voorschrijft',
          'Vraagt waarin de drie dozen verschillen',
          'Koppelt de plaatkeuze per ploeg aan verschillen in resultaat',
        ],
      },
      sayIt: 'Leg een nieuwe inkoper in 60 seconden uit wat de code op een doos wisselplaten betekent en waarom de soort ertoe doet.',
      terms: [
        { term: 'HSS', def: 'Snelstaal: taai, goedkoop gereedschapsstaal voor boren, tappen en speciaal gereedschap.' },
        { term: 'Hardmetaal', def: 'Korrels wolfraamcarbide gebonden met kobalt: heel hard en hittebestendig, maar bros.' },
        { term: 'Coating', def: 'Een laagje van een paar µm op gereedschap dat tegen hitte en slijtage kan.' },
        { term: 'Gereedschapshouder', def: 'Het stalen lichaam dat de wisselplaat vastklemt en in de revolver of spil past.' },
        { term: 'ISO-code', def: 'De letters en cijfers op een doos wisselplaten (ISO 1832): vorm, vrijloop, tolerantie, type, maat, dikte, hoekradius.' },
        { term: 'Materiaalgroep', def: 'ISO 513-groepen P, M, K, N, S, H, elk met een kleur, die een soort aan een werkstukmateriaal koppelen.' },
      ],
    },
    {
      id: 'eng.machining.tools',
      gist: 'Slijtage laat zich onder meer zien aan maatverloop en spilbelasting; stel de standtijd per snijkant in: te laat kost afkeur, te vroeg verspilt goedkope snijkanten.',
      film: 'eng.machining.tools',
      figure: 'eng.machining.insert',
      title: 'Slijtage, standtijd en koeling',
      pre: [
        {
          q: 'Wat kost bij een gemiddeld CNC-onderdeel meer: het snijgereedschap dat opgaat, of de machinetijd?',
          options: ['Het snijgereedschap, veruit', 'De machinetijd, veruit', 'Ongeveer gelijk', 'De koelvloeistof'],
          answer: 'De machinetijd, veruit',
          why: 'Gereedschap is vaak maar zo’n 3% van de stuksprijs; machinetijd is een veelvoud daarvan.',
        },
      ],
      parts: [
        {
          id: 'wear',
          title: 'Soorten slijtage en signalen',
          teach: [
            'Gereedschap slijt op verschillende manieren. Vrijloopslijtage: de snijkant zelf slijt weg, te zien als een dof randje langs de kant. Kolkslijtage: er ontstaat een kuiltje bovenop, waar de hete spaan overheen schuurt.\n\nUitbrokkelen: er springen stukjes uit de snijkant. Opbouwsnede: materiaal van het werkstuk last zich vast op de snijkant, vaak bij aluminium en zacht staal. Elk type wijst naar een andere oorzaak: snelheid, warmte, trilling of plakken.',
            'Slijtage groeit eerst langzaam, dan snel. Je ziet het aan maatverloop, een slechter oppervlak, bramen (scherpe randjes aan de kanten) en een stijgende spilbelasting: de motor moet harder werken, de besturing toont dat als percentage.\n\nVaak hoor je het eerst: de snede klinkt harder of gaat piepen. Daarna breekt het gereedschap, en dat kan het stuk afkeuren en de machine beschadigen.',
          ],
          why: [
            'Elke slijtagevorm ontstaat door iets anders: schuren geeft een dof randje, de hete spaan een kuiltje, trilling uitbrokkelen en plakkend materiaal een opbouwsnede. De vorm wijst dus naar de oorzaak.',
            'Een botte snijkant moet harder duwen om te snijden. Daardoor stijgt de belasting, schuift de maat op en wordt het oppervlak ruwer, wat je merkt voordat het gereedschap breekt.',
          ],
          simpler: [
            'Denk aan de zolen van een paar schoenen. De rand slijt dof, het midden krijgt een kuiltje en soms springt er een stukje af. Waar je loopt en hoe, bepaalt hoe de zool slijt.',
            'Denk aan een stuk zeep. Het wordt langzaam kleiner en dan lijkt het plotseling op. Een gereedschap slijt ook langzaam en dan snel, dus je let op signalen voordat het gedaan is.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'life',
          title: 'De standtijd instellen',
          teach: [
            'De standtijd zet je in snijminuten of in stuks per snijkant, bijvoorbeeld 15 minuten of 120 stuks. De besturing telt mee. Op de grens roept hij een zustergereedschap op, een identiek reservegereedschap in het magazijn (de gereedschapsopslag van de machine), of stopt hij voor een wissel.\n\nTe laat betekent afkeur; te vroeg verspilt snijkanten, maar die zijn goedkoop. Een wisselplaat van €12 met 4 snijkanten is €3 per kant.',
          ],
          why: [
            'De besturing telt snijminuten of stuks mee en grijpt in op de grens, voordat de slijtage de maat of het gereedschap kapotmaakt. Een goedkope snijkant wisselen kost minder dan een afgekeurd stuk.',
          ],
          simpler: [
            'Denk aan een zaklamp met batterijen. Je vervangt ze op tijd, niet pas als het licht uitvalt in het donker. Een goedkope batterij wisselen is makkelijker dan op een donker pad te staan.',
          ],
          ask: ['r0'],
        },
        {
          id: 'coolant',
          title: 'Koelsmeermiddel',
          teach: [
            'Koelsmeermiddel koelt, smeert en spoelt spanen weg. De meeste bedrijven gebruiken emulsie: olie gemengd met water, meestal 5 tot 8% olie. Dat meet je met een refractometer, een klein handmeetapparaatje dat het olieaandeel uit een druppel afleest.\n\nTe mager: roest, korte standtijd, bacteriën; na een weekend stilstand kan de tank naar rotte eieren stinken. Te vet: schuim en huidproblemen. Hogedrukkoeling, zo’n 70 bar (70 keer de gewone luchtdruk), door het gereedschap gepompt, breekt de spanen in diepe gaten.',
          ],
          why: [
            'Koelsmeermiddel koelt en smeert de snijkant en spoelt spanen weg, maar alleen als de emulsie de goede sterkte heeft. Te weinig olie smeert en beschermt tegen roest niet genoeg, te veel geeft schuim.',
          ],
          simpler: [
            'Denk aan een tuinslang waarmee je een terras schoonspuit. Het water spoelt vuil weg en koelt de stenen. Is er te weinig kracht, dan blijft het vuil liggen. Zo werkt koelvloeistof bij de spanen.',
          ],
          ask: ['r3'],
        },
        {
          id: 'mgmt',
          title: 'Gereedschapsbeheer',
          teach: [
            'Gereedschapsbeheer bepaalt hoeveel tijd de machine echt kan verspanen. Voorinstellen betekent dat je lengte en radius van elk gereedschap op een apart apparaat meet voordat het de machine in gaat, zodat de machine niet stilstaat terwijl de insteller meet. Klaarzetten betekent alle gereedschap voor de volgende order vooraf verzamelen.\n\nOperators en engineers steggelen over standtijd oprekken. Goede vraag: hoe is de standtijdgrens bepaald, en hoe vaak breekt een gereedschap vóór die grens?',
          ],
          why: [
            'Tijd waarin de machine meet of wacht op gereedschap is tijd waarin hij niet verspaant. Alles wat buiten de machine kan, zoals voorinstellen en klaarzetten, houdt de spil draaiend.',
          ],
          simpler: [
            'Denk aan een operatiekamer. De instrumenten liggen al klaar op het plateau voordat de operatie begint, zodat de chirurg niet hoeft te wachten. Zo houden voorinstellen en klaarzetten de machine bezig.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'insertlife',
          title: 'Wisselplaten oprekken',
          example: {
            kind: 'worked',
            text: 'Een wisselplaat kost €12 en heeft 4 snijkanten: €3 per snijkant. Elke kant doet 80 stuks: €0,0375 aan wisselplaat per stuk. Oprekken naar 100 stuks bespaart €0,0075 per stuk, €7,50 per 1.000 stuks.\n\nMaar een opgerekte snijkant breekt zo’n keer per 1.000 stuks. Elke breuk keurt een stuk van €45 af en zet de machine 30 minuten stil à €90 per uur: nog eens €45. Je bespaart €7,50 en riskeert €90. Wisselen op 80 is goedkoper.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Stop met die wisselplaten oprekken. We besparen zeven vijftig aan hardmetaal per duizend stuks en verliezen negentig euro elke keer dat er eentje knapt.”',
      recall: [
        {
          q: 'Wat doet de besturing als een gereedschap zijn ingestelde standtijd bereikt?',
          options: ['Hij gaat gewoon door tot het gereedschap breekt', 'Hij roept het zustergereedschap op of stopt voor een wissel', 'Hij telt de snijminuten opnieuw vanaf nul zonder wissel', 'Hij verlaagt de spilbelasting van het gereedschap'],
          answer: 'Hij roept het zustergereedschap op of stopt voor een wissel',
          why: 'De besturing telt snijminuten of stuks mee. Op de grens grijpt hij in, zodat er geen afkeur of breuk van komt.',
        },
        {
          q: 'Welke signalen wijzen op versleten gereedschap?',
          options: ['Stijgende spilbelasting en verlopende maten', 'Koelvloeistof die kouder wordt', 'Snellere cyclustijden', 'Glanzender spanen'],
          answer: 'Stijgende spilbelasting en verlopende maten',
          why: 'Een botte snijkant heeft meer kracht nodig en snijdt iets anders naarmate hij slijt.',
        },
        {
          q: 'Waarom stellen bedrijven gereedschap voor, dus meten ze het buiten de machine?',
          options: ['Het gereedschap slijt er langzamer door in de snede', 'De machine blijft snijden terwijl het gereedschap elders wordt gemeten', 'Klanten eisen dat gereedschap buiten de machine wordt gemeten', 'Het vervangt de eerste-stukcontrole op het eerste stuk'],
          answer: 'De machine blijft snijden terwijl het gereedschap elders wordt gemeten',
          why: 'Meten in de machine is verloren spiltijd; een voorinstelapparaat haalt dat werk naar buiten.',
        },
        {
          q: 'De concentratie van de emulsie (het aandeel olie in het water) is gezakt naar 2%, terwijl 5 tot 8% de norm is. Wat verwacht je?',
          options: ['Een beter oppervlak', 'Meer schuim', 'Niets, de concentratie maakt niet uit', 'Roest en een kortere standtijd'],
          answer: 'Roest en een kortere standtijd',
          why: 'Een te magere emulsie smeert en beschermt te weinig.',
        },
        {
          q: 'Een operator vindt de standtijdgrens te laag, omdat de wisselplaten bij de grens nog goed lijken. Welke vraag helpt het meest?',
          options: ['Hoe is de grens bepaald, en hoe vaak breekt een snijkant ervoor?', 'Welke leverancier heeft de langste lijst met kwaliteiten?', 'Kan de operator de teller op drukke dagen overslaan?', 'Is de koelvloeistoftank groot genoeg voor een langere standtijd?'],
          answer: 'Hoe is de grens bepaald, en hoe vaak breekt een snijkant ervoor?',
          why: 'Een grens is een afweging tussen weggegooide snijkantlevensduur en het risico op breuk. Als je weet hoe de grens is bepaald en hoe vaak een kant eerder breekt, zie je of hij kan opschuiven.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke slijtagevorm aan hoe hij eruitziet.',
          kind: 'match',
          pairs: [
            ['Vrijloopslijtage', 'Een dof randje langs de kant'],
            ['Kolkslijtage', 'Een kuiltje bovenop'],
            ['Uitbrokkelen', 'Stukjes springen uit de snijkant'],
            ['Opbouwsnede', 'Werkstukmateriaal last zich vast'],
          ],
          why: 'Schuren geeft het dove randje, de hete spaan het kuiltje, trilling laat stukjes springen en plakken geeft de opbouwsnede.',
        },
        {
          q: 'Zet de stappen van gereedschapsbeheer voor de volgende order in de goede volgorde.',
          kind: 'order',
          items: ['Het gereedschap voor de order verzamelen', 'Lengte en radius meten op het voorinstelapparaat', 'Het gereedschap met zijn maten in het magazijn laden', 'De order starten'],
          why: 'Verzamelen en meten gebeuren buiten de machine, dan laad je alles, en pas dan start de order zodat de spil niet hoeft te wachten.',
        },
      ],
      situation: {
        scene: 'Je bent bij een klant met een verspanerij. De nachtploeg heeft drie boorbreuken per week op één bewerking. De ploegleider wil overstappen op een goedkopere boorleverancier, “want ze breken toch steeds”.',
        ask: 'Wat vraag je?',
        model: 'Staat er een standtijdteller op die boor, en waar staat die op? Wat is de emulsieconcentratie op die machine, en komt de koeling echt bij de punt van de boor? En is het alleen ’s nachts? Zo ja, wat is er ’s nachts anders: materiaalpartij, gereedschapswissels, wie stelt in? Een goedkopere boor onder dezelfde omstandigheden breekt waarschijnlijk vaker.',
        rubric: [
          'Vraagt naar de instelling van de standtijd',
          'Vraagt naar emulsieconcentratie en toevoer van de koeling',
          'Vraagt wat er anders is in de nachtploeg',
        ],
      },
      sayIt: 'Leg een inkoper in 60 seconden uit waarom het goedkoopste snijgereedschap zelden het goedkoopste onderdeel oplevert.',
      terms: [
        { term: 'Vrijloopslijtage', def: 'Slijtage langs de snijkant, te zien als een dof randje; de belangrijkste maat voor een versleten gereedschap.' },
        { term: 'Opbouwsnede', def: 'Materiaal van het werkstuk dat op de snijkant vastlast en maat en oppervlak verpest.' },
        { term: 'Spilbelasting', def: 'Hoe hard de spilmotor werkt, als percentage op de besturing.' },
        { term: 'Zustergereedschap', def: 'Een identiek reservegereedschap in het magazijn dat het overneemt aan het eind van de standtijd.' },
        { term: 'Emulsie', def: 'Koelsmeermiddel van olie gemengd met water, meestal 5 tot 8% olie.' },
        { term: 'Voorinstellen', def: 'Lengte en radius van gereedschap buiten de machine meten.' },
      ],
    },
    {
      id: 'eng.machining.toollife',
      gist: 'De Taylorvergelijking toont hoe de standtijd met de snelheid daalt: bij n = 0,25 laat 25 % meer snelheid minder dan de helft over.',
      figure: 'eng.machining.insert',
      title: 'Standtijd: Taylor, slijtagegrenzen en gereedschapsbeheer',
      pre: [
        {
          q: 'Een bedrijf zet de snijsnelheid 25 % hoger. Wat gebeurt er ongeveer met de standtijd van een hardmetalen wisselplaat?',
          options: ['Die daalt zo’n 25 %', 'Die blijft gelijk', 'Die daalt met meer dan de helft', 'Die stijgt'],
          answer: 'Die daalt met meer dan de helft',
          why: 'Met een gangbare Taylor-exponent van 0,25: standtijd × 0,8⁴ = 0,41, dus zo’n 59 % korter.',
        },
      ],
      parts: [
        {
          id: 'taylor',
          title: 'De Taylorvergelijking',
          teach: [
            'In 1907 publiceerde F.W. Taylor hoe de standtijd afhangt van de snijsnelheid. De Taylorvergelijking: V × Tⁿ = C. V is de snijsnelheid in m/min, T de standtijd in snijminuten, n en C zijn constanten voor één gereedschap en werkstukmateriaal.\n\nDe Taylor-exponent n is klein: leerboeken geven zo’n 0,1 tot 0,2 voor HSS en zo’n 0,2 tot 0,5 voor hardmetaal. Hoe kleiner n, hoe harder de standtijd op de snelheid reageert.',
          ],
          why: [
            'De standtijd gaat met een macht van de snelheid, niet in een rechte lijn. Is de exponent klein, dan is die macht groot, dus een kleine stap in snelheid geeft een grote verandering in standtijd.',
          ],
          simpler: [
            'Denk aan een kampvuur. Blaas je een klein beetje harder, dan brandt het hout veel sneller op. De hitte neemt snel toe, dus de brandtijd daalt sterk. Zo reageert een snijkant op snelheid.',
          ],
          ask: ['r1'],
        },
        {
          id: 'speed',
          title: 'Sneller of langzamer',
          teach: [
            'Omgeschreven: T2 = T1 × (V1 / V2) tot de macht 1/n. Bij n = 0,25 is die macht 4. Zet de snelheid 25 % hoger, van 200 naar 250 m/min: T2 = T1 × 0,8⁴ = 0,41 × T1. Meer dan de helft van de standtijd weg voor 25 % meer snelheid.\n\nAndersom werkt het ook: 20 % langzamer en de standtijd verdubbelt ruim. Daarom zien operators die hem “een tikje terugdraaien” hun gereedschap veel langer meegaan, terwijl de cyclustijd ongemerkt oploopt.',
          ],
          why: [
            'Een hogere snelheid maakt de snijkant heter en de hitte versnelt de slijtage meer dan evenredig. Omgekeerd levert een tikje langzamer veel standtijd op, tegen een kleine stijging van de cyclustijd.',
          ],
          simpler: [
            'Denk aan een hardloper. Een tikje langzamer en de loper houdt het veel langer vol. Op topsnelheid is de adem snel op. De snijkant gedraagt zich net zo.',
          ],
          pictures: [
            { id: 'eng.machining.toollife.speed', alt: 'Wat een andere snelheid met de standtijd doet: 25 % sneller geeft 0,41 keer de standtijd, 20 % langzamer geeft ruim het dubbele.' },
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'end',
          title: 'Wanneer is het gereedschap op?',
          teach: [
            'Wanneer is een gereedschap op? Laboratoriumtests gebruiken een slijtagecriterium: meestal een vrijloopslijtage (VB) van gemiddeld 0,3 mm, of 0,6 mm op het slechtste punt (ISO 3685, de standaard standtijdtest). Op de vloer is het echte criterium het werkstuk: maat, oppervlak of bramen die buiten de specificatie gaan.\n\nDus de engineer zet de standtijd per bewerking op basis van data: het aantal stuks per snijkant waarbij de kwaliteit begint te zakken, min een veiligheidsmarge.',
          ],
          why: [
            'In een test is gereedschap op als de slijtage een afgesproken waarde haalt. In de productie is het op als het werkstuk buiten de specificatie valt, dus de grens komt uit data van het echte werk.',
          ],
          simpler: [
            'Denk aan een tandenborstel. Je vervangt hem als de haren omgebogen zijn en niet meer goed schoonmaken, niet pas als hij kapot is. Het resultaat bepaalt wanneer hij op is.',
          ],
          ask: ['r2'],
        },
        {
          id: 'mgmt',
          title: 'Gereedschapsbeheer',
          teach: [
            'Gereedschapsbeheer maakt daar routine van: een teller per gereedschap in de besturing, een zustergereedschap (een identiek reservegereedschap in het magazijn) dat het overneemt als de teller op is, en gereedschapsbewaking die de spilbelasting volgt en de machine stopt als een gereedschap breekt.\n\nOnbemande ploegen draaien erop. Vraag: hoe is elke standtijdgrens bepaald, hoe vaak faalt een gereedschap vóór zijn grens, en is er een zustergereedschap voor elk gereedschap dat ’s nachts op raakt?',
          ],
          why: [
            'Een teller, een zustergereedschap en bewaking nemen de beslissing uit de handen van de operator. Daardoor draait een machine ook door als niemand kijkt, en stopt hij als een gereedschap breekt.',
          ],
          simpler: [
            'Denk aan een voetbalteam met een bank. De trainer wisselt een vermoeide speler op tijd, en een wisselspeler neemt meteen over, zodat het spel niet stilvalt.',
          ],
          pictures: [
            { id: 'eng.machining.toollife.management', alt: 'Gereedschapsbeheer in drie stappen: een teller per gereedschap, een zustergereedschap dat het overneemt en gereedschapsbewaking die de machine stopt bij een breuk.' },
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'turning',
          title: 'Een draaibewerking',
          example: {
            kind: 'faded',
            text: 'Een draaibewerking loopt op 200 m/min met een hardmetalen wisselplaat. De standtijd is 15 snijminuten per snijkant en elk stuk vraagt 0,5 minuut snijden, dus één snijkant maakt 30 stuks. De gegevens van de leverancier geven n = 0,25.\n\nDe planner wil kortere cycli en stelt 220 m/min voor, 10 % sneller. Op die snelheid zakt de standtijd naar ongeveer 10 minuten en de snijtijd per stuk naar ongeveer 0,45 minuut: zo’n 22 stuks per snijkant.',
            ask: 'Loont die 10 % extra snelheid? Wat vergelijk je voordat je beslist?',
            reveal: 'Elk stuk gaat zo’n 10 % sneller, maar één snijkant maakt ongeveer een kwart minder stuks, dus je wisselt vaker. Het loont alleen als de bespaarde machinetijd meer waard is dan de extra snijkanten en de extra stops. Vergelijk de kosten van een snijkant en de wisseltijd met de machinetijd: dat rekent het volgende niveau uit.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Je bent van tweehonderd naar tweeëntwintig gegaan en snapt niet waarom de snijkanten een derde korter meegaan? Dat is Taylor, niet de leverancier.”',
      recall: [
        {
          q: 'Een operator draait de snelheid een tikje terug. Wat gebeurt er met standtijd en cyclustijd?',
          options: ['De standtijd stijgt licht, de cyclustijd stijgt sterk', 'De standtijd en de cyclustijd veranderen nauwelijks', 'De standtijd stijgt sterk, de cyclustijd loopt maar licht op', 'De standtijd daalt, de cyclustijd daalt ook'],
          answer: 'De standtijd stijgt sterk, de cyclustijd loopt maar licht op',
          why: 'De standtijd reageert sterk op snelheid, de tijd per stuk maar evenredig. Een tikje langzamer wint dus veel standtijd tegen een beetje cyclustijd.',
        },
        {
          q: 'Wat betekent een kleine Taylor-exponent n?',
          options: ['De standtijd hangt nauwelijks af van de snelheid', 'De standtijd reageert sterk op de snijsnelheid', 'Het gereedschap is van keramiek', 'De koeling is te mager'],
          answer: 'De standtijd reageert sterk op de snijsnelheid',
          why: 'De standtijd verandert met de snelheidsverhouding tot de macht 1/n; een kleine n maakt die macht groot.',
        },
        {
          q: 'Wat is in een standaard standtijdtest een gangbaar criterium voor het einde van de standtijd?',
          options: ['De wisselplaat breekt', 'Een vrijloopslijtage van gemiddeld 0,3 mm', 'De koeling wordt 40 °C', 'De spilbelasting bereikt 100 %'],
          answer: 'Een vrijloopslijtage van gemiddeld 0,3 mm',
          why: 'Tests volgens ISO 3685 gebruiken vaak VB 0,3 mm gemiddeld, of 0,6 mm op het slechtste punt.',
        },
        {
          q: 'Een machine draait ’s nachts onbemand. Wat voorkomt een stilstand als een snijkant om 2 uur ’s nachts zijn grens haalt?',
          options: ['Een grotere koelvloeistoftank voor de nachtploeg', 'Een zustergereedschap in het magazijn dat overneemt als de teller afloopt', 'Een lager toerental voor de gereedschappen in het programma', 'Een langer programma dat hetzelfde stuk twee keer maakt'],
          answer: 'Een zustergereedschap in het magazijn dat overneemt als de teller afloopt',
          why: 'De besturing schakelt zelf over op het reservegereedschap; er hoeft niemand bij te zijn.',
        },
        {
          q: 'De planner wil kortere cycli en verhoogt de snelheid iets. Wat is het gevolg voor de wissels?',
          options: ['Er hoeven minder snijkanten gewisseld te worden, want een stuk is sneller klaar', 'Het aantal wissels verandert niet, want snelheid doet er hier niet toe', 'De snijkanten gaan langer mee, want ze snijden sneller en zijn eerder klaar', 'Per stuk wissel je vaker; of dat loont hangt af van de wisselkosten'],
          answer: 'Per stuk wissel je vaker; of dat loont hangt af van de wisselkosten',
          why: 'De standtijd daalt sneller dan de snijtijd. Je wisselt dus vaker, en de winst in machinetijd moet tegen wissel- en gereedschapskosten opwegen.',
        },
      ],
      practice: [
        {
          q: 'Wat gebeurt er bij een hogere snijsnelheid? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De snijtijd per stuk wordt korter', 'De standtijd wordt langer', 'De standtijd wordt sterk korter', 'De Taylor-exponent n verandert', 'De snijkant blijft even koel'],
          answers: ['De snijtijd per stuk wordt korter', 'De standtijd wordt sterk korter'],
          why: 'Sneller snijden geeft minder snijtijd, maar de snijkant wordt heter en de standtijd daalt hard. De exponent is een vaste eigenschap van gereedschap en materiaal.',
        },
        {
          q: 'Koppel elk onderdeel van gereedschapsbeheer aan zijn taak.',
          kind: 'match',
          pairs: [
            ['Teller', 'Houdt de snijminuten of stuks van een gereedschap bij'],
            ['Zustergereedschap', 'Neemt over als de teller op is'],
            ['Gereedschapsbewaking', 'Stopt de machine bij een breuk'],
            ['Slijtagecriterium', 'De grens waarbij een gereedschap op is'],
          ],
          why: 'De teller telt, het zustergereedschap neemt over, de bewaking stopt de machine bij breuk en het criterium zegt wanneer het gereedschap op is.',
        },
      ],
      situation: {
        scene: 'Bij een toeleverancier van draaiwerk wil de fabrieksdirecteur op alle draaibanken 15 % sneller draaien om capaciteit te winnen. De gereedschapsengineer waarschuwt dat “de rekening voor wisselplaten door het dak gaat”.',
        ask: 'Wat vraag je om aan beide kanten getallen te zetten?',
        model: 'Wat zijn nu de standtijd en het aantal stuks per snijkant op de belangrijkste orders, en kennen we de Taylor-exponent van deze soorten van de leverancier? Bij n = 0,25 kost 15 % sneller zo’n 40 % standtijd. Hoe vaak wisselen we dan, en moet daar iemand bij zijn? Kunnen we het een week op één order proberen en stuks per snijkant en afkeur tellen?',
        rubric: [
          'Vraagt naar de huidige standtijd en stuks per snijkant',
          'Gebruikt het Taylorverband om het effect te schatten',
          'Stelt een korte proef voor met getelde resultaten',
        ],
      },
      sayIt: 'Leg een planner in 60 seconden uit waarom een beetje meer snijsnelheid veel standtijd kost.',
      terms: [
        { term: 'Taylorvergelijking', def: 'V × Tⁿ = C: het verband tussen snijsnelheid en standtijd.' },
        { term: 'Taylor-exponent', def: 'De constante n in de Taylorvergelijking; een kleine n betekent dat de standtijd sterk op snelheid reageert.' },
        { term: 'Slijtagecriterium', def: 'De afgesproken hoeveelheid slijtage waarbij een gereedschap als versleten telt, bijvoorbeeld VB 0,3 mm.' },
        { term: 'Gereedschapsbewaking', def: 'De besturing volgt de spilbelasting en stopt de machine als een gereedschap breekt of versleten is.' },
      ],
    },
    {
      id: 'eng.machining.toolcost',
      gist: 'Snijkosten per stuk zijn machinetijd, gereedschapswissels en gereedschapskosten; sneller snijden verkleint alleen de machinetijd, dus het totaal heeft een minimum.',
      figure: 'eng.machining.insert',
      title: 'Gereedschapskosten per stuk: de economische snijsnelheid',
      pre: [
        {
          q: 'Snijgereedschap is vaak maar zo’n 3 % van de kostprijs van een verspaand onderdeel. Betekent dat dat de gereedschapskeuze nauwelijks uitmaakt voor de kosten?',
          options: ['Ja, 3 % is te weinig om aandacht aan te besteden', 'Nee: het gereedschap bepaalt snelheid en stops, en die bepalen de machinetijd', 'Ja, behalve als het gereedschap tijdens de klus breekt', 'Nee, want gereedschap is in werkelijkheid 30 % van de kosten'],
          answer: 'Nee: het gereedschap bepaalt snelheid en stops, en die bepalen de machinetijd',
          why: 'Machinetijd is het grote deel van de kostprijs, en het gereedschap bepaalt hoe snel en hoe lang de machine kan verspanen.',
        },
      ],
      parts: [
        {
          id: 'pieces',
          title: 'De drie kostendelen',
          teach: [
            'De kosten per stuk uit het verspanen hebben drie delen. Machinetijd: snijtijd × het machine-uurtarief (de kostprijsmodule legt uit waar dat tarief vandaan komt). Wissels: de tijd om een snijkant te wisselen, verdeeld over de stuks per snijkant. Gereedschap: de prijs van een snijkant, op dezelfde manier verdeeld.\n\nSneller snijden maakt het eerste deel kleiner en de andere twee groter, omdat de standtijd snel daalt (Taylor). Daartussen ligt het laagste totaal: de economische snijsnelheid.',
          ],
          why: [
            'Sneller snijden verkleint alleen de machinetijd. Door de hogere hitte gaat de snijkant eerder op, dus wissels en gereedschap worden groter. Daardoor ligt het laagste totaal ergens in het midden.',
          ],
          simpler: [
            'Denk aan een leerling die voor een toets leert. Sneller lezen scheelt tijd, maar er blijft minder hangen en dan moet je vaker teruglezen. De beste manier zit ergens in het midden.',
          ],
          pictures: [
            { id: 'eng.machining.toolcost.pieces', alt: 'De drie delen van de kosten per stuk: machinetijd wordt kleiner bij sneller snijden, wissels en gereedschap worden groter.' },
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'levers',
          title: 'Twee hefbomen',
          teach: [
            'De uitkomst uit het leerboek geeft de economische standtijd: T = (1/n − 1) × (wisseltijd + kosten per snijkant / machinekosten per minuut). Bij n = 0,25 is de eerste factor 3.\n\nVoorbeeld: een snijkant wisselen duurt 1 minuut, een snijkant kost €3, de machine kost €90 per uur, dus €1,50 per minuut. €3 / €1,50 = 2 minuten. T = 3 × (1 + 2) = 9 minuten. Zet de snelheid zo dat een snijkant zo’n 9 snijminuten meegaat.',
            'Daar volgen twee hefbomen uit. Een kortere wisseltijd, met een zustergereedschap of een snelwisselhouder, maakt de economische standtijd korter, dus je mag sneller snijden. Duur gereedschap, zoals een massieve hardmetalen vingerfrees van €60, maakt hem langer, dus die laat je rustiger lopen.\n\nDe kostencurve is vlak rond het minimum: een beetje ernaast kost meestal weinig. Ver ernaast, traag uit gewoonte of snel uit hoop, kost echt geld.',
          ],
          why: [
            'De standtijd moet de hele kosten van een wissel terugverdienen: de tijd die de machine stilstaat plus de prijs van de snijkant. Wordt wisselen goedkoper, dan loont een kortere standtijd en dus snelheid.',
            'Een duur gereedschap maakt elke snijkant zwaarder om weg te gooien. Zo loont het om hem rustig te laten lopen, zodat hij langer meegaat. De kostencurve is rond het minimum vlak, dus kleine afwijkingen kosten weinig.',
          ],
          simpler: [
            'Denk aan een lamp. Gaat het wisselen van een lamp snel, dan vervang je hem liever vroeg. Kost het veel moeite, dan laat je hem zo lang mogelijk branden.',
            'Denk aan een dure vaas en een goedkope mok. De vaas zet je op een veilige plek en je behandelt hem voorzichtig; de mok gooi je in de gootsteen. Zo loopt dure gereedschap rustiger.',
          ],
          pictures: [
            { id: 'eng.machining.toolcost.levers', alt: 'Twee hefbomen op de economische standtijd: een kortere wisseltijd geeft sneller snijden, duur gereedschap geeft rustiger lopen.' },
          ],
          ask: ['r1', 'r2', 'c1'],
        },
        {
          id: 'std',
          title: 'Standaardisatie',
          teach: [
            'Het grotere geld zit vaak in gereedschapsstandaardisatie: minder verschillende wisselplaten en houders, hetzelfde gereedschap voor dezelfde vorm op elke machine. Dat betekent minder artikelen op voorraad, grotere inkoopvolumes, minder gereedschapswissels tussen orders, en beproefde snijgegevens die elke insteller kent.\n\nGeloofwaardige vragen: hoeveel soorten wisselplaten hebben we op voorraad, en hoeveel hebben we nodig? Wie bepaalt de snijgegevens, en waarmee? Kopen we gereedschap per stuk of betalen we per verspaand onderdeel?',
          ],
          why: [
            'Met minder verschillende artikelen koop je meer van elk in en zit er minder voorraad. Iedereen kent dan dezelfde gereedschappen en snijgegevens, dus er worden minder wissels en fouten gemaakt bij een nieuwe order.',
          ],
          simpler: [
            'Denk aan een keuken met één soort bestek. Je koopt makkelijk bij, de la is overzichtelijk en niemand hoeft te zoeken welk lepeltje waarbij hoort.',
          ],
          ask: ['r3'],
        },
        {
          id: 'sister',
          title: 'Een zustergereedschap',
          example: {
            kind: 'faded',
            text: 'De wisselplaat uit de standtijdles snijdt op 200 m/min en doet 15 minuten per snijkant. Een snijkant wisselen kost de operator 2 minuten, een snijkant kost €4 en de machine kost €90 per uur. Dit zijn de cijfers van het bedrijf, als aanname.\n\nUitgerekend met de formule voor economische standtijd is de goedkoopste standtijd zo’n 14 minuten, bij ongeveer 204 m/min, dus de huidige snelheid klopt ongeveer. Met een zustergereedschap zakt de stop voor een wissel naar ongeveer 0,3 minuut: de goedkoopste standtijd wordt zo’n 9 minuten, bij ongeveer 228 m/min.',
            ask: 'Waarom schuift een zustergereedschap de goedkoopste snijsnelheid omhoog, en wat zegt dat over wanneer je sneller mag snijden?',
            reveal: 'Een wissel kost nu bijna geen machinetijd, dus een snijkant sneller opgebruiken is goedkoop. Een kortere standtijd loont dan, en de laagste totaalkosten liggen bij een hogere snelheid. Sneller wordt pas goedkoper als wisselen goedkoop is.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Jaag niet op de goedkoopste wisselplaat, jaag op het goedkoopste stuk. Kost een wissel twee minuten, draai dan rustiger; maak de wissel sneller en je kunt harder.”',
      recall: [
        {
          q: 'Waarom heeft de totale kostprijs per stuk een minimum bij een bepaalde snijsnelheid?',
          options: ['Omdat de machine in de praktijk niet sneller kan dan die snelheid', 'Omdat het stuk dan te heet wordt om daarna te meten', 'Omdat sneller snijden machinetijd bespaart maar wissels en gereedschap duurder maakt', 'Omdat de koeling dan sneller uit de tank is opgebruikt'],
          answer: 'Omdat sneller snijden machinetijd bespaart maar wissels en gereedschap duurder maakt',
          why: 'Eén deel daalt met de snelheid, de andere twee stijgen. De som heeft daardoor een laagste punt, de economische snijsnelheid.',
        },
        {
          q: 'Waarom maakt een kortere wisseltijd een hogere economische snijsnelheid mogelijk?',
          options: ['Omdat de koeling beter werkt als wisselen snel gaat', 'Omdat elke wissel minder kost, dus snijkanten sneller opgebruiken goedkoper wordt', 'Omdat de spil meer vermogen krijgt na een snelle wissel', 'Omdat de wisselplaten harder worden als wisselen snel gaat'],
          answer: 'Omdat elke wissel minder kost, dus snijkanten sneller opgebruiken goedkoper wordt',
          why: 'De wisseltijd is onderdeel van de kosten van elke snijkant; maak hem kleiner en een kortere standtijd loont.',
        },
        {
          q: 'Een dure massieve hardmetalen vingerfrees vervangt een goedkope. Wat gebeurt er met zijn economische standtijd?',
          options: ['Hij wordt langer, dus je draait langzamer', 'Hij wordt korter, dus je draait sneller', 'Hij blijft gelijk, want de prijs doet er niet toe', 'Hij doet er niet meer toe, want het gereedschap is nu zo goed'],
          answer: 'Hij wordt langer, dus je draait langzamer',
          why: 'Een dure snijkant is zijn prijs alleen waard als hij langer snijdt, dus de goedkoopste standtijd wordt langer.',
        },
        {
          q: 'Wat levert gereedschapsstandaardisatie vooral op?',
          options: ['Hogere snijsnelheden voor de hele werkplaats', 'Minder soorten, minder wissels tussen klussen en bewezen snijdata', 'Een langere standtijd per snijkant in de snede', 'Het presetten van gereedschap is niet meer nodig'],
          answer: 'Minder soorten, minder wissels tussen klussen en bewezen snijdata',
          why: 'De winst zit in voorraad, inkoop, omstellen en kennis, niet in de snede zelf.',
        },
        {
          q: 'De berekende economische snelheid is 200 m/min. De planner draait voor de zekerheid 190. Hoeveel verandert de totaalprijs per stuk?',
          options: ['Nauwelijks: de kostencurve is vlak bij het laagste punt', 'Met ongeveer 5 %, evenredig met de snelheid', 'Sterk, want de standtijd hangt zo sterk van de snelheid af', 'Ze daalt, want langzamer draaien bespaart gereedschap'],
          answer: 'Nauwelijks: de kostencurve is vlak bij het laagste punt',
          why: 'Bij het laagste punt verandert de totaalprijs nauwelijks met de snelheid, dus een iets veiligere snelheid kost bijna niets.',
        },
      ],
      practice: [
        {
          q: 'Koppel elk kostendeel aan hoe het met de snijsnelheid verandert.',
          kind: 'match',
          pairs: [
            ['Machinetijd per stuk', 'Wordt kleiner bij sneller snijden'],
            ['Wisselkosten per stuk', 'Worden groter, want er wordt vaker gewisseld'],
            ['Gereedschapskosten per stuk', 'Worden groter, want snijkanten gaan sneller op'],
            ['Het totaal', 'Heeft een laagste punt ertussenin'],
          ],
          why: 'Alleen de machinetijd daalt met de snelheid, wissels en gereedschap stijgen en het totaal heeft daardoor een minimum.',
        },
        {
          q: 'Welke maatregelen of omstandigheden maken sneller snijden loonbaarder? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een snelwisselhouder', 'Duurder gereedschap', 'Een zustergereedschap', 'Traag draaien uit gewoonte', 'Een langere wisseltijd'],
          answers: ['Een snelwisselhouder', 'Een zustergereedschap'],
          why: 'Een snelwisselhouder en een zustergereedschap verkorten de wisseltijd, waardoor een kortere standtijd loont. Duur gereedschap en lange wissels pleiten juist voor rustiger lopen.',
        },
      ],
      situation: {
        scene: 'In een overleg met de inkoopmanager van een verspaningsbedrijf. Ze heeft 15 % korting op wisselplaten afgesproken met een nieuwe leverancier en wil volgende maand alle machines omzetten.',
        ask: 'Wat vraag je vóór de overstap?',
        model: 'Welk deel van onze kostprijs is wisselplaten, en welk deel machinetijd? Halen de nieuwe platen hetzelfde aantal stuks per snijkant bij dezelfde snijgegevens? We kunnen ze testen op twee hoofdorders en stuks per snijkant en afkeur tellen. Als de standtijd 20 % zakt, kunnen de extra wissels de 15 % besparing opeten. En vervangt de overstap artikelnummers, of komen er nieuwe naast de oude?',
        rubric: [
          'Vergelijkt gereedschapskosten met machinetijd',
          'Vraagt om een proef die stuks per snijkant telt',
          'Denkt aan het effect op het aantal gereedschapsartikelen',
        ],
      },
      sayIt: 'Leg een inkoopmanager in 60 seconden uit waarom de goedkoopste wisselplaat niet hetzelfde is als het goedkoopste stuk.',
      terms: [
        { term: 'Economische snijsnelheid', def: 'De snijsnelheid met de laagste totale kosten per stuk: machinetijd, wissels en gereedschap samen.' },
        { term: 'Economische standtijd', def: 'De standtijd bij die laagste kosten: (1/n − 1) × (wisseltijd + kosten per snijkant / machinekosten per minuut).' },
        { term: 'Wisseltijd', def: 'De tijd dat de machine stilstaat om een snijkant of gereedschap te wisselen.' },
        { term: 'Gereedschapsstandaardisatie', def: 'Minder, afgesproken gereedschappen gebruiken voor dezelfde vormen op elke machine.' },
      ],
    },
    {
      id: 'eng.machining.fixtures',
      gist: 'Opspanning houdt het werkstuk elke keer op dezelfde plek en stevig vast zonder te vervormen; het 3-2-1-principe zet de zes vrijheidsgraden vast.',
      figure: 'eng.machining.fixture',
      title: 'Opspanning en omstellen',
      pre: [
        {
          q: 'Welk deel van de beschikbare tijd verspaant een CNC-machine in een gemiddeld loonbedrijf (een bedrijf dat kleine series op bestelling maakt) echt metaal?',
          options: ['Zo’n 30–50%', 'Zo’n 80–90%', 'Zo’n 65%', 'Bijna 100%'],
          answer: 'Zo’n 30–50%',
          why: 'Omstellen, wachten op gereedschap of programma’s, meten en werkstukken laden nemen de rest.',
        },
      ],
      parts: [
        {
          id: 'hold',
          title: 'Opspannen',
          teach: [
            'Opspanning is hoe het werkstuk vastgehouden wordt: een bankschroef (een klem met twee bekken), een klauwplaat op een draaibank (drie bekken die om het werkstuk sluiten), een spantang (een ingezaagde huls die een staaf vastknijpt), of een mal, een houder gemaakt voor één specifiek werkstuk.\n\nDe taak: het werkstuk elke keer op precies dezelfde plek leggen en het stevig vasthouden tegen de snijkrachten, zonder het te vervormen.',
          ],
          why: [
            'Het werkstuk moet de snijkrachten uit de snede kunnen weerstaan en elke keer op dezelfde plek liggen. Het gereedschap past bij de vorm: een bek voor blokken, een klauwplaat voor ronde delen en een mal voor een eigen vorm.',
          ],
          simpler: [
            'Denk aan een hand die een pen vasthoudt. Stevig genoeg om te schrijven zonder dat hij wegglipt, maar niet zo hard dat hij doorbuigt. Een opspanning doet dat met een werkstuk.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'dof',
          title: 'Zes vrijheidsgraden',
          teach: [
            'Een los werkstuk kan op zes manieren bewegen: schuiven in drie richtingen en draaien om drie assen. Dat zijn de zes vrijheidsgraden.\n\nHet 3-2-1-principe zet ze alle zes vast: drie steunpunten onder het hoofdvlak, twee langs een zijkant, één aan het eind. Goede mallen positioneren op de referentievlakken, de vlakken die de tekening A, B en C noemt, en spannen het werkstuk naar die punten toe, nooit de lucht in.',
          ],
          why: [
            'Een werkstuk kan alleen niet bewegen als elke manier van bewegen door een steunpunt wordt geblokkeerd. Zes manieren vragen dus zes punten, en meer punten geven een wiebelend en overbepaald werkstuk.',
          ],
          simpler: [
            'Denk aan een boek dat je tegen een hoek van een kamer zet. De vloer en de muren houden het op zijn plek, zonder iets vast te lijmen. Zo houdt het principe een werkstuk vast.',
          ],
          ask: ['r0'],
        },
        {
          id: 'force',
          title: 'Spankracht',
          teach: [
            'Spankracht is een balans. Te weinig en het werkstuk verschuift onder de snede; te veel en een dunne wand buigt tijdens het bewerken en veert terug na het lossen.\n\nOplossingen: spannen op een dik deel, aandraaien met een momentsleutel (een sleutel die op een vaste draaikracht afslaat), of zachte bekken gebruiken: aluminium bekken die precies in de vorm van het werkstuk gefreesd zijn, zodat ze over een groot oppervlak grijpen.',
          ],
          why: [
            'Een dunne wand geeft mee onder de klem. Het werkstuk wordt tijdens het snijden rond gefreesd terwijl het is ingedrukt, en veert na het lossen terug naar zijn eigen vorm, dus het meet dan onrond.',
          ],
          simpler: [
            'Denk aan een plastic bekertje. Knijp je hard, dan deukt hij; maak je een gat terwijl hij is ingeknepen en laat je hem los, dan klopt het gat niet meer. Dunne wanden veren zo terug.',
          ],
          ask: ['r2'],
        },
        {
          id: 'change',
          title: 'Omstellen',
          teach: [
            'Omsteltijd is alles van het laatste goede stuk van de ene order tot het eerste goede stuk van de volgende: oude mal eraf, nieuwe erop, gereedschap laden, offsets zetten, eerste-stukcontrole. Meestal 30 minuten tot 3 uur.\n\nEen pallet is een basisplaat waar het werkstuk buiten de machine al op gespannen is. Een nulpuntspansysteem, een snelsluiting op de machinetafel, zet elke pallet binnen 0,005 mm op dezelfde plek terug, dus hij gaat erin en draait.',
          ],
          why: [
            'Alles wat na het laatste goede stuk moet gebeuren staat de machine stil. Een pallet en nulpuntsysteem verplaatsen het spannen en uitlijnen naar buiten de machine, waar de spil gewoon doorverspaant.',
          ],
          simpler: [
            'Denk aan een printer met een cartridge. De nieuwe ligt al klaar, past precies en klikt erin, en je kunt direct weer printen. Het voorbereiden gebeurde daarvoor al elders.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'error',
          title: 'Opspanfouten',
          teach: [
            'Opspanfouten zijn een grote bron van afkeur: een spaan onder het werkstuk (het kantelt), te veel spankracht, een werkstuk dat niet helemaal tegen de aanslagen (de vaste punten waar het tegenaan hoort te liggen) ligt, versleten bekken.\n\nHerkenbaar aan: een maat die verschilt tussen opspanningen maar niet binnen één, of één malpositie die altijd slechter is dan de andere. Goede vraag: volgt de afkeur de malpositie, de operator of het tijdstip van de dag?',
          ],
          why: [
            'Een fout in de opspanning is klein, maar elke snede neemt hem over. Daardoor valt hij op doordat de afkeur de malpositie volgt en niet de operator of de tijd.',
          ],
          simpler: [
            'Denk aan een tafelpoot met een kruimel eronder. De hele tafel wiebelt, maar alleen aan die ene kant. Zo wijst een fout die vastzit aan één positie naar de opspanning daar.',
          ],
          ask: ['r3'],
        },
        {
          id: 'housing',
          title: 'Een dunwandige behuizing',
          example: {
            kind: 'worked',
            text: 'Een aluminium behuizing met wanden van 2 mm en een boring van Ø40 H7 (een maatklasse die 0,025 mm toestaat). Hard vastgezet in een bankschroef meet de boring rond in de machine. Na het lossen is hij 0,04 mm onrond: afkeur.\n\nOplossing: spannen op de dikke flens, aangedraaid met een momentsleutel, en de boring blijft binnen 0,008 mm. Tweede probleem: spanen onder het werkstuk laten het 0,05 mm kantelen, dus een keer afblazen vóór het laden komt in de werkinstructie.\n\nHet omstellen gaat ook van 90 naar 25 minuten met een nulpuntpallet die buiten de machine geladen wordt.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “In de machine meet hij perfect en op de 3D-meetmachine is hij ovaal. Je spant hem te hard, hij veert terug.”',
      recall: [
        {
          q: 'Hoeveel vrijheidsgraden (manieren waarop een los werkstuk kan bewegen) legt het 3-2-1-principe vast?',
          number: 6,
          tolerance: 0.5,
          unit: '',
          why: 'Drie verschuivingen en drie rotaties: 3 + 2 + 1 = 6 punten.',
        },
        {
          q: 'Waarom maakt een nulpuntpallet het omstellen veel korter?',
          options: ['De machine draait sneller als er een pallet op zit', 'De machine meet het stuk zelf zodra de pallet erop staat', 'Het stuk wordt buiten de machine gespannen en komt op dezelfde plek terug', 'De mal is lichter dan een gewone bankschroef en dus sneller te tillen'],
          answer: 'Het stuk wordt buiten de machine gespannen en komt op dezelfde plek terug',
          why: 'Het spannen en uitlijnen gebeurt elders, terwijl de machine verspaant. De pallet wordt in de machine alleen nog neergezet op een bekende plek.',
        },
        {
          q: 'Een dunwandig werkstuk meet rond in de machine, maar ovaal na het lossen. Wat is de waarschijnlijke oorzaak?',
          options: ['Gereedschapsslijtage', 'Vervorming door het opspannen', 'Een fout programma', 'De temperatuur van de koeling'],
          answer: 'Vervorming door het opspannen',
          why: 'De klem buigt het werkstuk tijdens het verspanen; na het lossen veert het terug.',
        },
        {
          q: 'Een pallet draagt vier werkstukken in vier malposities. De stukken van één positie zijn altijd slechter. Waar kijk je eerst?',
          options: ['Het CAM-programma', 'Het materiaalcertificaat (testrapport van de staalfabriek)', 'De opleiding van de operator', 'Die malpositie: positioneerpunten, bekken, spanen'],
          answer: 'Die malpositie: positioneerpunten, bekken, spanen',
          why: 'Een probleem dat aan één positie vastzit, wijst naar de opspanning daar: de positioneerpunten, de bekken of spanen onder het werkstuk.',
        },
        {
          q: 'Een staaf van rond materiaal moet op een draaibank vast. Wat past het best?',
          options: ['Een bankschroef met twee bekken op de freestafel', 'Een klauwplaat met bekken die rond de staaf sluiten', 'Een mal die voor een vierkant blok is gemaakt', 'Een momentsleutel op de spil'],
          answer: 'Een klauwplaat met bekken die rond de staaf sluiten',
          why: 'Een klauwplaat sluit rondom op een rond werkstuk, en de draaibank draait hem mee. Een bankschroef is voor blokken op een freesmachine.',
        },
        {
          q: 'Een gietstuk ligt op vier vaste steunen en wiebelt een beetje. Wat gebeurt er als je de klemmen gewoon vastdraait?',
          options: ['Het gietstuk ligt dan vlak en het resultaat wordt beter', 'De klemmen buigen het gietstuk, en het veert terug na het losmaken', 'De steunen slijten weg en het probleem lost zichzelf op', 'De snijsnelheid moet omhoog om het goed te maken'],
          answer: 'De klemmen buigen het gietstuk, en het veert terug na het losmaken',
          why: 'De klemmen trekken het wiebelende gietstuk omlaag op de steunen en buigen het. Na het losmaken veert het terug, dus de bewerkte maat klopt niet.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke opspanning aan waarvoor hij dient.',
          kind: 'match',
          pairs: [
            ['Bankschroef', 'Blokken op een freesmachine'],
            ['Klauwplaat', 'Ronde delen op een draaibank'],
            ['Spantang', 'Een staaf die wordt vastgeknepen'],
            ['Mal', 'Een houder voor een specifiek werkstuk'],
          ],
          why: 'Elke opspanning past bij een vorm: blok, rond deel, staaf of een eigen werkstuk.',
        },
        {
          q: 'Zet de stappen van een omstelling in de goede volgorde.',
          kind: 'order',
          items: ['Oude mal eraf', 'Nieuwe mal erop', 'Gereedschap laden en offsets zetten', 'Eerste-stukcontrole'],
          why: 'Eerst weg met het oude, dan het nieuwe monteren, dan gereedschap en offsets en tot slot het eerste stuk meten.',
        },
      ],
      situation: {
        scene: 'Je staat bij een CNC-cel, een paar machines die als één eenheid draaien, met 6% afkeur op een beugel. De programmeur geeft de operators de schuld. Je ziet overal spanen liggen op de mallen en de machinetafel.',
        ask: 'Wat vraag je?',
        model: 'Wanneer ontstaat de afkeur: na het herladen, op bepaalde malposities, of willekeurig door de serie heen? Welke maat is af, en hoeveel? Als het vlakheid of positie is die verschilt tussen opspanningen, zijn spanen onder het werkstuk een goede verdachte, en een keer afblazen en schoonmaken in de werkinstructie kost bijna niets om te proberen.',
        rubric: [
          'Vraagt wanneer en waar de afkeur ontstaat',
          'Vraagt welke maat afwijkt en hoeveel',
          'Koppelt de zichtbare spanen aan een mogelijke opspanoorzaak',
        ],
      },
      sayIt: 'Leg een teamleider in 60 seconden uit waarom opspanning en mallen zoveel afkeur en omsteltijd veroorzaken.',
      terms: [
        { term: 'Mal', def: 'Een houder gemaakt voor één werkstuk, die het positioneert en vastspant tijdens het verspanen.' },
        { term: 'Vrijheidsgraden', def: 'De zes manieren waarop een los werkstuk kan bewegen: drie verschuivingen, drie rotaties.' },
        { term: '3-2-1-principe', def: 'Drie, twee en één positioneerpunten leggen alle zes vrijheidsgraden vast.' },
        { term: 'Referentievlakken', def: 'Vlakken die op de tekening A, B, C heten; maten worden ervandaan gemeten.' },
        { term: 'Nulpuntspansysteem', def: 'Snelwisselsysteem voor pallets dat binnen 0,005 mm op dezelfde plek terugkomt.' },
        { term: 'Omsteltijd', def: 'Van het laatste goede stuk van de ene order tot het eerste goede stuk van de volgende.' },
      ],
    },
    {
      id: 'eng.machining.quality',
      gist: 'Meet met een resolutie van zo’n tiende van de tolerantie, bij 20 °C: 200 mm staal is bij 30 °C 0,023 mm langer.',
      figure: 'eng.machining.fixture',
      title: 'Ruwheid, meten en fouten',
      pre: [
        {
          q: 'Een boring (een nauwkeurig gat) heeft een tolerantie van ±0,005 mm. Waarmee meet je die?',
          options: ['Een stalen liniaal met fijne streepjes', 'Een schuifmaat met digitaal display', 'Een rolmaat', 'Een binnenmeter of luchtmeter'],
          answer: 'Een binnenmeter of luchtmeter',
          why: 'Een schuifmaat, het meetgereedschap met een schuivende bek, is in de praktijk goed tot zo’n ±0,02 à 0,03 mm. Dit vraagt een speciale gatmeter: een boringmeter met kleine meetpennen, of een luchtmeter die via luchtstroom meet.',
        },
      ],
      parts: [
        {
          id: 'ra',
          title: 'Oppervlakteruwheid',
          teach: [
            'Oppervlakteruwheid geef je aan met Ra: de gemiddelde hoogte van de piepkleine pieken en dalen in het oppervlak, in µm (duizendsten van een millimeter). Voordraaien geeft Ra 3,2 tot 6,3, nadraaien 0,8 tot 1,6, slijpen 0,2 tot 0,8.\n\nAfdichtvlakken (vlakken waar een pakking of afdichting op ligt) en lagerzittingen hebben een lage Ra nodig. Een notitie als “Ra 0,8” op tekening betekent een nabewerkingssnede of slijpen, dus extra kosten.',
          ],
          why: [
            'Ra is het gemiddelde van de hoogte van alle pieken en dalen. Een fijnere afwerking vraagt een scherpere snede of een tweede gang, dus een lage Ra is een ruwheidswens die extra bewerkingstijd kost.',
          ],
          simpler: [
            'Denk aan een grindpad en een glad asfaltwegdek. Over grind schud je op en neer, over asfalt glijd je. Ra meet hoe hoog de heuvels en dalen gemiddeld zijn, dus lager is gladder.',
          ],
          ask: ['r3'],
        },
        {
          id: 'meas',
          title: 'Het goede meetmiddel',
          teach: [
            'Meetmiddelen bij de machine. Een schuifmaat, het meetgereedschap met een schuivende bek, leest 0,01 mm af maar is echt nauwkeurig tot zo’n ±0,02 à 0,03, prima voor toleranties van ±0,1. Een micrometer, een meetklem met een fijne schroef, leest 0,001 mm af, voor ±0,01.\n\nEen meetmiddel hoort zo’n tien keer fijner af te lezen dan de tolerantie die het controleert: bij ±0,01 mm lees je af tot 0,001 mm. Meetmiddelen worden volgens schema gekalibreerd: vergeleken met een bekende referentie.',
          ],
          why: [
            'Een meetmiddel kan alleen verschillen zien die groter zijn dan zijn eigen afleesstap. Is de tolerantie veel groter dan de stap, dan zie je de afwijking goed; is hij net zo klein, dan verdwijnt de afwijking in de afrondfout.',
          ],
          simpler: [
            'Denk aan een zandloper en een stopwatch. Wil je een korte tijd precies weten, dan heeft de zandloper een te grove schaal. De stopwatch ziet het verschil wel.',
          ],
          ask: ['r2'],
        },
        {
          id: 'holes',
          title: 'Gaten meten',
          teach: [
            'Gaten: een boringmeter of luchtmeter, of tolerantiedoorns, ook wel gaat/gaat-niet-kalibers: vaste pennen waarvan de ene kant erin moet passen en de andere niet. Geen getal aflezen, dus snel en moeilijk fout te doen.\n\nEen 3D-meetmachine (CMM, coordinate measuring machine) tast punten af in 3D met een taster, een meetpennetje, en rapporteert ze ten opzichte van de referentievlakken op de tekening. Hij staat in een ruimte op 20 °C.',
          ],
          why: [
            'Een gaat/gaat-niet-kaliber vergelijkt de maat met twee vaste grenzen, dus er hoeft niets afgelezen te worden. De CMM tast daarentegen punten af en rekent alles uit ten opzichte van de referentievlakken.',
          ],
          simpler: [
            'Denk aan een munt in een muntsleuf. Past hij erdoor, dan is hij klein genoeg; blijft hij steken, dan is hij te dik. Je hoeft nergens een getal af te lezen.',
          ],
          ask: ['r4', 'c1'],
        },
        {
          id: 'temp',
          title: 'Temperatuur',
          teach: [
            'Temperatuur telt. Staal groeit zo’n 0,0115 mm per meter per °C; aluminium twee keer zoveel. Een stalen deel van 200 mm dat je op 30 °C meet, warm uit de machine, is 0,023 mm groter dan op 20 °C: meer dan veel toleranties.\n\nDus meet op 20 °C, laat delen afkoelen op een vaste plek, of reken het om.',
          ],
          why: [
            'Metaal zet uit als het warm wordt, aluminium meer dan staal. Een deel dat warm uit de machine komt is groter dan op 20 °C, dus een maat binnen tolerantie kan afgekoeld te klein zijn.',
          ],
          simpler: [
            'Denk aan een thermometer. De vloeistof zet uit bij warmte en stijgt in het buisje. Metaal doet hetzelfde, maar je ziet het alleen met een heel fijn meetmiddel.',
          ],
          ask: ['r0'],
        },
        {
          id: 'errors',
          title: 'Fouten en oorzaken',
          teach: [
            'Typische fouten en hun gebruikelijke oorzaken. Maatverloop: gereedschapsslijtage of de machine die opwarmt. Chatter: een golfpatroon door trilling, omdat het gereedschap te ver uitsteekt, de wanden dun zijn of het toerental niet klopt. Bramen, scherpe randjes aan de kanten: versleten gereedschap, of randen waar het gereedschap eruit loopt.\n\nSlecht oppervlak: versleten wisselplaat of te hoge voeding. Positiefouten: mal of offset. Onrondheid: opspanning.',
          ],
          why: [
            'Elke fout laat een eigen patroon achter, dus het patroon wijst naar de oorzaak. Een regelmatig golfpatroon wijst op trilling, een geleidelijk verschuivende maat op slijtage of warmte.',
          ],
          simpler: [
            'Denk aan een huisarts die symptomen aan oorzaken koppelt. Koorts, hoesten of pijn: elk teken wijst een andere kant op. Zo leest een engineer de sporen op een werkstuk.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'shaft',
          title: 'Een warme as',
          example: {
            kind: 'worked',
            text: 'Een as Ø30 h6, een standaard maatklasse: hij moet tussen 29,987 en 30,000 mm meten. De operator meet hem met een micrometer direct uit de machine, op 35 °C: 29,990, binnen de tolerantie.\n\nOp 20 °C, 15 °C kouder, krimpt hij ongeveer 0,005 mm, naar 29,985: buiten de tolerantie. De klant meet op 20 °C en keurt de partij af.\n\nOplossing: meten nadat het stuk 15 minuten op een vaste plek is afgekoeld, of het meetmiddel instellen met een meesterstuk (een referentiestuk met bekende maat) op dezelfde temperatuur.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Je hebt hem warm gemeten. Laat hem een kwartier afkoelen en hij is vijf micron kleiner, en dan is hij af.”',
      recall: [
        {
          q: 'Een deel komt warm uit de machine en wordt meteen gemeten. Waarom is dat een risico?',
          options: ['De meetmachine raakt oververhit van het warme deel', 'Het deel is warm groter dan op 20 °C en krimpt later, waardoor de maat verandert', 'Het deel is koud groter dan warm, dus de meting valt hoger uit', 'De ruwheid van het oppervlak is warm hoger dan koud'],
          answer: 'Het deel is warm groter dan op 20 °C en krimpt later, waardoor de maat verandert',
          why: 'Metaal zet uit met warmte. Een maat die binnen tolerantie meet op 30 °C, kan op 20 °C te klein zijn.',
        },
        {
          q: 'Een gedraaid deel heeft een regelmatig golvend patroon van chattersporen. Wat is de waarschijnlijkste oorzaak?',
          options: ['Trilling door een te ver uitstekend gereedschap of een dunne wand', 'Het verkeerde materiaal is in de machine geladen', 'Te veel koelvloeistof over het gereedschap', 'Een oude tekeningrevisie in het programma'],
          answer: 'Trilling door een te ver uitstekend gereedschap of een dunne wand',
          why: 'Chatter is een trillingsprobleem: de stijfheid van gereedschap en werkstuk, en het toerental.',
        },
        {
          q: 'Een as heeft een tolerantie van ±0,01 mm. Welk meetmiddel gebruik je bij de machine?',
          options: ['Een schuifmaat', 'Een stalen liniaal', 'Een micrometer', 'Een rolmaat'],
          answer: 'Een micrometer',
          why: 'Een micrometer leest 0,001 mm af; een schuifmaat is te grof voor ±0,01.',
        },
        {
          q: 'Wat betekent een lagere Ra-waarde?',
          options: ['Een ruwer oppervlak', 'Een gladder oppervlak', 'Een harder oppervlak', 'Een kleinere tolerantie'],
          answer: 'Een gladder oppervlak',
          why: 'Ra is de gemiddelde ruwheid: lager is gladder.',
        },
        {
          q: 'Een gat in een serie moet snel gecontroleerd worden door een operator zonder getallen. Wat gebruik je?',
          options: ['Een micrometer voor buitenmaten', 'Een binnenmeter met display en een getal om af te lezen', 'Een CMM in de meetkamer', 'Een gaat/gaat-niet-kaliber'],
          answer: 'Een gaat/gaat-niet-kaliber',
          why: 'Een kaliber geeft goed of fout zonder af te lezen: snel en moeilijk fout te doen. Een micrometer en binnenmeter geven getallen om af te lezen, en een CMM is voor stuk na stuk te traag.',
        },
        {
          q: 'De hal warmt 10 °C op. Wat groeit meer, een aluminium blok of een stalen blok van dezelfde afmeting?',
          options: ['Het aluminium blok, want aluminium zet ongeveer twee keer zo veel uit', 'Het stalen blok, want staal is het zwaardere metaal', 'Beide groeien evenveel, want ze hebben dezelfde afmeting', 'Geen van beide groeit, want warmte verandert hooguit het oppervlak'],
          answer: 'Het aluminium blok, want aluminium zet ongeveer twee keer zo veel uit',
          why: 'Per graad zet aluminium ongeveer twee keer zo veel uit als staal. Dezelfde temperatuurstijging verschuift de maat van een aluminium stuk dus ongeveer twee keer zo ver.',
        },
      ],
      practice: [
        {
          q: 'Welke meetmiddelen horen bij het controleren van een nauwkeurig gat? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een stalen liniaal', 'Een rolmaat', 'Een boringmeter of luchtmeter', 'Een tolerantiedoorn', 'Een micrometer voor buitenmaten'],
          answers: ['Een boringmeter of luchtmeter', 'Een tolerantiedoorn'],
          why: 'Een boringmeter of luchtmeter meet de diameter van het gat, de doorn controleert goed of fout. Liniaal en rolmaat zijn te grof en een micrometer meet buitenmaten.',
        },
        {
          q: 'Koppel elke fout aan zijn gebruikelijke oorzaak.',
          kind: 'match',
          pairs: [
            ['Maatverloop', 'Gereedschapsslijtage of een machine die opwarmt'],
            ['Chatter', 'Trilling door uitsteeklengte of dunne wanden'],
            ['Bramen', 'Versleten gereedschap of een uitlooprand'],
            ['Onrondheid', 'Opspanning'],
          ],
          why: 'Het patroon wijst naar de oorzaak: verlopende maat naar slijtage en warmte, golfpatroon naar trilling, bramen naar slijtage en onrondheid naar de opspanning.',
        },
      ],
      situation: {
        scene: 'Je bent bij een toeleverancier. De 3D-meetmachine (CMM) van de klant zegt dat een boring 0,012 mm te groot is. De eigen controle van de leverancier bij de machine zegt dat hij goed is. Er gaan boze mails heen en weer.',
        ask: 'Wat vraag je om het op te lossen?',
        model: 'Bij welke temperatuur is elke meting gedaan: warm bij de machine, of in een ruimte van 20 °C? Met welk meetmiddel, en wanneer is dat voor het laatst gekalibreerd? En hebben beide partijen op dezelfde diepte en vanaf dezelfde referentievlakken gemeten? Als we drie delen aan beide kanten onder dezelfde omstandigheden meten, kunnen de mails stoppen.',
        rubric: [
          'Vraagt naar de temperatuur bij het meten',
          'Vraagt naar de meetmiddelen en de kalibratie',
          'Stelt een gezamenlijke vergelijking onder gelijke omstandigheden voor',
        ],
      },
      sayIt: 'Leg een nieuwe kwaliteitscontroleur in 60 seconden uit waarom een onderdeel goed kan meten bij de machine en fout bij de klant.',
      terms: [
        { term: 'Ra', def: 'Gemiddelde oppervlakteruwheid in µm; lager is gladder.' },
        { term: 'Micrometer', def: 'Meetklem met een fijne schroef die 0,001 mm afleest.' },
        { term: 'Gaat/gaat-niet', def: 'Vast kaliber waarvan de ene kant moet passen en de andere niet: goed of fout zonder een getal af te lezen.' },
        { term: 'CMM', def: '3D-meetmachine: meet punten in 3D ten opzichte van de referentievlakken.' },
        { term: 'Chatter', def: 'Trilling tijdens het verspanen die een golvend patroon en een gierend geluid geeft.' },
        { term: 'Bramen', def: 'Scherpe randjes metaal aan de kanten waar het gereedschap eruit loopt.' },
      ],
    },
    {
      id: 'eng.machining.metrology',
      gist: 'Resolutie zegt niet hoe goed een meting is; gauge R&R test het hele meetsysteem, en volgens AIAG is boven 30 % van de tolerantie onaanvaardbaar.',
      figure: 'eng.machining.cmm',
      title: 'Meten waar je op kunt bouwen: meetonzekerheid en gauge R&R',
      pre: [
        {
          q: 'Een tolerantie is ±0,02 mm, een band van 0,04 mm. Welk meetmiddel leest volgens de gangbare regel fijn genoeg af?',
          options: ['Een schuifmaat met 0,01 mm uitlezing', 'Een micrometer met 0,001 mm uitlezing', 'Een stalen liniaal met fijne streepjes', 'Een rolmaat met vergrendeling'],
          answer: 'Een micrometer met 0,001 mm uitlezing',
          why: 'De kleinste stap hoort hooguit een tiende van de band te zijn: 0,004 mm. De 0,01 van een schuifmaat is te grof.',
        },
      ],
      parts: [
        {
          id: 'res',
          title: 'Resolutie en onzekerheid',
          teach: [
            'Elke meting heeft een meetonzekerheid: een bereik rond de aflezing waarin de echte waarde ligt. Die komt van het meetmiddel, de persoon, het werkstuk, de temperatuur en de methode.\n\nDe les over meten gaf de ladder van meetmiddelen en de regel dat een meetmiddel tien keer fijner afleest dan de tolerantie. Die regel gaat over de resolutie: de kleinste stap die het meetmiddel toont. De 10 %-regel: resolutie hooguit een tiende van de tolerantieband. Maar een meter kan 0,001 mm tonen en toch 0,005 spreiden.',
          ],
          why: [
            'Resolutie zegt alleen hoe fijn het display afleest, niet hoe dicht de aflezing bij de echte waarde komt. Een instrument kan dus fijn tonen en toch bij elke meting een ander getal geven.',
          ],
          simpler: [
            'Denk aan een camera met heel veel pixels in een trillende hand. Het beeld bevat fijn detail, maar elke foto komt net anders uit. Het detail is fijn, het resultaat niet betrouwbaar.',
          ],
          ask: ['r3'],
        },
        {
          id: 'grr',
          title: 'Gauge R&R',
          teach: [
            'Daarom test je het hele meetsysteem met een gauge R&R-studie. Een gangbare opzet: 10 werkstukken, 3 operators, elk stuk 2 of 3 keer gemeten, blind en in willekeurige volgorde.\n\nHerhaalbaarheid is de spreiding als één persoon hetzelfde stuk steeds opnieuw meet: vooral het meetmiddel. Reproduceerbaarheid is het verschil tussen mensen: methode en hantering. Samen geven ze de GRR, meestal uitgedrukt als 6 standaardafwijkingen (standard deviations: de gewone spreiding van metingen rond hun gemiddelde) ten opzichte van de tolerantieband.',
          ],
          why: [
            'Een meetsysteem bestaat uit meetmiddel, persoon, methode en omgeving, dus je test ze samen. Herhaalbaarheid laat de eigen spreiding van het instrument zien, reproduceerbaarheid hoe mensen en methode het resultaat verschuiven.',
          ],
          simpler: [
            'Denk aan een jury bij het kunstschaatsen. Geeft een jurylid steeds een ander cijfer voor dezelfde sprong, dan is dat jurylid zelf onzeker. Geven de juryleden onderling andere cijfers, dan verschilt hun manier van kijken.',
          ],
          ask: ['r0', 'r2', 'c0'],
        },
        {
          id: 'judge',
          title: 'De beoordeling',
          teach: [
            'De gangbare beoordeling, uit het AIAG MSA-handboek van de auto-industrie: onder 10 % van de tolerantie is goed, 10 tot 30 % is voorwaardelijk acceptabel afhankelijk van hoe kritisch de maat is, boven 30 % is niet acceptabel. Een tweede check is het aantal onderscheidbare categorieën (ndc), hoeveel groepen het systeem over de stukken heen uit elkaar kan houden: minstens 5.\n\nEen slechte uitslag wijst waar je moet zoeken: slechte herhaalbaarheid naar het meetmiddel of hoe het stuk vastgehouden wordt, slechte reproduceerbaarheid naar de methode of de training.',
          ],
          why: [
            'De grenzen zijn afspraken uit de praktijk. Hoe meer van de tolerantie het meetsysteem zelf opeet, hoe minder ruimte er voor het proces overblijft, dus een kritische maat vraagt een strengere norm.',
          ],
          simpler: [
            'Denk aan een rapportcijfer. Onder een bepaalde grens is het onvoldoende, ertussen is het net aan, en een vak dat zwaarder telt, vraagt een hoger cijfer. De grens hangt dus af van wat er op het spel staat.',
          ],
          ask: ['r1'],
        },
        {
          id: 'why',
          title: 'Waarom dit telt',
          teach: [
            'Waarom de procesengineer dit belangrijk vindt: een meetsysteem dat 30 % van de tolerantie opeet, laat 70 % over voor het proces. Goede stukken worden afgekeurd, slechte komen erdoor, en procescapabiliteit (de kwaliteitsmodule legt Cpk uit) verliest zijn betekenis.\n\nVoordat iemand over een proces discussieert: check het meten. Vraag: wanneer was de laatste gauge R&R op deze maat, wat kwam eruit, en zat het in de herhaalbaarheid of de reproduceerbaarheid?',
          ],
          why: [
            'Elke meting is de echte maat plus een meetfout. Is die fout groot, dan lezen goede stukken buiten de tolerantie en slechte erbinnen, dus ook elke capabiliteit die je uit de metingen rekent klopt niet.',
          ],
          simpler: [
            'Denk aan een rookmelder die vaak piept zonder brand en soms zwijgt bij vuur. Je gelooft hem niet meer, dus elk signaal wordt onbetrouwbaar. Een slecht meetsysteem doet dat met elke meting.',
          ],
          ask: ['r4', 'c1'],
        },
        {
          id: 'shaft',
          title: 'Een as met GRR',
          example: {
            kind: 'faded',
            text: 'Een as van Ø20 ±0,02 mm: een tolerantieband van 0,04 mm. Een gauge R&R-studie met een digitale micrometer, 10 stuks × 3 operators × 3 herhalingen, laat zien dat het meetsysteem alleen al ongeveer 0,009 mm spreidt. Dat is 22,5 % van de band.',
            ask: 'Is deze micrometer acceptabel voor deze maat, en wat zou je eraan doen?',
            reveal: 'Bij 22,5 % is hij voorwaardelijk acceptabel. Bruikbaar voor een niet-kritische diameter, niet voor een passing of een veiligheidsmaat.\n\nOpties: een statief dat micrometer en werkstuk vasthoudt, een luchtmeter (air gauge, meet met luchtdruk) voor deze diameter, of één afgesproken methode voor alle drie de operators als de reproduceerbaarheid het grootste deel is. Bij een tolerantie van ±0,05 (band 0,1) zou hetzelfde systeem 9 % geven: goed.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Tweeëntwintig procent GRR op een as van plus-min twee honderdste. Voordat we aan het proces komen, maken we het meten in orde.”',
      recall: [
        {
          q: 'Welke twee grootheden zet een %GRR tegenover elkaar bij de beoordeling van een meetsysteem?',
          options: ['De spreiding van het meetsysteem met het procesgemiddelde', 'De spreiding van het meetsysteem met de tolerantieband', 'De resolutie met de tolerantieband', 'Het aantal operators met het aantal werkstukken'],
          answer: 'De spreiding van het meetsysteem met de tolerantieband',
          why: 'Zes standaardafwijkingen van het meetsysteem gaan tegen de tolerantieband. Zo zie je welk deel van de tolerantie het meten zelf opeet.',
        },
        {
          q: 'Een gauge R&R komt uit op 35 % van de tolerantie. Wat concludeer je?',
          options: ['Goed, want het is onder de 50 %', 'Voorwaardelijk acceptabel, voor niet-kritische maten', 'Niet acceptabel: eerst het meten verbeteren', 'Het proces is niet beheerst en moet stoppen'],
          answer: 'Niet acceptabel: eerst het meten verbeteren',
          why: 'Boven 30 % is het meetsysteem volgens de gangbare MSA-regel niet acceptabel.',
        },
        {
          q: 'Drie operators meten dezelfde stukken. Elk is consequent, maar hun gemiddelden verschillen. Welk deel van de GRR is groot?',
          options: ['Herhaalbaarheid', 'Reproduceerbaarheid', 'Resolutie', 'Thermische groei'],
          answer: 'Reproduceerbaarheid',
          why: 'Verschillen tussen mensen zijn reproduceerbaarheid; de eigen spreiding van één persoon is herhaalbaarheid.',
        },
        {
          q: 'Een micrometer toont 0,001 mm, maar drie metingen van hetzelfde stuk verschillen 0,01 mm. Wat is er aan de hand?',
          options: ['De micrometer toont meer cijfers dan nodig is', 'De uitlezing is prima, maar het meetsysteem spreidt', 'De tolerantie is te ruim voor het instrument', 'Het stuk zelf verandert telkens van maat'],
          answer: 'De uitlezing is prima, maar het meetsysteem spreidt',
          why: 'Resolutie is alleen de grootte van de kleinste stap op het display. De spreiding tussen herhaalde metingen is iets anders, en een gauge R&R laat die zien.',
        },
        {
          q: 'Een afdeling wil een afwijkend proces verbeteren, maar de gauge R&R op de maat is al lang niet gedaan. Wat is de verstandigste eerste stap?',
          options: ['Meteen het proces aanpassen op de afwijking', 'Een duurdere meetmachine kopen voor de maat', 'Eerst het meetsysteem controleren met een gauge R&R', 'De operators van het meetwerk vervangen'],
          answer: 'Eerst het meetsysteem controleren met een gauge R&R',
          why: 'Als het meten zelf spreidt, zie je een proces dat er slechter of beter uitziet dan het is. Eerst het meten in orde maken.',
        },
        {
          q: 'Een leverancier meldt een GRR van 22 % op een veiligheidsmaat. Wat adviseer je?',
          options: ['Alleen voorwaardelijk acceptabel: verbeter het voor een veiligheidsmaat', 'Prima, onder 30 % is het meetsysteem goed', 'Prima, de resolutie is fijn genoeg voor de tolerantie', 'Maak de tolerantie van de veiligheidsmaat ruimer'],
          answer: 'Alleen voorwaardelijk acceptabel: verbeter het voor een veiligheidsmaat',
          why: 'Bij 22 % is het systeem voorwaardelijk acceptabel, en een veiligheidsmaat vraagt een strengere norm. Verbeter dus eerst het meten.',
        },
      ],
      practice: [
        {
          q: 'Koppel elk begrip aan wat het betekent.',
          kind: 'match',
          pairs: [
            ['Herhaalbaarheid', 'Spreiding als een persoon hetzelfde stuk opnieuw meet'],
            ['Reproduceerbaarheid', 'Verschil tussen mensen en methoden'],
            ['Resolutie', 'De kleinste stap die het meetmiddel toont'],
            ['Gauge R&R', 'Test van het hele meetsysteem tegen de tolerantie'],
          ],
          why: 'Herhaalbaarheid gaat over één persoon, reproduceerbaarheid over verschillen, resolutie over het display en de gauge R&R over alles samen.',
        },
        {
          q: 'Wat kan een onbetrouwbaar meetsysteem in de praktijk veroorzaken? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een proces dat vanzelf beter wordt', 'Goede stukken worden afgekeurd', 'Slechte stukken komen erdoor', 'Een tolerantie die automatisch ruimer wordt', 'Een procescapabiliteit waar je niets aan hebt'],
          answers: ['Goede stukken worden afgekeurd', 'Slechte stukken komen erdoor', 'Een procescapabiliteit waar je niets aan hebt'],
          why: 'Het meetsysteem bepaalt wat je ziet: goed en slecht raken door elkaar en capabiliteit verliest zijn betekenis. Het proces zelf verandert er niet door.',
        },
      ],
      situation: {
        scene: 'Bij een toeleverancier laat de kwaliteitsengineer je een boring zien met een Cpk van 0,9. De productiemanager wil een nieuwe kotterkop kopen van €15.000.',
        ask: 'Wat vraag je eerst?',
        model: 'Is er op de meter van die boring een gauge R&R gedaan, en wat was de %GRR? Als het meten een derde van de tolerantie opeet, zegt de Cpk net zoveel over de meter als over de kotterkop. Kunnen we een snelle studie doen, 10 stuks en 3 operators, voordat we €15.000 uitgeven?',
        rubric: [
          'Vraagt om een gauge R&R voordat het proces beoordeeld wordt',
          'Legt uit hoe meetspreiding de schijnbare capabiliteit verlaagt',
          'Stelt een snelle studie voor vóór de investering',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit waarom je eerst het meten controleert voordat je het proces de schuld geeft.',
      terms: [
        { term: 'Meetonzekerheid', def: 'Het bereik rond een aflezing waarin de echte waarde ligt.' },
        { term: 'Resolutie', def: 'De kleinste stap die een meetmiddel toont; volgens de 10 %-regel hooguit een tiende van de tolerantieband.' },
        { term: 'Gauge R&R', def: 'Een studie naar hoeveel spreiding het meetsysteem zelf toevoegt: herhaalbaarheid plus reproduceerbaarheid.' },
        { term: 'Herhaalbaarheid', def: 'De spreiding als één persoon hetzelfde stuk steeds opnieuw meet met één meetmiddel.' },
        { term: 'Reproduceerbaarheid', def: 'Het verschil tussen operators die dezelfde stukken meten.' },
      ],
    },
    {
      id: 'eng.machining.capable',
      gist: 'Een capabel verspaningsproces houdt de Cpk de hele dag hoog ondanks slijtage en thermische groei; onder meer een opwarmprogramma helpt daarbij.',
      figure: 'eng.machining.cmm',
      title: 'Een capabel verspaningsproces',
      pre: [
        {
          q: 'Een CNC-freesmachine maakt de hele middag goede stukken, maar de eerste stukken op maandagochtend zitten 0,02 mm ernaast. Wat is de waarschijnlijkste oorzaak?',
          options: ['De operator van maandag', 'De machine is nog koud en groeit terwijl ze opwarmt', 'De materiaalpartij van maandag', 'De programmaversie van maandag'],
          answer: 'De machine is nog koud en groeit terwijl ze opwarmt',
          why: 'Spil, kogelomloopspindels en frame zetten uit als ze warm worden; posities verschuiven tot de machine op temperatuur is.',
        },
      ],
      parts: [
        {
          id: 'growth',
          title: 'Thermische groei',
          teach: [
            'Een capabel proces maakt elk stuk ruim binnen de tolerantie, de hele dag, elke dag, niet alleen het eerste stuk. Bij verspanen knabbelen vier effecten aan die marge: gereedschapsslijtage, thermische groei, vervorming door het opspannen en het meten zelf.\n\nThermische groei: spil, kogelomloopspindels (ball screws, de schroefspindels die de assen aandrijven) en frame warmen op en zetten uit. Staal groeit zo’n 0,0115 mm per meter per °C, dus een paar graden over een machine verschuift posities met honderdsten van een millimeter, vooral terwijl de machine opwarmt.',
          ],
          why: [
            'Een machine is een groot stuk staal dat bij gebruik warm wordt, en warm staal is langer. Elke as verschuift daardoor iets, vooral terwijl de machine opwarmt, en met die verschuiving schuift elk gat mee.',
          ],
          simpler: [
            'Denk aan spoorrails in een hete zomer. Ze worden langer en hebben ruimte nodig om uit te zetten. Een machine van staal verandert ook van afmeting als hij warm wordt, ook al zie je het niet.',
          ],
          ask: ['r4'],
        },
        {
          id: 'counter',
          title: 'Tegenmaatregelen',
          teach: [
            'Tegenmaatregelen: een opwarmprogramma, dat spil en assen in stappen laat draaien vóór de productie (machinebouwers leveren er een mee; Haas bijvoorbeeld een van zo’n 20 minuten), een stabiele temperatuur in de hal, en de thermische compensatie van de besturing zelf.\n\nVervorming door het opspannen, het werkstuk dat onder de klem buigt en terugveert, kwam in de les over opspanning aan bod. Op dit niveau is de vraag of het stabiel is: elke keer dezelfde vervorming kun je in het programma corrigeren, een wisselende niet.',
          ],
          why: [
            'Het meeste uitzetten gebeurt in de opwarmfase en daarna wordt de temperatuur stabiel. Warmdraaien voor de productie laat de machine eerst op temperatuur komen, zodat de stukken daarna op een stabiele machine ontstaan.',
          ],
          simpler: [
            'Denk aan een orkest dat stemt voor het concert. Het wil niet met een koud instrument beginnen, dat verstemt nog tijdens het spelen. Eerst stemmen en inspelen, dan klinkt alles stabiel.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'cpk',
          title: 'De Cpk',
          teach: [
            'Capabiliteit op één maat: Cpk vergelijkt de afstand van het procesgemiddelde tot de dichtstbijzijnde tolerantiegrens met drie standaardafwijkingen van het proces (de kwaliteitsmodule legt het uit). Cpk 1,33 betekent dat die afstand vier standaardafwijkingen is. Veel klanten in de auto-industrie vragen 1,67 voor een nieuw proces en 1,33 in serie.\n\nBij verspanen schuift het gemiddelde door slijtage en warmte, dus de Cpk kan door de dag heen dalen terwijl de spreiding gelijk blijft.',
          ],
          why: [
            'Cpk zet de afstand tot de dichtstbijzijnde grens naast de spreiding van het proces. Schuift het gemiddelde naar een grens toe, dan wordt die afstand kleiner en daalt de Cpk, ook als de spreiding gelijk blijft.',
          ],
          simpler: [
            'Denk aan een bowler. Hoe dichter de gemiddelde bal bij de goot ligt en hoe breder de ballen verspreid liggen, hoe groter de kans dat er een in de goot gaat.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'loop',
          title: 'Meten in de machine',
          teach: [
            'Meten in de machine sluit de lus: een taster in de spil meet een kritische maat in de machine, en de besturing past de slijtagecorrectie aan voordat de volgende stukken uit de tolerantie lopen. Het kost cyclustijd, en het werkt alleen als de taster zelf gekalibreerd is en een gauge R&R heeft gehad.\n\nGeloofwaardige vragen: welke maten veroorzaken de afkeur? Zakt de Cpk tussen ochtend en middag? Draait het opwarmprogramma, en wie controleert dat?',
          ],
          why: [
            'Een taster meet de maat in de machine, en de besturing past de correctie aan voordat het gemiddelde te ver schuift. Zo wordt het gemiddelde teruggetrokken, maar de taster moet zelf betrouwbaar zijn.',
          ],
          simpler: [
            'Denk aan een kas met een sensor die de ramen opent als het te warm wordt en weer sluit als het afkoelt. De gemeten waarde stuurt de correctie, voordat de planten schade krijgen.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'bore',
          title: 'Een boring door de dag',
          example: {
            kind: 'faded',
            text: 'Een boring van Ø25 ±0,015 mm met een kleine spreiding. ’s Ochtends ligt het gemiddelde op de nominale maat en is de Cpk 1,67. Tegen de middag hebben warmte en slijtage het gemiddelde naar een grens geschoven, met dezelfde spreiding, en is de Cpk gezakt naar 1,0. Met meten in de machine, dat het gemiddelde binnen 0,001 mm van nominaal houdt, blijft de Cpk de hele dag rond 1,56.',
            ask: 'De klant vraagt 1,33. Wat zegt de waarde ’s middags je, en wat los je op: de spreiding of het gemiddelde?',
            reveal: '’s Middags is 1,0 onder de 1,33 die een serieklant vraagt. De spreiding veranderde niet; alleen het centreren. De oplossing is dus geen betere machine, maar het gemiddelde op zijn plek houden: opwarmen, meten in de machine, slijtagecorrecties. Als de spreiding het probleem was, hielp meten in de machine niet.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “De spreiding is prima, het gemiddelde wandelt. Tast de boring elk tiende stuk af en laat de besturing de slijtagecorrectie bijstellen.”',
      recall: [
        {
          q: 'Een klant eist een Cpk van minimaal 1,33 voor een serie. Wat zegt dat over de ligging van het procesgemiddelde?',
          options: ['Het proces maakt ongeveer 1,33 % afkeur', 'De spreiding is 1,33 keer zo breed als de band', 'Het gemiddelde ligt minstens vier standaardafwijkingen van een grens', 'De tolerantie is 1,33 mm breed op de tekening'],
          answer: 'Het gemiddelde ligt minstens vier standaardafwijkingen van een grens',
          why: 'Cpk 1,33 is de afstand tot de dichtstbijzijnde grens gedeeld door drie standaardafwijkingen. Dus de afstand is vier standaardafwijkingen.',
        },
        {
          q: 'De Cpk zakt van 1,6 ’s ochtends naar 1,0 ’s middags, terwijl de spreiding gelijk blijft. Wat is er veranderd?',
          options: ['Het meetsysteem', 'Het procesgemiddelde is verschoven, door warmte of slijtage', 'De tolerantie op de tekening', 'Het aantal operators in de ploeg'],
          answer: 'Het procesgemiddelde is verschoven, door warmte of slijtage',
          why: 'Zelfde spreiding, lagere Cpk: het gemiddelde is naar een grens geschoven.',
        },
        {
          q: 'Wat doet meten in de machine in een gesloten lus?',
          options: ['Het vervangt voorgoed de eerste-stukcontrole', 'Het meet een maat in de machine en past de slijtagecorrectie aan', 'Het koelt de spil tijdens het snijden', 'Het stelt de snijsnelheid voor het gereedschap in'],
          answer: 'Het meet een maat in de machine en past de slijtagecorrectie aan',
          why: 'Meten, corrigeren, snijden: het gemiddelde wordt teruggetrokken voordat stukken buiten de tolerantie raken.',
        },
        {
          q: 'Een machine start maandagochtend koud. Wat doet een opwarmcyclus vóór het eerste stuk?',
          options: ['Het reinigt de koelvloeistof vóór het eerste stuk', 'Het laat spil en assen in stappen op toeren komen tot de machine stabiel is', 'Het test het programma op botsingen', 'Het laadt de taster op voor de eerste meting'],
          answer: 'Het laat spil en assen in stappen op toeren komen tot de machine stabiel is',
          why: 'Als spil en assen in stappen opdraaien, warmt de machine gelijkmatig op en is de groei grotendeels voorbij vóór het eerste goede stuk.',
        },
        {
          q: 'De hal houdt de temperatuur de hele dag stabiel. Waarom helpt dat voor de nauwkeurigheid van de stukken?',
          options: ['Het voorkomt dat de koelvloeistof schuimt in de tank', 'Machine en stuk groeien en krimpen niet mee met de lucht', 'Het laat de snijkanten langzamer slijten', 'Het laat de snijgereedschappen sneller draaien'],
          answer: 'Machine en stuk groeien en krimpen niet mee met de lucht',
          why: 'Machine en stuk veranderen van maat bij elke graad hallentemperatuur. Een stabiele hal houdt beide op hun plek.',
        },
        {
          q: 'Een proces heeft ’s ochtends en ’s middags dezelfde spreiding, maar de Cpk is ’s middags lager. Wat helpt het meest?',
          options: ['Een nauwkeurigere machine kopen met een kleinere spreiding', 'Het gemiddelde op zijn plek houden: opwarmen, meten in de machine', 'De tolerantie van de maat verkleinen', 'De spreiding van het proces verder verkleinen'],
          answer: 'Het gemiddelde op zijn plek houden: opwarmen, meten in de machine',
          why: 'De spreiding is niet het probleem, het gemiddelde loopt weg. Alleen maatregelen die het gemiddelde op zijn plek houden, helpen.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke maatregel aan wat hij tegengaat.',
          kind: 'match',
          pairs: [
            ['Opwarmprogramma', 'Verschuiving tijdens het opwarmen'],
            ['Stabiele temperatuur in de hal', 'Groei door de omgeving'],
            ['Thermische compensatie', 'Groei die de besturing zelf bijstelt'],
            ['Meten in de machine', 'Wegwandelend gemiddelde door slijtage en warmte'],
          ],
          why: 'Opwarmen vangt de eerste uren op, een stabiele hal en compensatie dempen groei en meten in de machine corrigeert het gemiddelde.',
        },
        {
          q: 'Zet de stappen van meten in de machine in de goede volgorde.',
          kind: 'order',
          items: ['De taster meet de kritische maat', 'De besturing vergelijkt met de nominale maat', 'De besturing past de slijtagecorrectie aan', 'Het volgende stuk wordt gesneden'],
          why: 'Meten, vergelijken, bijstellen en dan pas het volgende stuk snijden: het gemiddelde wordt teruggetrokken voordat er afkeur ontstaat.',
        },
      ],
      situation: {
        scene: 'Bij een toeleverancier van remonderdelen eist de kwaliteitsengineer van de klant een Cpk van 1,33 op een kritische boring; nu is het 1,1. De fabrieksdirecteur heeft het over een nieuw bewerkingscentrum.',
        ask: 'Wat vraag je vóór de investering?',
        model: 'Zit het probleem in de spreiding of in het centreren? Als het gemiddelde door de dag heen schuift, kunnen een opwarmprogramma en meten in de machine op die boring ons boven 1,33 brengen voor een fractie van een nieuwe machine. Heeft de meter op die boring een gauge R&R gehad? En hoe ziet de Cpk eruit per tijdstip van de dag?',
        rubric: [
          'Scheidt spreiding van verschuiving van het gemiddelde',
          'Stelt opwarmen en meten in de machine voor vóór een nieuwe machine',
          'Controleert eerst het meetsysteem',
        ],
      },
      sayIt: 'Leg een fabrieksdirecteur in 60 seconden uit wat een verspaningsproces capabel maakt, en waarom een nieuwe machine niet altijd het antwoord is.',
      terms: [
        { term: 'Thermische groei', def: 'Een machine of werkstuk dat uitzet bij het opwarmen, waardoor posities en maten verschuiven.' },
        { term: 'Opwarmprogramma', def: 'Een programma dat spil en assen in stappen laat draaien tot de machine op een stabiele temperatuur is.' },
        { term: 'Cpk', def: 'Afstand van het procesgemiddelde tot de dichtstbijzijnde tolerantiegrens, gedeeld door drie standaardafwijkingen.' },
        { term: 'Meten in de machine', def: 'Een maat meten met een taster in de machine, zodat de besturing de slijtagecorrectie kan aanpassen.' },
      ],
    },
  ],
};
