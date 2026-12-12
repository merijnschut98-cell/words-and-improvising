// pm.consult (Nederlands): het adviesvak, in vier onderwerpen van vier niveaus: offerte en prijs, de relatie als vertrouwde adviseur, ethiek en onafhankelijkheid, en klant en praktijk laten groeien.
export default {
  lessons: [
    {
      id: 'pm.consult.proposal',
      gist: 'Een offerte wint op de eerste pagina: begin met het probleem van de klant in zijn getallen, en bied twee of drie opties.',
      title: 'Een offerte die wint',
      pre: [
        {
          q: 'Een klant leest je offerte (proposal: het stuk waarin je je werk en je prijs aanbiedt) van acht pagina’s. Welk deel bepaalt het meest of je hem wint?',
          options: ['Je aanpak, je modellen en de fases', 'Je cv, referenties en vergelijkbare projecten', 'Pagina één: hun probleem, in hun eigen getallen', 'De lay-out en het aantal pagina’s van de offerte'],
          answer: 'Pagina één: hun probleem, in hun eigen getallen',
          why: 'Niemand koopt een methode. Ze kopen hun eigen probleem opgelost, en op pagina één beslissen ze of je het begrepen hebt.',
        },
      ],
      parts: [
        {
          id: 'first',
          title: 'Pagina één: hun probleem',
          teach: [
            'Een offerte (proposal) is het stuk waarin je aanbiedt wat je doet en wat het kost. Hij wint of verliest op de eerste pagina.\n\nBegin daarom met het probleem van de klant, in zijn eigen woorden en getallen: “14% van de geplande klussen wordt afgezegd, elke afzegging kost een ploegdag, het doel is 8% in het vierde kwartaal.” Leest de sponsor (de manager die het project betaalt en er eigenaar van is) dat en denkt hij “ja, precies dat”, dan ben je al een heel eind. Je aanpak komt later.',
            'Daarna de uitkomst en hoe je weet dat je er bent. De maatstaf is het getal waaraan je ziet of het gelukt is, zoals het percentage afgezegde klussen. De nulmeting (baseline) is dat getal vandaag, gemeten voordat je begint. Dan het doel, en wie eigenaar van het getal is.\n\nZonder nulmeting kun je later niet laten zien dat jouw werk iets veranderde.',
          ],
          why: [
            'Mensen kopen geen methode, ze kopen hun eigen probleem opgelost. Pas als iemand ziet dat je het begrepen hebt, leest hij verder.',
            'Een resultaat bewijs je alleen tegen een beginpunt. Zonder nulmeting wordt “het is beter geworden” een mening, en over een mening valt te twisten.',
          ],
          simpler: [
            'Denk aan een huisarts. Je vertrouwt hem pas als hij je klacht goed samenvat, nog voor hij iets voorschrijft. Een offerte die met het probleem van de klant opent, doet hetzelfde: hij laat zien dat je hebt geluisterd, vóór je zegt wat je gaat doen.',
            'Wie wil afvallen, stapt eerst op de weegschaal. Zonder dat beginpunt zegt het getal na drie maanden niets, want je weet niet waar je vandaan kwam. Met een maatstaf en een nulmeting kun je later laten zien dat het echt beter is geworden.',
          ],
          ask: ['r4'],
        },
        {
          id: 'phase',
          title: 'Een korte diagnose eerst',
          teach: [
            'Daarna de aanpak, in fases. Een goede eerste fase is een diagnosefase: kort en goedkoop, bijvoorbeeld drie weken met 12 adviesdagen à € 1.200. Dat is € 14.400. Hij eindigt met een go/no-go-besluit: de klant kiest tussen doorgaan, bijsturen of stoppen.\n\nDe rest van het werk prijs je pas als je de data hebt gezien. Dat verlaagt het risico voor beide kanten.',
          ],
          why: [
            'Pas met echte data weet je wat het werk kost. Een kleine eerste stap laat de klant beslissen op feiten in plaats van op jouw gok.',
          ],
          simpler: [
            'Een aannemer die voor een klein bedrag eerst naar je kapotte dak komt kijken, noemt daarna pas een prijs voor het hele werk. Dat is eerlijker dan blind een bedrag noemen, voor jou en voor hem. Een diagnosefase werkt op dezelfde manier.',
          ],
          ask: ['r0', 'r3', 'r6'],
        },
        {
          id: 'needs',
          title: 'Wat de klant moet leveren',
          teach: [
            'Schrijf de inzet van de klant op, wat hij moet leveren: de sponsor een uur per twee weken, een vast aanspreekpunt (counterpart, één persoon aan hun kant) een dag per week, toegang tot de planningsdata in week 1.\n\nDit zijn geen kleine lettertjes. Veel projecten lopen uit omdat de klantkant niet leverde. Benoem je het vooraf, dan is het een gedeelde afspraak. Doe je dat niet, dan wordt het later een excuus.',
          ],
          why: [
            'Wat is opgeschreven wordt ingepland, wat niet is opgeschreven blijft liggen zodra het druk wordt. Mensen kunnen alleen nakomen wat hen is gevraagd.',
          ],
          simpler: [
            'Bij een verhuizing spreek je vooraf af: ik zorg voor de dozen, jij voor de bus. Staat dat niet vast, dan staat er op de dag zelf niemand klaar en wijst ieder naar de ander. Een offerte regelt hetzelfde: wie levert wat, voordat het werk begint.',
          ],
          ask: ['r2'],
        },
        {
          id: 'options',
          title: 'Opties en een voorgesprek',
          teach: [
            'Bied twee of drie opties, niet één: alleen de diagnose; de diagnose plus een pilot (een proef op kleine schaal) in één regio; het volledige programma. Eén optie vraagt om ja of nee. Opties vragen om een keuze tussen ja’s.\n\nLoop de opzet vóór het versturen telefonisch door met de sponsor, zodat het document een gesprek bevestigt. Vraag vroeg hoe de keuze gemaakt wordt, en door wie. Inkoop vergelijkt offertes vaak alleen op dagtarief.',
          ],
          why: [
            'Wie kiest tussen drie dingen, vergelijkt ze en denkt al na over samenwerken. Wie één ding krijgt, zoekt een reden om nee te zeggen.',
          ],
          simpler: [
            'Een restaurant met één gerecht vraagt: wil je dit of niet? Met drie gerechten kies je wat je neemt, en je blijft aan tafel zitten. Opties in een offerte laten de klant kiezen hoe hij met je werkt, in plaats van óf.',
          ],
          example: {
            kind: 'worked',
            text: 'Een operationeel directeur bij een verpakkingsfabriek belt Vantage. Het omstellen (changeover: een lijn ombouwen naar het volgende product) op haar twee thermovormlijnen gaat traag. Haar OEE zit rond de 58%: dat is het deel van de geplande tijd dat een lijn goede stuks maakt op volle snelheid. Ze heeft € 60k budget. Een grote klant dreigt weg te gaan als de leverbetrouwbaarheid (het deel van de orders dat op tijd aankomt) niet boven de 85% komt. Inkoop wil drie offertes en “een helder plan met een vaste prijs”.\n\nZo bouw je de offerte op. Pagina één: haar probleem, een belangrijke klant die dreigt te vertrekken, en de OEE van 58% als waarschijnlijke oorzaak. Dan de uitkomst: leverbetrouwbaarheid boven de 95% op een concrete datum. Fase 1 is een diagnose van drie weken, 12 dagen, € 14.400 vast. Fase 2 bied je aan als twee opties met een prijsbandbreedte.\n\nZet erin wat je nodig hebt: lijndata uit het MES (het systeem dat bijhoudt wat de lijnen doen), een dag per week van de productie-engineer, de sponsor elke twee weken. Blijf binnen € 60k. Bel haar vóór je verstuurt, en vraag hoe inkoop de drie offertes gaat vergelijken.',
          },
          ask: ['r1', 'r5'],
        },
      ],
      said: 'Wat je hoort in projecten: “Mooi document. Maar wat kopen we nou precies?”',
      recall: [
        {
          q: 'Je diagnose in fase 1 is 12 adviesdagen tegen een dagtarief van € 1.200. Wat is het bedrag, in euro’s?',
          number: 14400,
          tolerance: 1,
          unit: '€',
          hint: 'Vermenigvuldig het aantal adviesdagen met het dagtarief.',
          why: '12 × € 1.200 = € 14.400.',
        },
        {
          q: 'Waarom bied je twee of drie opties in plaats van één?',
          options: ['Dan oogt de offerte steviger en completer', 'Het maakt van ja-of-nee een keuze tussen ja’s', 'Inkoopafdelingen schrijven er vaak minstens twee voor', 'Zo verstop je je echte prijs tussen meer getallen'],
          answer: 'Het maakt van ja-of-nee een keuze tussen ja’s',
          why: 'Met opties vergelijkt de klant manieren om met je te werken, in plaats van te beslissen óf hij met je werkt.',
        },
        {
          q: 'Waarom zet je in de offerte wat je van de klant nodig hebt?',
          options: ['Om je juridisch in te dekken als het project misgaat', 'Zodat de prijs voor de klant lager lijkt dan hij is', 'Om de klant te laten zien dat je goed georganiseerd bent', 'Veel uitloop begint aan de kant van de klant'],
          answer: 'Veel uitloop begint aan de kant van de klant',
          why: 'Benoemde afspraken worden ingepland; onbenoemde worden in maand twee het excuus.',
        },
        {
          q: 'Hoe ziet een eerste fase er meestal uit?',
          options: [
            'Kort, goedkoop en met een go/no-go aan het eind',
            'De volledige scope, met korting om het werk te winnen',
            'Gratis, om goodwill te kweken bij de sponsor',
            'Zo lang mogelijk, zodat de eerste fase de hele opdracht dekt',
          ],
          answer: 'Kort, goedkoop en met een go/no-go aan het eind',
          why: 'Het verlaagt het risico voor beide kanten en je prijst de rest op echte data.',
        },
        {
          q: 'Je schrijft de eerste alinea van een offerte voor een netbeheerder met veel afgezegde klussen. Welke opening past het best?',
          options: [
            '“Vantage helpt al jaren organisaties hun prestaties te verbeteren.”',
            '“14% van jullie geplande klussen wordt afgezegd en elke afzegging kost een ploegdag.”',
            '“Wij werken met een beproefd model in vijf fases.”',
            '“Onze referenties zijn drie netbeheerders en twee fabrikanten.”',
          ],
          answer: '“14% van jullie geplande klussen wordt afgezegd en elke afzegging kost een ploegdag.”',
          why: 'De opening laat zien dat je het probleem kent, in de getallen van de klant. De andere drie gaan over jou en je methode, en daarover beslist een sponsor pas later.',
        },
        {
          q: 'Zet de onderdelen van de offerte in de volgorde waarin je ze opbouwt.',
          kind: 'order',
          items: ['Het probleem van de klant, in zijn getallen', 'De uitkomst en de maatstaf met de nulmeting', 'De aanpak, in fases', 'Wat je van de klant nodig hebt', 'Twee of drie opties'],
          why: 'Eerst het probleem, dan de uitkomst met de maatstaf, dan de aanpak in fases, dan wat je van de klant nodig hebt, en tot slot de opties.',
        },
        {
          q: 'Wat hoort bij welk begrip?',
          kind: 'match',
          pairs: [
            ['Sponsor', 'De manager die het project betaalt en er eigenaar van is'],
            ['Maatstaf', 'Het getal waaraan je ziet of het gelukt is'],
            ['Nulmeting', 'Dat getal vandaag, gemeten voordat je begint'],
            ['Go/no-go-besluit', 'Het keuzemoment aan het eind van een fase'],
          ],
          why: 'De sponsor betaalt en is eigenaar, de maatstaf is het getal dat succes laat zien, de nulmeting is dat getal vandaag en het go/no-go is het keuzemoment aan het eind van een fase.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder, na een goede intake met een regiomanager. Ze zegt: “Stuur me vóór vrijdag iets. Houd het kort; mijn directeur moet tekenen.”',
        ask: 'Wat staat er op de eerste pagina, en wat doe je vóór vrijdag?',
        model: 'Op pagina één: haar probleem met haar getallen, de uitkomst waar we op mikken en hoe we die meten, en het besluit dat haar directeur moet nemen, met de prijs van fase 1. Vóór vrijdag bel ik haar: “Mag ik in tien minuten de opzet met je doorlopen, zodat er staat wat je directeur moet horen?” Ik vraag waar hij meestal nee op zegt, en of ik een kwartier mag aansluiten als zij het hem voorlegt.',
        rubric: [
          'Opent met het probleem en de getallen van de klant, niet met Vantage',
          'Maakt het besluit en de prijs van fase 1 zichtbaar op pagina één',
          'Checkt de opzet met haar voordat hij hem verstuurt',
        ],
        pushback: {
          lines: [
            '“Waarom wil je de directeur spreken? Stuur mij gewoon het stuk; ik regel het wel met hem.”',
            '“En zet de prijs niet op de eerste pagina. Hij wordt zenuwachtig als hij eerst getallen ziet.”',
          ],
          model: '“Prima dat jij het zelf met hem regelt. Een belletje van een kwartier zou me helpen het in zijn woorden te schrijven, zodat jij niet hoeft te vertalen. Lukt dat niet, vertel me dan zijn twee grootste zorgen. De prijs staat op pagina één naast wat het oplevert, zodat hij die samen kan wegen.”',
          rubric: [
            'Erkent haar rol richting de directeur',
            'Houdt vast aan wat het voorstel nodig heeft: zijn zorgen en een eerlijke prijs',
            'Stelt een concreet alternatief voor als een gesprek niet lukt',
          ],
        },
      },
      sayIt: 'Leg een nieuwe klant in 60 seconden uit waarom je een korte, betaalde diagnose voorstelt vóór het volledige project.',
      terms: [
        {
          term: 'Nulmeting',
          def: 'Het niveau van de maatstaf vandaag, gemeten voordat het werk begint, zodat je het resultaat later kunt laten zien.',
        },
        {
          term: 'Diagnosefase',
          def: 'Een korte, vaste eerste fase die het probleem toetst en eindigt met een go/no-go.',
        },
        {
          term: 'Go/no-go-besluit',
          def: 'Het moment aan het eind van een fase waarop de klant kiest: doorgaan, bijsturen of stoppen.',
        },
        {
          term: 'Inzet van de klant',
          def: 'Wat de klant moet leveren, zoals mensen, data en tijd van de sponsor, vastgelegd in de offerte.',
        },
        {
          term: 'Opties',
          def: 'Twee of drie manieren om het werk in te kopen, zodat de klant kiest hoe en niet óf.',
        },
      ],
    },
    {
      id: 'pm.consult.pricing',
      gist: 'Prijs met dagtarief, waarde of vaste prijs, reken risico-opslag bij een vaste prijs, leg meerwerk schriftelijk vast en ruil korting tegen iets terug.',
      title: 'Prijs en scope',
      pre: [
        {
          q: 'Een klant vraagt 10% korting op je dagtarief van € 1.200, en je zegt meteen ja. Wat zegt dat meestal?',
          options: ['Je prijs had lucht, dus de volgende wordt betwist', 'Dat je een scherpe prijs hebt en makkelijk zaken doet', 'Niet veel; kleine kortingen zijn normaal in deze markt', 'Dat je de klant belangrijker vindt dan je eigen prijs'],
          answer: 'Je prijs had lucht, dus de volgende wordt betwist',
          why: 'Korting voor niks leert de klant dat je prijs een openingsbod is.',
        },
      ],
      parts: [
        {
          id: 'forms',
          title: 'Drie manieren om te prijzen',
          teach: [
            'Er zijn drie manieren om te prijzen. Met een dagtarief reken je per gewerkte dag, bijvoorbeeld € 1.200. Dat is simpel, maar je wordt betaald voor tijd en niet voor resultaat, en bij uitloop betaalt de klant meer.\n\nMet een vaste prijs spreek je één bedrag af voor een afgesproken scope: de lijst van wat je oplevert. De klant weet wat het kost. Jij draagt het risico als het meer werk blijkt.',
            'Bij een waardegebaseerde prijs hangt je fee, het bedrag dat je rekent, af van wat het resultaat voor de klant waard is. Bijvoorbeeld € 80k voor een verandering die € 900k per jaar oplevert.\n\nDat werkt alleen als de waarde meetbaar is, je met de klant de nulmeting afspreekt (het niveau van vandaag) en je genoeg invloed hebt op het resultaat. Het werkt het best bij een klant die je al vertrouwt.',
          ],
          why: [
            'Wie het risico draagt, rekent daar een prijs voor. Bij een dagtarief draagt de klant de uitloop, bij een vaste prijs jij.',
            'Een fee op waarde klopt alleen als je het resultaat kunt meten en beïnvloeden. Anders betaalt de klant voor iets waar jij weinig aan deed, of werk jij voor een uitkomst die je niet in de hand hebt.',
          ],
          simpler: [
            'Een taximeter rekent per minuut: staat de taxi in de file, dan betaal jij meer. Een vooraf afgesproken ritprijs maakt de file het probleem van de chauffeur. Dagtarief en vaste prijs verschillen op dezelfde manier: wie draagt het risico op uitloop?',
            'Denk aan een verkoper die een deel van de opbrengst krijgt van wat hij verkoopt. Hij verdient meer als de klant meer verdient, maar het is alleen eerlijk als hij die opbrengst echt kan beïnvloeden. Een waardefee werkt zo: de beloning volgt de uitkomst.',
          ],
          ask: ['r1', 'r4'],
        },
        {
          id: 'fixed',
          title: 'Een vaste prijs is een gok',
          teach: [
            'Een vaste prijs is een gok op je schatting. Schat je 40 dagen, vraag je € 48k en kost het er 50, dan zakt je echte tarief naar € 960 per dag.\n\nReken daarom een risico-opslag: vaak 15 tot 25% erbovenop voor wat je nog niet weet. Schrijf de scope strak op: wat je oplevert, hoeveel sessies, wat erbuiten valt. Elke aanname die je opschrijft, zoals “data beschikbaar in week 1”, is een grond voor meerwerk als hij niet klopt.',
          ],
          why: [
            'Bij een vaste prijs betaal jij elke extra dag zelf. Een opslag werkt als een verzekeringspremie: je rekent vooraf wat uitloop gemiddeld kost.',
          ],
          simpler: [
            'Wie een verbouwing voor een vast bedrag aanneemt, houdt een buffer aan voor wat er achter de muur blijkt te zitten. Heeft hij die niet, dan betaalt hij de verrassing uit eigen zak. Een risico-opslag is die buffer.',
          ],
          ask: ['r0'],
        },
        {
          id: 'extra',
          title: 'Meerwerk: ja zeggen met een prijs',
          teach: [
            'Meerwerk is werk buiten de scope. Leg het vast in een korte schriftelijke afspraak (change request): wat erbij komt of wat ervoor wegvalt, met dagen en prijs. Bewaak de scope op het moment zelf, vriendelijk.\n\nVraagt de klant om “nog één analyse”, zeg dan: “Doe ik graag. Het valt buiten wat we hebben afgesproken en is zo’n drie dagen. Zal ik het als meerwerk toevoegen, of ruilen we het tegen de tweede workshop?”',
          ],
          why: [
            'Mensen rekenen op wat de vorige keer werkte. Krijgt de klant één keer iets gratis, dan verwacht hij dat opnieuw. Een duidelijke prijs op het moment zelf voorkomt ruzie achteraf.',
          ],
          simpler: [
            'Bij een bouwoverleg zegt de aannemer: een extra raam kan, dat kost dit, of we schrappen de dakkapel. Hij is vriendelijk en duidelijk tegelijk. Zo hoort ook meerwerk: ja zeggen, de kosten noemen en de keuze bij de klant laten.',
          ],
          ask: ['r2'],
        },
        {
          id: 'discount',
          title: 'Korting alleen tegen een ruil',
          teach: [
            'Een korting van 10% lijkt klein, maar je moet er zo’n 11% meer dagen voor werken om hetzelfde te verdienen.\n\nGeef je korting, ruil dan: een langere opdracht, een referentiecase met naam, sneller betalen of minder scope. Kale korting leert de klant dat je prijs het begin van de onderhandeling is. Een goede tegenvraag als iemand korting vraagt: “Wat wil je eruit laten?”',
          ],
          why: [
            'Een korting zonder tegenprestatie zegt tegen de klant dat er lucht in je prijs zat. Wat hij één keer krijgt, vraagt hij de volgende keer weer.',
          ],
          simpler: [
            'Een marktkoopman geeft niet zomaar korting. Hij zegt: neem er twee, dan zakt de prijs. Zo blijft zijn prijs geloofwaardig, want de klant geeft iets terug. Gratis korting leert de koper dat de eerste prijs maar een openingsbod was.',
          ],
          ask: ['r3'],
        },
        {
          id: 'case',
          title: 'Een prijs bouwen voor een plantdirecteur',
          example: {
            kind: 'worked',
            text: 'Een plantdirecteur wil dat Vantage de uitval (scrap) op een extrusielijn omlaag brengt. Die lijn perst hete kunststof door een vormopening om profielen te maken. De uitval kost zo’n € 400k per jaar. Hij vraagt een vaste prijs.\n\nJij schat 30 dagen als de kwaliteitsdata schoon is en 45 als dat niet zo is. Dat weet je pas in week 2. Je dagtarief is € 1.200. Hij laat vallen dat een concurrent € 30k offreerde.\n\nZo prijs je het. Gok niet op het schone scenario. Knip het op: een fase 1 van 8 dagen tegen een vaste prijs, € 9.600, inclusief het checken van de data. Daarna een vaste prijs voor fase 2 op basis van wat je vond: 22 dagen als de data schoon is, 37 als dat niet zo is, plus 15% opslag.\n\nOf bied een waardeoptie: een lagere vaste fee plus een bonus als de uitval met een afgesproken hoeveelheid daalt, gemeten door zijn controller. Dat is degene bij financiën die de cijfers bewaakt.\n\nOver die € 30k: “Ik kan hun scope niet beoordelen. Laten we vergelijken wat elke offerte oplevert, en wie het risico draagt als de data slecht is.” Ga niet blind naar dat bedrag zakken.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat je hoort in projecten: “Kun je het voor een vaste prijs doen? En misschien iets scherper?”',
      recall: [
        {
          q: 'Je offreerde € 48k vast voor 40 geschatte dagen. Het werk kost 50 dagen. Wat is je effectieve dagtarief (het bedrag gedeeld door de dagen die je echt werkte), in euro’s?',
          number: 960,
          tolerance: 1,
          unit: '€ per dag',
          hint: 'Deel het vaste bedrag door de dagen die je echt werkte, niet door de schatting.',
          why: '€ 48.000 gedeeld door 50 dagen is € 960 per dag, 20% onder je tarief.',
        },
        {
          q: 'Wanneer past een waardegebaseerde prijs goed?',
          options: ['Als de scope nog vaag is en waarschijnlijk verandert', 'Als je zelf geen risico wilt dragen', 'Als de klant klein is en een krap budget heeft', 'Als de waarde meetbaar is en jij er genoeg invloed op hebt'],
          answer: 'Als de waarde meetbaar is en jij er genoeg invloed op hebt',
          why: 'Kun je de waarde niet meten of beïnvloeden, dan wordt een waardefee een gok voor beide kanten.',
        },
        {
          q: 'Halverwege vraagt de klant om “nog één analyse” buiten de scope. Wat is de beste reactie?',
          options: [
            'Gratis doen: “Natuurlijk, dat passen we wel ergens in, dan ben je tevreden.”',
            '“Dat valt buiten de scope; zo’n drie dagen. Meerwerk, of ruilen?”',
            'Weigeren: “Scope is scope. We spraken de lijst af, en dit staat er niet op.”',
            'Het stilletjes doen en de dagen zonder iets te zeggen op de eindfactuur zetten',
          ],
          answer: '“Dat valt buiten de scope; zo’n drie dagen. Meerwerk, of ruilen?”',
          why: 'Je zegt ja tegen de klant, noemt de kosten en laat hem kiezen.',
        },
        {
          q: 'Als je korting geeft, wat moet je er dan voor terugkrijgen?',
          options: ['Iets van waarde, zoals een referentie of minder scope', 'Niks; het is een gebaar van goodwill naar de klant', 'Een mondelinge hint dat er later meer werk komt', 'Een betere sfeer in het project en minder druk op je tarief'],
          answer: 'Iets van waarde, zoals een referentie of minder scope',
          why: 'Geruilde korting houdt je prijs geloofwaardig; gratis korting holt hem uit.',
        },
        {
          q: 'Wie draagt het risico op uitloop, en wat volgt waarvan?',
          kind: 'match',
          pairs: [
            ['Dagtarief', 'De klant draagt het risico op uitloop'],
            ['Vaste prijs', 'De adviseur draagt het risico op uitloop'],
            ['Waardefee', 'De beloning volgt het gemeten resultaat'],
          ],
          why: 'Bij een dagtarief draagt de klant de uitloop, bij een vaste prijs de adviseur, en bij een waardefee volgt de beloning het gemeten resultaat.',
        },
        {
          q: 'Een plantdirecteur vraagt een vaste prijs voor het verlagen van de uitval. Welke dingen doe je in een goede aanpak? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Een korte fase 1 met een vaste prijs, inclusief het checken van de data',
            'Zakken naar de € 30k van de concurrent om het werk te winnen',
            'Een vaste prijs voor fase 2 pas stellen als je de data hebt gezien, met opslag',
            'Een waardeoptie aanbieden: lagere vaste fee plus een bonus op het resultaat',
            'De hele klus vast prijzen op het schone scenario van 30 dagen',
          ],
          answers: [
            'Een korte fase 1 met een vaste prijs, inclusief het checken van de data',
            'Een vaste prijs voor fase 2 pas stellen als je de data hebt gezien, met opslag',
            'Een waardeoptie aanbieden: lagere vaste fee plus een bonus op het resultaat',
          ],
          why: 'Je prijst de onzekerheid af (een korte fase 1, daarna een prijs op basis van wat je vond) en je legt de keuze bij de klant. Naar het bedrag van de concurrent zakken zonder hun scope te kennen is blind.',
        },
      ],
      situation: {
        scene: 'Je zit bij een fabrikant, in week 4 van een project tegen een vaste prijs, gerekend met € 1.200 per dag. De sponsor vraagt of je de tweede vestiging “even” meeneemt in de analyse.',
        ask: 'Wat zeg je?',
        model: '“Goed idee, en ik snap waarom. Het valt buiten onze vaste scope: de tweede vestiging is zo’n zes dagen extra, dus € 7.200. We kunnen het als meerwerk toevoegen, of het ruilen tegen de derde workshop en de prijs gelijk houden. Wat werkt voor jou het best?” Zijn keuze bevestig ik dezelfde dag per mail.',
        rubric: [
          'Verwelkomt het idee maar zegt duidelijk dat het buiten de scope valt',
          'Plakt er een aantal dagen en euro’s op',
          'Biedt een keuze en legt die schriftelijk vast',
        ],
        pushback: {
          lines: [
            '“Het is hetzelfde proces op de andere locatie. Kopieer de analyse gewoon; zo veel werk kan dat niet zijn.”',
            '“We hebben een vaste prijs afgesproken. Ik ging ervan uit dat je dan flexibel bent op de details.”',
          ],
          model: '“Het kan best vergelijkbaar zijn, en ik neem het graag mee. Een tweede locatie betekent wel nieuwe data en nieuwe interviews, zo’n zes dagen extra. Twee opties: we voegen het toe voor een vast bedrag, of we ruilen het tegen iets uit de huidige scope. Wat heeft jouw voorkeur?”',
          rubric: ['Erkent het verzoek en zijn aanname', 'Maakt duidelijk wat de vaste prijs dekt', 'Biedt concrete opties: meerprijs of ruilen'],
        },
      },
      sayIt: 'Leg een klant in 60 seconden het verschil uit tussen een dagtarief en een vaste prijs, en wie bij elk het risico draagt.',
      terms: [
        {
          term: 'Dagtarief',
          def: 'Een bedrag per gewerkte dag; de klant draagt het risico als het werk langer duurt.',
        },
        {
          term: 'Vaste prijs',
          def: 'Een afgesproken bedrag voor een afgesproken scope; de adviseur draagt het risico op uitloop.',
        },
        {
          term: 'Waardegebaseerde prijs',
          def: 'Een fee gekoppeld aan de meetbare waarde van het resultaat, niet aan de gewerkte dagen.',
        },
        {
          term: 'Risico-opslag',
          def: 'Een extra 15 tot 25% op een vaste prijs voor wat je nog niet kunt weten.',
        },
        {
          term: 'Scope',
          def: 'De opgeschreven lijst van wat je oplevert, en wat niet.',
        },
        {
          term: 'Meerwerk',
          def: 'Werk buiten de afgesproken scope, vastgelegd in een schriftelijke afspraak om het toe te voegen of te ruilen, met de dagen en de prijs erbij.',
        },
      ],
    },
    {
      id: 'pm.consult.valuefee',
      gist: 'Bij prijzen op waarde bepaalt wat het resultaat waard is de fee, na een waardegesprek; de kritiek is dat toerekening lastig is.',
      title: 'Prijzen op waarde, en de kritiek erop',
      pre: [
        {
          q: 'Waar gaat een waardegebaseerde fee van uit?',
          options: ['Het aantal dagen dat je denkt te werken', 'De tarieven die je concurrenten vragen', 'Wat het resultaat de klant waard is', 'Je eigen kosten plus een vaste marge'],
          answer: 'Wat het resultaat de klant waard is',
          why: 'De fee volgt de waarde van de uitkomst, en die spreek je met de klant af voordat je een prijs noemt.',
        },
      ],
      parts: [
        {
          id: 'worth',
          title: 'De fee volgt de waarde',
          teach: [
            'Bij prijzen op waarde (value pricing) bepaalt wat het resultaat waard is de fee, niet het aantal dagen. Alan Weiss, de bekendste voorstander, geeft een vuistregel: de klant moet de fee minstens tien keer terugverdienen. Dat is het rendement op investering (ROI): wat de klant eraan overhoudt, gedeeld door de fee.\n\nRekenen doe je voorzichtig: tel maar een deel van de verwachte baat, afgestemd met de controller, degene bij financiën die de cijfers bewaakt.',
          ],
          why: [
            'Een fee is voor de klant alleen een investering als er veel meer voor terugkomt. Een tienvoud geeft ruimte voor tegenvallers, zoals een baat die lager uitvalt dan gehoopt.',
          ],
          simpler: [
            'Een boer koopt een zaaimachine alleen als die hem veel meer oplevert dan hij kost, ook in een slecht jaar. Zo kijkt een klant naar een fee. Hoe zekerder en hoger de opbrengst, hoe makkelijker hij betaalt.',
          ],
          ask: ['r0'],
        },
        {
          id: 'talk',
          title: 'Het waardegesprek',
          teach: [
            'Het begint met het waardegesprek (value conversation), vóór elke prijs. Wat zijn de doelen? Hoe meten we of het gelukt is? Wat is dat je waard? “Als de afzeggingen van 14% naar 9% gaan, wat betekent dat in ploegdagen en euro’s?”\n\nBied daarna twee of drie opties op verschillende waardeniveaus. De klant kiest dan hoeveel waarde hij wil kopen, in plaats van of hij een prijs accepteert.',
          ],
          why: [
            'Noemt de klant zelf wat het resultaat waard is, dan is het bedrag zijn eigen schatting en niet jouw eis. Daardoor voelt een hogere fee redelijker.',
          ],
          simpler: [
            'Een kapper vraagt eerst wat je wilt: een snelle knipbeurt of een kleurbehandeling voor een bruiloft. Pas daarna noemt hij een prijs. Zo ook bij waarde: eerst vragen wat het resultaat voor de klant betekent, dan pas een bedrag.',
          ],
          ask: ['r3'],
        },
        {
          id: 'share',
          title: 'Het risico delen',
          teach: [
            'Varianten delen het risico. Bij een succesfee hangt een deel van de fee af van het gemeten resultaat, bijvoorbeeld € 20k vast plus € 10k als de uitval drie maanden onder een afgesproken niveau blijft. Een hybride fee is zo’n mix van vast en variabel.\n\nAlle varianten vragen een nulmeting, een meetperiode en één persoon die meet, zoals de controller.',
          ],
          why: [
            'Wie een deel van de uitkomst meebetaalt, laat zien dat hij erin gelooft en deelt in het risico. Zonder vooraf afgesproken meting wordt de uitkomst wel een bron van ruzie.',
          ],
          simpler: [
            'Een voetbaltrainer krijgt soms een basissalaris plus een bonus als de club kampioen wordt. Hij en de club delen het risico. Er moet wel vooraf vaststaan wat telt als kampioen, anders begint na het seizoen de ruzie.',
          ],
          ask: ['r4'],
        },
        {
          id: 'critique',
          title: 'De kritiek: wie heeft het gedaan?',
          teach: [
            'De critici hebben een punt. Toerekening (attribution) is lastig: laten zien welk deel van het resultaat van jou kwam. Een nieuwe machine, een vraagdip of een tweede leverancier verandert hetzelfde getal. Het gedoe komt dan aan het eind, juist als de relatie op zijn best zou moeten zijn.\n\nDe baten komen bovendien vaak pas na het contract, en inkoop vergelijkt liever dagtarieven.',
            'Een grote succesfee zet ook je onafhankelijkheid onder druk. Je inkomen hangt dan af van een getal dat je zelf helpt meten. Een hoger besparingscijfer levert jou meer op, dus je analyse ervan is niet meer neutraal.\n\nVeel zelfstandigen kiezen daarom een hybride: een vaste fee voor het werk dat zij in de hand hebben, en een bescheiden bonus voor het resultaat dat ze delen.',
          ],
          why: [
            'Een resultaatcijfer beweegt door veel dingen tegelijk. Wie moet bewijzen dat zijn aandeel erin zat, krijgt een discussie met de klant over iets wat niemand precies kan scheiden.',
            'Als je verdient aan een hoger getal, ga je dat getal onbewust milder lezen. Een klant die dat vermoedt, gelooft je analyse minder.',
          ],
          simpler: [
            'Als een club kampioen wordt, schrijft de trainer het toe aan zijn tactiek, de spits aan zijn goals en de keeper aan zijn reddingen. Iedereen heeft een punt, en niemand kan het aandeel exact bewijzen. Zo gaat het ook met een bespaard bedrag: wie deed het?',
            'Een scheidsrechter die een deel van zijn loon krijgt als het thuisteam wint, fluit anders. Ook als hij eerlijk wil zijn, tikt zijn belang mee. Een adviseur met een succesfee op een getal dat hij zelf meet, zit in dezelfde positie.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'case',
          title: 'Een voorstel om te beoordelen',
          example: {
            kind: 'faded',
            text: 'Een zuivelfabriek verliest folie en product op de bekervullijn, de lijn die yoghurtbekers vult en sluit: zo’n € 600k per jaar aan verspilling. Het doel is die te halveren, dus ongeveer € 300k per jaar.\n\nDe operationeel directeur stelt voor: “No cure, no pay. Je krijgt 20% van wat we in twee jaar besparen.” In dezelfde maanden stapt inkoop over op een nieuwe folieleverancier, en in de zomer zijn de volumes altijd hoger.',
            ask: 'Hoe reageer je, en wat stel je voor?',
            reveal: 'Eerst de getallen: 20% van € 300k over twee jaar is tot € 120k als het volledig lukt, en niets als het niet lukt. Weiss’ tien op één, op de waarde van één jaar, zet de fee op hooguit zo’n € 30k.\n\nDan de problemen: de folieleverancier en de zomervolumes veranderen hetzelfde verspillingscijfer, dus over de toerekening ontstaat discussie. En met 20% van de besparing op het spel is jouw analyse van die besparing niet meer neutraal.\n\nStel een hybride voor: € 20k vast voor de diagnose en de veranderingen die jij in de hand hebt, plus € 10k als de verspilling per duizend bekers drie maanden onder een afgesproken niveau blijft, gecorrigeerd voor volume en gemeten door de controller. Samen hooguit € 30k.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat je hoort in projecten: “Als je zo zeker bent dat het werkt, waarom neem je dan geen deel van de besparing?”',
      recall: [
        {
          q: 'De klant schat een verandering op € 600.000 per jaar. Met de controller spreek je af daar maar 75% van te tellen, als voorzichtige schatting. Met Weiss’ vuistregel van minstens tien keer terugverdienen op de waarde van één jaar: wat is de hoogste fee die je vraagt, in duizenden euro’s?',
          number: 45,
          tolerance: 0.5,
          unit: 'k€',
          hint: 'Neem eerst het voorzichtige deel van de schatting, en deel dat door wat de klant per euro fee terug moet krijgen.',
          why: '75% × € 600.000 = € 450.000 per jaar; € 450.000 / 10 = € 45.000, dus hooguit € 45k.',
        },
        {
          q: 'Wat is de belangrijkste kritiek op prijzen op waarde bij operationeel werk?',
          options: [
            'Het levert gemiddeld minder op dan een vast dagtarief',
            'Klanten weigeren met adviseurs over waarde te praten',
            'De fee hangt dan af van het budget van de klant in plaats van de waarde',
            'Lastig te bewijzen welk deel van het resultaat van jou is',
          ],
          answer: 'Lastig te bewijzen welk deel van het resultaat van jou is',
          why: 'Andere veranderingen bewegen hetzelfde getal, dus de fee wordt een discussie over toerekening.',
        },
        {
          q: 'Een deel van je fee hangt af van de gemeten besparing bij de klant. Waarom kan dat je onafhankelijkheid onder druk zetten?',
          options: [
            'Je inkomen hangt dan af van een getal dat je zelf helpt meten',
            'De klant mag het resultaat dan niet meer zelf controleren',
            'De klant betaalt dan meer dan het werk eigenlijk waard is',
            'De offerte wordt er te lang van voor inkoop',
          ],
          answer: 'Je inkomen hangt dan af van een getal dat je zelf helpt meten',
          why: 'Als je verdient aan een hoger besparingscijfer, is je analyse van dat cijfer niet meer neutraal.',
        },
        {
          q: 'Wat spreek je in het waardegesprek met de klant af voordat je een fee noemt?',
          options: ['Je dagtarief, het aantal dagen en de reiskosten', 'De doelen, hoe ze gemeten worden, en wat ze waard zijn', 'Wat de klant in het verleden aan adviseurs betaalde', 'Welke waarde de klant zelf aan je opdracht hecht'],
          answer: 'De doelen, hoe ze gemeten worden, en wat ze waard zijn',
          why: 'De fee is verankerd in een afgesproken waarde; zonder dat is het gewoon een hoge prijs.',
        },
        {
          q: 'Wat hoort bij welk begrip?',
          kind: 'match',
          pairs: [
            ['Rendement op investering', 'Wat de klant overhoudt, gedeeld door de fee'],
            ['Waardegesprek', 'Doelen, meting en waarde, besproken vóór de prijs'],
            ['Succesfee', 'Een deel van de fee hangt af van het resultaat'],
            ['Toerekening', 'Laten zien welk deel van het resultaat van jou kwam'],
          ],
          why: 'Het rendement is wat de klant overhoudt gedeeld door de fee, het waardegesprek gaat over doelen en waarde vóór de prijs, een succesfee hangt aan het resultaat, en toerekening laat zien welk deel van jou kwam.',
        },
        {
          q: 'De klant biedt 20% van de besparing over twee jaar, zonder vaste fee. Welke bezwaren zijn terecht? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De folieleverancier verandert hetzelfde cijfer, dus de toerekening wordt een discussie',
            'De besparing is in euro’s uitgedrukt',
            'Met 20% op het spel is je eigen analyse van de besparing niet meer neutraal',
            'Er is bij de klant een controller die de cijfers meet',
            'Een succesfee mag in Nederland niet',
          ],
          answers: [
            'De folieleverancier verandert hetzelfde cijfer, dus de toerekening wordt een discussie',
            'Met 20% op het spel is je eigen analyse van de besparing niet meer neutraal',
          ],
          why: 'De nieuwe folieleverancier en de zomervolumes bewegen hetzelfde cijfer, en een groot aandeel maakt je analyse niet neutraal. Dat het getal in euro’s is en dat de klant een controller heeft, zijn geen bezwaren.',
        },
      ],
      situation: {
        scene: 'Je zit bij een levensmiddelenfabriek. Na een goede intake zegt de sponsor: “Laten we het op no cure, no pay doen. Je krijgt 25% van wat we het eerste jaar besparen.”',
        ask: 'Wat zeg je?',
        model: '“Ik waardeer het vertrouwen. Twee dingen zitten me dwars: andere veranderingen dit jaar bewegen dezelfde cijfers, en als een kwart van de besparing van mij is, is mijn analyse van die besparing niet meer neutraal. Ik stel voor: een vaste fee voor het werk dat ik in de hand heb, plus een bescheiden bonus als de verspilling onder een niveau blijft dat we nu afspreken, gemeten door jullie controller.”',
        rubric: [
          'Verwelkomt het aanbod zonder het aan te nemen',
          'Noemt toerekening en onafhankelijkheid als de problemen',
          'Stelt een hybride voor met een afgesproken nulmeting en een neutrale meter',
        ],
        pushback: {
          lines: [
            '“Dus je gelooft zelf niet echt in je resultaten?”',
            '“Het vorige bureau werkte op succesfee. Dat was heel simpel.”',
          ],
          model: '“Ik geloof er wel in, daarom zet ik een deel van mijn fee op het resultaat. Maar ik wil nu afspreken hoe we het meten, zodat we er over een jaar geen ruzie over krijgen. Hoe hebben jullie het besparingscijfer met het vorige bureau vastgesteld?”',
          rubric: [
            'Blijft rustig als zijn vertrouwen in twijfel wordt getrokken',
            'Zet een deel van de fee op het spel om betrokkenheid te tonen',
            'Vraagt hoe de vorige afspraak gemeten werd',
          ],
        },
      },
      sayIt: 'Leg een collega-adviseur in 60 seconden uit wanneer prijzen op waarde werkt en waarom critici het wantrouwen.',
      terms: [
        {
          term: 'Rendement op investering',
          def: 'De waarde die de klant krijgt gedeeld door wat hij betaalt; Weiss mikt op minstens tien op één.',
        },
        {
          term: 'Waardegesprek',
          def: 'Het gesprek vóór elke prijs over doelen, hoe je succes meet en wat het waard is.',
        },
        {
          term: 'Succesfee',
          def: 'Het deel van een fee dat afhangt van een gemeten resultaat.',
        },
        {
          term: 'Hybride fee',
          def: 'Een mix van een vaste fee voor het werk en een variabel deel voor het resultaat.',
        },
        {
          term: 'Toerekening',
          def: 'Laten zien welk deel van een resultaat van jouw werk kwam en niet van andere veranderingen.',
        },
      ],
    },
    {
      id: 'pm.consult.bid',
      gist: 'Prijs in een vaste prijsofferte de risico’s apart als kans maal extra dagen, verplaats wat je niet kunt prijzen, en ken je ondergrens.',
      title: 'Het risico prijzen in een vaste prijsofferte',
      pre: [
        {
          q: 'Je prijst elke vaste offerte met een vaste opslag van 20% erbovenop. Wat is de zwakte?',
          options: ['Het is voor inkoop meestal te hoog om te accepteren', 'Klanten zien het meteen in de prijstabel staan', 'Het mag bij een vaste prijs niet in de offerte staan', 'Het negeert welke risico’s dit project echt heeft'],
          answer: 'Het negeert welke risico’s dit project echt heeft',
          why: 'Een vaste opslag is te veel bij een helder klusje en te weinig bij een riskant project.',
        },
      ],
      parts: [
        {
          id: 'risk',
          title: 'Het risico apart prijzen',
          teach: [
            'Een vaste prijsofferte (fixed bid), de prijs die je biedt voor een afgesproken scope, heeft drie lagen. De basisschatting is dagen maal tarief, bijvoorbeeld 30 dagen à € 1.200. Daarbovenop komt een risicoreservering (risk allowance) voor wat mis kan gaan. De derde laag zijn voorwaarden die het risico leggen bij wie het het best kan dragen.\n\nDeze les gaat over de reservering en de voorwaarden.',
            'Prijs de risico’s één voor één in plaats van met een vaste opslag. Schat per risico de kans en de extra dagen. De verwachte dagen (expected days) zijn kans maal extra dagen: 40% kans op 10 extra dagen door rommelige data is 4 verwachte dagen.\n\nTel ze op voor de reservering. Bij een helder klusje is dat misschien 5% van de basis, bij een rommelig project 30%.',
          ],
          why: [
            'Een vaste prijs dekt alleen wat je vooraf kunt overzien. Wat misgaat, betaal jij, dus het loont om de lagen apart te zien.',
            'Een vaste opslag is te veel bij een helder klusje en te weinig bij een riskant project. Kans maal extra dagen telt per project op wat het gemiddeld aan verrassingen kost.',
          ],
          simpler: [
            'Wie een reis boekt, telt de vlucht en het hotel. Daarna rekent hij een bedrag voor onverwachts, zoals een gemiste trein. Een offerte is net zo gebouwd: eerst wat je zeker weet, dan een apart bedrag voor wat mis kan gaan.',
            'Een weerbericht zegt: veertig procent kans op regen. Wie veel buiten werkt, neemt dan een regenjas mee, maar geen tent. Zo weeg je elk risico: hoe groot is de kans, en hoeveel kost het als het gebeurt?',
          ],
          ask: ['r0'],
        },
        {
          id: 'shift',
          title: 'Risico verplaatsen of delen',
          teach: [
            'Sommige risico’s kun je beter verplaatsen dan prijzen. Schrijf ze op als aanname: “data beschikbaar in week 1”. Klopt dat niet, dan volgt meerwerk.\n\nOf kies een contractvorm die het risico deelt. Nacalculatie met plafond (not-to-exceed) betekent dat je gewerkte dagen tegen tarief rekent tot een maximum, waarboven je stopt of opnieuw afspreekt. Alternatieven: een vaste prijs per fase, of gedeelde uitloop, waarbij de klant boven een afgesproken bedrag de helft van je tarief betaalt.',
          ],
          why: [
            'Het risico hoort bij degene die er het meest aan kan doen. De klant beheert zijn eigen data, dus is het eerlijker en goedkoper als hij dat risico draagt dan jij met een opslag.',
          ],
          simpler: [
            'Bij een huisverkoop zegt de koper: ik koop als de bank de hypotheek geeft. Dat risico ligt niet bij de verkoper maar bij wie het kan beïnvloeden. Een aanname in een offerte doet hetzelfde: wat de klant moet regelen, wordt zijn zaak.',
          ],
          ask: ['r1', 'r5'],
        },
        {
          id: 'terms',
          title: 'Voorwaarden die je beschermen',
          teach: [
            'Dan de voorwaarden. Een betaalschema (payment schedule), deels vooraf en deels per mijlpaal, beschermt een eenmanszaak tegen maanden onbetaald werk. Zonder afspraak is de wettelijke betaaltermijn tussen bedrijven 30 dagen (artikel 6:119a BW). Sinds 1 juli 2022 moet een groot bedrijf een kleine leverancier, zoals een zzp’er, binnen 30 dagen betalen; een langere afgesproken termijn is nietig.\n\nVoeg ook een annuleringsregeling toe en een plafond op wat de klant bij een fout van je kan claimen.',
          ],
          why: [
            'Een eenmanszaak heeft weinig buffer, dus elke maand onbetaald werk knijpt de kas af. Betalen per mijlpaal houdt het risico klein voor beide kanten.',
          ],
          simpler: [
            'Een aannemer vraagt een voorschot voor de materialen en een tweede bedrag als de ruwbouw klaar is. Niet omdat hij je wantrouwt, maar omdat hij anders maanden zou voorfinancieren. Een betaalschema in een offerte werkt op dezelfde manier.',
          ],
          ask: ['r2'],
        },
        {
          id: 'floor',
          title: 'Je ondergrens en het voorstel',
          teach: [
            'Bepaal vóór het prijsgesprek je ondergrens (walk-away price): de laagste prijs die je accepteert, daaronder zeg je nee. Die volgt uit je alternatieven: wat je anders met die dagen zou verdienen.\n\nJe kunt de risicoreservering open laten zien, om te bespreken wie welk risico draagt. Of je houdt hem in de prijs, omdat een zichtbare regel uitnodigt tot schrappen. Een scherpe vraag: “Welk risico in deze offerte geef ik liever terug aan de klant?”',
          ],
          why: [
            'Onder druk in het gesprek ga je sneller akkoord met een slechte prijs. Een grens die je vooraf kalm bepaalde, houdt je overeind als de ander aandringt.',
          ],
          simpler: [
            'Wie een tweedehands auto gaat kopen, bepaalt vooraf het maximum dat hij betaalt. Staat hij eenmaal bij de verkoper, dan lijkt elk extra bedrag klein. De ondergrens van een adviseur is dat maximum van de andere kant: een grens die thuis is vastgelegd.',
          ],
          ask: ['r3'],
        },
        {
          id: 'case',
          title: 'Een vaste prijs opbouwen',
          example: {
            kind: 'faded',
            text: 'Een netbeheerder vraagt Vantage om een vaste prijs: een diagnose en herontwerp van de werkplanning in drie regio’s. Je basisschatting is 36 dagen à € 1.200, dus € 43.200.\n\nTwee risico’s: 60% kans dat de werkorderdata in twee systemen staat die samengevoegd moeten worden, goed voor 8 extra dagen; en 25% kans dat de OR, de ondernemingsraad die de medewerkers vertegenwoordigt, extra sessies wil, goed voor 4 dagen. Inkoop wil één getal en betaling aan het eind.',
            ask: 'Hoe bouw je de offerte en de voorwaarden op?',
            reveal: 'Verwachte dagen: 0,6 × 8 = 4,8 en 0,25 × 4 = 1, dus zo’n 6 dagen, € 7.200. De offerte komt op rond € 50.400.\n\nVerplaats wat kan: schrijf “één databron per regio, beschikbaar in week 1” op als aanname, zodat samenvoegen meerwerk wordt. Of laat de klant het samenvoegen zelf doen tegen een lagere prijs.\n\nVoorwaarden: betaling per regio, bijvoorbeeld 30/40/30%, niet aan het eind. Bied als optie nacalculatie met een plafond van € 52.000. Bepaal vooraf dat je niet onder zo’n € 46.000 gaat.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat je hoort in projecten: “Je prijs ligt hoger dan de andere offerte. Kun je dat risicostuk eruit halen?”',
      recall: [
        {
          q: 'Basisschatting 30 dagen à € 1.200 per dag. Risico A: 50% kans op 6 extra dagen. Risico B: 20% kans op 10 extra dagen. Wat is je vaste prijs, basis plus risicoreservering, in euro’s?',
          number: 42000,
          tolerance: 1,
          unit: '€',
          hint: 'Tel per risico de kans maal de extra dagen op bij de basisdagen, en vermenigvuldig met het dagtarief.',
          why: '0,5 × 6 = 3 en 0,2 × 10 = 2, dus 5 verwachte dagen; (30 + 5) × € 1.200 = € 42.000.',
        },
        {
          q: 'De klant wil de scope openhouden maar wel een grens aan de kosten. Hoe werkt nacalculatie met plafond dan voor jou?',
          options: ['Je legt de fee vast, hoe de scope ook uitpakt', 'Extra dagen gaan tegen een lager tarief', 'Je rekent de gewerkte dagen, tot een afgesproken maximum', 'De hele fee hangt aan de gemeten besparing van de klant'],
          answer: 'Je rekent de gewerkte dagen, tot een afgesproken maximum',
          why: 'De klant betaalt de echte inzet maar kent het plafond; daarboven stop je of spreek je opnieuw af.',
        },
        {
          q: 'Waarom vraagt een eenmanszaak om betaling per mijlpaal in plaats van aan het eind?',
          options: [
            'De Belastingdienst eist dat een eenmanszaak per mijlpaal factureert',
            'Maanden onbetaald werk knijpen je kas af; jij draagt het risico',
            'Klanten willen liever meer kleine facturen, dat spreidt hun budget',
            'Dan kun je halverwege het project de prijs verhogen',
          ],
          answer: 'Maanden onbetaald werk knijpen je kas af; jij draagt het risico',
          why: 'Betalen per mijlpaal spreidt het risico en houdt je kas gezond.',
        },
        {
          q: 'Je bereidt een vaste prijs voor en je weet dat de klant gaat afdingen. Wat bepaal je als eerste?',
          options: ['Je ondergrens, waaronder je nee zegt', 'Hoeveel korting je geeft als de klant aandringt', 'Wat de concurrent voor hetzelfde werk vraagt', 'Hoe de offerte aan de klant gepresenteerd wordt'],
          answer: 'Je ondergrens, waaronder je nee zegt',
          why: 'Vooraf bepaald, voorkomt hij dat je onder druk instemt met verlies.',
        },
        {
          q: 'Zet de stappen in de volgorde waarin je de vaste prijs opbouwt.',
          kind: 'order',
          items: ['Maak de basisschatting: dagen maal tarief', 'Schat per risico de kans en de extra dagen', 'Tel kans maal dagen op tot de risicoreservering', 'Verplaats wat kan naar aannames', 'Stel het betaalschema vast'],
          why: 'Eerst de basisschatting, dan de risico’s met kans en dagen, dan de risicoreservering, dan wat je verplaatst naar aannames, en tot slot de betaalvoorwaarden.',
        },
        {
          q: 'Welke manieren om risico te delen of te verplaatsen noemt dit onderdeel? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een aanname opschrijven, zoals “data in week 1”', 'Een vaste opslag van 20% op de offerte zetten', 'Nacalculatie met een plafond', 'Een vaste prijs per fase', 'Het risico niet noemen en hopen dat het meevalt', 'Gedeelde uitloop boven een afgesproken bedrag'],
          answers: ['Een aanname opschrijven, zoals “data in week 1”', 'Nacalculatie met een plafond', 'Een vaste prijs per fase', 'Gedeelde uitloop boven een afgesproken bedrag'],
          why: 'Aannames, nacalculatie met plafond, een vaste prijs per fase en gedeelde uitloop leggen het risico bij wie het kan dragen. Een vaste opslag van 20% op alles en het risico verzwijgen doen dat niet.',
        },
      ],
      situation: {
        scene: 'Je zit bij een fabrikant. De inkoopmanager zegt: “Je vaste prijs ligt € 8.000 boven de andere offerte. Ik zie dat je een risicoreservering hebt opgenomen. Haal die eruit en we zijn rond.”',
        ask: 'Wat zeg je?',
        model: '“Die reservering dekt twee echte risico’s: de data moet misschien worden samengevoegd, en de tweede locatie vraagt misschien extra interviews. Ik kan hem eruit halen als we die risico’s verplaatsen: jullie leveren de data in week 1 in één bestand, en de tweede locatie wordt een optie. Of we stappen over op nacalculatie met een plafond. Wat past jullie?”',
        rubric: [
          'Legt concreet uit wat de reservering dekt',
          'Biedt alleen aan hem te schrappen door het risico te verplaatsen',
          'Geeft een keuze uit contractvormen',
        ],
        pushback: {
          lines: [
            '“Het andere bureau had geen reservering nodig. Waarom jij wel?”',
            '“Risico’s zijn jouw zaak, niet de onze. Daarom is het een vaste prijs.”',
          ],
          model: '“Misschien zit het bij hen in de dagen, of komt het later als meerwerk. Ik laat het je liever zien. Wil je dat ik al het risico draag, dan blijft de reservering staan. Kunnen jullie een deel dragen, dan gaat de prijs omlaag. Jij kiest.”',
          rubric: [
            'Kraakt het andere bureau niet af, maar noemt hoe het kan verschillen',
            'Maakt het verband tussen risico en prijs expliciet',
            'Laat de keuze bij de klant',
          ],
        },
      },
      sayIt: 'Leg een inkoopmanager in 60 seconden uit wat een risicoreservering is en hoe hij die omlaag kan krijgen.',
      terms: [
        {
          term: 'Vaste prijsofferte',
          def: 'De prijs die je biedt voor een afgesproken scope, opgebouwd uit een basisschatting, een risicoreservering en voorwaarden.',
        },
        {
          term: 'Risicoreservering',
          def: 'De dagen of euro’s die je toevoegt voor de risico’s van dit project, één voor één geprijsd.',
        },
        {
          term: 'Verwachte dagen',
          def: 'De kans op een risico maal de extra dagen die het zou kosten.',
        },
        {
          term: 'Nacalculatie met plafond',
          def: 'Werken tegen uurtarief met een maximum waarboven je stopt of opnieuw afspreekt.',
        },
        {
          term: 'Betaalschema',
          def: 'Wanneer de klant betaalt: vooraf, per mijlpaal of per maand.',
        },
        {
          term: 'Ondergrens',
          def: 'De laagste prijs die je accepteert; daaronder zeg je nee.',
        },
      ],
    },
    {
      id: 'pm.consult.trust',
      gist: 'Vertrouwen is geloofwaardigheid plus betrouwbaarheid plus intimiteit, gedeeld door zelfgerichtheid; gebruik de formule om te zien welk deel zwak is.',
      title: 'De vertrouwde adviseur',
      pre: [
        {
          q: 'Wat bouwt in de eerste maanden het snelst vertrouwen op bij een nieuwe klant?',
          options: ['In elk overleg je expertise laten zien', 'Kleine beloftes die je elke keer nakomt', 'Vragen van de klant binnen een uur beantwoorden', 'Een sterke referentie van een andere klant'],
          answer: 'Kleine beloftes die je elke keer nakomt',
          why: 'In het begin beoordelen klanten zelden je methode; ze beoordelen of ze op je kunnen bouwen.',
        },
      ],
      teach: [
        'De vertrouwensformule (trust equation) komt uit het boek The Trusted Advisor (2000) van Maister, Green en Galford: vertrouwen = (geloofwaardigheid + betrouwbaarheid + intimiteit) / zelfgerichtheid.\n\nGeloofwaardigheid: weet je waar je het over hebt? Betrouwbaarheid: doe je wat je zegt? Intimiteit: durven ze je te vertellen wat ze echt dwarszit? Zelfgerichtheid: ben je met hen bezig, of met jezelf, je fee en slim overkomen? Omdat zelfgerichtheid de deler is, maakt veel ervan de rest teniet.',
        'Betrouwbaarheid bouw je in kleine dingen, en vroeg. Stuur de notulen dezelfde dag. Kom met de getallen die je beloofde. Zei je donderdag, dan is het donderdag, of je belt woensdag.\n\nKlanten beoordelen dit als eerste, omdat ze je methode nog niet kunnen beoordelen. Tien kleine nagekomen beloftes doen meer dan één briljante analyse. Dezelfde formule, gebruikt als je de vakkennis mist, staat in Projecten leiden buiten je vakgebied (Geloofwaardig zonder vakkennis).',
        'Intimiteit is het moeilijkst en het waardevolst. Je merkt het als de sponsor zegt: “Onder ons, ik weet niet of mijn plantmanager dit kan dragen.”\n\nJe verdient het door dingen voor je te houden, door eerlijk te zijn over je eigen twijfels, en door oprecht interesse te tonen in de persoon: “Wanneer is dit voor jou een goed jaar?” Gebruik wat ze je vertellen nooit tegen iemand.',
        'Zelfgerichtheid zie je in kleine dingen: elk gesprek naar je volgende fase sturen, over Vantage praten, gelijk willen hebben, hun zinnen afmaken. De oplossing is makkelijk gezegd en lastig gedaan: langer luisteren, nog één vraag stellen, en soms minder werk adviseren dan je zou kunnen verkopen.\n\n“Voor dit stuk heb je ons niet nodig; dat kan je planner.” Die zin verdient zich vele keren terug.',
        'De formule is een manier van denken, geen meting: de scores die je invult zijn schattingen. Je gebruikt hem om te diagnosticeren: is het vertrouwen laag, vraag dan welk deel zwak is.\n\nWat junior adviseurs het vaakst verkeerd doen: ze investeren in geloofwaardigheid, meer slides en meer analyse, terwijl de klant wacht op betrouwbaarheid en een luisterend oor.\n\nEen scherpe vraag aan jezelf na een overleg: “Wie praatte het meest, en over wiens probleem?”',
      ],
      example: {
        kind: 'worked',
        text: 'Zes weken in een project bij een netbeheerder. Je analyse is sterk.\n\nMaar de sponsor heeft twee van je tweewekelijkse overleggen afgezegd, en een teamleider vertelt je dat ze je laatste rapport “een hoop slides” noemde. Terugkijkend heb je decks (presentaties) van 25 pagina’s twee dagen te laat gestuurd, en in overleggen vooral gepresenteerd.\n\nWat je nu doet. Geloofwaardigheid is het probleem niet; betrouwbaarheid en intimiteit wel, en in die decks zit zelfgerichtheid.\n\nVerander het ritme: een update van één A4, dezelfde dag, elke keer. Vraag om 30 minuten, niet om te presenteren maar om te luisteren: “Ik heb het gevoel dat onze updates je niet helpen. Wat zou wel nuttig zijn?” Vraag dan wat haar bezighoudt buiten dit project.\n\nHoud de volgende drie beloftes klein en op tijd. Vraag het haar over een maand nog eens.',
      },
      said: 'Wat je hoort in projecten: “Slimme vent, maar ik weet nooit helemaal aan wiens kant hij staat.”',
      recall: [
        {
          q: 'Een adviseur scoort hoog op geloofwaardigheid en betrouwbaarheid, maar laat merken dat zijn eigen belang voorgaat. Wat gebeurt er met het vertrouwen volgens de formule?',
          options: [
            'Het stijgt, want zelfvertrouwen telt op bij zijn geloofwaardigheid',
            'Het daalt, omdat zijn eigen belang de andere drie deelt',
            'Het blijft gelijk, want dit telt vooral in verkoopgesprekken',
            'Het hangt vooral af van zijn expertise in het vak van de klant',
          ],
          answer: 'Het daalt, omdat zijn eigen belang de andere drie deelt',
          why: 'Hoe geloofwaardig je ook bent, een klant die voelt dat je voor jezelf werkt, houdt zich in.',
        },
        {
          q: 'De sponsor vertelt je in vertrouwen dat ze twijfelt aan haar plantmanager. Wat bouwt intimiteit op?',
          options: [
            'Het aan de baas van de sponsor doorgeven, zodat die kan ingrijpen',
            'Het tegen de plantmanager zeggen zodat hij kan verbeteren',
            'Het bij de plantmanager navragen, zodat je weet of ze gelijk heeft',
            'Het voor je houden; het stuurt alleen je eigen aanpak',
          ],
          answer: 'Het voor je houden; het stuurt alleen je eigen aanpak',
          why: 'Een vertrouwen dat je bewaart, maakt het volgende vertrouwen mogelijk.',
        },
        {
          q: 'Wat verraadt het duidelijkst veel zelfgerichtheid?',
          options: ['Vragen naar de doelen van de klant voor dit jaar', 'De notulen dezelfde dag sturen', 'Elk overleg naar je volgende fase sturen', 'Toegeven dat je een getal niet weet'],
          answer: 'Elk overleg naar je volgende fase sturen',
          why: 'Het laat de klant zien dat je belangstelling bij je volgende factuur ligt.',
        },
        {
          q: 'Waarom kan minder betaald werk adviseren een klantrelatie (een klant met wie je over meerdere projecten werkt) laten groeien?',
          options: [
            'Het klantbelang gaat dan zichtbaar vóór je fee',
            'Het geeft de klant het gevoel dat hij korting krijgt op je volgende project',
            'Klanten willen goedkope adviseurs met kleine facturen',
            'Zo ontloop je de lastige delen van het werk',
          ],
          answer: 'Het klantbelang gaat dan zichtbaar vóór je fee',
          why: 'Lage zelfgerichtheid is zichtbaar en zeldzaam, en klanten onthouden het.',
        },
      ],
      situation: {
        scene: 'Je zit bij een fabrikant. Op de gang zegt de operationeel directeur: “Eerlijk gezegd weet ik niet of dit hele programma de reorganisatie overleeft.” Je tweede fase hangt ervan af.',
        ask: 'Wat zeg je?',
        model: '“Fijn dat je het me vertelt. Wat is er nodig om het te laten overleven, en wat heb je daarvoor van mij nodig?” Ik zou eerst luisteren en mijn fase 2 niet gaan verdedigen. Is het eerlijke antwoord dat het programma beter even stil kan liggen, dan help ik hem dat goed te regelen, want dat is wat hij onthoudt.',
        rubric: [
          'Luistert en vraagt door voordat hij zijn eigen werk verdedigt',
          'Gaat zorgvuldig om met wat in vertrouwen is gezegd',
          'Zet het belang van de klant boven de volgende fase',
        ],
        pushback: {
          lines: [
            '“Begrijp me niet verkeerd, ik zeg niet dat het voorbij is. Maar ik kan je niks beloven over fase twee.”',
            '“Waarom maak je je er zo druk om? Je wordt voor fase één toch betaald.”',
          ],
          model: '“Ik heb geen belofte nodig. Ik maak me er druk om omdat het resultaat alleen blijft als iemand het na de reorganisatie oppakt. Wie wordt dan eigenaar van de lijnen? Als je wilt, schrijf ik een overdracht van één pagina die werkt wie het ook wordt, en kijken we naar fase twee zodra dat duidelijk is.”',
          rubric: [
            'Erkent zijn onzekerheid zonder op een belofte aan te dringen',
            'Maakt duidelijk dat het om het resultaat van de klant gaat, niet om het honorarium',
            'Stelt een concrete stap voor die in elke uitkomst helpt',
          ],
        },
      },
      sayIt: 'Leg een junior consultant in 60 seconden uit wat de vertrouwensformule is en welk deel de meeste adviseurs verkeerd doen.',
      terms: [
        {
          term: 'Vertrouwensformule',
          def: 'Geloofwaardigheid plus betrouwbaarheid plus intimiteit, gedeeld door zelfgerichtheid (Maister, Green en Galford, 2000).',
        },
        {
          term: 'Geloofwaardigheid',
          def: 'Of de klant gelooft dat je weet waar je het over hebt.',
        },
        {
          term: 'Betrouwbaarheid',
          def: 'Of je doet wat je zegt, op het moment dat je het zei.',
        },
        {
          term: 'Intimiteit',
          def: 'Hoe veilig de klant zich voelt om je te vertellen wat hem echt dwarszit.',
        },
        {
          term: 'Zelfgerichtheid',
          def: 'Hoeveel je bezig bent met jezelf, je fee en gelijk krijgen in plaats van met de klant.',
        },
      ],
    },
    {
      id: 'pm.consult.roles',
      gist: 'Als expert, extra handen of samenwerker help je anders, en elke rol heeft een prijs; spreek hardop af welke rol je speelt.',
      title: 'Wat voor helper ben je? Rollen volgens Block en Schein',
      pre: [
        {
          q: 'Een klant zegt: “Zeg ons gewoon wat we moeten doen; jij bent de expert.” Welke rol biedt hij je aan?',
          options: ['Extra handen', 'De expertrol', 'De samenwerkingsrol', 'De procesadviseur'],
          answer: 'De expertrol',
          why: 'Hij geeft je het probleem en verwacht het antwoord, zodat de oplossing van jou is en niet van hem.',
        },
      ],
      teach: [
        'Peter Block (Flawless Consulting, eerste druk 1981) onderscheidt drie rollen. In de expertrol (expert role) geeft de klant je het probleem en los jij het op. Als extra handen (pair of hands) doe je wat de klant vraagt; hij houdt de regie en jij levert capaciteit.\n\nIn de samenwerkingsrol (collaborative role) los je het samen op: de klant brengt kennis van het bedrijf, jij de methode, en besluiten neem je samen. Volgens Block laat de samenwerkingsrol het meest achter.',
        'Edgar Schein (Helping, 2009) ziet drie manieren van helpen. De expert levert informatie of een dienst. In de doktersrol (doctor role) stel je een diagnose en schrijf je iets voor. Als procesadviseur (process consultant) help je de klant het probleem zelf te zien en op te lossen.\n\nSchein raadt aan te beginnen als procesadviseur, meer vragen dan vertellen, omdat je aan het begin nog niet weet wat er echt mis is. Afsluiten (Weggaan zonder afhankelijkheid) laat zien waarom dat ook minder afhankelijkheid oplevert.',
        'Elke rol heeft een prijs. De oplossing van de expert is vaak niet van de klant. Extra handen worden ingehuurde capaciteit met weinig invloed. De dokter riskeert een diagnose die de klant niet accepteert.\n\nDe samenwerkingsrol start trager, omdat je mensen betrekt, maar er blijft meer hangen als je weggaat.',
        'Luister welke rol je wordt aangeboden. “Zeg ons gewoon wat we moeten doen” vraagt om de expert. “We zoeken iemand die het rapport invult” vraagt om extra handen.\n\nZeg het hardop en spreek de rol af, in het contracteergesprek uit Intake (Afspraken met de sponsor): “Ik kan dit voor jullie doen, of we doen het samen. Samen kost iets meer tijd van jullie mensen, en dan kunnen zij het draaien als ik weg ben.”',
        'Waar mensen verschillen: Block kiest duidelijk voor samenwerken. Anderen vinden de expertrol prima als de klant de kennis en de tijd mist, zoals in een crisis of bij een eenmalige technische vraag. De meeste opdrachten mengen rollen in de loop van de tijd.\n\nEen veelgemaakte fout van juniors: de rol van extra handen aannemen om aardig gevonden te worden, en dan verbaasd zijn dat niemand je advies volgt.\n\nEen scherpe vraag: “Wie is eigenaar van deze oplossing als ik weg ben?”',
      ],
      example: {
        kind: 'worked',
        text: 'Een plantmanager bij een metaalbewerker vraagt Vantage: “Bouw voor ons gewoon een OEE-dashboard. Daarna nemen wij het over.” OEE (overall equipment effectiveness) is het deel van de geplande tijd dat een machine goede stuks maakt op volle snelheid. Bij je eerste rondgang zie je dat niemand de cijfers bespreekt die ze al hebben.\n\nDit is een vraag om extra handen, voor een probleem dat een dashboard alleen niet oplost. Je benoemt het: “Ik kan het dashboard bouwen. Mijn zorg is dat het eindigt als de huidige rapporten: ongelezen.”\n\nJe stelt de samenwerkingsrol voor: twee sessies waarin je de eerste versie bouwt met de teamleider van lijn 3, die er daarna een wekelijks overleg van 15 minuten mee leidt; de eerste drie ben je erbij. De prijs verandert nauwelijks. De plantmanager stemt in, omdat de teamleider het kan volhouden.',
      },
      said: 'Wat je hoort in projecten: “We hebben geen workshop nodig. Zeg ons gewoon wat we moeten doen.”',
      recall: [
        {
          q: 'Wat is het grootste risico van de rol van extra handen?',
          options: ['Je neemt de beslissingen van de klant over', 'De klant moet te veel tegelijk leren', 'Je wordt extra capaciteit met weinig invloed', 'Het werk wordt te duur voor de klant'],
          answer: 'Je wordt extra capaciteit met weinig invloed',
          why: 'De klant houdt de regie en gebruikt je tijd; je advies weegt weinig.',
        },
        {
          q: 'Waarom raadt Schein aan in een eerste gesprek als procesadviseur te beginnen?',
          options: ['Klanten betalen meer voor procesadvies', 'De doktersrol is niet toegestaan voor juniors', 'Je krijgt dan sneller toegang tot de directie van de klant', 'Je weet nog niet wat er echt mis is'],
          answer: 'Je weet nog niet wat er echt mis is',
          why: 'Eerst vragen voorkomt een snelle diagnose van het verkeerde probleem.',
        },
        {
          q: 'Een klant en jij werken samen aan een veranderproject. Wie brengt in de samenwerkingsrol wat in?',
          options: [
            'De klant brengt het bedrijf, jij de methode',
            'Jij brengt de inhoud, en de klant beslist zonder mee te denken',
            'De klant brengt de inhoud, en jij schrijft op wat hij zegt',
            'Jij en de klant brengen dezelfde kennis in, dus niemand hoeft te leiden',
          ],
          answer: 'De klant brengt het bedrijf, jij de methode',
          why: 'Elke kant brengt in wat hij het best kent, en besluiten worden gedeeld.',
        },
        {
          q: 'Je stelt na een korte analyse een diagnose en adviseert wat de klant moet doen. Welk risico hoort bij de doktersrol?',
          options: ['De klant bemoeit zich te veel met de analyse', 'Je krijgt geen ruimte om je eigen mening te geven', 'Een diagnose die de klant niet accepteert', 'De klant verwacht dat jij ook de uitvoering regelt'],
          answer: 'Een diagnose die de klant niet accepteert',
          why: 'Een diagnose die wordt overhandigd zonder dat de klant eraan meedeed, is makkelijk af te wijzen.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. Een teamleider planning zegt: “We hebben geen workshops nodig. Geef ons gewoon de nieuwe planningsregels, dan voeren wij ze in.”',
        ask: 'Wat zeg je?',
        model: '“Snap ik, je team zit vol. Ik schrijf de regels zelf uit. Daarna wil ik dat twee van je planners ze testen op de klussen van volgende week, en dan passen we ze vrijdag samen in een uur aan. Dan zijn het jullie regels, en werken ze op jullie klussen, niet alleen op papier.”',
        rubric: [
          'Erkent de tijdsdruk',
          'Biedt aan het zware werk te doen maar houdt de klant betrokken',
          'Stelt een kleine, concrete stap samen voor',
        ],
        pushback: {
          lines: [
            '“We hebben je ingehuurd omdat we geen tijd hebben. Nu wil je toch onze mensen?”',
            '“Testen kost een week. Kun je het niet gewoon in één keer goed doen?”',
          ],
          model: '“Terecht punt. Ik vraag twee planners voor één uur, geen project. Regels die niemand testte, komen meestal binnen een maand terug als uitzonderingen. Eén uur nu bespaart je team die weken later.”',
          rubric: ['Neemt het bezwaar serieus', 'Houdt het verzoek klein en concreet', 'Legt het voordeel uit in de woorden van de klant'],
        },
      },
      sayIt: 'Leg een nieuwe klant in 60 seconden het verschil uit tussen het voor hem doen en het met hem doen.',
      terms: [
        {
          term: 'Expertrol',
          def: 'De klant geeft je het probleem en jij lost het op (Block).',
        },
        {
          term: 'Extra handen',
          def: 'Je doet wat de klant vraagt; hij houdt de regie en jij levert capaciteit (Block).',
        },
        {
          term: 'Samenwerkingsrol',
          def: 'Je lost het probleem samen op, klant en adviseur brengen elk in wat ze weten (Block).',
        },
        {
          term: 'Doktersrol',
          def: 'Je stelt de diagnose en schrijft de remedie voor (Schein).',
        },
        {
          term: 'Procesadviseur',
          def: 'Een helper die de klant helpt zijn eigen probleem te zien en op te lossen (Schein).',
        },
      ],
    },
    {
      id: 'pm.consult.resistance',
      gist: 'Weerstand is een voorspelbare reactie op iets lastigs: herken de vorm, benoem hem neutraal, en zwijg dan.',
      title: 'Als de klant zich verzet tegen je advies',
      pre: [
        {
          q: 'De sponsor vraagt voor de derde keer om meer data over een bevinding die de data al ondersteunt. Wat speelt er waarschijnlijk?',
          options: [
            'Weerstand tegen wat de uitkomst voor hem betekent',
            'Hij heeft je eerdere analyse nog niet gelezen',
            'De data is echt te mager om op te besluiten',
            'Hij vindt de manier waarop je de data presenteert onduidelijk',
          ],
          answer: 'Weerstand tegen wat de uitkomst voor hem betekent',
          why: 'Als beantwoorde vragen steeds terugkomen, is het probleem meestal emotioneel, niet feitelijk.',
        },
      ],
      teach: [
        'Block (Flawless Consulting) ziet weerstand (resistance) als een voorspelbare, emotionele reactie wanneer een klant iets lastigs onder ogen moet zien: angst om controle te verliezen of kwetsbaar over te komen. Het is geen logisch bezwaar, dus meer logica maakt het vaak erger.\n\nEen echt bezwaar (genuine objection) verdwijnt als je het beantwoordt. Weerstand komt terug in een andere vorm. Voor iemand die het project blokkeert, zie Als je vastzit (De persoon die blokkeert); voor weerstand op de vloer, Landen (Werken met weerstand).',
        'Block noemt veel vormen. Een stroom details, of de vraag om meer details. Tijd: “nu even niet”. Onuitvoerbaarheid: “dat werkt hier niet”. Stilte. Moraliseren: “mensen moeten gewoon hun werk doen”. Aandringen op oplossingen: “zeg ons gewoon wat we moeten doen”. Aanval.\n\nEen van de lastigste om te zien is meegaandheid (compliance): overal ja op zeggen, en dan verandert er niks.',
        'De drie stappen van Block. Eén: herken in je eigen hoofd welke vorm de weerstand heeft. Twee: benoem hem in neutrale taal (neutral language): beschrijf wat je ziet, zonder verwijt. “We zijn drie keer teruggegaan naar de data. Mijn gevoel is dat de conclusie zelf ongemakkelijk is.”\n\nDrie: zwijg. Laat de klant reageren, hoe lang de stilte ook voelt. De meeste mensen zeggen dan wat hen echt dwarszit.',
        'Wat bovenkomt, gaat vaak over controle: “Als dit klopt, is mijn overleg het probleem.” Contracteer dan opnieuw, zoals in Intake (Afspraken met de sponsor): geef de klant echte keuzes in hoe hij de verandering test of invoert.\n\nNeem het niet persoonlijk. Weerstand richt zich op de situatie, niet op jou, ook als het klinkt als een aanval op je methode.',
        'Waar mensen verschillen: sommigen vinden benoemen te bot in een hiërarchische omgeving en brengen het eerst onder vier ogen in, bij de koffie. Block zou zeggen dat een rustig gesprek onder vier ogen ook benoemen is, zolang je het gedrag gewoon beschrijft.\n\nEen veelgemaakte fout: op de tiende vraag om data de tiende analyse leveren.\n\nEen scherpe vraag aan jezelf: “Wat is deze persoon bang om kwijt te raken?”',
      ],
      example: {
        kind: 'faded',
        text: 'Week 6 bij een levensmiddelenfabriek. Je data laat zien dat de meeste planningswijzigingen uit het eigen wekelijkse productieoverleg van de sponsor komen: besluiten daar gooien de planning drie dagen vooruit om. Je presenteerde het twee weken geleden.\n\nSindsdien vroeg de sponsor twee keer om meer data, en afgelopen vrijdag zei hij: “Interessant, maar hier niet uitvoerbaar. Onze klanten zijn anders.” De teamleiders vragen je er niet meer naar.',
        ask: 'Wat zou jij nu doen?',
        reveal: 'Herken de vorm: meer details, daarna onuitvoerbaarheid. De bevinding raakt zijn eigen overleg, dus controle en gezicht staan op het spel.\n\nVraag een halfuur met hem alleen. Benoem het neutraal: “Dit is de derde keer dat we teruggaan naar de data. Mijn gevoel is dat de conclusie ongemakkelijk is, omdat hij over jouw overleg gaat. Klopt dat?” Zwijg dan.\n\nAls hij antwoordt, geef hem de regie: “Hoe zou jij het willen testen? Bijvoorbeeld de planning vier weken lang twee dagen vooruit bevriezen, en jij bepaalt wat een uitzondering is.”',
      },
      said: 'Wat je hoort in projecten: “Interessante theorie. Maar hier werkt dat niet.”',
      recall: [
        {
          q: 'De sponsor stelt steeds opnieuw dezelfde vraag, hoe vaak je ook antwoordt. Welke drie stappen van Block volg je bij weerstand?',
          options: [
            'Opnieuw uitleggen, extra data toevoegen, doorvragen naar de oorzaak',
            'De vorm herkennen, neutraal benoemen, dan de oorzaak zelf aanwijzen',
            'Hulp vragen, opnieuw contracteren, het project herstarten',
            'De vorm herkennen, neutraal benoemen, dan zwijgen',
          ],
          answer: 'De vorm herkennen, neutraal benoemen, dan zwijgen',
          why: 'Weerstand bestrijd je niet met logica; je maakt hem zichtbaar en laat de klant reageren.',
        },
        {
          q: 'Een manager blijft bezwaren maken, ook nadat je ze één voor één hebt beantwoord. Waaraan merk je het verschil tussen een echt bezwaar en weerstand?',
          options: ['Een echt bezwaar komt meestal van iemand die senior is', 'Een echt bezwaar verdwijnt als je het beantwoordt', 'Weerstand is meestal luid en openlijk vijandig', 'Weerstand komt vooral aan het begin van een project'],
          answer: 'Een echt bezwaar verdwijnt als je het beantwoordt',
          why: 'Weerstand komt terug in een andere vorm, hoe goed je antwoord ook was.',
        },
        {
          q: 'De sponsor vraagt voor de vierde keer om dezelfde data. Welke zin benoemt de weerstand in neutrale taal, zonder verwijt?',
          options: [
            '“Je bent defensief omdat het over je eigen overleg gaat.”',
            '“Met alle respect, de data is glashelder en dat weet je.”',
            '“We gaan steeds terug naar de data. Zit je iets dwars?”',
            '“Als je deze bevinding niet accepteert, mislukt het hele project.”',
          ],
          answer: '“We gaan steeds terug naar de data. Zit je iets dwars?”',
          why: 'Het beschrijft wat er gebeurt zonder verwijt, en nodigt uit tot de echte zorg.',
        },
        {
          q: 'Welke vorm van weerstand lijkt het meest op steun, zodat je hem pas merkt als er na het overleg niets gebeurt?',
          options: ['Aanval: openlijke kritiek op je methode en je data', 'Moraliseren over hoe anderen zich horen te gedragen', 'Een stroom details over hoe het proces echt werkt', 'Meegaandheid: overal ja op, en er verandert niks'],
          answer: 'Meegaandheid: overal ja op, en er verandert niks',
          why: 'Het klinkt als steun, dus je merkt het pas als er niets gebeurt.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. Voor het derde overleg op rij reageert de regiomanager op je voorstel met: “Mooie theorie, maar hier werkt dat niet; elke regio is anders.”',
        ask: 'Wat zeg je?',
        model: '“Dit is de derde keer dat we uitkomen bij ‘elke regio is anders’. Ik denk niet dat de verschillen het echte punt zijn. Wat maakt je ongerust om het te proberen?” Dan zwijg ik en laat hem antwoorden, hoe lang het ook duurt.',
        rubric: ['Herkent het steeds terugkerende bezwaar als weerstand', 'Benoemt het in neutrale woorden, zonder verwijt', 'Zwijgt en laat de klant reageren'],
        pushback: {
          lines: ['“Zeg je nou dat ik moeilijk doe?”', '“Ik doe dit al twintig jaar. Ik ken mijn regio’s.”'],
          model: '“Nee, ik zeg dat we steeds op hetzelfde punt stoppen, en ik wil begrijpen waarom. Jij kent je regio’s veel beter dan ik. Welk deel van het voorstel zou jouw regio het meeste pijn doen?”',
          rubric: ['Verwijt hem niets en gaat niet in discussie', 'Erkent zijn ervaring', 'Maakt van het bezwaar een concrete vraag'],
        },
      },
      sayIt: 'Leg een collega in 60 seconden uit waarom je weerstand niet beantwoordt met meer analyse.',
      terms: [
        {
          term: 'Weerstand',
          def: 'Een emotionele reactie op iets lastigs onder ogen zien, vaak angst om controle te verliezen (Block).',
        },
        {
          term: 'Echt bezwaar',
          def: 'Een werkelijke zorg die verdwijnt zodra je hem beantwoordt.',
        },
        {
          term: 'Neutrale taal',
          def: 'Beschrijven wat je ziet gebeuren, zonder verwijt of interpretatie.',
        },
        {
          term: 'Meegaandheid',
          def: 'Overal mee instemmen zonder ernaar te handelen; een vorm van weerstand die op steun lijkt.',
        },
      ],
    },
    {
      id: 'pm.consult.humble',
      gist: 'Veel klantproblemen zijn een warboel, geen puzzel; bouw een persoonlijke relatie op niveau 2, vraag nederig en zet kleine adaptieve stappen.',
      title: 'Nederig adviseren: een relatie op niveau 2',
      pre: [
        {
          q: 'Wat is in Scheins woorden een relatie op niveau 1?',
          options: ['Een persoonlijke band waarin je privézorgen deelt', 'Een relatie waarin de ene kant de andere uitbuit', 'Een rolgebonden, zakelijke relatie op afstand', 'Een langlopend raamcontract met een klant'],
          answer: 'Een rolgebonden, zakelijke relatie op afstand',
          why: 'Niveau 1 is de klassieke professionele relatie: rollen, een transactie en professionele afstand.',
        },
      ],
      teach: [
        'In Humble Consulting (2016) stelt Schein dat veel problemen van klanten een warboel (mess) zijn, geen puzzel: ze veranderen steeds, hebben veel oorzaken en geen pasklare oplossing. Een diagnose door de expert met een voorschrift erachteraan mislukt dan vaak, omdat de situatie verschuift terwijl jij je rapport schrijft.\n\nWat dan wel helpt, is een ander soort relatie, en kleine stappen die je samen zet.',
        'Schein beschrijft niveaus van relaties. Een niveau 1-relatie (Level 1 relationship) is rolgebonden en zakelijk, met professionele afstand: de klassieke adviseur. Een niveau 2-relatie is persoonlijk: je ziet elkaar als hele mensen, dus is ze open en vol vertrouwen.\n\nHij pleit ervoor niveau 2 vanaf het allereerste contact op te bouwen, omdat klanten je dan eerder vertellen wat er echt speelt. Het sluit aan op intimiteit in de vertrouwensformule uit De vertrouwde adviseur.',
        'Hoe? Personaliseren (personization): laat iets van jezelf zien en toon interesse in de ander als mens, niet alleen in zijn rol. En nederig vragen (humble inquiry): vragen stellen waarop je het antwoord niet weet, uit echte nieuwsgierigheid. Schein vat de houding samen als de wil om te helpen, nieuwsgierigheid en zorg voor de ander.\n\nLuistervaardigheden zoals MORE PIES staan in Intake (Het eerste gesprek); naïeve vragen buiten je vak in Projecten leiden buiten je vakgebied (Nieuwsgierig en bescheiden).',
        'In plaats van een volledig plan stelt Schein de adaptieve stap (adaptive move) voor: een kleine stap die je samen zet, waarna je het effect bekijkt en de volgende kiest. In een warboel zijn gevolgen moeilijk te voorspellen, dus de stap zelf is de diagnose.\n\nHet lijkt op de safe-to-fail-proef uit Als je vastzit (Welk soort probleem is dit? Cynefin).',
        'De grenzen: het bewijs bestaat vooral uit casusverhalen uit Scheins eigen praktijk. Een relatie op niveau 2 kost tijd waar inkoop misschien niet voor betaalt. En nabijheid kan grenzen vervagen: slecht nieuws brengen is lastiger bij iemand die als een vriend voelt.\n\nBlijf dus persoonlijk en onafhankelijk tegelijk. Een scherpe vraag na een eerste gesprek: “Wat leerde ik over deze persoon, en niet alleen over het probleem?”',
      ],
      example: {
        kind: 'faded',
        text: 'De directeur van een kunststofbedrijf met 220 medewerkers belt Vantage: “Onze prestatiecultuur is kapot. Kun je een KPI-systeem voor ons ontwerpen?” Een KPI is een kritieke prestatie-indicator (key performance indicator). Volgende week heb je een eerste gesprek van 45 minuten.\n\nUit zijn toon vermoed je dat de KPI’s niet het echte probleem zijn: er vertrokken dit jaar twee directeuren, en de maandcijfers worden “besproken maar er gebeurt nooit iets mee”.',
        ask: 'Hoe voer je het eerste gesprek op de manier van Schein?',
        reveal: 'Verkoop geen KPI-systeem. Begin persoonlijk en nieuwsgierig: “Waarom bel je juist nu?” en “Wat heb je al geprobeerd?” Vertel kort waarom jij dit werk doet. Luister meer dan je praat.\n\nWaarschijnlijk hoor je een warboel: vertrokken directeuren, cijfers waar niemand eigenaar van is, een directeur die te veel alleen draagt.\n\nStel een adaptieve stap voor in plaats van een plan: “Laat mij je volgende twee maandoverleggen bijwonen als toeschouwer, en daarna praten we een halfuur over wat we allebei zagen.” Kies de volgende stap daarna samen.',
      },
      said: 'Wat je hoort in projecten: “Ik hoef geen praatje. Ik wil een plan.”',
      recall: [
        {
          q: 'Waarom pleit Schein voor een relatie op niveau 2 vanaf het eerste contact?',
          options: [
            'Klanten vertellen je dan eerder wat er echt speelt',
            'De klant betaalt dan voor de relatie in plaats van voor het werk',
            'Dan wordt de klant sneller afhankelijk van jouw oordeel',
            'Dan kun je de diagnose helemaal overslaan',
          ],
          answer: 'Klanten vertellen je dan eerder wat er echt speelt',
          why: 'In een persoonlijke relatie met vertrouwen komt het echte probleem eerder boven.',
        },
        {
          q: 'Een verandering is te rommelig om vooraf helemaal uit te plannen. Wat is in die situatie een adaptieve stap?',
          options: [
            'Een volledig veranderplan, aangepast aan het budget van de klant',
            'Een plotselinge wissel van adviseur halverwege',
            'Je slides aanpassen aan de huisstijl van de klant',
            'Een kleine stap samen, waarvan je samen het effect bekijkt',
          ],
          answer: 'Een kleine stap samen, waarvan je samen het effect bekijkt',
          why: 'In een warboel kun je niet alles plannen, dus elke stap leert je ook wat de volgende moet zijn.',
        },
        {
          q: 'Je klant noemt zijn probleem “ingewikkeld”. Welk kenmerk maakt het een warboel in plaats van een puzzel?',
          options: ['Het heeft één duidelijke oorzaak die experts kunnen vinden', 'Steeds anders, veel oorzaken, geen pasklare oplossing', 'Er zijn meer dan drie afdelingen tegelijk bij betrokken', 'Het kost meer dan het jaarbudget van de klant'],
          answer: 'Steeds anders, veel oorzaken, geen pasklare oplossing',
          why: 'Een puzzel heeft een antwoord; een warboel heeft alleen betere en slechtere volgende stappen.',
        },
        {
          q: 'Je hebt met een klant een persoonlijke relatie op niveau 2 opgebouwd. Welk risico loop je daardoor als adviseur?',
          options: [
            'De klant verwacht daarna dat je gratis blijft werken',
            'Je mag de klant dan geen kritische vragen meer stellen',
            'Nabijheid kan slecht nieuws brengen lastiger maken',
            'Volgens Schein is die vorm bedoeld voor therapeuten, niet voor adviseurs',
          ],
          answer: 'Nabijheid kan slecht nieuws brengen lastiger maken',
          why: 'Persoonlijk zijn mag je je onafhankelijkheid niet kosten.',
        },
      ],
      situation: {
        scene: 'Je zit bij een fabrikant. In je eerste gesprek onderbreekt de operationeel directeur je: “Ik heb geen tijd voor kennismaken. Stuur me je diagnose en een plan.”',
        ask: 'Wat zeg je?',
        model: '“Begrepen, je tijd is krap. Dan één vraag, zodat de diagnose over het goede probleem gaat: waar lig je op dit moment wakker van in deze fabriek?” Ik luister, en stel dan één kleine eerste stap voor die we samen zetten, met daarna een korte terugblik.',
        rubric: [
          'Respecteert zijn tijd zonder de relatie op te geven',
          'Stelt één echte, nieuwsgierige vraag',
          'Stelt een kleine adaptieve stap voor in plaats van een volledig plan',
        ],
        pushback: {
          lines: [
            '“Dat is precies het soort softe vraag waar ik niks aan heb.”',
            '“Andere adviseurs komen op dag één met een plan.”',
          ],
          model: '“Terecht. Een plan op dag één gaat meestal over het probleem dat de adviseur het best kent. Ik begin liever bij het jouwe. Geef me deze week twee uur op de vloer, dan krijg je vrijdag een A4 met wat ik zag en een eerste stap.”',
          rubric: ['Blijft rustig en legt niet te veel uit', 'Legt kort uit waarom een snel plan riskant is', 'Biedt een concrete, korte volgende stap'],
        },
      },
      sayIt: 'Leg een junior adviseur in 60 seconden uit wat Schein bedoelt met een relatie op niveau 2 en waarom die helpt.',
      terms: [
        {
          term: 'Warboel',
          def: 'Een veranderend probleem met veel oorzaken en geen pasklare oplossing (Schein).',
        },
        {
          term: 'Niveau 1-relatie',
          def: 'Een rolgebonden, zakelijke relatie met professionele afstand (Schein).',
        },
        {
          term: 'Niveau 2-relatie',
          def: 'Een persoonlijke, open relatie vol vertrouwen, waarin je elkaar als hele mensen ziet (Schein).',
        },
        {
          term: 'Personaliseren',
          def: 'Iets van jezelf laten zien en interesse tonen in de ander als mens, niet alleen in zijn rol.',
        },
        {
          term: 'Nederig vragen',
          def: 'Vragen stellen waarop je het antwoord niet weet, uit echte nieuwsgierigheid.',
        },
        {
          term: 'Adaptieve stap',
          def: 'Een kleine stap die je samen zet, waarna je het effect bekijkt en de volgende kiest.',
        },
      ],
    },
    {
      id: 'pm.consult.independence',
      gist: 'Je advies is alleen iets waard als het onafhankelijk is: meld banden schriftelijk, zeg slecht nieuws eerst aan de sponsor, en houd klantlessen vertrouwelijk.',
      title: 'Onafhankelijkheid en ethiek',
      pre: [
        {
          q: 'Een softwareleverancier biedt Vantage 10% van de licentiewaarde voor elke klant die je doorverwijst. Wat is het probleem?',
          options: ['Geen, zolang de software echt het best past bij de klant', 'Een probleem zodra de klant van de fee hoort', 'Je advies is niet meer onafhankelijk, ook al voelt het zo', 'Het is voor adviseurs in Nederland wettelijk verboden'],
          answer: 'Je advies is niet meer onafhankelijk, ook al voelt het zo',
          why: 'Geld van een derde buigt advies, en de klant kan niet meer zien of dat gebeurd is.',
        },
      ],
      teach: [
        'Je advies is alleen geld waard als het onafhankelijk is: voor je advies krijg je van niemand anders geld dan van de klant. Een aanbrengfee (referral fee), geld van een leverancier voor elke klant die je naar hem stuurt, breekt dat, want de klant kan niet meer zien of het je advies gebogen heeft.\n\nHeb je een band met een leverancier, een partner of een oud-werkgever, meld dat dan schriftelijk voordat je adviseert. Vooraf melden kost niks; later betrapt worden kost je de klant en je naam.',
        'De klant vertellen wat hij niet wil horen. Bereid het voor: eerst de feiten, dan je conclusie, dan je advies. Zeg het eerst alleen tegen de sponsor, vóór welke groep dan ook.\n\nZo zeg je het: “Ik moet je iets vertellen wat je niet leuk gaat vinden. De data laat zien dat de planningstool niet de reden is van de vele afzeggingen; het materiaalproces wel. Ik vertel het je liever nu dan straks waar de directie bij zit.” Stop dan en laat hem reageren.',
        'Belangenverstrengeling (conflict of interest), waarbij je eigen voordeel je advies kan buigen, komt ook in stillere vormen. Voor twee concurrerende fabrikanten aan hetzelfde onderwerp werken. Ingehuurd worden om een al genomen besluit te “bevestigen”. Adviseren over een vervolgproject dat je zelf zou uitvoeren.\n\nDe test: zou je het prima vinden als de klant je redenering en je factuur naast elkaar legt? Zo niet, meld het of stap terug.',
        'Vertrouwelijkheid: wat je bij de ene klant leert, blijft daar. Deel lessen anoniem, nooit namen, getallen of documenten. Vraag toestemming voordat je een klant als case gebruikt, en laat ze de tekst zien.\n\nBij netbeheerders gelden ook regels voor netdata en beveiliging; vraag op dag één wat je waar mag opslaan. Persoonsgegevens, de AVG en waar je bestanden mag bewaren, komen in de volgende les, Klantdata en vertrouwelijkheid.',
        'Beroepsverenigingen leggen dit vast: de Ooa, de Nederlandse beroepsvereniging van organisatieadviseurs, heeft een gedragscode over onafhankelijkheid en vertrouwelijkheid, en grote klanten zetten hun eigen regels in het contract.\n\nWaar adviseurs verschillen: de een werkt een jaar lang niet voor een concurrent van een klant; de ander doet het wel, met gescheiden teams en duidelijke muren.\n\nEen scherpe vraag aan jezelf: “Zou ik hetzelfde adviseren als het me niks opleverde?”',
      ],
      example: {
        kind: 'worked',
        text: 'Een plantdirecteur heeft Vantage ingehuurd om een nieuw rooster “uit te rollen” dat hij al heeft aangekondigd. Uit jouw analyse blijkt dat het zo’n 6% output kost op de bottlenecklijn, de lijn die de output van de hele fabriek begrenst, omdat de overdrachten tussen de diensten in het drukste uur vallen. Hij betaalt je factuur, en hij heeft je gevraagd volgende week bij de OR (de ondernemingsraad, gekozen door de medewerkers) “draagvlak voor het plan” te presenteren.\n\nWat je nu doet. Presenteer niets waar je zelf niet in gelooft, en overval hem ook niet. Bedenk dat de OR instemmingsrecht heeft op een werktijdenregeling (artikel 27 WOR): voert hij hem zonder instemming in, dan kan de OR schriftelijk een beroep doen op de nietigheid, en dan is het besluit nietig (artikel 27 lid 5). Een gebrekkig plan dat als degelijk wordt verkocht, is dus ook voor hem een risico.\n\nVraag deze week een uur met hem alleen. Laat de data zien: de timing van de overdracht en de 6% verlies. Bied dan een uitweg: schuif de overdracht 45 minuten op, of laat de diensten op de bottleneck overlappen, en het rooster kan alsnog werken.\n\nZeg het gewoon: “Ik kan het plan presenteren met deze aanpassing. Ik kan het niet presenteren zoals het nu is en de OR vertellen dat het klopt.” Accepteert hij dat niet, dan kun je beter deze opdracht kwijtraken dan je naam.\n\nHoe je helder nee zegt en een ruil aanbiedt, staat in Onderhandelen en voet bij stuk houden (Nee zeggen en een ruil aanbieden).',
      },
      said: 'Wat je hoort in projecten: “We willen eigenlijk alleen dat je bevestigt wat we al besloten hebben.”',
      recall: [
        {
          q: 'Wanneer meld je een band met een leverancier die je misschien gaat aanraden?',
          options: ['Schriftelijk, vóór je adviseert', 'Pas als de klant ernaar vraagt', 'Nadat het advies is overgenomen', 'Niet, als het advies toch klopt'],
          answer: 'Schriftelijk, vóór je adviseert',
          why: 'Vooraf gemeld is het een feit dat de klant kan meewegen; later ontdekt is het vertrouwensbreuk.',
        },
        {
          q: 'Je hebt slecht nieuws over de voortgang voor de sponsor van de klant. Waar zeg je het als eerste?',
          options: [
            'In de stuurgroep, zodat iedereen het tegelijk hoort',
            'In het eindrapport, waar de feiten netjes bij elkaar staan',
            'Onder vier ogen, vóór welke groep dan ook',
            'Via de projectmanager van de klant, die het kan doorvertellen',
          ],
          answer: 'Onder vier ogen, vóór welke groep dan ook',
          why: 'Zo heeft de sponsor ruimte om te reageren en te bepalen hoe hij het verder brengt, zonder gezichtsverlies.',
        },
        {
          q: 'Welke test helpt je belangenverstrengeling te herkennen?',
          options: ['Is het legaal volgens de Nederlandse wet en het contract?', 'Doen andere adviesbureaus in de markt hetzelfde?', 'Is de sponsor akkoord, schriftelijk of mondeling?', 'Kan de klant je redenering naast je factuur leggen?'],
          answer: 'Kan de klant je redenering naast je factuur leggen?',
          why: 'Het legt elke plek bloot waar je inkomen en je advies verschillende kanten op wijzen.',
        },
        {
          q: 'Je wilt het project van een oud-klant als case op je website zetten. Wat doe je?',
          options: [
            'Gebruiken, maar zonder de getallen en de namen',
            'Toestemming vragen en eerst de tekst laten zien',
            'Gebruiken als het project een jaar oud is',
            'Het als anoniem voorbeeld in een offerte gebruiken, niet op je website',
          ],
          answer: 'Toestemming vragen en eerst de tekst laten zien',
          why: 'Het verhaal is deels van hen; met toestemming blijven de relatie en de vertrouwelijkheid heel.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. De sponsor vraagt je een zin aan het eindrapport toe te voegen dat de nieuwe aannemer “goed gepresteerd” heeft. Jouw data laat zien dat de aannemer zo’n derde van de afzeggingen veroorzaakte, al zijn het er sinds week 8 minder.',
        ask: 'Wat zeg je?',
        model: '“Ik snap dat je die zin graag wilt, en ik wil het met de aannemer ook niet moeilijk maken. Maar de data laat zien dat zij zo’n derde van de afzeggingen veroorzaakten, dus dat kan ik niet opschrijven. Ik kan het feitelijk beschrijven en erbij zetten wat ze sinds week 8 verbeterd hebben. Zullen we samen naar de formulering kijken?”',
        rubric: ['Weigert iets op te schrijven wat niet waar is', 'Laat de data zien en blijft respectvol', 'Biedt een eerlijke alternatieve formulering'],
        pushback: {
          lines: [
            '“Het is één zin. De aannemer is belangrijk voor ons volgend jaar; ik wil geen gedoe.”',
            '“Je bent wel erg star. Andere bureaus snappen hoe dit soort dingen werkt.”',
          ],
          model: '“Ik snap dat de relatie belangrijk is, en ik wil ook geen gedoe. Ik kan niet opschrijven dat ze goed hebben gepresteerd, want onze data zegt iets anders. Ik kan het feitelijk beschrijven en erbij zetten wat er sinds week 8 goed ging. Dan blijft het rapport overeind, ook voor jou.”',
          rubric: ['Erkent de relatie en zijn zorg', 'Blijft erbij niets op te schrijven wat de data tegenspreekt', 'Biedt een feitelijke alternatieve formulering'],
        },
      },
      sayIt: 'Leg een klant in 60 seconden uit waarom je hem soms dingen vertelt die hij niet wil horen, en waarom hij je daarvoor betaalt.',
      terms: [
        {
          term: 'Onafhankelijkheid',
          def: 'Alleen door de klant betaald worden voor je advies, zonder belang bij een bepaald antwoord.',
        },
        {
          term: 'Aanbrengfee',
          def: 'Geld van een leverancier voor elke klant die je naar hem stuurt; het maakt je advies afhankelijk.',
        },
        {
          term: 'Melden',
          def: 'De klant vooraf en schriftelijk vertellen over elke band die je advies kan beïnvloeden.',
        },
        {
          term: 'Belangenverstrengeling',
          def: 'Een situatie waarin je eigen voordeel het advies kan buigen.',
        },
        {
          term: 'Vertrouwelijkheid',
          def: 'Wat je bij de ene klant leert weghouden bij anderen: geen namen, getallen of documenten.',
        },
      ],
    },
    {
      id: 'pm.consult.data',
      gist: 'Vraag alleen de klantdata die je vraag nodig heeft, sluit een verwerkersovereenkomst voor persoonsgegevens, en check of de OR instemmingsrecht heeft.',
      title: 'Klantdata en vertrouwelijkheid',
      pre: [
        {
          q: 'De stoptijden van een operator, gekoppeld aan zijn naam, zijn…',
          options: ['Machinedata van de operator, dus niet gevoelig voor de AVG', 'Vertrouwelijk zodra hij erom vraagt', 'Eigendom van de operator, die ze zelf mag vrijgeven', 'Persoonsgegevens, die onder de AVG vallen'],
          answer: 'Persoonsgegevens, die onder de AVG vallen',
          why: 'Alles over een herkenbaar persoon is een persoonsgegeven, ook werkdata.',
        },
      ],
      teach: [
        'Je werkt met veel klantdata: productiecijfers, kosten, klantnamen, en vaak persoonsgegevens (personal data): alles over een persoon die je kunt herkennen, zoals de stoptijden van een operator, de output van een planner of iemands verzuim.\n\nPersoonsgegevens vallen onder de AVG, de Algemene verordening gegevensbescherming (GDPR). Die geldt ook voor werkdata, niet alleen voor privézaken.',
        'Verwerk je persoonsgegevens in opdracht van de klant, dan blijft de klant meestal verantwoordelijk en werk jij voor hem. De AVG eist dan een verwerkersovereenkomst (processor agreement, artikel 28): wat je met de data mag, hoe je ze beschermt en wanneer je ze wist.\n\nVeel klanten vragen je ook een geheimhoudingsovereenkomst (NDA) te tekenen voor al hun informatie. Lees ze allebei vóór week 1, niet erna.',
        'Dataminimalisatie (data minimisation): vraag alleen de data die je vraag nodig heeft. Om te zien of omstellingen de stops veroorzaken, heb je stops per dienst nodig, niet per operator met naam.\n\nHeb je toch detail nodig, dan is pseudonimiseren de route: vervang namen door codes zoals “operator A”. Bewaar data waar de afspraak zegt, meestal in de systemen van de klant, niet op je eigen laptop of in een gratis cloudtool, en wis ze aan het eind.',
        'Let ook op de OR. Een systeem dat prestaties van medewerkers kan volgen, of een regeling over het verwerken van personeelsgegevens, kan instemming van de ondernemingsraad vragen (Wet op de ondernemingsraden, artikel 27 lid 1 onder k en l).\n\nVraag dus HR, voordat je een prestatiedashboard per persoon bouwt, of de OR erbij moet. Netbeheerders hebben daarnaast beveiligingsregels voor netdata; vraag dat op dag één.',
        'Deel je later lessen, anonimiseer dan goed: in een kleine sector kan “een kabelfabrikant in Twente” de klant al verraden. En plak geen klantdata in een openbare AI-tool, tenzij de klant ermee heeft ingestemd.\n\nWaar mensen verschillen: sommige klanten willen dat alle data in huis blijft; andere accepteren een beveiligde gedeelde map.\n\nEen scherpe vraag: “Als dit bestand morgen uitlekt, wie wordt er dan geschaad?”',
      ],
      example: {
        kind: 'worked',
        text: 'Een levensmiddelenfabriek vraagt Vantage drie maanden stoplogboeken te analyseren “per operator, zodat we zien wie traag is”. Het bestand bevat namen, diensten en elke stop.\n\nDe namen maken dit persoonsgegevens, en een ranglijst per persoon lijkt op het volgen van prestaties. Je brengt het in voordat je begint: “Ik wil graag een verwerkersovereenkomst tekenen, en ik stel voor dat we eerst naar stops per dienst en per oorzaak kijken. Hebben we later toch individuele data nodig, dan pseudonimiseren we die en checken we met HR of de OR erbij moet.”\n\nDe plantmanager stemt in. Je werkt in de eigen omgeving van de klant. De analyse laat zien dat 70% van de stoptijd rond omstellingen valt, een procesprobleem, geen mensenprobleem. De vraag “wie is traag” verdwijnt, en daarmee ook de behoefte aan namen.',
      },
      said: 'Wat je hoort in projecten: “Hier is het HR-bestand met namen. Kijk maar wat je vindt.”',
      recall: [
        {
          q: 'Je verwerkt personeelsgegevens in opdracht van de klant. Wat eist de AVG tussen jou en de klant?',
          options: ['Een concurrentiebeding in je contract', 'Een verwerkersovereenkomst met de klant', 'Een vergunning van de Autoriteit Persoonsgegevens', 'Schriftelijke toestemming van de medewerkers'],
          answer: 'Een verwerkersovereenkomst met de klant',
          why: 'Artikel 28 AVG eist een overeenkomst over wat de verwerker met de data mag en hoe ze beschermd worden.',
        },
        {
          q: 'Wat betekent dataminimalisatie in de praktijk?',
          options: [
            'Alleen de data vragen die je vraag nodig heeft',
            'Namen vervangen door codes zodat niemand de personen herkent',
            'Alle data wissen op de dag dat het project start',
            'Alleen de data bewaren die de klant positief vindt',
          ],
          answer: 'Alleen de data vragen die je vraag nodig heeft',
          why: 'Minder persoonsgegevens betekent minder risico en minder regels om aan te voldoen.',
        },
        {
          q: 'Een klant wil een dashboard met de prestaties van elke operator op naam. Wat check je als eerste?',
          options: ['Of de data op de minuut ververst wordt', 'Of de operators dashboards leuk vinden', 'Of de OR er instemmingsrecht op heeft', 'Of IT het op een eigen server kan draaien'],
          answer: 'Of de OR er instemmingsrecht op heeft',
          why: 'Een systeem dat prestaties van medewerkers kan volgen, kan instemming van de OR vragen.',
        },
        {
          q: 'Waar bewaar je de data van een klant tijdens het project?',
          options: ['Op je eigen laptop, zodat je ook offline kunt werken', 'In een gratis cloudtool die makkelijk te delen is', 'In een mailmap, gesorteerd per klant', 'Waar afgesproken, bijvoorbeeld in de systemen van de klant'],
          answer: 'Waar afgesproken, bijvoorbeeld in de systemen van de klant',
          why: 'De verwerkersovereenkomst of NDA bepaalt waar data mag staan; privétools zijn een bekend lek.',
        },
      ],
      situation: {
        scene: 'Je zit bij een fabrikant. De plantmanager geeft je een usb-stick: “Dit is het verzuimbestand van HR, met namen. Kijk of het verzuim achter de late orders zit.”',
        ask: 'Wat zeg je?',
        model: '“Dank je, ik wil er graag naar kijken, maar niet met namen. Kan HR me het verzuim per team en per week geven? Dat beantwoordt de vraag. En laten we een verwerkersovereenkomst regelen voordat ik personeelsgegevens aanneem. Ik werk in jullie omgeving, niet op een stick.”',
        rubric: ['Weigert data met namen zonder de vraag te weigeren', 'Stelt geaggregeerde of gepseudonimiseerde data via HR voor', 'Regelt een verwerkersovereenkomst en veilige opslag'],
        pushback: {
          lines: [
            '“Het is onze data. Ik bepaal wie het ziet.”',
            '“Dat duurt weken met HR. Ik heb het antwoord donderdag nodig.”',
          ],
          model: '“Het is jullie data, en de regels erover zijn ook van jullie. Teamtotalen per week zijn voor HR een query van tien minuten; ik schrijf vandaag het precieze verzoek voor je uit. Wordt donderdag krap, dan zeg ik je woensdag wat ik kan zeggen met wat ik heb.”',
          rubric: ['Erkent zijn eigenaarschap en houdt vast aan de regels', 'Maakt de veilige route snel en concreet', 'Belooft een eerlijke update vóór zijn deadline'],
        },
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit waarom je personeelsdata liever per team dan per naam wilt.',
      terms: [
        {
          term: 'Persoonsgegevens',
          def: 'Alle informatie over een persoon die je kunt herkennen, ook werkdata zoals stoptijden.',
        },
        {
          term: 'AVG',
          def: 'De Europese verordening over het verwerken van persoonsgegevens.',
        },
        {
          term: 'Verwerkersovereenkomst',
          def: 'De overeenkomst die de AVG eist als je persoonsgegevens in opdracht van de klant verwerkt.',
        },
        {
          term: 'Geheimhoudingsovereenkomst',
          def: 'Een contract waarin je belooft de informatie van de klant geheim te houden.',
        },
        {
          term: 'Dataminimalisatie',
          def: 'Alleen de data vragen en bewaren die je vraag nodig heeft.',
        },
        {
          term: 'Pseudonimiseren',
          def: 'Namen vervangen door codes, zodat mensen niet direct herkenbaar zijn.',
        },
      ],
    },
    {
      id: 'pm.consult.dilemmas',
      gist: 'Bij een ethisch dilemma botsen twee legitieme waarden: benoem het in één zin, zoek minstens drie opties en praat met een vakgenoot.',
      title: 'Ethische dilemma’s midden in een opdracht',
      pre: [
        {
          q: 'Wat maakt een ethisch dilemma anders dan iets wat gewoon fout is?',
          options: ['Een dilemma gaat meestal over geld', 'Twee legitieme waarden botsen, dus geen optie is schoon', 'Een dilemma raakt vooral mensen buiten het bedrijf', 'Gewoon fout is wat de wet verbiedt'],
          answer: 'Twee legitieme waarden botsen, dus geen optie is schoon',
          why: 'Bij iets wat gewoon fout is, weet je wat je moet doen; bij een dilemma kost elke optie iets.',
        },
      ],
      teach: [
        'Een ethisch dilemma is een keuze waarin twee legitieme waarden botsen: loyaliteit aan de sponsor tegenover eerlijkheid naar het team, snel helpen tegenover onafhankelijk blijven. Regels beslissen dat zelden, dus je hebt een manier nodig om het te doordenken.\n\nIets wat gewoon fout is, zoals data vervalsen, is geen dilemma. Dat doe je simpelweg niet, zoals in Onafhankelijkheid en ethiek.',
        'Vier stappen. Benoem het dilemma in één zin. Zet op een rij wie erdoor geraakt wordt: de sponsor, de medewerkers, een andere klant, jij. Zoek minstens drie opties, niet alleen ja of nee.\n\nToets dan elke optie. Kan ik het uitleggen aan wie het hardst geraakt wordt? De krantentest (newspaper test): zou ik het rustig in de krant van morgen kunnen lezen? En de factuurtest uit Onafhankelijkheid en ethiek. Beslis, en schrijf op waarom.',
        'Veelvoorkomende gevallen. De sponsor vraagt welke teamleider weg moet: je bent niet ingehuurd om mensen te beoordelen, dus zeg dat en beschrijf wat de rollen vragen. Een leverancier die je misschien aanraadt, biedt relatiegeschenken (hospitality) aan, zoals kaartjes voor een wedstrijd of een diner: sla ze af zolang het advies loopt.\n\nJe ziet een veiligheidsregel overtreden worden: dat is geen dilemma. Je grijpt in en meldt het.',
        'Stillere gevallen: een succesfee die een hoog besparingscijfer beloont dat je zelf helpt berekenen, uit Prijzen op waarde, en de kritiek erop; een concurrent van je klant die hetzelfde project wil; gevraagd worden een besluit opener te presenteren dan het is.\n\nMeld het in elk geval vroeg en geef de klant een echte keuze.',
        'Praat met een vakgenoot voordat je beslist. Intervisie (peer consultation), een gestructureerd gesprek met collega-adviseurs over een casus, legt blinde vlekken bloot en de verhalen die we onszelf vertellen. Beroepsverenigingen zoals de Ooa, de Nederlandse beroepsvereniging van organisatieadviseurs, stimuleren het.\n\nWaar mensen verschillen: de een wil gedetailleerde regels voor elk geval; de ander zegt dat oordeelsvermogen niet op papier past.\n\nEen scherpe vraag: “Welke optie zou ik kiezen als iedereen kon meekijken?”',
      ],
      example: {
        kind: 'faded',
        text: 'Week 9 bij een kunststoffabriek. De plantdirecteur vraagt je bij de koffie: “Onder ons, welke van mijn drie teamleiders moet ik houden na de reorganisatie? Jij hebt ze zien werken.”\n\nDe teamleiders zijn twee maanden open tegen je geweest, ook over hun twijfels. Je opdracht gaat over omsteltijden, niet over mensen. De directeur betaalt je factuur en zou je opdracht kunnen verlengen.',
        ask: 'Wat zou jij doen?',
        reveal: 'Benoem het dilemma: loyaliteit aan de directeur die je inhuurde tegenover het vertrouwen van de teamleiders die zich voor je openstelden.\n\nOpties: botweg weigeren; hem in vertrouwen je ranglijst geven; beschrijven wat de nieuwe rollen vragen en wat je zag in het gezamenlijke werk, en de teamleiders vertellen wat je deelt; een goede beoordeling via HR aanraden.\n\nToets: kun je een geheime ranglijst uitleggen aan de teamleiders? Nee. Kies de derde en vierde optie samen: “Ik ben niet ingehuurd om mensen te beoordelen, en ze spraken me in vertrouwen. Ik kan beschrijven wat de rollen vragen en wat op de vloer werkte, en voorstellen hoe HR het eerlijk kan beoordelen.”',
      },
      said: 'Wat je hoort in projecten: “Onder ons, wie zou jij houden?”',
      recall: [
        {
          q: 'Midden in een opdracht moet je kiezen tussen twee dingen die allebei belangrijk zijn. Wat is de eerste stap?',
          options: ['De sponsor vragen welke optie hij wil', 'De optie kiezen die de klant behoudt', 'In één zin zeggen welke waarden botsen', 'Opzoeken of de opties legaal zijn'],
          answer: 'In één zin zeggen welke waarden botsen',
          why: 'Zolang je niet kunt zeggen welke waarden botsen, kun je de opties niet wegen.',
        },
        {
          q: 'Een leverancier die je misschien aanraadt, biedt je kaartjes voor een uitverkochte wedstrijd. Wat is de beste reactie?',
          options: [
            'Afslaan, en zeggen waarom gezien je advies',
            'Aannemen, want weigeren beledigt de leverancier',
            'Aannemen, maar de kaartjes later zelf betalen',
            'Aannemen en de leverancier laten weten dat het je advies niet beïnvloedt',
          ],
          answer: 'Afslaan, en zeggen waarom gezien je advies',
          why: 'Zolang je advies loopt, buigt een cadeau van een belanghebbende het, of lijkt het dat te doen.',
        },
        {
          q: 'Waarom praat je met een vakgenoot voordat je over een dilemma beslist?',
          options: [
            'Een vakgenoot kan het besluit van je overnemen',
            'Dan kan de klant je besluit later niet meer aanvechten',
            'Dan draagt de vakgenoot de verantwoordelijkheid voor je besluit mee',
            'Hardop uitleggen toont je blinde vlekken',
          ],
          answer: 'Hardop uitleggen toont je blinde vlekken',
          why: 'Een casus aan een vakgenoot uitleggen laat zien waar je jezelf iets wijsmaakt.',
        },
        {
          q: 'Tijdens een lijnstudie zie je operators een machinebeveiliging omzeilen. Is dit een dilemma?',
          options: [
            'Ja; weeg het belang van de sponsor af tegen dat van de operators',
            'Nee; veiligheid gaat voor, dus je grijpt in en meldt het',
            'Ja; leg de keuze voor aan de operators zelf',
            'Nee; het is een zaak van de klant, dus je laat het aan hem over',
          ],
          answer: 'Nee; veiligheid gaat voor, dus je grijpt in en meldt het',
          why: 'Veiligheid ruil je niet af; je handelt meteen.',
        },
      ],
      situation: {
        scene: 'Je zit bij een verpakkingsfabrikant. De sponsor zegt: “Ik hoor dat je ook voor onze grootste concurrent werkt. Aan wiens kant sta je?” Je hebt daar inderdaad een klein project, over een ander onderwerp.',
        ask: 'Wat zeg je?',
        model: '“Goed dat je het me direct vraagt. Ja, ik heb daar een klein project, over onderhoud, niet over omstellen. Niets uit jullie fabriek gaat daarheen, en niets van hen komt hier: geen namen, geen getallen, geen documenten. Ik had het je zelf moeten vertellen; ik zet het vandaag op papier. Zit het je dan nog dwars, dan bespreken we wat het goed zou maken.”',
        rubric: [
          'Antwoordt eerlijk en direct',
          'Legt uit hoe de vertrouwelijkheid aan beide kanten bewaakt wordt',
          'Erkent dat hij het te laat meldde en biedt aan het op papier te zetten',
        ],
        pushback: {
          lines: [
            '“Hoe weet ik dat je niet gebruikt wat je hier geleerd hebt?”',
            '“Ik wil dat je met die andere klant stopt.”',
          ],
          model: '“Je kunt niet in mijn hoofd kijken, dus ik snap de twijfel. Wat ik kan doen: de onderwerpen strikt gescheiden houden en afspreken dat ik een jaar lang niet aan omstellen voor hen werk. Midden in een project stoppen breekt mijn woord aan hen; ik houd liever mijn woord aan allebei.”',
          rubric: ['Erkent zijn twijfel als redelijk', 'Biedt een concrete waarborg', 'Wijst de eis af en legt uit waarom'],
        },
      },
      sayIt: 'Leg een junior collega in 60 seconden uit hoe je een ethisch dilemma in een project doordenkt.',
      terms: [
        {
          term: 'Ethisch dilemma',
          def: 'Een keuze waarin twee legitieme waarden botsen, zodat geen optie schoon is.',
        },
        {
          term: 'Krantentest',
          def: 'Je afvragen of je je keuze rustig in de krant van morgen zou kunnen lezen.',
        },
        {
          term: 'Relatiegeschenken',
          def: 'Cadeaus, diners of kaartjes van een partij met belang bij je advies.',
        },
        {
          term: 'Intervisie',
          def: 'Een gestructureerd gesprek met collega-adviseurs over een casus, om je denken te toetsen.',
        },
      ],
    },
    {
      id: 'pm.consult.walkaway',
      gist: 'Terugtreden is de laatste stap: breng het eerst onder vier ogen in, leg het vast, en draag het gedane werk over.',
      title: 'Terugtreden, en de beroepscodes',
      pre: [
        {
          q: 'Wanneer is terugtreden uit een opdracht de juiste stap?',
          options: ['Als je moet instaan voor iets wat niet klopt', 'Als de sponsor het oneens is met een van je bevindingen', 'Als er een interessantere opdracht voorbijkomt', 'Als het project een week achterloopt op schema'],
          answer: 'Als je moet instaan voor iets wat niet klopt',
          why: 'Onenigheid is normaal; gevraagd worden je naam onder iets onwaars te zetten is de grens.',
        },
      ],
      teach: [
        'Soms is de juiste ethische keuze de opdracht te beëindigen: terugtreden (withdrawal). Typische redenen: de klant blijft eisen dat je data verkeerd voorstelt, je rapport wordt gebruikt om een besluit te rechtvaardigen dat je bewijs tegenspreekt, of je kunt geen waarde meer toevoegen.\n\nEen project stoppen om zakelijke redenen staat in Afsluiten (Voortijdig stoppen). Deze les gaat over jou die eruit stapt.',
        'Terugtreden is de laatste stap, niet de eerste. Breng het eerst onder vier ogen in bij de sponsor. Zet je zorg feitelijk op papier. Bied een alternatief waar je wel achter staat. Geef een redelijk moment om te beslissen.\n\nPraat met een vakgenoot vóór de laatste stap. De meeste conflicten eindigen eerder, omdat een helder, rustig “Dit kan ik niet tekenen; dat wel” vaak genoeg is.',
        'Treed je toch terug, kijk dan naar de opzegclausule (termination clause) in je contract: de opzegtermijn en wat je krijgt voor verricht werk. Draag over wat je hebt, zodat de klant niets kwijtraakt. Schrijf een korte, feitelijke brief, zonder beschuldigingen.\n\nDe vertrouwelijkheid loopt door nadat je weg bent. Geen publieke ruzie, geen verhalen op de volgende netwerkbijeenkomst.',
        'Beroepscodes helpen je de lijn te houden. In Nederland heeft de Ooa, de beroepsvereniging van organisatieadviseurs, een gedragscode (code of conduct) en een tuchtregeling. Ook biedt ze de internationale titel Certified Management Consultant (CMC) aan, in Nederland gecertificeerd door de instelling CIIO.\n\nLidmaatschap is vrijwillig: anders dan advocaat of registeraccountant is organisatieadviseur geen beschermde titel. Kijk voor de actuele code op ooa.nl.',
        'Bescherm ook jezelf. Een beroepsaansprakelijkheidsverzekering (professional liability insurance) dekt claims voor fouten in je advies. Een aansprakelijkheidsbeperking (liability cap) in je algemene voorwaarden begrenst wat een klant kan claimen, vaak tot het honorarium van de opdracht.\n\nWaar mensen verschillen: de een stapt vroeg op om zijn naam te beschermen; de ander blijft langer om de schade voor de klant te beperken.\n\nEen scherpe vraag: “Wat zou ik moeten tekenen dat ik niet kan verdedigen?”',
      ],
      example: {
        kind: 'faded',
        text: 'Week 10 bij een netbeheerder. Je diagnose laat zien dat de aannemer in het veld zo’n derde van de afgezegde klussen veroorzaakt. De sponsor wil je rapport gebruiken om juist die aannemer de hele veldplanning te geven. Hij vraagt je dat hoofdstuk te schrappen: “Anders zoek ik een adviseur die wat flexibeler is.”\n\nJe contract heeft een opzegtermijn van 30 dagen en betaling voor gewerkte dagen. Twaalf van de 20 dagen zijn gedaan.',
        ask: 'Wat zou jij doen?',
        reveal: 'Eerst de stappen: vraag een uur met hem alleen, laat de data zien, bied een feitelijke formulering die ook de recente verbetering van de aannemer noemt. Zet je standpunt op papier.\n\nBlijft hij erbij: praat met een vakgenoot, en treed dan terug. Een korte brief: “Ik kan het rapport niet leveren zonder dit hoofdstuk.” Zeg op volgens het contract, draag de data en de gedane analyse over, factureer de twaalf gewerkte dagen.\n\nHoud daarna alles vertrouwelijk. De laatste acht dagen werk kwijtraken kost minder dan een rapport met jouw naam erop dat je niet kunt verdedigen.',
      },
      said: 'Wat je hoort in projecten: “Als jij het niet aanpast, zoek ik iemand die het wel doet.”',
      recall: [
        {
          q: 'Je overweegt een opdracht te beëindigen omdat de klant je advies blijft negeren. Wat komt er meestal eerst, voordat je terugtreedt?',
          options: ['Een publieke verklaring met je redenen voor het vertrek', 'Een formele klacht bij de Ooa over de klant', 'Meteen stoppen met het werk, zonder waarschuwing vooraf', 'Het eerst onder vier ogen inbrengen, dan op papier'],
          answer: 'Het eerst onder vier ogen inbrengen, dan op papier',
          why: 'De meeste conflicten eindigen zodra het probleem helder benoemd is en er een alternatief ligt.',
        },
        {
          q: 'Een klant beweert dat je je in Nederland niet zomaar organisatieadviseur mag noemen. Is dat een beschermde titel?',
          options: [
            'Ja, net als advocaat, via een eigen wet',
            'Ja, maar het geldt voor adviseurs die de CMC-titel dragen',
            'Nee; codes zoals die van de Ooa zijn vrijwillig',
            'Nee, maar je moet een verzekering voor adviseurs kunnen laten zien',
          ],
          answer: 'Nee; codes zoals die van de Ooa zijn vrijwillig',
          why: 'Iedereen mag zich adviseur noemen; codes en de CMC-titel zijn een eigen keuze.',
        },
        {
          q: 'Je besluit een opdracht halverwege te beëindigen. Wat beschermt de klant op dat moment het meest?',
          options: [
            'Je analyse bewaren tot de klant een nieuwe adviseur heeft gevonden',
            'Het gedane werk overdragen, zodat niets verloren gaat',
            'Een brief waarin je uitlegt wat de klant fout deed',
            'Het rapport onder je eigen naam afmaken',
          ],
          answer: 'Het gedane werk overdragen, zodat niets verloren gaat',
          why: 'Je verlaat de opdracht, niet het belang van de klant.',
        },
        {
          q: 'Een klant claimt na afloop €200.000 schade door een fout in je analyse. Wat doet een aansprakelijkheidsbeperking in je algemene voorwaarden?',
          options: ['Het begrenst wat de klant van je kan claimen', 'Het begrenst het aantal dagen dat je mag factureren', 'Het legt vast hoeveel de klant je maximaal betaalt', 'Het geldt ook voor schade door grove nalatigheid van jou'],
          answer: 'Het begrenst wat de klant van je kan claimen',
          why: 'Het legt een plafond op schadeclaims, vaak het honorarium van de opdracht.',
        },
      ],
      situation: {
        scene: 'Je zit bij een fabrikant. De sponsor zegt: “Of het hoofdstuk over de aannemer gaat eruit, of ik zoek een adviseur die flexibeler is.”',
        ask: 'Wat zeg je?',
        model: '“Ik snap de druk waar je onder staat. Ik kan geen rapport leveren dat weglaat wat de data laat zien. Ik kan het feitelijk formuleren en erbij zetten wat er sinds week 8 verbeterd is. Is dat niet genoeg, dan draag ik alles over wat ik tot nu toe gedaan heb en beëindigen we het netjes volgens het contract. Zullen we eerst samen naar de formulering kijken?”',
        rubric: ['Blijft rustig en erkent zijn druk', 'Zegt helder wat hij niet doet en wat wel', 'Noemt een ordelijke uitweg zonder te dreigen'],
        pushback: {
          lines: [
            '“Zou je echt de rest van deze opdracht opgeven voor één hoofdstuk?”',
            '“Niemand leest dat hoofdstuk toch. Je maakt van een mug een olifant.”',
          ],
          model: '“Liever niet, en ik denk ook niet dat het hoeft. Maar als het rapport gebruikt wordt voor een besluit over die aannemer, wordt het hoofdstuk wel gelezen, misschien door de mensen over wie het gaat. Ik schrijf vanavond een feitelijke versie, en jij beslist morgen.”',
          rubric: ['Bevestigt zijn standpunt zonder drama', 'Laat zien waarom het hoofdstuk ook voor de klant telt', 'Biedt een concrete volgende stap met een tijdstip'],
        },
      },
      sayIt: 'Leg een vriend in 60 seconden uit wanneer een adviseur betaald werk moet laten schieten, en hoe je dat netjes doet.',
      terms: [
        {
          term: 'Terugtreden',
          def: 'Je deel in een opdracht beëindigen omdat je niet kunt instaan voor wat er gevraagd wordt.',
        },
        {
          term: 'Opzegclausule',
          def: 'Het deel van een contract dat de opzegtermijn en de betaling bij voortijdig einde regelt.',
        },
        {
          term: 'Gedragscode',
          def: 'De schriftelijke regels van een beroepsvereniging over onafhankelijkheid, vertrouwelijkheid en integriteit.',
        },
        {
          term: 'Certified Management Consultant',
          def: 'Een internationale titel, CMC, die je in Nederland via de Ooa haalt en die CIIO certificeert.',
        },
        {
          term: 'Beroepsaansprakelijkheidsverzekering',
          def: 'Een verzekering die claims voor fouten in je advies dekt.',
        },
        {
          term: 'Aansprakelijkheidsbeperking',
          def: 'Een grens in je algemene voorwaarden op wat een klant kan claimen, vaak het honorarium.',
        },
      ],
    },
    {
      id: 'pm.consult.account',
      gist: 'Een klant laat groeien is het werk zichtbaar goed doen: volg op na 3 en 6 maanden, verbreed je contacten en benoem aangrenzende problemen.',
      title: 'Een klant laten groeien',
      pre: [
        {
          q: 'Waar komt het meeste nieuwe werk van een gevestigde zelfstandige adviseur vandaan?',
          options: ['Bestaande klanten en wie zij naar je doorverwijzen', 'Koude acquisitie bij bedrijven waar je niet eerder werkte', 'Je eigen website, waar nieuwe klanten je zelf vinden', 'LinkedIn-posts en andere berichten op sociale media'],
          answer: 'Bestaande klanten en wie zij naar je doorverwijzen',
          why: 'Mensen huren in wie ze hebben zien werken, of wie iemand die ze vertrouwen heeft zien werken.',
        },
      ],
      teach: [
        'Een klantrelatie is een klantorganisatie waar je langere tijd mee werkt, over meerdere projecten en mensen. Die laten groeien is geen verkopen: het is het werk zo goed en zo zichtbaar doen dat het volgende probleem vanzelf naar je toe komt.\n\nEen tweede project bij een klant die je kent, kost een paar uur praten; een nieuwe klant kan maanden aan gesprekken en offertes kosten. Daarom halen de meeste gevestigde adviseurs het grootste deel van hun werk bij mensen die hen al kennen.',
        'Zorg voor opvolging (follow-up) als het project klaar is: een belletje na 3 maanden en een bezoek na 6. “Hoe houdt het afzegpercentage zich? Zakt er iets terug?” Geen factuur, geen pitch.\n\nHet beschermt het resultaat, en het is vaak het moment waarop klanten het volgende probleem noemen: “Nu de planning loopt, is ons magazijn een puinhoop.” Jij hoorde het als eerste. De opvolging zelf staat in Afsluiten (Opvolging en het volgende project).',
        'Dat is een aangrenzend probleem: dicht bij wat je oploste, en gezien tijdens het werk, zoals de onderhoudsachterstand (maintenance backlog: wachtende reparaties) achter de lijnstops, of de slechte data achter de planningsproblemen. Aangrenzende problemen zijn de eerlijke route naar meer werk.\n\nNoteer ze, en breng ze één keer in, meestal bij de afsluiting, het laatste overleg waarin je de resultaten overdraagt: “Twee dingen die ik buiten onze scope zag en die je moet weten.” Laat de klant dan beslissen of hij hulp wil, en van wie.',
        'Verbreed de relaties. Ken je alleen de sponsor, dan stopt de klantrelatie als zij van baan wisselt.\n\nBouw echt contact op met twee of drie anderen: de controller die de cijfers bewaakt, de lijnmanager die de opbrengst moet waarmaken, de IT-lead. Niet met lunches, maar door in het project nuttig voor ze te zijn.\n\nEn als iemand met wie je werkte naar een ander bedrijf gaat, feliciteer hem; daar komt je volgende klant vaak vandaan.',
        'De andere bron is een doorverwijzing (referral): een klant die een collega elders zegt “bel haar maar”. Die komen van resultaten die mensen in één zin kunnen navertellen, dus geef ze die zin: “afzeggingen van 14% naar 9%”.\n\nWat misgaat: verdwijnen na de laatste factuur, of in elk overleg iets verkopen. Over gratis opvolging verschillen de meningen; een uur is goodwill, een week is onbetaald werk.\n\nEen scherpe vraag bij de afsluiting: “Wie moet dit resultaat nog meer horen?”',
      ],
      example: {
        kind: 'worked',
        text: 'Vantage sloot in juni een succesvol project af bij een levensmiddelenproducent: omsteltijden (de tijd om een lijn om te bouwen naar het volgende product) 40% korter. Sindsdien niks. Het is nu oktober.\n\nJe sponsor, de operationeel manager, is net gepromoveerd tot plantdirecteur. Tijdens het project zag je dat hun onderhoud vooral reactief is, pas repareren als iets kapot is: zo’n 60% van de onderhoudsuren gaat naar storingen.\n\nWat je nu doet. Feliciteer haar persoonlijk met de promotie en vraag haar voor een kop koffie, niet voor een afspraak. Begin bij het oude resultaat: “Hoe houden de omstellingen zich?” Zijn ze teruggezakt, bied dan een uurtje hulp aan, gratis.\n\nDan, als het moment goed is: “Toen we aan de lijnen werkten, zag ik dat zo’n 60% van de onderhoudsuren naar storingen gaat. Staat dat nu op je lijstje?” Neem geen offerte mee.\n\nHeeft ze interesse, stel dan een korte diagnose voor, net als de vorige keer. En leer de nieuwe operationeel manager kennen die haar oude baan heeft overgenomen.',
      },
      said: 'Wat je hoort in projecten: “Grappig dat je belt. We hadden het net over ons magazijn.”',
      recall: [
        {
          q: 'Wat is het beste moment om problemen in te brengen die je buiten je scope zag?',
          options: ['Midden in het project, om het te laten groeien', 'Liever niet; het inbrengen lijkt al snel op verkopen', 'Bij de afsluiting, één keer; de klant beslist', 'In een apart verkoopgesprek, een paar weken na afloop'],
          answer: 'Bij de afsluiting, één keer; de klant beslist',
          why: 'Eén keer op het goede moment is het advies; steeds opnieuw pushen is verkopen.',
        },
        {
          q: 'Waarom neem je 3 en 6 maanden na een project contact op?',
          options: [
            'Om een factuur te sturen voor de extra ondersteuning sindsdien',
            'Om het resultaat te borgen; dan komt vaak de volgende vraag',
            'Omdat de meeste adviescontracten het op dat moment voorschrijven',
            'Om de klant te herinneren aan de extra projecten die je kunt doen',
          ],
          answer: 'Om het resultaat te borgen; dan komt vaak de volgende vraag',
          why: 'Het contact dient eerst de klant; de volgende vraag volgt daar vaak uit.',
        },
        {
          q: 'Je enige contact bij een klant is de sponsor. Wat is het risico?',
          options: ['Geen risico; de sponsor is toch degene die beslist', 'Het project wordt duurder omdat zij het druk heeft', 'De klant raakt uitgekeken op hetzelfde gezicht', 'De klantrelatie stopt als zij vertrekt of wisselt'],
          answer: 'De klantrelatie stopt als zij vertrekt of wisselt',
          why: 'Een relatie die aan één persoon hangt, is maar zo stabiel als die persoon zijn baan.',
        },
        {
          q: 'Wat is een aangrenzend probleem?',
          options: [
            'Een probleem naast wat je oploste, gezien tijdens het werk',
            'Een probleem dat je zag bij de naaste concurrent van de klant',
            'Een nieuwe verkoopkans die je bij de klant ziet',
            'Een probleem dat de klant al zelf heeft opgelost',
          ],
          answer: 'Een probleem naast wat je oploste, gezien tijdens het werk',
          why: 'Je hebt er bewijs voor en context die de klant vertrouwt, dus inbrengen is advies, geen pitch.',
        },
      ],
      situation: {
        scene: 'Het is begin december. Je zit bij een netbeheerder en sluit een project af dat het aantal afgezegde klussen omlaag bracht. De regiomanager zegt: “Mooi werk. We laten het weten als we nog iets nodig hebben.”',
        ask: 'Wat zeg je voordat je vertrekt?',
        model: '“Dank je. Ik zou je over drie maanden graag bellen om te kijken hoe het afzegcijfer zich houdt, zonder verplichtingen. En twee dingen die ik buiten onze scope zag: de overdrachten met de aannemer en de kwaliteit van de storingsdata. Geen van beide is vandaag urgent, maar ze gaan beperken wat je hieruit haalt. Ik loop ze graag met je door wanneer het jou uitkomt.”',
        rubric: [
          'Spreekt een concreet moment af om op te volgen, zonder verkooppraatje',
          'Noemt de aangrenzende problemen één keer en kort',
          'Laat de keuze bij de klant',
        ],
        pushback: {
          lines: [
            '“Eerlijk gezegd hebben we dit jaar geen budget voor iets nieuws. Dus er valt niks te bespreken.”',
            '“Ik hou er niet van om op de laatste dag iets verkocht te krijgen. Laten we het gezellig houden.”',
          ],
          model: '“Helder, en ik verkoop vandaag niks. Ik wil alleen over drie maanden even checken of het afzegcijfer standhoudt. Doet het dat, mooi. Zo niet, dan praten we over waarom. Mag ik begin maart een halfuur in je agenda zetten?”',
          rubric: ['Erkent het budget en dat hij niets verkocht wil krijgen', 'Maakt duidelijk dat het om het blijvende resultaat gaat', 'Stelt een concrete, vrijblijvende opvolging met datum voor'],
        },
      },
      sayIt: 'Leg een collega-zzp’er in 60 seconden uit hoe je een klant laat groeien zonder te verkopen.',
      terms: [
        {
          term: 'Klantrelatie',
          def: 'Een klantorganisatie waar je langere tijd mee werkt, over meerdere projecten en mensen.',
        },
        {
          term: 'Opvolging',
          def: 'Onbetaald contact na een project om te checken of het resultaat standhoudt, zonder pitch.',
        },
        {
          term: 'Aangrenzend probleem',
          def: 'Een probleem dicht bij wat je oploste, dat je zag terwijl je het werk deed.',
        },
        {
          term: 'Afsluiting',
          def: 'Het laatste overleg van een project, waarin de resultaten worden overgedragen en vervolgstappen genoemd.',
        },
        {
          term: 'Doorverwijzing',
          def: 'Een klant die je aanraadt bij iemand anders, vaak bij een ander bedrijf.',
        },
      ],
    },
    {
      id: 'pm.consult.practice',
      gist: 'Bouw je praktijk op uit je echte capaciteit, een smalle positie, cases van één A4 en een netwerk, en zeg nee tegen het verkeerde werk.',
      title: 'Je eigen praktijk opbouwen',
      pre: [
        {
          q: 'Een zelfstandig adviseur heeft na vakantie en ziekte zo’n 200 werkdagen per jaar. Hoeveel kan hij er ongeveer factureren?',
          options: ['Zo’n 160 tot 180', 'Zo’n 190 tot 200', 'Zo’n 120 tot 140', 'Zo’n 60 tot 80'],
          answer: 'Zo’n 120 tot 140',
          why: 'Acquisitie, administratie, schrijven en bijleren kosten 30 tot 40% van je tijd, en die dagen betaalt niemand.',
        },
      ],
      teach: [
        'Reken eerst je capaciteit uit. Na vakantie, feestdagen en ziekte blijven er zo’n 200 werkdagen over. Acquisitie (nieuw werk zoeken), administratie, schrijven en bijleren kosten 30 tot 40%. Dan houd je 120 tot 140 declarabele dagen over, de dagen die een klant betaalt: een bezettingsgraad van 60 tot 70%.\n\nBij € 1.200 per dag en 130 dagen is je omzet € 156k, vóór kosten en belasting. Reken de eerste jaren op minder. Het betekent ook: drie of vier klanten tegelijk, geen acht.',
        'Positionering is kiezen voor wie je er bent: “Ik help netbeheerders en fabrikanten hun prestatiecijfers om te zetten in sturing waar het management op handelt.”\n\nSmal voelt riskant, maar een smalle positie is makkelijker te onthouden en door te vertellen. Een plantdirecteur onthoudt geen “adviseur”; hij onthoudt “degene die ons afzegpercentage omlaag kreeg”. Hoe een smalle positie een zichtbaar standpunt wordt, staat in Thought leadership, niveau 3 van dit onderwerp.',
        'Een case (case history) is je sterkste materiaal. Eén A4 per case: de situatie in getallen, wat je deed, het resultaat in getallen, en een zin van de klant, met toestemming. “Afzeggingen van 14% naar 9% in zes maanden.”\n\nDrie stevige cases zijn beter dan een website vol diensten. Verzamel de getallen en de toestemming bij de afsluiting; later is te laat.',
        'Bouw je netwerk bewust op: oud-collega’s, klanten die verder zijn gegaan, twee of drie partners die werk naar jou doorsturen en jij naar hen.\n\nHoud dan je pijplijn (pipeline) in de gaten: de gesprekken en offertes die werk gaan worden. Is je hitrate, het deel van je offertes dat werk wordt, één op de drie en heb je zes projecten per jaar nodig, dan heb je zo’n 18 offertes nodig. Houd het maandelijks bij; zakt het, dan komen de lege maanden ongeveer een kwartaal later.',
        'Zeg nee tegen het verkeerde werk: buiten je positie, een sponsor die bevestiging wil in plaats van verandering, of een prijs die alleen werkt als alles meezit. Zo zeg je het: “Hier ben ik niet het sterkst in; ik raad je iemand aan die dat wel is.” Een verkeerd project kost niet alleen de dagen, maar ook de case die je in die tijd had kunnen bouwen.\n\nEen scherpe vraag voordat je ja zegt: “Wordt dit een case die ik wil vertellen?”',
      ],
      example: {
        kind: 'worked',
        text: 'Je eerste jaar als Vantage. Je hebt voor de komende zes maanden 60 declarabele dagen geboekt, bij twee klanten.\n\nEen groot ingenieursbureau biedt je 100 dagen onderaanneming aan, werk onder hun contract met de eindklant, tegen € 850 per dag, voor algemene projectadministratie bij een IT-migratie in het komende jaar. Een netbeheerder waar je heel graag voor wilt werken, heeft het over een diagnose over drie maanden, misschien 15 dagen à € 1.200.\n\nZo weeg je het af. Reken het uit. De onderaanneming is € 85.000 en vult je agenda: vaste inkomsten, maar tegen € 850, buiten je positie, en met bijna geen ruimte meer voor de netbeheerder of voor acquisitie. Met 60 dagen al geboekt maken 100 extra er 160 binnen ongeveer een jaar, meer dan de 120 tot 140 die je echt kunt declareren, en zonder tijd om cases te bouwen.\n\nOpties: onderhandel het omlaag, bijvoorbeeld twee dagen per week gedurende vier maanden, zo’n 35 dagen of € 29.750, dan blijft er ruimte voor de diagnose en je netwerk. Of zeg nee en steek de tijd in het binnenhalen van de netbeheerder.\n\nIs het geld krap, dan is de halve deal het eerlijke midden. Hoe dan ook: besluit op je positie, niet alleen op je agenda.',
      },
      said: 'Wat je hoort in projecten: “Dus wat doe je nou precies?”',
      recall: [
        {
          q: 'Je factureert 130 dagen per jaar à € 1.200 per dag. Wat is je jaaromzet, in duizenden euro’s?',
          number: 156,
          tolerance: 1,
          unit: 'k€',
          hint: 'Vermenigvuldig de declarabele dagen met het dagtarief en reken om naar duizenden.',
          why: '130 × € 1.200 = € 156.000, vóór kosten en belasting.',
        },
        {
          q: 'Eén op de drie offertes wordt gegund, en je hebt zes projecten per jaar nodig. Hoeveel offertes moet je schrijven?',
          number: 18,
          tolerance: 1,
          unit: 'offertes',
          hint: 'Reken uit hoeveel offertes één gunning kost, en schaal op naar de projecten die je nodig hebt.',
          why: '6 projecten × 3 offertes per gunning = 18.',
        },
        {
          q: 'Wat maakt een case sterk?',
          options: [
            'Een lijst van de diensten die de praktijk biedt',
            'Voor en na in getallen, wat je deed, een klantquote',
            'Een uitgebreide beschrijving van het proces dat je voor de klant doorliep',
            'Het logo van de klant met een korte lofzin eronder',
          ],
          answer: 'Voor en na in getallen, wat je deed, een klantquote',
          why: 'Getallen en de eigen woorden van een klant zijn bewijs; een lijst diensten is een bewering.',
        },
        {
          q: 'Waarom kies je als nieuwe praktijk een smalle positie?',
          options: ['Dan heb je minder klanten, dus ook minder werk te doen', 'Dan houd je ieder soort klant en ieder soort probleem open', 'Dan kun je voortaan de prijs vragen die je maar wilt', 'Je bent makkelijker te onthouden en door te vertellen'],
          answer: 'Je bent makkelijker te onthouden en door te vertellen',
          why: 'Doorverwijzingen hangen ervan af dat mensen precies weten wanneer ze aan je moeten denken.',
        },
      ],
      situation: {
        scene: 'Je bent op een netwerkbijeenkomst voor de maakindustrie. Een plantmanager vraagt: “En wat doet Vantage?”',
        ask: 'Wat zeg je?',
        model: '“Ik help fabrikanten en netbeheerders hun prestatiecijfers om te zetten in sturing. Bij een netbeheerder kregen we bijvoorbeeld de afgezegde klussen in zes maanden van 14% naar 9%. Waar zijn jullie dit jaar in de fabriek mee bezig?” Dan luister ik, en als het past, vraag ik of ik hem volgende week mag bellen.',
        rubric: [
          'Positioneert Vantage in één zin met een duidelijke doelgroep',
          'Geeft één concreet resultaat met getallen',
          'Schakelt snel naar het probleem van de ander',
        ],
        pushback: {
          lines: [
            '“Prestatiemanagement, dat zegt iedereen. Vorig jaar hadden we een groot bureau binnen en er veranderde niks.”',
            '“En hoe oud ben jij? Waarom zou ik mijn fabriek aan een klein bureau toevertrouwen?”',
          ],
          model: '“Terecht; genoeg projecten laten niks achter. Wij werken op de vloer met je eigen mensen, en we blijven tot jouw team het prestatieoverleg zonder ons draait. Kies één lijn waar de cijfers steeds wegzakken; na een halve dag daar zeg ik je eerlijk of we kunnen helpen.”',
          rubric: ['Reageert rustig op zijn scepsis', 'Zegt in gewone, concrete woorden wat Vantage doet', 'Stelt een kleine, concrete volgende stap voor'],
        },
      },
      sayIt: 'Leg een vriend in 60 seconden uit waarom een adviseur met 130 declarabele dagen per jaar toch nee moet zeggen tegen werk.',
      terms: [
        {
          term: 'Declarabele dagen',
          def: 'De dagen die een klant betaalt, voor een zelfstandige meestal 120 tot 140 per jaar.',
        },
        {
          term: 'Bezettingsgraad',
          def: 'Declarabele dagen als deel van de beschikbare werkdagen, voor een zelfstandige vaak 60 tot 70%.',
        },
        {
          term: 'Positionering',
          def: 'Een heldere keuze voor welke klanten en welke problemen je er bent.',
        },
        {
          term: 'Case',
          def: 'Een verhaal van één A4 over een project, met getallen ervoor en erna, gebruikt met toestemming.',
        },
        {
          term: 'Pijplijn',
          def: 'De gesprekken en offertes die de komende maanden je werk worden.',
        },
        {
          term: 'Hitrate',
          def: 'Het deel van je offertes dat werk oplevert, zoals één op de drie.',
        },
      ],
    },
    {
      id: 'pm.consult.thought',
      gist: 'Thought leadership is een helder standpunt, gebouwd op je eigen geanonimiseerde cases en begroot als tijd; meet het aan gesprekken.',
      title: 'Thought leadership: bekend om een standpunt',
      pre: [
        {
          q: 'Wat maakt van een post thought leadership?',
          options: ['Hij krijgt veel likes en shares in het eerste uur', 'Hij vat een populair boek of een trend samen', 'Hij staat op een bekende zakelijke website', 'Hij kiest een standpunt waar klanten tegenin kunnen gaan'],
          answer: 'Hij kiest een standpunt waar klanten tegenin kunnen gaan',
          why: 'Een standpunt is een bewering; een samenvatting van trends niet.',
        },
      ],
      teach: [
        'Thought leadership betekent een helder, bruikbaar standpunt (point of view) delen over een probleem dat je klanten hebben, zodat ze aan je denken voordat ze je nodig hebben. Een standpunt zegt iets waar mensen het oneens mee kunnen zijn.\n\n“Prestatiemanagement is belangrijk” is er geen. “De meeste OEE-dashboards mislukken omdat niemand eigenaar is van het wekelijkse gesprek, niet door de data” wel.',
        'Vormen, van klein naar groot: een kort artikel per maand; een praatje op een sectorbijeenkomst; een ontbijtsessie voor klanten; een klein benchmarkonderzoek, bijvoorbeeld vijf vragen aan twintig planners over hoe zij met afzeggingen omgaan.\n\nVeel adviseurs raden, in het spoor van auteurs over adviesbureaus zoals David Maister, vrijgevigheid (generosity) aan: geef je ideeën weg. Mensen huren je in om ze toe te passen, niet om ze te horen.',
        'Bouw elk stuk op je eigen cases, geanonimiseerd en met toestemming, zoals in Klantdata en vertrouwelijkheid. Met drie cases schrijf je over wat je in die cases zag en waar het misschien niet opgaat. Verkoop geen grote theorie.\n\nDat is ook het verschil met een case uit Je eigen praktijk opbouwen: de case bewijst een resultaat; thought leadership verklaart een patroon.',
        'Het kost tijd. Schrijven en spreken gaan af van de 30 tot 40% niet-declarabele tijd, naast acquisitie en administratie. Begroot het: twee dagen per maand is 24 dagen per jaar, ongeveer een achtste van je werkdagen.\n\nMeet gesprekken, geen likes: klanten die een stuk noemen, uitnodigingen om te spreken, telefoontjes die beginnen met “ik las je artikel”. Het kan een jaar duren voordat dat groeit.',
        'Waar mensen verschillen: de een zegt dat elke zelfstandige wekelijks online zichtbaar moet zijn; de ander vindt één sterk stuk per kwartaal, persoonlijk gedeeld met twintig klanten, beter werken.\n\nVeelgemaakte fouten: opgewarmde trends, posten over jezelf in plaats van over het probleem van de klant, en na drie maanden stoppen.\n\nEen scherpe vraag voordat je publiceert: “Zou een plantmanager dit doorsturen naar een collega?”',
      ],
      example: {
        kind: 'faded',
        text: 'Vantage, jaar 2. Je hebt drie stevige cases: afgezegde klussen bij twee netbeheerders, en omstellen bij een levensmiddelenfabriek. Buiten die klanten kennen weinig mensen je naam. Een vakblad voor netbeheerders neemt gastartikelen aan, en in het voorjaar is er een sectorbijeenkomst.\n\nJe kunt er zo’n twee dagen per maand aan besteden.',
        ask: 'Wat zou jij voor de komende zes maanden plannen?',
        reveal: 'Kies één standpunt uit je cases: “Afgezegde klussen zijn een gereedheidsprobleem, geen planningsprobleem: de klus wordt vrijgegeven voordat materiaal en vergunningen bevestigd zijn.”\n\nPlan: elke maand een artikel dat daarop voortbouwt, elk met één geanonimiseerd voorbeeld. In maand 3 een gastartikel in het vakblad. Bied een praatje van 20 minuten aan voor de bijeenkomst in het voorjaar. Een kleine benchmark: vijf vragen aan tien planners bij verschillende netbeheerders, met de uitkomsten gedeeld met iedereen die meedeed.\n\nMeet gesprekken, geen kliks: mik op drie nieuwe gesprekken met planningsmanagers in maand 6.',
      },
      said: 'Wat je hoort in projecten: “Ik las je stuk over afgezegde klussen. Dat zijn wij precies.”',
      recall: [
        {
          q: 'Je wilt thought leadership opbouwen voor je praktijk. Waar moeten de verhalen en standpunten die je deelt vandaan komen?',
          options: ['Populaire managementboeken, samengevat in je eigen woorden', 'Je eigen cases, geanonimiseerd en met toestemming', 'Wat grote bureaus in hun eigen publicaties schrijven', 'Een bekend model van een groot bureau, met jouw naam erop'],
          answer: 'Je eigen cases, geanonimiseerd en met toestemming',
          why: 'Je eigen cases maken het standpunt geloofwaardig en specifiek.',
        },
        {
          q: 'Je besteedt 2 dagen per maand aan schrijven en spreken. Welk deel van 200 werkdagen per jaar is dat, in procenten?',
          number: 12,
          tolerance: 0.5,
          unit: '%',
          hint: 'Reken eerst de dagen per jaar uit, en deel die door het aantal werkdagen.',
          why: '2 × 12 = 24 dagen; 24 / 200 = 0,12, dus 12%.',
        },
        {
          q: 'Je schrijft een half jaar artikelen over je vakgebied. Hoe meet je het best of het werkt voor je praktijk?',
          options: ['Gesprekken: wie het noemt, uitnodigingen, telefoontjes', 'Het aantal nieuwe volgers dat je per maand wint', 'Het aantal likes en reacties onder je artikelen', 'De gemiddelde leestijd op je eigen website'],
          answer: 'Gesprekken: wie het noemt, uitnodigingen, telefoontjes',
          why: 'Werk komt uit gesprekken; likes en volgers worden zelden opdrachten.',
        },
        {
          q: 'Je hebt drie cases achter de rug. Over welke bewering kun je verantwoord schrijven?',
          options: ['Een algemene theorie van prestatiemanagement', 'Een uitspraak over cases die je nog niet hebt gedaan', 'Wat je in die cases zag, met de grenzen', 'Een garantie dat je methode ook bij anderen werkt'],
          answer: 'Wat je in die cases zag, met de grenzen',
          why: 'Beweer niet meer dan je bewijs draagt; zo blijf je geloofwaardig.',
        },
      ],
      situation: {
        scene: 'De redacteur van een vakblad voor de maakindustrie belt: “Kun je voor ons een stuk schrijven over de tien grote trends in Industrie 4.0?”',
        ask: 'Wat zeg je?',
        model: '“Leuk dat je het vraagt. Tien trends is een stuk dat iedereen kan schrijven. Ik schrijf liever over één ding dat ik bij drie fabrieken zag: waarom prestatiedashboards ongelezen blijven, en wat het verschil maakte waar dat niet zo was. Dat is specifieker, en je lezers kunnen er maandag mee aan de slag. Zou dat werken?”',
        rubric: ['Verwelkomt de uitnodiging', 'Stelt een specifiek standpunt uit eigen cases voor', 'Maakt de waarde voor de lezers duidelijk'],
        pushback: {
          lines: [
            '“Trendstukken krijgen de meeste kliks. Dat willen onze lezers.”',
            '“Je bent wel jong om plantmanagers te vertellen wat ze fout doen.”',
          ],
          model: '“Snap ik, kliks tellen. Mag ik een titel voorstellen die allebei heeft: ‘De trend waar niemand over praat: dashboards die niemand leest’? En ik ga ze niet vertellen wat ze fout doen; ik laat zien wat ik bij drie fabrieken zag, met getallen, en laat ze zelf oordelen.”',
          rubric: [
            'Neemt het doel van de redacteur serieus',
            'Vindt een manier om zijn standpunt te houden',
            'Beantwoordt de twijfel over zijn leeftijd met bewijs, niet met verdediging',
          ],
        },
      },
      sayIt: 'Leg een collega-zzp’er in 60 seconden het verschil uit tussen posten en thought leadership.',
      terms: [
        {
          term: 'Thought leadership',
          def: 'Een helder, bruikbaar standpunt over een klantprobleem delen, zodat klanten als eerste aan jou denken.',
        },
        {
          term: 'Standpunt',
          def: 'Een bewering over een probleem waar mensen het oneens mee kunnen zijn.',
        },
        {
          term: 'Benchmarkonderzoek',
          def: 'Een kleine enquête die vergelijkt hoe verschillende organisaties met hetzelfde vraagstuk omgaan.',
        },
        {
          term: 'Vrijgevigheid',
          def: 'Je ideeën vrij weggeven, omdat klanten je inhuren om ze toe te passen.',
        },
      ],
    },
    {
      id: 'pm.consult.scale',
      gist: 'Werk dat bekender wordt, schuift van denkwerk naar procedurewerk; hefboom geeft marge, maar let op klantconcentratie en schijnzelfstandigheid.',
      title: 'Verder dan jezelf: hefboom en de regels voor zelfstandigen',
      pre: [
        {
          q: 'Een klant die een bekende, herhaalbare analyse koopt, koopt in Maisters woorden…',
          options: ['Denkwerk', 'Ervaringswerk', 'Procedurewerk', 'Vrijwilligerswerk'],
          answer: 'Procedurewerk',
          why: 'Bij bekend, herhaalbaar werk koopt de klant efficiëntie, geen nieuw denkwerk.',
        },
      ],
      teach: [
        'David Maister (Managing the Professional Service Firm, 1993) deelt werk in drie soorten in. Denkwerk (brains): nieuwe, complexe problemen, hoge tarieven, weinig mensen. Ervaringswerk (grey hair): problemen die de klant elders al zag, dus hij betaalt voor ervaring. Procedurewerk (procedure): bekende, herhaalbare problemen waarbij de klant efficiëntie koopt.\n\nNaarmate een soort werk bekender wordt, schuift het van denkwerk naar procedurewerk, en dalen de prijzen.',
        'Hefboom (leverage) is hoeveel werk je via anderen levert: bij grote bureaus het aantal juniors per partner. Procedurewerk leent zich goed voor een hefboom, denkwerk nauwelijks.\n\nVoor een eenmanszaak betekent hefboom: associates, andere zelfstandigen die onder jouw contract werken; een vast product, zoals een diagnose van drie weken; of tools die uren schelen. Met een associate reken je bijvoorbeeld € 1.150 per dag, betaal je € 900 en houd je € 250 voor acquisitie, kwaliteit en het risico dat je draagt.',
        'Klantconcentratie (client concentration) is het deel van je omzet dat van je grootste klant komt. Veel adviseurs hanteren de vuistregel dat één klant boven ongeveer een derde, en zeker boven de helft, een risico is: als je hem verliest doet dat pijn, en nee zeggen tegen hem wordt lastig, wat je onafhankelijkheid kost.\n\nHet is een vuistregel, geen wet. Houd het elk kwartaal bij.',
        'In Nederland is er een tweede risico: schijnzelfstandigheid (false self-employment), werken als zelfstandige terwijl de relatie op een dienstverband lijkt. Signalen: lang voor één klant werken, onder diens leiding, ingebed in diens team.\n\nDe Belastingdienst handhaaft deze regels (onder de Wet DBA) sinds 1 januari 2025 weer, met boetes die stap voor stap terugkomen, en veel opdrachtgevers beperken nu hoe lang ze dezelfde zelfstandige inhuren. Check de actuele regels bij een belastingadviseur; ze veranderen steeds.',
        'De keuze: solo blijven met denk- en ervaringswerk tegen een hoog tarief, of een klein bureau bouwen met associates en procedurewerk tegen een lager tarief en meer volume. Allebei werkt; mengen zonder te kiezen meestal niet.\n\nWaar mensen verschillen: de een zegt dat een zelfstandige nooit associates moet nemen, omdat kwaliteit je naam is; de ander ziet het als de enige manier om te groeien.\n\nEen scherpe vraag: “Welk deel van mijn werk kan iemand anders net zo goed?”',
      ],
      example: {
        kind: 'faded',
        text: 'Vantage, jaar 3. De omzet is € 170k, waarvan € 95k van één netbeheerder, waar je al 14 maanden vier dagen per week in het planningsteam werkt. Je hebt er een bureau en schuift aan bij hun stand-ups.\n\nEen levensmiddelenproducent wil een diagnose van drie weken, maar je hebt geen ruimte. De netbeheerder biedt nog een jaar aan op dezelfde voorwaarden.',
        ask: 'Wat weeg je af, en wat doe je?',
        reveal: 'Concentratie: € 95k van € 170k is zo’n 56%, boven de helft. Nee zeggen tegen die klant is nu lastig, en het patroon, lang, vier dagen, ingebed, onder hun leiding, is precies waar de regels rond schijnzelfstandigheid naar kijken.\n\nOpties: terug naar twee of drie dagen met een helder op te leveren resultaat in plaats van een plek in het team; de routinematige planningsondersteuning, inmiddels procedurewerk, overdragen aan een associate onder jouw contract; de diagnose als vast product neerzetten, zodat je die in de vrijgekomen dagen aan de levensmiddelenproducent kunt verkopen.\n\nPraat met een belastingadviseur voordat je nog een jaar tekent.',
      },
      said: 'Wat je hoort in projecten: “Je hoort er eigenlijk gewoon bij. Waarom blijf je niet nog een jaar?”',
      recall: [
        {
          q: 'Je zet een associate bij een klant in tegen € 1.150 per dag en betaalt de associate € 900 per dag. Welke marge houd je over 40 dagen over, in euro’s?',
          number: 10000,
          tolerance: 1,
          unit: '€',
          hint: 'Reken eerst de marge per dag uit, en vermenigvuldig die met het aantal dagen.',
          why: '€ 1.150 − € 900 = € 250 per dag; 40 × € 250 = € 10.000.',
        },
        {
          q: 'Een klant levert 60% van je omzet. Waarom is zo’n hoge klantconcentratie meer dan een omzetrisico?',
          options: [
            'Andere klanten haken af omdat je geen tijd meer voor ze hebt',
            'Je klanten merken dat je één klant belangrijker vindt dan hen',
            'Je krijgt minder zicht op wat andere klanten nodig hebben',
            'Nee zeggen tegen die klant wordt lastiger',
          ],
          answer: 'Nee zeggen tegen die klant wordt lastiger',
          why: 'Als één klant de meeste rekeningen betaalt, krimpt je onafhankelijkheid tegenover hem.',
        },
        {
          q: 'Welk patroon vergroot voor een zelfstandige in Nederland het risico op schijnzelfstandigheid?',
          options: ['Lang voor één klant werken, onder diens leiding', 'Drie klanten tegelijk hebben in verschillende sectoren', 'Ieder project tegen een vaste prijs doen', 'Je eigen laptop en je eigen methodes gebruiken'],
          answer: 'Lang voor één klant werken, onder diens leiding',
          why: 'Lang werk onder leiding, ingebed bij één klant, lijkt op een dienstverband.',
        },
        {
          q: 'Een soort werk wordt steeds bekender in de markt. Wat gebeurt er met dat werk en de prijzen, meestal?',
          options: [
            'Het schuift van procedure- naar denkwerk, en prijzen stijgen',
            'Het schuift van denkwerk naar procedurewerk, en de prijzen dalen',
            'Het blijft denkwerk zolang klanten ervoor betalen',
            'Het kan dan vooral nog door grote bureaus gedaan worden',
          ],
          answer: 'Het schuift van denkwerk naar procedurewerk, en de prijzen dalen',
          why: 'Bekend werk kan door meer mensen herhaald worden, dus klanten betalen voor efficiëntie.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. De planningsmanager zegt: “We willen je graag nog een jaar verlengen, vier dagen per week. Je hoort inmiddels gewoon bij het team.”',
        ask: 'Wat zeg je?',
        model: '“Dank je, dat betekent veel voor me. Ik help graag verder, maar niet als deel van het team: dat is niet goed voor jullie en niet voor mij. Wat als we een helder resultaat afspreken voor de komende zes maanden, twee dagen per week, en ik een associate inzet voor de routinematige planningsondersteuning? Dan bouwt je team ook zijn eigen kunnen op.”',
        rubric: [
          'Bedankt hem en laat zien dat hij graag blijft helpen',
          'Legt uit waarom deel van het team zijn een probleem is',
          'Stelt een helder resultaat, minder dagen en een associate voor',
        ],
        pushback: {
          lines: [
            '“We willen geen vreemde. We willen jou.”',
            '“Minder dagen betekent dat we vaart verliezen. Waarom veranderen wat werkt?”',
          ],
          model: '“Snap ik; vertrouwen kost tijd. Ik stel de associate zelf voor en blijf verantwoordelijk voor het resultaat. En wat nu werkt, hangt ervan af dat ik hier vier dagen ben; ik wil liever dat het zonder mij werkt. Laten we de komende zes maanden zo plannen dat je planners het stap voor stap overnemen.”',
          rubric: ['Erkent de waarde van de relatie', 'Blijft verantwoordelijk voor de kwaliteit', 'Koppelt de verandering aan het eigen kunnen van de klant'],
        },
      },
      sayIt: 'Leg een vriend in 60 seconden uit waarom te belangrijk zijn voor één klant een risico is voor een zelfstandig adviseur.',
      terms: [
        {
          term: 'Denkwerk',
          def: 'Nieuwe, complexe problemen waarbij de klant betaalt voor vers denkwerk (Maister).',
        },
        {
          term: 'Ervaringswerk',
          def: 'Problemen die elders al eerder speelden, waarbij de klant betaalt voor ervaring (Maister).',
        },
        {
          term: 'Procedurewerk',
          def: 'Bekende, herhaalbare problemen waarbij de klant efficiëntie koopt (Maister).',
        },
        {
          term: 'Hefboom',
          def: 'Hoeveel werk je via anderen levert, zoals juniors of associates.',
        },
        {
          term: 'Klantconcentratie',
          def: 'Het deel van je omzet dat van je grootste klant komt.',
        },
        {
          term: 'Schijnzelfstandigheid',
          def: 'Werken als zelfstandige terwijl de relatie op een dienstverband lijkt.',
        },
      ],
    },
  ],
};
