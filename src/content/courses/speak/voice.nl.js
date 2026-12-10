// speak.voice (NL): Hoe je het zegt: je stem als instrument. Eerste onderwerp, Tempo en de pauze, 4 niveaus als microlessen.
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
          options: ['Vlak voor je kernpunt', 'Direct na je kernpunt', 'Midden in een woord van je kernpunt', 'Tussen losse woorden van een zin'],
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
          options: ['Na “gisteren hebben we de lijn gestopt”', 'Na “omdat de sensor afweek”', 'Tussen “de” en “lijn”', 'Midden in het woord “sensor”'],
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
          options: [
            'Iets trager praten, in korte denkgroepen',
            'Na een vraag iets langer wachten',
            'Vragen of het te volgen is',
            'Sneller praten, want de verbinding kost tijd',
            'Gezegden en grapjes gebruiken om het levendig te houden',
          ],
          answers: [
            'Iets trager praten, in korte denkgroepen',
            'Na een vraag iets langer wachten',
            'Vragen of het te volgen is',
          ],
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
  ],
};
