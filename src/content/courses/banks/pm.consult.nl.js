// Toetsbank pm.consult (Nederlands): vaste vragen voor de onderwerp- en niveautoetsen. Id’s b1, b2, ... nooit hergebruiken; een vervallen item gaat in retired.
export default {
  items: [
    {
      id: 'b1',
      topic: 'offer',
      level: 1,
      source: {
        lesson: 'pm.consult.proposal',
        quote: 'Een offerte wint op de eerste pagina: begin met het probleem van de klant in zijn getallen'
      },
      kind: 'mc',
      q: 'Na een eerste gesprek vraagt de verkoopdirecteur van een brouwerij je om een offerte. Ze vertelt dat de bottellijn per ploeg ongeveer 22 keer stilstaat, telkens zo’n 6 minuten, en dat ze er in oktober minder dan 10 per ploeg van wil maken. Welke opening van pagina één werkt het best?',
      options: [
        'Al twintig jaar helpen wij brouwerijen en tappers in negen landen om hun bedrijfsvoering efficiënter en betrouwbaarder te laten draaien.',
        'Uw bottellijn staat per ploeg ongeveer 22 keer stil, telkens zo’n 6 minuten. U wilt in oktober onder de 10 stops per ploeg zitten.',
        'Brouwerijen staan onder druk op hun marges en operational excellence is vandaag een beslissende hefboom voor de hele sector geworden.',
        'Deze offerte beschrijft onze aanpak in drie fasen, het team dat het werk gaat doen en de kosten die bij elke fase horen.'
      ],
      answer: 'Uw bottellijn staat per ploeg ongeveer 22 keer stil, telkens zo’n 6 minuten. U wilt in oktober onder de 10 stops per ploeg zitten.',
      why: 'Op pagina één besluit de sponsor of je haar probleem begrepen hebt, dus daar hoort het in haar eigen getallen. Een trend in de sector, je staat van dienst en je methode doen er allemaal toe, maar komen later in het document.'
    },
    {
      id: 'b2',
      topic: 'offer',
      level: 1,
      source: { lesson: 'pm.consult.proposal', quote: 'Het niveau van de maatstaf vandaag, gemeten voordat het werk begint, zodat je het resultaat later kunt laten zien.' },
      kind: 'mc',
      q: 'Je gaat een luchthaven helpen met verkeerd geleide bagage. De manager operations zegt: “We willen gewoon minder kwijte koffers.” Wat leg je vast voordat je een doel in de offerte zet?',
      options: [
        'Dat fase 1 de maatstaf en het doel bepaalt, nadat het contract getekend is',
        'Een doel om het aantal verkeerd geleide koffers te halveren, zodat de sponsor ziet dat je ambitieus bent',
        'Het gemiddelde van de sector voor verkeerd geleide bagage, als niveau waar deze luchthaven vanaf verbetert',
        'Wat als verkeerd geleid telt, hoeveel koffers per duizend dat nu zijn en welk niveau een succes is'
      ],
      answer: 'Wat als verkeerd geleid telt, hoeveel koffers per duizend dat nu zijn en welk niveau een succes is',
      why: 'Een maatstaf werkt pas als beide kanten weten hoe hij geteld wordt, waar hij nu staat en welk niveau succes is. Stel je dat uit, dan wordt het “minder” van de sponsor aan het eind een discussie, en een sectorgemiddelde zegt niets over deze luchthaven.'
    },
    {
      id: 'b3',
      topic: 'offer',
      level: 2,
      source: { lesson: 'pm.consult.pricing', quote: 'Prijs met dagtarief, waarde of vaste prijs, reken risico-opslag bij een vaste prijs, leg meerwerk schriftelijk vast' },
      kind: 'match',
      q: 'Een eenmanskantoor krijgt vier verzoeken. Koppel elk verzoek aan de manier van prijzen of werken die het best past.',
      pairs: [
        [ 'Een IT-manager wil een consultant voor het komende kwartaal op locatie en kan nog niet zeggen wat het werk gaat worden', 'Dagtarief' ],
        [ 'Een klant wil een duidelijk afgebakende audit van twee magazijnen met één schriftelijk rapport', 'Vaste prijs met een strakke scope' ],
        [ 'Een distributeur die je goed kent wil de voorraadkosten verlagen; de controller kan de besparing meten en jij stuurt de hefbomen', 'Waardegebaseerde prijs' ],
        [ 'Halverwege een opdracht met vaste prijs vraagt de klant om een derde magazijn erbij', 'Meerwerk afspreken' ]
      ],
      why: 'Waar het werk niet te voorzien is, houdt een dagtarief het risico bij de klant. Een afgebakende klus past bij een vaste prijs met een strakke scope. Een meetbaar resultaat dat je zelf stuurt, bij een klant die je vertrouwt, is waar een waardegebaseerde fee past. Een derde magazijn is nieuwe scope: leg het als meerwerk vast, met dagen en prijs.'
    },
    {
      id: 'b4',
      topic: 'offer',
      level: 2,
      source: { lesson: 'pm.consult.pricing', quote: 'De opgeschreven lijst van wat je oplevert, en wat niet.' },
      kind: 'all',
      q: 'In een offerte met vaste prijs voor een voedselfabriek staat deze scope: analyse van vullijn 1 en 2, 8 interviews met operators, één schriftelijk rapport en twee workshops van drie uur. Welke latere verzoeken vallen buiten de afgesproken scope? Selecteer alles wat past.',
      options: [
        'Vullijn 3 aan de analyse toevoegen',
        'De grafieklabels in het rapport duidelijker maken, omdat de sponsor ze lastig te lezen vond',
        'Vier extra interviews met operators houden omdat de nachtploeg te laat begon',
        'De samenvatting voor de directie inkorten tot één pagina',
        'Een derde workshop houden, nu voor de onderhoudsafdeling'
      ],
      answers: [
        'Vullijn 3 aan de analyse toevoegen',
        'Vier extra interviews met operators houden omdat de nachtploeg te laat begon',
        'Een derde workshop houden, nu voor de onderhoudsafdeling'
      ],
      why: 'De scope noemt lijn 1 en 2, acht interviews, één rapport en twee workshops. Een derde lijn, vier extra interviews en een derde workshop zijn extra werk, dus elk daarvan vraagt om meerwerk met dagen en prijs. Duidelijkere labels en een kortere samenvatting verfijnen alleen het rapport dat je al schuldig bent.'
    },
    {
      id: 'b5',
      topic: 'offer',
      level: 2,
      source: { lesson: 'pm.consult.pricing', quote: 'Een extra 15 tot 25% op een vaste prijs voor wat je nog niet kunt weten.' },
      kind: 'order',
      q: 'Een opdracht is geschat op 20 dagen tegen €1.000 per dag. Het kost 26 dagen, waarvan 3 doordat de klant zijn data te laat leverde, iets wat in de offerte als aanname stond. Zet vier manieren waarop je betaald had kunnen worden op volgorde, van de laagste fee naar de hoogste.',
      items: [
        'Vaste prijs zonder risico-opslag, achteraf niets toegevoegd',
        'Vaste prijs met 20% risico-opslag, achteraf niets toegevoegd',
        'Dagtarief voor alle 26 gewerkte dagen',
        'Vaste prijs met 20% risico-opslag, plus meerwerk voor de 3 late dagen'
      ],
      why: 'Zonder opslag betaalt de vaste prijs €20.000 voor 26 dagen werk. Met 20% opslag is het €24.000. Bij een dagtarief declareer je alle 26 dagen, dus €26.000. Opslag plus meerwerk voor de 3 dagen die aan de kant van de klant lagen geeft €24.000 plus €3.000, dus €27.000.'
    },
    {
      id: 'b6',
      topic: 'offer',
      level: 3,
      source: { lesson: 'pm.consult.valuefee', quote: 'Een mix van een vaste fee voor het werk en een variabel deel voor het resultaat.' },
      kind: 'all',
      q: 'Je biedt een webwinkel een hybride fee aan om het retourpercentage omlaag te brengen: een vaste fee voor je werk plus een bonus voor het resultaat. Welke conceptclausules voor de bonus lopen waarschijnlijk uit op een geschil? Selecteer alles wat past.',
      options: [
        'De bonus wordt betaald als het retourpercentage nadat het werk klaar is “duidelijk lager dan eerder” is',
        'Retouren worden per honderd bestellingen geteld, zodat een drukke uitverkoop het cijfer niet vertekent',
        'De bonus volgt de totale omzetgroei van de webwinkel in het contractjaar, die jij mee hebt helpen verhogen',
        'Het resultaat wordt genomen uit de ene beste week van de laatste maand van het contract',
        'Een bescheiden bonus, alleen betaald als het retourpercentage in het laatste kwartaal onder een afgesproken niveau blijft'
      ],
      answers: [
        'De bonus wordt betaald als het retourpercentage nadat het werk klaar is “duidelijk lager dan eerder” is',
        'De bonus volgt de totale omzetgroei van de webwinkel in het contractjaar, die jij mee hebt helpen verhogen',
        'Het resultaat wordt genomen uit de ene beste week van de laatste maand van het contract'
      ],
      why: 'Een bonus loopt pas zonder ruzie als beide kanten weten wat “lager” betekent. Een vage formulering laat het beginniveau open, één beste week verbergt de trend, en de totale omzetgroei wordt door veel meer bepaald dan door jouw werk. Tellen per honderd bestellingen en een afgesproken niveau over een heel kwartaal laten weinig om over te twisten.'
    },
    {
      id: 'b7',
      topic: 'offer',
      level: 3,
      source: { lesson: 'pm.consult.valuefee', quote: 'Het deel van een fee dat afhangt van een gemeten resultaat.' },
      kind: 'best',
      q: 'Een adviseur stelt een fee voor waarvan 40% een succesfee is op besparingen die ze zelf helpt berekenen. Welke waarborg voor haar onafhankelijkheid is het beste?',
      options: [
        'Vooraf schriftelijk afspreken dat de controller van de klant de methode bepaalt en de berekening doet',
        'Aan het eindrapport een zin toevoegen dat een deel van de fee afhangt van de besparing',
        'Een collega uit haar eigen kantoor de berekening van de besparing laten nakijken voordat die gefactureerd wordt',
        'Elk besparingsbedrag met een tiende naar beneden afronden, zodat de klant altijd een voorzichtige claim ziet, hoe het project ook afloopt'
      ],
      answer: 'Vooraf schriftelijk afspreken dat de controller van de klant de methode bepaalt en de berekening doet',
      close: 'Aan het eindrapport een zin toevoegen dat een deel van de fee afhangt van de besparing',
      why: 'Het risico is dat je inkomen afhangt van een getal dat je zelf helpt meten. De schoonste waarborg haalt het meten uit je handen: de methode ligt vóór het werk vast en de controller van de klant doet de berekening. Melden aan het eind, nakijken door je eigen kantoor en zelf een korting inbouwen laten het getal allemaal bij jou.'
    },
    {
      id: 'b8',
      topic: 'offer',
      level: 4,
      source: { lesson: 'pm.consult.bid', quote: 'De kans op een risico maal de extra dagen die het zou kosten.' },
      kind: 'mc',
      q: 'Je prijst twee offertes met een vaste prijs. Opdracht 1 heeft één risico: 30% kans op 12 extra dagen. Opdracht 2 heeft er drie: 25% kans op 8 extra dagen, 50% kans op 3 extra dagen en 10% kans op 15 extra dagen. Welke opdracht krijgt de grootste risicoreservering, en met hoeveel?',
      options: [
        'Opdracht 1, met 3,6 dagen',
        'Opdracht 2, met 14 dagen',
        'Opdracht 2, met 1,4 dagen',
        'Opdracht 1, met 1,4 dagen'
      ],
      answer: 'Opdracht 2, met 1,4 dagen',
      why: 'De verwachte dagen van een risico zijn de kans maal de extra dagen. Opdracht 1: 0,3 × 12 = 3,6 dagen. Opdracht 2: 0,25 × 8 + 0,5 × 3 + 0,1 × 15 = 2 + 1,5 + 1,5 = 5 dagen. Opdracht 2 ligt dus 1,4 dagen hoger. Tel je de extra dagen op zonder de kansen (26 tegen 12), dan lijkt het verschil 14 dagen.'
    },
    {
      id: 'b9',
      topic: 'offer',
      level: 4,
      source: { lesson: 'pm.consult.bid', quote: 'De laagste prijs die je accepteert; daaronder zeg je nee.' },
      kind: 'best',
      q: 'Het is eind van het jaar. Voor dezelfde weken staat een vaste opdracht van 16 dagen tegen €1.300 per dag voor je klaar, en een nieuwe klant vraagt om een vaste prijs voor een klus van ongeveer 16 dagen, met een zichtbaar risico op uitloop. Wat is de beste manier om je ondergrens voor dit bod te bepalen?',
      options: [
        'Op je gewone dagtarief maal 16 dagen, want een bod eronder schept een precedent voor latere gesprekken met deze klant',
        'Op het budget dat de nieuwe klant noemt, min een klein beetje korting om het werk te winnen',
        'Op de prijs van je laatste offerte met vaste prijs, want de markt heeft al laten zien dat die prijs wordt geaccepteerd',
        'Op wat de vaste opdracht voor die weken oplevert, plus een toeslag voor het risico in het nieuwe bod'
      ],
      answer: 'Op wat de vaste opdracht voor die weken oplevert, plus een toeslag voor het risico in het nieuwe bod',
      close: 'Op je gewone dagtarief maal 16 dagen, want een bod eronder schept een precedent voor latere gesprekken met deze klant',
      why: 'Je ondergrens volgt uit je alternatieven: hier €20.800 voor dezelfde weken, zonder risico op uitloop. Het nieuwe bod moet dat verslaan nadat je het risico erin hebt geprijsd, anders zeg je nee. Je gebruikelijke tarief, het budget van de klant en je laatste offerte zeggen niets over wat je opgeeft door ja te zeggen.'
    },
    {
      id: 'b10',
      topic: 'offer',
      level: 4,
      source: { lesson: 'pm.consult.bid', quote: 'Werken tegen uurtarief met een maximum waarboven je stopt of opnieuw afspreekt.' },
      kind: 'best',
      q: 'Een ziekenhuislaboratorium wil een studie naar zijn digitale pathologieproces. Niemand kan zeggen of het 20 of 55 dagen kost, maar de financieel directeur eist een budgetplafond. Welke contractvorm is het beste?',
      options: [
        'Een vaste prijs voor een eerste fase van 10 dagen, daarna nacalculatie met een maximum dat je baseert op wat je vond',
        'Een vaste prijs voor de volle 55 dagen van de bovengrens, zodat de klant een zekere rekening heeft en jij het onbekende draagt',
        'Een vaste prijs voor 20 dagen, waarbij jij de uitloop zelf draagt als de schatting te laag blijkt',
        'Een dagtarief zonder plafond, zodat elke dag die je werkt betaald wordt'
      ],
      answer: 'Een vaste prijs voor een eerste fase van 10 dagen, daarna nacalculatie met een maximum dat je baseert op wat je vond',
      close: 'Een vaste prijs voor de volle 55 dagen van de bovengrens, zodat de klant een zekere rekening heeft en jij het onbekende draagt',
      why: 'Bij zo’n brede bandbreedte is een vaste prijs een gok. Een korte eerste fase met vaste prijs, daarna nacalculatie met een plafond op basis van wat je leerde, geeft de financieel directeur haar plafond zonder dat jij het hele onbekende draagt. Een prijs voor 55 dagen is veilig voor jou maar duur voor de klant, en een open dagtarief heeft helemaal geen plafond.'
    },
    {
      id: 'b11',
      topic: 'advisor',
      level: 1,
      source: { lesson: 'pm.consult.trust', quote: 'Of je doet wat je zegt, op het moment dat je het zei.' },
      kind: 'match',
      q: 'Na je eerste maand in een project geeft een manager je feedback in vier opmerkingen. Koppel elke opmerking aan het deel van de vertrouwensformule waar ze over gaat.',
      pairs: [
        [ '“De drie interviews die je deze week beloofde zijn gedaan, en ik kreeg de notities aan het eind van elke dag, zoals je zei.”', 'Betrouwbaarheid' ],
        [ '“Je legde uit waarom de prognose elke december afwijkt, en je antwoorden hielden stand toen mijn controller doorvroeg.”', 'Geloofwaardigheid' ],
        [ '“Mag ik je iets vragen wat ik mijn eigen team niet durf te vragen: denk je dat ik de juiste persoon ben om dit te leiden?”', 'Intimiteit' ],
        [ '“Toen ik op een gat in je analyse wees, besteedde je het overleg aan bewijzen dat je het zelf al had gezien.”', 'Zelfgerichtheid' ]
      ],
      why: 'Notities leveren op het moment dat je zei ze te leveren is betrouwbaarheid. Een prognose zo uitleggen dat ze de vragen van de controller doorstaat is geloofwaardigheid. Een manager die je iets vraagt wat ze haar eigen team niet vraagt, laat intimiteit zien: ze voelt zich veilig bij je. Je eigen straatje verdedigen in plaats van luisteren is zelfgerichtheid, de deler die de rest omlaag haalt.'
    },
    {
      id: 'b12',
      topic: 'advisor',
      level: 1,
      source: {
        lesson: 'pm.consult.trust',
        quote: 'Vertrouwen is geloofwaardigheid plus betrouwbaarheid plus intimiteit, gedeeld door zelfgerichtheid'
      },
      kind: 'gap',
      q: 'Vul het ontbrekende getal in.',
      text: 'In de vertrouwensformule scoort een adviseur 5 op geloofwaardigheid, 4 op betrouwbaarheid en 3 op intimiteit. Als haar zelfgerichtheid verdubbelt van 2 naar 4, zakt haar vertrouwensscore van 6 naar ___ .',
      accept: [ '3' ],
      choices: [ '3', '4', '6', '8' ],
      why: '(5 + 4 + 3) / 2 = 6, en (5 + 4 + 3) / 4 = 3. Zelfgerichtheid is de deler, dus verdubbelt ze, dan halveert het vertrouwen, hoe sterk de andere drie scores ook zijn. De scores zijn slechts schattingen, maar de rekensom laat zien waarom zelfgerichtheid de rest kan wegstrepen.'
    },
    {
      id: 'b13',
      topic: 'advisor',
      level: 2,
      source: { lesson: 'pm.consult.roles', quote: 'Je lost het probleem samen op, klant en adviseur brengen elk in wat ze weten (Block).' },
      kind: 'match',
      q: 'Drie klanten omschrijven elk wat ze van je willen. Koppel elk verzoek aan de rol waar het om vraagt, in de termen van Block.',
      pairs: [
        [
          '“Onze planner is met verlof. Bouw jij het rooster voor de komende vier weken, de regels geven wij je wel.”',
          'Extra handen'
        ],
        [ '“De raad van bestuur wil van jou één advies over welke van twee vestigingen dicht moet. Dat volgen we op.”', 'Expertrol' ],
        [
          '“Ik wil met mijn team uitzoeken waarom het aantal retouren blijft stijgen. Jij brengt de methode, wij de werkvloer.”',
          'Samenwerkingsrol'
        ]
      ],
      why: 'Een verzoek om te bouwen volgens de regels van de klant is extra handen: capaciteit, met de klant aan het roer. Vragen om een advies dat ze opvolgen is de expertrol. Samen een probleem uitzoeken, met de methode van jou en de kennis van het bedrijf van hen, is de samenwerkingsrol.'
    },
    {
      id: 'b14',
      topic: 'advisor',
      level: 2,
      source: { lesson: 'pm.consult.roles', quote: 'Als expert, extra handen of samenwerker help je anders, en elke rol heeft een prijs' },
      kind: 'best',
      q: 'Het bestelsysteem van een bakkerijketen stuurt na een update verkeerde hoeveelheden naar de ovens. De oplossing moet vóór het weekend live. Niemand bij de keten weet hoe de koppeling werkt en er is geen tijd om dat uit te zoeken. Jij weet het wel. Welke rol is hier de beste?',
      options: [
        'Samenwerkingsrol: een werkgroep met filiaalmanagers en het IT-team opzetten en de oplossing in een paar weken samen bouwen',
        'Procesadviseur: het IT-team laten beschrijven wat ze zien en ze helpen de oorzaak zelf te vinden',
        'Expertrol: het probleem overnemen, de oorzaak vinden en de oplossing zelf opleveren, en achteraf uitleggen',
        'Extra handen: de controles uitvoeren die de IT-manager opsomt en het denkwerk aan hem laten'
      ],
      answer: 'Expertrol: het probleem overnemen, de oorzaak vinden en de oplossing zelf opleveren, en achteraf uitleggen',
      close: 'Samenwerkingsrol: een werkgroep met filiaalmanagers en het IT-team opzetten en de oplossing in een paar weken samen bouwen',
      why: 'Block geeft de voorkeur aan de samenwerkingsrol, maar de expertrol is prima als de klant zowel kennis als tijd mist, zoals in een crisis. Een werkgroep of een gezamenlijke zoektocht kost weken, en alleen als extra handen optreden laat je eigen kennis ongebruikt.'
    },
    {
      id: 'b15',
      topic: 'advisor',
      level: 2,
      source: { lesson: 'pm.consult.roles', quote: 'Een helper die de klant helpt zijn eigen probleem te zien en op te lossen (Schein).' },
      kind: 'best',
      q: 'De directeur van een ziekenhuis vraagt je om te “kijken waarom ontslag zo lang duurt”. In het eerste uur merk je dat de verpleegkundigen en de artsen het probleem heel verschillend omschrijven. Welke volgende stap is de beste voor een procesadviseur?',
      options: [
        'Een week lang zelf de ontslagdata bestuderen en dan de directeur je diagnose presenteren van welke groep de vertraging veroorzaakt',
        'De verpleegkundigen en de artsen elk de ontslagstappen laten tekenen zoals zij ze zien, en de tekeningen samen vergelijken',
        'De directeur een benchmark sturen van ontslagtijden bij vergelijkbare ziekenhuizen',
        'Aanbieden de ontslagplanning een maand over te nemen, zodat de afdelingen ongestoord met hun eigen werk door kunnen'
      ],
      answer: 'De verpleegkundigen en de artsen elk de ontslagstappen laten tekenen zoals zij ze zien, en de tekeningen samen vergelijken',
      close: 'Een week lang zelf de ontslagdata bestuderen en dan de directeur je diagnose presenteren van welke groep de vertraging veroorzaakt',
      why: 'Een procesadviseur helpt de klant het probleem zelf te zien en op te lossen. Beide groepen hun eigen beeld laten tekenen en vergelijken doet dat, en laat zien waar de beelden uiteenlopen. Een diagnose presenteren is de doktersrol, een benchmark is expertinformatie en de planning overnemen is extra handen.'
    },
    {
      id: 'b16',
      topic: 'advisor',
      level: 3,
      source: { lesson: 'pm.consult.resistance', quote: 'Overal mee instemmen zonder ernaar te handelen; een vorm van weerstand die op steun lijkt.' },
      kind: 'best',
      q: 'Drie weken geleden presenteerde je je bevindingen aan de financieel directeur van een regionale ziekenhuisgroep. Ze zei: “Uitstekend, we zijn het met alles eens, laten we gaan uitvoeren.” Sindsdien zie je geen verandering in de roosters en beantwoordt ze je mails kort. Wat is de beste volgende stap?',
      options: [
        'Haar een schriftelijke herinnering sturen met de actielijst, de eigenaren en de deadlines die in het overleg zijn afgesproken, met haar assistent in kopie',
        'De voordelen nog eens presenteren, met meer data over wat wachten de ziekenhuisgroep kost',
        'De CEO vragen de financieel directeur aan de afgesproken acties te herinneren',
        'Een kort gesprek onder vier ogen vragen en zeggen: “We waren het eens, maar ik zie nog geen verandering. Wat maakt het moeilijk om te beginnen?”'
      ],
      answer: 'Een kort gesprek onder vier ogen vragen en zeggen: “We waren het eens, maar ik zie nog geen verandering. Wat maakt het moeilijk om te beginnen?”',
      close: 'Haar een schriftelijke herinnering sturen met de actielijst, de eigenaren en de deadlines die in het overleg zijn afgesproken, met haar assistent in kopie',
      why: 'Overal mee instemmen en dan niets veranderen is meegaandheid, een vorm van weerstand die op steun lijkt. Meer logica of meer druk maakt het meestal erger. Benoem in neutrale woorden wat je ziet, vraag wat het starten moeilijk maakt, en laat haar dan antwoorden.'
    },
    {
      id: 'b17',
      topic: 'advisor',
      level: 3,
      source: { lesson: 'pm.consult.resistance', quote: 'Een werkelijke zorg die verdwijnt zodra je hem beantwoordt.' },
      kind: 'all',
      q: 'Je presenteert een analyse van te late leveringen aan een logistiek directeur. Welke van deze reacties zijn eerder weerstand dan een echt bezwaar? Selecteer alles wat past.',
      options: [
        'Een planner wijst erop dat de voorgestelde cut-off-tijd botst met de laatste veerboot naar het depot op het eiland, en hij heeft gelijk',
        'De directeur vraagt dezelfde cijfers per weekdag, dan per klant, dan per chauffeur, terwijl de conclusie niet verandert',
        'De controller zegt dat de besparing te hoog is, omdat je overwerk tegen het volle tarief rekende, en ze heeft gelijk',
        'Een planner vraagt of de nieuwe regel ook geldt voor spoedorders van de grootste klant',
        'Als hij de data ziet, zegt de directeur: “Dat is een kwestie van houding. Als iedereen het wilde, waren de leveringen op tijd.”'
      ],
      answers: [
        'De directeur vraagt dezelfde cijfers per weekdag, dan per klant, dan per chauffeur, terwijl de conclusie niet verandert',
        'Als hij de data ziet, zegt de directeur: “Dat is een kwestie van houding. Als iedereen het wilde, waren de leveringen op tijd.”'
      ],
      why: 'Een echt bezwaar verdwijnt zodra je het beantwoordt, en deze komen met een feit dat je kunt nagaan: een veerbootdienst, een overwerktarief, een regel voor spoedorders. Steeds meer sneden van data vragen die de conclusie niet kunnen veranderen, en moraliseren over mensen, zijn vormen van weerstand. Ze keren terug in een andere vorm.'
    },
    {
      id: 'b18',
      topic: 'advisor',
      level: 4,
      source: { lesson: 'pm.consult.humble', quote: 'Een veranderend probleem met veel oorzaken en geen pasklare oplossing (Schein).' },
      kind: 'all',
      q: 'Welke van deze klantproblemen zijn eerder een warboel dan een puzzel, in de zin van Schein? Selecteer alles wat past.',
      options: [
        'Waarom één verpakkingsmachine op één lijn elke middag oververhit raakt, terwijl er sensorlogs zijn en één storing wordt vermoed',
        'De klantenservices van twee nutsbedrijven samenvoegen, terwijl systemen, doelen en managers veranderen en niemand weet wat succes is',
        'Een goedkeuringsketen van 12 stappen terugbrengen tot de stappen die de wet echt vereist, met de wettekst bij de hand',
        'Een universiteit die “een betere studentervaring” wil, terwijl afdelingen, financieringsregels en verwachtingen van studenten steeds verschuiven',
        'Of het prognosemodel de vraag in de winter onderschat, wat je kunt toetsen aan de data van de laatste vijf winters'
      ],
      answers: [
        'De klantenservices van twee nutsbedrijven samenvoegen, terwijl systemen, doelen en managers veranderen en niemand weet wat succes is',
        'Een universiteit die “een betere studentervaring” wil, terwijl afdelingen, financieringsregels en verwachtingen van studenten steeds verschuiven'
      ],
      why: 'Een puzzel heeft een afgebakende vraag en een antwoord dat je kunt toetsen: een vermoede storing, een wettelijk minimum, een model getoetst aan oude data. Een warboel blijft veranderen, heeft veel oorzaken en geen vaste definitie van succes, zoals bij het samenvoegen van twee servicedesks of een vage wens naar een betere studentervaring.'
    },
    {
      id: 'b19',
      topic: 'advisor',
      level: 4,
      source: { lesson: 'pm.consult.humble', quote: 'Een kleine stap die je samen zet, waarna je het effect bekijkt en de volgende kiest.' },
      kind: 'best',
      q: 'De COO van een winkelketen vraagt je om een plan om “het moreel en de prestaties in de winkels te herstellen”. Jij vermoedt een warboel: de resultaten verschillen per regio, managers wisselen steeds en niemand is het eens over de oorzaak. Welk voorstel is het beste, in de lijn van Schein?',
      options: [
        'Een programma van zes maanden in vier fasen, met het plan vooraf vastgelegd zodat de COO het eindbeeld kan zien',
        'Eerst een enquête onder alle 4.000 medewerkers, zodat de diagnose op volledige en betrouwbare data van elke winkel rust voordat er iets in de winkels verandert',
        'Twee weken in drie heel verschillende winkels, daarna één kleine proef die de COO en jij samen kiezen, en een evaluatie van wat die deed',
        'Een leiderschapsworkshop om de gewenste cultuur af te spreken, gevolgd door een uitrol van de workshopresultaten naar alle winkels'
      ],
      answer: 'Twee weken in drie heel verschillende winkels, daarna één kleine proef die de COO en jij samen kiezen, en een evaluatie van wat die deed',
      close: 'Eerst een enquête onder alle 4.000 medewerkers, zodat de diagnose op volledige en betrouwbare data van elke winkel rust voordat er iets in de winkels verandert',
      why: 'In een warboel kun je het effect van een groot plan niet voorspellen, dus zet je samen een kleine stap, kijk je wat die doet en kies je de volgende; de stap zelf is deel van de diagnose. Een vast programma of een volledige enquête gaat ervan uit dat het probleem stilstaat, en een workshopresultaat uitrollen slaat het kijken over.'
    },
    {
      id: 'b20',
      topic: 'advisor',
      level: 4,
      source: { lesson: 'pm.consult.humble', quote: 'bouw een persoonlijke relatie op niveau 2, vraag nederig en zet kleine adaptieve stappen' },
      kind: 'best',
      q: 'Je hebt een warme, persoonlijke relatie opgebouwd met de CEO van een klant. Nu blijkt uit je analyse dat zijn belangrijkste project zijn doel ruim zal missen. Welke aanpak is het beste?',
      options: [
        'Het hem onder vier ogen en duidelijk vertellen, met de feiten, op het vertrouwen dat je hebt opgebouwd, en dan bespreken wat te doen',
        'Het in het volgende rapport voor de stuurgroep zetten, met de volledige tabel met cijfers, en de cijfers in de vergadering voor zich laten spreken',
        'Er eerst losjes op zinspelen in een gesprekje, zodat hij zelf tot de conclusie kan komen en zijn gezicht kan redden',
        'Een collega vragen de boodschap te brengen, omdat je te dicht bij hem staat om objectief te zijn'
      ],
      answer: 'Het hem onder vier ogen en duidelijk vertellen, met de feiten, op het vertrouwen dat je hebt opgebouwd, en dan bespreken wat te doen',
      close: 'Het in het volgende rapport voor de stuurgroep zetten, met de volledige tabel met cijfers, en de cijfers in de vergadering voor zich laten spreken',
      why: 'Nabijheid maakt slecht nieuws lastiger, maar juist een relatie op niveau 2 maakt het mogelijk om het duidelijk en onder vier ogen te zeggen. Het rapport verrast hem in het openbaar, een hint laat het ongezegd, en een collega sturen geeft de relatie weg die je voor dit moment hebt opgebouwd.'
    },
    {
      id: 'b21',
      topic: 'ethics',
      level: 1,
      source: { lesson: 'pm.consult.independence', quote: 'De klant vooraf en schriftelijk vertellen over elke band die je advies kan beïnvloeden.' },
      kind: 'all',
      q: 'Je adviseert een fabrikant over welke van vier leveranciers hij kiest voor een nieuwe verpakkingslijn. Welke van deze dingen moet je vóór je advies schriftelijk aan de klant melden? Selecteer alles wat past.',
      options: [
        'Je zus bezit 30% van een van de vier leveranciers',
        'Tot twee jaar geleden was je in dienst bij een van de vier leveranciers',
        'Je volgde een openbaar webinar van een van de vier leveranciers',
        'Je kantoor bezit aandelen in het moederbedrijf van een van de vier leveranciers',
        'Jij en de inkoopmanager van de klant hebben aan dezelfde universiteit gestudeerd'
      ],
      answers: [
        'Je zus bezit 30% van een van de vier leveranciers',
        'Tot twee jaar geleden was je in dienst bij een van de vier leveranciers',
        'Je kantoor bezit aandelen in het moederbedrijf van een van de vier leveranciers'
      ],
      why: 'Meld elke band die je advies kan buigen, of waarvan de klant het wil weten als hij je advies weegt: familiebezit, een vorige werkgever en de aandelen van je kantoor in het moederbedrijf van een leverancier. Een openbaar webinar of dezelfde universiteit geeft je geen belang bij het succes van een leverancier.'
    },
    {
      id: 'b22',
      topic: 'ethics',
      level: 1,
      source: { lesson: 'pm.consult.independence', quote: 'Wat je bij de ene klant leert weghouden bij anderen: geen namen, getallen of documenten.' },
      kind: 'mc',
      q: 'Je hebt een succesvol project bij een cementfabriek afgerond. Een manager van de enige andere cementfabriek van het land vraagt wat je daar deed. Wat doe je?',
      options: [
        'Het project beschrijven zonder de naam van de klant, maar met de precieze besparingscijfers en het jaar waarin het is uitgevoerd, want de naam is waar het om gaat',
        'Vertellen wat meestal werkt en wat misgaat, zonder cijfers of details van die fabriek, en eerst de eerste klant vragen voordat je meer zegt',
        'Het hem ronduit vertellen, want het project is afgerond en hij is niet jouw klant',
        'Weigeren over enig eerder project te praten, ook in algemene termen'
      ],
      answer: 'Vertellen wat meestal werkt en wat misgaat, zonder cijfers of details van die fabriek, en eerst de eerste klant vragen voordat je meer zegt',
      why: 'Wat je bij de ene klant leert, blijft daar. Met maar twee cementfabrieken in het land is zelfs een naamloos project met cijfers makkelijk te herkennen. Algemene lessen mogen; alles wat verder gaat heeft de toestemming van de eerste klant nodig.'
    },
    {
      id: 'b23',
      topic: 'ethics',
      level: 2,
      source: { lesson: 'pm.consult.data', quote: 'Alleen de data vragen en bewaren die je vraag nodig heeft.' },
      kind: 'all',
      q: 'Een pakketbedrijf wil dat je uitzoekt waarom bezorgingen aan huis te laat zijn. Het biedt je twee jaar GPS-historie per chauffeur aan, met namen en privéadressen. Welke dataverzoeken passen bij de vraag? Selecteer alles wat past.',
      options: [
        'Vertraging per dag en depot over de laatste zes maanden, uit het planningssysteem',
        'De volledige GPS-historie van elke chauffeur, voor het geval er nog een vraag opkomt',
        'Geplande en werkelijke aankomsttijd per route, met de chauffeurs vervangen door codes',
        'De privéadressen van de chauffeurs, om te zien hoe ver ze naar het depot rijden',
        'De namen van de chauffeurs met de meeste late stops, om hen aan te spreken'
      ],
      answers: [
        'Vertraging per dag en depot over de laatste zes maanden, uit het planningssysteem',
        'Geplande en werkelijke aankomsttijd per route, met de chauffeurs vervangen door codes'
      ],
      why: 'Dataminimalisatie betekent alleen vragen wat de vraag nodig heeft. Te late bezorgingen zie je in vertraging per dag en depot, of in geplande tegenover werkelijke aankomst per route, met chauffeurs als codes. Een volledige historie “voor het geval dat”, privéadressen en de namen van de langzaamste chauffeurs zijn meer persoonsgegevens dan de vraag nodig heeft, en een geheimhoudingsovereenkomst maakt ze niet nodig.'
    },
    {
      id: 'b24',
      topic: 'ethics',
      level: 2,
      source: { lesson: 'pm.consult.data', quote: 'De overeenkomst die de AVG eist als je persoonsgegevens in opdracht van de klant verwerkt.' },
      kind: 'all',
      q: 'Voor welke van deze taken heb je een verwerkersovereenkomst met de klant nodig, omdat je in zijn opdracht persoonsgegevens verwerkt? Selecteer alles wat past.',
      options: [
        'Het ziekteverzuim per medewerker, met naam, van een winkelketen analyseren',
        'De temperatuurlogs van een koelhuis lezen, zonder koppeling aan een persoon',
        'Klachtenmails van klanten doorwerken waarin namen en telefoonnummers staan',
        'Pallets per magazijnzone tellen uit het voorraadsysteem, zonder namen',
        'Het gepubliceerde jaarverslag van een concurrent van de klant doornemen'
      ],
      answers: [
        'Het ziekteverzuim per medewerker, met naam, van een winkelketen analyseren',
        'Klachtenmails van klanten doorwerken waarin namen en telefoonnummers staan'
      ],
      why: 'Een verwerkersovereenkomst is nodig als je in opdracht van de klant gegevens over herkenbare mensen verwerkt: verzuim per medewerker met naam, en namen en telefoonnummers van klanten in klachten. Temperatuurlogs, palletaantallen zonder namen en een gepubliceerd verslag bevatten geen persoonsgegevens.'
    },
    {
      id: 'b25',
      topic: 'ethics',
      level: 2,
      source: { lesson: 'pm.consult.data', quote: 'Namen vervangen door codes, zodat mensen niet direct herkenbaar zijn.' },
      kind: 'best',
      q: 'Je project is afgelopen. Op je laptop staan de stoplogs van de klant, gepseudonimiseerd met codes. De overeenkomst zegt dat je data aan het eind verwijdert, maar je wilt ze houden om een prognosemodel voor een andere klant te testen. Wat is de beste handelwijze?',
      options: [
        'Ze verwijderen zoals afgesproken, en de klant schriftelijk vragen als je iets wilt houden',
        'Ze houden, want gepseudonimiseerde data zijn geen persoonsgegevens meer',
        'Ze bewaren in een versleutelde map in je eigen cloudopslag, waar alleen jij bij kunt',
        'Ze zonder de codes doorgeven aan de andere klant, zodat die zijn eigen stops ermee kan vergelijken'
      ],
      answer: 'Ze verwijderen zoals afgesproken, en de klant schriftelijk vragen als je iets wilt houden',
      close: 'Ze bewaren in een versleutelde map in je eigen cloudopslag, waar alleen jij bij kunt',
      why: 'De overeenkomst zegt waar data staan en wanneer ze weg gaan, en wat je bij de ene klant leert blijft daar. Gepseudonimiseerde data zijn nog altijd tot mensen te herleiden, en een privécloud is niet waar de overeenkomst de data laat staan. Wil je iets houden of hergebruiken, vraag dan eerst schriftelijk de klant.'
    },
    {
      id: 'b26',
      topic: 'ethics',
      level: 3,
      source: { lesson: 'pm.consult.dilemmas', quote: 'Een keuze waarin twee legitieme waarden botsen, zodat geen optie schoon is.' },
      kind: 'best',
      q: 'De directeur operations van een nutsbedrijf vraagt je 30 planners te interviewen over hun werkdruk, als input voor een plan dat, zoals hij je in vertrouwen vertelt, tien functies schrapt. Het is nog niet openbaar. Hij wil dat je de planners zegt dat de interviews dienen “om onze manier van werken te verbeteren”. Welke reactie is het beste?',
      options: [
        'De interviews uitvoeren zoals gevraagd en zijn formulering gebruiken, zodat je zijn vertrouwen niet schendt',
        'De opdracht weigeren, omdat de planners in het ongewisse worden gelaten over waarvoor de interviews dienen',
        'Ze alleen uitvoeren als hij de planners vooraf zegt wat het plan voor banen kan betekenen, of de interviews uitstelt tot hij dat kan',
        'De interviews uitvoeren met zijn formulering, maar een planner die je vertrouwt stilletjes vertellen wat het plan voor het team betekent'
      ],
      answer: 'Ze alleen uitvoeren als hij de planners vooraf zegt wat het plan voor banen kan betekenen, of de interviews uitstelt tot hij dat kan',
      close: 'De opdracht weigeren, omdat de planners in het ongewisse worden gelaten over waarvoor de interviews dienen',
      why: 'Twee legitieme waarden botsen: je vertrouwelijkheid tegenover de directeur en eerlijkheid tegenover de planners. Doorgaan met zijn formulering maakt je medeplichtig aan het misleiden, en een stille waarschuwing schendt zijn vertrouwen. Meteen weigeren beëindigt het gesprek voordat hij een keuze had. Wat beide dient is hem een echte keuze geven: vooraf zeggen wat het plan kan betekenen, of wachten tot hij dat kan.'
    },
    {
      id: 'b27',
      topic: 'ethics',
      level: 3,
      source: { lesson: 'pm.consult.dilemmas', quote: 'Een keuze waarin twee legitieme waarden botsen, zodat geen optie schoon is.' },
      kind: 'all',
      q: 'Welke van deze situaties zijn echte dilemma’s, waarin twee legitieme waarden botsen, en geen duidelijk fout? Selecteer alles wat past.',
      options: [
        'De sponsor vraagt je de drie slechtst scorende afdelingen uit een grafiek te halen voordat die naar de raad van bestuur gaat, zodat de boodschap helder blijft',
        'Een teamleider vertelt je in vertrouwen dat ze van plan is te vertrekken, en de sponsor vraagt of er sleutelpersonen weg kunnen gaan',
        'Je wordt gevraagd vijf dagen te factureren die nooit gewerkt zijn, zodat het werk binnen de budgetpost van de klant voor dit kwartaal blijft',
        'Het rooster dat het meest bespaart botst met schooltijden voor 15 operators; een mildere variant bespaart een derde minder. De sponsor vraagt wat je aanraadt'
      ],
      answers: [
        'Een teamleider vertelt je in vertrouwen dat ze van plan is te vertrekken, en de sponsor vraagt of er sleutelpersonen weg kunnen gaan',
        'Het rooster dat het meest bespaart botst met schooltijden voor 15 operators; een mildere variant bespaart een derde minder. De sponsor vraagt wat je aanraadt'
      ],
      why: 'Afdelingen uit een grafiek halen en niet gewerkte dagen factureren zijn gewoon fout: dat doe je niet. Een vertrouwen bewaren tegenover eerlijk zijn naar de sponsor, en een besparingsdoel tegenover de belangen van medewerkers, zijn twee legitieme waarden die botsen, dus geen optie is schoon en je moet het zorgvuldig afwegen.'
    },
    {
      id: 'b28',
      topic: 'ethics',
      level: 4,
      source: { lesson: 'pm.consult.walkaway', quote: 'Je deel in een opdracht beëindigen omdat je niet kunt instaan voor wat er gevraagd wordt.' },
      kind: 'best',
      q: 'Je schrijft het eindrapport voor de raad van bestuur van een fabrikant. Het nieuwe ploegenplan van de sponsor haalde zijn doel niet op drie van de vier proeflocaties. Hij accepteert je rapport, maar vraagt om in de samenvatting “drie van de vier locaties” te veranderen in “de meeste locaties”. De tabel met alle vier locaties blijft in de bijlage. Wat is de beste reactie?',
      options: [
        'Terugtreden: zodra de sponsor je formulering aanpast, is het rapport niet meer van jou en kun je er niet meer achter staan',
        '“De meeste locaties” accepteren, omdat het nog steeds waar is, en de volledige tabel met de vier locaties in de bijlage houden',
        '“De meeste locaties” accepteren en de tabel schrappen, zodat samenvatting en bijlage kloppen',
        'Woordelijk op “drie van de vier locaties” in de samenvatting staan, en zeggen dat je anders niet langer aan het rapport wilt werken'
      ],
      answer: '“De meeste locaties” accepteren, omdat het nog steeds waar is, en de volledige tabel met de vier locaties in de bijlage houden',
      close: 'Woordelijk op “drie van de vier locaties” in de samenvatting staan, en zeggen dat je anders niet langer aan het rapport wilt werken',
      why: 'Terugtreden is de laatste stap, en de meeste conflicten eindigen eerder. “De meeste locaties” is een eerlijke beschrijving van drie van de vier, en de tabel laat de feiten zien, dus je kunt erachter staan. De tabel schrappen verbergt het bewijs, en een ultimatum over een formulering die je kunt accepteren laat een geschil escaleren dat er niet is.'
    },
    {
      id: 'b29',
      topic: 'ethics',
      level: 4,
      source: { lesson: 'pm.consult.walkaway', quote: 'Geen publieke ruzie, geen verhalen op de volgende netwerkbijeenkomst.' },
      kind: 'best',
      q: 'Je trad terug uit een opdracht na een meningsverschil over een rapport. Maanden later vraagt een journalist die over het adviesvak schrijft waarom je die opdracht verliet. Wat is het beste antwoord?',
      options: [
        'Een korte versie van wat er gebeurde met alle namen weggelaten, want een lezer kan toch niet weten over welke klant het ging',
        'Dat je niet over zaken van een voormalige klant praat, en dat de opdracht uiteindelijk niet goed paste',
        'Het hele verhaal, omdat je de opdracht hebt verlaten, er niet meer aan gebonden bent en de feiten aan jouw kant liggen',
        'Het verhaal “off the record”, nadat hij heeft beloofd dat het niet wordt gedrukt'
      ],
      answer: 'Dat je niet over zaken van een voormalige klant praat, en dat de opdracht uiteindelijk niet goed paste',
      close: 'Een korte versie van wat er gebeurde met alle namen weggelaten, want een lezer kan toch niet weten over welke klant het ging',
      why: 'Vertrouwelijkheid duurt voort nadat je weg bent. Ook zonder namen kunnen lezers vaak raden wie bedoeld wordt, en “off the record” beschermt niets zodra je het gezegd hebt. Een kort, neutraal antwoord houdt je naam en de informatie van de klant veilig.'
    },
    {
      id: 'b30',
      topic: 'ethics',
      level: 4,
      source: { lesson: 'pm.consult.walkaway', quote: 'Terugtreden is de laatste stap: breng het eerst onder vier ogen in, leg het vast, en draag het gedane werk over.' },
      kind: 'best',
      q: 'Een sponsor vraagt je je naam te zetten onder een groeiprognose die hij aan een geldverstrekker laat zien. Volgens je eigen data is de prognose zo’n 30% te optimistisch. Hij staat er vandaag niet voor open om het aan te passen. Wat is de beste volgende stap?',
      options: [
        'Vandaag nog terugtreden met een korte brief, omdat je niet achter de prognose kunt staan en je naam er niet aan verbonden wilt zien',
        'Zijn CFO vragen hem te overrulen, omdat er een geldverstrekker bij betrokken is',
        'Hem onder vier ogen spreken, je data laten zien, een tekenbare versie aanbieden en je zorg kort schriftelijk vastleggen',
        'Tekenen met een voetnoot dat je eigen schatting lager is, en het aan de geldverstrekker laten om die voetnoot te lezen'
      ],
      answer: 'Hem onder vier ogen spreken, je data laten zien, een tekenbare versie aanbieden en je zorg kort schriftelijk vastleggen',
      close: 'Vandaag nog terugtreden met een korte brief, omdat je niet achter de prognose kunt staan en je naam er niet aan verbonden wilt zien',
      why: 'Terugtreden is een laatste stap. Breng het eerst onder vier ogen in bij de sponsor, feitelijk, schriftelijk en met een alternatief waar je achter staat; lukt dat niet, praat dan met een vakgenoot en treed dan terug. Een voetnoot laat de geldverstrekker misleiden door jouw naam, en over zijn hoofd heen gaan beëindigt de relatie voordat ze een kans heeft gehad.'
    },
    {
      id: 'b31',
      topic: 'grow',
      level: 1,
      source: { lesson: 'pm.consult.account', quote: 'Een probleem dicht bij wat je oploste, dat je zag terwijl je het werk deed.' },
      kind: 'all',
      q: 'Tijdens een project om de omsteltijd bij een zuivelfabriek te verkorten, merk je dat de voorraadgegevens van het koelhuis vaak niet kloppen. Dat valt buiten je scope. Welke van deze manieren om het ter sprake te brengen zijn verstandig? Selecteer alles wat past.',
      options: [
        'Bij de afsluiting, in twee zinnen met wat je zag, en vragen of ze erover willen praten',
        'Halverwege het project bij de sponsor aandringen op een bredere scope, zodat jij het ook kunt oplossen',
        'In je eindrapport, in een korte paragraaf met overige observaties en het bewijs erbij',
        'In elk weekoverleg opnieuw, tot de sponsor akkoord gaat met een tweede project',
        'De gegevens zelf een paar avonden nakijken en de bevindingen als gratis extraatje overhandigen'
      ],
      answers: [
        'Bij de afsluiting, in twee zinnen met wat je zag, en vragen of ze erover willen praten',
        'In je eindrapport, in een korte paragraaf met overige observaties en het bewijs erbij'
      ],
      why: 'Een aangrenzend probleem dat je zag terwijl je het werk deed is de eerlijke weg naar meer werk, als je het één keer en op het juiste moment noemt: bij de afsluiting of in het eindrapport, met het bewijs erbij, en de klant beslist. Halverwege aandringen op een bredere scope, het elk overleg noemen en het onbetaald doen zijn allemaal verkopen, of je tijd weggeven.'
    },
    {
      id: 'b32',
      topic: 'grow',
      level: 1,
      source: { lesson: 'pm.consult.account', quote: 'Onbetaald contact na een project om te checken of het resultaat standhoudt, zonder pitch.' },
      kind: 'best',
      q: 'Vier maanden nadat je een project afrondde, mailt de financieel controller van de klant: kun je “even snel” de besparingstracker voor twee nieuwe productielijnen opnieuw opbouwen? Je schat dat het vier dagen kost. Wat is de beste manier om hiermee om te gaan?',
      options: [
        'Het in een paar avonden bouwen en opsturen als bedankje voor een goede relatie',
        'Haar een half uur tips per telefoon geven, en aanbieden het als korte betaalde klus goed te bouwen',
        'Dezelfde dag een offerte van vier dagen tegen je gebruikelijke tarief sturen, zonder te vragen wat ze nodig heeft',
        'Uitleggen dat je geen werk doet zodra een project is afgesloten'
      ],
      answer: 'Haar een half uur tips per telefoon geven, en aanbieden het als korte betaalde klus goed te bouwen',
      close: 'Dezelfde dag een offerte van vier dagen tegen je gebruikelijke tarief sturen, zonder te vragen wat ze nodig heeft',
      why: 'Een kort telefoontje met tips is goodwill en hoort bij de opvolging; vier dagen zijn werk, en gratis doen leert de klant dat je tijd niets kost. Een korte betaalde klus houdt de deur voor beide kanten open. Meteen een offerte sturen zonder te vragen wat ze nodig heeft is een verkoopgesprek, en weigeren sluit de weg naar het volgende project.'
    },
    {
      id: 'b33',
      topic: 'grow',
      level: 2,
      source: { lesson: 'pm.consult.practice', quote: 'De dagen die een klant betaalt, voor een zelfstandige meestal 120 tot 140 per jaar.' },
      kind: 'best',
      q: 'Je mikt op een jaaromzet van €175.000 tegen €1.400 per dag. Je hebt ongeveer 210 werkdagen, en acquisitie, administratie en leren nemen daar 40% van in beslag. Welke conclusie over de getallen is de beste?',
      options: [
        'Het is makkelijk: de 210 beschikbare dagen laten ruim plaats voor de 125 declarabele dagen die je nodig hebt',
        'Het kan niet: er blijft maar 40% van de 210 dagen over om te declareren, en dat zijn 84 dagen, veel te weinig',
        'Het kan niet: tegen €1.400 per dag heb je 175 declarabele dagen nodig, en zoveel heb je er niet',
        'Het kan net, zonder speling: je hebt 125 declarabele dagen nodig en kunt er ongeveer 126 declareren'
      ],
      answer: 'Het kan net, zonder speling: je hebt 125 declarabele dagen nodig en kunt er ongeveer 126 declareren',
      close: 'Het is makkelijk: de 210 beschikbare dagen laten ruim plaats voor de 125 declarabele dagen die je nodig hebt',
      why: 'Bij 40% niet-declarabel blijft 60% van 210 dagen over: ongeveer 126 declarabele dagen. €175.000 gedeeld door €1.400 is 125 dagen, dat past net binnen je capaciteit, zonder ruimte voor ziekte, een late start of een rustige maand. Het plan vraagt dus om een hoger tarief, een lager doel of meer dagen.'
    },
    {
      id: 'b34',
      topic: 'grow',
      level: 2,
      source: { lesson: 'pm.consult.practice', quote: 'Een verhaal van één A4 over een project, met getallen ervoor en erna, gebruikt met toestemming.' },
      kind: 'best',
      q: 'Je verzamelt cases voor je praktijk. Welke regel, te gebruiken met toestemming van de klant, is de beste?',
      options: [
        'Orderpicken in een magazijn met 250 mensen: van 4,8 naar 3,1 minuten per order in vijf maanden door andere pickzones; “het is blijven hangen”, zegt de directeur',
        '14 workshops gegeven aan 120 medewerkers in een jaar en het managementteam een rapport van 60 pagina’s met 35 aanbevelingen overhandigd',
        'De kosten van het magazijn bij een toonaangevende retailer met een dubbel cijfer verlaagd, tot grote tevredenheid van het managementteam',
        'Orderpicken in een magazijn met 250 mensen kost nu 3,1 minuten per order, het beste van de groep, sinds we daar in het voorjaar onze eigen methode in vijf stappen invoerden'
      ],
      answer: 'Orderpicken in een magazijn met 250 mensen: van 4,8 naar 3,1 minuten per order in vijf maanden door andere pickzones; “het is blijven hangen”, zegt de directeur',
      close: 'Orderpicken in een magazijn met 250 mensen kost nu 3,1 minuten per order, het beste van de groep, sinds we daar in het voorjaar onze eigen methode in vijf stappen invoerden',
      why: 'Een sterke case geeft de situatie en het resultaat in getallen, ervoor en erna, wat je deed, en een zin van de klant. Activiteitscijfers zeggen wat je deed, niet wat er veranderde; een claim zonder beginpunt valt niet na te gaan; en een eindcijfer zonder voor-situatie of woord van de klant bewijst weinig.'
    },
    {
      id: 'b35',
      topic: 'grow',
      level: 2,
      source: { lesson: 'pm.consult.practice', quote: 'Het deel van je offertes dat werk oplevert, zoals één op de drie.' },
      kind: 'best',
      q: 'In maart heb je vier offertes uitstaan en geen enkele in voorbereiding. Je hitrate is één op de vier, en om vol geboekt te blijven moet er elke maand een nieuw project starten. Welke conclusie is de beste?',
      options: [
        'Vier offertes dekken de komende vier maanden, dus je hoeft nu geen nieuwe te schrijven',
        'Wacht op de vier antwoorden voordat je beslist of je meer offertes schrijft, zodat er geen tijd gaat zitten in offertes die je misschien niet nodig hebt',
        'Verwacht ongeveer één gewonnen offerte, dus een gat over ongeveer een kwartaal is waarschijnlijk tenzij je nu meer offertes schrijft',
        'Het tarief in de openstaande offertes verhogen, zodat de ene die je wint ook de lege maanden betaalt'
      ],
      answer: 'Verwacht ongeveer één gewonnen offerte, dus een gat over ongeveer een kwartaal is waarschijnlijk tenzij je nu meer offertes schrijft',
      close: 'Wacht op de vier antwoorden voordat je beslist of je meer offertes schrijft, zodat er geen tijd gaat zitten in offertes die je misschien niet nodig hebt',
      why: 'Bij één winst op de vier leveren vier offertes ongeveer één project op, geen vier. Een dip in de pijplijn zie je ongeveer een kwartaal later terug als lege maanden, dus nu is het moment om offertes te schrijven. Wachten kost weken, en een hoger tarief verlaagt je hitrate nog verder.'
    },
    {
      id: 'b36',
      topic: 'grow',
      level: 3,
      source: { lesson: 'pm.consult.thought', quote: 'Een bewering over een probleem waar mensen het oneens mee kunnen zijn.' },
      kind: 'all',
      q: 'Je kiest titels voor artikelen. Welke daarvan geven een standpunt waar klanten het mee oneens kunnen zijn? Selecteer alles wat past.',
      options: [
        'Wachttijden dalen sneller als de ontslagplanner onder de afdeling valt in plaats van onder het bedbureau',
        'Waarom operational excellence belangrijker is dan ooit in een sector onder druk',
        'Vijf trends in magazijnautomatisering die elke fabrieksdirecteur in 2027 zou moeten kennen',
        'De meeste veiligheidsvoorraad dient om de politiek rond de prognose te dekken, niet om vraagschommelingen',
        'Wat we leerden van twintig jaar verbeterprojecten in industrie en gezondheidszorg',
        'Stop met rapporteren van de gemiddelde doorlooptijd: die verbergt de orders die je klant pijn doen'
      ],
      answers: [
        'Wachttijden dalen sneller als de ontslagplanner onder de afdeling valt in plaats van onder het bedbureau',
        'De meeste veiligheidsvoorraad dient om de politiek rond de prognose te dekken, niet om vraagschommelingen',
        'Stop met rapporteren van de gemiddelde doorlooptijd: die verbergt de orders die je klant pijn doen'
      ],
      why: 'Een standpunt zegt iets waar mensen het mee oneens kunnen zijn, en waarin je ongelijk kunt hebben. Een algemeen onderwerp, een lijst met trends en een samenvatting van je loopbaan geven lezers geen positie om te accepteren of te verwerpen.'
    },
    {
      id: 'b37',
      topic: 'grow',
      level: 3,
      source: { lesson: 'pm.consult.thought', quote: 'gebouwd op je eigen geanonimiseerde cases en begroot als tijd' },
      kind: 'all',
      q: 'Je wilt een artikel schrijven over een project bij een regionaal busbedrijf, het enige in zijn provincie met een elektrische remise. Welke details in je concept maken de klant nog herkenbaar, ook als de naam weg is? Selecteer alles wat past.',
      options: [
        'Dat het de enige vervoerder in zijn provincie is met een elektrische remise',
        'Dat de vertrekvertragingen in vijf maanden met ongeveer een derde daalden',
        'De naam van de plaats waar de remise staat',
        'Dat de hoofdoorzaak lag in de manier waarop pauzerosters werden gemaakt',
        'De exacte omvang van het wagenpark, 143 bussen, en de datum waarop de remise openging'
      ],
      answers: [
        'Dat het de enige vervoerder in zijn provincie is met een elektrische remise',
        'De naam van de plaats waar de remise staat',
        'De exacte omvang van het wagenpark, 143 bussen, en de datum waarop de remise openging'
      ],
      why: 'In een kleine groep maakt een detail als de enige elektrische remise, de plaats of een exacte omvang van het wagenpark een klant herkenbaar, ook zonder naam. Het patroon dat je vond en de grootte van het effect wijzen niemand aan. Haal weg wat de klant identificeert, en laat hem de tekst lezen voordat die verschijnt.'
    },
    {
      id: 'b38',
      topic: 'grow',
      level: 3,
      source: { lesson: 'pm.consult.thought', quote: 'Je ideeën vrij weggeven, omdat klanten je inhuren om ze toe te passen.' },
      kind: 'best',
      q: 'Een prospect zegt: “Waarom zou ik je betalen voor het beoordelingsmodel? Je geeft het gewoon weg in je artikel.” Wat is het beste antwoord?',
      options: [
        'Je hebt gelijk, ik haal het model uit het artikel en bied het alleen aan klanten aan',
        'Het model in het artikel is maar een vereenvoudigde versie; het volledige model hoort bij de betaalde methode die ik met klanten gebruik',
        'Het artikel is marketing, en de echte waarde van mijn werk zit in methoden die ik niet publiceer',
        'Het model is het makkelijke deel; het werk is het vullen met je eigen data en je mensen het resultaat laten gebruiken'
      ],
      answer: 'Het model is het makkelijke deel; het werk is het vullen met je eigen data en je mensen het resultaat laten gebruiken',
      close: 'Het model in het artikel is maar een vereenvoudigde versie; het volledige model hoort bij de betaalde methode die ik met klanten gebruik',
      why: 'Ideeën weggeven is het punt van thought leadership: klanten betalen je om ze op hun situatie toe te passen, niet om ze te horen. Het gratis deel kleiner laten lijken of methoden verbergen maakt vrijgevigheid tot een lokkertje, en het model terugtrekken geeft toe dat het artikel geen waarde had.'
    },
    {
      id: 'b39',
      topic: 'grow',
      level: 4,
      source: { lesson: 'pm.consult.scale', quote: 'Bekende, herhaalbare problemen waarbij de klant efficiëntie koopt (Maister).' },
      kind: 'match',
      q: 'Koppel elk verzoek aan de soort werk die het is, in de termen van Maister.',
      pairs: [
        [
          'Een nutsbedrijf moet voldoen aan een nieuwe regelgeving die nog niemand in de sector heeft aangepakt, en wil vers denkwerk',
          'Denkwerk'
        ],
        [
          'Een fabrikant wil een adviseur die drie vergelijkbare fabrieksverhuizingen leidde om de eigen verhuizing te begeleiden',
          'Ervaringswerk'
        ],
        [ 'Een retailer wil een standaard voorraadtelling-audit tegen de laagst mogelijke kosten per winkel', 'Procedurewerk' ]
      ],
      why: 'Een nieuw probleem waarvoor de klant betaalt voor vers denkwerk is denkwerk. Een probleem dat eerder speelde, waarbij je ervaring koopt, is ervaringswerk. Bekend, herhaalbaar werk waarbij de klant efficiëntie koopt is procedurewerk, en prijzen dalen meestal naarmate werk die kant op schuift.'
    },
    {
      id: 'b40',
      topic: 'grow',
      level: 4,
      source: { lesson: 'pm.consult.scale', quote: 'Het deel van je omzet dat van je grootste klant komt.' },
      kind: 'best',
      q: 'Je jaaromzet is €210.000. Je grootste klant betaalt €84.000 en je tweede €60.000. Welke conclusie is de beste?',
      options: [
        'Het is prima: het gebruikelijke waarschuwingsniveau is de helft van je omzet, en met 40% zit je daar ruim onder en hoef je niets te doen',
        'Concentratie telt alleen als twee klanten samen boven de helft van je omzet komen, en hier doen ze dat, met 69%, dus je moet meteen bijsturen',
        'Het is een juridisch probleem: boven 25% behandelt de Belastingdienst je als werknemer',
        'Bij 40% zit je boven de vuistregel van een derde, dus begin het terug te brengen, want het maakt nee zeggen moeilijker'
      ],
      answer: 'Bij 40% zit je boven de vuistregel van een derde, dus begin het terug te brengen, want het maakt nee zeggen moeilijker',
      close: 'Het is prima: het gebruikelijke waarschuwingsniveau is de helft van je omzet, en met 40% zit je daar ruim onder en hoef je niets te doen',
      why: '€84.000 is 40% van €210.000. De gangbare vuistregel zegt dat één klant boven ongeveer een derde een risico is, en zeker boven de helft, omdat verlies hard aankomt en nee zeggen tegen die klant moeilijk wordt, wat je onafhankelijkheid kost. Het is een vuistregel, geen wet, en schijnzelfstandigheid hangt af van hoe je werkt, niet van een percentage.'
    },
    {
      id: 'b41',
      topic: 'offer',
      level: 1,
      source: { lesson: 'pm.consult.proposal', quote: 'Vraag vroeg hoe de keuze gemaakt wordt, en door wie.' },
      kind: 'mc',
      q: 'Het ziekenhuis laat via de inkoopafdeling drie bureaus een offerte uitbrengen voor een leanproject, met een prijstabel en een limiet van drie pagina’s. Voordat je schrijft: welke stap is het nuttigst?',
      options: [
        'Vragen wat de twee andere bureaus per dag rekenen, zodat je er net onder kunt blijven en op prijs wint',
        'Vragen wie de offertes beoordeelt en waarop, en of je de sponsor vooraf door je opzet mag leiden',
        'De drie pagina’s gebruiken voor je methode en modellen, want inkoop kijkt eerst naar de aanpak',
        'Vooraf korting aanbieden, zodat inkoop ziet dat je prijs al scherp is'
      ],
      answer: 'Vragen wie de offertes beoordeelt en waarop, en of je de sponsor vooraf door je opzet mag leiden',
      why: 'Inkoopafdelingen vergelijken offertes vaak alleen op prijs, dus zoek voordat je schrijft uit hoe de keuze wordt gemaakt en door wie. Dan kunnen de drie pagina’s antwoord geven op waar de beslissers naar kijken, en kan de sponsor je opzet de kamer in dragen. De tarieven van concurrenten, een methodezwaar document en vooraf korting doen daar niets aan.'
    },
    {
      id: 'b42',
      topic: 'ethics',
      level: 1,
      source: { lesson: 'pm.consult.independence', quote: 'Een situatie waarin je eigen voordeel het advies kan buigen.' },
      kind: 'best',
      q: 'Een klant vraagt of hij zijn contract met een IT-leverancier moet verlengen. Je eigen kantoor verdient een fee van diezelfde leverancier voor een ander project. Wat is de beste manier om hiermee om te gaan?',
      options: [
        'Het advies geven dat de data ondersteunen en niets melden, want het andere project heeft niets met deze vraag te maken',
        'Adviseren niet te verlengen, zodat niemand kan zeggen dat je de leverancier bevoordeelt',
        'De klant vóór je advies schriftelijk melden dat je kantoor een project voor de leverancier doet, en dan je advies met onderbouwing geven',
        'Weigeren over de verlenging te adviseren, want je kantoor verdient aan de leverancier en de klant zou je motieven nooit zeker kunnen weten'
      ],
      answer: 'De klant vóór je advies schriftelijk melden dat je kantoor een project voor de leverancier doet, en dan je advies met onderbouwing geven',
      close: 'Het advies geven dat de data ondersteunen en niets melden, want het andere project heeft niets met deze vraag te maken',
      why: 'De inkomsten van je kantoor van de leverancier zijn een band die je advies kan buigen, of zo kan lijken. Meld het schriftelijk voordat je adviseert, en laat de klant je advies wegen met kennis van de band. Goed advies is nog niet onafhankelijk zolang de band verborgen blijft; een bewust negatief antwoord buigt het advies de andere kant op, en weigeren onthoudt de klant het advies dat hij nodig heeft.'
    }
  ],
};
