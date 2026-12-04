// pm.scaled (Nederlands): Opschalen: SAFe en verder: SAFe-basis, portfolio en Lean budgets, hardware en software samen (stage-gate plus agile), en andere wegen om op te schalen met de kritiek.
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
          options: ['Product Management', 'Business Owner', 'Scrum Master van een team', 'Release Train Engineer'],
          answer: 'Release Train Engineer',
          why: 'De Release Train Engineer is de coach van de hele trein. Een Scrum Master doet zulk werk voor één team, niet voor de bijeenkomsten van alle teams. Product Management kiest de features en de Business Owners zijn zakelijk verantwoordelijk.',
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
        'Sanne, de RTE, maakt geen takenlijst per team. Ze houdt een lijst obstakels bij: de testomgeving van de controlekamer is niet beschikbaar, een team wacht op een besluit van een manager. Ze zoekt de eigenaar, haalt het obstakel weg of legt het bij de juiste manager neer.\n\nIn het wekelijkse overleg van de Scrum Masters, de Coach Sync, ziet ze waar afhankelijkheden schuiven. Zo stuurt ze op doorstroming van het werk, niet op taken.',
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
          q: 'Team Koppelvlakken meldt dat het wacht op toegang tot de testomgeving van de controlekamer, die bij een andere afdeling hoort. Wat doet Sanne als RTE?',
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
        'Eerst de vraag welke teams in één trein horen. De beste vraag: welke teams moeten samen opleveren om een gebruiker iets werkends te geven? Bij Digitaal Net zijn dat het portaalteam, Koppelvlakken en Stationsdata, ook al zitten ze in drie afdelingen.\n\nDe wet van Conway, uit de les over descaling, zegt waarom: organisaties bouwen systemen die hun eigen communicatiestructuur nabootsen. Een trein langs de afdelingsgrenzen krijgt dus dezelfde knelpunten als het organigram.',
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
      id: 'pm.scaled.stagegate',
      gist: 'Een station verander je na de uitrol niet in twee weken; hardware beslist daarom bij poorten, en de softwaretrein loopt daarbinnen mee.',
      title: 'Poorten voor hardware, sprints voor software',
      pre: [
        {
          q: 'Maasveld laat een leverancier een nieuw type slim middenspanningsstation ontwerpen. Waarom pas je dat ontwerp niet net zo makkelijk elke twee weken aan als een stuk software?',
          options: [
            'Omdat de toezichthouder wijzigingen moet goedkeuren',
            'Omdat leveranciers niet agile willen werken',
            'Wijzigen wordt duurder naarmate het ontwerp verder is',
            'Omdat een station geen gebruikers heeft die feedback geven',
          ],
          answer: 'Wijzigen wordt duurder naarmate het ontwerp verder is',
          why: 'Een tekening aanpassen kost een paar uur; een ontwerp dat al getest of geplaatst is aanpassen kost veel meer. Daarom beslist hardware bij vaste momenten. De toezichthouder speelt mee bij normen, maar is niet de reden dat wijzigen duurder wordt.',
        },
      ],
      teach: [
        'Maasveld Netbeheer laat een leverancier een nieuw type slimme middenspanningsruimte bouwen, kortweg MS-ruimte: een station met schakelinstallatie, transformator en een regelaar die meetwaarden doorgeeft aan het platform van Digitaal Net. Dat is hardware. De leverancier maakt het, en daarna komt het in tientallen wijken te staan.\n\nEen fout in software herstel je in de volgende iteratie. Een fout in zo’n station wordt duurder naarmate je verder bent.',
        'Dat heet de kosten van verandering: ze stijgen bij elke stap. Een tekening aanpassen kost een paar uur. Is het ontwerp al getest, dan moet een deel van de test opnieuw. Staan er stations in de wijk, dan moet een monteur naar elke locatie.\n\nDaarom beslist hardware bij vaste momenten, en wordt er meer vooraf gepland dan je bij software gewend bent.',
        'Dat patroon heet stage-gate, uit de agile-module bekend en uitgewerkt door Robert Cooper: fases, met tussen twee fases een poort (gate). Daar kiest het management uit vier besluiten: doorgaan, stoppen, aanhouden of de fase overdoen. Maasveld kent vier fases: ontwerp, typetest, pilot en uitrol in golven, een golf per netgebied.\n\nDe poorten heten ontwerp akkoord, typetest geslaagd en pilot akkoord. Per golf volgt een besluit: golf vrijgegeven. Bij de typetest bewijst de leverancier met één exemplaar van het ontwerp dat het aan de norm voldoet.',
        'De softwaretrein loopt binnen die fases. Digitaal Net bouwt de koppeling met het platform, de software voor de typetest en de software op het pilotstation, en levert daarna nieuwe versies per PI.\n\nDe leverancier test de regelaar met die software in de fabriek voordat een station vertrekt: de FAT, factory acceptance test. Na plaatsing test Maasveld op locatie nog eens: de SAT, site acceptance test. Trein en poorten raken elkaar dus bij de typetest, de FAT en de SAT.',
        'Wat is “af” na een iteratie in een hardwarefase? Meestal geen product, maar iets om te testen of te laten zien: een tekening die je met de controlekamer doorloopt, software op een proefopstelling, een resultaat van de typetest. De vraag blijft: wat hebben we deze twee weken geleerd?\n\nValkuil: een poort die een papierencontrole wordt. Vraag bij de poort: wat is er bewezen, en welke iteratie leverde dat bewijs?',
      ],
      pictures: [
        {
          id: 'pm.scaled.stagegate.tracks',
          after: 3,
          alt: 'Tabel met vier fases van het station en per fase de poort van de hardware en het werk van de softwaretrein.',
        },
      ],
      example: {
        kind: 'worked',
        text: 'Dezelfde wijziging, een andere plek voor een aansluitklem van de regelaar, op drie momenten. De bedragen zijn verzonnen, ter illustratie.\n\nIn het ontwerp: 8 uur engineering à 100 euro = 800 euro.\nNa de typetest: tekeningen en een deel van de test opnieuw, zo’n 40.000 euro.\nNa de uitrol in 50 stations: een monteur op elke locatie, 50 × 2.400 euro = 120.000 euro.\n\nDat is 120.000 / 800 = 150 keer zo duur. De ontwerpfase duurt 12 weken: 12 / 2 = 6 iteraties, zes kansen om zo’n fout te vinden terwijl het nog 800 euro kost.',
      },
      said: 'Wat je hoort van Leon Bakker, projectleider bij asset management: “Agile is leuk voor software. Ik kan een typetest niet elke twee weken overdoen.”',
      recall: [
        {
          q: 'Dezelfde wijziging kost in het ontwerp 800 euro en na de uitrol in 50 stations 120.000 euro. Hoeveel keer zo duur is dat?',
          number: 150,
          tolerance: 0.5,
          unit: 'keer',
          why: '120.000 / 800 = 150. Zo stijgen de kosten van verandering: elke stap verder maakt een wijziging duurder.',
        },
        {
          q: 'De typetest van het nieuwe station is geslaagd. Wat gebeurt er bij de poort die daarop volgt?',
          options: [
            'De softwaretrein begint een nieuwe PI van tien weken',
            'Het management kiest: doorgaan, stoppen, aanhouden of overdoen',
            'De leverancier ontvangt de bestelling voor de eerste serie',
            'Het team viert de afronding van de fase met de leverancier',
          ],
          answer: 'Het management kiest: doorgaan, stoppen, aanhouden of overdoen',
          why: 'Een poort is een beslismoment op grond van wat er ligt. De bestelling volgt pas na dat besluit, en een PI loopt los van de poorten van de hardware.',
        },
        {
          q: 'Het geleverde station met de regelaar wordt bij de leverancier in de fabriek getest voordat het vertrekt. Hoe heet die test?',
          options: [
            'SAT, de site acceptance test',
            'De typetest op één exemplaar van het ontwerp',
            'FAT, de factory acceptance test',
            'De keuring van het station door de toezichthouder',
          ],
          answer: 'FAT, de factory acceptance test',
          why: 'De FAT test het geleverde station in de fabriek, de SAT test het op locatie. De typetest gaat over het ontwerp, met één exemplaar, en een keuring door de toezichthouder is een ander traject.',
        },
        {
          q: 'Het team Stationsdata wil na twee weken in de ontwerpfase iets laten zien. Wat past daarbij?',
          options: [
            'Een volledig leverbaar station dat meteen een wijk in kan',
            'Software op een proefopstelling die de regelaar nabootst',
            'Het ontwerpdossier voor de volgende poort',
            'Een goedgekeurde typetest van het eindontwerp',
          ],
          answer: 'Software op een proefopstelling die de regelaar nabootst',
          why: 'In een hardwarefase is “af” iets om te testen of te laten zien. Een leverbaar station of een typetest komt later, en een dossier laat niet zien wat het team leerde.',
        },
      ],
      situation: {
        scene: 'Je loopt mee bij Maasveld. Leon Bakker van asset management leidt het project voor het nieuwe station en hoort dat Digitaal Net “in sprints” aan de regelaar gaat werken. Hij zegt: “Mijn poorten blijven. Een typetest doe ik niet elke twee weken over.”',
        ask: 'Hoe reageer je?',
        model: '“Je poorten blijven, die zijn juist goed voor beslissingen die niet terug kunnen, zoals de bestelling van de stations. De trein werkt binnen jouw fases: elke twee weken iets om te testen, bijvoorbeeld de software op een proefopstelling. Dan ligt er bij de poort bewijs in plaats van een dossier, en vind je fouten terwijl ze nog 800 euro kosten in plaats van 120.000.”',
        rubric: [
          'Laat de poorten voor de grote beslissingen staan',
          'Plaatst de iteraties binnen de fases, met iets testbaars per iteratie',
          'Koppelt het aan de kosten van verandering',
        ],
        pushback: {
          lines: [
            '“Mijn mensen hebben geen tijd voor elke dag een overleg.”',
            '“Wat laat je na twee weken zien? Een half station?”',
          ],
          model: '“Een kwartier per dag, staand, om te zien wie vastloopt. Dat scheelt vaak meer tijd dan het kost. En na twee weken laat je geen half station zien, maar bijvoorbeeld software die op een proefopstelling draait, of een tekening die de controlekamer doorloopt. Ook een tegenvaller is dan winst: je weet het nu.”',
          rubric: [
            'Maakt het dagelijkse overleg klein en concreet',
            'Geeft voorbeelden van wat een iteratie in hardware oplevert',
            'Laat zien dat een tegenvaller vroeg waardevol is',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden aan een projectleider van asset management uit waarom het station bij poorten besluit en wat de softwaretrein daarbinnen doet.',
      terms: [
        { term: 'Poort', def: 'Een gate in stage-gate: een beslismoment tussen twee fases waar het management kiest tussen doorgaan, stoppen, aanhouden of overdoen.' },
        { term: 'Kosten van verandering', def: 'Wat een wijziging kost; stijgt sterk naarmate een hardwareontwerp verder is, zeker na test en plaatsing.' },
        { term: 'Typetest', def: 'Test bij de leverancier waarin één exemplaar van het ontwerp moet aantonen dat het aan de norm voldoet.' },
        { term: 'FAT', def: 'Factory acceptance test: de test van het geleverde station in de fabriek, voordat het vertrekt.' },
        { term: 'SAT', def: 'Site acceptance test: de test van het geplaatste station op locatie.' },
        { term: 'Golf', def: 'Een deel van de uitrol, bij Maasveld een netgebied; elke golf krijgt een eigen besluit.' },
      ],
    },
    {
      id: 'pm.scaled.longlead',
      gist: 'Reken vanaf de startdatum van de uitrol terug naar de design freeze; leg lange levertijden en koppelvlakken vroeg vast, houd de rest open.',
      title: 'Terugplannen vanaf de uitrol',
      pre: [
        {
          q: 'De leverancier zegt dat de schakelinstallatie voor de MS-ruimte 16 weken levertijd heeft. Het team wil het ontwerp daarvan nog drie iteraties open houden. Wat moet je eerst weten?',
          options: [
            'Hoeveel story points het team gemiddeld per iteratie haalt',
            'Welke afwerking de schakelinstallatie van de leverancier krijgt',
            'Op welke datum de eerste golf van de uitrol moet starten',
            'Wie de schakelinstallatie uiteindelijk betaalt, asset management of IT',
          ],
          answer: 'Op welke datum de eerste golf van de uitrol moet starten',
          why: 'Bij een lange levertijd reken je terug vanaf de vaste datum. Dan weet je hoeveel ruimte er nog is om te leren, voordat het ontwerp vast moet.',
        },
      ],
      teach: [
        'Een long-lead item is een onderdeel met zo’n lange levertijd dat het de planning bepaalt. Bij de MS-ruimte zijn dat de schakelinstallatie en de transformator. In de netwereld kunnen levertijden maanden duren, soms langer dan een jaar; vraag het altijd aan de leverancier, want ze veranderen met de markt.\n\nMaasveld wil de eerste golf in week 40 starten, een datum die aan de gemeenten in netgebied Zuid is toegezegd.',
        'Terugplannen werkt vanaf die vaste datum achteruit: week 40 min plaatsing, min de FAT, min de bouw van de serie, min de levertijd, min bestellen. Wat overblijft is het laatste moment om het ontwerp van dat onderdeel vast te leggen: de design freeze. Daarna loopt elke wijziging via een formele wijzigingsprocedure (engineering change).',
        'Hier botst agile met hardware. De trein wil leren en bijsturen, het onderdeel met lange levertijd vraagt een vroege keuze. Maak onderscheid. Beslis vroeg over wat lang duurt en over de koppelvlakken: afmetingen, aansluitpunten, het berichtformaat van de regelaar.\n\nDe binnenkant, zoals de software van de regelaar, kan blijven veranderen zolang de koppelvlakken kloppen: die werk je per PI bij.',
        'Een tweede hulpmiddel is set-based design, bekend uit onderzoek naar Toyota in de jaren negentig en ook genoemd in SAFe. Je houdt een paar opties tegelijk open en laat er pas een afvallen als je genoeg weet.\n\nMaasveld houdt twee soorten communicatiemodule open tot de typetest uitwijst welke de beste verbinding geeft. Dat kost wat extra, maar je kiest op bewijs in plaats van op een gok.',
        'Inkoop hoort bij de planning. Zet long-lead items als vaste mijlpalen op de ART Planning Board, naast de afhankelijkheden, en nodig inkoop uit bij PI Planning. Anders hoort inkoop pas van een bestelling als het ontwerp “bijna klaar” is, en dan is de levertijd al te lang.\n\nEen scherpe vraag in elk hardwareproject: welk onderdeel heeft de langste levertijd, en in welke week moet het ontwerp daarvan uiterlijk vast?',
      ],
      pictures: [
        {
          id: 'pm.scaled.longlead.backward',
          after: 1,
          alt: 'Tijdlijn van week 6 tot week 40: design freeze, bestelling, levering, klaar, FAT en start van de uitrol.',
        },
      ],
      example: {
        kind: 'worked',
        text: 'Maasveld start golf 1 in week 40. Terugrekenen, met aangenomen duren:\n\nStart uitrol golf 1: week 40.\nTransport en plaatsing: 3 weken, dus FAT geslaagd in week 37.\nFAT van de eerste serie: 2 weken, dus serie klaar in week 35.\nBouw van de serie door de leverancier: 12 weken, dus schakelinstallatie geleverd in week 23.\nLevertijd van de schakelinstallatie: 16 weken, dus bestelling schakelinstallatie in week 7.\nBestellen en goedkeuren: 1 week, dus design freeze in week 6.\n\nControle: 40 − 3 − 2 − 12 − 16 − 1 = 6. Tot week 6 kan het ontwerp van de schakelinstallatie nog veranderen. De software van de regelaar blijft langer flexibel.',
      },
      said: 'Wat je hoort van een inkoper: “Ze willen de schakelinstallatie volgende maand bestellen. Maar de leverancier heeft een vaste plek in zijn planning pas ver na de zomer.”',
      recall: [
        {
          q: 'De eerste golf start in week 46. Transport en plaatsing duren 3 weken, de FAT 2 weken, de bouw van de serie 12 weken, de levertijd van de transformator 18 weken en bestellen 1 week. In welke week moet de design freeze uiterlijk zijn?',
          number: 10,
          tolerance: 0.5,
          unit: 'week',
          why: '46 − 3 − 2 − 12 − 18 − 1 = 10. Na week 10 ligt het ontwerp van de transformator vast.',
        },
        {
          q: 'Welk onderdeel van de MS-ruimte zet je als vaste mijlpaal op de ART Planning Board?',
          options: [
            'De software van de regelaar, die je per PI bijwerkt',
            'De planning van de monteurs per wijk, die per golf volgt',
            'De handleiding voor de monteurs, die na de typetest komt',
            'De schakelinstallatie, met een levertijd van maanden',
          ],
          answer: 'De schakelinstallatie, met een levertijd van maanden',
          why: 'Een long-lead item bepaalt de planning, dus het hoort als mijlpaal op het bord. Software, schermen en handleidingen kunnen blijven veranderen of volgen later.',
        },
        {
          q: 'Twee communicatiemodules lijken geschikt en de typetest toont pas over zes weken welke beter is. Wat doe je volgens set-based design?',
          options: [
            'Nu één communicatiemodule kiezen en het ontwerp daarop vastzetten',
            'Beide open houden tot de typetest bewijs geeft',
            'De keuze aan de leverancier laten, die het beter weet',
            'Een extra poort inlassen voordat je mag testen',
          ],
          answer: 'Beide open houden tot de typetest bewijs geeft',
          why: 'Set-based design houdt opties open tot er genoeg kennis is. Een vroege gok moet je daarna steeds repareren, en een extra poort geeft geen kennis.',
        },
        {
          q: 'De design freeze van de schakelinstallatie is geweest. Wat gebeurt er met de software van de regelaar?',
          options: [
            'Die ligt ook vast, zodat er niets meer verandert',
            'Die blijft veranderen, zolang de koppelvlakken kloppen',
            'Die wacht tot na de uitrol met doorontwikkelen',
            'Die gaat naar de leverancier, zonder afspraken over versies',
          ],
          answer: 'Die blijft veranderen, zolang de koppelvlakken kloppen',
          why: 'Alleen wat lang duurt en de koppelvlakken liggen vroeg vast. De binnenkant van de software kan per PI veranderen zolang de koppelvlakken kloppen.',
        },
      ],
      situation: {
        scene: 'Bij PI Planning zegt het team Stationsdata dat het de koppeling met de regelaar nog drie iteraties wil “openhouden om te leren”. De schakelinstallatie is een long-lead item en Leon Bakker van asset management heeft inkoop nog niet gesproken.',
        ask: 'Wat zeg je tijdens de planning?',
        model: '“Leren is goed, maar mag ik iets vragen? De schakelinstallatie heeft 16 weken levertijd en golf 1 start in week 40. Volgens mijn berekening moet de design freeze uiterlijk in week 6. Kunnen we met inkoop terugrekenen en dat als mijlpaal op het bord zetten? Het berichtformaat van de regelaar is een koppelvlak, dat moet dan ook vast. Wat daarna nog kan veranderen, is de software erachter.”',
        rubric: [
          'Brengt het als vraag, niet als verwijt',
          'Rekent terug met levertijd en startdatum',
          'Stelt een mijlpaal op het bord voor, met inkoop erbij',
        ],
        pushback: {
          lines: [
            '“We zijn agile. We leggen dingen niet vroeg vast.”',
            '“Het ontwerp is nog niet goed genoeg. Leggen we het nu vast, dan krijgen we klachten.”',
          ],
          model: '“Agile betekent ook beslissen op het laatste verantwoorde moment, en dat moment kunnen we uitrekenen. Is het ontwerp nog niet goed genoeg, laten we dan twee varianten laten testen voordat we kiezen. Zo leer je nog, zonder de start van golf 1 te missen.”',
          rubric: [
            'Herformuleert agile als beslissen op het laatste verantwoorde moment',
            'Biedt set-based design als alternatief',
            'Houdt de startdatum als harde grens',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je vanaf de start van golf 1 terugrekent naar de design freeze van de schakelinstallatie.',
      terms: [
        { term: 'Long-lead item', def: 'Onderdeel met zo’n lange levertijd dat het de planning bepaalt, zoals de schakelinstallatie of de transformator.' },
        { term: 'Terugplannen', def: 'Vanaf een vaste einddatum terugrekenen welke stappen wanneer uiterlijk moeten starten.' },
        { term: 'Design freeze', def: 'Moment waarna het ontwerp van een onderdeel vastligt; wijzigingen lopen daarna via een formele wijzigingsprocedure.' },
        { term: 'Set-based design', def: 'Een paar ontwerpopties tegelijk openhouden en pas laten afvallen als er genoeg kennis is.' },
      ],
    },
    {
      id: 'pm.scaled.integration',
      gist: 'Integreer zo vaak als het geld toelaat: tussen de fysieke rondes met een simulator, en laat een PI eindigen vlak na een fysieke ronde.',
      title: 'Hardware en software laten samenkomen',
      pre: [
        {
          q: 'De software van de regelaar wordt elke twee weken nieuw, maar het eerste pilotstation staat er pas in week 22. Hoe test je de software tot dan als systeem?',
          options: [
            'Wachten tot het pilotstation er staat, dan pas testen',
            'De echte regelaar tegen een gesimuleerd station laten draaien',
            'Met een controle van de code, zonder de regelaar te draaien',
            'Bij een andere netbeheerder, op een bestaand station',
          ],
          answer: 'De echte regelaar tegen een gesimuleerd station laten draaien',
          why: 'Met een simulator, zoals hardware-in-the-loop, kun je elke iteratie als systeem testen, ook als er nog geen station staat.',
        },
      ],
      teach: [
        'Een integratiepunt is een moment waarop hardware, elektronica en software samenkomen en als één systeem worden getest. Software integreer je liefst dagelijks. Een fysiek station is duur en komt maar een paar keer beschikbaar, dus die momenten plan je bewust.\n\nSAFe zegt ongeveer: integreer zo vaak als economisch zinvol is. Vaker betekent eerder ontdekken dat iets niet past, maar elke fysieke ronde kost geld en tijd.',
        'Maasveld heeft, in bedachte weken, drie fysieke rondes voor de start van golf 1 in week 40: de typetest in week 14, het pilotstation in week 22 en de FAT van de eerste serie, geslaagd in week 37. Elke ronde is een integratiepunt en meestal ook input voor een poort.\n\nWat alleen daar zichtbaar wordt: warmte in de kast, vocht en het gedrag aan het echte net. Een simulatie bootst dat nooit helemaal na.',
        'Tussen de rondes ga je virtueel integreren: testen met modellen in plaats van echte onderdelen, zoals een simulatie of een digitale tweeling, een model dat zich gedraagt als het echte station. Bij hardware-in-the-loop draait de echte regelaar tegen een gesimuleerd station op een computer.\n\nHet Systeemteam van Digitaal Net heeft al een testomgeving met een simulator van de controlekamer. Voeg een stationssimulator toe, en de regelaar kan elke iteratie integreren zonder dat er een station staat.',
        'Het geheel zie je in de System Demo van elke iteratie, bekend van de les over de rollen: in hardware deels gesimuleerd, op vaste momenten fysiek. Je kunt ook het PI-ritme op de rondes afstemmen. PI’s duren 8 tot 12 weken, dus je kunt er een paar weken bij of af doen. Laat een PI eindigen vlak na het pilotstation: dan ziet Inspect and Adapt het echte station, en plant de trein de volgende PI met wat de pilot leerde.',
        'Dit kost iets: een stationssimulator vraagt weken werk van het Systeemteam, en een extra fysieke ronde kost een extra station. Weeg dat tegen wat een late fout kost.\n\nDe grootste valkuil is integratie aan het eind: elk team bouwt apart en alles komt pas in de laatste maanden samen. Hoe groter de batch, hoe later je fouten ziet. Vraag: wanneer draaide de regelaar voor het laatst met het platform samen, en wat leerde je daarvan?',
      ],
      pictures: [
        {
          id: 'pm.scaled.integration.points',
          after: 1,
          alt: 'Tijdlijn tot de start van golf 1: de simulator vanaf week 4, typetest in week 14, pilotstation in week 22 en FAT van de eerste serie in week 37.',
        },
      ],
      example: {
        kind: 'faded',
        text: 'Maasveld test de software van de regelaar tot nu toe alleen op de drie fysieke rondes: typetest, pilotstation en eerste serie. Dat zijn 3 integratiepunten in 40 weken, ruwweg één per drie maanden.\n\nBij de typetest in week 14 blijkt dat de regelaar de meldingen van de beveiliging in een andere volgorde doorgeeft dan het platform verwacht. De schermen van de controlekamer tonen daardoor een verkeerd alarm. Herstel kost 5 weken en de poort schuift op.',
        ask: 'Hoe vergroot je het aantal integratiepunten zonder extra stations, en wat blijft alleen fysiek te zien?',
        reveal: 'Met virtuele integratie tussen de rondes. Een stationssimulator laat de echte regelaar elke iteratie tegen een gesimuleerd station draaien. Is hij klaar in week 4, dan geeft dat tot week 40 nog 18 iteraties, dus 18 integratiepunten naast de 3 fysieke rondes. Een volgordefout als deze komt dan in week 6 of 8 boven, niet in week 14. De fysieke rondes blijven nodig voor wat een simulatie niet laat zien, zoals warmte, vocht en het echte net. De simulator kost wat werk van het Systeemteam; dat weeg je tegen vijf weken herstel plus een verschoven poort.',
      },
      said: 'Wat je hoort van een besturingstechnicus: “Op mijn laptop werkt alles. Maar het echte station zie ik pas in week 22.”',
      recall: [
        {
          q: 'Je bent RTE. Koppelvlakken en Stationsdata willen hun delen pas in iteratie 4 samenvoegen, omdat elke tussentijdse koppeling op de simulator een dag kost. Wat adviseer je?',
          options: [
            'Elke iteratie samenvoegen op de simulator, met de System Demo',
            'In iteratie 4 samenvoegen, dan test je het geheel maar één keer',
            'Elk team toont zijn eigen deel; samenvoegen volgt bij de pilot',
            'Een extra fysieke ronde in iteratie 4, zodat het echt getest is',
          ],
          answer: 'Elke iteratie samenvoegen op de simulator, met de System Demo',
          why: 'Een dag per iteratie is weinig tegenover een fout die pas in iteratie 4 opduikt, als er geen tijd meer is om te herstellen: hoe groter de batch, hoe later je fouten ziet. Eén keer testen lijkt goedkoper, maar schuift het risico naar het eind van de PI, en een fysieke ronde kost een station.',
        },
        {
          kind: 'best',
          q: 'Maasveld kan één extra proefstation laten bouwen of een stationssimulator voor het Systeemteam. De grootste zorg is een verkeerde volgorde van meldingen aan het platform. Wat is de beste keuze?',
          options: [
            'Het proefstation, omdat het de echte warmte en het echte net toont',
            'De simulator, omdat die elke iteratie fouten in meldingen vindt',
            'Allebei laten wachten tot de typetest meer duidelijkheid geeft',
            'Het proefstation, omdat een simulator toch niets bewijst',
          ],
          answer: 'De simulator, omdat die elke iteratie fouten in meldingen vindt',
          close: 'Het proefstation, omdat het de echte warmte en het echte net toont',
          why: 'Een volgorde van meldingen is software tegen software: de simulator vindt dat elke iteratie. Was de grootste zorg warmte of het gedrag aan het net, dan won het proefstation, want dat laat alleen een fysiek station zien.',
        },
        {
          q: 'Je bent RTE. Het pilotstation staat in week 22, twee weken na het einde van PI 2 in week 20. Zo plant de trein PI 3 zonder de uitkomst van de pilot. Wat is een verstandige aanpassing?',
          options: [
            'De pilot naar voren schuiven, ook al is het station dan niet klaar',
            'Inspect and Adapt van PI 2 overslaan tot de pilot er is',
            'PI 2 twee weken verlengen, zodat hij eindigt met het pilotstation',
            'Een extra PI van twee weken tussenvoegen voor de pilot',
          ],
          answer: 'PI 2 twee weken verlengen, zodat hij eindigt met het pilotstation',
          why: 'Een PI duurt 8 tot 12 weken, dus PI 2 van 10 naar 12 weken verlengen kan: dan ziet Inspect and Adapt het echte station en plant de trein PI 3 met wat de pilot leerde. Een PI van twee weken past niet in dat bereik, en Inspect and Adapt overslaan haalt juist het leren weg.',
        },
        {
          q: 'Een collega wil de simulator schrappen omdat de fysieke rondes toch alles laten zien. Welke fout vindt alleen een fysieke ronde en geen simulator?',
          options: [
            'Een afwijkend berichtformaat tussen regelaar en platform',
            'Een verkeerde volgorde van de meldingen aan het platform',
            'Te veel warmte in de kast bij volle belasting',
            'Een fout in de schermen van de controlekamer',
          ],
          answer: 'Te veel warmte in de kast bij volle belasting',
          why: 'Warmte, vocht en het gedrag aan het echte net vragen een fysiek station. Berichtformaten, volgorde van meldingen en schermen zijn software tegen software, en die vindt een simulator elke iteratie.',
        },
      ],
      situation: {
        scene: 'Sanne Willemsen, de RTE, meldt dat het Systeemteam drie weken nodig heeft om een stationssimulator te bouwen. Leon Bakker van asset management zegt: “Een simulator is nooit het echte station. Wacht op het pilotstation, dat is eerlijker.”',
        ask: 'Hoe weeg je dat, en wat adviseer je?',
        model: '“Allebei hebben een punt. Een simulator toont geen warmte of het echte net, dus de pilot blijft nodig. Maar volgorde- en formaatfouten vindt de simulator elke iteratie, in plaats van pas bij de pilot in week 22. Eén fout kost vijf weken en een verschoven poort, drie weken bouwen verdient zich dan snel terug. Mijn advies: bouwen, klein beginnen, en de pilot houden voor wat alleen fysiek te zien is.”',
        rubric: [
          'Erkent wat alleen een fysiek station laat zien',
          'Weegt de bouwkosten tegen de kosten van een late fout',
          'Komt tot een advies met een kleine eerste stap',
        ],
        pushback: {
          lines: [
            '“Wie betaalt dat? Het Systeemteam heeft al een volle planning.”',
            '“Een simulator is nooit zoals het echte station. Dan testen we het verkeerde.”',
          ],
          model: '“Dan begin ik klein: alleen de meldingen van de beveiliging, niet het hele station. Zet de drie weken naast de vijf weken herstel van een volgordefout, en laat de Business Owners kiezen. En de simulator hoeft niet perfect te zijn: hij moet de fouten vinden die we nu pas bij de typetest in week 14 zien.”',
          rubric: [
            'Stelt een kleine eerste versie voor',
            'Vergelijkt met de kosten van late fouten',
            'Maakt duidelijk wat de simulator wel en niet moet kunnen',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe Maasveld de regelaar vaker integreert dan de drie fysieke rondes toelaten.',
      terms: [
        { term: 'Integratiepunt', def: 'Moment waarop hardware, elektronica en software samenkomen en als één systeem worden getest.' },
        { term: 'Virtueel integreren', def: 'Het systeem testen met modellen en simulaties in plaats van echte onderdelen.' },
        { term: 'Digitale tweeling', def: 'Een model dat zich gedraagt als het echte station of de echte machine.' },
        { term: 'Hardware-in-the-loop', def: 'De echte regelaar draait tegen een gesimuleerd station op een computer, zodat je zonder station kunt testen.' },
      ],
    },
    {
      id: 'pm.scaled.hybridgov',
      gist: 'Een hybride werkt als de poort om bewijs vraagt in plaats van om documenten; anders wordt het Water-Scrum-Fall: agile in het midden, waterval eromheen.',
      title: 'Een hybride aanpak inrichten en besturen',
      pre: [
        {
          q: 'Maasveld besluit bij poort 3 over de bestelling van 200 stations. De checklist telt 36 documenten; de demo’s van de iteraties komen niet aan bod. Wat ontbreekt het eerst aan deze poort?',
          options: [
            'Een tweede poort, zodat er vaker beslist wordt',
            'Nog meer documenten, zodat de beslissers niets missen',
            'Bewijs uit tests en demo’s, zoals welke risico’s nog open staan',
            'Een extra handtekening van de leverancier',
          ],
          answer: 'Bewijs uit tests en demo’s, zoals welke risico’s nog open staan',
          why: 'Een poort moet laten zien wat er bewezen is. Documenten tonen vooral dat er gewerkt is aan een dossier, en een tweede poort of een handtekening verandert dat niet.',
        },
      ],
      teach: [
        'In een goede hybride blijven poorten voor grote, onomkeerbare beslissingen, zoals de bestelling van 200 stations. Binnen de fases werkt de trein in PI’s. Wat verandert, zijn de poortcriteria: niet de poort op documenten, maar de poort op bewijs.\n\nWat ligt er? Bij documenten 36 documenten, met als maat het percentage documenten klaar. Bij bewijs de resultaten van de typetest en de SAT, met als maat de weggenomen risico’s. De bron is dan niet een dossier voor de poort, maar de demo’s van de iteraties.',
        'Naast doorgaan, stoppen, aanhouden en overdoen beschrijft Cooper voor snelle processen ook een voorwaardelijke go: doorgaan, op voorwaarde dat iets vóór een afgesproken moment alsnog is aangetoond. Maasveld kan golf 1 vrijgeven op voorwaarde dat de nieuwe firmware vóór golf 2 de SAT haalt. Dat beperkt het risico en houdt het tempo.',
        'De grootste valkuil heet Water-Scrum-Fall, een term van Dave West (Forrester, 2011): agile in het midden, maar eisen en budget vooraf vast en een lange test- en opleverfase erna. De teams voelen zich agile, maar wat ze leren heeft geen invloed op de beslissingen.\n\nRolling wave planning helpt: dichtbij in detail, verder weg grof. PI Planning plant tien weken in detail; golf 3 staat als mijlpaal met criteria op het bord.',
        'Maak de zeggenschap helder. De Product Owners en Product Management bepalen de volgorde van het werk in de trein. De poort is van de Business Owners en asset management samen. Meet wat telt: weggenomen risico’s, geslaagde tests, reacties van de controlekamer, niet het percentage afgeronde documenten. Vraag bij elke poort: welke risico’s staan nog open, en welke iteratie pakt ze aan?',
        'Niet elk werk heeft een hybride nodig. Het Aansluitportaal is pure software zonder onomkeerbare beslissingen: dat past in de trein zonder poorten. Een bekend station in een nieuwe maat past in een gewoon plan. Een hybride past waar onzekerheid én dure onomkeerbare beslissingen samenkomen.\n\nPas als meerdere treinen en leveranciers één systeem op één datum moeten opleveren, zoals bij het netbesturingssysteem, komt de Solution Train erbij, de laag boven meerdere treinen uit de les over de configuraties.',
      ],
      pictures: [
        {
          id: 'pm.scaled.hybridgov.evidence',
          after: 3,
          alt: 'Tabel die een poort op documenten naast een poort op bewijs zet: wat ligt er, wat telt en waar komt het vandaan.',
        },
      ],
      example: {
        kind: 'faded',
        text: 'Poort 3 van Maasveld, pilot akkoord, heeft een checklist van 36 documenten, 3 weken werk om ze rond te krijgen. De demo’s van de iteraties worden bij de poort niet gebruikt.\n\nTijdens de SAT bleek dat de regelaar bij lage temperatuur opnieuw opstart. Een monteur had dat in de demo van iteratie 3 al gemeld, maar het stond nergens in de poortdocumenten.',
        ask: 'Wat verander je aan poort 3 en aan de koppeling tussen demo’s en poort, en wat laat je staan?',
        reveal: 'De poort meet compleetheid van documenten in plaats van bewijs. Voorstel: criteria op resultaten van de typetest en de SAT, weggenomen risico’s en reacties van de controlekamer, en de documenten beperken tot wat de wet of de beslissing nodig heeft. De demo’s worden de bron van bewijs: een melding zoals die van de monteur komt op een risicolijst die bij de poort verplicht besproken wordt. De beslissing blijft bij de Business Owners en asset management. Zo wordt Water-Scrum-Fall een echte hybride.',
      },
      said: 'Wat je hoort van een projectleider: “We doen iteraties, en na elke iteratie vul ik het poortdossier verder in. Niemand leest de demo’s.”',
      recall: [
        {
          kind: 'best',
          q: 'Bij de SAT van het pilotstation in week 22 blijft één fout in de firmware open; de andere tests slagen. Herstel duurt twee weken, maar de bestelling van de serie moet nu de deur uit om golf 1 in week 40 te halen. Wat is de beste beslissing bij poort 3?',
          options: [
            'Een voorwaardelijke go: de serie bestellen, met de fix vóór golf 1 aangetoond',
            'De poort aanhouden tot de firmwarefout is hersteld en de SAT opnieuw is gedaan',
            'Golf 1 schrappen en de uitrol opnieuw ontwerpen',
            'Doorgaan en de fout later in een PI oplossen',
          ],
          answer: 'Een voorwaardelijke go: de serie bestellen, met de fix vóór golf 1 aangetoond',
          close: 'De poort aanhouden tot de firmwarefout is hersteld en de SAT opnieuw is gedaan',
          why: 'Firmware laad je ook na de bestelling nog, dus de voorwaardelijke go houdt de serie op schema en vraagt toch bewijs vóór golf 1. Raakt de fout de hardware of de veiligheid, dan wint aanhouden: dat herstel je na de bestelling niet meer.',
        },
        {
          q: 'Een stuurgroep vraagt bij elke poort alleen of het ontwerpdossier compleet is, terwijl de teams al een jaar in PI’s werken. Wat zegt dat over de aanpak?',
          options: [
            'Een zuivere hybride: de poorten blijven en de teams werken agile',
            'Water-Scrum-Fall: wat de teams leren, bereikt de beslissing niet',
            'Pure agile, want de teams werken immers in PI’s',
            'Een Solution Train, omdat er een stuurgroep boven de trein zit',
          ],
          answer: 'Water-Scrum-Fall: wat de teams leren, bereikt de beslissing niet',
          why: 'Agile in het midden en een poort op documenten is precies Water-Scrum-Fall. In een echte hybride beslist de poort op bewijs uit de iteraties.',
        },
        {
          q: 'Een manager wil ook voor het Aansluitportaal poorten invoeren, “voor de zekerheid”. Het portaal is pure software die elke iteratie bij te sturen is. Wat is je reactie?',
          options: [
            'Akkoord, poorten kosten weinig en geven de directie houvast',
            'Poorten invoeren, maar met minder documenten dan bij het station',
            'Vragen welke onomkeerbare beslissing een poort daar zou nemen',
            'Een poort per PI invoeren, zodat ze samenvallen met het ritme',
          ],
          answer: 'Vragen welke onomkeerbare beslissing een poort daar zou nemen',
          why: 'Een poort is voor dure, onomkeerbare beslissingen. Neemt hij die niet, dan is hij overbodig en kost hij tijd. Minder documenten of een poort per PI laat dat probleem bestaan.',
        },
        {
          kind: 'best',
          q: 'De Business Owners willen golf 3, dertig weken verder, nu al in detail plannen om zekerheid te hebben. De trein plant tien weken per keer. Wat is de beste reactie?',
          options: [
            'Golf 3 nu al tot op de dag in detail plannen en per PI bijwerken',
            'Golf 3 als mijlpaal met criteria vastleggen, detail volgt per PI',
            'Pas plannen als golf 2 klaar is, anders blijft het vooral gokken',
            'Golf 3 aan de leverancier uitbesteden met een vaste datum',
          ],
          answer: 'Golf 3 als mijlpaal met criteria vastleggen, detail volgt per PI',
          close: 'Golf 3 nu al tot op de dag in detail plannen en per PI bijwerken',
          why: 'Rolling wave planning geeft zekerheid over wat vast staat, de mijlpaal en de criteria, en laat het detail volgen. Nu al in detail plannen kan als de uitrol voorspelbaar is, maar dertig weken vooruit blijft dat een schijnzekerheid.',
        },
      ],
      situation: {
        scene: 'Je presenteert je analyse aan Marloes van Dijk en Leon Bakker. Marloes, Business Owner, zegt: “Je zegt dat onze poort papierwerk is geworden. Maar ik moet toch kunnen beslissen voordat Maasveld 200 stations bestelt?”',
        ask: 'Hoe beantwoord je haar?',
        model: '“Zeker, die beslissing blijft bij jou en asset management. Mijn voorstel is dat je bij die poort niet 36 documenten krijgt, maar antwoord op drie vragen: wat is bewezen met tests en de controlekamer, welke risico’s staan nog open, en wat kost wachten? Het bewijs komt uit de demo’s, die er al zijn. Dan beslis je op betere informatie, en sneller.”',
        rubric: [
          'Bevestigt dat de beslissing bij haar blijft',
          'Stelt bewijsgerichte poortcriteria voor',
          'Koppelt de poort aan de demo’s als bron van bewijs',
        ],
        pushback: {
          lines: [
            '“Die documenten zijn er niet voor niets. De toezichthouder wil ze zien.”',
            '“Drie vragen klinkt te simpel voor 200 stations.”',
          ],
          model: '“Wat de wet of de toezichthouder eist, blijft. De rest wordt nu vooral voor de poort gemaakt en daarna niet meer gelezen. En de drie vragen zijn simpel, de antwoorden niet: daar zit het echte werk van de teams achter, met testgegevens. Liever drie goede antwoorden dan 36 documenten die niemand leest.”',
          rubric: [
            'Houdt wat wettelijk nodig is',
            'Laat zien dat eenvoudige vragen stevig bewijs vragen',
            'Benoemt de verspilling van ongelezen documenten',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden aan een Business Owner uit hoe je een poort op bewijs inricht zonder in Water-Scrum-Fall te vallen.',
      terms: [
        { term: 'Poortcriteria', def: 'Wat er bij een poort moet liggen om te beslissen; in een goede hybride bewijs, niet alleen documenten.' },
        { term: 'Voorwaardelijke go', def: 'Doorgaan bij een poort, op voorwaarde dat iets vóór een afgesproken moment alsnog wordt aangetoond.' },
        { term: 'Water-Scrum-Fall', def: 'Agile in het midden, maar eisen en budget vooraf vast en een lange test- en opleverfase erna (Dave West, Forrester, 2011).' },
        { term: 'Rolling wave planning', def: 'Dichtbij in detail plannen, verder weg grof, en bij elke planningsronde verfijnen.' },
      ],
    },
    {
      id: 'pm.scaled.options',
      gist: 'Nexus, LeSS en SAFe schalen Scrum op, elk met een eigen aanpak; het “Spotify-model” is een beschrijving, geen raamwerk.',
      title: 'Drie manieren om op te schalen',
      pre: [
        {
          q: 'Drie Scrum-teams van Maasveld bouwen samen het aanvraagportaal: Aansluitportaal, Aansluitproces en Koppelvlakken. Samenvoegen gaat telkens mis. Wat is de lichtste aanpassing die daar iets aan doet?',
          options: [
            'Een trein met een RTE, Business Owners en een portfoliolaag erboven',
            'De drie teams opheffen en één groot team vormen',
            'Elk team een eigen sprintlengte laten kiezen',
            'Een klein team dat elke sprint zorgt voor één werkend geheel',
          ],
          answer: 'Een klein team dat elke sprint zorgt voor één werkend geheel',
          why: 'Het probleem is samenvoegen, en daar is een klein integratieteam voor, zoals in Nexus. Een hele trein is te zwaar voor drie teams, en eigen sprintlengtes maken samenvoegen nog moeilijker.',
        },
      ],
      teach: [
        'Meerdere Scrum-teams op één product lopen vast op afhankelijkheden en op het samenvoegen van hun werk. Er zijn drie bekende antwoorden, en daarnaast een verhaal dat vaak voor een vierde wordt aangezien. Één ken je al: SAFe, met de trein.\n\nPer aanpak kijk je naar wat het toevoegt aan Scrum en waar het bij past.',
        'Nexus is de lichtste stap vanuit Scrum, van Ken Schwaber en Scrum.org. Het is bedoeld voor ongeveer drie tot negen Scrum-teams met één Product Owner en één backlog. Nieuw is een integratieteam, het Nexus Integration Team: de Product Owner, een Scrum Master en een paar ervaren mensen. Zij zorgen dat de teams elke sprint één werkend geheel opleveren.',
        'LeSS, Large-Scale Scrum, komt van Craig Larman en Bas Vodde. Het gaat de andere kant op: niets toevoegen, maar weglaten. Voor tot ongeveer acht teams geldt: één Product Owner, één backlog, één sprint voor alle teams. Het vraagt wel een omslag in de organisatie: teams die een klantwens van begin tot eind bouwen in plaats van één onderdeel.',
        'SAFe heeft de meeste structuur: de trein en de lagen daarboven, met een vast ritme, PI Planning en rollen boven de teams. Het “Spotify-model” hoort er niet bij: een beschrijving, geen raamwerk. Het beschrijft hoe Spotify in 2012 werkte, met squads (teams) en tribes (groepen squads). Zie het als inspiratie, geen recept; later in de module zie je waarom kopiëren riskant is.',
        'Welke past waar? Voor de drie teams van het aanvraagportaal, één product, passen Nexus of LeSS: drie teams, één Product Owner, geen aparte lagen. Voor de hele trein van acht teams past SAFe: veel teams, hardware en regelgeving, met Business Owners en een toezichthouder erbij, zoals Maasveld koos. Er is geen winnaar. Het hangt af van het aantal teams en van hoeveel verandering van de organisatie je wilt.',
      ],
      pictures: [
        {
          id: 'pm.scaled.options.map',
          after: 3,
          alt: 'Tabel met Nexus, LeSS, SAFe en het Spotify-model: wat elk toevoegt en waar het bij past.',
        },
      ],
      example: {
        kind: 'worked',
        text: 'Het aanvraagportaal van Maasveld heeft 3 teams van 8 mensen: 3 × 8 = 24 mensen. Dat valt binnen Nexus (3 tot 9 teams) en binnen LeSS (tot ongeveer 8 teams).\n\nDe hele trein heeft 8 teams: 8 × 8 + 4 = 68 mensen. Ook dat past nog net in LeSS, maar met vier mensen in een treinrol, Business Owners en een toezichthouder koos Maasveld SAFe.\n\nEen Nexus Integration Team voor het portaal telt bijvoorbeeld de Product Owner, een Scrum Master en 2 ervaren ontwikkelaars: 4 mensen, naast de 24 in de teams.',
      },
      said: 'Wat je hoort in de koffiehoek bij Maasveld: “Moeten we nu ook nog een andere methode kiezen, of is dat SAFe gewoon het enige?”',
      recall: [
        {
          q: 'Welke aanpak voegt een klein integratieteam toe dat elke sprint één werkend geheel bewaakt?',
          options: ['LeSS', 'Nexus', 'SAFe', 'Het Spotify-model'],
          answer: 'Nexus',
          why: 'Het Nexus Integration Team is de kern van Nexus. LeSS voegt niets toe maar laat weg, SAFe voegt een trein en lagen toe en het Spotify-model is een beschrijving.',
        },
        {
          q: 'Wat hoort bij LeSS voor drie teams die samen één product bouwen?',
          options: [
            'Een integratieteam dat per sprint één werkend geheel bewaakt',
            'Een trein met een RTE die de teams coacht',
            'Drie Product Owners met een eigen sprint per team',
            'Één Product Owner, één backlog en één sprint voor de drie',
          ],
          answer: 'Één Product Owner, één backlog en één sprint voor de drie',
          why: 'LeSS schaalt op door weg te laten: één van alles. Een integratieteam is het kenmerk van Nexus, en een RTE met een trein hoort bij SAFe.',
        },
        {
          q: 'Een directeur noemt het “Spotify-model” een raamwerk dat Maasveld kan invoeren. Wat klopt er niet aan?',
          options: [
            'Het is een beschrijving van Spotify uit 2012, geen raamwerk',
            'Het is bedoeld voor bedrijven die apps bouwen, niet voor netbeheer',
            'Het is een Nexus-variant met andere namen',
            'Het mag niet gebruikt worden zonder licentie van Spotify',
          ],
          answer: 'Het is een beschrijving van Spotify uit 2012, geen raamwerk',
          why: 'Het artikel beschreef hoe Spotify op dat moment werkte en was niet bedoeld als kopieerbaar raamwerk. Het probleem is dus niet de branche, en een Nexus-variant of een licentie bestaat er niet.',
        },
        {
          q: 'Maasveld wil voor acht teams vaste rollen boven de teams, elke tien weken een gezamenlijke planning met de Business Owners, en software die meeloopt met de poorten van de hardware. Welke aanpak levert die structuur?',
          options: [
            'SAFe, met de trein en de lagen erboven',
            'Nexus, omdat dat de lichtste aanpak is',
            'Een Nexus per drie teams, naast elkaar',
            'Het Spotify-model, omdat het bij veel teams past',
          ],
          answer: 'SAFe, met de trein en de lagen erboven',
          why: 'SAFe levert de trein, de rollen boven de teams en het vaste ritme met de Business Owners. Nexus past bij het aantal teams, maar voegt alleen een integratieteam toe; een Nexus per drie teams laat de afhankelijkheden tussen de groepjes liggen, en het Spotify-model is geen raamwerk.',
        },
      ],
      situation: {
        scene: 'De ICT-directeur van Maasveld vraagt je: “Voor de drie teams van het aanvraagportaal vind ik een hele SAFe-trein zwaar. Wat zijn de alternatieven?”',
        ask: 'Wat zeg je?',
        model: '“Twee lichtere, allebei vanuit Scrum. Nexus: één Product Owner en één backlog, met een klein integratieteam dat elke sprint één werkend geheel bewaakt. LeSS: één Product Owner, één backlog en één sprint voor de drie, wel met teams die een klantwens van begin tot eind bouwen. Welke past, hangt af van wat jullie nu het meest hindert: samenvoegen of afhankelijkheden.”',
        rubric: [
          'Noemt Nexus en LeSS met hun kern in gewone woorden',
          'Past ze toe op drie teams op één product',
          'Koppelt de keuze aan het probleem dat het meest hindert',
        ],
        pushback: {
          lines: [
            '“Waarom niet gewoon het Spotify-model? Dat doen ze overal.”',
            '“Als we later meer teams krijgen, moeten we dan niet nu al SAFe kiezen?”',
          ],
          model: '“Het Spotify-model is een beschrijving uit 2012, geen raamwerk, dus er is niets om in te voeren. Je kunt er ideeën uit halen, meer niet. En groei komt in een andere vorm dan je verwacht. Begin lichter, en voeg structuur toe als er een probleem is dat je met de huidige aanpak niet oplost.”',
          rubric: [
            'Legt uit dat het Spotify-model geen raamwerk is',
            'Wijst op ideeën die bruikbaar zijn zonder het etiket',
            'Kiest klein beginnen boven vooraf alles inrichten',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat Nexus, LeSS en SAFe elk toevoegen aan Scrum, en waarom het Spotify-model daar niet bij hoort.',
      terms: [
        { term: 'Nexus', def: 'Raamwerk van Ken Schwaber en Scrum.org voor ongeveer drie tot negen Scrum-teams die samen één product leveren.' },
        { term: 'Nexus Integration Team', def: 'Product Owner, Scrum Master en enkele ervaren leden die zorgen dat de Nexus elke sprint één werkend geheel oplevert.' },
        { term: 'LeSS', def: 'Large-Scale Scrum van Craig Larman en Bas Vodde: Scrum voor tot ongeveer acht teams, met één Product Owner, backlog en sprint.' },
        { term: 'Spotify-model', def: 'Beschrijving uit 2012 van hoe Spotify werkte, met squads en tribes; geen raamwerk. Een squad is een team, een tribe een groep squads.' },
      ],
    },
    {
      id: 'pm.scaled.less',
      gist: 'In LeSS en Nexus plannen teams samen en leveren ze één werkend geheel; feature teams halen de overdrachten tussen teams weg.',
      title: 'Één backlog, één sprint: LeSS en Nexus in de praktijk',
      pre: [
        {
          q: 'De drie teams van het aanvraagportaal willen één wens bouwen, “Aanvrager krijgt een melding bij congestie”, die langs alle drie loopt. Hoeveel overdrachten tussen teams zijn er als elk een eigen stuk bouwt?',
          number: 2,
          tolerance: 0.1,
          unit: 'overdrachten',
          why: 'Drie teams achter elkaar geven twee overdrachten: van het eerste naar het tweede en van het tweede naar het derde. Een team dat de wens van begin tot eind bouwt, heeft er geen.',
        },
      ],
      teach: [
        'Één sprint voor drie teams werkt in LeSS zo. Eerst Sprint Planning One: vertegenwoordigers van de drie teams kiezen samen met de Product Owner welke backlogitems elk team oppakt, en zoeken gedeeld werk. Daarna houdt elk team, meestal tegelijk, Sprint Planning Two over hoe ze het doen.\n\nAan het eind is er één gezamenlijke Definition of Done en één werkend geheel.',
        'Nieuw ten opzichte van gewone Scrum is de Overall Retrospective: de verbetersessie voor het hele systeem. Na de retrospectives van de teams komen de Product Owner, de Scrum Masters, vertegenwoordigers van de teams en eventuele managers samen voor de problemen tussen de teams.\n\nBoven acht teams is er LeSS Huge: het product wordt opgedeeld in requirement areas, klantgebieden, elk met een Area Product Owner.',
        'Nexus houdt de teams meer los van elkaar en voegt events toe. In Cross-Team Refinement verfijnen de teams samen het werk en zoeken ze afhankelijkheden vóórdat die in de sprint opduiken. Nexus Sprint Planning stemt het werk af. In de Nexus Daily Scrum kijken vertegenwoordigers naar het geïntegreerde resultaat.\n\nÉén Nexus Sprint Review laat het geheel zien in plaats van drie losse stukken.',
        'Het Nexus Integration Team zorgt dat elke sprint één Integrated Increment oplevert: het werkende geheel van wat alle teams maakten. Het doet niet per se zelf het integratiewerk, maar zorgt dat het gebeurt, met gereedschap, afspraken en coaching.\n\nBij Maasveld bestaat het uit de Product Owner, een Scrum Master en twee ervaren ontwikkelaars.',
        'LeSS vraagt feature teams: teams die een klantwens van begin tot eind bouwen, door alle lagen. Het tegendeel is een component team, dat één onderdeel bouwt, zoals alleen de koppelingen. Bij Maasveld is Koppelvlakken zo’n team, en de melding bij congestie loopt langs Koppelvlakken, Aansluitproces en Aansluitportaal.\n\nFeature teams verminderen overdrachten maar vragen een omslag: specialisten verspreiden zich en managers verliezen hun rol als planner. Nexus vraagt dat minder.',
      ],
      pictures: [
        {
          id: 'pm.scaled.less.teams',
          after: 4,
          alt: 'Raster dat per bouwstuk van een klantwens laat zien welk team het bouwt bij componentteams en bij een featureteam.',
        },
      ],
      example: {
        kind: 'worked',
        text: 'Het aanvraagportaal telt 3 teams van 8 mensen, dus 3 × 8 = 24 mensen: gewone LeSS, geen LeSS Huge.\n\nDe wens “Aanvrager krijgt een melding bij congestie” heeft drie bouwstukken: de koppeling met het netmodel, de aanvraagflow en het scherm. Met componentteams bouwen er 3 teams elk een stuk, met 2 overdrachten en 3 backlogs. Een feature team doet het met één team: hetzelfde team bouwt de koppeling, de aanvraagflow en het scherm, dus 0 overdrachten.\n\nDe Overall Retrospective is niet voor alle 24 mensen: de Product Owner, de 3 Scrum Masters en 1 vertegenwoordiger per team zijn er samen 1 + 3 + 3 = 7.',
      },
      said: 'Wat je hoort van een ontwikkelaar van Koppelvlakken: “Ik ben specialist in de koppeling met het netmodel. Moet ik nu ook schermen gaan bouwen?”',
      recall: [
        {
          q: 'Na een sprint blijkt dat de melding bij congestie bleef hangen tussen Koppelvlakken en Aansluitproces. Elk team heeft zijn eigen retrospective al gehouden. Waar bespreek je dit in LeSS?',
          options: [
            'In de Overall Retrospective, na de teamretrospectives',
            'In de retrospective van Koppelvlakken, waar het misging',
            'In Sprint Planning Two van de twee teams samen',
            'In de Sprint Review, met de belanghebbenden erbij',
          ],
          answer: 'In de Overall Retrospective, na de teamretrospectives',
          why: 'De Overall Retrospective volgt op de teamretrospectives en is er voor problemen tussen de teams. Een teamretrospective ziet maar één kant van de overdracht, en Sprint Planning Two gaat over hoe één team zijn werk doet.',
        },
        {
          q: 'In LeSS beginnen de drie teams aan de sprint. Wat gebeurt er in Sprint Planning One?',
          options: [
            'Elk team plant zijn eigen werk zonder de andere teams',
            'De Product Owner verdeelt het werk zonder overleg met teams',
            'Vertegenwoordigers kiezen met de Product Owner wat elk team doet',
            'De drie teams houden samen een terugblik op de vorige sprint',
          ],
          answer: 'Vertegenwoordigers kiezen met de Product Owner wat elk team doet',
          why: 'In Sprint Planning One kiezen vertegenwoordigers van de teams samen met de Product Owner welke items elk team pakt. Het hoe volgt in Sprint Planning Two, per team.',
        },
        {
          q: 'Alle drie de teams zeggen dat hun deel af is, maar het geheel werkt niet. Wie zorgt in Nexus dat er elke sprint een werkend geheel is?',
          options: [
            'Het Nexus Integration Team, met het Integrated Increment als doel',
            'De Product Owner, die de volgorde van de backlog bepaalt',
            'De teams afzonderlijk, ieder met een eigen Scrum Master en backlog',
            'De Area Product Owner van het deel dat niet werkt',
          ],
          answer: 'Het Nexus Integration Team, met het Integrated Increment als doel',
          why: 'Het Nexus Integration Team is verantwoordelijk voor één werkend geheel per sprint. De Product Owner ordent het werk maar bewaakt de integratie niet alleen, teams die elk hun eigen deel afmaken zijn juist het probleem, en een Area Product Owner hoort bij LeSS Huge.',
        },
        {
          q: 'De melding bij congestie loopt langs Koppelvlakken, Aansluitproces en Aansluitportaal en blijft in de overdracht hangen. Wat lost dat het meest rechtstreeks op?',
          options: [
            'Meer overleg tussen de drie teams in een wekelijkse sessie',
            'Een feature team dat de wens van begin tot eind bouwt',
            'Een derde Scrum Master die de overdrachten bewaakt',
            'Een langere sprint, zodat er meer tijd is voor de overdracht',
          ],
          answer: 'Een feature team dat de wens van begin tot eind bouwt',
          why: 'Een feature team haalt de overdrachten weg in plaats van ze beter te beheren. Meer overleg en een extra Scrum Master laten de afhankelijkheid bestaan.',
        },
      ],
      situation: {
        scene: 'Je loopt mee bij het aanvraagportaal van Maasveld. De teamleider van Koppelvlakken hoort dat jullie LeSS bespreken en zegt: “Feature teams? Dan raakt mijn specialisme versnipperd over drie teams.”',
        ask: 'Hoe ga je in op zijn zorg?',
        model: '“Terecht punt: specialisme mag niet verdwijnen. In feature teams zit jouw kennis verspreid, maar je kunt een gemeenschap houden waar de koppelingsspecialisten samen standaarden en lastige problemen bespreken. Wat verandert, is dat een wens niet meer twee overdrachten wacht. Zullen we kijken hoeveel van jullie werk nu wacht op de andere twee teams?”',
        rubric: [
          'Neemt de zorg over specialisme serieus',
          'Biedt een concrete manier om kennis te bundelen',
          'Laat met gegevens uit de praktijk zien wat het oplevert',
        ],
        pushback: {
          lines: [
            '“Een schermenbouwer die koppelingen doet? Dat wordt kwaliteitsverlies.”',
            '“Mijn mensen willen bij elkaar zitten. Daarom werken ze hier.”',
          ],
          model: '“Niet iedereen hoeft alles te kunnen. Elk team heeft een of twee koppelingsspecialisten, die de rest genoeg leren om mee te helpen. En dat bij elkaar zitten is waardevol, daar ga ik niet aan voorbij. Laten we het met één team proberen en samen kijken wat het met kwaliteit en doorlooptijd doet.”',
          rubric: [
            'Corrigeert het misverstand dat iedereen alles moet kunnen',
            'Erkent de sociale kant van zijn zorg',
            'Stelt een kleine, omkeerbare proef voor',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe een sprint met drie teams verloopt in LeSS en in Nexus.',
      terms: [
        { term: 'Sprint Planning One', def: 'Eerste deel van de sprintplanning in LeSS: vertegenwoordigers van alle teams verdelen met de Product Owner de backlogitems.' },
        { term: 'Overall Retrospective', def: 'Verbetersessie in LeSS na de teamretrospectives, voor de problemen tussen de teams en in het hele systeem.' },
        { term: 'Cross-Team Refinement', def: 'Event in Nexus waarin teams samen het werk verfijnen en afhankelijkheden zoeken voordat die in de sprint opduiken.' },
        { term: 'Integrated Increment', def: 'Het werkende geheel van wat alle teams van een Nexus in de sprint maakten.' },
        { term: 'Feature team', def: 'Team dat een klantwens van begin tot eind bouwt, door alle technische lagen heen.' },
        { term: 'Component team', def: 'Team dat één technisch onderdeel bouwt; elke klantwens loopt dan langs meerdere teams.' },
      ],
    },
    {
      id: 'pm.scaled.descale',
      gist: 'Verminder eerst de afhankelijkheden voordat je coördinatie toevoegt; wie alleen namen kopieert, verandert niets aan wie beslist.',
      title: 'Eerst minder afhankelijkheden, dan pas coördineren',
      pre: [
        {
          q: 'Digitaal Net heeft veel overleg nodig omdat bijna elke wens langs het team Koppelvlakken loopt. Wat pakt de oorzaak aan in plaats van het gevolg?',
          options: [
            'Een extra overleg per week tussen de teams en Koppelvlakken',
            'Een tweede RTE die de afhankelijkheden bewaakt',
            'De koppelingen laten bouwen door de teams die ze nodig hebben',
            'Een groter bord om de afhankelijkheden op te plakken',
          ],
          answer: 'De koppelingen laten bouwen door de teams die ze nodig hebben',
          why: 'Minder afhankelijkheden is de oorzaak aanpakken. Overleg, een RTE en een bord maken de afhankelijkheid beter zichtbaar of beheersbaar, maar de wacht blijft.',
        },
      ],
      teach: [
        'Opschalen kent twee manieren om afhankelijkheden aan te pakken: beter coördineren, met borden, overleg en een RTE zoals in SAFe, of er minder hebben. Dat laatste heet descaling, het idee achter LeSS. Minder te coördineren is beter dan beter coördineren.\n\nDe stappen: afhankelijkheden vinden, ze verminderen, wat overblijft coördineren en bijsturen. Verminderen gaat met feature teams en een eenvoudiger architectuur.',
        'De wet van Conway, van Melvin Conway uit 1968, zegt waarom: organisaties ontwerpen systemen die de communicatiestructuur van de organisatie kopiëren. Een systeem met drie afdelingen krijgt drie naden. Teamindeling is dus ook ontwerp. Wil je een systeem met minder naden, zet dan de mensen die samen iets werkends opleveren in één team.',
        'Bij Maasveld bouwt Koppelvlakken de koppelingen met GIS, netmodel en werkbeheer voor alle teams. Dat is efficiënt voor de specialisten maar elke wens loopt er langs. Descalen kan: laat elk team zijn eigen koppeling bouwen, met een kleine gemeenschap van specialisten die de standaarden bewaakt. Dat kost iets, want specialisme versnippert en dubbel werk ligt op de loer.',
        'Het Spotify-verhaal is vooral een waarschuwing. Het artikel van Henrik Kniberg en Anders Ivarsson (2012) beschreef zelf een momentopname, geen model om te kopiëren. Chapters zijn vakgroepen binnen een tribe, guilds vrijwillige gemeenschappen; wie in een squad werkt, heeft zijn lijnmanager in de chapter, dus een matrixorganisatie. Oud-medewerker Jeremiah Lee betoogde in 2020 dat het model ook bij Spotify zelf meer ideaal dan dagelijkse praktijk was, en dat een matrix snel onduidelijk maakt wie waarover beslist.',
        'Dat is ook de valkuil van kopiëren: de namen veranderen, het beslissen niet. Een holding die haar vier ICT-afdelingen “tribes” noemt, met dezelfde managers en dezelfde manier van taken uitdelen, heeft niets gedescaled.\n\nBruikbaar blijft: kleine teams met een duidelijke missie en kennisgemeenschappen over teams heen. Een scherpe vraag: welk probleem wil je oplossen?',
      ],
      pictures: [
        {
          id: 'pm.scaled.descale.order',
          after: 2,
          alt: 'Stroom van vier stappen: afhankelijkheden vinden, ze verminderen, wat overblijft coördineren en bijsturen.',
        },
      ],
      example: {
        kind: 'faded',
        text: 'De holding waar Maasveld onder valt voert “het Spotify-model” in voor haar ICT. Na een halfjaar zie je dit.\n\nDe vier oude afdelingen heten nu tribes, met dezelfde managers. Teams heten squads maar krijgen hun taken nog steeds van de afdelingsmanager.\n\nChapter leads zijn benoemd, maar niemand weet of zij of de tribe lead beslist over prioriteiten. De guilds kwamen twee keer bij elkaar en zijn daarna gestopt.',
        ask: 'Wat is er misgegaan, en wat pak je als eerste aan?',
        reveal: 'Alleen de namen zijn veranderd: dezelfde managers en dezelfde manier van taken uitdelen, dus er is niets gedescaled. De matrix is onduidelijk, de bekende valkuil van een matrix zonder heldere zeggenschap. Eerst: per squad een duidelijke missie en één persoon die over prioriteiten beslist, en vastleggen wat de chapter lead wel en niet doet. Daarna kijken welke afhankelijkheden blijven en die coördineren. Guilds zijn vrijwillig; dat ze stoppen is niet erg zolang er een plek is om vakkennis te delen.',
      },
      said: 'Wat je hoort bij de koffieautomaat van de holding: “Ik zit nu in squad Delta van tribe Noord. Maar mijn baas is nog steeds Henk.”',
      recall: [
        {
          kind: 'best',
          q: 'Koppelvlakken is een knelpunt voor de teams van Digitaal Net. De Product Owners willen de specialisten bij elkaar houden voor de kwaliteit. Wat is de beste eerste stap om het knelpunt aan te pakken?',
          options: [
            'Een proef: één team bouwt zijn eigen koppeling zelf',
            'Een extra planningsbord met de koppelingen erop',
            'De specialisten over de teams verdelen en Koppelvlakken opheffen',
            'Een SAFe-laag toevoegen die de koppelingen coördineert',
          ],
          answer: 'Een proef: één team bouwt zijn eigen koppeling zelf',
          close: 'De specialisten over de teams verdelen en Koppelvlakken opheffen',
          why: 'Een proef verlaagt de afhankelijkheid en laat zien wat het specialisme kost. Meteen opheffen kan als het bewijs er al ligt, maar het versnippert de specialisten voordat je weet of dat werkt.',
        },
        {
          q: 'Een holding hernoemt haar afdelingen tot tribes en haar teams tot squads, met dezelfde managers en dezelfde taakverdeling. Wat voorspelt de wet van Conway voor de systemen die ze bouwt?',
          options: [
            'Minder naden, want de nieuwe namen maken de teams echt zelfsturend',
            'Meer naden, want de squads bouwen eigen onderdelen',
            'Dezelfde naden als nu, want wie met wie praat is gelijk gebleven',
            'Geen verandering te voorspellen, want de wet gaat over code',
          ],
          answer: 'Dezelfde naden als nu, want wie met wie praat is gelijk gebleven',
          why: 'Conway koppelt het systeem aan de communicatiestructuur. Verandert alleen de naam en blijft wie met wie praat en beslist gelijk, dan blijven de naden. De wet gaat over organisaties, niet alleen over code.',
        },
        {
          q: 'Een klant wil squads en chapters invoeren en wijst op het Spotify-artikel. Welke les uit het Spotify-artikel en de kritiek van Jeremiah Lee (2020) neem je als adviseur mee?',
          options: [
            'Squads van acht mensen zijn te klein om iets op te leveren',
            'Chapters werken beter zonder lijnmanager en zonder chapter lead',
            'Het was een momentopname: leg eerst vast wie waarover beslist',
            'Guilds moeten verplicht zijn en een vaste agenda hebben om te slagen',
          ],
          answer: 'Het was een momentopname: leg eerst vast wie waarover beslist',
          why: 'Het artikel noemde zichzelf een momentopname, en Lee wees op het gevaar van een matrix waarin niet duidelijk is wie waarover beslist. Wie het model kopieert, legt dat eerst vast. Over de grootte van squads of verplichte guilds zeggen ze niets.',
        },
        {
          q: 'Een collega zegt dat de trein elke afhankelijkheid zichtbaar maakt en dat descaling dus overbodig is. Wat is het sterkste tegenargument?',
          options: [
            'Zichtbaar maken haalt de wacht niet weg, verminderen wel',
            'SAFe staat descaling niet toe, dus het past er niet in',
            'Descaling is goedkoper, dus beter dan coördineren',
            'Zichtbaar maken kost te veel tijd in PI Planning',
          ],
          answer: 'Zichtbaar maken haalt de wacht niet weg, verminderen wel',
          why: 'Coördineren maakt afhankelijkheden beheersbaar, maar het team wacht nog steeds. Descaling is niet altijd beter: het kost specialisme, en SAFe sluit het niet uit.',
        },
      ],
      situation: {
        scene: 'De ICT-directeur van de holding wil alle afdelingen tribes noemen en vraagt je het plan uit te rollen. Hij zegt: “Iedereen kent het Spotify-model, dus de mensen snappen het meteen.”',
        ask: 'Wat zeg je, zonder zijn enthousiasme te smoren?',
        model: '“Goed dat je iets wilt veranderen. Voordat we namen kiezen: welk probleem los je op? Wachten teams op elkaar, dan helpt het verminderen van afhankelijkheden. Het artikel zelf beschreef een momentopname, en een oud-medewerker betoogde later dat het model ook bij Spotify meer ideaal dan praktijk was. Laten we de ideeën gebruiken, niet het etiket.”',
        rubric: [
          'Begint bij het probleem in plaats van de oplossing',
          'Koppelt bruikbare ideeën aan concrete problemen',
          'Noemt de bekende valkuilen zonder te preken',
        ],
        pushback: {
          lines: [
            '“Maar het werkt bij Spotify toch? Ze zijn enorm gegroeid.”',
            '“Mijn mensen vinden die namen leuk. Dat geeft energie.”',
          ],
          model: '“Spotify groeide, maar het artikel noemde zichzelf een momentopname, en groei bewijst niet dat juist dit model de oorzaak was. Namen mogen, als ze energie geven. Mijn zorg is alleen dat de namen veranderen en het beslissen niet. Laten we per team vastleggen wie over prioriteiten beslist.”',
          rubric: [
            'Nuanceert het succesverhaal met wat bekend is',
            'Laat de namen toe, maar richt zich op de inhoud',
            'Stelt een concrete eerste stap voor',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit waarom je eerst afhankelijkheden vermindert en pas daarna coördineert, met een voorbeeld van Maasveld.',
      terms: [
        { term: 'Descaling', def: 'Eerst afhankelijkheden verminderen, met feature teams en eenvoudiger architectuur, voordat je coördinatie toevoegt.' },
        { term: 'Wet van Conway', def: 'Organisaties ontwerpen systemen die de communicatiestructuur van de organisatie kopiëren (Melvin Conway, 1968).' },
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
          q: 'Een agile coach zegt in de stuurgroep van Maasveld: “SAFe is gewoon waterval in een agile jasje.” Wat is de beste reactie van een adviseur?',
          options: [
            'Hem gelijk geven: SAFe is geen goed idee',
            'Vragen waar hij dat aan ziet, en dat zelf nagaan',
            'Hem tegenspreken: SAFe werkt als je het goed doet',
            'Het onderwerp laten rusten tot de volgende stuurgroep',
          ],
          answer: 'Vragen waar hij dat aan ziet, en dat zelf nagaan',
          why: 'De kritiek heeft echte punten, maar of ze opgaan hangt af van hoe SAFe is ingevoerd. Zoek het bewijs in de organisatie zelf.',
        },
      ],
      teach: [
        'Kritiek op SAFe is zo oud als SAFe. In 2013 schreef Ken Schwaber, mede-bedenker van Scrum, een scherp blog met de titel “unSAFe at any speed”. In 2018 sprak Martin Fowler, een van de opstellers van het Agile Manifesto, over het Agile Industrial Complex: een industrie die methodes aan mensen oplegt in plaats van teams zelf te laten kiezen.',
        'De meest gehoorde punten: SAFe is groot en voegt veel rollen toe boven de teams. Het wordt vaak van bovenaf ingevoerd, wat botst met het agile idee van zelfsturing. PI Planning kan een mini-waterval worden als het plan voor tien weken als belofte wordt behandeld. En er zit een groot certificeringsbedrijf achter, wat critici een belangenconflict vinden: wie het raamwerk verkoopt, beoordeelt ook of het werkt.',
        'De eerlijke tegenkant: in grote organisaties met veel afhankelijkheden, vaak met hardware, regelgeving en leveranciers, helpt een vast ritme en een gezamenlijke planning. SAFe geeft managers een duidelijke rol, wat invoering makkelijker maakt dan aanpakken die managers vooral wegdenken.\n\nHet bewijs is wel mager. Een literatuuroverzicht uit 2018 van Putta, Paasivaara en Lassenius vond vooral positieve ervaringen, maar de meeste bronnen waren ervaringsverslagen buiten de wetenschap, en een deel kwam van SAFe-partijen zelf.',
        'Bij Maasveld komt dat samen. De afhankelijkheden zijn echt: acht teams, een leverancier, een toezichthouder. Dat pleit voor SAFe. Maar wie vooral coördineert zonder afhankelijkheden te verminderen, bouwt aan de organisatie. De vraag is dus niet SAFe of niet, maar welk deel van het raamwerk een probleem oplost dat je hebt, en welk deel alleen vorm is.',
        'De grootste valkuil is een cargo cult: de vormen kopiëren, zoals borden, events en titels, zonder de werking erachter. Dat kan met elk raamwerk.\n\nOordeel op wat je ziet. Komen teams zelf tot hun plan? Wordt er elke iteratie iets werkends geïntegreerd en getoond? Verandert het plan als er iets geleerd wordt? Een scherpe vraag: wat hebben jullie de laatste PI geleerd dat het plan veranderde?',
      ],
      example: {
        kind: 'faded',
        text: 'Je beoordeelt na een jaar de SAFe-invoering bij Maasveld. Je ziet drie dingen.\n\nPI Planning wordt gehouden, maar de features en datums staan vooraf vast in een jaarplan van de directie.\n\nDe confidence vote is altijd 4 of hoger; wie een 2 steekt, wordt na afloop door zijn manager aangesproken.\n\nElke iteratie wordt wel een werkend, geïntegreerd systeem getoond in de System Demo, en twee keer leidde dat tot een andere volgorde van features.',
        ask: 'Welke kritiekpunten op SAFe gaan hier op, en wat werkt wel?',
        reveal: 'Het jaarplan van de directie maakt PI Planning tot een formaliteit: de mini-waterval die critici noemen. De confidence vote is geen echte stemming meer als een lage stem gevolgen heeft; het plan is dan van bovenaf opgelegd. Wat wel werkt: elke iteratie een geïntegreerd systeem tonen en het plan twee keer aanpassen op wat er geleerd werd. Advies: houd die integratie en demo, en geef de teams echte ruimte in het plan, met veiligheid om twijfel te uiten.',
      },
      said: 'Wat je hoort van een senior ontwikkelaar: “We hebben SAFe, dus we zijn agile. Staat in het jaarverslag.”',
      recall: [
        {
          q: 'Bij Maasveld geven de teams bij de confidence vote steeds een 4 of 5, en wie een 2 steekt, wordt achteraf aangesproken. Welk kritiekpunt op SAFe klopt hier het meest?',
          options: [
            'Het is een zwaar raamwerk met veel extra rollen boven de teams',
            'PI Planning wordt een formaliteit als het plan van boven komt',
            'De certificering belemmert dat teams hun werkwijze kiezen',
            'Er is te weinig bewijs dat het werkt, dus er mag niets mee',
          ],
          answer: 'PI Planning wordt een formaliteit als het plan van boven komt',
          why: 'Een stemming zonder veilige lage cijfers laat zien dat het plan van boven komt. Dat is de mini-waterval die critici noemen; zwaarte, certificering en bewijs zeggen hier niets over.',
        },
        {
          q: 'De agile coach zegt dat het bewijs voor SAFe overtuigt, want de meeste gepubliceerde ervaringen zijn positief. Wat mist er in dat argument?',
          options: [
            'Dat de meeste gepubliceerde ervaringen over software gaan, niet over hardware',
            'Dat een literatuuroverzicht niets kan onderbouwen',
            'Dat een deel van de positieve bronnen van SAFe-partijen zelf komt',
            'Dat de ervaringen te oud zijn om nog te gelden',
          ],
          answer: 'Dat een deel van de positieve bronnen van SAFe-partijen zelf komt',
          why: 'In het overzicht uit 2018 kwam een deel van de bronnen van SAFe-partijen zelf, en wie het verkoopt is geen onafhankelijke bron. Dat maakt het bewijs mager, niet waardeloos.',
        },
        {
          kind: 'best',
          q: 'Na een jaar ziet de stuurgroep van Maasveld weinig verbetering. De agile coach wil stoppen met SAFe, de RTE wil doorgaan. Wat is de beste volgende stap voor een adviseur?',
          options: [
            'Nagaan welk deel een echt probleem oplost en welk deel alleen vorm is',
            'Nu om een besluit vragen, anders blijft de organisatie maanden hangen',
            'De coach laten bewijzen dat SAFe in zijn praktijk niet werkt',
            'De RTE laten uitleggen waarom het in zijn ogen wel werkt',
          ],
          answer: 'Nagaan welk deel een echt probleem oplost en welk deel alleen vorm is',
          close: 'Nu om een besluit vragen, anders blijft de organisatie maanden hangen',
          why: 'Beide kanten hebben een punt, en de waarneming laat zien waar. Een besluit nu kan nodig zijn als de kosten oplopen, maar zonder die waarneming kies je op meningen.',
        },
        {
          q: 'Bij Maasveld staan de borden, events en titels er, maar het plan verandert nooit door wat teams leren. Hoe noem je dat, en wat vraag je als eerste?',
          options: [
            'Cargo cult; wat de laatste PI het plan deed veranderen',
            'Water-Scrum-Fall; wat de poortcriteria zijn',
            'Descaling; hoeveel afhankelijkheden er nog zijn',
            'Agile Industrial Complex; wie de training verkocht heeft',
          ],
          answer: 'Cargo cult; wat de laatste PI het plan deed veranderen',
          why: 'De vormen zijn gekopieerd zonder de werking: een cargo cult. De vraag of het plan verandert op wat er geleerd is, toetst de werking. De andere begrippen gaan over poorten, afhankelijkheden en gezag.',
        },
      ],
      situation: {
        scene: 'In de stuurgroep van Maasveld zegt een externe agile coach: “SAFe is waterval in een agile jasje, we moeten ermee stoppen.” Sanne Willemsen, de RTE, kijkt jou aan en zegt: “Jij hebt het een halfjaar meegemaakt. Wat vind jij?”',
        ask: 'Hoe geef je een eerlijk, onderbouwd antwoord?',
        model: '“Allebei hebben een punt. Ik zie dat de features vooraf in het jaarplan staan, en dan is PI Planning vooral invullen: dat is de mini-waterval waar de coach het over heeft. Maar ik zie ook dat we elke twee weken een werkend systeem zien, en dat hadden we eerst niet. Mijn voorstel: niet stoppen, wel het jaarplan losser maken, zodat teams echt kunnen plannen. Over twee PI’s kijken we of het plan dan vaker verandert op wat we leren.”',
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
          model: '“Ik kies: doorgaan, maar het jaarplan aanpassen. Dat is geen twijfel, dat is wat ik zie. En de coach heeft veel ervaring, daar leer ik van. Mijn punt is gebaseerd op wat er hier de laatste zes maanden gebeurde, en dat kan iedereen nagaan in de PI-plannen en de demo’s.”',
          rubric: [
            'Maakt een duidelijke keuze als daarom gevraagd wordt',
            'Erkent de ervaring van de ander zonder terug te krabbelen',
            'Verwijst naar controleerbaar bewijs',
          ],
        },
      },
      sayIt: 'Geef in 60 seconden de twee sterkste kritiekpunten op SAFe en de twee sterkste argumenten ervoor, met een voorbeeld van Maasveld.',
      terms: [
        { term: 'Agile Industrial Complex', def: 'Term van Martin Fowler (2018) voor een industrie die agile methodes aan mensen oplegt in plaats van teams zelf te laten kiezen.' },
        { term: 'Cargo cult', def: 'De vormen van een werkwijze kopiëren, zoals borden en titels, zonder de werking erachter.' },
        { term: 'Mini-waterval', def: 'Een plan voor tien weken dat als belofte wordt behandeld, zodat leren het plan niet meer verandert.' },
      ],
    },
  ],
};
