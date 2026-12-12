// speak.voice (NL): Hoe je het zegt: je stem als instrument. Onderwerpen Tempo en de pauze en Toonhoogte en melodie, 4 niveaus als microlessen.
// Geschreven met T(nl, en)-paren en hier uitgeschreven; de pilot van de Spreken-modules (docs/superpowers/specs/2026-12-10-speaking-modules-design.md).
export default {
  lessons: [
    {
      id: 'speak.voice.pace',
      gist: 'Tempo is hoeveel je per seconde zegt, en een pauze geeft de luisteraar tijd om je te volgen.',
      title: 'Wat tempo is',
      pre: [
        {
          q: 'Je geeft je team een korte update en wilt dat het blijft hangen. Wat denk je dat de luisteraar het meest helpt?',
          options: ['Op het kernpunt even stil zijn', 'Sneller praten om het kort te houden', 'Het hele verhaal herhalen, in hetzelfde tempo', 'Zachter praten, zodat de luisteraar beter oplet'],
          answer: 'Op het kernpunt even stil zijn',
          why: 'Een korte stilte geeft het kernpunt ruimte en de luisteraar tijd om het te verwerken. Sneller praten doet het omgekeerde.',
        },
      ],
      parts: [
        {
          id: 'words',
          title: 'Tempo in woorden en lettergrepen',
          teach: [
            'Tempo is hoeveel je zegt per tijd. Je kunt het tellen in woorden per minuut, maar Nederlandse woorden zijn vaak lang, dus lettergrepen per seconde zijn eerlijker. Reken je de pauzes mee, dan heet het de spreeksnelheid. Laat je de pauzes weg, dan meet je de articulatiesnelheid: hoe snel je praat terwijl je praat.\n\nEr is geen norm waar jij aan moet voldoen. Je vergelijkt jezelf met jezelf: eerst je eigen basislijn, daarna elke nieuwe opname.',
          ],
          ask: ['r0'],
        },
        {
          id: 'nerves',
          title: 'Waarom zenuwen versnellen',
          teach: [
            'Onder spanning gaat je lichaam op scherp. Je ademt hoger en korter en je praat sneller, vaak zonder dat je het merkt. Je wilt het snel achter de rug hebben.\n\nVoor de luisteraar is dat vermoeiend. Hij kan je niet bijhouden en vat een gejaagd tempo gemakkelijk op als onzekerheid. Dat je het zelf niet hoort, is normaal: daarom nemen we op en kijken we terug.',
          ],
          ask: ['r1'],
        },
        {
          id: 'pause',
          title: 'Wat een pauze doet',
          teach: [
            'Een pauze is een stilte van een kwart seconde of langer. Ze doet drie dingen. De luisteraar krijgt tijd om te verwerken wat je net zei. Wat voor en na de pauze komt, valt op. En jij kunt ademen en denken.\n\nVoor een spreker voelt een pauze van een seconde lang, voor de luisteraar is ze meestal korter. Je hoeft niets te vullen: gewoon even stil zijn is genoeg.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'measure',
          title: 'Meet je tempo',
          teach: [
            'Nu lees je een vaste tekst hardop voor, in je eigen tempo: “De noordenwind en de zon”. Het is de standaardtekst die taalkundigen gebruiken, zodat opnames van verschillende mensen en dagen te vergelijken zijn.\n\nDe app laat daarna je pauzes, de lengte van je zinsstukken en je lettergrepen per seconde zien. Dit is geen toets. Het is je basislijn, het beginpunt waartegen elke latere opname afgezet wordt.',
          ],
          voice: {
            kind: 'read',
            text: 'Noordenwind en zon hadden eens ruzie over wie van hen beiden de sterkste was, toen er juist een reiziger langs kwam, die gehuld was in een warme mantel. Zij kwamen overeen dat degene die de reiziger zou nopen zijn mantel uit te trekken, als de sterkste zou worden beschouwd. De noordenwind blies uit al zijn macht, maar hoe harder hij blies, hoe dichter de reiziger zijn mantel om zich heen trok; en ten laatste gaf de noordenwind het op. Nu verwarmde de zon de lucht met haar vriendelijke stralen, en weldra deed de reiziger zijn mantel uit; zodat de noordenwind moest bekennen dat de zon van hen beiden de sterkste was.',
            seconds: 75,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['calmPace', 'heardBack'],
            compare: 'none',
            baseline: true,
          },
          ask: ['r3'],
        },
        {
          id: 'listen',
          title: 'Luister terug',
          example: {
            kind: 'worked',
            text: 'Sanne leest de tekst voor en ziet haar beeld. De pauzestrook heeft vier blokjes, vooral aan het eind van zinnen, en haar langste stuk zonder pauze duurt negen seconden. Ze luistert terug en hoort dat ze halverwege een zin haast geen adem heeft. Ze schrijft op: “Mijn lange stuk is mijn adem, niet mijn tempo.” Over een week leest ze dezelfde tekst opnieuw. De vraag is niet of haar getal goed is, maar of het langste stuk korter is geworden.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat sprekers zeggen: “Ik dacht dat ik rustig praatte, tot ik mezelf terughoorde.”',
      recall: [
        {
          q: 'Koppel elke term aan wat hij betekent.',
          kind: 'match',
          pairs: [
            [
              'Spreeksnelheid',
              'Lettergrepen per seconde, pauzes meegerekend',
            ],
            [
              'Articulatiesnelheid',
              'Lettergrepen per seconde zonder de pauzes',
            ],
            [
              'Pauze',
              'Een stilte van een kwart seconde of langer',
            ],
            [
              'Basislijn',
              'Je eigen eerste opname, om mee te vergelijken',
            ],
          ],
          why: 'De spreeksnelheid telt de pauzes mee, de articulatiesnelheid niet. De basislijn is je eigen beginpunt, geen norm van buiten.',
        },
        {
          q: 'Wat doen zenuwen meestal met je tempo, en merk je dat zelf?',
          options: [
            'Je gaat sneller praten en merkt het vaak niet',
            'Je gaat trager praten en merkt het meteen',
            'Je tempo blijft gelijk, je toon verandert',
            'Je praat gelijkmatiger dan anders',
          ],
          answer: 'Je gaat sneller praten en merkt het vaak niet',
          why: 'Spanning versnelt adem en spraak, en je eigen tempo hoor je slecht. Een opname maakt het zichtbaar.',
        },
        {
          q: 'Wat doet een korte pauze voor de luisteraar? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Hij krijgt tijd om te verwerken wat je zei',
            'Wat voor of na de pauze komt, valt meer op',
            'Hij denkt meteen dat je na de pauze de draad kwijt bent',
            'Hij kan je beter bijhouden',
          ],
          answers: [
            'Hij krijgt tijd om te verwerken wat je zei',
            'Wat voor of na de pauze komt, valt meer op',
            'Hij kan je beter bijhouden',
          ],
          why: 'Een pauze geeft de luisteraar tijd en laat het belangrijke opvallen. Een korte stilte leest meestal als rust, niet als verlies van de draad.',
        },
        {
          q: 'Zet de stappen van je tempometing in de goede volgorde.',
          kind: 'order',
          items: [
            'Lees de vaste tekst hardop in je eigen tempo',
            'Bekijk je pauzes en lettergrepen per seconde',
            'Luister je opname terug',
            'Bewaar het als je basislijn voor later',
          ],
          why: 'Eerst opnemen, dan kijken, dan luisteren, en pas daarna bewaren als punt om latere opnames mee te vergelijken.',
        },
        {
          q: 'Je ziet je beeld en je getal ligt hoger dan dat van een collega. Wat is de beste volgende stap?',
          kind: 'best',
          options: [
            'Je opname terugluisteren en kijken wat voor jou verandert',
            'Zo traag praten als je collega',
            'De opname laten staan en niets doen',
            'Stoppen met opnemen tot je tempo lager is',
          ],
          answer: 'Je opname terugluisteren en kijken wat voor jou verandert',
          close: 'Zo traag praten als je collega',
          why: 'Telefoons, kamers en stemmen verschillen: een getal van een ander is geen doel. Jij vergelijkt met je eigen vorige opname.',
        },
      ],
      practice: [
        {
          q: 'Vul het ontbrekende woord in.',
          kind: 'gap',
          text: 'Een pauze geeft de luisteraar tijd om te ___.',
          accept: ['verwerken'],
          choices: ['verwerken', 'vertrekken', 'vergeten', 'versnellen'],
          why: 'De luisteraar moet je zin nog verwerken terwijl jij al verder bent.',
        },
      ],
      situation: {
        scene: 'Je bent net teamcaptain en geeft je eerste teamupdate. Na afloop zegt een collega vriendelijk dat hij je niet goed kon bijhouden.',
        ask: 'Wat zeg je, en wat ga je de volgende keer anders doen met je tempo?',
        model: 'Dank dat je dat zegt. Ik merk dat ik sneller ga als ik zenuwachtig ben. Volgende keer houd ik na elk punt even stil, en vraag ik na het derde punt of het te volgen is.',
        rubric: [
          'Je bedankt zonder je te verdedigen',
          'Je noemt een oorzaak zonder drama',
          'Je noemt één concrete aanpassing, zoals een pauze na elk punt',
        ],
      },
      sayIt: 'Zeg in een halve minuut wat tempo is en waarom een pauze de luisteraar helpt, alsof je het uitlegt aan een collega.',
      terms: [
        {
          term: 'spreeksnelheid',
          def: 'Hoeveel lettergrepen je per seconde zegt, pauzes meegerekend.',
        },
        {
          term: 'articulatiesnelheid',
          def: 'Hoeveel lettergrepen je per seconde zegt terwijl je praat, zonder de pauzes.',
        },
        {
          term: 'basislijn',
          def: 'Je eigen eerste opname van een vaste tekst, waarmee je latere opnames vergelijkt.',
        },
      ],
    },
    {
      id: 'speak.voice.pause',
      gist: 'Vervang je opvuller door een stilte, en zet die stilte voor en na het punt dat de luisteraar moet onthouden.',
      title: 'Pauze in plaats van eh',
      pre: [
        {
          q: 'Je zegt vaak “eh” als je nadenkt. Wat hoort een luisteraar als jij op die plek gewoon even stil bent?',
          options: ['Iemand die in de stilte rustig en zeker overkomt', 'Iemand die in de stilte de draad kwijt is', 'Iemand die zich in de stilte verveelt', 'Iemand die in de stilte niets te zeggen heeft'],
          answer: 'Iemand die in de stilte rustig en zeker overkomt',
          why: 'Een korte stilte leest meestal als rust en controle. Een opvuller klinkt als zoeken.',
        },
      ],
      parts: [
        {
          id: 'swap',
          title: 'De pauze vervangt de opvuller',
          teach: [
            'Een opvuller is een geluid dat de stilte bezet: “eh”, “ehm”, “dus”, “zeg maar”. Je gebruikt hem om de beurt te houden terwijl je denkt.\n\nDie beurt houd je ook met je mond dicht. Maak je zinsstuk af, sluit je mond, adem rustig in door je neus en begin dan het volgende stuk. Het voelt in het begin lang. Voor de luisteraar klinkt het rustig en zeker.',
          ],
          ask: ['r0'],
        },
        {
          id: 'keypoint',
          title: 'Pauze voor en na je kernpunt',
          teach: [
            'Je kernpunt is de zin die de luisteraar na afloop moet onthouden: de datum, het besluit, het verzoek. Zet er een pauze vóór en een pauze ná.\n\nDe stilte ervoor laat horen dat er iets belangrijks aankomt. De stilte erna geeft het tijd om te landen. Zo maak je zonder harder te praten duidelijk wat telt. In de tekst hierna staat zo’n stilte als een streep: houd er een tel stil.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'read',
          title: 'Lezen met pauzestrepen',
          teach: [
            'Lees de tekst hardop. Bij elke streep houd je een tel stil, met je mond dicht. Praat tussen de strepen op een rustig tempo.\n\nHet gaat er niet om dat je alles goed doet. Je kijkt daarna naar je beeld: staat er een pauze waar een streep stond? Dan oefen je precies dat.',
          ],
          voice: {
            kind: 'read',
            text: 'Goedemorgen. | Vandaag drie punten. | Eén: de lijn stond gisteren twee uur stil. | De oorzaak is gevonden, | en die is te verhelpen. | Twee: de nieuwe operator begint maandag. | Drie, en dit is het belangrijkste: | we missen een onderdeel voor de volgende serie. | Daar heb ik jullie hulp bij nodig.',
            seconds: 60,
            measure: ['pauses', 'phrases', 'pace'],
            check: ['pauseAtMarks', 'calmPace'],
            compare: 'previous',
          },
          ask: ['r2'],
        },
        {
          id: 'free',
          title: 'Een halve minuut met pauzes',
          teach: [
            'Nu zonder tekst. Vertel in een halve minuut waar je deze week aan werkt, en laat een stilte vallen vóór het ene ding dat je wilt dat ze onthouden. Zeg het zo rustig dat je tussen de zinsstukken kunt ademen.\n\nZit er een “eh” in? Dat is geen fout. Luister terug waar het zat en probeer het bij de volgende opname te vervangen door stilte.',
          ],
          voice: {
            kind: 'free',
            seconds: 45,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['pauseAtKey', 'fewFillers'],
            compare: 'previous',
          },
          ask: ['r3'],
        },
        {
          id: 'compare',
          title: 'Voor en na',
          example: {
            kind: 'worked',
            text: 'Daan neemt zijn weekupdate op en ziet twee pauzes, allebei aan het eind van een zin. Hij luistert terug en hoort “eh” precies vóór zijn belangrijkste punt: dat de levering vrijdag is. Bij de tweede opname maakt hij zijn zin af, sluit zijn mond, telt één en zegt dan “De levering is vrijdag”. Zijn beeld heeft nu een pauze direct voor dat punt en één direct erna. Het zijn er niet meer dan eerst, maar ze staan op de plek die telt. Als hij terugluistert, hoort hij het verschil in het kernpunt zelf.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat collega’s zeggen: “Zodra jij even stil bent, weet ik dat het nu belangrijk wordt.”',
      recall: [
        {
          q: 'Zet de stappen in de goede volgorde om een “eh” door een pauze te vervangen.',
          kind: 'order',
          items: ['Maak je zinsstuk af', 'Sluit je mond', 'Adem rustig in door je neus', 'Begin het volgende zinsstuk'],
          why: 'Eerst afmaken, dan de stilte zelf, met adem, en pas daarna verder. Zo houd je je beurt zonder geluid.',
        },
        {
          q: 'Je wilt dat je team onthoudt dat de levering vrijdag is. Wat is de beste manier om dat te zeggen?',
          kind: 'best',
          options: [
            'Even stil zijn, dan “de levering is vrijdag” zeggen en weer even stil zijn',
            'De zin harder zeggen en meteen doorpraten',
            'Het tussen twee andere zinnen laten vallen',
            '“Eh, de levering is eh vrijdag” zeggen, om voorzichtig te klinken',
          ],
          answer: 'Even stil zijn, dan “de levering is vrijdag” zeggen en weer even stil zijn',
          close: 'De zin harder zeggen en meteen doorpraten',
          why: 'Een stilte voor en na zet het kernpunt apart. Harder praten helpt een beetje, maar zonder ruimte erna blijft het niet hangen.',
        },
        {
          q: 'Koppel wat je ziet of hoort aan wat het in de oefentekst betekent.',
          kind: 'match',
          pairs: [
            ['Een streep in de tekst', 'Houd hier een tel stil'],
            [
              'Een “eh”',
              'Een opvuller die je door stilte vervangt',
            ],
            ['Het kernpunt', 'De zin die ze moeten onthouden'],
            ['Een ademstilte', 'Even stil om rustig in te ademen'],
          ],
          why: 'De streep is jouw teken om stil te zijn. De opvuller vervang je, het kernpunt omlijst je en de ademstilte gebruik je om rustig te blijven.',
        },
        {
          q: 'Wat is een goede vervanger voor “eh” op de plek waar je nadenkt?',
          options: [
            'Mond dicht en rustig door je neus ademen',
            'Een ander opvulwoord, zoals “dus”',
            'Sneller doorpraten tot je het weet',
            'De vorige zin nog een keer zeggen',
          ],
          answer: 'Mond dicht en rustig door je neus ademen',
          why: 'Een stilte houdt je beurt vast zonder geluid. Een ander opvulwoord blijft een opvuller.',
        },
        {
          q: 'Daans tweede opname heeft niet meer pauzes dan de eerste, maar klinkt beter. Wat is hierbij de beste verklaring?',
          kind: 'best',
          options: [
            'De pauzes staan nu op de plek van zijn kernpunt',
            'Hij praat nu veel trager dan eerst',
            'Zijn microfoon stond dichterbij',
            'De opname is korter geworden',
          ],
          answer: 'De pauzes staan nu op de plek van zijn kernpunt',
          close: 'Hij praat nu veel trager dan eerst',
          why: 'Het gaat om waar de pauzes staan, niet om hoeveel het er zijn. Ze staan nu voor en na wat hij wil dat ze onthouden.',
        },
      ],
      practice: [
        {
          q: 'Waar past een pauze goed? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Vlak voor je kernpunt', 'Midden in een woord van je kernpunt', 'Tussen losse woorden van een zin', 'Direct na je kernpunt'],
          answers: ['Vlak voor je kernpunt', 'Direct na je kernpunt'],
          why: 'Een pauze zet het kernpunt apart, en je legt hem aan het einde van zinsstukken. Midden in een woord of tussen losse woorden breekt hij de zin.',
        },
      ],
      situation: {
        scene: 'Je geeft de wekelijkse update aan je team. Het belangrijkste punt: een onderdeel is pas vrijdag binnen, dus de start van de nieuwe serie schuift een dag.',
        ask: 'Zeg het kernpunt zo dat het blijft hangen, met een pauze ervoor en erna.',
        model: 'Dan het belangrijkste. | Het onderdeel is pas vrijdag binnen. | De start van de serie schuift daarom een dag. | Wie daar morgen last van krijgt, laat het me nu weten.',
        rubric: [
          'Je zet een stilte vlak voor het kernpunt',
          'Je zet een stilte direct na het kernpunt',
          'Je vult die stilte niet met “eh” of “dus”',
        ],
      },
      sayIt: 'Zeg in een halve minuut wat je deze week gaat doen, met een duidelijke stilte vóór het punt dat je wilt dat ze onthouden.',
      terms: [
        {
          term: 'opvuller',
          def: 'Een geluid of woordje zoals “eh” dat de stilte bezet terwijl je nadenkt.',
        },
        {
          term: 'kernpunt',
          def: 'De zin die de luisteraar na afloop moet onthouden.',
        },
      ],
    },
    {
      id: 'speak.voice.chunk',
      gist: 'Praat in denkgroepen, trager op wat telt en vlotter door de context, en wacht na een vraag.',
      title: 'Tempo afwisselen',
      pre: [
        {
          q: 'In je update zit context, een besluit dat je nodig hebt en een vraag aan het team. Welk deel zeg je het langzaamst?',
          options: ['Het besluit dat je nodig hebt', 'De context', 'De vraag aan het team', 'Overal hetzelfde tempo'],
          answer: 'Het besluit dat je nodig hebt',
          why: 'Het besluit is wat ze na afloop moeten weten. Wat telt, zeg je trager, de context mag vlotter.',
        },
      ],
      parts: [
        {
          id: 'groups',
          title: 'Denkgroepen',
          teach: [
            'Een denkgroep is een stukje van drie tot zeven woorden dat één gedachte draagt, met een kleine stilte of een ademmoment erna. Luisteraars volgen groepen, geen losse woorden.\n\nSplits een lange zin dus op de gedachten: “Gisteren hebben we de lijn gestopt, | omdat de sensor afweek, | en dat kostte twee uur.” Het zijn dezelfde woorden, maar de luisteraar kan nu na elke groep even bijkomen.',
          ],
          ask: ['r0'],
        },
        {
          id: 'vary',
          title: 'Langzaam wat telt, sneller de context',
          teach: [
            'Wissel je tempo bewust. Context en bekende dingen mogen vlot: wat er gebeurde, wie erbij was. Het getal, het besluit en het verzoek zeg je trager, met een korte stilte ervoor.\n\nTrager is niet slepen. Je neemt de klinkers wat meer tijd en laat de stilte het werk doen. Zeg je alles traag, dan klinkt alles even belangrijk, en dan valt niets meer op.',
          ],
          ask: ['r1'],
        },
        {
          id: 'wait',
          title: 'Wachten na een vraag',
          teach: [
            'Krijg je een vraag, tel dan in gedachten twee voor je antwoordt. Dat is wachttijd: je geeft jezelf ruimte om te kiezen wat je zegt. Het klinkt overwogen, niet traag.\n\nStel je zelf een vraag aan het team, wacht dan ruim twee tot drie seconden voordat je jezelf redt met een voorbeeld of de vraag omgooit. Mensen moeten nadenken. In het Nederlands is die stilte snel ongemakkelijk, dus je zult de neiging voelen hem te vullen. Hou vol.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'standup',
          title: 'Een stand-up, één trage kernzin',
          teach: [
            'Lees de update hardop. Tussen de strepen praat je vlot, in korte groepen. De vetgedrukte zin zeg je trager, met een stilte ervoor en erna.\n\nKijk daarna naar je beeld. Is de vetgedrukte zin trager dan de rest? Het gaat om het verschil binnen je eigen opname, niet om een getal dat je moet halen.',
          ],
          voice: {
            kind: 'read',
            text: 'Gisteren draaide de lijn weer. | De sensor is vervangen en getest. | Vandaag starten we de nieuwe serie. | **Maar let op: | de eerste zestig stuks controleren we met de hand.** | Daarna schakelen we terug naar de gewone controle. | Vragen kunnen jullie na afloop stellen.',
            seconds: 60,
            measure: ['pace', 'pauses', 'phrases'],
            check: ['slowKey', 'calmPace'],
            compare: 'previous',
          },
          ask: ['r3'],
        },
        {
          id: 'example',
          title: 'Uitgewerkt voorbeeld, half ingevuld',
          example: {
            kind: 'faded',
            text: 'Je hebt twee minuten in het MT. Je opent met de context, de storing van vorige week, in een vlot tempo. Dan kom je bij wat je nodig hebt: een extra shift van vier uur voor twee weken. Je merkt in je opname dat je bij die vraag net zo snel gaat als bij de context.',
            ask: 'Wat verander je aan je tempo, en wat doe je direct na je vraag?',
            reveal: 'Je zet het verzoek in een eigen groep, trager en met stilte ervoor: “Ik vraag een extra shift | van vier uur | voor twee weken.” Daarna wacht je twee tot drie seconden en zegt niets. Die stilte laat het MT het verzoek afwegen. Begin je meteen uit te leggen of af te zwakken, dan maak je je eigen vraag kleiner. De context houd je vlot.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat sprekers zeggen: “Niet de lange zin maakt het moeilijk, maar dat ik geen adempunten had.”',
      recall: [
        {
          q: 'Je zegt: “Gisteren hebben we de lijn gestopt omdat de sensor afweek en dat kostte twee uur.” Waar zet je een kleine stilte? Kies alle juiste plekken.',
          kind: 'all',
          options: ['Tussen “de” en “lijn”', 'Na “gisteren hebben we de lijn gestopt”', 'Na “omdat de sensor afweek”', 'Midden in het woord “sensor”'],
          answers: ['Na “gisteren hebben we de lijn gestopt”', 'Na “omdat de sensor afweek”'],
          why: 'Een denkgroep eindigt waar een gedachte af is. Tussen een lidwoord en zijn woord of midden in een woord breek je de gedachte.',
        },
        {
          q: 'Je geeft een update met een besluit dat je nodig hebt. Hoe verdeel je je tempo het beste over de update?',
          kind: 'best',
          options: [
            'Vlotter door de context en trager met stilte op het besluit',
            'Overal rustig en gelijk, zodat niets te snel gaat',
            'Vlot op het besluit, zodat het niet blijft hangen',
            'Trager door de context, zodat ze mee kunnen',
          ],
          answer: 'Vlotter door de context en trager met stilte op het besluit',
          close: 'Overal rustig en gelijk, zodat niets te snel gaat',
          why: 'Verschil in tempo laat horen wat telt. Overal even rustig is beter dan gejaagd, maar dan valt het besluit niet op.',
        },
        {
          q: 'Een collega vraagt in het overleg hoe lang de ombouw duurt. Wat doe je als eerste, nog voor je antwoordt?',
          options: [
            'Twee tellen stil zijn en dan antwoorden',
            'Meteen in een hoog tempo beginnen, om zeker te klinken',
            'De vraag herhalen zonder iets toe te voegen',
            'Eerst zeggen dat het een goede vraag is',
          ],
          answer: 'Twee tellen stil zijn en dan antwoorden',
          why: 'Met wachttijd kies je wat je zegt, en het klinkt overwogen. Een standaardzin als “goede vraag” koopt tijd, maar vult alleen de stilte.',
        },
        {
          q: 'Koppel het deel van je update aan het tempo dat erbij past.',
          kind: 'match',
          pairs: [
            ['De context van gisteren', 'Vlot, in korte groepen'],
            ['Het besluit dat je nodig hebt', 'Trager, met stilte ervoor'],
            [
              'Een vraag aan het team',
              'Gevolgd door twee tot drie seconden wachten',
            ],
            ['Een getal of een datum', 'Rustig en duidelijk, met een pauze erna'],
          ],
          why: 'Context zonder risico mag vlot. Wat ze moeten onthouden of beantwoorden krijgt tijd.',
        },
        {
          q: 'In het voorbeeld ging het verzoek net zo snel als de context. Wat is de beste aanpassing?',
          kind: 'best',
          options: [
            'Het verzoek trager zeggen, met stilte ervoor en erna',
            'Ook de context trager zeggen',
            'Het verzoek herhalen om het te benadrukken',
            'De context weglaten, zodat het verzoek korter wordt',
          ],
          answer: 'Het verzoek trager zeggen, met stilte ervoor en erna',
          close: 'Ook de context trager zeggen',
          why: 'Het verschil in tempo laat het verzoek opvallen. Alles trager dempt dat verschil, en herhalen kost tijd zonder dat de stilte werkt.',
        },
      ],
      practice: [
        {
          q: 'Je vraagt het team: “Wie ziet een risico?” en niemand reageert meteen. Wat doe je het best?',
          options: [
            'Drie seconden stil blijven en rustig rondkijken',
            'De vraag meteen anders formuleren',
            'Zelf een risico noemen om te beginnen',
            'Na een korte stilte doorgaan naar het volgende punt',
          ],
          answer: 'Drie seconden stil blijven en rustig rondkijken',
          why: 'Mensen hebben tijd nodig om na te denken. Wie meteen invult, krijgt nooit hun antwoord.',
        },
      ],
      situation: {
        scene: 'Je zit in het MT en moet een extra shift voor twee weken aanvragen. Je hebt vier minuten. Een collega kijkt op zijn telefoon.',
        ask: 'Zeg je verzoek, met je tempo en je stiltes bewust ingezet.',
        model: 'Vorige week stond de lijn drie dagen stil. | Dat is opgelost, en de achterstand lopen we in. | Daarom vraag ik één ding. | Een extra shift van vier uur, | voor twee weken. | Dat besluit heb ik vandaag nodig.',
        rubric: [
          'De context gaat vlot, in korte groepen',
          'Het verzoek komt trager en met stilte ervoor',
          'Na het verzoek wacht je zonder uit te leggen',
        ],
      },
      sayIt: 'Zeg in een minuut een korte update waarin één zin duidelijk trager en met stilte komt, en waarna je even wacht.',
      terms: [
        {
          term: 'denkgroep',
          def: 'Een stukje van drie tot zeven woorden dat één gedachte draagt, met een kleine stilte erna.',
        },
        {
          term: 'wachttijd',
          def: 'De stilte van twee tot drie seconden waarin jij of de ander nadenkt voor het antwoord.',
        },
      ],
    },
    {
      id: 'speak.voice.silence',
      gist: 'Stilte is een keuze: na een lastige vraag of een voorstel geeft ze gewicht, en je stemt haar af op wie luistert.',
      title: 'Stilte als instrument',
      pre: [
        {
          q: 'Een directeur vraagt je in een overleg onverwacht naar de oorzaak van een storing. Hoe snel antwoord je?',
          options: [
            'Na een korte denkpauze, ook al voelt die lang',
            'Binnen een seconde, anders lijk je onzeker',
            'Pas na een halve minuut',
            'Zo snel mogelijk, om de sfeer goed te houden',
          ],
          answer: 'Na een korte denkpauze, ook al voelt die lang',
          why: 'Twee tellen stilte voelt voor jou lang, maar klinkt voor anderen overwogen. Een te snel antwoord is vaker onnauwkeurig.',
        },
      ],
      parts: [
        {
          id: 'silence',
          title: 'Stilte na vraag of voorstel',
          teach: [
            'Een lastige vraag zet je onder druk om meteen te antwoorden. Wie twee tellen stil blijft, klinkt overwogen en bepaalt het tempo van het gesprek. Na een voorstel van jou geldt iets vergelijkbaars: zeg het en zwijg. Wie de stilte direct vult met herhalen of verzachten, maakt zijn eigen voorstel kleiner.\n\nWeeg het wel. Bij tijdsdruk, in een crisis, of bij mensen die stilte als afkeuring lezen, houd je haar kort of benoem je haar: “Ik denk even na.”',
          ],
          ask: ['r0'],
        },
        {
          id: 'online',
          title: 'Tempo voor anderstaligen en online',
          teach: [
            'Wie in een tweede taal luistert, heeft meer tijd nodig voor elke groep. Praat iets trager, in kortere denkgroepen, en laat je pauzes iets langer duren. Gebruik weinig spreekwoorden of grapjes die op taal leunen.\n\nIn een videogesprek komt er vertraging bij en zie je weinig reacties. Wacht na een vraag iets langer, zodat jullie niet door elkaar praten, en vraag zo nu en dan: “Is dit te volgen?” Dat is geen zwakte, maar vakmanschap.',
          ],
          ask: ['r1'],
        },
        {
          id: 'profile',
          title: 'Je tempoprofiel',
          teach: [
            'Je tempoprofiel is wat je opnames over de weken laten zien: je lettergrepen per seconde, het aantal pauzes per minuut en de lengte van je zinsstukken. Het verschilt per dag, per zenuw en per zaal.\n\nDaarom vergelijk je alleen met jezelf, bij voorkeur met dezelfde tekst. Kijk niet naar één getal maar naar wat steeds terugkomt, en kies één gewoonte om te houden: bijvoorbeeld twee tellen stilte voor een lastig antwoord.',
          ],
          ask: ['r2'],
        },
        {
          id: 'answer',
          title: 'Antwoord met twee tellen stilte',
          teach: [
            'Stel dat iemand scherp vraagt: “Waarom is de levering een dag later?” Je telt twee in je hoofd, met je mond dicht. Daarna antwoord je in korte groepen, met de oorzaak vóór de verontschuldiging.\n\nNeem je antwoord op, zonder tekst, en kijk naar de pauze aan het begin. Staat er stilte voor je eerste woord? Zo ja, dan heb je gedaan wat deze oefening vraagt.',
          ],
          voice: {
            kind: 'free',
            seconds: 45,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['twoCounts', 'calmPace'],
            compare: 'previous',
          },
          ask: ['r3', 'c0'],
        },
        {
          id: 'announce',
          title: 'Voorbeeld: de captain kondigt iets aan',
          example: {
            kind: 'faded',
            text: 'Je kondigt je team aan dat de pauzetijden vanaf maandag verschuiven. Je bent nerveus en begint meteen met de reden, in één adem. Na je laatste zin zegt iemand scherp: “En wie bepaalt dat?”',
            ask: 'Hoe zet je stilte en tempo in, bij de aankondiging en bij die vraag?',
            reveal: 'Je opent met één kernzin en laat er stilte op volgen: “Vanaf maandag verschuiven de pauzetijden.” Dan de reden in vlotte groepen, en het nieuwe tijdstip trager. Bij de vraag blijf je twee tellen stil en verdedig je je niet. Je zegt: “Dat besluit ik samen met de planning, en ik leg graag uit waarom.” Wordt de stilte te lang voor de kamer, dan benoem je haar. Voor mensen die stilte als afkeuring lezen, houd je haar korter dan voor een collega die je kent.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat ervaren sprekers zeggen: “De stilte na je voorstel is het moeilijkste stuk, en het stuk dat het meeste werk doet.”',
      recall: [
        {
          q: 'Een collega vraagt in het MT scherp waarom jouw project vertraagt. Wat is je beste eerste reactie?',
          kind: 'best',
          options: [
            'Twee tellen stil zijn en dan rustig antwoorden',
            'Meteen antwoorden, zodat je zeker klinkt',
            'Eerst vertellen wat er allemaal goed gaat',
            'De vraag terugkaatsen naar de vragensteller',
          ],
          answer: 'Twee tellen stil zijn en dan rustig antwoorden',
          close: 'Meteen antwoorden, zodat je zeker klinkt',
          why: 'Een korte stilte geeft je ruimte om te kiezen en klinkt overwogen. Meteen antwoorden lijkt zeker, maar vergroot de kans op een gejaagd antwoord.',
        },
        {
          q: 'Je spreekt voor een internationaal team in een videogesprek. Wat helpt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Iets trager praten, in korte denkgroepen', 'Na een vraag iets langer wachten', 'Sneller praten, want de verbinding kost tijd', 'Vragen of het te volgen is', 'Gezegden en grapjes gebruiken om het levendig te houden'],
          answers: ['Iets trager praten, in korte denkgroepen', 'Na een vraag iets langer wachten', 'Vragen of het te volgen is'],
          why: 'Anderstalige luisteraars en vertraging vragen meer tijd per groep. Sneller praten en taalgrappen maken het moeilijker.',
        },
        {
          q: 'Zet in de goede volgorde hoe je je tempoprofiel gebruikt.',
          kind: 'order',
          items: [
            'Neem een basislijn op met de vaste tekst',
            'Neem na een paar weken dezelfde tekst opnieuw op',
            'Kijk wat er voor jou veranderd is',
            'Kies één gewoonte om te houden',
          ],
          why: 'Je vergelijkt alleen met je eigen basislijn, met dezelfde tekst, en eindigt met één gewoonte in plaats van een stapel getallen.',
        },
        {
          q: 'Koppel de keuze aan wat ze meestal doet.',
          kind: 'match',
          pairs: [
            [
              'Twee tellen stil voor je antwoord',
              'Je klinkt overwogen in plaats van gejaagd',
            ],
            ['Een voorstel doen en zwijgen', 'De ander krijgt ruimte om te reageren'],
            [
              'Een stilte benoemen: “Ik denk even na”',
              'Een lange stilte voelt rustig in plaats van ongemakkelijk',
            ],
            [
              'Een lange stilte bij tijdsdruk',
              'Kan de druk vergroten, dus houd haar kort',
            ],
          ],
          why: 'Stilte werkt als je haar kiest en afstemt. Bij tijdsdruk wordt ze zelf een bron van druk.',
        },
        {
          q: 'In het voorbeeld vraagt iemand scherp wie het besluit neemt. Wat is de beste reactie van de captain?',
          kind: 'best',
          options: [
            'Twee tellen stil zijn en dan rustig zeggen wie beslist en waarom',
            'Meteen uitleggen waarom de planning geen andere keuze liet',
            'Zeggen dat je het nog niet weet en erop terugkomt',
            'De vraag zachtjes negeren en verdergaan met het rooster',
          ],
          answer: 'Twee tellen stil zijn en dan rustig zeggen wie beslist en waarom',
          close: 'Meteen uitleggen waarom de planning geen andere keuze liet',
          why: 'De stilte laat zien dat je de vraag serieus neemt en niet in de verdediging schiet. Een snel verweer klinkt als schuld, negeren kost vertrouwen.',
        },
      ],
      practice: [
        {
          q: 'Vul het ontbrekende woord in.',
          kind: 'gap',
          text: 'Na een voorstel van jou laat je de ___ het werk doen.',
          accept: ['stilte'],
          choices: ['stilte', 'planning', 'bijlage', 'deadline'],
          why: 'Wie na zijn voorstel zwijgt, geeft de ander ruimte en het voorstel gewicht.',
        },
      ],
      situation: {
        scene: 'In het MT stel je voor om de nachtshift één week te verlengen. De directeur kijkt je aan en zegt niets. Je voelt de neiging om je voorstel te verzachten.',
        ask: 'Wat doe je met die stilte, en wat zeg je daarna?',
        model: 'Ik wacht. Na drie seconden zeg ik: “Ik zie dat u erover nadenkt. Wat heeft u nodig om hierover te beslissen?”',
        rubric: [
          'Je vult de stilte niet met een verzachting',
          'Je houdt haar kort genoeg om niet ongemakkelijk te worden',
          'Je opent daarna het gesprek met een vraag',
        ],
      },
      sayIt: 'Zeg in een minuut een voorstel voor je team, zwijg daarna twee tot drie seconden en vraag dan wat ze ervan vinden.',
      terms: [
        {
          term: 'tempoprofiel',
          def: 'Wat je opnames over de weken laten zien van je tempo, je pauzes en je zinsstukken.',
        },
        {
          term: 'vakmanschap',
          def: 'Een keuze die je bewust maakt en afstemt op de luisteraar, in plaats van een gewoonte.',
        },
      ],
    },
    {
      id: 'speak.voice.pitch',
      gist: 'Toonhoogte is hoe hoog of laag je stem klinkt, en melodie is hoe die toon tijdens het praten beweegt.',
      title: 'Wat toonhoogte is',
      pre: [
        {
          q: 'Twee collega’s lezen dezelfde update voor. De een blijft op één toon, de ander beweegt op en neer. Bij wie blijft de update volgens jou het best hangen?',
          options: ['Bij de collega met een stem die beweegt', 'Bij de collega die op één toon blijft, want dat klinkt rustig', 'Bij de collega met de hoogste stem', 'Bij de collega die het zachtst praat'],
          answer: 'Bij de collega met een stem die beweegt',
          why: 'Beweging in je stem laat horen wat belangrijk is. Een stem op één toon geeft de luisteraar niets om zich aan vast te houden.',
        },
      ],
      parts: [
        {
          id: 'melody',
          title: 'Hoog, laag en melodie',
          teach: [
            'Toonhoogte is hoe hoog of laag je stem klinkt. Melodie is hoe die toonhoogte tijdens het praten omhoog en omlaag beweegt.\n\nJe praat altijd met een melodie, ook als je dat niet merkt. Ze vertelt de luisteraar wat nieuw is, wat belangrijk is en of je klaar bent met je zin.',
          ],
          why: [
            'Een hogere toon komt van sneller trillende stembanden. Je spant ze tijdens het praten steeds een beetje meer of minder aan, en zo ontstaat de melodie.',
          ],
          ask: ['r0'],
        },
        {
          id: 'comfort',
          title: 'Je comfortabele toonhoogte',
          teach: [
            'Je comfortabele toonhoogte is de plek waar je stem zonder inspanning werkt. Je vindt haar met een zacht “mm-hm”, zoals je instemmend knikt. Houd het laatste “mm” een paar seconden vast, ontspannen, op de toon die vanzelf komt.\n\nEr is geen goede toon. Een lage stem is niet beter dan een hoge. Het is je eigen uitgangspunt, waar je later naar terugkeert. De app meet hier alleen hoeveel je het volhoudt; de toon beoordeel je zelf, met je oren.',
          ],
          why: [
            'Op je eigen toon hoeven je stembanden en keel niet te spannen of te rekken. Daarom klinkt je stem daar ontspannen en kost praten het minste moeite.',
          ],
          voice: {
            kind: 'hold',
            seconds: 15,
            measure: ['pitch', 'phonation'],
            check: ['steadyTone', 'heardBack'],
            compare: 'none',
          },
          ask: ['r1'],
        },
        {
          id: 'flat',
          title: 'Vlak of levendig',
          teach: [
            'Een vlakke stem blijft bijna op één toon. Het klinkt rustig, maar de luisteraar hoort niet wat telt en haakt sneller af. Een levendige stem beweegt: hoger bij wat nieuw of belangrijk is, lager bij wat af is.\n\nLevendig is niet overdreven. Als je iets aan een vriend vertelt, beweegt je stem vanzelf. Voor een groep durven we dat vaak niet, en dan gaan we voorlezen.',
          ],
          why: [
            'Je hoofd let vooral op wat verandert. Een stem op één toon geeft niets om op te letten, een sprong in toon trekt de aandacht naar dat woord.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'siren',
          title: 'Sirene op “oe”',
          teach: [
            'Zeg zacht “oe”, als een sirene. Begin op je laagste comfortabele toon, glijd langzaam omhoog naar je hoogste zonder te knijpen, en glijd weer terug. Het gaat om een vloeiende lijn, niet om hoe hoog je komt.\n\nDe app laat zien hoeveel halve tonen je stem bewoog: je bereik. Dat getal is alleen om later mee te vergelijken. Doet het pijn of word je schor, stop dan.',
          ],
          why: [
            'Een glijdende lijn loopt langs elke toon die je stem kan maken. Zo zie je waar je bereik begint en eindigt, zonder dat woorden of klemtonen je afleiden.',
          ],
          voice: {
            kind: 'glide',
            seconds: 20,
            measure: ['pitch'],
            check: ['steadyTone', 'heardBack'],
            compare: 'previous',
          },
          ask: ['r3'],
        },
        {
          id: 'listen',
          title: 'Luister terug',
          example: {
            kind: 'worked',
            text: 'Karim doet de sirene en ziet dat zijn stem ongeveer twaalf halve tonen bewoog. Hij luistert terug en hoort dat de lijn bovenaan wiebelt, want daar knijpt hij. Dan leest hij een zin uit zijn update en ziet een veel kleiner getal: drie halve tonen. Hij schrijft op: “Mijn stem kan veel meer dan ik gebruik.” Hij wil niet hoger of lager praten, maar wat meer bewegen op het woord dat telt.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat sprekers zeggen: “Ik dacht dat ik levendig praatte, tot ik zag hoe weinig mijn stem bewoog.”',
      recall: [
        {
          q: 'Koppel elke term aan wat hij betekent.',
          kind: 'match',
          pairs: [
            ['Toonhoogte', 'Hoe hoog of laag je stem klinkt'],
            ['Melodie', 'Hoe je toon tijdens het praten omhoog en omlaag beweegt'],
            ['Wat melodie vertelt', 'Wat nieuw of belangrijk is en of je zin af is'],
          ],
          why: 'Toonhoogte is de hoogte op één moment, melodie is de beweging erin. Die beweging vertelt de luisteraar wat telt en of je klaar bent.',
        },
        {
          q: 'Wat is je comfortabele toonhoogte?',
          options: [
            'De toon waarop je stem zonder inspanning werkt',
            'De hoogste toon die je kunt halen',
            'De toon van de mensen om je heen',
            'De laagste toon die je kunt halen',
          ],
          answer: 'De toon waarop je stem zonder inspanning werkt',
          why: 'Het gaat om wat voor jou ontspannen werkt, niet om hoog of laag. Die toon is je uitgangspunt.',
        },
        {
          q: 'Je update klinkt vlak. Wat is de beste eerste stap?',
          kind: 'best',
          options: [
            'Je stem laten bewegen op het woord dat telt',
            'Overal harder praten',
            'Sneller praten, zodat het levendiger klinkt',
            'Je toon de hele update hoger zetten',
          ],
          answer: 'Je stem laten bewegen op het woord dat telt',
          close: 'Overal harder praten',
          why: 'Beweging op het kernwoord geeft de luisteraar iets om te volgen. Harder praten maakt alles luider, maar niet levendiger.',
        },
        {
          q: 'Wat klopt over de sirene? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Je glijdt vloeiend omhoog en omlaag',
            'Je gaat zo hoog mogelijk, ook als het knijpt',
            'Het getal gebruik je om met jezelf te vergelijken',
            'Je stopt als het pijn doet of je schor wordt',
          ],
          answers: [
            'Je glijdt vloeiend omhoog en omlaag',
            'Het getal gebruik je om met jezelf te vergelijken',
            'Je stopt als het pijn doet of je schor wordt',
          ],
          why: 'Een vloeiende lijn zonder knijpen is de oefening. Knijpen of doorzetten bij pijn schaadt je stem en leert je niets.',
        },
        {
          q: 'Zet de stappen van je toonmeting in de goede volgorde.',
          kind: 'order',
          items: [
            'Zeg een zachte sirene op “oe”',
            'Kijk hoeveel halve tonen je stem bewoog',
            'Luister je opname terug',
            'Noteer je getal om later mee te vergelijken',
          ],
          why: 'Eerst opnemen, dan kijken, dan luisteren, en pas daarna bewaren als punt om latere opnames mee te vergelijken.',
        },
      ],
      practice: [
        {
          q: 'Vul het ontbrekende woord in.',
          kind: 'gap',
          text: 'Een stem die bijna niet beweegt, noem je ___.',
          accept: ['vlak'],
          choices: ['vlak', 'levendig', 'hoog', 'zacht'],
          why: 'Een vlakke stem blijft op één toon. Levendig is het tegenovergestelde.',
        },
      ],
      situation: {
        scene: 'Je collega zegt na je presentatie vriendelijk dat het inhoudelijk klopte, maar dat hij halverwege zijn aandacht verloor.',
        ask: 'Wat zeg je, en wat ga je de volgende keer met je stem doen?',
        model: 'Dank voor je eerlijkheid. Ik denk dat ik te vlak praatte. Volgende keer laat ik mijn stem bewegen op de twee dingen die ze moeten onthouden, en laat ik de rest rustig.',
        rubric: [
          'Je bedankt zonder je te verdedigen',
          'Je noemt je stem als oorzaak zonder drama',
          'Je noemt één concrete aanpassing, zoals beweging op het kernwoord',
        ],
      },
      sayIt: 'Zeg in een halve minuut wat toonhoogte en melodie zijn en waarom een stem die beweegt beter blijft hangen, alsof je het uitlegt aan een collega.',
      terms: [
        { term: 'toonhoogte', def: 'Hoe hoog of laag je stem klinkt.' },
        { term: 'melodie', def: 'Hoe je toonhoogte tijdens het praten omhoog en omlaag beweegt.' },
        { term: 'bereik', def: 'Het verschil tussen je laagste en je hoogste comfortabele toon, in halve tonen.' },
      ],
    },
    {
      id: 'speak.voice.stress',
      gist: 'Geef het woord dat telt een duidelijke klemtoon, met hoogte, lengte en volume, en gebruik je bereik daarvoor.',
      title: 'Klemtoon op het woord dat telt',
      pre: [
        {
          q: 'Je wilt dat je team onthoudt dat de levering vrijdag komt, niet donderdag. Welk woord geef je de meeste nadruk?',
          options: ['Vrijdag', 'De', 'Levering', 'Komt'],
          answer: 'Vrijdag',
          why: 'De nadruk hoort op wat nieuw is of wat ze moeten onthouden. Hier is dat de dag.',
        },
      ],
      parts: [
        {
          id: 'meaning',
          title: 'Eén zin, vier betekenissen',
          teach: [
            'Neem de zin: “Ik stuur het rapport morgen.” Leg je de nadruk op “ik”, dan klinkt het alsof een ander het niet doet. Op “stuur”: niet brengen. Op “rapport”: niet de offerte. Op “morgen”: niet vandaag.\n\nDezelfde woorden, een andere boodschap. De luisteraar hoort de klemtoon als antwoord op een vraag die hij zich stelt: wie, wat, wanneer.',
          ],
          why: [
            'De klemtoon wijst het woord aan dat nieuw is of tegenover iets anders staat. De luisteraar hoort dus vanzelf mee wat jij uitsluit: een ander woord met klemtoon laat een andere tegenstelling horen.',
          ],
          ask: ['r0'],
        },
        {
          id: 'how',
          title: 'Klemtoon met hoogte, lengte en volume',
          teach: [
            'Je kunt een woord op drie manieren laten opvallen. Je zet het op een andere toon, meestal hoger of met een sprong. Je rekt het iets uit. Of je zegt het iets luider.\n\nGebruik vooral de eerste twee. Alleen harder gaan kan snel klinken als boos worden, en kost je stem meer moeite. Een lichte stijging op de klinker van het kernwoord, een fractie langer: dat is meestal genoeg.',
          ],
          why: [
            'Luisteraars horen klemtoon vooral aan een toonsprong en aan lengte. Volume alleen is een zwak signaal, en luider praten kost je stem meer moeite.',
          ],
          ask: ['r1'],
        },
        {
          id: 'twice',
          title: 'Eerst vlak, dan met melodie',
          teach: [
            'Lees de tekst twee keer. De eerste keer vlak, alsof je een lijst voorleest. De tweede keer met klemtoon op de woorden die tellen: “vrijdag”, “plan”, “direct”.\n\nTik na de eerste opname op “Opnieuw” en neem de tweede op. De app vergelijkt de twee: je ziet of je stem meer bewoog. Of het beter klonk, hoor je zelf bij het terugluisteren.',
          ],
          why: [
            'Terwijl je praat, let je op je woorden en hoor je je eigen toon slecht. Pas twee opnames achter elkaar laten het verschil horen.',
          ],
          voice: {
            kind: 'read',
            text: 'Goedemorgen allemaal. | De levering komt niet donderdag, | maar vrijdag. | Plan je werk daar dus omheen. | Vragen mag je direct stellen.',
            seconds: 40,
            measure: ['pitch', 'volume'],
            check: ['keyWord', 'heardBack'],
            compare: 'previous',
          },
          ask: ['r2'],
        },
        {
          id: 'bold',
          title: 'Lezen met vetgedrukte kernwoorden',
          teach: [
            'Nu staan de kernwoorden vet. Geef alleen die woorden klemtoon, de rest blijft rustig. Een woord dat vet staat, maakt de zin niet luider: het krijgt een kleine sprong in toon, en iets meer tijd.\n\nStaat alles vet, dan valt niets meer op. Kies bij je eigen teksten ook per zin maar één of twee woorden.',
          ],
          why: [
            'Een toonsprong valt alleen op tegen een rustige achtergrond. Hoe minder woorden je markeert, hoe groter het verschil dat de luisteraar hoort.',
          ],
          voice: {
            kind: 'read',
            text: 'We hebben **twee** problemen. | Het **eerste** is de sensor. | Het **tweede** is de planning. | Daar heb ik **vandaag** een besluit over nodig.',
            seconds: 40,
            measure: ['pitch', 'volume'],
            check: ['keyWord', 'wholePhrases'],
            compare: 'previous',
          },
          ask: ['r3', 'c0'],
        },
        {
          id: 'compare',
          title: 'Voor en na',
          example: {
            kind: 'worked',
            text: 'Lotte leest haar weekbericht voor en hoort bij het terugluisteren dat het klinkt als een boodschappenlijstje. Haar bereik in de opname is klein: twee halve tonen. Ze markeert in de tekst één woord per zin en leest opnieuw, met een lichte stijging op die woorden. De tweede keer is het getal groter, vier halve tonen. Wat ze vooral merkt: de zin “De levering is vrijdag” klinkt nu als iets om te onthouden.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat collega’s zeggen: “Als jij een woord iets rekt, weet ik dat het erom gaat.”',
      recall: [
        {
          q: 'Je zegt: “Ik stuur het rapport morgen.” Je wilt dat de luisteraar hoort dat het niet vandaag is. Op welk woord leg je de klemtoon?',
          options: ['Morgen', 'Ik', 'Stuur', 'Rapport'],
          answer: 'Morgen',
          why: 'De klemtoon hoort op het woord dat antwoord geeft op wat de luisteraar wil weten. Hier is dat het moment.',
        },
        {
          q: 'Wat is de beste manier om een kernwoord te laten opvallen?',
          kind: 'best',
          options: [
            'Een lichte stijging in toon en het woord iets langer houden',
            'Het woord veel harder zeggen dan de rest',
            'Het woord twee keer zeggen',
            'Het woord sneller zeggen, zodat het kort en krachtig klinkt',
          ],
          answer: 'Een lichte stijging in toon en het woord iets langer houden',
          close: 'Het woord veel harder zeggen dan de rest',
          why: 'Hoogte en lengte laten een woord opvallen zonder dat je stem moe of boos klinkt. Alleen harder gaan is het minst bruikbaar.',
        },
        {
          q: 'Wat doe je bij de oefening “eerst vlak, dan met melodie”? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De eerste keer lees je bewust vlak',
            'Je leest de tweede keer harder voor',
            'De tweede keer leg je klemtoon op de kernwoorden',
            'Je kijkt of je stem de tweede keer meer bewoog',
          ],
          answers: [
            'De eerste keer lees je bewust vlak',
            'De tweede keer leg je klemtoon op de kernwoorden',
            'Je kijkt of je stem de tweede keer meer bewoog',
          ],
          why: 'Het verschil zit in beweging op de kernwoorden. Harder praten is niet de bedoeling en laat de melodie onaangetast.',
        },
        {
          q: 'Waarom kies je per zin maar één of twee woorden voor klemtoon?',
          options: [
            'Als alles klemtoon krijgt, valt niets meer op',
            'Meer woorden raken je stem sneller kwijt',
            'De luisteraar kan maar twee woorden onthouden',
            'Klemtoon hoort alleen aan het begin van een zin',
          ],
          answer: 'Als alles klemtoon krijgt, valt niets meer op',
          why: 'Klemtoon is een contrast. Zonder rustige woorden eromheen is er niets om uit te springen.',
        },
        {
          q: 'Lotte leest opnieuw, nu met klemtoon, en haar getal wordt groter. Wat is hierbij de beste conclusie?',
          kind: 'best',
          options: [
            'Haar stem bewoog meer; of het beter klinkt, hoort ze bij het terugluisteren',
            'Een groter getal betekent een betere opname',
            'Ze moet voortaan vier halve tonen halen',
            'Het getal zegt niets, dus ze hoeft niet terug te luisteren',
          ],
          answer: 'Haar stem bewoog meer; of het beter klinkt, hoort ze bij het terugluisteren',
          close: 'Een groter getal betekent een betere opname',
          why: 'Het getal laat beweging zien, niet kwaliteit. Dat oordeel geef je zelf, met je oren.',
        },
      ],
      practice: [
        {
          q: 'Vul het ontbrekende woord in.',
          kind: 'gap',
          text: 'Op het woord dat telt, laat je je stem iets ___.',
          accept: ['stijgen'],
          choices: ['stijgen', 'zakken', 'wegvallen', 'verstoppen'],
          why: 'Een lichte stijging, met iets meer tijd, laat het kernwoord opvallen.',
        },
      ],
      situation: {
        scene: 'Je geeft in het overleg een planning door. Het enige wat telt: de eerste serie start niet maandag, maar woensdag.',
        ask: 'Zeg de zin zo dat het goed overkomt, en zeg welk woord je de klemtoon geeft.',
        model: 'De eerste serie start niet maandag, maar woensdag. Ik geef “woensdag” de klemtoon, met een lichte stijging, en laat de rest rustig.',
        rubric: [
          'Je kiest één kernwoord, niet meerdere',
          'Je legt de klemtoon met toon en lengte, niet alleen met volume',
          'Je laat de rest van de zin rustig',
        ],
      },
      sayIt: 'Zeg in een halve minuut de zin “Ik stuur het rapport morgen” op drie manieren, met de klemtoon op een ander woord, en vertel wat elke versie betekent.',
      terms: [
        { term: 'klemtoon', def: 'Het woord dat je laat opvallen met toon, lengte of volume.' },
        { term: 'kernwoord', def: 'Het woord in een zin dat de luisteraar moet onthouden.' },
      ],
    },
    {
      id: 'speak.voice.endings',
      gist: 'Een dalend einde klinkt als een besluit, een stijgend einde als een vraag of twijfel.',
      title: 'Zinseinden',
      pre: [
        {
          q: 'Je zegt “Vrijdag is de levering” en je stem gaat aan het eind omhoog. Wat hoort de luisteraar vaak?',
          options: ['Een vraag, of twijfel', 'Een besluit', 'Een afgeronde mededeling', 'Een verzoek waar hij op kan rekenen'],
          answer: 'Een vraag, of twijfel',
          why: 'Een stijgende toon aan het eind leest in het Nederlands snel als een vraag. Ook als je een mededeling doet.',
        },
      ],
      parts: [
        {
          id: 'fall',
          title: 'Dalen klinkt als een besluit',
          teach: [
            'Aan het einde van een mededeling, een besluit of een verzoek laat je je stem zakken. Het laatste woord landt lager dan het begin. Dat klinkt als: dit is af, ik sta erachter.\n\nHet gaat om de laatste twee of drie lettergrepen, niet om de hele zin. Een zin die op de laatste woorden hoog blijft hangen, klinkt alsof er nog iets komt.',
          ],
          why: [
            'Je toon daalt van nature naarmate je uitademt. Een dalend einde gaat met die beweging mee, dus de luisteraar hoort een stem die tot rust komt: de zin is af.',
          ],
          ask: ['r0'],
        },
        {
          id: 'rise',
          title: 'Stijgen klinkt als een vraag',
          teach: [
            'Een stijgend einde hoort bij een vraag, bij een opsomming waarin nog iets komt, en bij twijfel. Gebruik je het bij een besluit of verzoek, dan hoort de luisteraar: weet je het zeker?\n\nOok een woordje als “denk ik” of “oké?” erachter maakt van een besluit een vraag. Dat kan gebeuren als je zenuwachtig bent of iemand wilt plezieren. Een stijging is niet fout: bij een echte vraag hoort ze juist. Het gaat erom dat je haar kiest.',
          ],
          why: [
            'Een stijgende toon is niet af: de stem komt niet tot rust. Luisteraars kennen dat van vragen en opsommingen, waarop nog iets volgt, en horen het daarom ook zo bij jouw besluit.',
          ],
          ask: ['r1'],
        },
        {
          id: 'five',
          title: 'Vijf besluiten met een dalend einde',
          teach: [
            'Lees de vijf zinnen. Na elke streep houd je een tel stil. Laat op het laatste woord van elke zin je stem zakken, alsof je een punt zet.\n\nDe app telt na afloop hoeveel zinseinden dalend, stijgend of vlak waren. Dat werkt het best met een pauze tussen de zinnen, en het is een schatting, geen oordeel. Luister terug of elk einde afgerond klinkt.',
          ],
          why: [
            'Een spiergewoonte groeit door herhaling. Vijf korte zinnen achter elkaar laten je stem steeds opnieuw landen, zonder dat je over de inhoud hoeft na te denken.',
          ],
          voice: {
            kind: 'read',
            text: 'De lijn start om zes uur. | De sensor wordt vandaag vervangen. | Wij leveren vrijdag. | Ik neem dit besluit. | Het rapport staat morgen klaar.',
            seconds: 45,
            measure: ['endings', 'pitch'],
            check: ['fallEnd', 'heardBack'],
            compare: 'previous',
          },
          ask: ['r2'],
        },
        {
          id: 'standup',
          title: 'Voorbeeld: een afspraak bij de stand-up',
          example: {
            kind: 'faded',
            text: 'Je sluit de stand-up af en wilt een afspraak met Sanne over de nieuwe planning. Je zegt: “Sanne, kunnen we morgen om tien uur even de planning doornemen?”, en je stem stijgt aan het eind. Sanne zegt: “Ja, misschien, kijk ik even.”',
            ask: 'Wat verandert er aan de zin en aan je einde, zodat Sanne het als een afspraak hoort?',
            reveal: 'Je maakt er een verzoek van: “Sanne, ik wil morgen om tien uur de planning doornemen. Past dat?” Het eerste deel is een mededeling en landt, dus je stem zakt. Pas bij “Past dat?” stijgt je stem, want dat is echt een vraag. Zo weet Sanne wat je wilt en blijft er ruimte om nee te zeggen. Je vraagt dus niet om toestemming voor het hele verzoek.',
          },
          ask: ['r3'],
        },
        {
          id: 'request',
          title: 'Hetzelfde verzoek, nu vrij',
          teach: [
            'Nu zonder tekst. Doe een verzoek aan een collega dat je deze week echt moet doen, in twee of drie korte zinnen. Maak elke zin af met een dalend einde en laat tussen de zinnen een kleine stilte.\n\nHoor je bij het terugluisteren een stijging op de zin die een mededeling is? Zeg die zin dan nog een keer, met een rustige landing.',
          ],
          why: [
            'Een dalend einde sluit de zin af, dus er valt niets meer te onderhandelen. Een stijgend einde laat hem open, en de ander vult die opening in als: jij beslist.',
          ],
          voice: {
            kind: 'free',
            seconds: 45,
            measure: ['endings', 'pauses'],
            check: ['fallEnd', 'clearEnd'],
            compare: 'previous',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'Wat collega’s zeggen: “Zodra je stem aan het eind zakt, weet ik dat je het meent.”',
      recall: [
        {
          q: 'Je kondigt een besluit aan voor je team. Welk einde van je zin past daar het beste bij?',
          options: [
            'Dalend: het laatste woord landt lager',
            'Stijgend: zo blijft het vriendelijk',
            'Vlak: dan klinkt het neutraal',
            'Het maakt voor de luisteraar niets uit',
          ],
          answer: 'Dalend: het laatste woord landt lager',
          why: 'Een dalend einde klinkt af en zeker. Een stijging maakt van je besluit een vraag.',
        },
        {
          q: 'Wanneer past een stijgend einde wél goed? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Bij een echte vraag',
            'Bij een besluit dat je meedeelt',
            'Bij een opsomming waarin nog iets komt',
            'Bij een verzoek waar je niet over twijfelt',
          ],
          answers: ['Bij een echte vraag', 'Bij een opsomming waarin nog iets komt'],
          why: 'Een stijging zegt: er komt nog iets, of ik wil antwoord. Bij een besluit of verzoek past dat niet.',
        },
        {
          q: 'Je zegt een besluit met een dalend einde. Welke toevoeging maakt er toch weer een vraag van?',
          options: [
            'Een woordje als “denk ik” of “oké?” erachter',
            'Een korte stilte na de zin',
            'Een rustige landing op het laatste woord',
            'Een tel stilte vóór het besluit',
          ],
          answer: 'Een woordje als “denk ik” of “oké?” erachter',
          why: 'Een twijfelwoordje achteraan haalt het effect van een dalend einde weg. Stilte en een rustige landing versterken het juist.',
        },
        {
          q: 'Het verzoek “kunnen we morgen even de planning doornemen?” stijgt aan het eind. Wat is de beste manier om het sterker te maken?',
          kind: 'best',
          options: [
            'Een mededeling met een dalend einde, en dan een korte echte vraag',
            'Dezelfde vraag harder zeggen',
            'De vraag twee keer stellen',
            'Er “misschien” aan toevoegen, om het vriendelijk te houden',
          ],
          answer: 'Een mededeling met een dalend einde, en dan een korte echte vraag',
          close: 'Dezelfde vraag harder zeggen',
          why: 'De mededeling zegt wat je wilt, de vraag laat ruimte. Harder zeggen verandert het einde niet.',
        },
        {
          q: 'Zet de stappen van je oefening in de goede volgorde.',
          kind: 'order',
          items: [
            'Zeg de zin',
            'Laat je stem op het laatste woord zakken, alsof je een punt zet',
            'Houd een tel stil',
            'Luister terug of het einde afgerond klonk',
          ],
          why: 'Eerst de zin, dan de landing, dan de stilte waarin hij blijft hangen, en pas daarna terugluisteren.',
        },
      ],
      practice: [
        {
          q: 'Je hoort een collega een zin zeggen waarvan de stem aan het eind stijgt. Hoe klinkt die zin?',
          options: [
            'Als een vraag of twijfel',
            'Als een besluit',
            'Als een bevel',
            'Als een grap',
          ],
          answer: 'Als een vraag of twijfel',
          why: 'Een stijging zegt de luisteraar dat er nog iets komt of dat jij antwoord wilt.',
        },
      ],
      situation: {
        scene: 'Je vraagt een collega bij de koffieautomaat of hij morgen je extra shift kan overnemen. Je hoort jezelf zeggen: “Zou jij morgen mijn shift kunnen overnemen?”, met een stijgende toon.',
        ask: 'Zeg het opnieuw, zodat het klinkt als een verzoek en niet als een vraag om toestemming.',
        model: 'Ik heb morgen je hulp nodig. Kun jij mijn shift overnemen? Dat vraag ik omdat ik vrij moet zijn.',
        rubric: [
          'Je opent met een mededeling met een dalend einde',
          'Je stelt daarna een korte echte vraag',
          'Je voegt geen twijfelwoordjes toe',
        ],
      },
      sayIt: 'Zeg in een halve minuut drie besluiten voor je team, elk met een dalend einde, en laat na elk besluit een kleine stilte.',
      terms: [
        { term: 'dalend einde', def: 'Je stem zakt op de laatste woorden van een zin.' },
        { term: 'stijgend einde', def: 'Je stem gaat omhoog op de laatste woorden van een zin.' },
      ],
    },
    {
      id: 'speak.voice.melody',
      gist: 'Gebruik je melodie bewust: terug naar je eigen toon als je zenuwachtig bent, lager en trager voor gewicht, meer beweging voor energie.',
      title: 'Melodie bewust inzetten',
      pre: [
        {
          q: 'Je moet het MT toespreken en voelt dat je stem hoger klinkt dan normaal. Wat is het meest zinvol?',
          options: [
            'Rustig uitademen en op je eigen toon beginnen',
            'Je adem inhouden en op een hogere toon beginnen',
            'Harder praten om je toon te compenseren',
            'Sneller praten, dan hoort niemand je toon',
          ],
          answer: 'Rustig uitademen en op je eigen toon beginnen',
          why: 'Spanning tilt je stem op. Terug naar je eigen toon haalt de spanning eruit voordat je begint.',
        },
      ],
      parts: [
        {
          id: 'nerves',
          title: 'Zenuwen tillen je stem op',
          teach: [
            'Spanning spant je schouders, nek en stembanden aan, en je ademt hoger. Daardoor stijgt je toon bij veel mensen, en je klinkt dunner en strakker. Je merkt het niet altijd zelf.\n\nJe kunt terug naar je eigen toon met een korte reset. Adem langzaam uit, laat je schouders zakken, neem even een zacht “mm-hm” op je comfortabele toon uit het niveau Basis, en begin je eerste zin daarop. Het eerste zinnetje zet de toon voor de rest.',
          ],
          why: [
            'Spanning maakt de spieren rond je stembanden strakker. Strakkere stembanden trillen sneller, en sneller trillen is een hogere toon. Een rustige uitademing en een zacht “mm-hm” laten die spanning zakken.',
          ],
          ask: ['r0'],
        },
        {
          id: 'weight',
          title: 'Lager en trager voor gewicht',
          teach: [
            'Er zijn twee soorten melodie. Voor gewicht, zoals een besluit, slecht nieuws of een afspraak, ga je wat lager, trager en met minder beweging. Voor energie, zoals een kick-off of een compliment, beweeg je meer en praat je wat sneller en hoger.\n\nBeide zijn goed. Fout gaat het als de melodie niet bij de boodschap past: een slecht bericht met een opgewekte stem klinkt vals, een kick-off op één lage toon klinkt als een begrafenis.',
          ],
          why: [
            'Lager en trager klinkt zoals mensen klinken als ze kalm of ernstig zijn, sneller en hoger zoals bij opwinding. Een luisteraar leest die toon als het gevoel bij de boodschap, dus de twee moeten kloppen.',
          ],
          ask: ['r1'],
        },
        {
          id: 'dutch',
          title: 'Nederlandse en Engelse melodie',
          teach: [
            'Elke taal heeft eigen melodie. Nederlands bewegt in zinnen met een duidelijke landing. Brits Engels gebruikt gemiddeld een groter toonbereik, en in veel soorten Engels betekent een stijging niet altijd een vraag.\n\nDaardoor kun je in het Engels vlakker klinken dan je bedoelt, en kunnen Engelse collega’s je directe, vlakke toon soms als afstandelijk horen. Luister naar hoe collega’s in jouw team praten, en geef in het Engels iets meer beweging op je kernwoorden.',
          ],
          why: [
            'Je neemt de toongewoonten van je moedertaal onbewust mee in een andere taal. Onderzoek wijst erop dat Nederlands gemiddeld een smaller toonbereik gebruikt dan Brits Engels.',
          ],
          ask: ['r2'],
        },
        {
          id: 'two',
          title: 'Eén boodschap in twee versies',
          teach: [
            'Lees de boodschap twee keer. De eerste keer voor gewicht: lager, trager, weinig beweging, dalende einden. De tweede keer voor energie: meer beweging, een tikje sneller, een levendige toon.\n\nDe app vergelijkt de twee opnames: je ziet of je stem meer bewoog en sneller ging. Luister terug en beoordeel zelf welke versie bij welke boodschap past.',
          ],
          why: [
            'Als de woorden gelijk blijven, kan het verschil alleen in toon, tempo en beweging zitten. Daardoor hoor je wat melodie met dezelfde boodschap doet.',
          ],
          voice: {
            kind: 'read',
            text: 'De nachtshift wordt een week verlengd. | Dat is nodig om de achterstand in te halen. | Vanaf maandag zijn er twee extra mensen. | Wie vragen heeft, mag ze nu stellen.',
            seconds: 50,
            measure: ['pitch', 'pace'],
            check: ['lowerSlower', 'moreMelody'],
            compare: 'previous',
          },
          ask: ['r3', 'c0'],
        },
        {
          id: 'profile',
          title: 'Je melodieprofiel',
          example: {
            kind: 'faded',
            text: 'Na vier weken oefenen kijk je naar je opnames van dezelfde tekst. Je bereik schommelt tussen drie en zes halve tonen, en je vlakste opname is die van de dag voor een lastig overleg. Je ziet ook dat je zinseinden vooral dalen als je pauzeert.',
            ask: 'Welke ene gewoonte kies je om vast te houden, en hoe ga je met de schommeling om?',
            reveal: 'Je kiest één gewoonte, bijvoorbeeld: voor een lastig overleg eerst een zacht “mm-hm” op je eigen toon. Dat getal van drie tot zes hoef je niet gelijk te trekken. Je kijkt wat je opnames steeds laten zien, niet naar één dag. Een vlakke dag voor spanning is herkenbaar, en dus bij te sturen. Je vergelijkt alleen met jezelf, bij voorkeur met dezelfde tekst.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat ervaren sprekers zeggen: “Ik begin nu altijd op mijn eigen toon, en de rest volgt.”',
      recall: [
        {
          q: 'Wat gebeurt er vaak met je stem onder spanning? Wat is de beste reactie?',
          kind: 'best',
          options: [
            'Hij stijgt; adem uit en begin op je eigen toon',
            'Hij zakt; ga hoger praten om de toon goed te maken',
            'Hij blijft gelijk; je toon verandert niet',
            'Hij wordt luider; praat zachter op je toon',
          ],
          answer: 'Hij stijgt; adem uit en begin op je eigen toon',
          close: 'Hij blijft gelijk; je toon verandert niet',
          why: 'Spanning tilt je toon op. Uitademen en op je eigen toon beginnen is de reset.',
        },
        {
          q: 'Koppel de boodschap aan de melodie die erbij past.',
          kind: 'match',
          pairs: [
            ['Een besluit of slecht nieuws', 'Lager, trager, weinig beweging'],
            ['Een kick-off of compliment', 'Meer beweging en een levendige toon'],
            ['Een slecht bericht met een opgewekte stem', 'Klinkt vals'],
            ['Een kick-off op één lage toon', 'Klinkt als een begrafenis'],
          ],
          why: 'Gewicht vraagt rust, energie vraagt beweging. Past de melodie niet bij de boodschap, dan klinkt het vals of levenloos.',
        },
        {
          q: 'Wat kan er misgaan als je Engels spreekt met de melodie van je Nederlands? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Je kunt vlakker klinken dan je bedoelt',
            'Je kernwoorden vallen vanzelf meer op',
            'Je directe toon kan als afstandelijk klinken',
            'Een stijging kan in het Engels iets anders betekenen dan in het Nederlands',
          ],
          answers: [
            'Je kunt vlakker klinken dan je bedoelt',
            'Je directe toon kan als afstandelijk klinken',
            'Een stijging kan in het Engels iets anders betekenen dan in het Nederlands',
          ],
          why: 'Elke taal heeft eigen melodie. Wie de eigen melodie meeneemt, klinkt voor anderen soms anders dan bedoeld.',
        },
        {
          q: 'Je leest de boodschap twee keer. Wat is de beste manier om de tweede versie te doen?',
          kind: 'best',
          options: [
            'Meer beweging in je stem en een tikje sneller',
            'Harder praten dan de eerste keer',
            'Nog trager en lager praten',
            'Dezelfde toon, met een glimlach',
          ],
          answer: 'Meer beweging in je stem en een tikje sneller',
          close: 'Harder praten dan de eerste keer',
          why: 'Energie zit in beweging en tempo, niet in luidheid. Trager en lager is de versie voor gewicht.',
        },
        {
          q: 'Zet in de goede volgorde hoe je je melodieprofiel opbouwt.',
          kind: 'order',
          items: [
            'Neem steeds dezelfde tekst op',
            'Bekijk na een paar weken wat steeds terugkomt',
            'Kies één gewoonte om te houden',
            'Neem daarna dezelfde tekst weer op en vergelijk',
          ],
          why: 'Een profiel zit in wat steeds terugkomt over weken, niet in één dag. Eindig met één gewoonte in plaats van een stapel getallen.',
        },
      ],
      practice: [
        {
          q: 'Welke melodie past bij het nieuws dat de nachtshift een week langer duurt?',
          options: [
            'Lager, trager, met een dalend einde',
            'Hoog en opgewekt',
            'Een vlakke stem zonder beweging',
            'Met een stijgend einde, als een vraag',
          ],
          answer: 'Lager, trager, met een dalend einde',
          why: 'Slecht nieuws vraagt gewicht. Opgewekt klinkt vals en een stijging klinkt als twijfel.',
        },
      ],
      situation: {
        scene: 'Je opent als captain een kick-off voor een nieuwe serie. Je bent zenuwachtig en voelt dat je stem hoog begint.',
        ask: 'Wat doe je in de eerste tien seconden met je stem?',
        model: 'Ik adem langzaam uit, laat mijn schouders zakken en zeg zacht “mm-hm” op mijn eigen toon. Dan begin ik met één rustige, dalende zin. Daarna laat ik mijn stem meer bewegen, want dit is een kick-off met energie.',
        rubric: [
          'Je reset eerst op je eigen toon',
          'Je begint met een rustige zin met een dalend einde',
          'Je kiest de melodie die bij de boodschap past',
        ],
      },
      sayIt: 'Zeg in een minuut dezelfde mededeling twee keer: eerst voor gewicht en dan voor energie, en vertel wat je verschil zelf hoort.',
      terms: [
        { term: 'reset', def: 'Een korte oefening om terug te gaan naar je eigen toon voordat je begint.' },
        { term: 'gewicht', def: 'Een rustige, lagere melodie met weinig beweging, voor een besluit of slecht nieuws.' },
      ],
    },
  ],
};
