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
          options: ['Je dagtarief, het aantal dagen en de reiskosten', 'De doelen, hoe ze gemeten worden, en wat ze waard zijn', 'Wat de klant in het verleden aan adviseurs betaalde', 'Hoe de fee wordt gefactureerd en wanneer die betaald wordt'],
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
            'De klant wil betalen voor resultaat in plaats van voor dagen',
            'Met 20% op het spel is je eigen analyse van de besparing niet meer neutraal',
            'Er is bij de klant een controller die de cijfers meet',
            'Een succesfee mag in Nederland niet',
          ],
          answers: [
            'De folieleverancier verandert hetzelfde cijfer, dus de toerekening wordt een discussie',
            'Met 20% op het spel is je eigen analyse van de besparing niet meer neutraal',
          ],
          why: 'De nieuwe folieleverancier en de zomervolumes bewegen hetzelfde cijfer, en een groot aandeel maakt je analyse niet neutraal. Dat de klant voor resultaat wil betalen en een controller heeft, zijn geen bezwaren.',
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
            'Een bezorger zegt: ik lever morgen als er iemand thuis is. Doet niemand open, dan betaal jij de tweede rit. Het risico ligt bij degene die kan weten of er iemand thuis is. Een aanname in een offerte werkt zo: wat de klant moet regelen, blijft bij de klant.',
          ],
          ask: ['r1', 'r5'],
        },
        {
          id: 'terms',
          title: 'Voorwaarden die je beschermen',
          teach: [
            'Dan de voorwaarden. Een betaalschema (payment schedule), deels vooraf en deels per mijlpaal (een afgesproken stap in het werk), beschermt een eenmanszaak tegen maanden onbetaald werk. Zonder afspraak is de wettelijke betaaltermijn tussen bedrijven 30 dagen (artikel 6:119a BW). Sinds 1 juli 2022 (voor contracten van daarvoor sinds 1 juli 2023) moet een groot bedrijf een kleine leverancier, zoals een zzp’er, binnen 30 dagen betalen; een langere afgesproken termijn is nietig.\n\nVoeg ook een annuleringsregeling toe en een plafond op wat de klant bij een fout van je kan claimen.',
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
      parts: [
        {
          id: 'equation',
          title: 'Waar vertrouwen uit bestaat',
          teach: [
            'Waar bestaat vertrouwen uit? Het boek The Trusted Advisor (2000) van Maister, Green en Galford geeft een denkmodel, de vertrouwensformule (trust equation): vertrouwen = (geloofwaardigheid + betrouwbaarheid + intimiteit) gedeeld door zelfgerichtheid.\n\nDe cijfers die je invult zijn schattingen. Je gebruikt de formule om te zien welk deel zwak is.',
            'Vier woorden, vier vragen. Geloofwaardigheid: weet je waar je het over hebt? Betrouwbaarheid: doe je wat je zegt? Intimiteit: durven ze je te vertellen wat hen echt dwarszit? Zelfgerichtheid: ben je bezig met hen, of met jezelf, je fee en slim overkomen?\n\nZelfgerichtheid staat onder de streep. Is die groot, dan maakt dat de rest klein.',
          ],
          why: [
            'Vertrouwen is het gevoel dat iemand het goed met je voorheeft én het kan. Daarom tellen kunde en daden mee, en werkt eigenbelang als een rem.',
            'Een deler werkt als een rem: ook als de rest hoog is, wordt het totaal klein zodra zelfgerichtheid groot is. Een klant die vermoedt dat jouw eigenbelang voorgaat, gaat aan al het andere twijfelen wat je zegt.',
          ],
          simpler: [
            'Denk aan de monteur van je auto. Je vertrouwt hem als hij zijn vak kent, doet wat hij belooft en eerlijk is over wat nodig is. Maar vermoed je dat hij vooral extra onderdelen wil verkopen, dan telt zijn kunde ineens niet meer.',
            'Denk aan een buurman die de sleutel van je huis bewaart. Hij kent het huis, geeft de sleutel terug en luistert naar je zorgen. Maar praat hij steeds over zichzelf en wat hem oplevert, dan wegen die drie dingen veel minder zwaar.',
          ],
          ask: ['r0', 'r4'],
        },
        {
          id: 'reliable',
          title: 'Betrouwbaar in kleine dingen',
          teach: [
            'Betrouwbaarheid bouw je in kleine dingen, en vroeg. Stuur de notulen dezelfde dag. Kom met de getallen die je beloofde. Zei je donderdag, dan is het donderdag, of je belt woensdag.\n\nKlanten beoordelen dit als eerste, omdat ze je methode nog niet kunnen beoordelen. Tien kleine nagekomen beloftes doen meer dan één briljante analyse.',
          ],
          why: [
            'Een klant kan je analyse nog niet beoordelen, maar wel zien of je belooft en doet. Elke nagekomen belofte is een klein bewijs, en bewijsjes tellen op.',
          ],
          simpler: [
            'Een nieuwe buurman die elke keer op de afgesproken tijd je pakketje komt brengen, wint je vertrouwen sneller dan een buurman die één keer een prachtig cadeau geeft. Kleine, herhaalde bewijzen wegen zwaarder dan één groot gebaar.',
          ],
          ask: ['r5'],
        },
        {
          id: 'intimacy',
          title: 'Intimiteit: wat ze je toevertrouwen',
          teach: [
            'Intimiteit is het moeilijkst en het waardevolst. Je merkt het als de sponsor zegt: “Onder ons, ik weet niet of mijn plantmanager dit kan dragen.”\n\nJe verdient het door dingen voor je te houden, door eerlijk te zijn over je eigen twijfels, en door oprechte interesse in de persoon: “Wanneer is dit voor jou een goed jaar?” Gebruik wat ze je vertellen nooit tegen iemand.',
          ],
          why: [
            'Mensen vertellen iets kwetsbaars alleen aan wie het niet tegen hen gebruikt. Eén doorverteld geheim sluit de deur voor al het andere.',
          ],
          simpler: [
            'Een kapper of een buurvrouw aan wie je dingen kwijt kunt omdat je weet dat het daar blijft: dat is intimiteit. Wie één keer een geheim doorvertelt, hoort daarna niets meer. Veilig kunnen praten is de kern.',
          ],
          ask: ['r1'],
        },
        {
          id: 'self',
          title: 'Zelfgerichtheid en wat je eraan doet',
          teach: [
            'Zelfgerichtheid zie je in kleine dingen: elk gesprek naar je volgende fase sturen, over Vantage praten, gelijk willen hebben, hun zinnen afmaken. De oplossing is makkelijk gezegd en lastig gedaan: langer luisteren, nog één vraag stellen, en soms minder werk adviseren dan je zou kunnen verkopen.\n\n“Voor dit stuk heb je ons niet nodig; dat kan je planner.” Die zin verdient zich vele keren terug.',
            'De formule is een manier van denken, geen meting. Gebruik hem om te diagnosticeren: is het vertrouwen laag, vraag dan welk deel zwak is.\n\nWat junior adviseurs het vaakst verkeerd doen: ze investeren in geloofwaardigheid, meer slides en meer analyse, terwijl de klant wacht op betrouwbaarheid en een luisterend oor. Een scherpe vraag na een overleg: “Wie praatte het meest, en over wiens probleem?”',
          ],
          why: [
            'Zelfgerichtheid voel je als de ander merkt dat het gesprek eigenlijk over jou gaat. Wie vooral aan zijn volgende fase denkt, luistert minder, en dat hoort de klant.',
            'Je investeert het liefst in wat je al goed kunt, zoals analyse, want dat voelt veilig. Maar extra analyse helpt weinig als betrouwbaarheid of zelfgerichtheid het vertrouwen remt.',
          ],
          simpler: [
            'Een verkoper die steeds het duurste model aanprijst, ook als je naar iets simpels vraagt, merk je meteen. Een verkoper die zegt: dit hoeft u niet te kopen, krijgt je vertrouwen. Dat tweede is wat vertrouwen bouwt.',
            'Start een auto niet, dan vervang je niet het mooiste onderdeel maar zoek je de kapotte schakel. Met de vertrouwensformule is het net zo: kijk welk deel zwak is en investeer daar, niet in wat je toch al goed doet.',
          ],
          ask: ['r2'],
        },
        {
          id: 'case',
          title: 'Een relatie die wankelt',
          example: {
            kind: 'worked',
            text: 'Zes weken in een project bij een netbeheerder. Je analyse is sterk. Maar de sponsor heeft twee van je tweewekelijkse overleggen afgezegd, en een teamleider vertelt je dat ze je laatste rapport “een hoop slides” noemde. Terugkijkend heb je presentaties van 25 pagina’s twee dagen te laat gestuurd, en in overleggen vooral gepresenteerd.\n\nWat je nu doet. Geloofwaardigheid is het probleem niet; betrouwbaarheid en intimiteit wel, en in die presentaties zit zelfgerichtheid.\n\nVerander het ritme: een update van één A4, dezelfde dag, elke keer. Vraag om 30 minuten, niet om te presenteren maar om te luisteren: “Ik heb het gevoel dat onze updates je niet helpen. Wat zou wel nuttig zijn?” Vraag dan wat haar bezighoudt buiten dit project. Houd de volgende drie beloftes klein en op tijd. Vraag het haar over een maand nog eens.',
          },
          ask: ['r3'],
        },
      ],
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
        {
          q: 'Welk deel van de vertrouwensformule hoort bij welke vraag?',
          kind: 'match',
          pairs: [
            ['Geloofwaardigheid', 'Weet je waar je het over hebt?'],
            ['Betrouwbaarheid', 'Doe je wat je zegt?'],
            ['Intimiteit', 'Durven ze je te vertellen wat hen dwarszit?'],
            ['Zelfgerichtheid', 'Ben je bezig met jezelf in plaats van met hen?'],
          ],
          why: 'Geloofwaardigheid gaat over weten waar je het over hebt, betrouwbaarheid over doen wat je zegt, intimiteit over durven vertellen, en zelfgerichtheid over wie er centraal staat.',
        },
        {
          q: 'Welke gewoontes bouwen betrouwbaarheid op? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De notulen dezelfde dag sturen', 'Een briljante analyse van 25 pagina’s leveren', 'Woensdag bellen als je het getal donderdag niet haalt', 'Je kennis laten zien in de presentatie', 'Komen met de getallen die je beloofde'],
          answers: ['De notulen dezelfde dag sturen', 'Woensdag bellen als je het getal donderdag niet haalt', 'Komen met de getallen die je beloofde'],
          why: 'Notulen dezelfde dag, de beloofde getallen en een telefoontje als je een afspraak niet haalt zijn kleine beloftes die je nakomt. Een briljante analyse of in elk overleg je kennis laten zien bouwt geloofwaardigheid, niet betrouwbaarheid.',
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
      parts: [
        {
          id: 'block',
          title: 'De drie rollen van Block',
          teach: [
            'Peter Block, auteur van Flawless Consulting, onderscheidt drie rollen. In de expertrol (expert role) geeft de klant je het probleem en los jij het op. Als extra handen (pair of hands) doe je wat de klant vraagt: hij houdt de regie, jij levert capaciteit. In de samenwerkingsrol (collaborative role) los je het samen op: de klant brengt kennis van zijn bedrijf, jij de methode, en besluiten neem je samen.',
            'Elke rol heeft een prijs. De oplossing van de expert is vaak niet van de klant. Extra handen worden ingehuurde capaciteit met weinig invloed. De samenwerkingsrol start trager, omdat je mensen betrekt, maar er blijft meer hangen als je weggaat. Volgens Block laat die rol het meeste achter.',
          ],
          why: [
            'Wie de oplossing zelf bedenkt, voelt zich er eigenaar van. De rol bepaalt dus wie het denkwerk doet, en daarmee wie er straks voor zorgt dat het blijft werken.',
            'Wat de klant zelf heeft meegebouwd, kan hij na jouw vertrek zelf draaien en bijsturen. Wat hij kreeg aangereikt, blijft van jou en verdwijnt met je mee.',
          ],
          simpler: [
            'Denk aan een tuin. Een hovenier kan de tuin voor je aanleggen (expert), jouw instructies uitvoeren (extra handen) of samen met jou ontwerpen en planten (samenwerken). Hoe meer je zelf meedoet, hoe beter je de tuin kent.',
            'Wie zelf een kast heeft helpen bouwen, weet hoe hij gemaakt is en kan hem later repareren. Een kast die kant-en-klaar werd bezorgd, kun je alleen terugbellen om te laten maken. Een oplossing die de klant meebouwt, blijft bij hem.',
          ],
          ask: ['r0', 'r2', 'r4'],
        },
        {
          id: 'schein',
          title: 'Hoe je helpt, volgens Schein',
          teach: [
            'Edgar Schein (Helping, 2009) ziet drie manieren van helpen. De expert levert informatie of een dienst. In de doktersrol (doctor role) stel je een diagnose en schrijf je iets voor. Als procesadviseur (process consultant) help je de klant het probleem zelf te zien en op te lossen.\n\nSchein raadt aan te beginnen als procesadviseur: meer vragen dan vertellen, omdat je aan het begin nog niet weet wat er echt mis is. De dokter riskeert een diagnose die de klant niet accepteert.',
          ],
          why: [
            'Wie vroeg een oordeel geeft, bouwt dat op te weinig kennis. En een diagnose die de klant niet zelf heeft meegemaakt, voelt als iets wat hem wordt opgelegd, dus hij verzet zich ertegen.',
          ],
          simpler: [
            'Een goede huisarts begint met vragen: sinds wanneer, waar, wat helpt? Pas als hij het beeld heeft, schrijft hij iets voor. Wie meteen een recept uitdeelt, mist vaak de echte oorzaak. Een procesadviseur doet in een bedrijf wat die arts in zijn spreekkamer doet.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'offered',
          title: 'Welke rol wordt je aangeboden?',
          teach: [
            'Luister welke rol je wordt aangeboden. “Zeg ons gewoon wat we moeten doen” vraagt om de expert. “We zoeken iemand die het rapport invult” vraagt om extra handen. Zeg het hardop en spreek de rol af: “Ik kan dit voor jullie doen, of we doen het samen. Samen kost iets meer tijd van jullie mensen, en dan kunnen zij het draaien als ik weg ben.”',
            'Waar mensen verschillen: Block kiest duidelijk voor samenwerken. Anderen vinden de expertrol prima als de klant de kennis en de tijd mist, zoals in een crisis. De meeste opdrachten mengen rollen in de loop van de tijd.\n\nEen veelgemaakte fout van juniors: de rol van extra handen aannemen om aardig gevonden te worden, en dan verbaasd zijn dat niemand je advies volgt. Een scherpe vraag: “Wie is eigenaar van deze oplossing als ik weg ben?”',
          ],
          why: [
            'Een klant zegt zelden welke rol hij wil, maar zijn zinnen verraden het. Spreek je de rol niet af, dan glijd je vanzelf in de rol die hij verwacht, en dat is meestal de rol met de minste invloed.',
            'Wie de rol van extra handen neemt, zegt in feite dat de klant gelijk heeft. Een klant volgt het advies van iemand die hij als gelijke of als vakman ziet, niet van een inhuurkracht.',
          ],
          simpler: [
            'Wie bij een garage binnenloopt en zegt: vervang de remmen, krijgt precies dat. Zegt hij: de auto trekt scheef, wat denk je?, dan krijgt hij een mening. De zin die je opent, bepaalt welke rol de ander van je verwacht.',
            'Een invalkracht die alles ja zegt, wordt behandeld als invalkracht. Wie zich als maat opstelt, wordt serieus genomen. In advieswerk is dat hetzelfde: de rol die je accepteert, bepaalt hoeveel gewicht je woorden krijgen.',
          ],
          ask: ['r5'],
        },
        {
          id: 'case',
          title: 'Een dashboard als verzoek',
          example: {
            kind: 'worked',
            text: 'Een plantmanager bij een metaalbewerker vraagt Vantage: “Bouw voor ons gewoon een OEE-dashboard. Daarna nemen wij het over.” OEE (overall equipment effectiveness) is het deel van de geplande tijd dat een machine goede stuks maakt op volle snelheid. Bij je eerste rondgang zie je dat niemand de cijfers bespreekt die ze al hebben.\n\nDit is een vraag om extra handen, voor een probleem dat een dashboard alleen niet oplost. Je benoemt het: “Ik kan het dashboard bouwen. Mijn zorg is dat het eindigt als de huidige rapporten: ongelezen.”\n\nJe stelt de samenwerkingsrol voor: twee sessies waarin je de eerste versie bouwt met de teamleider van lijn 3, die er daarna een wekelijks overleg van 15 minuten mee leidt. De eerste drie ben je erbij. De prijs verandert nauwelijks. De plantmanager stemt in, omdat de teamleider het kan volhouden.',
          },
          ask: ['r6'],
        },
      ],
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
          options: ['Klanten betalen meer voor procesadvies', 'Snel advies geven komt arrogant over', 'Je krijgt dan sneller toegang tot de directie van de klant', 'Je weet nog niet wat er echt mis is'],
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
        {
          q: 'Welke rol hoort bij welke beschrijving?',
          kind: 'match',
          pairs: [
            ['Expertrol', 'De klant geeft je het probleem en jij lost het op'],
            ['Extra handen', 'Je doet wat de klant vraagt; hij houdt de regie'],
            [
              'Samenwerkingsrol',
              'Je lost het samen op: de klant brengt het bedrijf, jij de methode',
            ],
            ['Doktersrol', 'Je stelt een diagnose en schrijft iets voor'],
          ],
          why: 'De expert krijgt het probleem en lost het op, extra handen doen wat gevraagd wordt, de samenwerkende rol lost het samen op, en de dokter stelt een diagnose en schrijft voor.',
        },
        {
          q: 'Een directeur zegt: “We zoeken iemand die dit rapport voor ons invult.” Wat is de beste reactie?',
          kind: 'best',
          options: [
            'Eerst vragen wie na afloop met het rapport verder gaat',
            'Het rapport invullen en zo snel mogelijk opleveren',
            'Zeggen dat je het rapport ook samen kunt maken, zodat zij het kunnen draaien als jij weg bent',
            'Weigeren, want een rapport invullen is geen echt adviseurswerk',
          ],
          answer: 'Zeggen dat je het rapport ook samen kunt maken, zodat zij het kunnen draaien als jij weg bent',
          close: 'Eerst vragen wie na afloop met het rapport verder gaat',
          why: 'Je herkent de vraag naar extra handen, zegt dat hardop en biedt samenwerken aan zodat zij het zelf kunnen draaien. Eerst vragen wie verder gaat met het rapport helpt, maar benoemt de rol nog niet.',
        },
        {
          q: 'Welke uitspraken over het dashboardverzoek kloppen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Het verzoek is een vraag om extra handen',
            'Het dashboard lost het probleem dat niemand de cijfers bespreekt vanzelf op',
            'Met de samenwerkingsrol kan de teamleider het wekelijkse overleg zelf blijven leiden',
            'De samenwerkingsrol maakt de opdracht veel duurder',
          ],
          answers: [
            'Het verzoek is een vraag om extra handen',
            'Met de samenwerkingsrol kan de teamleider het wekelijkse overleg zelf blijven leiden',
          ],
          why: 'Het verzoek vraagt om extra handen, een dashboard alleen lost het ongelezen-probleem niet op, en de samenwerkingsrol laat de teamleider het overleg leiden. De prijs verandert nauwelijks.',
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
      parts: [
        {
          id: 'what',
          title: 'Wat weerstand is',
          teach: [
            'Block ziet weerstand (resistance) als een voorspelbare, emotionele reactie wanneer een klant iets lastigs onder ogen moet zien: angst om controle te verliezen of kwetsbaar over te komen. Het is geen logisch bezwaar, dus meer logica maakt het vaak erger.\n\nEen echt bezwaar (genuine objection) verdwijnt als je het beantwoordt. Weerstand komt terug in een andere vorm.',
          ],
          why: [
            'Weerstand komt voort uit een gevoel van dreiging, niet uit een gebrek aan informatie. Je kunt een angst niet weg-argumenteren: nieuwe feiten geven de angst alleen een nieuw onderwerp.',
          ],
          simpler: [
            'Iemand die bang is voor de tandarts, vraagt niet om meer informatie over boren. Hij zegt: nu even niet, mijn agenda zit vol. Antwoord je op de agenda, dan komt de volgende reden. Het gaat niet om de reden, maar om de angst erachter.',
          ],
          ask: ['r1'],
        },
        {
          id: 'forms',
          title: 'De vormen van weerstand',
          teach: [
            'Block noemt veel vormen. Een stroom details, of de vraag om nog meer details. Tijd: “nu even niet”. Onuitvoerbaarheid: “dat werkt hier niet”. Stilte. Moraliseren: “mensen moeten gewoon hun werk doen”. Aandringen op oplossingen: “zeg ons gewoon wat we moeten doen”. Aanval.\n\nEen van de lastigste is meegaandheid (compliance): overal ja op zeggen, en dan verandert er niks.',
          ],
          why: [
            'Een angst zoekt een uitweg die sociaal acceptabel is. Details, tijdgebrek of “dat werkt hier niet” klinken redelijk, maar houden de verandering op afstand.',
          ],
          simpler: [
            'Een kind dat niet naar bed wil, vraagt om nog een glaasje water, nog één verhaaltje, of zegt dat het buiten licht is. Elke vraag klinkt redelijk, maar ze doen allemaal hetzelfde: uitstellen. Weerstand heeft ook vele gezichten met één doel.',
          ],
          ask: ['r3', 'r4'],
        },
        {
          id: 'steps',
          title: 'Drie stappen en zwijgen',
          teach: [
            'De drie stappen van Block. Eén: herken in je eigen hoofd welke vorm de weerstand heeft. Twee: benoem hem in neutrale taal (neutral language): beschrijf wat je ziet, zonder verwijt. “We zijn drie keer teruggegaan naar de data. Mijn gevoel is dat de conclusie zelf ongemakkelijk is.”\n\nDrie: zwijg. Laat de klant reageren, hoe lang de stilte ook voelt. Vaak zeggen ze dan wat hen echt dwarszit.',
            'Wat bovenkomt, gaat vaak over controle: “Als dit klopt, is mijn overleg het probleem.” Geef de klant dan echte keuzes in hoe hij de verandering test of invoert, zodat hij de regie houdt.\n\nNeem het niet persoonlijk. Weerstand richt zich op de situatie, niet op jou, ook als het klinkt als een aanval op je methode.',
          ],
          why: [
            'Beschrijf je wat je ziet zonder oordeel, dan hoeft de ander zich niet te verdedigen. Een stilte laat ruimte om het ongemak zelf uit te spreken, en dat lucht op.',
            'Angst voor controleverlies zakt als de klant weer iets te kiezen heeft. Wie zelf mag bepalen hoe de verandering gaat, voelt minder dat hij iets wordt aangedaan.',
          ],
          simpler: [
            'Als iemand boos wordt, helpt “doe niet zo” niet. Zeg je rustig: je klinkt kwaad, wil je vertellen waarom?, en wacht je daarna, dan komt het verhaal er vaak vanzelf uit. Benoemen zonder verwijt en dan zwijgen werkt zo.',
            'Een patiënt die bang is voor een behandeling, durft eerder ja te zeggen als hij mag kiezen tussen twee manieren. Wie nog iets te kiezen heeft, voelt dat hij de regie houdt. Dat haalt de angst voor controleverlies grotendeels weg.',
          ],
          ask: ['r0', 'r2'],
        },
        {
          id: 'case',
          title: 'Een sponsor die meer data wil',
          teach: [
            'Waar mensen verschillen: sommigen vinden benoemen te bot in een hiërarchische omgeving en brengen het eerst onder vier ogen in, bij de koffie. De stappen van Block werken ook onder vier ogen: een rustig gesprek bij de koffie is ook benoemen, zolang je het gedrag gewoon beschrijft.\n\nEen veelgemaakte fout: op de tiende vraag om data de tiende analyse leveren. Een scherpe vraag aan jezelf: “Wat is deze persoon bang om kwijt te raken?”',
          ],
          why: [
            'Het gaat niet om de vorm, maar om de ruimte die de ander krijgt om te zeggen wat er speelt. Onder vier ogen is die ruimte vaak groter, omdat niemand gezichtsverlies hoeft te vrezen.',
          ],
          simpler: [
            'Een trainer die elke keer een nieuwe oefening geeft aan een speler die bang is voor de wedstrijd, lost niets op. Hij praat beter even apart met hem. Zo ook bij een klant die steeds om data vraagt: zoek wat erachter zit, niet het volgende antwoord.',
          ],
          example: {
            kind: 'faded',
            text: 'Week 6 bij een levensmiddelenfabriek. Je data laat zien dat de meeste planningswijzigingen uit het eigen wekelijkse productieoverleg van de sponsor komen: besluiten daar gooien de planning drie dagen vooruit om. Je presenteerde het twee weken geleden.\n\nSindsdien vroeg de sponsor twee keer om meer data, en afgelopen vrijdag zei hij: “Interessant, maar hier niet uitvoerbaar. Onze klanten zijn anders.” De teamleiders vragen je er niet meer naar.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'Herken de vorm: meer details, daarna onuitvoerbaarheid. De bevinding raakt zijn eigen overleg, dus controle en gezicht staan op het spel.\n\nVraag een halfuur met hem alleen. Benoem het neutraal: “Dit is de derde keer dat we teruggaan naar de data. Mijn gevoel is dat de conclusie ongemakkelijk is, omdat hij over jouw overleg gaat. Klopt dat?” Zwijg dan.\n\nAls hij antwoordt, geef hem de regie: “Hoe zou jij het willen testen? Bijvoorbeeld de planning vier weken lang twee dagen vooruit bevriezen, en jij bepaalt wat een uitzondering is.”',
          },
          ask: ['r5'],
        },
      ],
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
        {
          q: 'Welke vorm van weerstand hoort bij welke uitspraak?',
          kind: 'match',
          pairs: [
            ['“Nu even niet”', 'Tijd'],
            ['“Dat werkt hier niet”', 'Onuitvoerbaarheid'],
            ['“Zeg ons gewoon wat we moeten doen”', 'Aandringen op een oplossing'],
            ['Overal ja op zeggen, daarna niks doen', 'Meegaandheid'],
          ],
          why: '“Nu even niet” is tijd, “dat werkt hier niet” is onuitvoerbaarheid, “zeg ons gewoon wat we moeten doen” is aandringen op een oplossing en ja zeggen zonder iets te doen is meegaandheid.',
        },
        {
          q: 'Wat doe je volgens Block bij weerstand? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Herkennen welke vorm het is',
            'Nog een analyse leveren om hem te overtuigen',
            'Het in neutrale taal benoemen en dan zwijgen',
            'Het persoonlijk nemen en je methode verdedigen',
            'De klant echte keuzes geven in hoe hij de verandering invoert',
          ],
          answers: [
            'Herkennen welke vorm het is',
            'Het in neutrale taal benoemen en dan zwijgen',
            'De klant echte keuzes geven in hoe hij de verandering invoert',
          ],
          why: 'Je herkent de vorm, benoemt hem neutraal en zwijgt, en je geeft de klant echte keuzes. Nog een analyse leveren of het persoonlijk nemen lost de weerstand niet op.',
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
      parts: [
        {
          id: 'mess',
          title: 'Een warboel is geen puzzel',
          teach: [
            'In Humble Consulting (2016) schrijft Schein dat veel problemen van klanten een warboel (mess) zijn, geen puzzel. Een puzzel heeft één oplossing die je kunt vinden. Een warboel verandert steeds, heeft veel oorzaken en geen pasklare oplossing. Een diagnose door de expert met een voorschrift erachteraan mislukt dan vaak: de situatie verschuift terwijl jij je rapport schrijft.',
          ],
          why: [
            'Bij een puzzel blijven de stukjes liggen terwijl jij zoekt. Bij een warboel reageert de situatie op elke ingreep en op de tijd zelf, dus een momentopname veroudert snel.',
          ],
          simpler: [
            'Een legpuzzel ligt stil terwijl je zoekt. Een gezin met ruzie over geld, school en werk tegelijk beweegt mee met alles wat je zegt. Een warboel lijkt op dat gezin: je lost hem niet in één keer op, je beweegt mee en kijkt wat er gebeurt.',
          ],
          ask: ['r2'],
        },
        {
          id: 'levels',
          title: 'Twee niveaus van relatie',
          teach: [
            'Schein beschrijft niveaus van relaties. Een niveau 1-relatie (Level 1 relationship) is rolgebonden en zakelijk, met professionele afstand: de klassieke adviseur. Een niveau 2-relatie is persoonlijk: je ziet elkaar als hele mensen en bent open en vol vertrouwen.\n\nHij pleit ervoor niveau 2 vanaf het allereerste contact op te bouwen, omdat klanten je dan eerder vertellen wat er echt speelt.',
          ],
          why: [
            'Mensen praten openhartig tegen iemand die hen als mens ziet, niet als rol. Wat ze je dan vertellen, is vaak precies het stuk dat in een zakelijk gesprek wegblijft.',
          ],
          simpler: [
            'Tegen de kassamedewerker zeg je niets persoonlijks, tegen een goede collega wel. Dat is het verschil tussen een zakelijke en een persoonlijke relatie. Wat iemand je vertelt, hangt af van de vraag of hij je als mens ziet of als functie.',
          ],
          ask: ['r0'],
        },
        {
          id: 'how',
          title: 'Nederig vragen en kleine stappen',
          teach: [
            'Hoe bouw je een niveau 2-relatie? Personaliseren (personization): laat iets van jezelf zien en toon interesse in de ander als mens, niet alleen in zijn rol. En nederig vragen (humble inquiry): stel vragen waarop je het antwoord niet weet, uit echte nieuwsgierigheid. Schein vat de houding samen als de wil om te helpen, nieuwsgierigheid en zorg voor de ander.',
            'In plaats van een volledig plan stelt Schein de adaptieve stap (adaptive move) voor: een kleine stap die je samen zet, waarna je het effect bekijkt en de volgende kiest. In een warboel zijn gevolgen moeilijk te voorspellen, dus de stap zelf is de diagnose.',
          ],
          why: [
            'Een vraag die echt open is, laat de ander zijn eigen verhaal vertellen in plaats van het jouwe te bevestigen. Interesse in de mens maakt dat hij zich veilig genoeg voelt om dat te doen.',
            'In een warboel kun je het effect van een ingreep niet vooraf uitrekenen. Een kleine stap kost weinig als hij mislukt en levert veel informatie op, dus je leert sneller dan met een groot plan.',
          ],
          simpler: [
            'Wie een nieuw dorp ontdekt, kiest geen route op de kaart maar loopt een straat in en kijkt wat er is. Dan kiest hij de volgende straat. Dat is een adaptieve stap: samen een stukje lopen en kijken, in plaats van alles vooraf plannen.',
            'Een proefportie bij de bakker laat je zien of je het lekker vindt, voordat je een hele taart bestelt. Een kleine stap is zo’n proefportie: weinig risico, veel informatie. Daarna bepaal je samen of en hoe je verdergaat.',
          ],
          ask: ['r1', 'r4'],
        },
        {
          id: 'limits',
          title: 'De grenzen van niveau 2',
          teach: [
            'De grenzen: het bewijs bestaat vooral uit casusverhalen uit Scheins eigen praktijk. Een niveau 2-relatie kost tijd waar inkoop misschien niet voor betaalt. En nabijheid kan grenzen vervagen: slecht nieuws brengen is lastiger bij iemand die als een vriend voelt.\n\nBlijf dus persoonlijk en onafhankelijk tegelijk. Een scherpe vraag na een eerste gesprek: “Wat leerde ik over deze persoon, en niet alleen over het probleem?”',
          ],
          why: [
            'Hoe meer je om iemand geeft, hoe meer het kost om hem teleur te stellen. Daardoor ga je onbewust slecht nieuws uitstellen of verzachten, en dat is precies wat een onafhankelijk adviseur niet moet doen.',
          ],
          simpler: [
            'Een arts die ook een goede vriend is, vindt het moeilijk om je een slechte uitslag te geven. Nabijheid maakt eerlijk zijn zwaarder. Een adviseur met een persoonlijke band moet daarom extra bewaken dat hij nog onafhankelijk blijft.',
          ],
          example: {
            kind: 'faded',
            text: 'De directeur van een kunststofbedrijf met 220 medewerkers belt Vantage: “Onze prestatiecultuur is kapot. Kun je een KPI-systeem voor ons ontwerpen?” Een KPI is een kritieke prestatie-indicator (key performance indicator): een getal waarmee je de prestatie volgt. Volgende week heb je een eerste gesprek van 45 minuten.\n\nUit zijn toon vermoed je dat de KPI’s niet het echte probleem zijn: er vertrokken dit jaar twee directeuren, en de maandcijfers worden “besproken maar er gebeurt nooit iets mee”.',
            ask: 'Hoe voer je het eerste gesprek op de manier van Schein?',
            reveal: 'Verkoop geen KPI-systeem. Begin persoonlijk en nieuwsgierig: “Waarom bel je juist nu?” en “Wat heb je al geprobeerd?” Vertel kort waarom jij dit werk doet. Luister meer dan je praat.\n\nWaarschijnlijk hoor je een warboel: vertrokken directeuren, cijfers waar niemand eigenaar van is, een directeur die te veel alleen draagt.\n\nStel een adaptieve stap voor in plaats van een plan: “Laat mij je volgende twee maandoverleggen bijwonen als toeschouwer, en daarna praten we een halfuur over wat we allebei zagen.” Kies de volgende stap daarna samen.',
          },
          ask: ['r3', 'r5'],
        },
      ],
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
            'De klant gaat achterhouden wat er echt speelt',
          ],
          answer: 'Nabijheid kan slecht nieuws brengen lastiger maken',
          why: 'Persoonlijk zijn mag je je onafhankelijkheid niet kosten.',
        },
        {
          q: 'Welk begrip van Schein hoort bij welke beschrijving?',
          kind: 'match',
          pairs: [
            ['Personaliseren', 'Iets van jezelf laten zien en de ander als mens zien'],
            ['Nederig vragen', 'Vragen stellen waarop je het antwoord niet weet'],
            ['Adaptieve stap', 'Een kleine stap samen, daarna het effect bekijken'],
            [
              'Warboel',
              'Veranderend probleem met veel oorzaken, geen pasklare oplossing',
            ],
          ],
          why: 'Personaliseren is de ander als mens zien, nederig vragen is vragen uit echte nieuwsgierigheid, de adaptieve stap is een kleine gezamenlijke stap en een warboel is een veranderend probleem zonder pasklare oplossing.',
        },
        {
          q: 'Wat doe je in het eerste gesprek met de directeur, volgens de aanpak van Schein? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Vragen waarom hij juist nu belt en wat hij al heeft geprobeerd',
            'Meteen een KPI-systeem aanbieden, want dat vroeg hij',
            'Iets van jezelf laten zien en interesse tonen in hem als mens',
            'Een adaptieve stap voorstellen, zoals twee overleggen bijwonen',
          ],
          answers: [
            'Vragen waarom hij juist nu belt en wat hij al heeft geprobeerd',
            'Iets van jezelf laten zien en interesse tonen in hem als mens',
            'Een adaptieve stap voorstellen, zoals twee overleggen bijwonen',
          ],
          why: 'Je vraagt uit nieuwsgierigheid, laat iets van jezelf zien en stelt een kleine stap voor. Direct een KPI-systeem verkopen volgt de vraag letterlijk en laat de warboel liggen.',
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
      parts: [
        {
          id: 'independent',
          title: 'Onafhankelijk blijven',
          teach: [
            'Je advies is alleen iets waard als het onafhankelijk is: voor je advies krijg je van niemand anders geld dan van de klant. Een aanbrengfee (referral fee) is geld van een leverancier voor elke klant die je naar hem stuurt. Die breekt je onafhankelijkheid, want de klant kan niet meer zien of het je advies gebogen heeft.\n\nHeb je een band met een leverancier, een partner of een oud-werkgever, meld dat dan schriftelijk voordat je adviseert. Vooraf melden kost niets. Later betrapt worden kost je de klant en je naam.',
          ],
          why: [
            'Een klant kan in je hoofd niet kijken. Of je advies klopt of door geld gebogen is, kan hij alleen afleiden uit wat je hem vooraf vertelt, dus vertrouwen hangt aan openheid.',
          ],
          simpler: [
            'Een makelaar die voor jou een huis zoekt maar ook een bonus van de verkoper krijgt, kan niet meer zuiver adviseren. Je weet niet of hij het huis aanraadt omdat het past of omdat het hem iets oplevert. Daarom moet zo’n band vooraf op tafel.',
          ],
          ask: ['r0'],
        },
        {
          id: 'badnews',
          title: 'Slecht nieuws eerst aan de sponsor',
          teach: [
            'De klant vertellen wat hij niet wil horen: bereid het voor. Eerst de feiten, dan je conclusie, dan je advies. Zeg het eerst alleen tegen de sponsor, vóór welke groep dan ook.\n\nZo zeg je het: “Ik moet je iets vertellen wat je niet leuk gaat vinden. De data laat zien dat de planningstool niet de reden is van de vele afzeggingen; het materiaalproces wel. Ik vertel het je liever nu dan straks waar de directie bij zit.” Stop dan en laat hem reageren.',
          ],
          why: [
            'Wie slecht nieuws voor een groep hoort, moet tegelijk zijn gezicht redden en reageren. Onder vier ogen kan hij het eerst verwerken, dus hij luistert beter en blijft een bondgenoot.',
          ],
          simpler: [
            'Een arts vertelt een slechte uitslag in de spreekkamer, niet in de wachtkamer. Zo kan de patiënt schrikken, vragen stellen en bijkomen zonder dat anderen meekijken. Slecht nieuws voor een sponsor heeft diezelfde beschermde ruimte nodig.',
          ],
          ask: ['r1'],
        },
        {
          id: 'conflict',
          title: 'Belangenverstrengeling herkennen',
          teach: [
            'Belangenverstrengeling (conflict of interest) is een situatie waarin je eigen voordeel je advies kan buigen. Ze komt ook in stillere vormen voor. Voor twee concurrerende fabrikanten aan hetzelfde onderwerp werken. Ingehuurd worden om een al genomen besluit te “bevestigen”. Adviseren over een vervolgproject dat je zelf zou uitvoeren.\n\nDe test: zou je het prima vinden als de klant je redenering en je factuur naast elkaar legt? Zo niet, meld het of stap terug.',
            'Beroepsverenigingen leggen dit vast. De Ooa, de Nederlandse beroepsvereniging van organisatieadviseurs, heeft een gedragscode over onafhankelijkheid en vertrouwelijkheid, en grote klanten zetten hun eigen regels in het contract.\n\nWaar adviseurs verschillen: de een werkt een jaar lang niet voor een concurrent van een klant; de ander doet het wel, met gescheiden teams en duidelijke muren. Een scherpe vraag: “Zou ik hetzelfde adviseren als het me niks opleverde?”',
          ],
          why: [
            'Eigenbelang werkt vaak onbewust: je gelooft dat je eerlijk bent terwijl je keuzes naar je eigen voordeel buigen. Daarom helpt een test van buitenaf, zoals je redenering naast je factuur leggen.',
            'Een regel op papier werkt als een afspraak die je vooraf hebt gemaakt met je beroepsgroep. Dat maakt nee zeggen onder druk makkelijker, omdat het niet alleen jouw keuze is.',
          ],
          simpler: [
            'Een scheidsrechter die toevallig supporter is van een van de clubs kan nog zo eerlijk fluiten, het blijft verdacht. Daarom meldt hij het vooraf of laat hij de wedstrijd aan een ander. Belangenverstrengeling werkt zo: de schijn doet er net zo toe als de bedoeling.',
            'Een voetbalbond heeft regels over gokken door spelers, zodat niet elke speler zelf hoeft te beslissen waar de grens ligt. Een gedragscode doet dat voor adviseurs: ze noemt vooraf wat niet kan, zodat een nee onder druk makkelijker is.',
          ],
          ask: ['r2', 'r4'],
        },
        {
          id: 'secret',
          title: 'Vertrouwelijkheid',
          teach: [
            'Vertrouwelijkheid: wat je bij de ene klant leert, blijft daar. Deel lessen anoniem, nooit namen, getallen of documenten. Vraag toestemming voordat je een klant als case gebruikt, en laat ze de tekst zien.\n\nBij netbeheerders gelden ook regels voor netdata en beveiliging; vraag op dag één wat je waar mag opslaan.',
          ],
          why: [
            'Klanten delen alleen gevoelige informatie met iemand van wie ze verwachten dat hij die niet doorgeeft. Eén lek bij de een maakt de volgende klant terughoudend, ook als het om een ander bedrijf gaat.',
          ],
          simpler: [
            'Een kapper hoort veel, en vertelt de volgende klant niet wat de vorige zei. Zou hij het doen, dan vertelt niemand hem nog iets. Een adviseur zit in dezelfde positie: wat hij hoort bij de ene klant gaat niet naar de andere.',
          ],
          example: {
            kind: 'worked',
            text: 'Een plantdirecteur heeft Vantage ingehuurd om een nieuw rooster “uit te rollen” dat hij al heeft aangekondigd. Uit jouw analyse blijkt dat het zo’n 6% output kost op de bottlenecklijn, de lijn die de output van de hele fabriek begrenst, omdat de overdrachten tussen de diensten in het drukste uur vallen. Hij betaalt je factuur, en hij heeft je gevraagd volgende week bij de OR (de ondernemingsraad, gekozen door de medewerkers) “draagvlak voor het plan” te presenteren.\n\nWat je nu doet. Presenteer niets waar je zelf niet in gelooft, en overval hem ook niet. De OR moet instemmen met een nieuwe werktijdenregeling. Voert hij het zonder instemming in, dan kan het besluit nietig worden. Een gebrekkig plan dat als degelijk wordt verkocht, is dus ook voor hem een risico.\n\nVraag deze week een uur met hem alleen. Laat de data zien: de timing van de overdracht en de 6% verlies. Bied dan een uitweg: schuif de overdracht 45 minuten op, of laat de diensten op de bottleneck overlappen, en het rooster kan alsnog werken.\n\nZeg het gewoon: “Ik kan het plan presenteren met deze aanpassing. Ik kan het niet presenteren zoals het nu is en de OR vertellen dat het klopt.” Accepteert hij dat niet, dan kun je beter deze opdracht kwijtraken dan je naam.',
          },
          ask: ['r3', 'r5'],
        },
      ],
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
        {
          q: 'Welke situaties zijn belangenverstrengeling? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Voor twee concurrerende fabrikanten aan hetzelfde onderwerp werken',
            'Een vast bedrag rekenen voor je advies',
            'Ingehuurd worden om een al genomen besluit te bevestigen',
            'Een klant adviseren in een sector waar je veel van weet',
            'Adviseren over een vervolgproject dat je zelf zou uitvoeren',
          ],
          answers: [
            'Voor twee concurrerende fabrikanten aan hetzelfde onderwerp werken',
            'Ingehuurd worden om een al genomen besluit te bevestigen',
            'Adviseren over een vervolgproject dat je zelf zou uitvoeren',
          ],
          why: 'Voor twee concurrenten aan hetzelfde onderwerp werken, ingehuurd worden om een besluit te bevestigen en adviseren over een project dat je zelf uitvoert buigen je advies. Een vast bedrag of een klant in zijn eigen sector doen dat niet.',
        },
        {
          q: 'Zet de stappen met de plantdirecteur in de volgorde waarin je ze zet.',
          kind: 'order',
          items: ['Vraag een uur met hem alleen', 'Laat de data zien: timing van de overdracht en het verlies', 'Bied een uitweg, zoals de overdracht opschuiven', 'Zeg wat je wel en niet kunt presenteren'],
          why: 'Eerst een gesprek onder vier ogen, dan de data laten zien, dan een uitweg bieden, en tot slot zeggen wat je wel en niet kunt presenteren.',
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
      parts: [
        {
          id: 'personal',
          title: 'Persoonsgegevens en de AVG',
          teach: [
            'Je werkt met veel klantdata: productiecijfers, kosten, klantnamen en vaak persoonsgegevens (personal data). Dat is alles over een persoon die je kunt herkennen, zoals de stoptijden van een operator, de output van een planner of iemands verzuim.\n\nPersoonsgegevens vallen onder de AVG, de Algemene verordening gegevensbescherming (GDPR). Die geldt ook voor werkdata, niet alleen voor privézaken.',
            'Verwerk je persoonsgegevens in opdracht van de klant, dan blijft de klant meestal verantwoordelijk en werk jij voor hem. De AVG eist dan een verwerkersovereenkomst (processor agreement): wat je met de data mag, hoe je ze beschermt en wanneer je ze wist.\n\nVeel klanten vragen je ook een geheimhoudingsovereenkomst (NDA) te tekenen voor al hun informatie. Lees ze allebei vóór week 1, niet erna.',
          ],
          why: [
            'Een persoon verdient bescherming omdat gegevens over hem hem kunnen schaden: een lage score kan zijn baan raken. Daarom telt alles wat tot hem herleidbaar is, ook als het alleen uit werkcijfers bestaat.',
            'De klant bepaalt waarom en hoe de data worden gebruikt, dus hij blijft verantwoordelijk. Als jij namens hem werkt, moet hij kunnen aantonen dat jij er zorgvuldig mee omgaat, en dat leg je vast in een overeenkomst.',
          ],
          simpler: [
            'Een foto van een wachtrij is niet gevoelig, maar een foto waarop je een bekende herkent wel. Het gaat om herkenbaarheid. Stoptijden zonder naam zeggen niets over een persoon, stoptijden met naam wel, en dan gelden de strengere regels.',
            'Een loodgieter in jouw huis werkt onder jouw regels: hij mag niet in je laden snuffelen en moet de sleutel terugbrengen. Een verwerkersovereenkomst legt dat vast voor data: wat je ermee mag doen, hoe je ze bewaart en wanneer je ze teruggeeft.',
          ],
          ask: ['r0', 'r4'],
        },
        {
          id: 'minimum',
          title: 'Vraag minder data',
          teach: [
            'Dataminimalisatie (data minimisation): vraag alleen de data die je vraag nodig heeft. Om te zien of omstellingen de stops veroorzaken, heb je stops per dienst nodig, niet per operator met naam.\n\nHeb je toch detail nodig, dan is pseudonimiseren de route: vervang namen door codes zoals “operator A”. Bewaar data waar de afspraak zegt, meestal in de systemen van de klant, niet op je eigen laptop of in een gratis cloudtool, en wis ze aan het eind.',
          ],
          why: [
            'Data die je niet hebt, kan niet uitlekken of verkeerd gebruikt worden. Een code in plaats van een naam laat je toch patronen zien, terwijl de persoon niet direct herkenbaar is.',
          ],
          simpler: [
            'Wie een pakketje bezorgt, hoeft niet te weten wat erin zit, alleen het adres. Zo vraag je ook alleen de gegevens die je voor je vraag nodig hebt. Wat je niet hebt, kun je niet kwijtraken, en dat beschermt de klant en de mensen in de data.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'works',
          title: 'De ondernemingsraad en beveiliging',
          teach: [
            'Let ook op de OR, de ondernemingsraad: de gekozen medewerkersvertegenwoordiging. Een systeem dat prestaties van medewerkers kan volgen, of een regeling over het verwerken van personeelsgegevens, kan instemming van de OR vragen.\n\nVraag dus HR, voordat je een prestatiedashboard per persoon bouwt, of de OR erbij moet. Netbeheerders hebben daarnaast beveiligingsregels voor netdata; vraag dat op dag één.',
          ],
          why: [
            'Een systeem dat medewerkers volgt, verandert de machtsverhouding op de werkvloer. Daarom wil de wet dat hun vertegenwoordigers meebeslissen voordat het wordt ingevoerd.',
          ],
          simpler: [
            'Wil een winkel camera’s ophangen boven de kassa’s, dan bespreekt hij dat eerst met het personeel, omdat het hun werk beïnvloedt. Een dashboard met scores per medewerker werkt zo: eerst met de vertegenwoordigers praten voor je bouwt.',
          ],
          ask: ['r2'],
        },
        {
          id: 'share',
          title: 'Wat je later deelt',
          teach: [
            'Deel je later lessen, anonimiseer dan goed: in een kleine sector kan “een kabelfabrikant in Twente” de klant al verraden. En plak geen klantdata in een openbare AI-tool, tenzij de klant ermee heeft ingestemd.\n\nWaar mensen verschillen: sommige klanten willen dat alle data in huis blijft; andere accepteren een beveiligde gedeelde map. Een scherpe vraag: “Als dit bestand morgen uitlekt, wie wordt er dan geschaad?”',
          ],
          why: [
            'Een beschrijving is al herkenbaar als er maar weinig bedrijven aan voldoen. Een openbare AI-tool bewaart wat je invoert op een plek die de klant niet beheert, dus de controle is weg.',
          ],
          simpler: [
            'In een klein dorp weet iedereen wie bedoeld wordt met “de bakker met de rode auto”, ook zonder naam. Zo verraadt een te precieze beschrijving een klant in een kleine sector. En iets in een openbare tool plakken lijkt op een brief op straat laten liggen.',
          ],
          example: {
            kind: 'worked',
            text: 'Een levensmiddelenfabriek vraagt Vantage drie maanden stoplogboeken te analyseren “per operator, zodat we zien wie traag is”. Het bestand bevat namen, diensten en elke stop.\n\nDe namen maken dit persoonsgegevens, en een ranglijst per persoon lijkt op het volgen van prestaties. Je brengt het in voordat je begint: “Ik wil graag een verwerkersovereenkomst tekenen, en ik stel voor dat we eerst naar stops per dienst en per oorzaak kijken. Hebben we later toch individuele data nodig, dan pseudonimiseren we die en checken we met HR of de OR erbij moet.”\n\nDe plantmanager stemt in. Je werkt in de eigen omgeving van de klant. De analyse laat zien dat 70% van de stoptijd rond omstellingen valt, een procesprobleem, geen mensenprobleem. De vraag “wie is traag” verdwijnt, en daarmee ook de behoefte aan namen.',
          },
          ask: ['r5'],
        },
      ],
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
            'Alle beschikbare data vragen, zodat er later niets ontbreekt',
            'De data zo lang mogelijk bewaren, voor latere projecten',
          ],
          answer: 'Alleen de data vragen die je vraag nodig heeft',
          why: 'Minder persoonsgegevens betekent minder risico en minder regels om aan te voldoen.',
        },
        {
          q: 'Een klant wil een dashboard met de prestaties van elke operator op naam. Wat check je als eerste?',
          options: ['Of de data op de minuut ververst wordt', 'Of het dashboard genoeg detail per dienst toont', 'Of de OR er instemmingsrecht op heeft', 'Of IT het op een eigen server kan draaien'],
          answer: 'Of de OR er instemmingsrecht op heeft',
          why: 'Een systeem dat prestaties van medewerkers kan volgen, kan instemming van de OR vragen.',
        },
        {
          q: 'Waar bewaar je de data van een klant tijdens het project?',
          options: ['Op je eigen laptop, zodat je ook offline kunt werken', 'In een gratis cloudtool die makkelijk te delen is', 'In een mailmap, gesorteerd per klant', 'Waar afgesproken, bijvoorbeeld in de systemen van de klant'],
          answer: 'Waar afgesproken, bijvoorbeeld in de systemen van de klant',
          why: 'De verwerkersovereenkomst of NDA bepaalt waar data mag staan; privétools zijn een bekend lek.',
        },
        {
          q: 'Welk begrip hoort bij welke beschrijving?',
          kind: 'match',
          pairs: [
            ['Persoonsgegevens', 'Alles over een persoon die je kunt herkennen'],
            ['AVG', 'De Europese privacywet, ook voor werkdata'],
            ['Verwerkersovereenkomst', 'Legt vast wat je met de data van de klant mag'],
            ['Geheimhoudingsovereenkomst', 'Je tekent dat je alle informatie van de klant geheim houdt'],
          ],
          why: 'Persoonsgegevens zijn herkenbare gegevens over een persoon, de AVG is de privacywet, de verwerkersovereenkomst regelt wat je met de data mag, en een NDA houdt informatie geheim.',
        },
        {
          q: 'Welke dingen doet de adviseur goed in het stoplogboek-voorbeeld? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Vooraf een verwerkersovereenkomst tekenen', 'Een ranglijst per operator met naam bouwen', 'In de eigen omgeving van de klant werken', 'Het bestand op je eigen laptop meenemen'],
          answers: ['Vooraf een verwerkersovereenkomst tekenen', 'In de eigen omgeving van de klant werken'],
          why: 'Een verwerkersovereenkomst vooraf, eerst per dienst kijken en in de omgeving van de klant werken beperken de data en het risico. Een ranglijst per persoon bouwen lost de vraag niet beter op.',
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
      parts: [
        {
          id: 'what',
          title: 'Wat een dilemma is',
          teach: [
            'Een ethisch dilemma is een keuze waarin twee legitieme waarden botsen: loyaliteit aan de sponsor tegenover eerlijkheid naar het team, snel helpen tegenover onafhankelijk blijven. Geen optie is schoon. Regels beslissen dat zelden, dus je hebt een manier nodig om het te doordenken.\n\nIets wat gewoon fout is, zoals data vervalsen, is geen dilemma. Dat doe je simpelweg niet.',
          ],
          why: [
            'Bij een dilemma wint elke keuze iets en kost iets, omdat beide waarden terecht zijn. Daarom lost een regel het niet op: je moet kiezen welk verlies je het best kunt verdedigen.',
          ],
          simpler: [
            'Je belooft een vriend te helpen verhuizen en je kind wordt die dag ziek. Beide verplichtingen zijn terecht, en kiezen voor het ene kost je iets bij het andere. Zo’n keuze is een dilemma. Geld uit de kassa nemen is dat niet: dat doe je gewoon niet.',
          ],
          ask: ['r4'],
        },
        {
          id: 'steps',
          title: 'Vier stappen om te doordenken',
          teach: [
            'Vier stappen. Benoem het dilemma in één zin. Zet op een rij wie erdoor geraakt wordt: de sponsor, de medewerkers, een andere klant, jij. Zoek minstens drie opties, niet alleen ja of nee.\n\nToets dan elke optie. Kan ik het uitleggen aan wie het hardst geraakt wordt? De krantentest (newspaper test): zou ik het rustig in de krant van morgen kunnen lezen? En de factuurtest: kan de klant mijn redenering naast mijn factuur leggen? Beslis, en schrijf op waarom.',
          ],
          why: [
            'Onder druk zie je maar twee uitwegen, ja of nee. Eén zin dwingt je scherp te zijn, en een lijst van geraakten laat zien wie je vergeet. Drie opties breken de tweedeling open.',
          ],
          simpler: [
            'Wie in een lastige keuze zit, schrijft op een papier: wat is het probleem, wie raakt het, wat kan ik doen? Op papier zie je meer opties dan in je hoofd. Daarna vraag je: kan ik dit uitleggen aan wie het hardst geraakt wordt? Die vraag is de toets.',
          ],
          ask: ['r0', 'r5'],
        },
        {
          id: 'cases',
          title: 'Veelvoorkomende gevallen',
          teach: [
            'De sponsor vraagt welke teamleider weg moet: je bent niet ingehuurd om mensen te beoordelen, dus zeg dat en beschrijf wat de rollen vragen. Een leverancier die je misschien aanraadt, biedt relatiegeschenken (hospitality) aan, zoals kaartjes voor een wedstrijd of een diner: sla ze af zolang het advies loopt.\n\nJe ziet een veiligheidsregel overtreden worden: dat is geen dilemma. Je grijpt in en meldt het.',
            'Stillere gevallen: een succesfee die een hoog besparingscijfer beloont dat je zelf helpt berekenen; een concurrent van je klant die hetzelfde project wil; gevraagd worden een besluit opener te presenteren dan het is.\n\nMeld het in elk geval vroeg en geef de klant een echte keuze.',
          ],
          why: [
            'Een geschenk schept een gevoel van verplichting, ook als je het niet wilt. Dat werkt onbewust, dus de enige veilige tijd om iets aan te nemen is nadat je advies is afgelopen.',
            'Stille gevallen worden pas een probleem als ze later opduiken. Vroeg melden geeft de klant de kans om mee te beslissen, in plaats van achteraf te ontdekken dat je iets verzweeg.',
          ],
          simpler: [
            'Een leraar die een cadeau van een leerling aanneemt vlak voor het cijfer, is niet meer onbevangen, ook al zegt hij van wel. Daarom wijst hij het af of wacht tot na de beoordeling. Een adviseur doet hetzelfde met kaartjes of een diner.',
            'Een stille fout in je boekhouding wordt groter als je hem verzwijgt en kleiner als je hem meteen meldt. Zo ook bij belangen: noem ze vroeg, dan beslist de klant mee. Wie wacht, laat de klant achteraf pas weten dat er iets was.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'peer',
          title: 'Praat met een vakgenoot',
          teach: [
            'Praat met een vakgenoot voordat je beslist. Intervisie (peer consultation) is een gestructureerd gesprek met collega-adviseurs over een casus. Het legt blinde vlekken bloot en de verhalen die we onszelf vertellen. Beroepsverenigingen zoals de Ooa, de Nederlandse beroepsvereniging van organisatieadviseurs, stimuleren het.\n\nWaar mensen verschillen: de een wil gedetailleerde regels voor elk geval; de ander zegt dat oordeelsvermogen niet op papier past. Een scherpe vraag: “Welke optie zou ik kiezen als iedereen kon meekijken?”',
          ],
          why: [
            'Hardop uitleggen dwingt je je redenering ordelijk te maken, en een ander ziet wat jij door je eigen belang niet ziet. Je eigen verhaal klinkt vanbinnen altijd redelijker dan vanbuiten.',
          ],
          simpler: [
            'Wie een tekst schrijft, ziet zijn eigen fouten niet meer en laat hem door een ander lezen. Die ziet direct wat jij overleest. Een collega bij een ethische keuze doet hetzelfde: hij ziet het gat in je redenering dat jij zelf niet meer ziet.',
          ],
          example: {
            kind: 'faded',
            text: 'Week 9 bij een kunststoffabriek. De plantdirecteur vraagt je bij de koffie: “Onder ons, welke van mijn drie teamleiders moet ik houden na de reorganisatie? Jij hebt ze zien werken.”\n\nDe teamleiders zijn twee maanden open tegen je geweest, ook over hun twijfels. Je opdracht gaat over omsteltijden, niet over mensen. De directeur betaalt je factuur en zou je opdracht kunnen verlengen.',
            ask: 'Wat zou jij doen?',
            reveal: 'Benoem het dilemma: loyaliteit aan de directeur die je inhuurde tegenover het vertrouwen van de teamleiders die zich voor je openstelden.\n\nOpties: botweg weigeren; hem in vertrouwen je ranglijst geven; beschrijven wat de nieuwe rollen vragen en wat je zag in het gezamenlijke werk, en de teamleiders vertellen wat je deelt; een goede beoordeling via HR aanraden.\n\nToets: kun je een geheime ranglijst uitleggen aan de teamleiders? Nee. Kies de derde en vierde optie samen: “Ik ben niet ingehuurd om mensen te beoordelen, en ze spraken me in vertrouwen. Ik kan beschrijven wat de rollen vragen en wat op de vloer werkte, en voorstellen hoe HR het eerlijk kan beoordelen.”',
          },
          ask: ['r2'],
        },
      ],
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
        {
          q: 'Welke situaties zijn een echt dilemma, waarin twee goede waarden botsen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Loyaliteit aan de sponsor tegenover eerlijkheid naar het team',
            'Data vervalsen om de sponsor tevreden te houden',
            'Snel helpen tegenover onafhankelijk blijven',
            'Een fout in je eigen rekenwerk verzwijgen',
          ],
          answers: [
            'Loyaliteit aan de sponsor tegenover eerlijkheid naar het team',
            'Snel helpen tegenover onafhankelijk blijven',
          ],
          why: 'Loyaliteit tegenover eerlijkheid en snel helpen tegenover onafhankelijk blijven zijn dilemma’s. Data vervalsen of een fout verzwijgen is gewoon fout, dus geen dilemma.',
        },
        {
          q: 'Zet de vier stappen voor een ethisch dilemma in de goede volgorde.',
          kind: 'order',
          items: ['Benoem het dilemma in één zin', 'Zet op een rij wie erdoor geraakt wordt', 'Zoek minstens drie opties', 'Toets elke optie en beslis, met opgeschreven reden'],
          why: 'Eerst het dilemma in één zin benoemen, dan op een rij zetten wie geraakt wordt, dan minstens drie opties zoeken, en dan elke optie toetsen en beslissen.',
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
      parts: [
        {
          id: 'when',
          title: 'Wanneer je terugtreedt',
          teach: [
            'Soms is de juiste ethische keuze de opdracht te beëindigen: terugtreden (withdrawal). Typische redenen: de klant blijft eisen dat je data verkeerd voorstelt, je rapport wordt gebruikt om een besluit te rechtvaardigen dat je bewijs tegenspreekt, of je kunt geen waarde meer toevoegen.\n\nEen project stoppen om zakelijke redenen is iets anders. Hier gaat het om jou die eruit stapt.',
          ],
          why: [
            'Je naam en je oordeel zijn wat een klant koopt. Moet je instaan voor iets wat niet klopt, dan beschadig je dat voor alle klanten, en dan kost weggaan minder dan blijven.',
          ],
          simpler: [
            'Een accountant die zijn handtekening onder een jaarrekening moet zetten die niet klopt, weigert. Zijn handtekening is zijn waarde. Een adviseur zet zijn naam onder een rapport. Moet hij iets verdedigen wat de data tegenspreekt, dan stapt hij liever uit de opdracht.',
          ],
          ask: ['r4'],
        },
        {
          id: 'steps',
          title: 'Terugtreden is de laatste stap',
          teach: [
            'Terugtreden is de laatste stap, niet de eerste. Breng het eerst onder vier ogen in bij de sponsor. Zet je zorg feitelijk op papier. Bied een alternatief waar je wel achter staat. Geef een redelijk moment om te beslissen.\n\nPraat met een vakgenoot vóór de laatste stap. De meeste conflicten eindigen eerder, omdat een helder, rustig “Dit kan ik niet tekenen; dat wel” vaak genoeg is.',
          ],
          why: [
            'Een sponsor die onder vier ogen een uitweg krijgt, hoeft geen gezicht te verliezen en kan bijdraaien. Schriftelijk vastleggen maakt het serieus en laat later zien wat je wanneer hebt gezegd.',
          ],
          simpler: [
            'Wie een slecht werkende collega wil laten gaan, praat eerst met hem, legt dan op papier vast wat er mis is en geeft kans tot verbetering. Pas dan komt ontslag. Terugtreden uit een opdracht volgt dezelfde trap: eerst gesprek, dan schrijven, dan pas weggaan.',
          ],
          ask: ['r0'],
        },
        {
          id: 'leave',
          title: 'Hoe je weggaat',
          teach: [
            'Treed je toch terug, kijk dan naar de opzegclausule (termination clause) in je contract: de opzegtermijn en wat je krijgt voor verricht werk. Draag over wat je hebt, zodat de klant niets kwijtraakt. Schrijf een korte, feitelijke brief, zonder beschuldigingen.\n\nDe vertrouwelijkheid loopt door nadat je weg bent. Geen publieke ruzie, geen verhalen op de volgende netwerkbijeenkomst.',
          ],
          why: [
            'De klant heeft niets gedaan om jouw vertrek te verdienen als het werk verloren gaat. Overdracht beperkt de schade voor hem, en feitelijk blijven beschermt jouw naam als hij het verhaal later vertelt.',
          ],
          simpler: [
            'Wie uit een huurhuis vertrekt, houdt zich aan de opzegtermijn, laat het huis netjes achter en praat daarna niet slecht over de verhuurder. Zo laat je een deur open. Een adviseur die terugtreedt, draagt zijn werk over en blijft vertrouwelijk.',
          ],
          ask: ['r2'],
        },
        {
          id: 'codes',
          title: 'Beroepscodes en titels',
          teach: [
            'Beroepscodes helpen je de lijn te houden. In Nederland heeft de Ooa, de beroepsvereniging van organisatieadviseurs, een gedragscode (code of conduct) en een tuchtregeling. Ook biedt ze de internationale titel Certified Management Consultant (CMC) aan, in Nederland gecertificeerd door de instelling CIIO.\n\nLidmaatschap is vrijwillig: anders dan advocaat of registeraccountant is organisatieadviseur geen beschermde titel. Kijk voor de actuele code op ooa.nl.',
          ],
          why: [
            'Een beschermde titel hangt aan een wet, een vrijwillige code aan de wil van het beroep zelf. Zonder wettelijke dwang werkt de code vooral via reputatie en onderlinge afspraken.',
          ],
          simpler: [
            'Een huisarts mag zich pas zo noemen met een diploma en registratie. Wie zich coach noemt, hoeft niets te bewijzen. Organisatieadviseur lijkt op dat tweede: iedereen mag het zeggen. Een gedragscode is dan het bewijs dat je je vrijwillig aan regels bindt.',
          ],
          ask: ['r1'],
        },
        {
          id: 'protect',
          title: 'Bescherm jezelf',
          teach: [
            'Bescherm ook jezelf. Een beroepsaansprakelijkheidsverzekering (professional liability insurance) dekt claims voor fouten in je advies. Een aansprakelijkheidsbeperking (liability cap) in je algemene voorwaarden begrenst wat een klant kan claimen, vaak tot het honorarium van de opdracht.\n\nWaar mensen verschillen: de een stapt vroeg op om zijn naam te beschermen; de ander blijft langer om de schade voor de klant te beperken. Een scherpe vraag: “Wat zou ik moeten tekenen dat ik niet kan verdedigen?”',
          ],
          why: [
            'Eén grote claim kan een eenmanszaak om zeep helpen, ook bij een kleine fout. Een verzekering en een plafond maken de uitkomst van een fout begrensd en voorspelbaar.',
          ],
          simpler: [
            'Een fietser met een aansprakelijkheidsverzekering weet dat een ongeluk niet al het spaargeld kost. Een verzekering en een plafond in de voorwaarden doen dat voor een adviseur: de schade van één fout blijft beperkt, en je kunt rustig blijven werken.',
          ],
          example: {
            kind: 'faded',
            text: 'Week 10 bij een netbeheerder. Je diagnose laat zien dat de aannemer in het veld zo’n derde van de afgezegde klussen veroorzaakt. De sponsor wil je rapport gebruiken om juist die aannemer de hele veldplanning te geven. Hij vraagt je dat hoofdstuk te schrappen: “Anders zoek ik een adviseur die wat flexibeler is.”\n\nJe contract heeft een opzegtermijn van 30 dagen en betaling voor gewerkte dagen. Twaalf van de 20 dagen zijn gedaan.',
            ask: 'Wat zou jij doen?',
            reveal: 'Eerst de stappen: vraag een uur met hem alleen, laat de data zien, bied een feitelijke formulering die ook de recente verbetering van de aannemer noemt. Zet je standpunt op papier.\n\nBlijft hij erbij: praat met een vakgenoot, en treed dan terug. Een korte brief: “Ik kan het rapport niet leveren zonder dit hoofdstuk.” Zeg op volgens het contract, draag de data en de gedane analyse over, factureer de twaalf gewerkte dagen.\n\nHoud daarna alles vertrouwelijk. De laatste acht dagen werk kwijtraken kost minder dan een rapport met jouw naam erop dat je niet kunt verdedigen.',
          },
          ask: ['r3', 'r5'],
        },
      ],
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
        {
          q: 'Welke redenen zijn een goede grond om terug te treden? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De klant blijft eisen dat je data verkeerd voorstelt',
            'De sponsor is het oneens met een van je bevindingen',
            'Je rapport wordt gebruikt voor een besluit dat je bewijs tegenspreekt',
            'Het project loopt een week achter op schema',
            'Je kunt geen waarde meer toevoegen',
          ],
          answers: [
            'De klant blijft eisen dat je data verkeerd voorstelt',
            'Je rapport wordt gebruikt voor een besluit dat je bewijs tegenspreekt',
            'Je kunt geen waarde meer toevoegen',
          ],
          why: 'Data verkeerd voorstellen, een rapport misbruiken tegen je eigen bewijs en geen waarde meer kunnen toevoegen zijn gronden. Een bevinding waar de sponsor het niet mee eens is of een week achterstand zijn dat niet.',
        },
        {
          q: 'Zet de stappen van terugtreden in de goede volgorde.',
          kind: 'order',
          items: ['Breng het onder vier ogen in bij de sponsor', 'Zet je zorg feitelijk op papier', 'Praat met een vakgenoot', 'Zeg op volgens de opzegclausule', 'Draag het gedane werk over'],
          why: 'Eerst onder vier ogen met de sponsor, dan je zorg op papier, dan een vakgenoot, dan opzeggen volgens het contract, en tot slot het gedane werk overdragen.',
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
      parts: [
        {
          id: 'source',
          title: 'Waar nieuw werk vandaan komt',
          teach: [
            'Een klantrelatie is een klantorganisatie waar je langere tijd mee werkt, over meerdere projecten en mensen. Die laten groeien is geen verkopen: het is het werk zo goed en zo zichtbaar doen dat het volgende probleem vanzelf naar je toe komt.\n\nEen tweede project bij een klant die je kent, kost een paar uur praten. Een nieuwe klant kan maanden aan gesprekken en offertes kosten. Daarom halen de meeste gevestigde adviseurs het grootste deel van hun werk bij mensen die hen al kennen.',
            'De andere bron is een doorverwijzing (referral): een klant die een collega elders zegt “bel haar maar”. Die komen van resultaten die mensen in één zin kunnen navertellen, dus geef ze die zin: “afzeggingen van 14% naar 9%”.\n\nWat misgaat: verdwijnen na de laatste factuur, of in elk overleg iets verkopen.',
          ],
          why: [
            'Een klant die je werk al kent, hoeft niet meer te raden of je goed bent. Dat bespaart hem zoeken en jou verkopen, dus het volgende project is voor beide kanten goedkoper.',
            'Mensen bevelen alleen iets aan wat ze eenvoudig kunnen navertellen. Een resultaat in één zin is zo makkelijk door te geven dat het vanzelf rondgaat.',
          ],
          simpler: [
            'Een bakker die je kent, kies je weer zonder rond te vragen. Een nieuwe bakker kost moeite om uit te zoeken. Een tweede project bij een bekende klant werkt zo: het kost een paar uur praten, een nieuwe klant kost maanden gesprekken.',
            'Je raadt een restaurant aan met een zin die blijft hangen: de lekkerste pasta van de stad. Zo wordt een adviseur doorverteld: met een resultaat in één zin dat een klant makkelijk aan een collega kan navertellen.',
          ],
          ask: ['r4'],
        },
        {
          id: 'followup',
          title: 'Opvolging na het project',
          teach: [
            'Zorg voor opvolging (follow-up) als het project klaar is: een belletje na 3 maanden en een bezoek na 6. “Hoe houdt het afzegpercentage zich? Zakt er iets terug?” Geen factuur, geen pitch.\n\nHet beschermt het resultaat, en het is vaak het moment waarop klanten het volgende probleem noemen: “Nu de planning loopt, is ons magazijn een puinhoop.” Jij hoorde het als eerste.',
          ],
          why: [
            'Een resultaat dat niemand onderhoudt, zakt vaak terug naar de oude gewoonte. Kijken na een tijd beschermt het werk, en de klant merkt dat het je om hem gaat en niet om de factuur.',
          ],
          simpler: [
            'Een tuinman die na het planten nog eens langskomt om te kijken of alles aanslaat, laat zien dat het hem om de tuin gaat. Dat is opvolging: kijken of het resultaat blijft, zonder factuur. En vaak vertelt de eigenaar dan wat hij nog wil.',
          ],
          ask: ['r1'],
        },
        {
          id: 'adjacent',
          title: 'Een aangrenzend probleem inbrengen',
          teach: [
            'Een aangrenzend probleem ligt dicht bij wat je oploste en zag je tijdens het werk, zoals de onderhoudsachterstand (wachtende reparaties) achter de lijnstops, of de slechte data achter de planningsproblemen. Het is de eerlijke route naar meer werk.\n\nNoteer ze, en breng ze één keer in, meestal bij de afsluiting, het laatste overleg waarin je de resultaten overdraagt: “Twee dingen die ik buiten onze scope zag en die je moet weten.” Laat de klant dan beslissen of hij hulp wil, en van wie.',
          ],
          why: [
            'Je ziet tijdens het werk dingen die de klant vanuit zijn drukte niet ziet. Eén keer noemen bij de afsluiting voelt als een dienst, terwijl steeds aandringen op een verkooppraatje lijkt.',
          ],
          simpler: [
            'Een loodgieter die een kapotte kraan repareert en ziet dat een buis verderop roest, zegt dat één keer en laat jou beslissen. Dat is geen verkoop maar hulp. Een aangrenzend probleem werkt zo: gezien tijdens het werk, eenmaal genoemd.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'broaden',
          title: 'Meer mensen kennen',
          teach: [
            'Verbreed de relaties. Ken je alleen de sponsor, dan stopt de klantrelatie als zij van baan wisselt. Bouw echt contact op met twee of drie anderen: de controller die de cijfers bewaakt, de lijnmanager die de opbrengst moet waarmaken, de IT-lead. Niet met lunches, maar door in het project nuttig voor ze te zijn.\n\nEn als iemand met wie je werkte naar een ander bedrijf gaat, feliciteer hem: daar komt je volgende klant vaak vandaan.',
          ],
          why: [
            'Een relatie met alleen de sponsor is zo sterk als haar baan. Elk extra contact is een tweede draad die blijft hangen als de eerste knapt, en nuttig zijn in het project bouwt die draad op.',
          ],
          simpler: [
            'Een brug op één pijler stort in als die pijler wegvalt. Met meer pijlers blijft hij staan. Zo is een klantrelatie met meerdere mensen sterker dan een met alleen de sponsor: als één persoon vertrekt, bestaan de andere contacten nog.',
          ],
          example: {
            kind: 'worked',
            text: 'Vantage sloot in juni een succesvol project af bij een levensmiddelenproducent: omsteltijden (de tijd om een lijn om te bouwen naar het volgende product) 40% korter. Sindsdien niks. Het is nu oktober.\n\nJe sponsor, de operationeel manager, is net gepromoveerd tot plantdirecteur. Tijdens het project zag je dat hun onderhoud vooral reactief is: pas repareren als iets kapot is. Zo’n 60% van de onderhoudsuren gaat naar storingen.\n\nWat je nu doet. Feliciteer haar persoonlijk met de promotie en vraag haar voor een kop koffie, niet voor een afspraak. Begin bij het oude resultaat: “Hoe houden de omstellingen zich?” Zijn ze teruggezakt, bied dan een uurtje hulp aan, gratis.\n\nDan, als het moment goed is: “Toen we aan de lijnen werkten, zag ik dat zo’n 60% van de onderhoudsuren naar storingen gaat. Staat dat nu op je lijstje?” Neem geen offerte mee. Heeft ze interesse, stel dan een korte diagnose voor, net als de vorige keer. En leer de nieuwe operationeel manager kennen die haar oude baan heeft overgenomen.',
          },
          ask: ['r2', 'r5'],
        },
      ],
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
        {
          q: 'Waarom is een tweede project bij een bekende klant aantrekkelijker dan een nieuwe klant zoeken? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Een tweede project kost een paar uur praten',
            'Een bestaande klant vergelijkt je niet met anderen',
            'De klant kent je werk al',
            'Een tweede project is meestal groter dan het eerste',
            'Een nieuwe klant kost maanden aan gesprekken en offertes',
          ],
          answers: ['Een tweede project kost een paar uur praten', 'De klant kent je werk al', 'Een nieuwe klant kost maanden aan gesprekken en offertes'],
          why: 'Een tweede project kost een paar uur praten, de klant kent je werk al, en een nieuwe klant kost maanden aan gesprekken en offertes. Resultaat laten zien blijft nodig bij elke klant.',
        },
        {
          q: 'Zet de stappen van de directeur-in-spe uit het voorbeeld in volgorde.',
          kind: 'order',
          items: ['Feliciteer haar en vraag haar voor een koffie', 'Vraag hoe de omstellingen zich houden', 'Noem het onderhoudsprobleem dat je zag', 'Stel bij interesse een korte diagnose voor'],
          why: 'Eerst feliciteren en koffie, dan het oude resultaat bespreken, dan het aangrenzende probleem noemen, en pas bij interesse een korte diagnose voorstellen.',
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
      parts: [
        {
          id: 'capacity',
          title: 'Reken je capaciteit uit',
          teach: [
            'Reken eerst je capaciteit uit. Na vakantie, feestdagen en ziekte blijven er zo’n 200 werkdagen over. Acquisitie (nieuw werk zoeken), administratie, schrijven en bijleren kosten 30 tot 40%. Dan houd je 120 tot 140 declarabele dagen over, de dagen die een klant betaalt: een bezettingsgraad van 60 tot 70%.\n\nBij € 1.200 per dag en 130 dagen is je omzet € 156k, vóór kosten en belasting. Reken de eerste jaren op minder. Het betekent ook: drie of vier klanten tegelijk, geen acht.',
          ],
          why: [
            'Een dag acquireren, een offerte schrijven of bijleren brengt niets op die dag maar is nodig om werk te houden. Daardoor staat maar een deel van je werkdagen op een factuur.',
          ],
          simpler: [
            'Een taxichauffeur rijdt niet de hele dag met een klant: hij wacht, tankt en boekt ritten. Hij verdient alleen op de gereden ritten. Een adviseur verdient ook alleen op de declarabele dagen, niet op alle werkdagen.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'position',
          title: 'Kies voor wie je er bent',
          teach: [
            'Positionering is kiezen voor wie je er bent: “Ik help netbeheerders en fabrikanten hun prestatiecijfers om te zetten in sturing waar het management op handelt.”\n\nSmal voelt riskant, maar een smalle positie is makkelijker te onthouden en door te vertellen. Een plantdirecteur onthoudt geen “adviseur”; hij onthoudt “degene die ons afzegpercentage omlaag kreeg”.',
          ],
          why: [
            'Mensen onthouden een scherp beeld en vergeten een breed. Wie de klant één zin geeft, wordt doorverteld; wie alles doet, blijft een naam zonder gezicht.',
          ],
          simpler: [
            'Een restaurant dat bekend is om één gerecht wordt aanbevolen, een restaurant dat alles serveert niet. Een smalle positie werkt zo: mensen weten meteen waarvoor ze je moeten bellen, en vertellen dat door.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'cases',
          title: 'Een case van één A4',
          teach: [
            'Een case (case history) is je sterkste materiaal. Eén A4 per case: de situatie in getallen, wat je deed, het resultaat in getallen, en een zin van de klant, met toestemming. “Afzeggingen van 14% naar 9% in zes maanden.”\n\nDrie stevige cases zijn beter dan een website vol diensten. Verzamel de getallen en de toestemming bij de afsluiting; later is te laat.',
          ],
          why: [
            'Een getal ervoor en erna overtuigt omdat het geen mening is. Een zin van de klant voegt iemand toe zonder belang bij jouw verkoop, en dat maakt het geloofwaardig.',
          ],
          simpler: [
            'Een verbouwer laat foto’s van voor en na zien, plus een bericht van de bewoner. Je gelooft het meteen, omdat je het ziet en omdat iemand anders het zegt. Een case van één A4 is zo’n voor-en-nafoto in woorden.',
          ],
          ask: ['r2', 'c2'],
        },
        {
          id: 'network',
          title: 'Netwerk en pijplijn',
          teach: [
            'Bouw je netwerk bewust op: oud-collega’s, klanten die verder zijn gegaan, twee of drie partners die werk naar jou doorsturen en jij naar hen.\n\nHoud dan je pijplijn (pipeline) in de gaten: de gesprekken en offertes die werk gaan worden. Is je hitrate, het deel van je offertes dat werk wordt, één op de drie en heb je zes projecten per jaar nodig, dan heb je zo’n 18 offertes nodig. Houd het maandelijks bij; zakt het, dan komen de lege maanden ongeveer een kwartaal later.',
          ],
          why: [
            'Wat je nu in de pijplijn stopt, betaalt pas maanden later. Een dip in offertes merk je dus pas in je agenda als het al te laat is, daarom reken je vooruit.',
          ],
          simpler: [
            'Een boer die vandaag zaait, oogst pas over maanden. Zaait hij te weinig, dan merkt hij dat pas bij de oogst. Zo is het met offertes: wat je nu schrijft, geeft pas later werk, dus je moet er ruim van tevoren mee rekenen.',
          ],
          ask: ['r1', 'c3'],
        },
        {
          id: 'no',
          title: 'Nee zeggen tegen verkeerd werk',
          teach: [
            'Zeg nee tegen het verkeerde werk: buiten je positie, een sponsor die bevestiging wil in plaats van verandering, of een prijs die alleen werkt als alles meezit. Zo zeg je het: “Hier ben ik niet het sterkst in; ik raad je iemand aan die dat wel is.”\n\nEen verkeerd project kost niet alleen de dagen, maar ook de case die je in die tijd had kunnen bouwen. Een scherpe vraag voordat je ja zegt: “Wordt dit een case die ik wil vertellen?”',
          ],
          why: [
            'Een verkeerd project bezet dagen die je aan goed werk had kunnen besteden en levert geen case op waarmee je verder komt. Nee zeggen beschermt dus je positie op de lange termijn.',
          ],
          simpler: [
            'Een winkel die elk product aanneemt, wordt een rommelwinkel. Wie nee zegt tegen wat niet past, houdt een duidelijke naam. Een adviseur beschermt zo zijn positie en de ruimte voor werk dat hem verder helpt.',
          ],
          example: {
            kind: 'worked',
            text: 'Je eerste jaar als Vantage. Je hebt voor de komende zes maanden 60 declarabele dagen geboekt, bij twee klanten.\n\nEen groot ingenieursbureau biedt je 100 dagen onderaanneming aan, werk onder hun contract met de eindklant, tegen € 850 per dag, voor algemene projectadministratie bij een IT-migratie in het komende jaar. Een netbeheerder waar je heel graag voor wilt werken, heeft het over een diagnose over drie maanden, misschien 15 dagen à € 1.200.\n\nZo weeg je het af. Reken het uit. De onderaanneming is € 85.000 en vult je agenda: vaste inkomsten, maar tegen € 850, buiten je positie, en met bijna geen ruimte meer voor de netbeheerder of voor acquisitie. Met 60 dagen al geboekt maken 100 extra er 160 binnen ongeveer een jaar, meer dan de 120 tot 140 die je echt kunt declareren, en zonder tijd om cases te bouwen.\n\nOpties: onderhandel het omlaag, bijvoorbeeld twee dagen per week gedurende vier maanden, zo’n 35 dagen of € 29.750, dan blijft er ruimte voor de diagnose en je netwerk. Of zeg nee en steek de tijd in het binnenhalen van de netbeheerder. Is het geld krap, dan is de halve deal het eerlijke midden. Hoe dan ook: besluit op je positie, niet alleen op je agenda.',
          },
          ask: ['r4', 'r5'],
        },
      ],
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
        {
          q: 'Wanneer zeg je nee tegen een opdracht? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Het werk valt buiten je positie', 'De klant is groot en heeft een bekende naam', 'De sponsor wil bevestiging in plaats van verandering', 'De prijs werkt bij een perfect verloop'],
          answers: ['Het werk valt buiten je positie', 'De sponsor wil bevestiging in plaats van verandering', 'De prijs werkt bij een perfect verloop'],
          why: 'Buiten je positie, een sponsor die bevestiging wil en een prijs die alleen werkt als alles meezit zijn redenen. Een krappe agenda alleen is dat niet automatisch: besluit op je positie.',
        },
        {
          q: 'In het voorbeeld heb je al 60 dagen geboekt en biedt een ingenieursbureau 100 dagen aan. Waarom is dat een probleem?',
          options: [
            'Een onderaanneming is bij wet niet toegestaan',
            'Je zou voor een groot bureau werken in plaats van voor een klein bureau',
            'Samen zijn het 160 dagen, meer dan de 120 tot 140 die je kunt declareren',
            'Dagen onderaanneming zijn geen declarabele dagen',
          ],
          answer: 'Samen zijn het 160 dagen, meer dan de 120 tot 140 die je kunt declareren',
          why: 'Samen zijn het 160 dagen binnen ongeveer een jaar, meer dan de 120 tot 140 die je kunt declareren, en dan is er geen tijd meer voor acquisitie of cases.',
        },
      ],
      practice: [
        {
          q: 'Een collega zegt dat hij 200 dagen per jaar factureert, want zo veel werkt hij. Wat mist hij in zijn rekensom?',
          options: [
            'Feestdagen en vakantie tellen niet als werkdagen',
            'Acquisitie en administratie kosten dagen die niet declarabel zijn',
            'Een zelfstandige maakt meer dagen dan een werknemer',
            'Zijn dagtarief is te laag voor 200 dagen',
          ],
          answer: 'Acquisitie en administratie kosten dagen die niet declarabel zijn',
          why: 'Acquisitie, administratie, schrijven en bijleren kosten 30 tot 40% van zijn werkdagen, dus een deel van die 200 dagen is niet declarabel.',
        },
        {
          q: 'Welke zin is de beste positionering voor een nieuwe praktijk?',
          kind: 'best',
          options: [
            'Ik help netbeheerders het afzegpercentage van hun klussen omlaag te brengen',
            'Ik help industriële bedrijven efficiënter te worden',
            'Ik bouw een brede praktijk in prestatiemanagement',
            'Ik ben adviseur en kan veel klanten helpen',
          ],
          answer: 'Ik help netbeheerders het afzegpercentage van hun klussen omlaag te brengen',
          close: 'Ik help industriële bedrijven efficiënter te worden',
          why: 'De eerste zin is smal en laat zien voor wie je werkt en welk probleem je oplost, dus is hij makkelijk te onthouden en door te vertellen. Een brede zin blijft vaag.',
        },
        {
          q: 'Zet de onderdelen van een case van één A4 in de goede volgorde.',
          kind: 'order',
          items: ['De situatie in getallen', 'Wat je deed', 'Het resultaat in getallen', 'Een zin van de klant, met toestemming'],
          why: 'Eerst de situatie in getallen, dan wat je deed, dan het resultaat in getallen, en tot slot een zin van de klant.',
        },
        {
          q: 'Je offertes worden minder vaak gegund en je pijplijn is vorige maand gezakt. Wanneer merk je dat in je agenda?',
          options: [
            'Je merkt het niet; een dip in de pijplijn heeft geen gevolgen',
            'Ongeveer een kwartaal later, als de lege maanden aanbreken',
            'Meteen, de volgende dag, want een offerte is direct werk',
            'Zodra je pijplijn weer vol zit, niet eerder',
          ],
          answer: 'Ongeveer een kwartaal later, als de lege maanden aanbreken',
          why: 'Wat je nu in de pijplijn stopt, betaalt pas maanden later, dus de lege maanden komen ongeveer een kwartaal na de dip.',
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
      parts: [
        {
          id: 'pov',
          title: 'Een standpunt dat prikkelt',
          teach: [
            'Thought leadership betekent een helder, bruikbaar standpunt (point of view) delen over een probleem dat je klanten hebben, zodat ze aan je denken voordat ze je nodig hebben. Een standpunt zegt iets waar mensen het oneens mee kunnen zijn.\n\n“Prestatiemanagement is belangrijk” is er geen. “De meeste OEE-dashboards mislukken omdat niemand eigenaar is van het wekelijkse gesprek, niet door de data” wel. (OEE is het deel van de geplande tijd dat een machine goede stukken maakt op volle snelheid.)',
          ],
          why: [
            'Een standpunt dwingt de lezer te kiezen: ja of nee. Alleen dan blijft het hangen en begint er een gesprek. Een algemene waarheid roept geen reactie op, dus wordt ze gelijk vergeten.',
          ],
          simpler: [
            'Een recensent die zegt dat een film wel leuk was, blijft niet hangen. Eentje die zegt dat de tweede helft de film verpest, krijgt reacties. Een standpunt is zo’n stelling waar iemand tegenin kan gaan.',
          ],
          ask: ['r4'],
        },
        {
          id: 'build',
          title: 'Geef weg, bouw op cases',
          teach: [
            'Vormen, van klein naar groot: een kort artikel per maand; een praatje op een sectorbijeenkomst; een ontbijtsessie voor klanten; een klein benchmarkonderzoek (een vergelijking tussen bedrijven), bijvoorbeeld vijf vragen aan twintig planners over hoe zij met afzeggingen omgaan.\n\nVeel adviseurs raden, in het spoor van auteurs over adviesbureaus zoals David Maister, vrijgevigheid (generosity) aan: geef je ideeën weg. Mensen huren je in om ze toe te passen, niet om ze te horen.',
            'Bouw elk stuk op je eigen cases, geanonimiseerd en met toestemming. Met drie cases schrijf je over wat je in die cases zag en waar het misschien niet opgaat. Verkoop geen grote theorie.\n\nDat is ook het verschil met een case: die bewijst een resultaat. Thought leadership verklaart een patroon.',
          ],
          why: [
            'Wie zijn ideeën deelt, laat zien hoe hij denkt, en dat is precies wat een klant wil weten voor hij iemand inhuurt. De uitvoering in zijn eigen bedrijf kan hij toch niet zelf doen.',
            'Je eigen cases zijn het enige waar je echt bewijs voor hebt. Over wat je zelf zag, praat je eerlijk, terwijl een grote theorie meer belooft dan drie cases dragen.',
          ],
          simpler: [
            'Een kok die zijn recepten deelt, krijgt gasten die bij hem willen eten. Het recept zelf maakt nog geen diner. Gratis ideeën trekken klanten aan die jou erbij willen hebben om ze in hun eigen keuken te laten werken.',
            'Een reiziger die schrijft over de drie landen waar hij woonde, is geloofwaardig. Een reiziger die de hele wereld beschrijft niet. Bouw op wat je zelf hebt gezien, en zeg waar het misschien niet opgaat.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'cost',
          title: 'Het kost tijd: begroot en meet',
          teach: [
            'Het kost tijd. Schrijven en spreken gaan af van de 30 tot 40% niet-declarabele tijd, naast acquisitie en administratie. Begroot het: twee dagen per maand is 24 dagen per jaar, ongeveer een achtste van je werkdagen.\n\nMeet gesprekken, geen likes: klanten die een stuk noemen, uitnodigingen om te spreken, telefoontjes die beginnen met “ik las je artikel”. Het kan een jaar duren voordat dat groeit.',
          ],
          why: [
            'Aandacht opbouwen werkt als sparen: het rendeert pas als mensen je vaker zien. Likes zeggen weinig over wie je kan inhuren, een telefoontje van een klant zegt dat het werkt.',
          ],
          simpler: [
            'Een bakker die elke zaterdag proefstukjes uitdeelt, ziet pas na maanden meer klanten. Tellen hoeveel mensen een proefstukje namen zegt weinig. Hoeveel nieuwe klanten komen, zegt het wel. Meet dus gesprekken, niet kliks.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'case',
          title: 'Veelgemaakte fouten en een plan',
          teach: [
            'Waar mensen verschillen: de een zegt dat elke zelfstandige wekelijks online zichtbaar moet zijn; de ander vindt één sterk stuk per kwartaal, persoonlijk gedeeld met twintig klanten, beter werken.\n\nVeelgemaakte fouten: opgewarmde trends, posten over jezelf in plaats van over het probleem van de klant, en na drie maanden stoppen. Een scherpe vraag voordat je publiceert: “Zou een plantmanager dit doorsturen naar een collega?”',
          ],
          why: [
            'Een verhaal wordt doorgestuurd als het iets nuttigs zegt over het probleem van de lezer. Wie over zichzelf schrijft of een trend opwarmt, geeft niemand een reden om het door te sturen.',
          ],
          simpler: [
            'Een buurman die steeds over zichzelf praat, wordt niet uitgenodigd. Iemand die handige tips geeft wel. Een artikel is er voor de lezer: een tip die hij aan een collega kan doorgeven, zonder dat het om de schrijver gaat.',
          ],
          example: {
            kind: 'faded',
            text: 'Vantage, jaar 2. Je hebt drie stevige cases: afgezegde klussen bij twee netbeheerders, en omstellen bij een levensmiddelenfabriek. Buiten die klanten kennen weinig mensen je naam. Een vakblad voor netbeheerders neemt gastartikelen aan, en in het voorjaar is er een sectorbijeenkomst.\n\nJe kunt er zo’n twee dagen per maand aan besteden.',
            ask: 'Wat zou jij voor de komende zes maanden plannen?',
            reveal: 'Kies één standpunt uit je cases: “Afgezegde klussen zijn een gereedheidsprobleem, geen planningsprobleem: de klus wordt vrijgegeven voordat materiaal en vergunningen bevestigd zijn.”\n\nPlan: elke maand een artikel dat daarop voortbouwt, elk met één geanonimiseerd voorbeeld. In maand 3 een gastartikel in het vakblad. Bied een praatje van 20 minuten aan voor de bijeenkomst in het voorjaar. Een kleine benchmark: vijf vragen aan tien planners bij verschillende netbeheerders, met de uitkomsten gedeeld met iedereen die meedeed.\n\nMeet gesprekken, geen kliks: mik op drie nieuwe gesprekken met planningsmanagers in maand 6.',
          },
          ask: ['r5'],
        },
      ],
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
        {
          q: 'Welke uitspraken zijn een standpunt waar klanten tegenin kunnen gaan? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            '“Prestatiemanagement is belangrijk.”',
            '“De meeste OEE-dashboards mislukken omdat niemand eigenaar is van het wekelijkse gesprek.”',
            '“Afgezegde klussen zijn een gereedheidsprobleem, geen planningsprobleem.”',
            '“Goed luisteren is belangrijk in advieswerk.”',
          ],
          answers: [
            '“De meeste OEE-dashboards mislukken omdat niemand eigenaar is van het wekelijkse gesprek.”',
            '“Afgezegde klussen zijn een gereedheidsprobleem, geen planningsprobleem.”',
          ],
          why: 'Een standpunt kiest een kant: een stelling over waarom dashboards mislukken of waarom klussen worden afgezegd. “Prestatiemanagement is belangrijk” en “luisteren is belangrijk” zijn waarheden waar niemand het mee oneens is.',
        },
        {
          q: 'Welke onderdelen horen in het plan voor de komende zes maanden? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Maandelijks een artikel rond één standpunt, met een geanonimiseerd voorbeeld',
            'Het aantal likes per artikel bijhouden als succes',
            'Een gastartikel in het vakblad in maand 3',
            'Een algemene theorie van prestatiemanagement schrijven',
            'Meten aan nieuwe gesprekken met planningsmanagers',
          ],
          answers: [
            'Maandelijks een artikel rond één standpunt, met een geanonimiseerd voorbeeld',
            'Een gastartikel in het vakblad in maand 3',
            'Meten aan nieuwe gesprekken met planningsmanagers',
          ],
          why: 'Een artikel per maand rond één standpunt, een gastartikel, een praatje en een kleine benchmark, en meten aan gesprekken. Likes tellen of een algemene theorie schrijven past niet bij het plan.',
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
      parts: [
        {
          id: 'maister',
          title: 'Drie soorten werk volgens Maister',
          teach: [
            'David Maister (Managing the Professional Service Firm, 1993) deelt werk in drie soorten in. Denkwerk (brains): nieuwe, complexe problemen, hoge tarieven, weinig mensen. Ervaringswerk (grey hair): problemen die de klant elders al zag, dus hij betaalt voor ervaring. Procedurewerk (procedure): bekende, herhaalbare problemen waarbij de klant efficiëntie koopt.\n\nNaarmate een soort werk bekender wordt, schuift het van denkwerk naar procedurewerk, en dalen de prijzen.',
          ],
          why: [
            'Wat nieuw is, kan bijna niemand en kost daarom veel. Naarmate meer bureaus het kennen, kan de klant vergelijken en wint de goedkoopste, waardoor de prijs daalt.',
          ],
          simpler: [
            'Een nieuw gadget is duur omdat bijna niemand het kan maken. Zodra veel winkels het verkopen, daalt de prijs. Zo gaat het met adviesstukken: eerst nieuw en duur, later bekend en goedkoper, en dan komt er routine voor in de plaats.',
          ],
          ask: ['r3', 'r4'],
        },
        {
          id: 'leverage',
          title: 'Hefboom en wat je eraan overhoudt',
          teach: [
            'Hefboom (leverage) is hoeveel werk je via anderen levert: bij grote bureaus het aantal juniors per partner. Procedurewerk leent zich goed voor een hefboom, denkwerk nauwelijks.\n\nVoor een eenmanszaak betekent hefboom: associates, andere zelfstandigen die onder jouw contract werken; een vast product, zoals een diagnose van drie weken; of tools die uren schelen. Met een associate reken je bijvoorbeeld € 1.150 per dag, betaal je € 900 en houd je € 250 voor acquisitie, kwaliteit en het risico dat je draagt.',
          ],
          why: [
            'Een associate levert werk dat jij niet zelf hoeft te doen, tegen een lager tarief dan het jouwe. Het verschil is jouw marge voor het contact met de klant, de kwaliteit en het risico.',
          ],
          simpler: [
            'Een kapper die een medewerker inhuurt, houdt een deel van wat die medewerker verdient voor de stoel, de klanten en de kwaliteit. Dat verschil is geen winst voor niets maar de prijs van verantwoordelijkheid dragen voor andermans werk.',
          ],
          ask: ['r0'],
        },
        {
          id: 'concentration',
          title: 'Te afhankelijk van één klant',
          teach: [
            'Klantconcentratie (client concentration) is het deel van je omzet dat van je grootste klant komt. Veel adviseurs hanteren de vuistregel dat één klant boven ongeveer een derde, en zeker boven de helft, een risico is: als je hem verliest doet dat pijn, en nee zeggen tegen hem wordt lastig, wat je onafhankelijkheid kost.\n\nHet is een vuistregel, geen wet. Houd het elk kwartaal bij.',
          ],
          why: [
            'Wie voor zijn inkomen van één klant afhangt, kan nee zeggen alleen tegen een prijs die hij zich niet kan veroorloven. Daardoor gaat hij sneller mee, ook als het advies daar niet beter van wordt.',
          ],
          simpler: [
            'Een winkel die de helft van zijn omzet van één grootafnemer haalt, doet alles om hem tevreden te houden, ook als die onredelijk wordt. Zo hangt je vrijheid om nee te zeggen af van hoe groot je grootste klant is.',
          ],
          ask: ['r1'],
        },
        {
          id: 'fake',
          title: 'Schijnzelfstandigheid',
          teach: [
            'In Nederland is er een tweede risico: schijnzelfstandigheid (false self-employment), werken als zelfstandige terwijl de relatie op een dienstverband lijkt. Signalen: lang voor één klant werken, onder diens leiding, ingebed in diens team.\n\nDe Belastingdienst handhaaft deze regels (onder de Wet DBA) sinds 1 januari 2025 weer, met boetes die stap voor stap terugkomen, en veel opdrachtgevers beperken nu hoe lang ze dezelfde zelfstandige inhuren. Check de actuele regels bij een belastingadviseur; ze veranderen steeds.',
          ],
          why: [
            'De regels kijken naar hoe de relatie in de praktijk is, niet naar wat het contract zegt. Wie lang, onder leiding en ingebed werkt, lijkt op een medewerker, ook als hij een factuur stuurt.',
          ],
          simpler: [
            'Een eend is een eend, ook als je hem een kip noemt. Wie jaren op een vaste plek werkt onder leiding van de opdrachtgever, gedraagt zich als een medewerker, ook met een eigen bedrijf. De praktijk telt, niet de naam op het contract.',
          ],
          ask: ['r2'],
        },
        {
          id: 'choice',
          title: 'Solo of een klein bureau',
          teach: [
            'De keuze: solo blijven met denk- en ervaringswerk tegen een hoog tarief, of een klein bureau bouwen met associates en procedurewerk tegen een lager tarief en meer volume. Allebei werkt; mengen zonder te kiezen meestal niet.\n\nWaar mensen verschillen: de een zegt dat een zelfstandige nooit associates moet nemen, omdat kwaliteit je naam is; de ander ziet het als de enige manier om te groeien. Een scherpe vraag: “Welk deel van mijn werk kan iemand anders net zo goed?”',
          ],
          why: [
            'Een hoog tarief past bij weinig, ervaren mensen; lage tarieven vragen volume en een vaste werkwijze. Dat zijn twee verschillende organisaties, dus het zit je in de weg om beide tegelijk te zijn.',
          ],
          simpler: [
            'Een restaurant met drie sterren heeft weinig tafels en hoge prijzen, een snackbar draait volume tegen lage prijs. Een mix lukt zelden, want de keuken, het personeel en de werkwijze zijn anders. Je kiest dus een kant.',
          ],
          example: {
            kind: 'faded',
            text: 'Vantage, jaar 3. De omzet is € 170k, waarvan € 95k van één netbeheerder, waar je al 14 maanden vier dagen per week in het planningsteam werkt. Je hebt er een bureau en schuift aan bij hun stand-ups.\n\nEen levensmiddelenproducent wil een diagnose van drie weken, maar je hebt geen ruimte. De netbeheerder biedt nog een jaar aan op dezelfde voorwaarden.',
            ask: 'Wat weeg je af, en wat doe je?',
            reveal: 'Concentratie: € 95k van € 170k is zo’n 56%, boven de helft. Nee zeggen tegen die klant is nu lastig, en het patroon, lang, vier dagen, ingebed, onder hun leiding, is precies waar de regels rond schijnzelfstandigheid naar kijken.\n\nOpties: terug naar twee of drie dagen met een helder op te leveren resultaat in plaats van een plek in het team; de routinematige planningsondersteuning, inmiddels procedurewerk, overdragen aan een associate onder jouw contract; de diagnose als vast product neerzetten, zodat je die in de vrijgekomen dagen aan de levensmiddelenproducent kunt verkopen.\n\nPraat met een belastingadviseur voordat je nog een jaar tekent.',
          },
          ask: ['r5'],
        },
      ],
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
          options: ['Lang voor één klant werken, onder diens leiding', 'Drie klanten tegelijk hebben in verschillende sectoren', 'Ieder project tegen een vaste prijs doen', 'Je eigen laptop en methodes voor de klant gebruiken'],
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
        {
          q: 'Welke soort werk hoort bij welke beschrijving?',
          kind: 'match',
          pairs: [
            ['Denkwerk', 'Nieuwe, complexe problemen, hoge tarieven'],
            [
              'Ervaringswerk',
              'Problemen die de klant elders zag; hij betaalt voor ervaring',
            ],
            ['Procedurewerk', 'Bekende, herhaalbare problemen; de klant koopt efficiëntie'],
            ['Hefboom', 'Werk leveren via anderen, zoals associates'],
          ],
          why: 'Denkwerk is nieuw en complex, ervaringswerk is wat de klant elders zag en procedurewerk is bekend en herhaalbaar, met hefboom als manier om werk via anderen te leveren.',
        },
        {
          q: 'Welke punten weeg je af in het voorbeeld van jaar 3? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De concentratie is zo’n 56%, boven de helft',
            'Het patroon lijkt op schijnzelfstandigheid',
            'Eén grote klant is veilig, dus nog een jaar tekenen is vanzelfsprekend',
            'Routinematig planningswerk kun je aan een associate overdragen',
            'Je kunt de diagnose als vast product aanbieden in de vrijgekomen dagen',
          ],
          answers: [
            'De concentratie is zo’n 56%, boven de helft',
            'Het patroon lijkt op schijnzelfstandigheid',
            'Routinematig planningswerk kun je aan een associate overdragen',
            'Je kunt de diagnose als vast product aanbieden in de vrijgekomen dagen',
          ],
          why: 'De concentratie van zo’n 56% maakt nee zeggen lastig, het patroon lijkt op schijnzelfstandigheid en routinewerk kun je aan een associate overdragen. Dat één klant € 95k betaalt, is op zichzelf juist een risico, geen veiligheid.',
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
