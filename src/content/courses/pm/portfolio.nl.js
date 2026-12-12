// pm.portfolio (Nederlands): programma’s en governance, als 4 onderwerpen × 4 niveaus: programma’s (MSP, afhankelijkheden, tranches), prioriteren en capaciteit (kosten van vertraging, balans), governance (gates, de directie, assurance) en baten (batenkaart, volgen, realistische businesscases).
export default {
  lessons: [
    // Onderwerp 1 · Programma’s
    {
      id: 'pm.portfolio.programme',
      gist: 'Een programma stuurt projecten samen die één uitkomst leveren die geen van hen alleen haalt; programma’s gaan meestal mis op de naden tussen projecten.',
      title: 'Programma of project',
      pre: [
        {
          q: 'Wat maakt van een setje projecten een programma, en niet gewoon een lijstje projecten?',
          options: ['Ze delen één budget, in één keer goedgekeurd door de directie', 'Ze hebben één sponsor die ze allemaal aftekent', 'Samen leveren ze een uitkomst die geen van hen alleen haalt', 'Ze lijken inhoudelijk op elkaar en gebruiken dezelfde methode'],
          answer: 'Samen leveren ze een uitkomst die geen van hen alleen haalt',
          why: 'Een gedeeld budget of een gedeelde sponsor is administratie. Een programma bestaat omdat het doel de projecten samen nodig heeft.',
        },
      ],
      parts: [
        {
          id: 'seams',
          title: 'Programma of project',
          teach: [
            'Een netbeheerder zegt 14% van zijn geplande klussen af en wil naar 8%. Dat lukt niet met één project. Er is een gereedheidscheck nodig (controleren of mensen en materiaal klaar staan vóór de klus), een nieuw proces voor materiaalpakketten en een aanpassing in de planningstool.\n\nZo’n groep projecten die je samen stuurt, omdat ze samen één uitkomst leveren die geen van hen alleen haalt, heet een programma. Een los project levert alleen zijn eigen output: iets wat klaar is, zoals de check zelf.',
            'Hoe weet je welke projecten in dit programma horen? Schrap in gedachten één project. Blijft het doel overeind, dan hoort het er niet in. Het staat dan in het portfolio: de hele lijst projecten van een organisatie, die om hetzelfde geld en dezelfde mensen strijden.\n\nProgramma’s gaan meestal mis op de naden tussen projecten. Wat het ene project van het andere nodig heeft, stuurt niemand zelf.',
          ],
          why: [
            'Elk project kan op zijn eigen plan slagen en toch het doel missen. Alleen als iemand het geheel stuurt, telt wat de projecten samen doen.',
            'Een project stuurt alleen op zijn eigen plan. Wat tussen twee projecten heen en weer gaat, valt buiten alle plannen, dus daar kijkt niemand tenzij het programma dat doet.',
          ],
          simpler: [
            'Denk aan een orkest. Elke muzikant speelt zijn partij goed, maar het publiek hoort pas muziek als alles samenklinkt. Een programma is de dirigent: niet elke partij speelt hij zelf, maar hij zorgt dat het geheel klopt.',
            'Denk aan een maaltijd koken. De pasta, de saus en de salade horen bij dezelfde maaltijd: laat je er één weg, dan klopt het gerecht niet. Het afwasmiddel staat wel op de boodschappenlijst van de hele week, maar hoort niet bij deze maaltijd.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'dependencies',
          title: 'Afhankelijkheden',
          teach: [
            'Een afhankelijkheid is iets wat het ene project op een bepaalde datum van het andere nodig heeft. Bijvoorbeeld: B heeft in week 10 de datadefinitie van A nodig. Of: B en C hebben in het tweede kwartaal dezelfde twee planners nodig.\n\nHoud één lijst bij. Elke regel heeft een eigenaar, een datum en wat er gebeurt als het uitloopt. Zonder die drie is een afhankelijkheid alleen een observatie.',
            'Afhankelijkheden stapelen risico op. Vier onafhankelijke projecten hebben elk 90% kans om op tijd te leveren. Dat klinkt veilig. Maar alle vier moeten het halen, dus je vermenigvuldigt: 0,9 × 0,9 × 0,9 × 0,9 = 0,66. De kans dat alles op tijd is, is dus maar 66%.\n\nDelen projecten dezelfde mensen, dan is het nog erger: dan zijn ze niet onafhankelijk meer.',
          ],
          why: [
            'Een afhankelijkheid breekt pas als de gever te laat is. Met een eigenaar weet iemand dat hij erop wordt aangesproken, en met het gevolg zie je hoe erg uitloop is.',
            'Een kans van 90% betekent dat het één keer op de tien misgaat. Met vier projecten krijg je vier van die kansen, en één misser is genoeg om het geheel te laten uitlopen.',
          ],
          simpler: [
            'Denk aan een estafette. De loper die de stok doorgeeft moet weten wie op hem wacht en waar de overdracht is. Staat nergens wie dat doet, dan merkt niemand dat de stok valt, tot de volgende loper stilstaat.',
            'Denk aan een ketting met vier schakels die elk bijna nooit breken. De ketting breekt toch vrij snel, want één gebroken schakel is genoeg. Hoe meer schakels die allemaal moeten houden, hoe groter de kans dat er één het begeeft.',
          ],
          ask: ['r3', 'r2'],
        },
        {
          id: 'board',
          title: 'Programmaraad en rapportage',
          teach: [
            'De programmaraad is de groep die het programma stuurt: de sponsor (de manager die het programma wil en betaalt), de projecteigenaren, de lijnmanager die eigenaar is van de uitkomst, en finance als er geld tussen projecten schuift. Hij komt maandelijks bij elkaar en beslist alleen over de naden: volgorde, gedeelde mensen en scope (wat wel en niet in een project zit) die naar een ander project verhuist.\n\nHet testplan van één project hoort in de stuurgroep van dat project.',
            'Let op het watermeloeneffect (watermelon reporting): groen aan de buitenkant, rood vanbinnen. Elk project meldt groen op zijn eigen plan, terwijl het getal van het doel niet beweegt, want niemand rapporteert over de naden.\n\nDe oplossing: rapporteer elke maand het uitkomstgetal zelf, bijvoorbeeld de afzeggingen, naast de projectstatussen. De programmaleider is eigenaar van dat verhaal en van de lijst afhankelijkheden. Hij draait de projecten niet zelf.',
          ],
          why: [
            'Elk project kent zijn eigen details het best, dus dat besluit hoort daar. Een besluit dat twee projecten raakt kan geen van beide alleen nemen, en daar is de raad voor.',
            'Een statuskleur meet of een project zijn plan volgt, niet of het doel dichterbij komt. Alleen het uitkomstgetal zelf laat zien of de projecten samen werken.',
          ],
          simpler: [
            'Denk aan een buurtvereniging. Elke straat regelt zijn eigen vuilnisbakken. Gaat het over de weg die twee straten delen, dan moeten beide straten aan tafel. Vergadert de vereniging over dingen waar één straat over gaat, dan verspilt ze haar tijd.',
            'Denk aan een groep wandelaars die elk trots hun eigen route volgen. Ze lopen allemaal prima, maar niemand kijkt of ze naar dezelfde top gaan. Pas als je kijkt waar ze samen uitkomen, zie je of de tocht werkt.',
          ],
          example: {
            kind: 'worked',
            text: 'Vantage wordt binnengehaald door een regiodirecteur bij een netbeheerder. In haar regio zijn los van elkaar drie projecten gestart: een gereedheidscheck voor geplande klussen (team A), een nieuw proces voor materiaalpakketten (team B) en een upgrade van de planningstool (IT). Alle drie staan op groen. De afzeggingen zitten nog steeds op 14%; haar doel is 8%. De gereedheidscheck leest materiaaldata die team B aan het herontwerpen is, en de IT-release in Q3 verandert het veld dat de check gebruikt.\n\nWat je doet: je maakt er een programma van met één getal, afzeggingen van 14% naar 8%. Je zet de afhankelijkheden op één A4: de definitie van de materiaaldata, de wijziging in het toolveld, en de planners die alle drie de teams nodig hebben. Team B wordt eigenaar van de materiaaldefinitie en bevriest die in week 6; IT test de Q3-release tegen de gereedheidscheck vóór de livegang (go-live), de dag dat het in gebruik gaat. Een maandelijkse programmaraad met haar, de drie projecteigenaren en de planningsmanager kijkt naar het uitkomstgetal, met een schatting van wat elk project bijdraagt.',
          },
          ask: ['r0', 'c1'],
        },
      ],
      said: 'Wat je hoort in projecten: “Alle projecten staan op groen, dus waarom beweegt dat getal niet?”',
      recall: [
        {
          q: 'De programmaraad besteedt 40 minuten aan het testplan van één project. Wat gaat er mis?',
          options: ['De raad is te klein om de projecten goed te volgen', 'De raad doet projectwerk dat in de stuurgroep van dat project hoort', 'Het testplan had eerst langs finance en kwaliteit gemoeten, vóór de raad', 'Niks, want dit niveau van detail laat betrokkenheid zien'],
          answer: 'De raad doet projectwerk dat in de stuurgroep van dat project hoort',
          why: 'De raad beslist over de naden tussen projecten; projectdetail drukt dat weg.',
        },
        {
          q: 'Waar gaan programma’s meestal mis?',
          options: ['Binnen het grootste project van het programma', 'Bij de teams die te weinig mensen krijgen toegewezen', 'Op de naden tussen projecten', 'Bij de kick-off, als de doelen worden gezet'],
          answer: 'Op de naden tussen projecten',
          why: 'Elk project stuurt zichzelf; wat er tussen de projecten heen en weer gaat, stuurt niemand, tenzij het programma dat doet.',
        },
        {
          q: 'Een programma heeft vier onafhankelijke projecten die elk 90% kans hebben om op tijd te leveren. Hoeveel procent kans is er dat ze alle vier op tijd zijn?',
          number: 66,
          tolerance: 1,
          unit: '%',
          why: '0,9 × 0,9 × 0,9 × 0,9 = 0,656, dus ongeveer 66%. Afhankelijkheden stapelen risico.',
          hint: 'Schrijf de kans per project als kommagetal en vermenigvuldig hem met zichzelf, één keer per project.',
        },
        {
          q: 'Wat moet er in elke regel van een afhankelijkhedenlijst staan?',
          options: ['Een eigenaar, een datum, en wat er gebeurt als het uitloopt', 'Vooral de punten op het kritieke pad (de keten taken die de einddatum bepaalt)', 'Een risicoscore volgens de standaardmatrix van het programma', 'De namen van beide teams en hun projectleiders'],
          answer: 'Een eigenaar, een datum, en wat er gebeurt als het uitloopt',
          why: 'Zonder eigenaar en gevolg is een afhankelijkheid alleen een observatie.',
        },
      ],
      practice: [
        {
          q: 'Een fabriek wil dat 92% van de orders op tijd bij de klant komt; nu is dat 82%. Er lopen vijf projecten. Welke horen in een programma voor dit doel? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een nieuw proces dat materiaal op tijd klaarzet voor de productie', 'Een aanpassing in de planningstool, zodat orders eerder zichtbaar zijn', 'Een project dat het energieverbruik van de persen verlaagt', 'Een andere manier waarop verkoop levertijden belooft, zodat beloftes passen bij wat de planning kan leveren', 'Een nieuw verlofsysteem voor de planners'],
          answers: ['Een nieuw proces dat materiaal op tijd klaarzet voor de productie', 'Een aanpassing in de planningstool, zodat orders eerder zichtbaar zijn', 'Een andere manier waarop verkoop levertijden belooft, zodat beloftes passen bij wat de planning kan leveren'],
          why: 'Schrap je een van deze drie, dan haal je het doel niet meer. Energiebesparing en een verlofsysteem kunnen de moeite waard zijn, maar ze raken het doel niet: ze staan in het portfolio, niet in dit programma.',
        },
        {
          q: 'Een directeur begint aan een programma en vraagt je wat de belangrijkste woorden betekenen. Koppel elk begrip aan zijn omschrijving.',
          kind: 'match',
          pairs: [['Programma', 'Projecten die je samen stuurt voor één uitkomst'], ['Portfolio', 'Alle projecten die om hetzelfde geld en dezelfde mensen strijden'], ['Afhankelijkheid', 'Wat het ene project op een datum van het andere nodig heeft'], ['Watermeloeneffect', 'Groen aan de buitenkant, rood vanbinnen']],
          why: 'Een programma stuurt projecten voor één uitkomst en een portfolio is de hele lijst die om dezelfde middelen strijdt. Een afhankelijkheid is een overdracht op een datum, en bij het watermeloeneffect staan alle projecten op groen terwijl het doel niet beweegt.',
        },
      ],
      situation: {
        scene: 'Je zit bij een maker van metalen onderdelen. De COO (chief operating officer, de operationeel directeur) heeft drie verbeterprojecten lopen, op OEE (overall equipment effectiveness: hoeveel van de geplande tijd de machines goede producten maken), op planning en op onderhoud, en vraagt Vantage: “Kun je dit als programma draaien? Ik wil één verhaal voor de directie.”',
        ask: 'Wat zet je de eerste twee weken neer?',
        model: 'Eerst zou ik met de COO de ene uitkomst afspreken, bijvoorbeeld leverbetrouwbaarheid van 82% naar 92%, en hoe elk project daaraan bijdraagt. Dan een afhankelijkhedenkaart op één A4 met eigenaren en datums, en een maandelijkse programmaraad die alleen over de naden beslist. Tegen de projectleiders zeg ik gewoon: “Jullie blijven je projecten draaien; ik let op wat er tussen jullie gebeurt.”',
        rubric: [
          'Begint bij één meetbare uitkomst, niet bij de lijst projecten',
          'Maakt afhankelijkheden zichtbaar met eigenaren en datums',
          'Scheidt programmabesluiten van projectbesluiten',
        ],
        pushback: {
          lines: [
            '“Ik wil niet nog een laag overleggen. Geef me gewoon elke maand één slide.”',
            '“De drie projectleiders zitten niet te wachten op iemand boven zich. Kun je het niet doen zonder iets te veranderen?”',
          ],
          model: '“Eén slide per maand is precies het doel, en daarvoor is één gezamenlijk doel voor alle drie nodig. Geen nieuwe laag: de projectleiders houden hun projecten, en we voegen één uur per maand toe waarin ze samen naar afhankelijkheden kijken. Over twee weken laat ik je de conceptslide en het doel zien.”',
          rubric: [
            'Erkent zijn wens om het simpel te houden en de zorg van de projectleiders',
            'Houdt vast aan een gezamenlijk doel en een licht gezamenlijk ritme',
            'Stelt binnen twee weken een concreet resultaat voor',
          ],
        },
      },
      sayIt: 'Leg een operationeel directeur bij een klant in 60 seconden uit waarom drie groene projecten toch het doel kunnen missen.',
      terms: [
        { term: 'Programma', def: 'Meerdere projecten die samen gestuurd worden omdat ze één gedeelde uitkomst leveren.' },
        { term: 'Portfolio', def: 'Alle projecten die om hetzelfde geld en dezelfde mensen strijden, gerangschikt en gestuurd als één lijst.' },
        { term: 'Afhankelijkheid', def: 'Iets wat het ene project op een bepaalde datum van het andere nodig heeft, anders loopt het uit.' },
        { term: 'Programmaraad', def: 'De groep die beslist over volgorde, gedeelde mensen en scope tussen projecten.' },
        { term: 'Watermeloeneffect', def: 'Groen aan de buitenkant, rood vanbinnen: elk project meldt groen terwijl het gezamenlijke doel gemist wordt.' },
      ],
    },
    {
      id: 'pm.portfolio.msp',
      gist: 'MSP stuurt projecten plus de verandering die hun output omzet in baten; gebruik het als één project te groot of te onzeker is.',
      title: 'Een programma sturen met MSP',
      pre: [
        {
          q: 'Wie is in MSP, de Britse programmamethode, eindverantwoordelijk voor de baten van een programma?',
          options: ['De Senior Responsible Owner, een senior manager uit de business', 'De programmamanager, die het dagelijkse werk en de planning draait', 'De projectmanagers samen, per project voor zijn eigen deel ervan', 'Het programmabureau, dat de rapportages en cijfers verzamelt'],
          answer: 'De Senior Responsible Owner, een senior manager uit de business',
          why: 'MSP legt de eindverantwoordelijkheid bij één senior persoon uit de business, omdat baten pas ontstaan als de business anders gaat werken.',
        },
      ],
      parts: [
        {
          id: 'roles',
          title: 'Wat is MSP, wie doet wat',
          teach: [
            'MSP (Managing Successful Programmes) is een Britse methode om een programma te sturen: een set projecten plus de verandering in de business die hun resultaat omzet in baten, de meetbare winst voor de organisatie. Gebruik het als een verandering te groot of te onzeker is voor één project. Een voorbeeld is een ERP-programma: een nieuw bedrijfsbreed systeem voor orders, voorraad, inkoop en financiën, uitgerold over meerdere fabrieken.',
            'Drie rollen doen er het meest toe. De Senior Responsible Owner (SRO) is een senior manager uit de business, eindverantwoordelijk voor het programma en de baten. De programmamanager stuurt de projecten, de planning, het budget en de afhankelijkheden. De business change manager komt uit de lijn (de managers die de dagelijkse operatie draaien) en bereidt de business voor: training, nieuwe procedures, en zorgen dat de nieuwe manier ook gebruikt wordt.\n\nValkuil: geen business change manager. IT levert het systeem en de fabriek houdt haar spreadsheets.',
          ],
          why: [
            'Een systeem installeren verandert niets aan de winst; pas als mensen anders gaan werken, komt er geld binnen. MSP neemt die verandering daarom mee in het programma, niet alleen de techniek.',
            'Baten ontstaan bij de mensen die anders gaan werken, niet bij de bouwers van het systeem. Daarom hoort de verantwoordelijkheid bij de business, en heeft elke fabriek iemand die de verandering daar draagt.',
          ],
          simpler: [
            'Denk aan een nieuwe keuken kopen. De keuken zelf kost geld en bespaart niets. Pas als je er echt in gaat koken in plaats van af te halen, win je tijd en geld. MSP stuurt dat koken mee, niet alleen de installatie.',
            'Denk aan de verbouwing van een huis. De eigenaar bepaalt wat het huis moet opleveren, de bouwleider zorgt dat het gebouwd wordt, en iemand anders zorgt dat het gezin er ook echt gaat wonen. Dat zijn drie verschillende klussen.',
          ],
          ask: ['r1'],
        },
        {
          id: 'vision',
          title: 'Visie en doelbedrijfsmodel',
          teach: [
            'Het begint met een visie (vision statement): een kort beeld van de toekomst, geschreven voor de mensen op de vloer, niet voor de directie. Bijvoorbeeld: “In 2028 wordt elke order in één systeem gepland en ziet de planner de voorraad live.”',
            'Het doelbedrijfsmodel (target operating model) beschrijft die toekomst in detail: hoe processen, organisatie, techniek, data en cultuur eruitzien. In oudere MSP-edities heet het de blauwdruk (blueprint). Het gat tussen vandaag en dit model is wat het programma moet leveren.',
          ],
          why: [
            'Mensen die elke dag aan de machine staan doen mee als ze zich in de toekomst herkennen. Een visie in directietaal blijft op de directiekamer.',
            'Een visie zegt waar je naartoe wilt, maar niet wat anders moet. Pas met een beschrijving van de nieuwe manier van werken zie je wat het programma moet bouwen en veranderen.',
          ],
          simpler: [
            'Denk aan een foto van je droomhuis op de koelkast. Die vertel je in één zin aan de kinderen, en iedereen snapt waar het heen gaat en wil meedoen. Een bouwtekening zouden ze niet lezen.',
            'Denk aan een plattegrond van het nieuwe huis naast een foto van het oude. Het verschil tussen de twee laat zien wat er verbouwd moet worden: welke muren weg, welke leidingen nieuw. Dat verschil is het werk van het programma.',
          ],
          ask: ['r3'],
        },
        {
          id: 'tranches',
          title: 'Tranches',
          teach: [
            'Een tranche is een blok projecten dat eindigt in een stap die de business kan gebruiken. Daarna volgt een review waarin de raad beslist of je doorgaat. Bij het ERP-programma: tranche 1, financiën en inkoop live in fabriek A; tranche 2, planning en productie in fabriek A; tranche 3, de andere twee fabrieken.',
            'Elke tranche levert baten voordat de volgende start. Daardoor betaalt het programma zichzelf deels terug, en kun je stoppen met waarde in handen.',
          ],
          why: [
            'Een groot programma in één keer opleveren betekent jaren zonder resultaat en één groot risico. Kleinere stappen geven eerder iets bruikbaars en een moment om te beslissen of het nog klopt.',
            'Een stap die al werkt levert al op terwijl de rest nog gebouwd wordt. Gaat het later mis, dan houd je wat al waarde heeft in plaats van een half werk.',
          ],
          simpler: [
            'Denk aan een tocht door de bergen met overnachtingen. Elke etappe eindigt bij een hut waar je kunt rusten en beslissen: doorlopen, de route aanpassen of omkeren. Zo’n etappe is een tranche.',
            'Denk aan een restaurant dat eerst alleen het terras opent. Het terras verdient al geld terwijl de binnenkant nog verbouwd wordt. Gaat het later mis, dan blijft het terras gewoon draaien.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'benefits',
          title: 'Baten per tranche',
          teach: [
            'Baten tel je vanaf de livegang (go-live): de dag dat een tranche in gebruik gaat. Levert tranche 1 € 300k per jaar, dan is dat € 25k per maand. Gaat hij in maand 9 live en loopt het programma tot maand 24, dan zijn dat 15 maanden: € 375k binnen voordat het programma klaar is.',
            'MSP is grondig en documentzwaar. Critici zeggen dat het beter past bij de overheid dan bij een fabriek van 300 mensen. Veel praktijkmensen gebruiken de ideeën (visie, tranches, de drie rollen) zonder al het papierwerk.\n\nScherpe vraag bij elk programma: “Wie is de SRO, en hoeveel tijd geeft die er echt aan?”',
          ],
          why: [
            'Een systeem levert pas geld op als mensen ermee werken, dus de teller start bij livegang, niet bij de start van het project. Eerdere livegang betekent meer maanden met baten.',
            'Een methode kost tijd in papier. Die tijd verdient zich alleen terug als het programma groot of onzeker genoeg is; bij een kleine verandering weegt het papier zwaarder dan de winst.',
          ],
          simpler: [
            'Denk aan een zonnepaneel op je dak. Het levert pas stroom vanaf de dag dat het aanstaat, niet vanaf de dag dat je het kocht. Hoe eerder het aan gaat, hoe meer maanden het opbrengt.',
            'Denk aan een uitgebreide handleiding voor een groot meubel. Daar helpt hij. Voor een klein kastje kost het lezen meer tijd dan het zelf uitproberen. Zo is het met MSP voor kleine veranderingen.',
          ],
          example: {
            kind: 'worked',
            text: 'Een maker van metalen onderdelen met drie fabrieken start een ERP-programma: budget € 2,4 miljoen, 24 maanden. Merijn helpt het op te zetten.\n\nVisie, in één zin voor de vloer: “Elke order gepland in één systeem, met live voorraad, in alle drie de fabrieken.” Doelbedrijfsmodel: wekelijks plannen in het systeem, inkopers die bestellen op systeemvoorstellen, één artikelstam (item master: de centrale lijst van alle onderdelen en materialen). Tranches: 1, financiën en inkoop in fabriek A (maand 1–9, € 900k); 2, planning en productie in fabriek A (maand 10–16); 3, fabriek B en C (maand 17–24).\n\nRollen: de COO is SRO, een ervaren IT-projectdirecteur is programmamanager, en per fabriek is de operationeel manager business change manager. Tranche 1 levert naar verwachting € 300k per jaar vanaf maand 9, door minder handmatige factuurcontrole en minder spoedorders. Tot maand 24 is dat 15 maanden × € 25k = € 375k, al verdiend voordat het programma klaar is.',
          },
          ask: ['r0', 'c1'],
        },
      ],
      said: 'Wat je hoort in programma’s: “Het systeem is live. Waarom werkt iedereen nog in zijn eigen spreadsheet?”',
      recall: [
        {
          q: 'Tranche 1 van een ERP-programma gaat live in maand 9 en levert vanaf dan € 300k per jaar op. Het programma eindigt in maand 24. Hoeveel baten, in duizenden euro’s, heeft tranche 1 dan al opgeleverd?',
          number: 375,
          tolerance: 5,
          unit: 'k€',
          why: 'Van maand 9 tot maand 24 is 15 maanden; € 300k per jaar is € 25k per maand; 15 × € 25k = € 375k.',
          hint: 'Tel de maanden van livegang tot het einde, en reken uit wat het per maand oplevert.',
        },
        {
          q: 'Welke MSP-rol zorgt dat de fabriek de nieuwe mogelijkheden echt gebruikt en de baten binnenkomen?',
          options: ['De Senior Responsible Owner, die de programmaraad voorzit', 'De business change manager, die uit de lijn komt', 'De programmamanager, die de projecten en de planning draait', 'De implementatieleider van de leverancier, die het systeem inricht'],
          answer: 'De business change manager, die uit de lijn komt',
          why: 'De business change manager bereidt de business voor en borgt de nieuwe manier van werken, zodat output baten wordt.',
        },
        {
          q: 'Wat is een tranche in MSP?',
          options: ['Een deel van het budget dat finance per kwartaal vrijgeeft', 'Een vast team specialisten dat de projecten in het programma delen', 'Een fase van één project met een eigen faseplan en toleranties', 'Een blok projecten dat eindigt in een bruikbare stap en een review'],
          answer: 'Een blok projecten dat eindigt in een bruikbare stap en een review',
          why: 'Elke tranche levert iets wat de business kan gebruiken, en daarna beslist de raad of je doorgaat.',
        },
        {
          q: 'Wat beschrijft het doelbedrijfsmodel (vroeger de blauwdruk)?',
          options: ['Hoe de business straks werkt: processen, mensen, systemen, data', 'De volgorde, data en mijlpalen van de projecten in het programma', 'Het budget per tranche en de managers die de onderdelen goedkeuren', 'De risico’s van het programma, met per risico een eigenaar en aanpak'],
          answer: 'Hoe de business straks werkt: processen, mensen, systemen, data',
          why: 'Het is het gedetailleerde beeld van de toekomst; het gat met vandaag bepaalt het programma.',
        },
      ],
      practice: [
        {
          q: 'Een ERP-programma loopt over drie fabrieken. Wat hoort bij een goed ontworpen tranche? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Hij loopt door tot het hele programma klaar is', 'Hij eindigt in een stap die de business kan gebruiken', 'Hij bevat de projecten van het hele programma, zodat één review volstaat', 'Er volgt een review waarin de raad beslist of je doorgaat', 'Hij levert pas baten als het hele programma klaar is'],
          answers: ['Hij eindigt in een stap die de business kan gebruiken', 'Er volgt een review waarin de raad beslist of je doorgaat'],
          why: 'Een tranche eindigt in een bruikbare stap en een review, zodat je kunt beslissen met waarde in handen. Alles in één blok stoppen of pas aan het eind baten leveren haalt het doel van tranches weg.',
        },
        {
          q: 'Een directeur vraagt je wat de onderdelen van een MSP-programma zijn. Koppel elke term aan zijn omschrijving.',
          kind: 'match',
          pairs: [['Visie', 'Kort beeld van de toekomst, geschreven voor de mensen op de vloer'], ['Doelbedrijfsmodel', 'Gedetailleerde beschrijving van hoe de business straks werkt'], ['SRO', 'Senior manager uit de business, eindverantwoordelijk voor de baten'], ['Tranche', 'Blok projecten dat eindigt in een bruikbare stap en een review']],
          why: 'De visie zegt waar je heen wilt en het doelbedrijfsmodel hoe het er dan uitziet. De SRO is eindverantwoordelijk uit de business, en een tranche is een blok met een bruikbaar eindpunt.',
        },
      ],
      situation: {
        scene: 'Je zit bij een levensmiddelenproducent die een ERP-programma start over twee fabrieken. De CFO (financieel directeur) stelt voor de IT-manager Senior Responsible Owner te maken: “Het is een systeem, dus IT moet het leiden.”',
        ask: 'Wat adviseer je?',
        model: '“De IT-manager is onmisbaar, maar ik zou hem programmamanager maken, of leider van het systeemproject. De SRO moet iemand uit de business zijn die eigenaar is van de baten, bijvoorbeeld de operationeel directeur, want de winst komt pas als planning en inkoop anders gaan werken. En ik zou per fabriek een business change manager uit de lijn aanwijzen.”',
        rubric: [
          'Legt de verantwoordelijkheid voor baten bij de business, niet bij IT',
          'Geeft de IT-manager een duidelijke, gewaardeerde rol',
          'Voegt per fabriek een business change manager toe',
        ],
        pushback: {
          lines: [
            '“IT kent het systeem het best. Waarom zou iemand uit de business een IT-project leiden?”',
            '“Onze operationeel directeur heeft hier geen tijd voor. Kan hij niet gewoon aan het eind tekenen?”',
          ],
          model: '“IT kent het systeem; de business moet haar werk veranderen, en daar zit het geld. Aan het eind tekenen is te laat: dan was niemand eigenaar van de verandering. Het kost hem zo’n halve dag per maand, de raad voorzitten en over de naden beslissen. Zal ik de rollen op één A4 voor hem schetsen?”',
          rubric: [
            'Erkent de kennis van IT en de tijd van de directeur',
            'Houdt vast aan een eigenaar uit de business voor de baten',
            'Maakt de tijdsvraag concreet en biedt een volgende stap',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden het verschil uit tussen een programmamanager en een Senior Responsible Owner, met een ERP-voorbeeld.',
      terms: [
        { term: 'MSP', def: 'Managing Successful Programmes: de Britse methode om een set projecten plus de verandering in de business die de baten oplevert te sturen.' },
        { term: 'Visie', def: 'Een kort beeld van de toekomst waar het programma naartoe werkt, geschreven voor de mensen die ermee gaan werken.' },
        { term: 'Doelbedrijfsmodel', def: 'De gedetailleerde beschrijving van hoe de business na de verandering werkt; in oudere MSP-edities de blauwdruk.' },
        { term: 'Tranche', def: 'Een blok projecten in een programma dat eindigt in een bruikbare stap en een besluit om door te gaan.' },
        { term: 'Senior Responsible Owner', def: 'De senior manager uit de business die eindverantwoordelijk is voor een programma en de baten (SRO).' },
        { term: 'Business change manager', def: 'De manager uit de lijn die de business voorbereidt op de verandering en zorgt dat de baten binnenkomen.' },
      ],
    },
    {
      id: 'pm.portfolio.dependencies',
      gist: 'Houd een afhankelijkhedenregister bij; externe afhankelijkheden kun je niet sturen, alleen vroeg volgen en bufferen, en elk koppelvlak krijgt één eigenaar.',
      title: 'Afhankelijkheden tussen projecten sturen',
      pre: [
        {
          q: 'Drie projecten moeten allemaal klaar zijn voordat een nieuwe lijn kan opstarten. Elk heeft 80% kans om op tijd te zijn, los van de andere. Hoe groot is de kans dat de opstartdatum gehaald wordt?',
          options: ['80%, hetzelfde als een project op zich', 'Zo’n 90%, omdat de teams elkaar kunnen helpen', 'Zo’n 70%, iets minder dan één project', 'Zo’n 50%, omdat drie projecten op tijd moeten zijn'],
          answer: 'Zo’n 50%, omdat drie projecten op tijd moeten zijn',
          why: '0,8 × 0,8 × 0,8 = 0,51. Als paden samenkomen, maakt één laat pad het samenkomstpunt laat.',
        },
      ],
      parts: [
        {
          id: 'register',
          title: 'Het afhankelijkhedenregister',
          teach: [
            'Op programmaniveau is een simpele lijst niet genoeg. Een afhankelijkhedenregister (dependency register) legt elke afhankelijkheid vast: wie levert (de gever), wie wacht erop (de ontvanger), wat er precies overgaat, wanneer, en een status waar beide kanten het over eens zijn.',
            'Sorteer afhankelijkheden op soort: een product (B heeft de output van A nodig), een gedeelde mens of machine, een technische koppeling, of een externe afhankelijkheid (external dependency): iets van buiten het programma, zoals een leverancier, een vergunning of de netbeheerder.\n\nExterne kun je niet sturen. Je kunt ze alleen vroeg volgen en je met extra tijd indekken.',
          ],
          why: [
            'Met alleen een lijst weet je niet wie er wacht en hoe erg het is als het uitloopt. Gever én ontvanger op één regel dwingt tot een afspraak waar beide kanten achter staan.',
            'Binnen je programma kun je mensen aanspreken en plannen verschuiven. Een externe partij heeft eigen prioriteiten en jij geen zeggenschap, dus het enige wat je kunt doen is eerder weten en meer tijd inbouwen.',
          ],
          simpler: [
            'Denk aan een pakketbon. Daarop staat wie verstuurt, wie ontvangt, wat erin zit en wanneer het komt, en beide kanten kunnen ernaar kijken. Alleen een lijstje met pakketten zegt niets over wie wacht.',
            'Denk aan het weer bij een buitenfeest. Je kunt het niet sturen. Je kunt wel vooraf de voorspelling volgen en een tent reserveren. Zo ga je om met een externe afhankelijkheid: volgen en ruimte inbouwen.',
          ],
          ask: ['r0'],
        },
        {
          id: 'merge',
          title: 'Samenkomende paden',
          teach: [
            'Komen meerdere paden samen in één mijlpaal (een belangrijk tussenmoment in de planning), dan is die te laat zodra één pad te laat is. Drie paden met elk 80% kans halen de datum samen in zo’n 50% van de gevallen: 0,8 × 0,8 × 0,8 = 0,51. Dit heet het samenloopeffect (merge bias). Je rekent het uit door alle kansen te vermenigvuldigen. Een planning die per pad de meest waarschijnlijke datum toont, verstopt het.',
            'Gedeelde mensen maken het erger, op een verborgen manier. Hebben twee paden dezelfde engineer in dezelfde weken nodig, dan zijn het geen twee onafhankelijke paden. Eén persoon kan niet op twee plekken tegelijk werken, dus het is één wachtrij. Plan ze na elkaar, of zoek een tweede engineer. Anders klopt de planning al voordat hij begint niet.',
          ],
          why: [
            'Elk pad heeft een kleine kans op vertraging. Bij een samenkomst telt elke vertraging mee en niets compenseert, want een pad dat vroeg klaar is helpt niet.',
            'De onafhankelijkheid waar de rekensom op rust, bestaat niet als twee paden op dezelfde persoon wachten. Een uur van die persoon kun je maar één keer uitgeven.',
          ],
          simpler: [
            'Denk aan een diner waarbij vier gerechten tegelijk op tafel moeten komen. Eén gerecht dat te laat klaar is, vertraagt het hele diner. Dat een ander gerecht al klaar is, helpt niet. Hoe meer gerechten, hoe groter de kans dat het ergens misgaat.',
            'Denk aan een bakker die twee bestellingen tegelijk moet bakken in één oven. Het zijn twee bestellingen op papier, maar de oven kan maar één ding per keer. Het is één wachtrij, hoe de planning er ook uitziet.',
          ],
          ask: ['r1', 'r2', 'c0'],
        },
        {
          id: 'interfaces',
          title: 'Koppelvlakken en de planning',
          teach: [
            'Een koppelvlak (interface) is waar het werk van twee projecten in elkaar moet passen: de datavelden tussen het ERP-systeem en het MES (de software die productieorders op de vloer aanstuurt), of de transportband tussen een nieuwe machine en een bestaande lijn.\n\nGeef elk koppelvlak één eigenaar en een schriftelijke afspraak: wat er overgaat, in welk formaat, en hoe en wanneer het getest wordt.',
            'Houd een integrale planning (integrated plan) bij: één planning boven de projecten, met alleen de belangrijkste mijlpalen en de afhankelijkheden ertussen. Houd hem klein genoeg dat de raad hem kan lezen en vraag elke maand welke afhankelijkheden de komende zes weken rood worden.\n\nOpties bij een risico: ontkoppelen (een tijdelijke koppeling, of een teststub (test stub): een nepversie van de andere kant om mee te testen), een buffer vóór het samenkomstpunt, de volgorde veranderen, of de afhankelijkheid binnen één project halen.',
          ],
          why: [
            'Als beide kanten alleen hun eigen deel bouwen, valt het gat ertussen buiten ieders opdracht. Verrassingen bij een livegang zitten daarom bijna altijd in koppelvlakken waar niemand eigenaar van was.',
            'Op projectniveau zie je alleen je eigen pijlen. Pas op een planning boven de projecten zie je waar meerdere pijlen samenkomen en waar één uitloop door het hele programma loopt.',
          ],
          simpler: [
            'Denk aan twee aannemers die een brug van beide oevers bouwen. Elk bouwt zijn helft precies naar tekening, maar als niemand afspreekt op welke hoogte ze elkaar ontmoeten, passen de helften in het midden niet. Die afspraak over het midden is het koppelvlak.',
            'Denk aan een metrokaart. Je ziet niet elke straat, alleen de stations en waar lijnen elkaar raken. Zo zie je meteen waar overgestapt wordt. Een integrale planning laat zo alleen zien waar projecten elkaar raken.',
          ],
          example: {
            kind: 'faded',
            text: 'Een verpakkingsfabriek draait een capexprogramma (capex: geld voor bezittingen die jaren meegaan) voor een nieuwe drukpers. De opstart staat gepland in week 34.\n\nDe leverancier levert de pers in week 30. Een aannemer is in week 28 klaar met de verbouwing. De netbeheerder belooft de zwaardere aansluiting in week 26, met vier weken speling naar beide kanten. Operators worden in week 31–33 getraind door de leverancier, met dezelfde twee onderhoudsmonteurs die ook de pers moeten aansluiten.',
            ask: 'Waar zit het risico, en wat zou jij doen?',
            reveal: 'Vier paden komen samen bij de opstart, en de netaansluiting is extern en onzeker: in het late geval valt hij in week 30, met bijna geen speling meer. De monteurs zijn één wachtrij voor aansluiten en trainen, dus die paden zijn niet onafhankelijk.\n\nGeef de netaansluiting een koppelvlakeigenaar die de netbeheerder elke twee weken belt, en vraag wat een tijdelijke aansluiting kost. Haal een deel van de training naar vóór de levering of vraag een tweede monteur van de leverancier. Zet een buffer van een week of twee vóór de opstart, en rapporteer het samenkomstpunt maandelijks in de programmaraad.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'Wat je hoort in programma’s: “Ons deel was op tijd. Wij zaten op hen te wachten.”',
      recall: [
        {
          q: 'Welk soort afhankelijkheid kun je niet sturen, alleen vroeg volgen en bufferen?',
          options: ['Een product van een ander project in je eigen programma', 'Een gedeelde planner die voor twee van je eigen projecten werkt', 'Een externe, zoals een netaansluiting of een levering van een leverancier', 'Een datakoppeling tussen twee systemen die je eigen programma zelf bouwt'],
          answer: 'Een externe, zoals een netaansluiting of een levering van een leverancier',
          why: 'Over externe partijen heb je geen zeggenschap, dus je volgt ze nauw en beschermt de planning met tijd.',
        },
        {
          q: 'Vier paden komen samen in één livegang. Drie hebben elk 90% kans om op tijd te zijn; de vierde, een levering van een leverancier, 70%. Hoeveel procent kans is er dat de livegang gehaald wordt, als ze onafhankelijk zijn?',
          number: 51,
          tolerance: 1,
          unit: '%',
          why: '0,9 × 0,9 × 0,9 × 0,7 = 0,51, dus ongeveer 51%.',
          hint: 'Schrijf elke kans als kommagetal en vermenigvuldig alle vier.',
        },
        {
          q: 'Twee paden naar een mijlpaal hebben dezelfde engineer in dezelfde weken nodig. Wat betekent dat voor je planning?',
          options: ['Niks, zolang beide paden een buffer van twee weken hebben', 'Het is eigenlijk één wachtrij, dus plan ze na elkaar of zoek een tweede engineer', 'De mijlpaal wordt juist waarschijnlijker, omdat één persoon beide paden in de gaten houdt', 'De paden moeten samen één project worden, dat scheelt rapportage'],
          answer: 'Het is eigenlijk één wachtrij, dus plan ze na elkaar of zoek een tweede engineer',
          why: 'Eén persoon kan niet twee dingen in dezelfde week doen; de paden zijn niet onafhankelijk.',
        },
        {
          q: 'Wat hoort in de schriftelijke afspraak over een koppelvlak tussen twee projecten?',
          options: ['De namen van de projectleiders aan beide kanten en hun vervangers', 'Het budget dat de projecten reserveren voor problemen met de koppeling', 'De volledige programmaplanning met de mijlpalen van beide projecten', 'Wat er overgaat, in welk formaat, en hoe en wanneer het getest wordt'],
          answer: 'Wat er overgaat, in welk formaat, en hoe en wanneer het getest wordt',
          why: 'Een koppelvlak gaat mis op details: inhoud, formaat en testen. De afspraak legt die vast.',
        },
      ],
      practice: [
        {
          q: 'Drie paden komen samen in één opstartdatum. Wat maakt de kans kleiner dat die datum gehaald wordt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Eén pad is een week eerder klaar dan nodig', 'Er komt een vierde pad bij dat ook op tijd moet zijn', 'De planning toont per pad de meest waarschijnlijke datum', 'Twee paden wachten op dezelfde engineer in dezelfde weken', 'Eén pad heeft nog maar 70% kans in plaats van 90%'],
          answers: ['Er komt een vierde pad bij dat ook op tijd moet zijn', 'Twee paden wachten op dezelfde engineer in dezelfde weken', 'Eén pad heeft nog maar 70% kans in plaats van 90%'],
          why: 'Elke extra kans die moet slagen en elke lagere kans verkleint het product, en gedeelde mensen maken van twee paden één wachtrij. Een pad dat vroeg klaar is helpt niet, en de planning zelf verandert de kans niet: ze verstopt hem alleen.',
        },
        {
          q: 'Je moet een koppeling tussen twee projecten onder controle krijgen. Zet de stappen op een verstandige volgorde.',
          kind: 'order',
          items: ['Geef het koppelvlak één eigenaar', 'Leg schriftelijk vast wat er overgaat en in welk formaat', 'Spreek af hoe en wanneer het getest wordt', 'Zet de testdatum als mijlpaal in de integrale planning'],
          why: 'Eerst iemand die erop aanspreekbaar is, dan wat er overgaat, dan hoe je het test, en pas dan kan de testdatum als mijlpaal in de planning die de raad volgt.',
        },
      ],
      situation: {
        scene: 'Je zit op een ERP-programma bij een metaalbedrijf. De ERP-leverancier en de MES-leverancier zeggen allebei dat de koppeling voor productieorders de taak van de ander is. Over tien weken is de livegang, en de koppeling is niet getest.',
        ask: 'Wat doe je?',
        model: 'Ik wijs aan onze kant één eigenaar voor het koppelvlak aan, waarschijnlijk de IT-lead voor productiesystemen, en zet beide leveranciers deze week in één kamer. We schrijven op wat er overgaat, het formaat, wie welk deel bouwt en de testdatum, en allebei tekenen ze. De test gaat als mijlpaal in de integrale planning, die de programmaraad volgt.',
        rubric: [
          'Neemt aan klantkant eigenaarschap voor het koppelvlak',
          'Brengt beide leveranciers tot één schriftelijke afspraak',
          'Zet de test met een datum in de integrale planning',
        ],
        pushback: {
          lines: [
            '“We betalen beide leveranciers. Het is hun probleem om dat uit te zoeken, niet het onze.”',
            '“Tien weken is ruim genoeg. Ze vinden elkaar wel als het testen begint.”',
          ],
          model: '“We betalen ze, en we dragen ook de schade als de livegang schuift. Elke leverancier is alleen verantwoordelijk voor zijn eigen kant, dus het gat ertussen is van ons. Eén overleg en één A4 deze week kost weinig; het in week negen ontdekken kost de livedatum. Zal ik ze voor donderdag uitnodigen?”',
          rubric: [
            'Erkent dat de leveranciers betaald worden om te leveren',
            'Houdt vast aan de klant als eigenaar van het gat ertussen',
            'Stelt een concreet overleg deze week voor',
          ],
        },
      },
      sayIt: 'Leg een programmaraad in 60 seconden uit waarom drie paden van elk 80% kans de opstartdatum tot kop of munt maken.',
      terms: [
        { term: 'Afhankelijkhedenregister', def: 'De lijst afhankelijkheden van het programma, elk met gever, ontvanger, wat er overgaat, wanneer en een afgesproken status.' },
        { term: 'Externe afhankelijkheid', def: 'Iets wat het programma nodig heeft van een externe partij, zoals een leverancier of de netbeheerder, en niet kan sturen.' },
        { term: 'Koppelvlak', def: 'De plek waar het werk van twee projecten in elkaar moet passen, zoals data tussen twee systemen.' },
        { term: 'Samenloopeffect', def: 'Een mijlpaal die door meerdere paden gevoed wordt, is te laat zodra één pad te laat is, dus later dan elk pad doet vermoeden.' },
        { term: 'Integrale planning', def: 'Eén planning boven de projecten met alleen de belangrijkste mijlpalen en de afhankelijkheden ertussen.' },
      ],
    },
    {
      id: 'pm.portfolio.tranches',
      gist: 'Ontwerp tranches die elk een nieuw vermogen leveren binnen wat de zwaarst getroffen groep aankan; te veel verandering tegelijk heet veranderverzadiging.',
      title: 'Tranches, en hoeveel verandering een fabriek aankan',
      pre: [
        {
          q: 'In een fabriek landen vijf verbeterprojecten en een ERP-livegang allemaal in hetzelfde kwartaal op de vloer. Wat is het meest waarschijnlijke resultaat?',
          options: ['Het gaat samen live en de baten komen gewoon eerder binnen', 'Ploegleiders trekken het niet, en een paar veranderingen beklijven niet', 'De projecten delen trainingen en besparen daardoor geld', 'De ERP schuift een paar weken op, en de verbeterprojecten gaan prima'],
          answer: 'Ploegleiders trekken het niet, en een paar veranderingen beklijven niet',
          why: 'Elk plan ziet er op zich goed uit, maar dezelfde mensen dragen ze allemaal terwijl ze ook nog produceren.',
        },
      ],
      parts: [
        {
          id: 'saturation',
          title: 'Veranderverzadiging',
          teach: [
            'Elk projectplan ziet er op zich goed uit, maar de som landt op dezelfde mensen: ploegleiders, planners, operators. Veranderverzadiging (change saturation) is meer verandering op een groep dan die kan opnemen terwijl de productie doorloopt. Je ziet het aan mensen die trainingen missen, aan de oude manier die terugkruipt, aan “alwéér een project?”.',
            'Maak een heatmap van de veranderimpact: groepen onder elkaar, maanden naast elkaar, en per verandering een score van 0 tot 3 voor hoe hard die een groep raakt. Tel de scores per groep per kwartaal op. Komt een groep boven de grens uit die je met de fabriek hebt afgesproken, bijvoorbeeld 5, dan is dat kwartaal te vol.',
          ],
          why: [
            'Een plan telt alleen wat zijn eigen project vraagt. De mensen die alles dragen zien de som, en een mens heeft maar zoveel uren en aandacht naast zijn gewone werk.',
            'Een score maakt de last van verschillende projecten vergelijkbaar en optelbaar. Zo wordt “het voelt te vol” een getal waar je de plantmanager mee aan tafel krijgt.',
          ],
          simpler: [
            'Denk aan een jongleur die er steeds een bal bij krijgt. Eén bal gaat prima, twee ook, maar bij te veel valt alles. Elke bal is op zich licht, maar de jongleur draagt ze allemaal. Zo is het met ploegleiders en projecten.',
            'Denk aan een lift met een bordje voor het maximale gewicht. Elke passagier weegt weinig, maar samen kunnen ze te zwaar zijn. Het bordje toont de som voordat de kabel het moet bewijzen. Een heatmap doet hetzelfde voor een groep mensen: hij telt de last van alle projecten op.',
          ],
          ask: ['r0', 'r2', 'c0'],
        },
        {
          id: 'review',
          title: 'Tranches ontwerpen en beoordelen',
          teach: [
            'Ontwerp tranches met die grens in gedachten. Elke tranche levert een nieuw vermogen (capability): iets nieuws wat de business kan, zoals plannen in één systeem. Hij blijft binnen wat de zwaarst getroffen groep aankan en levert vroeg baten op.\n\nDaarna volgt de transitie: de periode waarin de business overstapt van de oude naar de nieuwe manier, met ondersteuning op de vloer en oud en nieuw een tijdje naast elkaar. De business change manager leidt die.',
            'Bij de tranche-review (end-of-tranche review) kijken de SRO (de eindverantwoordelijke uit de business) en de raad: zijn de vermogens geleverd, worden ze gebruikt, komen de baten op gang, klopt de businesscase nog, en is de volgende tranche nog de juiste? De keuzes: doorgaan, aanpassen, pauzeren of stoppen.\n\nEen programma dat deze review overslaat, gaat drijven. Tranches worden datums in een planning in plaats van besluiten.',
          ],
          why: [
            'Een tranche die meer vraagt dan de drukste groep aankan, blijft niet hangen: mensen vallen terug op het oude. Een nieuw vermogen dat niet in gebruik komt, levert geen baten.',
            'Pas na de livegang zie je of mensen het gebruiken en of de baten komen. Zonder een vast beslismoment gaat het plan gewoon door op de aannames van vorig jaar.',
          ],
          simpler: [
            'Denk aan een nieuw dieet. Verander je in één week alles, dan houd je het niet vol. Verander je steeds één gewoonte, met steun, dan blijft het hangen. Een tranche is zo’n stap, binnen wat de zwakste schakel aankan.',
            'Denk aan een routeplanner die je bij elke pauze vraagt: kloppen de tijden nog, rijden we nog goed, is de bestemming nog hetzelfde? Zonder die vraag rij je door op de eerste route, ook als de weg is afgesloten.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'closure',
          title: 'Afsluiten en de mensenkant',
          teach: [
            'Afsluiting van het programma (programme closure): je sluit een programma af als de visie ver genoeg gehaald is, of als de resterende baten de kosten niet meer waard zijn. Dan sluit je het formeel af en geef je het volgen van de resterende baten aan de lijn (de managers die de dagelijkse operatie draaien).\n\nExperts twisten: sommige organisaties houden een programma jaren open als budgetparaplu. MSP houdt vol dat een programma tijdelijk is; een blijvend programma is eigenlijk een deel van de lijn.',
            'De mensenkant: een SRO vragen af te remmen is lastig als de directie vaste datums beloofd zijn. Kom met de heatmap en twee opties met hun gevolgen, niet met een mening.\n\nZo hoor je dat verzadiging nadert: “de training doen we na de zomer”, “de ploegleiders weten het, ze zaten bij de kick-off”. Scherpe vraag vóór elke tranche: “Welke groep wordt volgend kwartaal het hardst geraakt, en heeft iemand het hun gevraagd?”',
          ],
          why: [
            'Een programma heeft een eigen team en overleg die geld kosten. Na het doel levert dat niets meer op, dus doorgaan betekent betalen voor besturen zonder iets te sturen.',
            'Een besluit dat een groep moet afremmen botst met een belofte aan boven. Cijfers en opties geven de SRO iets om mee terug te gaan, een mening geeft alleen discussie.',
          ],
          simpler: [
            'Denk aan een bouwkeet die na de oplevering blijft staan. Het project is klaar, maar het kost nog steeds huur en iemand moet de koffie zetten. Tijdelijk betekent: opruimen en de rest overdragen aan wie het gebouw gaat gebruiken.',
            'Denk aan iemand die zijn baas moet vertellen dat een afspraak niet lukt. Met alleen een mening wordt het een ruzie. Met een grafiek en twee keuzes kan de baas zelf kiezen. Zo help je de SRO.',
          ],
          example: {
            kind: 'faded',
            text: 'Fabriek A van een ERP-programma staat op het punt tranche 2 te starten: planning en productie in het systeem, livegang gepland in april. Dezelfde fabriek heeft een omstelproject dat in april en mei nieuwe standaarden uitrolt, een 5S-uitrol (de werkplek sorteren en ordenen) in mei, en een nieuwe lockoutprocedure (machines vergrendelen bij onderhoud) in juni.\n\nDe heatmap, met een score van 0–3 voor hoe hard een verandering een groep raakt: ploegleiders krijgen 3 van de ERP, 2 van het omstellen, 2 van 5S en 1 van de lockout, allemaal in het tweede kwartaal. Planners krijgen 3 van alleen de ERP.',
            ask: 'Wat zou jij de SRO voorstellen?',
            reveal: 'Ploegleiders scoren 8 in één kwartaal; spreek met de plantmanager af wat ze aankunnen, zeg 5. De lockoutprocedure is een veiligheidsplicht, die blijft. Schuif 5S naar het derde kwartaal en laat het omstelproject zijn standaarden vóór april op één lijn afronden. Dan is ERP plus omstellen plus lockout 6, nog steeds hoog, dus zet de eerste twee weken van de transitie extra ondersteuning op de vloer.\n\nPlan de tranche-review in juli, met criteria: het aandeel orders dat in het systeem gepland wordt, de planningsdiscipline, en de openstaande issues. Beslis pas dan over tranche 3.',
          },
          ask: ['r3'],
        },
      ],
      said: 'Wat je hoort op de vloer: “Welk project was dit ook alweer?”',
      recall: [
        {
          q: 'Vier projecten landen in één kwartaal bij dezelfde ploegleiders. Welke omschrijving past bij veranderverzadiging?',
          options: ['Meer verandering op één groep dan die naast de productie kan opnemen', 'Meer projecten in het portfolio dan het capexbudget van dit jaar kan betalen', 'Het punt waarop een project zijn baten volledig heeft gerealiseerd', 'Medewerkers die uit principe tegen verandering zijn'],
          answer: 'Meer verandering op één groep dan die naast de productie kan opnemen',
          why: 'Verzadiging gaat over wat één groep kan opnemen, niet over budget of houding.',
        },
        {
          q: 'Een tranche is klaar en de gebruikers werken er een maand mee. Wat beslist de tranche-review dan?',
          options: ['Doorgaan, aanpassen, pauzeren of stoppen, op grond van vermogens, gebruik en baten', 'Welke leverancier het contract krijgt voor de volgende tranche van het werk', 'Hoe het resterende budget over de verschillende projectteams verdeeld wordt', 'Wie een bonus krijgt voor het op tijd en binnen budget leveren van de tranche'],
          answer: 'Doorgaan, aanpassen, pauzeren of stoppen, op grond van vermogens, gebruik en baten',
          why: 'De review maakt van het einde van een tranche een echt besluit over de rest van het programma.',
        },
        {
          q: 'Een heatmap scoort hoe hard elke verandering de ploegleiders raakt (0–3): ERP-planning 3, omstellen 2, 5S 2, een nieuwe veiligheidsprocedure 1. De vestiging sprak af dat meer dan 5 punten in één kwartaal te veel is. Als alle vier in hetzelfde kwartaal landen, hoeveel punten zit het dan boven de grens?',
          number: 3,
          tolerance: 0.5,
          unit: 'punten',
          why: '3 + 2 + 2 + 1 = 8 punten; 8 − 5 = 3 boven de grens.',
          hint: 'Tel de scores van de veranderingen in dat kwartaal op en vergelijk met de grens.',
        },
        {
          q: 'Een programma loopt al twee jaar en een deel van de visie is bereikt. Wanneer sluit je het volgens MSP af?',
          options: ['Pas als de projecten uit het oorspronkelijke plan hun output hebben geleverd', 'Als het budget op is, wat er op dat moment ook bereikt is', 'Als de visie ver genoeg gehaald is, of de rest het niet meer waard is', 'Niet echt: het blijft de paraplu voor toekomstige veranderingen'],
          answer: 'Als de visie ver genoeg gehaald is, of de rest het niet meer waard is',
          why: 'Een programma is tijdelijk; het stopt als het doel bereikt is of de kosten niet meer waard is.',
        },
      ],
      practice: [
        {
          q: 'In een fabriek landen in één kwartaal drie veranderingen op dezelfde ploegleiders. Welke signalen wijzen op veranderverzadiging? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een leverancier levert een week te laat', 'Ploegleiders missen trainingen omdat de productie voorgaat', 'De oude manier van werken kruipt terug', 'Een van de projecten loopt over zijn budget', 'Op de vloer klinkt: “alwéér een project?”'],
          answers: ['Ploegleiders missen trainingen omdat de productie voorgaat', 'De oude manier van werken kruipt terug', 'Op de vloer klinkt: “alwéér een project?”'],
          why: 'Verzadiging zie je aan wat een groep niet meer opneemt: gemiste trainingen, terugval en vermoeidheid. Een late leverancier en een budgetoverschrijding zijn projectproblemen, geen teken dat de groep vol zit.',
        },
        {
          q: 'Een SRO wil weten hoe je van een tranche tot een besluit komt. Zet de stappen op een verstandige volgorde.',
          kind: 'order',
          items: ['Bekijk met een heatmap wat de zwaarst getroffen groep aankan', 'Ontwerp de tranche zo dat hij daarbinnen blijft en een nieuw vermogen levert', 'Zet de transitie op, met ondersteuning op de vloer en oud en nieuw naast elkaar', 'Laat de raad bij de tranche-review beslissen: doorgaan, aanpassen, pauzeren of stoppen'],
          why: 'Eerst de grens van de groep, dan een tranche daarbinnen, dan de overstap met steun, en pas na het gebruik beslist de raad over het vervolg.',
        },
      ],
      situation: {
        scene: 'Je ondersteunt de SRO van een ERP-programma bij een levensmiddelenproducent. De directie is beloofd dat alle fabrieken eind dit jaar live zijn, dus ze wil tranche 2 en 3 parallel draaien. De planners in fabriek A worstelen nog met tranche 1.',
        ask: 'Wat zeg je tegen haar?',
        model: '“Ik snap de druk van die datum. Voordat we beslissen, laat ik je de heatmap zien: de planners zitten al aan hun grens, en tranche 3 landt op hetzelfde team. Optie één: parallel, met een grote kans dat fabriek A terugvalt op spreadsheets. Optie twee: tranche 3 zes weken later, nadat de tranche-review laat zien dat fabriek A stabiel is. Ik adviseer optie twee, met een vaste datum.”',
        rubric: [
          'Erkent de belofte aan de directie',
          'Gebruikt bewijs over wat de groep aankan',
          'Biedt opties met gevolgen en een advies',
        ],
        pushback: {
          lines: [
            '“De directie interesseert zich niet voor heatmaps. Die wil de datum die ik heb genoemd.”',
            '“De planners klagen in het begin altijd. Ze wennen er wel aan.”',
          ],
          model: '“De directie wil de datum én de baten; een fabriek die terugvalt kost allebei. Zes weken nu is goedkoper dan later een tweede livegang. Laten we de planners zelf vragen hoe stabiel ze zijn, en beide opties met jouw advies naar de directie brengen. Dan blijft je verhaal over de datum eerlijk.”',
          rubric: [
            'Erkent haar toezegging aan de directie',
            'Houdt vast aan een review vóór de volgende tranche',
            'Stelt voor de planners te vragen en opties naar de directie te brengen',
          ],
        },
      },
      sayIt: 'Leg een SRO in 60 seconden uit waarom een programma kan mislukken terwijl elk project op tijd levert.',
      terms: [
        { term: 'Veranderverzadiging', def: 'Meer verandering op één groep dan die kan opnemen naast het gewone werk.' },
        { term: 'Vermogen', def: 'Iets nieuws wat de business kan, geleverd door een of meer projecten, zoals plannen in één systeem.' },
        { term: 'Transitie', def: 'De periode waarin de business overstapt van de oude naar de nieuwe manier van werken, met ondersteuning en meten.' },
        { term: 'Tranche-review', def: 'De review aan het eind van een tranche waarin de raad beslist: doorgaan, aanpassen, pauzeren of stoppen.' },
        { term: 'Afsluiting van het programma', def: 'Een programma formeel beëindigen als het doel bereikt is of de kosten niet meer waard is, en het volgen van de baten aan de lijn geven.' },
      ],
    },

    // Onderwerp 2 · Prioriteren en capaciteit
    {
      id: 'pm.portfolio.prioritise',
      gist: 'Scoor projecten op waarde, inspanning, risico en fit, en rangschik op waarde per schaarse dag, want de bottleneck is meestal schaarse experts, niet geld.',
      title: 'Het portfolio prioriteren',
      pre: [
        {
          q: 'Een fabriek heeft 12 verbeterprojecten en capaciteit voor ongeveer 6. Niemand zegt nee. Wat gebeurt er meestal?',
          options: ['De 6 beste projecten worden gedaan', 'Alle 12 gaan langzaam en er komen er weinig af', 'Mensen gaan harder werken en maken er toch 10 af', 'De sponsor stopt stilletjes de zwakste'],
          answer: 'Alle 12 gaan langzaam en er komen er weinig af',
          why: 'Zonder harde streep start alles, en worden de schaarse mensen over alles uitgesmeerd.',
        },
      ],
      parts: [
        {
          id: 'value',
          title: 'Scoren en rangschikken',
          teach: [
            'Een fabriek heeft twaalf verbeterprojecten en niemand zegt nee. Scoor daarom elk project op vier dingen: waarde (euro’s, of een KPI, een kernprestatie-indicator, die per jaar beweegt), inspanning (dagen van de schaarse mensen), risico (de kans dat het niet levert) en fit met de strategie. Houd het grof: een schaal van 1 tot 5 is prima.\n\nHet gaat niet om precisie, maar om het gesprek te verschuiven van “alles is belangrijk” naar “dit vóór dat”.',
            'Wat bepaalt hoeveel er af komt, is de bottleneck: meestal een paar schaarse experts, niet geld. Rangschik daarom op waarde per schaarse dag. Project A levert € 300k per jaar voor 120 dagen van de twee procesengineers: € 2,5k per dag. Project B levert € 150k voor 30 dagen: € 5k per dag. B gaat eerst, al lijkt A groter.\n\nTel onzekerheid mee: de risicogecorrigeerde waarde van € 300k met 50% vertrouwen is € 150k.',
          ],
          why: [
            'Zonder gemeenschappelijke vragen vergelijk je appels met peren, en wint het project van wie het hardst roept. Een grove score dwingt tot dezelfde vragen per project.',
            'Een fabriek kan alleen zoveel afmaken als de smalste schakel toelaat, en dat zijn zelden de euro’s maar de uren van een paar experts. Extra geld helpt niet als die uren op zijn.',
          ],
          simpler: [
            'Denk aan het kiezen van een restaurant met vrienden. Zonder criteria wint wie het hardst roept. Spreek je af dat het betaalbaar, dichtbij en lekker moet zijn, dan praat je over de keuzes in plaats van over wie het zegt.',
            'Denk aan een supermarkt met maar één open kassa. Hoeveel klanten per uur wegkomen hangt van die kassa af, niet van hoeveel er in de winkel lopen. Help dus eerst de klanten die per minuut aan de kassa het meeste opleveren, niet gewoon de grootste karren.',
          ],
          ask: ['r0', 'r1', 'c0'],
        },
        {
          id: 'line',
          title: 'Capaciteit en onderhanden werk',
          teach: [
            'Capaciteit is de harde grens. Tel de schaarse mensen, niet de headcount (het totale aantal medewerkers). Twee procesengineers met elk 120 projectdagen geven 240 dagen.\n\nRangschik de lijst en trek de capaciteitsstreep (capacity line) waar het lopende totaal 240 bereikt. Alles onder de streep wacht. Valkuil: de streep wordt in januari getrokken en in maart stilletjes genegeerd, omdat elk nieuw verzoek “maar een paar dagen” kost.',
            'Onderhanden werk (work in progress) is alles wat gestart en nog niet af is. Hoe lang een project duurt van start tot klaar, de doorlooptijd (lead time), volgt uit onderhanden werk gedeeld door de doorzet (throughput: projecten klaar per periode). Maakt een fabriek drie projecten per kwartaal af, dan duren twaalf open projecten elk zo’n vier kwartalen; zes open projecten zo’n twee.\n\nIn de praktijk is het erger: schakelen en wachten verlagen ook de doorzet. Twaalf projecten op halve snelheid leveren minder op dan zes op volle snelheid.',
          ],
          why: [
            'Dagen van een expert zijn er maar één keer. Elke “paar dagen erbij” komt ergens anders af, en dat zie je pas als dat andere project te laat is.',
            'Een team werkt aan één ding tegelijk. Staan er twaalf projecten open, dan wacht elk project het grootste deel van de tijd op iemand die met een ander bezig is. Wachten kost doorlooptijd, en schakelen eet bovendien werktijd.',
          ],
          simpler: [
            'Denk aan een bus met vijftig stoelen. Je kunt de wachtenden op volgorde zetten, maar bij stoel vijftig gaat de deur dicht. Wie daarna stiekem naast de chauffeur gaat staan, maakt de bus gevaarlijk vol.',
            'Denk aan een kapper die twaalf klanten tegelijk begint te knippen, bij elk een beetje. Niemand is snel klaar en iedereen zit te wachten in de stoel. Maakt de kapper er steeds één af, dan lopen klanten één voor één tevreden weg.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'saynot',
          title: 'Nee zeggen op portfolioniveau',
          teach: [
            'Nee zeggen op portfolioniveau is nooit een kaal nee. Het is “niet nu, en dit is wat het zou verdringen.” Bijvoorbeeld: “We kunnen hiermee starten. Met de mensen die we hebben, betekent dat dat project B stopt of drie maanden opschuift. Wat heeft je voorkeur?” De keuze ligt bij degene die over allebei gaat.\n\nHoud een zichtbare wachtlijst bij, zodat “niet nu” niet “nooit” wordt. Vraag bij elk nieuw verzoek: wat stoppen we om hier ruimte voor te maken?',
          ],
          why: [
            'Een kaal nee voelt als afwijzing en lokt escalatie uit. Een keuze tussen twee dingen laat zien dat capaciteit eindig is, en legt het verlies bij wie over beide beslist.',
          ],
          simpler: [
            'Denk aan een vol bagagerek in de trein. Je zegt niet alleen dat je koffer niet past. Je vraagt wie welke tas weghaalt om plek te maken. Zo wordt de beperking zichtbaar en kiest degene die beide tassen kent.',
          ],
          example: {
            kind: 'worked',
            text: 'MT (managementteam) van een levensmiddelenproducent. Twee procesengineers hebben dit jaar samen 240 projectdagen. Op tafel: A, energiebesparing, € 200k per jaar, 80 dagen. B, kortere omsteltijden, € 180k, 40 dagen. C, een nieuw MES (manufacturing execution system: software die de productieorders op de vloer aanstuurt en vastlegt), € 400k, maar slechts 50% vertrouwen, 200 dagen. D, verpakkingsafval, € 90k, 30 dagen. E, het dashboard van de plantdirecteur, waarde niet genoemd, 40 dagen. Iedereen wil ze alle vijf.\n\nDe uitwerking: waarde per engineersdag is B € 4,5k, D € 3k, A € 2,5k, en C € 1k na de correctie voor 50% risico; E is onbekend. B, D en A kosten samen 150 dagen: daarmee starten. C past niet en is het onzekerst, dus stel je een eerste fase van 60 dagen voor die de grote aanname test voordat je 200 dagen vastlegt. Dan zit je op 210 dagen, met 30 als buffer. Voor E vraag je de plantdirecteur om een getal: “Komt het boven € 2,5k per dag, dan gaat het vóór A.” Dan kiest het MT, niet jij.',
          },
          ask: ['r2'],
        },
      ],
      said: 'Wat je hoort in projecten: “Alles op deze lijst heeft prioriteit één.”',
      recall: [
        {
          q: 'Een project is € 120k per jaar waard en heeft 40 dagen van je schaarse engineers nodig. Wat is de waarde per schaarse dag, in duizenden euro’s?',
          number: 3,
          tolerance: 0.1,
          unit: 'k€ per dag',
          why: '€ 120k gedeeld door 40 dagen is € 3k per schaarse dag.',
          hint: 'Deel de jaarwaarde door het aantal dagen dat de schaarse mensen eraan besteden.',
        },
        {
          q: 'Waarom rangschik je op waarde per schaarse dag en niet op totale waarde?',
          options: ['Het laat zien wat elke dag van je bottleneckmensen oplevert', 'Het bevoordeelt de grootste projecten, die de strategie dragen', 'Het laat zien welke afdeling het grootste deel van het budget krijgt', 'Dan doet het risico van elk project er niet meer toe'],
          answer: 'Het laat zien wat elke dag van je bottleneckmensen oplevert',
          why: 'De schaarse mensen zijn de beperking, dus hun dagen zijn de munteenheid.',
        },
        {
          q: 'De CEO wil dat er nu een nieuw project start. Hoe zeg je nee op portfolioniveau?',
          options: ['“Nee, daar hebben we dit jaar helaas geen capaciteit voor.”', '“We proberen het tussen de andere projecten door te proppen.”', '“Ja, als het team bereid is er een paar weekenden aan te werken.”', '“Dat kan; dan schuift project B drie maanden op. Wat kies je?”'],
          answer: '“Dat kan; dan schuift project B drie maanden op. Wat kies je?”',
          why: 'Het maakt de afweging zichtbaar en legt de keuze bij degene die over allebei gaat.',
        },
        {
          q: 'Waarom leveren twaalf projecten op halve snelheid minder op dan zes op volle snelheid?',
          options: ['De budgetten worden in te kleine stukjes verdeeld', 'De projectmanagers raken overbelast door extra rapportages', 'Schakelen en wachten eten de tijd op', 'Dat is niet zo; de totale output is hetzelfde'],
          answer: 'Schakelen en wachten eten de tijd op',
          why: 'Elk project wacht op mensen die elders bezig zijn, dus alles duurt langer.',
        },
      ],
      practice: [
        {
          q: 'Een MT wil vijf projecten rangschikken voor twee schaarse procesengineers. Welke gegevens heb je per project nodig? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Het aantal medewerkers van de afdeling (de headcount)', 'De waarde per jaar, in euro’s of in een KPI', 'De dagen van de schaarse engineers die het kost', 'De kans dat het project niet levert', 'De fit met de strategie'],
          answers: ['De waarde per jaar, in euro’s of in een KPI', 'De dagen van de schaarse engineers die het kost', 'De kans dat het project niet levert', 'De fit met de strategie'],
          why: 'Je scoort op waarde, inspanning in schaarse dagen, risico en fit met de strategie. De headcount van de afdeling zegt niets over de dagen van de twee engineers die de beperking vormen.',
        },
        {
          q: 'Je moet voor de twee procesengineers de capaciteitsstreep trekken. Zet de stappen op een verstandige volgorde.',
          kind: 'order',
          items: ['Tel de projectdagen van de schaarse mensen: dat is je capaciteit', 'Bereken de waarde per schaarse dag van elk project', 'Rangschik de lijst van hoog naar laag', 'Trek de streep waar het lopende totaal de capaciteit bereikt'],
          why: 'Eerst weet je hoeveel dagen er zijn en wat elk project per dag oplevert, dan rangschik je, en pas dan kun je de streep trekken waar de dagen op zijn.',
        },
      ],
      situation: {
        scene: 'Je zit in het MT van een verpakkingsfabriek. Het portfolio is gerangschikt en de streep is getrokken. De plantdirecteur zegt: “Mijn project gaat er dit kwartaal in. Het is strategisch.” Het staat onder de streep.',
        ask: 'Wat zeg je?',
        model: '“Dat kan best. Laten we het dan zichtbaar maken. Gaat het er nu in, dan schuift het omstelproject, zo’n € 4k per engineersdag waard, naar Q3. Kun je een getal op het jouwe zetten, zodat het MT kan vergelijken?” Houdt hij voet bij stuk, dan beslist het MT met beide getallen op tafel. Ik ga niet met hem over strategie in discussie; ik laat zien wat de keuze kost.',
        rubric: [
          'Weigert niet, maar noemt wat er verdrongen wordt',
          'Vraagt om de waarde in vergelijkbare termen',
          'Laat het besluit bij de mensen die over het portfolio gaan',
        ],
        pushback: {
          lines: [
            '“Iedereen weet dat dit project ertoe doet. Het scoremodel vangt strategie niet.”',
            '“Als mijn project een kwartaal moet wachten, stap ik naar de CEO. Is dat wat je wilt?”',
          ],
          model: '“Het kan heel goed strategisch zijn, en dan moet het ook zo scoren. Welk criterium mist het? Als het MT het dit kwartaal wil, prima, maar dan valt er boven de streep een project af. Die keuze zet ik donderdag op de agenda, zodat het MT het open besluit.”',
          rubric: [
            'Erkent dat het project ertoe kan doen',
            'Houdt vast aan de afgesproken rangorde en de afweging die daarbij hoort',
            'Stelt een open besluit voor op een concreet moment',
          ],
        },
      },
      sayIt: 'Leg een MT in 60 seconden uit waarom ze minder projecten moeten starten om er meer af te maken.',
      terms: [
        { term: 'Bottleneck', def: 'Wat bepaalt hoeveel er af komt; in een portfolio meestal een paar schaarse experts.' },
        { term: 'Waarde per schaarse dag', def: 'Jaarwaarde gedeeld door de dagen van de bottleneckmensen die een project nodig heeft.' },
        { term: 'Risicogecorrigeerde waarde', def: 'Verwachte waarde maal je vertrouwen dat die ook echt geleverd wordt.' },
        { term: 'Capaciteitsstreep', def: 'Het punt in de gerangschikte lijst waar de dagen van de schaarse mensen op zijn.' },
        { term: 'Onderhanden werk', def: 'Alles wat gestart en nog niet af is; hoe meer, hoe langer de doorlooptijd (wet van Little).' },
      ],
    },
    {
      id: 'pm.portfolio.capacity',
      gist: 'Maak een capaciteitsmatrix van de schaarse mensen met hun echte beschikbare dagen, want een paar overboekte rijen verklaren vaak het grootste deel van de vertraging.',
      title: 'Overal dezelfde experts',
      pre: [
        {
          q: 'Een sleutelengineer is voor een kwart van zijn tijd ingepland op elk van vier projecten. Wat gebeurt er meestal?',
          options: ['Elk project wacht op hem, en schakelen eet een groot deel van zijn week', 'Hij levert op alle vier de volle waarde, zolang hij senior is', 'De projecten zijn eerder klaar, omdat ze parallel lopen', 'Er verandert niks, zolang hij voor zichzelf een goede weekplanning maakt'],
          answer: 'Elk project wacht op hem, en schakelen eet een groot deel van zijn week',
          why: 'Eén expert dun uitsmeren maakt hem de bottleneck van vier projecten tegelijk.',
        },
      ],
      parts: [
        {
          id: 'matrix',
          title: 'De capaciteitsmatrix',
          teach: [
            'Bij de meeste klanten is het probleem niet het totaal aan uren, maar dezelfde vijf mensen: de senior procesengineer, de planner die het systeem kent, die ene data-analist. Maak een capaciteitsmatrix (capacity matrix): namen onder elkaar, projecten naast elkaar, dagen per maand in elk vakje, en in een laatste kolom ieders echte beschikbare dagen.\n\nIs een rij overboekt? Dan heeft iemand meer dagen aan projecten beloofd dan hij heeft: een capaciteitsconflict (resource conflict). Vaak vind je twee of drie rode rijen, en die verklaren het grootste deel van de vertraging.',
          ],
          why: [
            'Een totaal aan uren verbergt dat het werk bij één specifieke persoon ligt. Pas als je per naam optelt, zie je dat juist die persoon vier keer is beloofd.',
          ],
          simpler: [
            'Denk aan de agenda van een drukke huisarts. In de totalen van het hele ziekenhuis is er ruimte, maar deze ene dokter heeft vier afspraken op hetzelfde uur. Zo’n dubbel geboekte regel zie je alleen als je per naam kijkt.',
          ],
          ask: ['r1'],
        },
        {
          id: 'availability',
          title: 'Echte beschikbaarheid',
          teach: [
            'Echte beschikbaarheid (real availability) is lager dan mensen denken. Van zo’n 260 werkdagen per jaar gaan er grofweg 50 af aan vakantie, feestdagen, ziekte en opleiding, en algemeen overleg en administratie kosten er nog zo’n 20. Er blijven zo’n 190 echte dagen over.\n\nBesteedt iemand 70% aan zijn eigen werk, dan houdt hij 30% van die 190 over: 57 projectdagen per jaar, ongeveer vijf per maand. Die persoon “twee dagen per week” op je project inplannen is planningsfictie.',
          ],
          why: [
            'Een kalenderjaar telt dagen die niemand echt kan inzetten, en het gewone werk loopt gewoon door. Wie vanaf 260 rekent, plant op dagen die er nooit waren.',
          ],
          simpler: [
            'Denk aan je salaris: bruto lijkt veel, maar na belasting en vaste lasten houd je een deel over om echt uit te geven. Zo is het met dagen: de kalender lijkt vol, maar na vakantie en eigen werk blijft een klein deel voor projecten.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'switching',
          title: 'Schakelen kost tijd',
          teach: [
            'Bij elke contextswitch (context switching) verlies je tijd: je springt naar een ander project en moet de draad weer oppakken. Vuistregel van Gerald Weinberg (1992): met twee projecten verlies je zo’n 20% van je tijd aan schakelen, met drie zo’n 40%, met vijf zo’n 75%. Het is een schatting, geen meting, maar mensen herkennen het.',
            'Bovendien wacht elk project op die persoon, dus de doorlooptijd (lead time: de kalendertijd van start tot klaar) groeit. Beter is minder projecten tegelijk, elk met een echt blok tijd, zoals dinsdag en donderdag voor project A.',
          ],
          why: [
            'Het brein moet bij elke overstap opnieuw laden: waar was ik, wat was het plan. Dat opstarten levert niets op, dus hoe vaker je wisselt, hoe meer tijd erin verdwijnt.',
            'Een project dat steeds wacht tot de expert tijd heeft, staat het grootste deel van de kalender stil. Een vast blok zet die wachttijd om in werktijd.',
          ],
          simpler: [
            'Denk aan een kok die tegelijk vijf pannen bewaakt. Bij elke pan moet hij weer bedenken wat erin zit en hoe lang het al staat. Een groot deel van zijn tijd gaat zitten in het wisselen, niet in het koken.',
            'Denk aan een loodgieter die twee vaste dagen per week bij jou werkt in plaats van elke dag een uurtje bij vijf klanten. Dan kan hij een klus afmaken, en jij weet wanneer hij komt.',
          ],
          ask: ['r3'],
        },
        {
          id: 'conflicts',
          title: 'Conflicten oplossen',
          teach: [
            'Maak afwegingen zichtbaar en laat de eigenaar beslissen. Laat de matrix zien met de rode vakjes en twee opties: “Optie 1: Jan werkt aan A en B, C start in mei. Optie 2: een externe doet C, 40 dagen à € 1.000, dus € 40k.” De eigenaar is degene die over alle betrokken projecten gaat, niet de expert zelf.',
            'Los conflicten niet stilletjes op door mensen ’s avonds te laten doorwerken. Dat verstopt de echte kosten, en je beste mensen branden op. Zo hoor je dat het misgaat: “ligt eigenlijk wel vast”, “ze redt het wel”, “leen hem gewoon een paar dagen”. Scherpe vraag: “Op wiens dagen rekenen we, en heeft zij dit plan gezien?”',
          ],
          why: [
            'Een expert kan niet zelf kiezen tussen projecten van verschillende bazen. Alleen wie over beide gaat kan zeggen welk project mag wachten, mits hij de gevolgen ziet.',
            'Extra uren bovenop een vol rooster verdwijnen uit alle cijfers, dus het plan lijkt te kloppen. De rekening komt later: ziekte, fouten en vertrek.',
          ],
          simpler: [
            'Denk aan twee kinderen die dezelfde fiets willen. De kinderen kunnen niet zelf kiezen. Leg je de keuze bij de ouder, met de gevolgen erbij, dan wordt er beslist in plaats van gesmokkeld: eerst de een, of een tweede fiets lenen.',
            'Denk aan een auto die je steeds met de handrem aan laat rijden. Het lijkt te lukken en je komt aan, maar de remmen slijten en de motor wordt heet. Een expert die ’s avonds doorwerkt, haalt het plan binnen maar betaalt met zichzelf.',
          ],
          example: {
            kind: 'worked',
            text: 'Bij een netbeheerder staat senior planner Fatima op vier projecten, waaronder het jouwe. Elke projectleider ging uit van één dag per week van haar. Haar manager zegt dat ze naast haar gewone planningswerk zo’n vier projectdagen per maand heeft. De pilot van jouw project heeft haar in maart 8 dagen nodig, en twee andere projectleiders rekenen in maart ook op haar.\n\nDe uitwerking: vier projecten van één dag per week is vier dagen per week, zo’n 16 à 17 dagen per maand; ze heeft er 4. Je maakt de matrix voor haar en de twee of drie andere schaarse mensen, vraagt Fatima eerst wat zij realistisch vindt, en neemt hem mee naar degene die over alle vier de projecten gaat, niet naar Fatima. Je komt met opties: “Maart gaat naar de pilot en de anderen schuiven haar werk naar april en mei; of het regiokantoor leent 10 dagen een tweede planner uit; of de pilot schuift een maand op.” Daarna plant iedereen op het besluit, niet op hoop.',
          },
          ask: ['r2', 'c1'],
        },
      ],
      said: 'Wat je hoort in projecten: “Kunnen we Fatima niet gewoon een paar dagen lenen?”',
      recall: [
        {
          q: 'Een expert heeft 190 beschikbare dagen per jaar en besteedt 70% aan zijn eigen werk. Hoeveel projectdagen heeft hij per jaar?',
          number: 57,
          tolerance: 1,
          unit: 'dagen',
          why: '30% van 190 is 57 dagen, ongeveer vijf per maand.',
          hint: 'Reken uit welk deel van zijn tijd overblijft na zijn eigen werk, en neem dat deel van de beschikbare dagen.',
        },
        {
          q: 'Wat zet je in een capaciteitsmatrix?',
          options: ['De totale headcount van de afdelingen die bij de projecten horen', 'De schaarse mensen, hun dagen per project en hun echte beschikbaarheid', 'Het budget per project en hoeveel daarvan tot nu toe al is uitgegeven', 'De uren die per persoon vorig jaar per maand op projecten geboekt zijn'],
          answer: 'De schaarse mensen, hun dagen per project en hun echte beschikbaarheid',
          why: 'Conflicten zitten bij een paar mensen met een naam, niet in de totalen.',
        },
        {
          q: 'Welke manier om een capaciteitsconflict op te lossen verstopt de echte kosten?',
          options: ['De eigenaar twee opties met hun gevolgen laten zien', 'De start van een van de projecten uitstellen', 'De expert vragen ’s avonds door te werken', 'Een externe inhuren voor een deel van het werk'],
          answer: 'De expert vragen ’s avonds door te werken',
          why: 'De kosten worden onzichtbaar en komen terecht bij je beste mensen.',
        },
        {
          q: 'Waarom draai je minder projecten tegelijk met dezelfde experts?',
          options: ['Dan hoeven de experts minder reistijd tussen locaties te maken', 'De meeste managers vinden een korte lijst gewoon prettiger', 'Het scheelt vooral vergaderingen, en de doorlooptijd blijft hetzelfde', 'Minder schakelen en wachten, dus elk is eerder klaar'],
          answer: 'Minder schakelen en wachten, dus elk is eerder klaar',
          why: 'Gerichte blokken tijd verkorten de doorlooptijd van elk project.',
        },
      ],
      practice: [
        {
          q: 'Een senior planner heeft op papier 260 werkdagen, maar haalt maar een klein deel voor projecten. Welke dingen verklaren dat? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Haar projecten zijn te klein voor de hoeveelheid werk', 'Vakantie, feestdagen, ziekte en opleiding', 'Algemeen overleg en administratie', 'Haar eigen werk dat gewoon doorloopt', 'Een lager salaris dan haar collega’s'],
          answers: ['Vakantie, feestdagen, ziekte en opleiding', 'Algemeen overleg en administratie', 'Haar eigen werk dat gewoon doorloopt'],
          why: 'Van de 260 dagen gaan er zo’n 50 af aan vakantie, ziekte en opleiding, nog zo’n 20 aan overleg en administratie, en haar eigen werk neemt een groot deel van de rest. Projectgrootte en salaris veranderen niets aan haar dagen.',
        },
        {
          q: 'Een projectleider vraagt je wat de begrippen betekenen die je in de capaciteitsmatrix gebruikt. Koppel elk begrip aan zijn omschrijving.',
          kind: 'match',
          pairs: [['Capaciteitsmatrix', 'Namen onder elkaar, projecten naast elkaar, dagen in elk vakje'], ['Capaciteitsconflict', 'Iemand heeft meer dagen beloofd dan hij heeft'], ['Contextswitch', 'Tijd verliezen door van het ene project naar het andere te springen'], ['Doorlooptijd', 'De kalendertijd van start tot klaar']],
          why: 'De matrix toont wie hoeveel aan welk project besteedt, een conflict is een overboekte rij, een contextswitch kost tijd bij het wisselen, en doorlooptijd is de kalendertijd van start tot klaar.',
        },
      ],
      situation: {
        scene: 'Je zit bij een levensmiddelenproducent. Drie projectleiders vertellen je alle drie dat dezelfde data-analist in juni “eigenlijk wel vastligt” voor hen. De analist zegt in overleggen niks.',
        ask: 'Wat doe je?',
        model: 'Ik zou de analist eerst onder vier ogen vragen hoeveel dagen ze in juni echt heeft en wat ze heeft toegezegd. Dan zet ik het in een simpele matrix en neem het mee naar de operationeel manager die over de projecten gaat: “Ze heeft 8 dagen, we vragen er 25. Hier zijn twee opties.” Het besluit ligt bij hem, en ik vertel de drie projectleiders vooraf dat het eraan komt.',
        rubric: [
          'Checkt de echte beschikbaarheid rechtstreeks bij de expert',
          'Maakt de overboeking zichtbaar in getallen',
          'Komt met opties bij de eigenaar in plaats van op de gang te onderhandelen',
        ],
        pushback: {
          lines: [
            '“Ze zei tegen mij dat juni prima was. Mijn project was eerst, dus ze is van mij.”',
            '“Waarom maak je er zo’n punt van? Ze redt het wel; dat doet ze altijd.”',
          ],
          model: '“Dat geloof ik, en waarschijnlijk zei ze het tegen jullie alle drie. Drie keer ‘ligt eigenlijk wel vast’ is meer dan één persoon. Ik wil deze week met de drie projectleiders en haar om tafel om juni per dag te verdelen. Dan weet iedereen wat hij krijgt.”',
          rubric: [
            'Erkent zijn claim zonder hem weg te wuiven',
            'Benoemt de overbelasting helder',
            'Stelt een concrete gezamenlijke verdeling voor, met de analist erbij',
          ],
        },
      },
      sayIt: 'Leg een projectleider in 60 seconden uit waarom “twee dagen per week Fatima” waarschijnlijk niet bestaat.',
      terms: [
        { term: 'Capaciteitsmatrix', def: 'Namen verticaal, projecten horizontaal, dagen per vakje, met ieders echte beschikbaarheid in de laatste kolom.' },
        { term: 'Capaciteitsconflict', def: 'Meer dagen aan projecten beloofd dan iemand echt heeft.' },
        { term: 'Echte beschikbaarheid', def: 'De dagen die overblijven voor projecten na vakantie, ziekte, opleiding, overleg en het eigen werk.' },
        { term: 'Contextswitch', def: 'Tijd die je verliest als iemand tussen projecten springt en de draad weer moet oppakken.' },
        { term: 'Doorlooptijd', def: 'De kalendertijd van start tot klaar, inclusief al het wachten.' },
      ],
    },
    {
      id: 'pm.portfolio.costofdelay',
      gist: 'Kosten van vertraging is de waarde die je per tijdseenheid verliest zolang iets niet live is; bij gelijke kosten gaat de kortste klus voor.',
      title: 'Kosten van vertraging: wat wachten kost',
      pre: [
        {
          q: 'Twee capexprojecten hebben elk 3 maanden van hetzelfde engineeringteam nodig. Project A bespaart € 40k per maand zodra het live is, project B € 10k per maand. Welke volgorde kost het minst?',
          options: ['B eerst, omdat dat het kleinere en veiligere project is', 'Maakt niet uit, want de totale besparing is uiteindelijk gelijk', 'A eerst, want wachten kost bij A het meest per maand', 'Allebei op halve snelheid, zodat ze allebei eerder verdienen'],
          answer: 'A eerst, want wachten kost bij A het meest per maand',
          why: 'Wat wacht, mist 3 maanden zijn maandbesparing: B laten wachten kost € 30k, A laten wachten € 120k.',
        },
      ],
      parts: [
        {
          id: 'cod',
          title: 'Wat wachten kost',
          teach: [
            'Kosten van vertraging (cost of delay) is de waarde die je per tijdseenheid verliest zolang iets niet live is. Een persproject dat € 40k per maand gaat besparen, kost € 40k voor elke maand dat het wacht. Een portfolio van investeringsprojecten (capex: geld voor machines en gebouwen) heeft de besparingen meestal al in euro’s, dus je kunt echt geld gebruiken.\n\nDon Reinertsen, een schrijver over productontwikkeling, noemt dit het ene getal om te kwantificeren als je er maar één kwantificeert.',
            'Het urgentieprofiel (urgency profile) laat zien hoe de kosten van vertraging in de tijd veranderen. Standaard: elke maand ongeveer dezelfde kosten. Vaste datum (fixed date): weinig kosten tot een deadline, dan ineens veel, zoals de productiestart van een klant of een nieuwe wettelijke eis. Spoed (expedite): nu meteen heel hoog, zoals een lijn die stilstaat.\n\nHet profiel bepaalt of “later” goedkoop of duur is.',
          ],
          why: [
            'Wachten voelt gratis omdat er niets zichtbaars gebeurt. Maar elke maand dat een besparing niet loopt, is geld dat je nooit meer terugkrijgt.',
            'De schade van wachten hangt af van wat er op het spel staat. Vóór een deadline kost een week niets, erna staat de hele klantafspraak of een boete op het spel.',
          ],
          simpler: [
            'Denk aan een kapotte vriezer die nog niet vervangen is. Elke dag dat hij uit staat, bederft er eten. Dat bederf telt per dag, ook als niemand het ziet. Zo tellen kosten van vertraging per maand.',
            'Denk aan het inleveren van een belastingaangifte. Een week eerder of later maakt niets uit, tot de deadline. Daarna volgt een boete. Zo werkt een vaste datum. Een lekkende kraan kost elke dag hetzelfde: dat is het standaardprofiel.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'cd3',
          title: 'CD3: de volgorde bepalen',
          teach: [
            'CD3 is kosten van vertraging gedeeld door de duur. Het zet een wachtrij op volgorde als één team één klus tegelijk doet: hoogste eerst. Een project dat € 24k per maand bespaart en 3 maanden duurt, heeft CD3 = 24 ÷ 3 = 8.\n\nHet is een vuistregel die vaak wint van op gevoel kiezen, en je kunt de volgorde narekenen.',
            'Waarom werkt het? Met één team wacht wat als tweede komt op wat als eerste komt, en mist het zolang zijn maandelijkse kosten van vertraging. Zijn de kosten per maand gelijk, dan gaat de kortste klus voor: dan wacht de ander het minst lang. Vergelijk het totaal per volgorde en kies de laagste.',
          ],
          why: [
            'Een klus die snel af is, zet zijn besparing al aan het werk en laat de tweede maar kort wachten. Een lange klus vooraan laat de ander lang wachten voor niets extra’s.',
            'De kosten van wachten tellen per maand en per project. Daarom is de vraag niet welke klus groter is, maar welke volgorde samen de minste maanden vertraging oplevert.',
          ],
          simpler: [
            'Denk aan twee klanten bij één kassa met dezelfde haast. De ene heeft twee boodschappen, de andere veertig. Laat je de grote klant eerst, dan wacht de kleine zonder reden lang. De korte eerst kost samen de minste wachttijd.',
            'Denk aan één loodgieter en twee lekken. Het grote lek kost een hele dag werk, het kleine een paar minuten. Begin bij het kleine: dat staat meteen stil en het grote lek wacht nauwelijks langer. Wat telt is hoeveel lekkage elk uur werk van de loodgieter stopt.',
          ],
          example: {
            kind: 'faded',
            text: 'De investeringscommissie van een zuivelfabriek heeft één engineeringteam voor drie projecten.\n\nC, een nieuwe CIP-installatie (clean-in-place: automatisch reinigen van tanks en leidingen): bespaart € 25k per maand, duurt 4 maanden. D, energieterugwinning uit de koelers: € 15k per maand, 2 maanden. E, een inpaklijn voor een nieuwe klant: het contract start in maand 6, en elke maand daarna zonder lijn kost € 60k; duurt 3 maanden.',
            ask: 'In welke volgorde zou jij ze doen, en waarom?',
            reveal: 'E heeft een vaste datum: hij moet eind maand 6 klaar zijn, dus uiterlijk in maand 4 starten. CD3 voor de andere twee: D 15 ÷ 2 = 7,5, C 25 ÷ 4 = 6,25.\n\nVolgorde D, E, C: D klaar in maand 2, E in maand 5 (op tijd), C wacht 5 maanden: 5 × 25 = € 125k. Volgorde C, E, D: E is een maand te laat (€ 60k) en D wacht 7 maanden (€ 105k): € 165k. Volgorde E, D, C: D wacht 3 maanden (€ 45k), C wacht 5 (€ 125k): € 170k. Dus D, E, C, en je laat de commissie alle drie de totalen zien.',
          },
          ask: ['r0', 'r2', 'c1'],
        },
        {
          id: 'limits',
          title: 'Grenzen van CD3',
          teach: [
            'Schattingen zijn grof. Joshua Arnold, een adviseur die hier veel over schreef, stelt dat in de meeste portfolio’s een paar projecten het grootste deel van de kosten van vertraging dragen. De orde van grootte telt dus meer dan de decimalen. CD3 is om te ordenen, niet om te beslissen of iets het doen waard is.\n\nHet past ook niet als verschillende mensen werk parallel doen. Een project met een vaste datum heeft een uiterste startdatum nodig, niet alleen een plek in de rij.',
            'De mensenkant: een eurobedrag op wachten verschuift de discussie van “mijn project is strategisch” naar “wat kost een maand later, en wie betaalt dat?”\n\nLet op de verborgen wachtrij (hidden queue): projecten die wachten op goedkeuring, een offerte of een engineer verliezen ook geld, maar niemand ziet die rij. Scherpe vraag voor elke investeringscommissie: “Als dit drie maanden later start, wat verliezen we dan, in euro’s per maand?”',
          ],
          why: [
            'CD3 deelt door de duur en vergelijkt de besparing niet met wat het project kost. Een klein, goedkoop project kan dus hoog scoren zonder de moeite waard te zijn.',
            'Een getal in euro’s is lastiger te ontlopen dan een woord als “strategisch”. Wie wil dat zijn project vooraan staat, moet nu de schade van wachten onderbouwen.',
          ],
          simpler: [
            'Denk aan een boodschappenlijstje dat je op haast hebt gezet. Het zegt wat je eerst haalt, niet of je de spullen überhaupt nodig hebt. Of iets de moeite waard is, beslis je eerder, aan de hand van kosten en opbrengst.',
            'Denk aan een file waarvan je alleen de kop ziet. Auto’s staan ook verderop stil, maar niemand telt ze. Zo kosten projecten die op een handtekening wachten geld terwijl niemand die rij ziet. Tel de wachtrij mee en je ziet wat wachten kost.',
          ],
          ask: ['r3'],
        },
      ],
      said: 'Wat je hoort in investeringsoverleggen: “Het ligt al een jaar te wachten, dan maakt een kwartaal meer ook niet uit.”',
      recall: [
        {
          q: 'Een fabrieksproject gaat € 30k per maand besparen zodra het live is en heeft 2 maanden van het engineeringteam nodig. Wat is de CD3 (maandelijkse kosten van vertraging in duizenden euro’s, gedeeld door de duur in maanden)?',
          number: 15,
          tolerance: 0.1,
          unit: '',
          why: '€ 30k per maand ÷ 2 maanden = 15.',
          hint: 'Deel de maandbesparing, in duizenden, door het aantal maanden dat het team nodig heeft.',
        },
        {
          q: 'Een fabriek moet een nieuw systeem draaien voor een wettelijke termijn. Hoe ziet het urgentieprofiel van die vaste datum eruit?',
          options: ['Kosten van vertraging die per maand ongeveer gelijk blijven', 'Kosten van vertraging die nu het hoogst zijn en dan snel wegzakken', 'Een waarde die langzaam groeit naarmate je langer wacht', 'Weinig kosten tot een deadline, dan ineens hoge kosten'],
          answer: 'Weinig kosten tot een deadline, dan ineens hoge kosten',
          why: 'Vóór de deadline is wachten goedkoop; erna staat de hele waarde of een boete op het spel.',
        },
        {
          q: 'Eén team, twee projecten. A: € 20k per maand, 2 maanden. B: € 20k per maand, 4 maanden. Welke volgorde kost in totaal de minste vertraging, en waarom?',
          options: ['B eerst, omdat het grotere project meer waarde draagt', 'A eerst: bij gelijke kosten van vertraging gaat de kortste klus voor', 'Maakt niet uit, omdat de bedragen per maand gelijk zijn', 'Allebei tegelijk op halve snelheid, zodat geen van beide wacht'],
          answer: 'A eerst: bij gelijke kosten van vertraging gaat de kortste klus voor',
          why: 'A eerst: B wacht 2 maanden, € 40k. B eerst: A wacht 4 maanden, € 80k.',
        },
        {
          q: 'Je team bespreekt hoe je CD3 gaat gebruiken. Waar is CD3 niet voor bedoeld?',
          options: ['Beslissen of een project het doen waard is', 'Een wachtrij met klaar werk voor één team ordenen', 'Projecten met besparingen in euro’s vergelijken', 'De prijs van wachten zichtbaar maken in een overleg'],
          answer: 'Beslissen of een project het doen waard is',
          why: 'CD3 ordent werk dat al de moeite waard is; óf je het doet is een vraag voor de businesscase.',
        },
      ],
      practice: [
        {
          q: 'Een investeringscommissie ziet vier projecten. Welke hebben een vaste datum als urgentieprofiel? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een energiebesparing die per maand ongeveer evenveel oplevert', 'Een inpaklijn die klaar moet zijn voor de productiestart van een nieuwe klant', 'Een lijn die stilstaat en nu meteen weer moet draaien', 'Een systeemwijziging door een nieuwe wettelijke eis met een deadline'],
          answers: ['Een inpaklijn die klaar moet zijn voor de productiestart van een nieuwe klant', 'Een systeemwijziging door een nieuwe wettelijke eis met een deadline'],
          why: 'Bij een vaste datum zijn de kosten laag tot een deadline en daarna ineens hoog, zoals bij een klantstart of een wettelijke eis. Een gelijkmatige besparing is standaard en een stilstaande lijn is spoed.',
        },
        {
          q: 'Je moet twee projecten voor één team in volgorde zetten. Zet de stappen op een verstandige volgorde.',
          kind: 'order',
          items: ['Bepaal per project de kosten van vertraging per maand', 'Deel die kosten door de duur in maanden (CD3)', 'Bereken het totaal aan wachtkosten voor elke volgorde', 'Kies de volgorde met het laagste totaal'],
          why: 'Eerst de kosten per maand, dan CD3 om een volgorde voor te stellen, dan reken je de totalen per volgorde na en kies je de laagste.',
        },
      ],
      situation: {
        scene: 'Je zit in de investeringscommissie van een kunststofverwerker. De plantmanager wil zijn nieuwe robotcel eerst: € 8k per maand besparing, 5 maanden van het engineeringteam. Daarna in de rij staat een nieuwe droger die € 20k per maand aan energie en uitval bespaart en 2 maanden duurt.',
        ask: 'Wat zeg je?',
        model: '“Laten we kijken wat wachten kost. Robotcel eerst betekent dat de droger 5 maanden wacht: 5 × € 20k is € 100k. Droger eerst betekent dat de robot 2 maanden wacht: 2 × € 8k is € 16k. Droger eerst scheelt dus zo’n € 84k, tenzij de robotcel een deadline heeft die ik niet ken. Is die er?”',
        rubric: [
          'Rekent de kosten van vertraging van beide volgordes uit',
          'Laat het verschil in euro’s zien',
          'Checkt op een vaste datum voordat hij concludeert',
        ],
        pushback: {
          lines: [
            '“De robotcel is de toekomst van deze fabriek. Dat kun je niet terugbrengen tot een maandbesparing.”',
            '“Die besparingen zijn toch gokken. Waarom zou je een berekening op gokken vertrouwen?”',
          ],
          model: '“Heeft de robotcel strategische waarde boven die € 8k, laten we die dan benoemen: een klant, een tekort aan mensen, een datum. Dan gaat het mee in de kosten van vertraging. De getallen zijn grof, ja, maar het verschil is groot: zelfs als de droger de helft bespaart, gaat hij nog voor. Zullen we het strategische deel toevoegen en het samen opnieuw doorrekenen?”',
          rubric: [
            'Erkent het strategische argument',
            'Houdt vast aan het vergelijken van wat wachten kost',
            'Stelt voor de ontbrekende waarde toe te voegen en samen door te rekenen',
          ],
        },
      },
      sayIt: 'Leg een investeringscommissie in 60 seconden uit hoe kosten van vertraging de volgorde van projecten verandert, met één berekening.',
      terms: [
        { term: 'Kosten van vertraging', def: 'De waarde die je verliest per tijdseenheid dat iets nog niet live is, zoals besparing per maand.' },
        { term: 'Urgentieprofiel', def: 'Hoe de kosten van vertraging in de tijd veranderen: standaard, vaste datum, spoed en andere.' },
        { term: 'Vaste datum', def: 'Een urgentieprofiel waarbij wachten goedkoop is tot een deadline en daarna duur.' },
        { term: 'CD3', def: 'Kosten van vertraging gedeeld door de duur, om een wachtrij werk voor één team te ordenen.' },
        { term: 'Verborgen wachtrij', def: 'Projecten die wachten op goedkeuring, offertes of mensen, en waarde verliezen zonder dat iemand die rij ziet.' },
      ],
    },
    {
      id: 'pm.portfolio.balance',
      gist: 'Haal verplichte projecten er bovenaf, verdeel capaciteit vooraf in strategische potjes, en toets elk project met de vraag of je het vandaag zou starten.',
      title: 'Het portfolio in balans brengen en opschonen',
      pre: [
        {
          q: 'De lijst van een fabriek telt 22 lopende projecten. Zeven bewegen al zes maanden niet, maar niemand heeft ze gestopt. Wat kosten ze?',
          options: ['Aandacht en tijd, en ze verbergen hoe vol het portfolio is', 'Niks, want er werkt op dit moment niemand meer aan', 'Het budget dat er eerder al aan is uitgegeven', 'Ze besparen geld, want ze staan officieel in de wacht'],
          answer: 'Aandacht en tijd, en ze verbergen hoe vol het portfolio is',
          why: 'Stilstaande projecten kosten nog steeds overlegtijd, rapportage en aandacht, en laten de lijst lijken op werk dat gaat gebeuren.',
        },
      ],
      parts: [
        {
          id: 'mandatory',
          title: 'Portfolio en verplicht werk',
          teach: [
            'Portfoliomanagement (portfolio management) is de projecten, programma’s en gewone operationele taken van een organisatie sturen als één groep, om de strategie te halen. Het stelt drie vragen: doen we de juiste projecten, in de juiste mix, en zijn ze het nog waard?\n\nEen rangorde beantwoordt maar een deel daarvan. Deze les gaat over de mix en over het opschonen.',
            'Haal elk verplicht project (mandatory project) eruit voordat je rangschikt: veiligheid, wettelijke eisen, een vergunning houden. Zo’n project gebruikt capaciteit, wat zijn score ook is.\n\nMaar zet vraagtekens bij het etiket. “Verplicht” is een populaire manier om voor te dringen. Vraag: welke wet of klanteis, per wanneer, en wat is de kleinste scope die eraan voldoet? Vaak blijkt het verplichte deel veel kleiner dan wat er gevraagd werd.',
          ],
          why: [
            'Een lijst met losse beslissingen mist het geheel. Projecten die elk goed lijken, kunnen samen de verkeerde mix vormen of capaciteit opeten voor werk dat niet meer telt.',
            'Een project dat moet, valt niet te kiezen: het gebeurt toch. Het meenemen in de rangschikking verdringt je echte keuzes, terwijl alleen de omvang nog te sturen is.',
          ],
          simpler: [
            'Denk aan een boekenkast. Elk boek is op zich goed, maar je kijkt ook naar het geheel: te veel kookboeken, geen woordenboek, en een paar boeken die je nooit meer openslaat. Ruim op en vul aan.',
            'Denk aan de huur en de verzekering in je maandbudget. Die betaal je altijd eerst, hoe gezellig de rest ook is. Alleen over de rest kun je kiezen. Maar controleer wel of je verzekering echt zo duur moet zijn.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'buckets',
          title: 'Strategische potjes',
          teach: [
            'Strategische potjes (strategic buckets) verdelen de capaciteit of het geld vooraf over soorten werk, bijvoorbeeld 50% draaien (de fabriek laten draaien: vervangingen, onderhoud), 30% verbeteren (kosten en kwaliteit) en 20% groeien (nieuwe producten, nieuwe markten). Je rangschikt binnen elk potje.\n\nRobert Cooper, een onderzoeker naar productontwikkeling, raadt dit aan zodat veel kleine, veilige projecten de strategische niet verdringen.',
            'De verdeling is een jaarlijkse managementkeuze, geen formule. Eerst haal je het verplichte deel eraf, daarna verdeel je de rest. Heeft een fabriek € 2,0 miljoen en kost het verplichte deel € 0,4 miljoen, dan verdeel je € 1,6 miljoen: bij 50% draaien is dat € 800k.',
          ],
          why: [
            'Veilige projecten hebben een betrouwbare, snelle opbrengst en winnen elke rangschikking. Zonder vaste verdeling blijft er niets over voor werk met een grote, maar onzekere winst.',
            'Het verplichte deel valt niet te kiezen en komt dus altijd eerst. Wat overblijft is wat de directie echt kan sturen, dus alleen daarover maak je de verdeling.',
          ],
          simpler: [
            'Denk aan een gezinsbudget met potjes voor boodschappen, sparen en uitjes. Zonder potjes gaat alles naar de boodschappen en blijft er nooit iets over voor dat ene uitje. De potjes beschermen wat belangrijk maar niet dringend is.',
            'Denk aan een taart waar eerst de belasting af gaat. Wat overblijft, snij je in stukken voor draaien, verbeteren en groeien. Wie de stukken verdeelt over de hele taart, belasting inbegrepen, rekent zich rijk.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'zombies',
          title: 'Opschonen: zombieprojecten',
          teach: [
            'Houd elk kwartaal een portfolioreview (portfolio review): is elk lopend project nog in lijn met de strategie, nog de moeite waard, nog haalbaar? Stop zombieprojecten (zombie projects): officieel nog in leven, maar ze bewegen niet of hebben geen realistische businesscase meer. Signalen: drie maanden geen voortgang, geen sponsor te zien, een team dat “wacht op” iets.\n\nElke stop maakt capaciteit vrij.',
            'De beste toets: “Als we hier nog niet aan begonnen waren, zouden we er vandaag aan beginnen?” Die vraag negeert het geld dat al is uitgegeven, want dat krijg je toch niet terug. Een directie die nooit iets stopt, heeft geen portfoliomanagement, alleen een lijst.',
          ],
          why: [
            'Projecten sterven niet vanzelf: niemand stopt iets wat een eigenaar en een budget heeft. Zonder vast moment om te kijken blijft het door leven, en eet het aandacht en mensen.',
            'Geld dat al is uitgegeven krijg je niet terug, hoe het project ook verdergaat. Alleen wat nog moet komen en wat het oplevert is nog te beïnvloeden, dus alleen dat telt.',
          ],
          simpler: [
            'Denk aan een kast vol spullen die je nooit gebruikt. Ze zijn niet kapot, maar nemen plek in. Kijk je er elk kwartaal naar met de vraag of je ze nog zou kopen, dan komt er ruimte vrij voor wat je wél nodig hebt.',
            'Denk aan een film die je na een uur saai vindt. De kaartjes zijn al betaald. Blijf je zitten omdat je betaald hebt, dan verlies je ook nog je avond. Je vraagt beter: zou ik nu nog kaartjes kopen?',
          ],
          example: {
            kind: 'faded',
            text: 'Een metaalbedrijf heeft voor volgend jaar € 3,0 miljoen aan capex en 18 projecten op de lijst. Twee heten verplicht: brandveiligheid (€ 400k, waarvan een inspectierapport € 250k dit jaar eist) en een emissiefilter (€ 250k, wettelijke deadline volgend najaar).\n\nVijf projecten laten al meer dan drie maanden geen voortgang zien. Eén ervan, een nieuwe magazijnindeling, verloor zijn sponsor toen de logistiek manager vertrok. Op de lijst staan twaalf vervangingsprojecten en maar één dat op nieuwe producten gericht is.',
            ask: 'Wat zou jij voorstellen voor de jaarlijkse portfolioreview?',
            reveal: 'Eerst het verplichte deel: € 250k brandveiligheid plus € 250k filter is € 500k; de overige € 150k brandveiligheid concurreert zoals elk ander project. Van de € 2,5 miljoen die overblijft, stel je potjes voor, bijvoorbeeld 50% draaien (€ 1,25 miljoen), 30% verbeteren (€ 750k), 20% groeien (€ 500k), en laat je het MT de verdeling kiezen.\n\nNeem de vijf stilstaande projecten een voor een door met de vraag “zouden we er vandaag aan beginnen?” en stop in elk geval de magazijnindeling, tenzij iemand hem oppakt. Rangschik binnen elk potje en beperk hoeveel er tegelijk lopen.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'Wat je hoort bij portfolioreviews: “We kunnen nu niet stoppen, we hebben er al zoveel in gestoken.”',
      recall: [
        {
          q: 'Waarom haal je verplichte projecten er bovenaf voordat je de rest rangschikt?',
          options: ['Ze hebben de hoogste waarde per schaarse dag van de hele lijst', 'Finance boekt ze toch al in een apart budget, buiten de capex', 'Ze moeten hoe dan ook gebeuren, dus gebruiken ze eerst capaciteit', 'De directie ziet ze liever niet in de rangorde naast de rest'],
          answer: 'Ze moeten hoe dan ook gebeuren, dus gebruiken ze eerst capaciteit',
          why: 'Rangschikken heeft dan geen zin; wat telt is hun scope beperken tot wat echt nodig is.',
        },
        {
          q: 'Je wilt voorkomen dat kleine, veilige projecten het strategische werk verdringen. Hoe werken strategische potjes?',
          options: ['Groepen projecten met één gezamenlijke sponsor en één budgetregel', 'Capaciteit vooraf verdeeld over soorten werk, rangschikken per soort', 'De drie grootste projecten die samen de strategie dragen', 'Reserves voor spoedprojecten die in de loop van het jaar nog opkomen'],
          answer: 'Capaciteit vooraf verdeeld over soorten werk, rangschikken per soort',
          why: 'Potjes beschermen strategisch werk tegen verdringing door kleine, veilige projecten.',
        },
        {
          q: 'Een fabriek heeft € 3,0 miljoen capex. Verplichte veiligheids- en milieuprojecten kosten € 0,6 miljoen. De rest wordt verdeeld: 50% draaien, 30% verbeteren en 20% groeien. Hoeveel gaat er naar verbeteren, in duizenden euro’s?',
          number: 720,
          tolerance: 5,
          unit: 'k€',
          why: '€ 3,0 miljoen − € 0,6 miljoen = € 2,4 miljoen; 30% van € 2,4 miljoen = € 720k.',
          hint: 'Haal eerst de verplichte projecten eraf en neem dan het verbeteraandeel van wat overblijft.',
        },
        {
          q: 'Je zit bij een portfolioreview en een project sleept al jaren voort. Welke vraag ontmaskert een zombieproject het best?',
          options: ['Hoeveel hebben we er tot nu toe in totaal aan uitgegeven?', 'Wie sponsort het nu, en hoe vaak komt de stuurgroep nog bijeen?', 'Staat het dit jaar nog op de slide met de strategie?', 'Waren we nog niet begonnen, zouden we het vandaag starten?'],
          answer: 'Waren we nog niet begonnen, zouden we het vandaag starten?',
          why: 'Die vraag negeert geld dat al weg is en toetst of het project nu zijn plek verdient.',
        },
      ],
      practice: [
        {
          q: 'Een metaalbedrijf maakt zijn capexlijst op. Welke projecten haal je er als verplicht bovenaf, voordat je rangschikt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een energiebesparing waar de directie een voorkeur voor heeft', 'Een emissiefilter met een wettelijke deadline volgend jaar', 'Een project dat de sponsor verplicht noemt zonder wet of klanteis', 'Een vergunning die verloopt als het werk niet gebeurt'],
          answers: ['Een emissiefilter met een wettelijke deadline volgend jaar', 'Een vergunning die verloopt als het werk niet gebeurt'],
          why: 'Verplicht is wat moet om veiligheid, wetgeving of een vergunning te houden. Een voorkeur van de directie of een etiket van de sponsor zonder wet of klanteis is dat niet: daar vraag je naar de kleinste scope en rangschik je gewoon mee.',
        },
        {
          q: 'Je bereidt een kwartaalreview voor. Zet de stappen op een verstandige volgorde.',
          kind: 'order',
          items: ['Bekijk elk lopend project: nog in lijn met de strategie en haalbaar?', 'Stel de vraag: zouden we er vandaag aan beginnen?', 'Stop de zombieprojecten die daar niet tegen kunnen', 'Zet de vrijgekomen capaciteit in voor wat wacht'],
          why: 'Eerst kijk je naar elk project, dan toets je ze met de vraag of je er vandaag aan zou beginnen, dan stop je wat niet standhoudt, en pas dan komt er capaciteit vrij voor het werk dat wacht.',
        },
      ],
      situation: {
        scene: 'Je begeleidt de kwartaalreview van het portfolio bij een levensmiddelenproducent. Het automatiseringsproject van de plantdirecteur staat al vijf maanden stil omdat de leverancier failliet ging, maar hij weigert het te stoppen: “We hebben er € 180k in gestoken.”',
        ask: 'Wat zeg je?',
        model: '“Die € 180k is weg, wat we vandaag ook besluiten, dus laten we vooruit kijken. Wat is er nodig om te herstarten: een nieuwe leverancier, hoe lang, wat kost het? Is dat nog steeds beter dan wat de vrijgekomen engineers elders kunnen doen, dan blijft het, met een herstartdatum. Zo niet, dan stoppen we het formeel, bewaren wat we geleerd hebben, en zetten het terug op de lijst als er een leverancier is.”',
        rubric: [
          'Zet het al uitgegeven geld opzij',
          'Vraagt wat herstarten kost en vergelijkt met alternatieven',
          'Biedt een waardige manier om te stoppen, met een weg terug',
        ],
        pushback: {
          lines: [
            '“Als we nu stoppen, is die € 180k verspild en moet ik dat aan de directie uitleggen.”',
            '“Geef het nog één kwartaal. Er komt heus een nieuwe leverancier.”',
          ],
          model: '“Die € 180k is hoe dan ook uitgegeven; nu stoppen voorkomt alleen dat er meer bij komt. Een helder besluit uitleggen is makkelijker dan een project dat een jaar stilstond. Nog één kwartaal is prima met een voorwaarde: een leverancier met een offerte vóór de volgende review, anders stoppen we. Zal ik dat als besluit noteren?”',
          rubric: [
            'Erkent zijn zorg over de directie',
            'Houdt vast aan een besluit dat vooruit kijkt',
            'Stelt een voorwaarde en een datum voor in plaats van eindeloos wachten',
          ],
        },
      },
      sayIt: 'Leg een MT in 60 seconden uit waarom projecten stoppen bij portfoliomanagement hoort en geen teken van falen is.',
      terms: [
        { term: 'Portfoliomanagement', def: 'Projecten en programma’s als één groep kiezen, in balans brengen en herzien om strategische doelen te halen.' },
        { term: 'Verplicht project', def: 'Een project dat de wet, veiligheid of een vergunning eist, dat je er vóór het rangschikken bovenaf haalt; de scope blijft toetsen.' },
        { term: 'Strategische potjes', def: 'Capaciteit vooraf verdeeld over soorten werk, zoals draaien, verbeteren en groeien, met een rangorde binnen elk potje.' },
        { term: 'Portfolioreview', def: 'Een vaste review van alle lopende projecten: nog in lijn, nog de moeite waard, nog haalbaar?' },
        { term: 'Zombieproject', def: 'Een project dat officieel nog loopt, maar niet beweegt of geen realistische businesscase meer heeft.' },
      ],
    },

    // Onderwerp 3 · Governance en sturen
    {
      id: 'pm.portfolio.governance',
      gist: 'Leg vooraf vast wie wat beslist met toleranties, en laat een stuurgroep besluiten nemen in plaats van updates te horen.',
      title: 'Governance die beslist',
      pre: [
        {
          q: 'Een stuurgroep van tien mensen, de managers die het project bewaken, komt maandelijks bij elkaar. De discussies zijn goed, maar besluiten eindigen steeds met “laten we dit offline oppakken”, oftewel later, buiten het overleg. Wat is de meest waarschijnlijke oorzaak?',
          options: ['Ze komen te weinig bij elkaar om het te volgen', 'De statusrapporten zijn te kort om op te beslissen', 'Het overleg zit op het verkeerde moment van de dag', 'Niemand weet wie waarover mag beslissen'],
          answer: 'Niemand weet wie waarover mag beslissen',
          why: 'Groepen praten in plaats van beslissen als beslisbevoegdheden nooit expliciet zijn gemaakt.',
        },
      ],
      parts: [
        {
          id: 'authority',
          title: 'Wie beslist wat',
          teach: [
            'Governance is het geheel van afspraken over wie wat beslist, vooraf vastgelegd. Leg beslisbevoegdheden (decision rights) vast voor scope, budget, planning en mensen. Bijvoorbeeld: de projectleider beslist binnen 10% op budget en twee weken op planning; daarbuiten beslist de stuurgroep (de managers die het project bewaken); boven 20%, of bij alles wat de strategie raakt, beslist de directie.\n\nZet dat op één A4, afgetekend door de sponsor. Zo’n marge is een tolerantie (tolerance).',
          ],
          why: [
            'Zonder vooraf afgesproken grenzen weet niemand of hij mag beslissen. Dan wacht iedereen op iedereen, of beslist iemand te veel zonder het te melden.',
          ],
          simpler: [
            'Denk aan een zakgeldafspraak thuis. Tot een bedrag mag je zelf kopen, daarboven overleg je met een ouder. Door die grens vooraf weet iedereen wat mag, en hoef je niet bij elke aankoop te vragen.',
          ],
          ask: ['r0'],
        },
        {
          id: 'meeting',
          title: 'Een stuurgroep die beslist',
          teach: [
            'Een stuurgroep die beslist heeft vijf tot zeven mensen, die elk hun afdeling kunnen committeren. Op de agenda staan besluiten, geen updates, en de stukken gaan drie dagen vooraf rond. De notulen zijn een besluitenlijst (decision log): wat is besloten, door wie, wanneer klaar.\n\nStaat er geen besluit op de agenda, zeg het overleg dan af en stuur een mail. De vaakst geziene valkuil: een statusupdate van 15 slides, een goede discussie, en “laten we dit offline oppakken”: niemand beslist.',
          ],
          why: [
            'Een besluit is pas een besluit als iemand weet dat het is genomen en wie het uitvoert. Een discussie zonder eigenaar en datum verdampt na het overleg, en dan begint het opnieuw.',
          ],
          simpler: [
            'Denk aan een gezinsberaad over de vakantie. Als er geen keuze op tafel ligt en iedereen alleen vertelt wat hij leuk vindt, ga je zonder plan naar huis. Eindig je met een lijstje van waar, wanneer en wie boekt, dan gaat het door.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'escalate',
          title: 'Escaleren',
          teach: [
            'Escalatie (escalation) betekent een probleem doorgeven aan het niveau dat erover mag beslissen. Escalatielijnen leggen vooraf vast wat omhoog gaat, hoe snel en naar wie. Een goede regel: escaleer als een tolerantie overschreden is, of binnen twee weken overschreden wordt, en kom met opties en een advies.\n\nEscaleren is geen falen; het is het systeem dat werkt. Te laat escaleren, dát is het falen.',
          ],
          why: [
            'Wie vroeg meldt dat de grens in zicht is, laat het hogere niveau nog keuzes. Wie wacht tot het misgegaan is, kan alleen nog de schade melden.',
          ],
          simpler: [
            'Denk aan een rookmelder die afgaat bij rook, niet pas bij vlammen. Bij rook kun je nog iets doen. Wie wacht tot het hele huis brandt, kan alleen nog de brandweer bellen. Escaleer dus als de grens dichtbij komt.',
          ],
          ask: ['r2'],
        },
        {
          id: 'mandate',
          title: 'Mandaat en de mensenkant',
          teach: [
            'De mensenkant: een lid dat nooit beslist, mist vaak mandaat (mandate): de bevoegdheid, van zijn eigen baas, om zijn afdeling ergens aan te binden. Vraag het hem onder vier ogen: “Als dit straks op tafel komt, kun jij dan voor je afdeling beslissen, of moet je eerst terug?” Help hem dan aan dat mandaat, of nodig degene uit die het wel heeft.',
            'Een RACI-schema (wie is Responsible, Accountable, Consulted en Informed: wie voert uit, wie is eindverantwoordelijk, wie wordt geraadpleegd en wie wordt op de hoogte gehouden) helpt, maar een schema dat niemand leest verandert niks. Zo zie je dat governance werkt: korte overleggen, besluiten in het eerste halfuur, en projectleiders die weten wat ze zelf mogen beslissen. Open elke stuurgroep met: “Welke besluiten hebben we vandaag van deze groep nodig?”',
          ],
          why: [
            'Een lid zegt pas ja als zijn eigen baas het achteraf niet terugdraait. Zonder dat mandaat blijft hij voorzichtig en gaat het besluit terug naar zijn afdeling.',
            'Een schema op papier verandert gedrag alleen als mensen het gebruiken. Wat telt is of iedereen in het overleg ook echt weet wat hij mag.',
          ],
          simpler: [
            'Denk aan een winkelmedewerker die een korting moet goedkeuren. Heeft hij van zijn manager de ruimte, dan zegt hij ja. Heeft hij die niet, dan zegt hij: ik vraag het even. Het ligt niet aan hem, maar aan wat hij mag.',
            'Denk aan de spelregels op het bord van een gezelschapsspel. Ze helpen alleen als iedereen ze kent en ernaar kijkt. Een mooie regeldoos in de kast verandert niets aan wie er mag gooien.',
          ],
          example: {
            kind: 'worked',
            text: 'De stuurgroep van een netbeheerder heeft elf leden. Al twee maanden schuift hij drie besluiten voor zich uit: 18% overschrijding op de aannemerskosten, of de tweede regio dit jaar in scope is, en wie de twee planners levert. Elk overleg heeft een statusupdate van 15 slides en eindigt met “laten we dit offline oppakken”. De sponsor vraagt Vantage wat er aan de hand is.\n\nWat je doet: je zegt het de sponsor eerlijk, “Deze groep beslist niet, omdat niemand weet wie wat mag beslissen.” Je stelt een tabel met beslisbevoegdheden en toleranties op één A4 voor, en brengt de groep terug naar zes stemhebbende leden; de rest wordt adviseur. Je bouwt de volgende agenda op rond de drie besluiten, elk met opties, kosten en een advies, drie dagen vooraf verstuurd. Je spreekt de twee leden die eerder blokkeerden vooraf en vraagt of ze mandaat hebben. Je opent het overleg met: “Vandaag hebben we drie besluiten nodig.” En je legt ze vast, met eigenaren en datums.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'Wat je hoort in projecten: “Goede discussie. Laten we dit offline oppakken.”',
      recall: [
        {
          q: 'De projectleider mag binnen 10% op budget beslissen; daarbuiten beslist de stuurgroep. Een project van € 400k heeft nu een prognose van € 450k. Wie beslist?',
          options: ['De projectleider', 'De stuurgroep', 'De directie', 'Finance'],
          answer: 'De stuurgroep',
          why: '€ 50k op € 400k is 12,5%, buiten de 10% van de projectleider maar binnen de ruimte van de stuurgroep.',
        },
        {
          q: 'Wat maakt notulen van een stuurgroep bruikbaar?',
          options: ['Een besluitenlijst: wat, wie, wanneer', 'Een woordelijk verslag van de discussie, in volgorde van sprekers', 'Een overzicht van wie welke slides presenteerde', 'De slides als bijlage erbij'],
          answer: 'Een besluitenlijst: wat, wie, wanneer',
          why: 'Besluiten met eigenaren en datums kun je opvolgen; discussies niet.',
        },
        {
          q: 'Wanneer moet een projectleider escaleren?',
          options: ['Pas als de tolerantie echt overschreden is, met de cijfers erbij', 'Telkens als de sponsor vraagt hoe het met het project gaat', 'Als een tolerantie overschreden is of binnen twee weken wordt, met opties', 'Pas in het maandelijkse overleg, zodat de hele groep het tegelijk ziet'],
          answer: 'Als een tolerantie overschreden is of binnen twee weken wordt, met opties',
          why: 'Vroeg escaleren met opties laat ruimte om te handelen; laat escaleren meldt alleen schade.',
        },
        {
          q: 'Eén lid van de stuurgroep legt zich nooit ergens op vast. Wat is de meest waarschijnlijke reden?',
          options: ['Hij is niet geïnteresseerd', 'De stukken komen te laat en zijn te onduidelijk', 'Hij is het stilletjes niet eens met het projectdoel', 'Hij mist mandaat van zijn eigen baas'],
          answer: 'Hij mist mandaat van zijn eigen baas',
          why: 'Wie zijn afdeling niet kan committeren, ontloopt besluiten; los het mandaat op, niet de persoon.',
        },
      ],
      practice: [
        {
          q: 'Een stuurgroep van elf mensen schuift al maanden besluiten voor zich uit. Wat helpt om hem te laten beslissen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een statusupdate van vijftien slides aan het begin', 'Terug naar vijf tot zeven leden die hun afdeling kunnen committeren', 'Stukken drie dagen vooraf rondsturen', 'De notulen als woordelijk verslag van de discussie', 'Een agenda met besluiten in plaats van updates'],
          answers: ['Terug naar vijf tot zeven leden die hun afdeling kunnen committeren', 'Stukken drie dagen vooraf rondsturen', 'Een agenda met besluiten in plaats van updates'],
          why: 'Een kleine groep met mandaat, vooraf gelezen stukken en een agenda met besluiten maken beslissen mogelijk. Een lange update en een woordelijk verslag houden de discussie in leven zonder dat iemand iets besluit.',
        },
        {
          q: 'Een nieuwe projectleider vraagt je wat de belangrijkste woorden in governance betekenen. Koppel elk begrip aan zijn omschrijving.',
          kind: 'match',
          pairs: [['Beslisbevoegdheid', 'Vooraf afgesproken wie wat mag beslissen'], ['Tolerantie', 'De marge waarbinnen de projectleider zelf beslist'], ['Escalatie', 'Een probleem doorgeven aan het niveau dat erover mag beslissen'], ['Mandaat', 'De bevoegdheid van je eigen baas om je afdeling ergens aan te binden']],
          why: 'Beslisbevoegdheden en toleranties leggen vast wie waarover gaat en tot welke marge. Escalatie is het doorgeven aan een hoger niveau, en mandaat de ruimte die iemand van zijn eigen baas krijgt.',
        },
      ],
      situation: {
        scene: 'Je zit bij een fabrikant en bereidt je eerste stuurgroep als Vantage voor. De sponsor stuurt je de agenda van vorig kwartaal: tien updatepunten, geen besluiten, negen deelnemers.',
        ask: 'Wat stel je de sponsor voor?',
        model: '“Ik wil hier een overleg van maken dat beslist. Updates gaan drie dagen vooraf op papier rond. Op de agenda staan alleen de besluiten die we nodig hebben, elk met opties en een advies. En kunnen we op één A4 afspreken wie wat beslist, zodat de kleine dingen hier niet eens meer komen?” Ik zou hem ook vragen wie van de negen er echt bij moeten zijn.',
        rubric: [
          'Vervangt updates op de agenda door besluiten',
          'Stelt expliciete beslisbevoegdheden en toleranties voor',
          'Pakt aan wie er in de kamer moet zitten',
        ],
        pushback: {
          lines: [
            '“Mensen verwachten die updates. Als ik die schrap, denken ze dat de stuurgroep het niet belangrijk vindt.”',
            '“En negen mensen is het minimum. Iedereen wil vertegenwoordigd zijn.”',
          ],
          model: '“Snap ik, die updates voelen als aandacht. Ze kunnen in een korte notitie vooraf, die mensen toch al lezen. In de zaal: drie besluiten, vijf mensen die ze kunnen nemen. Laten we het twee keer proberen en dan de groep vragen wat ze ervan vinden.”',
          rubric: [
            'Erkent zijn zorg over aandacht en vertegenwoordiging',
            'Houdt vast aan een stuurgroep rond besluiten',
            'Stelt een korte proef voor die wordt geëvalueerd',
          ],
        },
      },
      sayIt: 'Leg een nieuwe sponsor in 60 seconden uit waardoor een stuurgroep beslist in plaats van discussieert.',
      terms: [
        { term: 'Governance', def: 'De afspraken, vooraf gemaakt, over wie wat beslist en hoe problemen omhoog gaan.' },
        { term: 'Beslisbevoegdheden', def: 'Een afgesproken lijst van wie wat beslist, op scope, budget, planning en mensen.' },
        { term: 'Tolerantie', def: 'De marge waarbinnen iemand mag beslissen zonder te escaleren.' },
        { term: 'Besluitenlijst', def: 'Een doorlopend overzicht van besluiten: wat, wie, wanneer.' },
        { term: 'Escalatie', def: 'Een probleem doorgeven aan het niveau dat erover mag beslissen, liefst met opties en een advies.' },
        { term: 'Mandaat', def: 'De bevoegdheid, van je eigen baas, om je afdeling aan een besluit te binden.' },
      ],
    },
    {
      id: 'pm.portfolio.gates',
      gist: 'Een stage gate heeft vier uitkomsten, go, kill, hold of recycle, op vooraf vastgelegde criteria, beslist door wie over geld en mensen gaat.',
      title: 'Stage gates voor capex en projecten',
      pre: [
        {
          q: 'Een capexproject komt bij zijn goedkeuringsgate. De businesscase klopt, maar één offerte van een leverancier ontbreekt nog. Wat past het best?',
          options: ['Stoppen, omdat een gatecriterium nog niet helemaal is gehaald', 'Doorgaan, want die offerte komt er toch wel', 'Het project terugsturen naar de ontwerpfase voor een nieuwe businesscase', 'Voorwaardelijke go: verder zodra de offerte er vóór een vaste datum is'],
          answer: 'Voorwaardelijke go: verder zodra de offerte er vóór een vaste datum is',
          why: 'De case is gezond en één punt staat open, dus je keurt goed met een voorwaarde en een datum, in plaats van te stoppen of het te negeren.',
        },
      ],
      parts: [
        {
          id: 'stagegate',
          title: 'Wat is een stage gate',
          teach: [
            'Een stage gate knipt een project op in fasen met een beslismoment ertussen. Bij elk beslismoment, de gate, beslissen de poortwachters (gatekeepers) of er geld en mensen naar de volgende fase gaan. De meeste fabrikanten gebruiken dit voor capex, investeringsuitgaven (capital expenditure): geld voor bezittingen die jaren meegaan, zoals machines en gebouwen.\n\nTypische gates: idee, haalbaarheid, businesscase en goedkeuring, uitvoering, review na de opstart.',
            'Bij elke gate zijn er vier uitkomsten: go (de volgende fase financieren), kill (stoppen), hold (goed, maar nu geen geld of mensen) en recycle (een deel van de fase overdoen). Veel bedrijven kennen ook een voorwaardelijke go: verder zodra aan één voorwaarde voldaan is, vóór een vaste datum.',
          ],
          why: [
            'Geld uitgeven in fasen houdt de schade klein als blijkt dat het niet klopt. Bij elk beslismoment weet je meer dan bij het vorige, dus de beslissing wordt beter dan één grote gok vooraf.',
            'Ja of nee dwingt tot een slecht besluit als de zaak half klaar is. Vier uitkomsten laten het besluit passen bij wat er echt aan de hand is.',
          ],
          simpler: [
            'Denk aan een verbouwing met vergunning in stappen: eerst het ontwerp goedkeuren, dan pas de fundering, dan de muren. Valt het ontwerp tegen, dan staat er nog geen huis. Elke stap is een gate.',
            'Denk aan een verkeerslicht met meer standen dan groen en rood. Groen is go, rood is kill, een wachtstrook is hold en omkeren is recycle. Met alleen groen en rood moet je goede projecten stoppen of slechte laten rijden.',
          ],
          ask: ['r0', 'c1'],
        },
        {
          id: 'authority',
          title: 'Goedkeuringsbevoegdheid',
          teach: [
            'De goedkeuringsbevoegdheid (approval authority) legt vast wie hoeveel mag goedkeuren. Bijvoorbeeld: de plantmanager tot € 50k, het vestigingsmanagement tot € 250k, de groepsdirectie daarboven. Het hoogste niveau keurt goed bij de hoofdgate; daarna stuurt de fabriek binnen toleranties.\n\nLet op salamitactiek (salami slicing): één investering van € 400k opknippen in acht aanvragen van € 50k om onder iemands grens te blijven.',
          ],
          why: [
            'Hoe hoger het bedrag, hoe meer schade een fout kan doen, dus hoe hoger het niveau dat meekijkt. Wie de grens omzeilt, haalt dat tweede paar ogen weg.',
          ],
          simpler: [
            'Denk aan een bankpas met een limiet. Kleine bedragen pin je zelf, grotere moet je bevestigen. Wie een grote aankoop in tien kleine pinbetalingen knipt, omzeilt die controle.',
          ],
          ask: ['r2'],
        },
        {
          id: 'criteria',
          title: 'Criteria en de trechter',
          teach: [
            'Gatecriteria (gate criteria) liggen vooraf vast. Knock-outeisen (must-meet) gooien een project eruit als ze niet gehaald worden: veiligheid, wetgeving, strategische fit. Wenseisen (should-meet) worden gescoord: waarde, risico, terugverdientijd.\n\nTerugverdientijd (payback) is de investering gedeeld door de jaarlijkse besparing. Kost een robot € 200k en bespaart hij € 100k per jaar, dan is dat 2 jaar. Het bedrijf stelt een norm: de terugverdientijd die het maximaal accepteert.',
            'Gates falen als ze nooit stoppen. Alles krijgt een go, de pijplijn loopt vol, en de gate wordt een stempel. Een gezonde trechter wordt smaller: meer ideeën bij de eerste gate dan projecten bij de goedkeuringsgate.',
          ],
          why: [
            'Criteria die vooraf vastliggen laten de beslissing over het project gaan, niet over wie ervoor pleit. Een eis die je achteraf kiest, past altijd bij wat je toevallig wilde.',
            'Zodra niemand een nee verwacht, brengt iedereen ook zijn zwakste voorstellen mee. Dan filtert de gate niets meer en wordt het een formaliteit.',
          ],
          simpler: [
            'Denk aan het kopen van een huis. Eerst zijn er eisen waar het niet zonder kan, zoals een dak dat niet lekt. Daarna kijk je naar wat leuk is, zoals de keuken. De terugverdientijd is hoe lang je erover doet om de kosten eruit te halen.',
            'Denk aan een portier bij een feest waar iedereen binnenkomt. Dan is hij overbodig en wordt het binnen te vol. Een goede portier laat minder mensen binnen dan er buiten staan.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'people',
          title: 'Poortwachters en de mensenkant',
          teach: [
            'De mensenkant: projectleiders beleven een gate als een examen. Publiceer de criteria en een gatechecklist vooraf, zodat er geen verrassingen zijn. Poortwachters moeten de mensen zijn die over het geld en de mensen gaan; anders maakt een go niks vrij.\n\nZo hoor je dat gates zwak zijn: “het is al besteld, we hebben alleen de handtekening nodig.” Scherpe vraag bij elke gate: “Wat zou ons hier laten zeggen: stoppen?”',
          ],
          why: [
            'Een go van iemand die geen geld of mensen kan toezeggen, is een mening. Pas als de poortwachter zelf het budget en de teams beheert, volgt er ook een uitvoering.',
          ],
          simpler: [
            'Denk aan een adviseur die zegt dat je best een nieuwe keuken kunt kopen, terwijl alleen je partner de pinpas heeft. Het advies is leuk, maar er verandert niets. Pas als degene met de pas ja zegt, wordt er besteld.',
          ],
          example: {
            kind: 'worked',
            text: 'Bij een verpakkingsfabriek stelt de engineeringmanager een palletiseerrobot voor van € 320k. Goedkeuringsbevoegdheid: plantmanager tot € 50k, vestigingsmanagement tot € 250k, de groepsdirectie daarboven. Dit gaat dus naar de directie.\n\nGatecheck. Knock-outeisen: de risicobeoordeling voor de veiligheid van de robotcel is gedaan, en het project past in het automatiseringsthema van de strategie. Wenseisen: de robot scheelt twee operators per ploeg aan het eind van de lijn, wat de controller op € 110k per jaar zet na onderhoudskosten. De terugverdientijd is 320 ÷ 110 = 2,9 jaar, binnen de norm van de fabriek van 3 jaar.\n\nEén punt staat open: een vloerbelastingsonderzoek voor de nieuwe plek. Besluit: voorwaardelijke go. De directie keurt de € 320k goed; de bestelling gaat pas de deur uit als het onderzoek er is, uiterlijk week 12. Een review 12 maanden na de opstart vergelijkt de echte besparing met de € 110k.',
          },
          ask: ['r3'],
        },
      ],
      said: 'Wat je hoort vóór een gate: “Het is al besteld, we hebben alleen de handtekening nodig.”',
      recall: [
        {
          q: 'Wat betekent “hold” als gatebesluit?',
          options: ['Het project is goed, maar er is nu geen geld of capaciteit voor', 'Het team moet de fase overdoen, omdat er belangrijk werk ontbreekt', 'Het project stopt, en het resterende budget gaat terug naar finance', 'Het project gaat door, maar met een kleiner team en minder budget'],
          answer: 'Het project is goed, maar er is nu geen geld of capaciteit voor',
          why: 'Hold zet een gezond project op de plank tot er middelen vrijkomen; recycle is voor ontbrekend werk.',
        },
        {
          q: 'Een robotcel kost € 360k en bespaart € 120k per jaar. Wat is de eenvoudige terugverdientijd, in jaren?',
          number: 3,
          tolerance: 0.1,
          unit: 'jaar',
          why: '€ 360k ÷ € 120k per jaar = 3 jaar.',
          hint: 'Deel de investering door de jaarlijkse besparing.',
        },
        {
          q: 'Een manager knipt een investering van € 400k op in acht aanvragen van € 50k, elk binnen zijn eigen goedkeuringsgrens. Hoe heet dit?',
          options: ['Rolling wave-planning', 'Fast-tracking', 'Salamitactiek', 'Capaciteitstoewijzing'],
          answer: 'Salamitactiek',
          why: 'Eén investering in plakjes snijden verbergt hem voor het niveau dat erover hoort te beslissen.',
        },
        {
          q: 'Waarom moeten poortwachters de mensen zijn die over het geld en de mensen gaan?',
          options: ['Ze kennen de technische details beter dan wie ook', 'Alleen dan maakt een go de middelen ook echt vrij', 'De methode schrijft voor dat de hoogste mensen erbij zijn', 'Zij zijn eindverantwoordelijk voor de technische kwaliteit van het project'],
          answer: 'Alleen dan maakt een go de middelen ook echt vrij',
          why: 'Een go van mensen die geen middelen kunnen toezeggen, is een besluit waar niks op volgt.',
        },
      ],
      practice: [
        {
          q: 'Een fabriek wil een nieuwe investering door de gates laten lopen. Welke dingen zijn knock-outeisen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Het project heeft een korte terugverdientijd', 'Het project voldoet aan de wetgeving', 'Het project heeft een hoge waarde per jaar', 'Het project past bij de strategie', 'De veiligheid is in orde'],
          answers: ['Het project voldoet aan de wetgeving', 'Het project past bij de strategie', 'De veiligheid is in orde'],
          why: 'Knock-outeisen zijn veiligheid, wetgeving en strategische fit: halen ze die niet, dan gaat het project eruit. Terugverdientijd en waarde zijn wenseisen die je scoort.',
        },
        {
          q: 'Zet de gates van een capexproject in de volgorde waarin ze voorkomen.',
          kind: 'order',
          items: ['Idee', 'Haalbaarheid', 'Businesscase en goedkeuring', 'Uitvoering', 'Review na de opstart'],
          why: 'Een idee wordt eerst op haalbaarheid getoetst, dan volgt de businesscase met goedkeuring, dan de uitvoering, en na de opstart kijk je of het opleverde wat beloofd was.',
        },
      ],
      situation: {
        scene: 'Je zit bij een kunststofverwerker. De engineeringmanager wil de businesscasegate overslaan voor een matrijsinvestering van € 180k: “Het is dringend, de klant wacht, en iedereen weet dat we hem nodig hebben.”',
        ask: 'Wat zeg je?',
        model: '“Als het dringend is, laten we de gate dan snel maken, niet overslaan. De case is waarschijnlijk simpel: welke klant, welk volume, welke marge, welke terugverdientijd. Ik help je hem vandaag op één A4 te zetten, en we vragen het vestigingsmanagement om een besluit deze week in plaats van in het maandoverleg.”',
        rubric: [
          'Neemt de urgentie serieus',
          'Houdt de gate, maar maakt hem snel en licht',
          'Biedt concrete hulp en een snel beslismoment',
        ],
        pushback: {
          lines: [
            '“Een businesscase voor iets wat zo voor de hand ligt is gewoon papierwerk. Die tijd steek ik liever in de matrijs.”',
            '“Vorig jaar wachtten we zes weken op een gate en verloren we de order. Nooit meer.”',
          ],
          model: '“Terecht: zes weken is te traag, en dat is een probleem met de gate, niet met het hebben van een gate. Eén A4, vier getallen, en binnen een paar dagen een besluit. Ligt het zo voor de hand als je zegt, dan kost dat A4 een uur en beschermt het je als het volume niet komt. Zullen we het nu schrijven?”',
          rubric: [
            'Erkent de slechte ervaring met trage gates',
            'Houdt vast aan een lichte businesscase vóór € 180k vastligt',
            'Stelt voor het meteen samen te doen',
          ],
        },
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit hoe een stage gate werkt bij een capexinvestering, met de vier uitkomsten.',
      terms: [
        { term: 'Stage gate', def: 'Een beslismoment tussen fasen van een project waar poortwachters beslissen of er geld en mensen naar de volgende fase gaan.' },
        { term: 'Poortwachter', def: 'Iemand bij een gate die over de middelen gaat en beslist: go, kill, hold of recycle (gatekeeper).' },
        { term: 'Gatecriteria', def: 'De afgesproken toetsen bij een gate: knock-outeisen die een project eruit gooien, en wenseisen die gescoord worden.' },
        { term: 'Capex', def: 'Investeringsuitgaven: geld voor bezittingen die jaren meegaan, zoals machines en gebouwen.' },
        { term: 'Goedkeuringsbevoegdheid', def: 'De afgesproken grenzen van wie hoeveel uitgaven mag goedkeuren.' },
        { term: 'Salamitactiek', def: 'Eén investering opknippen in kleine aanvragen zodat elke aanvraag onder een goedkeuringsgrens blijft.' },
      ],
    },
    {
      id: 'pm.portfolio.boardroom',
      gist: 'Schrijf voor de directie één A4 met bovenaan het besluit dat je nodig hebt, open met je advies, en sorteer sleutelfiguren vooraf voor.',
      title: 'Voor de directie',
      pre: [
        {
          q: 'Je hebt 20 minuten op de agenda van het MT (managementteam). Wanneer zeg je welk besluit je nodig hebt?',
          options: ['Aan het eind, na het bewijs, zodat de conclusie logisch volgt', 'Pas als iemand erom vraagt, om niet te sturen', 'In de eerste minuut, voordat je het bewijs laat zien', 'In het midden, zodra je de kern van het bewijs hebt laten zien'],
          answer: 'In de eerste minuut, voordat je het bewijs laat zien',
          why: 'Een directie luistert anders zodra ze weet waarover ze moet beslissen.',
        },
      ],
      parts: [
        {
          id: 'a4',
          title: 'Eén A4 en twintig minuten',
          teach: [
            'Een directiestuk (board paper) is één A4, antwoord eerst (answer first): bovenaan staat het besluit dat je nodig hebt. Dit is het piramideprincipe (pyramid principle) van Barbara Minto, een McKinsey-adviseur: eerst de conclusie, dan de argumenten, dan het bewijs.\n\nDaarna volgt: waarom nu, twee of drie opties met elk kosten, baten en risico, jouw advies, en wat er gebeurt als ze niet beslissen. Detail gaat in een bijlage.',
            'Twintig minuten op de agenda betekent ongeveer vijf minuten praten en vijftien minuten discussie. Open met: “Ik heb vandaag één besluit nodig: X. Ik adviseer Y, om drie redenen.” Loop geen twintig slides door; ze onderbreken je toch bij slide drie.\n\nTypische valkuil: de achtergrond duurt tien minuten, de vraag komt in minuut achttien, en de voorzitter zegt “laten we hier volgende maand op terugkomen.”',
          ],
          why: [
            'Een directielid leest de eerste alinea en kijkt naar de getallen; wat dieper staat, haalt hij niet altijd. Staat het besluit bovenaan, dan weet hij ook als hij afhaakt waar het om ging.',
            'De directie beslist in de discussie, niet tijdens je presentatie. Wie de tijd opmaakt aan achtergrond, laat te weinig over voor het enige waar ze voor zitten.',
          ],
          simpler: [
            'Denk aan een krantenkop. Je leest eerst wat er gebeurd is en pas daarna de achtergrond. Wie na de kop stopt, weet toch het belangrijkste. Zo schrijf je een directiestuk: het besluit staat in de kop.',
            'Denk aan een korte kookles. Als de kok het grootste deel van de tijd over zijn jeugd vertelt, kunnen jullie niet meer samen koken. Houd de uitleg kort, zodat de tijd overblijft voor het gesprek.',
          ],
          ask: ['r0', 'r1', 'c0'],
        },
        {
          id: 'prewire',
          title: 'Voorsorteren',
          teach: [
            'Voorsorteren (pre-wiring): de week ervoor loop je het stuk één-op-één door met de twee of drie mensen wiens mening zwaar weegt. Niks in het overleg mag hen verrassen.\n\nVeel directiebesluiten liggen in feite vóór het overleg al vast; het overleg bevestigt ze. Gaat iemand dwarsliggen, dan wil je dat nu weten, niet in de kamer. Test of je ver genoeg gaat: zou je het prima vinden als de hele directie wist wie je sprak?',
          ],
          why: [
            'Mensen reageren slecht op verrassingen in het openbaar: ze verdedigen zich of stellen uit. Wie het stuk al kent en zijn zorg heeft kunnen uiten, kan in de kamer ja zeggen.',
          ],
          simpler: [
            'Denk aan het verjaardagsfeest van een vriend waarvan je de taart vooraf met hem hebt besproken. Op het feest zelf is er geen gedoe over de smaak. Een verrassing is leuk bij een cadeau, niet bij een besluit.',
          ],
          ask: ['r2'],
        },
        {
          id: 'questions',
          title: 'Lastige vragen',
          teach: [
            'De lastige vraag. Laat hem uitpraten, herhaal de kern, antwoord in één zin, en geef dan het bewijs. Weet je het niet: “Dat getal heb ik hier niet; je hebt het donderdag.” Ga in de kamer nooit in discussie met de voorzitter.\n\nZo hoor je dat een directielid niet overtuigd is: vragen over details op pagina 6, of “interessant, maar…”. Bedank hem en vraag: “Wat zou je moeten zien om dit te steunen?”',
            'Vaak zit er een bezwaar achter een vraag. “Is dit echt de prioriteit?” betekent meestal “Is dit beter dan waar ik om geef?”: een verborgen bezwaar (hidden objection). Benoem het: “Je vraagt of dit belangrijker is dan de ERP-upgrade, het nieuwe bedrijfsbrede systeem voor orders, voorraad en financiën. Hier is de vergelijking.” Zet vooraf de projecten op een rij die om hetzelfde geld strijden.',
          ],
          why: [
            'Wie onderbroken wordt, luistert niet meer. Door de kern te herhalen laat je zien dat je de zorg hebt gehoord, en dan is er ruimte voor je antwoord.',
            'Mensen vragen zelden het eigenlijke: een vraag over prioriteit is vaak een zorg over hun eigen project. Beantwoord je alleen de woorden, dan blijft de zorg staan en komt hij terug.',
          ],
          simpler: [
            'Denk aan een klant die klaagt in een winkel. Hij wil eerst horen dat hij begrepen wordt. Pas daarna luistert hij naar een oplossing. Laat hem dus uitpraten, zeg in één zin wat je hoorde en geef dan je antwoord.',
            'Denk aan een kind dat vraagt hoe laat het eten klaar is. Eigenlijk wil het weten of er nog tijd is om te spelen. Antwoord je alleen met een tijd, dan blijft het vragen. Benoem wat het echt wil weten.',
          ],
          example: {
            kind: 'faded',
            text: 'Vantage heeft bij een netbeheerder een pilot gedraaid in één regio: afzeggingen van 14% naar 9%. Je gaat de directie € 1,2 miljoen vragen om het in 18 maanden uit te rollen naar vier regio’s.\n\nJe hebt volgende dinsdag 20 minuten. De CFO (financieel directeur) staat erom bekend voorstellen uit elkaar te trekken, en vorige maand schoot ze een ander programma af omdat “baten altijd te rooskleurig zijn”.',
            ask: 'Hoe zou jij je voorbereiden en openen?',
            reveal: 'Schrijf één A4: het besluit (€ 1,2 miljoen voor vier regio’s), het pilotresultaat met de nulmeting waar de controller mee akkoord ging, de verwachte baten als bandbreedte met jouw toerekening, en twee opties: volledige uitrol, of eerst twee regio’s voor € 650k met na 9 maanden een go/no-go: het moment waarop je beslist om door te gaan of te stoppen.\n\nSpreek de CFO vooraf: “Ik weet dat je vaker te rooskleurige baten hebt gezien. Zo hebben we gemeten, en dit is de voorzichtige variant.” Vraag wat haar zou overtuigen.\n\nOpen in de kamer met het besluit en het advies, en gebruik de pilotcijfers als bewijs, niet als verhaal.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'Wat je hoort in projecten: “Waar vraag je ons nu precies over te beslissen?”',
      recall: [
        {
          q: 'Je schrijft een stuk voor het MT dat maar één pagina mag zijn. Wat zet je bovenaan?',
          options: ['De achtergrond van het project', 'Het besluit dat je nodig hebt', 'Je methode en aanpak', 'Een samenvatting van de voortgang'],
          answer: 'Het besluit dat je nodig hebt',
          why: 'Lezers haken af na de eerste alinea; daar moet de vraag in staan.',
        },
        {
          q: 'Je hebt een slot van 20 minuten. Hoeveel minuten praat je ongeveer voordat de discussie begint?',
          number: 5,
          tolerance: 2,
          unit: 'minuten',
          why: 'Ongeveer een kwart praten en de rest discussie, want de directie beslist in de discussie.',
          hint: 'Zie het slot als grofweg een kwart praten en driekwart discussie.',
        },
        {
          q: 'Je loopt een directiestuk langs enkele directieleden voordat het op de agenda staat. Waarom doe je dat?',
          options: ['Zodat je het in het overleg niet hoeft te presenteren', 'Om hun handtekening te verzamelen, zodat het stuk formeel is goedgekeurd', 'Zodat het directiestuk zelf korter en veel minder gedetailleerd kan zijn', 'Besluiten vallen grotendeels vóór het overleg; voorkom verrassingen'],
          answer: 'Besluiten vallen grotendeels vóór het overleg; voorkom verrassingen',
          why: 'Verraste directieleden gaan in de verdediging; voorbereide leden beslissen.',
        },
        {
          q: 'Een directielid vraagt: “Is dit nu echt de prioriteit?” Wat is de beste reactie?',
          options: ['De verborgen vergelijking benoemen: “Je vraagt of dit beter is dan X. Zo zit het.”', 'De belangrijkste voordelen van je project nog een keer herhalen, en dan stelliger', 'Zeggen dat de sponsor al akkoord is met het voorstel', 'Beloven volgend kwartaal terug te komen met een vollere analyse'],
          answer: 'De verborgen vergelijking benoemen: “Je vraagt of dit beter is dan X. Zo zit het.”',
          why: 'Zo beantwoord je het echte bezwaar in plaats van de woorden.',
        },
      ],
      practice: [
        {
          q: 'Je schrijft een directiestuk van één A4. Wat hoort erin? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De hele projectgeschiedenis in chronologische volgorde', 'Bovenaan het besluit dat je nodig hebt', 'Twee of drie opties met kosten, baten en risico', 'De details van de uitvoering, tot en met het testplan', 'Wat er gebeurt als ze niet beslissen'],
          answers: ['Bovenaan het besluit dat je nodig hebt', 'Twee of drie opties met kosten, baten en risico', 'Wat er gebeurt als ze niet beslissen'],
          why: 'Een directiestuk opent met het besluit en geeft opties, jouw advies en de gevolgen van niet beslissen. Geschiedenis en uitvoeringsdetails horen in een bijlage.',
        },
        {
          q: 'Je moet volgende week een besluit uit het MT halen. Zet de stappen op een verstandige volgorde.',
          kind: 'order',
          items: ['Loop het stuk één-op-één door met de mensen wiens mening zwaar weegt', 'Open het overleg met het besluit dat je nodig hebt en je advies', 'Laat een lastige vraag uitpraten en herhaal de kern', 'Antwoord in één zin en geef dan het bewijs'],
          why: 'Eerst voorsorteren, dan openen met het besluit, en bij een lastige vraag eerst luisteren en de kern herhalen voordat je antwoordt en bewijs geeft.',
        },
      ],
      situation: {
        scene: 'Je presenteert aan het MT van een fabrikant. Twee minuten in onderbreekt de CEO je: “Ik heb het stuk gelezen. Waarom zouden we € 300k hieraan uitgeven terwijl de marges onder druk staan?”',
        ask: 'Wat zeg je?',
        model: '“Terechte vraag. Kort antwoord: het is in ongeveer 10 maanden terugverdiend, via de € 360k per jaar minder uitval die de pilot liet zien. Zijn de marges de zorg, dan is de kleinere optie om te starten op lijn 1 voor € 120k en in Q3 over de rest te beslissen.” Dan stop ik en laat hem reageren, in plaats van terug te gaan naar mijn slides.',
        rubric: [
          'Antwoordt in één of twee zinnen voordat er detail komt',
          'Gebruikt getallen en biedt een kleinere optie',
          'Stopt met praten en laat de directie discussiëren',
        ],
        pushback: {
          lines: [
            '“Dat is de slide die ik al gelezen heb. Ik vroeg waarom nu, nu de marges onder druk staan.”',
            '“Elke consultant belooft terugverdientijd. Wat als die niet komt?”',
          ],
          model: '“Juist omdat de marges onder druk staan: de verliezen die we gemeten hebben, gaan rechtstreeks van de marge af. We knippen het op: eerst één lijn, met na drie maanden een go of no-go op gemeten resultaat. Verdient het zich daar niet terug, dan stop je.”',
          rubric: [
            'Erkent de druk op de marges',
            'Beantwoordt de vraag waarom nu direct',
            'Stelt een gefaseerde stap voor met een duidelijk stopmoment',
          ],
        },
      },
      sayIt: 'Leg een projectleider in 60 seconden uit hoe je in een slot van 20 minuten een besluit van een MT krijgt.',
      terms: [
        { term: 'Antwoord eerst', def: 'Het besluit en het advies bovenaan, het bewijs erna.' },
        { term: 'Piramideprincipe', def: 'De opbouw van Barbara Minto: eerst de conclusie, dan de argumenten, dan het bewijs.' },
        { term: 'Directiestuk', def: 'Het stuk van één A4 dat een directie leest voordat ze beslist: de vraag, opties, advies.' },
        { term: 'Voorsorteren', def: 'Sleutelfiguren vóór het overleg één-op-één door een voorstel heen nemen.' },
        { term: 'Verborgen bezwaar', def: 'De echte zorg achter een vraag, vaak een vergelijking met iets anders.' },
      ],
    },
    {
      id: 'pm.portfolio.assurance',
      gist: 'Assurance is een onafhankelijke toets: wie het werk doet en erover rapporteert, hoort niet de enige te zijn die erover oordeelt.',
      title: 'Onafhankelijke toetsing en het PMO',
      pre: [
        {
          q: 'Een ERP-programma van € 6 miljoen meldt al negen maanden groen. Wie kan de directie het best vertellen of dat groen echt is?',
          options: ['De programmamanager, die de details van het programma het best kent', 'De ERP-leverancier, wiens consultants dagelijks op locatie zijn', 'Iemand die los staat van het programma, zoals een reviewer', 'De afdeling finance, die de facturen van het programma controleert'],
          answer: 'Iemand die los staat van het programma, zoals een reviewer',
          why: 'Wie het werk doet en erover rapporteert, heeft belang bij de uitkomst; een onafhankelijke blik toetst of het groen klopt.',
        },
      ],
      parts: [
        {
          id: 'independent',
          title: 'Onafhankelijke toetsing',
          teach: [
            'Assurance is een onafhankelijke toets die de beslissers vertrouwen geeft dat een programma op koers ligt en eerlijk rapporteert. Een audit op naleving, die vooral terugkijkt, is er één vorm van.\n\nHet principe: wie het werk doet en erover rapporteert, hoort niet de enige te zijn die erover oordeelt. Dat staat in MSP en in PRINCE2, een veelgebruikte projectmethode.',
            'Het Three Lines Model van het IIA (de internationale beroepsvereniging van interne auditors) verdeelt de taken over drie lijnen. De eerste lijn is het management dat het werk draait en eigenaar is van de risico’s, hier het programma. De tweede lijn bestaat uit expertfuncties die ondersteunen en uitdagen: risk, kwaliteit, finance. De derde lijn is interne audit, die onafhankelijke zekerheid geeft. De directie blijft eindverantwoordelijk voor governance.',
          ],
          why: [
            'Wie zelf het werk doet, wil dat het goed gaat en ziet fouten minder snel. Een tweede paar ogen zonder belang in de uitkomst vindt wat de maker niet ziet of niet wil zien.',
            'Een taak scheiden van de controle erop werkt alleen als de controleur niet van de uitvoerder afhangt. Drie lijnen maken zichtbaar wie wat doet en op wie de directie kan rekenen.',
          ],
          simpler: [
            'Denk aan een leerling die zijn eigen proefwerk nakijkt. Hij weet wat hij bedoelde en leest zijn fouten er makkelijk overheen. Een andere docent ziet ze wel. Zo is het met een programma dat zichzelf groen geeft.',
            'Denk aan een fabriek: een operator draait de machine, een kwaliteitsmedewerker meet steekproeven, en een externe auditor komt kijken of die metingen kloppen. Elke laag kijkt naar de laag eronder, en de laatste heeft geen belang bij de uitkomst.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'gateway',
          title: 'Gateway-review en gezondheidscheck',
          teach: [
            'De Gateway-review (Gateway review) komt van de Britse overheid: korte reviews door ervaren vakgenoten van buiten het programma op sleutelmomenten, elk met een slagingskans (delivery confidence) van groen tot rood. Bedrijven nemen het idee over als gezondheidscheck (health check): een korte, onafhankelijke toets vóór een groot besluit, zoals een ERP-livegang.',
            'Spreek de criteria vooraf af. Voor een livegang bijvoorbeeld: hooguit een vastgesteld aandeel foute records, gebruikers getraind, een geoefende cutover (het weekend waarin het oude systeem uitgaat) en ondersteuning klaar op de vloer. Bij 10.000 records en hooguit 2% fout zijn 200 foute records toegestaan; wat daarboven zit, moet hersteld zijn. De reviewers geven een oordeel en drie tot vijf aanbevelingen; de SRO beslist.',
          ],
          why: [
            'Een reviewer van buiten heeft geen reden om aardig te zijn of de planning te beschermen, en heeft gezien wat er bij andere programma’s misging. Op het juiste moment is dat goedkoper dan het zelf te leren.',
            'Als je de maat pas na de meting kiest, past de uitkomst bij wat je wilde horen. Criteria vooraf maken van “voelt goed” een getal waar de SRO op kan beslissen.',
          ],
          simpler: [
            'Denk aan een keuring voordat je ver weg rijdt: een monteur die jouw auto niet kent kijkt of hij mee kan. Hij heeft geen belang bij het slagen van je reis en heeft veel andere auto’s gezien. Zo werkt een gezondheidscheck.',
            'Denk aan een examen waarvan de eisen vooraf bekend zijn. Je weet wat voldoende is en niemand kan het cijfer achteraf bijstellen. Zo ook met de criteria voor een livegang.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'pmo',
          title: 'Het PMO en de juiste dosis',
          teach: [
            'Het PMO (project management office) is het project- of programmabureau. Volgens PMI, de grote beroepsvereniging voor projectmanagers, zijn er drie soorten: ondersteunend (sjablonen, rapportage), controlerend (eist dat methodes gevolgd worden) en sturend (leidt projecten zelf). In het Three Lines Model zit een PMO meestal in de tweede lijn: het ondersteunt en daagt uit, maar is niet onafhankelijk.\n\nEen goed PMO checkt de data achter de kleuren: datums die verschoven zijn, mijlpalen die opnieuw gepland zijn, prognoses tegen werkelijkheid.',
            'Te veel assurance kweekt papierwerk en defensief rapporteren; te weinig laat watermeloenen bestaan (groen buiten, rood binnen). Een gangbare regel is assurance naar verhouding van omvang en risico, vooraf gepland, zodat reviews niet allemaal in dezelfde maand vallen.\n\nScherpe vraag voor elke directie: “Wanneer heeft iemand van buiten het programma dit groen voor het laatst gecheckt?”',
          ],
          why: [
            'Een PMO werkt voor de programmamanager en krijgt zijn cijfers van de projecten. Het kan uitdagen, maar rapporteert niet los van het programma, dus het is geen onafhankelijke toets.',
            'Elke toets kost tijd van het team. De kunst is genoeg te kijken waar het risico groot is, en het team niet te laten werken voor de rapportage.',
          ],
          simpler: [
            'Denk aan de boekhouder van een bedrijf. Hij helpt de directeur de cijfers op orde te houden en kijkt kritisch mee. Maar hij werkt voor het bedrijf, en is dus niet hetzelfde als de externe accountant die onafhankelijk oordeelt.',
            'Denk aan beveiliging in een gebouw. Bij de kluis staat een bewaker en een sleutel, bij de koffieautomaat niet. Controleer je alles even zwaar, dan lijdt het werk eronder. Controleer je niets, dan staat de kluis open.',
          ],
          example: {
            kind: 'faded',
            text: 'Een ERP-programma bij een metaalbedrijf gaat over acht weken live en meldt groen. Het PMO volgt alleen mijlpalen. In de tweede test van de datamigratie viel 18% van de records in de artikelstam (de centrale lijst van onderdelen en materialen) door de kwaliteitscheck.\n\nDe programmamanager zegt dat het voor de cutover opgelost is, het weekend waarin het oude systeem uitgaat. Gebruikers hebben de helft van de geplande training gehad. De SRO vraagt Merijn, die geen deel van het programma is, wat hij ervan vindt.',
            ask: 'Wat zou jij de SRO voorstellen?',
            reveal: 'Stel een onafhankelijke check op gereedheid voor de livegang voor, in de komende twee weken: drie dagen, door iemand van buiten het programma, bijvoorbeeld de IT-manager van een zusterfabriek met een externe reviewer. Spreek eerst de criteria af: hooguit een vastgesteld aandeel foute records, gebruikers getraind, een geoefende cutover, en ondersteuning klaar op de vloer.\n\nDe reviewers geven een oordeel over de gereedheid en drie tot vijf aanbevelingen. De SRO beslist dan: go, go met voorwaarden, of de datum verschuiven. Vraag het PMO om vanaf nu wekelijks het datakwaliteitscijfer te rapporteren, niet alleen mijlpalen.',
          },
          ask: ['r0', 'c1'],
        },
      ],
      said: 'Wat je hoort vóór een livegang: “Het staat op groen. De data is wel goed tegen de cutover.”',
      recall: [
        {
          q: 'Waar zit in het Three Lines Model meestal een PMO dat projectrapportages checkt en kritisch bevraagt?',
          options: ['Eerste lijn, omdat het de projecten zelf draait', 'Derde lijn, omdat het direct aan de directie rapporteert', 'Buiten het model, omdat het een tijdelijke eenheid is', 'Tweede lijn, ondersteunen en uitdagen van het management'],
          answer: 'Tweede lijn, ondersteunen en uitdagen van het management',
          why: 'Ondersteunen en uitdagen is de tweede lijn; onafhankelijke zekerheid is de rol van interne audit.',
        },
        {
          q: 'Wat is het belangrijkste doel van een Gateway-review of gezondheidscheck?',
          options: ['De stuurgroep voor één belangrijk overleg vervangen', 'Beslissers een onafhankelijke blik geven vóór een sleutelbesluit', 'De facturen en uren van de leverancier tegen het contract controleren', 'De maandelijkse voortgangsrapportage van het programma opstellen'],
          answer: 'Beslissers een onafhankelijke blik geven vóór een sleutelbesluit',
          why: 'Het toetst gereedheid en vertrouwen van buitenaf, op het moment dat het ertoe doet.',
        },
        {
          q: 'Waarom is de eigen groene status van een programmamanager niet genoeg zekerheid?',
          options: ['Wie het werk doet en erover rapporteert, heeft belang bij de uitkomst', 'Programmamanagers mogen zelf niet over de status rapporteren', 'Programmamanagers kennen de details niet goed genoeg om het programma te beoordelen', 'De directie wil de status in een vast format van het financeteam'],
          answer: 'Wie het werk doet en erover rapporteert, heeft belang bij de uitkomst',
          why: 'Daar gaat onafhankelijkheid om: wie rapporteert, hoort niet de enige rechter te zijn.',
        },
        {
          q: 'Een test van de datamigratie vindt 2.700 van de 15.000 artikelrecords die door de kwaliteitscheck vallen. Het criterium voor de livegang is hooguit 2% fout. Hoeveel records moeten er minimaal hersteld worden om dat te halen?',
          number: 2400,
          tolerance: 1,
          unit: 'records',
          why: '2% van 15.000 = 300 foute records toegestaan; 2.700 − 300 = 2.400.',
          hint: 'Reken uit hoeveel foute records die 2% toestaat, en vergelijk dat met hoeveel er nu fout zijn.',
        },
      ],
      practice: [
        {
          q: 'Een ERP-programma meldt al maanden groen. Wie kan de directie echte zekerheid geven dat dat klopt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De programmamanager zelf', 'Een reviewer van buiten het programma', 'Het programmabureau dat de statusslides verzamelt', 'Interne audit', 'De sponsor die het programma wil'],
          answers: ['Een reviewer van buiten het programma', 'Interne audit'],
          why: 'Zekerheid moet komen van iemand zonder belang bij de uitkomst: een reviewer van buiten of interne audit. De programmamanager, het programmabureau en de sponsor staan in of dicht bij het programma zelf.',
        },
        {
          q: 'Een directeur vraagt je naar het Three Lines Model. Koppel elke lijn aan zijn rol.',
          kind: 'match',
          pairs: [['Eerste lijn', 'Draait het werk en is eigenaar van de risico’s'], ['Tweede lijn', 'Ondersteunt en daagt uit, zoals risk, kwaliteit en finance'], ['Derde lijn', 'Interne audit, die onafhankelijke zekerheid geeft']],
          why: 'De eerste lijn doet het werk, de tweede lijn ondersteunt en daagt uit, en alleen de derde lijn, interne audit, is onafhankelijk van het management.',
        },
      ],
      situation: {
        scene: 'Vantage draait het PMO voor een ERP-programma bij een levensmiddelenproducent. De CFO vraagt je om ook de onafhankelijke gezondheidscheck vóór de livegang te doen: “Jullie kennen het programma het best.”',
        ask: 'Wat zeg je?',
        model: '“Dank voor het vertrouwen, maar ik kan werk waar mijn eigen team over rapporteert niet onafhankelijk toetsen: dan krijg je mijn kijk op mijn eigen rapportage. Ik stel iemand van buiten voor, bijvoorbeeld de IT-manager van jullie andere vestiging met een externe reviewer, drie dagen. Wij geven ze volledige toegang en elk document dat ze nodig hebben.”',
        rubric: [
          'Weigert beleefd om eigen werk te toetsen',
          'Legt uit waarom onafhankelijkheid ertoe doet',
          'Stelt een concreet onafhankelijk alternatief voor en biedt steun',
        ],
        pushback: {
          lines: [
            '“Iemand van buiten heeft weken nodig om dit programma te snappen. Die weken hebben we niet.”',
            '“Ik vertrouw jullie. Is dat onafhankelijkheidsverhaal niet gewoon theorie?”',
          ],
          model: '“Een goede reviewer hoeft niet alles te snappen, alleen of we klaar zijn: drie dagen met heldere criteria. En juist vertrouwen is de reden dat ik het onafhankelijk wil: zeg ik ‘klaar’ en heb ik het mis, dan heb je niemands andere blik. We zetten de documenten deze week klaar, zodat ze maandag kunnen beginnen.”',
          rubric: [
            'Erkent de tijdsdruk en het vertrouwen',
            'Houdt vast aan een onafhankelijke toets',
            'Stelt een korte review en directe voorbereiding voor',
          ],
        },
      },
      sayIt: 'Leg een SRO in 60 seconden het verschil uit tussen een PMO en onafhankelijke assurance.',
      terms: [
        { term: 'Assurance', def: 'Een onafhankelijke toets die beslissers vertrouwen geeft dat een programma op koers ligt en eerlijk rapporteert.' },
        { term: 'Three Lines Model', def: 'Het model van het IIA voor rollen in governance: management, ondersteunende en uitdagende functies, en onafhankelijke interne audit.' },
        { term: 'Gateway-review', def: 'Een korte onafhankelijke review op een sleutelmoment, met een oordeel over de slagingskans; uit de praktijk van de Britse overheid.' },
        { term: 'Gezondheidscheck', def: 'Een eigen korte onafhankelijke review van de gereedheid of gezondheid van een programma vóór een sleutelbesluit (health check).' },
        { term: 'PMO', def: 'Project- of programmabureau: ondersteunt, controleert of stuurt projecten, afhankelijk van de soort.' },
      ],
    },

    // Onderwerp 4 · Baten
    {
      id: 'pm.portfolio.benefits',
      gist: 'Een project levert output; de lijn is eigenaar van uitkomsten en baten, dus benoem de batenhouder en leg de nulmeting vast voordat je begint.',
      title: 'Van output naar baten',
      pre: [
        {
          q: 'Wanneer gaan de meeste baten van een project verloren?',
          options: ['Tijdens het ontwerp, als de scope wordt aangepast', 'In het jaar nadat het project is afgesloten', 'Tijdens de pilot, als de eerste tegenvallers opduiken', 'Bij het schrijven van de businesscase (kosten en baten op papier)'],
          answer: 'In het jaar nadat het project is afgesloten',
          why: 'Het team vertrekt, de aandacht gaat ergens anders heen, en de oude manier sluipt terug terwijl niemand naar het getal kijkt.',
        },
      ],
      parts: [
        {
          id: 'levels',
          title: 'Output, uitkomst, baat',
          teach: [
            'Een project levert drie dingen die je uit elkaar moet houden. Output: wat het project oplevert, zoals de gereedheidscheck die live gaat. Uitkomst: de verandering in prestatie, zoals afzeggingen die dalen van 14% naar 8%. Baten: de meetbare winst voor de organisatie, zoals 800 verspilde ploegdagen per jaar minder, € 400k waard bij € 500 per ploegdag.',
            'Projecten leveren output; de lijn, de managers die de dagelijkse operatie draaien, is eigenaar van uitkomsten en baten.',
          ],
          why: [
            'Een systeem dat live is, levert nog geen geld op. Pas als mensen er anders door gaan werken verandert de prestatie, en pas dan komt er winst die je kunt tellen.',
            'De projectleider stopt als het werk af is. Wie na afloop het dagelijks werk bepaalt, kan de uitkomst en de baat laten gebeuren of laten wegzakken.',
          ],
          simpler: [
            'Denk aan een nieuwe fiets kopen om gezonder te worden. De fiets zelf is de output, dat je er echt mee naar je werk rijdt en conditie opbouwt is de uitkomst, en minder ziekteverlof is wat je werkgever als winst telt.',
            'Denk aan een kok die een nieuw recept ontwerpt. Zijn werk is af als het recept op papier staat. Of het restaurant er meer door verdient, hangt af van de koks die het elke avond echt gaan koken.',
          ],
          ask: ['r2', 'r1'],
        },
        {
          id: 'owner',
          title: 'Batenhouder en nulmeting',
          teach: [
            'Benoem de batenhouder (benefit owner) voordat het project start: een manager op wiens budget of KPI (kernprestatie-indicator) het landt, niet de projectleider, want die vertrekt.',
            'Spreek de nulmeting (baseline) af, de startwaarde en hoe je die meet, voordat je begint. Hoe tel je een afzegging? Over welke periode? Tellen stormweken mee? Schrijf het op en laat de controller, de financiële collega die over de cijfers gaat, het aftekenen. Zonder nulmeting wordt elk resultaat een discussie over definities.',
          ],
          why: [
            'Een baat heeft iemand nodig die er na afloop nog is en er belang bij heeft. De projectleider is dan al weg, en wat niemand bezit, gebeurt niet.',
            'Wie de startwaarde pas achteraf bepaalt, kiest er een die het resultaat mooi maakt. Vooraf vastgelegd kan niemand daarna over de uitkomst twisten.',
          ],
          simpler: [
            'Denk aan een verhuizing. Voordat je begint, schrijf je op hoeveel dozen er staan, en wie er na afloop de sleutel van het nieuwe huis houdt. Anders weet niemand later wat er veranderd is of wie het moet regelen.',
            'Denk aan een weegschaal bij een dieet. Je noteert je startgewicht en hoe je weegt, vóór je begint. Zonder die vaste startmeting kun je na maanden niet bewijzen dat er iets veranderd is.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'follow',
          title: 'Volgen en toerekening',
          teach: [
            'Plan het volgen van de baten voor 6 tot 12 maanden na de livegang (go-live), de dag dat de verandering in gebruik gaat. De eigenaar bekijkt het getal maandelijks, er is een check-in na 3 en na 6 maanden, en er is een trigger: zakt het getal twee maanden achter elkaar onder een afgesproken niveau, dan grijpt de eigenaar in. Zet dit in het afsluitplan, met namen en data.',
            'Wees eerlijk over toerekening (attribution): hoeveel van een verandering je aan je project mag toeschrijven. Daalden de afzeggingen terwijl er ook een nieuwe aannemer begon, dan kun je niet alles claimen. Zeg “we schatten dat 60 tot 70% van de gereedheidscheck komt”, en laat zien waarom; het sterkste bewijs is een regio zonder de check in dezelfde maanden.',
          ],
          why: [
            'Na de livegang gaat iedereen terug naar zijn dagelijkse werk, en de oude manier sluipt terug. Alleen een vaste eigenaar met een getal en een trigger voorkomt dat de baat stil verdwijnt.',
            'Directies hebben vaak gezien dat baten tegenvielen. Een bescheiden getal met bewijs wordt geloofd, een groot getal dat je niet kunt verdedigen kost je daarna ook de rest van je krediet.',
          ],
          simpler: [
            'Denk aan een nieuwe sportroutine. Als je na de eerste week niemand hebt die meekijkt en je geen vast moment hebt om te wegen, val je terug in oude gewoontes. Een afspraak met een maatje houdt de verandering vast.',
            'Denk aan een kind dat beter gaat leren terwijl er ook een nieuwe leraar komt. Wie zegt dat alleen zijn bijles het verschil maakte, overdrijft. Eerlijker is te zeggen welk deel waarschijnlijk van de bijles kwam.',
          ],
          example: {
            kind: 'worked',
            text: 'Een omstelproject bij een fabrikant is in maart afgesloten. De gemiddelde omsteltijd ging van 90 naar 45 minuten; de business case beloofde € 300k per jaar. In september vraagt de CFO (financieel directeur) waar die € 300k is. Jij vindt twee dingen: de omstellingen zijn teruggekropen naar 70 minuten, en de vrijgekomen capaciteit is nooit benut, want sales heeft geen volume toegevoegd en de weekenddienst draaide gewoon door.\n\nWat je doet: je haalt de twee problemen uit elkaar. De uitkomst is weggezakt: dat is voor de operationeel manager, die de standaard herstelt met een korte audit en een maandelijkse review. En zelfs bij 45 minuten waren er geen baten, want vrijgekomen capaciteit wordt pas geld als iemand er geld van maakt. Je legt het MT de keuze voor: de weekenddienst schrappen, of meer volume verkopen, elk met een getal. Dan benoem je één batenhouder, spreek je de meetwijze af met de controller, en boek je de € 300k pas als dat besluit genomen is. Je zegt dit de CFO direct, zonder de oude business case te verdedigen.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'Wat je hoort in projecten: “Het project is afgesloten. Wie houdt dat getal nu eigenlijk in de gaten?”',
      recall: [
        {
          q: 'Wie hoort eigenaar te zijn van de baten van een project?',
          options: ['De projectleider die de verandering opleverde', 'De consultant die de oplossing ontwierp', 'De lijnmanager op wiens KPI of budget het landt', 'De afdeling finance die het resultaat maandelijks boekt'],
          answer: 'De lijnmanager op wiens KPI of budget het landt',
          why: 'De baten ontstaan in de lijn nadat het project klaar is, dus moet de lijn er eigenaar van zijn.',
        },
        {
          q: 'Een project bespaart 1.200 ploegdagen per jaar tegen € 750 per ploegdag. Wat zijn de jaarlijkse baten, in duizenden euro’s?',
          number: 900,
          tolerance: 1,
          unit: 'k€',
          why: '1.200 × € 750 = € 900.000.',
          hint: 'Vermenigvuldig de bespaarde ploegdagen met de waarde van één ploegdag en reken om naar duizenden.',
        },
        {
          q: '“De nieuwe planningstool is live.” Wat is dit?',
          options: ['Een uitkomst', 'Baten', 'Een nulmeting', 'Een output'],
          answer: 'Een output',
          why: 'Het is iets wat het project heeft opgeleverd; het zegt nog niks over prestaties of geld.',
        },
        {
          q: 'De afzeggingen daalden terwijl er tegelijk een andere verandering liep. Hoe rapporteer je dat?',
          options: ['Een geschat aandeel met onderbouwing, bijvoorbeeld 60 tot 70%', 'De hele daling claimen, want het project deed toch het meeste werk', 'Niets claimen, voor de zekerheid', 'Finance laten bepalen wat je over het resultaat zegt'],
          answer: 'Een geschat aandeel met onderbouwing, bijvoorbeeld 60 tot 70%',
          why: 'Een onderbouwde bandbreedte is geloofwaardig; een volledige claim wordt uit elkaar getrokken.',
        },
      ],
      practice: [
        {
          q: 'Een project voor een nieuwe planningstool start volgende maand. Wat hoort vóór de start vastgelegd te zijn? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een bonus voor de projectleider als het project op tijd klaar is', 'Een batenhouder op wiens budget of KPI de baat landt', 'Het uiteindelijke getal van de baten, dat na de livegang bekend wordt', 'De nulmeting, met hoe je de startwaarde meet', 'Een check-in na 3 en na 6 maanden'],
          answers: ['Een batenhouder op wiens budget of KPI de baat landt', 'De nulmeting, met hoe je de startwaarde meet', 'Een check-in na 3 en na 6 maanden'],
          why: 'Batenhouder, nulmeting en volgmomenten leg je vooraf vast. De bonus voor de projectleider zegt niets over baten, en het eindgetal kun je pas na de livegang meten.',
        },
        {
          q: 'Een manager vat samen wat een gereedheidscheck oplevert. Koppel elk voorbeeld aan het juiste begrip.',
          kind: 'match',
          pairs: [['De gereedheidscheck gaat live', 'Output'], ['Afzeggingen dalen van 14% naar 8%', 'Uitkomst'], ['800 verspilde ploegdagen per jaar minder, € 400k waard', 'Baten'], ['Het aantal afzeggingen per maand vóór de start', 'Nulmeting']],
          why: 'Het live gaan is wat het project oplevert, de daling van afzeggingen is de verandering in prestatie, de ploegdagen in geld zijn de baat, en het aantal vooraf is de nulmeting.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder, twee weken voor de overdracht van een project dat de afzeggingen van 14% naar 9% bracht. De projectleider zegt: “Mooi, we zijn klaar.” Niemand is aangewezen om het getal te bewaken als jij weg bent.',
        ask: 'Wat regel je voordat je vertrekt?',
        model: 'Ik zou de regiomanager vragen eigenaar te worden van het afzegpercentage, met de controller afspreken hoe het gemeten wordt, en een maandelijkse review op haar MT-agenda zetten. We spreken een trigger af, bijvoorbeeld twee maanden achter elkaar boven de 11% betekent actie, en ik bied een gratis check-in aan na 3 en na 6 maanden. Dan overleeft het resultaat mijn vertrek.',
        rubric: [
          'Wijst een lijneigenaar aan voor de baten, niet de projectleider',
          'Spreekt de meetwijze en een maandelijkse review af',
          'Zet een trigger en een moment om na de afsluiting terug te kijken',
        ],
        pushback: {
          lines: [
            '“We zitten op 9%. Het project is klaar. Een getal in de gaten houden is lijnwerk, geen project.”',
            '“Niemand heeft tijd voor nog een maandrapport. Als het oploopt, merken we dat heus.”',
          ],
          model: '“Eens, het project is klaar, en het is nu lijnwerk. Daarom wil ik er een naam op: iemand die één keer per maand vijf minuten naar het afzegpercentage kijkt. Komt het boven de 11%, dan trekt die aan de bel. Wie in je team past daarbij?”',
          rubric: [
            'Erkent dat het project zelf klaar is',
            'Houdt vast aan een eigenaar van de baten na de overdracht',
            'Stelt een lichte, concrete check voor met een eigenaar',
          ],
        },
      },
      sayIt: 'Leg een projectleider in 60 seconden het verschil uit tussen output, uitkomst en baten, met één voorbeeld.',
      terms: [
        { term: 'Output', def: 'Wat een project oplevert, zoals een tool die live gaat; het zegt nog niks over prestaties.' },
        { term: 'Uitkomst', def: 'De verandering in prestatie die de output moet veroorzaken.' },
        { term: 'Baten', def: 'De meetbare winst voor de organisatie, meestal in geld, die de uitkomst oplevert.' },
        { term: 'Batenhouder', def: 'De lijnmanager die na het project verantwoordelijk is voor het binnenhalen van de baten.' },
        { term: 'Nulmeting', def: 'De afgesproken startwaarde en precies hoe die gemeten wordt.' },
        { term: 'Toerekening', def: 'Hoeveel van een gemeten verandering je aan je project mag toeschrijven, en waarom.' },
      ],
    },
    {
      id: 'pm.portfolio.benefitsmap',
      gist: 'Bouw de batenkaart achterstevoren, van doel naar baten, bedrijfsveranderingen en middelen; een middel zonder lijn naar een baat is een kandidaat om te schrappen.',
      title: 'De batenkaart',
      pre: [
        {
          q: 'Een ERP-systeem met een planningsmodule gaat live. Waarom daalt de voorraad daar niet vanzelf door?',
          options: ['Omdat ERP-systemen de voorraad pas na twee jaar beïnvloeden', 'Omdat finance de winst pas na een heel jaar boekt', 'Omdat voorraad afhangt van leveranciers, niet van de fabriek', 'Omdat planners ook anders moeten gaan plannen en bestellen'],
          answer: 'Omdat planners ook anders moeten gaan plannen en bestellen',
          why: 'Een systeem is een middel; de baten komen pas als mensen er anders mee gaan werken.',
        },
      ],
      parts: [
        {
          id: 'read',
          title: 'Wat een batenkaart is',
          teach: [
            'Een batenkaart (benefits map) laat zien hoe wat een programma oplevert tot zijn doelen leidt. John Ward en Elizabeth Daniel van Cranfield noemen het een benefits dependency network.\n\nLees hem van rechts naar links: doelen (waarom), baten (meetbare winst), bedrijfsveranderingen (business changes: nieuwe manieren van werken) en middelen (enablers: wat de projecten opleveren, zoals een systeemmodule of een training).',
          ],
          why: [
            'Een systeem op zich verandert niets. Alleen als mensen anders gaan werken ontstaat een baat, dus tussen wat je bouwt en wat je wilt bereiken zit altijd een verandering in gedrag.',
          ],
          simpler: [
            'Denk aan een routekaart van je doel naar je startpunt. Het doel is de bestemming, de baten zijn de plekken waar je ziet dat je er bijna bent, de veranderingen zijn het rijden dat je echt moet doen, en de middelen zijn de auto en de benzine.',
          ],
          ask: ['r0'],
        },
        {
          id: 'backwards',
          title: 'Achterstevoren bouwen',
          teach: [
            'Bouw hem achterstevoren. Begin bij het doel en vraag: aan welke baat zien we dat we er zijn? Wat moeten mensen anders doen voor die baat? Wat hebben ze nodig om dat te kunnen?\n\nEen middel zonder lijn naar een baat is een kandidaat om te schrappen, of er ontbreekt een verband. Een baat zonder bedrijfsverandering erachter is een wens.',
          ],
          why: [
            'Begin je bij de middelen, dan bouw je wat je al had gepland en zoek je er achteraf een nut bij. Vanaf het doel terugredeneren laat zien wat echt nodig is en wat overbodig is.',
          ],
          simpler: [
            'Denk aan het plannen van een verjaardagsfeest. Je begint bij hoe het feest moet zijn, en vraagt dan wat je daarvoor moet regelen. Een tent die bij niets van je plan hoort kun je schrappen, en de wens voor een gezellig feest zonder dat er iets voor geregeld is blijft een wens.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'negative',
          title: 'Negatieve baten en profiel',
          teach: [
            'Zet ook elke negatieve baat (dis-benefit) op de kaart: een nadeel dat iemand voelt, zoals planners die hun eigen spreadsheets kwijtraken of operators die meer moeten scannen. Geef elk een eigenaar, anders wordt het weerstand.',
            'Voor elke baat raadt MSP een batenprofiel (benefits profile) aan: één A4 met de beschrijving, eigenaar, meetwijze, nulmeting, doel, wanneer hij verwacht wordt en waar hij van afhangt.',
          ],
          why: [
            'Mensen die iets inleveren zonder dat iemand dat ziet, gaan zich verzetten. Een nadeel met een eigenaar wordt een punt waar je over kunt praten en dat je kunt verzachten.',
            'Een profiel dwingt je alles op te schrijven wat je later nodig hebt om de baat te meten. Wat nu niet kan worden ingevuld, is wat nog niet is uitgedacht.',
          ],
          simpler: [
            'Denk aan een nieuwe afvalbak-regeling in de straat. Veel mensen vinden het prettig schoner, maar wie nu verder moet lopen voelt een nadeel. Noteer dat, noem wie het oppakt, en je voorkomt klachten later.',
            'Denk aan een paspoort voor elke baat. Op één pagina staat wie hij is, van wie hij is, hoe je hem meet en waar hij vandaan komt. Zo kan niemand later zeggen dat hij het niet wist.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'phases',
          title: 'Tussenbaten en eindbaten',
          teach: [
            'Onderscheid tussenbaten, die vroeg zichtbaar zijn (meer orders op tijd gepland), van eindbaten, die later komen (lagere voorraad, betere leverbetrouwbaarheid). Volg de tussenbaten om vroeg te leren of de keten werkt.\n\nEen daling van de voorraad van € 3,0 naar € 2,5 miljoen is € 0,5 miljoen kasgeld, eenmalig. Rekent de controller 10% per jaar voor voorraad aanhouden, dan bespaart de fabriek ook 10% × € 0,5 miljoen = € 50k per jaar.',
            'Waar experts over twisten: kaarten kunnen uitgroeien tot posters zo groot als een muur die niemand leest. Veel praktijkmensen houden ze op één A4, met drie tot vijf eindbaten.\n\nScherpe vraag bij elke baat: “Van welke bedrijfsverandering hangt deze af, en wie moet die maken?”',
          ],
          why: [
            'Eindbaten zie je pas na maanden, maar tussenbaten tonen binnen weken of de keten werkt. Zo kun je bijsturen voordat het te laat is.',
            'Een eenmalige voorraaddaling is geld dat je één keer krijgt, de kosten die je niet meer betaalt komen elk jaar terug. Wie ze door elkaar telt, belooft te veel.',
          ],
          simpler: [
            'Denk aan een zaadje planten. De eerste scheut is een tussenbaat: een teken dat het werkt. De oogst volgt later en is de eindbaat. Wie de scheut volgt, weet eerder of de moestuin het gaat halen.',
            'Denk aan het verkopen van je oude auto. De verkoopprijs krijg je één keer, maar de verzekering en belasting die je niet meer betaalt, houd je elk jaar over. Dat zijn twee verschillende soorten winst.',
          ],
          example: {
            kind: 'worked',
            text: 'Een ERP-programma bij een maker van metalen onderdelen heeft als doel “meer dan € 1 miljoen aan kasgeld vrijmaken”. Merijn bouwt de kaart met de supply chain manager, van rechts naar links.\n\nEindbaten: voorraad van € 6,0 naar € 4,8 miljoen, en leverbetrouwbaarheid van 82% naar 92%. Bedrijfsveranderingen: planners plannen wekelijks op de materiaalvoorstellen van het systeem, het magazijn telt elke dag een deel van de voorraad (cycle counting) in plaats van één keer per jaar, en inkopers bestellen op systeemvoorstellen. Middelen: de planningsmodule, een opgeschoonde artikelstam, training en een nieuwe planningsprocedure. Negatieve baten: inkopers verliezen wat vrijheid, en operators scannen elke pallet.\n\nDe uitwerking: de daling van de voorraad is € 1,2 miljoen kasgeld, eenmalig. De controller zet de jaarlijkse kosten van voorraad aanhouden op 15% van de waarde, dus de fabriek bespaart ook 0,15 × € 1,2 miljoen = € 180k per jaar. De supply chain manager is eigenaar van beide eindbaten.',
          },
          ask: ['r1'],
        },
      ],
      said: 'Wat je hoort in programma’s die IT leidt: “De baat is realtime data.”',
      recall: [
        {
          q: 'Wat is op een batenkaart een bedrijfsverandering?',
          options: ['Iets wat een project oplevert, zoals een nieuwe systeemmodule', 'Een nieuwe werkwijze die mensen moeten oppakken om de baat te krijgen', 'Een meetbare winst voor de organisatie, zoals een lagere voorraad', 'Een formeel wijzigingsverzoek dat de scope van een van de projecten aanpast'],
          answer: 'Een nieuwe werkwijze die mensen moeten oppakken om de baat te krijgen',
          why: 'Bedrijfsveranderingen zitten tussen middelen en baten in: mensen die anders werken.',
        },
        {
          q: 'De voorraad daalt van € 6,0 naar € 4,8 miljoen. De controller zet de jaarlijkse kosten van voorraad aanhouden op 15% van de waarde. Wat is de jaarlijkse besparing op die kosten, in duizenden euro’s?',
          number: 180,
          tolerance: 1,
          unit: 'k€',
          why: '€ 6,0 miljoen − € 4,8 miljoen = € 1,2 miljoen; 15% van € 1,2 miljoen = € 180k per jaar.',
          hint: 'Reken eerst uit hoeveel de voorraad daalt, en neem daar het percentage van.',
        },
        {
          q: 'Je vindt op de kaart een middel zonder lijn naar een baat. Wat zegt dat?',
          options: ['Het is het belangrijkste middel, omdat andere middelen erop leunen', 'Het heeft meer budget nodig zodat het later een baat haalt', 'Het is misschien te schrappen, of er ontbreekt een verband', 'Het moet naar de kolom met doelen op de kaart'],
          answer: 'Het is misschien te schrappen, of er ontbreekt een verband',
          why: 'Elk middel hoort via een bedrijfsverandering een baat te voeden; zo niet, vraag dan waarom het er is.',
        },
        {
          q: 'Wat is een negatieve baat?',
          options: ['Een nadeel van de verandering dat iemand voelt', 'Een baat die kleiner uitviel dan gepland', 'Een kostenpost van het project in de businesscase', 'Een baat die twee projecten tegelijk claimen'],
          answer: 'Een nadeel van de verandering dat iemand voelt',
          why: 'Negatieve baten zijn echte gevolgen voor mensen; er vroeg eigenaar van zijn vermindert weerstand.',
        },
      ],
      practice: [
        {
          q: 'Je maakt de batenkaart voor een programma. Wat hoort er op? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De detailplanning van de projecten', 'De bedrijfsveranderingen tussen middelen en baten', 'Het budget van de projecten per kwartaal', 'De negatieve baten, met een eigenaar'],
          answers: ['De bedrijfsveranderingen tussen middelen en baten', 'De negatieve baten, met een eigenaar'],
          why: 'Een batenkaart laat zien hoe middelen via bedrijfsveranderingen tot baten en doelen leiden, en neemt de negatieve baten mee. Dagplanning en kwartaalbudget horen in het plan van de projecten.',
        },
        {
          q: 'Zet de stappen waarmee je een batenkaart opbouwt in de goede volgorde.',
          kind: 'order',
          items: ['Het doel', 'De baten die laten zien dat je er bent', 'De bedrijfsveranderingen die daarvoor nodig zijn', 'De middelen die dat mogelijk maken'],
          why: 'Je bouwt achterstevoren: eerst het doel, dan welke baat dat laat zien, welke verandering die baat nodig heeft, en pas dan welke middelen daarvoor nodig zijn.',
        },
      ],
      situation: {
        scene: 'Je zit bij een levensmiddelenproducent die een MES-programma start. De IT-lead laat de batenslide zien: “realtime data, één versie van de waarheid, papierloze vloer.” De plantdirecteur knikt; niemand noemt geld of wie anders moet gaan werken.',
        ask: 'Wat stel je voor?',
        model: '“Dat zijn goede middelen. Zullen we samen twee uur een batenkaart bouwen? We beginnen bij het doel van de fabriek, zeg minder uitval en een hogere OEE, en werken terug: welke bedrijfsveranderingen, door wie, en wat het MES voor elk ervan levert. Dan krijgt elke baat een eigenaar uit de fabriek, niet uit IT.”',
        rubric: [
          'Ziet dat de slide middelen noemt, geen baten',
          'Stelt voor de kaart achterstevoren vanaf de doelen te bouwen',
          'Vraagt om eigenaren uit de business',
        ],
        pushback: {
          lines: [
            '“Iedereen weet dat realtime data waardevol is. Waarom moet daar een getal op?”',
            '“De businesscase is vorig jaar goedgekeurd. Dit voelt als hem weer openbreken.”',
          ],
          model: '“Realtime data is waardevol zodra iemand er anders op handelt; de kaart laat zien wie en hoe. Het breekt de goedkeuring niet open, het laat zien hoe we het goedgekeurde geld ook echt binnenhalen. Twee uur met de plantdirecteur en de planners, en je hebt een verhaal voor de directie dat staat. Zal ik het inplannen?”',
          rubric: [
            'Erkent de waarde van data en de eerdere goedkeuring',
            'Houdt vast aan het koppelen van middelen aan bedrijfsveranderingen en baten',
            'Stelt een korte, concrete sessie voor',
          ],
        },
      },
      sayIt: 'Leg een IT-lead in 60 seconden uit waarom “realtime data” een middel is en geen baat.',
      terms: [
        { term: 'Batenkaart', def: 'Een plaat op één A4 die middelen, bedrijfsveranderingen, baten en doelen verbindt; ook benefits dependency network genoemd.' },
        { term: 'Middel', def: 'Iets wat een project oplevert dat een bedrijfsverandering mogelijk maakt, zoals een systeemmodule of training (enabler).' },
        { term: 'Bedrijfsverandering', def: 'Een nieuwe manier van werken die mensen moeten oppakken om een baat te krijgen.' },
        { term: 'Negatieve baat', def: 'Een nadeel van de verandering dat iemand ervaart, zoals extra data invoeren.' },
        { term: 'Batenprofiel', def: 'Eén A4 per baat met eigenaar, meetwijze, nulmeting, doel, timing en afhankelijkheden.' },
      ],
    },
    {
      id: 'pm.portfolio.tracking',
      gist: 'Houd één batenregister voor het hele portfolio, geef elke baat één thuis tegen dubbeltelling, en check de som tegen de resultatenrekening.',
      title: 'Baten volgen over het hele portfolio',
      pre: [
        {
          q: 'Drie projecten in één fabriek claimen elk dezelfde besparing van € 200k op overwerk. Wat is het meest waarschijnlijke probleem?',
          options: ['Dubbeltelling: dezelfde besparing wordt vaker geclaimd', 'De besparing is te klein om überhaupt te volgen', 'De projecten hadden samen één project moeten zijn', 'Overwerk is in een fabriek niet betrouwbaar te meten'],
          answer: 'Dubbeltelling: dezelfde besparing wordt vaker geclaimd',
          why: 'Meerdere projecten die aan dezelfde kostenpost werken, claimen vaak dezelfde euro.',
        },
      ],
      parts: [
        {
          id: 'register',
          title: 'Het batenregister',
          teach: [
            'Een batenregister (benefits register) is één lijst voor het hele portfolio: elke baat met het project of de projecten, eigenaar, meetwijze, nulmeting, doel, het verwachte verloop in de tijd en het werkelijke resultaat. De controller tekent de definities af. Het laat de directie op één plek zien wat beloofd is, wat er binnenkomt en wat achterloopt.',
            'Dubbeltelling (double counting) ontstaat als meerdere projecten dezelfde euro claimen: het omstel-, het OEE- en het onderhoudsproject claimen allemaal dezelfde vrijgekomen persuren. De regel: elke baat heeft één thuis, en een gedeelde baat wordt verdeeld met een sleutel die vóór de start is afgesproken.',
          ],
          why: [
            'Zonder register vertelt elk project zijn eigen succesverhaal en klopt de som niet. Eén lijst met afgetekende definities maakt dat de cijfers van projecten vergelijkbaar zijn.',
            'Een gedeelde baat verdelen nadat het resultaat bekend is, wordt een ruzie over wie de winst verdient. Een sleutel vooraf maakt dat een vraag van rekenen in plaats van onderhandelen.',
          ],
          simpler: [
            'Denk aan een gezamenlijke boodschappenlijst voor het hele gezin. Staat alles op één lijst, dan zie je wat er al is en wat nog mist. Schrijft ieder zijn eigen lijstje, dan koop je drie keer melk.',
            'Denk aan twee buren die allebei zeggen dat zij de haag hebben gesnoeid, terwijl er één haag is. Spreek vooraf af wie de haag heeft, anders telt hetzelfde werk dubbel en vragen beiden de vergoeding.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'rampup',
          title: 'Aanloop en indicatoren',
          teach: [
            'Baten groeien aan in plaats van op dag één vol te zijn, bijvoorbeeld 25% in het eerste kwartaal, 50% in het tweede, vol vanaf het derde. Volg de werkelijkheid tegen die aanloopcurve (ramp-up), niet tegen het volle bedrag.\n\nEen baat van € 120k per jaar is € 30k per kwartaal: in jaar één dus 7,5 + 15 + 30 + 30 = € 82,5k.',
            'Een voorlopende indicator (leading indicator) beweegt eerst en vertelt je vroeg of de keten werkt, zoals het aandeel orders dat in het systeem gepland wordt. Een achterlopende indicator (lagging indicator) laat later het eindresultaat zien, zoals voorraad of leverbetrouwbaarheid.',
          ],
          why: [
            'Een verandering moet eerst ingeslepen worden voordat ze volle winst geeft. Wie meteen het volle bedrag verwacht, noemt een gezond project achterop.',
            'Het eindresultaat zie je pas maanden na de verandering. Een voorlopend getal laat al in de eerste weken zien of mensen het nieuwe systeem echt gebruiken.',
          ],
          simpler: [
            'Denk aan een nieuwe bakker die in de eerste maanden nog weinig brood verkoopt. Die verkoop loopt op naarmate mensen hem leren kennen. Zou je meteen de volle omzet verwachten, dan lijkt de zaak steeds te falen.',
            'Denk aan een weersvoorspelling met een barometer. Zakt de luchtdruk, dan weet je vroeg dat het gaat regenen. Dat is een voorlopend teken. De natte straat later is de achterlopende uitkomst die je al verwachtte.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'pnl',
          title: 'De P&L-check',
          teach: [
            'Check de som tegen de resultatenrekening (P&L): tellen alle claims op tot € 2 miljoen maar bewogen de kostenregels € 0,8 miljoen, dan is een deel dubbel geteld of nooit geld geworden.\n\nBekijk de baten bij elke gate en portfolioreview: klopt de businesscase nog? Baten slijten als volume de nulmeting verschuift of mensen terugvallen.',
            'Behandel een tekort aan baten als een budgetoverschrijding, met een tolerantie en escalatie, in plaats van als voetnoot. Waar experts over twisten: sommige directies tellen alleen besparingen die in de P&L zichtbaar zijn (hard savings); andere volgen ook vrijgekomen capaciteit. Scherpe vraag: “Waar in de P&L zien we dit terug, en in welke maand?”',
          ],
          why: [
            'De P&L is de plek waar geld echt bewogen heeft. Wat daar niet in terug te vinden is, is een belofte of een rekensom, geen opbrengst.',
            'Als een tekort in baten een voetnoot blijft, grijpt niemand in. Door het als overschrijding te behandelen komt het bij iemand met mandaat om te beslissen.',
          ],
          simpler: [
            'Denk aan een spaarpot waar je zegt dat je honderd euro hebt bespaard. Pas als het geld echt op je bankrekening staat, telt het. Telt je bank minder dan jouw lijstje, dan klopt je lijstje niet.',
            'Denk aan een lekkende emmer. Valt het peil toch onder het streepje, dan wacht je niet tot het leeg is. Je roept iemand erbij die erover gaat, net als bij een budget dat dreigt te worden overschreden.',
          ],
          example: {
            kind: 'faded',
            text: 'Het batenregister van een kunststofverwerker over vorig jaar: het omstelproject claimt € 180k (vrijgekomen persuren), het OEE-project € 220k (minder stops op dezelfde persen) en het onderhoudsproject € 100k (minder storingen, deels dezelfde uren). Totaal: € 500k.\n\nDe controller laat de P&L zien: het overwerk op de persen daalde met € 260k. Er is geen extra volume verkocht, en het aantal mensen is gelijk gebleven.',
            ask: 'Wat rapporteer je aan het MT, en wat verander je voor volgend jaar?',
            reveal: 'Rapporteer € 260k als gerealiseerde harde besparing, en de rest van de claims als vrijgekomen capaciteit die nog geen geld is geworden, met de keuze die er geld van maakt (meer verkopen, of een ploeg schrappen). Wijs achteraf geen winnaar aan tussen de projecten.\n\nVoor volgend jaar: één thuis per baat, een verdeelsleutel die vastligt voordat projecten op dezelfde persen starten, de controller vanaf dag één in het register, en per baat een voorlopende indicator, zoals de persuren per week die verloren gaan aan omstellen en stops.',
          },
          ask: ['r2', 'c1'],
        },
      ],
      said: 'Wat je hoort in portfolioreviews: “Elk project haalde zijn doel, maar de kosten van de fabriek bewogen niet.”',
      recall: [
        {
          q: 'Een baat van € 240k per jaar groeit aan: 25% in het eerste kwartaal, 50% in het tweede, en 100% vanaf het derde. Hoeveel levert hij in het eerste jaar op, in duizenden euro’s?',
          number: 165,
          tolerance: 1,
          unit: 'k€',
          why: 'Vol is € 60k per kwartaal: 15 + 30 + 60 + 60 = € 165k.',
          hint: 'Reken de volle baat per kwartaal uit, neem per kwartaal het percentage en tel de vier op.',
        },
        {
          q: 'Je wilt na de livegang van een ERP-planningsmodule vroeg zien of de baten komen. Welke indicator is voorlopend?',
          options: ['De voorraadwaarde aan het eind van het boekjaar', 'De leverbetrouwbaarheid naar klanten, gemeten over het hele jaar', 'De daling van de totale voorraadkosten over het jaar', 'Het aandeel orders dat elke week in het systeem gepland wordt'],
          answer: 'Het aandeel orders dat elke week in het systeem gepland wordt',
          why: 'Die beweegt vroeg en laat zien of de bedrijfsverandering plaatsvindt; de andere zijn eindresultaten.',
        },
        {
          q: 'Alle projecten samen claimen € 2 miljoen aan besparingen; de kostenregels in de P&L bewogen € 0,8 miljoen. Wat check je eerst?',
          options: ['Of de P&L niet klopt, want de projecten hebben zorgvuldig gemeten', 'Of besparingen dubbel geteld zijn of nooit geld zijn geworden', 'Of de projecten gewoon meer tijd nodig hebben voor de rest', 'Of de controller dit jaar de juiste wisselkoersen gebruikte'],
          answer: 'Of besparingen dubbel geteld zijn of nooit geld zijn geworden',
          why: 'Het gat tussen claims en de P&L komt meestal door overlap en door vrijgekomen capaciteit die niet benut is.',
        },
        {
          q: 'Hoe voorkom je dubbeltelling als twee projecten aan dezelfde persen werken?',
          options: ['Het grootste van de twee projecten de hele besparing laten claimen', 'Beide claims rapporteren en de directie achteraf laten kiezen', 'Vooraf afspreken wie eigenaar is van de baat, of een verdeelsleutel', 'Het project tellen dat als eerste klaar was'],
          answer: 'Vooraf afspreken wie eigenaar is van de baat, of een verdeelsleutel',
          why: 'Vooraf het thuis van een baat vastleggen voorkomt achteraf ruzie en opgeblazen totalen.',
        },
      ],
      practice: [
        {
          q: 'Je zet een batenregister op voor het portfolio van een fabriek. Wat past daarbij? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De claims van de projecten bij elkaar optellen zonder controle', 'Eén thuis per baat in het register', 'De som van de claims toetsen aan de P&L', 'Volgen tegen de aanloopcurve in plaats van het volle bedrag', 'De controller de definities laten aftekenen'],
          answers: ['Eén thuis per baat in het register', 'De som van de claims toetsen aan de P&L', 'Volgen tegen de aanloopcurve in plaats van het volle bedrag', 'De controller de definities laten aftekenen'],
          why: 'Een betrouwbaar register geeft elke baat één thuis, laat de controller de definities tekenen, volgt de aanloop en toetst de som aan de P&L. Ongecontroleerd optellen leidt tot dubbeltelling.',
        },
        {
          q: 'Koppel elk begrip uit het baten volgen aan wat het betekent.',
          kind: 'match',
          pairs: [['Meerdere projecten claimen dezelfde euro', 'Dubbeltelling'], ['Baten groeien aan: een kwart van het totaal in het eerste kwartaal', 'Aanloopcurve'], ['Het aandeel orders dat in het systeem wordt gepland', 'Voorlopende indicator'], ['De leverbetrouwbaarheid over het hele jaar', 'Achterlopende indicator']],
          why: 'Dezelfde euro twee keer claimen is dubbeltelling, groeiende baten volg je tegen de aanloopcurve, wat eerst beweegt is voorlopend, en wat het eindresultaat toont is achterlopend.',
        },
      ],
      situation: {
        scene: 'Je leidt de maandelijkse portfolioreview bij een verpakkingsbedrijf. Drie projectleiders melden hun volle jaarbaat als gerealiseerd vanaf de eerste maand na de livegang. De CFO kijkt tevreden.',
        ask: 'Wat zeg je?',
        model: '“Mooi dat alle drie live zijn. Voordat we de volle bedragen boeken: hoe ziet de aanloop van elk eruit, en welke voorlopende indicator laat zien dat het gebeurt? Ik wil dat het register per maand verwacht en werkelijk toont, afgestemd met de controller. Dan ziet de CFO een getal dat aan het eind van het jaar nog steeds staat.”',
        rubric: [
          'Erkent de livegangen',
          'Vraagt om aanloopcurves en voorlopende indicatoren',
          'Betrekt de controller zodat de getallen standhouden',
        ],
        pushback: {
          lines: [
            '“In de businesscase stond € 400k per jaar. Het is live, dus die € 400k is er.”',
            '“Als we nu minder rapporteren, denkt de directie dat het project mislukt is.”',
          ],
          model: '“Live betekent dat het middel er is; de € 400k komt naarmate mensen op de nieuwe manier werken. Nu een aanloop rapporteren beschermt je: boeken we vandaag alles en laat de P&L in juni de helft zien, dan lijkt dát op mislukken. Laten we de curve tonen en volgende maand de eerste voorlopende indicator.”',
          rubric: [
            'Erkent de businesscase en de angst om slecht over te komen',
            'Houdt vast aan rapporteren tegen een realistische aanloop',
            'Stelt een concreet cijfer voor om volgende maand te laten zien',
          ],
        },
      },
      sayIt: 'Leg een CFO in 60 seconden uit waarom de baten in een portfolio vaak optellen tot meer dan de P&L laat zien.',
      terms: [
        { term: 'Batenregister', def: 'Eén lijst van alle baten in een portfolio, met eigenaar, meetwijze, nulmeting, doel, verwacht verloop en werkelijkheid.' },
        { term: 'Dubbeltelling', def: 'Dezelfde besparing in meer dan één project claimen.' },
        { term: 'Aanloopcurve', def: 'De geleidelijke opbouw van een baat na de livegang, van een deel van het doel naar het volle bedrag.' },
        { term: 'Voorlopende indicator', def: 'Een maat die vroeg beweegt en laat zien of een verandering aanslaat (leading indicator).' },
        { term: 'Achterlopende indicator', def: 'Een maat die later het eindresultaat laat zien, zoals voorraad of kosten (lagging indicator).' },
      ],
    },
    {
      id: 'pm.portfolio.realism',
      gist: 'Grote businesscases beloven vaak meer dan ze waarmaken; corrigeer ze met een referentieklasse van vergelijkbare eerdere projecten en evalueer na de opstart.',
      title: 'Realistische businesscases',
      pre: [
        {
          q: 'Flyvbjerg en Gardner bekeken zo’n 16.000 projecten. Welk deel bleef ongeveer binnen budget en planning én leverde de beloofde baten?',
          options: ['Zo’n derde', 'Zo’n 0,5%', 'Zo’n helft', 'Zo’n 10%'],
          answer: 'Zo’n 0,5%',
          why: 'In hun database haalde zo’n 8,5% budget en planning, en zo’n 0,5% budget, planning én baten.',
        },
      ],
      parts: [
        {
          id: 'iron',
          title: 'De ijzeren wet',
          teach: [
            'Businesscases voor grote investeringen beloven vaak meer dan ze waarmaken. De database van Bent Flyvbjerg (How Big Things Get Done, 2023, met Dan Gardner) telt zo’n 16.000 projecten: ruwweg 8,5% bleef binnen budget en planning, en zo’n 0,5% binnen budget, planning én baten. Hij noemt dit de ijzeren wet (iron law): over budget, over tijd, onder de baten, keer op keer.',
            'Er zijn twee verklaringen. Optimisme (optimism bias): mensen verwachten oprecht dat het beter gaat dan het gaat. Strategisch mooier voorstellen (strategic misrepresentation): bewust rooskleurige getallen, om goedkeuring te krijgen als afdelingen om dezelfde capex strijden. De remedies verschillen: betere methodes tegen het eerste, prikkels en verantwoording tegen het tweede.',
          ],
          why: [
            'Wie een voorstel schrijft, wil dat het gehaald wordt, en de beste verhalen krijgen het geld. Daardoor wint steeds de meest rooskleurige case, terwijl de gemiddelde uitkomst tegenvalt.',
            'Bij oprecht optimisme helpt het mensen een betere methode te geven. Bij bewust mooi voorstellen helpt dat niet, want dan moet de prikkel veranderen.',
          ],
          simpler: [
            'Denk aan een aannemer die altijd zegt dat de verbouwing in vier weken klaar is. Soms gelooft hij dat zelf, soms zegt hij het om de klus te krijgen. Voor jou, de klant, is het resultaat hetzelfde: het duurt langer.',
            'Denk aan twee soorten fouten bij het rekenen. Een leerling die zich vergist weet het niet, en een die slim gokt doet het opzettelijk. De eerste leer je sommen, de tweede leer je dat het niet loont.',
          ],
          ask: ['r0'],
        },
        {
          id: 'outside',
          title: 'De buitenblik',
          teach: [
            'Referentieklasseprognose (reference class forecasting), de buitenblik (outside view) van Kahneman zoals Flyvbjerg die toepast, beoordeelt een case op hoe vergelijkbare eerdere projecten het echt deden. Belooft een case € 200k per jaar en leverden je laatste automatiseringsprojecten gemiddeld 60% van wat ze beloofden, dan reken je met € 120k per jaar.',
            'Gebruik daarvoor de eigen evaluaties of een externe set van vergelijkbare projecten, niet het gedetailleerde plan van dit ene project. Het Green Book van de Britse schatkist vraagt beoordelaars in dezelfde geest te corrigeren voor optimisme.',
          ],
          why: [
            'Wie naar zijn eigen plan kijkt, ziet alle redenen waarom het zal lukken. Vergelijkbare projecten laten zien wat er gemiddeld gebeurt, ook al denkt niemand dat zijn project de uitzondering is.',
            'Een percentage uit eerdere projecten is een feit en geen mening. Daarmee verandert de discussie van “geloof ik jou” in “wat gebeurde er de vorige keer”.',
          ],
          simpler: [
            'Denk aan het inschatten hoe lang je over een reis doet. Kijk je naar je eigen plan, dan reken je op geen files. Kijk je naar hoe lang de vorige keren duurde, dan weet je wat echt gebeurt.',
            'Denk aan een kok die gehoord heeft dat een bepaald kookboek altijd gerechten belooft die langer duren dan er staat. Hij verwacht zelf een snel gerecht, maar plant vooraf extra tijd in, omdat wat de anderen overkwam een betere gids is.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'review',
          title: 'Toetsen en leren',
          teach: [
            'Toets een case bij de gate: wie schreef hem, en wie heeft baat bij goedkeuring? Welke aannames dragen de meeste waarde? Wat als de baat 30% lager is, een half jaar later komt of de kosten hoger uitvallen? Is er een batenhouder die tekent?\n\nHoud een evaluatie na de investering (post-investment review) 12 tot 18 maanden na de opstart: werkelijkheid tegen de case. Voed het resultaat in je referentieklasse, anders komt volgend jaar hetzelfde optimisme terug.',
            'De mensenkant: de case van een manager toetsen kan voelen als hem een leugenaar noemen. Breng het als methode, niet als wantrouwen: “We passen dezelfde correctie op elke case toe.” Waar experts over twisten: critici zeggen dat overschrijdingen vooral komen door scopewijzigingen onderweg; Flyvbjerg zegt dat optimisme daarachter zit.',
          ],
          why: [
            'Een case die niet getest wordt, krijgt het voordeel van de twijfel. Stel je de vragen vooraf, dan ziet de directie welke aanname de hele waarde draagt.',
            'Zonder terugkijken weet niemand hoe ver de beloftes van de werkelijkheid af zaten. Elke evaluatie vult de referentieklasse en maakt de volgende case beter te toetsen.',
          ],
          simpler: [
            'Denk aan een huis kopen. Je vraagt wie de woning aanprijst en wat die ervan wint, en je laat een keuring doen. Een jaar later check je of het huis net zo is als beloofd, zodat je volgende keer scherper kiest.',
            'Denk aan een collega die uitlegt dat je zijn werk steeds opnieuw moet controleren. Het voelt als wantrouwen. Zeg je dat je bij iedereen dezelfde controle doet, dan neemt niemand het persoonlijk.',
          ],
          example: {
            kind: 'faded',
            text: 'De investeringscommissie van een metaalgroep bekijkt een automatiseringscase van één fabriek: € 1,1 miljoen investering, € 400k per jaar besparing, dus een terugverdientijd van 2,75 jaar tegen een groepsnorm van 3 jaar.\n\nDe groepscontroller heeft de evaluaties van de laatste vier automatiseringsprojecten: gemiddeld leverden ze 65% van de beloofde besparing, en de besparing begon zo’n zes maanden later dan gepland.',
            ask: 'Wat zou jij de commissie adviseren?',
            reveal: 'Corrigeer de case met de referentieklasse: 65% van € 400k is € 260k per jaar, dus een terugverdientijd van 1,1 ÷ 0,26 = 4,2 jaar, plus de gebruikelijke zes maanden vertraging. Dat haalt de norm niet.\n\nWijs hem niet botweg af. Stuur hem terug met vragen: welke aannames dragen de besparing, kan het gefaseerd (eerst één cel), en wie tekent als batenhouder? Spreek af dat elke case voortaan dezelfde correctie krijgt, en plan de evaluatie van deze nu al.',
          },
          ask: ['r3', 'c0', 'c1'],
        },
      ],
      said: 'Wat je hoort in investeringscommissies: “Deze is anders. We hebben hem echt heel goed doordacht.”',
      recall: [
        {
          q: 'Een manager blaast de baten bewust op om capex te winnen van andere afdelingen. Hoe heet dit?',
          options: ['Strategisch mooier voorstellen', 'Optimismebias', 'Ankeren op de cijfers van vorig jaar', 'Sunk-costdenken'],
          answer: 'Strategisch mooier voorstellen',
          why: 'Bewust opblazen om goedkeuring te krijgen; optimisme is de eerlijke variant.',
        },
        {
          q: 'Je schat de doorlooptijd van een nieuw capexproject. Waar laat een referentieklasseprognose je dan naar kijken?',
          options: ['Het gedetailleerde plan van dit ene project, taak voor taak', 'Het oordeel van de meest ervaren engineer op locatie', 'Hoe een groep vergelijkbare eerdere projecten echt uitpakte', 'De referentieklanten die de leverancier aandraagt'],
          answer: 'Hoe een groep vergelijkbare eerdere projecten echt uitpakte',
          why: 'Het vervangt de binnenblik op dit project door het trackrecord van vergelijkbare projecten.',
        },
        {
          q: 'Een businesscase belooft € 500k per jaar. Vergelijkbare eerdere projecten leverden gemiddeld 70% van wat ze beloofden. Met welke jaarbaat moet de gecorrigeerde case rekenen, in duizenden euro’s?',
          number: 350,
          tolerance: 1,
          unit: 'k€',
          why: '70% van € 500k = € 350k per jaar.',
          hint: 'Pas het percentage dat eerdere projecten leverden toe op de beloofde jaarbaat.',
        },
        {
          q: 'Waarom houd je 12 tot 18 maanden na de opstart een evaluatie na de investering?',
          options: ['Om te beslissen over de bonus van de projectmanager', 'Om de leverancier te beoordelen voor de volgende aanbesteding', 'Om het project opnieuw op te starten als de baten tegenvallen', 'Om werkelijkheid met belofte te vergelijken voor nieuwe cases'],
          answer: 'Om werkelijkheid met belofte te vergelijken voor nieuwe cases',
          why: 'Zo bouw je de referentieklasse op die de volgende businesscases realistischer maakt.',
        },
      ],
      practice: [
        {
          q: 'Je toetst bij de gate een businesscase voor een nieuwe lijn. Wat is een goede aanpak? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De case goedkeuren omdat de manager er zelf in gelooft', 'Vragen wie de case schreef en wie baat heeft bij goedkeuring', 'De referentieklasse overslaan omdat dit project uniek is', 'Vragen wat er gebeurt als de baat 30% lager uitvalt', 'Een batenhouder laten tekenen'],
          answers: ['Vragen wie de case schreef en wie baat heeft bij goedkeuring', 'Vragen wat er gebeurt als de baat 30% lager uitvalt', 'Een batenhouder laten tekenen'],
          why: 'Een goede toets kijkt naar wie baat heeft bij goedkeuring, test de gevoeligheid van de baat en eist een batenhouder. Geloof van de manager en “dit project is uniek” zijn juist de redenen waarom cases te mooi worden.',
        },
        {
          q: 'Zet de stappen van een correctie met de buitenblik in de goede volgorde.',
          kind: 'order',
          items: ['Zoek vergelijkbare eerdere projecten, de referentieklasse', 'Bepaal hoeveel van de belofte ze gemiddeld haalden', 'Corrigeer de nieuwe case met dat percentage', 'Houd na de opstart een evaluatie en voed het resultaat terug'],
          why: 'Je begint bij vergelijkbare projecten, bepaalt het gemiddelde dat zij haalden, corrigeert de nieuwe case daarmee, en voedt na de evaluatie het resultaat terug in de referentieklasse.',
        },
      ],
      situation: {
        scene: 'Je presenteert een businesscase van Vantage voor een Lean-programma aan de directie van een levensmiddelengroep. Een directielid zegt: “Jullie case is net zo optimistisch als alle andere. Waarom zouden we die van jullie geloven?”',
        ask: 'Wat zeg je?',
        model: '“Terechte vraag, die zou ik ook stellen. We hebben onze eigen getallen gecorrigeerd: onze laatste zes vergelijkbare programma’s leverden tussen 55% en 85% van de eerste schatting, dus we presenteren de 60%-variant als basis en de volle case als meevaller. De plantmanager tekent als batenhouder, en we stellen een review na 12 maanden voor tegen deze getallen.”',
        rubric: [
          'Verwelkomt de scepsis',
          'Laat een correctie zien op basis van eerdere projecten',
          'Voegt verantwoording toe: een eigenaar en een review',
        ],
        pushback: {
          lines: [
            '“Consultants hebben altijd een referentieklasse waar ze goed uit komen.”',
            '“Als jullie hem zo hebben gecorrigeerd, waarom is het dan nog de moeite waard?”',
          ],
          model: '“Neem onze lijst dan niet aan: laat je controller drie van de referenties checken, we geven de contacten. En zelfs de gecorrigeerde case verdient zich binnen de groepsnorm terug; de volle case is een meevaller, niet het plan. Valt de review na 12 maanden onder de basis, dan stop je de volgende fase.”',
          rubric: [
            'Erkent het wantrouwen tegen getallen van consultants',
            'Houdt vast aan de gecorrigeerde basis',
            'Biedt onafhankelijke controle en een stopmoment',
          ],
        },
      },
      sayIt: 'Leg een investeringscommissie in 60 seconden uit hoe een referentieklasseprognose businesscases eerlijker maakt.',
      terms: [
        { term: 'IJzeren wet', def: 'Flyvbjergs samenvatting van grote projecten: over budget, over tijd, onder de baten, keer op keer.' },
        { term: 'Optimisme', def: 'De oprechte neiging om betere resultaten te verwachten, sneller en goedkoper, dan er echt komen.' },
        { term: 'Strategisch mooier voorstellen', def: 'Een businesscase bewust beter laten lijken om goedkeuring te krijgen.' },
        { term: 'Referentieklasseprognose', def: 'Een prognose beoordelen op hoe een groep vergelijkbare eerdere projecten echt uitpakte.' },
        { term: 'Evaluatie na de investering', def: 'Een review 12 tot 18 maanden na de opstart die de werkelijke resultaten met de businesscase vergelijkt (post-investment review).' },
      ],
    },
  ],
};
