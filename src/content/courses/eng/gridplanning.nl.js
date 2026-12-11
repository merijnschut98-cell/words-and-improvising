// eng.gridplanning (NL): Netplanning en de energietransitie, 4 onderwerpen × 4 niveaus: belasting en prognose; netontwerp en redundantie; investeringsplanning; flexibiliteit en alternatieven voor verzwaren.
export default {
  lessons: [
    {
      id: 'eng.gridplanning.demand',
      gist: 'Piek van een groep is aantal maal losse piek maal gelijktijdigheidsfactor; de factor zakt naarmate de groep groter wordt en verschilt per apparaat.',
      title: 'Van woning tot station: gelijktijdigheid',
      pre: [
        {
          q: 'Een straat heeft 100 woningen met elk een aansluiting van 3 × 25 A, zo’n 17 kVA. Met welke piek voor de hele straat rekent een netplanner traditioneel, als de huizen op gas verwarmen?',
          options: ['Zo’n 100 tot 150 kVA, ver onder de som', 'Zo’n 850 kVA: de helft van die som, voor de zekerheid', 'Zo’n 1.700 kVA: de som van alle aansluitingen', 'Zo’n 17 kVA: zo groot als één enkele aansluiting'],
          answer: 'Zo’n 100 tot 150 kVA, ver onder de som',
          why: 'Niet iedereen piekt tegelijk. Traditioneel rekende men met 1 tot 1,5 kVA per woning in de piek.',
        },
      ],
      parts: [
        {
          id: 'factor',
          title: 'De gelijktijdigheidsfactor',
          teach: [
            'Elke netplanning begint met de vraag hoeveel vermogen er straks tegelijk loopt. Gelijktijdigheid, uitgelegd in Het elektriciteitsnet, is het deel van ieders maximum dat op hetzelfde moment optreedt.\n\nPlanners rekenen met een gelijktijdigheidsfactor (coincidence factor): de gezamenlijke piek gedeeld door de som van de losse pieken. Piek van een groep = aantal × losse piek × factor. Een factor 0,1 betekent dat de groep in de piek een tiende vraagt van wat alle aansluitingen samen kunnen.',
          ],
          ask: ['r4'],
        },
        {
          id: 'group',
          title: 'Grotere groep, lagere piek',
          teach: [
            'De factor zakt naarmate de groep groter wordt (vuistregels, die per netbeheerder verschillen). Eén woning piekt even op zo’n 5 tot 8 kVA, als oven, waterkoker en vaatwasser samen aanstaan. Tien woningen samen zitten op zo’n 2 tot 3 kVA per woning.\n\nVanaf zo’n honderd woningen, op het netstation of hoger, rekende men voor een gasgestookte woning met 1 tot 1,5 kVA: de piek per woning na gelijktijdigheid (after-diversity peak). Daarom ziet een onderstation per woning een lagere piek dan een LS-kabel.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'categories',
          title: 'Elke categorie een eigen factor',
          teach: [
            'Nieuwe apparaten hebben elk hun eigen factor, dus planners rekenen per categorie. Warmtepompen draaien op een koude avond bijna allemaal: factor 0,8 tot 1. Laadpalen van 11 kW zonder slim laden: in een straat zo’n 0,2 tot 0,3 (het voorbeeld in Het elektriciteitsnet rekent met 0,3). Zonnepanelen leveren op een zonnige middag allemaal tegelijk terug.\n\nEen studie uit 2025 met slimmemeterdata, voor RVO en Netbeheer Nederland (de branchevereniging van netbeheerders), mat zo’n 2,3 kW per volledig elektrische woning na gelijktijdigheid; planners rekenen met marge voor koudere winters.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'levels',
          title: 'Grote klanten en netniveaus',
          teach: [
            'Grote klanten tellen anders mee: met hun gecontracteerd transportvermogen (GTV), het vermogen dat de netbeheerder met ze heeft afgesproken, maal een eigen factor, want ook zij pieken niet allemaal tegelijk. Een kantorenwijk piekt overdag, een woonwijk ’s avonds; samen op één station geeft dat een lagere piek dan de som.\n\nDe factor geldt per netniveau: LS-kabel, netstation, MS-streng, onderstation. Elke stap omhoog dempt de pieken verder.',
          ],
          ask: ['r0'],
        },
        {
          id: 'pitfalls',
          title: 'Valkuilen en de scherpe vraag',
          teach: [
            'Valkuilen: factoren uit een oude wijk overnemen voor een wijk met warmtepompen, of één getal per woning gebruiken terwijl de mix verandert. Slimme meters geven nu echte, opgetelde profielen per straat, maar alleen met de beperkingen voor privacy (zie Het elektriciteitsnet).\n\nExperts discussiëren hoe snel slim laden de factor van laadpalen omlaag brengt. Een scherpe vraag: “Met welke gelijktijdigheid per categorie rekenen we hier, en op welk netniveau?”',
          ],
          example: {
            kind: 'worked',
            text: 'Een nieuwbouwwijk krijgt 120 volledig elektrische woningen. De planner rekent per categorie met een eigen factor: 1,5 kVA per woning na gelijktijdigheid voor het basisverbruik, warmtepompen van 3 kW met factor 0,9 op een koude avond, en 60 laadpalen van 11 kW met factor 0,25. Dat geeft 180 kVA voor het basisverbruik, 324 kVA voor de warmtepompen en 165 kVA voor de laadpalen (kW en kVA hier ongeveer gelijk).\n\nSamen is dat 669 kVA: 106% van een netstation van 630 kVA. Met slim laden zakt de factor van de laadpalen naar 0,1; dan blijft er 570 kVA over, 90%. De keuze voor slim laden bepaalt dus of één station genoeg is.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Op de kabel rekenen we drie kVA per huis, op het station anderhalf: hoe meer huizen, hoe minder ze tegelijk pieken.”',
      recall: [
        {
          q: 'Een planner telt een kantorenwijk en een woonwijk op één netstation bij elkaar. Waarom is de gezamenlijke piek lager dan de som van de twee losse pieken?',
          options: ['Kantoren verbruiken per vierkante meter veel minder dan woningen', 'Een netstation rekent met het gemiddelde in plaats van met de piek', 'De wijken pieken op verschillende momenten van de dag', 'Het gecontracteerd transportvermogen van beide wijken is verlaagd'],
          answer: 'De wijken pieken op verschillende momenten van de dag',
          why: 'Kantoren pieken overdag en woningen ’s avonds. Wat op hetzelfde moment optreedt is kleiner dan de som van de maxima.',
        },
        {
          q: 'Koppel elke belasting aan wat hij op het drukste moment doet.',
          kind: 'match',
          pairs: [
            ['Warmtepompen op een koude avond', 'Bijna allemaal tegelijk: factor 0,8 tot 1'],
            ['Laadpalen van 11 kW zonder slim laden', 'Een deel tegelijk: factor 0,2 tot 0,3 in een straat'],
            ['Zonnepanelen op een zonnige middag', 'Leveren allemaal tegelijk terug'],
            ['Eén woning op het drukste moment', 'Piekt even op zo’n 5 tot 8 kVA'],
          ],
          why: 'Elke categorie heeft een eigen factor, dus planners rekenen per categorie: warmtepompen draaien bij kou bijna tegelijk, laadpalen verspreiden zich, zonnepanelen leveren op dezelfde zonnige middag.',
        },
        {
          q: 'Waarom rekent een planner op een onderstation met een lagere piek per woning dan op een LS-kabel?',
          options: ['Onderstations hebben grotere transformatoren die korte pieken opvangen', 'Hoe groter de groep, hoe kleiner het deel dat tegelijk piekt', 'Op MS-niveau zijn er minder netverliezen', 'Woningen op een onderstation verbruiken minder'],
          answer: 'Hoe groter de groep, hoe kleiner het deel dat tegelijk piekt',
          why: 'In een grote groep middelen de pieken uit; de factor zakt met het aantal aansluitingen.',
        },
        {
          q: 'Welke nieuwe belasting heeft op een koude winteravond de hoogste gelijktijdigheid?',
          options: ['Laadpalen zonder slim laden', 'Vaatwassers', 'Inductiekookplaten in de keuken', 'Warmtepompen voor de verwarming'],
          answer: 'Warmtepompen voor de verwarming',
          why: 'Bij kou draaien bijna alle warmtepompen tegelijk: een factor van 0,8 tot 1.',
        },
        {
          q: 'Welke uitspraken over de gelijktijdigheidsfactor kloppen? Kies alle juiste.',
          kind: 'all',
          options: ['Hij is gelijk aan het aantal aansluitingen in de groep', 'Hij is de gezamenlijke piek gedeeld door de som van de losse pieken', 'Een factor boven 1 laat zien dat aansluitingen elkaar in de piek versterken', 'Een factor van 0,1 betekent dat de groep in de piek een tiende vraagt van wat de aansluitingen samen kunnen'],
          answers: ['Hij is de gezamenlijke piek gedeeld door de som van de losse pieken', 'Een factor van 0,1 betekent dat de groep in de piek een tiende vraagt van wat de aansluitingen samen kunnen'],
          why: 'De factor is de gezamenlijke piek gedeeld door de som van de losse pieken, dus hij ligt tussen 0 en 1. Bij 0,1 vraagt de groep een tiende van wat de aansluitingen samen kunnen.',
        },
        {
          q: 'Een planner neemt de factoren van een oude gasgestookte wijk over voor een nieuwe wijk met warmtepompen. Wat is de beste reactie van een collega?',
          kind: 'best',
          options: ['De oude factoren laten staan en er een veiligheidsmarge op zetten', 'Het aantal woningen in de nieuwe wijk lager aannemen tot de som klopt', 'De wijk in de berekening als één grote aansluiting behandelen', 'Vragen met welke factor per categorie en op welk netniveau er wordt gerekend'],
          answer: 'Vragen met welke factor per categorie en op welk netniveau er wordt gerekend',
          close: 'De oude factoren laten staan en er een veiligheidsmarge op zetten',
          why: 'De mix verandert, dus één getal per woning klopt niet meer. Een marge op de oude factor verbergt dat; de vraag naar factor per categorie en netniveau lost het op.',
        },
      ],
      practice: [
        {
          q: 'Zet de groepen van de hoogste naar de laagste piek per woning.',
          kind: 'order',
          items: [
            'Eén woning, als oven, waterkoker en vaatwasser samen aanstaan',
            'Tien woningen samen',
            'Honderd woningen op een netstation',
          ],
          why: 'Hoe groter de groep, hoe lager de piek per woning: ongeveer 5 tot 8 kVA, dan 2 tot 3 kVA, dan 1 tot 1,5 kVA.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder in een overleg over een nieuwbouwwijk van 400 woningen zonder gas. De projectontwikkelaar heeft “400 × 17 kVA = 6,8 MVA” in zijn plan gezet en schrikt van de kosten van drie extra netstations.',
        ask: 'Hoe help je het gesprek op het juiste getal te krijgen?',
        model: 'Ik zou uitleggen dat het net niet op de som van alle aansluitingen wordt gebouwd, maar op de piek na gelijktijdigheid. Dan zou ik de netplanner vragen met welke factor per categorie hij rekent: basisverbruik, warmtepompen, laadpalen. En ik zou de ontwikkelaar vragen of slim laden in de koopcontracten kan, want dat verlaagt de piek van de laadpalen het meest.',
        rubric: [
          'Legt uit dat het net op de gezamenlijke piek wordt ontworpen, niet op de som',
          'Vraagt naar de factor per categorie',
          'Zoekt een maatregel die de piek verlaagt, zoals slim laden',
        ],
      },
      sayIt: 'Leg een projectontwikkelaar in 60 seconden uit waarom 400 aansluitingen van 17 kVA geen 6,8 MVA aan net vragen.',
      terms: [
        { term: 'Gelijktijdigheid', def: 'Het deel van ieders maximale belasting dat op hetzelfde moment optreedt.' },
        { term: 'Gelijktijdigheidsfactor', def: 'De gezamenlijke piek van een groep gedeeld door de som van de losse pieken; zakt naarmate de groep groter wordt.' },
        { term: 'Piek per woning na gelijktijdigheid', def: 'Het deel van de groepspiek dat je per woning rekent; traditioneel 1 tot 1,5 kVA voor een woning op gas.' },
        { term: 'Gecontracteerd transportvermogen', def: 'Het maximale vermogen in kW dat de netbeheerder voor een aansluiting heeft afgesproken te transporteren.' },
      ],
    },
    {
      id: 'eng.gridplanning.loadflow',
      gist: 'Een loadflow rekent stroom per kabel en trafo en spanning per punt uit; een streng kan vol zijn terwijl het station ruimte heeft.',
      film: 'eng.gridplanning.loadflow',
      title: 'Loadflow in gewone woorden',
      pre: [
        {
          q: 'Een HS/MS-onderstation (waar hoogspanning naar middenspanning gaat) zit in de piek op 55% van zijn trafocapaciteit. Een bedrijf vraagt 2,5 MVA aan op één MS-streng, één uitgaande kabelroute uit dat station. Wat kan het dan nog tegenhouden?',
          options: ['Niks: het station heeft ruimte genoeg', 'Alleen het hoogspanningsnet van TenneT erboven', 'De belasting of de spanning van die ene streng', 'De kWh-meter die bij de klant hangt'],
          answer: 'De belasting of de spanning van die ene streng',
          why: 'Het station ziet de som van alle strengen; één streng kan vol zitten terwijl het station ruimte heeft.',
        },
      ],
      parts: [
        {
          id: 'question',
          title: 'Wat een loadflow beantwoordt',
          teach: [
            'Een loadflow, of loadflowberekening, beantwoordt één vraag: met al het verbruik en alle opwek op een bepaald moment, welke stroom loopt er door elke kabel en trafo, en welke spanning krijgt elk punt in het net? Nederlandse netplanners rekenen dat in tools als Vision of PowerFactory.\n\nPer asset krijg je twee getallen terug: de belasting, de stroom in % van wat de asset mag dragen, en de spanning in % van de nominale spanning. Rood is boven de 100% of buiten de spanningsband.',
          ],
          film: true,
          ask: ['r4'],
        },
        {
          id: 'rating',
          title: 'Belastbaarheid van kabel en trafo',
          teach: [
            'Elke kabel en trafo heeft een belastbaarheid: de stroom die hij continu kan dragen zonder te warm te worden. Bij een kabel hangt dat af van doorsnede, grondsoort, grondtemperatuur en kabels ernaast (zie Transformatoren en kabels).\n\nVuistregel: een gangbare aluminium MS-kabel (middenspanning, 10 of 20 kV) draagt grofweg 250 tot 300 A, op 10 kV zo’n 4 tot 5 MVA. MVA (schijnbaar vermogen) ligt voor de meeste apparaten dicht bij MW. Stroom: I = S / (√3 × U), dus 2,5 MVA op 10 kV is zo’n 144 A.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'voltage',
          title: 'Spanning en de spanningsband',
          teach: [
            'Spanning. Stroom door de weerstand van een kabel kost onderweg spanning (voltage drop). Lange, zwaarbelaste strengen eindigen op een winteravond laag; straten vol zonnepanelen lopen op een zonnige middag op.\n\nBij de klant moet LS (laagspanning) binnen 230 V ±10% blijven, gemeten als gemiddelde over 10 minuten (EN 50160), dus 207 tot 253 V: dat is de spanningsband. Wordt de spanning te hoog, dan schakelen omvormers (inverters) van zonnepanelen zichzelf af. De planner verdeelt de band over het MS- en het LS-deel van het net.',
          ],
          ask: ['r2'],
        },
        {
          id: 'feeder',
          title: 'Eén streng kan vol zijn',
          teach: [
            'Een streng is één uitgaande MS-kabelroute vanuit een onderstation, met de MS-stations erop. De stationstrafo draagt de som van al zijn strengen, en die pieken niet tegelijk. Eén streng met een nieuw bedrijventerrein of drie zonneparken zit op 100% terwijl de rest op 40% zit.\n\nGroen op de openbare capaciteitskaart op stationsniveau betekent dus niet dat er ruimte is op jouw adres. Een planner kijkt naar het station, de streng en de spanning aan het eind.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'moments',
          title: 'De twee slechtste momenten',
          teach: [
            'Twee slechtste momenten: de winteravondpiek (warmtepompen, laadpalen, weinig zon) voor afname (offtake), stroom van het net halen; en een zonnige voorjaarsmiddag met weinig verbruik voor invoeding, stroom op het net zetten.\n\nHetzelfde net, twee problemen: afnamecongestie en invoedingscongestie. Of die twee momenten te voorzichtig zijn, behandelt de les over tijdreeksen. Vraag in elk planningsoverleg: “Wat is hier maatgevend, afname of invoeding?”',
          ],
          example: {
            kind: 'worked',
            text: 'Een 10 kV-streng heeft een belastbaarheid van 300 A en piekt op een winteravond op 210 A. Het HS/MS-station erboven heeft 80 MVA aan trafo’s en piekt op 45 MVA. Een voedingsmiddelenfabriek aan het eind van de streng vraagt 2,5 MVA extra afname aan, vooral ’s avonds. Sales zegt: “Het station is amper half vol.”\n\nDie 2,5 MVA hoort bij zo’n 144 A. De streng piekt dan op 354 A, 118% van de belastbaarheid: de streng is de beperking, niet het station. Daarna de spanning aan het eind checken. Opties: het normaal openpunt verleggen zodat de buurstreng een deel overneemt, een eigen kabel vanaf het station, of de 2,5 MVA non-firm of buiten de avondpiek aanbieden tot er verzwaard is.',
          },
          ask: ['r5', 'c1'],
        },
      ],
      said: 'Wat engineers zeggen: “Het station heeft ruimte, maar die streng zit in de winterpiek op 95% en de spanning aan het eind zit al tegen de grens.”',
      recall: [
        {
          q: 'Een kabel met een belastbaarheid van 400 A voert in de piek 340 A. Wat is de belasting, in %?',
          number: 85,
          tolerance: 1,
          unit: '%',
          hint: 'Deel de piekstroom door de belastbaarheid en maak er een percentage van.',
          why: '340 / 400 = 0,85, dus 85% van de belastbaarheid.',
        },
        {
          q: 'Een nieuwe aansluiting van 3 MVA op een 10 kV-streng vraagt zo’n 173 A. Wat betekent dat voor een gangbare aluminium MS-kabel van 250 tot 300 A?',
          options: ['Het is weinig: nog geen kwart van wat de kabel draagt', 'Het is ruim meer dan de kabel kan dragen', 'Het is ruim de helft van wat de kabel continu kan dragen', 'Het is net te veel voor één kabel van 300 A'],
          answer: 'Het is ruim de helft van wat de kabel continu kan dragen',
          why: 'Zo’n 173 A is ruim de helft van 250 tot 300 A: één aansluiting neemt dan al een flink deel van de belastbaarheid van de streng.',
        },
        {
          q: 'Op een zonnige middag vallen de omvormers in een nieuwbouwwijk steeds uit. Wat is de meest waarschijnlijke oorzaak?',
          options: ['De trafo is overbelast door het verbruik in huis', 'De spanning in de straat komt te hoog', 'De LS-kabels in de straat zijn te dik uitgevoerd', 'Er is een storing in het onderstation'],
          answer: 'De spanning in de straat komt te hoog',
          why: 'Invoeding duwt de spanning omhoog; boven zo’n 253 V schakelen omvormers zichzelf af.',
        },
        {
          q: 'Waarom kan één MS-streng overbelast zijn terwijl het onderstation nog ruimte heeft?',
          options: ['Onderstations zijn wettelijk altijd overgedimensioneerd', 'Strengen zijn zwaarder uitgevoerd dan de trafo’s', 'Kabels hebben, anders dan trafo’s, geen vaste grens', 'Strengen pieken niet allemaal op hetzelfde moment'],
          answer: 'Strengen pieken niet allemaal op hetzelfde moment',
          why: 'Het station draagt de som van alle strengen. Verbruik en opwek zijn ongelijk verdeeld; één streng kan vol zitten terwijl de rest veel ruimte heeft.',
        },
        {
          q: 'Welke getallen krijg je per asset uit een loadflow terug? Kies alle juiste.',
          kind: 'all',
          options: ['Het aantal klanten op de streng', 'De belasting: de stroom in % van wat de asset mag dragen', 'De kans dat de asset volgend jaar uitvalt', 'De spanning in % van de nominale spanning'],
          answers: ['De belasting: de stroom in % van wat de asset mag dragen', 'De spanning in % van de nominale spanning'],
          why: 'Per asset geeft een loadflow twee getallen: de belasting en de spanning. Het aantal klanten en de uitvalkans komen uit andere gegevens.',
        },
        {
          q: 'Koppel elk moment aan het probleem dat daar maatgevend kan zijn.',
          kind: 'match',
          pairs: [
            ['Winteravond met warmtepompen en laadpalen, weinig zon', 'Afnamecongestie: te veel stroom van het net'],
            ['Zonnige voorjaarsmiddag met weinig verbruik', 'Invoedingscongestie: te veel stroom op het net'],
            ['Lange streng vol zonnepanelen op een zonnige middag', 'De spanning aan het eind loopt op boven de band'],
          ],
          why: 'Hetzelfde net heeft twee slechtste momenten: de winteravondpiek voor afname en de zonnige voorjaarsmiddag voor invoeding, met op een lange streng ook nog de spanning.',
        },
      ],
      practice: [
        {
          q: 'Op de openbare capaciteitskaart is het gebied van een station groen. Een bedrijf vraagt 2,5 MVA aan op één streng van dat station. Wat is de beste eerste vraag van de planner?',
          kind: 'best',
          options: ['Hoeveel ruimte het hele station nog heeft', 'Hoe zwaar die streng belast is en hoe de spanning aan het eind ervoor staat', 'Of er nog meer aanvragen op dezelfde streng liggen', 'Of het bedrijf liever afneemt of invoedt'],
          answer: 'Hoe zwaar die streng belast is en hoe de spanning aan het eind ervoor staat',
          close: 'Hoeveel ruimte het hele station nog heeft',
          why: 'Groen op stationsniveau zegt niets over één streng. De planner kijkt naar de streng en de spanning aan het eind; het station is pas de tweede vraag.',
        },
        {
          q: 'Zet de stappen waarmee de planner in het voorbeeld de aanvraag beoordeelt in volgorde.',
          kind: 'order',
          items: [
            'De extra stroom van de aanvraag bepalen',
            'Die optellen bij de piek van de streng',
            'Het resultaat naast de belastbaarheid van de streng leggen',
            'De spanning aan het eind van de streng toetsen',
          ],
          why: 'Eerst de extra stroom, dan de nieuwe piek van de streng, dan de toets op de belastbaarheid en daarna de spanning aan het eind.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder als Enexis, in een project over doorlooptijden van aansluitingen. Een accountmanager is gefrustreerd: “Op de openbare capaciteitskaart staat ons gebied als beschikbaar, maar netplanning zegt nee tegen deze klant. Klanten denken dat we iets verbergen.”',
        ask: 'Wat vraag je de netplanner om dat verschil uitlegbaar te maken?',
        model: 'Ik zou vragen op welk niveau de kaart capaciteit laat zien: alleen het station, of ook de strengen? Dan: wat is voor deze klant de beperking, de belasting van de streng of de spanning aan het eind, en in welke situatie, afname of invoeding? Laat de kaart alleen stations zien, dan hebben de accountmanagers één zin nodig om het aan klanten uit te leggen, en misschien moet er op de kaart een waarschuwing bij dat strengen vol kunnen zitten.',
        rubric: [
          'Vraagt op welk netniveau de capaciteitskaart ruimte laat zien',
          'Vraagt welke asset en welke situatie (afname of invoeding) maatgevend is',
          'Maakt van het antwoord iets wat accountmanagers aan klanten kunnen vertellen',
        ],
      },
      sayIt: 'Leg een nieuwe accountmanager in 60 seconden uit waarom een station met ruimte toch nee kan betekenen voor een klant.',
      terms: [
        { term: 'Loadflow', def: 'Berekening van stromen en spanningen in elk deel van het net op een bepaald moment.' },
        { term: 'Belastbaarheid', def: 'De stroom die een kabel of trafo continu kan dragen zonder te warm te worden.' },
        { term: 'Belasting', def: 'Stroom door een kabel of trafo in % van zijn belastbaarheid.' },
        { term: 'Spanningsband', def: 'Het toegestane bereik bij de klant: 230 V ±10% op LS, dus 207 tot 253 V.' },
        { term: 'Streng', def: 'Eén uitgaande MS-kabelroute vanuit een onderstation, met de MS-stations erop.' },
        { term: 'Invoeding', def: 'Stroom op het net zetten, uit zonnepanelen, windmolens of batterijen; het omgekeerde van afname.' },
      ],
    },
    {
      id: 'eng.gridplanning.forecast',
      gist: 'Een prognose telt gemeten piek, toegezegde capaciteit maal realisatiefactor, autonome groei en scenariogroei op; het eerste jaar boven de grens is het knelpunt.',
      title: 'Prognose per station: van scenario naar knelpunt',
      pre: [
        {
          q: 'Een onderstation piekte vorig jaar op 31 MVA en kan 40 MVA dragen. Aan nieuwe klanten is 8 MVA toegezegd die nog niet gebruikt wordt. Wat moet in de prognose voor dit station?',
          options: ['De meting, een verwacht deel van de toezegging en de groei', 'Alleen de gemeten 31 MVA, want dat is wat er echt loopt', 'Alleen de toezegging van 8 MVA, bovenop 40 MVA', 'De meting plus alle aanvragen uit de hele regio, voor de zekerheid'],
          answer: 'De meting, een verwacht deel van de toezegging en de groei',
          why: 'Toegezegde capaciteit komt grotendeels nog, en bestaande klanten groeien ook.',
        },
      ],
      parts: [
        {
          id: 'layers',
          title: 'De lagen van een stationsprognose',
          teach: [
            'Een stationsprognose bouwt een planner uit lagen. Eerst de gemeten piek, gecorrigeerd voor temperatuur en ontdaan van omschakelingen na storingen (zie de belastingduurkromme in Het elektriciteitsnet). Daarbovenop de toegezegde capaciteit van klanten die nog bouwen. Dan de autonome groei (autonomous growth): bestaande klanten die elk jaar iets meer gebruiken.\n\nTot slot de groei uit scenario’s: warmtepompen, laadpalen en zonnepanelen per wijk, uit warmteplannen van gemeenten en de regionale energiestrategieën (RES).',
          ],
          ask: ['r0'],
        },
        {
          id: 'scenarios',
          title: 'Landelijke scenario’s per station',
          teach: [
            'Die scenario’s komen landelijk van Netbeheer Nederland. De Scenario’s Editie 2025, de basis voor de investeringsplannen van 2026, bouwen voort op II3050 en hebben vier beelden: Koersvaste Middenweg, de verwachte koers op basis van trends en beleid, en drie verkenningen daaromheen: Eigen Vermogen, Gezamenlijke Balans en Horizon Aanvoer.\n\nPlanners verdelen die landelijke getallen over buurten en stations, bijvoorbeeld met het Energietransitiemodel (ETM). Elke netbeheerder kiest zelf welk scenario hij in zijn plan gebruikt.',
          ],
          ask: ['r4'],
        },
        {
          id: 'promises',
          title: 'Toegezegd is niet gebouwd',
          teach: [
            'Niet alles wat is toegezegd, komt ook. Planners rekenen daarom met een realisatiefactor (realisation factor): het deel van de toegezegde capaciteit dat naar verwachting echt gebruikt wordt, vaak ergens tussen de helft en driekwart (vuistregel; elke netbeheerder kiest zijn eigen waarde). GOTORK, uit Het elektriciteitsnet, haalt ongebruikte capaciteit terug.\n\nEén grote aanvraag, zoals een datacenter of een elektrolyser, telt niet als groeipercentage maar als aparte stap in het jaar dat hij aansluit.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'exceedance',
          title: 'Het jaar van overschrijding',
          teach: [
            'De uitkomst per asset en per scenario is het jaar van overschrijding (year of exceedance): het eerste jaar waarin de prognose boven de grens komt. Dat wordt een knelpunt in het investeringsplan.\n\nDe afstand tussen het lage en het hoge scenario laat zien hoe onzeker dat jaar is. Liggen ze ver uit elkaar, dan zijn no-regretstappen, uitgelegd in de les over investeringsplanning, extra waardevol.',
          ],
          ask: ['r1'],
        },
        {
          id: 'pitfalls',
          title: 'Valkuilen in de prognose',
          teach: [
            'Valkuilen: dubbeltelling, als laadpleinen al in de wachtrij staan én in de scenariogroei zitten; een zachte winter als basis; alleen naar afname kijken terwijl invoeding eerder knelt. In april 2026 schreef de ACM het begrijpelijk te vinden dat netbeheerders uitgaan van het scenario dat het meest van hun net vraagt, maar dat ze zo het risico lopen meer te investeren dan nodig.\n\nEen scherpe vraag: “Welk deel van deze groei is toegezegd, welk deel scenario, en tellen we iets dubbel?”',
          ],
          example: {
            kind: 'faded',
            text: 'Een onderstation heeft een vaste capaciteit van 40 MVA. De gemeten piek, gecorrigeerd voor temperatuur, is in 2026 31 MVA. Toegezegd aan klanten die nog bouwen: 8 MVA, met een realisatiefactor van 75%: dat telt voor 6 MVA mee, dus 37 MVA in 2026. Autonome groei: 0,5 MVA per jaar. Het hoge scenario voegt vanaf 2027 1,5 MVA per jaar toe voor warmtepompen, het lage scenario 0,5 MVA.\n\nIn het hoge scenario groeit het station met 2 MVA per jaar en staat het in 2028 op 41 MVA, boven de grens. In het lage scenario is dat 1 MVA per jaar en gebeurt het pas in 2030. Telt alles wat is toegezegd mee, dan is het al in 2027 zover.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'Het jaar van overschrijding hangt even sterk af van de aanname over de toezeggingen als van het scenario: 2028 of 2030, en 2027 als alles komt. Laat beide gevoeligheden zien en vraag accountmanagement welke toezeggingen echt gaan bouwen. Pas daarna is het jaar scherp genoeg om te beslissen wanneer de uitbreiding moet starten.',
          },
          ask: ['r2', 'c1'],
        },
      ],
      said: 'Wat engineers zeggen: “In het hoge scenario zit hij in 2028 vol, in het lage in 2030. Maar als al die toezeggingen echt komen, is het volgend jaar al.”',
      recall: [
        {
          q: 'Een planner bouwt de prognose voor een onderstation in lagen op. Welke lagen horen erin? Kies alle juiste.',
          kind: 'all',
          options: ['De aanschafprijs van het station', 'De gemeten piek, gecorrigeerd voor temperatuur', 'Een verwacht deel van de toegezegde capaciteit', 'Aanvragen uit de hele regio, voor de zekerheid', 'De autonome groei van bestaande klanten', 'De groei uit scenario’s voor warmtepompen, laadpalen en zonnepanelen'],
          answers: ['De gemeten piek, gecorrigeerd voor temperatuur', 'Een verwacht deel van de toegezegde capaciteit', 'De autonome groei van bestaande klanten', 'De groei uit scenario’s voor warmtepompen, laadpalen en zonnepanelen'],
          why: 'De lagen zijn de gemeten piek, de toegezegde capaciteit maal de realisatiefactor, de autonome groei en de scenariogroei. De prijs van het station en aanvragen uit de hele regio horen er niet in.',
        },
        {
          q: 'De prognose van een station haalt de grens in het hoge scenario in 2028 en in het lage scenario in 2030. Wat zegt die afstand de planner?',
          options: ['Dat het lage scenario genegeerd mag worden, omdat het hoge de veilige keuze is', 'Dat het jaar van overschrijding onzeker is, dus no-regretstappen zijn extra waardevol', 'Dat het station in 2029 vol komt, het midden van beide scenario’s', 'Dat de gemeten piek van het station niet klopt en opnieuw bepaald moet worden'],
          answer: 'Dat het jaar van overschrijding onzeker is, dus no-regretstappen zijn extra waardevol',
          why: 'Een grote afstand tussen laag en hoog scenario laat zien hoe onzeker het jaar is. Dan loont een stap die in elk scenario past.',
        },
        {
          q: 'Laadpleinen staan al in de wachtrij én zitten in de scenariogroei voor elektrisch vervoer. Wat is het risico?',
          options: ['Dubbeltelling, waardoor de prognose te hoog uitvalt', 'Een te lage prognose, omdat de wachtrij niet meetelt', 'Geen risico: wachtrij en scenario versterken elkaar', 'De laadpleinen verliezen hun plek in de wachtrij'],
          answer: 'Dubbeltelling, waardoor de prognose te hoog uitvalt',
          why: 'Dezelfde laders tellen twee keer mee, dus het knelpunt lijkt eerder te komen dan het doet.',
        },
        {
          q: 'Een datacenter van 60 MW vraagt aansluiting aan op een station. Hoe neemt de planner dat op in de prognose?',
          options: ['Als extra procent autonome groei per jaar', 'Niet: grote klanten zitten al in de scenario’s', 'Verdeeld over tien jaar, zodat de groei vloeiend blijft', 'Als aparte stap in het jaar dat het aansluit'],
          answer: 'Als aparte stap in het jaar dat het aansluit',
          why: 'Een grote aanvraag geeft een sprong, geen geleidelijke groei; als percentage komt het knelpunt op het verkeerde jaar.',
        },
        {
          q: 'Welke uitspraken over de scenario’s voor de prognose kloppen? Kies alle juiste.',
          kind: 'all',
          options: ['Netbeheerders moeten van de ACM hetzelfde scenario gebruiken', 'Koersvaste Middenweg is de verwachte koers op basis van trends en beleid', 'Planners verdelen de landelijke getallen over buurten en stations', 'Een netbeheerder kiest zelf welk scenario hij in zijn plan gebruikt'],
          answers: ['Koersvaste Middenweg is de verwachte koers op basis van trends en beleid', 'Planners verdelen de landelijke getallen over buurten en stations', 'Een netbeheerder kiest zelf welk scenario hij in zijn plan gebruikt'],
          why: 'De landelijke scenario’s van Netbeheer Nederland geven getallen die planners met bijvoorbeeld het Energietransitiemodel over buurten en stations verdelen. Elke netbeheerder kiest zelf welk scenario hij gebruikt.',
        },
      ],
      practice: [
        {
          q: 'Een station heeft 8 MVA aan toezeggingen waarvan niemand weet hoeveel er echt komt. Wat is de beste manier om daar in de prognose mee om te gaan?',
          kind: 'best',
          options: ['De toezeggingen volledig meetellen, zodat het knelpunt zeker niet te laat komt', 'De toezeggingen weglaten tot de klanten echt zijn aangesloten', 'Een realisatiefactor kiezen en laten zien wat een hogere of lagere factor met het jaar doet', 'Het gemiddelde nemen van wat de buurstations gebruiken'],
          answer: 'Een realisatiefactor kiezen en laten zien wat een hogere of lagere factor met het jaar doet',
          close: 'De toezeggingen volledig meetellen, zodat het knelpunt zeker niet te laat komt',
          why: 'Een factor met onderbouwing en een gevoeligheid laat zien hoe sterk het jaar van overschrijding van de aanname afhangt. Alles meetellen kan te voorzichtig zijn, niets meetellen te optimistisch.',
        },
        {
          q: 'Koppel elke valkuil aan wat er misgaat.',
          kind: 'match',
          pairs: [
            ['Laadpleinen in de wachtrij én in de scenariogroei', 'Dubbeltelling: de prognose valt te hoog uit'],
            ['Een zachte winter als basis', 'De piek wordt onderschat'],
            ['Alleen naar afname kijken', 'Invoeding kan eerder knellen'],
          ],
          why: 'Dubbeltelling verschuift het knelpunt naar te vroeg, een zachte winter en alleen kijken naar afname verbergen de echte piek.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder in een project om de prognoses voor het investeringsplan te verbeteren. Elke regio rekent met een andere realisatiefactor voor toezeggingen, van 50% tot 100%, en niemand weet meer waarom.',
        ask: 'Wat stel je voor om dat recht te trekken?',
        model: 'Ik zou eerst terugkijken: van de toezeggingen van drie tot vijf jaar geleden, welk deel wordt nu echt gebruikt, per type klant? Dat geeft een gemeten realisatiefactor in plaats van een gevoel. Daarna zou ik voorstellen één factor per klanttype af te spreken, met de onderbouwing erbij, en die elk jaar bij te werken. Grote aanvragen zou ik apart houden en per stuk beoordelen.',
        rubric: [
          'Wil de factor meten uit oude toezeggingen in plaats van aannemen',
          'Stelt een gedeelde, onderbouwde factor per klanttype voor',
          'Houdt grote losse aanvragen apart',
        ],
      },
      sayIt: 'Leg een wethouder in 60 seconden uit waarom het station op papier al vol zit terwijl de meter nog ruimte laat zien.',
      terms: [
        { term: 'Autonome groei', def: 'De jaarlijkse groei van het verbruik van bestaande klanten, los van nieuwe aanvragen en scenario’s.' },
        { term: 'Koersvaste Middenweg', def: 'Het scenario van Netbeheer Nederland (Editie 2025) dat de verwachte koers van de energietransitie volgt op basis van trends en beleid.' },
        { term: 'Realisatiefactor', def: 'Het deel van de toegezegde capaciteit dat naar verwachting echt gebruikt gaat worden.' },
        { term: 'Jaar van overschrijding', def: 'Het eerste jaar waarin de prognose van een asset in een scenario boven zijn grens komt.' },
      ],
    },
    {
      id: 'eng.gridplanning.timeseries',
      gist: 'Een tijdreeks rekent alle uren van het jaar door en toont hoe vaak en hoeveel een grens wordt overschreden, niet alleen de piek.',
      title: 'Tijdreeksen en hostingcapaciteit',
      pre: [
        {
          q: 'Een planner rekent een LS-kabel door voor één moment: de koudste avond, alle warmtepompen aan, een vaste factor voor laadpalen. Wat mis je daarmee?',
          options: ['Niks: de piek op dat ene moment is het enige wat telt', 'De kosten van het kabelwerk per meter gegraven sleuf', 'Hoe vaak en hoe lang de grens overschreden wordt', 'De spanning bij de klant aan het eind van de kabel'],
          answer: 'Hoe vaak en hoe lang de grens overschreden wordt',
          why: 'Een momentopname geeft één getal; of het om 3 of om 300 uur per jaar gaat, zie je niet.',
        },
      ],
      parts: [
        {
          id: 'series',
          title: 'Alle uren van het jaar',
          teach: [
            'De klassieke methode rekent twee momentopnamen door: de winteravond voor afname en de zonnige middag voor invoeding, met vaste gelijktijdigheid. Dat is veilig, maar vaak te voorzichtig.\n\nEen tijdreeksberekening (time-series load flow) rekent de loadflow voor alle 8.760 uren of 35.040 kwartieren van een jaar, met een profiel per type aansluiting. Per asset krijg je dan de overschrijdingsduur en de energie boven de grens, uitgelegd bij de belastingduurkromme in Het elektriciteitsnet.',
          ],
          ask: ['r2'],
        },
        {
          id: 'draws',
          title: 'Trekkingen en percentielen',
          teach: [
            'De profielen komen uit opgetelde meetdata van slimme meters, uit standaardprofielen per klantsoort en uit modellen: warmtepompen die meegaan met de buitentemperatuur, laadsessies van auto’s.\n\nEen probabilistische loadflow (probabilistic load flow) gaat verder: hij trekt honderden keren willekeurig wie een warmtepomp of auto heeft en wanneer die laadt, en rekent elke trekking door. Je krijgt een verdeling van de piek. Planners kiezen dan een percentiel, bijvoorbeeld het 95e: de piek die in 95% van de trekkingen niet wordt overschreden.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'hosting',
          title: 'Hostingcapaciteit',
          teach: [
            'Hostingcapaciteit (hosting capacity) is hoeveel extra invoeding of afname er op een punt bij kan voordat een grens wordt geraakt: belastbaarheid, spanningsband of beveiliging. Aan het eind van een lange streng is die meestal het laagst, omdat de spanning daar bij invoeding het eerst buiten de band loopt.\n\nDe openbare capaciteitskaart is een grove versie per station; hostingcapaciteit per streng of per kabel is fijner.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'value',
          title: 'Wat het oplevert en vraagt',
          teach: [
            'Wat het oplevert: vaak blijkt een grens maar een paar uur per jaar geraakt te worden, en dan is flexibiliteit goedkoper dan verzwaren (zie het onderwerp flexibiliteit). Wat het vraagt: een kloppende netopbouw in het GIS en goede meetdata (zie Netbedrijf en assetmanagement).\n\nEn een referentiejaar (reference year): het weerjaar waarmee je rekent. Een zacht jaar onderschat de warmtepompen; veel netbeheerders kiezen een koud jaar, bijvoorbeeld een winter die eens in de tien jaar voorkomt.',
          ],
          ask: ['r4'],
        },
        {
          id: 'risk',
          title: 'Hoeveel risico neem je?',
          teach: [
            'Experts discussiëren hoeveel risico het 95e percentiel neemt: in een op de twintig gevallen zit de echte piek erboven, en wie draagt dat? Voorstanders zeggen dat worst-case rekenen straten jaren te vroeg openlegt; tegenstanders wijzen op de eerste echt koude week.\n\nValkuil: een mooi model op slechte netdata. Een scherpe vraag: “Welk percentiel, welk referentiejaar, en wat gebeurt er in het slechtste uur?”',
          ],
          example: {
            kind: 'faded',
            text: 'Een LS-kabel met een belastbaarheid van 230 kVA voedt 60 woningen, waarvan veel binnenkort een warmtepomp en een laadpaal krijgen. De klassieke momentopname met vaste factoren geeft 260 kVA, 113% van de belastbaarheid. Het plan: de kabel verzwaren.\n\nEen probabilistische berekening met 1.000 trekkingen en een koud referentiejaar geeft: het 95e percentiel van de jaarpiek is 215 kVA, zo’n 93% van de belastbaarheid. De slechtste trekking komt op 245 kVA, met in dat jaar 6 uur boven de 230 kVA.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'Zelfs de slechtste trekking zit maar 6 uur per jaar boven de grens. Kabels kunnen korte overbelasting hebben, dus nu verzwaren is waarschijnlijk te vroeg.\n\nZet een meting op het netstation, spreek een grens af (bijvoorbeeld: verzwaren zodra de gemeten piek 90% haalt) en bespreek slim laden met de gemeente. Leg vast welk risico je neemt en wie het draagt. Combineer het verzwaren later met ander graafwerk in de straat.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Op de momentopname is hij rood, maar in de tijdreeks zit hij maar een paar uur per jaar boven de grens. Dat lossen we eerst met slim laden op.”',
      recall: [
        {
          q: 'Een probabilistische berekening doet 1.000 trekkingen en de planner kiest het 95e percentiel van de jaarpiek. Wat betekent die gekozen piek?',
          options: ['In 95% van de trekkingen komt de jaarpiek niet hoger uit dan deze waarde', 'Het gemiddelde van de hoogste 95% van de trekkingen', 'De piek van de slechtste trekking, met 5% eraf gehaald', 'In 95% van de trekkingen wordt de grens overschreden'],
          answer: 'In 95% van de trekkingen komt de jaarpiek niet hoger uit dan deze waarde',
          why: 'Het 95e percentiel is de waarde waar de jaarpiek in 95% van de trekkingen onder blijft; in één op de twintig gevallen zit de echte piek erboven.',
        },
        {
          q: 'Wat bepaalt hoeveel extra invoeding of afname er op een punt in het net nog bij kan? Kies alle juiste.',
          kind: 'all',
          options: ['De prijs die de klant voor de aansluiting betaalt', 'De belastbaarheid van kabels en trafo’s', 'De beveiliging in het net', 'De spanningsband bij de klant', 'De leeftijd van de kabel'],
          answers: ['De belastbaarheid van kabels en trafo’s', 'De beveiliging in het net', 'De spanningsband bij de klant'],
          why: 'De hostingcapaciteit is het ruimste wat er bij kan voordat een grens van belasting, spanning of beveiliging wordt geraakt.',
        },
        {
          q: 'Wat voegt een tijdreeksberekening toe aan een momentopname?',
          options: ['Hoeveel uur en energie er boven de grens zit', 'Een hogere piek, omdat er meer uren meetellen', 'De kortsluitstroom aan het eind van de kabel', 'De kosten per kilometer kabel voor elke variant'],
          answer: 'Hoeveel uur en energie er boven de grens zit',
          why: 'Je rekent alle uren van een jaar, dus je ziet niet alleen de piek maar ook hoe vaak en hoeveel.',
        },
        {
          q: 'Waarom is de hostingcapaciteit voor invoeding meestal het laagst aan het eind van een lange streng?',
          options: ['Daar liggen altijd de dunste en oudste kabels van het net', 'Daar ontbreekt de beveiliging tegen kortsluiting', 'Daar loopt de spanning het eerst buiten de band', 'Daar zijn de meeste klanten aangesloten'],
          answer: 'Daar loopt de spanning het eerst buiten de band',
          why: 'Invoeding verhoogt de spanning over de hele kabellengte; aan het eind is de stijging het grootst.',
        },
        {
          q: 'Koppel elk begrip aan wat het is.',
          kind: 'match',
          pairs: [
            ['Tijdreeksberekening', 'Een loadflow voor alle uren van het jaar met een profiel per type aansluiting'],
            ['Probabilistische loadflow', 'Veel willekeurige trekkingen, met een verdeling van de piek als uitkomst'],
            ['Hostingcapaciteit', 'Hoeveel extra invoeding of afname erbij kan voor een grens wordt geraakt'],
            ['Referentiejaar', 'Het weerjaar waarmee je rekent, vaak een koud jaar'],
          ],
          why: 'Een tijdreeks rekent alle uren door, een probabilistische berekening trekt willekeurige varianten, hostingcapaciteit is de ruimte tot de grens en het referentiejaar is het weer waarmee je rekent.',
        },
        {
          q: 'Een collega presenteert een tijdreeksberekening van een LS-straat als bewijs dat verzwaren niet hoeft. Welke vraag is de beste om als eerste te stellen?',
          kind: 'best',
          options: ['Hoeveel de verzwaring per meter kabel kost', 'Welk percentiel en referentiejaar zijn gebruikt, en wat er in het slechtste uur gebeurt', 'Hoeveel woningen in de straat al een warmtepomp hebben', 'Hoe goed de netdata en de meetdata van de straat zijn'],
          answer: 'Welk percentiel en referentiejaar zijn gebruikt, en wat er in het slechtste uur gebeurt',
          close: 'Hoe goed de netdata en de meetdata van de straat zijn',
          why: 'De uitkomst hangt af van percentiel en referentiejaar, en van wat er in het slechtste uur gebeurt. Datakwaliteit is ook een goede vraag, maar eerst moet duidelijk zijn welk risico er genomen wordt.',
        },
      ],
      practice: [
        {
          q: 'Zet de stappen van een probabilistische loadflow in volgorde.',
          kind: 'order',
          items: [
            'Per trekking willekeurig bepalen wie een warmtepomp of auto heeft en wanneer die laadt',
            'Elke trekking als loadflow doorrekenen',
            'Uit alle trekkingen de verdeling van de piek bepalen',
            'Een percentiel van die verdeling kiezen, bijvoorbeeld het 95e',
          ],
          why: 'Eerst de trekkingen, dan elke trekking doorrekenen, dan de verdeling van de piek, en pas daarna kies je het percentiel waarmee je ontwerpt.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder in een overleg over het verzwaringsprogramma voor LS-netten. Het team wil alle straten verzwaren die in de momentopname boven de 100% komen: zo’n 2.000 kabels. Een data-analist zegt dat tijdreeksen dat aantal misschien halveren.',
        ask: 'Wat vraag je voordat het programma wordt aangepast?',
        model: 'Ik zou vragen om een proef op een paar honderd kabels: hoeveel vallen er met tijdreeksen en een koud referentiejaar onder de grens, en met welk percentiel? Dan: hoe goed zijn de netdata van die kabels, want een model op foute data verschuift alleen het risico. En ik zou afspreken wat er gebeurt met de kabels die eraf vallen: meten en een grens afspreken waarop je alsnog verzwaart.',
        rubric: [
          'Wil eerst een proef op een deel van de kabels',
          'Vraagt naar datakwaliteit, percentiel en referentiejaar',
          'Regelt een vangnet voor kabels die niet verzwaard worden',
        ],
      },
      sayIt: 'Leg een manager in 60 seconden uit waarom een kabel die in de berekening rood is, toch nog jaren mee kan.',
      terms: [
        { term: 'Tijdreeksberekening', def: 'Een loadflow voor alle uren of kwartieren van een jaar, met een profiel per type aansluiting.' },
        { term: 'Probabilistische loadflow', def: 'Veel willekeurige trekkingen van wie wat heeft en wanneer het draait, met een verdeling van de piek als uitkomst.' },
        { term: 'Percentiel', def: 'De waarde waar een bepaald deel van de uitkomsten onder blijft; het 95e percentiel wordt in 95% van de gevallen niet overschreden.' },
        { term: 'Hostingcapaciteit', def: 'Hoeveel extra invoeding of afname er op een punt bij kan voordat een grens van belasting, spanning of beveiliging wordt geraakt.' },
        { term: 'Referentiejaar', def: 'Het weerjaar waarmee een tijdreeksberekening rekent, vaak een koud jaar zodat warmtepompen niet onderschat worden.' },
        { term: 'Belastingduurkromme', def: 'Alle kwartier- of uurwaarden van een jaar, gesorteerd van hoog naar laag; laat zien hoe lang de belasting boven een grens zit.' },
      ],
    },
    {
      id: 'eng.gridplanning.criteria',
      gist: 'Elk netontwerp moet door vier toetsen: thermisch, spanning, kortsluiting en reserve; de toets die het eerst faalt is maatgevend.',
      title: 'Ontwerpcriteria: vier toetsen voor elk netontwerp',
      pre: [
        {
          q: 'Een nieuwe LS-kabel van 300 m naar 40 woningen blijft ruim onder zijn belastbaarheid. Kan het ontwerp dan toch afgekeurd worden?',
          options: ['Nee: de stroom is het enige criterium', 'Nee, want een LS-kabel heeft geen reserve nodig', 'Alleen als de gemeente geen graafvergunning voor het tracé geeft', 'Ja, op de spanning of op de kortsluitstroom'],
          answer: 'Ja, op de spanning of op de kortsluitstroom',
          why: 'Een ontwerp moet aan meer toetsen voldoen dan alleen de belasting.',
        },
      ],
      parts: [
        {
          id: 'checks',
          title: 'De vier toetsen',
          teach: [
            'Elk netontwerp moet door vier toetsen. Thermisch: blijft de stroom onder de belastbaarheid van kabels en trafo’s? Spanning: blijft de klant binnen de spanningsband? Kortsluiting: kan de apparatuur de kortsluitstroom aan, en is die stroom aan het eind van de kabel groot genoeg om de beveiliging snel te laten afschakelen (zie Schakelinstallaties en beveiliging)? Reserve: wat gebeurt er als er iets uitvalt?\n\nDe toets die het eerst faalt, is maatgevend.',
          ],
          ask: ['r5'],
        },
        {
          id: 'structure',
          title: 'Netstructuur en reserve',
          teach: [
            'De netstructuur (network structure) bepaalt hoeveel reserve er kan zijn. Een stralennet (radial network) heeft één weg van station naar klant: valt die uit, dan wacht de klant op reparatie. Zo zijn de meeste Nederlandse LS-netten gebouwd.\n\nMS-netten zijn ringen die op één punt openstaan, zodat je na een storing van de andere kant kunt voeden. Hoogspanningsnetten zijn vermaasd (meshed): gesloten lussen, zodat de stroom zonder onderbreking een andere weg neemt.',
          ],
          ask: ['r2'],
        },
        {
          id: 'voltage',
          title: 'Het spanningsbudget',
          teach: [
            'De spanningsband van 207 tot 253 V moet over het hele net verdeeld worden: het spanningsbudget (voltage budget). Het onderstation regelt de MS-spanning, de trafo in het netstation staat op een vaste aftakking, en de rest van de daling of stijging moet in de MS- en LS-kabels passen.\n\nNetbeheerders leggen in hun ontwerprichtlijnen vast hoeveel procent elk deel mag gebruiken; voor de LS-kabel is enkele procent gangbaar. Daling over een geleider is stroom maal weerstand.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'shortcircuit',
          title: 'Kortsluitvastheid',
          teach: [
            'Kortsluitvastheid (short-circuit withstand) is of schakelaars, kabels en rails de enorme stroom bij een kortsluiting een korte tijd doorstaan. Meer opwek en zwaardere trafo’s verhogen die stroom, dus een nieuwe trafo kan een oude installatie te zwak maken.\n\nAan het eind van een lange, dunne LS-kabel is de kortsluitstroom juist klein, en dan smelt de zekering te traag. Ontwerpers gebruiken standaardkabels en -trafo’s (zie Transformatoren en kabels), zodat deze toetsen grotendeels vooraf gedaan zijn.',
          ],
          ask: ['r4'],
        },
        {
          id: 'pitfalls',
          title: 'Valkuilen bij de toetsen',
          teach: [
            'Valkuilen: alleen thermisch toetsen terwijl de spanning het eerst knelt; een zwaardere trafo plaatsen zonder de kortsluitvastheid van de installatie te checken. Experts discussiëren of je nu al voor 2050 moet ontwerpen, met dikkere kabels die nog jaren half leeg liggen, of stap voor stap.\n\nDe eisen aan spanningskwaliteit staan in de Systeemcode elektriciteit en EN 50160; de rest is beleid van de netbeheerder zelf. Een scherpe vraag: “Welke van de vier toetsen is hier maatgevend?”',
          ],
          example: {
            kind: 'worked',
            text: 'Een nieuwe LS-kabel (aluminium, 150 mm²) van 300 m gaat naar 40 woningen. Belastbaarheid zo’n 250 A. De ontwerprichtlijn geeft de LS-kabel een spanningsbudget van 5%, zo’n 11,5 V. De woningen krijgen warmtepompen, dus de planner rekent 3,5 kVA per woning na gelijktijdigheid: 140 kVA samen.\n\nThermisch hoort daar zo’n 202 A bij, 81% van 250 A: in orde. Spanning, voorzichtig gerekend met alle belasting aan het eind en evenwichtig over de fasen: de daling komt op zo’n 12,7 V, 5,5% van 230 V: net boven het budget. De spanning is hier maatgevend, niet de stroom. Oplossing: de woningen over twee kabels verdelen, of een dikkere kabel.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Thermisch kan hij het makkelijk, maar met die lengte haal je de spanning aan het eind niet.”',
      recall: [
        {
          q: 'Wat vergroot de spanningsdaling over een LS-kabel? Kies alle juiste.',
          kind: 'all',
          options: ['Een kleinere stroom door de kabel', 'Een grotere stroom door de kabel', 'Een hogere weerstand van de kabel', 'Een lagere weerstand van de kabel'],
          answers: ['Een grotere stroom door de kabel', 'Een hogere weerstand van de kabel'],
          why: 'De daling over een geleider is stroom maal weerstand: meer stroom of meer weerstand geeft een grotere daling.',
        },
        {
          q: 'Waarom krijgt de LS-kabel in een ontwerprichtlijn maar enkele procenten van de spanningsband als budget?',
          options: ['Omdat de band ook door het onderstation en de MS-kabels gedeeld moet worden', 'Omdat een LS-kabel nu eenmaal weinig stroom voert', 'Omdat de trafo in het netstation de rest van de daling opvangt', 'Omdat de klant de spanning aan het begin van de kabel meet'],
          answer: 'Omdat de band ook door het onderstation en de MS-kabels gedeeld moet worden',
          why: 'De band van 207 tot 253 V moet over het hele net verdeeld worden: onderstation, MS-kabels, trafo en LS-kabels delen het spanningsbudget.',
        },
        {
          q: 'Hoe wordt een Nederlands MS-net meestal bedreven?',
          options: ['Als vermaasd net met alle schakelaars dicht', 'Als stralennet zonder enige verbinding met buren', 'Als ring die op één punt openstaat', 'Met twee parallelle kabels naar elk station'],
          answer: 'Als ring die op één punt openstaat',
          why: 'Zo wordt elk deel van één kant gevoed, en kun je na een storing van de andere kant voeden.',
        },
        {
          q: 'Een lange LS-kabel blijft thermisch ruim onder zijn grens, maar klanten aan het eind klagen over flikkerend licht en uitvallende apparaten. Welke toets is hier waarschijnlijk maatgevend?',
          options: ['De spanning aan het verre einde van deze lange kabel', 'De kortsluitvastheid van het netstation in de straat', 'De belastbaarheid van de trafo', 'De reserve bij een storing'],
          answer: 'De spanning aan het verre einde van deze lange kabel',
          why: 'Op een lange kabel is de daling aan het eind het grootst; dat knelt vaak eerder dan de stroom.',
        },
        {
          q: 'Een installateur meldt dat aan het eind van een lange, dunne LS-kabel een zekering bij een kortsluiting traag afschakelt. Wat is de oorzaak?',
          options: ['De kortsluitstroom is daar juist te groot voor de zekering', 'De spanning aan het eind is te laag voor de zekering', 'De kortsluitstroom is daar klein, dus de zekering smelt traag', 'De kabel heeft aan het eind geen eigen aarding'],
          answer: 'De kortsluitstroom is daar klein, dus de zekering smelt traag',
          why: 'Aan het eind van een lange, dunne kabel is de kortsluitstroom klein. Dan duurt het lang voor een zekering smelt, en dat is een toets op kortsluiting.',
        },
        {
          q: 'Koppel elke toets aan de vraag die hij stelt.',
          kind: 'match',
          pairs: [
            ['Thermisch', 'Blijft de stroom onder de belastbaarheid van kabels en trafo’s?'],
            ['Spanning', 'Blijft de klant binnen de spanningsband?'],
            ['Kortsluiting', 'Kan de apparatuur de foutstroom aan en schakelt de beveiliging snel af?'],
            ['Reserve', 'Wat gebeurt er als er iets uitvalt?'],
          ],
          why: 'Elk ontwerp moet door alle vier de toetsen; de toets die het eerst faalt is maatgevend.',
        },
      ],
      practice: [
        {
          q: 'In het voorbeeld zit de kabel op 81% van zijn belastbaarheid, maar de spanning aan het eind komt net boven het budget. Wat is de beste oplossing?',
          kind: 'best',
          options: ['De woningen over twee kabels verdelen of een dikkere kabel leggen', 'De kabel laten liggen: hij blijft onder zijn belastbaarheid', 'Het spanningsbudget van de LS-kabel verhogen tot 10%', 'Een zwaardere trafo in het netstation plaatsen'],
          answer: 'De woningen over twee kabels verdelen of een dikkere kabel leggen',
          close: 'Een zwaardere trafo in het netstation plaatsen',
          why: 'De spanning is maatgevend. Minder woningen per kabel of een dikkere kabel verlaagt de daling; een zwaardere trafo helpt de spanning aan het eind van de kabel niet.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder in een project om ontwerpen sneller goed te keuren. Ontwerpers zeggen dat elk LS-ontwerp opnieuw met de hand op alle vier toetsen wordt gecontroleerd, ook als het een standaardsituatie is.',
        ask: 'Welke vraag stel je om de controle lichter te maken zonder risico?',
        model: 'Ik zou vragen voor welke situaties de standaardkabels en -trafo’s alle vier toetsen al vooraf halen: tot welke lengte en welk aantal woningen. Binnen die grenzen kan een ontwerp met een eenvoudige check door; daarbuiten volgt de volledige berekening. Ik zou ook vragen hoe vaak de handcontrole de laatste jaren echt iets vond, en welke toets dat was.',
        rubric: [
          'Zoekt de grenzen waarbinnen standaardontwerpen vooraf getoetst zijn',
          'Maakt onderscheid tussen een lichte check en een volledige berekening',
          'Vraagt om bewijs hoe vaak de handcontrole iets vindt',
        ],
      },
      sayIt: 'Leg een collega in 60 seconden uit waarom een kabel die de stroom makkelijk aankan, toch afgekeurd kan worden.',
      terms: [
        { term: 'Netstructuur', def: 'Hoe kabels en stations met elkaar verbonden zijn: als straal, open ring of vermaasd net.' },
        { term: 'Stralennet', def: 'Een net met één weg van station naar klant, zonder omschakelmogelijkheid; zo zijn de meeste LS-netten gebouwd.' },
        { term: 'Vermaasd', def: 'Een net met gesloten lussen, waarin de stroom bij uitval van een verbinding zonder onderbreking een andere weg neemt.' },
        { term: 'Spanningsbudget', def: 'Het deel van de spanningsband dat elk deel van het net, van onderstation tot woning, mag gebruiken.' },
        { term: 'Kortsluitvastheid', def: 'Of schakelaars, kabels en rails de stroom bij een kortsluiting een korte tijd doorstaan.' },
      ],
    },
    {
      id: 'eng.gridplanning.structures',
      gist: 'Een MS-ring heeft volledige reserve als de som van beide strengen onder de belastbaarheid van één streng blijft.',
      title: 'De MS-ring: reserve door omschakelen',
      pre: [
        {
          q: 'Twee MS-strengen vormen samen een ring en kunnen elk 300 A dragen. Streng A piekt op 190 A, streng B op 150 A. Kan B na een storing aan het begin van A alle klanten van A overnemen?',
          options: ['Ja, want elke streng zit onder de 300 A', 'Ja, mits het omschakelen binnen een uur gebeurt', 'Nee, want samen komen ze boven de 300 A', 'Nee, want ringen kunnen nooit omschakelen'],
          answer: 'Nee, want samen komen ze boven de 300 A',
          why: '190 + 150 = 340 A: meer dan één streng kan dragen.',
        },
      ],
      parts: [
        {
          id: 'ring',
          title: 'Hoe een MS-ring werkt',
          teach: [
            'Een MS-ring bestaat uit twee strengen die elkaar raken bij een normaal openpunt: een schakelaar die openstaat. Valt een stuk kabel uit, dan scheiden monteurs het af en sluiten ze het openpunt, zodat de andere streng het gezonde deel overneemt. Hoe dat in de praktijk gaat, laten Transformatoren en kabels en Netbedrijf en assetmanagement zien.\n\nVoor de planner telt één vraag: is er na het omschakelen genoeg ruimte?',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'reserve',
          title: 'De omschakelreserve',
          teach: [
            'Die ruimte is de omschakelreserve (switching reserve). Moet één streng in de piek alles van de andere kunnen overnemen, dan mag de som van beide niet boven de belastbaarheid van één streng komen; bij twee gelijke strengen betekent dat elk hooguit zo’n 50%.\n\nIn de praktijk laten planners vaak meer toe, rond 60 tot 70% (vuistregel, per netbeheerder anders), omdat bij een storing meestal maar een deel van de streng overgaat en kabels kort wat meer kunnen hebben.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'openpoint',
          title: 'Openpunt verleggen of koppelen',
          teach: [
            'De goedkoopste eerste stap als één helft groeit, is het normaal openpunt verleggen, zodat de belasting eerlijker over de twee strengen verdeeld is. Dat verandert de som niet: zit de som al te hoog, dan helpt alleen een extra verbinding of een nieuwe streng.\n\nEen stationskoppeling (inter-station link) verbindt strengen van twee verschillende onderstations. Dan kan een buurstation bijspringen als een heel onderstation uitvalt.',
          ],
          ask: ['r2'],
        },
        {
          id: 'restoration',
          title: 'Hersteltijd',
          teach: [
            'De hersteltijd (restoration time) is hoe lang klanten zonder stroom zitten tot er omgeschakeld is. Met de hand, monteurs die naar de stations rijden, is dat vaak één tot twee uur. Met afstandsbediende schakelaars, uit Schakelinstallaties en beveiliging, kan het in minuten.\n\nWaar je die schakelaars plaatst, is een planningskeuze: waar zitten de meeste klanten maal de meeste minuten? Dat stuurt de jaarlijkse uitvalduur, uitgelegd in Netbedrijf en assetmanagement.',
          ],
          ask: ['r3'],
        },
        {
          id: 'pitfall',
          title: 'De reserve verdwijnt ongemerkt',
          teach: [
            'Valkuil: nieuwe aansluitingen komen steeds op één helft, en de omschakelreserve verdwijnt ongemerkt. Niemand merkt het tot de eerste storing in de winter. Experts discussiëren of je beter in automatisering investeert of in extra kabel; automatisering verkort de onderbreking, maar maakt geen ruimte.\n\nEen scherpe vraag bij elke nieuwe aansluiting: “Kan de buurstreng deze streng in de winterpiek nog overnemen?”',
          ],
          example: {
            kind: 'worked',
            text: 'Strengen A en B vormen een ring en kunnen elk 300 A dragen. A piekt op 190 A, B op 150 A. Een storing vlak bij het onderstation zet heel streng A zonder voeding.\n\nAlles van A naar B komt op 340 A, 113% van 300 A: te veel. De helft van A naar B, zo’n 95 A, geeft B 245 A, 82%: dat kan. De andere helft wacht op de reparatie, of gaat via een derde verbinding. De reserve is dus maar gedeeltelijk.\n\nVoor volledige reserve moet de som onder 300 A blijven: er is 40 A te veel. Het openpunt verleggen helpt niet, want de som blijft gelijk. Opties: een koppeling met een streng van een buurstation, of een nieuwe streng die een deel van A overneemt.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Elke streng zit netjes onder de grens, maar samen kunnen ze elkaar niet meer opvangen. De reserve is opgegeten.”',
      recall: [
        {
          q: 'Wat mag de gezamenlijke piek van twee gelijke strengen in een ring hooguit zijn als er volledige reserve moet zijn?',
          options: ['Hooguit de helft van de belastbaarheid van één streng', 'Hooguit de som van de belastbaarheden van beide strengen', 'Hooguit de belastbaarheid van één streng', 'Hooguit twee derde van de som van beide strengen'],
          answer: 'Hooguit de belastbaarheid van één streng',
          why: 'Na een storing moet één streng alles dragen, dus de som van beide mag niet boven de belastbaarheid van één streng komen: elk hooguit zo’n 50%.',
        },
        {
          q: 'In een ring piekt streng A op 120 A en streng B op 160 A, samen 280 A. Beide strengen kunnen 250 A dragen. Wat is de beste conclusie bij een storing aan het begin van A?',
          kind: 'best',
          options: ['B kan alle klanten van A overnemen, want B zit zelf onder de 250 A', 'B kan niet alle klanten van A overnemen, want de som komt boven wat één streng draagt', 'B hoeft niets over te nemen, want A kan zelf nog dragen', 'B kan de helft van A overnemen, want 160 A is te hoog'],
          answer: 'B kan niet alle klanten van A overnemen, want de som komt boven wat één streng draagt',
          close: 'B kan alle klanten van A overnemen, want B zit zelf onder de 250 A',
          why: 'Samen 280 A is meer dan één streng van 250 A draagt, dus de reserve is niet volledig. Dat B zelf onder zijn grens zit zegt daar niets over.',
        },
        {
          q: 'Eén helft van een MS-ring groeit door nieuwe klanten, de andere niet. Wat is meestal de goedkoopste eerste stap?',
          options: ['Een nieuwe streng vanaf het onderstation leggen', 'Het normaal openpunt verleggen', 'Alle MS-stations op afstand bedienbaar maken', 'De trafo in het onderstation vervangen'],
          answer: 'Het normaal openpunt verleggen',
          why: 'Dat verdeelt de belasting eerlijker over beide strengen, zonder graafwerk.',
        },
        {
          q: 'Wat veranderen afstandsbediende schakelaars in een MS-ring?',
          options: ['De ruimte die de buurstreng heeft om over te nemen', 'De belastbaarheid van de kabels in de ring', 'De kans dat er ergens in de ring een kabelstoring optreedt', 'De hersteltijd: minuten in plaats van uren'],
          answer: 'De hersteltijd: minuten in plaats van uren',
          why: 'Ze verkorten de onderbreking, maar maken geen extra capaciteit.',
        },
        {
          q: 'Wat hoort bij een MS-ring? Kies alle juiste.',
          kind: 'all',
          options: ['Twee strengen raken elkaar bij een normaal openpunt', 'Het normaal openpunt staat in bedrijf dicht', 'Na een kabelstoring scheiden monteurs het defecte stuk af en sluiten ze het openpunt', 'Een kabelstoring legt de hele ring plat tot de reparatie klaar is'],
          answers: ['Twee strengen raken elkaar bij een normaal openpunt', 'Na een kabelstoring scheiden monteurs het defecte stuk af en sluiten ze het openpunt'],
          why: 'Een MS-ring wordt open bedreven: het normaal openpunt staat open en wordt na een storing gesloten, zodat de andere streng het gezonde deel overneemt.',
        },
        {
          q: 'Alle nieuwe aansluitingen in een gebied komen op dezelfde helft van een MS-ring. Wat gebeurt er ongemerkt met de omschakelreserve?',
          options: ['Ze groeit mee, omdat de andere helft nu minder belast is', 'Ze verdwijnt, en dat merkt niemand tot de eerste storing in de winter', 'Ze blijft gelijk, want de som van de ring verandert niet', 'Ze wordt hersteld door afstandsbediende schakelaars in de streng'],
          answer: 'Ze verdwijnt, en dat merkt niemand tot de eerste storing in de winter',
          why: 'Elke nieuwe aansluiting verhoogt de som, en de som bepaalt de reserve. Een streng kan onder zijn grens blijven terwijl de buurstreng hem niet meer kan opvangen.',
        },
      ],
      practice: [
        {
          q: 'Zet de stappen na een kabelstoring in een MS-ring in volgorde.',
          kind: 'order',
          items: [
            'Een stuk kabel valt uit',
            'Monteurs scheiden het defecte stuk af',
            'Het normaal openpunt wordt gesloten',
            'De andere streng voedt het gezonde deel',
          ],
          why: 'Eerst afscheiden, dan het openpunt sluiten, en dan neemt de andere streng het gezonde deel over.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder. Een accountmanager wil een laadplein van 1,5 MVA aansluiten op een streng die volgens de loadflow nog 20% ruimte heeft. De netplanner aarzelt en noemt de omschakelreserve.',
        ask: 'Hoe help je de twee elkaar te begrijpen?',
        model: 'Ik zou de planner vragen om het in één zin uit te leggen: als de buurstreng uitvalt, moet deze streng die klanten overnemen, en dan is die 20% nodig. Dan zou ik vragen of het laadplein non-firm kan, zodat het teruggeregeld wordt tijdens een omschakeling, en hoe vaak dat naar verwachting gebeurt. Daarmee heeft de accountmanager een aanbod in plaats van een nee.',
        rubric: [
          'Laat de omschakelreserve in gewone woorden uitleggen',
          'Zoekt een aanbod waarbij de klant tijdens omschakelen terugregelt',
          'Vraagt hoe vaak dat in de praktijk nodig is',
        ],
      },
      sayIt: 'Leg een accountmanager in 60 seconden uit waarom een streng met 20% ruimte toch vol kan zijn.',
      terms: [
        { term: 'Normaal openpunt', def: 'De schakelaar in een MS-ring die openstaat; je sluit hem om een deel van de andere kant te voeden.' },
        { term: 'Omschakelreserve', def: 'De ruimte die een streng moet hebben om na een storing de klanten van de buurstreng over te nemen.' },
        { term: 'Stationskoppeling', def: 'Een verbinding tussen strengen van twee onderstations, zodat het ene station het andere kan helpen.' },
        { term: 'Hersteltijd', def: 'Hoe lang klanten na een storing zonder stroom zitten tot ze via een andere weg weer gevoed worden.' },
      ],
    },
    {
      id: 'eng.gridplanning.redundancy',
      gist: 'N-1 betekent dat het net blijft leveren als één component uitvalt; de vaste capaciteit is wat het station levert zonder het grootste component.',
      film: 'eng.gridplanning.loadflow',
      figure: 'eng.gridplanning.n1',
      title: 'N-1 en redundantie',
      pre: [
        {
          q: 'Een HS/MS-onderstation heeft twee trafo’s van 40 MVA. Hoeveel belasting kan het onder strikte N-1 (het station moet blijven leveren als één willekeurig component uitvalt) vast leveren?',
          options: ['80 MVA, de som van de twee trafo’s', '60 MVA, met een kwart reserve', '20 MVA, de helft van één trafo', 'Zo’n 40 MVA, wat één trafo draagt'],
          answer: 'Zo’n 40 MVA, wat één trafo draagt',
          why: 'Valt één trafo uit, dan moet de andere alles dragen. De helft van het opgestelde vermogen is reserve.',
        },
      ],
      parts: [
        {
          id: 'n1',
          title: 'Wat N-1 wel en niet dekt',
          teach: [
            'N-1 betekent dat het net blijft leveren als één willekeurig component uitvalt: een trafo, een kabel, een lijn, een rail (de dikke geleider in een station waar alle inkomende en uitgaande circuits op aansluiten). N is alles in bedrijf; min één is de zwaarste enkele uitval.\n\nHet dekt niet twee storingen tegelijk, of een storing terwijl een ander deel in onderhoud is. Tijdens gepland werk draai je vaak zonder reserve, en daarom plan je onderhoud op momenten met weinig belasting.',
          ],
          film: true,
          ask: ['r1', 'c0'],
        },
        {
          id: 'firm',
          title: 'Vaste capaciteit kost ruimte',
          teach: [
            'Wat het kost. Een station met twee trafo’s van 40 MVA heeft een vaste capaciteit van zo’n 40 MVA, geen 80: wat het kan leveren als het grootste component eruit ligt. Het grootste deel van het jaar staat de helft stil als reserve.\n\nVoor een paar kabels geldt hetzelfde. “Het station is half leeg” en “het station is vol” kunnen dus allebei waar zijn. Trafo’s kun je bij koud weer een paar uur overbelasten, dus planners rekenen soms iets boven de 40.',
          ],
          ask: ['r0'],
        },
        {
          id: 'levels',
          title: 'Regels per spanningsniveau',
          teach: [
            'De regels verschillen per spanningsniveau. Sinds 1 januari 2026 eist de Energiewet zelf de enkelvoudige storingsreserve op het transmissienet: 110 kV en hoger, inclusief de trafo’s naar het regionale net. Eén storing mag hooguit een korte onderbreking geven; de oude Netcode noemde 10 minuten en 100 MW, met uitzonderingen tot 6 uur.\n\nMS-ringen hebben die eis niet: de reserve is omschakelen binnen enkele uren (zie de les over de MS-ring). In LS wachten klanten op de reparatie.',
          ],
          ask: ['r2', 'r4'],
        },
        {
          id: 'nonfirm',
          title: 'Non-firm: de vluchtstrook',
          teach: [
            'Wanneer netbeheerders het loslaten. Met congestie overal gingen netbeheerders de reserve uitgeven als non-firm capaciteit: een klant mag die in normaal bedrijf gebruiken, maar wordt teruggeregeld of afgeschakeld als een component uitvalt of in onderhoud is. TenneT noemde dat de vluchtstrook gebruiken, net als op de snelweg.\n\nJe ruilt leveringszekerheid in voor capaciteit nu. In het contract moet staan wie dat risico draagt, en het bedrijfsvoeringscentrum (control room) moet er binnen minuten op kunnen sturen.',
          ],
          ask: ['r3'],
        },
        {
          id: 'pitfalls',
          title: 'Strikt N-1 of niet',
          teach: [
            'Experts discussiëren of strikte N-1 overal nog betaalbaar is, of dat sommige klanten liever een zeldzame onderbreking accepteren dan jaren wachten; de les over risicogestuurd ontwerpen rekent dat door. Valkuil: non-firm contracten verkocht, maar niemand heeft getest of het bedrijfsvoeringscentrum ze echt kan terugregelen.\n\nTwee scherpe vragen: “Is deze grens thermisch, of is het de N-1-reserve?” en “Wat gebeurt er als die andere trafo in onderhoud is?”',
          ],
          example: {
            kind: 'faded',
            text: 'Een HS/MS-station heeft twee trafo’s van 40 MVA, dus een vaste capaciteit van zo’n 40 MVA. De piekbelasting is 46 MVA en groeit met zo’n 2 MVA per jaar. Valt in de piek een trafo uit, dan draagt de andere 46 MVA, 115%. In normaal bedrijf staat 34 MVA aan trafocapaciteit stil. Er is een nieuw station in de buurt gepland, maar dat duurt nog 6 jaar; over 3 jaar is de piek al 52 MVA.\n\nEr liggen twee nieuwe aanvragen: een koelhuis van 3 MVA en een batterij van 4 MVA.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'Het station zit al 6 MVA boven N-1, dus nieuwe vaste aanvragen kunnen niet. De 115% is een paar koude uren te overleven, maar alleen als je belasting kunt verplaatsen: vraag dus hoeveel MVA je via het MS-net naar buurstations kunt omschakelen.\n\nOmdat een groot deel in normaal bedrijf stilstaat, kun je beide aanvragen wel non-firm aanbieden: normaal volle capaciteit, teruggeregeld als een trafo eruit ligt. Let op de groei: de reserve wordt elk jaar dunner.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Op papier is hij half leeg, maar dat is onze N-1-reserve. Die kunnen we alleen non-firm uitgeven.”',
      recall: [
        {
          q: 'Een station heeft drie trafo’s van 25 MVA. Wat is onder N-1 de vaste capaciteit, in MVA?',
          number: 50,
          tolerance: 0.5,
          unit: 'MVA',
          hint: 'Haal de grootste trafo eraf en tel op wat overblijft.',
          why: 'Valt er één uit, dan moeten de andere twee de belasting dragen: 2 × 25 = 50 MVA.',
        },
        {
          q: 'Wat garandeert N-1 niet?',
          options: ['Levering na één kabelstoring in het net', 'Levering bij een tweede uitval terwijl de eerste nog loopt', 'Levering na een storing in één van de trafo’s in het station', 'Dat de rail in het station gevoed blijft'],
          answer: 'Levering bij een tweede uitval terwijl de eerste nog loopt',
          why: 'N-1 dekt één uitval; twee tegelijk, of een storing tijdens onderhoud, valt erbuiten.',
        },
        {
          q: 'Wat is in een MS-ring de reserve na een kabelstoring?',
          options: ['Omschakelen via het normaal openpunt in de ring', 'Een tweede kabel die zonder onderbreking overneemt', 'Een batterij die in elk MS-station staat', 'Die is er niet: klanten wachten op de reparatie'],
          answer: 'Omschakelen via het normaal openpunt in de ring',
          why: 'MS-ringen worden open bedreven; klanten vallen uit en worden daarna hersteld door het open punt te sluiten.',
        },
        {
          q: 'Een klant krijgt capaciteit “uit de vluchtstrook”. Wat betekent dat voor hem?',
          options: ['Hij betaalt het dubbele tarief voor transport', 'Hij kan nooit teruggeregeld worden, wat er ook gebeurt', 'Hij wordt teruggeregeld bij uitval of onderhoud', 'Hij wordt direct op het net van TenneT aangesloten'],
          answer: 'Hij wordt teruggeregeld bij uitval of onderhoud',
          why: 'Hij gebruikt de N-1-reserve, dus hij geeft die terug als de reserve nodig is.',
        },
        {
          q: 'Koppel elk netniveau aan zijn reserve na een storing.',
          kind: 'match',
          pairs: [
            ['110 kV en hoger', 'De Energiewet eist een enkelvoudige storingsreserve: hooguit een korte onderbreking'],
            ['MS-ring', 'Omschakelen binnen enkele uren'],
            ['LS-net', 'Klanten wachten op de reparatie'],
          ],
          why: 'De eis verschilt per spanningsniveau: vermaasd en wettelijk op het transmissienet, omschakelen in MS-ringen, wachten op de reparatie in LS.',
        },
        {
          q: 'Een commerciële afdeling heeft non-firm contracten verkocht voor de reserve van een station. Wat is de beste volgende stap van de planner?',
          kind: 'best',
          options: ['Meer non-firm verkopen, zodat de reserve volledig wordt gebruikt', 'De N-1-eis voor het station schrappen, nu de reserve verkocht is', 'In de contracten vastleggen wie het risico draagt', 'Testen of het bedrijfsvoeringscentrum de klanten echt binnen minuten kan terugregelen'],
          answer: 'Testen of het bedrijfsvoeringscentrum de klanten echt binnen minuten kan terugregelen',
          close: 'In de contracten vastleggen wie het risico draagt',
          why: 'Een non-firm contract werkt alleen als de control room het in minuten kan uitvoeren. Vastleggen wie het risico draagt hoort er ook bij, maar zonder test weet niemand of het werkt.',
        },
      ],
      practice: [
        {
          q: 'Een station moet onder N-1 blijven leveren. Welke gebeurtenissen dekt N-1 daarbij wel? Kies alle juiste.',
          kind: 'all',
          options: ['Twee storingen tegelijk', 'Uitval van één trafo', 'Een storing terwijl een ander deel in onderhoud is', 'Uitval van één kabel', 'Uitval van één rail in het station'],
          answers: ['Uitval van één trafo', 'Uitval van één kabel', 'Uitval van één rail in het station'],
          why: 'N-1 dekt de uitval van één component: een trafo, een kabel of een rail. Twee storingen tegelijk, of een storing tijdens onderhoud, valt erbuiten.',
        },
      ],
      situation: {
        scene: 'Je zit bij een congestiesessie van een regionale netbeheerder. Een vertegenwoordiger van een bedrijventerrein zegt: “Volgens jullie eigen cijfers zitten beide trafo’s op 45%. Jullie zitten op de helft van je capaciteit en zeggen toch nee.”',
        ask: 'Hoe help je de netbeheerder dit te beantwoorden zonder zich achter jargon te verschuilen?',
        model: 'Ik zou gewoon zeggen dat die tweede helft de reserve is die het licht aanhoudt als één trafo uitvalt. Dan zou ik de netplanner vragen of die reserve non-firm aangeboden kan worden: normaal bruikbaar, teruggeregeld bij een storing of onderhoud. En ik zou de bedrijven vragen wie daarmee kan leven, en hoeveel uur per jaar.',
        rubric: [
          'Legt de reserve uit in één gewone zin',
          'Brengt non-firm gebruik van de N-1-reserve in als optie',
          'Vraagt welke klanten terugregelen accepteren, en hoe vaak',
        ],
      },
      sayIt: 'Leg een ondernemer in 60 seconden uit waarom een half leeg onderstation toch vol kan zijn.',
      terms: [
        { term: 'N-1', def: 'Het net blijft leveren als één willekeurig component uitvalt.' },
        { term: 'Rail', def: 'De dikke geleider in een station waar alle inkomende en uitgaande circuits op aansluiten.' },
        { term: 'Vaste capaciteit', def: 'Wat een station kan leveren als het grootste component uit bedrijf is.' },
        { term: 'Non-firm', def: 'Capaciteit die de netbeheerder mag terugregelen, bijvoorbeeld als de reserve nodig is.' },
        { term: 'Vluchtstrook', def: 'Het beeld van TenneT voor de N-1-reserve: capaciteit die je mag gebruiken tot een storing of onderhoud hem terug nodig heeft.' },
      ],
    },
    {
      id: 'eng.gridplanning.riskdesign',
      gist: 'Risicogestuurd ontwerpen weegt kans maal niet-geleverde energie maal waarde per MWh tegen de jaarkosten van de maatregel.',
      title: 'Risicogestuurd ontwerpen: wanneer N-1 loslaten',
      pre: [
        {
          q: 'Een derde trafo voor een station kost €3 miljoen. Zonder die trafo is er een kleine kans dat klanten bij een storing in de winter dagenlang beperkt worden. Hoe beslis je risicogestuurd?',
          options: ['Altijd bouwen: N-1 is overal in het net verplicht', 'Nooit bouwen: de kans is te klein om mee te tellen', 'Bouwen zodra de trafo ouder is dan veertig jaar', 'Risico per jaar in euro’s tegen de jaarkosten'],
          answer: 'Risico per jaar in euro’s tegen de jaarkosten',
          why: 'Kans maal gevolg geeft een risico per jaar; vergelijk dat met wat de maatregel per jaar kost.',
        },
      ],
      parts: [
        {
          id: 'risk',
          title: 'Risico in euro’s per jaar',
          teach: [
            'Strikte N-1 is deterministisch: het ontwerp voldoet of niet. Risicogestuurd ontwerpen vraagt hoeveel een tekort kost. Risico in euro’s, uit Betrouwbaarheid en assetstrategie, is de kans op falen per jaar maal het gevolg in euro’s.\n\nBij een net is het gevolg vooral niet-geleverde energie (energy not served): de MWh die klanten niet krijgen, plus schade en herstelkosten. Zo kun je een zeldzame, grote onderbreking vergelijken met een maatregel die elk jaar geld kost.',
          ],
          ask: ['r0'],
        },
        {
          id: 'voll',
          title: 'Wat een niet-geleverde MWh waard is',
          teach: [
            'Wat is een niet-geleverde MWh waard? De ACM stelde in 2022, na onderzoek van Ecorys en SEO, de VOLL (value of lost load) vast op €68.887 per MWh: zo’n €69 per kWh, gemiddeld over huishoudens en bedrijven. Die waarde is bedoeld voor de leveringszekerheid van het hele systeem.\n\nNetbeheerders gebruiken voor netbesluiten vaak hun eigen waarderingskader, bijvoorbeeld een bedrag per klantminuut. Het verschil tussen die waarden kan de uitkomst omdraaien, dus noem altijd welke waarde je gebruikt.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'sum',
          title: 'Risico tegen jaarkosten',
          teach: [
            'De rekensom: kans dat het misgaat per jaar × niet-geleverde energie als het misgaat × waarde per MWh. Daartegenover staan de equivalente jaarkosten van de maatregel: bij 4% rente over 40 jaar zo’n 5,05% van de prijs per jaar, zoals Betrouwbaarheid en assetstrategie uitlegt.\n\nIs het weggenomen risico groter dan de jaarkosten, dan loont de maatregel. Is het kleiner, dan kun je beter met non-firm contracten, omschakelen of een mobiele trafo als noodmaatregel werken.',
          ],
          ask: ['r1', 'r4'],
        },
        {
          id: 'limits',
          title: 'Waar de wet het niet toestaat',
          teach: [
            'Grenzen. Waar de Energiewet N-1 eist, op 110 kV en hoger inclusief de HS/MS-trafo’s, kan een netbeheerder het niet op eigen rekensom loslaten: daar is een ontheffing (exemption) van de ACM voor nodig. Die gaf de ACM bijvoorbeeld aan TenneT voor Noord-Nederland (2020) en aan Liander.\n\nOp MS en LS is meer ruimte voor eigen afwegingen. En sommige gevolgen ruil je niet tegen geld: een ziekenhuis of een veiligheidsrisico weegt mee buiten de euro’s, zoals bij ALARP.',
          ],
          ask: ['r3'],
        },
        {
          id: 'debate',
          title: 'Wie tekent voor het risico?',
          teach: [
            'Experts discussiëren of risicogestuurd ontwerpen meer klanten sneller aansluit of het net stilletjes kwetsbaarder maakt. Voorstanders: strikte N-1 houdt overal de helft stil. Tegenstanders: de staart, een zeldzame lange storing, wordt onderschat.\n\nValkuil: schijnprecisie met kansen die niemand gemeten heeft. Een scherpe vraag: “Welk risico in euro’s nemen we hiermee bewust, met welke waarde per MWh, en wie tekent ervoor?”',
          ],
          example: {
            kind: 'faded',
            text: 'Een HS/MS-station heeft twee trafo’s van 40 MVA en een piek boven de vaste capaciteit, zoals in de les over N-1. Een derde trafo kost met velden en bouw €3 miljoen en gaat 40 jaar mee. De equivalente jaarkosten zijn bij 4% zo’n €151.500 per jaar.\n\nZonder derde trafo: de kans dat een trafo in de winter uitvalt is zo’n 1% per jaar. Herstel duurt vier weken; zelfs na omschakelen via het MS-net kan dan zo’n 250 MWh niet geleverd worden, dus verwacht je 2,5 MWh per jaar. Met de eigen waarde van de netbeheerder, €20 per kWh, is dat €50.000 risico per jaar. Met de VOLL van de ACM, €68.887 per MWh, zo’n €172.000 per jaar.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'Met de VOLL ligt het risico boven de jaarkosten: bouwen loont. Met €20 per kWh ligt het eronder: dan niet. De waarde per MWh beslist dus.\n\nLeg beide uitkomsten voor, vraag wat er aan het station hangt (een ziekenhuis verandert het beeld), en kijk naar tussenwegen: een mobiele trafo op afroep of non-firm contracten voor nieuwe klanten. Toets ook of de kans van 1% gemeten is of gegokt.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Met onze eigen waarde per kWh loont die derde trafo niet, met de VOLL wel. Dat is geen technische vraag meer, dat is een keuze.”',
      recall: [
        {
          q: 'Een planner wil het risico van een zeldzame, lange storing in euro’s per jaar uitdrukken. Welke combinatie levert dat op?',
          options: ['De niet-geleverde energie maal de duur van de storing in uren', 'De herstelkosten gedeeld door het aantal getroffen klanten', 'De kans per jaar maal de niet-geleverde energie maal de waarde per MWh', 'De jaarkosten van de maatregel maal zijn levensduur'],
          answer: 'De kans per jaar maal de niet-geleverde energie maal de waarde per MWh',
          why: 'Risico in euro’s is de kans op falen per jaar maal het gevolg, en het gevolg is vooral niet-geleverde energie maal wat een MWh waard is.',
        },
        {
          q: 'Een maatregel heeft jaarkosten van €100.000. Wanneer loont hij volgens de risicoredenering?',
          options: ['Als het risico dat hij per jaar wegneemt groter is dan die €100.000', 'Als de maatregel meer dan 40 jaar meegaat', 'Als de kans op de storing kleiner is dan 1% per jaar', 'Als de netbeheerder de VOLL van de ACM gebruikt'],
          answer: 'Als het risico dat hij per jaar wegneemt groter is dan die €100.000',
          why: 'Een maatregel loont als het weggenomen risico per jaar groter is dan zijn equivalente jaarkosten; anders is een goedkopere route, zoals non-firm contracten, verstandiger.',
        },
        {
          q: 'Op welke waarde stelde de ACM in 2022 de VOLL vast, de waarde van niet-geleverde stroom?',
          options: ['Zo’n €69 per MWh', 'Zo’n €690 per MWh', 'Zo’n €69.000 per MWh', 'Zo’n €6,9 miljoen per MWh'],
          answer: 'Zo’n €69.000 per MWh',
          why: '€68.887 per MWh, zo’n €69 per kWh, na onderzoek van Ecorys en SEO.',
        },
        {
          q: 'Waarom kan een regionale netbeheerder N-1 in een HS/MS-station niet loslaten op basis van alleen een eigen risicoberekening?',
          options: ['Omdat risico in euro’s volgens de wet niet voor netbesluiten mag', 'Omdat trafo’s nooit langer dan een dag uitvallen', 'Omdat TenneT alle HS/MS-stations zelf ontwerpt', 'De wet eist het daar; afwijken vraagt een ontheffing'],
          answer: 'De wet eist het daar; afwijken vraagt een ontheffing',
          why: 'De Energiewet legt daar de enkelvoudige storingsreserve vast; de ACM kan ontheffing geven.',
        },
        {
          q: 'Zet de stappen van een risicogestuurde afweging in volgorde.',
          kind: 'order',
          items: [
            'De kans op falen per jaar bepalen',
            'De niet-geleverde energie als het misgaat schatten',
            'Daar de waarde per MWh op zetten tot een risico per jaar',
            'Dat risico naast de jaarkosten van de maatregel leggen',
          ],
          why: 'Eerst de kans en het gevolg, dan de waarde per MWh, en pas dan de vergelijking met wat de maatregel per jaar kost.',
        },
        {
          q: 'Welke kanttekeningen horen bij een besluit om N-1 los te laten op basis van risico? Kies alle juiste.',
          kind: 'all',
          options: ['Een wettelijke eis kan worden afgekocht als de uitkomst in euro’s gunstig is', 'De waarde per MWh kan de uitkomst omdraaien', 'Een kans die niemand gemeten heeft, geeft schijnprecisie', 'Een zeldzame, lange storing telt in het risico niet mee', 'Een ziekenhuis aan het station weegt buiten de euro’s mee'],
          answers: ['De waarde per MWh kan de uitkomst omdraaien', 'Een kans die niemand gemeten heeft, geeft schijnprecisie', 'Een ziekenhuis aan het station weegt buiten de euro’s mee'],
          why: 'De uitkomst hangt af van de waarde per MWh en van kansen die vaak geschat zijn, en sommige gevolgen passen niet in euro’s. Een wettelijke eis koop je niet af: daarvoor is een ontheffing nodig.',
        },
      ],
      practice: [
        {
          q: 'De netbeheerder waardeert niet-geleverde energie op €20 per kWh; de VOLL van de ACM is €68.887 per MWh. Wat is de beste manier om dat in een besluit te presenteren?',
          kind: 'best',
          options: ['De hoogste waarde gebruiken, omdat die het veiligst is', 'Beide uitkomsten tonen en zeggen welke waarde je gebruikt', 'De eigen waarde gebruiken, omdat die goedkoper uitpakt', 'Het gemiddelde van beide waarden nemen'],
          answer: 'Beide uitkomsten tonen en zeggen welke waarde je gebruikt',
          close: 'De hoogste waarde gebruiken, omdat die het veiligst is',
          why: 'Het verschil tussen de waarden kan de uitkomst omdraaien, dus noem altijd welke waarde je gebruikt en laat beide uitkomsten zien.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder in een overleg over een station met een N-1-tekort. Assetmanagement wil een derde trafo; netplanning wil non-firm contracten en geld sparen. Ze rekenen met verschillende waarden voor een niet-geleverde kWh en komen er niet uit.',
        ask: 'Hoe help je het overleg verder?',
        model: 'Ik zou voorstellen eerst één afgesproken waarderingskader te kiezen, of beide uitkomsten naast elkaar te zetten zodat zichtbaar is dat de waarde beslist. Dan zou ik vragen wat er aan het station hangt dat niet in euro’s past, zoals een ziekenhuis. En ik zou het besluit expliciet bij iemand neerleggen die het risico mag accepteren, met de tussenoptie van een mobiele trafo erbij.',
        rubric: [
          'Maakt de waarde per kWh zichtbaar als de beslissende aanname',
          'Vraagt naar gevolgen die buiten de euro’s vallen',
          'Legt het besluit bij iemand die het risico mag accepteren',
        ],
      },
      sayIt: 'Leg een directielid in 60 seconden uit waarom een derde trafo met de ene waarde loont en met de andere niet.',
      terms: [
        { term: 'Risico in euro’s', def: 'Kans op falen per jaar maal het gevolg in euro’s: risico in euro’s per jaar.' },
        { term: 'Niet-geleverde energie', def: 'De energie die klanten door een onderbreking niet krijgen, in MWh.' },
        { term: 'VOLL', def: 'Value of lost load: de waarde van niet-geleverde stroom; de ACM stelde die in 2022 op €68.887 per MWh.' },
        { term: 'Equivalente jaarkosten', def: 'De levensduurkosten van een optie omgerekend naar één jaarbedrag, zodat opties met een andere levensduur vergelijkbaar zijn.' },
        { term: 'Ontheffing', def: 'Toestemming van de ACM om van een wettelijke regel, zoals N-1, af te wijken.' },
        { term: 'ALARP', def: 'As low as reasonably practicable: een risico verlagen tot de kosten grof onevenredig zijn aan de winst.' },
      ],
    },
    {
      id: 'eng.gridplanning.plan',
      gist: 'Netbeheerders maken elke twee jaar een plan voor minstens tien jaar vooruit; de ACM toetst het en meldt onderinvestering aan de minister.',
      title: 'Het investeringsplan',
      pre: [
        {
          q: 'Wie toetst onder de Energiewet de investeringsplannen van de Nederlandse netbeheerders?',
          options: ['Netbeheer Nederland, de branchevereniging', 'Het ministerie van Klimaat en Groene Groei', 'De ACM, als toezichthouder', 'De provincies, elk voor hun eigen gebied'],
          answer: 'De ACM, als toezichthouder',
          why: 'De ACM toetst de plannen elke twee jaar en meldt onderinvesteringen aan de minister.',
        },
      ],
      parts: [
        {
          id: 'plan',
          title: 'Wat er in het plan staat',
          teach: [
            'Elke netbeheerder, regionaal en TenneT, maakt elke twee jaar een investeringsplan. Het kijkt minstens tien jaar vooruit, de zichttermijn (planning horizon), en beschrijft de scenario’s, de knelpunten, de maatregelen, wat dat kost en wat niet op tijd lukt.\n\nDe recente rondes heten IP2024 en IP2026; de ontwerpplannen voor 2026 gingen op 5 januari 2026 naar de ACM. Gemeenten en provincies lezen het plan voor hun eigen ruimtelijke plannen.',
          ],
          ask: ['r0'],
        },
        {
          id: 'review',
          title: 'De toets door de ACM',
          teach: [
            'Onder de Energiewet, sinds 1 januari 2026, toetst de ACM de plannen elke twee jaar: zijn ze redelijk, transparant en navolgbaar? Is een plan onvoldoende, dan kan de ACM een bindende gedragslijn (binding course of conduct) opleggen: verplichte verbeteringen voor het volgende plan.\n\nBlijkt uit een plan dat een netbeheerder niet alle noodzakelijke investeringen op tijd kan doen, dan meldt de ACM die onderinvestering (under-investment) aan de minister (artikel 5.8 Energiewet).',
          ],
          ask: ['r1', 'r2', 'c0'],
        },
        {
          id: 'april',
          title: 'De ronde van april 2026',
          teach: [
            'In april 2026 gaf de ACM alle netbeheerders groen licht om hun IP2026 vast te stellen. Tegelijk meldde ze onderinvestering voor Coteq, Enexis, Liander, Stedin, TenneT en Westland Infra, en vond ze de plannen van Coteq, RENDO en Westland Infra onvoldoende navolgbaar: zij krijgen een bindende gedragslijn voor 2028.\n\nDe ACM zag ook dat netbeheerders slimmer gebruik van het bestaande net nog te weinig meenemen.',
          ],
          ask: ['r3'],
        },
        {
          id: 'money',
          title: 'Geld en de planningscyclus',
          teach: [
            'Het geld: netbeheerders investeerden ruim €8 miljard in 2024 en verwachten samen meer dan €200 miljard te moeten investeren in de komende decennia (zie Het elektriciteitsnet). Onder de kostengebaseerde regulering van 2027–2031 krijgen ze efficiënte kosten terug, en toetst de ACM de plannen inhoudelijker.\n\nHet plan is de openbare kant van een interne cyclus: prognose, knelpunten, oplossingen, prioriteren, werkpakket. De volgende lessen lopen die stappen door.',
          ],
          ask: ['r4'],
        },
        {
          id: 'pitfall',
          title: 'Een plan dat te veel belooft',
          teach: [
            'Valkuil: een plan dat meer belooft dan de organisatie kan bouwen. Experts discussiëren of netbeheerders op het zwaarste scenario moeten plannen; de ACM vroeg de minister in april 2026 om scherpere politieke keuzes, zodat niet tegelijk voor alle toekomsten gebouwd hoeft te worden.\n\nEen scherpe vraag: “Welke investeringen uit het vorige plan zijn niet op tijd gelukt, en waarom?”',
          ],
          example: {
            kind: 'worked',
            text: 'De afdeling investeringsplanning van een regio telt 120 knelpunten in de komende tien jaar. De teams lossen er gemiddeld 9 per jaar op, dus 90 in tien jaar: 30 knelpunten, een kwart, komen niet op tijd. Het investeringsplan moet dat eerlijk laten zien, want dan volgt een melding van onderinvestering. Een maatregel kost gemiddeld zo’n €4 miljoen, dus het programma zo’n €480 miljoen.\n\nDe discussie gaat dan over drie routes: meer per jaar oplossen (standaardiseren, meer werkvoorbereiders), minder knelpunten (flexibiliteit, slimmer benutten) of een eerlijke volgorde (prioriteren).',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “In het IP staan 120 knelpunten, maar we halen er negen per jaar. Dat staat er nu ook eerlijk in.”',
      recall: [
        {
          q: 'Wat staat er in het investeringsplan van een netbeheerder? Kies alle juiste.',
          kind: 'all',
          options: ['Het jaarverslag van de ACM', 'De scenario’s waartegen gepland is', 'De knelpunten in de komende jaren', 'De mening van de klanten over het plan', 'De maatregelen en wat die kosten', 'Wat niet op tijd lukt'],
          answers: ['De scenario’s waartegen gepland is', 'De knelpunten in de komende jaren', 'De maatregelen en wat die kosten', 'Wat niet op tijd lukt'],
          why: 'Het plan beschrijft de scenario’s, de knelpunten, de maatregelen, wat dat kost en wat niet op tijd lukt, minstens tien jaar vooruit. Het jaarverslag van de ACM en de mening van klanten horen er niet in.',
        },
        {
          q: 'Hoe vaak toetst de ACM onder de Energiewet de investeringsplannen?',
          options: ['Elk jaar, bij de tarieven', 'Elke twee jaar, per planronde', 'Elke vijf jaar, per reguleringsperiode', 'Alleen als een klant een klacht indient'],
          answer: 'Elke twee jaar, per planronde',
          why: 'De plannen komen elke twee jaar; de ACM toetst ze elke ronde.',
        },
        {
          q: 'Een investeringsplan laat zien dat de netbeheerder niet alle noodzakelijke investeringen op tijd kan doen. Wat doet de ACM?',
          options: ['Ze meldt de onderinvestering aan de minister', 'Ze verhoogt meteen de tarieven van de netbeheerder', 'Ze neemt het netgebied voorgoed over van de netbeheerder', 'Niets: dat valt buiten de toetsing'],
          answer: 'Ze meldt de onderinvestering aan de minister',
          why: 'Artikel 5.8 van de Energiewet; in april 2026 deed de ACM zo’n melding voor zes netbeheerders.',
        },
        {
          q: 'Wat vond de ACM in april 2026 dat netbeheerders nog te weinig meenemen in hun plannen?',
          options: ['De vervanging van oude kabels en trafo’s', 'Slimmer gebruik van het bestaande net', 'De groei van het aantal zonnepanelen', 'De kosten van vergunningen en grond'],
          answer: 'Slimmer gebruik van het bestaande net',
          why: 'Zoals alternatieve transportrechten, tijdsafhankelijke tarieven, batterijen en energiehubs.',
        },
        {
          q: 'Zet de stappen van de interne planningscyclus achter het investeringsplan in volgorde.',
          kind: 'order',
          items: [
            'Prognose',
            'Knelpunten',
            'Oplossingen',
            'Prioriteren',
            'Werkpakket',
          ],
          why: 'Het plan is de openbare kant van een interne cyclus: eerst de prognose, dan de knelpunten en oplossingen, dan prioriteren en tot slot het werkpakket.',
        },
        {
          q: 'Een investeringsplan belooft meer dan de organisatie kan bouwen. Welke vraag helpt dat te voorkomen?',
          options: ['Hoeveel investeringen het plan bevat in totaal', 'Welke investeringen uit het vorige plan niet op tijd gelukt zijn, en waarom', 'Of het plan ook in het openbaar staat voor gemeenten', 'Hoeveel gemeenten het plan hebben gelezen'],
          answer: 'Welke investeringen uit het vorige plan niet op tijd gelukt zijn, en waarom',
          why: 'Een plan zonder terugblik herhaalt de fout. De vraag naar wat niet gelukt is, laat zien wat de organisatie echt kan bouwen.',
        },
      ],
      practice: [
        {
          q: 'Koppel elk begrip aan wat het betekent.',
          kind: 'match',
          pairs: [
            ['Zichttermijn', 'Hoe ver het plan vooruitkijkt: minstens tien jaar'],
            ['Bindende gedragslijn', 'Verplichte verbeteringen die de ACM oplegt voor het volgende plan'],
            ['Onderinvestering', 'De netbeheerder kan niet alle noodzakelijke investeringen op tijd doen'],
          ],
          why: 'De ACM toetst of het plan redelijk, transparant en navolgbaar is. Is het onvoldoende, dan volgt een bindende gedragslijn; kan de netbeheerder niet alles op tijd doen, dan meldt de ACM onderinvestering aan de minister.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder. De ACM heeft gevraagd om het volgende investeringsplan navolgbaarder te maken: waarom staat elk project erin, en waarom in dat jaar? Het team heeft de onderbouwing verspreid over spreadsheets van verschillende planners.',
        ask: 'Waar begin je?',
        model: 'Ik zou eerst één project kiezen en met een planner de keten terugleggen: welke prognose, welk scenario, welke loadflow, welke oplossing en waarom dit jaar. Uit dat ene voorbeeld maak ik een vast formaat, dat voor elk knelpunt dezelfde vragen beantwoordt. Daarna zou ik kijken welke stappen nu handwerk zijn, zodat het formaat niet alleen voor de ACM wordt ingevuld maar ook het werk zelf helpt.',
        rubric: [
          'Legt één project van prognose tot jaartal terug',
          'Maakt daar een vast formaat van voor alle knelpunten',
          'Zorgt dat het formaat ook het eigen werk helpt, niet alleen de toetsing',
        ],
      },
      sayIt: 'Leg een raadslid in 60 seconden uit wat er in een investeringsplan staat en waarom de ACM het toetst.',
      terms: [
        { term: 'Investeringsplan', def: 'Het openbare plan waarin een netbeheerder elke twee jaar zijn knelpunten en geplande uitbreidingen beschrijft; de ACM toetst het.' },
        { term: 'Zichttermijn', def: 'Hoe ver een plan vooruitkijkt; voor een investeringsplan minstens tien jaar.' },
        { term: 'Bindende gedragslijn', def: 'Verplichte verbeteringen die de ACM een netbeheerder oplegt als zijn plan onvoldoende is.' },
        { term: 'Energiewet', def: 'De wet die sinds 1 januari 2026 het kader geeft voor netten en energiemarkten; verving de Elektriciteitswet 1998 en de Gaswet.' },
        { term: 'Onderinvestering', def: 'Een netbeheerder kan niet alle noodzakelijke investeringen op tijd doen; de ACM meldt dat aan de minister.' },
      ],
    },
    {
      id: 'eng.gridplanning.investment',
      gist: 'Netbeheerders plannen tegen scenario\'s en bouwen vóór de vraag zeker is, omdat de doorlooptijd lang is; no-regretstappen betalen zich in elk scenario terug.',
      title: 'Investeringsplanning',
      pre: [
        {
          q: 'Hoe lang duurt een nieuw HS/MS-onderstation in Nederland ongeveer, van eerste plan tot onder spanning (voor het eerst ingeschakeld)?',
          options: ['Zo’n 6 maanden', 'Zo’n 1 jaar', 'Vaak 5 tot 10 jaar', 'Zo’n 2 jaar, met vergunning'],
          answer: 'Vaak 5 tot 10 jaar',
          why: 'Een locatie vinden en vergunningen krijgen kost het meeste; bouwen is het kortere deel.',
        },
      ],
      parts: [
        {
          id: 'scenarios',
          title: 'Plannen tegen een scenario',
          teach: [
            'Netbeheerders plannen tegen een scenario, nooit tegen één prognose (forecast): een samenhangend beeld van toekomstige vraag en opwek.\n\nLandelijk zijn er gedeelde scenario’s voor 2030 tot 2050: II3050, de gezamenlijke verkenning van de netbeheerders, uitgewerkt in de scenario’s van Netbeheer Nederland (zie de les over prognoses). Regionaal tellen de regionale energiestrategieën (RES), de warmteplannen van gemeenten en de echte wachtrij (queue).',
          ],
          ask: ['r4'],
        },
        {
          id: 'bottlenecks',
          title: 'De knelpuntenlijst',
          teach: [
            'De knelpuntenlijst. Draai loadflows per scenario per jaar en je ziet waar en wanneer elke asset over zijn grens gaat. Elk knelpunt krijgt een oplossing (een extra kabel, een derde trafo, een nieuw station), een prijs en een datum.\n\nZo wordt dit het investeringsplan dat de ACM toetst en dat gemeenten kunnen lezen. Vraag: “Welke knelpunten zijn verschoven sinds het vorige plan, en waarom?”',
          ],
          ask: ['r5'],
        },
        {
          id: 'queue',
          title: 'Voorrang in de wachtrij',
          teach: [
            'Prioriteren. Er is meer nodig dan er mensen en geld zijn, dus knelpunten worden gerangschikt op risico (overbelasting, veiligheid), wachtende klanten en hoe klaar de oplossing is (meer in de volgende les).\n\nVoor de wachtrij van aansluitingen mag een netbeheerder van de ACM projecten met maatschappelijke waarde voorrang geven: eerst projecten die congestie verlichten, dan veiligheid (zoals ziekenhuizen, hulpdiensten en defensie), dan basisbehoeften (zoals wonen en onderwijs). Het herziene kader houdt die volgorde, en sinds 1 juli 2026 is er één wachtrij voor klein- en grootverbruik.',
          ],
          ask: ['r3'],
        },
        {
          id: 'leadtime',
          title: 'Doorlooptijden en vooruit bouwen',
          teach: [
            'Doorlooptijden (vuistregel): LS-verzwaring en nieuwe MS/LS-stations, maanden tot een jaar; MS-kabels en -stations, één tot drie jaar; een nieuw HS/MS-onderstation, 5 tot 10 jaar, vooral locatie en vergunningen.\n\nJe moet dus bouwen voordat de vraag zeker is: anticiperend investeren. De ACM accepteert dat als het volgt uit aannemelijke scenario’s. Experts discussiëren over de balans: te vroeg bouwen en assets staan stil; wachten op zekerheid en je bent altijd te laat.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'noregret',
          title: 'No-regretstappen',
          teach: [
            'Een no-regretmaatregel is een stap die zich in elk scenario terugbetaalt. Vroeg een locatie kopen of vergunningen starten is dat vaak; het hele station bouwen vaak niet.\n\nVragen die in een planningsoverleg goed vallen: “Op welk scenario is dit gebaseerd?”, “Wat gebeurt er met de datum als de vraag sneller komt?” en “Welke stappen zijn no-regret?” Valkuil: een plan op één scenario waarvan iedereen vergeten is dat het er maar één was.',
          ],
          example: {
            kind: 'worked',
            text: 'Een regio heeft één team stationsengineers vrij om dit jaar één nieuw HS/MS-onderstation te starten. Station A gaat in 2029 in elk scenario over zijn grens, en er wacht 15 MW aan aanvragen achter. Station B gaat alleen in het hoge scenario over zijn grens, rond 2030, maar de netbeheerder heeft daar al een locatie. Los daarvan zit streng C vandaag boven zijn grens; de oplossing is 2 km kabel, 18 maanden, door het kabelteam.\n\nC gebruikt een ander team, dus nu starten. A: de vraag is zeker, en met 5 tot 10 jaar doorlooptijd is hij al te laat, dus het stationsteam start A, met non-firm contracten voor de 15 MW in de tussentijd. B krijgt een no-regretstap: vergunningen starten op de eigen locatie, en besluiten over bouwen als de scenario’s duidelijker zijn.',
          },
          ask: ['r2', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “In het hoge scenario zit dat station in 2030 vol. Als we wachten tot het zeker is, staat het er pas in 2036.”',
      recall: [
        {
          q: 'Een nieuw onderstation moet in 2033 klaar zijn. Hoe bepaal je het jaar waarin het werk uiterlijk moet starten?',
          options: ['Je wacht tot de vraag zeker is en start dan', 'Je telt vanaf het huidige jaar vooruit met de gemiddelde groei', 'Je start in het jaar waarin de ACM het plan toetst', 'Je telt vanaf 2033 terug met de doorlooptijd van het project'],
          answer: 'Je telt vanaf 2033 terug met de doorlooptijd van het project',
          why: 'Een startdatum volgt uit de datum waarop iets klaar moet zijn, min de doorlooptijd. Bij 5 tot 10 jaar voor een onderstation ligt de start ruim voor de datum waarop de vraag zeker is.',
        },
        {
          q: 'Waarom investeren netbeheerders voordat de vraag zeker is?',
          options: ['De doorlooptijd is langer dan de tijd tot de vraag komt', 'De ACM schrijft elk jaar een vast investeringsbudget voor dat op moet', 'Bouwen in de winter is goedkoper', 'Om het jaarbudget op te maken'],
          answer: 'De doorlooptijd is langer dan de tijd tot de vraag komt',
          why: 'Start je pas als de vraag zeker is, dan komt het net jaren te laat.',
        },
        {
          q: 'Wat is een no-regretmaatregel in netplanning?',
          options: ['Een maatregel waar geen bewoner bezwaar tegen maakt', 'De goedkoopste optie op de korte lijst', 'Een stap die in elk scenario nuttig is', 'Een maatregel waarvoor geen vergunning of inspraak nodig is'],
          answer: 'Een stap die in elk scenario nuttig is',
          why: 'Zoals vroeg een locatie kopen: dat betaalt zich terug welk scenario er ook uitkomt.',
        },
        {
          q: 'Welk soort project gaat onder de prioriteringsregels van de ACM als eerste in de wachtrij voor aansluitingen?',
          options: ['De oudste aanvraag in de rij, wie eerst komt eerst maalt', 'De grootste aanvraag in MW, omdat die het zwaarst weegt', 'Projecten waarvan de eigenaar het meest betaalt', 'Projecten die congestie verlichten'],
          answer: 'Projecten die congestie verlichten',
          why: 'Die maken ruimte voor anderen, dus ze gaan voor veiligheid en basisbehoeften; zonder voorrang gaat de oudste aanvraag eerst.',
        },
        {
          q: 'Waarmee houdt een regio in zijn scenario rekening? Kies alle juiste.',
          kind: 'all',
          options: ['Het aantal stations dat aannemers per jaar kunnen bouwen', 'De regionale energiestrategieën (RES)', 'De warmteplannen van gemeenten', 'Het aantal nieuwe monteurs per jaar', 'De echte wachtrij van aanvragen'],
          answers: ['De regionale energiestrategieën (RES)', 'De warmteplannen van gemeenten', 'De echte wachtrij van aanvragen'],
          why: 'Landelijk gelden de gedeelde scenario’s; regionaal tellen de RES, de warmteplannen van gemeenten en de echte wachtrij mee.',
        },
        {
          q: 'Zet de stappen van scenario naar investeringsplan in volgorde.',
          kind: 'order',
          items: [
            'Per scenario per jaar loadflows draaien',
            'Zien waar en wanneer elke asset over zijn grens gaat',
            'Elk knelpunt een oplossing, een prijs en een datum geven',
            'Alles samenbrengen in het investeringsplan dat de ACM toetst',
          ],
          why: 'Eerst de loadflows per scenario, dan de knelpunten, dan oplossing met prijs en datum, en tot slot het plan.',
        },
      ],
      practice: [
        {
          q: 'In het voorbeeld gaat station B alleen in het hoge scenario over zijn grens, maar de netbeheerder heeft er al een locatie. Wat is de beste stap voor B?',
          kind: 'best',
          options: ['Het hele station nu bouwen, omdat het hoge scenario kan komen', 'Vergunningen starten op de eigen locatie en later beslissen over bouwen', 'B uit het plan halen, omdat hij niet in het lage scenario nodig is', 'Wachten tot de vraag zeker is en dan de locatie zoeken'],
          answer: 'Vergunningen starten op de eigen locatie en later beslissen over bouwen',
          close: 'Het hele station nu bouwen, omdat het hoge scenario kan komen',
          why: 'Vroeg vergunningen starten op een eigen locatie is een no-regretstap: hij helpt in elk scenario. Het hele station bouwen doet dat niet.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder en helpt het team investeringsplanning. Het team is elk kwartaal weken bezig om alle scenario’s voor alle stations opnieuw door te rekenen, en de uiteindelijke rangorde verandert nauwelijks.',
        ask: 'Wat vraag je voordat je een lichter proces voorstelt?',
        model: 'Ik zou vragen welke stations de afgelopen vier kwartalen echt verschoven in de rangorde, en waarom. Zijn het steeds dezelfde tien rond de grens, dan zou ik voorstellen om één keer per jaar alles door te rekenen en per kwartaal alleen de stations bij te werken die tegen hun grens zitten of grote nieuwe aanvragen hebben. En ik zou bij de gebruikers van de rangorde checken of een lichtere cyclus ze nog geeft wat ze nodig hebben.',
        rubric: [
          'Vraagt om bewijs hoe vaak de rangorde echt verandert',
          'Stelt voor de moeite te richten op stations die tegen hun grens zitten',
          'Checkt wat de gebruikers van de rangorde nodig hebben',
        ],
      },
      sayIt: 'Leg een ambtenaar van de gemeente in 60 seconden uit waarom de netbeheerder bouwt voordat de vraag zeker is.',
      terms: [
        { term: 'Scenario', def: 'Een samenhangend beeld van toekomstige vraag en opwek waartegen planners rekenen.' },
        { term: 'II3050', def: 'De Integrale Infrastructuurverkenning 2030–2050: scenario’s van de netbeheerders voor het energiesysteem.' },
        { term: 'Knelpunt', def: 'Een plek en een jaar waarin een asset in een scenario over zijn grens gaat.' },
        { term: 'Anticiperend investeren', def: 'Netcapaciteit bouwen voordat de vraag zeker is, omdat de doorlooptijden lang zijn.' },
        { term: 'No-regretmaatregel', def: 'Een stap die zich in elk scenario terugbetaalt.' },
      ],
    },
    {
      id: 'eng.gridplanning.prioritise',
      gist: 'Rangschik knelpunten op een handvol criteria en reken per maatregel met NCW; kijk ook wat een project oplevert per eenheid schaarste, zoals MW per teamjaar.',
      title: 'Prioriteren: risico, NCW en schaarse mensen',
      pre: [
        {
          q: 'Een regio kan dit jaar maar een deel van zijn knelpunten aanpakken. Wat is meestal de krapste hulpbron om op te rangschikken?',
          options: ['Mensen, zoals stationsengineers en kabelploegen', 'Geld: het budget is altijd al op voor het jaar om is', 'Grond: er is nergens meer ruimte voor nieuwe stations', 'Koper, door de hoge prijs op de wereldmarkt van nu'],
          answer: 'Mensen, zoals stationsengineers en kabelploegen',
          why: 'Budgetten zijn hard gegroeid; het aantal mensen dat kan ontwerpen en bouwen niet.',
        },
      ],
      parts: [
        {
          id: 'criteria',
          title: 'Een handvol criteria',
          teach: [
            'Netbeheerders rangschikken knelpunten op een handvol criteria (per netbeheerder anders gewogen): wettelijke plicht en veiligheid, het risico in euro’s van het bestaande net (zie Betrouwbaarheid en assetstrategie), wachtende klanten in MW, en hoe klaar de oplossing is: grond, vergunning, ontwerp.\n\nLet op: het prioriteringskader van de ACM bepaalt de volgorde van klanten in de wachtrij, niet welk project eerst gebouwd wordt. In de praktijk kijken planners wel naar welke projecten maatschappelijke aanvragen ontsluiten.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'npv',
          title: 'De businesscase en de NCW',
          teach: [
            'Per maatregel hoort een businesscase. De NCW (netto contante waarde) telt alle toekomstige kasstromen, teruggerekend naar vandaag, min de investering; terugrekenen gaat met de discontovoet (discount rate). Kostprijs en investeringen legt dat stap voor stap uit; netbeheerders nemen vaak het rendement dat de ACM ze op hun vermogen toestaat.\n\nBaten zijn weggenomen risico, vermeden verliezen en aangesloten klanten. Voor grote projecten maakt men soms een MKBA, een maatschappelijke kosten-batenanalyse (social cost-benefit analysis), die ook baten voor de samenleving telt.',
          ],
          ask: ['r0'],
        },
        {
          id: 'bundling',
          title: 'Bundelen',
          teach: [
            'Bundelen (bundling) bespaart vaak meer dan slim rangschikken: verzwaring combineren met vervanging van oude kabels (zie de vervangingsgolf in Transformatoren en kabels) en met straatwerk van de gemeente. Eén keer graven, één keer schakelen.\n\nDat kan betekenen dat een project iets eerder of later gaat dan de ranglijst zegt, omdat het bundelen de doorslag geeft.',
          ],
          ask: ['r4'],
        },
        {
          id: 'scarcity',
          title: 'Schaarste als noemer',
          teach: [
            'Veel netbeheerders gebruiken een multicriteria-analyse (multi-criteria analysis): elk project krijgt scores op de criteria, met gewichten, en de som geeft de rang. Handig om te bespreken, maar de gewichten zijn keuzes.\n\nOmdat mensen schaarser zijn dan geld, helpt een tweede getal: wat levert een project op per eenheid schaarste, bijvoorbeeld MW ontsloten per teamjaar van de stationsengineers? Dat haalt projecten naar voren die weinig schaars werk vragen.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'pitfalls',
          title: 'Valkuilen bij prioriteren',
          teach: [
            'Valkuilen: alles is “urgent”; gewichten die niemand kan uitleggen; een ranglijst die elk kwartaal omgegooid wordt. Experts discussiëren of maatschappelijke waarde in euro’s past, en hoe open je moet zijn tegen klanten die moeten wachten.\n\nEen scherpe vraag: “Op welke schaarste rangschikken we: geld, mensen of materiaal? En wat zegt de ranglijst als we die schaarste als noemer nemen?”',
          ],
          example: {
            kind: 'faded',
            text: 'Een regio heeft dit jaar 3 teamjaren stationsengineering. Drie kandidaten:\nP: €6 miljoen, ontsluit 20 MW uit de wachtrij, vraagt 3 teamjaren (zo’n 6,7 MW per teamjaar).\nQ: €2 miljoen, ontsluit 6 MW, vraagt 1 teamjaar (6 MW per teamjaar).\nR: €4 miljoen, verlaagt het risico van een oud station met €250.000 per jaar, 40 jaar lang; vraagt 1,5 teamjaar. Bij een discontovoet van 4% is de NCW van R zo’n €0,95 miljoen positief: R loont op zichzelf.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'Met 3 teamjaren kun je P alleen doen (20 MW), of Q plus R (6 MW plus het risico). Op wachtende klanten wint P. Maar vraag eerst of het risico van R een veiligheidsrisico is: dan gaat R voor. Anders P nu, R volgend jaar, en kijk of een aannemer of standaardontwerp Q kan dragen zonder stationsengineers.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Geld hebben we wel. Het gaat om wat we met drie teamjaren stationsengineering het meest opleveren.”',
      recall: [
        {
          q: 'Waarom rekent een netbeheerder de toekomstige opbrengsten van een maatregel met de discontovoet terug naar vandaag?',
          options: ['Omdat geld dat later binnenkomt vandaag minder waard is', 'Omdat de ACM de opbrengsten van latere jaren niet toestaat', 'Omdat opbrengsten van latere jaren vaak lager uitvallen', 'Omdat kosten en baten in hetzelfde jaar moeten vallen'],
          answer: 'Omdat geld dat later binnenkomt vandaag minder waard is',
          why: 'De NCW telt alle toekomstige kasstromen teruggerekend naar vandaag, min de investering. Daarmee zijn opties met een andere looptijd vergelijkbaar.',
        },
        {
          q: 'Twee projecten ontsluiten ongeveer evenveel MW uit de wachtrij, maar het ene vraagt drie keer zoveel stationsengineers. Welke maat helpt de planner het beste kiezen?',
          kind: 'best',
          options: ['De totale kosten van het project in euro’s', 'MW ontsloten per teamjaar stationsengineering', 'De leeftijd van het station waar het project aan hangt', 'Het aantal klanten in de wachtrij dat het project helpt'],
          answer: 'MW ontsloten per teamjaar stationsengineering',
          close: 'De totale kosten van het project in euro’s',
          why: 'Als mensen schaarser zijn dan geld, laat MW per teamjaar zien wat een project per eenheid schaarste oplevert. De kosten in euro’s zeggen dan minder.',
        },
        {
          q: 'Wat bepaalt het prioriteringskader van de ACM eigenlijk?',
          options: ['Welke projecten in het investeringsplan eerst gebouwd worden', 'De volgorde van klanten in de wachtrij voor capaciteit', 'De hoogte van de nettarieven per klantgroep', 'Welke netbeheerder een nieuw gebied krijgt'],
          answer: 'De volgorde van klanten in de wachtrij voor capaciteit',
          why: 'Het gaat over wie als eerste vrije capaciteit krijgt, niet over de bouwvolgorde.',
        },
        {
          q: 'Waarom rangschikken netbeheerders steeds vaker op mensen in plaats van op geld?',
          options: ['Mensen zijn nu krapper dan budget', 'De ACM verbiedt projecten op geld te rangschikken', 'Mensen zijn de grootste kostenpost', 'Geld telt pas mee na de bouw'],
          answer: 'Mensen zijn nu krapper dan budget',
          why: 'De budgetten groeiden hard; het aantal ontwerpers, voorbereiders en monteurs niet.',
        },
        {
          q: 'Een kabelverzwaring staat op rang 9, het vervangen van oude kabels in dezelfde straat op rang 14. Wat is de beste afweging?',
          kind: 'best',
          options: ['De ranglijst strikt volgen, want de volgorde is al onderbouwd', 'De verzwaring doen en de vervanging laten wachten', 'Beide combineren en de verzwaring iets later doen als dat één keer graven en schakelen oplevert', 'Beide combineren, ook als de verzwaring daardoor jaren later komt'],
          answer: 'Beide combineren en de verzwaring iets later doen als dat één keer graven en schakelen oplevert',
          close: 'De ranglijst strikt volgen, want de volgorde is al onderbouwd',
          why: 'Bundelen bespaart vaak meer dan slim rangschikken. Een project mag iets eerder of later gaan dan de ranglijst zegt als het bundelen de doorslag geeft, maar niet jaren.',
        },
        {
          q: 'Een planner prioriteert knelpunten in een regio. Welke valkuilen horen daarbij? Kies alle juiste.',
          kind: 'all',
          options: ['Een kleine set criteria met gewichten die iemand kan uitleggen', 'Projecten worden bijna allemaal als urgent bestempeld', 'Gewichten die niemand kan uitleggen', 'Een vast moment per kwartaal om de lijst te wijzigen', 'Een ranglijst die bij ieder kwartaal omgegooid wordt'],
          answers: ['Projecten worden bijna allemaal als urgent bestempeld', 'Gewichten die niemand kan uitleggen', 'Een ranglijst die bij ieder kwartaal omgegooid wordt'],
          why: 'Valkuilen zijn dat alles urgent is, dat gewichten niemand kan uitleggen en dat de ranglijst steeds wordt omgegooid. Een kleine set criteria en een vast wijzigmoment helpen juist.',
        },
      ],
      practice: [
        {
          q: 'Uit het voorbeeld blijkt dat P 20 MW ontsluit met alle drie de teamjaren en dat Q plus R samen 6 MW en een risicovermindering geven. Wat is de beste volgende vraag voordat je kiest?',
          kind: 'best',
          options: ['Welke van de drie projecten het goedkoopste is', 'Of een aannemer Q kan voorbereiden zonder stationsengineers', 'Of het risico van R een veiligheidsrisico is', 'Hoeveel klanten in de wachtrij achter Q zitten'],
          answer: 'Of het risico van R een veiligheidsrisico is',
          close: 'Of een aannemer Q kan voorbereiden zonder stationsengineers',
          why: 'Is het risico van R een veiligheidsrisico, dan gaat R voor, wat de ranglijst ook zegt. Dat Q misschien zonder stationsengineers kan, komt daarna.',
        },
        {
          q: 'Koppel elk criterium aan de vraag die het stelt.',
          kind: 'match',
          pairs: [
            ['Wettelijke plicht en veiligheid', 'Moet dit project om de wet of om de veiligheid?'],
            ['Risico in euro’s', 'Wat kost een storing van het bestaande net per jaar?'],
            ['Wachtende klanten', 'Hoeveel MW uit de wachtrij komt erdoor vrij?'],
            ['Klaar voor uitvoering', 'Zijn grond, vergunning en ontwerp geregeld?'],
          ],
          why: 'Netbeheerders rangschikken knelpunten op een handvol criteria, per netbeheerder anders gewogen.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder. De ranglijst van knelpunten komt uit een multicriteria-analyse met twaalf criteria. Elke maand vragen regiomanagers om een project hoger te zetten, en niemand kan uitleggen waarom het ene project boven het andere staat.',
        ask: 'Wat stel je voor?',
        model: 'Ik zou de twaalf criteria terugbrengen tot de paar die de rang echt bepalen: kijk welke criteria de volgorde veranderen als je ze weglaat. Dan zou ik per project één getal per schaarse hulpbron toevoegen, zoals MW per teamjaar. En ik zou een vast moment per kwartaal afspreken om de lijst te wijzigen, met een korte onderbouwing per wijziging, zodat het maandelijkse geduw stopt.',
        rubric: [
          'Brengt de criteria terug tot wat de volgorde echt bepaalt',
          'Voegt een maat per schaarse hulpbron toe',
          'Spreekt een vast moment en onderbouwing voor wijzigingen af',
        ],
      },
      sayIt: 'Leg een regiomanager in 60 seconden uit waarom het project met de meeste MW niet altijd eerst gaat.',
      terms: [
        { term: 'NCW', def: 'Netto contante waarde: alle toekomstige kasstromen teruggerekend naar vandaag, min de investering.' },
        { term: 'Discontovoet', def: 'Het jaarlijkse percentage waarmee je toekomstig geld terugrekent naar vandaag; meestal het vereiste rendement van het bedrijf.' },
        { term: 'MKBA', def: 'Maatschappelijke kosten-batenanalyse: een businesscase die ook kosten en baten voor de samenleving telt.' },
        { term: 'Bundelen', def: 'Meerdere klussen in één straat of onderbreking combineren, zodat je één keer graaft en schakelt.' },
        { term: 'Multicriteria-analyse', def: 'Projecten scoren op meerdere criteria met gewichten; de gewogen som geeft de rang.' },
      ],
    },
    {
      id: 'eng.gridplanning.execution',
      gist: 'Een plan gaat zo snel als de smalste stap van de keten; verbeterwerk helpt meestal vooral bij wachten en herstelwerk, niet in het veld.',
      title: 'Van plan naar gebouwd net',
      pre: [
        {
          q: 'Als netbeheerders niet snel genoeg kunnen bouwen, wat is dan meestal de krapste beperking?',
          options: ['Vakmensen in de hele keten', 'Geld voor investeringen', 'Vraag van klanten naar aansluitingen', 'De prijs van koper en aluminium'],
          answer: 'Vakmensen in de hele keten',
          why: 'De budgetten zijn hard gegroeid; het aantal mensen dat kan ontwerpen, voorbereiden en bouwen niet.',
        },
      ],
      parts: [
        {
          id: 'chain',
          title: 'De smalste stap van de keten',
          teach: [
            'Een plan gaat zo snel als de smalste stap van de keten: ontwerp, werkvoorbereiding, vergunningen, materiaal, schakelen, ploegen, inbedrijfname (commissioning). Werkvoorbereiding maakt van een ontwerp een complete, bouwbare klus: tekeningen, materiaal, vergunningen, schakelplan. De keten van één aansluiting staat in Netbedrijf en assetmanagement.\n\nNederlandse netbeheerders komen al jaren monteurs en werkvoorbereiders tekort. Het budget verdubbelen helpt niks als de werkvoorbereiders maar zoveel klussen per week kunnen voorbereiden.',
          ],
          ask: ['r0', 'r5'],
        },
        {
          id: 'standard',
          title: 'Standaardiseren',
          teach: [
            'Standaardiseren is één ontwerp voor veel klussen: een standaard MS-station, een standaard indeling van een onderstation, een standaard materiaalpakket. Het scheelt ontwerptijd, maakt inkoop in grote aantallen mogelijk, laat materiaal naar een andere klus gaan als er een stilvalt, en maakt ploegen sneller omdat ze het werk kennen.\n\nElk afwijkend ontwerp kost voorbereidingsuren en herstelwerk: een deel van een klus opnieuw doen omdat er iets fout was of veranderde. Netbeheerders delen steeds vaker standaarden.',
          ],
          ask: ['r1'],
        },
        {
          id: 'contractors',
          title: 'Aannemers en raamcontracten',
          teach: [
            'Veel veldwerk doet een aannemer, een extern bedrijf, op een langlopend raamcontract: één contract voor een stroom klussen tegen vaste tarieven. Schakelen en bedrijfsvoering blijven meestal in eigen huis.\n\nAannemers hebben een gelijkmatige, voorspelbare stroom nodig: werkpakketten op tijd vrijgegeven, compleet, met de vergunningen geregeld. Geef je grillig vrij, dan staan ploegen stil, daarna komt er overwerk, en dan claims. Experts discussiëren of aannemers standaardklussen zelf mogen voorbereiden.',
          ],
          ask: ['r2'],
        },
        {
          id: 'permits',
          title: 'Vergunningen en ruimte',
          teach: [
            'Vergunningen en ruimte. Een plek vinden voor een MS-station in een wijk, of een locatie voor een onderstation, kan langer duren dan het bouwen.\n\nGemeenten beslissen over ruimte, dus vroege afspraken, zoals plekken voor stations reserveren in nieuwe woonwijken, schelen jaren. Voor kabelwerk heb je een KLIC-melding nodig (opvragen waar andere kabels en leidingen liggen) en lokale graafvergunningen.',
          ],
          ask: ['r4'],
        },
        {
          id: 'rework',
          title: 'Waar verbeterwerk helpt',
          teach: [
            'Waar verbeterwerk het meest helpt (vuistregel): niet in het veld, dat is vaak minder dan 10% van de doorlooptijd, maar in het wachten en herstelwerk eromheen.\n\nMik op first time right: een klus zo voorbereid dat hij zonder herstel of tweede bezoek gebouwd kan worden. Geef alleen klaar werk vrij, bundel klussen per gebied en onderbreking, egaliseer de stroom naar aannemers. Meet het aandeel klussen dat klaar wordt vrijgegeven, de planbetrouwbaarheid per week en de doorlooptijd per stap.',
          ],
          example: {
            kind: 'faded',
            text: 'Een regio plant volgend jaar 1.200 klussen aan MS/LS-stations. De aannemers zeggen dat ze er 1.300 kunnen bouwen.\n\nDe regio heeft 10 werkvoorbereiders. Zonder herstelwerk bereiden ze samen 880 klussen per jaar voor. Maar 30% van de voorbereide klussen komt terug voor herstel (ontwerpwijzigingen, verkeerde netdata), en dat kost elke keer nog de helft van de oorspronkelijke voorbereidingstijd. Netto komt de voorbereiding daardoor op zo’n 765 klussen uit.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'De voorbereiding is de bottleneck, niet de aannemers. Die 1.200 gaat niet gebeuren; zeg dat nu en spreek af welke klussen voorgaan.\n\nPak dan de bottleneck aan: zoek de grootste oorzaken van herstelwerk (halveren naar 15% brengt het op zo’n 820 klussen), gebruik standaardontwerpen zodat een klus minder voorbereiding kost, en overweeg standaardklussen door de aannemer zelf te laten voorbereiden.',
          },
          ask: ['r3', 'c0', 'c1'],
        },
      ],
      said: 'Wat engineers zeggen: “De aannemers staan te springen om werk, maar wij krijgen de pakketten niet snel genoeg klaar.”',
      recall: [
        {
          q: 'Wat bepaalt hoeveel klussen een team werkvoorbereiders per jaar klaar krijgt voor de ploegen in het veld?',
          options: ['Het aantal ploegen in het veld en hun tarieven per uur', 'Het budget dat de netbeheerder voor het volgende jaar heeft vastgesteld', 'Mensen, klussen per week en werkweken, waarbij herstelwerk er capaciteit van afhaalt', 'Het aantal aanvragen in de wachtrij van de netbeheerder'],
          answer: 'Mensen, klussen per week en werkweken, waarbij herstelwerk er capaciteit van afhaalt',
          why: 'De voorbereiding is een capaciteit: mensen maal klussen per week maal werkweken. Herstelwerk kost elke keer opnieuw voorbereidingstijd en verlaagt wat er netto uitkomt.',
        },
        {
          q: 'Waarom versnellen standaardontwerpen de netuitbreiding?',
          options: ['De ACM verplicht ze sinds de Energiewet', 'Minder ontwerp, inkoop in bulk, snellere ploegen', 'Ze maken een graafvergunning overbodig', 'Ze maken kabel per meter goedkoper bij de fabriek'],
          answer: 'Minder ontwerp, inkoop in bulk, snellere ploegen',
          why: 'Standaardiseren scheelt tijd in bijna elke stap van de keten, en materiaal kan tussen klussen schuiven.',
        },
        {
          q: 'Wat hebben aannemers op een raamcontract het meest nodig van de netbeheerder?',
          options: ['Hogere tarieven per uur', 'Minder inspecties op het werk', 'Een gelijkmatige stroom bouwklare pakketten', 'Eigen bevoegdheid om te schakelen in het net'],
          answer: 'Een gelijkmatige stroom bouwklare pakketten',
          why: 'Grillig of onvolledig vrijgeven laat ploegen stilstaan en leidt tot overwerk en claims.',
        },
        {
          q: 'Waar levert verbeterwerk in de netbouw meestal het meest op?',
          options: ['Ploegen in het veld sneller laten werken', 'Meer bussen en gereedschap kopen voor de ploegen', 'Langere werkdagen in de zomer', 'Wachten en herstelwerk rond het veldwerk'],
          answer: 'Wachten en herstelwerk rond het veldwerk',
          why: 'Veldwerk is een klein deel van de doorlooptijd; het wachten en het herstelwerk zijn het grote deel.',
        },
        {
          q: 'Waarom kunnen vroege afspraken met gemeenten, zoals plekken voor stations reserveren in nieuwe wijken, de bouw van het net jaren versnellen?',
          options: ['Omdat een plek vinden en vergunningen krijgen vaak langer duurt dan bouwen', 'Omdat gemeenten het bouwen van het station zelf betalen', 'Omdat de KLIC-melding daardoor niet meer nodig is', 'Omdat standaardontwerpen dan niet meer hoeven te worden toegepast'],
          answer: 'Omdat een plek vinden en vergunningen krijgen vaak langer duurt dan bouwen',
          why: 'Een plek voor een MS-station of onderstation vinden kan langer duren dan het bouwen, en gemeenten beslissen over de ruimte. Daarom schelen vroege afspraken jaren.',
        },
        {
          q: 'Welke stappen horen in de keten van ontwerp tot een gebouwd net? Kies alle juiste.',
          kind: 'all',
          options: ['Het sluiten van een nieuw raamcontract per klus', 'Werkvoorbereiding', 'Vergunningen', 'Het vaststellen van de tarieven van de aannemers', 'Inbedrijfname'],
          answers: ['Werkvoorbereiding', 'Vergunningen', 'Inbedrijfname'],
          why: 'De keten loopt van ontwerp en werkvoorbereiding via vergunningen, materiaal, schakelen en ploegen naar inbedrijfname. Een raamcontract per klus en de tarieven van aannemers horen er niet in.',
        },
      ],
      practice: [
        {
          q: 'In het voorbeeld is de voorbereiding de smalste stap en komt 30% van de klussen terug voor herstel. Wat is de beste eerste actie?',
          kind: 'best',
          options: ['Extra aannemers inhuren om de 1.300 klussen te halen', 'De grootste oorzaken van herstelwerk zoeken en aanpakken', 'De werkvoorbereiders sneller laten werken met minder controle', 'De 1.200 klussen vrijgeven en zien wat er gebeurt'],
          answer: 'De grootste oorzaken van herstelwerk zoeken en aanpakken',
          close: 'Extra aannemers inhuren om de 1.300 klussen te halen',
          why: 'Extra ploegen helpen niet als de voorbereiding de bottleneck is. Herstelwerk verminderen levert capaciteit zonder nieuwe mensen.',
        },
        {
          q: 'Koppel elk begrip aan wat het is.',
          kind: 'match',
          pairs: [
            ['Werkvoorbereiding', 'Van een ontwerp een complete, bouwbare klus maken'],
            ['Standaardiseren', 'Eén ontwerp of pakket gebruiken voor veel klussen'],
            ['Herstelwerk', 'Een deel van een klus opnieuw doen omdat er iets fout was of veranderde'],
            ['First time right', 'Een klus zo voorbereid dat hij zonder herstel of tweede bezoek gebouwd kan worden'],
          ],
          why: 'Een klus die first time right is voorbereid, kost geen herstelwerk; standaardiseren en goede werkvoorbereiding maken dat mogelijk.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder. De directie wil volgend jaar 30% meer MS/LS-stations bouwen en heeft aannemers om extra ploegen gevraagd. Jij wordt gevraagd het programma te ondersteunen.',
        ask: 'Wat vraag je voordat de extra ploegen gecontracteerd worden?',
        model: 'Ik zou vragen waar de smalste stap in de keten zit: hoeveel klussen per week leveren voorbereiding, vergunningen en schakelen echt bouwklaar op? Leveren die nu al minder dan de ploegen kunnen bouwen, dan staan extra ploegen stil. Daarna zou ik vragen hoeveel herstelwerk er terugkomt uit het veld en door ontwerpwijzigingen, want dat verminderen is vaak de snelste winst.',
        rubric: [
          'Vraagt naar de capaciteit van elke stap, niet alleen van de ploegen',
          'Benoemt het risico van stilstaande ploegen als de voorbereiding de bottleneck is',
          'Vraagt naar herstelwerk als bron van capaciteit',
        ],
      },
      sayIt: 'Leg een directielid in 60 seconden uit waarom meer ploegen niet meer gebouwd net betekent.',
      terms: [
        { term: 'Werkvoorbereiding', def: 'Van een ontwerp een complete, bouwbare klus maken: tekeningen, materiaal, vergunningen, schakelplan.' },
        { term: 'Standaardiseren', def: 'Eén ontwerp of pakket gebruiken voor veel klussen, zodat elke klus minder ontwerp en voorbereiding vraagt.' },
        { term: 'Herstelwerk', def: 'Een deel van een klus opnieuw doen omdat er iets fout was of veranderde.' },
        { term: 'Aannemer', def: 'Een extern bedrijf dat voor de netbeheerder bouwt.' },
        { term: 'Raamcontract', def: 'Een langlopend contract met een aannemer voor een stroom klussen tegen vaste afspraken.' },
        { term: 'First time right', def: 'Een klus zo voorbereid dat hij zonder herstel of tweede bezoek gebouwd kan worden.' },
      ],
    },
    {
      id: 'eng.gridplanning.alternatives',
      gist: 'Slimmer benutten, zoals aftoppen, cable pooling en alternatieve transportrechten, maakt ruimte zonder bouwen, maar koopt vaak tijd.',
      title: 'Slimmer benutten in plaats van bouwen',
      pre: [
        {
          q: 'Een landelijke streng kan 12 MW invoeding aan en heeft er al 4 MW op. Er komen aanvragen voor een zonnepark van 10 MWp en een windpark van 6 MW. Kan dat zonder nieuwe kabel?',
          options: ['Nee: 4 + 10 + 6 is meer dan 12', 'Alleen als TenneT de streng overneemt en een nieuw station bouwt', 'Ja: zonneparken leveren nooit invoeding', 'Misschien, met aftoppen en één gedeelde aansluiting'],
          answer: 'Misschien, met aftoppen en één gedeelde aansluiting',
          why: 'Zon en wind pieken zelden tegelijk, en een zonnepark haalt zijn piekvermogen zelden.',
        },
      ],
      parts: [
        {
          id: 'why',
          title: 'Eerst: kan het zonder bouwen?',
          teach: [
            'Bij elk knelpunt hoort de vraag: kan het zonder bouwen, of later? Het Landelijk Actieprogramma Netcongestie (LAN) noemt dat beter benutten, en in april 2026 schreef de ACM dat netbeheerders slimmer gebruik van het bestaande net nog te weinig in hun investeringsplannen meenemen.\n\nDit onderwerp bekijkt de opties vanuit de planner: hoeveel MW leveren ze op, in welke uren, en hoe zeker? Wat een klant zelf kan doen, staat in Het elektriciteitsnet.',
          ],
          ask: ['r4'],
        },
        {
          id: 'clipping',
          title: 'Aftoppen en cable pooling',
          teach: [
            'Aftoppen (clipping): een zonnepark aansluiten op zo’n 70% van zijn piekvermogen, gangbaar sinds Netbeheer Nederland het in 2019 voorstelde. Panelen halen hun piek zelden, dus het verlies is klein, een paar procent van de jaaropbrengst.\n\nCable pooling: een zonne- en een windpark delen één aansluiting. Zon levert vooral midden op de dag en in de zomer, wind vaker in de winter en ’s nachts, dus de gedeelde aansluiting hoeft veel kleiner te zijn dan de som.',
          ],
          ask: ['r3'],
        },
        {
          id: 'rights',
          title: 'Alternatieve transportrechten',
          teach: [
            'Alternatieve transportrechten (alternative transport rights): transport dat niet altijd gegarandeerd is. Een tijdsblokgebonden recht geeft capaciteit alleen in vaste blokken, op regionale netten; een tijdsduurgebonden recht in minstens 85% van de uren, op het hoogspanningsnet van TenneT. Beide staan sinds 1 april 2025 in de code. Non-firm, uit de les over N-1, geeft transport alleen als er ruimte is.\n\nVoor congestiemanagement is sinds mei 2026 het capaciteitssturingscontract (CSC) het hoofdcontract: de klant beperkt of verhoogt zijn gebruik op afroep of in vaste blokken, tegen een vergoeding.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'groups',
          title: 'Samen één contract',
          teach: [
            'Klanten kunnen ook samen. Met een groepstransportovereenkomst (GTO) sluiten bedrijven één contract en verdelen ze het vermogen; vanaf 1 januari 2027 moeten netbeheerders hem aanbieden. Energiehubs bundelen vraag, opwek en opslag op één terrein.\n\nVoor de planner telt het verschil tussen de som van de losse pieken en de gezamenlijke piek: dat is de ruimte die het oplevert.',
          ],
          ask: ['r0'],
        },
        {
          id: 'limits',
          title: 'Wat deze opties niet kunnen',
          teach: [
            'De grenzen: deze opties kopen vaak tijd, ze vervangen zelden verzwaring. Elk contract moet gemeten, gestuurd en gehandhaafd worden, en dat belast het bedrijfsvoeringscentrum. Experts discussiëren wie het risico draagt als een klant niet levert.\n\nEen scherpe vraag bij elk voorstel: “Wat levert dit in MW op, in welke uren, en hoe zeker is het?”',
          ],
          example: {
            kind: 'worked',
            text: 'Een landelijke streng kan 12 MW invoeding dragen; er zit al 4 MW op. Aanvragen: een zonnepark van 10 MWp en een windpark van 6 MW. Los en vast aangesloten zou dat 20 MW zijn, veel te veel.\n\nStap 1, aftoppen: het zonnepark gaat op 70%, dus 7 MW. Stap 2, cable pooling: zon (7 MW) en wind (6 MW) delen één aansluiting van 8 MW. Alleen als beide tegelijk bijna vol leveren, moet er hooguit 5 MW teruggeregeld worden, en dat is zelden. Totaal op de streng is dan 4 MW plus 8 MW, 12 MW: het past. De parken verliezen een paar procent opbrengst, maar zijn jaren eerder aangesloten.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Los past het niet. Toppen we de zon af en zetten we hem met de wind op één kabel, dan wel.”',
      recall: [
        {
          q: 'Drie bedrijven op een terrein pieken los op verschillende momenten. Waar komt de ruimte die een groepscontract oplevert vandaan?',
          options: ['Uit het verschil tussen de som van de losse pieken en de gezamenlijke piek', 'Uit een hogere spanning op de gedeelde aansluiting', 'Uit het feit dat de bedrijven samen minder verbruiken dan los', 'Uit een lager tarief dat de netbeheerder voor groepen vraagt'],
          answer: 'Uit het verschil tussen de som van de losse pieken en de gezamenlijke piek',
          why: 'Een groepscontract verdeelt het vermogen onderling: de gezamenlijke piek is lager dan de som van de losse pieken, en dat verschil is de ruimte.',
        },
        {
          q: 'Koppel elk transportrecht of contract aan wat het regelt.',
          kind: 'match',
          pairs: [
            ['Tijdsblokgebonden recht', 'Capaciteit alleen in vaste blokken, op regionale netten'],
            ['Tijdsduurgebonden recht', 'Transport in minstens 85% van de uren, op het net van TenneT'],
            ['Non-firm', 'Transport alleen als er ruimte is'],
            ['Capaciteitssturingscontract', 'De klant beperkt of verhoogt zijn gebruik op afroep of in blokken, tegen een vergoeding'],
          ],
          why: 'Alternatieve transportrechten zijn transport dat niet altijd gegarandeerd is; ze verschillen in wanneer de capaciteit er wel is.',
        },
        {
          q: 'Wat is een tijdsduurgebonden transportrecht?',
          options: ['Transport alleen ’s nachts, tussen tien uur ’s avonds en zes uur', 'Transport gegarandeerd in minstens 85% van de uren', 'Een aansluiting die na tien jaar vervalt als hij niet wordt gebruikt', 'Transport dat alleen in het zomerhalfjaar wordt geleverd'],
          answer: 'Transport gegarandeerd in minstens 85% van de uren',
          why: 'In de overige uren mag de netbeheerder beperken, een dag van tevoren aangekondigd.',
        },
        {
          q: 'Wat moet een planner bij cable pooling vooral weten?',
          options: ['Of zon en wind tegelijk hun hoogste piek halen', 'Of beide parken van dezelfde eigenaar zijn', 'Of het windpark ouder is dan het zonnepark', 'Of de gemeente cable pooling heeft goedgekeurd'],
          answer: 'Of zon en wind tegelijk hun hoogste piek halen',
          why: 'Alleen als ze samen boven de gedeelde aansluiting komen, moet er teruggeregeld worden; dat is zelden.',
        },
        {
          q: 'Een netbeheerder ziet een knelpunt op een landelijke streng. Wat is de beste eerste vraag voordat hij een verzwaring plant?',
          kind: 'best',
          options: ['Hoe lang de verzwaring duurt en wat die kost', 'Welke opties ruimte maken zonder bouwen, en hoeveel MW leveren ze op', 'Of de klanten op de streng bereid zijn meer te betalen', 'Of de ACM de verzwaring wil goedkeuren'],
          answer: 'Welke opties ruimte maken zonder bouwen, en hoeveel MW leveren ze op',
          close: 'Hoe lang de verzwaring duurt en wat die kost',
          why: 'Bij elk knelpunt hoort de vraag of het zonder bouwen kan, of later. Weten wat verzwaren kost en duurt is nodig, maar komt na die vraag.',
        },
        {
          q: 'Welke grenzen horen bij deze opties voor slimmer benutten? Kies alle juiste.',
          kind: 'all',
          options: ['Ze maken investeringsplannen overbodig', 'Ze kopen vaak tijd en vervangen zelden verzwaring', 'Contracten moeten gemeten, gestuurd en gehandhaafd worden', 'Ze gelden voor zonneparken, niet voor bedrijven', 'Het is nog niet duidelijk wie het risico draagt als een klant niet levert'],
          answers: ['Ze kopen vaak tijd en vervangen zelden verzwaring', 'Contracten moeten gemeten, gestuurd en gehandhaafd worden', 'Het is nog niet duidelijk wie het risico draagt als een klant niet levert'],
          why: 'Slimmer benutten koopt vaak tijd, belast het bedrijfsvoeringscentrum en laat de vraag open wie het risico draagt als een klant niet levert. Het maakt een plan niet overbodig.',
        },
      ],
      practice: [
        {
          q: 'Zet de stappen uit het voorbeeld in volgorde.',
          kind: 'order',
          items: [
            'Los en vast aangesloten: 20 MW tegen de 12 MW die de streng aankan',
            'Het zonnepark aftoppen op 70%',
            'Zon en wind laten delen op één aansluiting van 8 MW',
            'Het totaal van 12 MW op de streng toetsen',
          ],
          why: 'Eerst blijkt dat los aansluiten niet past, dan toppen we het zonnepark af, dan delen zon en wind een aansluiting, en tot slot toets je het totaal op de streng.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder in een overleg over het investeringsplan. Iemand zegt: “De ACM wil dat we slimmer benutten meenemen, maar we weten niet hoeveel het oplevert, dus we laten het eruit.”',
        ask: 'Hoe help je het team het toch mee te nemen?',
        model: 'Ik zou per knelpunt een eenvoudige schatting vragen: welke opties passen hier, aftoppen, cable pooling, een groepscontract of een CSC, en hoeveel MW leveren ze op in welke uren? Neem ze mee als bandbreedte, met de aanname erbij, in plaats van als nul. En ik zou afspreken dat het team na een jaar terugkijkt hoeveel er echt geleverd is, zodat de schatting beter wordt.',
        rubric: [
          'Vraagt per knelpunt welke opties passen en wat ze opleveren',
          'Neemt onzekere opties mee als bandbreedte in plaats van nul',
          'Spreekt een terugblik af om de schattingen te verbeteren',
        ],
      },
      sayIt: 'Leg een ontwikkelaar van zonneparken in 60 seconden uit waarom aftoppen en een gedeelde aansluiting hem jaren winst opleveren.',
      terms: [
        { term: 'Aftoppen', def: 'Een zonnepark aansluiten op een deel van zijn piekvermogen, meestal 70%, met weinig verlies aan opbrengst.' },
        { term: 'Cable pooling', def: 'Meerdere opwekinstallaties, zoals zon en wind, die samen één aansluiting delen.' },
        { term: 'Alternatieve transportrechten', def: 'Transport dat niet altijd gegarandeerd is, zoals in vaste tijdsblokken of in minstens 85% van de uren.' },
        { term: 'Capaciteitssturingscontract', def: 'CSC: een contract waarin een klant zijn gebruik op afroep of in vaste blokken beperkt of verhoogt tegen een vergoeding; sinds mei 2026 het hoofdcontract voor congestiemanagement.' },
        { term: 'Groepstransportovereenkomst', def: 'GTO: één transportcontract voor een groep klanten, die het gecontracteerde vermogen onderling verdelen.' },
      ],
    },
    {
      id: 'eng.gridplanning.flex',
      gist: 'Een congestiestreng zit maar in weinig uren boven zijn grens, dus flexibiliteit in die uren maakt veel capaciteit vrij voor meer klanten.',
      film: 'eng.gridplanning.flex',
      title: 'Flexibiliteit en congestiemanagement',
      pre: [
        {
          q: 'Een MS-streng zit in de piek boven zijn grens. Hoeveel uur per jaar zit een typische congestiestreng ongeveer echt boven de grens?',
          options: ['Vaak een paar honderd uur of minder', 'Bijna altijd, het hele jaar door', 'Elke werkdag van negen tot vijf', 'Precies een half jaar, de hele winter'],
          answer: 'Vaak een paar honderd uur of minder',
          why: 'Pieken zijn kort; een jaar heeft 8.760 uur. Daarom is flexibiliteit zoveel waard.',
        },
      ],
      parts: [
        {
          id: 'hours',
          title: 'Weinig uren boven de grens',
          teach: [
            'Netcongestie betekent dat er op sommige momenten meer transport wordt gevraagd dan het net veilig aankan. Dat zijn er weinig: een congestiestreng zit misschien maar een paar honderd van de 8.760 uur per jaar boven de grens.\n\nDaar speelt flexibiliteit op in. Als een paar klanten in die uren minder afnemen of invoeden, passen er meer klanten op hetzelfde net. De bovenste paar procent van de uren beperken maakt een veel groter deel van de capaciteit vrij.',
          ],
          film: true,
          ask: ['r2'],
        },
        {
          id: 'market',
          title: 'Congestiemanagement en GOPACS',
          teach: [
            'Congestiemanagement is afname of invoeding op piekmomenten sturen met contracten of betaalde flexibiliteit. Voordat een netbeheerder nee zegt, moet hij volgens de Systeemcode onderzoeken of dat ruimte kan maken. Zo ja, dan voorspelt hij de piek een dag vooruit, roept de flexibele klanten op en controleert met meetdata of ze hebben geleverd.\n\nVia GOPACS, het gezamenlijke platform van de netbeheerders, koopt hij vooral redispatch in: één partij binnen het gebied omlaag, één erbuiten omhoog, zodat de landelijke balans klopt.',
          ],
          ask: ['r1', 'r5', 'c0'],
        },
        {
          id: 'curtail',
          title: 'Terugregelen en de CSP',
          teach: [
            'Terugregelen is invoeding of afname beperken op momenten dat het net vol zit. Aftoppen van zonneparken, uit de vorige les, is een vaste vorm daarvan.\n\nWind- en zonneparken kun je ook vragen op bepaalde momenten terug te regelen, tegen vergoeding. Voor redispatch is een congestiedienstverlener (CSP, congestion service provider) verplicht: een partij die biedingen van klanten op GOPACS zet, want er moet binnen uren gereageerd worden.',
          ],
          ask: ['r0'],
        },
        {
          id: 'contracts',
          title: 'Contractvormen',
          teach: [
            'Contractvormen (namen en voorwaarden veranderen, check de actuele regels): een tijdsafhankelijk contract, met gegarandeerde capaciteit alleen buiten bepaalde uren, zoals de avondpiek; en contracten waarbij een klant betaald krijgt om op verzoek zijn gebruik aan te passen.\n\nDat laatste was het capaciteitsbeperkingscontract (CBC), dat alleen beperken kende. Sinds mei 2026 is het capaciteitssturingscontract (CSC) grotendeels in de plaats gekomen; bestaande groepscontracten lopen door.',
          ],
          ask: ['r4'],
        },
        {
          id: 'limits',
          title: 'De grenzen van flex',
          teach: [
            'De grenzen. Flex werkt alleen als de flexibele partij echt reageert; het vraagt om voorspellen en meten, en wordt lastiger als de piek langer wordt: warmtepompen maken van korte pieken lange winteravonden. Het koopt tijd; het vervangt zelden verzwaring (de les over de waarde van uitstel rekent dat door).\n\nExperts discussiëren of vergoedingen voor flex de juiste klanten belonen of alleen wie toevallig in een congestiegebied zit. Vraag: “Hoeveel uur per jaar zit deze streng boven zijn grens, en groeit dat?”',
          ],
          example: {
            kind: 'worked',
            text: 'Een streng kan 6 MW aan. De piek is 5,8 MW, op werkdagen in de winter van 17:00 tot 20:00; buiten dat venster komt hij nooit boven de 4,2 MW. Een koelhuis vraagt 1,5 MW aan en kan ’s middags voorkoelen en de compressoren drie uur uitzetten.\n\nVast past het niet: samen komt het op 7,3 MW, ruim boven de 6. Met een tijdsafhankelijk contract dat 17:00 tot 20:00 uitsluit wel: in de piek voegt het koelhuis niks toe, en daarbuiten komt de streng op hooguit 5,7 MW. Daarna: checken of het koelhuis echt drie uur op temperatuur blijft, afspreken hoe je meet, en rekening houden met een venster dat met warmtepompen kan oprekken naar 16:00 tot 21:00.',
          },
          ask: ['r3'],
        },
      ],
      said: 'Wat engineers zeggen: “We kunnen ze morgen aansluiten als ze een tijdsafhankelijk contract tekenen en tussen vijf en acht van het net af blijven.”',
      recall: [
        {
          q: 'Een zonnepark van 10 MWp (10 MW piekvermogen aan panelen) wordt aangesloten op 70% van zijn piekvermogen. Wat is het aansluitvermogen, in MW?',
          number: 7,
          tolerance: 0.1,
          unit: 'MW',
          hint: 'Neem het genoemde percentage van het piekvermogen.',
          why: '70% van 10 MW is 7 MW; wat je verliest door de pieken af te toppen is weinig.',
        },
        {
          q: 'Waar wordt GOPACS vooral voor gebruikt?',
          options: ['Capaciteitskaarten van het net publiceren', 'Aansluitkosten factureren aan nieuwe klanten', 'Redispatch inkopen als er congestie is', 'Kabelwerk van de netbeheerders plannen'],
          answer: 'Redispatch inkopen als er congestie is',
          why: 'Het koppelt een bod binnen het congestiegebied aan een tegenbod erbuiten, zodat het knelpunt verdwijnt zonder de balans te verstoren.',
        },
        {
          q: 'Waarom kan een beetje flexibiliteit veel capaciteit vrijmaken?',
          options: ['De grens wordt maar in weinig uren geraakt', 'Flexibele klanten betalen een hoger tarief', 'Flexibiliteit verlaagt de spanning in het net', 'TenneT neemt de piek dan over'],
          answer: 'De grens wordt maar in weinig uren geraakt',
          why: 'Snijd je in die paar uur, dan kun je het net in alle andere uren veel beter benutten.',
        },
        {
          q: 'Wat is het grootste praktische risico van flexcontracten?',
          options: ['Ze zijn voor bedrijven verboden door de ACM', 'De klant regelt niet echt terug als het moet', 'Ze verhogen de spanning aan het eind van de streng', 'Ze vragen om een nieuw onderstation'],
          answer: 'De klant regelt niet echt terug als het moet',
          why: 'Flex is alleen echt als het geleverd en gemeten wordt; anders raakt de kabel alsnog overbelast.',
        },
        {
          q: 'Koppel elk contract aan wat het regelt.',
          kind: 'match',
          pairs: [
            ['Tijdsafhankelijk contract', 'Gegarandeerde capaciteit alleen buiten bepaalde uren, zoals de avondpiek'],
            ['Capaciteitsbeperkingscontract (CBC)', 'De klant krijgt betaald om onder een grens te blijven; kende alleen beperken'],
            ['Capaciteitssturingscontract (CSC)', 'De klant beperkt of verhoogt zijn gebruik op afroep; sinds mei 2026 grotendeels in de plaats gekomen'],
          ],
          why: 'De namen en voorwaarden veranderen, dus check de actuele regels: het CSC is sinds mei 2026 grotendeels in de plaats gekomen van het CBC.',
        },
        {
          q: 'Wat hoort bij redispatch via GOPACS? Kies alle juiste.',
          kind: 'all',
          options: ['Het congestiegebied wordt afgesloten van het landelijke net', 'Eén partij binnen het congestiegebied regelt omlaag', 'Eén partij buiten het congestiegebied regelt omhoog', 'De landelijke balans blijft kloppen'],
          answers: ['Eén partij binnen het congestiegebied regelt omlaag', 'Eén partij buiten het congestiegebied regelt omhoog', 'De landelijke balans blijft kloppen'],
          why: 'Redispatch koppelt een bod binnen het gebied aan een tegenbod erbuiten, zodat het knelpunt verdwijnt en de landelijke balans klopt.',
        },
      ],
      practice: [
        {
          q: 'Zet de stappen van congestiemanagement bij een voorspelde piek in volgorde.',
          kind: 'order',
          items: [
            'De netbeheerder voorspelt de piek een dag vooruit',
            'Hij roept de flexibele klanten op',
            'De klanten beperken hun gebruik of invoeding',
            'Hij controleert met meetdata of ze hebben geleverd',
          ],
          why: 'Eerst voorspellen, dan oproepen, dan terugregelen, en tot slot met meetdata controleren of de klanten echt hebben geleverd.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder in een project om congestieonderzoeken te versnellen. Een onderzoek duurt gemiddeld 9 maanden. De planners zeggen dat het rekenwerk 3 weken kost; de rest is data ophalen bij klanten over hoe flexibel ze zijn.',
        ask: 'Wat vraag je om uit te zoeken waar die 9 maanden blijven?',
        model: 'Ik zou vragen om één recent onderzoek stap voor stap met me door te lopen: wanneer is elke klant gevraagd, wanneer kwam het antwoord, en hoe vaak was er een tweede ronde nodig? Als wachten op klanten het grootste deel is, zou ik een standaard flexvragenlijst vooraf testen met een vaste deadline, en een standaard contractaanbod als ze niet reageren.',
        rubric: [
          'Loopt één echt onderzoek stap voor stap door in plaats van gemiddelden',
          'Scheidt rekentijd van wachten op klanten',
          'Stelt een concrete verandering voor, zoals een standaard vragenlijst of deadline',
        ],
      },
      sayIt: 'Leg een ondernemer in 60 seconden uit waarom een tijdsafhankelijk contract hem jaren eerder aangesloten kan krijgen.',
      terms: [
        { term: 'Congestiemanagement', def: 'Afname of invoeding op piekmomenten sturen met contracten of betaalde flexibiliteit, zodat er meer klanten op een vol net passen.' },
        { term: 'GOPACS', def: 'Het gezamenlijke platform van de Nederlandse netbeheerders om flexibiliteit tegen congestie in te kopen, vooral als redispatch.' },
        { term: 'Redispatch', def: 'Productie of verbruik verschuiven van binnen een congestiegebied naar erbuiten.' },
        { term: 'Terugregelen', def: 'De invoeding of afname van een klant beperken op momenten dat het net vol zit.' },
        { term: 'Tijdsafhankelijk contract', def: 'Capaciteit die alleen buiten bepaalde uren of voor een deel van het jaar gegarandeerd is.' },
        { term: 'Capaciteitsbeperkingscontract', def: 'CBC: een klant krijgt betaald om onder een afgesproken grens te blijven als de netbeheerder erom vraagt; sinds mei 2026 grotendeels vervangen door het CSC.' },
      ],
    },
    {
      id: 'eng.gridplanning.storage',
      gist: 'Een batterij verschuift energie in de tijd: MW is vermogen, MWh is energie, en hij helpt vooral als hij op het lokale knelpunt stuurt.',
      film: 'eng.gridplanning.flex',
      title: 'Batterijen in het net',
      pre: [
        {
          q: 'Er komt een grote batterij in een congestiegebied. Helpt die altijd tegen de congestie?',
          options: ['Ja, batterijen helpen altijd tegen congestie in het gebied', 'Alleen als hij groter is dan 10 MW en bij het onderstation staat', 'Nee, batterijen kunnen nooit helpen', 'Nee: op marktprijzen laadt hij soms in de piek'],
          answer: 'Nee: op marktprijzen laadt hij soms in de piek',
          why: 'Landelijke prijzen en lokale congestie zijn verschillende signalen; ze lopen niet altijd gelijk.',
        },
      ],
      parts: [
        {
          id: 'units',
          title: 'MW is vermogen, MWh is energie',
          teach: [
            'Een batterij verschuift energie in de tijd: nu laden, later ontladen. Hij heeft twee getallen. MW is zijn vermogen (power): hoe snel hij kan laden of ontladen. MWh is zijn energie: hoeveel erin past. Een batterij van 10 MW / 20 MWh levert 2 uur lang 10 MW.\n\nDe meeste netbatterijen houden 1 tot 4 uur vol. Om een avondpiek van 4 uur op te vangen heb je genoeg MWh nodig, niet alleen MW.',
          ],
          film: true,
          ask: ['r0', 'r1'],
        },
        {
          id: 'helps',
          title: 'Waar een batterij helpt',
          teach: [
            'Waar het helpt: achter het knelpunt geplaatst en gestuurd op het lokale probleem. In een gebied vol zon laadt hij ’s middags en loopt hij ’s avonds leeg.\n\nPeak shaving is de hoogste pieken van een aansluiting aftoppen. Een batterij achter de meter, aan de kant van de klant, kan de afnamepiek van een fabriek aftoppen, zodat het bedrijf met een kleinere aansluiting toe kan. Bij een druk LS-station kan een kleine batterij een trafowissel een paar jaar uitstellen.',
          ],
          ask: ['r4'],
        },
        {
          id: 'worse',
          title: 'Waar het erger wordt',
          teach: [
            'Waar het erger wordt. Een batterij die handelt op de day-aheadmarkt, waar vandaag de prijs voor elk uur of kwartier van morgen wordt bepaald, reageert op landelijke prijzen, niet op jouw streng. Prijzen zakken als het hele land veel wind heeft, en dat kan precies jouw lokale avondpiek zijn, dus hij laadt op het slechtste moment.\n\nEen batterij vraagt ook zowel afname- als invoedingscapaciteit, en veel batterijen die op dezelfde prijs reageren, maken samen nieuwe pieken.',
          ],
          ask: ['r2'],
        },
        {
          id: 'contracts',
          title: 'Contracten voor batterijen',
          teach: [
            'Hoe netbeheerders ermee omgaan. Batterijen krijgen vaak non-firm of tijdsgebonden contracten aangeboden. Een tijdsduurgebonden transportrecht garandeert transport in minstens 85% van de uren van een jaar; het komt voort uit het ATR85-voorstel van TenneT, en de ACM maakte er een standaardproduct van op het net van TenneT, sinds april 2025 in de code. In de overige 15%, tot zo’n 1.300 uur, mag de netbeheerder beperken, minstens een dag van tevoren aangekondigd.\n\nEen aansluiting delen met een zonnepark werkt goed: de batterij vult het gat dat het park laat.',
          ],
          ask: ['r3'],
        },
        {
          id: 'control',
          title: 'Wie stuurt de batterij?',
          teach: [
            'Experts discussiëren over wie batterijen moet sturen. De Europese Elektriciteitsrichtlijn (2019/944) verbiedt netbeheerders om zelf batterijen te bezitten of te bedrijven, op een paar smalle uitzonderingen na, dus sturen ze via contracten en prijzen.\n\nValkuil: een contract dat de batterij in de verkeerde uren beperkt, omdat de lokale piek is verschoven. De vraag die het scherp maakt: “Wie bepaalt in het piekuur wat de batterij doet: het net of de markt?”',
          ],
          example: {
            kind: 'faded',
            text: 'Een LS-station in een dorp heeft een trafo van 400 kVA. Op werkdagen in de winter is de piek 460 kVA, van 17:00 tot 20:00: 60 kW te veel gedurende 3 uur, dus 180 kWh.\n\nEen lokale energiecoöperatie stelt een buurtbatterij van 150 kW / 300 kWh voor, en wil geld verdienen door op de day-aheadmarkt te handelen. De piek groeit met zo’n 20 kVA per jaar, en het piekvenster blijft 3 uur. Neem aan dat kVA en kW hier ongeveer gelijk zijn. Over 2 jaar is de overbelasting 100 kW, drie uur lang: 300 kWh, alles wat de batterij bevat. Over 3 jaar is het 120 kW: 360 kWh.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'De batterij heeft het vermogen (150 kW) en de energie (300 kWh), dus technisch past het, maar alleen als hij om 17:00 op een winterdag vol is, als er weinig zon is. Hij moet dus ’s nachts of vroeg in de middag laden. En hij mag tussen 17:00 en 20:00 niet handelen: zet dat venster in de afspraak met de coöperatie.\n\nDe groei maakt hem na zo’n 2 jaar te klein: hij koopt dus tijd, daarna gaat de trafo alsnog naar 630 kVA.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Een batterij helpt als wij hem om vijf uur kunnen sturen. Jaagt hij op prijzen, dan is het gewoon weer een grote aansluiting.”',
      recall: [
        {
          q: 'Een batterij van 20 MW / 40 MWh is helemaal vol. Hoeveel uur kan hij vol vermogen leveren?',
          number: 2,
          tolerance: 0.1,
          unit: 'uur',
          hint: 'Deel de energie in MWh door het vermogen in MW.',
          why: '40 MWh / 20 MW = 2 uur.',
        },
        {
          q: 'Een netbeheerder wil een avondpiek van vier uur met een batterij opvangen. Waar moet hij vooral op letten bij de keuze?',
          options: ['Dat de batterij genoeg MWh heeft, niet alleen genoeg MW', 'Dat de batterij zo klein mogelijk is, om kosten te besparen', 'Dat de batterij genoeg MW heeft, want vermogen bepaalt alles', 'Dat de batterij op de day-aheadmarkt kan handelen'],
          answer: 'Dat de batterij genoeg MWh heeft, niet alleen genoeg MW',
          why: 'Vermogen (MW) zegt hoe snel hij kan ontladen, energie (MWh) hoe lang. Een piek van meerdere uren vraagt om genoeg MWh, niet alleen om genoeg MW.',
        },
        {
          q: 'Wanneer maakt een netbatterij lokale congestie het eerst erger?',
          options: ['Als hij een aansluiting deelt met een zonnepark', 'Als de netbeheerder hem via een contract stuurt', 'Als hij achter de meter de pieken van een fabriek aftopt', 'Als hij vrij op landelijke prijzen handelt'],
          answer: 'Als hij vrij op landelijke prijzen handelt',
          why: 'Prijzen volgen het landelijke systeem, dus hij laadt misschien net als het lokale net het volst is.',
        },
        {
          q: 'Een batterij tekent een contract dat 85% van de tijd transport garandeert. Wat levert hij in?',
          options: ['Zijn invoeding, voor altijd', 'Garantie in de overige 15% van de tijd', 'Zijn recht om voorgoed op de day-aheadmarkt te handelen', 'Niks: het is gratis extra ruimte'],
          answer: 'Garantie in de overige 15% van de tijd',
          why: 'In die uren mag de netbeheerder hem beperken, en daarom kan hij eerder aangesloten worden.',
        },
        {
          q: 'Een netbeheerder zet een batterij in bij een knelpunt. Waar helpt die het net? Kies alle juiste.',
          kind: 'all',
          options: ['Als hij ’s avonds vol laadt, op het moment van de lokale piek', 'Achter de meter, als hij de afnamepiek van een fabriek aftopt', 'In een gebied vol zon, waar hij ’s middags laadt en ’s avonds ontlaadt', 'Als hij gestuurd wordt op de landelijke prijs in plaats van op het knelpunt', 'Op een druk LS-station, als een kleine batterij een trafowissel een paar jaar uitstelt'],
          answers: ['Achter de meter, als hij de afnamepiek van een fabriek aftopt', 'In een gebied vol zon, waar hij ’s middags laadt en ’s avonds ontlaadt', 'Op een druk LS-station, als een kleine batterij een trafowissel een paar jaar uitstelt'],
          why: 'Een batterij helpt als hij op het lokale knelpunt wordt gestuurd: de afnamepiek van een fabriek aftoppen, zon van de middag naar de avond verschuiven, of een trafowissel uitstellen. Laden in de lokale piek of alleen op landelijke prijs sturen werkt averechts.',
        },
        {
          q: 'Waarom kan een netbeheerder niet zelf batterijen bezitten en bedrijven om congestie op te lossen?',
          options: ['De Europese Elektriciteitsrichtlijn verbiedt dat op een paar smalle uitzonderingen na, dus stuurt hij via contracten en prijzen', 'De ACM heeft batterijen voor netbeheerders in de Energiewet voorgeschreven als eigendom van derden', 'Batterijen zijn voor een netbeheerder te duur om ooit rendabel te zijn', 'Een batterij kan technisch geen invoedingscongestie verlichten'],
          answer: 'De Europese Elektriciteitsrichtlijn verbiedt dat op een paar smalle uitzonderingen na, dus stuurt hij via contracten en prijzen',
          why: 'Netbeheerders mogen batterijen volgens de Europese richtlijn (2019/944) op smalle uitzonderingen na niet zelf bezitten of bedrijven. Ze sturen dus via contracten en prijzen, en dan is de vraag wie in het piekuur beslist.',
        },
      ],
      practice: [
        {
          q: 'Zet de stappen van het voorbeeld in volgorde.',
          kind: 'order',
          items: [
            'Het overbelaste vermogen en de duur van het piekvenster bepalen',
            'Toetsen of vermogen en energie van de batterij passen',
            'Afspreken dat de batterij buiten het piekvenster laadt en erin niet handelt',
            'Kijken hoeveel jaar de groei van de piek de batterij nog toereikend laat',
          ],
          why: 'Eerst weet je hoe groot en hoe lang de overbelasting is, dan toets je de batterij, dan maak je de afspraak met de eigenaar, en tot slot kijk je hoe lang de oplossing meegaat.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder. Een manager zegt in een overleg: “Batterijen zijn de oplossing voor congestie, laten we gewoon elke batterij aansluiten die erom vraagt.” Netplanning kijkt ongemakkelijk.',
        ask: 'Wat vraag je om de discussie concreet te maken?',
        model: 'Ik zou vragen: wie stuurt de batterijen in de wachtrij in het lokale piekuur, het net of de markt? Dan: in welke van onze congestiegebieden is het probleem afname en waar invoeding, want daar helpt een batterij heel verschillend. En kunnen we batterijen eerst aansluiten waar ze een contract tekenen dat ze buiten de piekuren houdt?',
        rubric: [
          'Vraagt wie de batterij stuurt in het piekuur',
          'Maakt onderscheid tussen afname- en invoedingscongestie',
          'Koppelt sneller aansluiten aan contractvoorwaarden voor de piekuren',
        ],
      },
      sayIt: 'Leg een collega in 60 seconden uit wanneer een batterij het net helpt en wanneer hij congestie erger maakt.',
      terms: [
        { term: 'MW', def: 'Vermogen: hoe snel een batterij kan laden of ontladen.' },
        { term: 'MWh', def: 'Energie: hoeveel er in een batterij past; MWh / MW geeft de uren op vol vermogen.' },
        { term: 'Peak shaving', def: 'Met een batterij of flexibele belasting de hoogste pieken van een aansluiting aftoppen.' },
        { term: 'Achter de meter', def: 'Aan de kant van de klant van de aansluiting, zodat het verlaagt wat het net ziet.' },
        { term: 'Day-aheadmarkt', def: 'De markt waar vandaag de prijs voor elk uur of kwartier van morgen wordt bepaald.' },
        { term: 'Tijdsduurgebonden transportrecht', def: 'Contract waarin transport maar een deel van de tijd gegarandeerd is: minstens 85% van de uren van een jaar.' },
      ],
    },
    {
      id: 'eng.gridplanning.deferral',
      gist: 'Flex verschuift de datum van verzwaren; dat loont tot het omslagjaar, waarin flex per jaar meer kost dan het uitstel oplevert.',
      title: 'Flex of verzwaren: de waarde van uitstel',
      pre: [
        {
          q: 'Een verzwaring van €8 miljoen kan met flexcontracten twee jaar later. Wat is de belangrijkste winst van dat uitstel?',
          options: ['De verzwaring is daarna helemaal niet meer nodig, voorgoed', 'De ACM betaalt de flexkosten achteraf helemaal aan je terug', 'De kabel wordt in twee jaar goedkoper doordat prijzen dalen', 'Het geld wordt later uitgegeven, en dat scheelt rente'],
          answer: 'Het geld wordt later uitgegeven, en dat scheelt rente',
          why: 'Uitstel verschuift de investering; geld dat je later uitgeeft is vandaag minder waard.',
        },
      ],
      parts: [
        {
          id: 'value',
          title: 'De waarde van uitstel',
          teach: [
            'Flex vervangt verzwaring zelden; het verschuift de datum. De winst is de waarde van uitstel (deferral value): een investering die later komt, kost vandaag minder. Met de discontovoet uit Kostprijs en investeringen: €5 miljoen drie jaar uitstellen bij 4% scheelt zo’n €0,56 miljoen.\n\nVuistregel per jaar: investering maal discontovoet. €8 miljoen een jaar later bij 4% scheelt zo’n €320.000.',
          ],
          ask: ['r0'],
        },
        {
          id: 'cost',
          title: 'Wat flex kost',
          teach: [
            'Daartegenover staan de kosten van flex. Een beschikbaarheidsvergoeding (availability payment) betaalt een klant per kW per jaar om klaar te staan; een activeringsvergoeding (activation payment) betaalt per keer of per MWh dat hij echt schuift.\n\nOp een groeiend knelpunt groeien die kosten elk jaar: meer uren boven de grens en meer MW per uur, zoals de belastingduurkromme laat zien. Het omslagjaar (break-even year) is het jaar waarin flex per jaar meer kost dan het uitstel oplevert. Dan moet de verzwaring er staan.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'risk',
          title: 'Als de flex niet komt',
          teach: [
            'Het risico: flex die niet komt. Een klant die niet terugregelt, of een koude week waarin te weinig flex beschikbaar is. De planner heeft dan een vangnet nodig: een afschakelplan, omschakelen, of een mobiele trafo.\n\nEn flex vraagt werk: contracten, metingen, een congestiedienstverlener (CSP) en een bedrijfsvoeringscentrum dat elke dag voorspelt en afroept (zie Netbedrijf en assetmanagement). Die kosten horen ook in de som.',
          ],
          ask: ['r4'],
        },
        {
          id: 'regulation',
          title: 'De regulering speelt mee',
          teach: [
            'De regulering speelt mee. Onder kostengebaseerde regulering, 2027–2031, krijgen netbeheerders efficiënte kosten terug, of het nu investeringen of flexcontracten zijn (zie Het elektriciteitsnet).\n\nDe ACM schreef in april 2026 dat slimmer benutten de investeringsbehoefte kan verkleinen en dat netbeheerders dat nog te weinig meenemen. Experts discussiëren of flex bij netbeheerders genoeg gewicht krijgt naast de vertrouwde verzwaring.',
          ],
          ask: ['r5'],
        },
        {
          id: 'start',
          title: 'Op tijd beginnen met bouwen',
          teach: [
            'Valkuil: flex als vaste oplossing presenteren terwijl de piek elk jaar groeit, en de verzwaring te laat starten. Bij 5 tot 10 jaar doorlooptijd voor een station moet de bouw beginnen lang voordat het omslagjaar er is.\n\nEen scherpe vraag: “In welk jaar is flex duurder dan bouwen, wanneer moeten we dus starten, en wat doen we als de flex niet komt?”',
          ],
          example: {
            kind: 'faded',
            text: 'Een verzwaring van €8 miljoen kan dit jaar starten. Met flexcontracten kan het knelpunt een tijd overbrugd worden; een jaar uitstel levert zo’n €320.000 op. Geschatte flexkosten: jaar 1 €150.000, jaar 2 €250.000, jaar 3 €400.000, jaar 4 €650.000, omdat de uren boven de grens snel groeien. Discontovoet 4%. Twee jaar uitstel scheelt zo’n €0,60 miljoen, de flex kost daarover contant zo’n €0,38 miljoen: netto zo’n €0,23 miljoen winst.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'Jaar 1 en jaar 2 kosten minder dan een jaar uitstel oplevert; jaar 3 kost meer. Omslag in jaar 3: de verzwaring moet dan klaar zijn.\n\nStart de voorbereiding nu, zodat de verzwaring in jaar 3 echt staat, en leg een vangnet vast voor als de flex niet komt.',
          },
          ask: ['r2', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Twee jaar flex is goedkoper dan nu bouwen. Maar in jaar drie moet die kabel erin liggen, dus we beginnen nu met voorbereiden.”',
      recall: [
        {
          q: 'Een verzwaring van €10 miljoen wordt een jaar uitgesteld bij een discontovoet van 5%. Wat is de beste manier om de winst van dat jaar snel in te schatten?',
          kind: 'best',
          options: ['Als het volledige bedrag, want het geld is een jaar niet uitgegeven', 'Als een paar procent van de investering: investering maal discontovoet', 'Als de jaarkosten van de flex gedeeld door de discontovoet', 'Als niets, want de verzwaring moet er toch komen'],
          answer: 'Als een paar procent van de investering: investering maal discontovoet',
          close: 'Als het volledige bedrag, want het geld is een jaar niet uitgegeven',
          why: 'Een jaar later uitgeven scheelt de rente op het bedrag: investering maal discontovoet, hier zo’n €500.000. Het volledige bedrag scheelt het niet, want de verzwaring komt er alsnog.',
        },
        {
          q: 'Koppel elk begrip aan wat het betekent.',
          kind: 'match',
          pairs: [
            ['Beschikbaarheidsvergoeding', 'Een bedrag per kW per jaar om klaar te staan'],
            ['Activeringsvergoeding', 'Een bedrag per keer of per MWh dat de klant echt schuift'],
            ['Omslagjaar', 'Het jaar waarin flex per jaar meer kost dan het uitstel oplevert'],
          ],
          why: 'Flex kost een vaste vergoeding om klaar te staan en een vergoeding voor het echt schuiven; het omslagjaar is het jaar waarin die kosten het uitstel overtreffen.',
        },
        {
          q: 'Wanneer stopt uitstellen met flex met lonen?',
          options: ['Als de klant met flex een hoger tarief betaalt', 'Als de flex per jaar meer kost dan het uitstel', 'Na precies vijf jaar, volgens de Systeemcode', 'Als de kabel meer dan 80% belast is'],
          answer: 'Als de flex per jaar meer kost dan het uitstel',
          why: 'Vanaf dat omslagjaar is bouwen goedkoper dan blijven schuiven.',
        },
        {
          q: 'Waarom wordt flex op een groeiend knelpunt elk jaar duurder?',
          options: ['Elk jaar zijn er meer uren en MW boven de grens', 'De ACM verhoogt de gereguleerde flexprijs elk jaar een beetje', 'Batterijen slijten en worden elk jaar duurder om te vervangen', 'Klanten worden elk jaar minder flexibel en vragen meer geld'],
          answer: 'Elk jaar zijn er meer uren en MW boven de grens',
          why: 'De belastingduurkromme schuift omhoog, dus er moet vaker en meer geschoven worden.',
        },
        {
          q: 'Wat hoort in het vangnet voor als de flex niet komt? Kies alle juiste.',
          kind: 'all',
          options: ['Het omslagjaar op papier naar achteren schuiven', 'Een afschakelplan', 'Omschakelen via het MS-net', 'De verzwaring uit het plan schrappen', 'Een mobiele trafo'],
          answers: ['Een afschakelplan', 'Omschakelen via het MS-net', 'Een mobiele trafo'],
          why: 'Een klant die niet terugregelt of een koude week met te weinig flex vraagt om een vangnet: een afschakelplan, omschakelen of een mobiele trafo.',
        },
        {
          q: 'Hoe behandelt de kostengebaseerde regulering van 2027 tot 2031 flexcontracten ten opzichte van investeringen?',
          options: ['Flexcontracten krijgen een lager rendement dan verzwaringen', 'Efficiënte kosten krijgt de netbeheerder terug, of het nu investeringen of flexcontracten zijn', 'Investeringen in kabels komen in aanmerking voor vergoeding, flexcontracten niet', 'Flexcontracten moeten uit de winst van de netbeheerder betaald worden'],
          answer: 'Efficiënte kosten krijgt de netbeheerder terug, of het nu investeringen of flexcontracten zijn',
          why: 'Onder kostengebaseerde regulering krijgen netbeheerders efficiënte kosten terug, of het nu investeringen of flexcontracten zijn.',
        },
      ],
      practice: [
        {
          q: 'Flex kost in jaar 3 meer dan het uitstel oplevert, en een verzwaring heeft voorbereiding nodig. Wat is de beste planning?',
          kind: 'best',
          options: ['De verzwaring pas starten in jaar 3, als de flex te duur wordt', 'Nu de voorbereiding starten, zodat de verzwaring in jaar 3 staat, en een vangnet vastleggen', 'De flex verlengen tot de verzwaring niet meer nodig is', 'De verzwaring schrappen, omdat flex goedkoper begon'],
          answer: 'Nu de voorbereiding starten, zodat de verzwaring in jaar 3 staat, en een vangnet vastleggen',
          close: 'De verzwaring pas starten in jaar 3, als de flex te duur wordt',
          why: 'Bouwen duurt lang, dus de voorbereiding moet voor het omslagjaar beginnen. Een vangnet dekt het risico dat de flex niet komt.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder. Een regio heeft drie knelpunten met flexcontracten overbrugd en is daar trots op. Niemand heeft een datum waarop de verzwaringen alsnog moeten starten.',
        ask: 'Welke vragen stel je?',
        model: 'Ik zou per knelpunt vragen hoe de flexkosten en de uren boven de grens zich de komende jaren ontwikkelen, en in welk jaar flex duurder wordt dan bouwen. Dan zou ik terugrekenen met de doorlooptijd: wanneer moet de voorbereiding starten om op tijd te zijn? En ik zou vragen wat er gebeurt in een koude week als de flex niet komt, en wie dat vangnet regelt.',
        rubric: [
          'Vraagt naar het omslagjaar per knelpunt',
          'Rekent met de doorlooptijd terug naar een startdatum',
          'Vraagt naar een vangnet als de flex niet levert',
        ],
      },
      sayIt: 'Leg een financieel directeur in 60 seconden uit waarom flex geld oplevert, maar de verzwaring niet overbodig maakt.',
      terms: [
        { term: 'Waarde van uitstel', def: 'Wat het oplevert om een investering later te doen: het geld wordt later uitgegeven en is vandaag minder waard.' },
        { term: 'Beschikbaarheidsvergoeding', def: 'Een vast bedrag per kW per jaar om flexibel vermogen klaar te houden.' },
        { term: 'Activeringsvergoeding', def: 'Een bedrag per keer of per MWh dat een klant echt zijn gebruik aanpast.' },
        { term: 'Omslagjaar', def: 'Het jaar waarin flex per jaar meer kost dan uitstellen van de verzwaring oplevert.' },
        { term: 'CSP', def: 'Congestion service provider: een partij die het flexibele vermogen van klanten bundelt en aanbiedt voor congestiemanagement.' },
      ],
    },
  ],
};
