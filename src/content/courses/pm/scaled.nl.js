// pm.scaled (Nederlands): Opschalen: SAFe en verder: SAFe-basis, portfolio en Lean budgets, alternatieven en kritiek, en hybride stage-gate plus agile in de maakindustrie.
export default {
  lessons: [
    {
      id: 'pm.scaled.why',
      gist: 'Acht goede Scrum-teams lopen vast op afhankelijkheden; een trein met vaste rollen en een vast ritme laat ze als één geheel leveren.',
      title: 'Van acht teams één trein',
      pre: [
        {
          q: 'Acht Scrum-teams van een netbeheerder bouwen samen een dataplatform en een aanvraagportaal. Elk team plant zijn eigen sprints. Wat gaat dan het eerst mis?',
          options: [
            'De teams worden te klein om het werk goed te kunnen doen',
            'Er komen zoveel overleggen dat niemand nog aan bouwen toekomt',
            'Een team wacht op het werk van een ander, en niemand ziet het',
            'De klant krijgt te vaak een halfklaar resultaat te zien',
          ],
          answer: 'Een team wacht op het werk van een ander, en niemand ziet het',
          why: 'Bij veel teams op één product zijn de afhankelijkheden tussen de teams het grootste risico. Opschalen is vooral: die afhankelijkheden zichtbaar en planbaar maken.',
        },
      ],
      teach: [
        'Maasveld Netbeheer, een regionale netbeheerder voor stroom en gas, bouwt het programma Digitaal Net. Een dataplatform brengt de meetgegevens van de stations bij elkaar, en een portaal laat klanten een aansluiting aanvragen en volgen.\n\nDaar werken acht Scrum-teams aan. Elk team doet het goed, en toch loopt het vast. Het portaalteam kan pas verder als het team Koppelvlakken een koppeling heeft opgeleverd. Dat heet een afhankelijkheid: je kunt niet verder zolang een ander team iets niet af heeft.',
        'Opschalen betekent: afspraken waarmee veel teams als één geheel plannen en opleveren. Een bekende aanpak daarvoor is SAFe, het Scaled Agile Framework.\n\nHet hart daarvan is de Agile Release Train, kortweg de trein: een vaste groep teams, meestal 50 tot 125 mensen, die samen één product bouwt en lang bij elkaar blijft. Het werk komt naar de trein toe. Je zet niet voor elk nieuw idee een nieuw team bij elkaar.',
        'De trein Digitaal Net telt acht teams van acht mensen, elk met een Product Owner en een Scrum Master. De Product Owner bepaalt de volgorde van het werk van zijn eigen team.\n\nVoor de hele trein is er Product Management (Joost en Fatima): zij bepalen welke features de trein bouwt. Een feature is een stuk functionaliteit dat een gebruiker merkt en dat binnen één PI klaar kan zijn, zoals de capaciteitscheck op een adres. Wat een PI is, staat hieronder.',
        'De Release Train Engineer, kortweg RTE (Sanne), is de coach van de trein. Ze begeleidt de bijeenkomsten die alle teams samen hebben en haalt obstakels weg; ze deelt geen taken uit. De System Architect (Pieter) bewaakt dat alles technisch op elkaar past, bijvoorbeeld de koppelvlakken tussen de teams.\n\nDe Business Owners zijn de managers die zakelijk verantwoordelijk zijn voor wat de trein oplevert. Bij Maasveld zijn dat twee directeuren, Marloes van Dijk (Netbeheer) en Kees Hoekstra (Klant en Markt), en Anouk Verbeek, hoofd informatiebeveiliging.',
        'De trein werkt in een vast ritme. Eén ronde heet een Planning Interval, kortweg PI, en duurt meestal 8 tot 12 weken. Bij Digitaal Net duurt een PI tien weken: vijf iteraties van twee weken. Een iteratie is wat een Scrum-team een sprint noemt.\n\nIn de eerste vier iteraties bouwen de teams. Aan het eind van elke iteratie laten alle teams samen in een System Demo één werkend geheel zien. De vijfde is de IP-iteratie: daarin kijkt de trein terug en plant hij de volgende PI.',
      ],
      pictures: [
        {
          id: 'pm.scaled.why.train',
          after: 3,
          alt: 'Boom van de trein Digitaal Net: acht teams met een Product Owner en Scrum Master, plus de Release Train Engineer, Product Management, System Architect en Business Owners.',
        },
        {
          id: 'pm.scaled.why.pi',
          after: 4,
          alt: 'Tijdlijn van één PI van tien weken: vier iteraties van twee weken en daarna de IP-iteratie.',
        },
      ],
      example: {
        kind: 'worked',
        text: 'Digitaal Net heeft 8 teams van 8 mensen en 4 mensen met een treinrol: 8 × 8 + 4 = 68 mensen. Dat valt binnen de 50 tot 125 van één trein.\n\nEen PI van tien weken met iteraties van twee weken geeft 10 / 2 = 5 iteraties: iteratie 1 (weken 1-2), iteratie 2 (weken 3-4), iteratie 3 (weken 5-6), iteratie 4 (weken 7-8) en de IP-iteratie (weken 9-10).\n\nIP staat voor Innovation and Planning. In die laatste ronde kijkt de hele trein terug in Inspect and Adapt, en plannen alle teams samen de volgende PI in PI Planning. Per jaar: 52 / 10 = 5,2, dus ongeveer vijf PI’s.',
      },
      said: 'Wat je hoort in de gang bij Maasveld: “Nu heten we ineens een trein. Ik zit toch gewoon nog bij de afdeling netbeheersystemen?”',
      recall: [
        {
          q: 'Een PI duurt 10 weken en bestaat uit iteraties van 2 weken. De laatste is de IP-iteratie. Hoeveel iteraties blijven er over om te bouwen?',
          number: 4,
          tolerance: 0.5,
          unit: 'iteraties',
          why: '10 / 2 = 5 iteraties in totaal. De laatste is de IP-iteratie, dus 5 − 1 = 4 om te bouwen.',
        },
        {
          q: 'Sanne begeleidt de bijeenkomsten van alle teams van Digitaal Net, haalt obstakels weg en deelt geen taken uit. Welke rol heeft zij in de trein?',
          options: ['Product Management', 'Business Owner', 'System Architect', 'Release Train Engineer'],
          answer: 'Release Train Engineer',
          why: 'De Release Train Engineer is de coach van de trein. Product Management kiest de features, de Business Owners zijn zakelijk verantwoordelijk en de System Architect bewaakt de technische samenhang.',
        },
        {
          q: 'Waar is de IP-iteratie aan het eind van een PI in de eerste plaats voor bedoeld?',
          options: [
            'Uitloop opvangen van werk dat in de PI niet af kwam',
            'Verlof en vakantie voor de teams tegelijk plannen',
            'Een extra testronde voor de software van de hele trein',
            'Terugkijken, verbeteren en de volgende PI plannen',
          ],
          answer: 'Terugkijken, verbeteren en de volgende PI plannen',
          why: 'IP staat voor Innovation and Planning: terugkijken in Inspect and Adapt, verbeteren en samen de volgende PI plannen. Een beetje speling geeft de ronde ook, maar wie hem vast als uitloop inplant, verliest de ruimte om te verbeteren en te plannen.',
        },
        {
          q: 'Hoe groot is een trein volgens SAFe meestal?',
          options: ['Tot 10 mensen', '50 tot 125 mensen', '20 tot 40 mensen', '200 tot 500 mensen'],
          answer: '50 tot 125 mensen',
          why: 'SAFe noemt 50 tot 125 mensen: groot genoeg voor een product met meerdere teams, klein genoeg om elkaar nog te kennen. Tien of minder is de grootte van één Scrum-team.',
        },
      ],
      situation: {
        scene: 'Je doet een Lean-traject bij Maasveld Netbeheer. De ICT-afdeling van ruim zestig mensen gaat werken als trein. Marloes van Dijk, directeur Netbeheer, vraagt je in de gang: “Jij snapt dat agile gedoe. Wat is die trein, en wat merk ik ervan in de bedrijfsvoering?”',
        ask: 'Leg het in twee minuten uit, in haar taal.',
        model: '“De trein is de vaste groep van acht softwareteams die samen Digitaal Net bouwt: het dataplatform voor de stationsdata en het aanvraagportaal. Ze plannen elke tien weken samen, en elke twee weken laten ze samen één werkend geheel zien. Voor jou betekent het: een vast moment waarop je je prioriteiten inbrengt, en elke twee weken iets dat je kunt zien en proberen. Net als takt op een lijn: een vast ritme waar iedereen op kan rekenen.”',
        rubric: [
          'Legt de trein uit als vaste groep teams op één product',
          'Noemt het ritme van tien weken en twee weken in gewone woorden',
          'Vergelijkt het met iets uit de bedrijfsvoering en zegt wat het haar oplevert',
        ],
        pushback: {
          lines: [
            '“Tien weken vooruit plannen? Bij ons verandert de prioriteit van het net elke maand.”',
            '“Dus als er midden in zo’n periode een storingsprobleem komt, moet ik tien weken wachten?”',
          ],
          model: '“Goede vraag. De tien weken zijn het grote plan, en daarin zit ruimte voor onverwacht werk. Bijsturen kan elke twee weken. Iets dringends gaat er gewoon tussen, maar dan zie je ook wat ervoor wijkt. Dat is eerlijker dan nu, waar alles tegelijk dringend is.”',
          rubric: [
            'Erkent haar zorg over wisselende prioriteiten',
            'Legt uit dat er ruimte in het plan zit en dat bijsturen per twee weken kan',
            'Maakt de afweging zichtbaar: iets erbij betekent iets eruit',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden aan een directeur uit wat de trein Digitaal Net is, wie erin zitten en hoe vaak de teams samen plannen.',
      terms: [
        {
          term: 'Afhankelijkheid',
          def: 'Een team kan pas verder als een ander team iets heeft opgeleverd. Bij veel teams op één product het grootste planningsrisico.',
        },
        {
          term: 'Agile Release Train',
          def: 'De trein: een vaste groep teams, meestal 50 tot 125 mensen, die samen één product bouwt en lang bij elkaar blijft.',
        },
        {
          term: 'Product Management',
          def: 'De mensen die voor de hele trein bepalen welke features er gebouwd worden.',
        },
        {
          term: 'Release Train Engineer',
          def: 'RTE: de coach van de trein; begeleidt de gezamenlijke bijeenkomsten en haalt obstakels weg.',
        },
        {
          term: 'Planning Interval',
          def: 'PI: de vaste periode van 8 tot 12 weken waarin de trein plant en oplevert. Tot SAFe 6.0 heette dit Program Increment.',
        },
        {
          term: 'IP-iteratie',
          def: 'Innovation and Planning-iteratie: de laatste iteratie van een PI, voor terugkijken, verbeteren en de volgende PI plannen.',
        },
      ],
    },
    {
      id: 'pm.scaled.piplanning',
      gist: 'In PI Planning plant de hele trein twee dagen samen; een doel waar een team niet zeker van is, wordt uncommitted: gepland, maar niet beloofd.',
      title: 'PI Planning: twee dagen samen plannen',
      pre: [
        {
          q: 'Ruim zestig mensen van acht teams plannen samen de komende tien weken van Digitaal Net. Wat is het belangrijkste dat dit oplevert?',
          options: [
            'Een takenlijst per persoon voor de komende tien weken',
            'Zicht op afhankelijkheden en een haalbaar plan voor de teams',
            'Een getekend contract met de Business Owners over het budget',
            'Een nieuwe indeling van de teams door de Business Owners',
          ],
          answer: 'Zicht op afhankelijkheden en een haalbaar plan voor de teams',
          why: 'Het doel van PI Planning is afstemming: iedereen hoort hetzelfde doel, en afhankelijkheden worden in de zaal opgelost in plaats van in weken mailen.',
        },
      ],
      teach: [
        'PI Planning is het event waarin de hele trein de komende PI plant: meestal twee dagen, liefst in één zaal. Bij Digitaal Net zitten er 68 mensen en de drie Business Owners. Het valt in de IP-iteratie van de vorige PI, dus het kost geen bouwtijd.\n\nHet doel is dat afhankelijkheden in de zaal opgelost worden. Het portaalteam hoort dan direct van het team Koppelvlakken wanneer de koppeling klaar kan zijn, in plaats van weken te mailen.',
        'Dag 1 begint met de zakelijke kant. Marloes vertelt wat het net de komende periode nodig heeft, en Joost en Fatima presenteren de belangrijkste features uit de ART Backlog, de geordende lijst features van de trein. Daarna maken de teams zelf een eerste plan per iteratie.\n\nAan het eind van dag 1 bekijken de managers de conceptplannen: waar is te weinig capaciteit, waar botsen prioriteiten? Op dag 2 passen de teams hun plan aan en presenteren ze het.',
        'Elk team rekent eerst uit wat het aankan. Het neemt zijn gemiddelde aantal punten per iteratie (story points, de relatieve maat voor omvang), vermenigvuldigt dat met het aantal bouw-iteraties en houdt ongeveer 20% vrij voor storingen en onverwacht werk. Dat percentage is een veelgebruikte keuze, geen regel.\n\nDe IP-iteratie telt niet mee: die is voor terugkijken en plannen.',
        'Elk team schrijft PI-objectives: korte doelen in zakelijke taal, zoals “aanvrager ziet bij zijn adres of er capaciteit is”. Past het niet in de capaciteit, of hangt een doel af van een ander team, dan wordt het uncommitted: gepland, maar niet beloofd.\n\nDe Business Owners geven elk objective een zakelijke waarde van 1 tot 10. Zo hoort een team direct wat zwaarder weegt. Een objective met waarde 9 gaat voor een met waarde 3 als het krap wordt.',
        'Afhankelijkheden komen op het ART Planning Board: teams in rijen, iteraties in kolommen, en een rode draad van het werk dat wacht naar het werk waarop het wacht. Risico’s bespreekt de trein met ROAM: Resolved (opgelost), Owned (iemand neemt het op zich), Accepted (we leven ermee) of Mitigated (we verkleinen het).\n\nHet slot is de confidence vote: iedereen steekt één tot vijf vingers op voor hoe zeker hij is van het plan. Gemiddeld drie of hoger is een gangbare ondergrens. Wie één of twee steekt, krijgt het woord.',
      ],
      pictures: [
        {
          id: 'pm.scaled.piplanning.board',
          after: 4,
          alt: 'Het ART Planning Board van drie teams over vier iteraties, met de keten van Koppelvlakken naar het portaalteam gemarkeerd.',
        },
      ],
      example: {
        kind: 'worked',
        text: 'Het team Aansluitportaal haalt gemiddeld 30 punten per iteratie. Capaciteit: 4 bouw-iteraties × 30 = 120 punten. Met 20% vrij: 120 × 0,8 = 96 punten om echt in te plannen.\n\nObjectives: “Capaciteitscheck op adres” (40 punten, waarde 9), “Koppeling met werkbeheer” (30 punten, waarde 7) en “Aanvraagstatus volgen” (30 punten, waarde 6). Samen 100 punten: dat past niet in 96.\n\nHet team belooft de twee met de hoogste waarde: 40 + 30 = 70 punten. “Aanvraagstatus volgen” past met 30 niet meer in de 26 punten die overblijven en wordt uncommitted. De Capaciteitscheck hangt bovendien van een koppeling van Koppelvlakken af: die rode draad staat op het ART Planning Board in de rij Koppelvlakken.\n\nOp dat bord ziet de trein de keten. In iteratie 1 doet Stationsdata Belastingdata inlezen, Koppelvlakken bouwt de Koppeling netmodel en het portaalteam maakt het Scherm capaciteitscheck. In iteratie 2 en iteratie 3 bouwt Koppelvlakken de Capaciteit-API en gaat Stationsdata verder met Belastingdata valideren. Het portaalteam doet in die tijd de Koppeling werkbeheer (iteratie 2) en, als er ruimte is, Aanvraagstatus volgen (iteratie 3, uncommitted). In iteratie 4 komt de Capaciteitscheck op adres, met de rode draad naar de Capaciteit-API. Stationsdata levert dan de Rapportage toezichthouder en Koppelvlakken de Koppeling GIS.',
      },
      said: 'Wat je hoort na de eerste PI Planning: “Twee dagen in een zaal met zeventig man. Maar ik heb in die twee dagen meer geregeld dan in drie maanden mailen.”',
      recall: [
        {
          q: 'Bij de confidence vote steken tien mensen: 3, 4, 3, 2, 4, 3, 5, 3, 4, 3 vingers. Wat is het gemiddelde?',
          number: 3.4,
          tolerance: 0.05,
          unit: 'vingers',
          why: '3 + 4 + 3 + 2 + 4 + 3 + 5 + 3 + 4 + 3 = 34, gedeeld door 10 is 3,4. Dat is boven de ondergrens van drie, maar vraag wel aan degene met de twee waarom.',
        },
        {
          q: 'Team Storingen haalt 24 punten per iteratie, heeft 4 bouw-iteraties en houdt 20% vrij. Hoeveel punten kan het inplannen?',
          number: 76.8,
          tolerance: 0.5,
          unit: 'punten',
          why: '4 × 24 = 96 punten, en 96 × 0,8 = 76,8. Het team plant dus ongeveer 77 punten in, niet 96.',
        },
        {
          q: 'Een team heeft objectives van samen 110 punten bij 96 punten capaciteit. Welk objective zet het als uncommitted?',
          options: [
            'Het grootste objective, omdat dat het meeste werk kost',
            'Het kleinste objective, zodat de rest zeker past',
            'Het objective met de laagste waarde dat niet meer past',
            'Het objective dat het laatst in de PI gepland staat',
          ],
          answer: 'Het objective met de laagste waarde dat niet meer past',
          why: 'De Business Owners geven met hun waarde aan wat zwaarder weegt. Wat past en de meeste waarde heeft, belooft het team; wat daarna niet meer past, wordt uncommitted. Grootte of plek in de PI zegt niets over wat de Business Owners het belangrijkst vinden.',
        },
        {
          q: 'Het team Koppelvlakken kan een koppeling pas in iteratie 3 leveren en de trein besluit daarmee te leven. Welke letter van ROAM past?',
          options: ['R: Resolved', 'O: Owned', 'A: Accepted', 'M: Mitigated'],
          answer: 'A: Accepted',
          why: 'Accepted: de trein neemt het risico bewust op de koop toe. Bij Owned neemt één persoon het op zich, bij Mitigated wordt het risico kleiner gemaakt.',
        },
      ],
      situation: {
        scene: 'Morgen is de eerste PI Planning van Digitaal Net. Kees Hoekstra, directeur Klant en Markt en Business Owner, zegt tegen je: “Ik zit er twee dagen bij. Wat wordt er eigenlijk van mij verwacht?”',
        ask: 'Wat vertel je hem, kort en praktisch?',
        model: '“Drie dingen. Op dag 1 vertel je in tien minuten wat voor klanten de komende periode het belangrijkste is, en waarom. Aan het eind van dag 1 zit je bij de review van de conceptplannen: daar kies je als iets niet past. Op dag 2 geef je elk objective een waarde van 1 tot 10. Zo weten de teams wat ze als eerste laten vallen als het krap wordt. Loop tussendoor langs de teams: daar hoor je de echte problemen.”',
        rubric: [
          'Noemt de zakelijke inbreng op dag 1, de review en het waarderen van objectives',
          'Legt uit waarom zijn waardering ertoe doet: wat valt af als het krap wordt',
          'Moedigt hem aan om langs de teams te lopen',
        ],
        pushback: {
          lines: [
            '“Twee dagen? Ik heb een afdeling te runnen. Ik kom het begin en het eind wel even.”',
            '“Ik geef gewoon alles een 10. Het is allemaal belangrijk voor de klant.”',
          ],
          model: '“Als je alleen het begin en het eind ziet, beslissen anderen op de middag van dag 1 wat er afvalt, zonder jou. De review aan het eind van dag 1 is het belangrijkst. En alles een 10 betekent voor de teams dat niets zwaarder weegt. Dan kiezen zij straks, onder druk. Welke twee dingen moeten er echt komen?”',
          rubric: [
            'Wijst op het moment waar hij echt nodig is: de review',
            'Legt uit wat alles een 10 geven betekent',
            'Dwingt een keuze af met een concrete vraag',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat er in twee dagen PI Planning gebeurt en wat eruit komt.',
      terms: [
        {
          term: 'PI Planning',
          def: 'Event van meestal twee dagen voor de hele trein, waarin alle teams samen de komende PI plannen en afhankelijkheden oplossen.',
        },
        {
          term: 'PI-objectives',
          def: 'Korte doelen in zakelijke taal die een team voor de PI opstelt; de Business Owners geven ze een waarde van 1 tot 10.',
        },
        {
          term: 'Uncommitted',
          def: 'Een objective dat wel is ingepland, maar dat het team niet belooft, bijvoorbeeld omdat het niet in de capaciteit past.',
        },
        {
          term: 'ART Planning Board',
          def: 'Bord met teams in rijen en iteraties in kolommen, waarop de features en hun afhankelijkheden zichtbaar zijn. Vroeger program board.',
        },
        {
          term: 'ROAM',
          def: 'Manier om risico’s te bespreken: Resolved, Owned, Accepted of Mitigated.',
        },
        {
          term: 'Confidence vote',
          def: 'Stemming aan het eind van PI Planning met één tot vijf vingers over hoe haalbaar het plan is.',
        },
      ],
    },
    {
      id: 'pm.scaled.roles',
      gist: 'Product Management beslist over features, de Product Owner over stories; de System Demo en Inspect and Adapt tonen of het werkt.',
      title: 'Tijdens de PI: wie beslist, en hoe weet je of het werkt',
      pre: [
        {
          q: 'Product Management van Digitaal Net wil dat het portaalteam eerst “Aanvraagstatus volgen” doet. De Product Owner van dat team ziet dat de Capaciteitscheck door een afhankelijkheid eerst moet. Wie beslist normaal over de volgorde van die twee features?',
          options: [
            'De Product Owner, want het is de backlog van zijn team',
            'De Release Train Engineer, omdat die de planning bewaakt',
            'Het portaalteam zelf, met een stemming in de Daily Scrum',
            'Product Management, zodra het gevolg zichtbaar is',
          ],
          answer: 'Product Management, zodra het gevolg zichtbaar is',
          why: 'Product Management ordent de features voor de hele trein; de Product Owner ordent de stories van zijn team binnen die features. Met een zichtbare afhankelijkheid kan Product Management een goed besluit nemen.',
        },
      ],
      teach: [
        'Wie beslist wat? Tijdens de PI beslist iedereen over iets anders. Volgorde van features: Product Management, voor de hele trein. Volgorde van stories: de Product Owner, voor zijn eigen team. Hoe er gebouwd wordt: het team. Waarde van een objective: de Business Owners. Obstakels wegnemen: de Release Train Engineer. Zij beslist niet over de inhoud, maar zorgt dat niets de anderen blokkeert.',
        'Wat als ze het oneens zijn? Fatima (Product Management) wil “Aanvraagstatus volgen” eerst, maar Ahmed, de Product Owner van het portaalteam, ziet dat de Capaciteitscheck eerst moet. Maak dan eerst het gevolg zichtbaar: wat wacht waarop, en wat valt af als je de volgorde omdraait?\n\nDaarna beslist Product Management over de volgorde van features, met de Business Owners als het om waarde gaat. Ahmed beslist hoe zijn team de stories daarbinnen ordent.',
        'Sanne, de RTE, maakt geen takenlijst per team. Ze houdt een lijst obstakels bij: de testomgeving van de netbewakers is niet beschikbaar, een team wacht op een besluit van een manager. Ze zoekt de eigenaar, haalt het obstakel weg of legt het bij de juiste manager neer.\n\nIn het wekelijkse overleg van de Scrum Masters, de Coach Sync, ziet ze waar afhankelijkheden schuiven. Zo stuurt ze op doorstroming van het werk, niet op taken.',
        'Of het werkt, zie je elke iteratie in de System Demo: alle teams laten samen één geïntegreerd geheel zien aan de belanghebbenden, ook aan de Business Owners. Geen losse teamdemo’s en geen dia’s: wat niet samenwerkt, zie je hier.\n\nHet is de hartslag van de trein. Aan Marloes hoef je niet uit te leggen dat een koppeling “bijna af” is: ze ziet in iteratie 3 of de Capaciteit-API echt data levert.',
        'Zo loopt het ritme rond: PI Planning, iteraties met System Demo, Inspect and Adapt en weer PI Planning. Inspect and Adapt valt in de IP-iteratie: een demo van de hele PI, een meting en een workshop.\n\nDe meting is de ART predictability measure: behaalde zakelijke waarde gedeeld door geplande waarde. Gepland telt alleen de beloofde objectives; een gehaald uncommitted objective telt wel mee bij behaald, dus de score kan boven 100% komen. SAFe noemt 80 tot 100% gezond. In de workshop pakt de trein één of twee grote problemen aan.',
      ],
      pictures: [
        {
          id: 'pm.scaled.roles.decides',
          after: 1,
          alt: 'Tabel: wie beslist waarover tijdens de PI, van de volgorde van features tot het wegnemen van obstakels.',
        },
        {
          id: 'pm.scaled.roles.cycle',
          after: 4,
          alt: 'Cirkel van het PI-ritme: PI Planning, iteraties met System Demo, Inspect and Adapt en weer PI Planning.',
        },
      ],
      example: {
        kind: 'faded',
        text: 'Aan het eind van een PI bij Digitaal Net hadden de beloofde objectives samen 90 punten waarde van de Business Owners. Behaald is 70 punten. Sanne rekent 70 / 90 = 78%.\n\nDe twee gemiste objectives hingen allebei af van de Capaciteit-API van het team Koppelvlakken, die in de System Demo van iteratie 2 al te langzaam bleek. Kees vraagt in Inspect and Adapt: “Dit is onder de 80%. Moeten de teams volgende PI minder beloven?”',
        ask: 'Wat zeg je, en wat laat je de trein in de workshop doen?',
        reveal: 'Het getal alleen zegt weinig: 78% ligt net onder de 80 tot 100% die als gezond geldt, maar twee mislukte objectives met één oorzaak is een signaal. Minder beloven lost de oorzaak niet op. Gebruik de workshop om de wortel te vinden: waarom bleef de Capaciteit-API na de System Demo van iteratie 2 liggen, en waarom escaleerde niemand? Mogelijke maatregelen: de API eerder plannen, Koppelvlakken meer ruimte geven, of de afhankelijkheid bij PI Planning als risico bespreken. Voorkom dat de trein het getal gaat sturen in plaats van het werk.',
      },
      said: 'Wat je hoort van een teamlid: “We hebben een PO, een PM, een RTE en een architect. Maar als ik iets wil weten, bel ik nog steeds de oude afdelingschef.”',
      recall: [
        {
          kind: 'best',
          q: 'Fatima (Product Management) en Ahmed (Product Owner) willen verschillende dingen met de volgorde van features. Wat is de beste eerste stap van Sanne?',
          options: [
            'Zelf beslissen wat de volgorde wordt, omdat ze de planning bewaakt',
            'Het gevolg van beide volgordes zichtbaar maken voor Product Management',
            'Fatima en Ahmed met Pieter laten uitzoeken of de afhankelijkheid echt is',
            'De Business Owners een stemming laten houden over de volgorde',
          ],
          answer: 'Het gevolg van beide volgordes zichtbaar maken voor Product Management',
          close: 'Fatima en Ahmed met Pieter laten uitzoeken of de afhankelijkheid echt is',
          why: 'De RTE beslist niet over de inhoud, maar zorgt dat Product Management met het gevolg voor ogen kan kiezen. Pieter erbij halen is goed als niemand weet of de afhankelijkheid technisch echt bestaat; is die al duidelijk, dan vertraagt het alleen het besluit.',
        },
        {
          q: 'Een trein scoort drie PI’s achter elkaar precies 100% op de ART predictability measure en haalt nooit een uncommitted objective. Wat vermoed je als RTE het eerst?',
          options: [
            'De trein werkt goed genoeg en heeft weinig te verbeteren',
            'De Business Owners geven te lage waarden aan de objectives',
            'De teams beloven alleen wat zeker lukt en laten ruimte liggen',
            'De System Demo’s zijn te kort om fouten te vinden',
          ],
          answer: 'De teams beloven alleen wat zeker lukt en laten ruimte liggen',
          why: 'Gehaalde uncommitted objectives zouden de score boven 100% tillen; precies 100% zonder ooit iets extra’s wijst erop dat de teams krap beloven. Lage waarden verklaren het niet: de meting is een verhouding, dus de schaal valt weg.',
        },
        {
          q: 'Team Koppelvlakken meldt dat het wacht op toegang tot de testomgeving van de netbewakers, die bij een andere afdeling hoort. Wat doet Sanne als RTE?',
          options: [
            'Het werk van het team herverdelen over de andere teams',
            'Het team vragen om zelf een eigen testomgeving te bouwen',
            'Een nieuwe planning maken voor het team zonder de testomgeving',
            'De eigenaar opzoeken en de toegang regelen of escaleren',
          ],
          answer: 'De eigenaar opzoeken en de toegang regelen of escaleren',
          why: 'Obstakels wegnemen is haar werk: de eigenaar zoeken en regelen of escaleren. Een eigen testomgeving bouwen of het werk herverdelen verplaatst het probleem en kost bouwtijd.',
        },
        {
          q: 'Waarom houdt de trein elke iteratie één gezamenlijke System Demo in plaats van dat elk team zijn eigen deel laat zien?',
          options: [
            'Alleen het geïntegreerde geheel toont of de delen samenwerken',
            'Dat scheelt de belanghebbenden tijd, want ze komen één keer',
            'Dan hoeven de teams zelf geen sprintreview meer te houden',
            'De Business Owners kunnen dan zelf de volgorde van features kiezen',
          ],
          answer: 'Alleen het geïntegreerde geheel toont of de delen samenwerken',
          why: 'Deelresultaten kunnen elk goed zijn terwijl de koppeling ertussen niet werkt. De tijdwinst is een bijkomend voordeel, niet de reden, en de teams houden hun eigen review gewoon.',
        },
      ],
      situation: {
        scene: 'Sanne Willemsen was programmamanager ICT bij Maasveld en is nu RTE van Digitaal Net. Ze vraagt jou: “Ik deed vroeger de planning en de controle. Wat moet ik nu anders doen?”',
        ask: 'Wat zeg je tegen haar?',
        model: '“Vroeger maakte jij het plan en controleerde je het. Nu maken de teams zelf hun plan in PI Planning en zorg jij dat dat goed kan: de events begeleiden, obstakels wegnemen, afhankelijkheden zichtbaar houden. Minder ‘wat doe jij vandaag’, meer ‘wat houdt jullie tegen’. Je kennis van Maasveld is goud waard, alleen gebruik je die nu om de weg vrij te maken.”',
        rubric: [
          'Maakt het verschil helder: niet zelf plannen, maar teams laten plannen',
          'Noemt concrete taken van de RTE',
          'Waardeert haar ervaring en geeft die een nieuwe plek',
        ],
        pushback: {
          lines: [
            '“Dus ik word een soort secretaris die vergaderingen regelt?”',
            '“En als een team zijn plan niet haalt, wie is dan verantwoordelijk? Ik toch?”',
          ],
          model: '“Nee, je wordt degene die ziet waar het vastloopt en dat oplost, vaak met de directie. Dat is zwaarder dan een planning bijhouden. En als een team zijn plan niet haalt, is dat informatie, geen schuld. Jij helpt uitzoeken waarom. Het team blijft eigenaar van zijn eigen plan.”',
          rubric: [
            'Weerlegt het secretarisbeeld met wat de rol echt vraagt',
            'Herdefinieert verantwoordelijkheid: problemen opsporen, niet schuld dragen',
            'Houdt het eigenaarschap van het plan bij het team',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wie tijdens een PI over wat beslist en wat de trein doet om te zien of het werkt.',
      terms: [
        {
          term: 'Volgorde van features',
          def: 'Product Management beslist die voor de hele trein; de Product Owner ordent de stories van zijn team daarbinnen.',
        },
        {
          term: 'Obstakels wegnemen',
          def: 'Het werk van de RTE: de eigenaar van een blokkade zoeken en die oplossen of escaleren, in plaats van taken uitdelen.',
        },
        {
          term: 'System Demo',
          def: 'Elke iteratie: alle teams laten samen één geïntegreerd, werkend geheel zien aan de belanghebbenden.',
        },
        {
          term: 'Inspect and Adapt',
          def: 'Het event aan het eind van de PI: demo van het resultaat, meting en een workshop om grote problemen bij de wortel aan te pakken.',
        },
        {
          term: 'ART predictability measure',
          def: 'Behaalde zakelijke waarde gedeeld door de geplande waarde van de beloofde objectives; gehaalde uncommitted objectives tellen bij behaald mee. 80 tot 100% geldt als gezond.',
        },
      ],
    },
    {
      id: 'pm.scaled.configs',
      gist: 'Een trein volgt de teams die samen iets werkends opleveren, niet het organigram; elke extra SAFe-laag moet een probleem oplossen dat je werkelijk hebt.',
      title: 'Hoeveel SAFe heb je nodig?',
      pre: [
        {
          q: 'Een adviseur stelt voor om bij Maasveld meteen Full SAFe in te voeren: de trein Digitaal Net van 68 mensen, een portfoliolaag en solution trains. Er is één trein en één product. Wat is je eerste reactie?',
          options: [
            'Goed idee, dan is SAFe in één keer compleet ingevoerd',
            'Eerst de portfoliolaag, zodat het geld goed verdeeld wordt',
            'SAFe past niet bij een organisatie met maar één product',
            'Eén trein eerst; een laag erbij als er een probleem is',
          ],
          answer: 'Eén trein eerst; een laag erbij als er een probleem is',
          why: 'Elke laag lost een eigen probleem op. Een laag die geen probleem oplost, is overbewerking in Lean-termen en kost mensen en tijd.',
        },
      ],
      teach: [
        'Eerst de vraag welke teams in één trein horen. De beste vraag: welke teams moeten samen opleveren om een gebruiker iets werkends te geven? Bij Digitaal Net zijn dat het portaalteam, Koppelvlakken en Stationsdata, ook al zitten ze in drie afdelingen.\n\nDe wet van Conway zegt waarom: organisaties bouwen systemen die hun eigen communicatiestructuur nabootsen. Een trein langs de afdelingsgrenzen krijgt dus dezelfde knelpunten als het organigram.',
        'SAFe kent vier configuraties, elk met een eigen probleem. Essential SAFe lost op: teams op één product lopen niet in de pas. Het is de trein met zijn rollen, PI Planning en vaste events.\n\nLarge Solution SAFe lost op: één systeem is te groot voor één trein. Dan komt er een Solution Train: meerdere treinen en leveranciers die samen één systeem bouwen, met een eigen Solution Train Engineer, de RTE van de treinen.',
        'Portfolio SAFe lost op: geld en strategie lopen per project en per jaar. Het voegt de portfoliolaag toe, met financiering per waardestroom. Full SAFe is alle lagen samen, voor een organisatie met een groot systeem én een groot portfolio.\n\nGroter is niet beter. Een laag voegt rollen, overleg en kosten toe. Wie zes treinen in Full SAFe zet voor één product, bouwt vooral organisatie.',
        'Wanneer is een Solution Train nodig? Stel dat Maasveld het netbesturingssysteem vernieuwt: software én stationshardware, gebouwd door drie treinen en twee leveranciers, met één datum waarop alles samen moet werken. Geen enkele trein kan dat alleen. Dat is cyber-fysiek werk, en SAFe heeft er een eigen deel voor, Enterprise Solution Delivery.\n\nDigitaal Net zelf blijft één trein.',
        'Let ook op namen. Hoor je program board, program backlog of Program Increment, dan is de organisatie ingericht op een SAFe van vóór versie 6.0. Dat is geen ramp, maar een vraag waard: wat is er sindsdien geleerd?\n\nDe vragen van een senior zijn steeds dezelfde. Welk probleem lost elke laag op? Wie zit erin en hoe weet je dat? Wat kost de laag, en wat merkt de gebruiker ervan? Kan niemand het zeggen, dan is het organisatie om de organisatie.',
      ],
      pictures: [
        {
          id: 'pm.scaled.configs.ladder',
          after: 2,
          alt: 'Tabel met de vier SAFe-configuraties, wat elke laag toevoegt en welk probleem ze oplost.',
        },
      ],
      example: {
        kind: 'faded',
        text: 'Joost de Haan vertelt dat de ICT-directeur van Maasveld de treinen wil indelen naar afdeling: één trein voor infrastructuur, één voor applicaties, één voor data. Daarbovenop wil hij een portfoliolaag voor alle ICT-projecten, “voor de zekerheid”.\n\nDe huidige klantvragen, zoals een capaciteitscheck, raken alle drie de afdelingen.',
        ask: 'Wat is er mis met dit voorstel, en wat vraag je de ICT-directeur?',
        reveal: 'De treinen volgen het organigram, niet de waarde. Elke klantvraag zou dan langs drie treinen moeten, en de afhankelijkheden blijven bestaan, alleen tussen treinen in plaats van tussen teams. Vraag: welke teams moeten samen opleveren om de aanvrager iets werkends te geven? Zet die in één trein, zoals Digitaal Net. Voor de portfoliolaag: welk probleem heeft Maasveld nu met geld en strategie, dat de trein niet oplost? Zonder antwoord begin je met Essential SAFe en voeg je een laag toe als het probleem er is.',
      },
      said: 'Wat je hoort van een teamleider: “We hebben de hele plaat aan de muur, alle lagen. Maar ik zou niet weten wie er op de portfoliolaag eigenlijk zit.”',
      recall: [
        {
          q: 'De ICT-directeur wil treinen indelen naar afdeling: infrastructuur, applicaties en data. Welke vraag levert een betere indeling op?',
          options: [
            'Welke afdeling heeft de meeste medewerkers en het grootste budget?',
            'Welke teams werken al het langst met dezelfde technologie samen?',
            'Welke teams moeten samen opleveren voor iets werkends?',
            'Welke indeling past het beste op het bestaande organigram?',
          ],
          answer: 'Welke teams moeten samen opleveren voor iets werkends?',
          why: 'Een trein volgt de waardestroom, niet de afdelingen. Een indeling op het organigram, technologie of grootte laat de afhankelijkheden zitten.',
        },
        {
          q: 'Maasveld vernieuwt het netbesturingssysteem met drie treinen en twee leveranciers, en alles moet op één datum samenwerken. Welke laag lost dat op?',
          options: [
            'Essential SAFe met een extra RTE erbij',
            'De portfoliolaag, zodat het budget per waardestroom verdeeld wordt',
            'Eén grote trein van 200 mensen, zodat ze elkaar zien',
            'Een Solution Train met een Solution Train Engineer',
          ],
          answer: 'Een Solution Train met een Solution Train Engineer',
          why: 'Een Solution Train coördineert meerdere treinen en leveranciers die één systeem bouwen. Een trein van 200 mensen ligt boven de 125 waarbij mensen elkaar nog kennen; de portfoliolaag lost een geldprobleem op, geen integratieprobleem.',
        },
        {
          kind: 'best',
          q: 'Een klant toont alle vier lagen op de plaat, maar niemand kan zeggen welk probleem de portfoliolaag oplost. Wat is de beste volgende stap?',
          options: [
            'Per laag samen het probleem benoemen; zonder probleem schrappen',
            'De laag stilleggen totdat het probleem duidelijk is',
            'Een extern adviesbureau het oordeel laten geven',
            'De portfoliolaag behouden en de overige lagen eerst inrichten',
          ],
          answer: 'Per laag samen het probleem benoemen; zonder probleem schrappen',
          close: 'De laag stilleggen totdat het probleem duidelijk is',
          why: 'Samen benoemen maakt het zichtbaar, en pas dan kies je. Stilleggen kan als de laag schade doet, maar zonder het gesprek leren de mensen er niets van.',
        },
        {
          q: 'Een manager noemt steeds “program board” en “program backlog”. Wat zegt dat over de trein, en wat vraag je?',
          options: [
            'De trein is verkeerd ingericht en moet opnieuw beginnen met 6.0',
            'De manager kent het raamwerk niet en moet een training volgen',
            'Ingericht op SAFe van vóór 6.0; vraag wat sindsdien is geleerd',
            'Ze werken met Large Solution SAFe, waar die namen nog gelden',
          ],
          answer: 'Ingericht op SAFe van vóór 6.0; vraag wat sindsdien is geleerd',
          why: 'De namen veranderden in 6.0 (ART Planning Board, ART Backlog, Planning Interval), in alle configuraties. Oude namen zijn geen fout, wel een aanleiding om te vragen wat er is bijgeleerd.',
        },
      ],
      situation: {
        scene: 'Maasveld heeft één trein, Digitaal Net. De ICT-directeur zegt: “Een collega bij een andere netbeheerder werkt met Full SAFe en vier lagen. Wij moeten toch minstens zo ver komen?”',
        ask: 'Wat zeg je tegen hem?',
        model: '“Dat hangt af van het probleem dat je hebt. Bij één trein van 68 mensen op één product is Essential SAFe genoeg. Een Solution Train heb je nodig als meerdere treinen en leveranciers één systeem moeten bouwen, en een portfoliolaag als geld en strategie per project en per jaar vastlopen. Welk van die problemen heb jij nu? Dan voegen we die laag toe, niet eerder.”',
        rubric: [
          'Koppelt elke laag aan het probleem dat die oplost',
          'Zegt dat Essential SAFe bij één trein genoeg is',
          'Stuurt het gesprek naar zijn eigen probleem in plaats van het voorbeeld van de collega',
        ],
        pushback: {
          lines: [
            '“Maar als we later groeien, moeten we alles dan niet meteen goed inrichten?”',
            '“De collega zegt dat zijn directie er blij mee is. Dat is toch bewijs?”',
          ],
          model: '“Een laag die nog niets oplost, kost nu al mensen en tijd, en groei komt in een andere vorm dan je verwacht. Beter klein beginnen en bijsturen. Dat de directie blij is, zegt iets, maar vraag ook wat het oplevert: kortere doorlooptijd, minder wachten? Dat laat het zien.”',
          rubric: [
            'Noemt wat een laag zonder probleem nu al kost',
            'Stelt bijsturen voor in plaats van vooraf inrichten',
            'Vraagt naar bewijs in resultaat, niet in tevredenheid',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit waarom je bij één trein met Essential SAFe begint en wanneer je een Solution Train of een portfoliolaag toevoegt.',
      terms: [
        {
          term: 'Essential SAFe',
          def: 'De trein met zijn rollen, PI Planning en vaste events; het eenvoudigste startpunt.',
        },
        {
          term: 'Solution Train',
          def: 'Meerdere treinen en leveranciers die samen één groot systeem bouwen, met een Solution Train Engineer.',
        },
        {
          term: 'Portfolio SAFe',
          def: 'De portfoliolaag met financiering per waardestroom, boven de treinen.',
        },
        {
          term: 'Full SAFe',
          def: 'Alle lagen samen: trein, Solution Train en portfolio. Past als het systeem en het portfolio allebei groot zijn.',
        },
      ],
    },
    {
      id: 'pm.scaled.backlog',
      gist: 'Werk daalt van epic via feature naar story, elk met een eigen eigenaar; de trein heeft een vast budget, een project niet.',
      title: 'Van groot idee tot klein werk',
      pre: [
        {
          q: 'Op een lijst voor het aanvraagportaal staat: “Als aanvrager zie ik bij mijn adres of er stroomcapaciteit is, zodat ik weet of ik een warmtepomp kan bestellen.” Wat is dit?',
          options: [
            'Een epic: een groot initiatief over meerdere PI’s',
            'Een story: klein genoeg voor één team in één iteratie',
            'Een PI-objective: een doel dat de Business Owners waarderen',
            'Een feature: functionaliteit die in één PI af kan zijn',
          ],
          answer: 'Een story: klein genoeg voor één team in één iteratie',
          why: 'Een zin in de vorm “Als … wil ik … zodat …” is een user story: één team maakt hem in één iteratie af. De feature erboven is de Capaciteitscheck op adres, die meerdere stories bundelt; een epic bundelt weer meerdere features.',
        },
      ],
      teach: [
        'Het werk komt in stappen bij de trein, van groot naar klein. Zo ziet de ladder eruit bij Digitaal Net.\n\nEpic (Epic Owner): Aansluiten in weken, niet in maanden. Een epic is een groot initiatief, vaak groter dan één PI.\nFeature (Product Management): Capaciteitscheck op adres. Een feature is een stuk functionaliteit dat een gebruiker merkt en dat in één PI klaar kan zijn.\nStory (Product Owner): Aanvrager ziet capaciteit bij zijn adres. Een story is klein genoeg voor één team in één iteratie.',
        'Elke stap heeft een eigenaar. De Epic Owner trekt het grote initiatief van idee tot resultaat. Product Management (Fatima) knipt de epic in features en ordent ze in de ART Backlog, de geordende lijst van features voor de hele trein. De Product Owner van een team (Ahmed) knipt een feature in stories en ordent de teambacklog.\n\nWie over de epics beslist, is de portfolioleiding: de mensen die bepalen waar het geld van het portfolio heen gaat. Het portfolio zijn alle ontwikkelinvesteringen van Maasveld samen.',
        'Hoe het geld loopt, bepaalt hoe snel een idee begint. Bij projectfinanciering schrijft elk idee een eigen businesscase, krijgt het in de jaarronde budget, wordt er een projectteam samengesteld en wordt dat na afloop weer opgeheven.\n\nBij een trein is de waardestroom gefinancierd: de reeks stappen die waarde bij een klant brengt, hier van aanvraag tot aansluiting. De trein heeft een vast budget en vaste teams. Het werk komt naar de trein, via de ART Backlog.',
        'Het verschil zie je in de wachttijd. Een rekenvoorbeeld met bedachte maanden: het idee komt binnen in maand 0. Bij de trein staat het in de ART Backlog en begint het werk bij de volgende PI Planning, in maand 2. Bij projectfinanciering volgt eerst de jaarronde in maand 10, en pas als het team is samengesteld begint het werk, in maand 13.\n\nIn Lean-termen is die tijd wachten: er wordt niets aan het idee gedaan, het wacht op een beslismoment.',
        'Wat betekent dit voor jou als Lean-consultant? Je kijkt naar de waardestroom van idee tot gebruik en zoekt de wachttijd. Vaak zit die niet bij de teams, maar in het beslissen en financieren.\n\nEen scherpe vraag aan een directie: “Hoe lang duurt het van een goed idee tot er mensen aan werken, en waar zit die tijd?” Het antwoord is vaak in maanden, en dat verbaast ze zelf ook.',
      ],
      pictures: [
        {
          id: 'pm.scaled.backlog.ladder',
          after: 0,
          alt: 'Boom van epic naar features naar stories bij Digitaal Net, met de eigenaar van elke stap.',
        },
        {
          id: 'pm.scaled.backlog.routes',
          after: 3,
          alt: 'Tijdlijn van twee wegen van idee naar werk: met de trein na ongeveer twee maanden, met een project na dertien maanden.',
        },
      ],
      example: {
        kind: 'worked',
        text: 'Joost wil de epic “Aansluiten in weken, niet in maanden” in features knippen. Hij maakt er drie van: Capaciteitscheck op adres, Aanvraagstatus volgen en Koppeling met werkbeheer. Elke feature past in één PI.\n\nAhmed knipt de Capaciteitscheck in stories. Twee ervan: Aanvrager ziet capaciteit bij zijn adres en Aanvrager krijgt een melding bij congestie. Een story is klaar binnen één iteratie.\n\nWachttijd: het idee komt binnen in maand 0. Via de trein start het werk bij de volgende PI Planning, in maand 2. Via een project is dat maand 13: 13 − 2 = 11 maanden minder wachten.',
      },
      said: 'Wat je hoort van een afdelingshoofd: “Ik heb een goed idee, maar ik kan pas in het najaar budget aanvragen. Dus wacht ik maar.”',
      recall: [
        {
          q: 'Wie ordent bij Digitaal Net de ART Backlog, de lijst met features voor de hele trein?',
          options: ['De Epic Owner', 'De Product Owners samen', 'Product Management', 'De Business Owners'],
          answer: 'Product Management',
          why: 'Product Management beheert en ordent de ART Backlog. De Product Owners ordenen de stories in de backlog van hun eigen team.',
        },
        {
          q: 'Welke van deze vier is bij Digitaal Net een feature?',
          options: [
            'Aansluiten in weken, niet in maanden',
            'De koppeling met het netmodel testen',
            'Aanvrager ziet capaciteit bij zijn adres',
            'Capaciteitscheck op adres',
          ],
          answer: 'Capaciteitscheck op adres',
          why: 'Een feature is een stuk functionaliteit dat een gebruiker merkt en dat in één PI klaar kan zijn. “Aansluiten in weken” is een epic, “Aanvrager ziet capaciteit” een story en het testen van een koppeling een taak.',
        },
        {
          q: 'Wat verandert er aan de wachttijd van een idee als het naar een trein met vast budget gaat in plaats van naar een eigen project?',
          options: [
            'Jaarronde en nieuw team vallen weg; het wacht op de volgende PI Planning',
            'Het idee wordt sneller goedgekeurd, maar het team moet nog worden samengesteld',
            'Het idee hoeft niet meer beoordeeld te worden, want de trein neemt ideeën toch aan',
            'Het idee wacht even lang, want het budget heet nu gewoon anders',
          ],
          answer: 'Jaarronde en nieuw team vallen weg; het wacht op de volgende PI Planning',
          why: 'De trein heeft vaste teams en een vast budget, dus het wachten op de jaarronde en op een nieuw team vervalt. De keuze welk werk eerst komt, blijft: Product Management ordent de ART Backlog.',
        },
        {
          q: 'Een idee komt in maand 0 binnen. Bij projectfinanciering begint het werk in maand 13, via de trein in maand 2. Hoeveel maanden scheelt dat?',
          number: 11,
          tolerance: 0.5,
          unit: 'maanden',
          why: '13 − 2 = 11 maanden. Die tijd is wachten op de jaarronde en op een nieuw team, en geen werk aan het idee.',
        },
      ],
      situation: {
        scene: 'Bij Maasveld zegt Ruud Janssen, financieel directeur: “We hebben altijd in jaarrondes gewerkt. Waarom zou ik geld aan een trein geven in plaats van per idee te beslissen?”',
        ask: 'Wat zeg je tegen hem, kort?',
        model: '“Per idee beslissen kost tijd: een idee dat in januari binnenkomt, begint bij ons pas na de jaarronde en na het samenstellen van een team, zo’n dertien maanden later. Een trein heeft vaste teams en een vast budget. Jij houdt de keuze wát er eerst komt, via Product Management en de ART Backlog, en de wachttijd tussen idee en werk gaat naar enkele maanden.”',
        rubric: [
          'Noemt de wachttijd van de jaarronde in maanden',
          'Legt uit dat een vast team en vast budget de wachttijd weghalen',
          'Laat zien dat hij de keuze houdt over wat eerst komt',
        ],
        pushback: {
          lines: [
            '“Dus ik geef een blanco cheque aan een trein? Hoe weet ik dat het geld goed besteed wordt?”',
            '“En als een idee niet in de trein past?”',
          ],
          model: '“Het geld gaat naar een waardestroom met zichtbaar werk: elke twee weken een demo en elke tien weken een plan. Dat zie je beter dan bij een project dat pas aan het eind iets laat zien. Is een idee te groot voor de trein, dan beoordeelt de portfolioleiding het apart als groot initiatief, met een korte businesscase.”',
          rubric: [
            'Laat zien hoe hij het werk blijft volgen: demo en plan',
            'Vergelijkt met een project dat pas aan het eind iets toont',
            'Geeft een route voor ideeën die niet passen',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe een groot idee bij de trein terechtkomt: epic, feature, story, en wie wat ordent.',
      terms: [
        {
          term: 'Epic',
          def: 'Een groot initiatief, vaak groter dan één PI; de Epic Owner trekt het van idee tot resultaat.',
        },
        {
          term: 'Feature',
          def: 'Een stuk functionaliteit dat een gebruiker merkt en dat binnen één PI klaar kan zijn; Product Management ordent ze.',
        },
        {
          term: 'Story',
          def: 'Een klein stuk werk dat één team in één iteratie afmaakt; de Product Owner ordent ze.',
        },
        {
          term: 'ART Backlog',
          def: 'De geordende lijst met features voor de hele trein. Vroeger program backlog.',
        },
        {
          term: 'Waardestroom',
          def: 'De reeks stappen die waarde bij een klant brengt, hier van aanvraag tot aansluiting; de trein is gefinancierd, niet het project.',
        },
        {
          term: 'Portfolio',
          def: 'Alle ontwikkelinvesteringen van een organisatie samen; de portfolioleiding beslist over de epics en het geld.',
        },
      ],
    },
    {
      id: 'pm.scaled.wsjf',
      gist: 'WSJF rangschikt werk op kosten van uitstel gedeeld door grootte, zodat klein werk met dezelfde kosten van uitstel voorgaat; uitgegeven geld telt niet mee.',
      title: 'Wat eerst? Kosten van uitstel en WSJF',
      pre: [
        {
          q: 'Twee features leveren elk 10.000 euro per week op zodra ze af zijn. De ene kost 2 weken werk, de andere 8 weken. Welke bouw je eerst als je de gemiste opbrengst zo klein mogelijk wilt houden?',
          options: [
            'Die van 8 weken, want die is groter',
            'Die van 2 weken, want die levert eerder op',
            'Beide tegelijk, zodat niemand lang wacht',
            'Het maakt niet uit, de opbrengst is gelijk',
          ],
          answer: 'Die van 2 weken, want die levert eerder op',
          why: 'Eerst de korte: die levert na 2 weken al op en de lange is maar 2 weken later af. Andersom wacht de korte 8 weken: 20.000 euro gemist tegenover 80.000. Dat is het idee van Shortest Job First.',
        },
      ],
      teach: [
        'De kosten van uitstel (Cost of Delay) zijn wat het kost om iets later te hebben, per week. Bij Maasveld belt een aanvrager gemiddeld één keer extra als hij zijn aanvraagstatus niet kan zien. Bij 600 aanvragers per week en ongeveer 5 euro per telefoontje kost elke week zonder “Aanvraagstatus volgen” 600 × 5 = 3.000 euro.\n\nOok zonder exact bedrag vraag je: wat kost het als dit drie maanden later komt, en wie merkt dat?',
        'WSJF, Weighted Shortest Job First, zet de kosten van uitstel af tegen de duur van het werk: kosten van uitstel gedeeld door grootte. Bij gelijke kosten van uitstel gaat het kleinste werk voor. Bij gelijke grootte gaat het werk met de hoogste kosten van uitstel voor.\n\nZo kom je op een rangorde van de features in de ART Backlog. Product Management gebruikt die om de volgorde te onderbouwen.',
        'Een bedrag per week heb je vaak niet. SAFe schat de kosten van uitstel daarom relatief, als de som van drie scores. Waarde: wat het een gebruiker en het bedrijf oplevert. Tijdkritiek: verliest het waarde als je wacht, of is er een vaste datum? Risico of kans: haalt het een risico weg, of maakt het later werk mogelijk?\n\nDe noemer is de grootte van het werk, ook als score.',
        'De scores komen uit een reeks: 1, 2, 3, 5, 8, 13, 20. Je scoort één kolom tegelijk, samen met Product Management, de Business Owners en de architect, en het kleinste item in elke kolom krijgt een 1. Vergelijk dus eerst: welke feature is de kleinste, welke het minst kritiek?\n\nDaarna tel je op en deel je. Zo heeft niemand een eigen schaal en vergelijk je alleen met elkaar.',
        'Uitgegeven geld telt niet mee. Bij Stationsdata is al 400.000 euro uitgegeven aan een platformuitbreiding. Dat zijn verzonken kosten: het komt niet terug, wat je ook kiest. Het mag het besluit niet sturen. Alleen de vraag wat het werk nu per week oplevert, telt.\n\nGebruik WSJF als gespreksmiddel, niet als orakel: het zet “wat kost wachten?” op tafel.',
      ],
      pictures: [
        {
          id: 'pm.scaled.wsjf.scores',
          after: 'example',
          alt: 'Tabel met vier features, hun kosten van uitstel, grootte en WSJF, gerangschikt van hoog naar laag.',
        },
      ],
      example: {
        kind: 'worked',
        text: 'Joost scoort vier features, met scores uit 1, 2, 3, 5, 8, 13, 20. De kosten van uitstel zijn waarde + tijdkritiek + risico of kans.\n\nRapportage toezichthouder, verplicht vanaf een vaste datum: waarde 3, tijdkritiek 13, risico of kans 5. Kosten van uitstel 21, grootte 1. WSJF = 21 / 1 = 21.\n\nAanvraagstatus volgen: waarde 8, tijdkritiek 2, risico of kans 1. Kosten van uitstel 11, grootte 2. WSJF = 11 / 2 = 5,5.\n\nCapaciteitscheck op adres: waarde 13, tijdkritiek 3, risico of kans 2. Kosten van uitstel 18, grootte 8. WSJF = 18 / 8 = 2,3.\n\nStationsdata in het platform: waarde 1, tijdkritiek 1, risico of kans 13. Kosten van uitstel 15, grootte 13. WSJF = 15 / 13 = 1,2.\n\nVolgorde: Rapportage toezichthouder, Aanvraagstatus volgen, Capaciteitscheck op adres, Stationsdata in het platform. De feature met de meeste waarde staat derde, omdat hij groot is.',
      },
      said: 'Wat je hoort van een Business Owner: “Mijn feature levert het meeste op, dus die moet toch als eerste?”',
      recall: [
        {
          q: 'Een feature heeft waarde 5, tijdkritiek 8 en risico of kans 3, en grootte 4. Wat is de WSJF?',
          number: 4,
          tolerance: 0.05,
          unit: '',
          why: 'Kosten van uitstel: 5 + 8 + 3 = 16. WSJF = 16 / 4 = 4.',
        },
        {
          q: 'Feature A heeft kosten van uitstel 20 en grootte 5. Feature B heeft kosten van uitstel 18 en grootte 3. Welke gaat volgens WSJF voor?',
          options: [
            'A, want de kosten van uitstel zijn hoger',
            'B, want 18 / 3 = 6 is hoger dan 20 / 5 = 4',
            'A, want grootte 5 betekent meer werk en dus meer waarde',
            'Ze gaan gelijk op, want het verschil is klein',
          ],
          answer: 'B, want 18 / 3 = 6 is hoger dan 20 / 5 = 4',
          why: 'WSJF deelt de kosten van uitstel door de grootte: 18 / 3 = 6 tegen 20 / 5 = 4. Alleen naar de kosten van uitstel kijken geeft A, maar B levert per week werk meer op.',
        },
        {
          q: 'Stationsdata heeft al 400.000 euro besteed aan een uitbreiding van het platform. Die feature heeft WSJF 1,2, een andere feature heeft 3,0. Wat doe je met het uitgegeven bedrag?',
          options: [
            'Het telt mee, zodat de investering niet verloren is',
            'Het weegt mee als extra waarde, want het is al betaald',
            'Het geeft de uitbreiding extra tijdkritiek in de score',
            'Het telt niet mee; je kiest de feature met de hogere WSJF',
          ],
          answer: 'Het telt niet mee; je kiest de feature met de hogere WSJF',
          why: 'Verzonken kosten komen niet terug, wat je ook kiest. Alleen wat het werk nu per week oplevert, telt. De neiging om uitgegeven geld te redden is een bekende denkfout.',
        },
        {
          q: 'Welke feature krijgt de hoogste score voor tijdkritiek?',
          options: [
            'Die met een verplichte rapportage over twaalf weken',
            'Die met de meeste waarde voor de aanvrager',
            'Die met de meeste ontwikkelcapaciteit nodig',
            'Die die het grootste risico in het net wegneemt',
          ],
          answer: 'Die met een verplichte rapportage over twaalf weken',
          why: 'Tijdkritiek gaat over wachten: verliest het waarde of is er een vaste datum? Waarde, grootte en risico zijn de andere kolommen van de score.',
        },
      ],
      situation: {
        scene: 'Bij een PI Planning zegt Kees Hoekstra, Business Owner: “Mijn feature, de Capaciteitscheck op adres, levert het meeste op voor klanten. Die moet toch als eerste?” Joost heeft net de WSJF gerekend: de Capaciteitscheck staat derde.',
        ask: 'Wat zeg je tegen Kees, in twee zinnen?',
        model: '“De Capaciteitscheck heeft de meeste waarde, maar hij is ook acht keer zo groot als de kleinste feature. Eerst de twee kleinere features met een datum of snel resultaat, dan komt jouw feature met de meeste waarde. Wil je dat anders, dan zetten we samen de scores op tafel: welke waarde of tijdkritiek zie ik over het hoofd?”',
        rubric: [
          'Legt uit dat grootte meetelt, niet alleen waarde',
          'Geeft hem een open route: de scores samen bekijken',
          'Blijft bij de cijfers en maakt er geen kwestie van macht van',
        ],
        pushback: {
          lines: [
            '“Cijfers? Die verzin je zelf. Ik weet beter wat de klant nodig heeft.”',
            '“Mijn feature heeft een vaste datum. Geef hem dus een 20 voor tijdkritiek.”',
          ],
          model: '“De scores zijn schattingen, daarom doen we ze samen en één kolom tegelijk. Jij kent de klant: laat zien welke waarde ik mis. Een vaste datum telt, maar de datum moet echt zijn: staat hij in een besluit of afspraak? Dan krijgt hij een hoge score in die kolom.”',
          rubric: [
            'Erkent dat scores schattingen zijn en daarom samen gedaan worden',
            'Vraagt om bewijs voor de datum',
            'Houdt zijn kennis van de klant erbij',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat de kosten van uitstel zijn en hoe WSJF daarmee een volgorde van features maakt.',
      terms: [
        {
          term: 'Kosten van uitstel',
          def: 'Cost of Delay: wat het kost om iets later te hebben, per tijdseenheid. In SAFe geschat als waarde + tijdkritiek + risico of kans.',
        },
        {
          term: 'WSJF',
          def: 'Weighted Shortest Job First: kosten van uitstel gedeeld door grootte; de hoogste score gaat eerst.',
        },
        {
          term: 'Tijdkritiek',
          def: 'Verliest een feature waarde als je wacht, of is er een vaste datum? Eén van de drie scores van de kosten van uitstel.',
        },
        {
          term: 'Verzonken kosten',
          def: 'Geld dat al is uitgegeven en niet terugkomt; het telt niet mee bij de vraag wat nu het meeste oplevert.',
        },
      ],
    },
    {
      id: 'pm.scaled.epics',
      gist: 'Een epic toets je klein met een MVP en een meetbare hypothese; het resultaat bepaalt of je doorgaat, bijstuurt of stopt.',
      title: 'Een groot idee klein toetsen',
      pre: [
        {
          q: 'Maasveld wil een capaciteitscheck uitrollen over het hele net, geschatte kosten 1,2 miljoen euro. Niemand weet of aanvragers hem gebruiken. Wat is de verstandigste eerste stap?',
          options: [
            'Het geheel in één keer bouwen, dan krijg je de beste prijs',
            'Wachten tot de capaciteitscheck goedkoper en bewezen is',
            'Eerst één netgebied, met een meting die beslist',
            'Een haalbaarheidsstudie van een jaar voor het hele portfolio',
          ],
          answer: 'Eerst één netgebied, met een meting die beslist',
          why: 'Dat is een minimum viable product: de kleinste versie waarmee je leert of het idee klopt, voordat je het hele bedrag uitgeeft.',
        },
      ],
      teach: [
        'Een epic is een groot initiatief, groter dan een feature. Er zijn twee soorten. Een business epic levert direct waarde aan de klant, zoals “Aansluiten in weken, niet in maanden”. Een enabler epic legt de technische basis waarop latere features kunnen landen, zoals “Eén datalaag voor het net”, het platform voor de stationsdata.\n\nSAFe noemt die basis de architectural runway. Zonder die datalaag blijft de capaciteitscheck gissen.',
        'Elke epic krijgt een Lean business case: kort, vaak één A4. Het probleem, de hypothese, wat het kost en hoe je meet of het werkt. Een eenvoudige vorm voor de hypothese: “Wij geloven dat [dit initiatief] leidt tot [dit resultaat]. We weten dat het klopt als we [deze meting] zien.”\n\nBij Maasveld: “Wij geloven dat een automatische capaciteitscheck 60% van de aanvragen van kleinverbruikers in netgebied Zuid zonder handmatige controle afhandelt. We weten dat het klopt als we dat na drie maanden zien.”',
        'Het MVP, minimum viable product, is de kleinste versie waarmee je de hypothese toetst. Hier: de capaciteitscheck voor één netgebied, drie maanden. Het idee komt uit Lean Startup (Eric Ries, 2011).\n\nNa het MVP besluit de portfolioleiding op het getal: persevere of pivot, of stoppen. Persevere: doorgaan, de meting steunt de hypothese. Pivot: bijsturen, bijvoorbeeld een andere aanpak of een ander meetpunt. Of stoppen. Anders dan bij een klassiek project is stoppen na een eerlijke meting geen falen, maar geld dat niet verder wordt uitgegeven.',
        'Epics lopen door een Portfolio Kanban: Funnel (ideeën), Reviewing (eerste blik), Analyzing (uitzoeken en business case), Ready (goedgekeurd, wacht op ruimte; vroeger Portfolio Backlog), Implementing en Done. Implementing bestaat uit twee stappen: MVP en Persevere. Op Reviewing, Analyzing en Ready staat een WIP-limiet, zodat het portfolio niet meer analyseert dan het kan uitvoeren.\n\nEen epic die langs de limiet wil, moet wachten tot er ruimte komt. Dat dwingt tot kiezen. Een epic die zijn MVP niet doorstaat, gaat ook naar Done.',
        'Epics rangschik je ook met WSJF, maar let op wat het getal zegt. De scores zijn rangordes: of een 8 echt vier keer zoveel is als een 2, weet niemand, en toch tel je ze op en deel je ze. Een verschil van 0,5 tussen twee epics is dan geen verschil.\n\nAlternatief: kosten van uitstel in euro’s per week, gedeeld door de duur. Zo houd je een sessie zinvol: gebruik het getal om het gesprek te openen, niet om het te sluiten.',
      ],
      pictures: [
        {
          id: 'pm.scaled.epics.kanban',
          after: 3,
          alt: 'Stroom van de Portfolio Kanban van Funnel via Reviewing, Analyzing en Ready naar Implementing met MVP en Persevere, en Done.',
        },
      ],
      example: {
        kind: 'faded',
        text: 'Het MVP van de capaciteitscheck draaide drie maanden in netgebied Zuid. De hypothese was 60% van de aanvragen van kleinverbruikers zonder handmatige controle. Gemeten: 45%.\n\nDe aanvragen die nog door een planner moesten, lagen bijna allemaal in gebieden met netcongestie, waar het antwoord geen “ja” of “nee” is maar “wachtrij”. Wouter, de Epic Owner, vraagt de portfolioleiding: “Uitrollen naar alle gebieden voor 1,2 miljoen, of stoppen?”',
        ask: 'Wat adviseer je de portfolioleiding?',
        reveal: 'Noch uitrollen noch stoppen: pivot. 45% tegenover 60% steunt de hypothese niet, maar de oorzaak is bekend en klein: de check kan de congestiegevallen niet beantwoorden. Laat het MVP in netgebied Zuid nog drie maanden draaien met een antwoord voor de wachtrij, en meet opnieuw tegen dezelfde 60%. Dat kost een fractie van 1,2 miljoen. Haalt de meting het nog niet, dan stop je met een duidelijke reden. Rol pas uit als het getal klopt.',
      },
      said: 'Wat je hoort in een portfolio-overleg: “Het heet nu een epic, maar het is nog steeds ons oude project met een nieuw label.”',
      recall: [
        {
          kind: 'best',
          q: 'De Epic Owner meldt dat het MVP 45% haalde tegenover 60% in de hypothese, door één bekende oorzaak. Wat is het beste advies aan de portfolioleiding?',
          options: [
            'Stoppen, want de hypothese is niet gehaald',
            'Doorgaan met uitrollen, want 45% is bijna genoeg',
            'Bijsturen: de oorzaak oplossen en opnieuw meten tegen 60%',
            'De hypothese verlagen naar 45%, zodat het MVP alsnog slaagt',
          ],
          answer: 'Bijsturen: de oorzaak oplossen en opnieuw meten tegen 60%',
          close: 'Stoppen, want de hypothese is niet gehaald',
          why: 'Bij een bekende, kleine oorzaak is bijsturen goedkoper dan stoppen. Stoppen zou juist zijn als de oorzaak niet te herstellen was. De hypothese achteraf verlagen is bijsturen van het getal in plaats van het werk.',
        },
        {
          q: 'Er staan negen epics in Analyzing, terwijl het portfolio er per jaar maar drie kan uitvoeren. Welke maatregel helpt het best?',
          options: [
            'Meer analisten aannemen zodat de negen sneller klaar zijn',
            'De epics in Funnel laten staan tot de jaarronde',
            'Een tweede Portfolio Kanban inrichten voor de kleine epics',
            'Een WIP-limiet op Analyzing; nieuw pas als er ruimte is',
          ],
          answer: 'Een WIP-limiet op Analyzing; nieuw pas als er ruimte is',
          why: 'De limiet voorkomt dat het portfolio meer analyseert dan het kan uitvoeren. Meer analisten verplaatst het probleem, en wachten tot een jaarronde brengt de oude wachttijd terug.',
        },
        {
          q: 'De capaciteitscheck gebruikt data uit de stations, maar die data komt onbetrouwbaar binnen. Welke epic moet dan eerst door de Portfolio Kanban?',
          options: [
            'De business epic “Aansluiten in weken”, om de klant snel iets te laten zien',
            'De enabler epic “Eén datalaag voor het net”, die de basis legt',
            'De business epic, met de datalaag als feature daarbinnen',
            'Beide tegelijk, zodat de teams niet op elkaar wachten',
          ],
          answer: 'De enabler epic “Eén datalaag voor het net”, die de basis legt',
          why: 'Zonder betrouwbare data blijft de capaciteitscheck gissen. De enabler legt de technische basis waarop de business epic kan landen. Parallel starten brengt het wachten juist terug.',
        },
        {
          q: 'Na een WSJF-sessie scoort epic X 5,5 en epic Y 5,0. Een Business Owner wil X meteen kiezen. Wat is het verstandigst?',
          options: [
            'Het als gelijkspel zien en in euro’s per week doorrekenen',
            'X kiezen, want een hogere score is een hogere prioriteit',
            'De Business Owner laten kiezen, want het is zijn epic',
            'De scores opnieuw invullen tot het verschil groter wordt',
          ],
          answer: 'Het als gelijkspel zien en in euro’s per week doorrekenen',
          why: 'De scores zijn rangordes, geen echte getallen: 0,5 verschil is ruis. Kosten van uitstel in euro’s per week maken de keuze echt vergelijkbaar. De Business Owner laten kiezen haalt de onderbouwing weg die de sessie juist moest geven.',
        },
      ],
      situation: {
        scene: 'Wouter Smit, Epic Owner bij Maasveld, laat een business case voor een nieuwe epic van 40 pagina’s zien. Het MVP is “fase 1 van 3”, met vaste fase 2 en 3. Hij vraagt: “Wat vind je ervan?”',
        ask: 'Wat zeg je tegen Wouter?',
        model: '“Dit is een project met een nieuw label. Een MVP is geen eerste fase: het is de kleinste versie waarmee je een hypothese toetst. Schrijf één A4: wat geloven we, welke meting beslist, na hoeveel maanden? Fase 2 en 3 bestaan pas als het getal klopt. Welk getal beslist hier?”',
        rubric: [
          'Maakt het verschil tussen MVP en eerste fase duidelijk',
          'Vraagt om één meetbaar getal en een tijdstip',
          'Laat fase 2 en 3 afhangen van het resultaat',
        ],
        pushback: {
          lines: [
            '“Zonder vast plan voor fase 2 en 3 geeft de directie geen budget.”',
            '“Als we na een MVP stoppen, is het geld weggegooid.”',
          ],
          model: '“Het budget voor het MVP is klein en de directie weet daarna meer dan nu. Een plan voor fase 2 en 3 is dan een schatting van vandaag. Stoppen na een meting is geen weggegooid geld: het voorkomt dat je de rest uitgeeft aan iets dat niet werkt.”',
          rubric: [
            'Maakt het MVP-budget klein en de keuze later beter onderbouwd',
            'Noemt het plan voor fase 2 en 3 een schatting',
            'Herdefinieert stoppen als geld dat niet verder wordt uitgegeven',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je een groot idee als epic klein toetst en op welk moment je besluit door te gaan, bij te sturen of te stoppen.',
      terms: [
        {
          term: 'Enabler epic',
          def: 'Een epic die de technische basis legt waarop latere features kunnen landen; SAFe noemt die basis de architectural runway.',
        },
        {
          term: 'Lean business case',
          def: 'Een korte onderbouwing, vaak één A4: probleem, hypothese, kosten en meting.',
        },
        {
          term: 'MVP',
          def: 'Minimum viable product: de kleinste versie waarmee je de hypothese van een epic toetst.',
        },
        {
          term: 'Persevere of pivot',
          def: 'Na het MVP: doorgaan (persevere) of bijsturen (pivot); anders stoppen. Het besluit volgt op het getal.',
        },
        {
          term: 'Portfolio Kanban',
          def: 'Bord met de stappen van een epic: Funnel, Reviewing, Analyzing, Ready, Implementing (MVP en Persevere) en Done, met WIP-limieten.',
        },
      ],
    },
    {
      id: 'pm.scaled.budgets',
      gist: 'Een Lean budget financiert een waardestroom, geen projecten; vier spelregels begrenzen het, en een te lage drempel maakt er een jaarronde van.',
      title: 'Geld per waardestroom: Lean budgets en spelregels',
      pre: [
        {
          q: 'Digitaal Net krijgt een vast budget voor een halfjaar. Een directielid vraagt wat voorkomt dat dit geld aan van alles wordt uitgegeven. Wat is het beste antwoord van een portfolio-adviseur?',
          options: [
            'Niets: dat risico neem je bewust met een vast budget',
            'Vooraf de taken voor het hele halfjaar vastleggen',
            'Spelregels, zoals een drempel voor grote initiatieven',
            'Het budget wekelijks laten goedkeuren door de afdeling finance',
          ],
          answer: 'Spelregels, zoals een drempel voor grote initiatieven',
          why: 'SAFe noemt die spelregels guardrails: ze geven teams ruimte binnen grenzen, zonder voor elk besluit een stuurgroep.',
        },
      ],
      teach: [
        'Lean Portfolio Management (LPM) is het geheel van afspraken waarmee de top bepaalt waar het geld heen gaat, hoe het werk wordt bijgestuurd en hoe toezicht werkt, zonder voor elk idee een project. SAFe onderscheidt strategie en financiering, het dagelijks bijsturen van het werk, en toezicht (governance).\n\nHet geld volgt de waardestroom. De operationele waardestroom is hoe Maasveld aan klanten levert, van aanvraag tot aansluiting. De ontwikkelwaardestroom is de trein die daarvoor de software bouwt. SAFe financiert die laatste.',
        'Een Lean budget geeft de trein een vast bedrag per periode. Digitaal Net: 68 mensen, ongeveer 110.000 euro per persoon per jaar, dat is rond 7,5 miljoen per jaar en ongeveer 3,7 miljoen per halfjaar. Het wordt op vaste momenten bijgesteld.\n\nBij participatory budgeting verdelen belanghebbenden samen het totaal over de waardestromen: de Business Owners, ICT en finance in één gesprek, in plaats van dat elke afdeling apart bij de financieel directeur lobbyt.',
        'Vier guardrails begrenzen het vrije budget. Investeringshorizons: het geld spreiden over werk in verschillende fasen, van verkennen tot uitfaseren. Nieuwe kansen verkennen, opkomende diensten zoals de capaciteitscheck opbouwen, het huidige aansluitproces benutten en oude systemen afbouwen. Zo gaat niet al het geld naar wat er nu al is. Betrokkenheid Business Owners: Marloes, Kees en Anouk zijn elke PI bij PI Planning en de demo’s.\n\nDe andere twee volgen hieronder.',
        'Capaciteitsverdeling: welk deel van de capaciteit gaat naar welk soort werk. Bij Digitaal Net is dat 55% features, 25% enablers en 20% onderhoud en storingen; een eigen keuze, geen vast getal uit SAFe. Per PI bijgesteld, zodat het werk aan de datalaag niet ondersneeuwt.\n\nDrempel voor grote initiatieven: bij Maasveld gaat een epic boven 500.000 euro of meer dan twee PI’s met een Lean business case langs de portfolioleiding. Daaronder beslist de trein zelf. De drempel bepaalt of het geld echt bij de trein ligt.',
        'De controller heeft eigen vragen: welke ontwikkelkosten mag je activeren op de balans? Bij een netbeheerder met gereguleerde tarieven speelt dat extra mee; bespreek het vroeg met finance. Investeringen in kabels en stations lopen via assetmanagement en vallen buiten dit budget.\n\nDe valkuil: de jaarlijkse projectronde houden en de epics een nieuwe naam geven. Teams merken dat meteen: hun PI-plan staat vast op een budget dat al in november is beslist.',
      ],
      pictures: [
        {
          id: 'pm.scaled.budgets.guardrails',
          after: 3,
          alt: 'Tabel met de vier guardrails, wat elk regelt en een voorbeeld bij Digitaal Net.',
        },
      ],
      example: {
        kind: 'faded',
        text: 'Ruud Janssen, financieel directeur, geeft Digitaal Net voor 2027 een Lean budget van 7,5 miljoen. Hij stelt als guardrail: elke epic van meer dan 100.000 euro moet langs de jaarronde van oktober, “voor de zekerheid”. De epics van Digitaal Net kosten meestal tussen 300.000 en 900.000 euro.\n\nDe capaciteit is vastgezet op 90% nieuwe features en 10% onderhoud.',
        ask: 'Wat is er mis met deze spelregels, en wat stel je voor?',
        reveal: 'De drempel van 100.000 euro ligt onder bijna elke epic, dus bijna alles gaat langs de jaarronde: projectfinanciering in vermomming, met dezelfde wachttijd. Stel een drempel voor rond de 500.000 euro of meer dan twee PI’s, zodat de trein het gewone werk zelf beslist. De capaciteitsverdeling laat geen ruimte voor enablers, terwijl de datalaag nodig is: kies een verdeling met echte ruimte voor enablers, zoals de 55% features, 25% enablers en 20% onderhoud die Maasveld gebruikt, en bespreek die elke PI. Horizons en de betrokkenheid van de Business Owners ontbreken nog.',
      },
      said: 'Wat je hoort van een teamleider: “We hebben nu een Lean budget, maar elk nieuw idee moet nog steeds langs dezelfde commissie als vorig jaar.”',
      recall: [
        {
          kind: 'best',
          q: 'De controller wil terug naar een jaarlijkse projectronde, omdat dan vooraf vaststaat wat Maasveld krijgt. Digitaal Net draait twee PI’s op een Lean budget. Wat is de beste reactie van een portfolio-adviseur?',
          options: [
            'Een jaarronde voorstellen voor epics boven het miljoen, daaronder vrij',
            'Teruggaan naar de projectronde, want zekerheid vooraf weegt zwaarder',
            'De controller buiten het gesprek houden tot de resultaten er zijn',
            'Laten zien wat de trein per PI oplevert en vragen wat hij mist',
          ],
          answer: 'Laten zien wat de trein per PI oplevert en vragen wat hij mist',
          close: 'Een jaarronde voorstellen voor epics boven het miljoen, daaronder vrij',
          why: 'Eerst de vraag achter de wens: wat mist de controller aan zekerheid? Het compromis kan goed zijn als de drempel hoog genoeg ligt, maar het begint bij het gesprek, niet bij een regel.',
        },
        {
          q: 'Ruud zet de drempel voor een epic langs de portfolioleiding op 100.000 euro. De epics van Digitaal Net kosten meestal tussen 300.000 en 900.000 euro. Wat is het gevolg?',
          options: [
            'De trein beslist zelf over bijna alle epics, dus de guardrail doet niets',
            'Bijna elke epic gaat weer langs de portfolioleiding, zoals vroeger',
            'De Business Owners krijgen meer invloed op de volgorde van features',
            'De trein krijgt meer budget omdat het toezicht strenger is',
          ],
          answer: 'Bijna elke epic gaat weer langs de portfolioleiding, zoals vroeger',
          why: 'Een drempel onder bijna elke epic zet het besluit weer bij de portfolioleiding, met dezelfde wachttijd als bij projectfinanciering. Te hoog zou het omgekeerde zijn: dan krijgt de trein een vrijbrief.',
        },
        {
          q: 'Een directielid wil de volle 3,7 miljoen van het halfjaar besteden aan het huidige aansluitproces, en nieuwe kansen pas bekijken “als we tijd over hebben”. Welke guardrail ontbreekt?',
          options: [
            'Investeringshorizons: geld van verkennen tot uitfaseren',
            'Capaciteitsverdeling: welk deel naar welk soort werk',
            'Drempel: grote initiatieven langs de portfolioleiding',
            'Betrokkenheid: Business Owners bij planning en demo’s',
          ],
          answer: 'Investeringshorizons: geld van verkennen tot uitfaseren',
          why: 'De horizons bewaken dat er ook geld naar nieuwe kansen gaat, niet alleen naar wat er nu al draait. Wie alleen het bestaande benut, wordt ingehaald. Capaciteitsverdeling gaat over soorten werk in de trein, niet over de keuze tussen nu verdienen en later verdienen.',
        },
        {
          q: 'Drie PI’s lang gaat 85% van de capaciteit naar nieuwe features en 5% naar enablers. De stationsdata komt steeds onbetrouwbaarder binnen. Welke aanpassing lost de oorzaak het best op?',
          options: [
            'Meer capaciteit naar enablers, besproken met de Business Owners',
            'Een extra team toevoegen dat zich op de stationsdata richt',
            'De Business Owners hogere waarden laten geven aan enablers',
            'De drempel voor grote initiatieven verlagen naar 100.000 euro',
          ],
          answer: 'Meer capaciteit naar enablers, besproken met de Business Owners',
          why: 'Het probleem is de verdeling: te weinig capaciteit voor de technische basis. Dat los je in de verdeling op. Een extra team kost geld en lost niet op waarom de verdeling scheef is.',
        },
      ],
      situation: {
        scene: 'Ruud Janssen, financieel directeur van Maasveld, vraagt je: “Ik snap het Lean budget voor Digitaal Net, maar hoe weet ik dat ik straks niet het overzicht kwijt ben?”',
        ask: 'Wat zeg je tegen hem?',
        model: '“Je verliest geen overzicht, het verschuift. Je beslist niet meer per project, maar over de guardrails: de verdeling over horizons, de capaciteitsverdeling per PI en de drempel voor grote initiatieven. En je ziet elke PI wat de trein oplevert: de demo’s en de predictability. Wat je mist, vragen we in de PI-review.”',
        rubric: [
          'Verplaatst zijn invloed naar de guardrails',
          'Noemt wat hij elke PI te zien krijgt',
          'Biedt een moment om te bespreken wat hij mist',
        ],
        pushback: {
          lines: [
            '“Dus ik mag geen epic meer tegenhouden die onder die 500.000 valt?”',
            '“En de jaarlijkse begroting dan? Die moet nog steeds bij de raad van commissarissen langs.”',
          ],
          model: '“Je kunt de drempel zelf kiezen en bijstellen, en je ziet wat eronder gebeurt. De jaarlijkse begroting blijft: het totaal voor Digitaal Net is het bedrag dat je de raad voorlegt. Wat verandert, is dat de verdeling daaronder per PI wordt bijgesteld.”',
          rubric: [
            'Laat hem de drempel in eigen hand houden',
            'Houdt de jaarbegroting als totaal overeind',
            'Legt uit wat er per PI wél verandert',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden aan een financieel directeur uit hoe een Lean budget met guardrails werkt en waar hij zijn overzicht houdt.',
      terms: [
        {
          term: 'Lean Portfolio Management',
          def: 'LPM: de afspraken waarmee de top geld, bijsturing en toezicht regelt voor waardestromen in plaats van projecten.',
        },
        {
          term: 'Guardrails',
          def: 'Spelregels bij een Lean budget: investeringshorizons, capaciteitsverdeling, drempel voor grote initiatieven en betrokkenheid van de Business Owners.',
        },
        {
          term: 'Participatory budgeting',
          def: 'Belanghebbenden verdelen samen het totale budget over de waardestromen.',
        },
        {
          term: 'Capaciteitsverdeling',
          def: 'Het deel van de capaciteit van de trein per soort werk, per PI bijgesteld.',
        },
        {
          term: 'Investeringshorizons',
          def: 'Spreiding van het geld over werk in verschillende fasen, van nieuwe kansen verkennen tot oude systemen uitfaseren.',
        },
      ],
    },
    {
      id: 'pm.scaled.less',
      gist: 'LeSS schaalt op door weg te laten: één Product Owner, één backlog, één Definition of Done en één sprint voor alle teams.',
      title: 'LeSS: opschalen door weg te laten',
      pre: [
        {
          q: 'Vijf teams werken aan één product. In welke opzet hebben ze het minst onderling af te stemmen?',
          options: ['Elk team zijn eigen product owner en eigen backlog', 'Een apart integratieteam dat aan het eind van elke maand alles samenvoegt', 'Eén product owner, één backlog en één sprint voor alle vijf', 'Elk team een eigen sprintlengte die bij zijn werk past'],
          answer: 'Eén product owner, één backlog en één sprint voor alle vijf',
          why: 'Dat is het idee van LeSS: niet meer lagen toevoegen, maar alles wat dubbel is weglaten, zodat er één product en één prioriteit is.',
        },
      ],
      teach: [
        'LeSS staat voor Large-Scale Scrum, bedacht door Craig Larman en Bas Vodde, die er sinds 2008 boeken over schrijven. Het idee is het omgekeerde van een raamwerk met veel lagen: haal zo veel mogelijk weg. Hun motto is “More with LeSS”.\n\nLeSS is volgens de eigen site bedoeld voor tot acht teams van elk tot acht mensen op één product.',
        'De regels zijn kort. Eén Product Owner, één Product Backlog voor het hele product, één Definition of Done (de gezamenlijke kwaliteitsafspraak wanneer werk af is) voor alle teams, en aan het eind van elke sprint één werkend, leverbaar productincrement.\n\nAlle teams zitten in dezelfde sprint: zelfde start, zelfde eind, één gezamenlijk resultaat.',
        'De sprint begint met Sprint Planning One: leden van alle teams kiezen samen met de Product Owner welke backlogitems elk team oppakt en zoeken gedeeld werk. Daarna houdt elk team apart, meestal tegelijk, Sprint Planning Two over hoe ze het doen.\n\nNieuw ten opzichte van gewone Scrum is de Overall Retrospective: de verbetersessie voor het hele systeem, niet één team. LeSS geeft er hooguit 45 minuten per week sprint voor.',
        'LeSS vraagt feature teams: teams die een klantfunctie van begin tot eind bouwen, door alle lagen heen. Het tegendeel is een component team, dat één onderdeel bouwt, zoals alleen de database of alleen de PLC-code. Component teams geven veel afhankelijkheden, want elke klantfunctie loopt dan langs drie teams.\n\nBoven acht teams is er LeSS Huge: het product wordt opgedeeld in requirement areas (klantgebieden), elk met een Area Product Owner.',
        'Wat experts over LeSS zeggen: het is eenvoudig op papier en zwaar in de praktijk, omdat het de organisatie verandert. Afdelingen per vakgebied maken plaats voor feature teams, en managers verliezen hun rol als planner.\n\nVoor jou als Lean-consultant: feature teams lijken op een productgerichte cel in plaats van een functionele werkplaats. Een scherpe vraag: “Hoeveel teams raakt één gewone klantwens, van idee tot gebruik?”',
      ],
      example: {
        kind: 'worked',
        text: 'Een maker van inspectiemachines heeft 40 ontwikkelaars op één product, nu in vier component teams: mechanica-software, beeldverwerking, bediening en database.\n\nTeams in LeSS: 40 / 8 = 5 teams van 8. Dat is minder dan acht teams, dus gewone LeSS, geen LeSS Huge.\n\nEén klantwens, “nieuwe foutcategorie op het scherm”, raakt nu alle 4 component teams: 4 overdrachten en 4 backlogs. In een feature team doet één team het van begin tot eind: 0 overdrachten tussen teams.\n\nOverall Retrospective bij sprints van 2 weken: hooguit 2 × 45 = 90 minuten.',
      },
      said: 'Wat je hoort van een ontwikkelaar: “Ik ben beeldverwerkingsspecialist. Moet ik nu ook schermpjes gaan bouwen?”',
      recall: [
        {
          q: 'LeSS geeft de Overall Retrospective (verbetersessie voor het hele systeem) hooguit 45 minuten per week sprint. Hoeveel minuten is dat bij een sprint van 3 weken?',
          number: 135,
          tolerance: 0.5,
          unit: 'minuten',
          why: '3 × 45 = 135 minuten, oftewel 2 uur en 15 minuten.',
        },
        {
          q: 'Wat is in LeSS gedeeld door alle teams?',
          options: ['Alleen de kantine en de koffieautomaat', 'Alleen de Scrum Master, de teamruimte en de testopstelling', 'Niets: elk team heeft alles apart', 'Eén PO, backlog, Definition of Done en sprint'],
          answer: 'Eén PO, backlog, Definition of Done en sprint',
          why: 'LeSS houdt alles wat het product één maakt gedeeld, zodat er één prioriteit en één resultaat is.',
        },
        {
          q: 'Wat is het verschil tussen een feature team en een component team?',
          options: ['Feature teams zijn groter en hebben een eigen manager', 'Feature: klantfunctie van begin tot eind; component: één onderdeel', 'Component teams werken sneller omdat iedereen in hetzelfde vak gespecialiseerd is', 'Er is geen verschil, alleen de naam is anders'],
          answer: 'Feature: klantfunctie van begin tot eind; component: één onderdeel',
          why: 'Component teams maken elke klantfunctie afhankelijk van meerdere teams. Feature teams halen die afhankelijkheden weg.',
        },
        {
          q: 'Een product heeft twaalf teams. Welke vorm van LeSS past?',
          options: ['Gewone LeSS, want die schaalt onbeperkt door', 'Twaalf losse Scrum-teams zonder gezamenlijke afspraken', 'LeSS past niet meer boven de acht teams', 'LeSS Huge, met requirement areas'],
          answer: 'LeSS Huge, met requirement areas',
          why: 'Gewone LeSS is voor tot acht teams. Daarboven deelt LeSS Huge het product op in klantgebieden.',
        },
      ],
      situation: {
        scene: 'Je loopt mee bij een fabrikant van sorteermachines met vijf softwareteams per vakgebied. De teamleider van beeldverwerking hoort dat jullie LeSS bespreken en zegt: “Feature teams? Dan raakt mijn specialisme versnipperd over vijf teams.”',
        ask: 'Hoe ga je in op zijn zorg?',
        model: '“Terecht punt: specialisme mag niet verdwijnen. In feature teams zit jouw kennis verspreid, maar je kunt een gemeenschap houden waar de beeldverwerkers samen standaarden en lastige problemen bespreken. Wat er verandert, is dat een klantwens niet meer drie weken bij jullie in de rij staat. Zullen we eens samen kijken hoeveel van jullie werk nu wacht op andere teams?”',
        rubric: [
          'Neemt de zorg over specialisme serieus',
          'Biedt een concrete manier om kennis te bundelen',
          'Laat met data uit de praktijk zien wat het oplevert',
        ],
        pushback: {
          lines: [
            '“Een webontwikkelaar die beeldverwerking doet? Dat wordt kwaliteitsverlies.”',
            '“Mijn mensen willen bij elkaar zitten. Dat is ook waarom ze hier werken.”',
          ],
          model: '“Niet iedereen hoeft alles te kunnen. Elk team heeft een of twee beeldverwerkers, en die leren de rest van het team genoeg om mee te helpen. En dat bij elkaar zitten is waardevol, daar wil ik niet aan voorbij gaan. Laten we het eerst met één team proberen en samen kijken wat het met de kwaliteit doet.”',
          rubric: [
            'Corrigeert het misverstand dat iedereen alles moet kunnen',
            'Erkent de sociale kant van zijn zorg',
            'Stelt een kleine, omkeerbare proef voor',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat LeSS is en hoe het verschilt van SAFe.',
      terms: [
        { term: 'LeSS', def: 'Large-Scale Scrum van Craig Larman en Bas Vodde: Scrum voor tot acht teams op één product, met één Product Owner, backlog en sprint.' },
        { term: 'Sprint Planning One', def: 'Eerste deel van de sprintplanning in LeSS: leden van alle teams verdelen samen met de Product Owner de backlogitems.' },
        { term: 'Overall Retrospective', def: 'Verbetersessie voor het hele systeem in LeSS, hooguit 45 minuten per week sprint.' },
        { term: 'Feature teams', def: 'Teams die een klantfunctie van begin tot eind bouwen, door alle technische lagen heen.' },
        { term: 'Component team', def: 'Team dat één technisch onderdeel bouwt, zoals de database; elke klantfunctie raakt dan meerdere teams.' },
        { term: 'LeSS Huge', def: 'LeSS voor meer dan acht teams, met requirement areas en een Area Product Owner per gebied.' },
      ],
    },
    {
      id: 'pm.scaled.nexus',
      gist: 'Nexus is Scrum met ongeveer drie tot negen teams; het Nexus Integration Team zorgt dat er elke sprint één bruikbaar Integrated Increment is.',
      title: 'Nexus: Scrum met een integratieteam',
      pre: [
        {
          q: 'Vier Scrum-teams leveren elk hun eigen stuk werkend op, maar bij het samenvoegen werkt het geheel niet. Wat ontbreekt?',
          options: ['Iemand die verantwoordelijk is voor één geïntegreerd resultaat', 'Meer teams, zodat het werk sneller af is', 'Langere sprints van zes weken, zodat er aan het eind tijd is om samen te voegen', 'Een strengere Scrum Master in elk afzonderlijk team'],
          answer: 'Iemand die verantwoordelijk is voor één geïntegreerd resultaat',
          why: 'Dat is het kernprobleem dat Nexus aanpakt: integratie. Daarvoor heeft Nexus een apart team dat op het geïntegreerde resultaat let.',
        },
      ],
      teach: [
        'Nexus is volgens de Nexus Guide een groep van ongeveer drie tot negen Scrum-teams die samen één product leveren. Het is ontwikkeld door Ken Schwaber, een van de bedenkers van Scrum, en Scrum.org; de huidige gids is van januari 2021.\n\nNexus blijft dicht bij gewone Scrum. Er is één Product Owner en één Product Backlog, en alle teams werken in dezelfde sprint.',
        'Nieuw is het Nexus Integration Team: de Product Owner, een Scrum Master en één of meer leden, vaak ervaren ontwikkelaars uit de teams. Het is verantwoordelijk dat de Nexus elke sprint een bruikbaar Integrated Increment oplevert: één werkend geheel van wat alle teams samen maakten.\n\nHet team doet het integratiewerk niet per se zelf, maar zorgt dat het gebeurt: gereedschap, afspraken, coaching.',
        'Nexus voegt een paar events toe. In Cross-Team Refinement verfijnen de teams samen het werk en zoeken ze afhankelijkheden vóórdat die in de sprint opduiken. Nexus Sprint Planning stemt het werk van alle teams af.\n\nIn de Nexus Daily Scrum kijken vertegenwoordigers van de teams naar het geïntegreerde resultaat en naar nieuwe afhankelijkheden. De gewone Daily Scrum van elk team blijft.',
        'De Nexus Sprint Review vervangt volgens de gids de aparte reviews van de teams: je laat één geheel zien, niet vier losse stukken. Er is ook een Nexus Sprint Retrospective.\n\nBij de artefacten hoort de Nexus Sprint Goal, één doel voor alle teams samen, en de Nexus Sprint Backlog, die laat zien welk werk van welk team afhangt.',
        'Hoe kies je? Nexus is de kleinste stap vanuit Scrum: weinig nieuwe rollen. LeSS vraagt meer organisatieverandering, zoals feature teams. SAFe heeft de meeste structuur boven de teams, met portfolio en budgetten.\n\nVoor jou als Lean-consultant: het integratieteam lijkt op een eindcontrole die niet zelf keurt, maar zorgt dat elke stap kwaliteit inbouwt. Een scherpe vraag: “Wanneer zagen jullie voor het laatst alles samen werken?”',
      ],
      example: {
        kind: 'worked',
        text: 'Een fabrikant van palletiseerrobots heeft 4 Scrum-teams op één besturing, sprints van 2 weken. Tot nu toe voegen ze één keer per kwartaal alles samen. Een kwartaal is zo’n 13 weken, dus zo’n 6 sprints van werk dat pas dan voor het eerst samen draait.\n\nMet Nexus: elke sprint een Integrated Increment. In Cross-Team Refinement blijkt dat team 2 een nieuwe veiligheidsfunctie bouwt waar team 4 een scherm voor nodig heeft. Dat komt nu in de planning in plaats van in week 12.\n\nHet Nexus Integration Team bestaat uit de Product Owner, een Scrum Master en 2 ervaren ontwikkelaars: 4 mensen.',
      },
      said: 'Wat je hoort van een tester: “Alle vier de teams zeggen dat hun deel klaar is. Maar de machine start nog steeds niet.”',
      recall: [
        {
          q: 'Een bedrijf integreert alle werk één keer per 12 weken. De sprints duren 2 weken. Hoeveel sprints aan werk draaien er bij elke integratie voor het eerst samen?',
          number: 6,
          tolerance: 0.5,
          unit: 'sprints',
          why: '12 / 2 = 6 sprints. Hoe meer werk er tegelijk samenkomt, hoe moeilijker het is om te vinden wat niet klopt.',
        },
        {
          q: 'Hoeveel Scrum-teams telt een Nexus volgens de Nexus Guide?',
          options: ['Precies twee teams', 'Tien tot twintig, als het product groot is', 'Ongeveer drie tot negen', 'Onbeperkt veel teams'],
          answer: 'Ongeveer drie tot negen',
          why: 'De gids noemt ongeveer drie tot negen Scrum-teams die samen één product leveren.',
        },
        {
          q: 'Waarvoor is het Nexus Integration Team verantwoordelijk?',
          options: ['Alle code van de teams zelf schrijven', 'Elke sprint een bruikbaar Integrated Increment', 'Het budget en de bezetting van de teams', 'De werving en selectie van nieuwe ontwikkelaars voor de teams'],
          answer: 'Elke sprint een bruikbaar Integrated Increment',
          why: 'Het team zorgt dat alles elke sprint samen werkt. Het hoeft het integratiewerk niet zelf te doen, maar zorgt dat het gebeurt.',
        },
        {
          q: 'Wat gebeurt er met de Sprint Reviews van de afzonderlijke teams in Nexus?',
          options: ['Elk team houdt er een, plus een gezamenlijke', 'Ze vervallen zonder dat er iets voor in de plaats komt', 'Ze worden één keer per kwartaal gehouden', 'Ze worden vervangen door de Nexus Sprint Review'],
          answer: 'Ze worden vervangen door de Nexus Sprint Review',
          why: 'Je laat één geïntegreerd geheel zien aan de belanghebbenden, niet losse delen per team.',
        },
      ],
      situation: {
        scene: 'Een fabrikant van mengsystemen heeft vier Scrum-teams die elk mooie sprintreviews houden. Toch faalt de integratietest elke drie maanden. De ontwikkelmanager vraagt of SAFe de oplossing is.',
        ask: 'Wat adviseer je?',
        model: '“Het probleem dat ik zie is integratie, niet planning of portfolio. Met vier teams kun je met een lichtere aanpak beginnen, zoals Nexus: één Product Owner, één backlog, en een klein integratieteam dat zorgt dat alles elke sprint samen draait. Eén gezamenlijke review van het geheel in plaats van vier losse. Als dat werkt en jullie groeien, kun je altijd nog meer structuur toevoegen.”',
        rubric: [
          'Benoemt het echte probleem: integratie',
          'Kiest een aanpak die bij vier teams past',
          'Houdt uitbreiden later open',
        ],
        pushback: {
          lines: [
            '“Elke sprint integreren? Onze testopstelling is maar één keer per maand vrij.”',
            '“Ik wil liever één bekend raamwerk, dat de directie al kent.”',
          ],
          model: '“Dan is die testopstelling je bottleneck, en dat is goed om te weten. Misschien kan een deel met simulatie, en de rest op vaste momenten. En als de directie SAFe kent, kun je ook Essential SAFe klein houden. Mijn punt is: los eerst de integratie op, het etiket is minder belangrijk.”',
          rubric: [
            'Herkent de testopstelling als bottleneck en zoekt een oplossing',
            'Is flexibel over het etiket zonder het probleem los te laten',
            'Houdt de focus op integratie',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat Nexus toevoegt aan gewone Scrum.',
      terms: [
        { term: 'Nexus', def: 'Raamwerk van Ken Schwaber en Scrum.org voor ongeveer drie tot negen Scrum-teams die samen één product leveren.' },
        { term: 'Nexus Integration Team', def: 'Product Owner, Scrum Master en één of meer leden die zorgen dat de Nexus elke sprint een bruikbaar Integrated Increment oplevert.' },
        { term: 'Integrated Increment', def: 'Het geïntegreerde, werkende geheel van wat alle teams van een Nexus in de sprint maakten.' },
        { term: 'Cross-Team Refinement', def: 'Event in Nexus waarin teams samen het werk verfijnen en afhankelijkheden zoeken voordat die in de sprint opduiken.' },
        { term: 'Nexus Daily Scrum', def: 'Dagelijks overleg van vertegenwoordigers van de teams over het geïntegreerde resultaat en nieuwe afhankelijkheden.' },
      ],
    },
    {
      id: 'pm.scaled.spotify',
      gist: 'Het Spotify-artikel beschrijft een momentopname, geen raamwerk; het probleem zit in kopiëren zonder te begrijpen.',
      title: 'Het ‘Spotify-model’ en zijn valkuilen',
      pre: [
        {
          q: 'Een directie heeft een video over Spotify gezien en wil afdelingen voortaan tribes noemen en teams squads. Wat is het grootste risico?',
          options: ['De namen zijn te Engels voor de werkvloer', 'Het is te duur om in te voeren', 'Spotify kan een rechtszaak beginnen omdat de namen van hen afkomstig zijn', 'Nieuwe namen, terwijl beslissen en leidinggeven hetzelfde blijven'],
          answer: 'Nieuwe namen, terwijl beslissen en leidinggeven hetzelfde blijven',
          why: 'Zelfs bij Spotify was het model deels ambitie. Kopiëren zonder de onderliggende ideeën levert vooral nieuwe woorden op.',
        },
      ],
      teach: [
        'In oktober 2012 schreven Henrik Kniberg en Anders Ivarsson het artikel “Scaling Agile @ Spotify”. Ze beschreven vier bouwstenen. Een squad is een klein zelfsturend team met een eigen missie, zoals de Android-app. Een tribe is een groep squads in een verwant gebied, volgens het artikel kleiner dan zo’n 100 mensen.\n\nDie grens komt van het Dunbar-getal: het idee dat de meeste mensen met niet meer dan ongeveer 100 tot 150 mensen een echte band onderhouden.',
        'Een chapter is een groep mensen met hetzelfde vak binnen een tribe, zoals alle testers; de chapter lead is hun lijnmanager. Een guild is een vrijwillige gemeenschap over de hele organisatie, rond een onderwerp als testautomatisering.\n\nZo ontstaat een matrixorganisatie: je werkt dagelijks in een squad, maar je baas zit in je chapter.',
        'Belangrijk: het artikel zelf opent met een disclaimer. Ze hadden het model niet bedacht, en het was alleen een momentopname, “a journey in progress”. Agile coach Joakim Sundén noemde het later “part ambition, part approximation”.\n\nToch werd het wereldwijd gekopieerd, vaak als kant-en-klaar raamwerk. Zo ontstond het “Spotify-model”, terwijl Spotify zelf nooit zo’n raamwerk had.',
        'In 2020 beschreef oud-medewerker Jeremiah Lee de valkuilen in “Spotify’s Failed #SquadGoals”. De matrix maakte onduidelijk wie verantwoordelijk was voor levering: chapter leads hadden mensen onder zich, maar geen verantwoordelijkheid voor wat de squad opleverde. Productmanagers misten een gelijkwaardige partner aan de technische kant.\n\nEn veel autonomie zonder afspraken over samenwerking tussen squads leidde tot minder afstemming. Samenwerken werd verondersteld, niet geleerd.',
        'Wat bruikbaar blijft: kleine teams met een duidelijke missie, kennisgemeenschappen over teams heen, en de nadruk op cultuur boven regels. Het probleem zit in kopiëren zonder te begrijpen.\n\nVoor jou als Lean-consultant is dat herkenbaar: Toyota-methodes kopiëren zonder de denkwijze werkt ook niet. Een scherpe vraag: “Welk probleem wil je oplossen, en hoe loste Spotify dat zelf op, als ze het al oplosten?”',
      ],
      example: {
        kind: 'faded',
        text: 'Een producent van bouwmaterialen met 120 mensen in IT en engineering voert “het Spotify-model” in. Na een halfjaar zie je:\n\nDe vier oude afdelingen heten nu tribes, met dezelfde managers. Teams heten squads, maar krijgen hun taken nog steeds van de afdelingsmanager.\n\nChapter leads zijn benoemd, maar niemand weet of zij of de tribe lead beslist over prioriteiten.\n\nDe guilds kwamen twee keer bij elkaar en zijn daarna gestopt.',
        ask: 'Wat is er misgegaan, en wat zou je als eerste aanpakken?',
        reveal: 'Alleen de namen zijn veranderd: dezelfde managers, dezelfde manier van taken uitdelen. Daarnaast is de matrix onduidelijk: niemand weet wie over prioriteiten beslist, precies de valkuil die Jeremiah Lee beschreef. Eerst aanpakken: per squad een duidelijke missie en één persoon die over prioriteiten beslist, en vastleggen wat de chapter lead wel en niet doet. Guilds zijn vrijwillig; dat ze stoppen is niet erg, zolang er een plek is om vakkennis te delen.',
      },
      said: 'Wat je hoort bij de koffieautomaat: “Ik zit nu in squad Delta van tribe Noord. Maar mijn baas is nog steeds Henk.”',
      recall: [
        {
          q: 'Een tribe telt 7 squads van elk 8 mensen, plus een tribe lead en 3 chapter leads die niet in een squad zitten. Hoeveel mensen telt de tribe?',
          number: 60,
          tolerance: 0.5,
          unit: 'mensen',
          why: '7 × 8 = 56, plus 1 + 3 = 4: 60 mensen. Ruim onder de grens van zo’n 100 uit het artikel.',
        },
        {
          q: 'Wat is een chapter in het artikel over Spotify?',
          options: ['Vakgenoten binnen een tribe, met een lijnmanager', 'Een groep van meerdere squads die samen in een verwant gebied werken', 'Een vrijwillige gemeenschap over de hele organisatie', 'Een klein zelfsturend team met een eigen missie'],
          answer: 'Vakgenoten binnen een tribe, met een lijnmanager',
          why: 'Squad is het team, tribe de groep squads, chapter het vak binnen de tribe en guild de vrijwillige gemeenschap.',
        },
        {
          q: 'Wat zegt de disclaimer in het artikel van Kniberg en Ivarsson uit 2012?',
          options: ['Dat het model verplicht is voor alle teams bij Spotify', 'Dat het alleen werkt voor bedrijven in de muziek', 'Niet zelf bedacht, en alleen een momentopname', 'Dat het een officieel en getest raamwerk is'],
          answer: 'Niet zelf bedacht, en alleen een momentopname',
          why: 'Ze noemden het “a journey in progress, not a journey completed”. Het was nooit als kopieerbaar raamwerk bedoeld.',
        },
        {
          q: 'Welke valkuil beschreef Jeremiah Lee in 2020?',
          options: ['Squads waren te groot geworden om nog echt zelfsturend te kunnen werken', 'Door de matrix was onduidelijk wie over levering ging', 'Er waren te weinig vergaderingen tussen de squads', 'De guilds waren verplicht en kostten te veel tijd'],
          answer: 'Door de matrix was onduidelijk wie over levering ging',
          why: 'Chapter leads hadden mensen onder zich maar geen verantwoordelijkheid voor wat de squad opleverde.',
        },
      ],
      situation: {
        scene: 'De IT-directeur van een voedingsmiddelenfabrikant heeft op een congres over Spotify gehoord en wil “squads en tribes” invoeren voor zijn 90 mensen. Hij vraagt jou om het plan te helpen uitrollen.',
        ask: 'Wat zeg je, zonder zijn enthousiasme te smoren?',
        model: '“Goed dat je iets wilt veranderen. Voordat we namen kiezen: welk probleem wil je oplossen? Als teams te veel op elkaar wachten, helpen teams met een eigen missie. Als vakkennis versnippert, helpen gemeenschappen over teams heen. Maar zelfs Spotify noemde het deels ambitie, en een oud-medewerker beschreef hoe de matrix onduidelijk maakte wie over levering besliste. Laten we de ideeën gebruiken, niet het etiket.”',
        rubric: [
          'Begint bij het probleem in plaats van de oplossing',
          'Koppelt bruikbare ideeën aan concrete problemen',
          'Noemt de bekende valkuilen met bron, zonder te preken',
        ],
        pushback: {
          lines: [
            '“Maar het werkt bij Spotify toch? Ze zijn enorm gegroeid.”',
            '“Mijn mensen vinden die namen leuk. Dat geeft energie.”',
          ],
          model: '“Spotify groeide, maar volgens hun eigen mensen werkte het model niet zoals de video doet denken, en ze hebben veel aangepast. Namen mogen best, als ze energie geven. Mijn zorg is alleen dat de namen veranderen en de manier van beslissen niet. Laten we per team vastleggen wie over prioriteiten beslist, en dan mogen ze heten zoals ze willen.”',
          rubric: [
            'Nuanceert het succesverhaal met wat er echt bekend is',
            'Laat de namen toe, maar richt zich op de inhoud',
            'Stelt een concrete eerste stap voor',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat het Spotify-model is en waarom kopiëren riskant is.',
      terms: [
        { term: 'Squad', def: 'Klein zelfsturend team met een eigen missie, de basiseenheid in het artikel over Spotify.' },
        { term: 'Tribe', def: 'Groep squads in een verwant gebied, volgens het artikel kleiner dan zo’n 100 mensen.' },
        { term: 'Dunbar-getal', def: 'Het idee dat de meeste mensen met niet meer dan ongeveer 100 tot 150 mensen een echte band onderhouden.' },
        { term: 'Chapter', def: 'Groep mensen met hetzelfde vak binnen een tribe; de chapter lead is hun lijnmanager.' },
        { term: 'Guild', def: 'Vrijwillige gemeenschap over de hele organisatie rond een onderwerp, zoals testautomatisering.' },
        { term: 'Matrixorganisatie', def: 'Organisatie waarin je dagelijks voor het ene team werkt en een baas in een andere lijn hebt.' },
      ],
    },
    {
      id: 'pm.scaled.critique',
      gist: 'Het bewijs voor SAFe is mager en elk raamwerk kan een cargo cult worden; oordeel op wat je ziet, niet op de vormen.',
      title: 'Kritiek op SAFe, eerlijk gewogen',
      pre: [
        {
          q: 'Een agile coach zegt: “SAFe is gewoon waterval in een agile jasje.” Wat is de beste reactie van een adviseur?',
          options: ['Hem gelijk geven: SAFe is altijd een slecht idee', 'Vragen waar hij dat aan ziet, en dat hier nagaan', 'Hem tegenspreken: SAFe werkt altijd als je het goed doet', 'Het onderwerp vermijden om de sfeer goed te houden'],
          answer: 'Vragen waar hij dat aan ziet, en dat hier nagaan',
          why: 'De kritiek op SAFe heeft echte punten, maar of ze opgaan hangt af van hoe het is ingevoerd. Zoek het bewijs in de organisatie zelf.',
        },
      ],
      teach: [
        'Kritiek op SAFe is zo oud als SAFe. In 2013 schreef Ken Schwaber, mede-bedenker van Scrum, een blog met de titel “unSAFe at any speed”. Hij vergeleek SAFe met het Rational Unified Process, een zwaar softwareproces uit de jaren negentig. InfoQ merkte daarbij op dat de critici zelf geen SAFe-training hadden gevolgd.\n\nIn 2018 sprak Martin Fowler, een van de opstellers van het Agile Manifesto, over het Agile Industrial Complex: een industrie die methodes aan mensen oplegt in plaats van teams zelf te laten kiezen.',
        'De meest gehoorde punten: SAFe is groot en voegt veel rollen toe boven de teams. Het wordt vaak van bovenaf ingevoerd, wat botst met het agile idee van zelfsturing. PI Planning kan een mini-waterval worden als het plan voor tien weken als belofte wordt behandeld.\n\nEn er zit een groot certificeringsbedrijf achter, wat critici een belangenconflict vinden: wie het raamwerk verkoopt, beoordeelt ook of het werkt.',
        'De eerlijke tegenkant: in grote organisaties met veel afhankelijkheden, vaak met hardware, regelgeving en leveranciers, helpt een vaste cadans en een gezamenlijke planning echt. SAFe geeft managers een duidelijke rol, wat de invoering makkelijker maakt dan aanpakken die managers vooral wegdenken.\n\nHet bewijs is wel mager. Een literatuuroverzicht uit 2018 van Putta, Paasivaara en Lassenius vond vooral positieve ervaringen, maar veel bronnen waren casestudies van SAFe-partijen zelf.',
        'Twee ideeën helpen om voorbij het SAFe-of-niet-debat te kijken. De wet van Conway (Conway’s law), van Melvin Conway uit 1968: organisaties ontwerpen systemen die de communicatiestructuur van de organisatie kopiëren. Opschalen gaat dus ook over hoe je teams indeelt.\n\nEn descaling, het idee achter LeSS: verminder eerst de afhankelijkheden, met feature teams en een eenvoudiger architectuur, voordat je coördinatie toevoegt. Minder te coördineren is beter dan beter coördineren.',
        'De grootste valkuil is een cargo cult: de vormen kopiëren, zoals borden, events en titels, zonder de werking erachter. Dat kan met elk raamwerk.\n\nVoor jou als adviseur: oordeel op wat je ziet. Komen teams zelf tot hun plan? Wordt er elke PI iets werkends geïntegreerd en getoond? Verandert het plan als er iets geleerd wordt? Een scherpe vraag: “Wat hebben jullie de laatste PI geleerd dat het plan veranderde?”',
      ],
      example: {
        kind: 'faded',
        text: 'Je beoordeelt na een jaar de SAFe-invoering bij een fabrikant van liften, met twee treinen. Je ziet:\n\nPI Planning wordt gehouden, maar de features en datums staan vooraf vast in een jaarplan van de directie.\n\nDe confidence vote is altijd 4 of hoger; wie een 2 steekt, wordt na afloop door zijn manager aangesproken.\n\nElke PI wordt wel een werkend, geïntegreerd systeem getoond op een testopstelling, en twee keer leidde dat tot een andere volgorde van features.',
        ask: 'Welke kritiekpunten op SAFe gaan hier op, en wat werkt wel?',
        reveal: 'Het jaarplan van de directie maakt PI Planning tot een formaliteit: de mini-waterval die critici noemen. De confidence vote is geen echte stemming meer als een lage stem gevolgen heeft; het plan is dan van bovenaf opgelegd. Wat wel werkt: elke PI een geïntegreerd systeem tonen, en het plan twee keer aanpassen op wat er geleerd werd. Advies: houd die integratie en demo, en geef de teams echte ruimte in het plan, met veiligheid om twijfel te uiten.',
      },
      said: 'Wat je hoort van een senior ontwikkelaar: “We hebben SAFe, dus we zijn agile. Staat in het jaarverslag.”',
      recall: [
        {
          q: 'Bij een confidence vote steken 60 mensen een stem op. 54 stemmen 4 of 5, 6 stemmen 1 of 2. Welk percentage stemt laag (1 of 2)?',
          number: 10,
          tolerance: 0.5,
          unit: '%',
          why: '6 / 60 = 0,10 = 10%. Ook als het gemiddelde hoog is, verdienen die zes een gesprek: zij zien vaak een echt risico.',
        },
        {
          q: 'Wat bedoelde Martin Fowler in 2018 met het Agile Industrial Complex?',
          options: ['Een fabriek die volgens agile principes produceert', 'Een samenwerking tussen universiteiten en bedrijven', 'Een softwarepakket voor grote agile planningen', 'Een industrie die methodes aan mensen oplegt'],
          answer: 'Een industrie die methodes aan mensen oplegt',
          why: 'Fowler noemde het opleggen van methodes een travestie: agile gaat juist over teams die zelf hun werkwijze kiezen.',
        },
        {
          q: 'Wat zegt de wet van Conway?',
          options: ['Systemen kopiëren de communicatiestructuur van de organisatie', 'Hoe meer teams je aan een product toevoegt, hoe sneller het af is', 'Elke trein moet tussen de 50 en 125 mensen tellen', 'Software wordt altijd later geleverd dan gepland'],
          answer: 'Systemen kopiëren de communicatiestructuur van de organisatie',
          why: 'Daarom gaat opschalen ook over teamindeling: component teams leveren een systeem met dezelfde naden als de organisatie.',
        },
        {
          q: 'Waarom is het bewijs voor SAFe volgens het literatuuroverzicht uit 2018 mager?',
          options: ['Er zijn nauwelijks ervaringen met SAFe beschreven', 'Alle beschreven ervaringen zijn negatief', 'Veel bronnen komen van SAFe-partijen zelf', 'SAFe is te nieuw om goed te onderzoeken'],
          answer: 'Veel bronnen komen van SAFe-partijen zelf',
          why: 'De ervaringen waren vooral positief, maar wie het raamwerk verkoopt, is geen onafhankelijke bron.',
        },
      ],
      situation: {
        scene: 'Je werkt bij een fabrikant van drukpersen. In de stuurgroep zegt een externe agile coach: “SAFe is waterval in een agile jasje, we moeten ermee stoppen.” De RTE kijkt jou aan en zegt: “Jij hebt het een halfjaar meegemaakt. Wat vind jij?”',
        ask: 'Hoe geef je een eerlijk, onderbouwd antwoord?',
        model: '“Allebei hebben een punt. Ik zie dat de features vooraf in het jaarplan staan, en dan is PI Planning vooral invullen: dat is de mini-waterval waar de coach het over heeft. Maar ik zie ook dat we elke tien weken een werkend systeem op de testbank hebben, en dat hadden we eerst niet. Mijn voorstel: niet stoppen, wel het jaarplan losser maken, zodat teams echt kunnen plannen. Over twee PI’s kijken we of het plan dan vaker verandert op wat we leren.”',
        rubric: [
          'Geeft beide kanten een eerlijk punt, met waarnemingen',
          'Doet een concreet voorstel in plaats van een oordeel',
          'Spreekt een meetbaar moment af om te evalueren',
        ],
        pushback: {
          lines: [
            '“Je zit op twee gedachten. Kies nou gewoon.”',
            '“Jij bent junior. De coach heeft twintig jaar ervaring.”',
          ],
          model: '“Ik kies: doorgaan, maar het jaarplan aanpassen. Dat is geen twijfel, dat is wat ik zie. En de coach heeft veel ervaring, daar leer ik van. Mijn punt is gebaseerd op wat er hier de laatste zes maanden gebeurde, en dat kan iedereen nagaan in de PI-plannen en demo’s.”',
          rubric: [
            'Maakt een duidelijke keuze als daarom gevraagd wordt',
            'Erkent de ervaring van de ander zonder terug te krabbelen',
            'Verwijst naar controleerbaar bewijs',
          ],
        },
      },
      sayIt: 'Geef in 60 seconden de twee sterkste kritiekpunten op SAFe en de twee sterkste argumenten ervoor.',
      terms: [
        { term: 'Agile Industrial Complex', def: 'Term van Martin Fowler (2018) voor een industrie die agile methodes aan mensen oplegt in plaats van teams zelf te laten kiezen.' },
        { term: 'Wet van Conway', def: 'Organisaties ontwerpen systemen die de communicatiestructuur van de organisatie kopiëren (Melvin Conway, 1968).' },
        { term: 'Descaling', def: 'Eerst afhankelijkheden verminderen, met feature teams en eenvoudiger architectuur, voordat je coördinatie toevoegt.' },
        { term: 'Cargo cult', def: 'De vormen van een werkwijze kopiëren, zoals borden en titels, zonder de werking erachter.' },
      ],
    },
    {
      id: 'pm.scaled.stagegate',
      gist: 'Wijzigen wordt duurder naarmate het ontwerp vordert, dus plant hardware meer vooraf: gates voor grote investeringen, sprints binnen de fases.',
      film: 'pm.scaled.hybrid',
      title: 'Stage-gate en agile in de maakindustrie',
      pre: [
        {
          q: 'Waarom kun je een nieuwe machine niet net zo makkelijk elke twee weken aanpassen als een app?',
          options: ['Omdat machinebouwers nu eenmaal ouderwets werken', 'Dat kan wel, het is alleen een kwestie van willen', 'Wijzigen wordt duurder naarmate je verder bent', 'Omdat hardware geen echte gebruikers heeft om te testen'],
          answer: 'Wijzigen wordt duurder naarmate je verder bent',
          why: 'Een tekening aanpassen kost weinig; een geharde matrijs of een gecertificeerd product aanpassen kost veel. Daarom plannen hardwarebedrijven meer vooraf.',
        },
      ],
      teach: [
        'Stage-gate is de klassieke manier om nieuwe producten te ontwikkelen, uitgewerkt door Robert G. Cooper vanaf de jaren tachtig. Het werk loopt in fases (stages), zoals verkennen, businesscase, ontwikkelen, testen en lanceren.\n\nTussen de fases zit een gate: een beslismoment waar het management op basis van afgesproken resultaten kiest. Dat heet een go/kill-beslissing: doorgaan, stoppen, aanhouden of een fase overdoen.',
        'Voor hardware is dat niet ouderwets maar verstandig. De kosten van verandering (cost of change) stijgen naarmate je verder bent: een tekening in CAD (Computer Aided Design, het tekenpakket) aanpassen kost een paar uur, een geharde stalen matrijs aanpassen kan tienduizenden euro’s kosten, en een wijziging na levering kan een terugroepactie betekenen.\n\nDaarbij komen lange levertijden voor gereedschap en eisen als de CE-markering (de Europese verklaring dat een product aan de veiligheidseisen voldoet).',
        'Toch zit er binnen de fases veel onzekerheid: wil de klant dit echt, werkt het ontwerp? Daar helpt agile. Cooper beschreef in 2016 en, met Sommer, in 2018 hoe bedrijven agile sprints binnen de fases van stage-gate plaatsen: Agile-Stage-Gate.\n\nDe sprints, dagelijkse korte overleggen, demo’s en retrospectives zitten in de fases; de gates blijven voor de grote investeringsbeslissingen. Cooper meldt positieve eerste resultaten in een handvol bedrijven, zoals een snellere marktintroductie (time to market), maar ook worstelingen. Het bewijs is nog beperkt.',
        'Wat is “af” na een hardwaresprint? Meestal geen leverbaar product, maar iets wat je kunt testen of laten zien: een CAD-model dat je met een klant doorloopt, een 3D-geprint model, een testresultaat van een prototype, een stuk besturingssoftware op een testopstelling.\n\nDe vraag blijft dezelfde als in software: wat hebben we deze twee weken geleerd dat we eerst niet wisten?',
        'Voor jou als Lean-consultant: een gate lijkt op een kwaliteitspoort, met als valkuil dat hij een papierencontrole wordt. Dan wordt er gekeken of alle documenten er zijn, niet of het product werkt.\n\nEen scherpe vraag aan een projectteam: “Wat moet er bij de volgende gate bewezen zijn, en welke sprint levert dat bewijs?” Als het antwoord “het ontwerpdossier” is, is de gate een formaliteit geworden.',
      ],
      example: {
        kind: 'worked',
        text: 'Een maker van industriële pompen ontwikkelt een nieuw pomphuis. Rekenvoorbeeld met illustratieve bedragen voor dezelfde wijziging, een andere flensmaat:\n\nIn CAD, tijdens het ontwerpen: 4 uur engineering à 90 euro = 360 euro.\n\nNa het eerste prototype: nieuw 3D-geprint of gefreesd prototype, zo’n 3.000 euro.\n\nNa de geharde matrijs: matrijsaanpassing van 35.000 euro en 6 weken vertraging.\n\nDe fase ontwikkelen duurt 26 weken. Met sprints van 2 weken zijn dat 26 / 2 = 13 sprints, 13 kansen om fouten te vinden terwijl een wijziging nog honderden euro’s kost in plaats van tienduizenden.',
      },
      said: 'Wat je hoort van een werktuigbouwkundige: “Agile is leuk voor software. Ik kan een gietvorm niet elke twee weken opnieuw laten maken.”',
      recall: [
        {
          q: 'Een ontwikkelfase duurt 30 weken. Het team werkt in sprints van 2 weken. Hoeveel sprints zijn dat?',
          number: 15,
          tolerance: 0.5,
          unit: 'sprints',
          why: '30 / 2 = 15 sprints, en dus 15 momenten om te laten zien wat er geleerd is.',
        },
        {
          q: 'Wat gebeurt er bij een gate in stage-gate?',
          options: ['Het management kiest: doorgaan, stoppen, aanhouden of overdoen', 'Het team viert de afronding van de fase met de afdeling', 'De leverancier krijgt de bestelling voor alle onderdelen', 'De klant tekent het contract voor de levering en betaalt de eerste termijn'],
          answer: 'Het management kiest: doorgaan, stoppen, aanhouden of overdoen',
          why: 'Een gate is een go/kill-beslissing. De resultaten die er liggen, bepalen of er verder geïnvesteerd wordt.',
        },
        {
          q: 'Wat is het kernidee van Agile-Stage-Gate volgens Cooper?',
          options: ['De gates afschaffen en het hele product in sprints van twee weken ontwikkelen', 'Alleen de software agile ontwikkelen', 'Elke sprint afsluiten met een gate', 'Sprints binnen de fases, gates voor de grote investeringen'],
          answer: 'Sprints binnen de fases, gates voor de grote investeringen',
          why: 'De sprints helpen met onzekerheid binnen een fase; de gates blijven voor beslissingen als een matrijs of productielijn kopen.',
        },
        {
          q: 'Waarom plannen hardwarebedrijven meer vooraf dan softwarebedrijven?',
          options: ['Uit gewoonte, zo is het altijd gegaan', 'Wijzigen wordt steeds duurder naarmate het ontwerp vordert', 'Omdat hun klanten veel minder vaak van gedachten veranderen dan in software', 'Omdat de wet vooraf een volledig plan verplicht stelt'],
          answer: 'Wijzigen wordt steeds duurder naarmate het ontwerp vordert',
          why: 'Na matrijzen, gereedschap en certificering kost een wijziging veel meer dan in de ontwerpfase.',
        },
      ],
      situation: {
        scene: 'Je loopt mee bij een fabrikant van keukenapparatuur. De R&D-manager wil agile werken, maar de directeur ontwikkeling zegt: “We hebben een prima stage-gate-proces met vijf gates. Waarom zou ik dat overboord gooien?”',
        ask: 'Hoe breng je de combinatie?',
        model: '“Niet overboord gooien: de gates zijn juist sterk voor de grote beslissingen, zoals een matrijs bestellen. Wat ik voorstel zit binnen de fases: werken in sprints van twee weken, met aan het eind iets wat je kunt testen of aan een klant laten zien. Dan heb je bij de volgende gate echt bewijs, in plaats van een dossier. Cooper, de bedenker van stage-gate, beschrijft dat zelf als Agile-Stage-Gate.”',
        rubric: [
          'Bevestigt de waarde van de gates voor grote beslissingen',
          'Plaatst agile binnen de fases, met iets testbaars per sprint',
          'Gebruikt Cooper als geloofwaardige bron',
        ],
        pushback: {
          lines: [
            '“Mijn engineers hebben geen tijd voor elke dag een vergadering.”',
            '“Wat laat je na twee weken zien? Een half pomphuis?”',
          ],
          model: '“Een kwartier per dag, staand, om te zien wie ergens op vastloopt. Dat scheelt vaak meer tijd dan het kost. En na twee weken laat je een CAD-model zien dat de klant doorloopt, of een geprint deel dat in de bestaande machine past. Een half pomphuis is ook informatie, als het je vertelt dat de flens niet past.”',
          rubric: [
            'Maakt het dagelijkse overleg klein en concreet',
            'Geeft voorbeelden van wat een hardwaresprint oplevert',
            'Laat zien dat tussenresultaten waardevol leren opleveren',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit waarom stage-gate in de maakindustrie zinvol is, en wat agile daaraan kan toevoegen.',
      terms: [
        { term: 'Stage-gate', def: 'Productontwikkeling in fases met tussen elke fase een beslismoment; uitgewerkt door Robert G. Cooper.' },
        { term: 'Gate', def: 'Beslismoment tussen twee fases waar het management op basis van afgesproken resultaten kiest.' },
        { term: 'Go/kill-beslissing', def: 'De keuze bij een gate: doorgaan, stoppen, aanhouden of een fase overdoen.' },
        { term: 'Kosten van verandering', def: 'Wat een wijziging kost; stijgt sterk naarmate een hardwareontwerp verder is, zeker na gereedschap en certificering.' },
        { term: 'Agile-Stage-Gate', def: 'Mengvorm van Cooper: agile sprints binnen de fases van stage-gate, met de gates voor grote investeringen.' },
      ],
    },
    {
      id: 'pm.scaled.longlead',
      gist: 'Reken terug vanaf de SOP om de design freeze te vinden; leg interfaces en long-lead items vroeg vast, de rest blijft flexibel.',
      film: 'pm.scaled.hybrid',
      title: 'Lange levertijden en terugplannen',
      pre: [
        {
          q: 'Een matrijs heeft 14 weken levertijd. Het team wil het ontwerp van dat onderdeel nog drie sprints openhouden. Wat moet je eerst weten?',
          options: ['Wanneer de productie start, zodat je terug kunt rekenen', 'Wie de matrijs uiteindelijk betaalt: R&D, inkoop of de productieafdeling', 'Hoeveel story points de sprints van het team halen', 'Welke kleur en afwerking het onderdeel krijgt'],
          answer: 'Wanneer de productie start, zodat je terug kunt rekenen',
          why: 'Bij lange levertijden reken je terug vanaf de startdatum van productie. Dan weet je hoeveel ruimte er nog is om te leren.',
        },
      ],
      teach: [
        'Een long-lead item is een onderdeel of gereedschap met zo’n lange levertijd dat het de hele planning bepaalt: een spuitgietmatrijs, een gietstuk, een speciale motor, een chip. Levertijden van 8 tot 20 weken voor een matrijs zijn niet ongewoon, maar vraag het altijd aan de leverancier.\n\nDe startdatum van serieproductie heet SOP, start of production. Die datum ligt vaak vast door een beurs, een klantcontract of een seizoen.',
        'Bij long-lead items werkt terugplannen (backward planning): je rekent vanaf de SOP terug. SOP min validatie, min proefspuiten en correcties, min de bouw van het gereedschap, min bestellen. Wat overblijft is het laatste moment om het ontwerp van dat onderdeel vast te leggen.\n\nDat moment heet de design freeze: daarna ligt het ontwerp van dat onderdeel vast, en lopen wijzigingen via een formele wijzigingsprocedure (engineering change).',
        'Hier botst agile met hardware. Sprints willen leren en bijsturen; long-lead items vragen vroege beslissingen. De oplossing is niet alles vroeg vastleggen, maar onderscheid maken.\n\nBeslis vroeg over de onderdelen met lange levertijd, en houd de rest flexibel. Leg de interfaces vroeg vast, zoals bevestigingspunten en aansluitingen, zodat de binnenkant van een module later nog kan veranderen.',
        'Een tweede hulpmiddel is set-based design, bekend uit onderzoek naar Toyota in de jaren negentig en ook genoemd in SAFe. Je houdt een paar ontwerpopties tegelijk open en valt pas af als er genoeg kennis is, in plaats van vroeg één ontwerp te kiezen en dat steeds te repareren.\n\nIn de praktijk: eerst goedkope proefmatrijzen in aluminium (soft tooling) voor twee varianten, pas daarna de geharde stalen matrijs voor de winnaar.',
        'Wat je vaak ziet: inkoop zit niet bij de sprintplanning of PI Planning, en hoort pas van een matrijs als het ontwerp “bijna klaar” is. Dan is de levertijd al te lang.\n\nZet long-lead items als vaste mijlpalen op het planningsbord en nodig inkoop uit. Een scherpe vraag in elk hardwareproject: “Welk onderdeel heeft de langste levertijd, en in welke week moet het ontwerp daarvan uiterlijk vast?”',
      ],
      example: {
        kind: 'worked',
        text: 'Een fabrikant van elektrische fietsen wil in week 40 serieproductie starten (SOP). Het accuhuis wordt spuitgegoten.\n\nTerugplannen vanaf week 40:\nValidatie van de eerste serie: 4 weken, dus start uiterlijk week 36.\nProefspuiten en matrijscorrecties: 3 weken, dus matrijs klaar in week 33.\nMatrijsbouw volgens offerte: 14 weken, dus start in week 19.\nBestellen en goedkeuren: 1 week, dus design freeze accuhuis uiterlijk week 18.\n\nControle: 40 − 4 − 3 − 14 − 1 = 18. Het team heeft tot week 18 om het accuhuis te verbeteren, terwijl de rest van de fiets langer flexibel blijft.',
      },
      said: 'Wat je hoort van een inkoper: “Ze willen de matrijs volgende week bestellen. Maar de leverancier zit vol tot na de zomer.”',
      recall: [
        {
          q: 'SOP (start serieproductie) is in week 46. Validatie duurt 5 weken, proefspuiten en correcties 3 weken, matrijsbouw 16 weken en bestellen 1 week. In welke week moet de design freeze uiterlijk zijn?',
          number: 21,
          tolerance: 0.5,
          unit: 'week',
          why: '46 − 5 − 3 − 16 − 1 = 21. Na week 21 ligt het ontwerp van dat onderdeel vast.',
        },
        {
          q: 'Wat is een long-lead item?',
          options: ['Een onderdeel dat extra lang meegaat in gebruik', 'De langste user story in de backlog van het team', 'Iets met zo’n lange levertijd dat het de planning bepaalt', 'Een ervaren projectleider die het hele project van begin tot eind trekt'],
          answer: 'Iets met zo’n lange levertijd dat het de planning bepaalt',
          why: 'Denk aan matrijzen, gietstukken en speciale motoren. Hun levertijd bepaalt wanneer het ontwerp vast moet.',
        },
        {
          q: 'Wat is set-based design?',
          options: ['Een vaste set onderdelen die in alle producten terugkomt', 'Het ontwerp zo vroeg mogelijk in één keer vastleggen, om kosten te sparen', 'Ontwerpen in vaste sets van twee weken', 'Meerdere opties openhouden tot er genoeg kennis is'],
          answer: 'Meerdere opties openhouden tot er genoeg kennis is',
          why: 'Zo voorkom je dat je vroeg één ontwerp kiest en dat steeds moet repareren. Bekend uit onderzoek naar Toyota.',
        },
        {
          q: 'Hoe combineer je sprints met onderdelen die een lange levertijd hebben?',
          options: ['Alle onderdelen al in de eerste sprint definitief vastleggen voor de zekerheid', 'Interfaces en long-lead items vroeg, de rest flexibel', 'Long-lead items pas aan het eind bestellen', 'In hardware helemaal geen sprints gebruiken'],
          answer: 'Interfaces en long-lead items vroeg, de rest flexibel',
          why: 'Zo leg je alleen vast wat moet, en blijft er ruimte om te leren op de onderdelen die later kunnen veranderen.',
        },
      ],
      situation: {
        scene: 'Bij een fabrikant van koffiemachines werkt het ontwikkelteam in sprints. In de sprintreview hoor je dat het waterreservoir “nog een paar sprints” verbeterd wordt. Het reservoir wordt spuitgegoten, de SOP is over 30 weken, en niemand heeft inkoop gesproken.',
        ask: 'Wat zeg je in de review?',
        model: '“Mag ik iets vragen over het reservoir? Dat wordt spuitgegoten, en een matrijs kan zo 14 weken of meer duren. Met de SOP over 30 weken, validatie en proefspuiten erbij, moeten we volgens mij binnen een paar weken het ontwerp vastleggen. Kunnen we deze week met inkoop terugrekenen wanneer het uiterlijk moet, en dat als mijlpaal op het bord zetten?”',
        rubric: [
          'Brengt het als vraag, niet als verwijt',
          'Rekent grof terug met levertijd en SOP',
          'Stelt een concrete actie voor met inkoop en een mijlpaal',
        ],
        pushback: {
          lines: [
            '“We zijn agile. We leggen dingen niet vroeg vast.”',
            '“Het ontwerp is nog niet goed genoeg. Als we het nu vastleggen, krijgen we klachten.”',
          ],
          model: '“Agile betekent ook dat je beslist op het laatste verantwoorde moment, en dat moment kunnen we uitrekenen. Als het ontwerp nog niet goed genoeg is, kunnen we twee varianten in een goedkope proefmatrijs testen voordat de stalen matrijs besteld wordt. Dan leer je nog, zonder de SOP te missen.”',
          rubric: [
            'Herformuleert agile als beslissen op het laatste verantwoorde moment',
            'Biedt set-based design als alternatief',
            'Houdt de SOP als harde grens',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je terugplant vanaf de SOP, met een voorbeeld van een matrijs.',
      terms: [
        { term: 'Long-lead item', def: 'Onderdeel of gereedschap met zo’n lange levertijd dat het de planning bepaalt, zoals een matrijs of gietstuk.' },
        { term: 'SOP', def: 'Start of production: de startdatum van serieproductie.' },
        { term: 'Terugplannen', def: 'Vanaf een vaste einddatum terugrekenen welke stappen wanneer uiterlijk moeten starten.' },
        { term: 'Design freeze', def: 'Moment waarna het ontwerp van een onderdeel vastligt; wijzigingen lopen daarna via een formele procedure.' },
        { term: 'Set-based design', def: 'Een paar ontwerpopties tegelijk openhouden en pas afvallen als er genoeg kennis is.' },
      ],
    },
    {
      id: 'pm.scaled.integration',
      gist: 'Integreer hardware en software zo vaak als economisch zinvol is: bij integratie aan het eind stapelen de problemen zich op.',
      title: 'Integratiepunten: hardware en software samen',
      pre: [
        {
          q: 'Een softwareteam levert elke twee weken nieuwe besturingssoftware, maar de echte machine is pas over vier maanden klaar. Hoe test je de software intussen als systeem?',
          options: ['Tegen een gesimuleerde machine op een computer', 'Niet: wachten tot de echte machine over vier maanden klaar is', 'Alleen op papier, met een code-review', 'Bij de klant, op zijn bestaande machine'],
          answer: 'Tegen een gesimuleerde machine op een computer',
          why: 'Met simulatie, zoals hardware-in-the-loop, kun je software elke sprint integreren en testen, ook als de echte machine er nog niet is.',
        },
      ],
      teach: [
        'Een integratiepunt (integration point) is een moment waarop mechanica, elektronica en software samenkomen en als één systeem getest worden. In software integreer je liefst dagelijks. In hardware zijn fysieke prototypes duur, dus plan je die momenten bewust.\n\nSAFe zegt ongeveer: integreer zo vaak als economisch zinvol is. Hoe vaker, hoe eerder je ontdekt dat iets niet past; maar elke fysieke ronde kost geld en tijd.',
        'Veel bedrijven werken met vaste prototyperondes. In de autotoeleveringsindustrie zijn A-, B- en C-monsters gangbaar: een A-monster test de werking, een B-monster zit dicht bij het definitieve ontwerp, vaak uit vroeg gereedschap, een C-monster komt uit het productiegereedschap. Sommigen kennen nog een D-monster uit het volledige serieproces; de definities verschillen per bedrijf.\n\nElke prototyperonde is een natuurlijk integratiepunt, en vaak ook een gate.',
        'Tussen de fysieke rondes kun je virtueel integreren (virtual integration): testen met modellen in plaats van echte onderdelen. Voorbeelden zijn simulatie van mechanica, een digitale tweeling (digital twin: een model dat zich gedraagt als de echte machine) en hardware-in-the-loop.\n\nBij hardware-in-the-loop draait de echte besturing, bijvoorbeeld een PLC, tegen een gesimuleerde machine op een computer. Zo kan het softwareteam elke sprint integreren zonder machine.',
        'In SAFe laat de trein aan het eind van elke iteratie een System Demo zien: het geïntegreerde systeem, niet losse stukken per team. In hardware is dat deels gesimuleerd, en op vaste momenten fysiek.\n\nEen praktische keuze is om de PI-cadans op de prototyperondes af te stemmen: elke PI eindigt met een fysieke integratie op een testopstelling.',
        'De grootste valkuil is integratie aan het eind: alle teams bouwen apart, en pas in de laatste maanden komt alles samen. Dan stapelen problemen zich op, net als bij grote series in de fabriek: hoe groter de batch, hoe later je fouten ziet.\n\nEen scherpe vraag aan een machinebouwer: “Wanneer draaiden de besturing en de mechanica voor het laatst samen, en wat leerden jullie daarvan?”',
      ],
      example: {
        kind: 'faded',
        text: 'Een maker van inpakmachines ontwikkelt in 12 maanden een nieuwe machine, met sprints van 2 weken. Er zijn 3 fysieke prototyperondes gepland: in maand 4, 8 en 11.\n\nSoftware wordt tot nu toe alleen getest op de prototypes. Dat zijn 3 integratiepunten in 12 maanden, gemiddeld 1 per 4 maanden.\n\nBij het eerste prototype blijkt dat de software de servomotoren (nauwkeurig geregelde elektromotoren) in een andere volgorde aanstuurt dan de mechanica verwacht. Dat kost 5 weken herstel.',
        ask: 'Hoe zou je het aantal integratiepunten vergroten zonder meer prototypes te bouwen?',
        reveal: 'Met virtuele integratie tussen de rondes. Een hardware-in-the-loop-opstelling laat de echte besturing elke sprint tegen een simulatie van de machine draaien: 12 maanden is zo’n 26 sprints, dus zo’n 26 integratiepunten in plaats van 3. Een volgordefout als die met de servomotoren komt dan in week 2 of 4 boven, niet in maand 4. De fysieke rondes blijven nodig voor wat een simulatie niet laat zien, zoals trillingen en slijtage.',
      },
      said: 'Wat je hoort van een besturingstechnicus: “Op mijn laptop werkt alles. Maar ik zie de machine pas in maart.”',
      recall: [
        {
          q: 'Een project duurt 10 maanden, ongeveer 44 weken, met sprints van 2 weken. Als elke sprint eindigt met een virtuele integratie, hoeveel integratiepunten zijn dat?',
          number: 22,
          tolerance: 0.5,
          unit: 'integratiepunten',
          why: '44 / 2 = 22 sprints, en dus 22 virtuele integratiepunten, naast de fysieke prototyperondes.',
        },
        {
          q: 'Wat is hardware-in-the-loop?',
          options: ['Een prototype met losse kabels op een testbank', 'Testen bij de klant op zijn eigen machine', 'Echte besturing tegen een gesimuleerde machine', 'De hardware in een lus laten draaien tot hij kapot gaat'],
          answer: 'Echte besturing tegen een gesimuleerde machine',
          why: 'Zo kun je besturingssoftware elke sprint als systeem testen, ook als de echte machine er nog niet is.',
        },
        {
          q: 'Wat laat een trein in SAFe zien in de System Demo?',
          options: ['Alleen het werk van het team dat het verst is', 'Een presentatie met de planning voor de volgende PI', 'De uitkomst van een klanttevredenheidsonderzoek', 'Het geïntegreerde systeem, niet losse stukken'],
          answer: 'Het geïntegreerde systeem, niet losse stukken',
          why: 'De System Demo laat zien wat alle teams samen hebben gebouwd. In hardware is dat deels gesimuleerd.',
        },
        {
          q: 'Waarom is integratie aan het eind riskant?',
          options: ['Problemen stapelen op en komen pas laat boven', 'Het documenteren wordt duurder als alles tegelijk komt', 'Het is verboden volgens de regels van de CE-markering', 'Er is dan geen tijd meer voor een afsluitend feest'],
          answer: 'Problemen stapelen op en komen pas laat boven',
          why: 'Hoe groter de batch, hoe later je fouten ziet. Kleine, frequente integratie haalt fouten vroeg boven.',
        },
      ],
      situation: {
        scene: 'Je loopt mee bij een fabrikant van snijmachines voor de voedingsindustrie. Drie softwareteams werken in sprints, maar de mechanica levert pas over vijf maanden het eerste prototype. De projectleider zegt: “Tot die tijd kunnen de softwareteams alleen hun eigen stukje testen.”',
        ask: 'Wat stel je voor?',
        model: '“Kunnen we eerder integreren zonder machine? Met een simulatie van de assen en sensoren kan de echte besturing elke sprint tegen een virtuele machine draaien. Dan zien we volgorde- en timingfouten al in de eerste weken. Het prototype over vijf maanden blijft nodig voor trillingen en echte belasting, maar dan zijn de domme fouten er al uit.”',
        rubric: [
          'Stelt virtuele integratie voor',
          'Noemt wat het vroeg vindt',
          'Erkent wat alleen het fysieke prototype laat zien',
        ],
        pushback: {
          lines: [
            '“Zo’n simulatie bouwen kost ook tijd en geld. Wie gaat dat doen?”',
            '“Een simulatie is nooit zoals de echte machine. Dan testen we het verkeerde.”',
          ],
          model: '“Klopt, dus begin klein: alleen de assen en de belangrijkste sensoren, niet de hele machine. Vergelijk die kosten met de vijf weken herstel die het vorige project kostte na het eerste prototype. En de simulatie hoeft niet perfect te zijn: hij moet de fouten vinden die we nu pas na vijf maanden zien.”',
          rubric: [
            'Stelt een kleine eerste versie voor',
            'Vergelijkt met de kosten van late fouten',
            'Maakt duidelijk wat de simulatie wel en niet moet kunnen',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat een integratiepunt is en hoe je vaker integreert zonder meer prototypes.',
      terms: [
        { term: 'Integratiepunt', def: 'Moment waarop mechanica, elektronica en software samenkomen en als één systeem getest worden.' },
        { term: 'Prototyperondes', def: 'Vaste rondes van fysieke prototypes, zoals A-, B- en C-monsters, elk met een ander doel.' },
        { term: 'Virtueel integreren', def: 'Het systeem testen met modellen en simulaties in plaats van echte onderdelen.' },
        { term: 'Hardware-in-the-loop', def: 'De echte besturing draait tegen een gesimuleerde machine op een computer, zodat je zonder machine kunt testen.' },
      ],
    },
    {
      id: 'pm.scaled.hybridgov',
      gist: 'Een hybride werkt als de gate vraagt wat bewezen is, niet of de documenten er zijn; anders wordt het Water-Scrum-Fall.',
      title: 'Een hybride aanpak inrichten en besturen',
      pre: [
        {
          q: 'Een bedrijf werkt in sprints, maar alle eisen, het budget en de opleverdatum liggen vooraf vast, en na de sprints volgt een lange testfase. Hoe noem je dat?',
          options: ['Pure agile, want de teams werken gewoon in sprints van twee weken', 'Lean Startup met een vast budget', 'Water-Scrum-Fall: agile tussen waterval ervoor en erna', 'Kanban met een vaste einddatum'],
          answer: 'Water-Scrum-Fall: agile tussen waterval ervoor en erna',
          why: 'Een veelvoorkomende mengvorm waarin de teams agile werken, maar de beslissingen aan begin en eind niet.',
        },
      ],
      teach: [
        'In een goede hybride blijven gates voor grote investeringsbeslissingen, zoals een matrijs, een productielijn of een certificering. Binnen de fases werken teams in sprints of PI’s.\n\nWat verandert, zijn de gatecriteria: niet meer “zijn alle documenten er”, maar “wat is er bewezen”. Testresultaten, reacties van klanten op prototypes, en welke risico’s weg zijn. Cooper beschrijft ook flexibelere gates, zoals een voorwaardelijke go (conditional go): doorgaan, op voorwaarde dat iets vóór een bepaald moment alsnog wordt aangetoond.',
        'De grootste valkuil heet Water-Scrum-Fall, een term van Dave West van onderzoeksbureau Forrester uit 2011: agile in het midden, maar eisen en budget vooraf vastgelegd en een lange test- en opleverfase erna.\n\nDe teams voelen zich agile, maar ze kunnen niets veranderen wat ertoe doet. Wat ze leren in de sprints, heeft geen invloed op de beslissingen.',
        'Rolling wave planning helpt: plan dichtbij in detail en verder weg grof, en verfijn bij elke PI. De vaste punten, zoals gates, SOP en long-lead items, staan als mijlpalen op het bord; de rest wordt in golven gepland.\n\nZo kan een PI Planning de volgende tien weken in detail plannen, terwijl de gate over vijf maanden alleen als mijlpaal met criteria in beeld is.',
        'Maak de rollen helder. Wie beslist binnen een fase over de volgorde van het werk: de Product Owner of de projectleider? Wie beslist bij de gate? Vaak is dat een stuurgroep met de Business Owners.\n\nMeet wat telt: niet het percentage afgeronde documenten, maar het aantal risico’s dat weg is, geslaagde tests en de reacties van klanten. Vraag elke gate: welke risico’s staan nog open, en welke sprint gaat ze aanpakken?',
        'Niet elk project heeft een hybride nodig. Een bekend product in een nieuwe maat, met weinig onzekerheid, kan prima met een klassiek plan. Pure software zonder hardware kan volledig agile. De hybride past waar er onzekerheid is én dure onomkeerbare beslissingen.\n\nEen scherpe vraag aan een stuurgroep: “Welke beslissing neemt deze gate die we niet ook in een sprintreview hadden kunnen nemen?” Als het antwoord “geen” is, kan de gate weg of lichter.',
      ],
      example: {
        kind: 'faded',
        text: 'Een maker van medische bedden werkt sinds een jaar met sprints binnen stage-gate. Je bekijkt het proces:\n\nGate 3, vóór de matrijzen besteld worden, heeft een checklist van 42 documenten. Gemiddeld duurt het 5 weken om die rond te krijgen.\n\nDe sprintreviews laten elke twee weken voortgang zien, maar de uitkomsten worden niet gebruikt bij de gate.\n\nBij de laatste gate bleek in de testfase dat de bedieningsknoppen niet werkten met handschoenen aan. Dat was in sprint 6 al gezien door een verpleegkundige, maar het stond nergens in de gatedocumenten.',
        ask: 'Wat zou je veranderen aan gate 3 en aan de koppeling tussen sprints en gates?',
        reveal: 'Gate 3 meet compleetheid van documenten in plaats van bewijs. Voorstel: criteria op wat bewezen moet zijn voordat de matrijs besteld wordt, zoals testresultaten, klantreacties en open risico’s, en de documenten beperken tot wat wettelijk nodig is voor de medische certificering. De sprintreviews worden de bron van bewijs: een bevinding zoals die van de verpleegkundige komt op een risicolijst die bij de gate verplicht besproken wordt. Zo wordt Water-Scrum-Fall een echte hybride.',
      },
      said: 'Wat je hoort van een projectleider: “We doen sprints, en na elke sprint vul ik het gate-dossier verder in. Niemand leest de sprintreviews.”',
      recall: [
        {
          q: 'Een gate-checklist heeft 42 documenten. Na een herontwerp blijven er 14 over die wettelijk of voor de beslissing nodig zijn. Met welk percentage daalt het aantal documenten?',
          number: 66.7,
          tolerance: 0.5,
          unit: '%',
          why: '42 − 14 = 28 documenten minder. 28 / 42 = 0,667 = 66,7%.',
        },
        {
          q: 'Wat is Water-Scrum-Fall?',
          options: ['Een nieuwe versie van Scrum uit 2020', 'Een aanpak waarin alle gates zijn afgeschaft', 'Een methode voor watermanagement in fabrieken', 'Agile in het midden, waterval ervoor en erna'],
          answer: 'Agile in het midden, waterval ervoor en erna',
          why: 'De term is van Dave West van Forrester. Teams werken agile, maar wat ze leren heeft geen invloed op de beslissingen.',
        },
        {
          q: 'Wat betekent rolling wave planning?',
          options: ['Alles vooraf tot op de dag in detail plannen en daarna strak bewaken', 'Dichtbij in detail, verder weg grof, elke PI verfijnen', 'Geen planning maken en per sprint kijken', 'Elke week een volledig nieuw plan maken'],
          answer: 'Dichtbij in detail, verder weg grof, elke PI verfijnen',
          why: 'Zo combineer je vaste mijlpalen, zoals gates en SOP, met ruimte om te leren in de rest van de planning.',
        },
        {
          q: 'Wanneer is een hybride aanpak het meest zinvol?',
          options: ['Bij onzekerheid én dure onomkeerbare beslissingen', 'Altijd, bij elk project', 'Bij een bekend product dat alleen in een nieuwe maat komt, met weinig risico', 'Bij pure software zonder hardware'],
          answer: 'Bij onzekerheid én dure onomkeerbare beslissingen',
          why: 'Onzekerheid vraagt om sprints; dure onomkeerbare beslissingen vragen om gates. Ontbreekt een van de twee, dan volstaat een eenvoudiger aanpak.',
        },
      ],
      situation: {
        scene: 'Je presenteert bij een fabrikant van laadpalen je analyse van hun hybride proces. De directeur R&D vraagt: “Je zegt dat onze gates papierwerk zijn geworden. Maar ik moet toch kunnen beslissen voordat we een miljoen in gereedschap steken?”',
        ask: 'Hoe beantwoord je hem?',
        model: '“Absoluut, die beslissing moet blijven, en bij jou. Mijn voorstel is dat je bij die gate niet 42 documenten krijgt, maar antwoord op drie vragen: wat is bewezen met tests en klanten, welke risico’s staan nog open, en wat kost het als we wachten? Het bewijs komt uit de sprintreviews, die er al zijn. Dan beslis je op betere informatie, en sneller.”',
        rubric: [
          'Bevestigt dat de investeringsbeslissing blijft, bij hem',
          'Stelt bewijsgerichte gatecriteria voor',
          'Koppelt de gate aan de sprintreviews als bron',
        ],
        pushback: {
          lines: [
            '“Die documenten zijn er niet voor niets. Een auditor wil ze zien.”',
            '“Drie vragen klinkt te simpel voor een miljoen.”',
          ],
          model: '“Wat wettelijk of voor de audit nodig is, blijft. Ik stel voor de rest te schrappen: die documenten worden nu vooral voor de gate gemaakt en daarna niet meer gelezen. En de drie vragen zijn simpel, de antwoorden niet: daar zit het echte werk van de teams achter, met testdata. Liever drie goede antwoorden dan 42 documenten die niemand leest.”',
          rubric: [
            'Houdt wat wettelijk nodig is',
            'Laat zien dat eenvoudige vragen diepgaand bewijs vragen',
            'Benoemt de verspilling van ongelezen documenten',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je stage-gate en agile combineert zonder in Water-Scrum-Fall te vallen.',
      terms: [
        { term: 'Gatecriteria', def: 'Wat er bij een gate moet liggen om te beslissen; in een goede hybride bewijs, niet alleen documenten.' },
        { term: 'Voorwaardelijke go', def: 'Doorgaan bij een gate, op voorwaarde dat iets vóór een bepaald moment alsnog wordt aangetoond.' },
        { term: 'Water-Scrum-Fall', def: 'Agile in het midden, maar eisen en budget vooraf vast en een lange test- en opleverfase erna (Dave West, Forrester, 2011).' },
        { term: 'Rolling wave planning', def: 'Dichtbij in detail plannen, verder weg grof, en bij elke planningsronde verfijnen.' },
      ],
    },
  ],
};
