// pm.run (Nederlands): uitvoeren, 4 onderwerpen × 4 niveaus: sturen en rapporteren, scope en wijzigingen, team en overleg, issues en escalatie.
export default {
  lessons: [
    {
      id: 'pm.run.status',
      gist: 'Spreek vooraf af wat de kleuren betekenen; rood is geen falen maar een vraag om een besluit, en slecht nieuws meld je vroeg.',
      title: 'Eerlijke status',
      pre: [
        {
          q: 'Volgens de afgesproken definities loopt een mijlpaal drie weken achter, en het team denkt dat met eigen acties in te halen. Welke status meld je?',
          options: ['Groen, want de einddatum van het project is nog niet gemist', 'Oranje, want er is risico maar het team kan het zelf herstellen', 'Rood, want een mijlpaal die drie weken schuift vraagt om de stuurgroep', 'Groen, tot het team zeker weet dat de acties niet werken'],
          answer: 'Oranje, want er is risico maar het team kan het zelf herstellen',
          why: 'Oranje: er is risico, maar het team kan het met eigen acties herstellen. Rood is voor wat zonder ingrijpen van de stuurgroep niet haalbaar is. Groen laten staan verbergt het risico.',
        },
      ],
      parts: [
        {
          id: 'colours',
          title: 'Wat de kleuren betekenen',
          teach: [
            'Drie mensen melden alle drie “groen”. De een bedoelt dat alles loopt, de ander dat hij zich geen zorgen maakt, de derde dat het nog niet erg is. De meeste projecten melden een RAG-status: rood, oranje of groen (red, amber, green). Die werkt alleen als je aan het begin afspreekt wat elke kleur betekent.',
            'Een werkbare afspraak. Groen: op koers voor de volgende mijlpaal, een controlepunt met datum zoals “pilot start”, zonder extra hulp. Oranje: risico, maar het team kan het met eigen acties herstellen. Rood: we halen het niet tenzij de stuurgroep ingrijpt. De stuurgroep is het overleg van de managers die over het project beslissen.\n\nRood is dus geen falen, maar een vraag om een besluit.',
          ],
          why: [
            'Een kleur zonder afspraak is een mening: iedereen legt zijn eigen drempel erin. Met een vaste definitie zeggen twee meldingen van twee mensen hetzelfde.',
            'Een status helpt pas als hij zegt wat de lezer moet doen. Definieer je elke kleur door wie moet handelen, dan is het een instructie: niemand, het team, de stuurgroep. Dus vraagt rood om hulp en oordeelt het niet.',
          ],
          simpler: [
            'Denk aan een stoplicht dat niemand heeft uitgelegd. De ene automobilist stopt bij oranje, de ander geeft gas. Pas met een afgesproken regel betekent dezelfde kleur voor iedereen hetzelfde.',
            'Denk aan een rookmelder, een brandblusser en de brandweer. Bij een klein vuurtje blus je zelf, bij een groot vuur bel je de brandweer. Bellen is geen schande: het vuur is gewoon groter dan jij aankunt.',
          ],
          pictures: [
            {
              id: 'pm.run.status.rag',
              alt: 'Tabel van de drie RAG-kleuren en wat ze betekenen: groen op koers, oranje risico dat het team zelf kan herstellen, rood mislukt tenzij de stuurgroep ingrijpt.',
            },
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'melon',
          title: 'Slecht nieuws vroeg melden',
          teach: [
            'Het watermeloenproject: groen van buiten, rood van binnen. De rapportage blijft groen tot twee weken voor de deadline en springt dan op rood. Mensen hopen het nog in te halen en zijn bang dat de boodschapper het moet ontgelden. Die aarzeling om slecht nieuws door te geven heet het MUM-effect, van het Engelse “keep mum”: je mond houden.',
            'De prijs van laat melden is dat de opties weg zijn. Meld je het rood met vijf maanden te gaan, dan kan de sponsor, de manager die het project betaalt en erover beslist, nog extra mensen of tijd regelen. Twee weken voor de deadline kan dat niet meer. Slecht nieuws vroeg is goedkoop; slecht nieuws laat is duur.',
          ],
          why: [
            'Wie slecht nieuws meldt, betaalt daar meteen voor met ongemak, terwijl het voordeel van vroeg melden pas later komt. Daarom stellen mensen het uit en hopen ze dat het vanzelf goed komt.',
            'Een oplossing heeft tijd, geld en mensen nodig, en die zijn er vooral aan het begin. Elke week die verstrijkt valt er een optie af, omdat de deadline dichterbij komt.',
          ],
          simpler: [
            'Denk aan een lekke band die je een week negeert, omdat je hoopt dat het vanzelf overgaat en niemand de boodschapper wil zijn. Van buiten ziet de auto er prima uit, terwijl de band van binnen steeds platter wordt.',
            'Denk aan het annuleren van een hotelboeking. Een maand van tevoren krijg je je geld terug en kun je nog opnieuw boeken. Op de dag zelf is de kamer weg en zijn alle keuzes verdwenen.',
          ],
          ask: ['r1'],
        },
        {
          id: 'news',
          title: 'Slecht nieuws in vier delen',
          teach: [
            'Breng slecht nieuws in vier delen, in deze volgorde: wat er gebeurd is, wat het betekent voor de mijlpaal, wat je voorstelt en wat je van de ander nodig hebt. Wie het veroorzaakte laat je weg: dat maakt er een schuldgesprek van.',
            'Bijvoorbeeld: “De systeemtoegang is zes weken te laat. Daardoor schuift de pilot van week 8 naar week 12. Ik stel voor de pilot in week 8 op papier te starten. Ik heb jouw akkoord nodig en een belletje van jou naar de IT-manager.” Dat laatste is een escalatie: een probleem neerleggen bij iemand die kan beslissen of helpen, met een voorstel erbij.',
          ],
          why: [
            'De ontvanger moet snel kunnen kiezen. Eerst het feit en het gevolg, dan een voorstel en een vraag: zo hoeft hij niets zelf uit te zoeken en kan hij meteen ja of nee zeggen.',
            'Een probleem alleen laat de ander het antwoord zelf bedenken. Een voorstel met een concrete vraag geeft hem iets om ja of nee op te zeggen, en beslissen kost minder moeite dan ontwerpen.',
          ],
          simpler: [
            'Denk aan een bericht aan de huisarts: ik heb sinds gisteren koorts, ik ben bang dat het de longen zijn, ik wil graag een afspraak. Zo’n bericht zegt wat er is, wat het betekent en wat je wilt. De arts hoeft niets uit te vragen.',
            'Denk aan een kind dat zegt: mijn fiets is kapot. De ouder kan niets doen. Zegt het kind: de ketting is eraf, kun je me helpen hem terug te zetten, dan weet de ouder precies wat er van hem gevraagd wordt.',
          ],
          example: {
            kind: 'worked',
            text: 'Week 6 van een project bij een netbeheerder. De pilot heeft systeemtoegang nodig, die IT voor week 5 beloofde. Die is er niet en IT zegt nu week 11.\n\nJe teamleider wil oranje rapporteren. Je checkt de definities: het team kan IT niet zelf oplossen, en de pilot schuift vier weken op tenzij iemand ingrijpt. Dat is rood.\n\nJe vertelt eerst de teamleider en je contact bij IT wat je gaat rapporteren. In de stuurgroep: “Rood op de pilot. De toegang is zes weken te laat, daardoor schuift de pilot van week 8 naar week 12. Voorstel: in week 8 op papier starten met twee planners. Ik heb jouw akkoord nodig, en een belletje van jou naar de IT-manager over de datum.” De sponsor stemt in en belt dezelfde middag.',
          },
          ask: ['r2', 'c1'],
        },
        {
          id: 'people',
          title: 'Als ze groen willen houden',
          teach: [
            'Teamleden bij de klant vragen je misschien om het “nog even groen te houden”. Ga daar niet op de gang over in discussie. Zeg: “Snap ik, niemand houdt van rood. Maar als we het nu zeggen, kan de sponsor nog helpen. Over zes weken niet meer.”\n\nVertel het altijd eerst de eigenaar van het werk voordat de sponsor het hoort.',
            'Meld een prognose, niet alleen voortgang: waar komen we aan het eind uit, met wat we nu weten? “70% van de taken af” zegt weinig; “de besparing komt uit op 180.000 euro, niet 300.000” zegt veel.\n\nStel in elke review de scherpe vraag: “Wat zou er moeten gebeuren voordat dit rood wordt?” Kan niemand dat zeggen, dan betekent het groen niks.',
          ],
          why: [
            'Mensen vragen om groen uit angst voor de reactie, niet uit onwil. Erken je die angst en laat je zien wat vroeg melden hun oplevert, dan verandert de afweging voor hen.',
            'Een percentage afgeronde taken zegt hoeveel er gedaan is, niet of het doel gehaald wordt. Een prognose rekent door naar het einde, en alleen daaraan zie je dat de uitkomst afwijkt.',
          ],
          simpler: [
            'Denk aan een vriend die je smeekt zijn partner niets te vertellen over een parkeerboete. Zeg je vriendelijk dat je het begrijpt, maar dat betalen vandaag goedkoop is en de boete alleen maar groeit, dan ziet hij dat het in zijn eigen belang is. Een botte nee laat hem dichtklappen.',
            'Denk aan een marathonloper die zegt dat hij al vijftien kilometer gelopen heeft. Dat is voortgang. De coach vraagt: hoe laat kom je binnen als je dit tempo vasthoudt? Dat is de prognose, en die zegt of je de finish haalt.',
          ],
          ask: ['r3'],
        },
      ],
      said: 'Wat je hoort in projecten: “Laten we het nog even op oranje houden. Als we rood zeggen, zit de directeur er meteen bovenop.”',
      recall: [
        {
          q: 'Wat betekent rood in een status met afgesproken definities?',
          options: ['Het project is mislukt en moet worden stopgezet', 'Iemand heeft een fout gemaakt en moet dat uitleggen', 'Het team loopt achter, maar haalt het met eigen acties', 'We halen de mijlpaal niet, tenzij de stuurgroep ingrijpt'],
          answer: 'We halen de mijlpaal niet, tenzij de stuurgroep ingrijpt',
          why: 'Rood is een vraag om een besluit of hulp van de stuurgroep. Dat het team het zelf inhaalt is oranje; mislukt of schuld zijn oordelen die de kleur niet geeft.',
        },
        {
          q: 'Een project is vijf maanden groen gemeld en springt twee weken voor de deadline op rood. Wat maakt dit zo duur?',
          options: ['De opties om bij te sturen zijn dan grotendeels verdwenen', 'Het team raakt gedemotiveerd doordat het project zo lang goed leek', 'De kleuren zijn niet meer te vergelijken met die van andere projecten', 'De rapportage over het slechte nieuws kost meer tijd dan eerdere updates'],
          answer: 'De opties om bij te sturen zijn dan grotendeels verdwenen',
          why: 'Slecht nieuws laat laat alleen schadebeperking over; vroeg is het goedkoop en zijn er nog opties. Motivatie of vergelijkbare kleuren bepalen de prijs niet.',
        },
        {
          q: 'Je moet de stuurgroep slecht nieuws melden over een late levering. In welke volgorde breng je het?',
          options: ['Wat het betekent, wat ik nodig heb, wat er gebeurd is, wat ik voorstel', 'Wat er gebeurd is, wat het betekent, wat ik voorstel, wat ik nodig heb', 'Wat er gebeurd is, wie het veroorzaakte, wat ik voorstel, wat ik nodig heb', 'Een excuus, wat er gebeurd is, wat het betekent, wat ik voorstel'],
          answer: 'Wat er gebeurd is, wat het betekent, wat ik voorstel, wat ik nodig heb',
          why: 'Feit, gevolg voor de mijlpaal, voorstel en verzoek: kort en eindigend in een duidelijke vraag. Wie het veroorzaakte hoort er niet in, dat maakt er een schuldgesprek van.',
        },
        {
          kind: 'best',
          q: 'Een teamlid bij de klant vraagt je een late mijlpaal nog even groen te houden. Welke reactie is de beste?',
          options: ['“Dat begrijp ik, we houden het nog twee weken groen en kijken dan opnieuw.”', '“Dat kan niet: rapporteren is mijn werk en de kleur is niet aan jullie.”', '“Snap ik, niemand houdt van rood, maar nu kan de sponsor nog helpen.”', '“Ik meld het eerst bij de sponsor en vertel jullie later wat ik zei.”'],
          answer: '“Snap ik, niemand houdt van rood, maar nu kan de sponsor nog helpen.”',
          close: '“Dat kan niet: rapporteren is mijn werk en de kleur is niet aan jullie.”',
          why: 'Je erkent de angst en geeft een reden die ook in zijn belang is. De harde weigering klopt in de inhoud en wint alleen als hij vraagt de cijfers aan te passen; twee weken wachten laat de opties verdwijnen.',
        },
      ],
      practice: [
        {
          q: 'Je project werkt met de afgesproken kleuren. Welke van deze situaties zijn oranje? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Een mijlpaal is twee weken achter en het team plant overwerk om het in te halen',
            'De toegang tot een systeem komt zes weken te laat en de directie moet dat bij IT afdwingen',
            'De taken liggen op schema voor de volgende mijlpaal',
            'Een leverancier meldt een week vertraging, die het team kan opvangen door een andere bestelling naar voren te halen',
          ],
          answers: [
            'Een mijlpaal is twee weken achter en het team plant overwerk om het in te halen',
            'Een leverancier meldt een week vertraging, die het team kan opvangen door een andere bestelling naar voren te halen',
          ],
          why: 'Oranje is risico dat het team met eigen acties herstelt. Een vertraging die alleen de directie kan oplossen is rood, en op schema is groen.',
        },
        {
          q: 'Je meldt slecht nieuws over de pilot. Koppel elk deel van je melding aan de zin die erbij hoort.',
          kind: 'match',
          pairs: [
            ['Wat er gebeurd is', 'De systeemtoegang is zes weken te laat'],
            ['Wat het betekent', 'De pilot schuift van week 8 naar week 12'],
            ['Wat ik voorstel', 'We starten de pilot in week 8 op papier'],
            ['Wat ik nodig heb', 'Jouw akkoord en een belletje naar de IT-manager'],
          ],
          why: 'Eerst het feit, dan het gevolg voor de mijlpaal, dan jouw voorstel en tot slot wat je van de ander vraagt.',
        },
      ],
      situation: {
        scene: 'Je zit bij een verpakkingsbedrijf. Je project staat al acht weken op groen en loopt nog vijf maanden. Vandaag reken je uit dat de besparingsdoelstelling, de bij de start beloofde kostenverlaging van 300.000 euro per jaar, op ongeveer 180.000 uitkomt. De stuurgroep is volgende week dinsdag.',
        ask: 'Wat doe je voor en in de stuurgroep?',
        model: 'Eerst de projecteigenaar en het team vertellen wat ik gevonden heb en wat ik ga rapporteren, zodat niemand verrast wordt. In de stuurgroep: “Rood op de besparing. We gaan richting 180.000 in plaats van 300.000, omdat lijn 2 voor de zomer niet in scope komt. Twee opties: dit jaar 180 accepteren, of lijn 2 erbij nemen met één extra monteur voor drie maanden. Ik adviseer optie twee. Ik heb vandaag je besluit nodig.”',
        rubric: [
          'Vertelt het de betrokkenen voor de stuurgroep',
          'Meldt wat er gebeurd is en wat het in cijfers betekent',
          'Komt met opties, een advies en een duidelijke vraag',
        ],
        pushback: {
          lines: [
            '“Waarom nu op rood? Vorige week was het groen. De directie vraagt wat er misging, en dat kan ik niet uitleggen.”',
            '“Kunnen we het niet groen houden tot we meer weten? 180 is een prognose, geen resultaat.”',
          ],
          model: '“Ik snap dat dat ongemakkelijk is. Maar als we het groen houden en het komt uit op 180, wordt de vraag waarom we het niet eerder zeiden. Met vijf maanden te gaan kunnen we nog bijsturen. Ik neem twee opties mee om het gat te dichten, zodat de directie een plan hoort en niet alleen een probleem.”',
          rubric: [
            'Erkent zijn ongemak richting de directie',
            'Houdt vast aan nu de eerlijke status melden',
            'Stelt concrete opties voor bij het slechte nieuws',
          ],
        },
      },
      sayIt: 'Leg een nieuw klantteam in 60 seconden uit wat groen, oranje en rood in je project betekenen en waarom rood geen falen is.',
      terms: [
        { term: 'RAG-status', def: 'Rood, oranje, groen: afgesproken definities van hoe een project ervoor staat.' },
        { term: 'Mijlpaal', def: 'Een controlepunt met datum in de planning, zoals “pilot start” of “overdracht klaar”.' },
        { term: 'Watermeloenproject', def: 'Een project dat van buiten groen gerapporteerd wordt terwijl het van binnen rood is.' },
        { term: 'Escalatie', def: 'Een probleem neerleggen bij iemand die kan beslissen of helpen, met een voorstel.' },
        { term: 'Prognose', def: 'Waar het project aan het eind uitkomt, met wat je nu weet.' },
      ],
    },
    {
      id: 'pm.run.steerco',
      gist: 'Een stuurgroep win je vóór de vergadering: stuur het stuk vooraf, praat de beslissers persoonlijk bij en bewaar vergadertijd voor besluiten.',
      title: 'De stuurgroep voorbereiden',
      pre: [
        {
          q: 'Je bereidt de stuurgroep van dinsdag voor, met een extra monteur als besluit. Wat stuur je de leden, en wanneer?',
          options: ['Op de ochtend zelf een presentatie, zodat de cijfers actueel zijn', 'Een week vooraf de onderliggende rapporten en het besluit, zodat niemand iets mist', 'Twee werkdagen vooraf één A4 met de status en een besluitnotitie', 'Aan het begin van de vergadering de slides, zodat iedereen tegelijk leest'],
          answer: 'Twee werkdagen vooraf één A4 met de status en een besluitnotitie',
          why: 'Het stuurgroepstuk is één pagina status plus per besluit een besluitnotitie, twee werkdagen vooraf. Meer is niet te lezen, later is niet voorbereid.',
        },
      ],
      parts: [
        {
          id: 'gate',
          title: 'Waarvoor een stuurgroep dient',
          teach: [
            'Bij een netbeheerder wil het team een extra monteur voor drie maanden. Dat besluit mag het team niet zelf nemen: het kost geld en haalt iemand van ander werk. Daarvoor is de stuurgroep: het overleg waarin de sponsor (de manager die het project betaalt en erover beslist) en een paar senior managers besluiten nemen die het team niet kan nemen.',
            'In DMAIC, de vijf stappen van een verbeterproject (Define, Measure, Analyse, Improve, Control), is de stuurgroep ook de fasepoort (tollgate): aan het eind van elke fase besluit zij of het project doorgaat. Deze module draait vooral om Improve, de fase waarin de verbetering wordt ingevoerd.\n\nEen goede stuurgroep wordt grotendeels vóór de vergadering gewonnen.',
          ],
          why: [
            'Een besluit hoort bij wie het geld en de prioriteiten beheert. Het team kan een monteur niet zelf vrijmaken, dus het besluit gaat naar wie dat wel kan.',
            'Aan het eind van een fase is er nieuwe kennis, en het vervolg kost nieuw geld. Een vast besluitmoment dwingt iemand met mandaat om dan te kijken, in plaats van door te lopen op de automatische piloot.',
          ],
          simpler: [
            'Denk aan een gezin waarin de kinderen zelf kiezen wat ze op brood willen, maar een verre vakantie door de ouders wordt besloten. De stuurgroep is die tafel voor besluiten die te groot zijn voor het team.',
            'Denk aan een bouwkeuring. Na de fundering komt de inspecteur kijken voordat de muren worden gemetseld. De fasepoort is die keuring: pas na akkoord begint de volgende fase.',
          ],
          ask: ['r4'],
        },
        {
          id: 'pack',
          title: 'Het stuurgroepstuk',
          teach: [
            'Het stuurgroepstuk (steering pack) is wat de leden twee werkdagen vooraf krijgen: één A4’tje met de status, plus per besluit een besluitnotitie. Meer niet.\n\nEen besluitnotitie is één A4 over één besluit, met de vraag, de opties en jouw advies.',
            'In Lean-bedrijven heet die status vaak een A3-statusrapport: één groot vel (A3, twee A4’tjes naast elkaar) dat Toyota gebruikt voor probleemoplossing, voorstellen en status. Links: doel, planning tegen werkelijkheid, prognose. Rechts: problemen, tegenmaatregelen en de gevraagde besluiten.\n\nWaarom zo kort? Een vergadering kost de tijd van iedereen erbij: een uur met vijf mensen is vijf persoonsuren. Wie het stuk niet vooraf leest, leest het in de zaal, op kosten van allemaal.',
          ],
          why: [
            'Leden hebben weinig tijd en veel ander werk. Eén pagina is in een paar minuten gelezen, en per besluit staat er precies wat ze nodig hebben om te kiezen.',
            'Een vast vel dwingt je het probleem op één plek te zetten: wat is het doel, waar staan we, wat nu. Wat niet op het vel past, is meestal ook niet nodig voor het besluit.',
          ],
          simpler: [
            'Denk aan het vertrekbord op een station. Het toont alleen spoor, tijd en vertraging, niet het hele spoorboekje. Een reiziger beslist in een paar seconden. Het stuurgroepstuk is dat bord voor een besluit.',
            'Denk aan het scherm van een navigatie. Aan de ene kant zie je waar je staat ten opzichte van de route, aan de andere kant de file voor je en de keuzes die je hebt. In één oogopslag zie je de stand en het besluit. Het A3 doet dat voor een project.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'nemawashi',
          title: 'Nemawashi: vooraf spreken',
          teach: [
            'Nemawashi is Japans voor “de wortels losmaken” voordat je een boom verplant. In Lean betekent het: elk stuurgroeplid vooraf kort spreken over het voorstel, zijn zorgen horen en het voorstel waar nodig aanpassen.',
            'Het kost per lid tien tot twintig minuten. Het levert op dat niemand in de zaal verrast wordt en dat bezwaren al op tafel liggen. Vraag: “Wat zou jou tegenhouden om hier ja op te zeggen?”',
          ],
          why: [
            'Een boom die je zonder voorbereiding verplant, gaat vaak dood; met losgemaakte wortels overleeft hij de verhuizing. Een voorstel werkt hetzelfde: wie vooraf zijn zorg kwijt kan, hoeft zich in de zaal niet te verzetten.',
            'Mensen verzetten zich het hardst tegen wat hen overvalt en in het openbaar gebeurt. Vraag je onder vier ogen wat hen tegenhoudt, dan pas je het voorstel aan voordat iemand zijn gezicht in de zaal moet verdedigen.',
          ],
          simpler: [
            'Denk aan iemand die een straatfeest organiseert en eerst aan de buren vraagt wat hen dwarszit: de muziek, de tijden, het parkeren. De bezwaren worden opgelost voordat de vergunning wordt aangevraagd, en niet op het feest geroepen. Nemawashi is dat gesprek, maar dan voor een voorstel.',
            'Denk aan een verjaardag waarvoor je vooraf aan de gasten vraagt of er iets is wat ze niet lusten. Dan ontdek je dat niet pas aan tafel. De vraag wat iemand tegenhoudt doet hetzelfde met een voorstel.',
          ],
          example: {
            kind: 'worked',
            text: 'Je bent junior Lean-consultant bij een zuivelfabriek, in een project om omsteltijden te verkorten. De stuurgroep is dinsdag, met de plantmanager als sponsor, de productiemanager, de onderhoudsmanager en de controller.\n\nDonderdag ervoor: je maakt een A3-statusrapport. Links: omsteltijd van 95 naar 70 minuten, doel 50. Rechts: één besluit, een extra monteur voor drie maanden.\n\nVrijdag: vier gesprekken van een kwartier. De controller wil weten wat het kost; je zet het bedrag erbij. De onderhoudsmanager vreest dat de monteur daarna weer verdwijnt; je voegt toe dat het na drie maanden opnieuw bekeken wordt.\n\nDinsdag staat het besluit bovenaan. Het is na twaalf minuten genomen.',
          },
          ask: ['r0'],
        },
        {
          id: 'agenda',
          title: 'Geen verrassingen, besluiten eerst',
          teach: [
            'Houd je aan de geen-verrassingenregel: niemand hoort slecht nieuws voor het eerst in de stuurgroep, zeker de sponsor niet. Bel haar een dag vooraf als een kleur op rood gaat.',
            'Zet besluiten bovenaan de agenda, niet onder de status. Mensen zijn dan nog fris en de tijd is er nog. Begin met: “Vandaag hebben we twee besluiten nodig.”\n\nWat misgaat: een stuk van dertig slides dat niemand leest, of een voorbereiding die zo ver gaat dat de vergadering alleen nog een stempel zet. Vraag jezelf: “Weet ik van elk lid wat hij gaat zeggen?”',
          ],
          why: [
            'Wie slecht nieuws in de zaal hoort, moet meteen reageren zonder na te denken, en dat voelt als een val. Een persoonlijk telefoontje geeft haar tijd om het te verwerken en te bedenken wat ze wil.',
            'Overleggen lopen vaak uit, dus wat laatst komt, wordt weggedrukt. Mensen zijn ook het scherpst aan het begin. Wat bovenaan staat krijgt de beste aandacht en de meeste tijd; de status stond al in het stuk.',
          ],
          simpler: [
            'Denk aan een arts die een slechte uitslag niet halverwege een drukke wachtkamer meedeelt, maar je eerst uitnodigt voor een rustig gesprek. Je kunt dan nadenken in plaats van schrikken voor iedereen.',
            'Denk aan een boer die het zwaarste veldwerk in de koele ochtend doet en de lichte klusjes voor de hete middag bewaart. Besluiten zijn het zware werk van een stuurgroep: ze horen in het frisse begin.',
          ],
          ask: ['r1', 'r2', 'c1'],
        },
      ],
      said: 'Wat je hoort in projecten: “Waarom hoor ik dit nu pas? Dit had ik vooraf willen weten.”',
      recall: [
        {
          q: 'De controller in de stuurgroep zal vragen wat een extra monteur kost. Wat doe je in de week voor de vergadering?',
          options: ['Hem kort apart spreken, zijn vraag horen en het bedrag in het voorstel zetten', 'Het bedrag pas in de vergadering noemen, als hij ernaar vraagt', 'Hem de volledige begroting mailen en in de zaal geen vragen meer verwachten', 'Het voorstel door de sponsor laten verdedigen, zodat jij niets hoeft toe te lichten'],
          answer: 'Hem kort apart spreken, zijn vraag horen en het bedrag in het voorstel zetten',
          why: 'Nemawashi: een lid vooraf kort spreken en zijn zorg, hier de kosten, in het voorstel meenemen. Pas in de zaal antwoorden maakt de vergadering tot een verrassing.',
        },
        {
          q: 'Je stuurgroep duurt 60 minuten en heeft een statusupdate en twee besluiten. Hoe zet je de agenda op?',
          options: ['De status eerst, zodat iedereen op hetzelfde niveau zit voor de besluiten', 'De besluiten in het midden, tussen de status en de rondvraag', 'De twee besluiten bovenaan, want de status stond al in het stuk', 'De besluiten aan het eind, als iedereen de context heeft gehoord'],
          answer: 'De twee besluiten bovenaan, want de status stond al in het stuk',
          why: 'Mensen zijn dan nog fris en de tijd is er nog; de status stond al in het stuk. De status eerst lijkt netjes maar kost de tijd die de besluiten nodig hebben.',
        },
        {
          kind: 'best',
          q: 'Je stuurgroepstuk met oranje is al verstuurd, maar vandaag blijkt de mijlpaal rood. De stuurgroep is morgen. Wat is de beste stap vandaag?',
          options: ['De kleur in de stuurgroep zelf toelichten, daar kan iedereen meteen meedenken', 'De sponsor vandaag persoonlijk bellen, voor ze het in de zaal voor het eerst hoort', 'Het team vragen om vandaag nog een inhaalplan, zodat het oranje kan blijven', 'De kleur op rood zetten als eerste agendapunt, zodat er meteen over besloten wordt'],
          answer: 'De sponsor vandaag persoonlijk bellen, voor ze het in de zaal voor het eerst hoort',
          close: 'De kleur op rood zetten als eerste agendapunt, zodat er meteen over besloten wordt',
          why: 'De geen-verrassingenregel: slecht nieuws hoort de sponsor vooraf en persoonlijk. Rood als eerste agendapunt is goed voor het besluit, maar zij hoort het dan nog steeds voor het eerst in de zaal; doe dat ná het gesprek.',
        },
        {
          q: 'Je stuurgroep duurt 90 minuten met zes mensen aan tafel, onder wie de sponsor. Hoeveel persoonsuren kost één vergadering, de voorbereiding niet meegerekend?',
          number: 9,
          tolerance: 0.1,
          unit: 'persoonsuren',
          hint: 'Zet de minuten om in uren en vermenigvuldig met het aantal mensen.',
          why: '90 minuten = 1,5 uur; 1,5 × 6 = 9 persoonsuren. Daarom loont een goed stuk vooraf.',
        },
        {
          q: 'Een verbeterproject heeft de fase Analyse afgerond. Wie besluit of het naar Improve gaat, en hoe heet dat moment?',
          options: [
            'Het team, bij de statusupdate in het weekoverleg',
            'De consultant, bij de oplevering van het rapport',
            'De stuurgroep, bij de fasepoort (tollgate)',
            'De lijnmanager van het team, bij het wekelijkse overleg',
          ],
          answer: 'De stuurgroep, bij de fasepoort (tollgate)',
          why: 'In DMAIC is de stuurgroep ook de fasepoort: aan het eind van elke fase besluit zij of het project doorgaat. Het team en de consultant leveren de input, maar beslissen dit niet.',
        },
      ],
      practice: [
        {
          q: 'Je maakt het A3-statusrapport voor de stuurgroep. Welke onderdelen horen erin? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Het doel van het project',
            'Het volledige verslag van de teamoverleggen van de laatste maanden',
            'De planning tegen de werkelijkheid',
            'Een lijst met de namen van de leden van de stuurgroep',
            'De gevraagde besluiten',
          ],
          answers: [
            'Het doel van het project',
            'De planning tegen de werkelijkheid',
            'De gevraagde besluiten',
          ],
          why: 'Het vel laat doel, stand en besluiten zien. Verslagen en urenlijsten zijn detail dat de leden niet nodig hebben om te kiezen.',
        },
        {
          q: 'Een nieuwe collega vraagt wat de begrippen rond de stuurgroep betekenen. Koppel elk begrip aan zijn omschrijving.',
          kind: 'match',
          pairs: [
            ['Nemawashi', 'Elk lid vooraf kort spreken en zijn zorgen meenemen'],
            ['Fasepoort', 'Het besluit aan het eind van een fase of het project doorgaat'],
            ['Besluitnotitie', 'Eén A4 over één besluit, met opties en advies'],
            ['Geen-verrassingenregel', 'Niemand hoort slecht nieuws voor het eerst in de zaal'],
          ],
          why: 'Elk begrip brengt de stuurgroep een stap verder zonder verrassing: vooraf spreken, een korte notitie, een vast besluitmoment en slecht nieuws vooraf.',
        },
      ],
      situation: {
        scene: 'Je bent junior Lean-consultant bij een verpakkingsbedrijf. Over een week is de stuurgroep. Je wilt akkoord om de pilot van lijn 3 uit te breiden naar lijn 4 en 5. De logistiek manager in de stuurgroep was vorige keer kritisch, omdat de pilot zijn heftrucks een week ophield.',
        ask: 'Hoe bereid je deze stuurgroep voor?',
        model: 'Ik maak één A3-statusrapport met de resultaten van lijn 3 en het besluit dat ik vraag. Dan plan ik vooraf een kwartier met elk lid, te beginnen bij de logistiek manager: wat ging er mis met de heftrucks en wat moet anders bij lijn 4 en 5? Zijn punt neem ik op in het voorstel. In de stuurgroep zet ik het besluit bovenaan.',
        rubric: [
          'Stuurt vooraf één pagina met status en het gevraagde besluit',
          'Spreekt de leden vooraf, te beginnen bij de criticus',
          'Neemt bezwaren op in het voorstel en zet het besluit bovenaan',
        ],
        pushback: {
          lines: [
            '“Waarom kom je dit nu al met mij bespreken? Dat doen we toch dinsdag in de stuurgroep?”',
            '“Ik ga niet vooraf ja zeggen. Ik wil eerst horen wat de anderen vinden.”',
          ],
          model: '“Dat snap ik, en je hoeft nu niks toe te zeggen. Ik wil vooral weten wat er bij lijn 3 voor jou misging, zodat het voorstel voor lijn 4 en 5 daar al rekening mee houdt. Dan kunnen we dinsdag over de keuze praten en niet over verrassingen.”',
          rubric: [
            'Erkent dat hij zich niet vooraf hoeft vast te leggen',
            'Legt uit dat het gesprek dient om zijn zorg mee te nemen',
            'Houdt het doel vast: een besluit in de stuurgroep zonder verrassingen',
          ],
        },
      },
      sayIt: 'Leg een nieuwe collega in 60 seconden uit wat nemawashi is en waarom je stuurgroepleden vooraf spreekt.',
      terms: [
        { term: 'Stuurgroepstuk', def: 'Wat de stuurgroep twee werkdagen vooraf krijgt: één pagina status en per besluit een besluitnotitie.' },
        { term: 'A3-statusrapport', def: 'De status van een project op één A3-vel: doel, planning tegen werkelijkheid, prognose, problemen, tegenmaatregelen en gevraagde besluiten.' },
        { term: 'Nemawashi', def: 'Japans voor “de wortels losmaken”: een voorstel vooraf met elke beslisser bespreken en zijn zorgen meenemen.' },
        { term: 'Geen-verrassingenregel', def: 'Niemand hoort slecht nieuws voor het eerst in een vergadering; je brengt het vooraf, persoonlijk.' },
      ],
    },
    {
      id: 'pm.run.earned',
      gist: 'Meet voortgang in verdiende waarde, niet in uitgaven: SPI = EV / PV, CPI = EV / AC; onder 1 is achter of duurder.',
      title: 'Voortgang in cijfers: earned value',
      pre: [
        {
          q: 'Het is week 6 van 12 en de helft van het budget is uitgegeven. De projecteigenaar zegt: “Dus we liggen precies op schema.” Wat weet je daadwerkelijk?',
          options: ['Dat het project op schema ligt, omdat tijd en geld even snel verbruikt zijn', 'Dat het project voorloopt, omdat er nog de helft van het geld over is', 'Dat het project te duur wordt, omdat de uitgaven halverwege al zo hoog zijn', 'Nog niets over de voortgang: je weet niet hoeveel werk er echt af is'],
          answer: 'Nog niets over de voortgang: je weet niet hoeveel werk er echt af is',
          why: 'Uitgaven zeggen wat het kostte, niet wat het opleverde. Daarvoor moet je weten hoeveel werk er echt af is.',
        },
      ],
      parts: [
        {
          id: 'values',
          title: 'Drie bedragen, twee getallen',
          teach: [
            'Week 6 van 12 en de helft van het geld is uitgegeven. Gaat het goed? Dat weet je pas als je weet hoeveel werk er echt af is. Earned value (EVM: earned value management) vergelijkt daarom drie bedragen op hetzelfde moment, alle drie in euro’s.\n\nDe geplande waarde (planned value, PV): wat er volgens plan nu af had moeten zijn, in budget uitgedrukt. De verdiende waarde (earned value, EV): het budget van het werk dat echt af is. De werkelijke kosten (actual cost, AC): wat er echt is uitgegeven.',
            'Twee verhoudingen vertellen het verhaal. De SPI (schedule performance index) is EV gedeeld door PV: onder 1 loop je achter op schema. De CPI (cost performance index) is EV gedeeld door AC: onder 1 kost het werk meer dan begroot.\n\nVoorbeeld: PV 100.000 euro, EV 70.000, AC 80.000. SPI = 0,7: je hebt zeventig procent gedaan van wat gepland was. CPI = 0,875: elke euro levert ongeveer 88 cent aan werk op.',
          ],
          why: [
            'Uitgaven meten alleen wat het kostte, niet wat het opleverde. Pas als je ook weet wat er af is, kun je kosten en tempo tegen elkaar leggen.',
            'Een verhouding van twee bedragen geeft één getal dat je overal kunt vergelijken. Precies 1 betekent: zoals gepland. Eronder krijg je minder dan je verwachtte, in tijd of in geld.',
          ],
          simpler: [
            'Denk aan het breien van een sjaal voor een deadline. Tot nu toe had je een bepaalde lengte moeten breien, er is een kortere lengte echt af, en je hebt al meer wol verbruikt dan dat stuk nodig had. Wat gepland was, wat echt af is en wat het kostte zijn drie aparte dingen.',
            'Denk aan een bakker die per uur vijftig broden hoort te bakken. Bakt hij er veertig, dan loopt hij achter. Kosten die broden meer meel dan verwacht, dan is het duurder. Twee verhoudingen, twee verschillende vragen.',
          ],
          pictures: [
            {
              id: 'pm.run.earned.indices',
              alt: 'Tabel van de twee indices: SPI is EV gedeeld door PV, CPI is EV gedeeld door AC, en onder 1 loop je achter of kost het meer.',
            },
          ],
          ask: ['r0', 'r1', 'c0'],
        },
        {
          id: 'read',
          title: 'De twee samen lezen',
          teach: [
            'Lees SPI en CPI samen. SPI onder 1 en CPI boven 1: je loopt achter, maar het werk kost minder dan begroot. SPI boven 1 en CPI onder 1: je bent snel, maar duur. Allebei onder 1: achter én te duur.\n\nDat is wat een RAG-kleur verbergt: of je achterloopt, te duur bent, of allebei.',
            'Let op het eind van een project: dan gaat de SPI altijd naar 1, ook als je maanden te laat bent, omdat uiteindelijk al het geplande werk verdiend is. Kijk daarom ook naar de datum.\n\nEn kijk niet alleen naar de CPI terwijl het schema wegloopt.',
          ],
          why: [
            'De SPI meet tempo en de CPI meet kosten per euro werk. Ze meten twee verschillende dingen, dus ze kunnen elk een andere kant op wijzen.',
            'Aan het eind is al het geplande werk verdiend, dus EV is gelijk aan PV en de SPI is 1, hoe laat het ook af kwam. De index kijkt naar hoeveel werk er af is, niet naar wanneer.',
          ],
          simpler: [
            'Denk aan een fietscomputer. De snelheid zegt hoe hard je rijdt, de hartslag zegt wat het je kost. Je kunt snel en uitgeput zijn, of langzaam en ontspannen. Eén scherm zegt niet welke van de twee afwijkt.',
            'Denk aan een student die altijd te laat inleverde, maar uiteindelijk alle opdrachten gemaakt heeft. Aan het eind staat bij elke opdracht een vinkje. Dat vinkje zegt niets over de datum waarop hij inleverde.',
          ],
          ask: ['r2', 'c1', 'c2'],
        },
        {
          id: 'count',
          title: 'Wanneer telt werk als af?',
          teach: [
            'Het lastige deel is EV: hoeveel werk is echt af? “We zijn op 80%” is een gevoel. Gebruik liever een harde regel per werkpakket, een afgebakend stuk werk met een eigen budget.\n\nDe 0/100-regel: een pakket telt pas als het klaar en geaccepteerd is. De 50/50-regel: de helft bij de start, de rest bij oplevering.',
            'Wat misgaat: EV schatten op gevoel, zodat de SPI altijd net onder 1 blijft hangen. Met een harde regel valt er niets te schatten.\n\nEen scherpe vraag: “Welk werkpakket telt hier als af, en wie heeft het geaccepteerd?”',
          ],
          why: [
            'Een gevoel over voortgang is meestal te rooskleurig, want het laatste stuk kost vaak meer dan het lijkt. Een harde regel als “geaccepteerd” laat zien wat echt klaar is en niet wat bijna klaar lijkt.',
            'Wie de EV schat, kan de uitkomst ongemerkt mooier maken. Met een afgesproken regel en een tweede persoon die accepteert, valt er niets meer te schatten, dus is de SPI veel moeilijker mooi te praten.',
          ],
          simpler: [
            'Denk aan een pakketvolger. “Bijna bij je voordeur” telt niet: je hebt het pakket pas als het is bezorgd en getekend. Zo telt een werkpakket pas mee als het is opgeleverd en geaccepteerd.',
            'Denk aan een examen: een half antwoord is geen goed antwoord. De docent geeft pas punten voor wat af is. Zo telt een werkpakket pas mee als het is opgeleverd en goedgekeurd.',
          ],
          example: {
            kind: 'faded',
            text: 'Je bent junior Lean-consultant in een project bij een kunststofverwerker: 120.000 euro budget, 12 weken, met gelijke werkpakketten van 10.000 euro per week gepland. Het is eind week 6.\n\nVolgens plan zijn zes pakketten af. Echt af en geaccepteerd: vier en een half pakket, dus 45.000 euro aan werk. Uitgegeven tot nu toe: 54.000 euro. De projecteigenaar zegt: “We zitten op de helft van de tijd en de helft van het geld, dus prima.”',
            ask: 'Wat zijn de SPI en de CPI, en wat zeg je tegen de projecteigenaar?',
            reveal: 'PV = 60.000, EV = 45.000, AC = 54.000. SPI = 45 / 60 = 0,75: driekwart van het geplande werk is af. CPI = 45 / 54 ≈ 0,83: elke euro levert ongeveer 83 cent aan werk op. Uitgegeven: 54 / 120 = 45% van het budget; af: 45 / 120 = 37,5% van het werk.\n\nTegen de projecteigenaar: “We hebben 45% van het geld uitgegeven, maar pas 37,5% van het werk gedaan. Blijft dit zo, dan komen we tijd en geld tekort. Laten we kijken welke pakketten vastzitten en waarom.”',
          },
          ask: ['r3', 'c3'],
        },
        {
          id: 'light',
          title: 'Licht gebruiken in verbeterwerk',
          teach: [
            'In verbeterprojecten is earned value minder gangbaar dan in de bouw. Het werk is lastiger op te knippen en een deel van de waarde zit in gedrag dat verandert. Gebruik het daar licht: tel opgeleverde werkpakketten, niet uren.',
          ],
          why: [
            'Verbeterwerk bestaat vaak uit overleggen, meten en gedragsverandering, en dat laat zich niet in afgeronde stukken met een prijs knippen. Tellen wat wel af is, geeft dan het eerlijkste beeld.',
          ],
          simpler: [
            'Denk aan een kookles. Een afgemaakte schotel kun je tellen, maar “beter leren koken” niet. Tel daarom wat af is, gerechten, en niet de uren in de keuken.',
          ],
          ask: ['r4', 'c4'],
        },
      ],
      said: 'Wat je hoort in projecten: “We zitten op 90%.” Al drie weken.',
      recall: [
        {
          q: 'Een project heeft na zes weken een geplande waarde van 80.000 euro, een verdiende waarde van 60.000 en werkelijke kosten van 75.000. Wat is de SPI?',
          number: 0.75,
          tolerance: 0.01,
          unit: '',
          hint: 'De SPI gaat over het schema: vergelijk de verdiende met de geplande waarde en laat de kosten buiten beschouwing.',
          why: 'SPI = EV / PV = 60.000 / 80.000 = 0,75: je loopt achter op schema. De werkelijke kosten horen bij de CPI.',
        },
        {
          q: 'Bij dezelfde cijfers (PV 80.000, EV 60.000, AC 75.000 euro) vraagt de sponsor hoeveel begroot werk elke uitgegeven euro oplevert. Wat is de CPI?',
          number: 0.8,
          tolerance: 0.01,
          unit: '',
          hint: 'De CPI gaat over de kosten: vergelijk de verdiende waarde met wat er is uitgegeven.',
          why: 'CPI = EV / AC = 60.000 / 75.000 = 0,8: elke euro levert 80 cent aan begroot werk op.',
        },
        {
          q: 'Een project meldt een SPI van 0,9 en een CPI van 1,1. Welke conclusie past bij die twee cijfers samen?',
          options: ['Het project loopt achter en de kosten liggen ook hoger dan begroot', 'Het project is vooruit, maar de kosten liggen hoger dan begroot', 'Het project loopt achter, maar het werk kost minder dan begroot', 'Het project is vooruit en de kosten liggen lager dan begroot'],
          answer: 'Het project loopt achter, maar het werk kost minder dan begroot',
          why: 'SPI onder 1 betekent achter op schema; CPI boven 1 betekent dat elke uitgegeven euro meer dan een euro begroot werk oplevert. De combinatie is achter maar goedkoop.',
        },
        {
          q: 'Een werkpakket is volgens het team “80% af”, maar niet opgeleverd. Hoe tel je het mee in de verdiende waarde, als je de 0/100-regel gebruikt?',
          options: ['Voor 80% van zijn budget, want het team kent het werk het best', 'Voor niets: het telt pas mee als het klaar en geaccepteerd is', 'Voor de helft, zoals bij de 50/50-regel, tot het pakket is opgeleverd', 'Voor 80% van zijn budget, met een notitie dat het nog niet is geaccepteerd'],
          answer: 'Voor niets: het telt pas mee als het klaar en geaccepteerd is',
          why: 'De 0/100-regel telt een pakket pas bij klaar en geaccepteerd. De helft hoort bij de 50/50-regel; procenten van het team zijn juist het gevoel dat de regel vervangt.',
        },
        {
          q: 'In een verbeterproject bij een fabriek laat het werk zich lastig in stukken knippen en zit een deel van de waarde in gedrag dat verandert. Hoe gebruik je earned value het best?',
          options: [
            'Volledig: boek de uren van ieder teamlid als eigen werkpakket',
            'Nee: earned value is bedoeld voor de bouw en past hier niet',
            'Op gevoel: het team schat per week hoeveel procent er af is',
            'Licht: tel opgeleverde werkpakketten en geen uren',
          ],
          answer: 'Licht: tel opgeleverde werkpakketten en geen uren',
          why: 'Opgeleverde pakketten zijn hard te tellen, ook als het werk lastig op te knippen is. Uren zeggen niets over wat af is, en schatten op gevoel geeft een te mooi beeld.',
        },
      ],
      practice: [
        {
          q: 'Je legt de afkortingen van earned value uit aan een collega. Koppel elke afkorting aan wat hij betekent.',
          kind: 'match',
          pairs: [
            ['PV', 'Wat volgens plan nu af had moeten zijn, in budget'],
            ['EV', 'Het budget van het werk dat echt af is'],
            ['AC', 'Wat er echt is uitgegeven'],
            ['CPI', 'EV gedeeld door AC'],
          ],
          why: 'PV, EV en AC zijn de drie bedragen; de CPI is de verhouding tussen wat het werk opleverde en wat het kostte.',
        },
        {
          q: 'Een project meldt een SPI van 1,1 en een CPI van 0,8. Welke conclusie past bij die twee cijfers samen?',
          options: [
            'Snel maar duur: het werk loopt voor, maar levert per euro minder op dan begroot',
            'Langzaam en duur: het werk loopt achter en kost ook meer dan begroot',
            'Snel en zuinig: het werk loopt voor en kost minder dan begroot',
            'Langzaam maar zuinig: het werk loopt achter, maar kost minder dan begroot',
          ],
          answer: 'Snel maar duur: het werk loopt voor, maar levert per euro minder op dan begroot',
          why: 'SPI boven 1 betekent voor op schema; CPI onder 1 betekent dat het werk meer kost dan begroot. De combinatie is snel maar duur.',
        },
        {
          q: 'Een project is bijna klaar, maar maanden te laat. De SPI staat op 1,0 en iemand zegt dat het dus goed gaat. Welke uitspraken kloppen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Aan het eind van een project gaat de SPI naar 1, ook bij maanden vertraging',
            'Een SPI van 1 aan het eind bewijst dat het project op tijd klaar was',
            'Je kijkt naar de datum, naast de SPI',
            'De SPI meet hoeveel geplande werk is verdiend, niet wanneer dat gebeurde',
          ],
          answers: [
            'Aan het eind van een project gaat de SPI naar 1, ook bij maanden vertraging',
            'Je kijkt naar de datum, naast de SPI',
            'De SPI meet hoeveel geplande werk is verdiend, niet wanneer dat gebeurde',
          ],
          why: 'Aan het eind is al het geplande werk verdiend, dus de SPI is 1, hoe laat het ook af kwam. Een SPI van 1 bewijst dus niets over de tijd.',
        },
        {
          q: 'Je wilt de SPI van een project eerlijk berekenen. Zet de stappen op een verstandige volgorde.',
          kind: 'order',
          items: [
            'Spreek per werkpakket een harde regel af, zoals de 0/100-regel',
            'Laat een pakket pas tellen als het klaar en geaccepteerd is',
            'Tel het budget van de afgeronde pakketten op: dat is de EV',
            'Deel de EV door de PV: dat is de SPI',
          ],
          why: 'Eerst de regel, dan wat meetelt, dan optellen tot EV, en pas dan kun je de SPI uitrekenen.',
        },
        {
          q: 'Een manager wil in een verbeterproject elke week de uren van het team als werkpakket bijhouden om earned value te kunnen berekenen. Wat zeg je?',
          options: [
            'Doe het licht: tel opgeleverde werkpakketten, want uren zeggen weinig over wat af is',
            'Doe het zwaar: hoe meer uren je boekt, hoe preciezer de SPI wordt',
            'Doe het niet: earned value werkt pas als het team de uren zelf mag schatten',
            'Doe het per teamlid: dan ziet de sponsor wie achterloopt',
          ],
          answer: 'Doe het licht: tel opgeleverde werkpakketten, want uren zeggen weinig over wat af is',
          why: 'In verbeterwerk telt wat is opgeleverd. Uren boeken maakt het zwaar zonder te laten zien wat er af is.',
        },
      ],
      situation: {
        scene: 'Je bent junior Lean-consultant bij een netbeheerder, in een project om de werkvoorbereiding te verbeteren. De projectleider rapporteert al vier weken groen. Jij rekent uit: SPI 0,7 en CPI 0,95.',
        ask: 'Wat zeg je tegen de projectleider, en wat stel je voor?',
        model: '“Ik heb de opgeleverde werkpakketten naast de planning gelegd. Op kosten zitten we redelijk, CPI 0,95. Maar op schema hebben we maar 70% gedaan van wat nu af had moeten zijn. Dat zie je niet aan de kleur. Zullen we samen kijken welke pakketten vastzitten, en de status voor de stuurgroep daarop baseren?”',
        rubric: [
          'Legt SPI en CPI uit in gewone woorden',
          'Onderscheidt het schemaprobleem van het kostenbeeld',
          'Stelt voor samen de oorzaak te zoeken en de status aan te passen',
        ],
        pushback: {
          lines: [
            '“Die cijfers zijn leuk, maar in de praktijk is veel werk half af. Dat telt jouw formule niet mee.”',
            '“Als ik met een SPI van 0,7 kom, schrikt de directie zich rot.”',
          ],
          model: '“Klopt, half werk telt niet, en dat is precies het punt: half af levert de klant nog niks op. Liever schrikt de directie nu, met nog vier maanden te gaan, dan straks. We komen niet met alleen het getal, maar met de drie pakketten die vastzitten en wat we nodig hebben.”',
          rubric: [
            'Erkent dat de regel streng is en legt uit waarom',
            'Houdt vast aan eerlijk rapporteren',
            'Koppelt het getal aan oorzaken en een vraag om hulp',
          ],
        },
      },
      sayIt: 'Leg een projecteigenaar in 60 seconden uit wat PV, EV en AC zijn, en waarom “de helft van het geld op de helft van de tijd” niks zegt.',
      terms: [
        { term: 'Geplande waarde', def: 'Planned value (PV): het budget van het werk dat volgens plan nu af had moeten zijn.' },
        { term: 'Verdiende waarde', def: 'Earned value (EV): het budget van het werk dat echt af is.' },
        { term: 'Werkelijke kosten', def: 'Actual cost (AC): wat er tot nu toe echt is uitgegeven.' },
        { term: 'SPI', def: 'Schedule performance index: EV gedeeld door PV; onder 1 loop je achter op schema.' },
        { term: 'CPI', def: 'Cost performance index: EV gedeeld door AC; onder 1 kost het werk meer dan begroot.' },
        { term: 'Werkpakket', def: 'Een stuk werk met één eigenaar en een duidelijk resultaat, klein genoeg om als af of niet af te tellen.' },
      ],
    },
    {
      id: 'pm.run.exception',
      gist: 'Escaleer op de prognose, niet op de overschrijding: EAC is BAC / CPI als de efficiëntie doorloopt, en je geeft opties en een advies.',
      title: 'Sturen op uitzondering',
      pre: [
        {
          q: 'De stuurgroep gaf de projectleider een kostentolerantie van plus 10%. Nu zit je 4% over budget, maar de prognose komt uit op 12% over. Wanneer meld je dit?',
          options: ['Pas als de uitgaven echt meer dan 10% boven het budget liggen', 'Nu, want de prognose van 12% valt buiten de tolerantie', 'In het eerstvolgende voortgangsrapport, want 4% valt binnen de afspraak', 'Aan het eind, als je weet of de prognose uitkomt'],
          answer: 'Nu, want de prognose van 12% valt buiten de tolerantie',
          why: 'Je escaleert op de prognose, niet pas als de grens echt overschreden is. Dan zijn er nog opties.',
        },
      ],
      parts: [
        {
          id: 'bounds',
          title: 'Grenzen waarbinnen je vrij bent',
          teach: [
            'Een stuurgroep die elk detail beoordeelt, kost senior mensen veel tijd en laat de projectleider weinig ruimte. Daarom bestaat sturen op uitzondering (management by exception), een principe uit PRINCE2, de Britse projectmethode: er worden grenzen afgesproken en de projectleider stuurt daarbinnen zelf.\n\nZolang het project binnen de grenzen blijft, krijgt de stuurgroep een korte voortgangsrapportage (highlight report) en hoeft ze niets te doen.',
            'Die grenzen heten toleranties: de toegestane afwijking van het plan. Voorbeeld: “kosten plus of min 10%, tijd plus twee weken, scope: geen enkel must-have deel mag vervallen”. Bij een budget van 50.000 euro ligt de kostengrens dan op 55.000.\n\nToleranties zijn getrapt: het management boven het project stelt de projecttolerantie vast, de stuurgroep geeft de projectleider per fase een tolerantie, en hij geeft elk team per werkpakket een kleinere. In DMAIC valt zo’n fasegrens samen met de fasepoort.',
          ],
          why: [
            'Senior mensen hebben weinig aandacht te besteden. Met een grens kan de projectleider afwijkingen opvangen waarvan de gevolgen binnen blijven wat de stuurgroep al had afgesproken te dragen. Pas een afwijking daarbuiten vraagt haar besluit.',
            'Een grens maakt vooraf duidelijk wanneer iets voor de stuurgroep is en wanneer niet. Zo hoeft de projectleider niet elke keer te raden of hij moet bellen.',
          ],
          simpler: [
            'Denk aan een kind dat zelf mag kiezen wat het koopt voor een tientje zakgeld, maar bij een grote aankoop eerst vraagt. De ouders hoeven niet elke snoepaankoop te zien. De stuurgroep werkt zo met de projectleider.',
            'Denk aan een budget voor het schoolreisje: een bedrag met wat marge erboven. Blijf je daarbinnen, dan regelt de leerkracht het zelf. Ga je erover, dan moet de directeur akkoord geven. Die marge is de tolerantie.',
          ],
          pictures: [
            {
              id: 'pm.run.exception.cascade',
              alt: 'Stroomschema van toleranties van het management boven het project, via de stuurgroep per fase, naar de projectleider per werkpakket.',
            },
          ],
          ask: ['r2', 'c0', 'c1'],
        },
        {
          id: 'eac',
          title: 'De prognose van de kosten',
          teach: [
            'Dreigt een tolerantie overschreden te worden, dan schrijf je een uitzonderingsrapport (exception report). Belangrijk: je meldt het als de prognose buiten de grens valt, niet pas als het al gebeurd is. Een project kan nu nog onder budget zitten en toch op weg zijn naar een overschrijding.',
            'De prognose van de kosten heet de EAC (estimate at completion): wat het hele project naar verwachting gaat kosten. Een veelgebruikte formule is BAC gedeeld door CPI. De BAC (budget at completion) is het totale budget; de CPI is de verhouding tussen verdiende waarde en werkelijke kosten (EV gedeeld door AC).\n\nVoorbeeld: BAC 90.000 euro en CPI 0,9. Dan is EAC = 90.000 / 0,9 = 100.000 euro.',
          ],
          why: [
            'Als je wacht tot de grens is gehaald, is het geld al uitgegeven en kan de stuurgroep alleen nog achteraf toekijken. Een prognose geeft tijd om bij te sturen.',
            'Levert elke uitgegeven euro maar negentig cent aan werk op, dan kost het hele werk een tiende meer dan begroot. Delen door de CPI rekent die verhouding door tot het eind.',
          ],
          simpler: [
            'Denk aan een tankbeurt: je ziet de brandstofmeter nog op de helft staan, maar je rekent uit dat je er niet meer mee thuiskomt. Dan tank je nu, niet pas als de motor stopt.',
            'Denk aan een taxameter. Hij rekent per kilometer al meer dan de offerte zei. Blijft dat tarief zo doorlopen, dan kun je de eindprijs uitrekenen lang voordat je er bent.',
          ],
          ask: ['r0', 'c2'],
        },
        {
          id: 'assumption',
          title: 'Welke aanname gebruik je?',
          teach: [
            'Die formule veronderstelt dat de huidige kostenefficiëntie zo doorloopt. Was de overschrijding eenmalig, dan gebruik je liever AC plus het resterende werk tegen budget: EAC = AC + (BAC − EV). Kies en zeg welke aanname je gebruikt.',
            'Voorbeeld: BAC 100.000 euro en CPI 0,8. Dan is EAC = 100.000 / 0,8 = 125.000 euro. Met een tolerantie van 10% ligt de grens op 110.000: tijd voor een uitzonderingsrapport.',
          ],
          why: [
            'De CPI van nu voorspelt de toekomst alleen goed als de oorzaak van de dure start blijft. Was het een eenmalige tegenvaller, dan hoort die niet nog eens mee te tellen in het resterende werk.',
            'Een prognose is zo goed als haar aanname. Zeg je erbij welke aanname je gebruikt, dan kan de stuurgroep zelf beoordelen of ze de uitkomst gelooft.',
          ],
          simpler: [
            'Denk aan een reis waarbij je de eerste dag door een file twee uur vertraging had. Rij je daarna normaal, dan was de vertraging eenmalig. Blijft het druk, dan loopt ze door. Welke van de twee geldt bepaalt je aankomsttijd.',
            'Denk aan een weerbericht dat zegt: als de wind blijft, regent het morgen. Door de voorwaarde erbij te noemen kun je zelf beslissen of je het gelooft. Een prognose met haar aanname erbij werkt hetzelfde.',
          ],
          ask: ['r3', 'c3'],
        },
        {
          id: 'report',
          title: 'Het uitzonderingsrapport',
          teach: [
            'Een uitzonderingsrapport bevat: wat er gebeurt, waarom, de gevolgen, de opties en je advies. De stuurgroep moet kunnen kiezen; een bedrag alleen laat niets te kiezen.',
            'Wat misgaat: toleranties die nooit zijn afgesproken, zodat elke afwijking naar de stuurgroep gaat of geen enkele. Of een projectleider die een prognose “bijstelt” tot hij net binnen de grens valt.\n\nSmalle grenzen geven controle maar veel escalaties; brede grenzen geven ruimte maar meer verrassingen. Een scherpe vraag in de eerste stuurgroep: “Bij welke afwijking willen jullie dat ik bel?”',
          ],
          why: [
            'Een stuurgroep kan alleen kiezen uit opties die je haar voorlegt. Alleen een bedrag laat haar achter met een probleem; opties en een advies maken er een besluit van.',
            'Een grens die niet is afgesproken geeft geen houvast: dan escaleert iedereen te veel of te weinig. Wie de prognose bijstelt om binnen de grens te blijven, haalt de reden voor de grens weg.',
          ],
          simpler: [
            'Denk aan een bezoek aan de garage. Zegt de monteur alleen dat het duur wordt, dan sta je met lege handen. Zegt hij wat er kapot is, wat het kost, de twee manieren om het te herstellen en wat hij zou kiezen, dan kun je beslissen.',
            'Denk aan een spamfilter die nooit is afgesteld: óf alles komt bij je binnen, óf belangrijke mail verdwijnt. Pas als je vooraf bepaalt wat spam is, helpt het filter.',
          ],
          example: {
            kind: 'faded',
            text: 'Je bent junior Lean-consultant bij een levensmiddelenfabriek. De fase “pilot op lijn 2” heeft een budget (BAC) van 80.000 euro, kostentolerantie plus 10%, tijdtolerantie plus twee weken. In week 8 is de CPI 0,9. De planning loopt op schema. De projectleider wil niks melden: “We zitten nog onder de 80.000 aan uitgaven.”',
            ask: 'Wat is de prognose (EAC), valt die binnen de tolerantie, en wat doe je?',
            reveal: 'EAC = 80.000 / 0,9 ≈ 88.900 euro. De grens is 80.000 × 1,1 = 88.000 euro. De prognose valt er net buiten.\n\nDat is een uitzonderingsrapport, ook al zijn de uitgaven nog onder budget. Eerst checken of de overschrijding structureel is of eenmalig; was het één dure meting, dan komt de prognose lager uit. Is het structureel, dan naar de stuurgroep met opties: extra budget, een kleinere scope, of goedkoper werken. Met een advies.',
          },
          ask: ['r1', 'c4', 'c5'],
        },
      ],
      said: 'Wat je hoort in projecten: “We gaan er nog niet over, dus er is niks te melden.”',
      recall: [
        {
          q: 'Een fase heeft een budget (BAC) van 200 duizend euro. Tot nu toe is voor 100 duizend aan werk af (EV) en 125 duizend uitgegeven (AC). De efficiëntie blijft gelijk. Welke prognose (EAC) meld je, in duizenden euro’s?',
          number: 250,
          tolerance: 1,
          unit: 'duizend euro',
          hint: 'Bereken eerst de CPI uit de verdiende waarde en de werkelijke kosten, en deel dan het budget daardoor.',
          why: 'CPI = 100 / 125 = 0,8; EAC = BAC / CPI = 200 / 0,8 = 250 duizend euro.',
        },
        {
          q: 'Je prognose valt buiten de kostentolerantie en je schrijft een uitzonderingsrapport. De projectleider wil het kort houden en alleen het extra bedrag noemen. Wat mag er niet ontbreken?',
          options: ['Een overzicht van de uren per week, zodat de stuurgroep de overschrijding kan verklaren', 'De nieuwe planning met de volledige takenlijst, zodat de stuurgroep het plan opnieuw beoordeelt', 'De maatregelen die het team al genomen heeft, met het excuus van de projectleider', 'De oorzaak, de gevolgen, de opties en jouw advies, naast het bedrag'],
          answer: 'De oorzaak, de gevolgen, de opties en jouw advies, naast het bedrag',
          why: 'De stuurgroep moet kunnen kiezen; daarvoor heeft ze oorzaak, gevolgen, opties en een advies nodig. Het bedrag alleen laat niets te kiezen, een uren- of planningsoverzicht is detail.',
        },
        {
          q: 'Een fase heeft een budget van 120 duizend euro en een kostentolerantie van plus 10%. De prognose komt uit op 135 duizend. Hoeveel duizend euro ligt de prognose boven de grens van de tolerantie, niet boven het budget?',
          number: 3,
          tolerance: 0.1,
          unit: 'duizend euro',
          hint: 'Reken eerst de grens uit: het budget plus 10%. Trek die af van de prognose.',
          why: 'Grens = 120 × 1,1 = 132; 135 − 132 = 3 duizend euro erboven (15 boven het budget).',
        },
        {
          q: 'Eén dure meting maakte de fase 10 duizend euro duurder en dat gebeurt niet nog eens. BAC is 200, EV 100 en AC 110, alles in duizenden euro’s. Welke prognose (EAC) past het best?',
          options: ['EAC is 200 duizend: het budget blijft staan, want de fase is nog niet klaar', 'EAC is 220 duizend: het budget gedeeld door de CPI, de overschrijding loopt door', 'EAC is 210 duizend: de werkelijke kosten plus het resterende werk tegen budget', 'EAC is 100 duizend: de verdiende waarde, want dat is het werk dat af is'],
          answer: 'EAC is 210 duizend: de werkelijke kosten plus het resterende werk tegen budget',
          why: 'De overschrijding was eenmalig, dus het resterende werk van 100 kost wat begroot was: 110 + (200 − 100) = 210. BAC / CPI = 200 / 0,91 ≈ 220 gaat ervan uit dat het zo doorloopt.',
        },
      ],
      practice: [
        {
          q: 'Je legt een nieuwe collega uit hoe toleranties in een project doorlopen. Koppel elke rol aan wat die doet.',
          kind: 'match',
          pairs: [
            ['Management boven het project', 'Stelt de projecttolerantie vast'],
            ['Stuurgroep', 'Geeft de projectleider per fase een tolerantie'],
            ['Projectleider', 'Geeft elk team per werkpakket een kleinere tolerantie'],
            ['Voortgangsrapportage', 'Korte update zolang het project binnen de grenzen blijft'],
          ],
          why: 'De toleranties lopen van boven naar beneden steeds kleiner, en binnen de grenzen volstaat een korte rapportage.',
        },
        {
          q: 'De stuurgroep bepaalt toleranties voor een project. Welke van deze zijn voorbeelden van toleranties? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Kosten mogen 10% van het budget afwijken',
            'De stuurgroep vergadert op de eerste dinsdag van de maand',
            'De einddatum mag twee weken schuiven',
            'Geen must-have deel van de scope mag vervallen',
            'De projectleider stuurt op vrijdag een voortgangsrapportage',
          ],
          answers: [
            'Kosten mogen 10% van het budget afwijken',
            'De einddatum mag twee weken schuiven',
            'Geen must-have deel van de scope mag vervallen',
          ],
          why: 'Een tolerantie is een toegestane afwijking van het plan, zoals in kosten, tijd of scope. Een vergaderdag en een rapportagemoment zijn geen afwijking.',
        },
        {
          q: 'Een project heeft een budget (BAC) van 60 duizend euro en een CPI van 0,75. De efficiëntie blijft gelijk. Welke prognose (EAC) hoort daarbij?',
          options: ['45 duizend euro', '80 duizend euro', '60 duizend euro', '75 duizend euro'],
          answer: '80 duizend euro',
          why: 'EAC = BAC / CPI = 60 / 0,75 = 80 duizend euro. Vermenigvuldigen geeft 45 en laat de overschrijding verdwijnen.',
        },
        {
          q: 'Je twijfelt welke aanname bij je prognose past. Welke situaties passen bij “AC plus het resterende werk tegen budget”? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Het team werkt structureel duurder dan verwacht',
            'Een eenmalige overschrijding, zoals één dure meting',
            'Week na week blijkt het werk duurder, zonder duidelijke reden',
            'Een leverancier vroeg eenmalig een toeslag en rekent nu weer normaal',
          ],
          answers: [
            'Een eenmalige overschrijding, zoals één dure meting',
            'Een leverancier vroeg eenmalig een toeslag en rekent nu weer normaal',
          ],
          why: 'Die aanname past bij een eenmalige tegenvaller. Bij structureel duurder werk loopt de overschrijding door en past BAC gedeeld door CPI.',
        },
        {
          q: 'Je merkt dat de prognose buiten de kostentolerantie valt. Zet je stappen op een verstandige volgorde.',
          kind: 'order',
          items: [
            'Reken de prognose (EAC) uit en zeg welke aanname je gebruikt',
            'Vergelijk de prognose met de grens van de tolerantie',
            'Schrijf het uitzonderingsrapport met oorzaak, gevolgen, opties en advies',
            'Leg het rapport voor aan de stuurgroep, nadat je de betrokkenen hebt ingelicht',
          ],
          why: 'Eerst de prognose en haar aanname, dan de toets aan de grens, dan het rapport, en pas dan de stuurgroep.',
        },
        {
          q: 'De prognose van een fase komt net boven de grens van de tolerantie uit. De projectleider wil de CPI nog wat “bijstellen” zodat de prognose er net onder valt. Wat zeg je?',
          options: [
            'Dat kan, zolang je de aanpassing in het rapport onderbouwt met een extra zinnetje',
            'Meld de prognose met oorzaak, opties en advies; een bijgestelde prognose haalt de reden voor de grens weg',
            'Wacht tot de uitgaven de grens echt raken, dan is er geen discussie meer over de prognose',
            'Laat de stuurgroep zelf de CPI kiezen die zij het meest aannemelijk vindt',
          ],
          answer: 'Meld de prognose met oorzaak, opties en advies; een bijgestelde prognose haalt de reden voor de grens weg',
          why: 'De grens bestaat om vroeg te escaleren. Bijstellen tot je er net onder valt verbergt precies wat de stuurgroep moet weten.',
        },
      ],
      situation: {
        scene: 'Je bent junior Lean-consultant bij een automatiseringsleverancier, in een project om een robotcel bij een klant in bedrijf te nemen. Er zijn nooit toleranties afgesproken. Elke week mailt de directeur van de klant over kleine afwijkingen, en de projectleider is de helft van zijn tijd kwijt aan uitleg.',
        ask: 'Wat stel je voor?',
        model: 'Ik zou in de volgende stuurgroep voorstellen om toleranties af te spreken: bijvoorbeeld kosten plus of min 10%, tijd plus twee weken, en geen must-have functie die vervalt. Binnen die grenzen krijgt de directeur een korte rapportage om de twee weken. Dreigt een grens overschreden te worden, dan melden we het meteen met een uitzonderingsrapport, met opties en advies.',
        rubric: [
          'Stelt concrete toleranties voor op meerdere aspecten',
          'Legt uit wat er binnen de grenzen gebeurt',
          'Belooft melding op de prognose, met opties en advies',
        ],
        pushback: {
          lines: [
            '“Dus jullie willen dat ik minder hoor? Dat voelt alsof jullie dingen willen verstoppen.”',
            '“10% van een half miljoen is vijftigduizend euro. Dat ga ik echt niet zomaar vrijgeven.”',
          ],
          model: '“Je hoort niet minder, je hoort het belangrijke eerder: zodra een grens in gevaar komt, niet pas als hij overschreden is. En de hoogte bepaal jij. Is 10% te veel, dan maken we het 5%. Dan weet je dat je elke afwijking daarboven meteen hoort.”',
          rubric: [
            'Erkent zijn wantrouwen',
            'Legt uit dat melding op de prognose juist eerder is',
            'Laat de hoogte van de tolerantie bij hem',
          ],
        },
      },
      sayIt: 'Leg een sponsor in 60 seconden uit wat toleranties zijn en wanneer je een uitzonderingsrapport stuurt.',
      terms: [
        { term: 'Sturen op uitzondering', def: 'Management by exception: binnen afgesproken grenzen stuurt de projectleider zelf; de stuurgroep grijpt alleen in als een grens in gevaar komt.' },
        { term: 'Tolerantie', def: 'De toegestane afwijking van het plan, bijvoorbeeld kosten plus of min 10% of tijd plus twee weken.' },
        { term: 'Uitzonderingsrapport', def: 'Een melding aan de stuurgroep dat een tolerantie dreigt te worden overschreden, met oorzaak, gevolgen, opties en advies.' },
        { term: 'EAC', def: 'Estimate at completion: de prognose van de totale kosten aan het eind van het project.' },
        { term: 'BAC', def: 'Budget at completion: het totale goedgekeurde budget van het project of de fase.' },
      ],
    },
    {
      id: 'pm.run.scope',
      gist: 'Scope creep is groei zonder besluit: je blokkeert niet maar laat zien wat elk verzoek kost, en de sponsor beslist.',
      title: 'Scope creep',
      pre: [
        {
          q: 'Een klant zegt in week 5: “Als je toch bezig bent, kun je ook even naar lijn 4 kijken?” Wat is dit, volgens de les?',
          options: ['Scope creep: een klein verzoek dat ongemerkt scope toevoegt', 'Een wijzigingsverzoek, want het is door de klant gevraagd', 'Gold plating, want het project levert iets extra’s op', 'Een terechte scopewijziging, want de klant betaalt het project'],
          answer: 'Scope creep: een klein verzoek dat ongemerkt scope toevoegt',
          why: 'Een klein verzoek dat niemand formeel afspreekt is scope creep. Een wijzigingsverzoek is schriftelijk met impact en de sponsor beslist; gold plating is wat het team zelf toevoegt.',
        },
      ],
      parts: [
        {
          id: 'creep',
          title: 'Scope die ongemerkt groeit',
          teach: [
            'Scope is wat het project wel en niet oplevert. Scope creep is die scope die ongemerkt groeit zonder dat iemand het formeel afspreekt. Het komt als “als je toch bezig bent, kun je ook even naar lijn 4 kijken?” of “kun je aanschuiven bij het overleg over het nieuwe ERP?”, het bedrijfsbrede systeem voor orders, voorraad en planning. Elk verzoek is klein en redelijk.',
            'Signalen: nieuwe mensen bij je overleggen, een doelzin die verschuift, en jij die ’s avonds doorwerkt terwijl de planning zegt dat je op koers ligt.',
          ],
          why: [
            'Elk verzoek afzonderlijk is klein genoeg om ja op te zeggen, en niemand telt ze bij elkaar op. Zo groeit het werk in kleine stappen die niemand als een besluit voelt.',
            'Elk teken is het spoor van een verzoek dat nooit is afgewogen: nieuwe mensen komen met nieuwe wensen, de doelzin schuift mee met het toegevoegde werk, en avondwerk laat zien dat het plan niet meer bij de echte belasting past.',
          ],
          simpler: [
            'Denk aan een bord dat steeds een scheppeltje extra krijgt van de gastheer. Geen scheppeltje is een probleem, maar na een paar rondes is het bord vol en past er niets meer bij. Niemand heeft besloten dat het vol zou raken.',
            'Denk aan een rugzak voor een dagwandeling. Als je halverwege merkt dat hij zwaarder wordt en je heupen pijn doen, terwijl je niets hebt ingepakt dat je kunt aanwijzen, heeft iemand er onderweg steentjes ingestopt.',
          ],
          ask: ['r3'],
        },
        {
          id: 'goal',
          title: 'De doelzin als toets',
          teach: [
            'De doelzin is één regel die zegt wat het project moet bereiken, bijvoorbeeld “afgezegde klussen in de week voor uitvoering van 18% naar onder de 8% voor juni”. Toets elk verzoek daaraan: dient het de doelzin?',
            'Maak daarna elk verzoek zichtbaar: wat er gevraagd wordt, door wie, waarom, en wat het doet met tijd, kosten, risico en het doel. Kleine dingen gaan op een lijst die je wekelijks doorloopt. Grotere worden een wijzigingsverzoek: een schriftelijk verzoek met de impact, waar de sponsor over beslist. De sponsor is de manager die het project betaalt.',
          ],
          why: [
            'Een project heeft één doel, en werk dat daar niet aan bijdraagt kost uren zonder opbrengst. Een scherpe doelzin geeft je een toets die niet van je gevoel afhangt.',
            'Een verzoek dat onzichtbaar blijft, wordt nooit afgewogen en groeit stilletjes. Op papier kun je het naast de planning leggen en ziet de sponsor wat het kost.',
          ],
          simpler: [
            'Denk aan een boodschappenbriefje. Staat erop wat je voor het avondeten nodig hebt, dan zie je meteen dat een bak ijs er niet bij hoort. Zonder briefje koop je alles wat je tegenkomt. De doelzin is dat briefje.',
            'Denk aan een incheckbalie op een luchthaven. Een raamplaats regelt de medewerker zelf; voor een extra zware koffer roept ze een leidinggevende, die weet wat het kost. Zo is de prijs bekend en loopt de rij niet vast.',
          ],
          ask: ['r1'],
        },
        {
          id: 'price',
          title: '“Ja, en dit kost het”',
          teach: [
            'Zeg “ja, en dit kost het”. “We kunnen lijn 4 erbij nemen. Dat is ongeveer drie weken extra, of de ploegoverdracht valt af. Wat heeft je voorkeur?”\n\nJe zegt geen nee; je laat de afweging zien: wat je opgeeft om iets anders te krijgen. De meeste verzoeken krimpen of verdwijnen zodra ze een prijs hebben.',
            'Beslis nooit alleen over scope; het is niet jouw project, het is het hunne. Als junior voelt het riskant om een senior klant tegen te spreken. Je spreekt hem ook niet tegen; je vraagt de sponsor om te kiezen.\n\nSoms is de wijziging terecht, omdat het oorspronkelijke doel niet klopte. Pas de scope dan officieel aan, met een nieuwe doelzin en planning. In de meeste verbeterprojecten doet de stuurgroep dat.',
          ],
          why: [
            'Een prijs dwingt de vrager na te denken of het hem dat waard is. Een nee roept verzet op, en een ja zonder prijs maakt jou verantwoordelijk voor het gat in de planning.',
            'Scope is een afweging tussen doel, tijd en geld, en alleen de sponsor kan zo’n keuze maken. De consultant ziet het project; de sponsor draagt de gevolgen.',
          ],
          simpler: [
            'Denk aan een aannemer die op een extra raam niet nee zegt, maar de prijs en de extra weken noemt. Veel klanten laten het raam dan zitten. De aannemer heeft niets geweigerd, alleen het verschil zichtbaar gemaakt.',
            'Denk aan een kok die gevraagd wordt een gerecht toe te voegen aan het menu. Hij beslist dat niet alleen: de eigenaar van het restaurant kiest, want die betaalt en draagt de gevolgen als het misgaat.',
          ],
          example: {
            kind: 'worked',
            text: 'Je project bij een kabelfabrikant om de weekplanning te verbeteren is begroot op 40 consultantdagen, de tijd van de consultant die de klant betaalt.\n\nIn week 5 heb je ja gezegd tegen vijf kleine verzoeken: een rapportage voor verkoop, een check op voorraadniveaus, een sessie met het nieuwe ERP-team en twee extra analyses. Elk ongeveer 2 dagen. Samen: 10 dagen, 25% extra, en de planning staat nog op groen.\n\nJe zet de lijst met de impact op papier en legt hem bij de sponsor: “Deze vijf kwamen binnen. Samen kosten ze 10 dagen. Optie A: we houden ze en de einddatum schuift twee weken. Optie B: de voorraadcheck en de ERP-sessie vallen af.” Hij kiest B en vertelt het verkoop zelf.',
          },
          ask: ['r2', 'r0', 'c1'],
        },
        {
          id: 'plating',
          title: 'Gold plating en de weekvraag',
          teach: [
            'Let ook op je eigen kant. Gold plating is dat het team extra’s toevoegt waar niemand om vroeg: een mooier dashboard, nog één analyse. Het voelt als service, maar het eet dezelfde uren op als scope creep.',
            'Experts verschillen over hoe streng je moet zijn. Sommigen tellen elk uur; anderen houden een kleine reserve voor gunsten die goodwill opleveren, vaak zo’n 10% van het budget: een vuistregel, geen norm. Vraag in elk geval wekelijks: “Dient alles waar we deze week aan werkten de doelzin?”',
          ],
          why: [
            'Extra werk voelt als service omdat de klant het ziet, maar de uren komen van het werk dat wel gevraagd was. Zo schuift de planning op zonder dat iemand heeft gekozen.',
            'Een kleine reserve voor gunsten houdt de relatie goed zonder het project uit te hollen. Een vaste weekvraag houdt afwijkingen klein voordat ze zich opstapelen.',
          ],
          simpler: [
            'Denk aan een kapper die er gratis een extra masker bij geeft. De klant is blij, maar die minuten komen van de volgende klant, die nu moet wachten. Niemand heeft dat besloten, het schuift gewoon op.',
            'Denk aan een databundel op je telefoon. Af en toe een beetje over je bundel gaan kost weinig, maar kijk je nooit naar je verbruik, dan loopt het elke maand op. Wekelijks kijken houdt het klein.',
          ],
          ask: ['r4', 'c0'],
        },
      ],
      said: 'Wat je hoort in projecten: “Het is maar één klein dingetje extra. Je bent hier toch al?”',
      recall: [
        {
          q: 'Je project is begroot op 40 consultantdagen. Je zegt ja op vijf kleine verzoeken van elk twee dagen en het project staat nog op groen. Met hoeveel procent van de oorspronkelijke 40 dagen is de scope gegroeid?',
          number: 25,
          tolerance: 0.5,
          unit: '%',
          hint: 'Tel eerst de extra dagen op, deel dan door de oorspronkelijke 40 en reken om naar procenten.',
          why: '5 × 2 = 10 dagen; 10 / 40 = 25%.',
        },
        {
          q: 'Een afdelingshoofd bij de klant vraagt om een flinke uitbreiding van het project. Wie neemt het besluit?',
          options: ['De consultant, want hij kent de planning het best', 'Het afdelingshoofd, want hij weet wat zijn afdeling nodig heeft', 'De sponsor, die tijd, kosten en doel tegen elkaar afweegt', 'Het team, want het team moet het extra werk doen'],
          answer: 'De sponsor, die tijd, kosten en doel tegen elkaar afweegt',
          why: 'Scope moet je afwegen tegen tijd, kosten en doel, en dat is aan de sponsor. Niet aan jou, en niet aan wie het vraagt.',
        },
        {
          q: 'Een klant vraagt om lijn 4 erbij. Je antwoordt: “Ja, en dit kost het.” Wat bereik je daarmee?',
          options: ['De afweging wordt zichtbaar, zodat de juiste persoon kan kiezen', 'Je weigert het verzoek beleefd, zodat de klant de verantwoordelijkheid draagt', 'Je legt vast dat het extra werk buiten de afspraken valt en houdt de planning', 'Je noemt de prijs en beslist daarna zelf met het team of het past'],
          answer: 'De afweging wordt zichtbaar, zodat de juiste persoon kan kiezen',
          why: 'Je blokkeert niet; je laat zien wat je opgeeft om iets anders te krijgen, en de sponsor kiest. Zelf beslissen over scope doe je nooit alleen.',
        },
        {
          q: 'Je project staat op groen, maar je werkt ’s avonds door. Welk teken wijst het sterkst op scope creep?',
          options: ['De sponsor stelt in de stuurgroep kritische vragen over de voortgang', 'Het team bespreekt de risico’s wekelijks in het teamoverleg', 'Een leverancier levert een week later dan afgesproken', 'Nieuwe mensen aan tafel en een doelzin die verschuift'],
          answer: 'Nieuwe mensen aan tafel en een doelzin die verschuift',
          why: 'Nieuwe stakeholders brengen nieuwe wensen en een verschuivend doel laat zien dat het project verandert. Kritische vragen of wekelijkse risico’s horen bij een gezond project, en een late levering is een issue, geen groei van de scope.',
        },
        {
          q: 'Je team bouwt een extra rapportage in het dashboard omdat het mooi is. Niemand vroeg erom. Wat is dit?',
          options: [
            'Scope creep: de klant voegt ongemerkt werk toe',
            'Een wijzigingsverzoek dat de sponsor moet goedkeuren',
            'Een terechte verbetering: extra service verhoogt de tevredenheid',
            'Gold plating: het team voegt zelf extra’s toe, en dat eet dezelfde uren op',
          ],
          answer: 'Gold plating: het team voegt zelf extra’s toe, en dat eet dezelfde uren op',
          why: 'Gold plating is werk dat het team zelf toevoegt zonder dat iemand erom vroeg. Het kost dezelfde uren als scope creep, ook al voelt het als service.',
        },
      ],
      practice: [
        {
          q: 'Je legt een nieuwe collega de begrippen rond scope uit. Koppel elk begrip aan zijn omschrijving.',
          kind: 'match',
          pairs: [
            ['Scope creep', 'Scope die ongemerkt groeit zonder dat iemand het afspreekt'],
            ['Gold plating', 'Extra’s die het team zelf toevoegt zonder dat iemand erom vroeg'],
            ['Wijzigingsverzoek', 'Een schriftelijk verzoek met de impact, waar de sponsor over beslist'],
            ['Doelzin', 'Eén regel die zegt wat het project moet bereiken'],
          ],
          why: 'Scope creep en gold plating zijn twee kanten van ongemerkte groei; het wijzigingsverzoek en de doelzin zijn je middelen ertegen.',
        },
        {
          q: 'Een klant vraagt of lijn 4 er ook bij kan. Zet je reactie op een verstandige volgorde.',
          kind: 'order',
          items: [
            'Toets het verzoek aan de doelzin',
            'Maak zichtbaar wat het kost aan tijd, kosten, risico en doel',
            'Zeg “ja, en dit kost het” en laat de afweging zien',
            'Laat de sponsor kiezen',
          ],
          why: 'Eerst de toets aan het doel, dan de prijs, dan de afweging naar de klant, en tot slot kiest de sponsor.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder, het bedrijf achter het regionale stroomnet. Op de gang vraagt een regiomanager: “Nu je toch naar de planning kijkt, kun je ook onze materiaalreserveringen even rechtzetten?” Hij bedoelt het vastleggen van kabels en onderdelen voor geplande klussen. “Kan niet veel werk zijn.”',
        ask: 'Wat zeg je?',
        model: '“Interessant, en het raakt de planning waarschijnlijk ook. Ik kan nog niet inschatten hoeveel werk het is. Laat me opschrijven wat je ervan wilt en inschatten wat het doet met de huidige planning. Dan leg ik het bij de sponsor neer, zodat zij kan beslissen of we het toevoegen en wat er dan schuift.”',
        rubric: [
          'Neemt het verzoek serieus in plaats van nee te zeggen',
          'Maakt de impact zichtbaar voordat hij ja zegt',
          'Legt het besluit bij de sponsor',
        ],
        pushback: {
          lines: [
            '“Kom op, het is iets kleins. Je spreekt toch al dezelfde mensen. Maak het niet bureaucratisch.”',
            '“Als ik voor elk dingetje langs de sponsor moet, heb ik helemaal niks aan dit project.”',
          ],
          model: '“Het kan best klein zijn, en ik help je graag. Ik weet alleen nog niet wat het doet met het planningswerk. Geef me twee dagen om het in te schatten; daarna beslissen jij en de sponsor samen. Als het echt klein is, is dat een gesprek van vijf minuten.”',
          rubric: [
            'Erkent zijn verzoek en de wens om geen bureaucratie',
            'Houdt vast aan eerst inschatten en een besluit van de sponsor',
            'Stelt een snelle, concrete route naar een besluit voor',
          ],
        },
      },
      sayIt: 'Leg een teamlid in 60 seconden uit hoe je omgaat met “kleine” extra verzoeken van de klant.',
      terms: [
        { term: 'Scope', def: 'Wat het project wel en niet oplevert.' },
        { term: 'Scope creep', def: 'Het project dat langzaam groeit door kleine toevoegingen die niemand formeel heeft afgesproken.' },
        { term: 'Doelzin', def: 'Eén zin die zegt wat het project moet bereiken, om verzoeken aan te toetsen.' },
        { term: 'Wijzigingsverzoek', def: 'Een schriftelijk verzoek tot scopewijziging met de impact, waar de sponsor over beslist.' },
        { term: 'Afweging', def: 'Wat je opgeeft om iets anders te krijgen: meer scope kost tijd, geld of een ander deel van de planning.' },
        { term: 'Gold plating', def: 'Het projectteam dat extra’s toevoegt waar niemand om vroeg.' },
      ],
    },
    {
      id: 'pm.run.change',
      gist: 'Beheer wijzigingen met een licht proces: vastleggen, impact op meer dan geld analyseren, beslissen, uitvoeren, communiceren; kleine tellen op.',
      title: 'Wijzigingen beheersen',
      pre: [
        {
          q: 'De projectleider mag wijzigingen tot twee dagen zelf goedkeuren; boven vijf dagen in totaal beslist de sponsor. In een maand keurt hij vier wijzigingen van twee dagen goed. Waar let je op?',
          options: ['Op niets, want zijn mandaat van twee dagen is niet overschreden', 'Op de einddatum: pas als die verschuift is een besluit van de sponsor nodig', 'Op de wijzigingslog, of de vier wijzigingen met nummer en datum zijn opgeschreven', 'Op het totaal: acht dagen ligt boven de grens van de sponsor'],
          answer: 'Op het totaal: acht dagen ligt boven de grens van de sponsor',
          why: 'Kleine wijzigingen tellen op. Wat afzonderlijk binnen het mandaat valt, kan samen een besluit van de sponsor vragen.',
        },
      ],
      parts: [
        {
          id: 'process',
          title: 'Een vast proces voor wijzigingen',
          teach: [
            'Eén verzoek onthoud je, twintig niet. Daarom richt je een vast proces in: wijzigingsbeheer (change control), een vaste route voor elk verzoek om het plan te veranderen. Vijf stappen: vastleggen, de impact analyseren, beslissen, uitvoeren en communiceren.\n\nElk verzoek krijgt een regel in de wijzigingslog: nummer, datum, wie vraagt het, wat en waarom, de impact, het besluit en wie besliste. Eén tabblad naast de besluitenlijst is genoeg.',
            'De impactanalyse kijkt verder dan tijd en geld. Vraag per verzoek: wat doet het met de planning, het budget, de kwaliteit, de risico’s en de baten, de opbrengst waarvoor het project bestaat?\n\nVraag ook: wie merkt het nog meer? Een extra lijn in een pilot raakt ook de planner, het onderhoud en de leverancier van de sensoren. Schat het in met de mensen die het werk doen, niet alleen achter je laptop.',
          ],
          why: [
            'Verzoeken die via de gang en de mail binnenkomen raken zoek en worden twee keer beslist of nooit. Eén vaste plek zorgt dat elk verzoek dezelfde route volgt en terug te vinden is.',
            'Een wijziging raakt zelden alleen het onderdeel dat je ziet. Wie alleen naar geld kijkt, mist de gevolgen voor planning, kwaliteit en mensen, die later als nieuw probleem terugkomen.',
          ],
          simpler: [
            'Denk aan een postkamer. Zonder vakjes belandt elke brief op een hoop en weet niemand wat is beantwoord. Met een vast vakje per stap ziet iedereen waar een brief is en wie hem moet openen.',
            'Denk aan een extra kamer aanbouwen. Het kost geld, maar het raakt ook de tuin, de buren, de verwarming en je uitzicht. Wie alleen de bouwkosten telt, krijgt later nog rekeningen.',
          ],
          pictures: [
            {
              id: 'pm.run.change.steps',
              alt: 'Stroomschema van de vijf stappen van wijzigingsbeheer: vastleggen, de impact analyseren, beslissen, uitvoeren en communiceren.',
            },
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'mandate',
          title: 'Wie mag wat beslissen',
          teach: [
            'Niet elke wijziging hoeft naar de stuurgroep. Spreek een mandaat (delegated authority) af: wie mag tot welke grens zelf beslissen. Bijvoorbeeld: de projectleider tot twee dagen werk en geen gevolg voor de einddatum; de sponsor, de manager die het project betaalt, tot 10% van het budget; daarboven de stuurgroep.',
            'Tel goedgekeurde wijzigingen op. Meerdere “kleine” goedkeuringen kunnen samen boven de grens uitkomen van wie ze goedkeurde. Drie goedgekeurde wijzigingen van 2, 3 en 4 dagen zijn samen 9 dagen: ruim boven de twee dagen die de projectleider zelf mocht beslissen.',
          ],
          why: [
            'Beslissen kost tijd van senior mensen. Een grens per persoon houdt kleine besluiten bij wie het werk kent en bewaart de tijd van de sponsor voor wat echt telt.',
            'Elke wijziging afzonderlijk blijft binnen de grens, maar de gevolgen tellen op. Wie alleen per stuk kijkt, ziet pas te laat dat het totaal groter is dan wat iemand mocht beslissen.',
          ],
          simpler: [
            'Denk aan een hotelreceptionist die zelf een kleine korting mag geven, terwijl de manager over een grotere beslist en de eigenaar over een heel grote. Zo hoeft niet elk klein gunstje naar boven.',
            'Denk aan pinbetalingen: een koffie is elke keer klein, maar aan het eind van de maand staat er een flink bedrag. Je ziet het pas als je alle kleine bedragen bij elkaar optelt.',
          ],
          ask: ['r2', 'r0'],
        },
        {
          id: 'triage',
          title: 'Snel sorteren en licht houden',
          teach: [
            'Triage is het snel sorteren van verzoeken voordat je er veel tijd in steekt: direct ja (klein, binnen mandaat, past bij de doelzin), analyseren (groter of onzeker: eerst de impact bekijken) of direct nee (buiten het doel). Doe het wekelijks met de projectleider, in een kwartier.',
            'Zo blijft het proces licht. Een wijzigingsproces dat drie weken per verzoek kost, wordt omzeild via de gang.\n\nWat misgaat: een log met alleen de grote verzoeken, terwijl de kleine via de achterdeur binnenkomen. Of goedgekeurde wijzigingen die nooit in de planning terechtkomen. Een scherpe vraag: “Wat valt er af als dit erbij komt?”',
          ],
          why: [
            'Veel verzoeken zijn simpel te beslissen en een zware analyse zou ze onnodig vertragen. Snel sorteren laat de analysetijd naar de verzoeken gaan die het verdienen.',
            'Mensen kiezen de route met de minste moeite. Is het proces te traag, dan gaan ze eromheen, en dan klopt de log niet meer met wat er werkelijk gebeurt.',
          ],
          simpler: [
            'Denk aan een eerstehulppost: een schaafwond krijgt direct een pleister, een gebroken been wordt eerst bekeken, en wie niet bij de post hoort, wordt doorverwezen. Zo zit niemand te lang in de wachtkamer.',
            'Denk aan een lift die altijd te langzaam is: mensen nemen de trap. Een procedure die te lang duurt wordt net zo omzeild. Daarom houd je het licht en leg je de kleine verzoeken ook vast.',
          ],
          example: {
            kind: 'worked',
            text: 'Je bent junior Lean-consultant bij een metaalbedrijf, in een 5S-project (een methode om werkplekken op orde te brengen) met een budget van 60 consultantdagen. Mandaat: de projectleider tot 5 dagen per wijziging, de sponsor tot 10 dagen in totaal, daarboven de stuurgroep.\n\nIn maand twee komen drie verzoeken binnen. Je zet ze in de log en doet triage met de projectleider. Extra afdeling magazijn: 5 dagen. Fotoborden per werkplek: 3 dagen. Een audit-app: buiten het doel, nee.\n\nJe telt op: 5 + 3 = 8 dagen, onder de 10 van de sponsor, maar een eerdere wijziging van 4 dagen brengt het totaal op 12. Je legt het pakket bij de sponsor neer, met wat er dan schuift.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'Wat je hoort in projecten: “Dat was toch allang afgesproken? Dat heb ik in de kantine al tegen je gezegd.”',
      recall: [
        {
          q: 'Je project heeft 60 consultantdagen. In de wijzigingslog staan drie goedgekeurde wijzigingen van 3, 4 en 5 dagen. Met hoeveel procent is het werk gegroeid ten opzichte van het oorspronkelijke budget?',
          number: 20,
          tolerance: 0.5,
          unit: '%',
          hint: 'Tel eerst de dagen van de drie wijzigingen op en deel dat door het oorspronkelijke budget.',
          why: '3 + 4 + 5 = 12 dagen; 12 / 60 = 20%.',
        },
        {
          q: 'Een afdeling vraagt een extra lijn in de pilot. Wat neem je op in de impactanalyse?',
          options: ['De extra kosten en uren van het team, onderbouwd met een offerte', 'De gevolgen voor planning, budget, kwaliteit, risico’s en baten', 'De naam van de aanvrager, zijn motief en de datum van het verzoek', 'De lijst met eerdere wijzigingen en het besluit dat erover viel'],
          answer: 'De gevolgen voor planning, budget, kwaliteit, risico’s en baten',
          why: 'Een wijziging raakt meer dan geld; de beslisser moet het hele plaatje zien. Aanvrager, datum en eerdere wijzigingen horen in de log, niet in de impactanalyse.',
        },
        {
          q: 'De sponsor wil alle wijzigingen zelf goedkeuren. Wat is het voordeel van een mandaat met grenzen per persoon?',
          options: ['Kleine wijzigingen worden snel beslist en grote komen bij de juiste persoon', 'Het project blijft binnen de afgesproken scope, omdat er geen wijzigingen meer komen', 'De stuurgroep krijgt de kleine wijzigingen ook ter goedkeuring voorgelegd', 'De consultant krijgt meer zeggenschap over wat er in de scope hoort'],
          answer: 'Kleine wijzigingen worden snel beslist en grote komen bij de juiste persoon',
          why: 'Het proces blijft licht en wat ertoe doet komt bij wie erover gaat. Een mandaat voorkomt geen wijzigingen en maakt de consultant niet de beslisser.',
        },
        {
          q: 'Je wilt elke week een kwartier met de projectleider besteden aan nieuwe wijzigingsverzoeken. Wat is daarvan het doel?',
          options: ['De verzoeken bundelen voor de volgende stuurgroep, zodat die ze samen beoordeelt', 'Van de verzoeken die binnenkomen meteen een volledige impactanalyse maken', 'De verzoeken van klanten voorrang geven boven die van het team', 'De verzoeken snel sorteren in direct ja, eerst analyseren of direct nee'],
          answer: 'De verzoeken snel sorteren in direct ja, eerst analyseren of direct nee',
          why: 'Triage sorteert snel, zodat analysetijd naar de verzoeken gaat die het verdienen. Bundelen laat verzoeken wekenlang liggen en een volledige analyse van alles maakt het proces zwaar.',
        },
      ],
      practice: [
        {
          q: 'Een verzoek komt binnen en jij volgt het proces voor wijzigingsbeheer. Zet de vijf stappen op volgorde.',
          kind: 'order',
          items: [
            'Leg het verzoek vast in de wijzigingslog',
            'Analyseer de impact op planning, budget, kwaliteit, risico en baten',
            'Laat degene met het mandaat beslissen',
            'Voer de goedgekeurde wijziging uit',
            'Vertel de betrokkenen wat er besloten is en wat het betekent',
          ],
          why: 'Eerst vastleggen, dan de impact, dan het besluit, dan uitvoeren, en tot slot communiceren.',
        },
        {
          q: 'Je doet de wekelijkse triage van wijzigingsverzoeken. Koppel elke uitkomst aan wanneer die past.',
          kind: 'match',
          pairs: [
            ['Direct ja', 'Klein, binnen het mandaat en past bij de doelzin'],
            ['Analyseren', 'Groter of onzeker: eerst de impact bekijken'],
            ['Direct nee', 'Het verzoek valt buiten het doel van het project'],
            ['Wijzigingslog', 'Eén lijst met elk verzoek, de impact en het besluit'],
          ],
          why: 'Triage sorteert snel in ja, analyseren of nee; de log bewaart wat er van elk verzoek werd.',
        },
      ],
      situation: {
        scene: 'Je bent junior Lean-consultant bij een netbeheerder, in een project om de werkvoorbereiding te verbeteren. Er is geen wijzigingsproces. Verzoeken komen via mail, de gang en de stand-up, en niemand weet nog wat er is toegezegd. De planning klopt niet meer.',
        ask: 'Wat stel je de projectleider voor?',
        model: 'Ik stel een lichte wijzigingslog voor: één tabblad met verzoek, aanvrager, impact, besluit en wie besliste. Daarna een mandaat, bijvoorbeeld de projectleider tot twee dagen, de sponsor tot 10% van het budget, en daarboven de stuurgroep. Elke maandag een kwartier triage. Eerst zetten we alles wat al is toegezegd erin, en passen we de planning aan.',
        rubric: [
          'Stelt een lichte wijzigingslog voor',
          'Spreekt een mandaat met grenzen af',
          'Plant een vaste, korte triage en ruimt de bestaande toezeggingen op',
        ],
        pushback: {
          lines: [
            '“Nog een lijst? We hebben al een risicolijst, een actielijst en een besluitenlijst.”',
            '“Als ik voor alles een formulier moet invullen, gaan mensen het gewoon om me heen regelen.”',
          ],
          model: '“Terecht, het moet licht blijven. Geen formulier: één regel per verzoek, naast de besluitenlijst in hetzelfde bestand. Kleine dingen beslis jij zelf, meteen. Alleen wat de einddatum of het budget raakt gaat verder. Juist zonder lijst regelen mensen het om je heen, want dan weet niemand wat er al beloofd is.”',
          rubric: [
            'Erkent de zorg over te veel lijsten en bureaucratie',
            'Maakt het proces zo licht mogelijk',
            'Legt uit waarom het zonder log juist erger wordt',
          ],
        },
      },
      sayIt: 'Leg een projectleider bij de klant in 60 seconden uit hoe een licht wijzigingsproces werkt en wie waarover beslist.',
      terms: [
        { term: 'Wijzigingsbeheer', def: 'Change control: het vaste proces om wijzigingen vast te leggen, te analyseren, te beslissen, uit te voeren en te communiceren.' },
        { term: 'Wijzigingslog', def: 'De lijst met alle wijzigingsverzoeken, hun impact, het besluit en wie besliste.' },
        { term: 'Impactanalyse', def: 'Het inschatten wat een wijziging doet met planning, budget, kwaliteit, risico’s en baten.' },
        { term: 'Mandaat', def: 'Wie tot welke grens zelf mag beslissen over wijzigingen.' },
        { term: 'Triage', def: 'Verzoeken snel sorteren: direct ja, eerst analyseren, of direct nee.' },
      ],
    },
    {
      id: 'pm.run.replan',
      gist: 'Meet tegen het basisplan en pas het niet stilletjes aan; een nieuw plan beslist de stuurgroep, de managementreserve de sponsor.',
      title: 'Herplannen en reserves',
      pre: [
        {
          q: 'Een project loopt drie weken achter op het kritieke pad. Twee taken op dat pad staan nu na elkaar gepland. Wat kost meestal het minste geld om tijd terug te winnen?',
          options: ['De twee taken deels tegelijk laten lopen, tegen meer risico op overdoen', 'Extra mensen op beide taken zetten, zodat ze allebei sneller klaar zijn', 'Een taak buiten het kritieke pad versnellen, zodat het totaal korter wordt', 'Het project opnieuw plannen vanaf nul, met een nieuw basisplan'],
          answer: 'De twee taken deels tegelijk laten lopen, tegen meer risico op overdoen',
          why: 'Overlappen (fast-tracken) kost vooral risico, niet geld. Extra mensen (crashen) kost geld, en versnellen buiten het kritieke pad verandert de einddatum niet.',
        },
      ],
      parts: [
        {
          id: 'baseline',
          title: 'Het basisplan en wanneer een nieuw',
          teach: [
            'Het basisplan (baseline plan) is de goedgekeurde scope, planning en budget samen. Daartegen meet je de voortgang. Let op: dat is iets anders dan de nulmeting (baseline), het gemeten startpunt van het proces.\n\nHet basisplan verander je niet stilletjes. Je meet ertegen, je meldt afwijkingen, en alleen een goedgekeurde wijziging leidt tot een nieuw basisplan. Bewaar het oude, zodat je laat zien hoe het project veranderde.',
            'Wanneer maak je een nieuw basisplan? Als de afwijking structureel is en de stuurgroep een nieuwe koers kiest, bijvoorbeeld na een uitzonderingsrapport: het rapport waarmee je de stuurgroep om een besluit vraagt als een grens dreigt te worden overschreden. Niet elke maand om de kleuren groen te houden; dan meet je niks meer.\n\nEen scherpe vraag: “Tegen welk plan meten we nu, en wie heeft het goedgekeurd?”',
          ],
          why: [
            'Een meetlat die meebeweegt met wat je meet, laat nooit een afwijking zien. Pas als het plan vastligt, kun je zien hoeveel het project ervan afwijkt.',
            'Een structurele afwijking blijft, dus het oude plan beschrijft de werkelijkheid niet meer en een nieuwe koers heeft een nieuwe maatstaf nodig. Bij een tijdelijke dip hoort het plan niet te veranderen, want die herstelt zich vanzelf.',
          ],
          simpler: [
            'Denk aan een weegschaal waarvan je de nulstand steeds verschuift zodat je op je streefgewicht uitkomt. Je ziet nooit meer dat je aankomt. Houd de nulstand vast en schrijf op wanneer je hem bewust verandert.',
            'Denk aan een reisroute. Is een brug definitief afgesloten, dan kies je een nieuwe route en gebruik je die voortaan. Staat er alleen een kort werkverkeer, dan houd je de oude route en wacht je. Het hangt af van hoe lang het blijft.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'reserves',
          title: 'Twee reserves',
          teach: [
            'Een goed budget heeft twee reserves (PMI, PMBOK). De risicoreserve (contingency reserve) is voor bekende risico’s die misschien niet gebeuren, zoals een late leverancier. Die zit in de kostenbasislijn (cost baseline), het budget waarop de projectleider stuurt, en hij beheert hem.',
            'De managementreserve (management reserve) is voor wat niemand zag aankomen. Die valt buiten de kostenbasislijn; gebruiken vraagt een besluit van de sponsor. Bronnen verschillen in de details; spreek bij de start af welke reserve waar zit.\n\nVolg hoe snel de risicoreserve opraakt. Is halverwege het werk al 60% verbruikt, dan is de rest waarschijnlijk te krap.',
          ],
          why: [
            'Een bekend risico kun je vooraf benoemen en inschatten, dus de projectleider kan er geld voor opzijzetten en vrijgeven als het zich voordoet. Daarom zit deze reserve binnen het budget waarop hij stuurt.',
            'Het onvoorziene is groot en onzeker, dus het besluit erover hoort bij iemand met meer geld en overzicht dan de projectleider. De verbruikssnelheid van de risicoreserve laat vroeg zien of het budget klopt.',
          ],
          simpler: [
            'Denk aan de keukenla waarin een huishouden geld bewaart voor kleine tegenvallers, een kapotte lamp of een vergeten verjaardagscadeau. Je weet dat er iets komt en je mag er zelf uit putten zonder iemand te vragen.',
            'Denk aan een gezamenlijke spaarrekening waarvoor je allebei akkoord moet geven. Voor een lekkend dak beslis je samen. En is de keukenla al in het voorjaar leeg, dan weet je dat hij te krap bemeten was.',
          ],
          pictures: [
            {
              id: 'pm.run.replan.reserves',
              alt: 'Boom van de twee reserves: risicoreserve voor bekende risico’s binnen de basislijn, beheerd door de projectleider; managementreserve voor het onvoorziene, erbuiten, beslist door de sponsor.',
            },
          ],
          ask: ['r2', 'r0'],
        },
        {
          id: 'levers',
          title: 'Tijd terugwinnen',
          teach: [
            'Loopt de planning uit, dan win je tijd terug op het kritieke pad: de keten van taken die de einddatum bepaalt. Wat buiten dat pad vertraagt of versnelt, verandert de einddatum niet.',
            'Crashen (crashing) is extra mensen, overwerk of geld inzetten op taken van het kritieke pad: het kost geld, vaak uit de reserve. Fast-tracken (fast-tracking) is taken die na elkaar stonden deels tegelijk doen: het kost weinig geld, maar meer risico dat je werk moet overdoen.\n\nEn denk aan de wet van Brooks (1975): extra mensen op een laat project maken het vaak later, omdat inwerken tijd kost.',
          ],
          why: [
            'De einddatum is de som van de taken die op elkaar wachten. Een taak met speling mag later klaar zijn zonder dat het eind opschuift, dus versnellen levert daar niets op.',
            'Crashen koopt tijd met geld, fast-tracken met risico, omdat taken die op elkaar wachtten nu zonder elkaars uitkomst starten. Nieuwe mensen moeten eerst ingewerkt worden, en dat kost de tijd van de mensen die al werken.',
          ],
          simpler: [
            'Denk aan een etentje waarbij de soep het langst duurt. De sla sneller snijden helpt niet, want je kunt pas eten als de soep klaar is. Wie sneller wil zijn, moet de soep versnellen, niet de sla.',
            'Denk aan een verhuizing die uitloopt. Extra verhuizers inhuren kost geld, en je moet ze eerst uitleggen waar alles heen moet. Alvast de keuken inpakken terwijl de kamer nog gesleept wordt gaat sneller, maar je moet soms dozen herpakken.',
          ],
          example: {
            kind: 'faded',
            text: 'Je bent junior Lean-consultant bij een frisdrankfabriek, in een project om een tweede vullijn te verbeteren. Budget 200.000 euro, waarvan 25.000 risicoreserve. Het werk is voor 50% af. Er is 20.000 euro van de risicoreserve verbruikt aan twee late leveringen. Daarnaast loopt de planning twee weken achter op het kritieke pad: eerst de nieuwe sensoren installeren (3 weken), dan de operators trainen (2 weken). De projectleider stelt voor om twee extra monteurs in te huren.',
            ask: 'Hoeveel van de risicoreserve is verbruikt, wat zegt dat, en welke optie stel jij voor om tijd te winnen?',
            reveal: '20.000 / 25.000 = 80% verbruikt bij 50% van het werk: de reserve raakt sneller op dan het werk vordert. Meld dat nu in de status.\n\nVoor de tijd: kijk eerst naar fast-tracken. De training kan deels starten op de sensoren die al hangen, met minder geld en een klein risico op een herhaalsessie. Crashen met twee monteurs kost geld uit een reserve die al krap is, en inwerken kost ook tijd. Leg beide opties met kosten en risico bij de sponsor.',
          },
          ask: ['r1', 'c1'],
        },
      ],
      said: 'Wat je hoort in projecten: “We passen de planning gewoon even aan, dan staan we weer op groen.”',
      recall: [
        {
          q: 'Je project van 200 duizend euro heeft 30 duizend risicoreserve en is voor de helft klaar. Er is 18 duizend van de risicoreserve verbruikt. Hoeveel procent van de risicoreserve is op, om te vergelijken met de 50% werk die af is?',
          number: 60,
          tolerance: 0.5,
          unit: '%',
          hint: 'Deel het verbruikte bedrag door de hele risicoreserve en reken om naar procenten.',
          why: '18 / 30 = 0,6 = 60%: dat is meer dan de 50% werk die af is, een vroeg signaal dat de reserve te krap wordt.',
        },
        {
          q: 'Het kritieke pad loopt twee weken achter en er is geen geld meer vrij, maar twee taken die nu na elkaar staan kunnen deels tegelijk. Welke hefboom past?',
          options: ['Crashen met extra monteurs op het kritieke pad, tegen extra geld', 'Een taak buiten het kritieke pad versnellen, tegen weinig geld', 'Fast-tracken: de taken deels overlappen, tegen meer risico op overdoen', 'Het basisplan aanpassen aan de nieuwe einddatum, zodat de achterstand verdwijnt'],
          answer: 'Fast-tracken: de taken deels overlappen, tegen meer risico op overdoen',
          why: 'Fast-tracken kost weinig geld maar meer risico, en past als er geen geld is. Crashen kost geld; buiten het kritieke pad versnellen helpt niet; het basisplan stilletjes aanpassen laat de achterstand alleen verdwijnen op papier.',
        },
        {
          q: 'Door twee late leveringen is de risicoreserve op. Een onvoorzien probleem kost nog 10 duizend. Wie besluit dat dit uit de managementreserve komt?',
          options: ['De sponsor, want de managementreserve valt buiten het budget van de projectleider', 'De projectleider, omdat hij de risicoreserve beheert en dit onder zijn budget valt', 'De stuurgroep, maar pas nadat er een nieuw basisplan is goedgekeurd', 'De leverancier, via een claim voor de late leveringen'],
          answer: 'De sponsor, want de managementreserve valt buiten het budget van de projectleider',
          why: 'De managementreserve is voor wat niemand zag aankomen en valt buiten de kostenbasislijn; gebruiken vraagt een besluit van de sponsor. De projectleider beheert alleen de risicoreserve.',
        },
        {
          q: 'Na een uitzonderingsrapport loopt het project structureel twee weken achter en de stuurgroep kiest een nieuwe koers. Wat doe je met het basisplan?',
          options: ['Het plan maandelijks bijstellen, zodat de kleuren groen blijven', 'Een nieuw basisplan laten goedkeuren en het oude plan bewaren', 'Het oude plan laten staan en de prognose aanpassen', 'Het oude plan vervangen en weggooien: het nieuwe is de enige waarheid'],
          answer: 'Een nieuw basisplan laten goedkeuren en het oude plan bewaren',
          why: 'Bij een structurele koerswijziging hoort een goedgekeurd nieuw basisplan, met het oude bewaard om te laten zien hoe het project veranderde. Maandelijks bijstellen om groen te blijven betekent dat je niets meer meet.',
        },
      ],
      practice: [
        {
          q: 'Een project loopt achter en de stuurgroep overweegt een nieuw basisplan. Welke situaties rechtvaardigen dat? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De afwijking is structureel en de stuurgroep kiest na een uitzonderingsrapport een nieuwe koers',
            'De projectleider wil dat de kleuren in het rapport weer groen worden',
            'Het project is een nieuwe koers ingeslagen die de stuurgroep heeft goedgekeurd',
            'Een leverancier is een week te laat, maar het team haalt dat in zonder besluit',
          ],
          answers: [
            'De afwijking is structureel en de stuurgroep kiest na een uitzonderingsrapport een nieuwe koers',
            'Het project is een nieuwe koers ingeslagen die de stuurgroep heeft goedgekeurd',
          ],
          why: 'Een nieuw basisplan hoort bij een structurele afwijking met een goedgekeurde nieuwe koers. Groen willen zien of een kleine vertraging die het team inhaalt rechtvaardigt het niet.',
        },
        {
          q: 'Je legt uit hoe je het kritieke pad kunt versnellen en wat de reserves doen. Koppel elk begrip aan zijn omschrijving.',
          kind: 'match',
          pairs: [
            ['Risicoreserve', 'Voor bekende risico’s, binnen de kostenbasislijn, beheerd door de projectleider'],
            ['Managementreserve', 'Voor het onvoorziene, buiten de kostenbasislijn, besluit van de sponsor'],
            ['Crashen', 'Extra mensen, overwerk of geld op taken van het kritieke pad'],
            ['Fast-tracken', 'Taken deels tegelijk doen, met meer risico op overdoen'],
          ],
          why: 'De twee reserves verschillen in wie erover beslist; crashen kost geld en fast-tracken kost risico.',
        },
      ],
      situation: {
        scene: 'Je bent junior Lean-consultant bij een kabelfabrikant. De projectleider heeft de planning de afgelopen drie maanden vier keer aangepast. Elke keer werd de einddatum later en bleef de status groen. De sponsor vraagt jou: “Hoe staan we er eigenlijk voor?”',
        ask: 'Wat antwoord je, en wat stel je voor?',
        model: '“Eerlijk gezegd: tegen het oorspronkelijke plan lopen we zeven weken achter. De planning is vier keer aangepast zonder besluit, dus groen betekent nu weinig. Ik stel voor dat we de afwijking laten zien tegen het eerste goedgekeurde plan. Dan kies jij in de stuurgroep een nieuwe koers, en daarna meten we tegen dat nieuwe basisplan.” Vooraf vertel ik de projectleider wat ik ga zeggen.',
        rubric: [
          'Geeft eerlijk de afwijking tegen het goedgekeurde plan',
          'Legt uit waarom stille aanpassingen de status zinloos maken',
          'Stelt een besluit over een nieuw basisplan voor en licht de projectleider eerst in',
        ],
        pushback: {
          lines: [
            '“Een planning is toch een levend document? Natuurlijk passen we hem aan als we meer weten.”',
            '“Als je nu zeven weken achter meldt, lijkt het alsof ik alles verkeerd heb gedaan.”',
          ],
          model: '“Klopt, de planning leeft, en bijsturen is goed. Alleen moet de sponsor zien dat het gebeurt en het goedkeuren. We laten het als keuze zien: waarom het schoof en wat de nieuwe datum is. Dan staat er een plan dat iedereen heeft gekozen, en dat is sterker dan vier stille aanpassingen.”',
          rubric: [
            'Erkent dat plannen mogen veranderen',
            'Houdt vast aan zichtbaar en goedgekeurd herplannen',
            'Biedt een vorm aan die zijn gezicht spaart',
          ],
        },
      },
      sayIt: 'Leg een projectleider in 60 seconden uit wat een basisplan is en waarom je het niet stilletjes aanpast.',
      terms: [
        { term: 'Basisplan', def: 'Baseline plan: de goedgekeurde scope, planning en budget waartegen je voortgang meet.' },
        { term: 'Risicoreserve', def: 'Contingency reserve, ook wel post onvoorzien: geld en tijd binnen de kostenbasislijn voor bekende risico’s, beheerd door de projectleider.' },
        { term: 'Managementreserve', def: 'Een reserve buiten de kostenbasislijn voor wat niemand zag aankomen; de sponsor beslist erover.' },
        { term: 'Crashen', def: 'Crashing: extra mensen, overwerk of geld op het kritieke pad zetten om tijd te winnen; kost geld.' },
        { term: 'Fast-tracken', def: 'Fast-tracking: taken die na elkaar stonden deels tegelijk doen; kost weinig geld maar meer risico.' },
        { term: 'Kritieke pad', def: 'De keten van taken die de einddatum bepaalt: vertraging daar schuift de einddatum op.' },
      ],
    },
    {
      id: 'pm.run.rescope',
      gist: 'Beslis over bijsturen of stoppen op toekomstige kosten en baten; wat al is uitgegeven telt niet mee.',
      title: 'Bijsturen of stoppen',
      pre: [
        {
          q: 'Er is al 150 duizend euro in een project gestoken. Afmaken kost nog 90 duizend en de verwachte opbrengst is gedaald naar 60 duizend. Wat telt mee in het besluit om door te gaan?',
          options: ['De 150 duizend die al is uitgegeven, want dat is de investering', 'De 150 duizend die al op is plus de 90 duizend die nog komt', 'De 90 duizend die nog komt, tegen de 60 duizend opbrengst', 'De tijd en moeite die het team er al in heeft gestoken'],
          answer: 'De 90 duizend die nog komt, tegen de 60 duizend opbrengst',
          why: 'Wat al is uitgegeven komt niet terug. Alleen toekomstige kosten en opbrengsten veranderen door je besluit.',
        },
      ],
      parts: [
        {
          id: 'case',
          title: 'Blijft het project de moeite waard?',
          teach: [
            'Soms klopt niet alleen de planning niet meer, maar ook het doel. De markt verandert, een nieuwe directeur kiest anders, of de verwachte besparing blijkt veel kleiner. Dan is de vraag niet meer “hoe maken we het af?” maar “moeten we het nog afmaken, en in welke vorm?”\n\nPRINCE2 noemt dit doorlopende rechtvaardiging (continued business justification): het project moet op elk moment de moeite waard blijven, niet alleen bij de start.',
            'Toets het besluit aan de businesscase (business case): de onderbouwing van kosten, opbrengsten en risico’s. Werk die bij met alleen toekomstige kosten en opbrengsten. Kost afmaken nog 20.000 euro en levert het daarna 30.000 op, dan is doorgaan 10.000 waard, wat er ook al is uitgegeven.\n\nIn DMAIC mag de scope na Analyse veranderen als de oorzaak elders blijkt, aan de fasepoort en niet ongemerkt.',
          ],
          why: [
            'Een besluit om te starten rust op verwachte kosten en opbrengsten. Veranderen die, dan verandert de afweging, ook als het plan nog klopt.',
            'Een besluit verandert alleen wat nog komt. Wat al is uitgegeven, ligt vast ongeacht of je doorgaat of stopt, dus het kan het verschil tussen de twee keuzes niet maken.',
          ],
          simpler: [
            'Denk aan een huis dat je wilt verbouwen. Staat halverwege vast dat de buurman een flat voor je uitzicht bouwt, dan vraag je je af of de dure serre nog zin heeft. Het bouwplan klopt, maar de reden is weg.',
            'Denk aan een lange rit. Onderweg vraag je niet hoeveel kilometers je al hebt gereden, alleen of het stuk dat nog voor je ligt de moeite waard is, nu het regent en een weg is afgesloten. De kilometers achter je kun je niet terugrijden.',
          ],
          ask: ['r0'],
        },
        {
          id: 'sunk',
          title: 'Verzonken kosten en escalatie',
          teach: [
            'Twee valkuilen houden slechte projecten in leven. Verzonken kosten (sunk costs) zijn kosten die al gemaakt zijn en niet terugkomen. Arkes en Blumer (1985) lieten zien dat mensen die al betaald of geïnvesteerd hebben langer doorgaan, ook als het niet meer loont.',
            'Escalatie van commitment (escalation of commitment) is het steeds meer investeren in een gekozen koers omdat je die zelf koos (Staw, 1976). “We kunnen nu niet stoppen, we zitten er al zo diep in.”',
          ],
          why: [
            'Stoppen maakt het al uitgegeven geld tot een zeker verlies, en dat doet meer pijn dan een nieuwe uitgave van dezelfde omvang. Doorgaan houdt de hoop levend dat je het terugverdient.',
            'Wie een koers koos, voelt zijn eigen oordeel op het spel staan. Meer investeren lijkt dan verstandiger dan toegeven dat de keuze verkeerd was.',
          ],
          simpler: [
            'Denk aan een lege bioscoopzaal waar de film slecht is. Je blijft zitten omdat je betaald hebt. Maar of je blijft of weggaat, het geld is weg: alleen de vraag of je de rest van de film nog iets vindt, hoort bij het besluit.',
            'Denk aan iemand die in een casino na elk verlies nog één keer inzet, om zijn verlies terug te winnen. Hij zet steeds meer in op dezelfde plek, omdat stoppen voelt als toegeven dat de eerste inzet fout was.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'kill',
          title: 'Stopcriteria en andere opties',
          teach: [
            'Bescherm je met stopcriteria (kill criteria): bij de start afgesproken voorwaarden waaronder het project stopt of herzien wordt. Bijvoorbeeld: “Als de pilot na acht weken minder dan 5% stilstand wegneemt, herzien we de aanpak.” Vooraf afspreken is makkelijker dan midden in het project.',
            'Er zijn meestal meer opties dan doorgaan of stoppen. Verklein de scope tot het deel met de meeste waarde. Pauzeer tot een voorwaarde vervuld is. Of stuur bij naar een ander doel dat wel waarde heeft.\n\nStoppen is geen falen als je het goed doet: leg vast wat je geleerd hebt, draag over wat bruikbaar is, en bedank het team zichtbaar.',
          ],
          why: [
            'Vooraf heeft nog niemand geld of reputatie in de koers gestoken, dus is het oordeel nuchter. Midden in het project voelt elke grens als een aanval op wie de koers koos.',
            'Een project is een bundel onderdelen, en niet elk onderdeel verliest evenveel waarde. Door te kiezen wat wel loont, houd je het deel dat nog opbrengt en laat je het deel los dat dat niet meer doet.',
          ],
          simpler: [
            'Denk aan een bergwandeling waarbij je afspreekt: om twee uur keren we om, wat er ook gebeurt. Het is veel makkelijker dat thuis aan tafel te beslissen dan met moeite bovenop een helling, vlak onder de top.',
            'Denk aan een tuin die te groot is geworden. Je hoeft niet alles te laten staan of alles te slopen. Je houdt het stuk waar je plezier van hebt en laat de rest rustig overgroeien. Zo verklein je de tuin.',
          ],
          ask: ['r2'],
        },
        {
          id: 'ask',
          title: 'De vraag durven stellen',
          teach: [
            'Wat misgaat: niemand durft het te zeggen, omdat de sponsor het project zelf heeft bedacht. Als buitenstaander kun jij de vraag stellen, zorgvuldig en eerst onder vier ogen.\n\nExperts verschillen over wie het besluit moet voorbereiden. Sommigen laten een onafhankelijke reviewer kijken, omdat het eigen team te betrokken is. Een scherpe vraag: “Als we vandaag zouden moeten kiezen of we dit project starten, met wat we nu weten, zouden we het dan doen?”',
          ],
          why: [
            'Iemand die het project bedacht heeft er zijn gezicht in zitten, en zijn team durft hem niet tegen te spreken. Een buitenstaander heeft minder te verliezen en kan de vraag stellen zonder dat iemand zijn gezicht hoeft te verliezen.',
          ],
          simpler: [
            'Denk aan een nieuwe collega die zonder oordeel vraagt: waarom doen we het eigenlijk zo? Iedereen die het sinds jaren zo doet, voelt zich bijna gedwongen het te verdedigen. Een nieuwkomer kan zulke vragen stellen waar de rest niet over durft te beginnen.',
          ],
          example: {
            kind: 'faded',
            text: 'Je bent junior Lean-consultant bij een groothandel in bouwmaterialen, in een project om het magazijn opnieuw in te delen. Er is 150.000 euro uitgegeven. Afmaken kost nog 80.000 euro. De verwachte besparing was 120.000 euro per jaar, maar omdat de grootste klant vertrekt, is dat nu 60.000 euro per jaar. De businesscase rekent met twee jaar. De sponsor zegt: “We hebben al 150.000 uitgegeven, we gaan dit gewoon afmaken.”',
            ask: 'Is doorgaan nog de moeite waard, en hoe breng je het bij de sponsor?',
            reveal: 'Alleen de toekomst telt: 60.000 × 2 = 120.000 euro opbrengst tegen 80.000 euro kosten, dus doorgaan levert nog 40.000 euro op. De 150.000 doet niet mee.\n\nDoorgaan is dus verdedigbaar, maar om de goede reden. Zeg onder vier ogen: “Ik denk dat afmaken klopt, maar niet vanwege wat al uitgegeven is. Met de nieuwe cijfers levert het nog 40.000 op. Zullen we ook kijken of een kleinere versie meer oplevert?”',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'Wat je hoort in projecten: “We zitten er nu al zo diep in, stoppen is geen optie meer.”',
      recall: [
        {
          q: 'Afmaken kost nog 90 duizend euro. De sponsor rekent op een opbrengst van 70 duizend per jaar, over twee jaar. Er is al 150 duizend uitgegeven. Wat levert doorgaan netto nog op, in duizenden euro’s?',
          number: 50,
          tolerance: 1,
          unit: 'duizend euro',
          hint: 'Reken alleen met wat nog komt: de opbrengst over beide jaren min de kosten om af te maken.',
          why: '70 × 2 = 140; 140 − 90 = 50 duizend euro. De 150 die al is uitgegeven telt niet mee.',
        },
        {
          q: 'De sponsor van een magazijnproject zegt: “We hebben al 150 duizend uitgegeven, dus we maken dit af.” Waar gaat die redenering mis?',
          options: ['De 150 duizend telt wel mee, want het is de investering die terugverdiend moet worden', 'De 150 duizend komt niet terug, wat je ook besluit, dus ze hoort niet in de afweging', 'Stoppen met zo’n groot bedrag is falen, dus doorgaan is verstandiger', 'Het project is te ver gevorderd om nog een goede businesscase te maken'],
          answer: 'De 150 duizend komt niet terug, wat je ook besluit, dus ze hoort niet in de afweging',
          why: 'Verzonken kosten veranderen niet door je besluit. Alleen wat nog komt telt; stoppen is geen falen als je het goed doet en het leert.',
        },
        {
          q: 'Je helpt een sponsor bij de start van een verbeterproject van twaalf maanden. Hij vindt stopcriteria overbodig: “we beslissen wel als het zover is.” Welk argument is het sterkst?',
          options: ['Stopcriteria vervangen de businesscase, dus die hoeft niet bijgewerkt te worden', 'PRINCE2 vereist stopcriteria voor projecten met een vast budget', 'Met stopcriteria weet de stuurgroep zeker dat het project binnen budget blijft', 'Midden in het project speelt escalatie van commitment mee; vooraf nog niet'],
          answer: 'Midden in het project speelt escalatie van commitment mee; vooraf nog niet',
          why: 'Vooraf afspreken is makkelijker dan midden in het project, waar je steeds meer investeert omdat je de koers zelf koos. Stopcriteria vervangen de businesscase niet en garanderen geen budget.',
        },
        {
          q: 'Een magazijnproject heeft de helft van het budget opgebruikt en de verwachte besparing is gehalveerd. Welke vraag stel je de sponsor onder vier ogen?',
          options: ['“Zouden we dit project vandaag starten, met wat we nu weten?”', '“Hoeveel hebben we al uitgegeven ten opzichte van de begroting?”', '“Kunnen we het project nog redden door het team uit te breiden?”', '“Wie heeft dit project bedacht en wie moet het afmaken?”'],
          answer: '“Zouden we dit project vandaag starten, met wat we nu weten?”',
          why: 'Die vraag kijkt alleen naar de toekomst, zonder het gewicht van eerdere keuzes. De uitgaven of het team uitbreiden houden de focus op het verleden of op doorgaan.',
        },
      ],
      practice: [
        {
          q: 'Een sponsor twijfelt of een project nog moet doorgaan. Welke van deze bedragen tellen mee in dat besluit? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Wat afmaken nog gaat kosten',
            'Wat er tot nu toe is uitgegeven',
            'De verwachte opbrengst nadat het project is afgerond',
            'De uren die het team er al in heeft gestoken',
          ],
          answers: [
            'Wat afmaken nog gaat kosten',
            'De verwachte opbrengst nadat het project is afgerond',
          ],
          why: 'Alleen wat nog komt verandert door het besluit. Wat al is uitgegeven, in geld of uren, is verzonken en hoort er niet in.',
        },
        {
          q: 'Je bespreekt een vastgelopen project met een collega. Koppel elk begrip aan zijn omschrijving.',
          kind: 'match',
          pairs: [
            ['Verzonken kosten', 'Kosten die al gemaakt zijn en niet terugkomen'],
            ['Escalatie van commitment', 'Steeds meer investeren omdat je de koers zelf koos'],
            ['Stopcriteria', 'Vooraf afgesproken voorwaarden waaronder het project stopt of herzien wordt'],
            ['Doorlopende rechtvaardiging', 'Het project moet op elk moment de moeite waard blijven'],
          ],
          why: 'De eerste twee zijn valkuilen die slechte projecten in leven houden; stopcriteria en doorlopende rechtvaardiging zijn je beschermers ertegen.',
        },
      ],
      situation: {
        scene: 'Je bent junior Lean-consultant bij een netbeheerder. Een project om een nieuw planningssysteem in te voeren loopt een jaar. Inmiddels heeft het hoofdkantoor besloten dat over achttien maanden alle regio’s naar één ander systeem gaan. De sponsor, die het project zelf heeft gestart, wil “gewoon doorgaan”.',
        ask: 'Wat doe je?',
        model: 'Eerst onder vier ogen met de sponsor: “Met het besluit van het hoofdkantoor verandert de businesscase. Zouden we dit project vandaag starten, met wat we nu weten?” Dan werk ik de businesscase bij met alleen toekomstige kosten en opbrengsten. Ik leg drie opties voor: doorgaan, verkleinen tot wat ook in het nieuwe systeem bruikbaar blijft, of stoppen en de lessen overdragen. Met een advies, en het besluit bij de stuurgroep.',
        rubric: [
          'Stelt de vraag eerst onder vier ogen, zorgvuldig',
          'Werkt de businesscase bij met alleen toekomstige kosten en opbrengsten',
          'Legt meerdere opties voor met een advies',
        ],
        pushback: {
          lines: [
            '“We hebben er een jaar en een half miljoen in gestoken. Als we nu stoppen, was dat allemaal voor niks.”',
            '“Jij bent hier pas drie maanden. Je snapt niet wat dit project voor de regio betekent.”',
          ],
          model: '“Dat jaar was niet voor niks: de procesverbeteringen en de data blijven. Maar dat geld komt niet terug, wat we ook kiezen. De vraag is alleen wat de komende achttien maanden opleveren. Ik weet niet alles van de regio, daarom wil ik de opties met jou uitwerken, niet zonder jou.”',
          rubric: [
            'Erkent wat er al bereikt is',
            'Legt uit dat verzonken kosten niet meetellen',
            'Erkent zijn kennis en nodigt hem uit de opties samen uit te werken',
          ],
        },
      },
      sayIt: 'Leg een sponsor in 60 seconden uit wat verzonken kosten zijn en waarom ze niet meetellen in het besluit om door te gaan.',
      terms: [
        { term: 'Doorlopende rechtvaardiging', def: 'Continued business justification (PRINCE2): het project moet op elk moment de moeite waard blijven.' },
        { term: 'Verzonken kosten', def: 'Sunk costs: kosten die al gemaakt zijn en niet terugkomen, wat je ook besluit.' },
        { term: 'Escalatie van commitment', def: 'Escalation of commitment: steeds meer investeren in een gekozen koers omdat je die zelf koos (Staw, 1976).' },
        { term: 'Stopcriteria', def: 'Kill criteria: bij de start afgesproken voorwaarden waaronder het project stopt of herzien wordt.' },
        { term: 'Businesscase', def: 'De onderbouwing van een project: kosten, opbrengsten en risico’s.' },
      ],
    },
    {
      id: 'pm.run.rhythm',
      gist: 'Een project draait op drie overleggen: stand-up, weekoverleg en stuurgroep; agenda\'s vragen om besluiten, het verslag noemt alleen besluiten en acties.',
      title: 'Een overlegritme dat werkt',
      pre: [
        {
          q: 'Welk agendapunt voor de stuurgroep, het overleg waarin de sponsor de grote besluiten neemt, levert het meest waarschijnlijk een besluit op?',
          options: ['“Pilot regio Noord: hoe staat het met de voortgang en de planning?”', '“Pilot: welke resultaten hebben we tot nu toe en wat vinden we daarvan?”', '“Pilot: vanaf week 12 uitbreiden naar regio Noord, ja of nee?”', '“Wat betekent de pilot voor de volgende fase van het project?”'],
          answer: '“Pilot: vanaf week 12 uitbreiden naar regio Noord, ja of nee?”',
          why: 'Alleen een punt dat om ja of nee vraagt levert een besluit op; een open vraag over voortgang, resultaten of de volgende fase levert een gesprek op.',
        },
      ],
      parts: [
        {
          id: 'three',
          title: 'Drie overleggen',
          teach: [
            'Een project zonder vast ritme leeft van losse mails en gangpraatjes. Een project draait op drie overleggen. Een stand-up: 15 minuten staand bij een whiteboard, twee of drie keer per week, waarin ieder zegt wat hij af heeft, wat de volgende stap is en wat hem tegenhoudt. Het komt uit agile methodes zoals Scrum: werken in korte rondes.',
            'Een wekelijks teamoverleg, 45 tot 60 minuten: voortgang, blokkades, benodigde besluiten. En een stuurgroep elke vier tot zes weken, 60 tot 90 minuten: de sponsor, de senior manager die eigenaar is van doel en budget, plus een paar afdelingshoofden.',
          ],
          why: [
            'Kort en vaak houdt blokkades klein: wat vandaag vastloopt, hoort de rest binnen een paar dagen in plaats van na weken. Staand blijft het vanzelf kort.',
            'Elk overleg heeft een ander tempo en een andere vraag: het team draait op dagen, de stuurgroep beslist over weken. Zo komt elke vraag bij het overleg dat erover kan beslissen.',
          ],
          simpler: [
            'Denk aan een voetbalteam dat voor de wedstrijd kort bij elkaar staat: wie speelt waar, wie is geblesseerd. Geen lange uitleg, alleen wat nu nodig is. Een stand-up is dat korte kringetje.',
            'Denk aan een schip. De bemanning draagt elke wacht over, de officieren overleggen wekelijks en de kapitein bespreekt om de paar weken de koers met de eigenaar. Elk overleg stelt zijn eigen vraag in zijn eigen tempo.',
          ],
          pictures: [
            {
              id: 'pm.run.rhythm.three',
              alt: 'Tabel van de drie projectoverleggen: stand-up, wekelijks teamoverleg en stuurgroep, elk met duur en frequentie.',
            },
          ],
          ask: ['r3'],
        },
        {
          id: 'agenda',
          title: 'Agenda’s die in besluiten eindigen',
          teach: [
            'Agenda’s die eindigen in besluiten. Label elk punt: besluiten, bespreken of informeren.\n\nSchrijf besluitpunten als vraag: “Breiden we de pilot vanaf week 12 uit naar regio Noord?”',
            'Stuur de agenda twee dagen vooraf, met een besluitnotitie: één A4 met de vraag, de opties, jouw advies en de deadline. Informatiepunten gaan in een schriftelijke update, niet in het overleg.',
          ],
          why: [
            'Een open onderwerp nodigt uit tot praten en een ja-neevraag tot kiezen. Wie weet wat er gevraagd wordt, komt voorbereid en het overleg eindigt met een antwoord.',
            'Lezen kan iedereen alleen en sneller dan voorlezen. De overlegtijd die je zo bespaart, kan naar wat alleen samen kan: kiezen.',
          ],
          simpler: [
            'Denk aan een vriendengroep die vraagt: waar gaan we eten? Het gesprek duurt een uur. Vraag je: Italiaan of Thai, stem nu? Dan is het in een minuut klaar. Een besluitpunt als vraag werkt zo.',
            'Denk aan een belastingadviseur die je vraagt je papieren vooraf op te sturen. De afspraak kan dan over de keuzes gaan en niet over het voorlezen van bonnetjes. Wat je kunt lezen, hoef je niet samen te horen.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'minutes',
          title: 'Notulen en acties',
          teach: [
            'De notulen zijn het schriftelijke verslag van een overleg. Houd ze bij besluiten en acties, verder niks: wat is besloten, wie doet wat voor wanneer. Stuur ze dezelfde dag.',
            'Begin het volgende overleg met de acties. Als acties steeds uitlopen, zegt dat meer over het project dan welke statusslide ook. Stel de scherpe vraag: “Welke acties van vorige week zijn af?”',
          ],
          why: [
            'Een kort verslag wordt gelezen en uitgevoerd, een volledig verslag niet. Met een eigenaar en een datum bij elke actie weet iedereen wie het moet doen en wanneer het gecontroleerd wordt.',
            'Een actie die niet wordt nagelopen, wordt vanzelf niet gedaan, want niemand merkt het. Wie begint met de acties, laat zien dat afspraken ertoe doen.',
          ],
          simpler: [
            'Denk aan een briefje voor de collega die je tijdens je vakantie vervangt: alleen wat hij moet doen en voor wanneer. Niemand wil het hele verhaal. Een kort briefje wordt gebruikt, een lang verslag blijft in de la liggen.',
            'Denk aan de afspraak om de volgende week de gootsteen te repareren. Als niemand de week erna vraagt of het gedaan is, blijft de lekkage bestaan. Een korte vraag aan het begin houdt de belofte levend.',
          ],
          example: {
            kind: 'worked',
            text: 'Een project om stilstand (downtime: de uren dat een lijn stilstaat terwijl hij zou moeten draaien) terug te dringen bij een frisdrankfabriek. Stand-up maandag en donderdag om 08:30 bij het bord op de vloer, 15 minuten, vijf mensen.\n\nWeekoverleg dinsdag 13:00, 45 minuten: 10 minuten acties, 15 minuten voortgang tegen de planning op één A4, 15 minuten twee besluiten (welke lijn hierna, of we de leverancier erbij halen), 5 minuten volgende week. Stuurgroep elke vijf weken, 60 minuten, drie besluitpunten, besluitnotitie de vrijdag ervoor verstuurd.\n\nNa de eerste stuurgroep past het verslag op een half A4: drie besluiten, vier acties, om 16:00 dezelfde dag verstuurd.',
          },
          ask: ['r0', 'c0'],
        },
        {
          id: 'people',
          title: 'Overlegmoe en afzeggende sponsors',
          teach: [
            'De mensenkant: mensen bij de klant verzuipen in overleggen. Elk overleg dat jij toevoegt kost ze uren. Houd de jouwe kort, begin op tijd, stop eerder als het kan, en zeg af als er niets te besluiten is.\n\nZegt de sponsor de stuurgroep steeds af, dan is dat een signaal, geen pech. Vraag: “Is dit nog het goede moment, of moeten we een andere manier vinden waarop jij beslist?”',
            'Wat misgaat: het weekoverleg groeit naar twaalf mensen die alleen luisteren, en de stuurgroep wordt een diavoorstelling waarin niks besloten wordt.\n\nExperts verschillen over hoe vaak je overlegt. Agile teams, die fulltime in korte rondes werken, zweren bij een dagelijkse stand-up; klantteams die parttime meedraaien hebben vaak genoeg aan twee per week. Test het: loopt een stand-up steeds over de 15 minuten, of noemt niemand ooit een blokkade, verander dan de vorm.',
          ],
          why: [
            'Uren in overleg komen van het eigenlijke werk, en wie al vol zit, ervaart een extra overleg als een aanslag. Wie steeds afzegt, laat zien dat het ritme niet bij zijn agenda past.',
            'Een overleg krijgt de neiging te groeien tot iedereen erbij zit, ook wie niets te beslissen heeft. Zonder besluit wordt het een rondje voorlezen, en dat kost tijd zonder opbrengst.',
          ],
          simpler: [
            'Denk aan een buurtvereniging waar elke week een vergadering is. Wie al twee verenigingen heeft, zegt vaak af en haakt dan helemaal af. Kijken of een andere vorm past houdt hem erbij.',
            'Denk aan een kantoor waar iedereen bij elk telefoongesprek moet meeluisteren, ook bij gesprekken tussen twee mensen. De meesten zitten werkloos terwijl de uren wegtikken. Het werkt beter als alleen wie het aangaat meedoet.',
          ],
          ask: ['r2'],
        },
      ],
      said: 'Wat je hoort in projecten: “Wéér een overleg? Ik zit nu al de halve week in overleggen over overleggen.”',
      recall: [
        {
          q: 'Na het weekoverleg schrijf je het verslag. Wat zet je erin?',
          options: ['Wie wat zei, zodat later te herleiden is hoe het besluit viel', 'De slides en de cijfers die in het overleg zijn getoond', 'De besluiten en de acties, met een eigenaar en een datum erbij', 'De agenda van het volgende overleg met de voorbereiding per persoon'],
          answer: 'De besluiten en de acties, met een eigenaar en een datum erbij',
          why: 'Een kort verslag met besluiten en acties met eigenaar en datum wordt gelezen en uitgevoerd. Een volledig verslag van wie wat zei is te lang om te lezen.',
        },
        {
          q: 'Je hebt voor de stuurgroep drie informatiepunten en één besluit. Waar horen de informatiepunten thuis?',
          options: ['Als warming-up aan het begin van de stuurgroep, zodat iedereen bij is', 'In een schriftelijke update, zodat de vergadertijd naar het besluit gaat', 'In de rondvraag aan het eind, als er nog tijd is', 'In de stand-up van het team, waar ze het snelst gehoord worden'],
          answer: 'In een schriftelijke update, zodat de vergadertijd naar het besluit gaat',
          why: 'Overlegtijd is voor bespreken en besluiten; lezen kan iedereen alleen. De rondvraag of een stand-up geeft de punten geen plek waar ze iets opleveren.',
        },
        {
          q: 'De sponsor zegt de stuurgroep voor de tweede keer af. Wat doe je?',
          options: ['De stuurgroep zonder haar houden en haar daarna het verslag sturen', 'Een nieuwe datum plannen en erop vertrouwen dat het dan wel lukt', 'Haar leidinggevende vragen of zij de rol van sponsor moet overdragen', 'Haar vragen of ze een andere manier nodig heeft om te beslissen'],
          answer: 'Haar vragen of ze een andere manier nodig heeft om te beslissen',
          why: 'Herhaald afzeggen is een signaal; je spreekt het aan en houdt de besluiten in beweging. Zonder haar vergaderen of over haar hoofd gaan sloopt het vertrouwen.',
        },
        {
          q: 'Je start een project en wilt een stand-up bij het bord. Waar is zo’n overleg voor?',
          options: ['Binnen een kwartier checken wat af is, wat de volgende stap is en wat blokkeert', 'De planning voor de komende maanden uitgebreid bespreken met het hele team', 'De sponsor informeren over de status en de gevraagde besluiten', 'De prioriteiten van het team herzien en de taken opnieuw verdelen'],
          answer: 'Binnen een kwartier checken wat af is, wat de volgende stap is en wat blokkeert',
          why: 'Kort en vaak, zodat blokkades binnen dagen boven komen in plaats van binnen weken. Planning en besluiten horen in het weekoverleg en de stuurgroep.',
        },
      ],
      practice: [
        {
          q: 'Je legt een nieuwe collega uit hoe de overleggen van het project verschillen. Koppel elk overleg aan wat daar thuishoort.',
          kind: 'match',
          pairs: [
            ['Stand-up', 'Kort staand: wat is af, wat is de volgende stap en wat houdt je tegen'],
            ['Wekelijks teamoverleg', 'Voortgang, blokkades en benodigde besluiten'],
            ['Stuurgroep', 'Besluiten van de sponsor en senior managers, elke vier tot zes weken'],
            ['Notulen', 'Verslag met alleen besluiten en acties, dezelfde dag verstuurd'],
          ],
          why: 'Elk overleg heeft zijn eigen tempo en vraag; de notulen leggen vast wat is besloten en wie wat doet.',
        },
        {
          q: 'Je bereidt een besluitpunt voor de stuurgroep voor. Zet de stappen op een verstandige volgorde.',
          kind: 'order',
          items: [
            'Label het punt als besluiten, bespreken of informeren',
            'Schrijf het besluitpunt als een ja-neevraag',
            'Maak de besluitnotitie met de vraag, de opties, je advies en de deadline',
            'Stuur de agenda en de notitie twee dagen vooraf',
          ],
          why: 'Eerst bepaal je wat voor punt het is, dan formuleer je het als vraag, dan werk je het uit en stuur je het op tijd.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder (grid operator), het bedrijf dat het regionale stroomnet beheert. Je wekelijkse projectoverleg is uitgegroeid tot 90 minuten met twaalf mensen, van wie de helft alleen luistert. Besluiten worden steeds doorgeschoven naar “volgende week”.',
        ask: 'Wat verander je?',
        model: 'Ik zou het terugbrengen naar de vijf mensen die het werk doen, 45 minuten, met elk punt gelabeld als besluiten, bespreken of informeren. Informatie gaat in een korte schriftelijke update voor de rest. Besluitpunten krijgen twee dagen vooraf een notitie van één A4, en het verslag bevat alleen besluiten en acties, dezelfde dag verstuurd.',
        rubric: [
          'Brengt het overleg terug tot de mensen die iets doen',
          'Labelt punten en verplaatst informatie naar een schriftelijke update',
          'Bereidt besluiten vooraf voor en legt ze dezelfde dag vast',
        ],
        pushback: {
          lines: [
            '“Als je mensen uit het overleg haalt, voelen ze zich buitengesloten. Iedereen hier wil op de hoogte blijven.”',
            '“We stellen besluiten uit omdat we meer informatie nodig hebben. Dat is gewoon zorgvuldig.”',
          ],
          model: '“Op de hoogte blijven is belangrijk, en dat blijven ze: elke vrijdag een korte schriftelijke update. Het overleg wordt drie kwartier, met de mensen die beslissen. Hebben we voor een besluit meer informatie nodig, dan zeggen we welke en wanneer, zodat het volgende week echt besloten wordt.”',
          rubric: [
            'Erkent de wens om op de hoogte te blijven en zorgvuldig te zijn',
            'Houdt vast aan een kleiner overleg voor besluiten',
            'Stelt een concreet alternatief voor en een termijn voor informatie',
          ],
        },
      },
      sayIt: 'Leg een teamleider bij de klant in 60 seconden het overlegritme van je project uit en waarom elk overleg bestaat.',
      terms: [
        { term: 'Stand-up', def: 'Een staande check van 15 minuten bij het bord: af, volgende, geblokkeerd.' },
        { term: 'Stuurgroep', def: 'De sponsor en senior managers die om de paar weken samenkomen om de besluiten te nemen die het team niet kan nemen.' },
        { term: 'Sponsor', def: 'De senior manager die eigenaar is van doel en budget van het project en de grote besluiten neemt.' },
        { term: 'Besluitnotitie', def: 'Eén A4 met de vraag, opties, een advies en de deadline.' },
        { term: 'Notulen', def: 'Het schriftelijke verslag van een overleg: besluiten en acties met eigenaar en datum.' },
      ],
    },
    {
      id: 'pm.run.team',
      gist: 'Leiden zonder macht doe je met wat je hebt: duidelijkheid, hulp en erkenning, en met concrete beloftes die mensen zelf in het openbaar doen.',
      title: 'Leidinggeven zonder macht',
      pre: [
        {
          q: 'Een onderhoudsengineer bij de klant mist voor de tweede keer een deadline in jouw project. Waar denk je eerst aan?',
          options: ['Aan zijn motivatie, want de eerste keer was al een waarschuwing', 'Aan zijn capaciteit: zijn gewone werk krijgt waarschijnlijk voorrang', 'Aan zijn vaardigheden, want hij snapt de taak misschien niet', 'Aan een gesprek met zijn leidinggevende, voordat je hem iets vraagt'],
          answer: 'Aan zijn capaciteit: zijn gewone werk krijgt waarschijnlijk voorrang',
          why: 'Mensen bij de klant doen projecten naast hun baan; als het druk wordt, verliest het project. Ga eerst uit van capaciteit, niet van houding.',
        },
      ],
      parts: [
        {
          id: 'power',
          title: 'Sturen zonder baas te zijn',
          teach: [
            'Leidinggeven zonder macht betekent werk gedaan krijgen door mensen die niet aan jou rapporteren. Je team rapporteert aan hun lijnmanager, de baas die hun prioriteiten zet en ze beoordeelt. Je stuurt met wat je hebt: duidelijkheid, hulp en erkenning.\n\nMensen werken aan een project als het hun eigen pijn oplost, als voortgang zichtbaar is, en als hun naam aan het succes hangt. Vraag vroeg: “Wat zou dit project voor jou de moeite waard maken?”',
            'Een toezegging die standhoudt is klein, concreet en in eigen woorden. Niet “kun je even naar de data kijken?” maar “wat kun je donderdag af hebben?”\n\nLaat ze het hardop zeggen in het teamoverleg en schrijf het op het bord. Check het in het volgende overleg. Mensen houden zich vaker aan beloftes die ze in het openbaar deden; de psycholoog Robert Cialdini noemt dat commitment en consistentie.',
          ],
          why: [
            'Jij kunt niemand straffen of belonen met salaris, dus werkt alleen wat de ander zelf wil. Wie ziet wat het hem oplevert, maakt er uit eigen beweging tijd voor vrij.',
            'Wie iets hardop voor collega’s zegt, wil niet inconsequent lijken. Een belofte die van henzelf komt, voelt als hun eigen woord, en dat breken ze minder snel.',
          ],
          simpler: [
            'Denk aan een vrijwilliger bij de sportclub: de voorzitter kan hem niets bevelen. Hij komt omdat hij het leuk vindt, zijn werk gezien wordt en hij zich ergens thuis voelt. Zo werkt een projectteam zonder macht ook.',
            'Denk aan iemand die aan vrienden vertelt dat hij gaat stoppen met roken. Nu weten ze het, en dat maakt volhouden makkelijker dan een stille voorgenomen belofte. Een toezegging voor het team werkt zo.',
          ],
          ask: ['r1'],
        },
        {
          id: 'capacity',
          title: 'Als iemand niet levert',
          teach: [
            'Levert iemand niet, ga dan eerst uit van capaciteit, niet van houding. Capaciteit is het aantal uren dat iemand naast zijn gewone werk echt vrij heeft voor jouw project. Vraag het in een één-op-ééngesprek, met z’n tweeën: “Ik zag dat de analyse er nog niet is. Wat zit er in de weg?”',
            'Vaak is het het gewone werk, een leidinggevende die van niks weet, of een onduidelijke taak. Help het weg te halen: kleiner stuk, duidelijkere taak, of een belletje naar de lijnmanager voor tijd.\n\nMaak capaciteit aan het begin expliciet: “vier uur per week, dinsdagochtend, afgesproken met je leidinggevende” is beter dan “hij helpt waar hij kan”. Wie voor 20% op je project zit, heeft één dag per week, min overleggen.',
          ],
          why: [
            'Vaak zit de oorzaak in het gewone werk dat voorgaat, niet in onwil. Een vraag naar het obstakel levert dus de echte reden, terwijl een waarom-vraag een verdediging oproept.',
            'Een afspraak met uren en een moment is controleerbaar, “waar hij kan” niet. Wie het begin vastlegt, voorkomt dat de leidinggevende later zegt dat hij er nooit van wist.',
          ],
          simpler: [
            'Denk aan een buurman die je beloofde te helpen verhuizen maar niet komt. Vraag je “waarom liet je me zitten?”, dan verdedigt hij zich. Vraag je “wat kwam er tussen?”, dan hoor je dat zijn auto kapot was.',
            'Denk aan een oppas: “ik kom wel eens langs” helpt je niet, “dinsdag van vier tot zes” wel. Dan kun je je week plannen. Met uren voor een projectteamlid is dat net zo.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'manager',
          title: 'Lijnmanager, erkenning, valkuil',
          teach: [
            'Blijft het gebeuren, praat dan met de leidinggevende, maar vertel het de persoon eerst: “Ik ga je leidinggevende vragen of je de vier uur per week kunt krijgen die we afspraken. Is dat goed?” Ga nooit om iemand heen.\n\nEn geef hardop erkenning: noem in de stuurgroep, het overleg met de sponsor en andere senior mensen, wie het werk gedaan heeft. Zichtbare waardering van senior mensen is een van de weinige beloningen die jij kunt geven.',
            'Een veelgemaakte fout: de consultant doet stilletjes de taken van de klant om op schema te blijven. De planning ziet er goed uit, maar niemand bij de klant kan het straks zelf. Vraag jezelf wekelijks: “Wiens handen deden het werk van deze week?”',
          ],
          why: [
            'Wie ontdekt dat je achter zijn rug om naar zijn baas ging, vertrouwt je niet meer. Zichtbare waardering is wat jij wel kunt geven, en senior mensen die iemand noemen, tellen voor die persoon zwaar.',
            'Het werk zelf doen lost het tekort aan capaciteit niet op maar verbergt het. Als jij weggaat, verdwijnt ook de kennis, en blijft de klant zonder wat hij moest leren.',
          ],
          simpler: [
            'Denk aan een collega die bij de chef over je klaagt zonder het eerst tegen jou te zeggen. Je voelt je verraden. Zegt de chef daarentegen tijdens de borrel dat jij het gedaan hebt, dan voel je je gezien.',
            'Denk aan een ouder die het huiswerk van het kind maakt: de opdracht is op tijd klaar en het cijfer is goed. Bij de toets blijkt dat het kind niets geleerd heeft. De klant is dat kind.',
          ],
          example: {
            kind: 'worked',
            text: 'Bij een levensmiddelenfabriek zou onderhoudsengineer Ahmed donderdag een storingslijst opleveren. Het is maandag, er is niks.\n\nJe vraagt hem mee voor koffie: “De lijst is er nog niet. Wat zit er in de weg?” Hij vertelt dat twee storingen vorige week zijn tijd opslokten en dat zijn leidinggevende vroeg die voorrang te geven. Je maakt de taak kleiner: alleen de top 10 storingen van lijn 3, voor woensdag.\n\nDaarna vraag je zijn leidinggevende om de vier uur per week die aan het begin waren afgesproken, nadat je Ahmed hebt gezegd dat je dat zou doen. Woensdag ligt de lijst er. In de stuurgroep zeg je: “Uit de lijst van Ahmed blijkt dat 60% van de stilstand uit drie oorzaken komt.”',
          },
          ask: ['r2', 'r3', 'c1'],
        },
      ],
      said: 'Wat je hoort in projecten: “Sorry, ik ben er gewoon nog niet aan toegekomen. Het gewone werk gaat voor, snap je.”',
      recall: [
        {
          q: 'Een planner heeft de analyse niet opgeleverd. Hoe begin je het gesprek met hem?',
          options: ['“Ik zag dat de analyse er nog niet is. Waarom heb je die niet gedaan?”', '“Ik zag dat de analyse er nog niet is. Wat zit er in de weg?”', '“Ik zag dat de analyse er nog niet is. Heb je nog tijd voor dit project?”', '“Ik zag dat de analyse er nog niet is. Zal ik het met je leidinggevende bespreken?”'],
          answer: '“Ik zag dat de analyse er nog niet is. Wat zit er in de weg?”',
          why: 'Het zoekt naar het obstakel in plaats van een schuldige, en vindt het meestal. Waarom-vragen roepen verdediging op; de leidinggevende erbij halen kan pas nadat je het hem verteld hebt.',
        },
        {
          q: 'Je wilt dat een teamlid zich aan een toezegging houdt. Welke aanpak werkt het best?',
          options: ['Een kleine, concrete taak die hij zelf hardop in het overleg noemt', 'Een mail met de afspraak, met zijn leidinggevende in de cc', 'Een grote taak met een ruime deadline, zodat hij tijd genoeg heeft', 'Een toezegging per telefoon, die je later in het verslag opneemt'],
          answer: 'Een kleine, concrete taak die hij zelf hardop in het overleg noemt',
          why: 'Mensen houden zich aan concrete beloftes die ze zelf in het openbaar deden. Een mail van jou of een grote taak met een verre deadline maakt de belofte niet van hem.',
        },
        {
          q: 'Een teamlid komt drie weken niet aan het project toe omdat zijn gewone werk voorgaat. Je wilt zijn leidinggevende om vier uur per week vragen. Wat doe je eerst?',
          options: ['Meteen naar de leidinggevende, de uren waren tenslotte afgesproken', 'Een mail naar de leidinggevende sturen met het teamlid in de cc', 'Wachten tot de volgende stuurgroep en het daar aankaarten', 'Het teamlid vertellen dat je dit gaat doen, en waarom'],
          answer: 'Het teamlid vertellen dat je dit gaat doen, en waarom',
          why: 'Om iemand heen gaan sloopt vertrouwen; het hem eerst vertellen houdt het heel. De mail met cc of de stuurgroep komen daarna.',
        },
        {
          q: 'Een planner heeft de storingslijst opgeleverd. Hoe zorg je dat zijn bijdrage zichtbaar wordt voor de senior mensen?',
          options: ['Onder vier ogen, zodat niemand zich buitengesloten voelt', 'Hardop, ook in de stuurgroep, met zijn naam erbij', 'In het eindrapport van het project, bij de dankwoorden', 'Met een persoonlijk bedankje zodra het project voorbij is'],
          answer: 'Hardop, ook in de stuurgroep, met zijn naam erbij',
          why: 'Zichtbare erkenning van senior mensen is een van de weinige beloningen die jij kunt geven. Onder vier ogen of aan het eind van het project mist dat effect.',
        },
      ],
      practice: [
        {
          q: 'Je oefent met een collega hoe je omgaat met een teamlid dat niet levert. Koppel elke situatie aan de beste reactie.',
          kind: 'match',
          pairs: [
            ['Een teamlid mist voor het eerst een deadline', 'Vragen wat er in de weg zit, zonder schuldvraag'],
            ['Het gewone werk van het teamlid voert steeds de boventoon', 'De taak kleiner maken of om tijd vragen bij de lijnmanager'],
            ['Je gaat de lijnmanager om uren vragen', 'Het teamlid eerst vertellen dat je dat gaat doen'],
            ['Het werk is gedaan', 'Hardop de naam noemen bij senior mensen'],
          ],
          why: 'Bij elke stap sta je naast de persoon: obstakel zoeken, eerlijk zijn over de lijnmanager en het resultaat zichtbaar maken.',
        },
        {
          q: 'Welke dingen helpen een toezegging van een teamlid waar te maken? Kies alle goede.',
          kind: 'all',
          options: [
            'De taak groter maken dan hij zelf noemde, om zeker te zijn',
            'Hem de toezegging hardop laten zeggen in het teamoverleg',
            'De toezegging opschrijven op het bord en in het volgende overleg nagaan',
            'De taak klein en concreet maken, met een duidelijk moment',
            'De afspraak in een mail aan zijn leidinggevende zetten, zonder het in het overleg te noemen',
          ],
          answers: [
            'Hem de toezegging hardop laten zeggen in het teamoverleg',
            'De toezegging opschrijven op het bord en in het volgende overleg nagaan',
            'De taak klein en concreet maken, met een duidelijk moment',
          ],
          why: 'Klein, concreet, in eigen woorden en in het openbaar: zo wordt de belofte van hem en wordt ze nagegaan.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder, het bedrijf achter het regionale stroomnet. Een senior planner in je team kan het duidelijk, maar zegt niks in overleggen en levert te laat. Een collega vertelt je dat hem nooit gevraagd is of hij in het project wilde.',
        ask: 'Wat doe je?',
        model: 'Eén op één met hem praten, zonder verwijt. “Ik hoorde dat je in dit project bent gezet zonder dat iemand het je vroeg. Hoe is dat voor jou?” Dan vragen wat het voor hem de moeite waard zou maken, en of zijn werkdruk het toelaat. Iets kleins en concreets afspreken waar hij eigenaar van wil zijn, en als tijd het probleem is, dat bij zijn leidinggevende aankaarten nadat ik het hem verteld heb.',
        rubric: [
          'Begint een één-op-ééngesprek zonder verwijt',
          'Vraagt wat het project voor hem de moeite waard maakt',
          'Spreekt een kleine, concrete toezegging af en pakt capaciteit open aan',
        ],
        pushback: {
          lines: [
            '“Niemand heeft me gevraagd of ik dit wilde. Ik heb al een volle baan. Dit project komt erbovenop.”',
            '“En eerlijk, ik heb er al vijf van dit soort projecten zien komen en gaan.”',
          ],
          model: '“Terecht, dat had iemand je moeten vragen, en het spijt me dat het niet is gebeurd. Juist jouw ervaring heb ik nodig. Wat zou het de moeite waard maken? Als we iets van je bord kunnen halen, vraag ik dat deze week aan je leidinggevende.”',
          rubric: [
            'Erkent dat hij niet gevraagd is en een volle baan heeft',
            'Maakt duidelijk waarom zijn rol ertoe doet',
            'Stelt een concrete verandering voor die het voor hem werkbaar maakt',
          ],
        },
      },
      sayIt: 'Leg een nieuwe consultant in 60 seconden uit hoe je mensen bij de klant laat leveren als ze niet aan jou rapporteren.',
      terms: [
        { term: 'Leidinggeven zonder macht', def: 'Werk gedaan krijgen met duidelijkheid, hulp en erkenning, niet met hiërarchie.' },
        { term: 'Lijnmanager', def: 'De baas aan wie een teamlid echt rapporteert en die zijn prioriteiten zet.' },
        { term: 'Toezegging', def: 'Een kleine, concrete belofte die iemand in eigen woorden doet.' },
        { term: 'Capaciteit', def: 'Het aantal uren dat iemand naast zijn gewone werk echt vrij heeft voor het project.' },
        { term: 'Één-op-ééngesprek', def: 'Een gesprek met z’n tweeën, weg van de groep.' },
      ],
    },
    {
      id: 'pm.run.conflict',
      gist: 'Onderhandel over belangen, niet over standpunten: vraag waarom iemand iets wil, want daar zit de ruimte voor een oplossing voor beide.',
      title: 'Conflict en het lastige gesprek',
      pre: [
        {
          q: 'Productie zegt: “Geen onderhoudsstops door de week.” Onderhoud zegt: “We hebben vier uur per lijn per week nodig.” Wat is de beste eerste stap?',
          options: ['Het verschil delen en samen op twee uur per lijn uitkomen', 'De plantmanager laten beslissen wie van de twee gelijk heeft', 'Beide kanten apart vragen waar ze het voor nodig hebben', 'De kant kiezen die de beste data kan laten zien'],
          answer: 'Beide kanten apart vragen waar ze het voor nodig hebben',
          why: 'Achter standpunten zitten belangen, en aan belangen kun je vaak allebei voldoen. Het verschil delen lost niets op en kiezen zet de ander schaakmat.',
        },
      ],
      parts: [
        {
          id: 'interests',
          title: 'Standpunt of belang',
          teach: [
            'Standpunten tegenover belangen, uit het boek Getting to Yes van Fisher en Ury (1981). Een standpunt is wat iemand zegt te willen: “geen stops door de week”. Een belang is waarom: “we mogen de wekelijkse levering aan onze grootste klant niet missen”.\n\nStandpunten botsen; belangen vaak niet. Misschien werkt een stop van vier uur op maandagochtend, als de order al de deur uit is, voor allebei. Vraag “waar heb je het voor nodig?” en “waar maak je je zorgen over?”',
          ],
          why: [
            'Twee mensen kunnen niet allebei “ja” krijgen op hetzelfde standpunt, maar vaak wel op hun onderliggende zorg. Wie het waarom kent, kan een oplossing bedenken die dat waarom dient.',
          ],
          simpler: [
            'Twee kinderen willen allebei de laatste sinaasappel. Vraagt de ouder waarvoor, dan wil de een het sap en de ander de schil voor een cake. Ze krijgen allebei wat ze nodig hebben, terwijl ruzie over de hele sinaasappel niets oplost.',
          ],
          ask: ['r0'],
        },
        {
          id: 'team',
          title: 'Conflict in het team',
          teach: [
            'In het team: luister eerst apart naar beide kanten. Kies geen kant, ook niet als een van de twee gelijk heeft.\n\nBreng ze daarna samen met de belangen op tafel: “Jullie willen allebei dat de lijn betrouwbaar draait. Jullie verschillen over wanneer je hem stilzet.” Zoek opties die beide dienen, en beslis op objectieve criteria, feiten die beide kanten vooraf accepteren, zoals stilstanduren of gemiste leveringen, niet op wie het hardst roept.',
            'Ken de BATNA (best alternative to a negotiated agreement) van elke kant, ook een begrip uit Getting to Yes: het beste alternatief als er geen afspraak komt. Zonder gezamenlijke stop is het alternatief voor onderhoud een storing, en voor productie een gemiste levering. Wie dat ziet, vindt een afspraak aantrekkelijker.\n\nWat misgaat: het verschil delen. Twee uur in plaats van vier maakt niemand blij en lost niks op. En sommige conflicten gaan over waarden of status, niet over belangen; escaleer dan naar iemand die kan beslissen.',
          ],
          why: [
            'Apart luisteren haalt het publiek weg, waardoor mensen eerlijker zijn. Een criterium dat beide kanten vooraf accepteren, maakt de uitkomst een uitkomst van feiten in plaats van macht.',
            'Wie ziet wat zonder afspraak dreigt, gaat een afspraak meer waarderen. Het verschil delen negeert de belangen: het levert een getal op dat niemand dient.',
          ],
          simpler: [
            'Denk aan twee buren in ruzie over een heg. Praat je eerst met ieder apart, dan vertellen ze eerlijk wat hen dwarszit. Meet je daarna samen de erfgrens op een kadasterkaart, dan beslist de kaart en niet wie het hardst praat.',
            'Denk aan twee mensen die een huis verkopen. Weet de koper dat hij anders nog maanden in een huurflat zit en de verkoper dat het huis anders leegstaat, dan zoeken ze eerder een prijs. Het gemiddelde van de biedingen past meestal bij niemand.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'talk',
          title: 'Het lastige gesprek',
          teach: [
            'Een lastig gesprek is het gesprek dat je liever uit de weg gaat. Voer het in vier stappen.\n\nWat ik zag, feitelijk: “Deze maand was de data twee keer niet klaar op maandag.” Het effect: “Het planningsoverleg beslist dan op gevoel.” Vraag naar hun kijk, en luister: “Hoe zie jij het?”\n\nSpreek samen de volgende stap af. Bereid de eerste zin voor; de rest volgt.',
          ],
          why: [
            'Een feit roept minder verdediging op dan een oordeel, en het effect laat zien waarom het ertoe doet. Door daarna hun kijk te vragen, maak je het een gesprek en geen verwijt.',
          ],
          simpler: [
            'Denk aan een vriend die vaak te laat komt. “Je bent onbetrouwbaar” sluit hem af. “Je kwam gisteren twintig minuten later en ik stond in de kou; hoe zie jij dat?” opent een gesprek. Het feit, het effect en dan zijn kant.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'client',
          title: 'Conflict met de klant',
          teach: [
            'Met de klant: als een manager je project de schuld geeft, verdedig je dan niet in de zaal. “Ik hoor dat je niet tevreden bent over hoe dit loopt. Kunnen we morgen twintig minuten nemen om het door te lopen?”\n\nGebruik dan dezelfde vier stappen. Weet je niet wat je moet doen, haal de mensen dan uit elkaar, praat met ieder apart, en vraag een senior collega voordat je iets doet.',
          ],
          why: [
            'Verdedigen voor publiek maakt van de kritiek een gezichtskwestie, waarop niemand meer toegeeft. Een apart gesprek geeft de manager ruimte om zonder gezichtsverlies zijn zorg te vertellen.',
          ],
          simpler: [
            'Denk aan een ober die in een vol restaurant te horen krijgt dat de soep koud is. Weerspreekt hij het luid, dan ontstaat ruzie. Zegt hij “ik haal een warme en kom zo bij u terug”, dan is het binnen een minuut opgelost.',
          ],
          example: {
            kind: 'faded',
            text: 'Je bent junior Lean-consultant bij een zuivelfabriek. De productiemanager en de onderhoudsmanager botsen in je weekoverleg. Productie: “Geen stops meer op lijn 1, we lopen achter.” Onderhoud: “Dan gaat hij stuk, en dat is erger.”\n\nJe stopt de discussie en praat met ieder apart. Het belang van productie: elke donderdag gaat er een grote order naar een retailer (supermarktketen). Het belang van onderhoud: drie uur per week om versleten afdichtingen te vervangen voordat ze falen.',
            ask: 'Welk gedeeld belang benoem je als je ze weer bij elkaar brengt, en welke optie leg je op tafel?',
            reveal: 'Gedeeld belang: “Jullie willen allebei dat lijn 1 donderdag betrouwbaar draait.” Productie vreest een gemiste levering; onderhoud vreest een storing waardoor die levering ook mislukt.\n\nOptie: een stop van drie uur op vrijdagochtend, de dag na de donderdaglevering. Beslis op objectieve criteria: spreek af het vier weken te proberen en dan naar stilstanduren en gemiste leveringen te kijken, niet naar wie het hardst riep.',
          },
          ask: ['r3'],
        },
      ],
      said: 'Wat je hoort in projecten: “Als onderhoud gewoon zijn werk had gedaan, hadden we dit hele project niet nodig gehad.”',
      recall: [
        {
          q: 'Bij een onderhoudsstop op lijn 1 botsen productie en onderhoud. Je zoekt het belang van productie. Welke uitspraak is een belang en geen standpunt?',
          options: ['“Geen onderhoudsstops meer door de week op lijn 1.”', '“We hebben een tweede lijn nodig om het onderhoud op te vangen.”', '“Vier uur per lijn per week, daar onderhandel ik echt niet over.”', '“De donderdaglevering aan onze grootste klant mag niet missen.”'],
          answer: '“De donderdaglevering aan onze grootste klant mag niet missen.”',
          why: 'Het zegt waarom iemand iets wil, en dat opent andere oplossingen, zoals een stop op maandagochtend. De andere drie zeggen wat iemand wil, niet waarom.',
        },
        {
          q: 'Je wilt de data-analist aanspreken omdat de data deze maand twee keer niet klaar was voor het planningsoverleg. Hoe begin je het gesprek?',
          options: ['Met wat je zag: “Deze maand was de data twee keer niet klaar op maandag.”', 'Met een oordeel: “Je bent de laatste tijd niet betrouwbaar met je deadlines.”', 'Met je zorg: “Ik merk dat je minder betrokken bent bij het planningsoverleg.”', 'Met een vraag: “Hoe vind je zelf dat het de laatste tijd gaat?”'],
          answer: 'Met wat je zag: “Deze maand was de data twee keer niet klaar op maandag.”',
          why: 'Over feiten valt weinig te twisten; oordelen roepen verdediging op. Hun kijk vragen is stap drie, pas na feiten en effect.',
        },
        {
          q: 'Twee teamleden botsen in het weekoverleg over wie voorrang krijgt op lijn 1; allebei hebben goede argumenten. Wat doe je als eerste?',
          options: ['Het overleg voortzetten en beide kanten laten uitpraten tot ze een lijn vinden', 'De kant kiezen met de sterkste argumenten, anders blijft het bij praten', 'Het overleg stoppen en met ieder van hen apart praten over wat hij nodig heeft', 'De sponsor vragen om de voorrang voor beide teamleden te bepalen'],
          answer: 'Het overleg stoppen en met ieder van hen apart praten over wat hij nodig heeft',
          why: 'Eerst luister je apart naar beide kanten en kies je geen kant, ook niet als een van de twee gelijk heeft. Daarna breng je de belangen samen op tafel.',
        },
        {
          kind: 'best',
          q: 'In het weekoverleg zegt een manager bij de klant, voor zijn hele team, dat jouw project niets oplevert. Je hebt cijfers die dat tegenspreken. Wat is de beste reactie?',
          options: ['De cijfers laten zien, zodat het team ziet dat het project wel degelijk iets oplevert', 'Erkennen dat hij ontevreden is en voorstellen morgen twintig minuten door te lopen', 'Niets terugzeggen en in de pauze met de sponsor over zijn opmerking praten', 'Vragen waar hij ontevreden over is en dat meteen in het weekoverleg doorlopen'],
          answer: 'Erkennen dat hij ontevreden is en voorstellen morgen twintig minuten door te lopen',
          close: 'Vragen waar hij ontevreden over is en dat meteen in het weekoverleg doorlopen',
          why: 'Je verdedigt je niet in de zaal en laat zien dat je het serieus neemt. Meteen doorlopen in het overleg is goed als de voorzitter het vraagt en iedereen erbij hoort, maar het blijft dan in het openbaar.',
        },
      ],
      practice: [
        {
          q: 'Je helpt twee teamleden die botsen over een onderhoudsstop. Koppel elk begrip aan wat het in dit conflict betekent.',
          kind: 'match',
          pairs: [
            ['Standpunt', '“Geen stops meer door de week.”'],
            ['Belang', '“We mogen de donderdaglevering niet missen.”'],
            ['Objectief criterium', 'Stilstanduren en gemiste leveringen, vooraf afgesproken'],
            ['BATNA', 'Een storing voor onderhoud en een gemiste levering voor productie'],
          ],
          why: 'Het standpunt zegt wat, het belang zegt waarom; het criterium is een feit dat beide accepteren, en de BATNA is wat er zonder afspraak dreigt.',
        },
        {
          q: 'Je gaat het lastige gesprek over de te late data voeren. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: [
            'Benoem wat je zag, feitelijk',
            'Benoem het effect van het gedrag',
            'Vraag naar hun kijk en luister',
            'Spreek samen de volgende stap af',
          ],
          why: 'Eerst het feit, dan het effect, dan hun kijk. Pas daarna spreek je de volgende stap samen af.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder, het bedrijf achter het regionale stroomnet. Een teamleider van uitvoering, de ploegen die de klussen in het veld doen, zegt in je projectoverleg: “Planning stuurt ons klussen die niet kunnen, en nu moeten wij nog een checklist invullen?” De planners in je team worden stil.',
        ask: 'Wat doe je in het overleg en daarna?',
        model: 'In het overleg: “Ik hoor echte frustratie over klussen die niet kunnen. Dat is precies wat deze check moet oplossen, dus ik wil het goed begrijpen.” Daarna apart met hem praten: wat is er gebeurd, wat heeft hij van planning nodig? Dan met de planners praten. Ze samenbrengen op het gedeelde belang, minder ritten voor niks, en de checklist met zijn input aanpassen.',
        rubric: [
          'Erkent de frustratie in het overleg zonder zich te verdedigen',
          'Praat met elke kant apart om de belangen te vinden',
          'Brengt ze samen op een gedeeld belang en betrekt hem bij de oplossing',
        ],
        pushback: {
          lines: [
            '“Ik zeg gewoon wat iedereen op de vloer denkt. Iemand moet het zeggen.”',
            '“Erover praten helpt niks. De planners moeten betere klussen sturen, meer niet.”',
          ],
          model: '“Goed dat je het hardop zegt; liever hier dan op de gang. Onuitvoerbare klussen zijn precies wat de check moet tegenhouden. Neem er drie van vorige week mee, dan lopen we ze donderdag met de planners door. Vangt de check ze niet, dan passen we de check aan.”',
          rubric: [
            'Erkent zijn frustratie en dat hij het open zegt',
            'Maakt het doel duidelijk zonder partij te kiezen',
            'Stelt voor samen naar echte gevallen te kijken',
          ],
        },
      },
      sayIt: 'Leg een teamleider bij de klant in 60 seconden het verschil uit tussen standpunten en belangen, met een voorbeeld van de vloer.',
      terms: [
        { term: 'Standpunt', def: 'Wat iemand zegt te willen.' },
        { term: 'Belang', def: 'Waarom iemand het wil: de behoefte of zorg achter het standpunt.' },
        { term: 'Objectieve criteria', def: 'Feiten waarmee beide kanten vooraf akkoord zijn om opties te beoordelen, zoals stilstanduren.' },
        { term: 'Lastig gesprek', def: 'Een gesprek dat je liever uit de weg gaat, in vier stappen: feiten, effect, hun kijk, volgende stap.' },
        { term: 'BATNA', def: 'Best alternative to a negotiated agreement: wat je doet als er geen afspraak komt.' },
      ],
    },
    {
      id: 'pm.run.workstreams',
      gist: 'Splits grote projecten in werkstromen, maar stuur op de naden: de overdracht tussen werkstromen verdient een eigen status.',
      title: 'Meerdere werkstromen sturen',
      pre: [
        {
          q: 'Een projectteam groeit van 4 naar 8 mensen. Hoeveel groter wordt het aantal mogelijke communicatielijnen tussen twee mensen?',
          options: ['Het verdubbelt, net als het aantal mensen in het team', 'Het wordt bijna drie keer zo groot', 'Het wordt bijna vijf keer zo groot', 'Het blijft ongeveer gelijk, de mensen werken immers samen'],
          answer: 'Het wordt bijna vijf keer zo groot',
          why: 'Bij 4 mensen zijn er 6 paren, bij 8 mensen 28. Het aantal lijnen groeit veel sneller dan het team.',
        },
      ],
      parts: [
        {
          id: 'split',
          title: 'Werkstromen en Brooks',
          teach: [
            'Grotere projecten splitsen het werk in werkstromen (workstreams): deelteams met een eigen doel, zoals “planning”, “data” en “training”. Elke werkstroom heeft een werkstroomleider (workstream lead) die zijn eigen ritme draait en aan de projectleider rapporteert.\n\nDat houdt teams klein. Maar het verplaatst het risico naar de naden: wat de ene werkstroom oplevert, heeft de andere nodig.',
            'Frederick Brooks liet in The Mythical Man-Month (1975) zien waarom grote teams traag worden. Het aantal communicatielijnen (communication channels) tussen mensen is n × (n − 1) / 2. Bij 4 mensen zijn dat er 6, bij 6 mensen 15, bij 12 mensen al 66.\n\nDe wet van Brooks (Brooks’s law) zegt: extra mensen op een laat softwareproject maken het later. Buiten software geldt het als vuistregel.',
          ],
          why: [
            'Een klein team heeft weinig paren om af te stemmen en blijft dus snel. Maar wat de teams van elkaar nodig hebben verdwijnt niet: het verschuift naar de plekken waar hun werk elkaar raakt, de naden.',
            'Elk nieuw teamlid moet met iedereen afstemmen, dus het aantal paren groeit sneller dan het aantal mensen. Dat afstemmen kost tijd die van het werk af gaat.',
          ],
          simpler: [
            'Denk aan een theaterproductie met een decorploeg, een lichtploeg en de acteurs. Elke groep werkt snel in zijn eigen hoek. Het misgaat waar de lichtploeg moet wachten tot het decor klaar is: op de overdracht.',
            'Denk aan gasten op een feest die elk alle andere gasten willen begroeten. Met een paar gasten is dat zo gebeurd. Naarmate het feest groeit, nemen de begroetingen veel sneller toe dan de gasten, en gaat een groot deel van de avond op aan begroeten.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'seams',
          title: 'Sturen op de naden',
          teach: [
            'Stuur daarom op de afhankelijkheden (dependencies): de plekken waar de ene werkstroom op de andere wacht. Zet ze op één bord: wie levert wat aan wie, voor welke datum. Bespreek alleen die in het wekelijkse leidersoverleg, niet de details van elke werkstroom.\n\nIn agile programma’s, waar meerdere teams in korte rondes samenwerken, heet zo’n bord een programmabord.',
          ],
          why: [
            'De leider van een werkstroom ziet zijn eigen naden niet altijd, want die liggen buiten zijn team. Een gedeeld bord maakt zichtbaar wie wacht en wie moet leveren.',
          ],
          simpler: [
            'Denk aan een estafette. De snelheid van elke loper doet er minder toe dan of het stokje goed wordt doorgegeven. Een trainer let daarom vooral op de wisselvakken en niet op hoe hard iedereen apart rent.',
          ],
          ask: ['r2', 'c2', 'c3'],
        },
        {
          id: 'misses',
          title: 'Als het geheel rood is',
          teach: [
            'Wat misgaat: alle werkstroomleiders én hun teams in één groot weekoverleg. Of werkstromen die elk groen zijn, terwijl het geheel rood is omdat de overdracht ertussen niet loopt.\n\nExperts verschillen over hoeveel werkstromen werkbaar zijn; in de praktijk worden vaak drie tot vijf genoemd, maar dat is een vuistregel. Een scherpe vraag in het leidersoverleg: “Waar wacht jouw werkstroom deze week op een ander?”',
          ],
          why: [
            'Een status per werkstroom meet alleen de binnenkant. Wacht de ene op de andere, dan is niemand schuldig en meldt dus niemand rood, terwijl het programma stilstaat.',
          ],
          simpler: [
            'Denk aan een bouwplaats waar de metselaars, de loodgieters en de schilders elk zeggen dat ze op schema zijn. Toch kan de schilder niet beginnen, omdat de loodgieter nog niet klaar is. Samen zijn ze te laat.',
          ],
          ask: ['r3', 'c5'],
        },
        {
          id: 'system',
          title: 'Het overlegsysteem ontwerpen',
          teach: [
            'Het overlegsysteem wordt dan zelf iets om te ontwerpen. Een stand-up is een kort overleg, staand; de stuurgroep is het overleg met de sponsor. Per werkstroom een stand-up; één leidersoverleg van 30 tot 45 minuten met alleen de werkstroomleiders; de stuurgroep zoals altijd. De rest krijgt een schriftelijke update.\n\nReken de kosten uit: aantal mensen × uren per overleg × aantal weken. Dat loopt snel op tot een flink werkpakket.',
          ],
          why: [
            'Elk overleg kost de uren van alle aanwezigen, dus een groot weekoverleg is een dure post. Door alleen de leiders te laten overleggen, houd je de uren voor het werk zelf.',
          ],
          simpler: [
            'Denk aan een krant waar de hele redactie elke week een lange vergadering heeft. Daar gaan veel uren in zitten. Overlegt elke sectie kort en komen alleen de sectiehoofden samen, dan blijft er tijd over om te schrijven.',
          ],
          example: {
            kind: 'faded',
            text: 'Je bent junior Lean-consultant bij een netbeheerder, in een programma om de werkvoorbereiding te verbeteren. Drie werkstromen: planning (5 mensen), data (3 mensen) en training (3 mensen). Iedereen zit nu in één weekoverleg van 90 minuten: 11 mensen, plus jij en de projectleider. De datastroom levert de nieuwe klusgegevens die de planners nodig hebben voor hun pilot. Die levering is al twee keer geschoven, maar elke werkstroom meldt groen.',
            ask: 'Hoe richt jij het overlegsysteem opnieuw in, en hoe vang je de vertraagde levering op?',
            reveal: 'Elke werkstroom krijgt een eigen korte stand-up. Het weekoverleg wordt een leidersoverleg van 45 minuten met de drie werkstroomleiders, de projectleider en jij. De anderen krijgen op vrijdag een schriftelijke update.\n\nZet de afhankelijkheden op één bord, met de datalevering voor de planningspilot bovenaan: wie levert, wat, wanneer. Die levering krijgt een eigen status. Schuift hij opnieuw, dan is het programma oranje, ook al melden de werkstromen groen.',
          },
          ask: ['r1', 'c1', 'c4'],
        },
      ],
      said: 'Wat je hoort in projecten: “Mijn werkstroom ligt op schema. Dat zij op ons wachten, is hun probleem.”',
      recall: [
        {
          q: 'Een projectteam van 8 mensen werkt in één groep en iedereen kan met iedereen overleggen. Hoeveel mogelijke communicatielijnen (paren) zijn er?',
          number: 28,
          tolerance: 0.5,
          unit: 'lijnen',
          hint: 'Gebruik de formule van Brooks: het aantal mensen keer één minder dan dat, gedeeld door twee.',
          why: '8 × 7 / 2 = 28 lijnen. Twee werkstromen van 4 hebben er samen maar 12.',
        },
        {
          q: 'In het programma vergaderen tien mensen dertig weken lang wekelijks anderhalf uur. Hoeveel persoonsuren kost dat overleg in totaal?',
          number: 450,
          tolerance: 1,
          unit: 'persoonsuren',
          hint: 'Vermenigvuldig het aantal mensen met de duur per keer en met het aantal weken.',
          why: '10 × 1,5 = 15 persoonsuren per week; 15 × 30 = 450 persoonsuren.',
        },
        {
          q: 'Je programma heeft drie werkstromen en het leidersoverleg duurt 90 minuten met de details van elke stroom. Waar moet het wekelijkse overleg van de werkstroomleiders vooral over gaan?',
          options: ['De voortgang van de werkstromen, zodat de projectleider niets mist', 'De afhankelijkheden: wie deze week op wie wacht', 'De acties van de vorige stuurgroep en wie ze uitvoert', 'De capaciteit van de werkstromen, zodat het werk eerlijk verdeeld wordt'],
          answer: 'De afhankelijkheden: wie deze week op wie wacht',
          why: 'Binnen een werkstroom stuurt de leider zelf; het risico zit op de naden, waar de ene werkstroom op de andere wacht. De details horen in de stand-up van de werkstroom.',
        },
        {
          kind: 'best',
          q: 'Alle drie de werkstromen melden groen, maar de data-oplevering aan de planners is al twee keer geschoven. De leiders weten nog niet of ze het zelf kunnen oplossen. Welke status geef je het programma voor nu het beste?',
          options: ['Groen, want de drie werkstromen zijn zelf op koers', 'Rood, want twee keer schuiven wijst op een structureel probleem', 'Groen of oranje, afhankelijk van wat de werkstroomleiders zeggen', 'Oranje: de overdracht tussen de werkstromen loopt niet'],
          answer: 'Oranje: de overdracht tussen de werkstromen loopt niet',
          close: 'Rood, want twee keer schuiven wijst op een structureel probleem',
          why: 'Het geheel kan rood zijn terwijl elk deel groen is; de overdracht verdient een eigen status. Rood wint zodra blijkt dat de leiders het niet zelf kunnen oplossen en de stuurgroep moet ingrijpen.',
        },
      ],
      practice: [
        {
          q: 'Twee kleine teams van 4 mensen worden samengevoegd tot één team van 8. Wat gebeurt er met het aantal communicatielijnen?',
          kind: 'mc',
          options: [
            'Het verdubbelt van 6 per team naar 12 voor het geheel',
            'Het stijgt van 12 voor de twee teams samen naar 28',
            'Het blijft gelijk, want de mensen zijn dezelfde',
            'Het halveert, want er is nu één leider',
          ],
          answer: 'Het stijgt van 12 voor de twee teams samen naar 28',
          why: 'Twee teams van 4 hebben samen 12 lijnen; één team van 8 heeft er 28. De extra lijnen zitten tussen de twee groepen.',
        },
        {
          q: 'Je legt het overlegsysteem van een programma uit. Koppel elk overleg aan wie erbij zit.',
          kind: 'match',
          pairs: [
            ['Stand-up van een werkstroom', 'Het team van die werkstroom'],
            ['Leidersoverleg', 'De werkstroomleiders en de projectleider'],
            ['Stuurgroep', 'De sponsor en de senior managers'],
            ['Schriftelijke update', 'De overige betrokkenen, per mail'],
          ],
          why: 'Elk niveau krijgt een eigen overleg, zodat niet iedereen bij alles zit.',
        },
        {
          q: 'Welke dingen horen op het afhankelijkhedenbord van het programma? Kies alle goede.',
          kind: 'all',
          options: [
            'Het detailplan van de werkstromen, taak voor taak',
            'Wie wat aan welke andere werkstroom levert',
            'De datum waarvoor die levering nodig is',
            'Welke levering al geschoven is en wie erop wacht',
          ],
          answers: [
            'Wie wat aan welke andere werkstroom levert',
            'De datum waarvoor die levering nodig is',
            'Welke levering al geschoven is en wie erop wacht',
          ],
          why: 'Het bord laat de naden zien: wie levert, wanneer en wie wacht. De details horen bij de werkstroom zelf.',
        },
        {
          q: 'Een leider zegt in het leidersoverleg: “Wij liggen op schema.” Welke vraag stel je dan?',
          kind: 'mc',
          options: [
            'Waar wacht jouw werkstroom deze week op een ander?',
            'Kun je het detailplan van je werkstroom laten zien?',
            'Hoeveel uur heeft je team deze week gewerkt?',
            'Hoeveel taken heeft je team nog open?',
          ],
          answer: 'Waar wacht jouw werkstroom deze week op een ander?',
          why: 'Het risico zit op de naden. Deze vraag haalt de afhankelijkheden boven, ook als de werkstroom zelf groen is.',
        },
        {
          q: 'Je richt het overlegsysteem van een programma opnieuw in. Zet de stappen op volgorde.',
          kind: 'order',
          items: [
            'Zet de afhankelijkheden op één bord',
            'Geef elke werkstroom een korte eigen stand-up',
            'Maak een leidersoverleg met alleen de werkstroomleiders',
            'Stuur de rest een schriftelijke update',
          ],
          why: 'Eerst maak je de naden zichtbaar, dan geef je elk niveau zijn overleg, en wie nergens bij hoeft, leest de update.',
        },
        {
          q: 'Elke werkstroom meldt groen, maar de levering van de ene aan de andere is geschoven. Wat is het beste antwoord van de projectleider?',
          kind: 'mc',
          options: [
            'De overdracht een eigen status geven en die meewegen in het geheel',
            'De werkstromen op groen laten staan, want de delen zijn op koers',
            'De werkstroomleiders vragen hun eigen status te verlagen',
            'De levering uit het programmabord halen om de status te beperken',
          ],
          answer: 'De overdracht een eigen status geven en die meewegen in het geheel',
          why: 'Het geheel kan rood zijn terwijl elk deel groen is. De overdracht verdient een eigen status, zodat niemand het kan verbergen.',
        },
      ],
      situation: {
        scene: 'Je bent junior Lean-consultant bij een levensmiddelenfabriek. Het verbeterprogramma groeit van één team naar vier werkstromen: omstellen, onderhoud, kwaliteit en planning. De projectleider wil iedereen, zestien mensen, in één wekelijks overleg van twee uur houden, “zodat iedereen alles weet”.',
        ask: 'Wat stel je voor?',
        model: 'Ik zou per werkstroom een korte stand-up voorstellen, en één leidersoverleg van 45 minuten met de vier werkstroomleiders, dat over de afhankelijkheden gaat. Iedereen krijgt op vrijdag een korte schriftelijke update. Ik laat zien wat het grote overleg kost: zestien mensen, twee uur per week, is 32 persoonsuren per week. En ik zet de afhankelijkheden tussen de werkstromen op één bord.',
        rubric: [
          'Stelt per werkstroom een eigen ritme voor',
          'Maakt van het weekoverleg een leidersoverleg over afhankelijkheden',
          'Laat de kosten zien en houdt iedereen op de hoogte met een schriftelijke update',
        ],
        pushback: {
          lines: [
            '“Als ik ze niet allemaal bij elkaar zet, weet straks niemand meer wat de anderen doen.”',
            '“Dan krijg ik vier kleine koninkrijkjes die langs elkaar heen werken.”',
          ],
          model: '“Die zorg is terecht, juist daarom komt er een bord met de afhankelijkheden, en elke week een leidersoverleg dat alleen daarover gaat. Wie wil weten wat de anderen doen, leest de update van vrijdag. Zo houden we de naden in de gaten zonder dat zestien mensen twee uur zitten.”',
          rubric: [
            'Erkent de zorg om eilandjes',
            'Laat zien hoe de afhankelijkheden toch bewaakt worden',
            'Houdt vast aan een kleiner overleg met een alternatief voor informatie',
          ],
        },
      },
      sayIt: 'Leg een projectleider in 60 seconden uit waarom een groter team niet vanzelf sneller is, met de formule van Brooks.',
      terms: [
        { term: 'Werkstroom', def: 'Workstream: een deelteam binnen een project met een eigen doel en een eigen leider.' },
        { term: 'Werkstroomleider', def: 'Workstream lead: de leider van één werkstroom, die aan de projectleider rapporteert.' },
        { term: 'Communicatielijnen', def: 'Communication channels: het aantal mogelijke paren in een groep, n × (n − 1) / 2.' },
        { term: 'Wet van Brooks', def: 'Brooks’s law (1975): extra mensen op een laat project maken het vaak later, door inwerken en meer communicatie.' },
        { term: 'Afhankelijkheden', def: 'Dependencies: de plekken waar het werk van de ene werkstroom wacht op het werk van een andere.' },
      ],
    },
    {
      id: 'pm.run.issues',
      gist: 'Een issue is al gebeurd, een risico nog niet; geef elk issue één eigenaar, en ontbreekt een besluit, dan escaleer je.',
      title: 'Issues bijhouden en oplossen',
      pre: [
        {
          q: 'De leverancier van de sensoren laat weten dat de levering twee weken later komt. Is dat een risico of een issue?',
          options: ['Een risico, want de planning kan het misschien nog opvangen', 'Een issue, want het gebeurt nu en vraagt actie', 'Een wijzigingsverzoek, want de planning moet nu veranderen', 'Een risico, zolang de leverancier de vertraging nog kan terugdraaien'],
          answer: 'Een issue, want het gebeurt nu en vraagt actie',
          why: 'Een risico kan gebeuren; een issue is al gebeurd of gebeurt nu. Deze vertraging is een feit.',
        },
      ],
      parts: [
        {
          id: 'risk',
          title: 'Risico of issue',
          teach: [
            'Een issue is een probleem dat nu speelt en actie vraagt: een late levering, een zieke sleutelpersoon, een systeem dat niet werkt. Een risico is iets dat misschien gaat gebeuren. Risico’s houd je bij in de risicolijst, de lijst van mogelijke problemen die je bij het plannen opstelt.',
            'Als een risico werkelijkheid wordt, verhuist het van de risicolijst naar de issuelog. Een issue dat de scope verandert, wordt bovendien een wijzigingsverzoek. Issues spelen in elke fase van DMAIC, de vijf stappen van een verbeterproject (Define, Measure, Analyse, Improve, Control), het meest in Improve, als de oplossing wordt ingevoerd.',
          ],
          why: [
            'Bij een risico kun je nog voorkomen of voorbereiden, bij een issue is het al te laat voor voorkomen en moet je oplossen. Daarom heeft elk een eigen lijst en aanpak.',
            'Een risico is een kans; zodra het gebeurd is, is het een concreet probleem met een eigenaar en een actie nodig. De meeste problemen komen boven in Improve, omdat de oplossing dan voor het eerst in gebruik komt.',
          ],
          simpler: [
            'Denk aan het weerbericht: “morgen kans op regen” is een risico, je neemt een paraplu mee. Staat je gezelschap eenmaal in de stromende regen, dan is het een issue: je moet nu ergens schuilen.',
            'Denk aan een lijst met dingen die mis kunnen gaan op vakantie. Als de auto echt stukgaat, schrijf je hem niet meer op de lijst van zorgen maar op een lijstje met wat je nu moet regelen. Een risico wordt dan een issue.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'log',
          title: 'De issuelog en eigenaar',
          teach: [
            'De issuelog (issue log) is de lijst van alle open problemen. Per issue: nummer, datum, korte omschrijving, gevolg, prioriteit, eigenaar, de volgende actie en een datum. Hij wordt elke week in het teamoverleg doorgelopen, niet alleen in de stuurgroep, het overleg met de sponsor.\n\nPRINCE2, een veelgebruikte projectmethode, maakt nog onderscheid tussen soorten issues: een verzoek tot wijziging, een product dat niet aan de afspraak voldoet, en overige problemen of zorgen.',
            'Elk issue heeft één eigenaar: de persoon die zorgt dat het opgelost wordt, niet per se degene die het werk doet. “Het team” of “IT” is geen eigenaar; een naam wel.\n\nGeef elk issue een prioriteit. Kijk naar het gevolg (wat gebeurt er als het blijft liggen?) en de urgentie (hoe snel wordt het erger?). Een issue dat de volgende mijlpaal raakt, gaat voor.',
          ],
          why: [
            'Een log met alle velden laat zien wie wat doet en tot wanneer, dus niets blijft vaag. Wekelijks doorlopen houdt hem actueel voordat een probleem groot wordt.',
            'Wat van een groep is, is van niemand: iedereen verwacht dat een ander opbelt. Eén naam maakt duidelijk wie het moet najagen, en wie dat is, kan erop worden aangesproken.',
          ],
          simpler: [
            'Denk aan een klussenlijst op de koelkast: wat, wie, voor wanneer. Elke zaterdag loop je hem samen langs. Zo blijft het kapotte kraantje niet maanden liggen omdat iedereen denkt dat een ander het doet.',
            'Denk aan een straat waar de lantaarnpaal kapot is. Als iedere buurman denkt dat een ander het meldt, gebeurt er niks. Wijst de buurtvereniging één persoon aan, dan is het binnen een dag geregeld.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'old',
          title: 'Oude issues horen bij de sponsor',
          teach: [
            'Houd bij hoe oud issues zijn. Een issue dat drie weken openstaat zonder nieuwe actie, is geen issue meer, het is een besluit dat niemand neemt. Dan hoort het bij de sponsor, de senior manager die eigenaar is van doel en budget.',
          ],
          why: [
            'Als het team het in drie weken niet kon oplossen, ontbreekt iets wat het team niet zelf kan geven: een besluit, geld of een prioriteit. Alleen de sponsor kan dat leveren.',
          ],
          simpler: [
            'Denk aan een nieuwe collega die op een laptop wacht. De helpdesk wordt een keer gevraagd, twee keer, en na drie weken is er niets. Een derde verzoek helpt niet: de helpdesk kan de aanschaf niet goedkeuren. Je moet naar wie het budget beheert en kan beslissen.',
          ],
          example: {
            kind: 'worked',
            text: 'Je bent junior Lean-consultant bij een frisdrankfabriek, in een project om stilstand op lijn 2 te verminderen. Maandag in het teamoverleg komen drie problemen boven.\n\nDe nieuwe tellers op de vulmachine geven verkeerde cijfers: gevolg, de nulmeting klopt niet. Eigenaar: de chef technische dienst, actie: leverancier bellen, voor woensdag. De operator die de stilstand bijhield, is drie weken ziek: eigenaar de ploegleider, actie: een vervanger inwerken, voor vrijdag. De koffieautomaat in de kantine is kapot: geen projectissue.\n\nJe zet de twee in de issuelog. De tellers krijgen prioriteit hoog, want ze raken de mijlpaal “nulmeting klaar” over twee weken.',
          },
          ask: ['r3'],
        },
        {
          id: 'health',
          title: 'Gezonde log, valkuilen',
          teach: [
            'Een handig getal: welk deel van de open issues is over de datum? Staat een kwart over de datum, dan werkt de log niet.\n\nWat misgaat: een log met zestig regels waarvan niemand weet welke er nog toe doen. Of issues die alleen in mails staan, zodat ze verdwijnen als iemand op vakantie gaat.',
            'Houd het klein: sluit issues hardop en zichtbaar. Een scherpe vraag in elk teamoverleg: “Welk issue houdt ons deze week het meest tegen, en wie is de eigenaar?”',
          ],
          why: [
            'Het aandeel over de datum meet of afspraken worden nagekomen, zonder elke regel te lezen. Een lange log of losse mails verbergen dat, zodat issues pas opvallen als het te laat is.',
            'Zichtbaar sluiten laat zien dat de log werkt en houdt hem kort. De vraag dwingt tot één prioriteit met één naam, in plaats van een lijst waar iedereen maar wat uitkiest.',
          ],
          simpler: [
            'Denk aan een treinregeling. Rijdt een kwart van de treinen te laat, dan weet je dat het systeem niet werkt, zonder elke trein na te lopen. Het aandeel over de datum zegt hetzelfde over een log.',
            'Denk aan een mailbox die je elke dag leegmaakt. De paar berichten die overblijven vallen op en je ziet meteen waar een antwoord op moet. Issues zichtbaar sluiten houdt de log net zo helder.',
          ],
          ask: ['r2'],
        },
      ],
      said: 'Wat je hoort in projecten: “Dat probleem kennen we al maanden. Daar wordt aan gewerkt.”',
      recall: [
        {
          q: 'Wat is het verschil tussen een risico en een issue?',
          options: ['Een risico is een groot probleem, een issue is een klein probleem', 'Een risico kan nog gebeuren, een issue gebeurt nu en vraagt actie', 'Een risico staat in de issuelog, een issue in de risicolijst', 'Een risico gaat over geld en planning, een issue over mensen en gedrag'],
          answer: 'Een risico kan nog gebeuren, een issue gebeurt nu en vraagt actie',
          why: 'Het onderscheid zit in de tijd: misschien later tegenover nu. Een risico dat werkelijkheid wordt verhuist van de risicolijst naar de issuelog, dus de lijsten zijn omgedraaid in de derde optie.',
        },
        {
          q: 'Een issue over verkeerde cijfers van een vulmachine moet een eigenaar krijgen. Wie wordt dat?',
          options: ['Het projectteam, want iedereen in het team heeft er last van', 'De afdeling IT, want zij beheert de systemen', 'De consultant, want hij houdt de log bij', 'Eén persoon met naam, zoals de chef technische dienst'],
          answer: 'Eén persoon met naam, zoals de chef technische dienst',
          why: 'Een issue heeft één eigenaar met een naam; als het hele team eigenaar is, is niemand het. Wie de log bijhoudt is niet automatisch eigenaar.',
        },
        {
          q: 'Er staan 20 issues open, waarvan er 5 over hun datum zijn. Welk percentage van de open issues is over de datum?',
          number: 25,
          tolerance: 0.5,
          unit: '%',
          hint: 'Deel het aantal issues over de datum door het totaal aantal open issues.',
          why: '5 / 20 = 0,25 = 25%. Staat een kwart over de datum, dan werkt de log niet.',
        },
        {
          q: 'Een issue over toegang tot het nieuwe systeem staat drie weken open zonder nieuwe actie. Waar leg je het nu neer?',
          options: ['Bij de sponsor, want er ontbreekt een besluit dat niemand neemt', 'Bij de ploegleider, die het issue beter moet opvolgen', 'Bij het team, met een nieuwe actie voor volgende week', 'In de risicolijst, want het speelt kennelijk nog niet echt'],
          answer: 'Bij de sponsor, want er ontbreekt een besluit dat niemand neemt',
          why: 'Een issue dat drie weken zonder actie openstaat is een besluit dat niemand neemt; dan hoort het bij de sponsor. Een nieuwe actie voor het team herhaalt wat al drie weken niet werkt.',
        },
      ],
      practice: [
        {
          q: 'Je loopt de problemen van het project langs. Koppel elk probleem aan wat je ermee doet.',
          kind: 'match',
          pairs: [
            ['Een leverancier kan misschien later leveren', 'Op de risicolijst zetten'],
            ['De leverancier meldt dat de levering twee weken later komt', 'In de issuelog zetten, met een eigenaar'],
            ['Het issue vraagt een uitbreiding van de scope', 'Ook een wijzigingsverzoek indienen'],
            ['Een issue staat drie weken open zonder nieuwe actie', 'Bij de sponsor neerleggen als open besluit'],
          ],
          why: 'Een risico kan nog gebeuren en blijft op de risicolijst; een issue gebeurt nu en gaat in de log, met een eigenaar.',
        },
        {
          q: 'Er komt een nieuw issue binnen. Zet de stappen in een verstandige volgorde.',
          kind: 'order',
          items: [
            'Zet het issue in de log met nummer en datum',
            'Wijs één eigenaar met een naam aan',
            'Bepaal de prioriteit op gevolg en urgentie',
            'Spreek de volgende actie en een datum af',
          ],
          why: 'Eerst leg je het vast, dan maak je het van iemand, dan bepaal je hoe belangrijk het is en wat de volgende stap is.',
        },
      ],
      situation: {
        scene: 'Je bent junior Lean-consultant bij een metaalbedrijf. De issuelog van je project heeft 45 regels. Twintig staan langer dan een maand open, bij veel staat “team” als eigenaar, en in het teamoverleg wordt hij nooit geopend.',
        ask: 'Wat doe je?',
        model: 'Ik zou met de projectleider een uur de log opschonen: wat is opgelost of geen issue meer, dat sluiten we hardop. Elk overgebleven issue krijgt één eigenaar met naam, een volgende actie en een datum. Issues die al een maand stilstaan, leggen we bij de sponsor als besluit. Daarna lopen we elke week in het teamoverleg de top vijf door.',
        rubric: [
          'Schoont de log op en sluit wat niet meer speelt',
          'Geeft elk issue één eigenaar, een actie en een datum',
          'Legt oude issues als besluit bij de sponsor en maakt de log onderdeel van het weekritme',
        ],
        pushback: {
          lines: [
            '“Als ik namen bij issues zet, voelen mensen zich aangevallen. We doen dit als team.”',
            '“Die oude issues zijn gewoon lastig. Daar kan de sponsor ook niks aan doen.”',
          ],
          model: '“Een naam is geen schuldvraag; die persoon zorgt alleen dat het opgepakt wordt, met hulp van het team. En juist lastige issues horen bij de sponsor: als het team ze in een maand niet oplost, ontbreekt er iets dat zij kan regelen, zoals tijd of een besluit. Zullen we de drie oudste meenemen naar de volgende stuurgroep?”',
          rubric: [
            'Erkent de zorg dat namen als verwijt voelen',
            'Legt uit wat eigenaarschap betekent',
            'Stelt een concrete stap voor met de oude issues',
          ],
        },
      },
      sayIt: 'Leg een teamlid bij de klant in 60 seconden uit wat een issuelog is en waarom elk issue één eigenaar heeft.',
      terms: [
        { term: 'Issue', def: 'Een probleem dat nu speelt en actie vraagt.' },
        { term: 'Risico', def: 'Iets dat misschien gaat gebeuren en het project zou raken.' },
        { term: 'Issuelog', def: 'De lijst van open problemen met gevolg, prioriteit, eigenaar, volgende actie en datum.' },
        { term: 'Eigenaar', def: 'De ene persoon met naam die zorgt dat een issue opgelost wordt.' },
        { term: 'Prioriteit', def: 'Hoe dringend een issue is, op basis van gevolg en urgentie.' },
      ],
    },
    {
      id: 'pm.run.decisions',
      gist: 'Kom met twee of drie opties en een advies op één A4, en zet erbij wat het kost als er niet besloten wordt.',
      title: 'Besluiten voor elkaar krijgen',
      pre: [
        {
          q: 'Een manager schuift een besluit steeds door “tot we meer data hebben”. Welke vraag helpt het meest?',
          options: ['“Wanneer ga je beslissen, en kan dat deze week nog?”', '“Zal ik de data verzamelen die je nog mist voor dit besluit?”', '“Wat zou je moeten zien om ja of nee te zeggen?”', '“Is er iemand anders die dit besluit kan nemen?”'],
          answer: '“Wat zou je moeten zien om ja of nee te zeggen?”',
          why: 'Het maakt van vage twijfel een concrete voorwaarde, of laat zien dat geen enkele data het besluit verandert.',
        },
      ],
      parts: [
        {
          id: 'note',
          title: 'Opties en een advies',
          teach: [
            'Kom bij de stuurgroep met opties en een advies, niet met een probleem. De stuurgroep is het overleg waarin de sponsor, de manager die het project betaalt, en een paar senior managers de grote besluiten nemen. Een advies is de optie die jij aanraadt, met de reden. Geef twee of drie echte opties, de besluitcriteria die tellen (kosten, tijd, risico, impact op mensen), en de voor- en nadelen. Zet erbij wat er gebeurt als er niet besloten wordt.',
            'Eén A4. Op een goed A4 beslist een manager in tien minuten; een vage vraag kost drie overleggen.',
          ],
          why: [
            'Een manager heeft weinig tijd en kiest sneller uit een kort rijtje dan hij een probleem uitzoekt. Wat uitstel kost, maakt van niets doen ook een keuze met een prijs.',
            'Beperkte ruimte dwingt jou tot kiezen wat telt. Een lezer die alles op één bladzijde ziet, hoeft niet om meer uitleg te vragen.',
          ],
          simpler: [
            'Denk aan een reisadviseur die vraagt “Waar wil je heen?” tegenover “Lissabon of Rome, ik raad Lissabon aan, en de aanbieding loopt vrijdag af.” Bij het tweede kies je in een minuut, en je weet dat wachten ook een keuze is.',
            'Denk aan een menukaart van één kantje tegenover een boek met honderd gerechten. Met het kantje bestel je binnen een paar minuten, met het boek zit je er een uur over en vraag je de ober nog van alles.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'log',
          title: 'De besluitenlijst',
          teach: [
            'Houd een besluitenlijst bij: datum, besluit, wie besliste, waarom, en welke alternatieven afvielen. Dat kost twee minuten per besluit.\n\nAls in maand vier iemand zegt “wie heeft dat eigenlijk besloten?”, open je de lijst in plaats van de discussie opnieuw te voeren. Zet hem waar iedereen hem ziet, bijvoorbeeld als tabblad in het projectbestand.',
          ],
          why: [
            'Zonder opgeschreven reden vergeet iedereen later waarom een optie afviel en komt hij terug. Wie het kan aanwijzen, voorkomt dat afgesloten discussies opnieuw beginnen.',
          ],
          simpler: [
            'Denk aan een vereniging die in de notulen heeft staan dat de contributie niet omhoog gaat vanwege het clubhuis. Een jaar later vraagt een lid er weer naar: het antwoord staat er, en niemand hoeft het opnieuw uit te vechten.',
          ],
          ask: ['r1'],
        },
        {
          id: 'escalate',
          title: 'Escaleren en de standaardoptie',
          teach: [
            'Spreek aan het begin een escalatieroute af: de niveaus waarlangs een vastgelopen besluit gaat, team, projecteigenaar, sponsor (de senior manager die doel en budget beheert), met een termijn per niveau. “Als we er vrijdag niet uit zijn, gaat het naar de sponsor.” Escaleer het besluit, niet de persoon.',
            'Vertel de betrokkenen dat je gaat escaleren voordat je het doet. En zet een standaardoptie, wat er gebeurt als niemand beslist: “Als er op de 15e geen besluit is, gaan we door met optie A.”',
          ],
          why: [
            'Als de route vooraf bekend is, voelt escaleren als de afspraak en niet als een aanval. Het besluit hoger leggen laat de mensen hun gezicht houden, een klacht over iemand niet.',
            'Een standaardoptie houdt het project in beweging, want zwijgen is dan ook een uitkomst. Vooraf waarschuwen laat zien dat je niemand verrast of omzeilt.',
          ],
          simpler: [
            'Denk aan een spel waarbij de regels zeggen: komen we er niet uit, dan beslist de scheidsrechter. Niemand neemt het de scheidsrechter kwalijk. Maar roep je de trainer van de tegenpartij erbij, dan is het ruzie.',
            'Denk aan een groepsapp die zegt: “Reageert niemand voor vrijdag, dan boeken we de pizzeria.” Niemand hoeft te antwoorden en de avond gaat door. Wie een andere voorkeur heeft, moet nu voor vrijdag iets zeggen.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'people',
          title: 'Twijfelende managers en deuren',
          teach: [
            'De mensenkant: managers schuiven besluiten door omdat ze bang zijn het fout te doen, of omdat iemand boven hen het er niet mee eens is. Vraag: “Wat zou je moeten zien om te beslissen?” Is het antwoord vaag, vraag dan: “Wie moet zich hier nog meer goed bij voelen?”\n\nWeet jij niet welke optie de beste is, zeg dat dan en adviseer een kleine test.',
            'Niet elk besluit vraagt evenveel zorg. Jeff Bezos van Amazon (aandeelhoudersbrief, 2015) deelde besluiten in als eenrichtingsdeuren, moeilijk terug te draaien, en tweerichtingsdeuren, makkelijk ongedaan te maken. Neem die laatste snel, zo laag mogelijk in de organisatie.\n\nWat misgaat: het besluit dat twee keer genomen wordt, in de stuurgroep (de sponsor en managers) afgesproken en daarna op de gang weer opengebroken. Experts verschillen over consensus; velen kiezen “disagree and commit” (oneens zijn en toch meegaan), een uitdrukking van Intel die Bezos bekend maakte: open discussiëren, daarna draagt iedereen het besluit.',
          ],
          why: [
            'Uitstel komt vaak door angst om te falen of door een onzichtbare tegenstander, niet door een tekort aan data. De vragen halen de echte voorwaarde of persoon naar voren, zodat je daarop kunt inspelen.',
            'Een omkeerbaar besluit kost bij een fout weinig, dus wachten kost meer dan vergissen. Een besluit dat later weer opengaat, verspilt de tijd van iedereen die al had geknikt.',
          ],
          simpler: [
            'Denk aan iemand die steeds zegt “ik ga erover nadenken” bij een autokoop. Vaak twijfelt hij niet aan de auto maar aan wat zijn partner ervan vindt. Vraag je naar die ander, dan komt het eigenlijke bezwaar op tafel.',
            'Denk aan het verschuiven van een bank tegenover het slopen van een muur. Staat de bank verkeerd, dan schuif je hem morgen terug, dus probeer maar. Een muur zet je niet terug, dus daar neem je de tijd voor.',
          ],
          example: {
            kind: 'worked',
            text: 'Bij een kunststofverwerker komt het team er niet uit waar te beginnen: lijn 2 (meeste stilstand, 14% van de geplande productie-uren) of lijn 5 (kleinere verliezen, maar een teamleider die graag wil). Je schrijft één A4.\n\nOptie A, lijn 2: grootste besparing, ongeveer 90.000 euro per jaar, maar de ploegleider daar is sceptisch. Optie B, lijn 5: ongeveer 40.000, snelle start, gemotiveerd team. Optie C: vier weken op lijn 5 laten zien dat de aanpak werkt, dan lijn 2.\n\nAdvies: C, omdat een zichtbaar succes op lijn 5 helpt om lijn 2 te overtuigen. Geen besluit voor vrijdag, dan start het team met C. De operations manager kiest C in het overleg, en jij zet het met de reden in de besluitenlijst.',
          },
          ask: ['r4', 'c1'],
        },
      ],
      said: 'Wat je hoort in projecten: “Laten we dit even offline oppakken en er volgende week op terugkomen.”',
      recall: [
        {
          q: 'Je schrijft een besluitnotitie voor de stuurgroep over twee opties voor een extra monteur. Wat moet erin?',
          options: ['De verzamelde data met bronnen en analyse, zodat de stuurgroep zelf kan rekenen', 'Het probleem, de oorzaken en een lijst met open vragen voor de sponsor', 'Twee of drie opties, de criteria, jouw advies en wat er zonder besluit gebeurt', 'Jouw advies met een onderbouwing, zodat de stuurgroep snel kan knikken'],
          answer: 'Twee of drie opties, de criteria, jouw advies en wat er zonder besluit gebeurt',
          why: 'Het maakt beslissen snel en laat zien wat niet beslissen kost. Alleen data of alleen een advies laat de stuurgroep zonder opties of zonder gevolgen van uitstel.',
        },
        {
          q: 'In maand vier vraagt iemand: “Wie heeft dat eigenlijk besloten?” Waarom houd je een besluitenlijst bij?',
          options: ['Om bij een audit te laten zien dat het project aan de regels voldeed', 'Om te voorkomen dat afgesloten discussies later weer opengaan', 'Om vast te leggen wie de schuld krijgt als een besluit verkeerd uitpakt', 'Om het verslag van het overleg overbodig te maken'],
          answer: 'Om te voorkomen dat afgesloten discussies later weer opengaan',
          why: 'Je kunt laten zien wat er besloten is, door wie en waarom, en welke opties afvielen. Het is geen schuldregister en geen vervanging van het verslag.',
        },
        {
          q: 'Twee afdelingshoofden komen er niet uit over de volgorde van de lijnen en het besluit loopt vast. Jij gaat escaleren. Wat doe je?',
          options: ['Naar de baas van één afdelingshoofd gaan en hem vragen zijn medewerker bij te sturen', 'Beide afdelingshoofden zelf naar hun leidinggevende laten gaan', 'Wachten tot de volgende stuurgroep en het onder de rondvraag zetten', 'Hen laten weten dat je het besluit met opties en een advies naar de sponsor brengt'],
          answer: 'Hen laten weten dat je het besluit met opties en een advies naar de sponsor brengt',
          why: 'Escaleer het besluit, niet de persoon: je legt het open besluit hoger neer, nadat je de betrokkenen hebt ingelicht. Naar iemands baas gaan maakt er een klacht van.',
        },
        {
          q: 'Je zet in een besluitnotitie: “Als er op de 15e geen besluit is, gaan we door met optie A.” Waarvoor dient dit?',
          options: ['Het maakt zichtbaar wat er gebeurt als niemand voor de deadline beslist', 'Het vervangt een besluit van de sponsor, zodat die niets meer hoeft te doen', 'Het houdt de notitie korter, omdat de andere opties dan wegvallen', 'Het legt vast wie verantwoordelijk is als optie A verkeerd uitpakt'],
          answer: 'Het maakt zichtbaar wat er gebeurt als niemand voor de deadline beslist',
          why: 'Een standaardoptie houdt het project in beweging en maakt uitstel zichtbaar. Ze vervangt het besluit niet en wijst geen schuldige aan.',
        },
        {
          q: 'Welk besluit neem je het best snel en zo laag mogelijk in de organisatie?',
          options: [
            'Een tweerichtingsdeur: een besluit dat je makkelijk ongedaan kunt maken',
            'Een eenrichtingsdeur: een besluit dat moeilijk terug te draaien is',
            'Een besluit waar de sponsor al een sterke mening over heeft',
            'Een besluit met grote gevolgen voor de planning van het project',
          ],
          answer: 'Een tweerichtingsdeur: een besluit dat je makkelijk ongedaan kunt maken',
          why: 'Bij een omkeerbaar besluit kost een vergissing weinig, dus snelheid wint. Moeilijk terug te draaien besluiten verdienen meer zorg.',
        },
      ],
      practice: [
        {
          q: 'Je bereidt een besluit voor de stuurgroep voor. Welke dingen horen in de notitie of erbij? Kies alle goede.',
          kind: 'all',
          options: [
            'Het probleem en de oorzaken, zonder opties',
            'Twee of drie echte opties met de besluitcriteria',
            'Je eigen advies met de reden',
            'Wat er gebeurt als er niet besloten wordt',
          ],
          answers: [
            'Twee of drie echte opties met de besluitcriteria',
            'Je eigen advies met de reden',
            'Wat er gebeurt als er niet besloten wordt',
          ],
          why: 'Een goed A4 geeft opties, criteria, advies en de prijs van uitstel. Alleen het probleem is nog geen besluit.',
        },
        {
          q: 'Je regelt hoe besluiten lopen. Koppel elk hulpmiddel aan wat het doet.',
          kind: 'match',
          pairs: [
            ['Besluitenlijst', 'Laat later zien wie wat besliste en waarom'],
            ['Escalatieroute', 'Zegt welk niveau een vastgelopen besluit krijgt en na welke termijn'],
            ['Standaardoptie', 'Bepaalt wat er gebeurt als niemand beslist'],
            ['Besluitnotitie', 'Zet opties, criteria en advies op één A4'],
          ],
          why: 'Elk hulpmiddel haalt een ander stuk van het uitstel weg: onduidelijkheid, vastlopen, stilstand en vage vragen.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder, het bedrijf achter het regionale stroomnet. Al drie weken zijn de hoofden planning en uitvoering (de ploegen in het veld) het oneens over wie eigenaar wordt van de nieuwe gereedheidscheck (readiness check): de check of een klus mensen, materiaal en vergunningen heeft voordat hij wordt ingepland. Het project wacht. Je sponsor is de operationeel directeur.',
        ask: 'Hoe krijg je dit besloten?',
        model: 'Ik zou één A4 schrijven met de opties: planning wordt eigenaar, uitvoering wordt eigenaar, of planning wordt eigenaar met een akkoord van uitvoering. Met voor- en nadelen en mijn advies. Ik vertel beide hoofden dat ik het bij de sponsor neerleg als ze er vrijdag niet uit zijn, en ik zet er een standaardoptie bij. Daarna zet ik het besluit met de reden in de lijst.',
        rubric: [
          'Zet opties met een advies op één A4',
          'Stelt een termijn en licht beide hoofden in voor hij escaleert',
          'Legt het besluit vast in een besluitenlijst',
        ],
        pushback: {
          lines: [
            '“Dit moet je niet forceren. Geef ons nog een paar weken, dan komen we er samen wel uit.”',
            '“Als je dit bij de directeur neerlegt, lijkt het alsof wij onze eigen afdelingen niet kunnen aansturen.”',
          ],
          model: '“Ik heb het liefst dat jullie het samen besluiten, en dat kan nog steeds. Maar het project wacht al drie weken. Laten we een datum prikken: zijn jullie het vrijdag eens, prima. Zo niet, dan leg ik beide opties met de gevolgen bij de directeur, als keuze en niet als klacht.”',
          rubric: [
            'Erkent hun wens om het zelf op te lossen',
            'Houdt vast aan een termijn voor het besluit',
            'Stelt een duidelijke vervolgroute voor die hun gezicht spaart',
          ],
        },
      },
      sayIt: 'Leg een projecteigenaar bij de klant in 60 seconden uit hoe je een besluit voorbereidt zodat de stuurgroep het in tien minuten kan nemen.',
      terms: [
        { term: 'Advies', def: 'De optie die jij in een besluitnotitie aanraadt, met de reden.' },
        { term: 'Besluitcriteria', def: 'Waarop je de opties beoordeelt: kosten, tijd, risico, impact op mensen.' },
        { term: 'Besluitenlijst', def: 'Een lijst met besluiten met datum, wie, waarom en afgevallen opties.' },
        { term: 'Escalatieroute', def: 'Afgesproken niveaus en termijnen voor besluiten die het team niet kan nemen.' },
        { term: 'Standaardoptie', def: 'Wat er gebeurt als er voor de deadline geen besluit is.' },
      ],
    },
    {
      id: 'pm.run.tiers',
      gist: 'Tier-overleg koppelt korte overleggen op vaste tijden, zodat wat een laag niet oplost snel naar de volgende gaat, met terugkoppeling.',
      title: 'Escaleren in lagen: tier-overleg en obeya',
      pre: [
        {
          q: 'In een fabriek met tier-overleg kan een ploegleider een probleem niet zelf oplossen. Wat gebeurt er volgens de afspraak?',
          options: ['Hij wacht tot het overleg van de maand, waar het met de rest besproken wordt', 'Hij zoekt zelf een oplossing en meldt het pas als die klaar is', 'Hij brengt het binnen de afgesproken tijd naar de laag erboven', 'Hij mailt de directeur, die het sneller kan oplossen dan de lagen daartussen'],
          answer: 'Hij brengt het binnen de afgesproken tijd naar de laag erboven',
          why: 'Tier-overleg is gebouwd op vaste escalatie: wat de ene laag niet kan oplossen, gaat snel naar de volgende.',
        },
      ],
      parts: [
        {
          id: 'rule',
          title: 'Tier-overleg en de regel',
          teach: [
            'In Lean-fabrieken draait de dagelijkse sturing (daily management) op tier-overleg (tiered meetings): korte, gekoppelde overleggen op vaste tijden. Tier 1 bij het bord van het team aan het begin van de dienst, tier 2 voor de afdeling, tier 3 voor de fabrieksleiding. Elk overleg duurt vaak 10 tot 20 minuten; bronnen verschillen.\n\nHet doel is niet praten maar escaleren: problemen gaan in uren omhoog, niet in weken.',
            'Je kunt dat in een project toepassen. Tier 1 is de stand-up van een werkstroom, tier 2 het overleg van de projectleider met de werkstroomleiders, tier 3 de sponsor of stuurgroep. (Een stand-up is een kort overleg, staand; een werkstroom een deelteam met een eigen doel; de stuurgroep het overleg met de sponsor.)\n\nHet hart is een escalatieregel: hoe lang een issue op een laag mag blijven. Bijvoorbeeld: één werkdag op tier 1, twee op tier 2, dan naar tier 3.',
          ],
          why: [
            'Een vast tijdstip betekent dat een probleem de volgende ronde al een laag hoger ligt, ook als niemand erom vraagt. Zo blijft het niet liggen tot iemand er toevallig over begint.',
            'Een tijdslimiet per laag maakt het maximale wachten voorspelbaar: de dagen tellen op. Zonder limiet kan elke laag nog even proberen, en dat is hoe een probleem weken wegzakt.',
          ],
          simpler: [
            'Denk aan een scoutingkamp. Elke ochtend melden de patrouilleleiders aan de troepleider wat ze in hun patrouille niet konden oplossen, en de troepleider brengt wat te groot is naar de kampleiding. Elke ronde gaat het een stap omhoog, zonder dat iemand hoeft te zoeken.',
            'Denk aan een klantenservice die zegt: eerste lijn lost het binnen een dag op, tweede lijn binnen twee, anders gaat het naar de manager. Je weet dan dat je klacht uiterlijk na drie dagen bij iemand met macht ligt.',
          ],
          pictures: [
            {
              id: 'pm.run.tiers.escalation',
              alt: 'Stroomschema van de drie escalatieniveaus: de stand-up van een werkstroom, het overleg van de projectleider met de werkstroomleiders, en de sponsor of stuurgroep.',
            },
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'boards',
          title: 'Borden en de obeya',
          teach: [
            'Visueel management (visual management) maakt dat zichtbaar: borden waarop iedereen in één oogopslag ziet hoe het gaat, met rood en groen, open acties en hun ouderdom.\n\nEen obeya (Japans voor “grote kamer”) is een ruimte waar alle borden van een project of programma samen hangen. Toyota ontwikkelde het voor productontwikkeling; de Prius-hoofdingenieur Takeshi Uchiyamada wordt genoemd als bedenker. Teams kunnen het ook digitaal doen.',
          ],
          why: [
            'Een probleem dat je met je ogen ziet, hoef je niet uit te leggen. En als alle borden naast elkaar hangen, zie je ook hoe de ene werkstroom op de andere wacht, zonder een extra vergadering.',
          ],
          simpler: [
            'Denk aan het dashboard van een auto: één blik en je ziet de snelheid, de brandstof en een waarschuwingslampje. Je hoeft niemand te vragen wat er aan de hand is. Een obeya is dat dashboard voor een heel programma, in één kamer.',
          ],
          example: {
            kind: 'faded',
            text: 'Je bent junior Lean-consultant bij een netbeheerder, in een programma met drie werkstromen. Problemen blijven nu weken liggen: een planner meldt in de stand-up dat hij geen toegang heeft tot het nieuwe systeem, en vier weken later staat het er nog. De sponsor hoort het pas in de stuurgroep. De projectleider vraagt je om een voorstel.',
            ask: 'Hoe richt je het in, met welke escalatieregel, en wat zie je op de borden?',
            reveal: 'Drie lagen. Tier 1: de stand-up per werkstroom, om 08:30. Tier 2: om 09:00 een kwartier met de projectleider en de werkstroomleiders, alleen voor wat tier 1 niet kon oplossen. Tier 3: twee keer per week een kwartier met de sponsor.\n\nEscalatieregel: één werkdag op tier 1, één op tier 2. Het toegangsprobleem was dan na twee werkdagen bij de sponsor aangekomen, bij het eerstvolgende van de twee wekelijkse momenten, en niet pas na vier weken. Op de borden: open issues met eigenaar en ouderdom, rood als ze de regel overschrijden, en elk antwoord van een hogere laag.',
          },
          ask: ['r3'],
        },
        {
          id: 'feedback',
          title: 'Terugkoppeling en valkuilen',
          teach: [
            'Wat het tier-overleg werkend houdt: tier 2 behandelt alleen wat tier 1 niet kon oplossen, anders wordt het een tweede tier 1. En een hogere laag stuurt altijd antwoord terug naar beneden, ook als het antwoord “nee” is. Zonder terugkoppeling stoppen mensen met escaleren.\n\nMeet hoe lang het duurt van escalatie tot oplossing. Dat getal zegt meer over het systeem dan het aantal overleggen.',
            'Wat misgaat: borden die na drie maanden niemand meer bijwerkt, of een tier 3 die elke escalatie ziet als falen van tier 1. Dan escaleert niemand meer en verstoppen problemen zich.\n\nExperts verschillen over hoe strak de regels moeten zijn. Sommigen werken met vaste uren, anderen met “zodra je vastzit”. Een scherpe vraag aan het team: “Welk probleem had gisteren al een laag hoger moeten liggen?”',
          ],
          why: [
            'Als tier 2 ook de kleine punten doet, verdrinkt het echte probleem in de lijst. En wie nooit antwoord krijgt, concludeert dat melden zinloos is.',
            'Wie bij een escalatie wordt aangekeken alsof hij faalde, houdt problemen voortaan voor zich. Dan merkt de leiding ze pas als ze groot zijn, en dat maakt ze duurder.',
          ],
          simpler: [
            'Denk aan een ideeënbus voor personeel. Hoor je nooit iets terug, ook geen “dit doen we niet”, dan doe je geen suggesties meer. Een antwoord met een reden, ook een nee, houdt de ideeën op gang.',
            'Denk aan een kind dat iets kapotmaakt en een uitbrander krijgt. De volgende keer verstopt het de scherven. Reageert de ouder rustig, dan komt het kind de volgende keer meteen zeggen dat er iets stuk is.',
          ],
          ask: ['r1', 'r2', 'c1'],
        },
      ],
      said: 'Wat je hoort in projecten: “Ik wilde niet meteen moeilijk doen, dus ik heb het nog even zelf geprobeerd.”',
      recall: [
        {
          q: 'Het project werkt met de escalatieregel: een werkdag op tier 1, twee werkdagen op tier 2. Een issue komt maandagochtend op tier 1. Na hoeveel werkdagen ligt het uiterlijk bij tier 3?',
          number: 3,
          tolerance: 0.1,
          unit: 'werkdagen',
          hint: 'Tel de tijd op die een issue op elke lagere laag mag blijven voordat het naar de leiding gaat.',
          why: '1 + 2 = 3 werkdagen.',
        },
        {
          q: 'Tier 2 bespreekt de punten die ook in de stand-ups aan bod kwamen en de vergadering loopt uit. Wat is de oplossing?',
          options: ['Tier 2 beperken tot wat tier 1 niet kon oplossen', 'Tier 1 laten vervallen en de punten direct in tier 2 bespreken', 'Tier 2 verlengen met een half uur, zodat ook de details aan bod komen', 'Tier 2 vaker houden, zodat de punten kleiner blijven'],
          answer: 'Tier 2 beperken tot wat tier 1 niet kon oplossen',
          why: 'Anders wordt tier 2 een tweede tier 1 en kost het alleen tijd. Alleen wat de laag eronder niet kon oplossen gaat omhoog.',
        },
        {
          q: 'Een planner meldde een probleem op tier 1 en tier 3 wees het af. Waarom moet hij dat “nee” toch terugkrijgen?',
          options: ['Omdat de afwijzing in de issuelog moet staan voor de volgende audit', 'Omdat hij het probleem anders opnieuw op tier 1 meldt', 'Omdat mensen anders niet meer escaleren en problemen blijven liggen', 'Omdat tier 3 anders het gevoel krijgt dat tier 1 zijn werk niet doet'],
          answer: 'Omdat mensen anders niet meer escaleren en problemen blijven liggen',
          why: 'Zonder terugkoppeling voelt escaleren als in een zwart gat gooien en stoppen mensen ermee. Een hogere laag stuurt altijd antwoord terug, ook als het nee is.',
        },
        {
          q: 'Een netbeheerder heeft de borden van drie werkstromen verspreid over drie kamers en escalaties duren weken. Welke ruimte lost dat het best op?',
          options: ['Een extra stand-up van vijftien minuten voor de werkstromen', 'Een gezamenlijk archief waarin de besluiten van het programma staan', 'Een tweede stuurgroep per werkstroom, met een eigen sponsor', 'Een obeya: één ruimte waar alle borden van het programma samen hangen'],
          answer: 'Een obeya: één ruimte waar alle borden van het programma samen hangen',
          why: 'Een obeya, “grote kamer”, laat alles op één plek zien, zodat problemen snel boven komen. Extra overleggen of archieven maken problemen niet zichtbaar.',
        },
      ],
      practice: [
        {
          q: 'Je legt het tier-overleg van een project uit. Koppel elke laag aan wie of wat erbij hoort.',
          kind: 'match',
          pairs: [
            ['Tier 1', 'De stand-up van een werkstroom, dagelijks bij het bord'],
            ['Tier 2', 'De projectleider met de werkstroomleiders, alleen wat tier 1 niet oploste'],
            ['Tier 3', 'De sponsor of stuurgroep, die altijd antwoord terugstuurt'],
            ['Obeya', 'Een kamer waar alle borden van het programma samen hangen'],
          ],
          why: 'Elke laag pakt op wat de laag eronder niet oploste, en de obeya maakt alles in één kamer zichtbaar.',
        },
        {
          q: 'Je maakt een issue in het project zichtbaar op de borden. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: [
            'Het team meldt het issue in de stand-up van de werkstroom',
            'Na de afgesproken tijd gaat het naar de projectleider en de werkstroomleiders',
            'Daarna gaat het naar de sponsor of stuurgroep',
            'De hogere laag stuurt een antwoord terug naar beneden',
          ],
          why: 'Elke laag heeft een vaste tijd; pas als die om is, gaat het omhoog. Het antwoord gaat altijd terug, ook als het nee is.',
        },
      ],
      situation: {
        scene: 'Je bent junior Lean-consultant bij een zuivelfabriek. Er is tier-overleg ingevoerd, maar na twee maanden escaleert bijna niemand meer. Een ploegleider vertelt je: “Als ik iets naar boven breng, hoor ik er nooit meer iets van. En de afdelingsmanager vraagt dan waarom ik het niet zelf oploste.”',
        ask: 'Wat stel je de fabrieksleiding voor?',
        model: 'Ik zou voorstellen dat elke escalatie op het bord een antwoord krijgt binnen een afgesproken tijd, ook als het nee is, en dat dat antwoord terug in tier 1 wordt verteld. Daarnaast vraag ik de afdelingsmanager om escalaties te bedanken in plaats van te bevragen. En ik stel voor de tijd van escalatie tot oplossing bij te houden en elke maand te bespreken.',
        rubric: [
          'Zorgt voor terugkoppeling op elke escalatie',
          'Pakt de reactie van de manager aan die escaleren afstraft',
          'Stelt voor de doorlooptijd van escalaties te meten',
        ],
        pushback: {
          lines: [
            '“Ik wil wel dat ploegleiders eerst zelf nadenken. Anders komt alles bij mij terecht.”',
            '“Ik heb geen tijd om op elk briefje op het bord te reageren.”',
          ],
          model: '“Eerst zelf nadenken is precies goed, en de escalatieregel zegt hoe lang ze dat doen. Wat nu misgaat is dat ze stoppen met melden. Een antwoord hoeft geen oplossing te zijn: ‘nee, en daarom’ in één zin is genoeg. Zullen we het een maand proberen en dan kijken hoeveel er echt bij jou komt?”',
          rubric: [
            'Erkent dat zelf nadenken goed is',
            'Maakt het antwoord klein en haalbaar',
            'Stelt een proefperiode met meting voor',
          ],
        },
      },
      sayIt: 'Leg een afdelingsmanager in 60 seconden uit hoe tier-overleg werkt en waarom terugkoppeling op escalaties onmisbaar is.',
      terms: [
        { term: 'Dagelijkse sturing', def: 'Daily management: het vaste systeem van korte overleggen, borden en escalatie waarmee een organisatie elke dag stuurt.' },
        { term: 'Tier-overleg', def: 'Tiered meetings: gekoppelde korte overleggen in lagen (team, afdeling, leiding), waarlangs problemen snel omhoog gaan.' },
        { term: 'Escalatieregel', def: 'De afspraak hoe lang een issue op een laag mag blijven voordat het naar de volgende gaat.' },
        { term: 'Visueel management', def: 'Visual management: borden waarop iedereen in één oogopslag ziet hoe het gaat en wat er open staat.' },
        { term: 'Obeya', def: 'Japans voor “grote kamer”: een ruimte waar alle borden van een project of programma samen hangen.' },
      ],
    },
    {
      id: 'pm.run.multiparty',
      gist: 'Los issues tussen bedrijven op met één gezamenlijke issuelog en op het niveau waar het werk gebeurt, voordat je naar de top gaat.',
      title: 'Issues tussen bedrijven',
      pre: [
        {
          q: 'Een automatiseringsleverancier levert twee weken te laat. Je projectleider wil meteen de directeur van de leverancier bellen. Wat is meestal de betere eerste stap?',
          options: ['De directeur van de leverancier bellen: hoger beginnen versnelt het besluit', 'Eerst de projectleider van de leverancier spreken, volgens de escalatiematrix', 'Een ingebrekestelling sturen, zodat de termijn meteen formeel gaat lopen', 'Wachten tot de levering er is en daarna de schade opmaken'],
          answer: 'Eerst de projectleider van de leverancier spreken, volgens de escalatiematrix',
          why: 'Wie meteen naar de top gaat, beschadigt de relatie op het niveau waar het werk gebeurt en heeft daarna geen stap meer over.',
        },
      ],
      parts: [
        {
          id: 'joint',
          title: 'Eén gezamenlijke issuelog',
          teach: [
            'Veel projecten lopen over bedrijfsgrenzen heen: een fabriek met een automatiseringsleverancier, een netbeheerder met een aannemer. De opdrachtgever (client) koopt het werk; de opdrachtnemer (contractor) levert het. Issues tussen hen zijn lastiger, omdat ieder zijn eigen belang, baas en contract heeft.\n\nDe basis: één gezamenlijke issuelog (joint issue log), de lijst van open problemen, die beide partijen zien en bijwerken, en die in het gezamenlijke projectoverleg wordt doorgelopen.',
          ],
          why: [
            'Twee logs geven twee versies van dezelfde levering, en dan gaat het gesprek over wie gelijk heeft. Eén gedeelde log legt de feiten vast, zodat het over de oplossing kan gaan.',
          ],
          simpler: [
            'Denk aan twee mensen die samen een huis laten verbouwen en elk een eigen schriftelijke afspraak met de aannemer hebben. Ze twisten over wat er is toegezegd. Eén gedeeld document waarin beide kanten schrijven, voorkomt die ruzie.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'matrix',
          title: 'De escalatiematrix',
          teach: [
            'Spreek bij de start een escalatiematrix (escalation matrix) af: per niveau wie aan beide kanten met elkaar praat, en na hoeveel tijd een issue een niveau omhoog gaat. Bijvoorbeeld: projectleider met projectleider, vijf werkdagen; dan accountmanager met sponsor; dan directeur met directeur.\n\nZo escaleren beide kanten tegelijk en naar elkaars gelijke. Een directeur die een projectleider belt, zet de verhoudingen scheef.',
          ],
          why: [
            'Praten met je gelijke houdt het gesprek op één hoogte, zodat niemand zich onder druk gezet voelt. Een vaste termijn maakt het omhoog gaan een afspraak in plaats van een dreiging.',
          ],
          simpler: [
            'Denk aan twee winkeliers met een geschil over een gedeelde luifel. Eerst praten de medewerkers, dan de filiaalmanagers, dan de eigenaren. Belt de ene eigenaar meteen de medewerker van de andere winkel, dan voelt die zich overvallen.',
          ],
          pictures: [
            {
              id: 'pm.run.multiparty.matrix',
              alt: 'Stroomschema van de escalatiematrix tussen twee bedrijven: projectleider met projectleider binnen vijf werkdagen, dan accountmanager met sponsor, dan directeur met directeur.',
            },
          ],
          ask: ['r1'],
        },
        {
          id: 'penalty',
          title: 'Het contract en de boete',
          teach: [
            'Ken het contract, of vraag iemand die het kent. Veel contracten hebben een boeteclausule (penalty clause): een vooraf afgesproken bedrag bij te late levering, vaak een percentage per week met een maximum. In het Nederlands recht heet dat een boetebeding (BW 6:91–6:94); een rechter kan een buitensporige boete matigen, en de details verschillen per contract.\n\nBereken de boete zo: aantal weken te laat × percentage per week, en controleer het maximum.',
          ],
          why: [
            'Een vooraf afgesproken bedrag bespaart je het bewijzen van de werkelijke schade en prikkelt de leverancier om op tijd te leveren. Wie weet hoe het wordt berekend, kan er rustig over praten in plaats van te bluffen.',
          ],
          simpler: [
            'Denk aan een bibliotheekboete van vijftig cent per dag, met een maximum van tien euro. Je weet vooraf wat te laat inleveren kost. Wie het maximum kent, hoeft niet te schrikken en kan zelf uitrekenen wat het wordt.',
          ],
          ask: ['r0'],
        },
        {
          id: 'default',
          title: 'Ingebrekestelling en samen oplossen',
          teach: [
            'Een ingebrekestelling (notice of default, BW 6:82) is de formele brief waarin je de andere partij een laatste redelijke termijn geeft. Vaak is die nodig voordat de leverancier in verzuim is (juridisch te laat, zodat de boete gaat lopen); bij een vaste leverdatum kan het verzuim ook zonder ingaan (BW 6:83). En voor vertraging die de leverancier niet te verwijten is, is geen boete verschuldigd (BW 6:92).\n\nDat is juridisch werk: schakel inkoop of juristen in, en doe dit niet zelf per mail.',
            'Wat misgaat: elke partij houdt een eigen issuelog met een andere waarheid. Of een opdrachtgever die bij elk probleem met het contract zwaait, zodat de leverancier alleen nog het minimum doet.\n\nExperts verschillen over hoe snel je het contract erbij haalt. Velen adviseren: eerst samen oplossen, het contract als vangnet. Een scherpe vraag aan de leverancier: “Wat heb jij van ons nodig om deze datum te halen?”',
          ],
          why: [
            'Het recht wil dat de ander eerst een laatste kans krijgt, behalve als de datum vaststond. Een foute brief of termijn kan betekenen dat de leverancier niet in verzuim is en er geen boete volgt. Laat het vakmensen doen.',
            'Wie bij elk probleem het contract noemt, maakt van een partner een tegenpartij, en die doet alleen wat moet. Samen oplossen houdt de goodwill, en het contract blijft als vangnet.',
          ],
          simpler: [
            'Denk aan een huurder die achterloopt met de huur. De verhuurder stuurt eerst een laatste aanmaning met een termijn voordat hij maatregelen neemt. Stond de huurdatum vast en gebeurde er niets, dan is het al te laat.',
            'Denk aan een opdrachtgever die bij elke kleine vraag aan een freelance ontwerper het contract aanhaalt. De ontwerper doet dan precies wat er staat en niets extra’s. Wie vriendelijk vraagt, krijgt die extra zorg er ook bij.',
          ],
          example: {
            kind: 'faded',
            text: 'Je bent junior Lean-consultant bij een voedingsmiddelenfabriek. Een automatiseringsleverancier bouwt een nieuwe verpakkingscel; contractwaarde 250.000 euro, boeteclausule 0,5% per week te laat, maximaal 10%. De cel komt zes weken te laat. De productiemanager wil “meteen de boete eisen” en de directeur van de leverancier bellen. Uit de gezamenlijke issuelog blijkt dat twee van de zes weken komen doordat de fabriek de tekeningen van de vloer te laat aanleverde.',
            ask: 'Hoe hoog zou de boete zijn, en hoe pak je dit aan?',
            reveal: '6 × 0,5% = 3% van 250.000 = 7.500 euro, ruim onder het maximum van 25.000. Maar twee weken komen door de fabriek zelf. Voor vertraging die de leverancier niet te verwijten is, is geen boete verschuldigd, dus het kan eerder 4 × 0,5% = 2% worden, of 5.000 euro.\n\nVolg de escalatiematrix: eerst de projectleiders, met de gezamenlijke issuelog op tafel. Vraag wat de leverancier nodig heeft om niet verder uit te lopen. Leg het contractdeel bij inkoop. Escaleer pas naar de directeuren als de projectleiders er binnen de afgesproken termijn niet uitkomen.',
          },
          ask: ['r2', 'c1'],
        },
      ],
      said: 'Wat je hoort in projecten: “Dat staat in het contract. Laat hun dat maar oplossen.”',
      recall: [
        {
          q: 'Een contract van 400 duizend euro heeft een boete van 0,5% per week te laat, met een maximum van 10%. De cel is 6 weken te laat. Hoeveel is de boete volgens de clausule, vóór je beoordeelt wiens schuld de vertraging is, in duizenden euro’s?',
          number: 12,
          tolerance: 0.1,
          unit: 'duizend euro',
          hint: 'Reken eerst het totale percentage uit over alle weken, check het maximum, en neem dat deel van de contractwaarde.',
          why: '6 × 0,5% = 3%; 3% van 400 = 12 duizend euro, onder het maximum van 40.',
        },
        {
          q: 'De productiemanager wil bij elke vertraging de directeur van de leverancier bellen. Je legt uit waarvoor de escalatiematrix dient. Welke uitleg is het best?',
          options: ['De hoogste managers van beide bedrijven praten direct, zodat sneller besloten wordt', 'Het legt vast welke partij bij een boete de schuld krijgt, per niveau', 'Beide kanten escaleren tegelijk naar elkaars gelijke, na een afgesproken termijn', 'Het bepaalt hoe de boete wordt berekend en wanneer die ingaat'],
          answer: 'Beide kanten escaleren tegelijk naar elkaars gelijke, na een afgesproken termijn',
          why: 'De matrix legt vast wie op welk niveau met wie praat en wanneer het omhoog gaat, zodat beide kanten tegelijk en naar elkaars gelijke escaleren. Een directeur die een projectleider belt zet de verhoudingen scheef.',
        },
        {
          q: 'De cel komt zes weken te laat; uit de gezamenlijke issuelog blijkt dat twee weken komen door tekeningen die de fabriek te laat aanleverde. De productiemanager wil de volle boete. Wat adviseer je?',
          options: ['Inkoop of een jurist de schuld per week laten bepalen: voor de twee weken van de fabriek geldt geen boete', 'De volle boete eisen en bij bezwaar de gezamenlijke issuelog inzetten als bewijs voor de vertraging', 'De boete over vier weken eisen en de ingebrekestelling zelf per mail sturen, zodat de termijn gaat lopen', 'De boete laten vallen, om de relatie met de leverancier voor volgende projecten niet te beschadigen'],
          answer: 'Inkoop of een jurist de schuld per week laten bepalen: voor de twee weken van de fabriek geldt geen boete',
          why: 'Voor vertraging die de leverancier niet te verwijten is, is geen boete verschuldigd; en een ingebrekestelling is juridisch werk waarvoor je inkoop of juristen inschakelt. De log helpt om de weken te scheiden, niet om de volle boete te eisen.',
        },
        {
          q: 'Fabriek en leverancier houden elk een eigen issuelog en in het projectoverleg verschillen de data van dezelfde levering. Wat verandert een gezamenlijke log?',
          options: ['De leverancier lost voortaan ook de issues op die bij de fabriek liggen', 'De fabriek bepaalt voortaan de prioriteit van de issues van de leverancier', 'Het contract verplicht dat de log gedeeld wordt, dus conflicten verdwijnen', 'Beide partijen gaan uit van dezelfde feiten en praten over oplossingen'],
          answer: 'Beide partijen gaan uit van dezelfde feiten en praten over oplossingen',
          why: 'Twee logs geven twee waarheden; één log maakt het gesprek over oplossingen. Een gezamenlijke log verandert niets aan wie een issue oplost of aan het contract.',
        },
      ],
      practice: [
        {
          q: 'Je werkt met een leverancier. Koppel elk hulpmiddel aan wat het doet.',
          kind: 'match',
          pairs: [
            ['Gezamenlijke issuelog', 'Beide partijen werken met dezelfde feiten'],
            ['Escalatiematrix', 'Beide kanten gaan tegelijk omhoog naar elkaars gelijke'],
            ['Boeteclausule', 'Vooraf afgesproken bedrag bij te late levering'],
            ['Ingebrekestelling', 'Formele brief met een laatste termijn'],
          ],
          why: 'De log en matrix houden het gesprek eerlijk en gelijk; boete en ingebrekestelling zijn het juridische vangnet.',
        },
        {
          q: 'De leverancier is te laat. Welke stappen zijn verstandig? Kies alle goede.',
          kind: 'all',
          options: [
            'Meteen de directeur van de leverancier bellen',
            'Eerst de projectleiders laten praten, volgens de escalatiematrix',
            'Het contractdeel door inkoop of een jurist laten beoordelen',
            'Vragen wat de leverancier nodig heeft om de datum te halen',
          ],
          answers: [
            'Eerst de projectleiders laten praten, volgens de escalatiematrix',
            'Het contractdeel door inkoop of een jurist laten beoordelen',
            'Vragen wat de leverancier nodig heeft om de datum te halen',
          ],
          why: 'Begin op het niveau van het werk, houd het contract bij vakmensen en help de ander het probleem op te lossen. Een directeur bellen komt later.',
        },
      ],
      situation: {
        scene: 'Je bent junior Lean-consultant bij een fabriek die een nieuwe aansluiting op het stroomnet nodig heeft. De netbeheerder, de installateur en de fabriek houden elk een eigen planning bij. De installateur zegt dat hij wacht op de netbeheerder, de netbeheerder zegt dat hij wacht op tekeningen van de installateur. De ingebruikname schuift al drie weken.',
        ask: 'Wat stel je voor?',
        model: 'Ik zou alle drie partijen voorstellen om één gezamenlijke issuelog en één planning met de overdrachten tussen de partijen te maken, en die elke week samen door te lopen. Daarnaast een escalatiematrix: wie praat op welk niveau met wie, en na hoeveel werkdagen een issue een niveau omhoog gaat. De eerste issue in die log: wie levert welke tekening aan wie, voor wanneer.',
        rubric: [
          'Stelt één gezamenlijke issuelog en planning voor',
          'Spreekt een escalatiematrix af voor alle partijen',
          'Maakt de wederzijdse wachttijd concreet met een eigenaar en een datum',
        ],
        pushback: {
          lines: [
            '“Wij gaan onze interne planning niet delen met een installateur. Dat is onze zaak.”',
            '“Volgens het contract is de installateur verantwoordelijk. Waarom zouden wij hier tijd in steken?”',
          ],
          model: '“Je hoeft niet je hele planning te delen, alleen de overdrachten: wat jullie van de installateur nodig hebben en wanneer. Het contract regelt wie betaalt als het misgaat, maar de ingebruikname schuift voor iedereen. Eén lijst met overdrachten kost een uur per week en voorkomt dat we nog drie weken naar elkaar wijzen.”',
          rubric: [
            'Erkent de wens om de eigen planning privé te houden',
            'Beperkt het delen tot de overdrachten',
            'Legt uit waarom het contract alleen het probleem niet oplost',
          ],
        },
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit waarom je eerst via de escalatiematrix gaat voordat je het contract erbij haalt.',
      terms: [
        { term: 'Opdrachtnemer', def: 'Contractor: het bedrijf dat het werk levert aan de opdrachtgever.' },
        { term: 'Gezamenlijke issuelog', def: 'Joint issue log: één lijst met open problemen die alle partijen zien en bijwerken.' },
        { term: 'Escalatiematrix', def: 'Escalation matrix: per niveau wie aan beide kanten met elkaar praat, en na hoeveel tijd een issue omhoog gaat.' },
        { term: 'Boeteclausule', def: 'Penalty clause: een vooraf afgesproken bedrag bij te late levering, vaak een percentage per week met een maximum.' },
        { term: 'Ingebrekestelling', def: 'Notice of default: de formele schriftelijke melding waarin je de andere partij een laatste redelijke termijn geeft.' },
      ],
    },
  ],
};
