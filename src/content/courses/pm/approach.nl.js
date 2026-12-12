// pm.approach (Nederlands): aanpak en gereedschap: de route van een project, de methode die past, de tools die je kiest en de systemen van grote klanten.
export default {
  lessons: [
    {
      id: 'pm.approach.route',
      gist: 'Een project loopt over de DMAIC-route: Define, Measure, Analyse, Improve en Control; elke fase laat een faseproduct achter en een besluitmoment bewaakt de overgang.',
      title: 'De hele route in één beeld',
      pre: [
        {
          q: 'Een directeur van een netbeheerder zegt tegen je: “Zorg dat de werkvoorbereiding sneller wordt.” Wat doe je als eerste?',
          options: [
            'Een plan voor de oplossing maken met de taken en data voor het komende jaar',
            'Een nulmeting maken van hoe lang de werkvoorbereiding nu duurt',
            'Het probleem laten afspreken en vragen wie het mandaat geeft',
            'De overdracht voorbereiden aan de beheerder van de werkvoorbereiding',
          ],
          answer: 'Het probleem laten afspreken en vragen wie het mandaat geeft',
          why: 'Define komt eerst: een afgesproken probleem en een mandaat. Een nulmeting weet nog niet wat ze moet meten, en een plan voor de oplossing en een overdracht zijn de faseproducten van latere fasen; zonder afgesproken probleem staan ze op los zand.',
        },
      ],
      parts: [
        {
          id: 'phases',
          title: 'Vijf vragen in vaste volgorde',
          teach: [
            'Een directeur van een netbeheerder zegt: “Zorg dat de werkvoorbereiding sneller wordt.” Je kunt niet meteen aan de slag, want je weet nog niet wat er traag is.\n\nDaarom loopt een project over een route van vijf vragen, in vaste volgorde: de DMAIC-route. Define (definiëren): wat is het probleem? Measure (meten): hoe loopt het nu, in getallen? Analyse (analyseren): waar zit het verlies, en waarom? Improve (verbeteren): welke oplossing werkt? Control (borgen): blijft het zo?',
          ],
          why: [
            'Wie meteen oplost, lost vaak het verkeerde op. Elke vraag hangt van de vorige af: je kunt niet meten wat je niet hebt afgesproken en niet verbeteren wat je niet hebt begrepen.',
          ],
          simpler: [
            'Denk aan een arts die je niet meteen een medicijn geeft. Eerst vraagt hij wat er is, dan meet hij, dan zoekt hij de oorzaak, dan behandelt hij en daarna controleert hij of het helpt. De vijf fasen van de route lopen precies zo.',
          ],
          ask: ['r4'],
        },
        {
          id: 'products',
          title: 'Wat elke fase achterlaat',
          teach: [
            'Elke fase laat één ding achter dat de volgende nodig heeft: een faseproduct (phase product). Zonder dat product weet de volgende fase niet waarop ze bouwt.\n\nDefine levert een projectopdracht: één pagina met het afgesproken probleem. Measure levert een nulmeting (baseline): hoe lang het nu duurt, in getallen waar iedereen mee akkoord is. Analyse levert geverifieerde oorzaken, door cijfers gecontroleerd. Improve levert een geteste oplossing met een invoerplan. Control levert een borgplan, een overdracht en het bewezen resultaat.',
          ],
          why: [
            'Fasen bouwen op elkaar. Laat een fase haar product niet achter, dan moet de volgende raden wat de vorige heeft besloten, en raadt ze anders dan de rest.',
          ],
          simpler: [
            'Denk aan een estafette. Elke loper geeft een stokje door, en de volgende kan pas starten als hij het vasthoudt. Een faseproduct is dat stokje: wat de ene fase achterlaat, heeft de volgende nodig om te kunnen lopen.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'start',
          title: 'Eerst het probleem, dan het plan',
          teach: [
            'De volgorde doet ertoe. Een netbeheerder liet software bouwen om vergunningen sneller te verwerken, maar de wachttijd zat in vergunningen die te laat binnenkwamen. Het plan was goed, het probleem was verkeerd gekozen. Plan daarom twee keer: kort in Define, voor wat je in Measure oplevert, en volledig in Improve, als je de oplossing kent.',
            'Een project begint met een mandaat (mandate): de opdracht en de bevoegdheid om te starten. Dat komt van de sponsor: de manager die het budget heeft en de grote besluiten neemt. Zonder sponsor kun je alleen raden wat mag.',
          ],
          why: [
            'Een plan werkt een probleem uit. Is het probleem verkeerd gekozen, dan wordt elke volgende stap een nette uitwerking van het verkeerde, en merk je dat pas als het geld al is besteed.',
            'Een project kost geld en tijd van anderen. Alleen iemand met budget kan dat vrijgeven, dus zonder die persoon geldt geen enkel besluit van jou.',
          ],
          simpler: [
            'Denk aan een aannemer die een mooi bouwplan tekent voor een huis, terwijl jij eigenlijk een schuur wilde. Het plan kan perfect zijn en toch nutteloos. Eerst afspreken wat er gebouwd moet worden, dan pas tekenen.',
            'Denk aan een klus in huis. Je mag niet beginnen aan de keuken als niemand zegt dat het mag en wie betaalt. De sponsor is die persoon: hij geeft de opdracht en het geld, en met dat startsein mag je beginnen.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'gates',
          title: 'Wie beslist bij de overgang',
          teach: [
            'Aan het eind van elke fase besluit iemand of het project doorgaat. Dat is de governance-laag (governance layer): wie besluit wanneer. Zo’n besluitmoment heet in Lean Six Sigma een fasepoort (tollgate review), bij stage-gate, een methode met vaste poorten, een gate en bij PRINCE2, een veelgebruikte projectmethode, een fasegrens (stage boundary). In deze app is dat de stuurgroep: de managers die het project sturen.\n\nPRINCE2 deelt een project in beheersfasen. Die volgen de DMAIC-fasen of groeperen ze, vaak Measure en Analyse samen.',
          ],
          why: [
            'Elke fase kost tijd en geld, en wat ze oplevert bepaalt of verder gaan nog loont. Een vast besluitmoment dwingt iemand met mandaat om te kijken, in plaats van het project op de automatische piloot te laten doorlopen.',
          ],
          simpler: [
            'Denk aan een bergtocht met een hut halverwege. Bij de hut kijk je naar het weer en je benen en besluit je samen of je doorloopt of afdaalt. De stuurgroep is dat moment bij elke fase: kijken, en dan bewust doorgaan of stoppen.',
          ],
          ask: ['r5'],
        },
        {
          id: 'example',
          title: 'De route in een voorbeeld',
          teach: [
            'Niet elk project verbetert een bestaand proces. Een opleverproject, zoals een lijnverhuizing of een ERP-uitrol (een nieuw bedrijfssysteem invoeren), loopt over dezelfde fasen met een lichte Measure en Analyse. Measure legt vast wat je niet mag verliezen. Analyse zoekt risico’s en afhankelijkheden in plaats van oorzaken.\n\nGeen lopend proces om te meten, of iets nieuws ontwerpen? Dan past DMADV (de variant van DMAIC om iets nieuws te ontwerpen) of stage-gate beter.',
          ],
          why: [
            'Een verhuizing of uitrol verbetert niets wat al draait, dus er valt geen oorzaak te zoeken. De vijf vragen blijven, maar het antwoord verschuift: wat mag niet misgaan, en wat hangt waaraan?',
          ],
          simpler: [
            'Denk aan een verhuizing naar een ander huis. Er is geen fout in het oude huis om op te sporen; je maakt een lijst van wat mee moet en wat breekbaar is. Zo werkt een opleverproject: je zoekt risico’s en afhankelijkheden, geen oorzaken.',
          ],
          example: {
            kind: 'worked',
            text: 'Een netbeheerder wil “snellere werkvoorbereiding voor laagspanningsaansluitingen”. Je loopt de route langs.\n\nDefine: de werkvoorbereiding duurt nu gemiddeld 15 werkdagen en moet naar 10. Faseproduct: een projectopdracht, getekend door het hoofd planning (de sponsor).\nMeasure: veertig aansluitingen over vier weken geven 15 werkdagen als nulmeting.\nAnalyse: de wachttijd zit vooral bij vergunningen die te laat binnenkomen.\nImprove: een pilot in week 8, klaar in week 20, op een plan met basisplanning.\nControl: de nieuwe checklist staat in het vaste werk van vier planners; de teamleider neemt het over. Na acht weken meten is het gemiddeld 11 werkdagen. De stuurgroep neemt het sluitingsbesluit.',
          },
          ask: ['r2'],
        },
      ],
      said: 'Wat je hoort in projecten: “We zijn al drie weken bezig, maar wie wil dit eigenlijk precies?”',
      recall: [
        {
          q: 'Welk faseproduct hoort bij Define?',
          options: [
            'Een nulmeting waar iedereen mee akkoord is',
            'Een borgplan met het bewezen resultaat',
            'Een afgesproken probleem met een projectopdracht',
            'Een geteste oplossing, ingevoerd volgens een plan',
          ],
          answer: 'Een afgesproken probleem met een projectopdracht',
          why: 'Define levert op wat het project is: een afgesproken probleem en een projectopdracht. De andere drie zijn de producten van Measure, Control en Improve; elk bouwt op Define voort.',
        },
        {
          q: 'Waarom maak je geen planning vóór het probleem is afgesproken?',
          options: [
            'Een planning kost in het begin te veel tijd en de data ontbreken nog',
            'Je plant dan mogelijk het verkeerde en merkt dat pas laat',
            'De sponsor kan na een planning de scope niet meer wijzigen',
            'Een planning wordt pas goedgekeurd als de eerste fase klaar is',
          ],
          answer: 'Je plant dan mogelijk het verkeerde en merkt dat pas laat',
          why: 'Een plan is zo goed als het probleem waarop het gebouwd is: de netbeheerder maakte een planning voor software terwijl het probleem in vergunningen zat. Dat de data ontbreken of de scope vastligt, speelt hier geen rol.',
        },
        {
          q: 'De werkvoorbereiding duurde 15 werkdagen en moest naar 10. Na afsluiting is het gemiddeld 11 werkdagen. Hoeveel procent van de gewenste winst van 5 werkdagen is gehaald?',
          number: 80,
          tolerance: 1,
          unit: '%',
          why: 'Gewonnen: 15 − 11 = 4 werkdagen. Gewenst: 15 − 10 = 5. 4 / 5 = 80%.',
          hint: 'Reken eerst uit hoeveel werkdagen sneller het is geworden en deel dat door de gewenste winst.',
        },
        {
          q: 'Wat is een mandaat?',
          options: [
            'Het plan met de basisplanning waartegen je later meet',
            'De manager die het budget heeft en de grote besluiten neemt',
            'De opdracht en bevoegdheid om te mogen starten',
            'Het afgesproken probleem met het doel in getallen',
          ],
          answer: 'De opdracht en bevoegdheid om te mogen starten',
          why: 'Een mandaat is de opdracht plus de bevoegdheid om te starten. De manager die het geeft is de sponsor; het plan en het afgesproken probleem zijn andere dingen.',
        },
        {
          kind: 'order',
          q: 'De directeur van de netbeheerder zegt: “Maak de werkvoorbereiding sneller.” Zet de vijf vragen van de route in de volgorde waarin je ze beantwoordt.',
          items: [
            'Wat is het probleem, en is het de moeite waard?',
            'Hoe loopt het nu, in getallen?',
            'Waar zit het verlies, en waarom?',
            'Welke oplossing werkt, en hoe voer je die in?',
            'Blijft het zo, en heeft het gewerkt?',
          ],
          why: 'Elke vraag bouwt op het antwoord van de vorige: eerst afspreken wat het probleem is, dan meten, dan de oorzaak, dan de oplossing en tot slot borgen.',
        },
        {
          q: 'Een project loopt door naar een volgende fase. Wie besluit op het moment tussen twee fasen of het project doorgaat?',
          options: [
            'De projectleider, omdat hij de voortgang het best kent',
            'De stuurgroep, op een vast besluitmoment',
            'Het team, door te stemmen als de fase klaar lijkt',
            'De klant, zodra hij de fase heeft beoordeeld',
          ],
          answer: 'De stuurgroep, op een vast besluitmoment',
          why: 'Het besluit hoort bij de governance-laag: de stuurgroep neemt het aan het eind van elke fase. De projectleider kent de voortgang, maar bewaakt niet zijn eigen overgang.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'Koppel elke fase aan het faseproduct dat ze moet achterlaten.',
          pairs: [
            ['Define', 'Een projectopdracht met een afgesproken probleem'],
            ['Measure', 'Een nulmeting waar iedereen mee akkoord is'],
            ['Analyse', 'Geverifieerde oorzaken'],
            ['Control', 'Een borgplan, een overdracht en het bewezen resultaat'],
          ],
          why: 'Elke fase laat het ding achter dat de volgende nodig heeft: de opdracht, de nulmeting, de bevestigde oorzaken en aan het eind de borging.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. Het hoofd van een afdeling zegt: “Ik weet precies wat er moet gebeuren. Maak maar een planning, praten kost alleen tijd.” Er staat nog niets op papier over het probleem en niemand anders heeft meegedacht.',
        ask: 'Wat zeg je?',
        model: '“Ik begrijp dat u vaart wilt. Ik maak graag een planning, en die wordt beter als we eerst één pagina hebben met het probleem, het doel en wie het goedkeurt. Dat kost een uur. Daarna plan ik op wat we samen hebben vastgelegd, en niemand hoeft later te zeggen dat het iets anders was.”',
        rubric: [
          'Erkent de wens om snel te starten',
          'Vraagt om een korte vastlegging van probleem en doel',
          'Maakt de kosten klein en het voordeel concreet',
        ],
        pushback: {
          lines: [
            '“Een pagina schrijven? Ik heb al weken genoeg gepraat, het is duidelijk.”',
            '“Straks komt er weer een formulier bij en dan zijn we een maand verder.”',
          ],
          model: '“Als het zo duidelijk is, kost de pagina u tien minuten om te lezen en te tekenen. Het gaat niet om een formulier, maar om zeker weten dat ik de goede dingen plan. Ik schrijf het vandaag, u past aan wat niet klopt, en morgen start ik.”',
          rubric: [
            'Neemt de irritatie serieus',
            'Maakt de inspanning van de ander klein',
            'Biedt een concrete, snelle volgende stap',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit welke fasen de DMAIC-route heeft, wat elke fase moet opleveren en wie bij de overgang besluit.',
      terms: [
        {
          term: 'Route',
          def: 'De volgorde van fasen die een project doorloopt, van Define tot Control.',
        },
        {
          term: 'Fase',
          def: 'Een deel van de route met een eigen vraag en een eigen resultaat.',
        },
        {
          term: 'Faseproduct',
          def: 'Het ene resultaat dat een fase moet achterlaten voordat de volgende begint.',
        },
        {
          term: 'Mandaat',
          def: 'De opdracht en de bevoegdheid om het project te starten, gegeven door de sponsor.',
        },
        {
          term: 'Sponsor',
          def: 'De senior manager die eigenaar is van doel en budget van het project en de grote besluiten neemt.',
        },
        {
          term: 'Governance-laag',
          def: 'De besluitmomenten aan het eind van elke fase: wie beslist of het project doorgaat.',
        },
      ],
    },
    {
      id: 'pm.approach.takeover',
      gist: 'Neem een lopend project over met vijf vragen, de documenten in vaste volgorde en een statuscheck in getallen, en vul het ontbrekende faseproduct aan.',
      title: 'Een lopend project overnemen',
      pre: [
        {
          q: 'Je neemt op dinsdag een lopend project over van een collega die is vertrokken. De sponsor zegt: “Alles loopt prima.” Wat is de beste eerste stap?',
          options: [
            'Het plan herschrijven zodat het van jou is en jij het goed begrijpt',
            'Een nieuwe kick-off houden waarin het team opnieuw toezegt aan het plan',
            'Het team vragen om een nieuw statusrapport met de acties op een rij',
            'De opdracht, het plan en de laatste statusrapporten lezen en met het team praten',
          ],
          answer: 'De opdracht, het plan en de laatste statusrapporten lezen en met het team praten',
          why: 'Eerst zien wat er werkelijk ligt: lezen en praten, twee dagen over begrijpen en niet over veranderen. Herschrijven of opnieuw beginnen gooit goede afspraken weg voordat je ze kent.',
        },
      ],
      parts: [
        {
          id: 'start',
          title: 'Eerst twee dagen begrijpen',
          teach: [
            'Stel: je neemt op dinsdag een project over van een collega die is vertrokken. De sponsor zegt: “Alles loopt prima.” Je begint niet met een lege pagina maar met de beloftes van een ander, en je weet nog niet welke kloppen. Zo’n projectovername (project take-over) is vaak het begin van een adviesopdracht.\n\nDe eerste twee dagen gaan daarom over begrijpen, niet over veranderen. Wie meteen alles omgooit, ontdekt later dat een deel van de oude afspraken wel degelijk goed was.',
          ],
          why: [
            'Je kent de achtergrond van elke afspraak nog niet. Een afspraak die er onhandig uitziet, kan een reden hebben die alleen je voorganger kende, en die reden raak je kwijt als je hem omgooit.',
          ],
          simpler: [
            'Denk aan een nieuwe bewoner in een huis met een vreemde schakelaar op de gang. Je zet niet meteen alle leidingen om, want je weet nog niet waarom het zo is gedaan. Eerst kijken en vragen, dan pas veranderen.',
          ],
          ask: ['r4'],
        },
        {
          id: 'questions',
          title: 'Vijf vragen en het vastgesteld plan',
          teach: [
            'Stel vijf vragen. Wie beslist, en heeft diegene dat ook gezegd? Wat is aan wie beloofd? Wat is het plan waarmee iedereen akkoord is? Wat is laat, en waarom? Wat denkt het team dat er echt mis is?\n\nDe laatste vraag stel je onder vier ogen. Mensen zeggen in een groep zelden wat ze denken.',
            'Een voorbeeld bij de derde vraag: het team werkt met een eigen planning in Excel, nieuwer dan die in het projectdossier. Welke telt? Die waarmee sponsor en klant akkoord zijn gegaan: het vastgesteld plan (plan of record). Daartegen meet je de voortgang. De nieuwe planning wordt pas het plan als zij haar goedkeuren.',
          ],
          why: [
            'Elk antwoord legt een ander risico bloot: een besluit, een belofte, een maatstaf, een achterstand, een stille zorg. Samen laten de vijf zien waar het project op vastloopt, voordat je iets aanraakt.',
            'Meten heeft een vast punt nodig. Pakt ieder zijn eigen planning als maatstaf, dan is elke afwijking te betwisten en wordt elk gesprek een ruzie over versies.',
          ],
          simpler: [
            'Denk aan een nieuwe huisarts die je dossier overneemt. Hij vraagt wie je behandelt, wat is afgesproken, wat achterloopt en wat jijzelf denkt dat er is. Dat laatste vraagt hij in de spreekkamer, niet in de wachtkamer.',
            'Denk aan een treindienstregeling. De spoorwegen hebben die vastgesteld, en daarmee meet je of een trein te laat is. Een machinist kan zeggen dat het straks sneller kan, maar de maatstaf blijft de dienstregeling. Het vastgesteld plan is die dienstregeling voor je project.',
          ],
          ask: ['r1'],
        },
        {
          id: 'documents',
          title: 'Documenten in vaste volgorde',
          teach: [
            'Lees de documenten in vaste volgorde: de projectopdracht, het plan, de laatste drie statusrapporten (de periodieke meldingen van de projectleider), de besluitenlijst en de risicolijst. De opdracht laat zien wat bedoeld was, de rapporten wat er gebeurde.\n\nHet verschil tussen die twee is je werk. Staat in elk rapport “groen” terwijl de acties zich opstapelen, dan meet het rapport iets anders dan de werkelijkheid.',
          ],
          why: [
            'Een rapport vertelt wat de schrijver wil dat je weet. Alleen naast de opdracht gelegd zie je wat erin ontbreekt, zoals acties die zich opstapelen terwijl de kleur groen blijft.',
          ],
          simpler: [
            'Denk aan een boodschappenlijst en de kassabon. De lijst laat zien wat je wilde kopen, de bon wat je echt kocht. Het verschil tussen die twee vertelt het verhaal. Zo leg je de opdracht naast de statusrapporten.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'check',
          title: 'Een statuscheck in getallen',
          teach: [
            'Doe daarna een statuscheck (status check): een eerste meting in getallen van waar het project echt staat. Stel dat een project 14 open acties heeft en 9 daarvan zijn ouder dan vier weken. Dat is 64%, en dat is harder dan “het loopt wel”.\n\nOude open acties zijn vaak een teken dat niemand ze oppakt. Tel ook de taken zonder eigenaar. De statuscheck is geen oordeel over je voorganger maar een startpunt dat je later kunt vergelijken.',
          ],
          why: [
            'Een getal laat zich niet wegpraten en kan later opnieuw worden gemeten. Zo zie je niet alleen waar het project nu staat, maar ook of jouw ingrepen verschil maken.',
          ],
          simpler: [
            'Denk aan een weegschaal bij een dieet. Je vraagt je niet af of je je lichter voelt, je weegt je op de eerste dag. Met dat getal zie je later of het werkt. De statuscheck is die eerste weging van het project.',
          ],
          ask: ['r2'],
        },
        {
          id: 'missing',
          title: 'Het ontbrekende faseproduct',
          teach: [
            'Loop dan de DMAIC-route langs en zoek het ontbrekend faseproduct (missing phase product). Is er een projectopdracht met een afgesproken probleem, een nulmeting waar iedereen mee akkoord is, een plan met basisplanning (de goedgekeurde planning waartegen je later meet), een werkend ritme? Vul aan wat ontbreekt, in de volgorde van de route: niet alles tegelijk en niet door opnieuw te beginnen.\n\nOntbreekt de opdracht, begin daar: zonder die staat de rest los.',
          ],
          why: [
            'Een ontbrekend faseproduct is een gat onder alles wat erna komt. Wie de gaten in routevolgorde dicht, bouwt voort op wat al staat in plaats van het weg te halen.',
          ],
          simpler: [
            'Denk aan een huis waarvan de fundering nooit af is gemaakt. Je bouwt geen nieuwe verdieping voordat die klaar is, en je breekt het huis ook niet af. Je zoekt wat ontbreekt en vult dat aan, onderaan beginnend.',
          ],
          example: {
            kind: 'worked',
            text: 'Bij een maakbedrijf neem je een project over dat de verhuizing van een productielijn voorbereidt.\n\nDag 1: gesprek met de sponsor. Hij beslist en bevestigt het budget. Dag 2: je leest opdracht, plan en drie statusrapporten; alle drie zeggen “groen”. Dag 3: vier gesprekken van 20 minuten met teamleden. Twee zeggen onafhankelijk dat de leverancier van de machine nog geen datum heeft bevestigd. Dag 4: statuscheck: 14 open acties, 9 ouder dan vier weken (64%). Het plan heeft geen basisplanning en de huidige doorvoer van de lijn is nergens vastgelegd: twee faseproducten ontbreken. Dag 5: je geeft de sponsor drie bevindingen en één voorstel terug: eerst de leveranciersdatum, dan een nulmeting van de lijn en een basisplanning.',
          },
          ask: ['r3'],
        },
      ],
      said: 'Wat je hoort in projecten: “De vorige projectleider had het allemaal onder controle. Hij zei dat alles op schema lag.”',
      recall: [
        {
          kind: 'best',
          q: 'Je wilt weten wat er in een lopend project werkelijk is gebeurd. Welk stuk laat dat het beste zien?',
          options: [
            'Het plan zoals sponsor en klant het hebben goedgekeurd',
            'De besluitenlijst van de stuurgroep sinds de start',
            'De laatste drie statusrapporten, naast de opdracht gelegd',
            'De risicolijst zoals de vorige projectleider die bijhield',
          ],
          answer: 'De laatste drie statusrapporten, naast de opdracht gelegd',
          close: 'De besluitenlijst van de stuurgroep sinds de start',
          why: 'De opdracht laat zien wat bedoeld was, de statusrapporten wat er gebeurde; het verschil is je werk. De besluitenlijst is verdedigbaar en wint als je wilt weten wie wat heeft besloten, maar zij toont de voortgang niet.',
        },
        {
          q: 'Het team werkt met een eigen planning in Excel die nieuwer is dan de planning in het projectdossier. Waartegen meet je de voortgang?',
          options: [
            'Tegen het plan waarmee sponsor en klant formeel akkoord zijn gegaan',
            'Tegen de planning die het team nu het realistischst vindt',
            'Tegen de versie van het plan die het laatst is opgeslagen',
            'Tegen het plan dat de vorige projectleider het laatst heeft toegelicht',
          ],
          answer: 'Tegen het plan waarmee sponsor en klant formeel akkoord zijn gegaan',
          why: 'Je meet tegen het vastgesteld plan (plan of record): daarover zijn de partijen het eens. Een nieuwere of realistischer planning is pas het plan van het project als sponsor en klant haar hebben goedgekeurd.',
        },
        {
          q: 'Een project heeft 14 open acties, waarvan 9 ouder zijn dan vier weken. Hoeveel procent van de open acties is ouder dan vier weken? Rond af op een geheel getal.',
          number: 64,
          tolerance: 1,
          unit: '%',
          why: '9 / 14 = 0,643, dus ongeveer 64%.',
          hint: 'Deel het aantal oude acties door het totaal aantal open acties.',
        },
        {
          q: 'Je ziet dat er een planning is, maar geen opgeschreven projectopdracht. Wat doe je?',
          options: [
            'Doorwerken met de planning; een opdracht is hooguit een formaliteit',
            'Eerst de opdracht door de sponsor laten vaststellen',
            'Een kick-off houden waarin het team de opdracht mondeling bevestigt',
            'Het team zelf een opdracht laten schrijven en die als vastgesteld beschouwen',
          ],
          answer: 'Eerst de opdracht door de sponsor laten vaststellen',
          why: 'Zonder opdracht weet niemand waartegen het plan klopt, en de sponsor moet erachter staan. Een mondelinge bevestiging of een door het team geschreven opdracht heeft zijn handtekening niet.',
        },
        {
          kind: 'all',
          q: 'Je neemt op dinsdag een lopend project over. Welke dingen horen bij de eerste twee dagen? Kies alle juiste antwoorden.',
          options: [
            'Een nieuw plan schrijven dat van jou is',
            'Lezen wat er ligt en met het team praten',
            'Een kick-off houden waarin het team opnieuw toezegt',
            'Eerst begrijpen wat je voorganger heeft beloofd',
            'Goede afspraken laten staan tot je ze kent',
          ],
          answers: [
            'Lezen wat er ligt en met het team praten',
            'Eerst begrijpen wat je voorganger heeft beloofd',
            'Goede afspraken laten staan tot je ze kent',
          ],
          why: 'De eerste dagen zijn voor begrijpen: lezen, praten en de afspraken van je voorganger leren kennen. Een nieuw plan of een nieuwe kick-off gooit af wat misschien goed was.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'Je gaat de stukken van een lopend project lezen. Zet ze in de volgorde waarin je ze leest.',
          items: ['De projectopdracht', 'Het plan', 'De laatste drie statusrapporten', 'De besluitenlijst', 'De risicolijst'],
          why: 'Eerst wat bedoeld was (opdracht, plan), dan wat er gebeurde (rapporten, besluiten), en de risicolijst laat zien wat er nog kan misgaan.',
        },
      ],
      situation: {
        scene: 'Je zit bij een maakbedrijf. De vorige projectleider is vertrokken en de directeur zegt: “Pak het morgen op, we hebben geen tijd te verliezen.” Jij wilt eerst twee dagen om te lezen en te praten.',
        ask: 'Hoe vraag je die twee dagen?',
        model: '“Ik begin morgen en doe de eerste twee dagen vijf dingen: u spreken, de stukken lezen, het team horen, de status meten en terugkoppelen. Daarna weet ik waar we echt staan en waar ik de meeste vaart kan maken. Vrijdag krijgt u drie bevindingen en één voorstel.”',
        rubric: [
          'Zegt toe morgen te starten',
          'Maakt van de twee dagen een concreet programma',
          'Noemt een duidelijk terugkoppelmoment',
        ],
        pushback: {
          lines: [
            '“Het team heeft al last van onrust. Als je gaat vragen stellen, wordt het alleen erger.”',
            '“Het plan ligt er, je hoeft het alleen uit te voeren.”',
          ],
          model: '“Juist daarom wil ik luisteren: wat mensen niet weten, maakt ze onrustig. Ik houd de gesprekken kort en zeg dat ik het plan niet omgooi maar begrijp. Als het plan klopt, merkt u dat vrijdag en voer ik het uit. Als er een gat zit, weten we dat nu en niet over drie maanden.”',
          rubric: [
            'Erkent de onrust in het team',
            'Maakt duidelijk dat het om begrijpen gaat, niet om omgooien',
            'Koppelt de gesprekken aan een voordeel voor de directeur',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je de eerste twee dagen van een projectovername besteedt.',
      terms: [
        {
          term: 'Projectovername',
          def: 'Een lopend project overnemen van iemand die is vertrokken of het niet meer kan dragen.',
        },
        {
          term: 'Vastgesteld plan',
          def: 'Het plan waarmee sponsor en klant formeel akkoord zijn gegaan en waartegen je meet.',
        },
        {
          term: 'Statuscheck',
          def: 'Een eerste meting in getallen van waar het project echt staat, als startpunt.',
        },
        {
          term: 'Ontbrekend faseproduct',
          def: 'Een resultaat dat een eerdere fase had moeten opleveren maar niet heeft opgeleverd.',
        },
      ],
    },
    {
      id: 'pm.approach.tailor',
      gist: 'Geef een project route naar duur, geld, partijen en gevolgen: Measure en Analyse samengevoegd of licht, nooit weggelaten, en de minimale governance altijd.',
      title: 'Hoeveel route: op maat maken',
      pre: [
        {
          q: 'Een fabriek wil de etiketprinter van lijn 2 in twee weken anders inrichten: drie mensen, geen externe partijen, laag risico. Wat past bij de route?',
          options: [
            'De vijf fasen met losse documenten, een stuurgroep en een goedkeuring per fase',
            'Define, Measure en Analyse samen op één pagina, met een beslisser en een doel',
            'Een takenlijst volstaat; beslisser en doel zijn bij zo klein werk niet nodig',
            'Het plan op één pagina, met Measure, Analyse en Control overgeslagen',
          ],
          answer: 'Define, Measure en Analyse samen op één pagina, met een beslisser en een doel',
          why: 'Klein werk krijgt een korte route: Define, Measure en Analyse op één pagina, maar de minimale governance blijft: een beslisser, een opgeschreven doel, een ritme en een afsluiting. De volle route is te veel, een takenlijst of een plan zonder meten en afsluiten te weinig.',
        },
      ],
      parts: [
        {
          id: 'size',
          title: 'Hoeveel route past hierbij',
          teach: [
            'Twee projecten bij één klant, een maakbedrijf. Het eerste is een klus van twee weken: de etiketprinter van lijn 2 anders inrichten, met drie mensen en weinig risico. Het tweede is een zesmaands programma: een productielijn verhuizen, met drie leveranciers. Dezelfde route met twaalf documenten zou het eerste verstikken en het tweede te weinig sturing geven.\n\nOp maat maken (tailoring) is bepalen hoeveel van de route een project nodig heeft.',
            'Het principe is proportionaliteit (proportionality): de route groeit mee met omvang en risico. Kijk naar vier dingen: duur, geld, het aantal betrokken partijen en wat er gebeurt als het misgaat.\n\nEen zesmaands programma krijgt elk faseproduct en een besluitmoment tussen de fasen, een klus van twee weken één pagina. Te veel route maakt mensen cynisch, te weinig laat besluiten onzichtbaar worden.',
          ],
          why: [
            'Elk document kost tijd van mensen die liever het werk doen. Die tijd loont pas als de fout die het document voorkomt, groter is dan wat het kost, en dat hangt af van omvang en risico.',
            'Een route is bedoeld om dure fouten te voorkomen. Hoe meer geld, partijen en gevolgen, hoe duurder een fout wordt en hoe meer controle zich terugbetaalt.',
          ],
          simpler: [
            'Denk aan een verhuizing. Voor een studentenkamer regel je een bus en twee vrienden, voor een heel huis huur je een verhuisbedrijf met een draaiboek. Dezelfde klus vraagt een andere hoeveelheid organisatie, afhankelijk van hoe groot en riskant hij is.',
            'Denk aan een recept. Wie voor een boterham een kookboek met twaalf stappen volgt, wordt moe en stopt ermee. Wie voor een groot diner niets opschrijft, vergeet dingen. Een project zoekt de balans daartussen.',
          ],
          ask: ['r3'],
        },
        {
          id: 'merge',
          title: 'Fasen samenvoegen, niet weglaten',
          teach: [
            'Hoeveel Measure en Analyse een project krijgt, is de grootste keuze. Bij een klus van twee weken doe je Define, Measure en Analyse op één pagina (fasen samenvoegen, merging phases): het probleem, de huidige duur in een paar getallen en de eerste oorzaak. Laat je ze weg, dan kies je een oplossing voor een probleem dat je niet gemeten hebt.',
            'Bij een opleverproject houd je Measure en Analyse licht, maar apart. Een goede toets of je route genoeg is: kun je in drie zinnen zeggen wat het probleem was, wie besloot en wat het opleverde?',
          ],
          why: [
            'Samenvoegen verkort het papier, niet de vragen. Het probleem, de huidige stand en de eerste oorzaak moeten er zijn, anders weet je niet of je oplossing iets oplost.',
            'Een route die klopt, laat zich in een paar zinnen navertellen. Lukt dat niet, dan is een stap overgeslagen of onzichtbaar geworden.',
          ],
          simpler: [
            'Denk aan een kort recept op één kaartje in plaats van een heel kookboek. Het bevat nog steeds wat je nodig hebt, wat je doet en hoe je weet dat het klaar is. Alleen de uitleg eromheen valt weg, niet de stappen.',
            'Denk aan het navertellen van een film aan een vriend. Kun je in drie zinnen vertellen waar hij over ging, wie wat deed en hoe het afliep, dan heb je hem begrepen. Lukt dat niet, dan heb je iets gemist.',
          ],
          ask: ['r1'],
        },
        {
          id: 'minimum',
          title: 'De vier dingen die blijven',
          teach: [
            'Sommige dingen laat je nooit vallen, hoe klein het project ook is. Dat is de minimale governance (minimum governance): een benoemde beslisser, een opgeschreven doel, een vast ritme van overleg en een afsluiting. Samen kosten ze een paar uur. Alles daarboven is een keuze die je per project onderbouwt, niet een vinkje. Een klant kan ook een PMO (project management office) hebben, de afdeling die projecten ondersteunt en controleert. Die kan om meer vragen, en dan weeg je het extra af tegen de omvang van het project.',
          ],
          why: [
            'Zonder beslisser kan niemand iets vastleggen, zonder doel weet je niet wat klaar is, zonder ritme verdwijnt het project uit beeld en zonder afsluiting weet niemand dat het af is. Elk vult een gat dat anders vanzelf ontstaat.',
          ],
          simpler: [
            'Denk aan een voetbalwedstrijd, ook op het schoolplein. Er is een scheidsrechter die beslist, een doel om op te scoren, een vast ritme van helften en een eindsignaal. Zonder die vier is het geen wedstrijd meer maar rondrennen.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'nosponsor',
          title: 'Als de basis ontbreekt',
          teach: [
            'Soms mist de basis. Stel dat je een verbeterproject van tien weken moet leiden en niemand kan zeggen wie de opdracht gaf of het budget beheert. Dan zoek je eerst een sponsor, of je stopt: zonder beslisser kun je alleen raden. Is het mandaat onduidelijk, schrijf dan op wat je denkt dat het is en laat het bevestigen. Begon het project al “vorige maand” zonder opdracht, leg de opdracht dan achteraf vast.',
          ],
          why: [
            'Een plan zonder beslisser is een voorstel zonder ontvanger. Wat je zonder opgeschreven, bevestigd mandaat maakt, kan later door iedereen worden ontkend, ook door degene die “ja” zei.',
          ],
          simpler: [
            'Denk aan een bestelling voor een feest zonder dat iemand zegt wie betaalt. Je kunt nog zo goed plannen, bij de kassa blijkt dat niemand tekent. Eerst iemand vinden die tekent, daarna pas bestellen.',
          ],
          ask: ['r2'],
        },
        {
          id: 'example',
          title: 'Drie projecten, drie routes',
          example: {
            kind: 'faded',
            text: 'Drie projecten bij één klant, een maakbedrijf.\n\nA. Twee weken: de etiketprinter van lijn 2 anders inrichten. Drie mensen, geen externe partijen, laag risico.\nB. Zes maanden: een productielijn verhuizen. Twintig mensen, drie leveranciers, staal met een levertijd van 14 weken, een stilstand van maximaal een weekend.\nC. Tien weken: de planning van onderhoud verbeteren. Er is een enthousiaste teamleider, maar niemand heeft opgeschreven wie het project eigenlijk wil.',
            ask: 'Hoeveel Measure en Analyse krijgt elk project, welke faseproducten houd je, en wat laat je nooit vallen?',
            reveal: 'A: Define, Measure en Analyse op één pagina (probleem, huidige duur, eerste oorzaak), Control in één gesprek; minimale governance is genoeg. B: de volle route met elk faseproduct, Measure en Analyse licht maar apart omdat de huidige doorvoer niet verloren mag gaan, en een besluitmoment vóór de bestelling van het staal en vóór de stilstand, want die twee zijn niet terug te draaien. C: eerst een sponsor en een opgeschreven doel, voordat je iets plant; het is een middelgroot project dat zonder beslisser vastloopt. In alle drie blijft de minimale governance staan: beslisser, doel, ritme, afsluiting.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat je hoort in projecten: “Dit is maar een klein dingetje, daar hoeven we geen opdracht voor.”',
      recall: [
        {
          q: 'Een sponsor wil bij een project van drie weken de governance schrappen om tijd te winnen. Welke set laat je ondanks de haast staan?',
          options: [
            'Een stuurgroep met een vast ritme, een risicoregister en een eindrapport',
            'Een beslisser, een planning per fase, een statusrapport en een eindrapport',
            'Een beslisser, een opgeschreven doel, een vast ritme en een afsluiting',
            'Een sponsor, een uitgewerkte basisplanning, een PMO-akkoord en een evaluatie',
          ],
          answer: 'Een beslisser, een opgeschreven doel, een vast ritme en een afsluiting',
          why: 'De minimale governance is vier dingen die samen een paar uur kosten. De andere sets zijn zwaarder (stuurgroep, risicoregister, PMO-akkoord) of lijken erop maar missen het ritme of het doel; alles daarboven onderbouw je per project.',
        },
        {
          q: 'Bij een project van drie weken voeg je Define, Measure en Analyse samen op één pagina. De sponsor vraagt wat daarmee verdwijnt. Wat is het juiste antwoord?',
          options: [
            'De nulmeting, want in drie weken is er te weinig tijd om iets te meten',
            'De goedkeuring van de sponsor, want één pagina is genoeg',
            'De analyse, want bij een klein probleem is de oorzaak meestal duidelijk',
            'De drie faseproducten blijven bestaan; alleen het document wordt korter',
          ],
          answer: 'De drie faseproducten blijven bestaan; alleen het document wordt korter',
          why: 'Samenvoegen verkort het papier, niet de vragen die je beantwoordt: het afgesproken probleem, de huidige duur in getallen en de eerste oorzaak blijven bestaan. Ook de goedkeuring van de sponsor blijft.',
        },
        {
          q: 'Je bent gevraagd een verbeterproject van tien weken te leiden. De teamleider is enthousiast, maar niemand kan zeggen wie de opdracht gaf en het budget beheert. Wat doe je als eerste?',
          options: [
            'De teamleider tot sponsor benoemen omdat hij het project het meest wil',
            'Beginnen met Define en de sponsor zoeken zodra er iets te laten zien is',
            'Het plan alvast schrijven en de sponsor laten tekenen als het klaar is',
            'Een sponsor zoeken die het mandaat geeft; lukt dat niet, dan ga je niet verder',
          ],
          answer: 'Een sponsor zoeken die het mandaat geeft; lukt dat niet, dan ga je niet verder',
          why: 'Zonder beslisser kun je alleen raden wat mag; een enthousiaste teamleider heeft geen budget en geen mandaat. Eerst een sponsor, anders stop je. Pas daarna plan je.',
        },
        {
          q: 'Twee projecten bij dezelfde klant: een van twee weken met drie mensen en een van zes maanden met drie leveranciers. Waar kijk je naar om te bepalen hoeveel route elk krijgt?',
          options: [
            'Duur, geld, aantal betrokken partijen en gevolgen als het misgaat',
            'Duur, geld, aantal teamleden en de ervaring van de projectleider',
            'Duur, geld, de wens van de sponsor en het tempo van het team',
            'Duur, aantal fasen in de klantmethode, geld en de grootte van het kantoor',
          ],
          answer: 'Duur, geld, aantal betrokken partijen en gevolgen als het misgaat',
          why: 'De route groeit mee met omvang en risico (proportionaliteit): duur, geld, partijen en gevolgen als het misgaat. Teamgrootte en ervaring zeggen iets over het werk, maar bepalen niet hoeveel besluitmomenten het project nodig heeft.',
        },
        {
          kind: 'match',
          q: 'Koppel elk project uit het voorbeeld aan de route die erbij past.',
          pairs: [
            ['Etiketprinter van lijn 2, twee weken', 'Define, Measure en Analyse op één pagina'],
            ['Lijnverhuizing, zes maanden', 'De volle route, met een besluitmoment vóór de staalbestelling'],
            ['Onderhoudsplanning, tien weken zonder opdracht', 'Eerst een sponsor en een opgeschreven doel'],
          ],
          why: 'Klein werk krijgt een korte route, groot werk met onomkeerbare stappen de volle route met besluitmomenten, en een project zonder beslisser begint met het zoeken van die beslisser.',
        },
      ],
      practice: [
        {
          kind: 'all',
          q: 'Een collega wil de papieren route van een project van drie weken inkorten. Welke twee dingen horen niet bij de vier vaste dingen en zijn dus een keuze? Kies alle juiste antwoorden.',
          options: ['Een benoemde beslisser', 'Een apart document per fase', 'Het opgeschreven doel', 'Een besluitmoment tussen de fasen', 'Een vast ritme van overleg'],
          answers: ['Een apart document per fase', 'Een besluitmoment tussen de fasen'],
          why: 'De vier vaste dingen zijn beslisser, doel, ritme en afsluiting. Een document of een besluitmoment per fase hoort daar niet bij: dat onderbouw je per project.',
        },
      ],
      situation: {
        scene: 'Je zit bij een maakbedrijf. De PMO-medewerker zegt: “Voor dit project van drie weken moet je toch het volledige sjabloon invullen.” Jij vindt dat te zwaar voor een kleine aanpassing aan een verpakkingslijn.',
        ask: 'Wat stel je voor?',
        model: '“Ik wil het eerlijk invullen, maar op de schaal van het project. Mag ik de drie vragen die het sjabloon stelt beantwoorden op één pagina: probleem, beslisser, doel? Dan heeft u wat u nodig hebt voor uw overzicht, en het team besteedt de uren aan de lijn in plaats van aan papier.”',
        rubric: [
          'Neemt de eis van het PMO serieus',
          'Stelt een kortere vorm voor die dezelfde vragen beantwoordt',
          'Noemt het voordeel voor het project en voor het PMO',
        ],
        pushback: {
          lines: [
            '“Als ik dit voor jou toesta, wil iedereen een uitzondering.”',
            '“De regels zijn er niet voor niets. Een klein project kan ook groot misgaan.”',
          ],
          model: '“Dan stel ik een regel voor in plaats van een uitzondering: onder een bepaalde omvang geldt de korte vorm, en boven die grens het volledige sjabloon. De vier vaste dingen blijven altijd staan: beslisser, doel, ritme en afsluiting. Zo houdt u controle en blijft het eerlijk voor iedereen.”',
          rubric: [
            'Erkent het risico van uitzonderingen',
            'Maakt van de uitzondering een regel met een grens',
            'Houdt de minimale governance overeind',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je bepaalt hoeveel route een project nodig heeft en wat je nooit laat vallen.',
      terms: [
        {
          term: 'Op maat maken',
          def: 'De route aanpassen aan omvang en risico van dit project, zonder de kern te verliezen.',
        },
        {
          term: 'Proportionaliteit',
          def: 'Het principe dat de hoeveelheid route meegroeit met omvang en risico.',
        },
        {
          term: 'Fasen samenvoegen',
          def: 'Bij klein werk Define, Measure en Analyse in één document doen, met behoud van elk faseproduct.',
        },
        {
          term: 'Minimale governance',
          def: 'De vier dingen die je nooit laat vallen: beslisser, doel, ritme en afsluiting.',
        },
      ],
    },
    {
      id: 'pm.approach.clientroute',
      gist: 'Vraag het PMO naar gates, sjablonen en toleranties voordat je je eigen route voorstelt, zodat jouw route in die van de klant past.',
      title: 'De route van de klant: gates, PMO en niet beginnen',
      pre: [
        {
          q: 'Een klant heeft een PMO met verplichte sjablonen. Je hebt zelf een slankere route bedacht en wilt die graag gebruiken. Wat doe je eerst?',
          options: [
            'Je slankere route voorstellen en laten zien hoeveel uren dat scheelt',
            'Vragen welke sjablonen verplicht zijn en welke echt worden gelezen',
            'De sjablonen invullen en pas daarna kijken wat je kunt inkorten',
            'Via de sponsor vragen of het PMO je slankere route mag overslaan',
          ],
          answer: 'Vragen welke sjablonen verplicht zijn en welke echt worden gelezen',
          why: 'Wie de regels niet kent, kan er niet slim mee onderhandelen. Eerst weten wat verplicht is en wat wordt gelezen; daarna stel je een route voor die binnen hun kaders past.',
        },
      ],
      parts: [
        {
          id: 'client',
          title: 'Wat de klant al heeft',
          teach: [
            'Bij een maakbedrijf eist het PMO voor elk project vijf gates en twaalf sjablonen. Het PMO (project management office) is de afdeling die projecten ondersteunt, controleert of stuurt. Een gate is een vast besluitmoment; samen vormen ze het gatemodel van de klant (client gate model). Een sjabloon is een formulier dat je moet invullen.\n\nDie gates liggen over de einden van jouw DMAIC-fasen. Jouw route moet daarin passen, anders word je niet gelezen en niet betaald.',
            'Het PMO bewaakt vaak ook de toleranties (tolerances): hoeveel een project mag afwijken in tijd of geld voordat het terug moet naar degene die besluit. Die zijn soms strakker dan wat jij zou kiezen. Vraag niet alleen wat de toleranties zijn, maar ook wie ze bepaalt en wat er gebeurt als je erover gaat.',
          ],
          why: [
            'Een klant met veel projecten wil ze op dezelfde manier kunnen vergelijken en bijsturen. Daarom schrijft hij zelf de besluitmomenten en formulieren voor, en moet jouw route erin passen.',
            'Elke afwijking kost de klant geld of planning. Een tolerantie bepaalt wie de afweging mag maken: tot de grens beslis jij, daarboven iemand met meer budget en overzicht.',
          ],
          simpler: [
            'Denk aan een gast in een groot hotel met huisregels. Het hotel heeft vaste etenstijden, formulieren bij de balie en een sleutelbeleid. Je kunt een betere indeling voorstellen, maar eerst moet je weten welke regels het hotel al heeft.',
            'Denk aan een zakgeldregel: tot een bepaald bedrag mag je zelf uitgeven, erboven vraag je het aan je ouders. Een tolerantie is die grens voor een project. Weten wie hem vaststelt voorkomt een vervelend gesprek achteraf.',
          ],
          ask: ['r4'],
        },
        {
          id: 'ask',
          title: 'Vijf vragen aan het PMO',
          teach: [
            'Vijf vragen aan het PMO voordat je je eigen route voorstelt. Welke gates zijn er en wie beslist bij elke? Welke sjablonen zijn verplicht en welke worden echt gelezen? Wat zijn de toleranties? Waar wordt mijn project in gerapporteerd? En: wat gebeurt er als ik een sjabloon verkort?\n\nHet antwoord op de laatste vraag zegt veel over hoe streng de regels in de praktijk zijn.',
          ],
          why: [
            'Een regel op papier en een regel in de praktijk verschillen vaak. De vragen halen de praktijk naar boven: wie echt beslist, wat echt gelezen wordt en wat het kost om af te wijken.',
          ],
          simpler: [
            'Denk aan een verhuizing naar een nieuwe wijk. Voordat je je tuin inricht, vraag je de buren welke regels gelden en wat er gebeurt als je ze breekt. Het antwoord op die laatste vraag vertelt je meer dan het regelboek.',
          ],
          ask: ['r1'],
        },
        {
          id: 'contract',
          title: 'Een contract vóór het plan',
          teach: [
            'Soms moet je een prijs of route vastleggen voordat duidelijk is wat het probleem is: een contract vóór het plan. Stel: een netbeheerder wil een vaste prijs voor een verbeterproject, terwijl niemand weet waar het verlies zit. Het risico is dat je een plan vastlegt op een probleem dat je nog niet kent. Een verstandige uitweg is de eerste fase als aparte, korte opdracht met een herbesluit erna.',
            'Daarbij hoort het niet-starten-besluit (no-go decision). Na de eerste fase kan blijken dat het probleem kleiner is dan gedacht, of dat de oplossing meer kost dan ze oplevert. Dan is het eerlijke antwoord: niet beginnen. Maak dat voor de sponsor makkelijk door de cijfers te laten zien. Doorzetten omdat de eerste fase al is betaald, is een denkfout: dat geld is toch uitgegeven.',
          ],
          why: [
            'Wie prijs en plan vastlegt voordat hij het probleem kent, legt vast wat hij nog niet weet. Een korte eerste fase koopt eerst inzicht, en pas daarna leg je de rest vast.',
            'Uitgegeven geld komt niet terug, wat je ook besluit. Alleen kosten en baten vanaf nu tellen, dus de cijfers zijn de enige reden om door te gaan of te stoppen.',
          ],
          simpler: [
            'Denk aan een aannemer die bij een renovatie eerst een kleine opname doet voordat hij een vaste prijs noemt. Hij weet pas wat er in de muren zit als hij gekeken heeft. Zo’n korte eerste fase maakt een eerlijke offerte mogelijk.',
            'Denk aan een restaurant waar het voorgerecht tegenvalt. Je hoeft er geen drie gangen bij te bestellen om je geld terug te zien. Het voorgerecht is betaald; kies wat je nu verstandig vindt.',
          ],
          ask: ['r2', 'r3', 'c0'],
        },
        {
          id: 'change',
          title: 'De verandering ernaast',
          teach: [
            'Veel klanten werken naast de projectfasen met een aanpak voor de menselijke kant van de verandering (change management). Prosci, een bekende aanpak daarvoor, kent drie fasen: de aanpak voorbereiden, de verandering managen en de uitkomsten borgen. Zie dat als de tegenhanger van jouw projectfasen, niet als vervanging. Je hoeft hier alleen te weten dat veel klanten dit ernaast hebben.',
          ],
          why: [
            'Een oplossing werkt pas als mensen haar gebruiken. Daarom loopt naast het technische project vaak een tweede lijn die zich richt op wie er anders gaat werken.',
          ],
          simpler: [
            'Denk aan een nieuw verkeersplein. De wegenbouwers leggen het aan, en een tweede team zorgt dat automobilisten weten hoe ze erover moeten rijden. Zonder dat tweede team ligt er een mooi plein dat niemand goed gebruikt.',
          ],
          ask: ['r5'],
        },
        {
          id: 'example',
          title: 'Gates en sjablonen doorgerekend',
          example: {
            kind: 'faded',
            text: 'Een PMO bij een maakbedrijf eist voor elk project vijf gates en twaalf sjablonen. Jouw project is een verbetering van tien weken met drie mensen van 40 uur per week. Het invullen van een sjabloon kost gemiddeld 3 uur. De sponsor wil vooral snel resultaat op lijn 2.',
            ask: 'Wat vraag je het PMO, en wat stel je voor?',
            reveal: 'De sjablonen kosten 12 × 3 = 36 uur van 1.200 uur capaciteit: 3%. Dat is te dragen, dus het probleem zit niet in de uren maar in de gates die het project in tien weken vijf keer stilzetten. Vraag welke gates een lichte vorm hebben voor projecten onder een bepaalde omvang, wie per gate beslist en wat echt gelezen wordt. Stel voor: twee gates (start en afsluiting) volledig, de rest als korte check van een pagina, met de vier vaste dingen intact. Hang de gates aan de fase-einden: de start bij Define, de afsluiting bij Control. Laat het PMO bevestigen dat dit binnen de regels past.',
          },
          ask: ['r0'],
        },
      ],
      said: 'Wat je hoort in projecten: “Het sjabloon is ingevuld, dus het project is onder controle.”',
      recall: [
        {
          q: 'Het project heeft 3 mensen gedurende 10 weken van 40 uur per week. Het PMO eist twaalf sjablonen van gemiddeld 3 uur. Hoeveel procent van de totale capaciteit gaat naar sjablonen?',
          number: 3,
          tolerance: 0.1,
          unit: '%',
          why: 'Capaciteit: 3 × 10 × 40 = 1.200 uur. Sjablonen: 12 × 3 = 36 uur. 36 / 1.200 = 3%.',
          hint: 'Reken eerst de totale capaciteit in uren uit en daarna de uren voor sjablonen.',
        },
        {
          kind: 'best',
          q: 'Je wilt weten hoe streng het PMO zijn sjablonen in de praktijk handhaaft. Welke vraag levert daar het beste antwoord op?',
          options: [
            '“Welke sjablonen worden echt gelezen?”',
            '“Wat gebeurt er als ik een sjabloon verkort?”',
            '“Hoeveel sjablonen zijn er verplicht?”',
            '“Wie bepaalt de toleranties van het project?”',
          ],
          answer: '“Wat gebeurt er als ik een sjabloon verkort?”',
          close: '“Welke sjablonen worden echt gelezen?”',
          why: 'Het antwoord op de verkort-vraag laat zien hoe streng de regels in de praktijk zijn. “Welke worden gelezen?” is ook goed en wint als je vooral wilt weten waar je tijd kunt besparen, maar zij zegt niets over wat er gebeurt bij afwijken.',
        },
        {
          q: 'Een netbeheerder wil een vaste prijs en een volledig plan voor een verbeterproject, terwijl nog niemand weet waar het verlies zit. Wat is een verstandige uitweg?',
          options: [
            'Een vaste prijs met een ruime marge voor onbekend werk en een plan op hoofdlijnen',
            'Een vaste prijs per fase, waarbij de fasenprijzen vooraf worden afgesproken',
            'Het plan op hoofdlijnen schrijven en de scope tijdens de uitvoering laten invullen',
            'De eerste fase als korte, aparte opdracht met een herbesluit erna',
          ],
          answer: 'De eerste fase als korte, aparte opdracht met een herbesluit erna',
          why: 'Zo koop je eerst inzicht en leg je daarna pas de rest vast, met een herbesluit als echt besluitmoment. Een ruime marge of vooraf vastgelegde fasenprijzen schuiven het onbekende door in plaats van het te onderzoeken.',
        },
        {
          q: 'Na de eerste fase van vier weken blijkt dat het probleem bij een klant kleiner is dan gedacht en dat de oplossing meer kost dan ze oplevert. Wat leg je de sponsor voor?',
          options: [
            'Een niet-starten-besluit, met de cijfers die laten zien waarom',
            'Doorzetten met een kleinere scope, zodat de eerste fase niet voor niets was',
            'Het project uitstellen tot het volgende boekjaar zodat het budget behouden blijft',
            'De tweede fase starten en de besparing later aantonen',
          ],
          answer: 'Een niet-starten-besluit, met de cijfers die laten zien waarom',
          why: 'Het eerlijke antwoord van fase één kan zijn dat het project niet moet beginnen; maak dat voor de sponsor makkelijk met cijfers. Doorzetten omdat de eerste fase al is betaald, is de bekende denkfout: het geld is dan toch al uitgegeven.',
        },
        {
          kind: 'match',
          q: 'Je krijgt drie begrippen van het PMO te horen. Koppel elk begrip aan wat het betekent.',
          pairs: [
            ['PMO', 'De afdeling die projecten ondersteunt, controleert of stuurt'],
            ['Gate', 'Een vast besluitmoment waarop wordt besloten of het project doorgaat'],
            ['Tolerantie', 'De marge in tijd of geld waarbinnen je zelf mag bijsturen'],
          ],
          why: 'Het PMO is de afdeling, een gate het besluitmoment dat zij voorschrijft, en de tolerantie de marge waarbinnen jij mag bijsturen voordat je terug moet naar de besluitnemer.',
        },
        {
          q: 'Een klant stuurt de menselijke kant van de verandering met een eigen aanpak naast jouw projectfasen. Welke drie fasen kent zo’n aanpak, zoals Prosci die beschrijft?',
          options: [
            'Gates instellen, sjablonen invullen en toleranties bewaken',
            'De aanpak kiezen, de projectfasen plannen en de verandering afsluiten',
            'Voorbereiden, de verandering managen en de uitkomsten borgen',
            'De verandering meten, de oorzaken analyseren en de projectfasen verbeteren',
          ],
          answer: 'Voorbereiden, de verandering managen en de uitkomsten borgen',
          why: 'De aanpak van Prosci loopt in drie fasen: voorbereiden, de verandering managen en de uitkomsten borgen. Meten, analyseren en verbeteren zijn fasen van jouw DMAIC-route.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'De klant wil een vaste prijs voordat het probleem bekend is. Zet de stappen van een verstandige uitweg in volgorde.',
          items: [
            'Voer de eerste fase uit als korte, aparte opdracht',
            'Laat de sponsor de cijfers zien',
            'Neem samen een herbesluit',
            'Start de volgende fase, of besluit niet te starten',
          ],
          why: 'Eerst koop je inzicht met een korte fase, dan laat je de cijfers zien, dan volgt het herbesluit, en pas daarna start de rest of valt het besluit om niet te beginnen.',
        },
      ],
      situation: {
        scene: 'Je zit bij een maakbedrijf. Het PMO eist vijf gates voor een verbeterproject van tien weken. De sponsor wil dat je “gewoon begint” en het PMO later wel overtuigt.',
        ask: 'Wat zeg je tegen de sponsor?',
        model: '“Beginnen kan, maar zonder het PMO riskeren we dat het project bij de eerste gate wordt stilgezet. Ik stel voor dat we eerst samen met het PMO kijken welke gates voor zo’n klein project lichter kunnen. Dat kost mij een gesprek van een uur en u houdt de snelheid. Daarna begin ik gewoon.”',
        rubric: [
          'Benoemt het risico van beginnen zonder het PMO',
          'Stelt een kort gesprek met het PMO voor',
          'Houdt het belang van de sponsor, snelheid, centraal',
        ],
        pushback: {
          lines: [
            '“Het PMO houdt alleen maar op. Ik heb jou niet ingehuurd om met hen te vergaderen.”',
            '“Als je het niet kunt, zoek ik iemand die het wel doet.”',
          ],
          model: '“Ik wil u niet ophouden; ik wil voorkomen dat het PMO ons op week vier ophoudt. Eén gesprek nu is goedkoper dan een stilstand later. Als zij nee zeggen, weet u dat vandaag en kunt u beslissen. Als ze ja zeggen, begin ik morgen met hun akkoord in de hand.”',
          rubric: [
            'Blijft kalm bij de dreiging',
            'Vergelijkt de kosten van nu met die van later',
            'Geeft de sponsor een duidelijk besluitpunt',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit welke vragen je een PMO stelt voordat je je eigen route voorstelt.',
      terms: [
        {
          term: 'Gatemodel van de klant',
          def: 'De vaste besluitmomenten die de organisatie voor al haar projecten voorschrijft.',
        },
        {
          term: 'PMO',
          def: 'Project- of programmabureau: ondersteunt, controleert of stuurt projecten, afhankelijk van de soort.',
        },
        {
          term: 'Tolerantie',
          def: 'De afgesproken marge per doel (tijd, geld, scope) waarbinnen de projectleider zelf mag bijsturen.',
        },
        {
          term: 'Niet-starten-besluit',
          def: 'Het besluit, vaak na een eerste fase, dat het project beter niet kan beginnen.',
        },
      ],
    },
    {
      id: 'pm.approach.families',
      gist: 'Vier methodefamilies en een mengvorm; DMAIC is een projectstructuur voor elke verbetering, niet alleen voor Six Sigma.',
      title: 'De methodefamilies',
      pre: [
        {
          q: 'Een klant zegt: “Wij werken volgens PRINCE2.” Wat weet je daarmee over hoe het project verloopt?',
          options: [
            'Dat het team werkt in sprints van twee weken met een review aan het eind',
            'Dat de projectleiders een diploma in de methode hebben gehaald',
            'Dat er een methode is, niet hoe strak die wordt gevolgd',
            'Dat het project met DMAIC in vijf fasen wordt verbeterd',
          ],
          answer: 'Dat er een methode is, niet hoe strak die wordt gevolgd',
          why: 'PRINCE2 is een methode; hoe streng ze wordt toegepast, moet je navragen. Sprints horen bij agile, een diploma bewijst kennis en DMAIC is een andere familie.',
        },
      ],
      parts: [
        {
          id: 'four',
          title: 'Eén probleem, vier families',
          teach: [
            'Bij een netbeheerder komen van de 100 werkorders per week er 30 te laat bij de monteurs. Voor dat ene probleem bestaan vier manieren van werken, de methodefamilies (method families): groepen werkwijzen met dezelfde grondgedachte. Dat zijn voorspellend, agile, Lean-verbeteren en verbeteren met DMAIC. Bij elke familie horen bekende methoden.\n\nDaarnaast bestaat een mengvorm: hybride (hybrid), bijvoorbeeld vaste mijlpalen met korte rondes erbinnen.',
          ],
          why: [
            'Elke familie is een antwoord op een ander soort onzekerheid: weet je al wat je moet bouwen, of zoek je dat nog uit? Daarom bestaat er niet één aanpak voor alles, en daarom moet je kiezen.',
          ],
          simpler: [
            'Denk aan vier manieren om een lekkend dak aan te pakken. Je tekent een nieuw dak en bouwt het, je repareert stuk voor stuk en kijkt na elk stuk, de bewoners proberen zelf kleine dingen, of je meet eerst waar het water binnenkomt. Elke manier past bij een ander probleem.',
          ],
          ask: ['r5'],
        },
        {
          id: 'predagile',
          title: 'Voorspellend en agile',
          teach: [
            'Voorspellend (predictive): eerst plannen, dan uitvoeren en afwijkingen beheren. Je ontwerpt een nieuw orderproces, bouwt het en voert het in; na ongeveer zes maanden is het klaar. Hier horen waterfall (fasen in vaste volgorde), PRINCE2 (een methode met fasen, thema’s en rollen) en stage-gate (een besluitpoort na elke fase) bij.',
            'Agile: korte rondes met elke keer iets werkends. In rondes van twee weken test je met één team een nieuwe wekelijkse afsluittijd, kijkt wat er gebeurt en past aan. Hier horen Scrum (werken in sprints, korte rondes), Kanban (werk op een bord, met een grens aan wat tegelijk loopt) en SAFe (agile voor veel teams samen) bij.',
          ],
          why: [
            'Wie vooraf weet wat hij nodig heeft, wint door alles uit te denken: een wijziging achteraf is duurder dan een fout op papier. Daarom plan je eerst alles en beheer je daarna de afwijkingen.',
            'Weet je nog niet precies wat werkt, dan leert een korte ronde meer dan een lange planning. Elke ronde levert iets op waarop je kunt reageren, dus je corrigeert na twee weken in plaats van na zes maanden.',
          ],
          simpler: [
            'Denk aan het bouwen van een huis volgens een bouwtekening. Je tekent alles vooraf, de aannemer bouwt het, en elke afwijking van de tekening wordt apart beoordeeld. Dat werkt goed als je weet wat je wilt, omdat veranderen achteraf duur is.',
            'Denk aan het koken van een nieuw gerecht voor gasten. Je proeft na elke toevoeging en past aan, in plaats van het hele recept vooraf vast te leggen. Zo merk je tijdig wat niet werkt. Korte rondes met iets werkends zijn dat proeven.',
          ],
          ask: ['r6'],
        },
        {
          id: 'lean',
          title: 'Lean-verbeteren',
          teach: [
            'Lean-verbeteren (Lean improvement): de mensen die het werk doen verbeteren het met kleine experimenten. In een kaizenevent van drie dagen tekent een team met de planners de waardestroom van een order en haalt de eerste wachttijd weg.\n\nHier horen PDCA (plannen, doen, controleren, bijsturen), de A3 (een verbeterrapport op één blad), het kaizenevent (een team verbetert een gebied in een paar dagen) en de waardestroomanalyse (je tekent hoe het werk stroomt en waar het wacht) bij.',
          ],
          why: [
            'De mensen die het werk doen, zien de verspilling het eerst. Een klein experiment kost weinig en leert snel, dus zij kunnen zelf verbeteren zonder te wachten op een groot project.',
          ],
          simpler: [
            'Denk aan een gezin dat de ochtendroutine wil verbeteren. Niemand huurt een adviseur in: de gezinsleden proberen een kleine verandering, kijken of de ochtend soepeler loopt en houden het of draaien het terug. Lean-verbeteren is zulke kleine proeven, gedaan door wie het werk doet.',
          ],
          ask: ['r7'],
        },
        {
          id: 'dmaic',
          title: 'Verbeteren met DMAIC',
          teach: [
            'Verbeteren met DMAIC: een projectstructuur voor elke verbetering, niet alleen voor Six Sigma. Je legt het doel vast, meet vier weken waar de orders wachten, vindt dat de goedkeuring de grootste vertraging is, verbetert die stap en zet een wekelijkse meting neer die het vasthoudt. Dat zijn vijf fasen: Define, Measure, Analyse, Improve, Control. Elke fase levert iets op dat de volgende nodig heeft.',
            'Six Sigma voegt er statistiek aan toe. Lean-projecten gebruiken vaak dezelfde fasen zonder die statistiek, bijvoorbeeld met een kaizenevent in de fase Verbeteren. Verwant zijn 8D (acht stappen voor één kwaliteitsprobleem, vaak een klantklacht) en DMADV (als je iets nieuws ontwerpt). Een hybride aanpak combineert families, zoals DMAIC met korte rondes in de fase Verbeteren.',
          ],
          why: [
            'Een verbetering faalt vaak omdat niemand eerst vaststelde wat er mis was. De vaste volgorde dwingt je het probleem te meten voordat je het oplost, en het resultaat te borgen voordat de aandacht verdwijnt.',
            'Statistiek is gereedschap om oorzaken te bevestigen, niet de structuur zelf. Daarom kun je de vijf fasen ook zonder rekenwerk volgen, en voegt Six Sigma de statistiek toe waar de cijfers erom vragen.',
          ],
          simpler: [
            'Denk aan afvallen. Je legt een doel vast, je weegt jezelf, je zoekt waar de calorieën vandaan komen, je past je eten aan en je maakt er een vaste gewoonte van. DMAIC is dat traject, maar dan voor een probleem in een bedrijf.',
            'Denk aan een routeplanner. De route in stappen is de structuur, de statistiek is een extra kaart met drukte en weersverwachting. Die kaart helpt, maar je kunt de route ook zonder lopen. Six Sigma is DMAIC mét die extra kaart.',
          ],
          pictures: [
            {
              id: 'pm.approach.families.map',
              alt: 'Tabel met de vier methodefamilies en de mengvorm, elk met de bekende methoden die erbij horen.',
            },
          ],
          ask: ['r2', 'r4'],
        },
        {
          id: 'framework',
          title: 'Raamwerk, methode en certificaat',
          teach: [
            'De PMBOK Guide van PMI en de ICB van IPMA zijn geen methode maar een kennisraamwerk (body of knowledge): ze beschrijven wat een projectmanager moet weten en kunnen. PMI en IPMA zijn organisaties van projectmanagers. PRINCE2 is wel een methode, met thema’s, fasen en rollen.',
            'Een certificaat (certificate) bewijst dat iemand een examen haalde, niet hoe een project werkt. Vraag door: welke onderdelen gebruiken jullie echt? Ook de nieuwste PRINCE2 sluit aan op Agile, Lean en ITIL (een beheermethode voor IT-diensten), schrijft PeopleCert, de beheerder van PRINCE2.',
          ],
          why: [
            'Een kennisraamwerk beschrijft wat je moet weten, een methode schrijft voor wat je doet en in welke volgorde. Dat zijn verschillende soorten documenten, ook al staan ze vaak naast elkaar op dezelfde plank.',
            'Een examen toetst of je kent wat in het boek staat, niet of je het onder druk toepast. Hoe iemand werkt, zie je pas aan wat hij echt gebruikt, daarom vraag je door.',
          ],
          simpler: [
            'Denk aan een kookboek en een woordenboek van de keuken. Het woordenboek legt uit wat een roux is en wat een kok moet kennen. Het kookboek zegt wat je op welk moment doet. Een kennisraamwerk is het woordenboek, een methode het kookboek.',
            'Denk aan een rijbewijs. Het bewijst dat iemand het examen haalde, niet dat hij goed rijdt in de spits. Een certificaat vertelt hetzelfde: iemand kent de stof. Hoe hij werkt, hoor je door te vragen wat hij echt gebruikt.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'example',
          title: 'Eén probleem, alle aanpakken',
          example: {
            kind: 'worked',
            text: 'Eén probleem bij een netbeheerder: van de 100 werkorders per week komen er 30 te laat bij de monteurs. Hoe pakt elke familie dat aan?\n\nVoorspellend: je ontwerpt een nieuw orderproces, bouwt het en voert het in; na ongeveer zes maanden is het klaar.\n\nAgile: in rondes van twee weken test je een nieuwe wekelijkse afsluittijd met één team, kijkt wat er gebeurt en past aan.\n\nLean-verbeteren: in een kaizenevent van drie dagen tekent een team met de planners de waardestroom van een order en haalt de eerste wachttijd weg.\n\nDMAIC: je legt het doel vast, meet vier weken waar de orders wachten, vindt dat de goedkeuring de grootste vertraging is, verbetert die stap en zet een wekelijkse meting neer die het vasthoudt. Met statistiek heet dit Six Sigma; zonder is het een goed gestructureerd verbeterproject.\n\nHybride: DMAIC als structuur, met in de fase Verbeteren korte rondes om de nieuwe afsluittijd te testen.',
          },
          ask: ['r3'],
        },
      ],
      said: 'Wat je hoort in projecten: “Wij doen PRINCE2, dus de sjablonen moeten wel ingevuld.”',
      recall: [
        {
          q: 'Wat is PRINCE2?',
          options: [
            'Een kennisraamwerk van PMI met prestatiedomeinen',
            'Een agile raamwerk voor kleine teams die in sprints werken',
            'Een methode met thema’s, fasen en rollen',
            'Een certificaat dat projectleiders na een examen krijgen',
          ],
          answer: 'Een methode met thema’s, fasen en rollen',
          why: 'PRINCE2 schrijft een manier van werken voor; de PMBOK Guide beschrijft kennis. Het is geen agile raamwerk en geen certificaat, ook al is er een examen aan verbonden.',
        },
        {
          q: 'Een kandidaat laat een certificaat zien. Wat weet je daarmee?',
          options: [
            'Dat de projecten van de kandidaat vaker slagen dan die van anderen',
            'Dat de kandidaat de methode goed met agile kan combineren',
            'Dat de klanten van de kandidaat de methode strak toepassen',
            'Dat de kandidaat een examen heeft gehaald, niet hoe de projecten werken',
          ],
          answer: 'Dat de kandidaat een examen heeft gehaald, niet hoe de projecten werken',
          why: 'Een certificaat meet kennis op één dag, niet gedrag in een project. Vraag door naar welke onderdelen de kandidaat echt gebruikt.',
        },
        {
          q: 'Een netbeheerder wil het aandeel te late werkorders verbeteren en heeft geen statisticus. Een collega zegt dat DMAIC dan niet past. Wat klopt?',
          options: [
            'DMAIC is een projectstructuur voor een verbetering; statistiek is een extra en geen eis',
            'DMAIC hoort bij Six Sigma en vraagt statistische tests in het hele project',
            'DMAIC is een agile werkwijze waarmee een team nieuwe producten bouwt',
            'DMAIC is een kennisraamwerk dat beschrijft wat een projectleider moet weten',
          ],
          answer: 'DMAIC is een projectstructuur voor een verbetering; statistiek is een extra en geen eis',
          why: 'DMAIC houdt een verbeterproject bij elkaar in vijf fasen. Six Sigma voegt statistiek toe, maar Lean-projecten gebruiken vaak dezelfde fasen zonder; het is ook geen agile werkwijze of kennisraamwerk.',
        },
        {
          q: 'Van de 100 werkorders per week komen er 30 te laat. Na een verbetering zijn dat er 12 van de 100. Met hoeveel procentpunt daalt het aandeel te late werkorders?',
          number: 18,
          tolerance: 0.5,
          unit: 'procentpunt',
          why: '30% − 12% = 18 procentpunt.',
          hint: 'Trek het nieuwe aandeel af van het oude aandeel.',
        },
        {
          kind: 'match',
          q: 'Koppel elke familie aan haar grondgedachte.',
          pairs: [
            ['Voorspellend', 'Eerst plannen, dan uitvoeren en afwijkingen beheren'],
            ['Agile', 'Korte rondes met elke keer iets werkends'],
            ['Lean-verbeteren', 'De mensen die het werk doen verbeteren het met kleine experimenten'],
            ['DMAIC', 'Vijf fasen die een verbeterproject bij elkaar houden'],
          ],
          why: 'Elke familie heeft een eigen grondgedachte: vooraf plannen, korte rondes, kleine experimenten door de werkvloer, of een vaste structuur in vijf fasen.',
        },
        {
          q: 'Een projectleider combineert vaste mijlpalen met korte rondes erbinnen. Hoe heet zo’n aanpak?',
          options: ['Voorspellend', 'Agile', 'Hybride', 'Lean-verbeteren'],
          answer: 'Hybride',
          why: 'Een mengvorm van families, zoals vaste mijlpalen met korte rondes erbinnen, heet hybride. Voorspellend en agile zijn de twee families die hier gecombineerd worden.',
        },
        {
          kind: 'all',
          q: 'Een klant vraagt welke methoden bij agile horen. Kies alle juiste antwoorden.',
          options: ['PRINCE2', 'Scrum', 'Stage-gate', 'Kanban', 'SAFe'],
          answers: ['Scrum', 'Kanban', 'SAFe'],
          why: 'Scrum, Kanban en SAFe werken met korte rondes of een bord. PRINCE2 en stage-gate horen bij de voorspellende familie.',
        },
        {
          q: 'Een team van planners wil in drie dagen één gebied verbeteren, met de mensen die het werk doen. Welke Lean-methode past?',
          options: ['Een A3 van één eigenaar', 'Een kaizenevent', 'Een waardestroomanalyse op papier', 'Een DMAIC-project van enkele maanden'],
          answer: 'Een kaizenevent',
          why: 'Een kaizenevent is een team dat in een paar dagen een gebied verbetert. Een A3 is een verbeterrapport, een waardestroomanalyse een tekening van het werk, en DMAIC duurt maanden.',
        },
      ],
      situation: {
        scene: 'Je zit bij een maakbedrijf. De directeur zegt: “Ik wil dat dit project agile wordt gedaan, want dat is modern.” Het gaat om het verplaatsen van een productielijn met een vast ontwerp en een vaste einddatum.',
        ask: 'Wat zeg je?',
        model: '“Ik snap dat u korte feedback wilt. Een lijnverhuizing heeft een vast ontwerp en een vaste datum, daar past een voorspellende aanpak. Waar we wel korte rondes kunnen gebruiken is het inregelen van de lijn en de training van de operators. Dan combineren we de twee: vaste mijlpalen voor u, korte rondes waar leren nodig is.”',
        rubric: [
          'Erkent de wens naar korte feedback',
          'Legt uit welke familie bij het vaste ontwerp past',
          'Stelt een hybride voor die de wens verwerkt',
        ],
        pushback: {
          lines: [
            '“Dus je zegt dat agile niet kan? Andere consultants doen het wel.”',
            '“Een hybride is toch een compromis waar niemand tevreden mee is?”',
          ],
          model: '“Agile kan zeker, op de plekken waar nog iets te leren valt. Een hybride is geen compromis, maar elk deel van het werk de aanpak geven die erbij past. De verhuizing blijft op schema voor u, en de operators zien om de twee weken iets werkends.”',
          rubric: [
            'Gaat niet in de verdediging',
            'Legt uit waarom hybride geen compromis is',
            'Koppelt het aan een voordeel voor de directeur',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit welke methodefamilies er zijn en wat PRINCE2, de PMBOK Guide en een certificaat van elkaar onderscheidt.',
      terms: [
        {
          term: 'Methodefamilie',
          def: 'Een groep werkwijzen met dezelfde grondgedachte: voorspellend, agile, Lean-verbeteren, verbeteren met DMAIC of een mix.',
        },
        {
          term: 'Kennisraamwerk',
          def: 'Een beschrijving van wat een vakgenoot moet weten en kunnen, zonder een vaste werkwijze voor te schrijven.',
        },
        {
          term: 'Methode',
          def: 'Een voorgeschreven manier van werken met stappen, rollen en producten, zoals PRINCE2.',
        },
        {
          term: 'Certificaat',
          def: 'Bewijs dat iemand een cursus heeft gevolgd en een examen heeft gehaald.',
        },
        {
          term: 'DMAIC',
          def: 'Vijf fasen die een verbeterproject structureren en bij elkaar houden: definiëren, meten, analyseren, verbeteren en borgen. Gebruikt in Lean, Six Sigma en daarbuiten.',
        },
      ],
    },
    {
      id: 'pm.approach.dmaic',
      gist: 'DMAIC is een projectstructuur voor elke verbetering: definiëren, meten, analyseren, verbeteren en borgen, met na elke fase een fasepoort.',
      title: 'DMAIC op een klein probleem',
      pre: [
        {
          q: 'Een toeleverancier doet er gemiddeld 6 werkdagen over een offerte en de klant wil 3. Je leidt een DMAIC-project. Wat doe je als eerste?',
          options: [
            'De offertes van een maand doorlopen en meteen de langzaamste stap aanpakken',
            'Een nieuw systeem voor de offerte uitzoeken en kijken wat het zou schelen',
            'Een kaizenevent van drie dagen plannen om de offerte te versnellen',
            'Het doel in getallen vastleggen en de huidige duur over vier weken meten',
          ],
          answer: 'Het doel in getallen vastleggen en de huidige duur over vier weken meten',
          why: 'DMAIC begint met definiëren en meten: een doel in getallen en een nulmeting. Wie meteen de langzaamste stap aanpakt of een systeem kiest, springt naar een oplossing voordat hij weet wat er aan de hand is.',
        },
      ],
      parts: [
        {
          id: 'case',
          title: 'Een offerte die te lang duurt',
          example: {
            kind: 'worked',
            text: 'Bij een toeleverancier duurt een offerte gemiddeld 6 werkdagen; de klant wil er 3.\n\nDefiniëren: doel, 80% van de offertes binnen 3 werkdagen. Meten: 40 offertes over vier weken, gemiddeld 6,0 werkdagen. Analyseren: je telt waar een offerte wacht; van de 6 dagen gaan er 4 op aan wachten op de technische controle door één engineer. Verbeteren: offertes voor herhaalonderdelen gaan zonder die controle door; een test van drie weken geeft gemiddeld 3,4 dagen. Borgen: een weekgrafiek, de verkoopondersteuner als eigenaar en een controle na acht weken.',
          },
          ask: ['r2'],
        },
        {
          id: 'define',
          title: 'Definiëren en meten',
          teach: [
            'DMAIC is een projectstructuur met vijf fasen. Definiëren: je schrijft een projectdefinitie (Six Sigma project charter): het probleem, het doel in getallen, de scope (wat wel en niet bij het project hoort), het team en de datum. Bij de offerte: 80% binnen 3 werkdagen, in plaats van “sneller”.',
            'Meten: je maakt een nulmeting (baseline) van de huidige prestatie, met een vaste definitie, een vaste bron en een vaste periode. Bij de offerte: 40 offertes over vier weken, gemiddeld 6,0 werkdagen. Resultaat van deze twee fasen: één getal waar iedereen het over eens is, en een doel dat je later kunt controleren.',
          ],
          why: [
            'Zonder doel in getallen kan niemand zeggen of het gelukt is. Alles wat je later meet, vergelijk je ermee, dus het doel moet helder zijn voordat je meet.',
            'Een getal zonder vaste definitie, bron en periode is een gok: de ene week telt het anders dan de volgende. Pas als iedereen hetzelfde meet, betekent een verschil iets.',
          ],
          simpler: [
            'Denk aan een hardloper die zegt dat hij sneller wil worden. Zonder doeltijd en datum weet hij nooit of het gelukt is. Met een doel kan hij op een vaste dag kijken of hij erbij is.',
            'Denk aan twee mensen die elkaars lengte vergelijken, de een met schoenen en de ander zonder, op een andere dag. Hun verschil zegt niets. Meten werkt pas als je steeds op dezelfde manier meet: zelfde instrument, zelfde moment.',
          ],
          ask: ['r0'],
        },
        {
          id: 'analyse',
          title: 'Analyseren en verbeteren',
          teach: [
            'Analyseren: je zoekt waar het verlies zit. Eenvoudig kan dat zijn door te tellen waar het werk wacht. Bij de offerte gaan van de 6 dagen er 4 op aan wachten op de technische controle door één engineer.',
            'Verbeteren: je test een oplossing op kleine schaal en meet of het getal beweegt. Offertes voor herhaalonderdelen gaan zonder die controle door; een test van drie weken geeft gemiddeld 3,4 dagen. Pas dan voer je het breed in.',
          ],
          why: [
            'Verlies zit zelden waar het gevoel het zoekt. Tellen waar het werk wacht, laat zien welke stap de meeste tijd kost, en die stap pak je het eerst aan.',
            'Een oplossing op kleine schaal kost weinig als hij niet werkt. Het getal laat zien of hij iets doet, voordat je er groot in investeert.',
          ],
          simpler: [
            'Denk aan een file op de snelweg. Je lost hem niet op door overal sneller te rijden, maar door te kijken waar het verkeer stilstaat. Eerst vinden waar het werk wacht, dan pas ingrijpen.',
            'Denk aan een proefrit met een nieuwe fiets. Je rijdt een rondje voordat je hem koopt en merkt of hij beter bevalt. Een test op kleine schaal is dat rondje: goedkoop, snel, en het getal vertelt of de aanpak echt helpt.',
          ],
          ask: ['r4'],
        },
        {
          id: 'control',
          title: 'Borgen',
          teach: [
            'Borgen: je zorgt dat het blijft werken met een eigenaar, een vaste meting en afspraken in het dagelijkse werk. Bij de offerte: een weekgrafiek, de verkoopondersteuner als eigenaar en een controle na acht weken.\n\nDe laatste fase wordt vaak overgeslagen. Dan zakt het resultaat terug zodra de aandacht weg is.',
          ],
          why: [
            'Een verandering die niemand bezit en niemand meet, verdwijnt vanzelf: mensen vallen terug in oude gewoontes zodra niemand kijkt. Een eigenaar en een vaste meting houden de aandacht erbij.',
          ],
          simpler: [
            'Denk aan een nieuwe sportroutine. Zonder vaste dag, een maatje en een logboek stopt het na een paar weken. Borgen is dat vaste moment, dat maatje en dat logboek, maar dan voor een verbetering in een bedrijf.',
          ],
          pictures: [
            {
              id: 'pm.approach.dmaic.flow',
              alt: 'Stroomschema van de vijf DMAIC-fasen, elk met het resultaat dat de volgende fase nodig heeft.',
            },
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'gate',
          title: 'De fasepoort',
          teach: [
            'Aan het eind van elke fase hoort een fasepoort (tollgate review): een kort besluitmoment met de sponsor. Klopt wat we hebben, en gaan we door? Zo stop je tijdig als het probleem kleiner blijkt of de data ontbreekt.\n\nHet is geen examen maar een gesprek: wat weten we nu, wat is het getal, wat is de volgende stap?',
          ],
          why: [
            'Een vroege stop kost weinig, een late stop veel. Een vast moment om te kijken voorkomt dat het project op gewoonte doorloopt terwijl de aanname waarmee het begon niet meer klopt.',
          ],
          simpler: [
            'Denk aan een tussenstop bij een lange autorit. Je kijkt op de kaart, controleert de benzine en besluit of je de route volgt of omrijdt. Een fasepoort is zo’n tussenstop voor het project.',
          ],
          ask: ['r5'],
        },
        {
          id: 'size',
          title: 'Welke verbeterweg past',
          teach: [
            'Welke verbeterweg past bij welke maat? Als vuistregel: een A3 (een verbeterrapport op één blad) voor één eigenaar die in een paar weken één probleem aanpakt. Een kaizenevent voor één gebied in een paar dagen, vaak drie tot vijf, met de mensen die het werk doen. DMAIC voor een verbeterproject met een vaste structuur over enkele maanden, met of zonder Six Sigma-statistiek.',
          ],
          why: [
            'Structuur kost tijd. Hoe kleiner het probleem en hoe korter de weg, hoe lichter de structuur mag zijn. Een groot probleem met veel betrokkenen heeft een zwaardere structuur nodig om bij elkaar te blijven.',
          ],
          simpler: [
            'Denk aan het opruimen van een kamer, een garage en een heel huis. Een kamer doe je op een middag zelf, een garage met het gezin in een weekend, een heel huis plan je over maanden met een lijst. De verbeterweg groeit mee met de klus.',
          ],
          ask: ['r3'],
        },
      ],
      said: 'Wat je hoort in projecten: “We weten wat het probleem is, laten we gewoon aan de oplossing beginnen.”',
      recall: [
        {
          q: 'Welk resultaat moet de fase meten opleveren voordat de fasepoort wordt gepasseerd?',
          options: [
            'Een lijst met oorzaken waar het verlies zit, de grootste bovenaan',
            'Een doel in getallen en een afgesproken scope',
            'Een test op kleine schaal die laat zien dat het getal beweegt',
            'Een nulmeting met een vaste definitie, bron en periode',
          ],
          answer: 'Een nulmeting met een vaste definitie, bron en periode',
          why: 'Meten levert de nulmeting; zonder haar kun je later niet zeggen of iets is verbeterd. De oorzakenlijst hoort bij analyseren, het doel bij definiëren en de test bij verbeteren.',
        },
        {
          q: 'Een team heeft de offertetijd van 6 naar 3,4 dagen gebracht en wil sluiten. De teamleider zegt: “Het werkt, borgen is overbodig.” Wat is je antwoord?',
          options: [
            'Zonder eigenaar, vaste meting en afspraken zakt het getal terug zodra de aandacht weg is',
            'De test van drie weken is te kort; borgen is extra tijd om de oplossing te bewijzen',
            'Borgen is extra tijd om de verbetering nog verder naar 3 dagen te brengen',
            'Borgen is nodig zodat de sponsor een extra besluitmoment over het budget krijgt',
          ],
          answer: 'Zonder eigenaar, vaste meting en afspraken zakt het getal terug zodra de aandacht weg is',
          why: 'Een verbetering zonder eigenaar en meting verdwijnt vaak weer; dat is waarom borgen een eigen fase is. De test hoort bij verbeteren en een extra besluitmoment of verdere winst is niet het doel.',
        },
        {
          q: 'Een offerte duurt gemiddeld 6 werkdagen, waarvan 4 wachten op de technische controle. Na de verbetering wacht ze nog 1 dag op die controle; de rest blijft gelijk. Hoeveel werkdagen duurt de offerte nu gemiddeld?',
          number: 3,
          tolerance: 0.1,
          unit: 'werkdagen',
          why: 'De rest was 6 − 4 = 2 dagen. Nu 2 + 1 = 3 werkdagen.',
          hint: 'Alleen het wachten op de controle verandert. Bepaal eerst hoeveel dagen niet uit wachten bestond.',
        },
        {
          q: 'Een manager wil één afdeling binnen één werkweek laten verbeteren, met de mensen die er werken. Welke verbeterweg past bij die maat?',
          options: [
            'Een DMAIC-project van enkele maanden met een nulmeting van vier weken',
            'Een A3 van één eigenaar die er enkele weken over doet',
            'Een PRINCE2-project met vijf gates en een stuurgroep',
            'Een kaizenevent van drie dagen met het team',
          ],
          answer: 'Een kaizenevent van drie dagen met het team',
          why: 'Maat en duur bepalen de weg: een paar dagen en één gebied is een kaizenevent; een A3 is voor één eigenaar in weken, DMAIC voor een vaste structuur over maanden.',
        },
        {
          q: 'Een team ziet dat offertes gemiddeld 6 werkdagen duren. Hoe vind je in de fase Analyseren waar het verlies zit?',
          options: [
            'Je vraagt het team om overal sneller te werken',
            'Je test een nieuw systeem op de hele offertestroom tegelijk',
            'Je telt waar een offerte wacht',
            'Je zet een weekgrafiek neer met een eigenaar',
          ],
          answer: 'Je telt waar een offerte wacht',
          why: 'In Analyseren zoek je waar het verlies zit, bijvoorbeeld door te tellen waar het werk wacht. Een nieuw systeem testen hoort bij Verbeteren, de weekgrafiek bij Borgen.',
        },
        {
          kind: 'all',
          q: 'Het team zit bij een fasepoort met de sponsor. Welke dingen horen daar thuis? Kies alle juiste antwoorden.',
          options: ['Wie heeft er gefaald in deze fase?', 'Wat weten we nu, en wat is het getal?', 'Gaan we door, of stoppen we?', 'Wat is de volgende stap?'],
          answers: ['Wat weten we nu, en wat is het getal?', 'Gaan we door, of stoppen we?', 'Wat is de volgende stap?'],
          why: 'Een fasepoort is een gesprek over wat je weet, of je doorgaat en wat de volgende stap is. Het is geen examen waarin iemand wordt beoordeeld.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'Koppel elke fase aan wat het team bij de offerte deed.',
          pairs: [
            ['Definiëren', 'Het doel vastleggen: 80% binnen 3 werkdagen'],
            ['Meten', 'Veertig offertes over vier weken tellen'],
            ['Analyseren', 'Zoeken waar een offerte wacht'],
            ['Borgen', 'Een weekgrafiek met een eigenaar neerzetten'],
          ],
          why: 'Elke fase heeft haar eigen werk: het doel vastleggen, meten, het verlies zoeken en de verbetering vasthouden.',
        },
      ],
      situation: {
        scene: 'Je zit bij een toeleverancier. De salesmanager zegt: “We weten dat de technische controle het probleem is. Neem er gewoon een tweede engineer bij.” Je hebt nog geen enkele meting.',
        ask: 'Wat zeg je?',
        model: '“Misschien heeft u gelijk, en dan is dit snel opgelost. Ik wil eerst vier weken tellen waar offertes wachten, anders betalen we een engineer voor een gok. Als het inderdaad de controle is, heeft u het bewijs en het budget. Is het iets anders, dan hebben we een duur gat gedicht.”',
        rubric: [
          'Neemt de intuïtie van de manager serieus',
          'Vraagt om een korte meting vóór de oplossing',
          'Noemt het risico van een dure gok',
        ],
        pushback: {
          lines: [
            '“Vier weken meten? Dat is een maand waarin de klant blijft klagen.”',
            '“Ik heb jaren ervaring, ik weet waar het zit.”',
          ],
          model: '“Dat begrijp ik, en uw ervaring helpt me om gericht te meten. Als we de wachttijd per stap tellen, hebben we na twee weken al een eerste beeld. Zit het bij de controle, dan start de oplossing met bewijs. Tot die tijd kunt u de klant een datum noemen waar u achter staat.”',
          rubric: ['Erkent de druk van de klant', 'Gebruikt de ervaring van de manager', 'Biedt een kortere eerste meting aan'],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat elke DMAIC-fase oplevert en waarom je niet meteen aan een oplossing begint.',
      terms: [
        {
          term: 'Projectdefinitie',
          def: 'De korte afspraak aan het begin van DMAIC over probleem, doel in getallen, scope, team en datum.',
        },
        {
          term: 'Nulmeting',
          def: 'De gemeten prestatie vóór de verandering, met een vaste definitie, bron en periode.',
        },
        {
          term: 'Fasepoort',
          def: 'Een kort besluitmoment aan het eind van een fase: klopt het en gaan we door?',
        },
        {
          term: 'Borgen',
          def: 'Zorgen dat een verbetering blijft werken, met eigenaar, vaste meting en afspraken in het dagelijkse werk.',
        },
      ],
    },
    {
      id: 'pm.approach.choose',
      gist: 'Kies de methode met vijf vragen over oplossing, eisen, data, team en contract; vaak is een hybride vorm het antwoord.',
      title: 'De methode kiezen voor dit project',
      pre: [
        {
          q: 'Een netbeheerder wil een app voor de planning van monteurs. Gebruikers weten niet precies wat ze nodig hebben, het team is vast en het contract is een raamovereenkomst zonder vaste scope. Welke aanpak past?',
          options: [
            'Een volledig ontwerp vooraf maken, goedkeuren en daarna bouwen met een vaste einddatum',
            'Korte rondes waarin monteurs elke keer iets werkends beoordelen',
            'Een stage-gate met het ontwerp vooraf en korte rondes pas bij de bouw',
            'Een DMAIC-project met vier weken meting van de huidige planning van monteurs',
          ],
          answer: 'Korte rondes waarin monteurs elke keer iets werkends beoordelen',
          why: 'Onbekende oplossing, bewegende eisen en een contract zonder vaste scope wijzen naar korte rondes. Een ontwerp vooraf past bij een bekende oplossing; de hybride stage-gate lost het onbekende te laat op.',
        },
      ],
      parts: [
        {
          id: 'five',
          title: 'Vijf vragen vooraf',
          teach: [
            'Een netbeheerder wil een app voor de planning van monteurs. De gebruikers weten niet precies wat ze nodig hebben, het team is vast en het contract is een raamovereenkomst zonder vaste scope. Welke aanpak past? Dat bepalen vijf vragen, de keuzecriteria (selection criteria). Hoe duidelijk is de oplossing? Hoe duidelijk zijn de eisen? Bestaat er data over het probleem? Is het team vast of geleend, dus deels beschikbaar? Wat legt het contract vast, zoals scope en prijs?',
            'DMAIC blijft de ruggengraat van de route. De keuze gaat over hoe je binnen de fase Improve werkt: voorspellend, in sprints of hybride. Stel de vijf vragen aan de sponsor en het team, en schrijf de antwoorden op.',
          ],
          why: [
            'Een methode is een antwoord op een soort onzekerheid. De vijf vragen meten die onzekerheid: wat weet je al van de oplossing, de eisen, de data, het team en het contract? Pas dan kun je kiezen.',
            'De fasen van DMAIC zijn vragen, geen werkwijze. Hoe je de oplossing bouwt of test, kan op verschillende manieren, en die keuze hangt af van wat je weet.',
          ],
          simpler: [
            'Denk aan een huisarts die eerst vragen stelt voordat hij een behandeling kiest: sinds wanneer, waar, hoe erg. Vijf vragen over het project doen hetzelfde: ze laten zien wat je weet en wat nog onduidelijk is, en daarna kies je de aanpak.',
            'Denk aan een vaste route naar een vakantiebestemming. Je komt langs dezelfde plaatsen, maar of je rijdt, vliegt of de trein neemt, hangt af van het weer en de bagage. DMAIC is de route, de methode het vervoermiddel in het laatste stuk.',
          ],
          ask: ['r3'],
        },
        {
          id: 'read',
          title: 'De antwoorden lezen',
          teach: [
            'Lees de antwoorden samen. Onduidelijke oplossing en eisen die nog bewegen wijzen naar korte rondes (agile). Een bekende oplossing, vaste eisen en een vast contract wijzen naar voorspellend. Een verbeterproject met een getal dat je kunt meten wijst naar DMAIC; bij veel data komt er Six Sigma-statistiek bij.',
            'Eén eigenaar, één gebied en een paar weken wijzen naar een A3 of kaizenevent. Een A3 is een verbeterrapport op één blad, een kaizenevent een team dat een gebied in een paar dagen verbetert. Een geleend team vraagt om weinig vaste overleggen en duidelijke weekafspraken.',
          ],
          why: [
            'Elk antwoord zegt iets over hoeveel je al weet. Weet je weinig, dan loont snel proberen en bijstellen. Weet je veel, dan loont vooraf uitdenken, omdat bijstellen dan alleen geld kost.',
            'Een klein probleem met één eigenaar heeft geen grote structuur nodig. En wie maar deels beschikbaar is, kan niet elke dag aan tafel zitten, dus werk je met vaste weekafspraken.',
          ],
          simpler: [
            'Denk aan het kiezen van een route. Ken je de weg, dan volg je de kaart. Ken je hem niet, dan rijd je een stukje en kijk je opnieuw. Wie veel weet, plant vooraf; wie weinig weet, probeert en past aan.',
            'Denk aan een buurtactie. Eén buurtbewoner met een klein klusje pakt het zelf aan, en een groep vrijwilligers die alleen op zaterdag kan, spreekt een vast uur af. De opzet past bij wie er is en hoe groot de klus is.',
          ],
          pictures: [
            {
              id: 'pm.approach.choose.map',
              alt: 'Tabel die antwoorden op de vijf keuzevragen koppelt aan de aanpak waar ze naar wijzen.',
            },
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'hybrid',
          title: 'Hybride, geen compromis',
          teach: [
            'Vaak is het antwoord een hybride vorm (hybrid form). Stel: een fabrikant bouwt hardware met vaste leveringen van leveranciers, maar de software eromheen is nog niet uitgedacht. Voor de hardware plan je vooraf, voor de software werk je in korte rondes. Een ander voorbeeld is een DMAIC-project met een kaizenevent in de fase Verbeteren.\n\nHybride is geen halfslachtig compromis. Je geeft elk deel de aanpak die bij dat deel past, en je maakt duidelijk waar de grens loopt.',
          ],
          why: [
            'Een project bestaat uit delen die verschillen in wat je weet. Eén aanpak voor alles maakt een deel te strak of te los, dus je past de aanpak per deel aan.',
          ],
          simpler: [
            'Denk aan een verbouwing waarbij de muren volgens een tekening worden gezet, maar de inrichting je al doende bepaalt. Voor het ene deel gebruik je de bouwtekening, voor het andere probeer je meubels uit. Je kiest per onderdeel en je weet waar de grens ligt.',
          ],
          ask: ['r1'],
        },
        {
          id: 'imposed',
          title: 'Als de klant al heeft gekozen',
          teach: [
            'De uitzondering: de klant heeft de methode al gekozen, een opgelegde methode (imposed method). Vecht daar niet tegen. Vraag wat vastligt, zoals gates en sjablonen, en wat vrij is, namelijk hoe het team binnen de kaders werkt.',
          ],
          why: [
            'Een klant heeft redenen voor zijn methode: rapportage, audit, vergelijkbaarheid. Daar win je niets door tegen te strijden, maar binnen de kaders is meestal ruimte, en wie die vindt houdt vertrouwen én beweegt toch.',
          ],
          simpler: [
            'Denk aan een huis in een wijk met huisregels over de kleur van de gevel. Je vecht niet over de kleur, je vraagt wat de regels zijn, en binnen die regels richt je de tuin zo in als jij wilt.',
          ],
          ask: ['r2'],
        },
        {
          id: 'people',
          title: 'De mensenkant',
          teach: [
            'De beste methode is die waar sponsor en team zich aan houden. Een voorspellende aanpak die niemand volgt, is slechter dan een lichte aanpak die wel wordt gebruikt.\n\nEen scherpe vraag aan jezelf: “Welke twee antwoorden op de vijf vragen wegen hier het zwaarst, en wat zou me van gedachten doen veranderen?” Zo kun je je keuze ook uitleggen aan een kritische sponsor.',
          ],
          why: [
            'Een methode werkt alleen via gedrag: mensen die haar volgen. Wat mensen niet gebruiken, levert niets op, hoe goed het ook is ontworpen.',
          ],
          simpler: [
            'Denk aan een dieetschema van tien pagina’s dat niemand volhoudt, tegenover een simpel regeltje dat wel lukt. Het simpele regeltje wint. Een methode telt pas als de mensen die ermee werken haar echt gebruiken.',
          ],
          ask: ['r4'],
        },
        {
          id: 'example',
          title: 'Drie cases, drie keuzes',
          example: {
            kind: 'faded',
            text: 'Drie cases bij drie klanten.\n\n1. Een netbeheerder wil een app voor de planning van monteurs. Gebruikers weten niet precies wat ze willen, het team is vast, het contract is een raamovereenkomst zonder vaste scope.\n2. Een maakbedrijf vervangt een transportband volgens een vast ontwerp, met een vaste prijs en een vaste einddatum.\n3. Een fabriek heeft al een jaar 8% uitval op een lijn; de machine logt elke seconde data.',
            ask: 'Welke familie kies je per case, en op welke twee antwoorden baseer je dat?',
            reveal: '1. Korte rondes (agile): onbekende oplossing en eisen die nog bewegen, en een contract zonder vaste scope laat dat toe. 2. Voorspellend: bekende oplossing en een vast contract; wel korte rondes voor de inregeling en de training van operators, dus licht hybride. 3. DMAIC: terugkerend probleem met veel data; een kaizenevent kan in de fase Verbeteren zitten. Bij elke case schrijf je de twee zwaarste antwoorden op en wat je zou laten veranderen.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat je hoort in projecten: “We doen altijd hetzelfde, dus dit project ook.”',
      recall: [
        {
          q: 'Je loopt de vijf keuzevragen langs voor een project bij een maakbedrijf. Welke combinatie van antwoorden pleit voor een voorspellende aanpak?',
          options: [
            'Bekende oplossing, vaste eisen en een contract met vaste scope',
            'Bekende oplossing, eisen die nog bewegen en een geleend team',
            'Onbekende oplossing, veel data over het probleem en een vast team',
            'Bekende oplossing, vaste eisen en een contract zonder vaste scope',
          ],
          answer: 'Bekende oplossing, vaste eisen en een contract met vaste scope',
          why: 'Als er weinig te leren valt en veel vastligt, loont een vooraf gemaakt plan. Bewegende eisen of een contract zonder vaste scope halen de zekerheid weg waarop voorspellend werken rust.',
        },
        {
          q: 'Een fabrikant bouwt hardware met vaste leveringen van leveranciers, maar de software eromheen is nog niet uitgedacht. Een sponsor noemt mengen halfslachtig. Wat is je antwoord?',
          options: [
            'Een mengvorm is voor de klant goedkoper dan één aanpak afzonderlijk',
            'Elk deel krijgt de aanpak die erbij past en je maakt duidelijk waar de grens loopt',
            'Je neemt het gemiddelde van beide aanpakken, zodat het risico wordt verdeeld',
            'Je legt alleen de mijlpalen vast en laat de rest aan het team over',
          ],
          answer: 'Elk deel krijgt de aanpak die erbij past en je maakt duidelijk waar de grens loopt',
          why: 'Hybride gaat om passen per onderdeel, niet om het midden zoeken: vaste leveringen voorspellend, de onzekere software in korte rondes. Een gemiddelde of alleen mijlpalen laat het team zonder aanpak voor het onzekere deel.',
        },
        {
          kind: 'best',
          q: 'Een klant heeft PRINCE2 opgelegd, maar jouw team heeft korte feedbackrondes nodig. Wat is de beste eerste vraag?',
          options: [
            'Of de klant bereid is de methode voor dit project te vervangen',
            'Welke onderdelen van de methode ze echt gebruiken en welke je kunt weglaten',
            'Wat ligt vast, zoals gates en sjablonen, en wat is vrij voor het team',
            'Wie in de organisatie de methode heeft ingevoerd en waarom',
          ],
          answer: 'Wat ligt vast, zoals gates en sjablonen, en wat is vrij voor het team',
          close: 'Welke onderdelen van de methode ze echt gebruiken en welke je kunt weglaten',
          why: 'Binnen een opgelegde methode zoek je eerst de ruimte die er wél is: wat vastligt en wat vrij is. “Welke onderdelen gebruiken jullie echt?” is ook sterk en wint als de klant zelf al zegt dat ze de methode losjes toepast.',
        },
        {
          q: 'Je bereidt een uitleg voor een sponsor voor over je methodekeuze. Welke van deze vragen hoort níét bij de vijf keuzecriteria?',
          options: [
            'Hoe duidelijk zijn de eisen op dit moment?',
            'Is het team vast of geleend van andere afdelingen?',
            'Hoe goed ken je zelf de methode?',
            'Wat legt het contract vast aan scope en prijs?',
          ],
          answer: 'Hoe goed ken je zelf de methode?',
          why: 'De vijf criteria zijn oplossing, eisen, data, team en contract. De keuze volgt uit het project, niet uit hoe goed je een methode kent.',
        },
        {
          q: 'Een sponsor vindt dat je voorgestelde aanpak te licht is voor een project van tien weken. Wat is je sterkste argument?',
          options: [
            'Een zwaardere aanpak geeft de sponsor meer gelegenheid om bij te sturen',
            'Een lichte aanpak die het team en de sponsor echt gebruiken, werkt beter dan een zware die niemand volgt',
            'Een lichte aanpak is goedkoper, en kosten tellen zwaarder dan het resultaat',
            'Een lichte aanpak past bij een klein team, ook als de sponsor er anders over denkt',
          ],
          answer: 'Een lichte aanpak die het team en de sponsor echt gebruiken, werkt beter dan een zware die niemand volgt',
          why: 'De beste methode is die waar sponsor en team zich aan houden. Een zware aanpak die niemand volgt, levert minder op dan een lichte die wel wordt gebruikt.',
        },
        {
          kind: 'match',
          q: 'Koppel elke case uit het voorbeeld aan de aanpak die erbij past.',
          pairs: [
            ['App voor de planning van monteurs', 'Korte rondes (agile)'],
            ['Transportband met een vast ontwerp en een vaste prijs', 'Voorspellend'],
            ['Een jaar 8% uitval met veel data', 'DMAIC'],
          ],
          why: 'Onbekende oplossing en bewegende eisen wijzen naar korte rondes, een bekende oplossing met vast contract naar voorspellend, en een meetbaar probleem met veel data naar DMAIC.',
        },
      ],
      practice: [
        {
          kind: 'all',
          q: 'Je loopt de vijf vragen langs voor een nieuw project. Welke antwoorden wijzen naar korte rondes? Kies alle juiste antwoorden.',
          options: ['Een bekende oplossing', 'Een onduidelijke oplossing', 'Een vast contract met vaste scope', 'Eisen die nog bewegen', 'Een geleend team'],
          answers: ['Een onduidelijke oplossing', 'Eisen die nog bewegen'],
          why: 'Een onduidelijke oplossing en eisen die nog bewegen wijzen naar korte rondes. Een bekende oplossing en een vast contract wijzen naar voorspellend; een geleend team vraagt om weinig vaste overleggen.',
        },
      ],
      situation: {
        scene: 'Je zit bij een maakbedrijf. De sponsor zegt: “Wij doen alles met Six Sigma, dus dit project ook.” Het gaat om een nieuw bestelportaal voor klanten, waarvan niemand weet hoe het eruit moet zien.',
        ask: 'Wat zeg je?',
        model: '“Six Sigma is sterk als we een terugkerend probleem met data hebben. Hier weten we nog niet wat klanten willen zien, dus ik stel voor dat we korte rondes met een paar klanten doen. Voor uw rapportage koppel ik dat aan de vaste fasen, zodat uw eigen taal blijft kloppen. Zo kunt u het aan het bestuur uitleggen.”',
        rubric: [
          'Waardeert de methode van de klant',
          'Legt uit waarom deze situatie een andere aanpak vraagt',
          'Verbindt het aan de taal van de klant',
        ],
        pushback: {
          lines: [
            '“Mijn collega’s snappen dan niet meer wat we doen.”',
            '“Een uitzondering voor jou, en morgen wil iedereen er een.”',
          ],
          model: '“Dan houden we uw begrippen, zoals fase en eindrapport, en vullen we ze met korte rondes. Het is geen uitzondering maar een regel met een voorwaarde: waar de oplossing onbekend is, werken we in rondes. Ik schrijf op wanneer dat geldt, dan kan iedereen het toepassen.”',
          rubric: [
            'Behoudt de woorden van de klant',
            'Maakt van de uitzondering een regel met voorwaarde',
            'Biedt iets op papier aan',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je met vijf vragen de methode voor een project kiest.',
      terms: [
        {
          term: 'Keuzecriteria',
          def: 'De vragen waarmee je bepaalt welke aanpak bij een project past, zoals duidelijkheid van oplossing en eisen.',
        },
        {
          term: 'Hybride vorm',
          def: 'Een combinatie van aanpakken waarin elk deel van het project de werkwijze krijgt die erbij past.',
        },
        {
          term: 'Opgelegde methode',
          def: 'Een methode die de klant al heeft gekozen en die je moet volgen.',
        },
      ],
    },
    {
      id: 'pm.approach.translate',
      gist: 'Vertaal tussen methoden zonder de kern te verliezen, pas openlijk aan, en ontmasker methodetheater met de vraag welk besluit een document nam.',
      title: 'Werken in de methode van de klant',
      pre: [
        {
          q: 'De klant eist een “PRINCE2-project” voor werk dat korte feedbackrondes nodig heeft. Wat is een goede eerste reactie?',
          options: [
            'Vragen wat verplicht is en laten zien hoe de rondes als werkpakketten in de fasen passen',
            'Voorstellen de rondes als aparte agile aanpak naast het PRINCE2-project te laten lopen',
            'PRINCE2 volgen zoals voorgeschreven en de feedback van de operators bewaren tot de sluiting',
            'Uitleggen waarom PRINCE2 niet past en een lichtere methode voorstellen',
          ],
          answer: 'Vragen wat verplicht is en laten zien hoe de rondes als werkpakketten in de fasen passen',
          why: 'Je vertaalt tussen hun methode en wat het werk nodig heeft, zonder te vechten: elke fase wordt een reeks rondes met de gate van het PMO erbovenop. Een parallelle aanpak of een uitgestelde feedback laat de methode en het werk uit elkaar lopen.',
        },
      ],
      parts: [
        {
          id: 'language',
          title: 'Vertalen tussen methoden',
          teach: [
            'Een fabriek vraagt een “PRINCE2-project” om de ploegenoverdracht te verbeteren, maar de operators moeten om de twee weken meedenken. Dat lijkt te botsen. Vaak is het een taalprobleem: “wij doen PRINCE2” of “wij doen agile” is een taal en een set sjablonen.',
            'Jouw werk is vertalen tussen methoden (translating between methods) zonder de kern te verliezen: een statusrapport van de klant is een sprintoverzicht in andere woorden, een fase is een reeks rondes met een besluit aan het eind. Gebruik hun woorden; een eigen begrippenset kost je vertrouwen.',
          ],
          why: [
            'Methoden rusten op dezelfde basis: werk plannen, uitvoeren, controleren en besluiten. Ze geven het andere namen, waardoor ze lijken te botsen terwijl de inhoud overeenkomt.',
            'Mensen vertrouwen wie hun woorden gebruikt. Een eigen set termen laat de klant vertalen, en dat kost moeite en maakt jou tot de buitenstaander.',
          ],
          simpler: [
            'Denk aan twee mensen die over hetzelfde gerecht praten, de een in het Nederlands en de ander in het Frans. Ze lijken het oneens, maar ze bedoelen hetzelfde. Een methode is vaak een andere taal voor dezelfde dingen.',
            'Denk aan een gast in een vreemd land die de lokale woorden voor brood en bus leert. Hij wordt sneller geholpen dan wie in zijn eigen taal blijft praten. Zo gebruik je bij een klant diens termen, terwijl jij weet wat erachter zit.',
          ],
          ask: ['r4'],
        },
        {
          id: 'tailor',
          title: 'Openlijk aanpassen',
          teach: [
            'Pas de methode openlijk aan (tailoring). PMI, de organisatie achter de PMBOK Guide, bouwt die op principes (principles) en prestatiedomeinen en biedt processen alleen als leidraad om aan te passen. PeopleCert, de beheerder van PRINCE2, legt in de nieuwste versie meer nadruk op aanpassen, mensen en duurzaamheid.\n\nJe kunt dus zeggen: “Het raamwerk zelf vraagt om afstemming op dit project.” Dat is een sterker argument dan “ik doe het liever anders”.',
          ],
          why: [
            'Een methode die zelf om aanpassing vraagt, geeft je een argument dat niet van jou komt. Dat haalt de persoonlijke voorkeur uit de discussie en laat zien dat je de methode juist serieus neemt.',
          ],
          simpler: [
            'Denk aan een recept dat zelf zegt: proef en pas de kruiden aan naar smaak. Wie dan de zout- en pepermaat verandert, volgt het recept juist. Zo vraagt een methodeboek zelf om aanpassing: wie aanpast, volgt de bedoeling.',
          ],
          ask: ['r3'],
        },
        {
          id: 'theatre',
          title: 'Methodetheater ontmaskeren',
          teach: [
            'Let op methodetheater (method theatre): sjablonen zijn ingevuld, gates zijn gehaald, maar er worden geen besluiten genomen. Signalen: het statusrapport verandert nooit, elke gate wordt zonder discussie goedgekeurd, niemand leest de risicolijst, en de echte besluiten vallen buiten de vergadering.',
            'Een toetsvraag voor elk document: “Welk besluit is hierdoor genomen of voorkomen?” Is er geen antwoord, dan is het theater.',
          ],
          why: [
            'Een document bestaat om een besluit mogelijk te maken. Reageert niemand erop, dan is de vorm losgekomen van de reden en kost het alleen tijd.',
            'De vraag dwingt elk document te verdedigen met een gevolg. Een document dat geen besluit nam of voorkwam, had even goed niet kunnen bestaan.',
          ],
          simpler: [
            'Denk aan een brandoefening waarbij iedereen het formulier invult maar niemand de uitgang kiest. Het vinkje staat er, het doel is weg. Zo werkt methodetheater: alles ziet er in orde uit, maar er wordt niets besloten.',
            'Denk aan een zolder vol dozen. Bij elke doos vraag je: heb ik dit het afgelopen jaar gebruikt? Een document dat geen besluit voedde, is zo’n doos die je net zo goed weg kunt doen.',
          ],
          ask: ['r0', 'r1', 'c0'],
        },
        {
          id: 'pmo',
          title: 'Het PMO leest ook jou',
          teach: [
            'Een PMO (project management office, de afdeling van de klant die projecten ondersteunt en controleert) dat om certificaten vraagt, laat zien hoe je wordt beoordeeld: ook op taal en naleving, niet alleen op resultaat. Dat is geen belediging, het is informatie. Toon je vakmanschap in hun woorden en laat daarnaast resultaten zien.\n\nWie certificaten ziet als bewijs van gedrag, vergist zich; wie ze negeert, mist hoe de organisatie je leest.',
          ],
          why: [
            'Een organisatie die veel mensen moet beoordelen, kan niet bij iedereen meekijken. Ze vertrouwt daarom op wat zichtbaar en controleerbaar is: taal, papieren en naleving. Dat zegt iets over haar werkwijze, niet over jouw kwaliteit.',
          ],
          simpler: [
            'Denk aan een sollicitatie waarbij de werkgever naar je diploma’s vraagt. Dat betekent niet dat hij je niet vertrouwt: zo leest hij je. Je laat je diploma’s zien in zijn termen en je laat daarna zien wat je kunt.',
          ],
          ask: ['r2'],
        },
        {
          id: 'experts',
          title: 'Puristen en praktijkmensen',
          teach: [
            'Wat experts bespreken: puristen zeggen dat een gemengde aanpak geen echte PRINCE2 meer is. Praktijkmensen vragen wat de sponsor en de auditor (iemand die controleert of het project volgens de regels is gedaan) nodig hebben om het project te kunnen uitleggen en verdedigen.\n\nEen scherpe vraag: “Als een auditor over een jaar dit project bekijkt, welke besluiten en bewijzen wil ik dan kunnen laten zien?” Daaruit volgt hoeveel van de methode je nodig hebt.',
          ],
          why: [
            'Een methode dient een doel: het project laten slagen en verantwoorden. De purist vraagt of het nog de methode is, de praktijkman of het doel gehaald wordt. De vraag naar de auditor verbindt die twee.',
          ],
          simpler: [
            'Denk aan een recept voor stamppot. De een zegt: hou je aan het recept, anders is het geen stamppot. De ander vraagt: smaakt het goed en kunnen we uitleggen wat erin zit? Voor een project telt de tweede vraag zwaarder, zeker als iemand later controleert.',
          ],
          ask: ['r5'],
        },
        {
          id: 'example',
          title: 'PRINCE2 met korte rondes',
          example: {
            kind: 'faded',
            text: 'Een fabriek vraagt een “PRINCE2-project” voor het verbeteren van de ploegenoverdracht op vier lijnen. De operators moeten om de twee weken zien en meedenken over de nieuwe overdracht. Het PMO verlangt een eindfaserapport en een highlight report (een korte statusmelding) per fase.',
            ask: 'Hoe voldoe je aan de methode van de klant en houd je de korte rondes?',
            reveal: 'Maak van elke fase een reeks rondes van twee weken: de fase houdt de gate van het PMO, de rondes zijn de werkpakketten erbinnen (kleine stukken werk met een eigen resultaat). Het highlight report is de samenvatting van de laatste ronde met wat de operators zagen en zeiden. Het eindfaserapport laat zien welke besluiten de rondes hebben gevoed. Gebruik hun termen, stel de operators voor als gebruikersgroep en vraag het PMO of ze een sjabloon van een pagina voor de rondes accepteren. Zo is de methode gevolgd en de feedback behouden.',
          },
          ask: ['r6'],
        },
      ],
      said: 'Wat je hoort in projecten: “We hebben alle sjablonen ingevuld en alle gates gehaald, dus het project is gezond.”',
      recall: [
        {
          q: 'Bij een klant zijn alle sjablonen ingevuld en de gates gehaald, maar het statusrapport verandert al maanden niet en niemand leest de risicolijst. Wat is hier aan de hand?',
          options: [
            'Een goed lopend project: de gates zijn gehaald en de sjablonen ingevuld',
            'Een project dat binnen de tolerantie blijft en dus niet hoeft bij te sturen',
            'Methodetheater: de vorm wordt afgewerkt zonder dat besluiten vallen',
            'Een PMO dat te weinig sjablonen vraagt voor de omvang van het project',
          ],
          answer: 'Methodetheater: de vorm wordt afgewerkt zonder dat besluiten vallen',
          why: 'Ingevulde sjablonen en gehaalde gates zonder besluiten is methodetheater. Binnen tolerantie blijven is iets anders: dan zijn de besluiten er niet nodig, maar zie je wel dat het rapport verandert.',
        },
        {
          q: 'Je wilt in een stuurgroepmap van twaalf documenten laten zien welke alleen voor de vorm bestaan. Welke vraag stel je bij ieder document?',
          options: [
            'Wie heeft het document als laatste goedgekeurd en wanneer?',
            'Past het document in het sjabloon van het PMO?',
            'Wordt het document door de stuurgroep gelezen vóór de vergadering?',
            'Welk besluit is hierdoor genomen of voorkomen?',
          ],
          answer: 'Welk besluit is hierdoor genomen of voorkomen?',
          why: 'Documenten bestaan om besluiten mogelijk te maken; is er geen besluit, dan is het theater. Gelezen worden is nog geen besluit nemen, en goedkeuring of sjabloon zeggen niets over wat het document deed.',
        },
        {
          q: 'Een PMO vraagt bij je start om je certificaten en een overzicht van de methoden die je kent. Hoe lees je dat?',
          options: [
            'Als wantrouwen: ze geloven niet dat je werk in een andere methode goed genoeg is',
            'Als bewijs dat resultaten voor hen minder tellen dan het diploma',
            'Als informatie: ze beoordelen je ook op hun taal en regels, naast je resultaten',
            'Als formaliteit die geen gevolg heeft voor hoe ze je werk beoordelen',
          ],
          answer: 'Als informatie: ze beoordelen je ook op hun taal en regels, naast je resultaten',
          why: 'Het is geen belediging maar informatie over hoe de organisatie je leest: ook op taal en naleving. Toon je vakmanschap in hun woorden en laat daarnaast resultaten zien.',
        },
        {
          q: 'Een PMO-medewerker zegt dat jouw aangepaste route “geen echte PRINCE2” meer is. Welk argument is het sterkst?',
          options: [
            'Dat de klant jou heeft ingehuurd om het beter te doen dan de methode',
            'Dat jouw route sneller is en daarom meer oplevert voor het budget',
            'Dat andere klanten van het adviesbureau dezelfde aanpassing accepteren',
            'Dat PMI en PeopleCert zelf vragen om aanpassing aan het project',
          ],
          answer: 'Dat PMI en PeopleCert zelf vragen om aanpassing aan het project',
          why: 'Je beroept je op de bron van de klant zelf in plaats van op je voorkeur: PMI en PeopleCert vragen om afstemming op het project. Sneller of door anderen geaccepteerd zijn argumenten over jou, niet over het raamwerk.',
        },
        {
          q: 'Het PMO van een klant werkt met fasen en gates. Hoe vertaal je een fase naar jouw werk in korte rondes?',
          options: [
            'Als één lange ronde zonder tussentijds besluit',
            'Als een extra sjabloon dat naast de rondes loopt',
            'Als een gate die je zelf mag overslaan als het team tevreden is',
            'Als een reeks rondes met een besluit aan het eind',
          ],
          answer: 'Als een reeks rondes met een besluit aan het eind',
          why: 'Een fase is in jouw taal een reeks rondes met een besluit aan het eind. Zo houdt de klant zijn gate en houd jij je rondes.',
        },
        {
          q: 'Een auditor bekijkt over een jaar dit project. Welke vraag helpt je nu bepalen hoeveel van de methode je nodig hebt?',
          options: [
            'Hoe snel kan ik de sjablonen invullen?',
            'Hoeveel gates heeft de klant liever dan nodig is?',
            'Welke onderdelen van de methode zijn het makkelijkst?',
            'Welke besluiten en bewijzen wil ik dan kunnen laten zien?',
          ],
          answer: 'Welke besluiten en bewijzen wil ik dan kunnen laten zien?',
          why: 'De auditor wil besluiten en bewijzen zien. Wat je daarvoor nodig hebt, bepaalt hoeveel van de methode je gebruikt, niet de snelheid of het gemak.',
        },
        {
          kind: 'all',
          q: 'Je past PRINCE2 aan voor een project met korte rondes. Welke dingen kloppen? Kies alle juiste antwoorden.',
          options: [
            'Een fase wordt een reeks rondes van twee weken',
            'De gate van het PMO vervalt',
            'Het highlight report vat de laatste ronde samen',
            'Het eindfaserapport laat zien welke besluiten de rondes voedden',
            'De operators gebruiken liever eigen termen dan die van het PMO',
          ],
          answers: [
            'Een fase wordt een reeks rondes van twee weken',
            'Het highlight report vat de laatste ronde samen',
            'Het eindfaserapport laat zien welke besluiten de rondes voedden',
          ],
          why: 'De fase houdt haar gate, de rondes zijn de werkpakketten erbinnen en de rapporten gebruiken de termen van het PMO. De gate vervalt dus niet en de operators krijgen geen eigen taal.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'Koppel elke term van de klant aan jouw taal.',
          pairs: [
            ['Statusrapport van de klant', 'Een sprintoverzicht in andere woorden'],
            ['Een fase', 'Een reeks rondes met een besluit aan het eind'],
            ['Een document waar niemand op reageert', 'Methodetheater'],
          ],
          why: 'Je vertaalt zonder de kern te verliezen: het rapport is een sprintoverzicht, de fase een reeks rondes, en een document zonder besluit is theater.',
        },
      ],
      situation: {
        scene: 'Je zit bij een maakbedrijf. Het PMO wil dat je een verbeterproject volgens PRINCE2 inricht. Het team werkt het liefst in korte rondes. Een collega-consultant zegt: “Doe gewoon wat je wilt, ze controleren het toch niet.”',
        ask: 'Wat doe je?',
        model: '“Ik doe niet alsof. Ik ga naar het PMO en laat zien hoe de rondes binnen hun fasen passen, in hun eigen woorden. Zo krijgen zij hun gates en rapporten, en het team behoudt de korte feedback. Als zij iets niet accepteren, weet ik dat voordat het een probleem wordt.”',
        rubric: [
          'Wijst het stiekem omzeilen af',
          'Brengt de rondes onder in de fasen van de klant',
          'Zorgt voor akkoord van het PMO vooraf',
        ],
        pushback: {
          lines: [
            '“Je maakt het onnodig ingewikkeld. Doe het zoals iedereen.”',
            '“Als het PMO ontdekt dat we afwijken, zitten we in de problemen.”',
          ],
          model: '“Juist daarom vertel ik het ze zelf. Open afwijken met hun toestemming is veilig, in het geheim afwijken niet. En het is niet ingewikkelder: de gates blijven, de rapporten blijven, alleen het werk ertussen gebeurt in rondes. Ik leg ze één A4 voor.”',
          rubric: [
            'Kiest openheid boven omzeilen',
            'Laat zien dat de kern van de methode blijft staan',
            'Maakt de volgende stap klein en concreet',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je in de methode van een klant werkt en toch de kern van je aanpak behoudt.',
      terms: [
        {
          term: 'Methodetheater',
          def: 'Sjablonen en gates worden afgewerkt zonder dat er besluiten worden genomen.',
        },
        {
          term: 'Vertalen tussen methoden',
          def: 'Je aanpak in de woorden en vormen van de methode van de klant weergeven zonder de kern te verliezen.',
        },
        {
          term: 'Principes',
          def: 'De grondregels waarop een raamwerk als de PMBOK Guide rust; processen en sjablonen volgen eruit.',
        },
      ],
    },
    {
      id: 'pm.approach.toolfamilies',
      gist: 'Een tool loont als hij meer oplevert dan hij kost; denk in toolfamilies per soort werk en kies de kleinste set.',
      title: 'Toolfamilies en wanneer een tool loont',
      pre: [
        {
          q: 'Een projectteam van vijf mensen houdt de takenlijst bij in Excel en mailt elke week een nieuwe versie rond. Wat is het eerste teken dat een tool zou lonen?',
          options: [
            'Twee mensen hebben dezelfde versie verbeterd en niemand weet welke geldt',
            'De lijst is langer dan tien regels geworden en leest minder prettig',
            'De sponsor wil een mooier overzicht van de takenlijst voor de stuurgroep',
            'Een collega raadt een bekend merk aan en vindt de versie in Excel verouderd',
          ],
          answer: 'Twee mensen hebben dezelfde versie verbeterd en niemand weet welke geldt',
          why: 'Versiechaos en dubbel werk zijn de echte kosten van een spreadsheet. Lengte, uiterlijk en een merk zeggen niets over wat de tool oplevert.',
        },
      ],
      parts: [
        {
          id: 'pays',
          title: 'Wanneer een tool loont',
          teach: [
            'Stel: vijf mensen houden de takenlijst bij in Excel en mailen elke week een nieuwe versie rond. Twee van hen verbeteren dezelfde versie en niemand weet welke geldt. Nu begint een tool te lonen: een tool is het waard als hij meer oplevert dan hij kost.\n\nEen spreadsheet is genoeg zolang je een lijst bijhoudt met een of twee mensen. Het wordt lastig zodra taken van elkaar afhangen, veel mensen tegelijk bijwerken of je achteraf moet laten zien wie wat wanneer deed (een controleerbare geschiedenis).',
          ],
          why: [
            'Een spreadsheet is een los bestand: elke bewerking maakt een nieuwe versie. Met een of twee mensen is dat te overzien, maar met meer mensen of afhankelijke taken lopen de versies snel uiteen.',
          ],
          simpler: [
            'Denk aan een boodschappenlijstje op de koelkast. Met twee mensen werkt pen en papier prima. Met tien huisgenoten die tegelijk iets willen toevoegen, ontstaat ruzie over wat er al op staat, en dan loont een gedeelde app.',
          ],
          ask: ['r0'],
        },
        {
          id: 'families',
          title: 'Zeven toolfamilies',
          teach: [
            'Denk in toolfamilies (tool families): een soort tool per soort werk. Spreadsheet, bijvoorbeeld Excel: lijsten en berekeningen. Planningstool (scheduling tool), bijvoorbeeld Microsoft Project of Smartsheet: taken met afhankelijkheden en data. Takenbord (task board), bijvoorbeeld Planner of Trello: kaarten in kolommen voor wie wat doet.\n\nDe namen zijn voorbeelden, geen aanbeveling.',
            'Backlog: een geordende lijst van werk dat nog moet gebeuren, bijvoorbeeld in Jira of Azure DevOps Boards. Documentatie en kennis: SharePoint, Teams, Loop of Confluence voor besluiten en afspraken. Samenwerkingsbord (whiteboard): een digitaal bord voor sessies, bijvoorbeeld Miro of Mural. Rapportage: Power BI laat cijfers zien die uit andere systemen komen.',
          ],
          why: [
            'Elk soort werk heeft een andere vorm: een lijst rekent, een planning bewaakt afhankelijkheden, een bord toont wie wat doet. Een tool die voor één vorm is gebouwd, is voor de andere vormen onhandig.',
            'Een backlog moet geordend blijven, besluiten moeten terug te vinden zijn, een sessie vraagt ruimte om samen te tekenen en cijfers komen uit andere bronnen. Elke eis vraagt een andere bouw.',
          ],
          simpler: [
            'Denk aan een keukenla. Een mes snijdt, een garde klopt, een schaar knipt kruiden. Met één mes kun je alles proberen, maar elk soort werk gaat sneller met het gereedschap dat daarvoor gemaakt is. Toolfamilies zijn die laden.',
            'Denk aan een gereedschapswinkel met afdelingen voor verf, hout en elektra. Je zoekt niet eerst een merk maar eerst de afdeling bij je klus. De families zijn die afdelingen, en de merken staan op de planken.',
          ],
          pictures: [
            {
              id: 'pm.approach.toolfamilies.map',
              alt: 'Tabel met de zeven toolfamilies, het soort werk dat elke familie doet en voorbeeldtools erbij.',
            },
          ],
          ask: ['r1', 'r4'],
        },
        {
          id: 'brands',
          title: 'Families en geen merken',
          teach: [
            'Waarom families en geen merken? Producten veranderen van naam, worden samengevoegd en verdwijnen; het werk dat ze doen blijft. Wie de familie kent, kan elke nieuwe tool in een minuut plaatsen: wat is zijn taak, wie voert in, wie leest mee?\n\nZo zie je ook bij een klant die iets heel anders gebruikt, snel wat het ding voor het project doet.',
            'Gereedschap dient alle fasen van de route. Een bord helpt in elke fase, een spreadsheet of Power BI laat in Measure de nulmeting zien, en een statistiekpakket heb je alleen nodig als het project Six Sigma-statistiek vraagt.',
          ],
          why: [
            'Een product is een verpakking, het werk is de inhoud. Verpakkingen wisselen door overnames en nieuwe namen, terwijl de vraag wie invult en wie meeleest dezelfde blijft.',
            'Elke fase vraagt een ander soort werk: vastleggen, meten, zoeken, testen, borgen. De tool volgt dat werk, niet andersom, dus dezelfde familie komt in meer dan één fase terug.',
          ],
          simpler: [
            'Denk aan een bezorgdienst. Het bedrijf kan van naam veranderen of worden overgenomen, maar je vraagt nog steeds wat er wordt gebracht, wie het aanneemt en wie het opent. Wie die vragen kent, plaatst elke nieuwe bezorger meteen.',
            'Denk aan een bouwplaats. Grondwerk, muren en dak zijn verschillende fasen, maar dezelfde waterpas en hamer komen in elke fase terug. De bouwvakker kiest gereedschap op soort werk, niet op fase.',
          ],
          ask: ['r3'],
        },
        {
          id: 'human',
          title: 'De mensenkant en de scherpe vraag',
          teach: [
            'Elke extra tool is een extra plek om bij te houden, en mensen vullen alleen in wat hen iets oplevert. Kies de kleinste set die het werk draagt.\n\nEen scherpe vraag voordat je een tool voorstelt: “Welke twee dingen gaan er beter door, en wie moet er elke week iets in zetten?” Kun je dat niet beantwoorden, dan is de spreadsheet nog genoeg.',
          ],
          why: [
            'Invullen kost tijd en levert de invuller zelf vaak niets op. Wat geen voordeel geeft, raakt achterop, en dan klopt de tool niet meer en vertrouwt niemand hem.',
          ],
          simpler: [
            'Denk aan een gezamenlijke lijst op de koelkast waar niemand iets van terugziet. Na een paar weken schrijft niemand er nog op. Een lijst die iedereen helpt, blijft bijgewerkt; een lijst die alleen controle dient, gaat dood.',
          ],
          ask: ['r5'],
        },
        {
          id: 'example',
          title: 'Excel tegenover een bord',
          example: {
            kind: 'worked',
            text: 'Hetzelfde project met 20 taken en 5 mensen, op twee manieren.\n\nIn Excel: een lijst met 20 regels en een kolom voor de eigenaar. Elke week gaat een nieuwe versie per mail rond; iedereen besteedt 12 minuten aan lezen en bijwerken. Soms hebben twee mensen dezelfde versie verbeterd.\n\nIn een bord in de stijl van Planner: dezelfde 20 kaarten, de eigenaar staat zichtbaar op de kaart, een kaart met een datum geeft vanzelf een melding, en er is één bron. Wat verandert: eigenaren zijn zichtbaar, meldingen vervangen mails, en niemand twijfelt nog over de laatste versie.',
          },
          ask: ['r2'],
        },
      ],
      said: 'Wat je hoort in projecten: “Welke versie is dit? Is dit de laatste?”',
      recall: [
        {
          q: 'Wanneer is een spreadsheet voor je projectlijst nog genoeg?',
          options: [
            'Zolang er geen afhankelijkheden of veel gelijktijdige bijwerkers zijn',
            'Zolang het project korter dan een jaar duurt en het team klein blijft',
            'Zolang de cijfers erin maandelijks door één persoon worden gecontroleerd',
            'Zolang het team in één gebouw zit en elkaar spreekt',
          ],
          answer: 'Zolang er geen afhankelijkheden of veel gelijktijdige bijwerkers zijn',
          why: 'Duur, sponsor en locatie zeggen weinig; afhankelijkheden, gelijktijdig bijwerken en een controleerbare geschiedenis zijn de signalen dat een tool gaat lonen.',
        },
        {
          q: 'Je wilt vrijdag met acht mensen een sessie houden waarin ze tegelijk plakbriefjes plaatsen en tekenen. Welke toolfamilie past?',
          options: [
            'Een planningstool met afhankelijkheden, zoals Microsoft Project',
            'Een takenbord met kolommen en kaarten, zoals Planner',
            'Een backlog met geordende items, zoals Jira',
            'Een samenwerkingsbord, zoals Miro of Mural',
          ],
          answer: 'Een samenwerkingsbord, zoals Miro of Mural',
          why: 'Een samenwerkingsbord is een digitaal bord waarop meerdere mensen tegelijk schrijven, tekenen en plakken. De andere drie bewaken taken, afhankelijkheden en werk dat nog moet gebeuren.',
        },
        {
          q: 'Vijf mensen besteden elke week 12 minuten aan het lezen en bijwerken van de nieuwe Excel-versie. Hoeveel uur per week is dat samen?',
          number: 1,
          tolerance: 0.05,
          unit: 'uur',
          why: '5 × 12 = 60 minuten, dus 1 uur per week.',
          hint: 'Vermenigvuldig het aantal mensen met de minuten en reken om naar uren.',
        },
        {
          q: 'Een collega zegt: “Leer gewoon de merken: Planner, Trello, Jira.” Waarom werkt denken in toolfamilies beter?',
          options: [
            'Producten veranderen van naam of verdwijnen, het werk dat ze doen blijft',
            'Per familie hoort één product dat de klant als standaard verwacht',
            'Merken verschillen zo sterk dat je ze niet kunt vergelijken',
            'Een klant kiest zijn tool toch op basis van het merk dat de adviseur noemt',
          ],
          answer: 'Producten veranderen van naam of verdwijnen, het werk dat ze doen blijft',
          why: 'Wie de familie kent, plaatst elke nieuwe tool in een minuut: wat is zijn taak, wie voert in, wie leest mee. De merknamen in de les zijn voorbeelden, geen aanbeveling en geen standaard.',
        },
        {
          kind: 'match',
          q: 'Koppel elke toolfamilie aan het werk dat zij doet.',
          pairs: [
            ['Spreadsheet', 'Lijsten en berekeningen'],
            ['Planningstool', 'Taken met afhankelijkheden en data'],
            ['Takenbord', 'Kaarten in kolommen voor wie wat doet'],
            ['Backlog', 'Een geordende lijst van werk dat nog moet gebeuren'],
          ],
          why: 'Elke familie is gebouwd voor één soort werk: de spreadsheet voor lijsten, de planningstool voor afhankelijkheden, het bord voor wie wat doet en de backlog voor werk dat nog moet gebeuren.',
        },
        {
          kind: 'all',
          q: 'Je wilt een extra tool voorstellen aan je team. Welke twee dingen zoek je eerst uit? Kies alle juiste antwoorden.',
          options: [
            'Welke merken de klant het bekendst vindt',
            'Welke twee dingen er beter door gaan',
            'Welke tool de meeste functies heeft',
            'Wie er wekelijks iets in moet zetten',
            'Of een collega al eens met de tool heeft gewerkt',
          ],
          answers: ['Welke twee dingen er beter door gaan', 'Wie er wekelijks iets in moet zetten'],
          why: 'Een tool loont als hij iets oplevert en iemand hem bijhoudt. Het merk, het aantal functies en eerdere ervaring van een collega zeggen daar niets over.',
        },
      ],
      situation: {
        scene: 'Je zit bij een maakbedrijf. De projectsponsor zegt: “We hebben een tool nodig voor dit project. Welk pakket is het beste?” Het team is zes mensen, het project duurt drie maanden en tot nu toe werken ze met een lijst.',
        ask: 'Wat zeg je?',
        model: '“Goede vraag. Ik wil eerst weten wat er nu misgaat met de lijst: versies, vergeten taken, of wie wat doet? Een bord met eigenaren en data lost dat vaak op, en dat is een kleine stap. Als daarna blijkt dat taken van elkaar afhangen, kijken we naar een planningstool. Zo betaalt u niet voor meer dan nodig.”',
        rubric: [
          'Vraagt eerst welk probleem de tool moet oplossen',
          'Stelt de kleinste stap voor',
          'Noemt een duidelijk moment om op te schalen',
        ],
        pushback: {
          lines: [
            '“Het bestuur vindt een bord te licht. We moeten professioneel overkomen.”',
            '“Straks moeten we toch overstappen, dan kunnen we beter meteen het grote pakket nemen.”',
          ],
          model: '“Professioneel zit in duidelijke eigenaren en data, niet in het pakket. Een groot pakket vraagt een maand inrichten en training, en daarna vullen mensen het niet in. Ik stel voor dat we nu klein beginnen en bij een vooraf afgesproken signaal opschalen. Dat is goedkoper en we leren wat we echt nodig hebben.”',
          rubric: [
            'Verplaatst professioneel van pakket naar werkwijze',
            'Noemt de verborgen kosten van een groot pakket',
            'Stelt een afgesproken opschaalsignaal voor',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wanneer een tool loont en welke toolfamilies je onderscheidt.',
      terms: [
        {
          term: 'Toolfamilie',
          def: 'Een soort tool voor een soort werk, zoals planning, takenbord of rapportage, los van het merk.',
        },
        {
          term: 'Takenbord',
          def: 'Een bord met kaarten in kolommen waarop zichtbaar is wie welke taak heeft en hoe ver die is.',
        },
        {
          term: 'Planningstool',
          def: 'Software voor taken met afhankelijkheden en data, waarmee je een planning berekent en bewaakt.',
        },
        {
          term: 'Backlog',
          def: 'Een geordende lijst van werk dat nog gedaan moet worden, met het belangrijkste bovenaan.',
        },
        {
          term: 'Samenwerkingsbord',
          def: 'Een digitaal bord waarop meerdere mensen tegelijk schrijven, tekenen en plakken tijdens een sessie.',
        },
      ],
    },
    {
      id: 'pm.approach.board',
      gist: 'Richt een bord in naar het werk, en geef elke kaart een eigenaar, een datum en een klaar-criterium; bespreek in het overleg alleen wat achterloopt.',
      title: 'Een takenbord inrichten in het eerste uur',
      pre: [
        {
          q: 'Je richt in het eerste uur een takenbord in voor een team van vijf met 24 taken. Waarnaar maak je de kolommen?',
          options: [
            'Naar de teamleden, een kolom per persoon zodat ieder zijn eigen werk ziet',
            'Naar de maanden van het project, van start tot overdracht',
            'Naar de prioriteit van de taken, van hoog naar laag',
            'Naar het werk, zoals voorbereiden, uitvoeren en wachten op de klant',
          ],
          answer: 'Naar het werk, zoals voorbereiden, uitvoeren en wachten op de klant',
          why: 'Kolommen op werk tonen waar het vastzit, bijvoorbeeld in Wachten op klant. Kolommen op mensen verbergen overbelasting; maanden en prioriteit zeggen niets over de stroom van het werk.',
        },
      ],
      parts: [
        {
          id: 'buckets',
          title: 'Buckets volgen het werk',
          teach: [
            'Stel: je team van vijf heeft 24 taken en je maakt een kolom per collega. Is er dan iemand twee weken weg, dan staat zijn werk in een kolom waar niemand naar kijkt. Beter is een bord in de stijl van Planner met kaarten (cards) in buckets, de kolommen. Een kaart is één stuk werk. Een bucket volgt het werk, niet de mensen: Voorbereiden, Uitvoeren, Wachten op klant.\n\nEen bucket als Wachten op klant laat zien waar het project vastzit.',
          ],
          why: [
            'Werk stroomt door fasen en mensen wisselen. Een kolom per fase toont waar werk ophoopt. Een kolom per persoon toont alleen wie er is, en verbergt wat blijft liggen als die persoon wegvalt.',
          ],
          simpler: [
            'Denk aan een postkamer met vakken per afdeling, niet per postbode. Is een postbode ziek, dan ligt de post nog steeds in het vak van de afdeling en pakt een ander hem op. Zo houdt een bucket per soort werk het werk zichtbaar.',
          ],
          ask: ['r0'],
        },
        {
          id: 'card',
          title: 'Drie dingen op elke kaart',
          teach: [
            'Elke kaart heeft drie dingen. Een eigenaar (owner): één naam, geen groep. Een datum waarop het klaar moet zijn. En een klaar-criterium (done criterion): hoe zien we dat het af is? Bijvoorbeeld: “bedrading getest en handtekening van de elektricien”.\n\nVijf minuten per kaart, tijdens het inrichten.',
          ],
          why: [
            'Elk ontbrekend ding laat een gat. Zonder eigenaar denkt iedereen dat een ander het doet, zonder datum komt er geen signaal als het laat is, en zonder klaar-criterium ruziet het team over wat klaar betekent.',
          ],
          simpler: [
            'Denk aan een bestelbonnetje bij de bakker met een naam, een afhaaltijd en precies wat er besteld is. Zonder naam weet niemand van wie het is, zonder tijd weet niemand wanneer het klaar moet zijn, en zonder de exacte bestelling ontstaat discussie of het compleet is. Een kaart is dat bonnetje.',
          ],
          ask: ['r1', 'r4'],
        },
        {
          id: 'labels',
          title: 'Labels en besluiten',
          teach: [
            'Een label is een gekleurde markering, bijvoorbeeld voor een werkstroom of een risico. Gebruik er drie tot vijf, niet vijftien. Te veel kleuren maken het bord onleesbaar en niemand filtert er nog op.\n\nBesluiten en afspraken horen niet op kaarten maar in de documentatietool ernaast, bijvoorbeeld een gedeelde pagina met een link vanuit het bord.',
          ],
          why: [
            'Een label werkt alleen als je het verschil in één blik ziet; bij vijftien kleuren lijken ze op elkaar. Een kaart verdwijnt als het werk af is, maar een besluit moet vindbaar blijven.',
          ],
          simpler: [
            'Denk aan markeerstiften. Met drie kleuren zie je meteen wat belangrijk is; met vijftien weet je het niet meer. En een afspraak schrijf je niet op een plakbriefje dat je weggooit als de klus klaar is, maar in een schrift.',
          ],
          ask: ['r3'],
        },
        {
          id: 'meeting',
          title: 'Het overleg vanuit het bord',
          teach: [
            'Houd het wekelijkse overleg vanuit het bord. Voor het overleg werkt iedereen zijn eigen kaarten bij. In het overleg zet je het filter op achterstand (filter on overdue) aan: het toont alleen kaarten waarvan de datum voorbij is, of die vastzitten. Per kaart vraag je wat hem tegenhoudt, en besluiten leg je vast in de documentatietool.\n\nJe leest niet alle kaarten voor.',
            'De mensenkant. Een bord toont voor iedereen wie te laat is. Maak er geen schandpaal van: vraag bij een late kaart “wat houdt je tegen?” en niet “waarom ben je te laat?”.\n\nEen scherpe vraag voor het eerste uur: “Wat moet er op dit bord staan zodat we het overleg zonder een extra lijst kunnen doen?”',
          ],
          why: [
            'Alleen wat achterloopt vraagt een besluit. Wie alle kaarten voorleest, besteedt de meeste tijd aan werk dat gewoon loopt en houdt weinig tijd over voor wat vastzit.',
            'Wie publiek wordt aangewezen, gaat zich verdedigen en verbergt problemen. Een vraag naar wat het tegenhoudt, laat de ander meedenken in plaats van excuses maken.',
          ],
          simpler: [
            'Denk aan een controleur in een winkel die alleen langs de schappen loopt waar iets leeg is. Hij hoeft niet alles te tellen. Het filter op achterstand laat je alleen de lege schappen zien.',
            'Denk aan een buurman die vraagt of je hulp nodig hebt omdat je gras zo lang is, tegenover een buurman die vraagt waarom je het niet maait. Met de eerste praat je door, bij de tweede ga je je verdedigen.',
          ],
          ask: ['r5'],
        },
        {
          id: 'example',
          title: 'Eerste uur, eerste overleg',
          example: {
            kind: 'worked',
            text: 'Een team van 5 mensen bij een maakbedrijf heeft 24 taken voor het verplaatsen van een lijn. Je richt in een uur een bord in met drie buckets: Voorbereiden (8 kaarten), Uitvoeren (10) en Wachten op klant (6). Elke kaart krijgt een eigenaar, een datum en een klaar-criterium, bijvoorbeeld “bedrading getest en handtekening van de elektricien”.\n\nHet eerste weekoverleg: 24 kaarten van gemiddeld 2 minuten zijn 48 minuten. Met het filter op achterstand staan er 5 kaarten, waarvan 3 in Wachten op klant. Je bespreekt die 5 in 4 minuten per kaart: 20 minuten.',
          },
          ask: ['r2'],
        },
      ],
      said: 'Wat je hoort in projecten: “Ik heb dat al wel gedaan, ik heb het alleen niet in het bord gezet.”',
      recall: [
        {
          q: 'Een teamlid is twee weken afwezig. Op het bord staan negen kaarten in zijn bucket. Wat zegt dat over de inrichting?',
          options: [
            'Het bord is goed ingericht, want iedereen ziet bij wie een kaart ligt',
            'Er zijn te veel labels, waardoor niemand nog op de bucket filtert',
            'De kaarten missen een datum, daarom komt er geen melding van de afwezigheid',
            'De buckets volgen mensen in plaats van werk, dus zijn werk wordt een zwart gat',
          ],
          answer: 'De buckets volgen mensen in plaats van werk, dus zijn werk wordt een zwart gat',
          why: 'Buckets per persoon verbergen overbelasting en maken van een afwezige collega een zwart gat; de eigenaar staat al op de kaart. Labels en datums zijn een ander onderwerp.',
        },
        {
          q: 'Een kaart op het bord heeft een eigenaar en een datum, maar het team ruziet over wanneer ze af is. Wat ontbreekt?',
          options: [
            'Een label voor de werkstroom waartoe de kaart hoort',
            'Een klaar-criterium: hoe zien we dat het af is',
            'Een schatting in uren van de eigenaar',
            'Een tweede eigenaar die meekijkt',
          ],
          answer: 'Een klaar-criterium: hoe zien we dat het af is',
          why: 'Zonder klaar-criterium ontstaat discussie over wat klaar betekent. Een label of schatting helpt daar niet bij, en een kaart heeft één eigenaar.',
        },
        {
          q: 'Het weekoverleg leest alle 24 kaarten voor, 2 minuten per kaart. Met een filter op achterstand worden 5 kaarten besproken, 4 minuten per kaart. Hoeveel minuten bespaart het filter per week?',
          number: 28,
          tolerance: 0.5,
          unit: 'minuten',
          why: 'Zonder filter 24 × 2 = 48 minuten; met filter 5 × 4 = 20 minuten; verschil 28 minuten.',
          hint: 'Reken de duur van beide manieren apart uit en trek ze van elkaar af.',
        },
        {
          q: 'Het team besluit in het weekoverleg dat de oplevering een week opschuift. Waar leg je dat besluit vast?',
          options: [
            'Als kaart in de bucket Klaar, zodat het team het ziet',
            'In de documentatietool naast het bord, met een link',
            'Als opmerking onder de kaart van de oplevering',
            'In het verslag dat de projectleider na het overleg mailt',
          ],
          answer: 'In de documentatietool naast het bord, met een link',
          why: 'Besluiten horen niet op kaarten maar in de documentatietool ernaast, zodat ze vindbaar zijn, ook na het project. Een mail of een opmerking onder een kaart raakt zoek.',
        },
        {
          kind: 'match',
          q: 'Koppel elk ding op een kaart aan wat er zonder misgaat.',
          pairs: [
            ['Eigenaar', 'Niemand pakt het op'],
            ['Datum', 'Er komt geen signaal als het laat is'],
            ['Klaar-criterium', 'Discussie over wanneer het af is'],
          ],
          why: 'Elk van de drie dicht een eigen gat: de eigenaar zorgt dat iemand het doet, de datum geeft het signaal en het klaar-criterium maakt het eind meetbaar.',
        },
        {
          kind: 'order',
          q: 'Zet het wekelijkse overleg vanuit het bord in de goede volgorde.',
          items: ['Iedereen werkt zijn eigen kaarten bij', 'Het filter op achterstand gaat aan', 'Per kaart vraag je wat hem tegenhoudt', 'Besluiten gaan in de documentatietool'],
          why: 'Eerst klopt het bord, dan zie je wat achterloopt, dan zoek je de oorzaak per kaart en tot slot leg je de besluiten vast waar ze vindbaar blijven.',
        },
      ],
      situation: {
        scene: 'Je zit bij een maakbedrijf. Na twee weken staat het bord vol met kaarten zonder eigenaar en datum. De teamleider zegt: “Het bord werkt niet, laten we terug naar Excel.”',
        ask: 'Wat doe je?',
        model: '“Ik snap de frustratie. Het bord is niet de oorzaak, de kaarten zijn niet af. Laten we een half uur nemen en elke kaart een eigenaar, een datum en een klaar-criterium geven, en wat niemand meer weet, schrappen. Daarna doen we het overleg een week vanuit het bord. Werkt het dan nog niet, dan praten we over Excel.”',
        rubric: [
          'Erkent de frustratie',
          'Wijst op de oorzaak: kaarten die niet af zijn',
          'Stelt een korte proef van een week voor',
        ],
        pushback: {
          lines: [
            '“Mijn mensen hebben geen tijd om kaarten bij te werken.”',
            '“In Excel zie ik tenminste alles in één oogopslag.”',
          ],
          model: '“Bijwerken kost vijf minuten voor het overleg, en het overleg wordt er twintig minuten korter van. Dat is een winst. En alles in één oogopslag kan op het bord ook, met een filter op achterstand. Ik laat het u vrijdag zien met uw eigen kaarten.”',
          rubric: [
            'Zet tijd tegenover winst',
            'Pakt het zorgpunt van overzicht serieus op',
            'Biedt een concrete demonstratie aan',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je in het eerste uur een takenbord inricht en hoe je het wekelijks overleg daaruit houdt.',
      terms: [
        {
          term: 'Bucket',
          def: 'Een kolom op het bord die een soort werk bundelt, zoals Voorbereiden of Wachten op klant.',
        },
        {
          term: 'Kaart',
          def: 'Eén stuk werk op het bord, met een eigenaar, een datum en een klaar-criterium.',
        },
        {
          term: 'Eigenaar',
          def: 'De ene persoon die verantwoordelijk is dat een kaart af komt.',
        },
        {
          term: 'Klaar-criterium',
          def: 'De zin die zegt hoe je kunt zien dat een kaart af is.',
        },
        {
          term: 'Label',
          def: 'Een gekleurde markering op een kaart, bijvoorbeeld voor een werkstroom of een risico.',
        },
        {
          term: 'Filter op achterstand',
          def: 'Een weergave die alleen kaarten toont waarvan de datum voorbij is of die vastzitten.',
        },
      ],
    },
    {
      id: 'pm.approach.toolchoice',
      gist: 'Kies de tool per project met vijf dingen in beeld: de regels van de klant eerst, en een keuzematrix om de keuze uitlegbaar te maken.',
      title: 'De tool kiezen voor dit project',
      pre: [
        {
          kind: 'best',
          q: 'Een klant staat geen externe tools toe voor projectdata, terwijl jouw team prettig werkt in Trello. Wat is de beste keuze?',
          options: [
            'Via de sponsor vragen of de regel voor dit project wordt opgeheven',
            'Trello gebruiken voor taken zonder klantdata en de rest in de tool van de klant',
            'De data anonimiseren en daarna in jouw eigen tool zetten',
            'De tool van de klant gebruiken en je werk daarin opzetten',
          ],
          answer: 'De tool van de klant gebruiken en je werk daarin opzetten',
          close: 'Trello gebruiken voor taken zonder klantdata en de rest in de tool van de klant',
          why: 'Regels over klantdata gaan voor gemak: gebruik de tool van de klant. Trello voor taken zonder klantdata is verdedigbaar en wint als de beveiligingsfunctionaris het goedkeurt, maar het maakt een tweede bron en een tweede plek om bij te houden.',
        },
      ],
      parts: [
        {
          id: 'five',
          title: 'Vijf dingen per project',
          teach: [
            'Een klus van twee weken en een lijnverhuizing van zes maanden vragen niet dezelfde tool. Je kiest een tool per project, niet per voorkeur. Kijk naar vijf dingen: omvang en duur, hoe het team over klant en adviesbureau is verdeeld, de regels van de klant, wat de klant al gebruikt, en of je één tool per doel wilt of één voor alles.\n\nKleine projecten wegen vooral gemak; grote projecten vooral afspraken en overzicht.',
          ],
          why: [
            'Elk van de vijf verandert wat de tool moet kunnen of mag. Omvang bepaalt hoeveel afspraken nodig zijn, de klant bepaalt wat is toegestaan en de teamverdeling bepaalt wie erbij moet kunnen.',
          ],
          simpler: [
            'Denk aan het kiezen van vervoer. Voor een rondje om de hoek pak je de fiets, voor een verhuizing een bus. Hoe ver, hoeveel spullen en welke regels gelden, bepaalt de keuze, niet wat je zelf het leukst vindt.',
          ],
          ask: ['r6'],
        },
        {
          id: 'rules',
          title: 'De regels van de klant eerst',
          teach: [
            'De regels van de klant komen eerst. Gasttoegang (guest access): mag een externe in het systeem van de klant, en met welke rechten? Klantdata (client data): waar mag die staan, en wie mag erbij? Veel klanten staan geen externe tools toe voor hun data.\n\nVraag dit vroeg aan hun IT of beveiliging. Een goede tool die niet mag, is waardeloos.',
          ],
          why: [
            'De klant is verantwoordelijk voor zijn data, niet jij. Daarom beslist hij wat mag, en een regel die je pas laat ontdekt, dwingt je halverwege je werk om te verhuizen.',
          ],
          simpler: [
            'Denk aan een logé die zijn eigen wasmachine meeneemt naar een huurhuis. Of die mag, bepaalt de verhuurder, niet de logé. Je vraagt het van tevoren, voor je de machine aansluit.',
          ],
          ask: ['r2'],
        },
        {
          id: 'oneper',
          title: 'Eén tool of meer',
          teach: [
            'Eén tool per doel past bij een planning, een bord en een documentatieplek elk op hun plaats; het is nauwkeurig maar levert meer plekken om bij te houden. Eén tool voor alles is makkelijk te vinden maar dient elk doel minder goed.\n\nEén regel helpt in beide gevallen: elk feit staat op precies één plek. Staat de datum van een mijlpaal in het bord én in de planning, dan loopt de ene vroeg of laat de andere achter.',
          ],
          why: [
            'Twee plekken voor hetzelfde feit worden niet op hetzelfde moment bijgewerkt. Ze lopen uiteen, en dan weet niemand meer welke van de twee klopt.',
          ],
          simpler: [
            'Denk aan twee agenda’s, een aan de muur en een op je telefoon. Zet je een afspraak in één van de twee, dan mis je hem op een dag in de andere. Beter is één agenda waar de rest naar verwijst.',
          ],
          ask: ['r1'],
        },
        {
          id: 'grid',
          title: 'Een keuzematrix',
          teach: [
            'Een keuzematrix (selection grid) maakt de keuze uitlegbaar: rijen met je eisen, zoals afhankelijkheden, externe gasten, dataregels en teamgrootte; kolommen met twee of drie opties. Vul in wat past en wat niet.\n\nHet gaat niet om een totaalscore maar om de vraag welke eis de keuze beslist. Zo kun je een sponsor of de IT van de klant laten zien waarom je kiest zoals je kiest.',
          ],
          why: [
            'Een totaalscore verbergt dat één eis alles kan beslissen: een tool die niet mag, scoort niet laag maar valt af. Laat je zien welke eis het was, dan kan de ander de keuze volgen en tegenspreken.',
          ],
          simpler: [
            'Denk aan het kiezen van een auto met een lijstje: zeven zitplaatsen, trekhaak, past in de garage. Een auto die niet in de garage past, valt af, hoe mooi de rest ook is. Je laat zien welke eis het beslist.',
          ],
          ask: ['r5'],
        },
        {
          id: 'bend',
          title: 'Wanneer de keuze buigt',
          teach: [
            'Uitzonderingen. De klant verbiedt externe tools: gebruik de hunne en zet je werk daarin op. De helft van het team leeft in een andere tool: volg de grotere helft, of bouw een brug met een wekelijkse export, nooit een verhuizing midden in het project.\n\nEen plan met veel afhankelijkheden draagt een bord niet: zet het plan in een planningstool en de dagelijkse taken op een bord.',
          ],
          why: [
            'Verhuizen midden in het project kost aandacht en laat gegevens achter, terwijl een brug of de grotere groep volgen weinig kost. En een bord toont geen afhankelijkheden, een planningstool wel.',
          ],
          simpler: [
            'Denk aan een gezin dat halverwege een reis van auto wisselt omdat de helft de andere wil. Dat kost tijd en spullen blijven liggen. Beter rijd je door, of je spreekt een plek af waar iedereen bijpraat.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'example',
          title: 'Drie projecten, drie keuzes',
          example: {
            kind: 'faded',
            text: 'Drie projecten.\n\nA. Twee weken: de etiketprinter van lijn 2 anders inrichten. Drie mensen van één afdeling.\nB. Zes maanden: een productielijn verplaatsen. Twintig mensen, drie leveranciers, staal met een levertijd van 14 weken waar veel van afhangt.\nC. Drie maanden: een IT-uitrol bij een netbeheerder, waar het team van de klant werkt in Jira en je als externe gast mee mag doen.',
            ask: 'Welke tool kies je per project, en welke eis beslist?',
            reveal: 'A: een spreadsheet of een eenvoudig bord; het is te klein voor meer en de enige eis is dat iedereen erbij kan. B: een planningstool voor de afhankelijkheden, vooral het staal, plus een bord voor de dagelijkse taken; de afhankelijkheden beslissen. C: de Jira van de klant als gast; dataregels en de bestaande werkwijze beslissen, en jouw eigen bord zou een tweede bron maken. Controleer bij C eerst je gasttoegang en rechten.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat je hoort in projecten: “Wij werken hier met onze eigen tool; die van jou mag niet.”',
      recall: [
        {
          kind: 'best',
          q: 'Een project met twintig mensen, drie leveranciers en staal met 14 weken levertijd waar veel van afhangt. Welke inrichting van tools is de beste?',
          options: [
            'Een bord voor het plan en de taken, want dat is voor het team het eenvoudigst',
            'Een spreadsheet met kleuren voor afhankelijkheden en eigenaren',
            'Een planningstool voor het plan en een bord voor de dagelijkse taken',
            'Het hele project in de planningstool, ook de dagelijkse taken van het team',
          ],
          answer: 'Een planningstool voor het plan en een bord voor de dagelijkse taken',
          close: 'Het hele project in de planningstool, ook de dagelijkse taken van het team',
          why: 'Een bord draagt afhankelijkheden niet; een planningstool wel, zoals de levertijd van het staal. Eén planningstool voor alles is ook verdedigbaar en wint als het team klein is en iedereen er al in werkt, omdat elk feit dan op één plek staat.',
        },
        {
          q: 'De datum van een mijlpaal staat in het bord én in de planning en de twee lopen uit elkaar. Welke regel had dit voorkomen?',
          options: [
            'Eén plek per datum of besluit; de rest verwijst ernaar',
            'Het hele project in één pakket houden, ook de documenten en het plan',
            'Twee mensen dezelfde datum laten invoeren en de afwijkingen vergelijken',
            'De planning leidend maken en het bord eens per maand met de hand bijwerken',
          ],
          answer: 'Eén plek per datum of besluit; de rest verwijst ernaar',
          why: 'Eén plek per feit voorkomt dat twee versies uit elkaar lopen; het andere systeem toont of exporteert. Alles in één tool dwingt het niet af en twee keer invoeren is juist dubbele invoer. Het bord met de hand bijwerken houdt twee plekken in stand, dus ze lopen weer uit elkaar.',
        },
        {
          q: 'Je start over een week bij een netbeheerder en wilt je tool voorbereiden. Welke vraag stel je als eerste aan hun IT of beveiliging?',
          options: [
            'Welke tool heeft de beste dashboards voor de sponsor?',
            'Mag een externe erin en mag klantdata daar staan?',
            'Welke tool is voor het hele project het goedkoopst?',
            'Welke tools gebruiken hun andere projecten al?',
          ],
          answer: 'Mag een externe erin en mag klantdata daar staan?',
          why: 'De regels van de klant komen eerst: wat niet mag, hoef je niet te vergelijken. Dashboards, prijs en wat andere projecten gebruiken komen daarna.',
        },
        {
          q: 'Zes van de twaalf teamleden werken al in Jira, de andere zes in jouw bord. Het project is halverwege. Wat doe je?',
          options: [
            'Het hele team deze week naar één van de twee tools laten verhuizen',
            'De twee administraties naast elkaar bijhouden, met een controle per week',
            'De grotere groep volgen, of een brug bouwen met een wekelijkse export',
            'Een derde tool kiezen waar beide groepen naartoe verhuizen',
          ],
          answer: 'De grotere groep volgen, of een brug bouwen met een wekelijkse export',
          why: 'Een verhuizing midden in een project kost meer dan ze oplevert; volg de grotere groep of bouw een brug met een wekelijkse export. Twee administraties of een derde tool maken het alleen erger.',
        },
        {
          kind: 'match',
          q: 'Koppel elk project uit het voorbeeld aan de keuze die erbij past.',
          pairs: [
            ['Etiketprinter, twee weken, drie mensen', 'Een spreadsheet of een eenvoudig bord'],
            ['Lijnverhuizing, zes maanden, staal met lange levertijd', 'Een planningstool plus een bord'],
            ['IT-uitrol als gast bij een netbeheerder', 'De Jira van de klant'],
          ],
          why: 'Het kleine project beslist op gemak, de lijnverhuizing op afhankelijkheden en de IT-uitrol op de dataregels en de bestaande werkwijze van de klant.',
        },
        {
          q: 'Je legt je keuzematrix voor aan de IT van de klant. Waar gaat het gesprek over?',
          options: [
            'Welke eis de keuze heeft beslist',
            'Welke tool de hoogste totaalscore heeft gekregen',
            'Hoeveel opties je in de kolommen hebt gezet',
            'Welke tool je team zelf het liefst gebruikt',
          ],
          answer: 'Welke eis de keuze heeft beslist',
          why: 'De matrix maakt de keuze uitlegbaar door te laten zien welke eis beslist. Een totaalscore of het aantal opties zegt de IT van de klant daar niets over.',
        },
        {
          kind: 'all',
          q: 'Je kiest een tool voor een nieuw project. Welke drie dingen kijk je daarbij na? Kies alle juiste antwoorden.',
          options: [
            'Welke tool je zelf het mooist vindt',
            'Hoe groot en hoe lang het project is',
            'De regels van de klant over externe tools',
            'Welke tool de meeste functies heeft',
            'Wat de klant al gebruikt',
          ],
          answers: [
            'Hoe groot en hoe lang het project is',
            'De regels van de klant over externe tools',
            'Wat de klant al gebruikt',
          ],
          why: 'De keuze volgt het project en de klant: omvang en duur, hun regels en wat zij al gebruiken. Je eigen smaak of het aantal functies beslist niets.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. Het team van de klant werkt in Jira. Jouw collega-consultant stelt voor om voor de rapportage een eigen bord op te zetten, “want dat is overzichtelijker”.',
        ask: 'Wat zeg je?',
        model: '“Overzichtelijk is het zeker, maar dan hebben we twee bronnen en moet iemand elke week overtypen. Ik stel voor dat we een weergave in hun Jira inrichten die onze rapportage voedt. Dan blijft het werk op één plek en kunnen we toch het overzicht tonen dat jij wilt. Ik check eerst met hun beheerder wat ik als gast mag.”',
        rubric: [
          'Erkent de wens naar overzicht',
          'Benoemt het risico van twee bronnen',
          'Stelt een weergave in hun tool voor en checkt de rechten',
        ],
        pushback: {
          lines: [
            '“Hun Jira is rommelig. Ons eigen bord is veel overzichtelijker voor de stuurgroep.”',
            '“Als we alles in hun tool zetten, zijn we afhankelijk van hun beheerder.”',
          ],
          model: '“Dan maken we de weergave voor de stuurgroep netjes, zodat die in hun Jira klopt. En de afhankelijkheid van hun beheerder bestaat ook als wij een eigen bord hebben: het gaat om hun gegevens. Liever dat we hem nu leren kennen dan dat we over drie maanden een afwijkend getal moeten verdedigen.”',
          rubric: [
            'Neemt de wens naar overzicht serieus',
            'Wijst erop dat de afhankelijkheid er toch is',
            'Kiest voor een relatie met de beheerder',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je de tool voor een project kiest en welke eis daarbij beslist.',
      terms: [
        {
          term: 'Één tool per doel',
          def: 'Een aparte tool voor planning, taken en documenten, in plaats van alles in één pakket.',
        },
        {
          term: 'Gasttoegang',
          def: 'Toegang van een externe tot het systeem van de klant, met beperkte rechten.',
        },
        {
          term: 'Klantdata',
          def: 'Gegevens van de klant waarvoor de klant bepaalt waar ze mogen staan en wie erbij mag.',
        },
        {
          term: 'Keuzematrix',
          def: 'Een tabel met eisen en opties waaraan je laat zien welke eis de keuze beslist.',
        },
      ],
    },
    {
      id: 'pm.approach.toolcost',
      gist: 'Een tool kost meer dan hij lijkt: toolwildgroei, dataverblijf, dubbele invoer en eigenaarschap na je vertrek horen in de afweging.',
      title: 'Wat een tool echt kost',
      pre: [
        {
          kind: 'best',
          q: 'Een klant zegt: “Neem gewoon je eigen Miro en Trello mee.” Wat is de beste eerste vraag?',
          options: [
            'Wie beheert en betaalt de tools zodra jouw opdracht klaar is?',
            'Welke teams van de klant straks in welke tool werken?',
            'Mag klantdata volgens hun beveiligingsregels in die tools staan?',
            'Kunnen de tools worden gekoppeld aan hun systeem van vastlegging?',
          ],
          answer: 'Mag klantdata volgens hun beveiligingsregels in die tools staan?',
          close: 'Wie beheert en betaalt de tools zodra jouw opdracht klaar is?',
          why: 'Eerst de vraag of het mag; de andere drie vragen zijn goed en komen daarna. Wie beheert na je vertrek wint pas als de tools mogen worden gebruikt.',
        },
      ],
      parts: [
        {
          id: 'sprawl',
          title: 'Toolwildgroei',
          teach: [
            'Stel: vier teams van een klant brengen elk hun eigen tool mee. Na een jaar zijn er vier borden en weet niemand welk het plan is. Dat heet toolwildgroei (tool sprawl). Elke tool is een plek waar mensen moeten leren, inloggen en bijhouden.\n\nVraag niet alleen wat de tool kan, maar wat hij doet met het totaal aan plekken waar werk staat.',
          ],
          why: [
            'Elke tool is een kleine belasting: een wachtwoord, een manier van werken, een plek om te zoeken. Die kosten tellen op per team, terwijl elke afzonderlijke tool er verstandig uitziet.',
          ],
          simpler: [
            'Denk aan een keuken met een apart apparaat voor elk ding: een eierkoker, een broodrooster, een sapcentrifuge. Elk is handig, maar samen vullen ze de kast en weet je niet meer waar het mes ligt. Elke tool erbij maakt de kast voller.',
          ],
          ask: ['r6'],
        },
        {
          id: 'residency',
          title: 'Waar klantdata staat',
          teach: [
            'Stel: je adviesbureau heeft een eigen bord dat prima werkt. Zet je daar klantdata in, dan kan dat tegen de regels van de klant ingaan. Dataverblijf (data residency) gaat over waar gegevens staan en wie er onder welke regels bij kan.\n\nJe geeft hier geen juridisch advies; je vraagt het aan de beveiligingsfunctionaris van de klant en schrijft het antwoord op. Bij een netbeheerder of fabriek met bedrijfsgevoelige gegevens is dit vaak de doorslag.',
          ],
          why: [
            'Waar gegevens staan, bepaalt welke regels gelden en wie erover gaat. De klant draagt de gevolgen van een lek, dus hij stelt de regels op, en geen eigenschap van de tool kan dat vervangen.',
          ],
          simpler: [
            'Denk aan een buur die je een huissleutel geeft om de planten water te geven. Je mag geen kopie in je bureaula leggen zonder het te vragen, want de eigenaar bepaalt waar de sleutel ligt. Bij klantdata is het hetzelfde: de klant bepaalt waar die staat.',
          ],
          ask: ['r5'],
        },
        {
          id: 'integration',
          title: 'Koppelingen en dubbele invoer',
          teach: [
            'Stel: vier teamleiders typen elk 3 uur per maand hun cijfers over in het maandrapport. Dat is dubbele invoer: het kost uren en geeft fouten, en elke koppeling tussen tools kan stuk. Drie korte vragen brengen orde: welk systeem is het systeem van vastlegging (waar de waarheid staat), wie voedt het, en wat is het afsluitmoment waarop de cijfers vastliggen?\n\nKan niemand die drie beantwoorden, dan bouw je geen tool maar een discussie.',
          ],
          why: [
            'Zonder één bron van waarheid bestaat elk getal in meer versies. Wie overtypt, maakt een nieuwe kopie die kan afwijken, dus de fouten en de uren groeien met het aantal plekken.',
          ],
          simpler: [
            'Denk aan drie mensen die elk hun eigen ledenlijst van een club bijhouden. Wie het adres van een nieuw lid in één lijst zet, vergeet de andere twee. De ledenadministratie is het systeem van vastlegging: daar klopt het.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'ownership',
          title: 'Na je vertrek en adoptie',
          teach: [
            'Stel: je bouwt een bord dat het team goed gebruikt. Op de dag dat jij vertrekt, vraagt niemand wie het bijhoudt. Eigenaarschap na vertrek (ownership after you leave): wie beheert en betaalt de tool als jij weg bent? Zonder antwoord blijft een lege plek achter.',
            'Adoptie (adoption) is een verandering op zich: mensen moeten de tool willen en kunnen gebruiken, en dat gaat niet vanzelf. Een tool zonder adoptie is een kostenpost.',
          ],
          why: [
            'Een tool leeft van iemand die hem bijwerkt, beheert en betaalt. Dat was jij, en gaat jij weg zonder overdracht, dan stopt het bijwerken en vertrouwt niemand hem meer.',
            'Een tool die niemand gebruikt, kost nog steeds beheer en tijd. De baat komt pas als mensen hem in hun dagelijks werk gaan gebruiken, en daar is aandacht voor nodig.',
          ],
          simpler: [
            'Denk aan een moestuin die je voor de buren hebt aangelegd. Zonder afspraak wie water geeft, staat hij na jouw vakantie vol onkruid. De tuin was prima; er ontbrak een tuinman.',
            'Denk aan een fitnessabonnement. Het kost elke maand geld, ook als je er nooit heen gaat. Pas als je er echt naartoe gaat, levert het iets op. Een tool zonder adoptie is zo’n abonnement.',
          ],
          ask: ['r2'],
        },
        {
          id: 'ai',
          title: 'AI-assistenten in projecttools',
          teach: [
            'Eén regel over AI-assistenten in projecttools. Ze kunnen nuttig zijn voor samenvattingen en eerste concepten, maar ze vatten samen wat in de tool staat. Datakwaliteit en vertrouwelijkheidsregels blijven beslissend: staan er verouderde kaarten in, dan is de samenvatting ook verouderd.\n\nZie ze als hulp bij het schrijven, niet als bron van waarheid, en vraag de klant of hun regels het gebruik toestaan.',
          ],
          why: [
            'Een samenvatting kent alleen wat in de tool staat. Is de invoer verouderd of onvolledig, dan wordt de uitvoer vlot geschreven maar fout, en dat valt minder op dan een rommelige lijst.',
          ],
          simpler: [
            'Denk aan een secretaresse die je aantekeningen netjes uitwerkt. Staat er een fout in je aantekeningen, dan staat die er nu in een mooie zin. Je moet nog steeds controleren wat je terugkrijgt.',
          ],
          ask: ['r3'],
        },
        {
          id: 'example',
          title: 'Een klant met vier tools',
          example: {
            kind: 'faded',
            text: 'Een klant, een maakbedrijf, zegt: “Neem gewoon je eigen Miro en Trello mee, dan werken we daarin.” Vier teams werken elk in een eigen tool. De vier teamleiders typen elk 3 uur per maand hun cijfers over in het maandrapport. De klant heeft een beveiligingsfunctionaris, maar die is nog niet gesproken.',
            ask: 'Wat weeg je, en wat stel je voor?',
            reveal: 'Je weegt: mag klantdata in die tools (vraag de beveiligingsfunctionaris), wie voedt welk systeem en wat is het systeem van vastlegging, en wie het beheert en betaalt na jouw vertrek. Het overtypen kost 4 × 3 × 12 = 144 uur per jaar, een teken van wildgroei. Stel voor: eerst één gesprek met de beveiligingsfunctionaris, daarna één tool als bron met koppeling of export naar het maandrapport, en een benoemde beheerder bij de klant. Spreek af dat jouw Miro alleen voor sessies zonder klantdata wordt gebruikt.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat je hoort in projecten: “Iedereen heeft zijn eigen sheet, daar werk ik wel mee.”',
      recall: [
        {
          q: 'Vier teamleiders typen elk 3 uur per maand hun cijfers over in het maandrapport. Hoeveel uur per jaar is dat samen?',
          number: 144,
          tolerance: 1,
          unit: 'uur',
          why: '4 × 3 = 12 uur per maand; × 12 maanden = 144 uur per jaar.',
          hint: 'Vermenigvuldig het aantal teamleiders, de uren per maand en het aantal maanden.',
        },
        {
          q: 'Op de afdeling van een klant noemen drie mensen elk een ander systeem als plek van het projectbudget. Welke drie vragen stel je om dat uit te zoeken?',
          options: [
            'Wie heeft de tool gekocht, wie gebruikt hem het meest en wat kost hij per gebruiker?',
            'Welk systeem is de bron, wie voedt het en wat is het afsluitmoment?',
            'Welke koppelingen bestaan er, welke cijfers worden gevoed en wie beheert de logins?',
            'Welk systeem het snelst is, welk het goedkoopst en welk het meest wordt gebruikt?',
          ],
          answer: 'Welk systeem is de bron, wie voedt het en wat is het afsluitmoment?',
          why: 'Bij een geschil over waar de waarheid staat gaat het om bron, voeding en afsluitmoment. Kosten, koppelingen en gebruik zijn nuttige feiten, maar beslechten niet welk systeem telt.',
        },
        {
          q: 'Je hebt voor een project van zes maanden een bord opgezet dat het team goed gebruikt. Hoe weeg je de kosten van dit bord na jouw vertrek?',
          options: [
            'Iemand bij de klant moet het beheren en betalen, anders blijft een lege plek',
            'Het abonnement is de kostenpost die telt, en de klant betaalt dat vanzelf',
            'De klant neemt het bord vanzelf over omdat het team eraan gewend is',
            'Een bord is gratis te kopiëren, dus na je vertrek kost het niets',
          ],
          answer: 'Iemand bij de klant moet het beheren en betalen, anders blijft een lege plek',
          why: 'Wat blijft na jou, moet een eigenaar hebben die beheert en betaalt. Het abonnement is maar een deel van de kosten, en dat het team eraan gewend is, is adoptie en nog geen beheer.',
        },
        {
          q: 'Een teamlid stelt voor een AI-assistent in het projectbord de wekelijkse status te laten samenvatten. Veel kaarten zijn maanden niet bijgewerkt. Wat is het verstandigste gebruik?',
          options: [
            'Een eerste concept laten schrijven en dat zelf controleren',
            'De samenvatting direct naar de sponsor sturen om tijd te besparen',
            'De samenvatting als bron van waarheid voor de voortgang gebruiken',
            'De assistent laten bepalen welke verouderde kaarten gesloten kunnen worden',
          ],
          answer: 'Een eerste concept laten schrijven en dat zelf controleren',
          why: 'De assistent vat samen wat er staat; staan er verouderde kaarten in, dan is de samenvatting ook verouderd. Kwaliteit en vertrouwelijkheid blijven van jou, dus een concept dat je zelf controleert.',
        },
        {
          kind: 'match',
          q: 'Koppel elk begrip aan wat het betekent.',
          pairs: [
            ['Toolwildgroei', 'Elk team heeft eigen tools en niemand weet welk het plan is'],
            ['Dataverblijf', 'Waar gegevens staan en wie er onder welke regels bij kan'],
            ['Systeem van vastlegging', 'De plek waar de waarheid staat'],
            ['Eigenaarschap na vertrek', 'Wie de tool beheert en betaalt als jij weg bent'],
          ],
          why: 'Elk begrip noemt een eigen kostenpost van een tool: te veel plekken, de regels van de klant over data, onduidelijke bron van cijfers en een tool zonder beheerder.',
        },
        {
          q: 'Je adviesbureau wil klantdata in het eigen bord zetten dat prima werkt. Wie beslist of dat mag?',
          options: [
            'Jijzelf, want het is jouw tool en jij bent verantwoordelijk voor het werk',
            'De beveiligingsfunctionaris van de klant, en jij schrijft het antwoord op',
            'De sponsor, op basis van wat de tool kan',
            'Het team, door te stemmen welke tool het prettigst werkt',
          ],
          answer: 'De beveiligingsfunctionaris van de klant, en jij schrijft het antwoord op',
          why: 'Het gaat om de regels van de klant over zijn data. Dat is geen juridisch advies van jou en geen keuze op gemak: je vraagt het en legt het antwoord vast.',
        },
        {
          kind: 'all',
          q: 'Welke twee dingen wijzen op toolwildgroei bij een klant? Kies alle juiste antwoorden.',
          options: [
            'Een team vervangt zijn oude tool door een nieuwe en sluit de oude af',
            'Na een jaar vier borden en niemand weet welk het plan is',
            'Teams brengen hun eigen tool mee',
            'De klant heeft één standaardtool die oud en traag is',
          ],
          answers: [
            'Na een jaar vier borden en niemand weet welk het plan is',
            'Teams brengen hun eigen tool mee',
          ],
          why: 'Wildgroei ontstaat als elk team zijn eigen tool meebrengt en er meer borden komen dan iemand overziet. Een tool vervangen of één oude standaardtool hebben voegt geen plekken toe om bij te houden.',
        },
      ],
      situation: {
        scene: 'Je zit bij een maakbedrijf. De sponsor wil dat je een nieuwe tool introduceert “omdat dat modern is”. Het team heeft al drie tools. Niemand kan zeggen welke het plan bevat.',
        ask: 'Wat zeg je?',
        model: '“Ik begrijp dat u wilt moderniseren. Voordat we iets toevoegen, wil ik weten welke van de drie nu het plan bevat, wie het voedt en wanneer de cijfers vastliggen. Als we dat hebben, kijk ik of we er één kunnen schrappen in plaats van er een bij te zetten. Dat levert u winst op en minder gedoe voor het team.”',
        rubric: [
          'Erkent de wens te moderniseren',
          'Stelt de drie vragen over vastlegging, voeding en afsluiting',
          'Stelt voor te schrappen in plaats van toe te voegen',
        ],
        pushback: {
          lines: [
            '“Een nieuwe tool is een signaal naar het bestuur dat we iets doen.”',
            '“Dat opruimen kost alleen tijd; ik wil resultaat zien.”',
          ],
          model: '“Het signaal kan ook zijn dat u het landschap opruimt en de rapportage in een week betrouwbaar maakt. Dat is een resultaat dat het bestuur ziet: één cijfer waar iedereen achter staat. Ik laat u over twee weken zien hoeveel uren het team nu aan overtypen kwijt is en hoeveel dat scheelt.”',
          rubric: [
            'Biedt een ander signaal aan de sponsor',
            'Verbindt opruimen aan een resultaat voor het bestuur',
            'Belooft een meetbaar tussenresultaat',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit welke kosten van een tool je als senior meeweegt, naast wat hij kan.',
      terms: [
        {
          term: 'Toolwildgroei',
          def: 'Het verschijnsel dat elk team eigen tools meebrengt, tot niemand meer weet welke het plan bevat.',
        },
        {
          term: 'Dataverblijf',
          def: 'Waar gegevens staan en wie er onder welke regels bij kan, zoals de klant dat voorschrijft.',
        },
        {
          term: 'Eigenaarschap na vertrek',
          def: 'Wie een tool beheert en betaalt als de consultant weg is.',
        },
        {
          term: 'Adoptie',
          def: 'Dat mensen de nieuwe werkwijze echt gebruiken, ook als niemand kijkt.',
        },
      ],
    },
    {
      id: 'pm.approach.systems',
      gist: 'In een groot bedrijf heeft elk systeem één taak; bij tegenspraak heeft het systeem van vastlegging het laatste woord.',
      title: 'De systemen van een grote klant',
      pre: [
        {
          q: 'Je wilt weten hoeveel uren er tot nu toe op jouw project zijn geboekt. In welk soort systeem van de klant kijk je?',
          options: [
            'Het ITSM-systeem, waar incidenten en wijzigingen staan',
            'Het PLM-systeem, waar tekeningen en onderdelen worden beheerd',
            'Het ERP-systeem, waar uren en kosten per projectnummer staan',
            'Het PPM-systeem, waar projecten en capaciteit worden getoond',
          ],
          answer: 'Het ERP-systeem, waar uren en kosten per projectnummer staan',
          why: 'Geboekte uren en kosten horen thuis in het ERP, onder een projectnummer. ITSM, PLM en PPM bewaren andere feiten: wijzigingen, tekeningen en de portfoliolijst.',
        },
      ],
      parts: [
        {
          id: 'jobs',
          title: 'Eén systeem, één taak',
          teach: [
            'Een sponsor vraagt wat je project tot nu toe kost. Dat staat niet in je bord. Een grote klant heeft veel systemen, en elk heeft één taak. ERP (enterprise resource planning): geld, uren en materiaal, per projectnummer. Planning voor grote projecten: grote planningen met veel afhankelijkheden. PPM (project and portfolio management): welke projecten er zijn, wat ze vragen en wie er capaciteit voor heeft.\n\nHet zijn families, zoals bij je eigen tools: leer de taak, niet de merknaam.',
            'PLM (product lifecycle management): productgegevens zoals tekeningen, onderdelen en technische wijzigingen. ITSM (IT service management): incidenten, wijzigingen en verzoeken in de IT, zoals een storing of een geplande aanpassing. Rapportage: tools als Power BI die cijfers uit andere systemen tonen.',
          ],
          why: [
            'Een systeem is gebouwd rond één soort gegeven en één groep gebruikers. De controller wil geld strak bewaken, de ontwerper wil versies van tekeningen. Eén systeem voor alles zou voor niemand goed passen.',
            'Productgegevens veranderen met versies, IT-werk loopt via aanvragen en toestemmingen, en een rapport haalt alleen op. Elke soort gegeven vraagt eigen regels, dus krijgt hij een eigen systeem.',
          ],
          simpler: [
            'Denk aan een ziekenhuis met een balie voor de kassa, een apotheek voor medicijnen en een archief voor dossiers. Je vraagt de apotheek niet wat een behandeling kost. Elk loket doet één ding.',
            'Denk aan een stad met een gemeentehuis, een bibliotheek en een brandweerkazerne. Je weet bij welk gebouw je moet zijn voor je vraag. Zo weet je bij een klant welk systeem je vraag beantwoordt.',
          ],
          pictures: [
            {
              id: 'pm.approach.systems.map',
              alt: 'Tabel met de systemen van een grote klant en de taak van elk: ERP, planning, PPM, PLM, ITSM en rapportage.',
            },
          ],
          ask: ['r1', 'r4'],
        },
        {
          id: 'record',
          title: 'Het systeem van vastlegging',
          teach: [
            'Stel: je bord zegt dat de uren op budget zijn, het ERP zegt van niet. Wie heeft gelijk? Een systeem van vastlegging (system of record) is het systeem waarin een officieel feit staat en dat telt als de bronnen elkaar tegenspreken. Uren staan officieel in het ERP, een wijziging in de ITSM, een tekening in het PLM.',
            'Je eigen bord is handig voor het dagelijkse werk, maar het is zelden de plek waar een controller of auditor kijkt. Vraag dus altijd: “In welk systeem staat dit getal officieel?”\n\nIn Measure zijn klantsystemen je databron: de nulmeting komt uit het systeem van vastlegging, niet uit je bord.',
          ],
          why: [
            'Een organisatie moet één antwoord hebben op de vraag wat een feit is, anders kiest elke afdeling haar eigen waarheid. Het systeem van vastlegging is dat antwoord, vooraf aangewezen.',
            'Een controller kijkt naar wat gecontroleerd en bewaard kan worden. Een bord is een werktool die iedereen in het team kan aanpassen, zonder de controles die officiële cijfers nodig hebben, dus het telt niet als bewijs.',
          ],
          simpler: [
            'Denk aan een geboorteakte. Je vertelt thuis dat je op een bepaalde dag bent geboren, maar bij de gemeente telt alleen wat in het register staat. Het register beslist als er twijfel is.',
            'Denk aan je eigen notitieboekje met uitgaven naast het bankafschrift. Het boekje is handig onderweg, maar bij een discussie met de belastingdienst laat je het afschrift zien.',
          ],
          ask: ['r0'],
        },
        {
          id: 'codes',
          title: 'Projectnummer en WBS-code',
          teach: [
            'Eén project heeft meerdere sleutels. Het projectnummer of de WBS-code (project or WBS code) koppelt uren en kosten in het ERP aan jouw project. De WBS is de opdeling van het werk in kleine stukken (work breakdown structure).\n\nBoekt iemand uren op de verkeerde code, dan ziet jouw project er goedkoper uit dan het is en komt de rekening elders terecht. Vraag in de eerste week naar je codes en geef ze door aan het team.',
          ],
          why: [
            'Het ERP telt per code. Een uur dat op een andere code wordt geboekt, verdwijnt uit jouw som en verschijnt in een andere, zonder dat iemand het ziet.',
          ],
          simpler: [
            'Denk aan een restaurant waar twee gezelschappen eten. Zet de ober een gerecht op de verkeerde bon, dan lijkt de ene rekening goedkoper en betaalt de ander te veel. De code is het tafelnummer.',
          ],
          ask: ['r2'],
        },
        {
          id: 'names',
          title: 'Wie gebruikt wat, en bron',
          teach: [
            'In de sector tref je vaak Primavera P6 voor grote planningen, Clarity voor PPM en Polarion voor eisen en traceerbaarheid. Dat is wat gebruikelijk is, niet wat elke klant heeft.',
            'Welke bedrijven gebruiken wat? Alleen waar een bron het toont. Volgens een Siemens-casus gebruikt ASML Teamcenter voor lifecycle management en NX voor ontwerp. Volgens SAP bereidde Enexis zich in 2020 voor op SAP S/4HANA; volgens Enexis zelf is ServiceNow het platform voor medewerkersworkflows; volgens Mendix bouwde Enexis meer dan honderd apps in Mendix, waaronder een projectmanagementapp gekoppeld aan SAP.\n\nBronnen van leveranciers zijn reclame: lees ze als aanwijzing, niet als bewijs.',
          ],
          why: [
            'Een sector gebruikt vaak dezelfde pakketten omdat ze op dezelfde eisen zijn gebouwd. Een bepaalde klant kan toch anders hebben gekozen, dus een gebruikelijk pakket is een vraag, geen aanname.',
            'Een leverancier schrijft om te verkopen en laat dus weg wat tegenvalt. Zo’n bron zegt wat mogelijk is, niet wat bij die klant dagelijks werkt.',
          ],
          simpler: [
            'Denk aan fietsen in Nederland: de meeste mensen hebben er een, maar je weet niet of de buurman er een heeft. Je vraagt het hem in plaats van het aan te nemen.',
            'Denk aan een folder van een autodealer. Hij vertelt waarom zijn auto’s goed zijn en zwijgt over wat tegenvalt. Je gebruikt hem als aanwijzing en vraagt de eigenaar hoe de auto echt rijdt.',
          ],
          ask: ['r3'],
        },
        {
          id: 'example',
          title: 'Eén project in vier systemen',
          example: {
            kind: 'worked',
            text: 'Een project bij een netbeheerder: “snellere werkvoorbereiding voor laagspanningsaansluitingen”. Je ziet het in vier systemen.\n\nIn het ERP staat het onder een projectnummer, met geplande en geboekte uren. In het PPM-systeem is het één regel in de portfoliolijst, met status oranje en een sponsor. In het ITSM staat een wijzigingsverzoek voor de nieuwe checklist in het planningssysteem, gepland voor over drie weken. Op het takenbord van het team staan de 24 taken.\n\nVier systemen, vier antwoorden op vier vragen: wat kost het, hoe staat het in het portfolio, wanneer verandert er iets in de productie, en wie doet vandaag wat.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat je hoort in projecten: “Dat staat in het systeem.” “In welk systeem dan?”',
      recall: [
        {
          q: 'Wat is een systeem van vastlegging?',
          options: [
            'Het systeem dat bij tegenspraak het laatste woord heeft',
            'Het systeem dat het team dagelijks het meest gebruikt',
            'Het systeem dat de consultant zelf heeft meegebracht naar de klant',
            'Het systeem met de nieuwste gegevens van de afgelopen week',
          ],
          answer: 'Het systeem dat bij tegenspraak het laatste woord heeft',
          why: 'Bij een meningsverschil telt het systeem van vastlegging, niet je eigen bord en niet het systeem dat het vaakst wordt geopend of het meest actueel is.',
        },
        {
          q: 'Een technische wijziging aan een pomp moet worden vastgelegd zodat de tekening en de onderdelen op elkaar blijven passen. Welke systeemfamilie legt dat officieel vast?',
          options: ['ERP', 'PLM', 'ITSM', 'PPM'],
          answer: 'PLM',
          why: 'PLM beheert productgegevens zoals tekeningen, onderdelen en technische wijzigingen. ITSM kent ook wijzigingen, maar dat zijn wijzigingen in de IT; ERP is geld en uren en PPM de projectportfolio.',
        },
        {
          q: 'Iemand boekt uren op de verkeerde projectcode. Wat is het gevolg?',
          options: [
            'Jouw project lijkt goedkoper dan het is en de kosten landen elders',
            'De uren verdwijnen uit het ERP tot de controller ze terugzet',
            'De sponsor krijgt een melding en de uren worden vanzelf verplaatst',
            'Niets, want het ERP telt de uren aan het eind van de maand om',
          ],
          answer: 'Jouw project lijkt goedkoper dan het is en de kosten landen elders',
          why: 'De code koppelt uren aan een project; een verkeerde code verplaatst de kosten. Het ERP corrigeert dat niet vanzelf en meldt het niet aan de sponsor.',
        },
        {
          q: 'Waarom lees je een bron van een leverancier over een klant als aanwijzing en niet als bewijs?',
          options: [
            'Leveranciers mogen volgens de regels geen klantnamen noemen',
            'Een casus beschrijft een andere klant en zegt hier dus niets',
            'Informatie over een klant is pas geldig als het PMO haar heeft bevestigd',
            'De leverancier heeft er belang bij: zo’n bron is reclame',
          ],
          answer: 'De leverancier heeft er belang bij: zo’n bron is reclame',
          why: 'Zo’n bron is reclame: de leverancier heeft er belang bij hoe de klant eruitziet, dus controleer het bij de klant zelf.',
        },
        {
          kind: 'all',
          q: 'Welke twee gegevens staan officieel in het ERP? Kies alle juiste antwoorden.',
          options: [
            'Een nieuwe tekeningrevisie van een onderdeel',
            'De uren die mensen op het project hebben geboekt',
            'Een wijzigingsverzoek voor de planning in de IT',
            'De portfoliostatus van het project',
            'De kosten van het project per projectnummer',
          ],
          answers: [
            'De uren die mensen op het project hebben geboekt',
            'De kosten van het project per projectnummer',
          ],
          why: 'Het ERP bewaart geld, uren en materiaal per projectnummer. Een tekeningrevisie hoort in het PLM, een wijzigingsverzoek in het ITSM en de portfoliostatus in het PPM-systeem.',
        },
        {
          kind: 'match',
          q: 'Koppel elk systeem in het voorbeeld aan de vraag die het beantwoordt.',
          pairs: [
            ['ERP', 'Wat kost het?'],
            ['PPM-systeem', 'Hoe staat het in het portfolio?'],
            ['ITSM', 'Wanneer verandert er iets in de productie?'],
            ['Takenbord', 'Wie doet vandaag wat?'],
          ],
          why: 'Elk systeem heeft één taak: het ERP kosten, het PPM-systeem de portfoliostand, het ITSM geplande wijzigingen en het bord het dagelijkse werk.',
        },
      ],
      situation: {
        scene: 'Je begint bij een grote netbeheerder. Je vraagt de IT-medewerker om “toegang tot alle systemen”. Hij antwoordt: “Welke dan? We hebben er tientallen.”',
        ask: 'Wat antwoord je?',
        model: '“Ik zoek er een paar, per taak. Leestoegang tot het ERP om geboekte uren te zien, tot het portfoliosysteem waar mijn project staat, en lid zijn van het takenbord van het team. Met welke projectnummers werk ik? Dat helpt me de rest niet nodig te hebben.”',
        rubric: [
          'Vraagt per taak in plaats van alles',
          'Noemt de families die hij echt nodig heeft',
          'Vraagt naar de projectnummers',
        ],
        pushback: {
          lines: [
            '“Voor leestoegang tot het ERP moet je een formulier invullen en je manager moet tekenen.”',
            '“Dat duurt een week, en dan moet je nog het gesprek met de beveiliging.”',
          ],
          model: '“Dan start ik het formulier vandaag, zodat het in de week loopt. Intussen vraag ik een collega van het PMO om me de geboekte uren als export te mailen, zodat ik niet hoef te wachten. Zou jij het gesprek met de beveiliging willen inplannen terwijl het formulier loopt?”',
          rubric: [
            'Accepteert het proces zonder te klagen',
            'Zoekt een tijdelijke weg om verder te kunnen',
            'Vraagt hulp op een concreet punt',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit welke soorten systemen een grote klant heeft en wat een systeem van vastlegging is.',
      terms: [
        {
          term: 'Systeem van vastlegging',
          def: 'Het systeem waarin een officieel feit staat en dat telt als bronnen elkaar tegenspreken.',
        },
        {
          term: 'ERP',
          def: 'Enterprise resource planning: het systeem voor geld, uren en materiaal, per projectnummer.',
        },
        {
          term: 'PPM',
          def: 'Project- en portfoliomanagement: het systeem dat alle projecten, hun vraag en de beschikbare capaciteit toont.',
        },
        {
          term: 'PLM',
          def: 'Product lifecycle management: het systeem voor tekeningen, onderdelen en technische wijzigingen.',
        },
        {
          term: 'ITSM',
          def: 'IT service management: het systeem voor incidenten, wijzigingen en verzoeken in de IT.',
        },
        {
          term: 'Projectnummer',
          def: 'De code in het ERP waaronder uren en kosten van jouw project worden geboekt, vaak een WBS-code.',
        },
      ],
    },
    {
      id: 'pm.approach.guest',
      gist: 'Als gast vraag je leestoegang en een projectcode, lees je het backlogbord, en zet je geboekte uren naast het werk dat klaar is.',
      title: 'Als gast in de systemen van de klant',
      pre: [
        {
          q: 'Je mag als externe meekijken in de systemen van de klant. Wat vraag je als eerste?',
          options: [
            'Schrijfrechten, zodat je zelf kaarten kunt aanpassen als het team traag is',
            'Een eigen bord naast het backlogbord om je eigen plan bij te houden',
            'Toegang tot de wijzigingskalender om je wijzigingen direct in te plannen',
            'Leestoegang en de projectcode waaronder jouw project staat',
          ],
          answer: 'Leestoegang en de projectcode waaronder jouw project staat',
          why: 'Als gast begin je met lezen en met de sleutel die jouw project vindbaar maakt. Schrijfrechten, een tweede bord en de wijzigingskalender komen later of zijn niet nodig.',
        },
      ],
      parts: [
        {
          id: 'four',
          title: 'Vier dingen als gast',
          teach: [
            'Je leidt een verbeterproject bij een netbeheerder en krijgt gasttoegang tot hun systemen. Als gast doe je vier dingen. Je vraagt leestoegang en je projectcode. Je sluit aan bij het backlogbord van het team en leest het. Je haalt geboekte tegenover geplande uren uit het ERP. En je meldt wat jij verandert op de wijzigingskalender van de klant.\n\nGeen klikvolgorde: het gaat om wat je leest en wat je daarmee doet.',
          ],
          why: [
            'Elk van de vier geeft een ander deel van het beeld: het bord zegt hoe ver het werk is, het ERP wat het kost en de kalender wanneer er iets mag veranderen. Samen laten ze zien of het project klopt.',
          ],
          simpler: [
            'Denk aan een bezoek in een ziekenhuis: je meldt je bij de balie, leest het bord in de gang, vraagt de verpleging hoe het gaat en houdt je aan de bezoektijden. Je bent gast: je kijkt en vraagt eerst en past je aan hun regels aan.',
          ],
          ask: ['r4'],
        },
        {
          id: 'items',
          title: 'Soorten werkitems',
          teach: [
            'Een backlogbord bevat werkitems (work items) van verschillende soorten: een epic is een groot stuk werk, een feature een deel daarvan, een story een kleine behoefte van een gebruiker en een bug een fout. Stel: “Snellere werkvoorbereiding” is de epic, daaronder hangen features en stories.\n\nElk item heeft een status van een werkitem (work item state), zoals To do, In progress, Blocked en Done; de namen verschillen per team.',
          ],
          why: [
            'Een groot werkpakket kun je niet in één keer overzien. Door het in lagen te knippen, kun je op elk niveau volgen hoe ver het is en waar het vastzit.',
          ],
          simpler: [
            'Denk aan een boek: het boek is de epic, een hoofdstuk een feature en een alinea een story. Een drukfout is een bug. Met die lagen weet je waar je bent als iemand zegt dat het boek bijna af is.',
          ],
          ask: ['r0', 'r6'],
        },
        {
          id: 'read',
          title: 'Het bord lezen',
          teach: [
            'Filter op jouw epic en lees drie dingen: hoeveel items in totaal, hoeveel gedaan, en wat geblokkeerd is en waarom. Vier geblokkeerde items met dezelfde oorzaak zijn één probleem, geen vier.\n\nKoppel een item aan je eigen plan met een gedeelde code in de titel of een link. Zo hoef je niets over te typen: het bord is de bron voor de taken, jouw plan voor de data.',
          ],
          why: [
            'Een blokkade is een oorzaak, geen item. Haal je de oorzaak weg, dan komen alle items die erop wachten tegelijk vrij, terwijl vier losse oplossingen alleen werk geven.',
          ],
          simpler: [
            'Denk aan een file op de snelweg. Vier auto’s staan stil door één kapotte auto vooraan. Je belt niet vier keer de wegenwacht, maar zorgt dat die ene auto wegkomt.',
          ],
          ask: ['r3'],
        },
        {
          id: 'hours',
          title: 'Geboekte uren naast voortgang',
          teach: [
            'Uit het ERP haal je de geboekte uren (booked hours): wat mensen op jouw project hebben geschreven. Zet ze naast de geplande uren en naast hoeveel werk klaar is. Als 78% van de uren is geboekt bij 40% klaar werk, loopt het budget voor op de voortgang.\n\nLet op: geboekte uren lopen soms achter, omdat mensen ze later invullen, of staan op de verkeerde code.',
          ],
          why: [
            'Uren en voortgang komen uit twee bronnen en horen gelijk op te lopen. Loopt het ene ver voor op het andere, dan kost het werk meer dan gepland of is er iets niet meegeteld.',
          ],
          simpler: [
            'Denk aan een taxirit. De taximeter staat al op het grootste deel van het bedrag, terwijl je nog geen halve route hebt gereden. Of de chauffeur nam een omweg, of de meter loopt voor. Geboekte uren zijn de meter, afgerond werk is de afgelegde afstand.',
          ],
          ask: ['r2'],
        },
        {
          id: 'calendar',
          title: 'De wijzigingskalender',
          teach: [
            'Wijzigingen aan live systemen lopen bij veel klanten via een wijzigingskalender (change calendar): een plek waar geplande wijzigingen en hun tijdsloten staan, zodat niet twee dingen tegelijk de productie raken. Jij meldt je wijziging aan via hun proces. Een wijziging is een geplande aanpassing aan een systeem dat in gebruik is.\n\nPlan je werk om hun sloten heen, niet andersom.',
          ],
          why: [
            'Een live systeem draagt het werk van veel mensen. Raken twee wijzigingen het tegelijk, dan weet niemand welke de storing veroorzaakte, dus plant men er één tegelijk.',
          ],
          simpler: [
            'Denk aan de planning van wegwerkzaamheden. De gemeente laat niet twee wegen tegelijk afsluiten waar het verkeer omheen moet. Wie werk wil doen, meldt het en krijgt een slot.',
          ],
          ask: ['r5'],
        },
        {
          id: 'example',
          title: 'Een epic, uren en één oorzaak',
          example: {
            kind: 'worked',
            text: 'Je leidt een verbeterproject bij een netbeheerder. Je epic in het backlogbord heeft 31 items: 12 gedaan, 15 bezig of te doen en 4 geblokkeerd. Alle 4 wachten op dezelfde testomgeving.\n\nIn het ERP zijn 310 van de 400 geplande uren geboekt, en je schat 40% van het werk klaar.\n\nSamen zeggen ze: de voortgang (12 van 31, ongeveer 39%) klopt met je schatting, maar de uren (78%) lopen ver voor. Eén oorzaak, de testomgeving, houdt 4 items tegen. Haal die weg en herplan: dat is je boodschap aan de sponsor.',
          },
          ask: ['r1'],
        },
      ],
      said: 'Wat je hoort in projecten: “Het staat op geel in Jira, maar in het ERP loopt het anders.”',
      recall: [
        {
          q: 'Op een backlogbord staat het item “Snellere werkvoorbereiding” met 31 onderliggende items. Wat voor soort werkitem is dat?',
          options: [
            'Een epic: een groot stuk werk met features en stories eronder',
            'Een story: een kleine behoefte van een gebruiker',
            'Een bug: een fout die hersteld moet worden',
            'Een feature: een deel van een epic met een eigen datum',
          ],
          answer: 'Een epic: een groot stuk werk met features en stories eronder',
          why: 'Een epic bundelt veel kleinere items tot één groot resultaat. Een story is klein, een bug is een fout en een feature is een deel van een epic.',
        },
        {
          q: 'Jouw epic heeft 31 items, waarvan er 12 gedaan zijn. Hoeveel procent is gedaan? Rond af op een geheel getal.',
          number: 39,
          tolerance: 1,
          unit: '%',
          why: '12 / 31 = 0,387, dus ongeveer 39%.',
          hint: 'Deel het aantal gedane items door het totaal.',
        },
        {
          q: 'Je leest als gast in het ERP dat 310 van de 400 geplande uren zijn geboekt, terwijl het backlogbord 40% van het werk klaar laat zien. Wat zegt dat?',
          options: [
            'Het project ligt voor op schema omdat er al zoveel uren zijn geboekt',
            'De uren lopen voor op de voortgang; zoek de oorzaak en herplan',
            'Het budget is nog ruim, want de geboekte uren liggen onder de 400 geplande uren',
            'Waarschijnlijk foute boekingen; wacht tot de controller de uren heeft gecorrigeerd',
          ],
          answer: 'De uren lopen voor op de voortgang; zoek de oorzaak en herplan',
          why: '78% van de uren voor 40% werk betekent dat het budget sneller opgaat dan het werk klaar komt. Veel uren is geen voortgang. Foute boekingen zijn één mogelijke oorzaak, maar je zoekt de oorzaak uit en herplant in plaats van te wachten.',
        },
        {
          q: 'Vier geblokkeerde items wachten op dezelfde testomgeving. Hoe lees je dat?',
          options: [
            'Als vier problemen die ieder een eigen oplossing nodig hebben',
            'Als één probleem met één oorzaak, dat je gericht kunt oplossen',
            'Als teken dat het team te traag werkt en versterking nodig heeft',
            'Als vier meldingen die je afzonderlijk bij de sponsor neerlegt',
          ],
          answer: 'Als één probleem met één oorzaak, dat je gericht kunt oplossen',
          why: 'Eén oorzaak achter meerdere blokkades is de snelste winst. Vier aparte oplossingen of meldingen laten de gedeelde oorzaak intact, en trage mensen zijn het probleem niet.',
        },
        {
          kind: 'all',
          q: 'Welke drie dingen doe je als gast in de systemen van de klant? Kies alle juiste antwoorden.',
          options: [
            'Je bouwt een eigen bord naast dat van het team',
            'Je vraagt leestoegang en je projectcode',
            'Je haalt geboekte tegenover geplande uren uit het ERP',
            'Je kopieert het backlogbord naar een spreadsheet',
            'Je meldt je wijziging op de wijzigingskalender',
          ],
          answers: [
            'Je vraagt leestoegang en je projectcode',
            'Je haalt geboekte tegenover geplande uren uit het ERP',
            'Je meldt je wijziging op de wijzigingskalender',
          ],
          why: 'Als gast lees je wat er al is en meld je wat jij verandert. Een eigen bord of een kopie in een spreadsheet maakt een tweede bron naast het systeem van de klant.',
        },
        {
          q: 'Je wilt volgende week een wijziging doorvoeren in een systeem dat de klant dagelijks gebruikt. Wat doe je?',
          options: [
            'De wijziging in het weekend doorvoeren als niemand aan het werk is',
            'Het team vragen of ze er last van hebben en daarna beginnen',
            'De wijziging aanmelden op de wijzigingskalender en een vrij tijdslot afspreken',
            'De wijziging eerst doorvoeren en pas melden als er een storing komt',
          ],
          answer: 'De wijziging aanmelden op de wijzigingskalender en een vrij tijdslot afspreken',
          why: 'De kalender zorgt dat niet twee wijzigingen tegelijk de productie raken. Jij plant om hun tijdsloten heen en meldt via hun proces, ook buiten werktijd.',
        },
        {
          kind: 'match',
          q: 'Koppel elke soort werkitem aan wat het is.',
          pairs: [
            ['Epic', 'Een groot stuk werk'],
            ['Feature', 'Een deel van een epic'],
            ['Story', 'Een kleine behoefte van een gebruiker'],
            ['Bug', 'Een fout'],
          ],
          why: 'De lagen lopen van groot naar klein: een epic bevat features, een feature stories, en een bug is een fout die hersteld moet worden.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder als gast. Een productowner van het team zegt: “Je mag niets in ons Jira aanpassen. Als je iets wilt, vraag je het aan mij.”',
        ask: 'Wat zeg je?',
        model: '“Prima, dat is duidelijk. Ik lees alleen mee en filter op mijn epic. Als ik een item mis of een blokkade zie, mail ik jou in plaats van zelf te veranderen. Mag ik elke vrijdag vijf minuten met je doornemen wat er geblokkeerd staat? Dan hoef je niet te gokken wat ik nodig heb.”',
        rubric: [
          'Accepteert de grens van de gast',
          'Zegt hoe hij toch zijn informatie krijgt',
          'Stelt een klein vast gesprek voor',
        ],
        pushback: {
          lines: [
            '“Straks begin je over onze werkwijze en maak je het ingewikkeld.”',
            '“Ik heb geen tijd voor een wekelijks gesprek.”',
          ],
          model: '“Ik begin niet over jullie werkwijze; ik wil alleen weten wat er geblokkeerd staat. Vijf minuten per week, of een mail als het makkelijker is. Alles wat ik van jullie nodig heb, past op één regel per item.”',
          rubric: ['Stelt gerust over de werkwijze', 'Maakt de vraag klein', 'Biedt een lichter alternatief'],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat je als gast in de systemen van een klant doet en wat je er uitleest.',
      terms: [
        {
          term: 'Werkitem',
          def: 'Eén stuk werk op een backlogbord, zoals een epic, feature, story of bug.',
        },
        {
          term: 'Epic',
          def: 'Een groot stuk werk dat uit meerdere features en stories bestaat.',
        },
        {
          term: 'Status van een werkitem',
          def: 'Waar een item in zijn loop staat, zoals To do, In progress, Blocked of Done.',
        },
        {
          term: 'Geboekte uren',
          def: 'De uren die mensen op een projectnummer hebben geschreven, te vinden in het ERP.',
        },
        {
          term: 'Wijzigingskalender',
          def: 'Het overzicht van geplande wijzigingen aan live systemen en hun tijdsloten.',
        },
      ],
    },
    {
      id: 'pm.approach.recordof',
      gist: 'Je bord is de werktool, het systeem van de klant bewaart de officiële cijfers; geef elk feit één thuis en voorkom dubbele invoer.',
      title: 'Wat leeft waar: werktool en systeem van vastlegging',
      pre: [
        {
          q: 'Jouw bord zegt groen, het PMO-rapport zegt rood en de stuurgroep is overmorgen. Wat doe je als eerste?',
          options: [
            'Nagaan uit welk systeem elk getal komt en hoe het daar wordt geteld',
            'Het PMO-rapport overnemen en je bord daaraan aanpassen om discussie te voorkomen',
            'De sponsor vragen welk van de twee getallen hij gelooft',
            'Een week wachten tot het rapport weer ververst is en dan opnieuw vergelijken',
          ],
          answer: 'Nagaan uit welk systeem elk getal komt en hoe het daar wordt geteld',
          why: 'Eerst uitzoeken waarom ze verschillen: bron, moment en definitie. Pas dan beslis je welk getal officieel telt; het overnemen van rood of kiezen op geloof beantwoordt dat niet.',
        },
      ],
      parts: [
        {
          id: 'home',
          title: 'Eén thuis voor elk feit',
          teach: [
            'Je bord zegt dat 18 van 20 taken klaar zijn, het systeem van de klant telt anders. Maak onderscheid tussen je werktool (working tool) en het systeem van vastlegging. Het bord is voor het dagelijkse werk van het team; het systeem van de klant bewaart de officiële cijfers, zoals uren, kosten en de portfoliostatus.\n\nEén regel: een feit heeft één thuis. Het andere systeem toont het, krijgt het via een koppeling of export, of wordt volgens een afspraak bijgewerkt.',
          ],
          why: [
            'Staat een feit op twee plekken, dan wordt het op twee momenten bijgewerkt en lopen ze uiteen. Een vaste thuisplek geeft één bron, en elk ander systeem verwijst ernaar.',
          ],
          simpler: [
            'Denk aan je woonadres. Dat staat officieel in het bevolkingsregister, niet op elke pas in je portemonnee; die tonen het of verwijzen ernaar. Verhuis je, dan pas je één plek aan.',
          ],
          ask: ['r5'],
        },
        {
          id: 'double',
          title: 'Dubbele invoer voorkomen',
          teach: [
            'Voorkom dubbele invoer (double entry): hetzelfde getal twee keer typen. Het kost uren en geeft verschillen. Stel vast welk systeem de bron is, wie het voedt en wat het afsluitmoment (cut-off) is: de datum waarop de cijfers voor de rapportage vastliggen. Het PMO is het project management office, de afdeling van de klant die alle projecten volgt.\n\nWerk de PMO-tool altijd bij vóór dat moment, niet erna, anders staat je project een maand verkeerd.',
            'Is de PMO-tool verplicht? Soms hangt budgetvrijgave of rapportage eraan, en dan voldoe je, met het minimum aan velden. Vraag of je een export kunt krijgen van het sjabloon dat je uit je bord kunt vullen.\n\nZo blijft je werktool voor het team en voldoe je aan de eis zonder dat het team in twee systemen werkt.',
          ],
          why: [
            'Elke keer overtypen is een kans op een tikfout en een moment waarop het ene systeem achterloopt. Een bron, een voeder en een vast afsluitmoment halen die kansen weg.',
            'Een verplichte tool is een eis van de klant, geen keuze van jou. Het doel is de eis te halen met zo weinig extra werk als kan, zodat het team zijn eigen bord blijft gebruiken.',
          ],
          simpler: [
            'Denk aan een gezin dat de boodschappen op de koelkastlijst zet en dan overschrijft in een app. Elke keer overtypen kost tijd en soms vergeet je iets. Spreek af welke lijst telt.',
            'Denk aan een belastingformulier terwijl je al een boekhouding hebt. Je vult de verplichte vakken in op basis van je boekhouding, in plaats van alles opnieuw te bedenken.',
          ],
          ask: ['r0', 'r4'],
        },
        {
          id: 'report',
          title: 'Een rapport lezen',
          teach: [
            'Power BI komt hier alleen voor als bron die je leest, niet als iets dat je ontwerpt. Een rapport lees je goed: welke pagina, welk filter, welke datum? Een dashboard laat zien wat iemand erin voert.',
            'Volg elk getal terug. Uit welk systeem komt het? Wat is het verversmoment (refresh time), de laatste keer dat de gegevens zijn geladen? En wat is de definitie van een getal (metric definition): wat telt als klaar, welke uren tellen mee?',
          ],
          why: [
            'Een rapport is een weergave van gegevens op een bepaald moment, met een bepaald filter. Wie die twee niet kent, leest een getal zonder te weten waar het over gaat.',
            'Hetzelfde getal kan uit een ander systeem komen, van een andere dag zijn of met een andere telregel zijn gemaakt. Pas als je die drie kent, kun je praten over de inhoud in plaats van over het getal.',
          ],
          simpler: [
            'Denk aan een foto in de krant. Je vraagt waar hij is genomen, wanneer en wat er buiten beeld ligt. Zonder dat lees je de foto verkeerd. Een rapport is zo’n foto van de gegevens.',
            'Denk aan twee mensen die het over een uur hebben, de een van werkuren en de ander van factureerbare uren. Ze lijken het oneens over het getal, maar ze tellen anders. Eerst de definitie, dan het getal.',
          ],
          ask: ['r2'],
        },
        {
          id: 'mismatch',
          title: 'Bord groen, rapport rood',
          teach: [
            'De uitzondering: je bord zegt groen en het PMO-rapport zegt rood. Er zijn drie gewone oorzaken. Het rapport is niet ververst. Het rapport telt “klaar” anders dan jij. Uren zijn op een andere code geboekt.\n\nControleer ze in die volgorde, het goedkoopst eerst.',
          ],
          why: [
            'Het verversmoment controleer je in een minuut, een definitie vraagt een gesprek en een boeking uitzoeken kost uren. Begin bij wat het snelst uit te sluiten is, dan hoef je de rest vaak niet meer.',
          ],
          simpler: [
            'Denk aan een lamp die niet brandt. Eerst kijk je of de stekker erin zit, dan of de gloeilamp stuk is, en pas dan haal je de bedrading uit de muur. Je begint bij wat het goedkoopst te controleren is.',
          ],
          ask: ['r3', 'r6'],
        },
        {
          id: 'example',
          title: 'Verschil tussen bord en rapport',
          example: {
            kind: 'faded',
            text: 'Je bord zegt dat jouw project groen is: 18 van 20 taken zijn klaar. Het PMO-rapport, in Power BI, zegt rood: 60% klaar en uren 15% boven plan. Het rapport ververst elke maandagochtend en je leest het donderdag. Het rapport telt een taak pas als klaar na acceptatie door de klant. Sinds vorige week boeken twee collega’s van een ander project hun uren op de code van jouw project.',
            ask: 'Welke drie oorzaken kunnen het verschil verklaren, en hoe controleer je ze?',
            reveal: 'Verversmoment: het rapport is drie dagen oud, dus taken van deze week staan er nog niet in; check de datum van de laatste verversing. Definitie: jij telt “klaar” bij afronding, het rapport na acceptatie; laat zien hoeveel van de 18 nog op acceptatie wachten. Code: twee collega’s van een ander project boeken op jouw code, dus jouw uren lijken te hoog; vraag de boekingen van de afgelopen weken op. Geen van de drie is een fout van iemand; het zijn drie verschillen in bron, moment en definitie. Leg ze vast en spreek af welk getal officieel telt.',
          },
          ask: ['r1'],
        },
      ],
      said: 'Wat je hoort in projecten: “Mijn bord zegt groen, dat rapport klopt niet.”',
      recall: [
        {
          q: 'Vier teamleiders typen elke maand hun cijfers uit het bord over in het PMO-systeem. Wat is de eerste stap om die dubbele invoer weg te nemen?',
          options: [
            'Het bord afschaffen en het team in het PMO-systeem laten werken',
            'Een extra controle toevoegen waarbij twee mensen de invoer vergelijken',
            'Het PMO vragen de cijfers voortaan uit het bord over te nemen',
            'Vaststellen welk systeem de bron is, wie het voedt en wat het afsluitmoment is',
          ],
          answer: 'Vaststellen welk systeem de bron is, wie het voedt en wat het afsluitmoment is',
          why: 'Elk feit krijgt één thuis; daarvoor stel je bron, voeding en afsluitmoment vast. Het bord afschaffen of controleren verplaatst het probleem, en het PMO kan geen cijfers overnemen zonder afspraak.',
        },
        {
          q: 'Een rapport ververst elke maandagochtend. Je leest het donderdagmiddag. Hoeveel dagen oud zijn de gegevens ongeveer?',
          number: 3,
          tolerance: 0.5,
          unit: 'dagen',
          why: 'Van maandagochtend tot donderdagmiddag zijn het ongeveer 3 dagen.',
          hint: 'Tel de dagen tussen het verversmoment en het moment waarop je leest.',
        },
        {
          q: 'Je opent een Power BI-rapport van het PMO waarin jouw project op rood staat. Welke vraag stel je als eerste over het getal?',
          options: [
            'Wie heeft het rapport gebouwd en in welke tool is het gemaakt?',
            'Uit welk systeem komt het, wanneer is het ververst en wat telt mee?',
            'Welke kleuren en grenzen gebruikt het rapport voor groen en rood?',
            'Wie is de eigenaar van het rapport en wie kan het aanpassen?',
          ],
          answer: 'Uit welk systeem komt het, wanneer is het ververst en wat telt mee?',
          why: 'Je leest het rapport als bron, dus je volgt elk getal naar herkomst, verversmoment en definitie. Bouwer, kleurgrenzen en eigenaar zijn nuttige feiten, maar verklaren niet waarom het getal rood is.',
        },
        {
          q: 'Bord en rapport verschillen: 18 van 20 taken klaar tegenover 60% in het rapport. Je wilt eerst de goedkoopste verklaring uitsluiten. Welke is dat?',
          options: [
            'Of het rapport “klaar” anders telt dan jouw bord',
            'Of er uren op een andere projectcode zijn geboekt',
            'Het verversmoment van het rapport: hoe oud zijn de gegevens?',
            'Of er taken ten onrechte als klaar zijn aangevinkt op het bord',
          ],
          answer: 'Het verversmoment van het rapport: hoe oud zijn de gegevens?',
          why: 'Een verouderd rapport is de eenvoudigste oorzaak en kost één blik; daarna volgen de definitie van klaar en de projectcode. Je eigen aanvinkfouten controleer je pas als de andere drie geen verklaring geven.',
        },
        {
          kind: 'match',
          q: 'Koppel elk begrip aan wat het betekent.',
          pairs: [
            ['Werktool', 'De tool waarin het team dagelijks werkt, zoals het bord'],
            ['Dubbele invoer', 'Hetzelfde getal twee keer typen'],
            ['Afsluitmoment', 'De datum waarop de cijfers voor de rapportage vastliggen'],
            ['Systeem van vastlegging', 'Waar het officiële cijfer staat'],
          ],
          why: 'Het bord is je werktool, het systeem van vastlegging bewaart het officiële cijfer, dubbele invoer is het overtypen ertussen en het afsluitmoment bepaalt wanneer de cijfers vastliggen.',
        },
        {
          q: 'Je bord zegt dat 18 van 20 taken klaar zijn, maar het systeem van de klant telt het anders. Welke telt als officieel?',
          options: [
            'Het bord van het team, want dat is het meest actueel',
            'Het gemiddelde van het bord en het systeem van de klant',
            'Het bord, zolang het team het eens is over de taken',
            'Het systeem van vastlegging, want dat bewaart de officiële cijfers',
          ],
          answer: 'Het systeem van vastlegging, want dat bewaart de officiële cijfers',
          why: 'Het systeem van vastlegging bewaart de officiële cijfers en heeft het laatste woord als bronnen verschillen. Je bord blijft je werktool voor het dagelijkse werk.',
        },
        {
          kind: 'all',
          q: 'Je bord zegt groen en het PMO-rapport rood. Welke drie oorzaken zijn gewoon? Kies alle juiste antwoorden.',
          options: [
            'Iemand heeft op het bord per ongeluk een taak afgevinkt',
            'Het rapport is niet ververst',
            'Het rapport telt klaar anders dan jij',
            'Uren zijn op een andere code geboekt',
            'Het rapport is gebouwd door iemand die het project niet kent',
          ],
          answers: ['Het rapport is niet ververst', 'Het rapport telt klaar anders dan jij', 'Uren zijn op een andere code geboekt'],
          why: 'De gewone verklaringen zijn het verversmoment, de definitie van klaar en een andere boekingscode. Een vinkfout of wie het rapport bouwde komen pas later aan bod.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. De PMO-medewerker zegt: “Je project staat rood in ons rapport. Je moet het bijwerken in onze tool, vandaag nog.” Op jouw bord staat alles groen en het team heeft geen tijd voor dubbel werk.',
        ask: 'Wat zeg je?',
        model: '“Ik werk het vandaag bij, dat is verstandig. Maar ik wil ook weten waarom ons beeld verschilt: volgens mij telt jullie rapport een taak pas als klaar na acceptatie. Kunnen we de definitie naast elkaar leggen? Dan kan ik een export voor jullie sjabloon maken uit ons bord, en hoeft het team niet dubbel in te voeren.”',
        rubric: [
          'Voldoet aan de eis van vandaag',
          'Zoekt de oorzaak van het verschil in de definitie',
          'Stelt een export voor tegen dubbel werk',
        ],
        pushback: {
          lines: [
            '“Wij hebben onze definitie niet voor jou bedacht. Jij moet je aanpassen.”',
            '“Een export maken kost mij tijd die ik niet heb.”',
          ],
          model: '“Ik pas me aan, dat is niet de vraag. Ik wil alleen precies weten wanneer jullie een taak als klaar tellen, zodat mijn getal hetzelfde meet. De export maak ik zelf; ik heb alleen jullie veldnamen nodig. Dat scheelt jullie het overtypen elke week.”',
          rubric: [
            'Past zich aan zonder te vechten',
            'Neemt het werk van de export zelf op zich',
            'Vraagt alleen om de veldnamen',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat in je werktool leeft en wat in het systeem van vastlegging, en hoe je een verschil tussen twee rapporten uitzoekt.',
      terms: [
        {
          term: 'Werktool',
          def: 'De tool waarin het team dagelijks werkt, zoals het bord; niet noodzakelijk het systeem van vastlegging.',
        },
        {
          term: 'Dubbele invoer',
          def: 'Hetzelfde getal in twee systemen typen, wat uren kost en verschillen geeft.',
        },
        {
          term: 'Afsluitmoment',
          def: 'De datum waarop de cijfers voor de rapportage vastliggen.',
        },
        {
          term: 'Verversmoment',
          def: 'Het tijdstip waarop een rapport of datawarehouse voor het laatst nieuwe data kreeg.',
        },
        {
          term: 'Definitie van een getal',
          def: 'De afspraak over wat een getal precies telt, zoals wat “klaar” is of welke uren meetellen.',
        },
      ],
    },
    {
      id: 'pm.approach.landscape',
      gist: 'Zoek per soort gegevens de data-eigenaar, onderhandel vroeg met het PMO over hoe je wordt gemeten, en reken op leveranciersrisico en technische wijzigingen.',
      title: 'Het toollandschap als senior',
      pre: [
        {
          q: 'Twee managers van de klant noemen elk een ander getal voor “uren op project X” uit hetzelfde rapport. De stuurgroep is overmorgen. Wat helpt het meest om dit op te lossen?',
          options: [
            'Uitzoeken wie de data-eigenaar is en wie de definitie bepaalt',
            'Het rapport laten herbouwen met een gedeelde filterinstelling voor beide managers',
            'Het getal laten bevestigen door degene die het rapport heeft gebouwd',
            'De twee getallen naast elkaar in het rapport zetten met een toelichting',
          ],
          answer: 'Uitzoeken wie de data-eigenaar is en wie de definitie bepaalt',
          why: 'Een geschil over een getal gaat vrijwel altijd over de definitie; wie die bezit, beslist. Herbouwen, de bouwer vragen of beide getallen tonen laat de definitie ongemoeid.',
        },
      ],
      parts: [
        {
          id: 'owner',
          title: 'De data-eigenaar',
          teach: [
            'Stel: bij de klant wordt “klaar” in drie systemen anders geteld. Wat een senior weegt: wie is de data-eigenaar (data owner)? Per soort gegevens is het iemand anders: de controller bezit uren en kosten, de IT-eigenaar het systeem, een businessmanager de definities. Een geschil over een getal gaat bijna altijd over de definitie.\n\nZoek de eigenaar voordat het geschil ontstaat, en schrijf de definitie op waar iedereen haar ziet.',
          ],
          why: [
            'Wie een gegeven bezit, mag bepalen wat het betekent. Is dat niet vooraf gezegd, dan beslist in een geschil wie het hardst roept en niet wie erover gaat.',
          ],
          simpler: [
            'Denk aan een clubkas met een penningmeester. Wie wil weten wat contributie betekent, vraagt het hem, niet de leden die er elk een eigen idee over hebben. Hij heeft het laatste woord.',
          ],
          ask: ['r0'],
        },
        {
          id: 'pmo',
          title: 'Het PMO en de assurance',
          teach: [
            'Het PMO bepaalt vaak hoe jij wordt gemeten: welke kengetallen, welk sjabloon, wat “groen” is. Onderhandel dat vroeg en niet na de eerste rode status.\n\nAssurance is een onafhankelijke controle dat het project doet wat het zegt; ook jouw tools moeten die controle kunnen doorstaan.',
          ],
          why: [
            'Wie meet, bepaalt wat telt. Een maatstaf die je pas na een rode status leert kennen, voelt als een nieuwe regel midden in het spel, en dan krijg je discussie in plaats van sturing.',
          ],
          simpler: [
            'Denk aan een wedstrijd waarvan de scheidsrechter de regels vooraf uitlegt of pas na de eerste fout. Vooraf kun je erop sturen, achteraf krijg je ruzie. Spreek de maatstaf af voor het fluitsignaal.',
          ],
          ask: ['r4'],
        },
        {
          id: 'vendor',
          title: 'Leveranciersrisico',
          teach: [
            'Leveranciersrisico (vendor risk): tools veranderen, worden samengevoegd of verdwijnen. Een voorbeeld, volgens Microsoft zelf: Project for the web is in 2025 uitgefaseerd en de gebruikers zijn naar Planner gestuurd; Project Online volgde in 2026.\n\nLeg je plan dus niet vast aan één product zonder plan B. Schrijf op welke functie je nodig hebt en wanneer je zou verhuizen; dat is goedkoper dan een noodverhuizing.',
          ],
          why: [
            'Een leverancier beslist over zijn producten, niet de klant en niet jij. Wordt een product uitgefaseerd, dan moet iedereen die ervan afhangt verhuizen op een moment dat hij niet koos.',
          ],
          simpler: [
            'Denk aan een huurhuis. De huisbaas kan de woning verkopen, en dan moet je weg. Wie weet wat hij in een huis nodig heeft en welke andere woningen passen, verhuist rustig.',
          ],
          ask: ['r1'],
        },
        {
          id: 'change',
          title: 'Technische wijzigingen bereiken je',
          teach: [
            'In technische bedrijven verschuift een technische wijziging (engineering change) in het PLM-systeem jouw plan: een nieuwe tekeningrevisie of een ander onderdeel betekent andere levertijden en extra werk. Vraag hoe wijzigingen jou bereiken: wie meldt ze, met welke doorlooptijd, en waar kun je je abonneren?\n\nZonder die route hoor je het pas als de monteur het merkt.',
          ],
          why: [
            'Een ontwerpwijziging begint bij de ontwerper en bereikt de planning alleen als iemand de schakel legt. Zonder vaste route ontdek je haar pas wanneer onderdelen niet passen of niet leverbaar zijn.',
          ],
          simpler: [
            'Denk aan een kok die het recept halverwege verandert zonder de inkoper te bellen. De inkoper bestelt nog de oude ingrediënten. Pas aan tafel blijkt het mis. Een afgesproken route voorkomt dat.',
          ],
          ask: ['r2'],
        },
        {
          id: 'questions',
          title: 'Vragen per rol',
          teach: [
            'De geloofwaardige vragen per rol. Aan de controller: welke uren en kosten tellen officieel en wanneer is het afsluitmoment? Aan het PMO: wat betekent “groen” hier, en wat gebeurt er bij rood? Aan de IT-eigenaar: wat verandert er in de komende maanden aan de systemen, en wat kost een koppeling?\n\nZo laat je zien dat je het landschap begrijpt en niet alleen je eigen bord.',
          ],
          why: [
            'Elke rol bewaakt één deel van het landschap en kent daar het antwoord op. Een vraag aan de verkeerde persoon geeft een gok of een doorverwijzing; een goed gerichte vraag laat zien dat je weet wie wat beheert.',
          ],
          simpler: [
            'Denk aan een verhuizing: de makelaar vraag je naar de prijs, de aannemer naar de verbouwing en de buurman naar de buurt. Wie dezelfde vraag aan alle drie stelt, krijgt drie halve antwoorden.',
          ],
          ask: ['r5'],
        },
        {
          id: 'example',
          title: 'Een systeem dat wordt vervangen',
          example: {
            kind: 'faded',
            text: 'Je project bij een netbeheerder loopt van week 1 tot en met week 26. De IT-eigenaar meldt dat het portfoliosysteem aan het begin van week 15 wordt vervangen. Het PMO zegt: “Daar merk jij niets van.” Je rapporteert wekelijks vanuit het oude systeem en je plan hangt aan een koppeling met het ERP.',
            ask: 'Welke risico’s zie je voor het project en welke vragen stel je?',
            reveal: 'Twaalf van de zesentwintig weken lopen op het nieuwe systeem. Risico’s: de koppeling met het ERP werkt niet meer, historische gegevens en definities verschuiven, en de rapportage valt rond de overgang weg. Vragen: wie is de data-eigenaar van mijn gegevens bij de migratie, worden mijn projectcodes en baselines overgenomen, welke datum is het afsluitmoment rond de overstap, en wat is het plan B voor de rapportage? Leg ze vast in je risicolijst met een eigenaar bij de klant en vraag een testrapportage vóór week 15.',
          },
          ask: ['r3'],
        },
      ],
      said: 'Wat je hoort in projecten: “Die koppeling regelt IT wel, daar hoef jij je niet druk over te maken.”',
      recall: [
        {
          q: 'In week twee van een project merk je dat “klaar” bij de klant in drie systemen anders wordt geteld. Het is nog geen geschil. Waarom zoek je nu al de data-eigenaar?',
          options: [
            'Zij betalen de tool en zijn daarom eigenaar van de gegevens',
            'Zij kunnen een getal sneller laten verversen in het systeem dan de IT-eigenaar',
            'De data-eigenaar bepaalt de definitie en kan een geschil beslechten',
            'Het PMO overlegt bij voorkeur met data-eigenaren over de meetmethode',
          ],
          answer: 'De data-eigenaar bepaalt de definitie en kan een geschil beslechten',
          why: 'Een geschil gaat bijna altijd over de definitie; zoek de eigenaar vóór het geschil en leg de definitie vast. Wie betaalt of ververst, bepaalt niet wat een getal betekent.',
        },
        {
          q: 'Je project van 26 weken gebruikt een planningstool die de leverancier over vier maanden gaat uitfaseren. Wat doe je?',
          options: [
            'Wachten op de aankondiging van de leverancier over de opvolger',
            'Opschrijven welke functie je nodig hebt en een verhuisdatum plannen',
            'Nu al de gegevens naar een spreadsheet halen',
            'De sponsor vragen bij de leverancier te lobbyen voor verlenging',
          ],
          answer: 'Opschrijven welke functie je nodig hebt en een verhuisdatum plannen',
          why: 'Een geplande verhuizing is goedkoper dan een noodverhuizing; leg de benodigde functie en het verhuismoment vast. Wachten of lobbyen laat je plan van één product afhangen.',
        },
        {
          q: 'In een fabriek verschuift een technische wijziging in het PLM regelmatig de levertijd van onderdelen. Wat vraag je om je plan daartegen te beschermen?',
          options: [
            'Welke technische wijzigingen vorig jaar zijn doorgevoerd en wat ze kostten',
            'Hoe wijzigingen jou bereiken: wie meldt ze, hoe vroeg en waar abonneer je je',
            'Wie in het PLM de rechten heeft om een technische wijziging goed te keuren',
            'Welke tekeningen al met de leveranciers zijn afgestemd en vastgelegd',
          ],
          answer: 'Hoe wijzigingen jou bereiken: wie meldt ze, hoe vroeg en waar abonneer je je',
          why: 'Zonder meldroute hoor je een wijziging pas als de monteur het merkt; vraag wie meldt, met welke doorlooptijd en waar je je abonneert. Geschiedenis, rechten en afstemming zeggen niet hoe wijzigingen jou bereiken.',
        },
        {
          q: 'Het nieuwe portfoliosysteem gaat live aan het begin van week 15; het project eindigt aan het eind van week 26. Hoeveel projectweken lopen op het nieuwe systeem?',
          number: 12,
          tolerance: 0.1,
          unit: 'weken',
          why: 'Week 15 tot en met 26 is 26 − 15 + 1 = 12 weken.',
          hint: 'Tel vanaf de eerste week op het nieuwe systeem tot en met de laatste projectweek.',
        },
        {
          kind: 'match',
          q: 'Koppel elk begrip aan wat het betekent.',
          pairs: [
            ['Data-eigenaar', 'Beslist wat een gegeven betekent'],
            ['PMO', 'Bepaalt hoe jij wordt gemeten'],
            ['Assurance', 'Onafhankelijke controle of het project doet wat het zegt'],
            ['Leveranciersrisico', 'Een tool die verandert of verdwijnt terwijl je ervan afhangt'],
          ],
          why: 'Elk begrip hoort bij een eigen rol of risico: de data-eigenaar de betekenis, het PMO de maatstaf, assurance de onafhankelijke controle en leveranciersrisico de afhankelijkheid van een product.',
        },
        {
          kind: 'all',
          q: 'Welke twee vragen stel je aan de controller? Kies alle juiste antwoorden.',
          options: [
            'Wat betekent groen hier, en wat gebeurt er bij rood?',
            'Welke uren en kosten tellen officieel?',
            'Wat verandert er de komende maanden aan de systemen?',
            'Wanneer is het afsluitmoment?',
            'Wat kost een koppeling?',
          ],
          answers: ['Welke uren en kosten tellen officieel?', 'Wanneer is het afsluitmoment?'],
          why: 'De controller bezit uren en kosten en kent het afsluitmoment. De betekenis van groen hoort bij het PMO, de komende veranderingen en de kosten van een koppeling bij de IT-eigenaar.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. De IT-eigenaar meldt dat het portfoliosysteem halverwege je project wordt vervangen. Het PMO zegt: “Daar merk jij niets van, wij regelen dat.”',
        ask: 'Wat zeg je?',
        model: '“Fijn dat jullie het regelen. Mag ik drie dingen weten, zodat ik mijn project erop kan voorbereiden? Wordt mijn projectcode overgenomen, wanneer is het afsluitmoment rond de overstap, en kan ik vooraf een testrapport zien? Dan zet ik het als risico in mijn lijst en hoef ik jullie later niet te storen.”',
        rubric: ['Waardeert dat het PMO het regelt', 'Stelt drie concrete vragen', 'Zet het als risico in de eigen lijst'],
        pushback: {
          lines: [
            '“Je overdrijft. Bij de vorige overstap merkte niemand er iets van.”',
            '“We hebben nu geen tijd voor jouw vragen, de planning is vol.”',
          ],
          model: '“Dan is het mooi als het weer zo gaat. Ik vraag alleen om drie antwoorden op één A4, wanneer het jullie uitkomt, zodat ik het project kan beschermen. Gaat het soepel, dan heeft het ons allebei alleen een kwartier gekost.”',
          rubric: ['Gaat niet in discussie over overdrijven', 'Maakt de vraag klein en flexibel', 'Zet kosten naast mogelijke winst'],
        },
      },
      sayIt: 'Leg in 60 seconden uit welke vragen je als senior stelt aan de controller, het PMO en de IT-eigenaar over het toollandschap.',
      terms: [
        {
          term: 'Data-eigenaar',
          def: 'Persoon of afdeling die beslist wat een gegeven betekent en zorgt dat het klopt.',
        },
        {
          term: 'Leveranciersrisico',
          def: 'Het risico dat een tool verandert, wordt samengevoegd of verdwijnt terwijl je project ervan afhangt.',
        },
        {
          term: 'Technische wijziging',
          def: 'Een wijziging in een tekening, onderdeel of ontwerp die planning en levertijden kan verschuiven.',
        },
        {
          term: 'Assurance',
          def: 'Een onafhankelijke toets die beslissers vertrouwen geeft dat een programma op koers ligt en eerlijk rapporteert.',
        },
      ],
    },
  ],
};
