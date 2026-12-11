// eng.gridops (Nederlands): netbedrijf en assetmanagement bij een regionale netbeheerder, in vier onderwerpen × vier niveaus: van aanvraag tot aansluiting, werk in het veld, storingen en assetrisico, congestiemanagement in de bedrijfsvoering.
export default {
  lessons: [
    // ── Onderwerp 1: Van aanvraag tot aansluiting ──
    {
      id: 'eng.gridops.request',
      gist: 'Na een complete aanvraag volgt een offerte (kleinverbruik: 10 werkdagen); eenvoudige en middelzware grote aansluitingen krijgen 26 of 52 weken plus regionale wachttijd.',
      title: 'Een aansluiting aanvragen: offerte en termijnen',
      pre: [
        {
          q: 'Een bakkerij vraagt een aansluiting van 3 × 63 A aan, een zuivelfabriek een aansluiting van 2 MVA op middenspanning. Waar hangt het vooral van af welke regels en termijnen gelden?',
          options: ['Of de aansluiting in de stad of op het platteland ligt', 'Het jaarverbruik van de klant in kWh', 'De aansluitgrootte: tot of boven 3 × 80 A', 'De sector waarin de klant actief is'],
          answer: 'De aansluitgrootte: tot of boven 3 × 80 A',
          why: 'Tot en met 3 × 80 A is het kleinverbruik, met eigen termijnen; daarboven is de klant grootverbruiker, met andere termijnen en vaak eerst een capaciteitsvraag.',
        },
      ],
      parts: [
        {
          id: 'size',
          title: 'Klein en groot verbruik',
          teach: [
            'Een aansluiting begint met een aanvraag (request) bij de regionale netbeheerder, zoals Liander, Stedin of Enexis. De eerste splitsing is de grootte. Kleinverbruik gaat tot en met 3 × 80 A en hangt aan de LS-kabel in de straat (laagspanning, 400/230 V).\n\nWie meer vraagt, is grootverbruiker: een eigen kabel uit het netstation of een MS-aansluiting (middenspanning, 10 of 20 kV). Hoe die technisch gebouwd wordt, behandelt de module Transformatoren en kabels; hier gaat het om het proces en de regels.',
          ],
          ask: ['r4'],
        },
        {
          id: 'offer',
          title: 'Offerte en realisatie',
          teach: [
            'Na een complete aanvraag stuurt de netbeheerder een offerte (offer): wat er komt, wat het kost en wanneer. Voor kleinverbruik moet die er volgens de code van de ACM binnen 10 werkdagen zijn; de ACM tikte Enexis in 2025 nog op de vingers voor een offerte die vier maanden duurde.\n\nDe klant accepteert en betaalt, en dan begint de realisatie (realisation): ontwerp, werkvoorbereiding en uitvoering. Een onvolledige aanvraag gaat terug, en dan begint de klok opnieuw.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'term',
          title: 'De aansluittermijn',
          teach: [
            'De aansluittermijn is de tijd die de netbeheerder heeft om te leveren. Tot 21 februari 2025 stond in de Elektriciteitswet een vaste termijn van 18 weken; die is geschrapt omdat volgens het Europese Hof de toezichthouder zulke termijnen moet vaststellen, niet de wetgever. Ook de Energiewet, sinds 1 januari 2026, vraagt alleen een redelijke termijn.\n\nVoor kleinverbruik werkt de ACM aan concrete termijnen; in geschillen nam ze 18 tot 22 weken als vertrekpunt.',
          ],
          ask: ['r2'],
        },
        {
          id: 'large',
          title: 'Termijnen voor grote aansluitingen',
          teach: [
            'Voor grote aansluitingen besloot de ACM in maart 2024 over termijnen; die gelden sinds 1 januari 2025, nu in de Systeemcode elektriciteit (tot 21 februari 2026 de Netcode). Na een analyse van de complexiteit: 26 weken voor eenvoudige klussen, 52 voor middelzware; complexe krijgen maatwerk, een termijn die de netbeheerder onderbouwt.\n\nDaarbovenop mag een regionale wachttijd komen, per kwartaal en per regio bepaald uit de voorraad werk. Die was in 2025 begrensd op 40 weken; die grens zakt met twee weken per jaar, naar 20 weken eind 2034.',
          ],
          ask: ['r0'],
        },
        {
          id: 'capacity',
          title: 'Wachten op werk of capaciteit',
          teach: [
            'Let op twee verschillende dingen: de aansluiting (connection), het fysieke stuk kabel en meter, en transportcapaciteit, het recht om stroom af te nemen of in te voeden. Is er geen transportcapaciteit, dan komt de klant op de wachtrij en schuift de termijn op tot er ruimte is.\n\nVraag in elk gesprek: “Is deze klant aan het wachten op werk, of op capaciteit?” Het antwoord bepaalt wie het kan oplossen.',
          ],
          example: {
            kind: 'worked',
            text: 'Een zuivelfabriek bij Tilburg vraagt een MS-aansluiting van 2 MVA aan. Er is transportcapaciteit in het onderstation. Enexis beoordeelt de klus als middelzwaar: een nieuwe MS-kabel van 1,5 km met een vergunning onder een provinciale weg. Dat geeft 52 weken.\n\nDe regionale wachttijd voor dit kwartaal is 16 weken, omdat de ploegen in die regio vol zitten. Samen is dat een uiterste termijn van 68 weken, ruim een jaar en drie maanden.\n\nDe bakkerij om de hoek, met 3 × 63 A, valt onder kleinverbruik: offerte binnen 10 werkdagen, en een redelijke termijn waarvoor de ACM 18 tot 22 weken als vertrekpunt nam.',
          },
          ask: ['r3', 'r5'],
        },
      ],
      said: 'Wat engineers zeggen: “De offerte is de deur uit, maar die klant wacht niet op ons werk. Hij wacht op transportcapaciteit, en die is er pas na de verzwaring.”',
      recall: [
        {
          q: 'Een grote aansluiting is als eenvoudig beoordeeld en er is transportcapaciteit. Welke uiterste termijn geldt voor de klant?',
          options: ['52 weken, plus de regionale wachttijd van dat kwartaal', '26 weken, waarin de regionale wachttijd al zit', 'Een redelijke termijn, zonder vast aantal weken', '26 weken, plus de regionale wachttijd van dat kwartaal'],
          answer: '26 weken, plus de regionale wachttijd van dat kwartaal',
          why: 'Eenvoudige klussen krijgen 26 weken; de regionale wachttijd van dat kwartaal komt daar bovenop. Middelzware klussen krijgen 52 weken, complexe maatwerk.',
        },
        {
          q: 'Binnen hoeveel tijd moet een netbeheerder een offerte sturen voor een kleinverbruikaansluiting, na een complete aanvraag?',
          options: ['Binnen 18 weken na de aanvraag', 'Binnen 10 werkdagen', 'Binnen een redelijke termijn, zonder grens', 'Binnen 26 weken na de aanvraag'],
          answer: 'Binnen 10 werkdagen',
          why: 'De code van de ACM geeft 10 werkdagen voor de offerte; de 18 weken ging over de hele aansluiting en is in 2025 uit de wet gehaald.',
        },
        {
          q: 'Wat veranderde er op 21 februari 2025 aan de aansluittermijn?',
          options: ['De 18 weken werd 26 weken voor kleinverbruik en 52 voor grootverbruik', 'De termijn bleef 18 weken, maar de ACM mag nu van die termijn afwijken', 'De vaste 18 weken verviel; een redelijke termijn geldt', 'De Energiewet nam de termijn over en maakte er 12 weken van'],
          answer: 'De vaste 18 weken verviel; een redelijke termijn geldt',
          why: 'Volgens het Europese Hof hoort de toezichthouder termijnen vast te stellen; de wettelijke 18 weken verdween, de ACM werkt de invulling uit.',
        },
        {
          q: 'Een grootverbruiker heeft een getekende offerte, maar er is geen transportcapaciteit in zijn gebied. Wat gebeurt er met zijn aansluittermijn?',
          options: ['Die schuift op tot er transportcapaciteit is', 'De netbeheerder krijgt een boete als de aansluittermijn van 52 weken verstrijkt', 'De aansluittermijn vervalt en de klant moet opnieuw aanvragen', 'Die blijft 26 weken, zoals de code voor eenvoudig werk zegt'],
          answer: 'Die schuift op tot er transportcapaciteit is',
          why: 'Zonder transport hoeft de aansluiting niet eerder klaar te zijn dan het transport; de klant staat op de wachtrij.',
        },
        {
          q: 'Welke van deze klanten valt onder kleinverbruik, met de termijnen die daarbij horen?',
          options: ['Een fabriek met een eigen kabel uit het netstation', 'Een winkel met een aansluiting van 3 × 80 A op de LS-kabel in de straat', 'Een datacenter met een MS-aansluiting van 10 kV', 'Een bedrijventerrein met een eigen onderstation'],
          answer: 'Een winkel met een aansluiting van 3 × 80 A op de LS-kabel in de straat',
          why: 'Kleinverbruik gaat tot en met 3 × 80 A en hangt aan de LS-kabel in de straat. Een eigen kabel uit het netstation of een MS-aansluiting is grootverbruik.',
        },
        {
          q: 'Koppel elke term aan wat hij betekent.',
          kind: 'match',
          pairs: [
            ['Kleinverbruik', 'Aansluiting tot en met 3 × 80 A, op de LS-kabel in de straat'],
            ['Grootverbruiker', 'Aansluiting boven 3 × 80 A, met een eigen kabel of op MS'],
            ['Offerte', 'Aanbod met wat er komt, wat het kost en wanneer'],
            ['Regionale wachttijd', 'Extra tijd bovenop de termijn voor grote aansluitingen, per kwartaal en regio'],
          ],
          why: 'De grootte, 3 × 80 A, splitst klein- van grootverbruik. De offerte is het aanbod, en de regionale wachttijd komt alleen bovenop de termijn voor grote aansluitingen.',
        },
      ],
      practice: [
        {
          q: 'Zet de stappen van een aanvraag op volgorde, van eerst naar laatst.',
          kind: 'order',
          items: [
            'De klant dient een complete aanvraag in',
            'De netbeheerder stuurt een offerte',
            'De klant accepteert en betaalt',
            'De realisatie begint: ontwerp, werkvoorbereiding en uitvoering',
          ],
          why: 'Pas na een complete aanvraag volgt de offerte, en pas na acceptatie en betaling begint de realisatie. Een onvolledige aanvraag gaat terug en de klok begint opnieuw.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder aan tafel met het team aansluitingen. Een accountmanager klaagt: “Klanten bellen boos, we halen onze termijnen niet.”',
        ask: 'Wat vraag je eerst?',
        model: 'Over welke klanten gaat het: kleinverbruik of grootverbruik? En wachten ze op ons werk of op transportcapaciteit? Voor wie op werk wacht, wil ik zien welke termijn we beloofden, met welke wachttijd, en waar de weken gaan zitten. Voor wie op capaciteit wacht, is de vraag wanneer de verzwaring klaar is, en of we dat eerlijk communiceren.',
        rubric: [
          'Splitst kleinverbruik en grootverbruik',
          'Scheidt wachten op werk van wachten op transportcapaciteit',
          'Vraagt welke termijn en wachttijd beloofd werden',
        ],
      },
      sayIt: 'Leg een nieuwe collega in 60 seconden uit welke termijnen gelden voor een kleine en een grote aansluiting, en waarom “wachten op capaciteit” iets anders is.',
      terms: [
        { term: 'Kleinverbruik', def: 'Aansluitingen tot 3 × 80 A, op de LS-kabel in de straat.' },
        { term: 'Grootverbruiker', def: 'Een klant met een aansluiting boven 3 × 80 A; in congestiegebieden wachten die op capaciteit.' },
        { term: 'Offerte', def: 'Het aanbod van de netbeheerder na een complete aanvraag: wat er komt, wat het kost en wanneer.' },
        { term: 'Aansluittermijn', def: 'De tijd die een netbeheerder heeft om een aansluiting te leveren: wettelijk een “redelijke termijn”; de vaste 18 weken is in 2025 geschrapt.' },
        { term: 'Regionale wachttijd', def: 'Extra tijd bovenop de aansluittermijn voor grootverbruik, per kwartaal en regio bepaald uit de voorraad werk; maximaal 40 weken in 2025, aflopend naar 20 eind 2034.' },
      ],
    },
    {
      id: 'eng.gridops.chain',
      gist: 'Doorlooptijd is kalendertijd van aanvraag tot werkende aansluiting; kijk naar het wachten, niet alleen naar het werken.',
      title: 'Van aanvraag tot inbedrijfname',
      pre: [
        {
          q: 'Welk deel van de totale doorlooptijd (kalendertijd van aanvraag tot werkende aansluiting) is bij een gewone verzwaring of nieuwe MS-aansluiting echt werk in het veld?',
          options: ['Ongeveer een derde van de doorlooptijd', 'Ruwweg de helft, de rest is wachten', 'Ongeveer een kwart van de doorlooptijd', 'Meestal minder dan 10%'],
          answer: 'Meestal minder dan 10%',
          why: 'Het grootste deel van de doorlooptijd is wachten: op voorbereiding, vergunningen, materiaal en schakelen.',
        },
      ],
      parts: [
        {
          id: 'chain',
          title: 'De keten en de doorlooptijd',
          teach: [
            'De keten: aanvraag, offerte en contract, werkvoorbereiding (ontwerp, schouw ter plaatse, schakelplan), vergunningen (toestemming van de gemeente, en vóór elk graafwerk een KLIC-melding, die laat zien waar andere kabels en leidingen liggen), materiaal, ploegplanning (eigen mensen of aannemer), uitvoering, inbedrijfname, en ten slotte revisie en administratieve afsluiting.\n\nElke stap is vaak een ander team met een ander systeem, en bij elke overdracht gaat informatie verloren.',
            'Doorlooptijd is de kalendertijd van aanvraag tot werkende aansluiting. Bij een verzwaring is dat vaak maanden tot jaren, terwijl het veldwerk dagen kost.\n\nWelke termijn de netbeheerder heeft, zag je in de vorige les: een redelijke termijn voor kleinverbruik, 26 of 52 weken plus regionale wachttijd voor grootverbruik. Die termijn is een plafond; de vraag hier is waarom de keten zo dicht tegen dat plafond aan zit.',
          ],
          ask: ['r4'],
        },
        {
          id: 'wait',
          title: 'Waar de flow breekt',
          teach: [
            'Waar de flow breekt: wachtrijen vóór de werkvoorbereiding, vergunningen die weken tot maanden duren, lange levertijden voor transformatoren en MS-installaties, wachten op een schakelmoment, herstelwerk als data of ontwerp veranderen.\n\nKijk naar het wachten, niet alleen naar het werken. Volg tien orders van begin tot eind en schrijf per stap op hoe lang ze wachtten en hoe lang eraan gewerkt werd. Vaak lopen stappen na elkaar die parallel kunnen.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'ready',
          title: 'De gereedheidscheck',
          teach: [
            'Geef een klus pas vrij voor uitvoering als alles klaar is: ontwerp, vergunning, materiaal, schakelplan en ploeg. Een eenvoudige gereedheidscheck voorkomt dat ploegen bij klussen aankomen die niet kunnen.\n\nDat voelt eerst trager; het maakt de weekplanning betrouwbaar. Experts discussiëren hoe streng je moet zijn: een klus die voor 90% klaar is, is verleidelijk. Vraag: “Welk deel van de klussen komt in één keer door de check?”',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'commission',
          title: 'Inbedrijfname en revisie',
          teach: [
            'Inbedrijfname sluit de lus: testen zoals een isolatietest en een fasecontrole (staan de drie fasen in de goede volgorde?), beveiligingsinstellingen, terugschakelen volgens het plan, en de revisietekeningen in het GIS (de kaartregistratie van het net).\n\nSla die laatste stap over en de volgende klus begint op verkeerde data. Een klassieke fout: de klus is “klaar” voor de ploeg, maar staat maanden open in de administratie.',
          ],
          example: {
            kind: 'worked',
            text: 'Je volgde tien verzwaringsorders. Gemiddelde doorlooptijd: 34 weken. Daarvan 8 weken wachten op werkvoorbereiding, 3 weken voorbereiding, 9 weken vergunning (aangevraagd nadat het ontwerp af is), 13 weken materiaal (besteld nadat de vergunning er is) en 1 week uitvoering.\n\nVergunning en materiaal lopen na elkaar en kosten samen 22 weken. Vraag de vergunning aan en bestel materiaal met lange levertijden zodra het ontwerp vastligt, dan lopen ze parallel. De doorlooptijd wordt 25 weken, zonder dat iemand harder werkt.\n\nHet risico: materiaal besteld voor klussen die afvallen; standaardmateriaal beperkt dat, omdat het naar een andere klus kan. Daarna de 8 weken wachtrij vóór de voorbereiding: worden er te veel klussen tegelijk gestart?',
          },
          ask: ['r2'],
        },
      ],
      said: 'Wat engineers zeggen: “Het ontwerp ligt er sinds maart. We wachten op de gemeente, en daarna heeft de trafo 30 weken levertijd.”',
      recall: [
        {
          q: 'De vergunning duurt 6 weken en het materiaal 14 weken. Beide kunnen starten zodra het ontwerp vastligt. Hoe lang duurt dat stuk van de keten dan?',
          options: ['Zo’n 6 weken, de snelste stap bepaalt het tempo', 'Zo’n 14 weken, de langste stap bepaalt het tempo', 'Zo’n 20 weken, de tijden tellen op', 'Zo’n 10 weken, het gemiddelde van de twee'],
          answer: 'Zo’n 14 weken, de langste stap bepaalt het tempo',
          why: 'Stappen die naast elkaar lopen kosten alleen de tijd van de langste. Pas als ze na elkaar komen, tellen ze op.',
        },
        {
          q: 'Wat voorkomt een gereedheidscheck vóór de uitvoering?',
          options: ['Dat ploegen komen bij klussen die nog niet kunnen', 'Dat klanten te vaak nieuwe aansluitingen aanvragen', 'Dat er vergunningen van de gemeente nodig zijn', 'Dat schakelplannen een tweede controle door een collega krijgen'],
          answer: 'Dat ploegen komen bij klussen die nog niet kunnen',
          why: 'Een klus komt pas in de weekplanning als ontwerp, vergunning, materiaal, schakelplan en ploeg klaar zijn.',
        },
        {
          q: 'Waarom schaadt het overslaan van de revisie latere klussen?',
          options: ['De klant krijgt geen rekening voor de aansluiting', 'De beveiligingsinstellingen raken kwijt uit het relais', 'De volgende klus begint op verkeerde netdata', 'De ploeg wordt niet betaald voor de gewerkte uren'],
          answer: 'De volgende klus begint op verkeerde netdata',
          why: 'Het GIS klopt dan niet meer met wat er in de grond ligt.',
        },
        {
          q: 'Je volgt tien orders. Wat leg je per stap vast?',
          options: ['Kosten en afwijking van de begroting van de stap', 'Wie de stap deed en wanneer die klaar was', 'Einddatum en of de stap op tijd klaar was', 'Wachttijd en werktijd van de order'],
          answer: 'Wachttijd en werktijd van de order',
          why: 'Doorlooptijd is vooral wachten; dat zie je alleen als je het per stap meet.',
        },
        {
          q: 'Zet de grote stappen van de keten op volgorde, van offerte tot afsluiting.',
          kind: 'order',
          items: [
            'Offerte en contract',
            'Werkvoorbereiding: ontwerp, schouw en schakelplan',
            'Vergunningen en materiaal',
            'Uitvoering door de ploeg',
            'Inbedrijfname en revisie',
          ],
          why: 'De keten loopt van offerte en contract via werkvoorbereiding, vergunning en materiaal naar de uitvoering, en sluit met inbedrijfname en revisie.',
        },
      ],
      practice: [
        {
          q: 'Welke dingen moeten klaar zijn voordat een klus wordt vrijgegeven voor uitvoering? Kies alles wat past.',
          kind: 'all',
          options: ['Het ontwerp', 'De revisietekening van deze klus', 'Het materiaal', 'De inbedrijfname van de aansluiting', 'Het goedgekeurde schakelplan'],
          answers: ['Het ontwerp', 'Het materiaal', 'Het goedgekeurde schakelplan'],
          why: 'Ontwerp, vergunning, materiaal, schakelplan en ploeg moeten klaar zijn. De revisietekening en de inbedrijfname komen pas na de uitvoering.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. Het hoofd van een regio zegt: “Onze doorlooptijd voor MS-verzwaringen is 40 weken, we moeten naar 25. Mijn mensen maken al overuren.”',
        ask: 'Wat stel je voor om te ontdekken waar de tijd zit?',
        model: 'Als mensen al hard werken, zit de tijd waarschijnlijk in het wachten. Ik zou voorstellen om met je team tien recente orders te volgen van aanvraag tot inbedrijfname, en per stap de wachttijd en werktijd op te schrijven. Daarna kijken we welke stappen na elkaar lopen maar parallel kunnen, en hoeveel klussen er tegelijk gestart worden.',
        rubric: [
          'Wijst erop dat doorlooptijd vooral wachten is, niet harder werken',
          'Stelt voor echte orders met het team van begin tot eind te volgen',
          'Kijkt naar stappen na elkaar en het aantal gestarte klussen',
        ],
      },
      sayIt: 'Leg een nieuwe consultant in 60 seconden uit welke stappen er zitten tussen de aanvraag van een klant en een werkende aansluiting, en waar het meestal stokt.',
      terms: [
        { term: 'Werkvoorbereiding', def: 'Vergunningen, kaarten, materiaal en planning vóór de uitvoering.' },
        { term: 'KLIC-melding', def: 'Verplichte melding voor je gaat graven, om de ligging van kabels en leidingen op te vragen.' },
        { term: 'Doorlooptijd', def: 'Kalendertijd van aanvraag tot werkende aansluiting, inclusief wachten.' },
        { term: 'Gereedheidscheck', def: 'Controle dat ontwerp, vergunning, materiaal, schakelplan en ploeg klaar zijn voordat een klus gepland wordt.' },
        { term: 'Inbedrijfname', def: 'Een nieuw of gerepareerd deel testen en in bedrijf schakelen.' },
      ],
    },
    {
      id: 'eng.gridops.data',
      gist: 'Elke fout in de netregistratie kost dagen; sluit een klus pas als de revisietekeningen verwerkt zijn.',
      title: 'Netdata en digital twins',
      pre: [
        {
          q: 'Welk deel van het net van een netbeheerder wordt het minst gemeten?',
          options: ['De HS/MS-onderstations van het net', 'De MS-kabels die uit het onderstation vertrekken', 'De grootverbruikersaansluitingen op het MS-net', 'Het LS-net in de straat'],
          answer: 'Het LS-net in de straat',
          why: 'Onderstations worden gemeten; de meeste laagspanningskabels (LS) en netstations hadden lang geen meting.',
        },
      ],
      parts: [
        {
          id: 'kinds',
          title: 'Drie soorten data',
          teach: [
            'Drie soorten data. Registratie: wat ligt waar, vastgelegd in het GIS, de registratie van het net op kaart: kabeltracés, kabeltypen, moffen (joints, de verbindingen tussen kabelstukken), stations en aansluitingen. Conditiedata: inspecties, metingen van partiële ontladingen (piepkleine vonkjes in verouderende isolatie), olieanalyse van transformatoren, storingshistorie. Belasting: metingen in onderstations, steeds vaker in MS- en LS-stations, en slimmemeterdata.\n\nRegistratie voedt ontwerp, conditie voedt vervanging, belasting voedt capaciteitsbesluiten.',
          ],
          ask: ['r4'],
        },
        {
          id: 'errors',
          title: 'Wat een GIS-fout kost',
          teach: [
            'De registratie is in decennia opgebouwd, deels uit papieren tekeningen. Typische fouten: kabeltype onbekend, een mof die niet geregistreerd is, een verkeerd tracé, een huis aan de verkeerde LS-kabel.\n\nDan moet de ontwerper ter plaatse kijken, vindt de graafploeg verrassingen en wordt het schakelplan herschreven. Elke verrassing kost dagen, en planners leren op elke klus speling te zetten. Je hoort het zo: “GIS zegt GPLK, de ploeg vond XLPE”: het register toont de oude kabel met papier en olie, in de grond ligt het nieuwere kunststof type.',
          ],
          ask: ['r1'],
        },
        {
          id: 'asbuilt',
          title: 'De revisielus',
          teach: [
            'De lus die het erger maakt: na elke klus levert de ploeg revisietekeningen in, die laten zien wat er echt is gelegd. Komen die laat of onvolledig binnen, dan wordt het GIS met elke klus slechter, en de revisieachterstand wordt een verborgen wachtrij.\n\nLos het op bij de bron: maak revisie eenvoudig, met foto’s en een app, en sluit een klus pas als de tekeningen verwerkt zijn. Vraag: “Hoeveel weken revisiewerk ligt er te wachten?”',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'twin',
          title: 'Digital twin en topologie',
          teach: [
            'Een digital twin is een verbonden rekenmodel van het net, topologie plus assetdata plus gemeten belasting, waarmee je belastingen berekent en schakelacties of nieuwe aansluitingen simuleert. Topologie is wat met wat verbonden is: welk huis aan welke kabel, welke kabel aan welk station.\n\nEen twin is zo goed als zijn topologie. Eén die rust op LS-aansluitingen die voor 85% kloppen, geeft voor hele straten verkeerde antwoorden over congestie.',
          ],
          ask: ['r2'],
        },
        {
          id: 'clean',
          title: 'Opschonen of repareren',
          teach: [
            'Experts discussiëren of je data in één groot project opschoont of repareert waar het pijn doet. Grote opschoonacties vervallen weer als de instroom niet klopt.\n\nSlimme meters kunnen laten zien welk huis aan welke kabel hangt, maar privacyregels beperken hoe netbeheerders die data mogen gebruiken, dus vaak per straat of station. Vraag: “Hoe compleet is de topologie, en hoe weten jullie dat?”',
          ],
          example: {
            kind: 'faded',
            text: 'Een regio bereidt 1.000 klussen per jaar voor. Bij 25% loopt de werkvoorbereider tegen een datafout aan die een extra bezoek ter plaatse vraagt: een halve dag tijd van de werkvoorbereider en zo’n week vertraging.\n\nHet management stelt een project van twee jaar voor om alle GIS-data op te schonen.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'Dat zijn 250 klussen per jaar: samen zo’n 125 dagen werkvoorbereiding, meer dan een halve voltijder, plus 250 klusweken vertraging. Het oplossen waard, maar niet blind.\n\nNeem de laatste 50 klussen met een datafout en sorteer de fouten per type: is het vooral LS-topologie, kabeltypen, of ontbrekende moffen? Los eerst de grootste één of twee op, daar waar ze gebruikt worden. Kijk ook naar de revisieachterstand: als tekeningen maanden liggen, is elke opschoning binnen een jaar weer weg.',
          },
          ask: ['r3'],
        },
      ],
      said: 'Wat engineers zeggen: “GIS zegt GPLK, de ploeg vond XLPE en een mof die niemand had geregistreerd. Schakelplan kan opnieuw.”',
      recall: [
        {
          q: 'Een ploeg heeft een mof vervangen en trof een ander kabeltype aan dan het GIS toonde. Wat moet er aan het eind van de klus gebeuren, zodat de volgende ontwerper niet verrast wordt?',
          options: ['Het schakelplan door een collega laten controleren', 'De kabel opnemen in de eerstvolgende inspectieronde', 'De netbelasting op deze kabel opnieuw doorrekenen', 'De registratie bijwerken met wat er echt is gebouwd'],
          answer: 'De registratie bijwerken met wat er echt is gebouwd',
          why: 'Zonder revisie maakt elke klus het GIS een beetje meer fout.',
        },
        {
          q: 'Een werkvoorbereider ziet vlak voor de uitvoering dat het GIS een ander kabeltype toont dan er in de grond ligt. Wat is daarvan meestal het gevolg voor de klus?',
          options: ['De klus wordt geannuleerd en de werkvoorbereiding begint opnieuw', 'Het ontwerp en het schakelplan moeten opnieuw, en de klus schuift dagen op', 'De netbeheerder moet de vergunning opnieuw aanvragen', 'De kabel wordt uit voorzorg vervangen'],
          answer: 'Het ontwerp en het schakelplan moeten opnieuw, en de klus schuift dagen op',
          why: 'Een ander kabeltype of tracé betekent opnieuw kijken ter plaatse, het ontwerp en het schakelplan aanpassen en de ploeg opnieuw plannen: dat kost dagen.',
        },
        {
          q: 'Een digital twin geeft voor een hele straat een congestieantwoord dat de ploeg in het veld niet herkent. Wat is de meest waarschijnlijke oorzaak?',
          options: ['De topologie of aansluitingen in het model kloppen niet', 'De metingen in het model zijn een kwartier oud en dus onbruikbaar', 'De rekenmethode is minder nauwkeurig dan handmatig rekenen', 'Het model is te gedetailleerd en rekent daardoor onbetrouwbaar'],
          answer: 'De topologie of aansluitingen in het model kloppen niet',
          why: 'Hangen huizen in het model aan de verkeerde kabel, dan kloppen de berekende belastingen niet.',
        },
        {
          q: 'Wat is de beste eerste stap om de datakwaliteit voor de planning te verbeteren?',
          options: ['De GIS-data in twee jaar tijd regio voor regio opschonen', 'Een nieuw GIS-systeem kopen en de data overzetten', 'De fouten met het meeste herstelwerk bij de bron oplossen', 'Ploegen de data ter plaatse laten nalopen voordat ze gaan graven'],
          answer: 'De fouten met het meeste herstelwerk bij de bron oplossen',
          why: 'Gerichte reparaties plus een goede instroom winnen het van een grote opschoning die weer vervalt.',
        },
        {
          q: 'Koppel elk soort data aan waar het voor dient.',
          kind: 'match',
          pairs: [
            ['Registratie in het GIS', 'Voedt het ontwerp van een klus'],
            ['Conditiedata', 'Voedt de keuze wat vervangen wordt'],
            ['Belasting', 'Voedt besluiten over capaciteit'],
          ],
          why: 'Registratie voedt het ontwerp, conditiedata voedt vervanging en belasting voedt besluiten over capaciteit.',
        },
      ],
      practice: [
        {
          q: 'Wat helpt om het GIS na een klus op orde te houden? Kies alles wat past.',
          kind: 'all',
          options: ['De tekeningen een kwartaal laten liggen en dan in één keer verwerken', 'Revisie eenvoudig maken, met foto’s en een app', 'Ploegen hun eigen tekeningen laten bijhouden buiten het GIS', 'Een klus pas sluiten als de tekeningen verwerkt zijn'],
          answers: ['Revisie eenvoudig maken, met foto’s en een app', 'Een klus pas sluiten als de tekeningen verwerkt zijn'],
          why: 'Maak revisie makkelijk en sluit een klus pas als de tekeningen verwerkt zijn. Tekeningen laten liggen of buiten het GIS bijhouden maakt de registratie met elke klus slechter.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder en helpt de werkvoorbereiding versnellen: van een ontwerp een klus maken die ploegen kunnen bouwen. De werkvoorbereiders zeggen: “De helft van onze tijd gaat op aan data checken.”',
        ask: 'Wat vraag of doe je eerst?',
        model: 'Ik zou met ze twintig recente klussen doorlopen: wat checkten ze, wat bleek fout, en hoe lang kostte het? Daarna vraag ik hoe groot de revisieachterstand is en wie eigenaar is van het corrigeren van het GIS. Dan weten we of het probleem oude data is, nieuwe data die fout binnenkomt, of allebei.',
        rubric: [
          'Maakt van “de helft van onze tijd” een steekproef van echte klussen',
          'Vraagt naar de revisieachterstand en de instroom van nieuwe fouten',
          'Vraagt wie eigenaar is van het corrigeren van de data',
        ],
      },
      sayIt: 'Leg een klantmanager in 60 seconden uit waarom slechte netdata de planning bij een netbeheerder vertraagt.',
      terms: [
        { term: 'GIS', def: 'De registratie van het net op kaart: tracés, typen, moffen, stations en aansluitingen.' },
        { term: 'Conditiedata', def: 'Inspecties, metingen en storingshistorie die laten zien hoe gezond een asset is.' },
        { term: 'Revisie', def: 'Na een klus vastleggen wat er echt is aangelegd, zodat de registratie klopt.' },
        { term: 'Revisieachterstand', def: 'Ingeleverde revisietekeningen die nog niet in het GIS verwerkt zijn: een verborgen wachtrij die de data slechter maakt.' },
        { term: 'Digital twin', def: 'Een verbonden model van het net en de belasting, om mee te rekenen en te simuleren.' },
        { term: 'Topologie', def: 'Wat in het net met wat verbonden is: welk huis aan welke kabel, welke kabel aan welk station.' },
      ],
    },
    {
      id: 'eng.gridops.promise',
      gist: 'Voor de werkvoorraad geldt doorlooptijd = werkvoorraad / doorstroom; beloof een datum op gemeten doorstroom, niet op hoop.',
      title: 'Werkvoorraad en eerlijke datums',
      pre: [
        {
          q: 'Een aansluitafdeling heeft 1.200 orders onderhanden en maakt er 60 per week af. Hoe lang wacht een nieuwe order ongeveer, als de volgorde van binnenkomst geldt?',
          options: ['Ongeveer 2 weken', 'Ongeveer 6 weken', 'Ongeveer 20 weken', 'Ongeveer 60 weken'],
          answer: 'Ongeveer 20 weken',
          why: 'Bij 60 per week afgerond betekent een voorraad van 1.200 orders dat een nieuwe order zo’n 20 weken wacht: de doorlooptijd is de werkvoorraad gedeeld door wat er per week afkomt.',
        },
      ],
      parts: [
        {
          id: 'queues',
          title: 'Twee wachtrijen',
          teach: [
            'Bij een netbeheerder wachten klanten in twee verschillende rijen. De wachtrij voor transportcapaciteit: wie wacht tot het net ruimte heeft. En de werkvoorraad (work stock): klussen die wel mogen, maar wachten op voorbereiding, ploegen of materiaal.\n\nDe eerste los je op met verzwaren en congestiemanagement, de tweede met flow. Wie ze op één hoop gooit, belooft datums die nergens op slaan.',
          ],
          ask: ['r1'],
        },
        {
          id: 'little',
          title: 'Instroom, doorstroom en doorlooptijd',
          teach: [
            'Voor de werkvoorraad geldt de wet van Little: gemiddelde doorlooptijd = werkvoorraad / doorstroom (throughput), het aantal orders dat per week afkomt. De module Capaciteit en flow werkt die uit.\n\nDe les voor de planning: zolang de instroom (inflow), het aantal nieuwe orders per week, groter is dan de doorstroom, groeit de voorraad en daarmee de doorlooptijd. Harder werken helpt even; de verhouding tussen instroom en doorstroom beslist.',
          ],
          ask: ['r0', 'r2'],
        },
        {
          id: 'date',
          title: 'Een eerlijke datum',
          teach: [
            'Een datum belooft je op gemeten doorstroom, niet op hoop. Kijk hoe lang vergelijkbare orders de afgelopen kwartalen echt duurden en noem een datum die je in zo’n acht op de tien gevallen haalt. Leverbetrouwbaarheid, het deel van de toegezegde datums dat gehaald wordt, zegt klanten meer dan een snelle belofte.\n\nDe regionale wachttijd in de Systeemcode werkt hetzelfde: per kwartaal bepaald uit de voorraad werk in die regio.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'failure',
          title: 'Faalvraag',
          teach: [
            'Faalvraag (failure demand) is vraag die ontstaat doordat iets eerder misging: “Waar blijft mijn aansluiting?”, een onvolledige aanvraag die terugkomt, een datum die opnieuw moet. Bij veel aansluitafdelingen is dat een groot deel van de telefoontjes en mails.\n\nElke faalvraag kost tijd die niet naar echte orders gaat. Een eerlijke datum en een status die de klant zelf kan zien, halen veel van die vraag weg.',
          ],
          ask: ['r4'],
        },
        {
          id: 'sequence',
          title: 'Volgorde en te veel starten',
          teach: [
            'Waar experts over discussiëren: welke volgorde in de werkvoorraad? De wachtrij voor capaciteit volgt de ACM-regels voor maatschappelijk prioriteren; binnen de werkvoorraad heeft de netbeheerder meer ruimte, maar moet hij klanten gelijk behandelen.\n\nEen typische fout: te veel orders tegelijk starten om iedereen het gevoel te geven dat er iets gebeurt. Vraag: “Hoeveel orders starten we per week, en hoeveel maken we er af?”',
          ],
          example: {
            kind: 'faded',
            text: 'Een regio van Stedin heeft 1.320 aansluitorders in de werkvoorraad en maakt er 60 per week af. Er komen 70 per week binnen. Het verkoopteam belooft nieuwe klanten 18 weken.\n\nDe leverbetrouwbaarheid is gezakt naar 40%, en een kwart van de telefoontjes gaat over “waar blijft mijn aansluiting?”.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'De doorlooptijd is nu 22 weken, dus 18 weken beloven is een belofte die je bijna nooit haalt. En de voorraad groeit met 10 orders per week: over een kwartaal is hij 1.450, en dan is de doorlooptijd zo’n 24 weken.\n\nStap één: beloof op gemeten doorlooptijd, en laat de klant de status zien. Dat haalt faalvraag weg en geeft tijd terug. Stap twee: vergroot de doorstroom waar de bottleneck zit, of het nu werkvoorbereiding of ploegen zijn. Stap drie: start niet meer orders dan je afmaakt.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “We beloven 18 weken, maar de voorraad zegt 22. Dan bellen ze ons over vier maanden toch weer.”',
      recall: [
        {
          q: 'Een afdeling houdt zijn werkvoorraad gelijk, maar de doorstroom verdubbelt na een betere werkvoorbereiding. Wat gebeurt er volgens de wet van Little met de gemiddelde doorlooptijd?',
          options: ['Die verdubbelt, want meer werk afmaken kost meer tijd', 'Die blijft gelijk, want de voorraad is niet veranderd', 'Die halveert, want dezelfde voorraad is twee keer zo snel weg', 'Die daalt met een kwart, doordat ploegen bijleren'],
          answer: 'Die halveert, want dezelfde voorraad is twee keer zo snel weg',
          why: 'Doorlooptijd is voorraad gedeeld door doorstroom. Bij gelijke voorraad en dubbele doorstroom halveert de doorlooptijd.',
        },
        {
          q: 'Een klant heeft een getekende offerte en zijn aansluiting is als eenvoudig beoordeeld, maar er is geen transportcapaciteit in het gebied. In welke rij staat hij?',
          options: ['De werkvoorraad van de ploegen in de regio', 'De wachtrij voor transportcapaciteit', 'De rij klanten met een onvolledige aanvraag', 'De rij aanvragen die op een offerte wacht'],
          answer: 'De wachtrij voor transportcapaciteit',
          why: 'Wie op capaciteit wacht, wacht op verzwaring of congestiemanagement; meer ploegen helpen hem niet direct.',
        },
        {
          q: 'De instroom is al maanden 55 orders per week, de doorstroom 50. Wat gebeurt er met de doorlooptijd?',
          options: ['Die blijft gelijk, de ploegen houden het bij', 'Die daalt langzaam doordat ploegen leren', 'Die groeit zolang dat zo blijft', 'Die hangt af van de capaciteitswachtrij, niet van de voorraad'],
          answer: 'Die groeit zolang dat zo blijft',
          why: 'De voorraad groeit met 5 per week, en volgens Little groeit de doorlooptijd mee.',
        },
        {
          q: 'Een accountmanager wil een klant een datum geven voor zijn aansluitorder. Waar baseer je een eerlijke datum op?',
          options: ['De gemeten doorlooptijd van vergelijkbare orders', 'De oude wettelijke termijn van 18 weken', 'De datum die de klant zegt nodig te hebben', 'De snelste order van vorig jaar'],
          answer: 'De gemeten doorlooptijd van vergelijkbare orders',
          why: 'Gemeten doorstroom zegt wat je echt haalt; een datum die je zelden haalt, levert alleen faalvraag op.',
        },
        {
          q: 'Welke van deze telefoontjes en mails komen voort uit iets dat eerder misging? Kies alles wat past.',
          kind: 'all',
          options: ['Een klant die een zwaardere aansluiting aanvraagt', '“Waar blijft mijn aansluiting?”', 'Een klant die zijn aansluiting naar een nieuw adres wil verplaatsen', 'Een onvolledige aanvraag die terugkomt', 'Een datum die opnieuw moet worden gegeven'],
          answers: ['“Waar blijft mijn aansluiting?”', 'Een onvolledige aanvraag die terugkomt', 'Een datum die opnieuw moet worden gegeven'],
          why: 'Faalvraag ontstaat doordat iets eerder misging: een gemiste datum, een onvolledige aanvraag, een klant die moet navragen. Een nieuwe aanvraag of een verhuisverzoek is gewone vraag.',
        },
        {
          q: 'Binnen de werkvoorraad kiest de netbeheerder zelf de volgorde van klussen. Wat beperkt die keuze?',
          options: ['Hij moet de ACM-regels voor maatschappelijk prioriteren volgen, net als bij de wachtrij', 'Hij moet klanten gelijk behandelen, maar heeft meer ruimte dan bij de wachtrij', 'Hij moet de klussen strikt op volgorde van binnenkomst doen', 'Hij mag vrij kiezen, ook voor de klant die het hardst belt'],
          answer: 'Hij moet klanten gelijk behandelen, maar heeft meer ruimte dan bij de wachtrij',
          why: 'De wachtrij voor capaciteit volgt de ACM-regels voor maatschappelijk prioriteren. In de werkvoorraad heeft de netbeheerder meer ruimte, maar hij moet klanten gelijk behandelen.',
        },
      ],
      practice: [
        {
          q: 'Zet de stappen voor een eerlijke datum op volgorde.',
          kind: 'order',
          items: [
            'Kijk hoe lang vergelijkbare orders de afgelopen kwartalen echt duurden',
            'Noem een datum die je in zo’n acht op de tien gevallen haalt',
            'Laat de klant de status van zijn order zelf zien',
            'Meet achteraf hoeveel van de toegezegde datums gehaald zijn',
          ],
          why: 'Een datum baseer je op gemeten doorlooptijd, liefst met een status die de klant zelf ziet. Achteraf meet je de leverbetrouwbaarheid, zodat je ervan leert.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. De directeur klantenservice wil een campagne: “Binnen 18 weken aangesloten!” De werkvoorraad is 22 weken en groeit.',
        ask: 'Wat zeg je?',
        model: 'Ik snap de wens, maar met deze voorraad halen we 18 weken bijna nooit, en elke gemiste belofte komt terug als telefoontje. Ik zou eerst instroom en doorstroom gelijk trekken en de datum baseren op wat we meten. Wat kunnen we per week afmaken, waar zit de bottleneck, en kunnen klanten hun status zelf zien?',
        rubric: [
          'Rekent de belofte na tegen werkvoorraad en doorstroom',
          'Noemt faalvraag als gevolg van gemiste beloftes',
          'Stelt voor datums te baseren op gemeten doorlooptijd en de bottleneck aan te pakken',
        ],
      },
      sayIt: 'Leg een accountmanager in 60 seconden uit waarom een klant op capaciteit en een klant in de werkvoorraad een ander verhaal krijgen, en hoe je een eerlijke datum noemt.',
      terms: [
        { term: 'Werkvoorraad', def: 'Klussen die mogen worden uitgevoerd maar wachten op voorbereiding, ploegen of materiaal.' },
        { term: 'Instroom', def: 'Het aantal nieuwe orders per week of kwartaal.' },
        { term: 'Wet van Little', def: 'Doorlooptijd = WIP / throughput, gemiddeld genomen.' },
        { term: 'Leverbetrouwbaarheid', def: 'Het deel van de toegezegde datums dat gehaald wordt.' },
        { term: 'Faalvraag', def: 'Vraag die ontstaat doordat iets eerder misging, zoals “waar blijft mijn aansluiting?”.' },
      ],
    },

    // ── Onderwerp 2: Werk in het veld ──
    {
      id: 'eng.gridops.workload',
      gist: 'Als het werk de capaciteit overstijgt, is de vraag niet of werk wacht maar welk: veiligheid en wettelijke plichten gaan voor.',
      title: 'De opgave van de energietransitie',
      pre: [
        {
          q: 'Nederlandse netbeheerders verhogen hun investeringen snel. Wat beperkt meestal hoeveel werk er echt gebeurt?',
          options: ['Geld, de budgetten zijn te klein', 'Monteurs en werkvoorbereiders', 'Te weinig vraag van klanten', 'Goedkeuring van plannen door de ACM'],
          answer: 'Monteurs en werkvoorbereiders',
          why: 'De budgetten zijn harder gegroeid dan het aantal gekwalificeerde mensen dat het werk kan voorbereiden en bouwen.',
        },
      ],
      parts: [
        {
          id: 'scale',
          title: 'Opgave en tekort aan mensen',
          teach: [
            'Warmtepompen, elektrische auto’s, zonnepanelen en de elektrificatie van de industrie betekenen dat veel wijken en MS-strengen (kabelroutes uit een onderstation) verzwaring nodig hebben: een zwaardere kabel, een extra transformator of een nieuw station. Dat komt bovenop nieuwe aansluitingen en het vervangen van oude assets.\n\nDe investeringsplannen van eind 2025 gaan tot zo’n 15 miljard euro per jaar, maar ruim 400 van de ruim 900 grotere projecten lopen al later dan gepland. Geld is zelden de grens; mensen wel.',
            'Netbeheer Nederland schat dat netbeheerders en aannemers tot 2030 zo’n 30.000 technici extra nodig hebben; met een opschalingsplan (eind 2025) willen ze er 5.000 extra werven. De cijfers verschillen per bron, de richting niet.\n\nIntussen is er in veel regio’s netcongestie: op piekmomenten zou het net meer moeten dragen dan veilig kan. Grote nieuwe of grotere aansluitingen komen dan op een wachtrij voor transportcapaciteit, tot de verzwaring klaar is.',
          ],
          ask: ['r4'],
        },
        {
          id: 'priority',
          title: 'Wat eerst als het niet past',
          teach: [
            'Als het werk de capaciteit overstijgt, is de vraag niet of werk wacht, maar welk. Veiligheid en wettelijke plichten eerst.\n\nVoor de wachtrij geldt standaard: wie eerst komt, eerst maalt. Met maatschappelijk prioriteren mogen projecten die congestie verlichten voor, dan veiligheid (zoals ziekenhuizen, hulpdiensten en defensie), dan basisbehoeften (zoals wonen en onderwijs). De rechter vernietigde het eerste kader in maart 2025; het herziene kader houdt die volgorde, en sinds 1 juli 2026 is er één wachtrij voor klein- en grootverbruik.',
          ],
          ask: ['r3', 'r0'],
        },
        {
          id: 'bundling',
          title: 'Bundelen in één straat',
          teach: [
            'Bundelen: open een straat één keer en doe alles erin: LS-verzwaring, nieuwe aansluitingen, oude kabel vervangen, soms ook gasleidingen en werk van de gemeente.\n\nDat scheelt graven, schakelen, vergunningen en overlast voor bewoners. De prijs is meer afstemming en een langere aanloop om iedereen op één lijn te krijgen. Een typische fout: de vergunning van één partij is te laat en de hele bundel wacht.',
          ],
          ask: ['r1'],
        },
        {
          id: 'standard',
          title: 'Standaardontwerpen en handwerktijd',
          teach: [
            'Een standaardontwerp is een vast ontwerp voor een veelvoorkomend geval: een standaard MS-station, standaard LS-uitleg, standaard schakelplannen. Minder ontwerp per klus, snellere controle, eenvoudiger opleiden, inkoop in bulk.\n\nEngineers zeggen dat elke situatie anders is. Het antwoord: een standaard voor de 80%, een duidelijke route voor uitzonderingen. En let op de handwerktijd: als 50% van de dag van een monteur echt werk is en dat stijgt naar 60%, krijg je 20% meer output.',
          ],
          example: {
            kind: 'worked',
            text: 'Een regio heeft 120 monteurs met elk 1.300 productieve uren per jaar. Het portfolio voor volgend jaar vraagt 210.000 uur. De regiodirecteur wil alle congestieprojecten dit jaar starten.\n\nDe capaciteit is 156.000 uur. Dat is 54.000 uur te weinig, zo’n 26% van de vraag.\n\nDe hefbomen: handwerktijd van 50% naar 60% van de dag geeft 20% meer, zo’n 31.000 uur. Bundelen en standaardontwerpen schelen misschien nog 10% op het verzwaringswerk. Ook dan blijft er een gat, dus de directeur moet openlijk kiezen, met de prioriteitsregels, welke projecten volgend jaar starten, en klanten eerlijk informeren. Alles starten betekent weinig afmaken.',
          },
          ask: ['r2', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Dit lossen we niet op met werven alleen. Als we die straat openleggen, doen we alles in één keer.”',
      recall: [
        {
          q: 'Een regio start alle congestieprojecten tegelijk, terwijl de monteursuren tekortschieten. Wat is daarvan het meest waarschijnlijke gevolg?',
          options: ['Het werk komt sneller klaar, omdat monteurs meer tegelijk doen', 'De prioriteitsregels vervallen, omdat er geen keuze meer nodig is', 'Er wordt weinig afgemaakt: veel is gestart, maar niets komt snel klaar', 'Het werk wordt goedkoper door de bundeling'],
          answer: 'Er wordt weinig afgemaakt: veel is gestart, maar niets komt snel klaar',
          why: 'Starten is niet afmaken. Zijn er te weinig uren, dan blijft veel half liggen; kiezen welke projecten volgend jaar starten, met de prioriteitsregels, levert meer af.',
        },
        {
          q: 'Wat is de belangrijkste prijs van bundelen in één straat?',
          options: ['Hogere materiaalkosten, omdat het materiaal tegelijk wordt ingekocht', 'Meer afstemming en een langere aanloop', 'Meer onderbrekingen voor klanten', 'Het botst met de veiligheidsregels'],
          answer: 'Meer afstemming en een langere aanloop',
          why: 'Meerdere partijen op één lijn krijgen kost tijd, maar scheelt graven, schakelen en overlast.',
        },
        {
          q: 'Engineers zeggen dat elke situatie anders is, dus standaardontwerpen werken niet. Wat is het beste antwoord?',
          options: ['Maak van ieder ontwerp een standaardontwerp, ook van uitzonderingen', 'Laat standaarden los in complexe stedelijke gebieden en op het platteland', 'Laat iedere regio zijn eigen standaarden kiezen', 'Een standaard voor de 80%, een route voor uitzonderingen'],
          answer: 'Een standaard voor de 80%, een route voor uitzonderingen',
          why: 'De meeste klussen lijken op elkaar; uitzonderingen krijgen een eigen pad in plaats van de standaard te blokkeren.',
        },
        {
          q: 'Waarom maak je prioriteitsregels expliciet als het werk de capaciteit overstijgt?',
          options: ['Zodat keuzes niet naar wie het hardst duwt gaan', 'Omdat het de totale hoeveelheid werk in de regio verkleint', 'Zodat monteurs zelf hun klussen per week kiezen', 'Omdat klanten dan niet meer klagen bij de netbeheerder'],
          answer: 'Zodat keuzes niet naar wie het hardst duwt gaan',
          why: 'Er wacht hoe dan ook iets; expliciete regels beslissen wat, op een manier die je kunt uitleggen.',
        },
        {
          q: 'Welke ontwikkelingen vragen om meer verzwaring en nieuwe aansluitingen op het net? Kies alles wat past.',
          kind: 'all',
          options: ['Meer warmtepompen in woonwijken', 'Een daling van het aantal nieuwe aansluitingen', 'Meer elektrische auto’s en laadpleinen', 'Elektrificatie van de industrie'],
          answers: ['Meer warmtepompen in woonwijken', 'Meer elektrische auto’s en laadpleinen', 'Elektrificatie van de industrie'],
          why: 'Warmtepompen, elektrische auto’s, zonnepanelen en de elektrificatie van de industrie vragen allemaal om meer net. Een dalend aantal nieuwe aansluitingen zou het werk juist verkleinen, maar dat is niet wat er gebeurt.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke hefboom aan wat hij oplevert.',
          kind: 'match',
          pairs: [
            ['Bundelen', 'Eén keer graven, schakelen en vergunnen'],
            ['Standaardontwerp', 'Minder ontwerpwerk per klus en snellere controle'],
            ['Meer handwerktijd', 'Meer werk met dezelfde mensen'],
            ['Prioriteitsregels', 'Een uitlegbare keuze welk werk moet wachten'],
          ],
          why: 'Elke hefboom pakt een ander stuk van het tekort aan: bundelen scheelt graven en schakelen, standaarden scheelt ontwerp, handwerktijd levert output, en prioriteitsregels leggen uit wat er wacht.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. Een regiomanager zegt: “De directie wil alle congestieprojecten dit jaar gestart hebben. Kun jij ons helpen dat te plannen?”',
        ask: 'Wat vraag je?',
        model: 'Graag. Eerst: hoeveel uur van monteurs en werkvoorbereiders vragen deze projecten, en hoeveel hebben we als storingen en aansluitingen gedekt zijn? Welke prioriteitsregels gelden als het niet past? En welke projecten liggen in dezelfde gebieden, zodat we kunnen bundelen en standaardontwerpen gebruiken?',
        rubric: [
          'Vergelijkt de benodigde uren met de beschikbare capaciteit',
          'Vraagt naar de prioriteitsregels als het niet past',
          'Zoekt naar bundelen en standaardontwerpen',
        ],
      },
      sayIt: 'Leg een vriend in 60 seconden uit waarom netbeheerders niet gewoon iedereen sneller kunnen aansluiten.',
      terms: [
        { term: 'Verzwaring', def: 'Het net sterker maken: een zwaardere kabel, een extra trafo of een nieuw station.' },
        { term: 'Netcongestie', def: 'Op piekmomenten is de vraag naar transport groter dan het net veilig kan dragen.' },
        { term: 'Wachtrij', def: 'De lijst klanten die wachten op transportcapaciteit, standaard op volgorde van binnenkomst.' },
        { term: 'Maatschappelijk prioriteren', def: 'Regels van de ACM waarmee netbeheerders maatschappelijk belangrijke projecten voorrang geven in de wachtrij.' },
        { term: 'Bundelen', def: 'Meerdere klussen in één straat of onderbreking combineren, zodat je één keer graaft en schakelt.' },
        { term: 'Standaardontwerp', def: 'Een vast ontwerp voor een veelvoorkomende situatie, zodat een klus weinig ontwerpwerk vraagt.' },
      ],
    },
    {
      id: 'eng.gridops.switching',
      gist: 'Een schakelplan is een stap-voor-stap-script in vaste volgorde, volgens de vijf veiligheidsregels: vrijschakelen, beveiligen tegen herinschakelen, spanningsloosheid vaststellen, aarden en kortsluiten, afschermen.',
      title: 'Schakelplannen',
      pre: [
        {
          q: 'Wat is bij gepland werk op het MS-net vaak het schaarste middel?',
          options: ['Kabel en moffen uit het centrale magazijn in de regio', 'Graafmachines en graafploegen van de aannemers', 'Bevoegd schakelpersoneel en schakelmomenten', 'Budget voor materiaal en aannemers in de regio'],
          answer: 'Bevoegd schakelpersoneel en schakelmomenten',
          why: 'Ploegen en materiaal kunnen klaarstaan terwijl de klus weken wacht op een moment waarop een bevoegde monteur dat deel uit en weer in kan schakelen.',
        },
      ],
      parts: [
        {
          id: 'script',
          title: 'Het schakelplan als script',
          teach: [
            'Een schakelplan is het stap-voor-stap-script om een deel van het net uit bedrijf te nemen, veilig te maken om aan te werken, en terug te brengen.\n\nElke stap zegt welke schakelaar, in welk station, open of dicht, door wie, in welke volgorde, en wat je daarna controleert. Volgorde telt: de verkeerde volgorde kan klanten laten uitvallen, of een schakelaar een stroom laten onderbreken waarvoor hij niet gebouwd is. Een lastscheider mag normale belastingstroom onderbreken; een scheider mag alleen open als er geen stroom loopt.',
          ],
          ask: ['r4'],
        },
        {
          id: 'rules',
          title: 'De vijf veiligheidsregels',
          teach: [
            'Elk plan volgt de vijf veiligheidsregels (NEN-EN 50110): vrijschakelen; beveiligen tegen herinschakelen met een slot en een label; spanningsloosheid vaststellen met een geteste spanningzoeker; aarden en kortsluiten; naastgelegen delen onder spanning afschermen.\n\nAarden komt pas nadat de meting heeft bewezen dat het deel spanningsloos is. Het verbindt de geleiders met aarde en met elkaar, zodat per ongeluk inschakelen de beveiliging laat aanspreken in plaats van de ploeg te raken. De module Schakelinstallaties en beveiliging werkt de regels uit.',
          ],
          ask: ['r0'],
        },
        {
          id: 'roles',
          title: 'Normen en rollen: IV en WV',
          teach: [
            'In Nederland volgt het werk NEN 3140 voor laagspanning en NEN 3840 voor hoogspanning (boven 1 kV, dus ook MS); netbeheerders werken daarbovenop met hun sectorregels, de BEI.\n\nDe IV (installatieverantwoordelijke) is verantwoordelijk voor de installatie en geeft toestemming om eraan te werken. De WV (werkverantwoordelijke) leidt de klus ter plaatse en is verantwoordelijk voor de veiligheid van de ploeg. Iedereen die schakelt, is schriftelijk aangewezen; zie Veilig werken op de vloer en in het station.',
          ],
          ask: ['r3'],
        },
        {
          id: 'approval',
          title: 'De goedkeuringsketen',
          teach: [
            'De goedkeuringsketen. Een werkvoorbereider of schakelspecialist schrijft het plan; een tweede bevoegde persoon controleert het. Het bedrijfsvoeringscentrum geeft het vrij en zet het in de schakelagenda. Klanten die zonder stroom komen, krijgen vooraf bericht.\n\nOp de dag voert de schakelmonteur elke stap uit en meldt die aan het bedrijfsvoeringscentrum, dat zo zijn actuele beeld van het net klopt. Een stap gedaan maar niet gemeld is een klassiek bijna-ongeval: het beeld klopt niet meer met het net.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'bottleneck',
          title: 'Schakelen als bottleneck',
          teach: [
            'Waarom het een bottleneck wordt: weinig monteurs mogen schakelen, het bedrijfsvoeringscentrum kan maar een beperkt aantal geplande schakelklussen per dag aan, en onderbrekingen moeten aangekondigd worden. Ploeg klaar, materiaal op locatie, geen schakelmoment tot week 14.\n\nOplossingen: klussen bundelen in één onderbreking, standaardplannen voor standaardsituaties, meer schakelpersoneel opleiden, schakelmomenten net zo serieus plannen als ploegen. Vraag een planner: “Wanneer is het schakelplan goedgekeurd, vergeleken met de datum van de klus?”',
          ],
          example: {
            kind: 'worked',
            text: 'Een regio heeft 6 schakelmonteurs. Voor gepland werk doet elk 2 schakelklussen per dag, 4 dagen per week; de vijfde dag is storingsdienst. Het komende kwartaal (12 weken) staan er 700 klussen in de planning die een deel van het net uit bedrijf vragen. Elke klus vraagt 2 schakelmomenten: één om uit te schakelen, één om terug te schakelen.\n\nDe capaciteit is 576 schakelmomenten. De vraag is 1.400, ruim twee keer zo veel (2,4 keer). Het kwartaalplan kan zo niet, wat de ploegen ook doen.\n\nDus: maak schakelen de beperking in de planning, zodat ploegen op schakelmomenten worden ingepland en niet andersom. Zoek klussen op dezelfde delen van het net; elk paar dat één onderbreking deelt, scheelt 2 momenten. En kies openlijk welke klussen naar het volgende kwartaal gaan.',
          },
          ask: ['r2'],
        },
      ],
      said: 'Wat engineers zeggen: “De ploeg staat er, de trafo staat er, maar er is geen schakelmoment tot week 14.”',
      recall: [
        {
          q: 'Wat zijn de eerste drie van de vijf veiligheidsregels, op volgorde?',
          options: ['Eerst aarden en kortsluiten, dan vrijschakelen en spanningsloosheid vaststellen', 'Vrijschakelen, beveiligen tegen herinschakelen, spanningsloosheid vaststellen', 'Eerst spanningsloosheid vaststellen, dan vrijschakelen en beveiligen tegen inschakelen', 'Beveiligen tegen herinschakelen, aarden, vrijschakelen'],
          answer: 'Vrijschakelen, beveiligen tegen herinschakelen, spanningsloosheid vaststellen',
          why: 'Vrijschakelen, vergrendelen zodat niemand terugschakelt, dan bewijzen dat het spanningsloos is. Pas daarna aarden en kortsluiten (regel 4) en naastgelegen delen afschermen (regel 5).',
        },
        {
          q: 'Een schakelmonteur voert een stap uit het schakelplan uit, maar meldt die niet terug aan het bedrijfsvoeringscentrum. Wat is daarvan het gevolg?',
          options: ['Het beeld van het net in het bedrijfsvoeringscentrum klopt niet meer met het net', 'De klus telt niet mee voor de weekplanning', 'De schakelmonteur moet de stap onder toezicht opnieuw uitvoeren', 'Het schakelplan moet opnieuw worden goedgekeurd'],
          answer: 'Het beeld van het net in het bedrijfsvoeringscentrum klopt niet meer met het net',
          why: 'Het bedrijfsvoeringscentrum werkt met zijn actuele beeld van het net. Een stap die gedaan maar niet gemeld is, laat dat beeld afwijken van de werkelijkheid: een klassiek bijna-ongeval.',
        },
        {
          q: 'Een regio heeft tien klussen op dezelfde MS-ring en schakelmonteurs zijn schaars. Waarom bundel je zoveel mogelijk klussen in één onderbreking?',
          options: ['Omdat de netbeheerder voor een bundel geen schakelplan nodig heeft', 'Omdat klanten bij één onderbreking geen bericht vooraf hoeven te krijgen', 'Omdat er minder schakelacties en minder onderbrekingen nodig zijn', 'Omdat de aannemer dan goedkoper wordt per uur'],
          answer: 'Omdat er minder schakelacties en minder onderbrekingen nodig zijn',
          why: 'Eén keer uitschakelen dient meerdere klussen, dus de schaarse schakelcapaciteit gaat verder en klanten zitten één keer zonder stroom.',
        },
        {
          q: 'Wie leidt het werk ter plaatse en is verantwoordelijk voor de veiligheid van de ploeg?',
          options: ['De bedrijfsvoerder in het bedrijfsvoeringscentrum', 'De assetmanager van de regio', 'De installateur die voor de klant werkt', 'De werkverantwoordelijke (WV)'],
          answer: 'De werkverantwoordelijke (WV)',
          why: 'De installatieverantwoordelijke (IV) geeft toestemming; de werkverantwoordelijke (WV) leidt de klus zelf.',
        },
        {
          q: 'Wat staat er in elke stap van een schakelplan? Kies alles wat past.',
          kind: 'all',
          options: ['Hoeveel de klus de klant kost', 'Welke schakelaar, in welk station', 'Of die open of dicht moet', 'Wat je daarna controleert'],
          answers: ['Welke schakelaar, in welk station', 'Of die open of dicht moet', 'Wat je daarna controleert'],
          why: 'Elke stap noemt de schakelaar en het station, open of dicht, door wie en in welke volgorde, en wat je daarna controleert. De kosten voor de klant staan niet in het schakelplan.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke stap in de goedkeuringsketen aan wie hem doet.',
          kind: 'match',
          pairs: [
            ['Het plan schrijven', 'Een werkvoorbereider of schakelspecialist'],
            ['Het plan controleren', 'Een tweede bevoegde persoon'],
            ['Het plan vrijgeven', 'Het bedrijfsvoeringscentrum'],
            ['De stappen uitvoeren en terugmelden', 'De schakelmonteur'],
          ],
          why: 'Een werkvoorbereider of schakelspecialist schrijft het plan, een tweede bevoegde persoon controleert het en het bedrijfsvoeringscentrum geeft het vrij. De schakelmonteur voert de stappen uit en meldt ze terug.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. Planners klagen dat vorige maand 18% van de geplande MS-klussen in de week zelf werd afgeblazen.',
        ask: 'Wat vraag je om te ontdekken of schakelen erachter zit?',
        model: 'Van die afgeblazen klussen: hoeveel vielen om op het schakelplan: niet geschreven, niet goedgekeurd, of geen schakelmonteur? En wanneer is een plan normaal goedgekeurd, vergeleken met de datum van de klus? Als plannen in de laatste week geschreven worden omdat ontwerpdata laat komt, zou ik kijken naar een regel als “geen klus in de weekplanning zonder goedgekeurd schakelplan”.',
        rubric: [
          'Vraagt naar de redenen achter het afblazen, per oorzaak',
          'Vraagt wanneer schakelplannen goedgekeurd worden ten opzichte van de klusdatum',
          'Stelt een gereedheidsregel voor voordat klussen in de weekplanning komen',
        ],
      },
      sayIt: 'Leg een projectmanager in 60 seconden uit wat een schakelplan is en waarom het gepland werk vertraagt.',
      terms: [
        { term: 'Schakelplan', def: 'Stap-voor-stap-script om een deel van het net uit te schakelen, veilig te maken en terug te schakelen.' },
        { term: 'Vijf veiligheidsregels', def: 'Vrijschakelen, beveiligen tegen herinschakelen, spanningsloosheid vaststellen, aarden en kortsluiten, naastgelegen delen onder spanning afschermen: altijd in deze volgorde.' },
        { term: 'Aarden', def: 'De spanningsloze geleiders met aarde en met elkaar verbinden, pas na het vaststellen van spanningsloosheid, zodat per ongeluk inschakelen de beveiliging laat aanspreken.' },
        { term: 'IV', def: 'Installatieverantwoordelijke: verantwoordelijk voor de veilige bedrijfsvoering van de installatie en geeft toestemming voor werk eraan.' },
        { term: 'WV', def: 'Werkverantwoordelijke: leidt één bepaalde klus ter plaatse.' },
        { term: 'Schakelmoment', def: 'Een gepland moment waarop een bevoegde monteur een deel uit- of weer inschakelt.' },
      ],
    },
    {
      id: 'eng.gridops.crews',
      gist: 'Plan veldwerk in lagen tot een bevroren week, meld kleinverbruikers een onderbreking minstens 3 werkdagen vooraf en houd buffer voor spoedwerk.',
      title: 'Ploegen plannen en geplande onderbrekingen',
      pre: [
        {
          q: 'Hoe lang van tevoren moet een netbeheerder een kleinverbruiker minimaal laten weten dat de stroom er voor gepland werk af gaat?',
          options: ['Een dag', '3 werkdagen', 'Twee weken', 'Er geldt geen termijn'],
          answer: '3 werkdagen',
          why: 'Volgens de ACM minstens 3 werkdagen voor kleinverbruikers; grootverbruikers op een distributienet minstens 10 werkdagen.',
        },
      ],
      parts: [
        {
          id: 'layers',
          title: 'Lagen en de bevroren week',
          teach: [
            'Veldwerk wordt in lagen gepland. Een jaarplan met projecten en budgetten, een kwartaalplan dat capaciteit en schakelmomenten verdeelt, een rollende planning van zo’n zes weken, en de weekplanning: welke ploeg welke dag welke klus doet.\n\nEen klus komt pas in de weekplanning als hij door de gereedheidscheck is. Daarna geldt een bevroren week (frozen week): het plan voor volgende week verandert alleen nog bij echte nood, zodat ploegen, schakelmonteurs en klanten erop kunnen rekenen.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'notice',
          title: 'Aangekondigde onderbrekingen',
          teach: [
            'Een geplande onderbreking (planned interruption) is een moment waarop klanten zonder stroom zitten omdat er gewerkt wordt. Kleinverbruikers moeten dat volgens de ACM minstens 3 werkdagen vooraf horen, grootverbruikers minstens 10 werkdagen. Voor gepland onderhoud krijgen klanten geen storingsvergoeding.\n\nIn de praktijk is het een brief of bericht, soms een aggregaat voor een zorginstelling. Verschuift de klus na die aankondiging, dan begint het opnieuw: een tweede brief en een boze klant.',
          ],
          ask: ['r2'],
        },
        {
          id: 'breakin',
          title: 'Spoedwerk en een buffer',
          teach: [
            'Spoedwerk (break-in work) dringt de weekplanning binnen: storingen, gevaarlijke situaties, een klant die al maanden wacht en escaleert. Sommige netbeheerders houden aparte storingsploegen, anderen een vaste reserve in elke ploeg.\n\nZonder zo’n buffer blaast elke storing een geplande klus op, met de aangekondigde onderbreking erbij. De module Onderhoud behandelt dezelfde logica voor fabrieken: werkvoorbereiding los van storingswerk, en een weekplanning die gevuld wordt tot de beschikbare uren.',
          ],
          ask: ['r3'],
        },
        {
          id: 'compliance',
          title: 'Schedule compliance lezen',
          teach: [
            'Schedule compliance is het deel van de ingeplande klussen dat volgens planning is gedaan. Een hoog getal betekent niet dat iedereen hard werkte, maar dat de planning klopte met wat kon. Tel per niet-gedane klus de reden: niet gereed, schakelmoment vervallen, spoedwerk, weer, klant niet thuis.\n\nWaar experts over discussiëren: wie de planning maakt. Ploegleiders kennen het werk, een centrale planning ziet schakelmomenten en materiaal. Vaak werkt het best samen, in een kort weekoverleg.',
          ],
          ask: ['r0'],
        },
        {
          id: 'traps',
          title: 'Typische fouten in de planning',
          teach: [
            'Een typische fout: de planning vullen tot 100% van de uren. Dan breekt hij bij de eerste storing, en ploegen leren dat de planning niet serieus is.\n\nEen andere fout: meten hoeveel klussen klaar zijn zonder te kijken waarom de rest niet lukte. Dan lijkt elk probleem een ploeg die te traag is. Vraag een ploegleider: “Welke klus van vorige week ging niet door, en wist je dat al op maandag?”',
          ],
          example: {
            kind: 'faded',
            text: 'Een regio van Liander plande vorige week 220 klussen voor 30 ploegen. Er werden er 154 gedaan zoals gepland.\n\nDe 66 andere: 24 niet gereed (vergunning of materiaal ontbrak), 18 omdat het schakelmoment verviel, 14 door spoedwerk na storingen, 10 omdat de klant of de locatie niet bereikbaar was. Bij 31 van de 66 was de onderbreking al aangekondigd.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'De schedule compliance was 70%. Van de missers lagen er 42 (24 niet gereed en 18 door het schakelmoment), bijna tweederde, al vóór de week vast: dat zijn gereedheid en schakelen, geen tempo.\n\nDus: aanscherpen dat een klus alleen de week in gaat met vergunning, materiaal en een bevestigd schakelmoment. Voor de 14 spoedklussen een vaste reserve in de planning. En de 31 al aangekondigde onderbrekingen die verschoven: klanten kregen een tweede brief; meet dat apart, want het is de duurste soort mislukking.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “De brief naar de klanten is al weg, maar het schakelmoment is eruit. Dan bellen we alle 80 adressen opnieuw.”',
      recall: [
        {
          q: 'Een manager ziet dat de schedule compliance van een regio hoog is. Wat is de beste conclusie die hij daaruit kan trekken?',
          kind: 'best',
          options: ['Dat de planning klopte met wat er kon, en niet per se dat de ploegen harder werkten', 'Dat de ploegen harder werkten dan in andere regio’s', 'Dat er weinig spoedwerk en geen storingen waren', 'Dat de klanten tevreden zijn over de planning'],
          answer: 'Dat de planning klopte met wat er kon, en niet per se dat de ploegen harder werkten',
          close: 'Dat er weinig spoedwerk en geen storingen waren',
          why: 'Schedule compliance zegt hoeveel van de ingeplande klussen volgens plan zijn gedaan. Een hoog getal laat zien dat de planning klopte met wat kon, niet dat iedereen hard werkte.',
        },
        {
          q: 'Een ploegleider ziet een betere volgorde voor de klussen van volgende week, maar dat is een bevroren week. Mag de ploegleider het plan wijzigen?',
          options: ['Ja, binnen de week mag de ploegleider zelf herschikken wat past', 'Alleen bij echte nood; anders blijft het plan zoals aangekondigd', 'Nee, maar klussen mogen van dag wisselen als de uren gelijk blijven', 'Ja, als de klant van de klus daarmee akkoord is'],
          answer: 'Alleen bij echte nood; anders blijft het plan zoals aangekondigd',
          why: 'Zo kunnen ploegen, schakelmonteurs en klanten op het plan rekenen.',
        },
        {
          q: 'Een aangekondigde geplande onderbreking voor kleine aansluitingen schuift door spoedwerk een week op. Waarom is dat extra duur?',
          options: ['De netbeheerder krijgt per adres een boete van de toezichthouder ACM', 'Klanten krijgen daardoor volgens de wet automatisch een storingsvergoeding', 'De veiligheidsregels voor het schakelwerk moeten opnieuw worden doorlopen', 'Klanten moeten opnieuw bericht krijgen, en het vertrouwen daalt'],
          answer: 'Klanten moeten opnieuw bericht krijgen, en het vertrouwen daalt',
          why: 'Een nieuwe aankondiging, opnieuw minstens 3 werkdagen vooraf voor kleinverbruikers, en klanten die hun dag al hadden aangepast.',
        },
        {
          q: 'Storingen blazen bijna elke week geplande klussen op en de aangekondigde onderbrekingen schuiven mee. Wat helpt het meest?',
          options: ['Een vaste reserve of aparte storingsploegen in de planning', 'De weekplanning vullen tot 100% van de uren', 'Storingen pas oppakken als de geplande klussen klaar zijn', 'Geen geplande onderbrekingen meer aankondigen aan klanten'],
          answer: 'Een vaste reserve of aparte storingsploegen in de planning',
          why: 'Spoedwerk komt toch; met een buffer hoeft het geen geplande klus op te blazen.',
        },
        {
          q: 'Een regio wil dat haar weekplanning betrouwbaar wordt. Welke gewoonten ondermijnen dat? Kies alles wat past.',
          kind: 'all',
          options: ['Een reserve voor spoedwerk inplannen', 'De weekplanning vullen tot 100% van de uren', 'Een klus pas in de weekplanning zetten als de gereedheidscheck is gehaald', 'Tellen hoeveel klussen klaar zijn, zonder naar de reden van de rest te kijken'],
          answers: ['De weekplanning vullen tot 100% van de uren', 'Tellen hoeveel klussen klaar zijn, zonder naar de reden van de rest te kijken'],
          why: 'Een planning van 100% breekt bij de eerste storing, en zonder de reden van de gemiste klussen lijkt elk probleem een trage ploeg. Een reserve en een gereedheidscheck maken de planning juist betrouwbaar.',
        },
      ],
      practice: [
        {
          q: 'Zet de planlagen op volgorde, van grof naar fijn.',
          kind: 'order',
          items: [
            'Jaarplan met projecten en budgetten',
            'Kwartaalplan dat capaciteit en schakelmomenten verdeelt',
            'Rollende planning van zo’n zes weken',
            'Weekplanning: welke ploeg welke dag welke klus doet',
          ],
          why: 'Het jaarplan is het grofst, daarna volgen het kwartaalplan, de rollende planning van ongeveer zes weken en de weekplanning. Voor de weekplanning geldt de bevroren week.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. De manager uitvoering zegt: “Onze schedule compliance is 65%. De ploegen moeten harder werken.”',
        ask: 'Wat vraag je?',
        model: 'Waarom ging de andere 35% niet door, per reden? Als het vooral klussen zijn die niet gereed waren of waar het schakelmoment verviel, ligt het aan de planning, niet aan het tempo. Hoeveel ruimte houden we vrij voor spoedwerk? En hoeveel van de missers waren al aangekondigde onderbrekingen?',
        rubric: [
          'Vraagt naar de redenen per niet-gedane klus',
          'Scheidt problemen van gereedheid en schakelen van tempo van de ploeg',
          'Vraagt naar een buffer voor spoedwerk en naar verschoven aangekondigde onderbrekingen',
        ],
      },
      sayIt: 'Leg een ploegleider in 60 seconden uit wat een bevroren week is, en waarom een lagere bezetting de planning betrouwbaarder kan maken.',
      terms: [
        { term: 'Weekplanning', def: 'De voorbereide klussen voor volgende week, gevuld tot de beschikbare uren per vak, op volgorde van prioriteit.' },
        { term: 'Bevroren week', def: 'De week waarvan het plan alleen nog bij echte nood verandert.' },
        { term: 'Geplande onderbreking', def: 'Een aangekondigd moment waarop klanten zonder stroom zitten omdat er aan het net gewerkt wordt.' },
        { term: 'Spoedwerk', def: 'Dringend werk dat de weekplanning binnendringt en voorbereide klussen verdringt.' },
        { term: 'Schedule compliance', def: 'Het deel van de ingeplande uren of klussen dat volgens planning is gedaan.' },
      ],
    },
    {
      id: 'eng.gridops.fieldlean',
      gist: 'Wrench time, het deel van de dienst met echt handwerk, is vaak rond de helft of minder; meer handwerk is meer werk met dezelfde mensen.',
      title: 'Lean in het veldwerk',
      pre: [
        {
          q: 'Een monteur heeft een dienst van 8 uur. Wat kost bij veldwerk vaak de meeste tijd naast het echte werk?',
          options: ['Reizen, wachten en zoeken naar onderdelen', 'Administratie zoals urenstaten en werkbonnen invullen', 'Veiligheidsroutines zoals de LMRA en toolboxmeetings', 'Overleg en opleiding in het depot'],
          answer: 'Reizen, wachten en zoeken naar onderdelen',
          why: 'Veldwerk is verspreid: rijden tussen klussen, wachten op een vergunning of schakelmoment en ontbrekend materiaal eten de dag op.',
        },
      ],
      parts: [
        {
          id: 'wrench',
          title: 'Wrench time',
          teach: [
            'Wrench time is het deel van een dienst dat een monteur echt aan handwerk besteedt. Bij veldwerk is dat vaak rond de helft of minder: de rest gaat op aan reizen, wachten op een schakelmonteur of de klant, materiaal halen, tekeningen zoeken en administratie.\n\nMet een tekort van tienduizenden technici is elke procent winst een monteur die je niet hoeft te vinden. Van 45% naar 55% handwerk is 22% meer werk met dezelfde mensen.',
          ],
          ask: ['r0'],
        },
        {
          id: 'sampling',
          title: 'Meten met een multimomentopname',
          teach: [
            'Meten doe je met een multimomentopname (work sampling): op willekeurige momenten noteren wat een monteur doet. Doe het samen met de ploeg en anoniem; het gaat om de obstakels, niet om de mensen.\n\nExperts discussiëren hierover: monteurs ervaren meten snel als controle, en vakbonden letten op. Het helpt als het eerste resultaat iets oplost wat de monteurs zelf irriteerde, zoals wachten bij het magazijn.',
          ],
          ask: ['r2'],
        },
        {
          id: 'waste',
          title: 'Verspilling en tegenmiddelen',
          teach: [
            'De bekende verspillingen in het veld en hun tegenmiddel. Reizen: klussen per gebied bundelen. Wachten op locatie: de gereedheidscheck en schakelmomenten die vastliggen. Ontbrekend materiaal: kitting, de onderdelen voor een klus vooraf in één kit met een label, ’s nachts klaargezet door het magazijn of een logistieke partner.\n\nZoeken: tekeningen en het schakelplan digitaal op de tablet. Herstelwerk: standaardwerk voor de tien meest voorkomende klussen, zoals een huisaansluiting of een LS-mof.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'contractors',
          title: 'Aannemers en raamcontracten',
          teach: [
            'Veel werk doen aannemers, vaak onder een raamcontract: een langlopend contract voor een stroom klussen tegen vaste afspraken. Lean werkt daar alleen als de netbeheerder de klussen gereed aanlevert; een aannemer die op een niet-gereed werk staat, rekent uren en verliest motivatie.\n\nMeer mensen inzetbaar maken helpt ook: een monteur die zelf mag schakelen of een eenvoudige meting mag doen, hoeft niet te wachten op een collega.',
          ],
          ask: ['r3'],
        },
        {
          id: 'start',
          title: 'De dagstart en de LMRA',
          teach: [
            'Een korte dagstart per ploeg, 10 tot 15 minuten bij het begin van de dienst: wat doen we vandaag, wat is gisteren misgegaan, wat hebben we nodig? Problemen die de ploeg niet zelf oplost, gaan dezelfde dag omhoog naar de ploegleider en de planning. Zo werkt getrapt overleg (tiered meetings); de module Sturen op prestaties behandelt het bord en het ritme.\n\nDe laatste minuut risicoanalyse (LMRA) bij de klus blijft, wat er ook versneld wordt. Veiligheid is geen verspilling.',
          ],
          example: {
            kind: 'faded',
            text: 'Een aannemer van Enexis heeft 120 monteurs, elk zo’n 1.600 uur per jaar op de klus. Een multimomentopname laat zien: 45% handwerk, 20% reizen, 15% wachten op locatie, 10% materiaal halen en zoeken, 10% overig.\n\nDe regio overweegt 20 monteurs extra te werven, wat jaren duurt.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'Het handwerk is nu zo’n 86.400 uur per jaar. Lukt 55%, dan komt er zo’n 19.200 uur bij, 22% meer. Dat staat gelijk aan zo’n 27 monteurs, meer dan de 20 die je zoekt.\n\nWaar zit die 10%? Wachten op locatie (15%) wijst op gereedheid en schakelmomenten; materiaal (10%) op kitting. Begin met de ploegen bij wat hen het meest ergert, meet na een kwartaal opnieuw, en werf intussen gewoon door.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “We stonden er om half acht, maar de schakelmonteur kwam om tien uur. Twee uur koffie voor vier man.”',
      recall: [
        {
          q: 'Een ploeg verhoogt zijn wrench time zonder dat er monteurs bij komen. Wat is de beste omschrijving van wat dat de netbeheerder oplevert?',
          kind: 'best',
          options: ['Minder werk, omdat monteurs dan sneller moeten doorwerken', 'Hetzelfde werk, maar met meer controle op de monteurs', 'Meer werk met dezelfde mensen, zodat er minder extra monteurs nodig zijn', 'Meer werk, maar pas na het werven van extra monteurs'],
          answer: 'Meer werk met dezelfde mensen, zodat er minder extra monteurs nodig zijn',
          close: 'Meer werk, maar pas na het werven van extra monteurs',
          why: 'Wrench time is het deel van de dienst dat een monteur echt handwerk doet. Wie dat deel laat stijgen, krijgt meer werk uit dezelfde mensen: winst die sneller komt dan werven.',
        },
        {
          q: 'Uit een multimomentopname blijkt dat monteurs veel tijd kwijt zijn aan rijden tussen klussen. Wat helpt het meest?',
          options: ['Langere diensten, zodat er meer uren overblijven', 'Klussen per gebied bundelen in de planning', 'Een snellere bus met meer ruimte voor gereedschap', 'De dagstart schrappen zodat ploegen eerder vertrekken'],
          answer: 'Klussen per gebied bundelen in de planning',
          why: 'Reistijd los je op in de planning, niet in het tempo van de monteur.',
        },
        {
          q: 'De regio wil een multimomentopname invoeren, maar monteurs ervaren meten snel als controle. Hoe pak je het aan?',
          options: ['Als persoonlijke beoordeling per monteur voor het functioneringsgesprek', 'In het geheim, zodat de ploeg zich niet anders gaat gedragen', 'Met de ploeg, anoniem, gericht op obstakels en niet op mensen', 'Eerst bij de traagste ploegen, daar is de winst het grootst'],
          answer: 'Met de ploeg, anoniem, gericht op obstakels en niet op mensen',
          why: 'Het doel is obstakels vinden; als het voelt als controle, krijg je verzet en geen eerlijke data.',
        },
        {
          q: 'Waarom werkt Lean bij een aannemer met een raamcontract alleen als de netbeheerder meedoet?',
          options: ['Omdat de aannemer zijn monteurs via de netbeheerder moet opleiden', 'Omdat het raamcontract geen ruimte laat voor een dagstart of multimomentopname', 'Omdat de aannemer dan zijn eigen monteurs kwijtraakt', 'Omdat de aannemer afhangt van klussen die gereed worden aangeleverd'],
          answer: 'Omdat de aannemer afhangt van klussen die gereed worden aangeleverd',
          why: 'Vergunning, materiaal en schakelmoment komen vaak van de netbeheerder; zonder die gereedheid wacht de aannemer.',
        },
        {
          q: 'Wat hoort bij een goede dagstart van een ploeg? Kies alles wat past.',
          kind: 'all',
          options: ['De ploeg bespreekt wat vandaag gedaan wordt en wat gisteren misging', 'De laatste minuut risicoanalyse vervalt zodra de dienst versneld wordt', 'Problemen die de ploeg niet zelf oplost gaan dezelfde dag omhoog', 'Het overleg duurt een halve dienst, zodat het gesprek uitgebreid kan zijn'],
          answers: ['De ploeg bespreekt wat vandaag gedaan wordt en wat gisteren misging', 'Problemen die de ploeg niet zelf oplost gaan dezelfde dag omhoog'],
          why: 'Een dagstart is kort, 10 tot 15 minuten, en laat problemen dezelfde dag doorstromen naar de ploegleider en de planning. De LMRA blijft altijd: veiligheid is geen verspilling.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke verspilling in het veld aan het tegenmiddel.',
          kind: 'match',
          pairs: [
            ['Reizen', 'Klussen per gebied bundelen'],
            ['Wachten op locatie', 'Gereedheidscheck en vaste schakelmomenten'],
            ['Materiaal ontbreekt', 'Kitting: een kit per klus, vooraf klaargezet'],
            ['Tekeningen zoeken', 'Tekeningen en schakelplan digitaal op de tablet'],
          ],
          why: 'Elke verspilling heeft een eigen tegenmiddel: reizen los je op in de planning, wachten met gereedheid en schakelmomenten, ontbrekend materiaal met kitting, en zoeken met digitale tekeningen.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. De HR-directeur zegt: “We hebben 40 monteurs extra nodig, en we vinden er hooguit tien per jaar.”',
        ask: 'Wat stel je voor?',
        model: 'Werven blijft nodig, maar ik zou ook meten hoeveel van de dienst nu echt handwerk is, met een multimomentopname samen met een paar ploegen. Als wachten op locatie en materiaal zoeken samen een kwart van de dag zijn, is daar winst die sneller komt dan werving. Dan kijken we naar gereedheid, kitting en een dagstart die obstakels snel omhoog brengt.',
        rubric: [
          'Stelt voor wrench time te meten, samen met de ploegen',
          'Rekent winst in handwerk om naar monteurs',
          'Noemt concrete tegenmiddelen zoals gereedheid, kitting en een dagstart',
        ],
      },
      sayIt: 'Leg een ploegleider in 60 seconden uit wat wrench time is, waarom je het meet en waarom dat geen controle op zijn mensen is.',
      terms: [
        { term: 'Wrench time', def: 'Het deel van een dienst dat een monteur echt aan handwerk besteedt.' },
        { term: 'Multimomentopname', def: 'Monteurs op willekeurige momenten observeren om te zien hoe hun tijd besteed wordt.' },
        { term: 'Kitting', def: 'De gereserveerde onderdelen voor een werkorder vóór de klus in één kit met een label verzamelen.' },
        { term: 'Raamcontract', def: 'Een langlopend contract met een aannemer voor een stroom klussen tegen vaste afspraken.' },
        { term: 'Dagstart', def: 'Een kort overleg per ploeg bij het begin van de dienst over het werk van vandaag en de obstakels van gisteren.' },
      ],
    },

    // ── Onderwerp 3: Storingen en assetrisico ──
    {
      id: 'eng.gridops.outage',
      gist: 'Bij een MS-storing schakel je het defecte deel vrij en de rest om, zodat alleen klanten daarbinnen op de reparatie wachten.',
      film: 'eng.gridops.outage',
      figure: 'eng.gridops.switching',
      title: 'Een storing afhandelen',
      pre: [
        {
          q: 'Een kabelfout in een MS-ring (middenspanning) laat het veld in het onderstation uitschakelen: de grote schakelaar aan het begin van die kabelroute. Wat brengt voor de meeste klanten op die streng de stroom het eerst terug?',
          options: ['De kabel repareren', 'De fout opsporen met een meetwagen', 'Om het defecte deel heen schakelen', 'Wachten tot de schakelaar zelf weer inschakelt'],
          answer: 'Om het defecte deel heen schakelen',
          why: 'Het defecte deel wordt aan beide kanten vrijgeschakeld en de rest wordt van een andere kant gevoed; de reparatie komt later, vaak de volgende dag.',
        },
      ],
      parts: [
        {
          id: 'detect',
          title: 'Een MS-storing opsporen',
          film: true,
          teach: [
            'Detectie. Een storing in het middenspanningsnet (MS, internationaal MV: meestal kabels van 10 of 20 kV) zie je als een beveiligingsuitschakeling in het HS/MS-onderstation, waar hoogspanning naar MS gaat. De vermogensschakelaar (circuit breaker) van het veld (feeder), de grote schakelaar aan het begin van één uitgaande kabelroute, valt eruit.\n\nHet bedrijfsvoeringscentrum, dat het net dag en nacht bewaakt en schakelt, ziet het binnen seconden in SCADA, het systeem voor bewaken en bedienen op afstand.',
          ],
          ask: ['r4'],
        },
        {
          id: 'lv',
          title: 'Laagspanning: je merkt het laat',
          teach: [
            'Het laagspanningsnet in de straat (LS, 400/230 V) wordt nauwelijks gemeten. LS-storingen merk je vaak pas als klanten het landelijke storingsnummer bellen, of steeds vaker via slimme meters en sensoren in stations.\n\nElke minuut voordat je het weet, telt mee in de storingsduur. Experts discussiëren hoe ver je met sensoren moet gaan: goedkoop voor één station, duur voor tienduizenden. Vraag: “Hoe horen we nu van een LS-storing, en hoe lang duurt dat?”',
          ],
          ask: ['r5'],
        },
        {
          id: 'ring',
          title: 'De open ring en de verklikkers',
          teach: [
            'MS-netten zijn als ring gebouwd maar worden open bedreven: één schakelaar in de ring, het normaal openpunt, staat open. Dat houdt kortsluitstromen en beveiliging eenvoudig, met een reserveroute achter de hand.\n\nValt een stuk uit, dan lezen het bedrijfsvoeringscentrum en de storingsmonteur de kortsluitverklikkers: kleine indicatoren in elk MS-station die laten zien of er kortsluitstroom langs kwam. De fout zit tussen het laatste station dat aansprak en het eerste dat niet aansprak. De monteur opent de schakelaars aan beide kanten van dat kabelstuk.',
          ],
          ask: ['r1'],
        },
        {
          id: 'restore',
          title: 'Herstellen door te schakelen',
          teach: [
            'Herstellen door te schakelen. Met het defecte deel vrijgeschakeld schakelt het bedrijfsvoeringscentrum het veld weer in en sluit het normaal openpunt, na te controleren dat de andere kant de extra belasting aankan.\n\nDe meeste klanten zijn binnen één tot twee uur terug; met op afstand bedienbare stations is dat minuten. Alleen klanten die binnen het vrijgeschakelde deel zijn aangesloten, wachten op de reparatie: een meetwagen zoekt de fout, de ploeg graaft, maakt één of twee moffen en test. Dat kost vaak een dag, en zolang heeft de ring geen reserve.',
          ],
          example: {
            kind: 'worked',
            text: 'Om 07:40 valt een veld in een onderstation uit. De ring erachter heeft 12 MS-stations (netstations, waar MS naar LS gaat) en 1.800 klanten. Kortsluitverklikkers zijn aangesproken in station 1 tot en met 5, niet in station 6. Station 12 heeft een normaal openpunt naar een naburige ring. De storingsmonteur is om 08:15 ter plaatse.\n\nDe foutstroom ging langs station 5 maar niet langs 6, dus de fout zit in de kabel tussen 5 en 6. De monteur opent in station 5 de schakelaar richting 6, en in station 6 die richting 5. Het veld gaat weer in: station 1 tot en met 5 zijn terug. Dan het normaal openpunt in station 12 dicht, na de controle dat de naburige ring de ochtendbelasting aankan: ook 6 tot en met 12 zijn terug.\n\nZaten alle 1.800 gemiddeld 50 minuten zonder stroom, dan is dat 90.000 klantminuten. Niemand wacht op de reparatie, want de fout zit in een kabel tussen stations.',
          },
          ask: ['r3'],
        },
        {
          id: 'numbers',
          title: 'SAIFI, CAIDI en SAIDI',
          teach: [
            'De cijfers. SAIFI is het aantal onderbrekingen per klant per jaar. CAIDI is de gemiddelde duur van één onderbreking voor de getroffen klanten. SAIDI = SAIFI × CAIDI: de gemiddelde uitvalminuten per klant per jaar.\n\nIn 2025 was de Nederlandse SAIDI voor onvoorziene onderbrekingen 23,4 minuten: 0,316 onderbrekingen van gemiddeld 73,9 minuten (Netbeheer Nederland); gepland werk kwam daar met 27,2 minuten bovenop. Een valkuil: één lange streng op het platteland kan de SAIDI van een hele regio bepalen.',
          ],
          ask: ['r0', 'r2', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Het stuk is vrijgeschakeld en het openpunt is dicht, iedereen is terug. De ploeg graaft morgen, tot die tijd heeft die ring geen reserve.”',
      recall: [
        {
          q: 'Een netbeheerder heeft 100.000 klanten. In een jaar kwamen de onderbrekingen samen op 1.600.000 klantminuten (getroffen klanten × minuten zonder stroom). Wat is de SAIDI, in minuten per klant per jaar?',
          number: 16,
          tolerance: 0.5,
          unit: 'min',
          hint: 'Deel het totaal aan klantminuten door alle klanten, ook de klanten die geen storing hadden.',
          why: 'SAIDI is het totaal aan klantminuten gedeeld door alle klanten, getroffen of niet: 1.600.000 / 100.000 = 16.',
        },
        {
          q: 'Waarom worden MS-ringen open bedreven, met een normaal openpunt?',
          options: ['Eenvoudige kortsluitstromen en beveiliging, met een reserveroute', 'Omdat gesloten MS-ringen wettelijk en in de code niet zijn toegestaan', 'Om kabel te besparen ten opzichte van een gesloten ring', 'Zodat het bedrijfsvoeringscentrum per helft van de ring de belasting ziet'],
          answer: 'Eenvoudige kortsluitstromen en beveiliging, met een reserveroute',
          why: 'Open bedreven is elke helft een eenvoudige uitloper die makkelijk te beveiligen is; het openpunt is de reserve die je na een storing sluit.',
        },
        {
          q: 'De CAIDI (gemiddelde minuten per onderbreking) gaat van 80 naar 100 minuten, terwijl de SAIFI (onderbrekingen per klant per jaar) gelijk blijft. Wat is er gebeurd?',
          options: ['Er waren minder storingen per klant', 'Onderbrekingen duurden gemiddeld langer om te herstellen', 'Meer klanten werden door één onderbreking tegelijk geraakt', 'De SAIDI bleef gelijk omdat de SAIFI gelijk bleef'],
          answer: 'Onderbrekingen duurden gemiddeld langer om te herstellen',
          why: 'CAIDI is de duur per onderbreking; zelfde frequentie, langere duur, dus SAIDI = SAIFI × CAIDI stijgt ook met 25%.',
        },
        {
          q: 'Na vrijschakelen en omschakelen: welke klanten wachten nog op de reparatie?',
          options: ['Alle klanten op de streng', 'Klanten op de naburige ring', 'Niemand, als het schakelen klaar is', 'Alleen klanten binnen het vrijgeschakelde deel'],
          answer: 'Alleen klanten binnen het vrijgeschakelde deel',
          why: 'Alles buiten de twee open schakelaars kan van de ene of de andere kant gevoed worden.',
        },
        {
          q: 'Zet de gebeurtenissen van een MS-kabelfout op volgorde, van eerst naar laatst.',
          kind: 'order',
          items: [
            'Een kabelfout in de MS-ring',
            'De beveiliging in het onderstation spreekt aan',
            'De vermogensschakelaar van het veld valt eruit',
            'Het bedrijfsvoeringscentrum ziet de uitschakeling in SCADA',
          ],
          why: 'De fout laat de beveiliging aanspreken, de vermogensschakelaar van het veld valt uit en het bedrijfsvoeringscentrum ziet dat binnen seconden in SCADA.',
        },
        {
          q: 'Hoe hoort een netbeheerder meestal van een storing op het laagspanningsnet in een straat?',
          options: ['Via SCADA, dat de LS-kabels in de straat meet', 'Via klanten die het storingsnummer bellen, en steeds vaker via slimme meters en sensoren', 'Via de beveiliging in het onderstation, die de straat bewaakt', 'Via een ploeg die de wijk dagelijks controleert'],
          answer: 'Via klanten die het storingsnummer bellen, en steeds vaker via slimme meters en sensoren',
          why: 'Het LS-net wordt nauwelijks gemeten. Vaak komt de melding van klanten die bellen, en steeds vaker van slimme meters en sensoren in netstations.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke maat aan wat hij meet.',
          kind: 'match',
          pairs: [
            ['SAIFI', 'Het aantal onderbrekingen per klant per jaar'],
            ['CAIDI', 'De gemiddelde duur van één onderbreking voor de getroffen klanten'],
            ['SAIDI', 'De gemiddelde uitvalminuten per klant per jaar'],
          ],
          why: 'SAIFI telt hoe vaak, CAIDI meet hoe lang één onderbreking duurt en SAIDI zijn product: de gemiddelde uitvalminuten per klant per jaar.',
        },
      ],
      situation: {
        scene: 'Je zit bij een regionale netbeheerder in een project om storingen te verkorten. Het team wil meer storingsmonteurs aannemen. De data laten een gemiddelde hersteltijd van 95 minuten per MS-storing zien: 35 om een monteur ter plaatse te krijgen, 40 om het defecte deel te vinden, 20 om te schakelen.',
        ask: 'Wat vraag je voordat je meer monteurs het antwoord vindt?',
        model: 'Meer monteurs verkorten alleen de 35 minuten reistijd. De 40 minuten zoeken is het grootste stuk, dus ik zou vragen hoeveel stations kortsluitverklikkers hebben die het bedrijfsvoeringscentrum op afstand kan uitlezen, en hoeveel op afstand te schakelen zijn. Welke strengen veroorzaken de meeste klantminuten? Die eerst aanpakken kan meer opleveren dan werven.',
        rubric: [
          'Splitst de 95 minuten in stappen en wijst de grootste aan',
          'Vraagt naar uitlezen en schakelen op afstand in de stations',
          'Vraagt welke strengen de meeste klantminuten veroorzaken',
        ],
      },
      sayIt: 'Leg een nieuwe collega in 60 seconden uit wat er gebeurt tussen een MS-kabelfout en de laatste klant die weer stroom heeft.',
      terms: [
        { term: 'Bedrijfsvoeringscentrum', def: 'Het team en de ruimte die het net dag en nacht bewaken en schakelen, met SCADA.' },
        { term: 'Normaal openpunt', def: 'De schakelaar in een MS-ring die openstaat; je sluit hem om een deel van de andere kant te voeden.' },
        { term: 'Kortsluitverklikker', def: 'Indicator die laat zien of meldt dat er foutstroom langs is gekomen.' },
        { term: 'SAIFI', def: 'Aantal onderbrekingen per klant per jaar.' },
        { term: 'CAIDI', def: 'Gemiddelde duur van één onderbreking voor de getroffen klanten.' },
        { term: 'SAIDI', def: 'Gemiddelde uitvalminuten per klant per jaar: SAIFI × CAIDI.' },
      ],
    },
    {
      id: 'eng.gridops.control',
      gist: 'Bij een storing gaat gevaar voor alles, daarna het aantal klanten; klantminuten zijn klanten zonder stroom maal minuten zonder stroom.',
      title: 'De meldkamer en de storingsdienst',
      pre: [
        {
          q: 'Een huishouden zit 3 uur zonder stroom door een kabelstoring. Krijgt het een vergoeding van de netbeheerder?',
          options: ['Ja, € 35 voor ieder huishouden aan de kabel', 'Nee, de vergoeding begint pas bij 4 uur', 'Ja, € 20 voor ieder uur dat het zonder stroom zat', 'Pas na een claim die het huishouden zelf indient'],
          answer: 'Nee, de vergoeding begint pas bij 4 uur',
          why: 'De compensatieregeling begint bij een onderbreking van 4 uur; daaronder is er geen vaste vergoeding.',
        },
      ],
      parts: [
        {
          id: 'incoming',
          title: 'Hoe een storing binnenkomt',
          teach: [
            'Een storing komt op drie manieren binnen. Uit het net zelf: SCADA meldt een uitschakeling in een onderstation of een op afstand bewaakt station. Van klanten: het landelijke storingsnummer 0800-9009, gratis en dag en nacht bereikbaar, schakelt door naar de netbeheerder in die regio. En steeds vaker uit slimme meters en sensoren die melden dat een straat zonder spanning zit.\n\nDe meldkamer (dispatch), die meldingen aanneemt en monteurs op pad stuurt, legt ze naast elkaar: tien bellers uit één straat zijn één storing.',
          ],
          ask: ['r4'],
        },
        {
          id: 'triage',
          title: 'Triage: wat eerst',
          teach: [
            'Dan triage: wat eerst? Gevaar gaat voor alles: een kapotte kabel die bloot ligt, brand, gaslucht. Daarna de grootte: hoeveel klanten, en zitten er kwetsbare klanten tussen, zoals een zorginstelling.\n\nDe storingsdienst (fault service) is de groep monteurs die dag en nacht oproepbaar is. De opkomsttijd (response time) is de tijd van melding tot een monteur ter plaatse; die hangt af van afstand, verkeer en hoeveel storingen er tegelijk lopen.',
          ],
          ask: ['r1'],
        },
        {
          id: 'phases',
          title: 'Fasen en klantminuten',
          teach: [
            'Een storing heeft fasen: melding, opkomst, lokaliseren, schakelen, repareren. De hersteltijd (restoration time) loopt van het begin van de onderbreking tot de klant weer stroom heeft; voor de meeste klanten eindigt die bij het schakelen, voor een paar pas na de reparatie.\n\nKlantminuten tellen alles op: aantal klanten zonder stroom maal minuten zonder stroom, per groep. Wie de fasen apart meet, ziet waar de minuten zitten: in reizen, zoeken of wachten op materiaal.',
          ],
          ask: ['r2', 'r0', 'c0'],
        },
        {
          id: 'message',
          title: 'Eerlijk communiceren',
          teach: [
            'Communicatie telt mee in hoe klanten een storing beleven. Netbeheerders zetten storingen op een kaart op hun website, met een verwachte hersteltijd. Een te optimistische tijd die drie keer verschuift, doet meer kwaad dan een eerlijke ruime schatting.\n\nVraag in de meldkamer: “Hoe vaak klopte de verwachte hersteltijd binnen een halfuur?” Dat getal zegt veel over hoe goed de meldkamer de storingen in de hand heeft.',
          ],
          ask: ['r5'],
        },
        {
          id: 'compensation',
          title: 'De compensatieregeling',
          teach: [
            'De compensatieregeling: bij een onderbreking van 4 tot 8 uur krijgt een kleine aansluiting (tot 3 × 25 A) € 35, plus € 20 voor elke volgende 4 uur. Grotere kleinverbruikaansluitingen (3 × 35 tot 3 × 80 A) krijgen € 195 plus € 100 per 4 uur. Alleen volle periodes van 4 uur tellen. De netbeheerder betaalt binnen 6 maanden, ongevraagd; gepland werk en sommige uitzonderlijke situaties tellen niet (ACM).\n\nDaardoor is het verschil tussen 3 uur 50 en 4 uur 10 ook geld.',
          ],
          example: {
            kind: 'worked',
            text: 'Om 19:10 valt een LS-kabel uit in een straat in Amersfoort: 60 huishoudens zonder stroom, allemaal 3 × 25 A. Om 19:25 komen de eerste telefoontjes binnen via 0800-9009; slimme meters bevestigen het. De storingsmonteur is om 20:05 ter plaatse, 40 minuten na de melding.\n\nOm 21:25 heeft hij 40 huishoudens via een andere LS-kabel uit hetzelfde netstation teruggeschakeld: 135 minuten zonder stroom. De andere 20 zitten aan het kapotte stuk en zijn om 01:40 terug, na de reparatie: 390 minuten, 6,5 uur.\n\nSamen is dat 13.200 klantminuten. De 20 huishoudens van 6,5 uur vallen in de klasse van 4 tot 8 uur, met € 35 per huishouden: € 700 aan compensatie.',
          },
          ask: ['r3'],
        },
      ],
      said: 'Wat engineers zeggen: “Veertig zijn terug via de andere kabel. De laatste twintig worden een nachtje; dat gaat over de vier uur, dus die krijgen compensatie.”',
      recall: [
        {
          q: 'Waarom zeggen klantminuten meer over een storing dan het aantal getroffen klanten alleen?',
          options: ['Ze wegen het aantal klanten en de duur zonder stroom samen', 'Ze tellen klanten met een zorginstelling zwaarder mee', 'Ze laten zien hoe snel de monteur ter plaatse was', 'Ze zijn de basis voor de vaste vergoeding per klant'],
          answer: 'Ze wegen het aantal klanten en de duur zonder stroom samen',
          why: 'Klantminuten zijn het aantal klanten zonder stroom maal de minuten zonder stroom. Zo telt een korte storing voor veel klanten even mee als een lange voor weinig.',
        },
        {
          q: 'De meldkamer krijgt tegelijk drie meldingen: een uitval met 800 klanten in een woonwijk, een uitval met 40 klanten waar een zorginstelling tussen zit, en een bloot liggende kabel bij een speeltuin. Welke gaat voor?',
          options: ['De uitval met 800 klanten in een woonwijk', 'De uitval met 40 klanten, waaronder een zorginstelling', 'De bloot liggende kabel bij de speeltuin', 'De melding die het eerst binnenkwam'],
          answer: 'De bloot liggende kabel bij de speeltuin',
          why: 'Gevaar gaat voor alles; daarna tellen het aantal klanten en kwetsbare klanten.',
        },
        {
          q: 'Wat is het verschil tussen opkomsttijd en hersteltijd?',
          options: ['Opkomsttijd is voor MS-storingen, hersteltijd voor LS', 'Opkomst eindigt als de monteur er is, herstel als de stroom terug is', 'Beide lopen van de eerste melding tot de storing voorbij is', 'Opkomsttijd loopt van de melding tot de reparatie helemaal klaar is'],
          answer: 'Opkomst eindigt als de monteur er is, herstel als de stroom terug is',
          why: 'De opkomst is één fase; lokaliseren, schakelen en soms repareren komen erna.',
        },
        {
          q: 'Een kleine aansluiting (3 × 25 A) zit 13 uur zonder stroom door een storing. Hoeveel compensatie krijgt de klant?',
          options: ['€ 35', '€ 75', '€ 195', '€ 55'],
          answer: '€ 55',
          why: '€ 35 voor de eerste 4 tot 8 uur, plus € 20 voor de volle periode van 8 tot 12 uur; het 13e uur is geen volle periode van 4 uur. Samen € 55.',
        },
        {
          q: 'Op welke manieren komt een storing bij de netbeheerder binnen? Kies alles wat past.',
          kind: 'all',
          options: ['Een uitschakeling die SCADA meldt', 'Telefoontjes naar het landelijke storingsnummer 0800-9009', 'Een jaaroverzicht van de storingen van vorig jaar', 'Meldingen van slimme meters en sensoren'],
          answers: ['Een uitschakeling die SCADA meldt', 'Telefoontjes naar het landelijke storingsnummer 0800-9009', 'Meldingen van slimme meters en sensoren'],
          why: 'Een storing komt binnen uit het net zelf via SCADA, van klanten via het storingsnummer en steeds vaker uit slimme meters en sensoren. Een jaaroverzicht komt veel te laat.',
        },
        {
          q: 'Een storing duurt langer dan de verwachte hersteltijd op de storingskaart, en die tijd is al drie keer verschoven. Wat had de meldkamer het beste kunnen doen?',
          kind: 'best',
          options: ['De storing van de kaart halen tot de oorzaak bekend is', 'De hersteltijd aanpassen telkens als de monteur iets meldt', 'Een eerlijke, ruime schatting noemen in plaats van een optimistische tijd', 'De klanten bellen zodra de monteur vertrekt'],
          answer: 'Een eerlijke, ruime schatting noemen in plaats van een optimistische tijd',
          close: 'De hersteltijd aanpassen telkens als de monteur iets meldt',
          why: 'Een te optimistische tijd die verschuift doet meer kwaad dan een eerlijke ruime schatting. Meten hoe vaak de verwachte hersteltijd binnen een halfuur klopte, laat zien hoe de meldkamer ervoor staat.',
        },
      ],
      practice: [
        {
          q: 'Zet de fasen van een storing op volgorde, van eerst naar laatst.',
          kind: 'order',
          items: [
            'Melding',
            'Opkomst van de monteur',
            'Lokaliseren van de fout',
            'Schakelen',
            'Repareren',
          ],
          why: 'Een storing loopt van melding via opkomst, lokaliseren en schakelen naar repareren. De meeste klanten hebben na het schakelen weer stroom; een paar wachten op de reparatie.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. De klachten over storingen stijgen, terwijl de SAIDI gelijk blijft. Klanten schrijven: “Ze zeiden twee uur, het werden er vijf.”',
        ask: 'Wat onderzoek je?',
        model: 'Ik zou kijken hoe vaak de verwachte hersteltijd op de storingskaart klopte, en hoe vaak die verschoof. Wie zet die tijd, en op basis waarvan? Daarnaast wil ik de fasen apart zien: opkomst, lokaliseren, schakelen, repareren. Misschien is de storingsduur niet veranderd, maar de belofte wel.',
        rubric: [
          'Vraagt hoe vaak de verwachte hersteltijd klopte',
          'Vraagt wie die tijd zet en hoe',
          'Splitst de storing in fasen om te zien waar de tijd zit',
        ],
      },
      sayIt: 'Leg een klantenservicemedewerker in 60 seconden uit wat er gebeurt nadat een klant 0800-9009 belt, en wanneer hij compensatie krijgt.',
      terms: [
        { term: 'Storingsdienst', def: 'De monteurs die dag en nacht oproepbaar zijn om storingen te verhelpen.' },
        { term: 'Opkomsttijd', def: 'De tijd van melding tot een monteur ter plaatse is.' },
        { term: 'Hersteltijd', def: 'De tijd van het begin van een onderbreking tot de klant weer stroom heeft.' },
        { term: 'Klantminuten', def: 'Aantal klanten zonder stroom × minuten zonder stroom.' },
        { term: 'Compensatieregeling', def: 'De vaste vergoeding die een netbeheerder betaalt bij een storing van 4 uur of langer.' },
      ],
    },
    {
      id: 'eng.gridops.assets',
      gist: 'Assetmanagement beslist wat je inspecteert, repareert en vervangt op risico = faalkans × effect; twee identieke assets kunnen een ander effect hebben.',
      title: 'Assetmanagement en risico',
      pre: [
        {
          q: 'Een 50 jaar oude GPLK-kabel in het MS-net (het oudere kabeltype, met oliedoordrenkt papier in een loden mantel) heeft geen storingshistorie en goede meetresultaten. Wat doet een risicogestuurde assetmanager meestal?',
          options: ['Vervangen, hij is over zijn ontwerplevensduur', 'Binnen een jaar vervangen', 'Een tussenmaatregel instellen, zoals op afstand schakelen', 'In bedrijf houden en blijven monitoren'],
          answer: 'In bedrijf houden en blijven monitoren',
          why: 'Leeftijd alleen is een slechte trigger; veel oude GPLK-kabels zijn erg betrouwbaar.',
        },
      ],
      parts: [
        {
          id: 'risk',
          title: 'Risico is kans maal effect',
          teach: [
            'Assetmanagement is beslissen wat je inspecteert, repareert en vervangt, over alle kabels, stations en transformatoren. De kern is risico = faalkans × effect.\n\nDe faalkans is de kans op falen per jaar, uit storingsstatistieken per assettype, leeftijd en conditie. Het effect is wat er gebeurt als het faalt, gescoord op meerdere bedrijfswaarden: veiligheid, betrouwbaarheid (klantminuten), geld, milieu, wet- en regelgeving en reputatie.',
          ],
          ask: ['r0'],
        },
        {
          id: 'matrix',
          title: 'De risicomatrix en de afweging',
          teach: [
            'Een risicomatrix maakt daar een score van: kansklassen op de ene as, effectklassen op de andere, ingevuld per bedrijfswaarde. Het bedrijf bepaalt welke cellen acceptabel zijn en welke actie vragen.\n\nExperts discussiëren over de wisselkoers tussen waarden: hoeveel klantminuten wegen even zwaar als één veiligheidsincident? Een goede assetmanager legt die keuze op tafel in plaats van haar te verstoppen in de kleuren van de matrix. De module Betrouwbaarheid en assetstrategie werkt de matrix en kritikaliteit uit.',
          ],
          ask: ['r4'],
        },
        {
          id: 'standard',
          title: 'ISO 55000 en NTA 8120',
          teach: [
            'ISO 55000 in één idee: haal de meeste waarde uit je assets over hun hele levensduur door kosten, risico en prestaties af te wegen, met een duidelijke lijn van bedrijfsdoelen naar elke beslissing over een kabel of transformator.\n\nHet is geen techniek maar een managementsysteem: beleid, strategie, plannen, en leren van elke storing. Nederlandse netbeheerders werken volgens NTA 8120, de Nederlandse norm voor assetmanagement van elektriciteits- en gasnetten, die op dezelfde ideeën bouwt.',
          ],
          ask: ['r3'],
        },
        {
          id: 'effect',
          title: 'Effect en typeproblemen',
          teach: [
            'Het effect verschilt vaak meer dan de kans. Een 10/0,4 kV-transformator die 150 huizen voedt en een MS-kabel die een ziekenhuis en 3.000 klanten voedt, kunnen dezelfde faalkans hebben en een heel andere prioriteit.\n\nSommige problemen zijn een typeprobleem: een moftype, een model schakelinstallatie (de kast met schakelaars in een station) of een kabelpartij met een bekende zwakte. Dat krijgt een programma voor de hele populatie, met intussen een tussenmaatregel, zoals alleen op afstand schakelen zodat niemand ervoor staat.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'replace',
          title: 'Vervangen: de afweging',
          teach: [
            'Vervangingsbeslissingen vergelijken opties: doorgaan met meer inspectie, reviseren, nu vervangen, of later vervangen samen met ander werk in die straat.\n\nDe vraag waarmee je serieus genomen wordt: “Wordt deze vervanging gedreven door conditie, door een typeprobleem, of door capaciteit?” Met de energietransitie wordt veel vervanging gedreven doordat assets te klein zijn, niet te oud. Dat verandert waarmee je ze vervangt.',
          ],
          example: {
            kind: 'faded',
            text: 'Er is dit jaar budget voor één vervanging.\n\nKandidaat A: een type MS-schakelinstallatie (de kast met schakelaars in een station) met een bekende faalwijze, faalkans 1 op 50 per jaar; als hij faalt kan hij in brand vliegen, en zitten 2.000 klanten 3 uur zonder stroom. Kandidaat B: een LS-kabel met een kans van 1 op 5 per jaar; als die faalt, zitten 40 klanten 4 uur zonder stroom.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'Vergelijk de verwachte klantminuten per jaar, kans maal klanten maal minuten: A komt op zo’n 7.200, B op zo’n 1.900.\n\nA is alleen op betrouwbaarheid al hoger, en heeft ook een veiligheidseffect, dat in bijna elke risicomatrix het zwaarst weegt. Dus A eerst.\n\nOmdat het een typeprobleem is: vraag hoeveel van hetzelfde type er nog in het net zitten, en welke tussenmaatregelen daarvoor gelden, zoals alleen op afstand schakelen. Voor B: blijven monitoren en proberen te bundelen met ander werk in die straat.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Het gaat niet om leeftijd. Dat type schakelinstallatie heeft een bekende faalwijze, dus de hele populatie zit in het vervangingsprogramma.”',
      recall: [
        {
          q: 'Een assetmanager kiest tussen twee kabels. De ene faalt vaak, maar treft weinig klanten. De andere faalt zelden, maar voedt een ziekenhuis. Wat is de beste basis om ze te vergelijken?',
          kind: 'best',
          options: ['De faalkans per jaar van beide kabels', 'De leeftijd van beide kabels', 'De faalkans maal het effect van falen, op meerdere bedrijfswaarden', 'De aanschafprijs van een vervangende kabel'],
          answer: 'De faalkans maal het effect van falen, op meerdere bedrijfswaarden',
          close: 'De faalkans per jaar van beide kabels',
          why: 'Risico is faalkans maal effect. Een kabel die zelden faalt maar een ziekenhuis voedt, kan een hoger risico hebben dan een kabel die vaak faalt bij weinig klanten.',
        },
        {
          q: 'Twee identieke transformatoren zijn even oud en hebben dezelfde meetresultaten, maar de één krijgt een veel hogere vervangingsprioriteit. Wat verklaart dat het best?',
          options: ['Ze voeden andere klanten, dus het effect van falen verschilt', 'De één staat dichter bij het onderstation en heeft daardoor een hogere faalkans', 'De toezichthouder bepaalt per transformator welke prioriteit hij krijgt', 'De één is duurder in onderhoud en het onderhoudsbudget bepaalt de rangorde'],
          answer: 'Ze voeden andere klanten, dus het effect van falen verschilt',
          why: 'Zelfde kans, ander effect, ander risico.',
        },
        {
          q: 'Een bepaald moftype faalt vaak in de hele regio. Hoe pak je dat meestal aan?',
          options: ['Als losse storing, die je na iedere uitval opnieuw repareert', 'Als capaciteitsprobleem, op te lossen met een zwaardere kabel', 'Als typeprobleem, met een programma voor de hele populatie', 'Als conditieprobleem, met extra inspecties van de moffen'],
          answer: 'Als typeprobleem, met een programma voor de hele populatie',
          why: 'Een bekende zwakte in een type pak je aan voor elk exemplaar van dat type, niet één voor één.',
        },
        {
          q: 'Een netbeheerder wil werken volgens ISO 55000 en vraagt wat dat in de praktijk van zijn assetmanagers vraagt. Wat is de kern?',
          options: ['Assets vervangen aan het eind van hun ontwerplevensduur, hoe ze er ook bij staan', 'Een digital twin gebruiken bij ieder afzonderlijk besluit over assets', 'Assets jaarlijks inspecteren in de hele regio, zonder uitzondering', 'Kosten, risico en prestaties over de levensduur afwegen, gekoppeld aan doelen'],
          answer: 'Kosten, risico en prestaties over de levensduur afwegen, gekoppeld aan doelen',
          why: 'Het is een managementsysteem om waarde uit assets te halen, geen vervangingsregel.',
        },
        {
          q: 'Welke bedrijfswaarden scoort het effect van falen bij assetmanagement? Kies alles wat past.',
          kind: 'all',
          options: ['Veiligheid van mensen en omgeving', 'Betrouwbaarheid, in klantminuten', 'Milieu en wet- en regelgeving', 'Het aantal jaren dat de asset al in bedrijf is'],
          answers: ['Veiligheid van mensen en omgeving', 'Betrouwbaarheid, in klantminuten', 'Milieu en wet- en regelgeving'],
          why: 'Het effect wordt gescoord op veiligheid, betrouwbaarheid, geld, milieu, wet- en regelgeving en reputatie. De leeftijd van een asset is een gegeven voor de faalkans, geen bedrijfswaarde.',
        },
        {
          q: 'De energietransitie maakt dat veel kabels en stations te klein worden in plaats van te oud. Wat verandert dat aan de vervangingsbeslissing?',
          options: ['Je vervangt ze pas als ze 50 jaar oud zijn', 'Capaciteit wordt de drijfveer, en je vervangt ze door een zwaardere variant', 'Je laat ze staan tot ze falen, want ze zijn niet oud', 'Je vervangt ze zonder risicoafweging, omdat het toch moet'],
          answer: 'Capaciteit wordt de drijfveer, en je vervangt ze door een zwaardere variant',
          why: 'Met de energietransitie wordt veel vervanging gedreven doordat assets te klein zijn, niet te oud. Dat verandert waarmee je ze vervangt en wanneer.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke drijfveer van vervanging aan wat je ermee doet.',
          kind: 'match',
          pairs: [
            ['Conditie', 'Inspecteren of vervangen op grond van metingen en storingen'],
            ['Typeprobleem', 'Een programma voor de hele populatie, met een tussenmaatregel'],
            ['Capaciteit', 'Vervangen door een zwaardere asset, samen met het verzwaringswerk'],
          ],
          why: 'Bij conditie kijk je naar metingen en storingen, een typeprobleem krijgt een programma voor de hele populatie en bij capaciteit combineer je vervanging met verzwaring.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. De assetmanager laat een plan zien om 400 MS-stations te vervangen, vooral gekozen omdat ze ouder zijn dan 50 jaar.',
        ask: 'Wat vraag je?',
        model: 'Hoeveel hiervan wordt gedreven door conditie, door typeproblemen, en door capaciteit? Voor het deel op leeftijd: wat zeggen de storingsdata over deze typen na 50 jaar? En als capaciteit in sommige gebieden de echte drijfveer is, kunnen we vervanging dan combineren met de verzwaring, zodat we die stations maar één keer openen?',
        rubric: [
          'Scheidt conditie, typeprobleem en capaciteit als drijfveren',
          'Vraagt om storingsdata in plaats van leeftijd als reden te accepteren',
          'Zoekt naar combineren van vervanging met capaciteitswerk',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit hoe een netbeheerder beslist welke kabel of welk station het eerst vervangen wordt.',
      terms: [
        { term: 'Risico', def: 'Faalkans maal effect, gescoord op meerdere bedrijfswaarden.' },
        { term: 'Risicomatrix', def: 'Raster dat gevolg tegen kans zet, meestal elk van 1 tot 5, om risico’s te rangschikken.' },
        { term: 'ISO 55000', def: 'Norm voor assetmanagement: waarde uit assets door kosten, risico en prestaties af te wegen.' },
        { term: 'NTA 8120', def: 'De Nederlandse norm voor assetmanagement van elektriciteits- en gasnetten.' },
        { term: 'Typeprobleem', def: 'Een bekende zwakte in een bepaald assettype, die je voor de hele populatie aanpakt.' },
        { term: 'Tussenmaatregel', def: 'Een tijdelijke regel die het risico van een zwakke asset beperkt tot hij vervangen is, zoals alleen op afstand schakelen.' },
      ],
    },
    {
      id: 'eng.gridops.learn',
      gist: 'Registreer elke storing met een bruikbare oorzaak en kijk naar klantminuten per oorzaak, niet alleen naar aantallen; gemiddelden verbergen de slechtst bediende klanten.',
      title: 'Leren van storingen',
      pre: [
        {
          q: 'Een regio wil zijn uitvalminuten omlaag. Waar kijk je het eerst naar?',
          options: ['De klantminuten per oorzaak en per streng', 'Het aantal storingen per oorzaak, van hoog naar laag', 'De leeftijd van de kabels en moffen in de regio', 'Het aantal monteurs met storingsdienst in de regio'],
          answer: 'De klantminuten per oorzaak en per streng',
          why: 'Veel kleine storingen kunnen weinig minuten kosten, één lange streng heel veel; de minuten wijzen waar de winst zit.',
        },
      ],
      parts: [
        {
          id: 'register',
          title: 'De storingsregistratie',
          teach: [
            'Elke onderbreking wordt geregistreerd: oorzaak, getroffen asset, aantal klanten, duur. Die storingsregistratie (outage registration) voedt het jaarlijkse rapport van Netbeheer Nederland over de betrouwbaarheid van de netten, en vooral de eigen analyses.\n\nDe kwaliteit hangt af van wat de monteur ’s nachts invult. “Oorzaak onbekend” bij een derde van de storingen maakt elke analyse blind. Vraag: “Hoeveel storingen hebben een bekende oorzaak?”',
          ],
          ask: ['r0'],
        },
        {
          id: 'pareto',
          title: 'Twee pareto’s: aantallen en minuten',
          teach: [
            'Maak twee pareto’s: storingen per oorzaak, en klantminuten per oorzaak en per streng. Die geven vaak een ander beeld. Graafschade, een graafmachine die een kabel raakt, is de grootste externe oorzaak en komt vaak voor, maar raakt meestal één LS-kabel. Een mof die faalt in een MS-ring kost veel meer minuten.\n\nGraafschade voorkom je samen met aannemers en gemeenten: de KLIC-melding is verplicht onder de WIBON, de wet over informatie van kabels en leidingen, maar handgraven bij kabels gebeurt niet altijd.',
          ],
          ask: ['r1'],
        },
        {
          id: 'repeat',
          title: 'Herhaalstoringen en slechtst bediende klanten',
          teach: [
            'Een herhaalstoring is dezelfde faalwijze op dezelfde asset die terugkomt, een teken dat de grondoorzaak niet is opgelost. Zie je meerdere storingen in moffen van één type, dan is het een typeprobleem voor het assetmanagement, niet langer een reparatie.\n\nGemiddelden verbergen de slechtst bediende klanten: klanten die vaak of lang zonder stroom zitten, meestal aan één lange streng. Een regio met een prima SAIDI kan een dorp hebben dat vier keer per jaar uitvalt.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'planned',
          title: 'Gepland en ongepland',
          teach: [
            'Geplande uitvalminuten zijn inmiddels groter dan ongeplande: in 2025 27,2 tegen 23,4 minuten per klant, in 2024 nog 23,3 tegen 23,9 (Netbeheer Nederland). Met meer verzwaring en vervanging stijgt het geplande deel vanzelf.\n\nTegenmiddelen: bundelen in één onderbreking, een aggregaat inzetten zodat klanten stroom houden tijdens het werk, en waar het kan schakelen zonder onderbreking. Het is een afweging tussen kosten, werk dat sneller af is, en minuten voor klanten.',
          ],
          ask: ['r3'],
        },
        {
          id: 'review',
          title: 'De lerende evaluatie',
          teach: [
            'Na een grote storing helpt een lerende evaluatie (learning review): wat gebeurde er, wat wisten mensen op dat moment, wat werkte en wat niet? Zonder schuld te zoeken, anders hoor je de helft niet; de module Veilig werken op de vloer en in het station behandelt die cultuur.\n\nDe uitkomst hoort in de planning: meer op afstand bedienbare stations op de strengen met de meeste minuten (zie Schakelinstallaties en beveiliging), een programma voor een moftype, afspraken met een gemeente over graafwerk.',
          ],
          example: {
            kind: 'faded',
            text: 'Een regio had vorig jaar 400 MS-storingen, samen 2,4 miljoen klantminuten. Per oorzaak: graafschade 140 storingen (20% van de klantminuten), moffen 120 storingen (45% van de klantminuten), veroudering van kabel 60 storingen (15%), overig en onbekend 80 storingen (20%).\n\nHet regioteam wil een campagne tegen graafschade, “want dat is de grootste oorzaak”.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'Graafschade is 35% van de storingen, maar 20% van de minuten: zo’n 480.000 klantminuten. Moffen zijn 30% van de storingen en 45% van de minuten: zo’n 1.080.000. Op minuten wint de mof.\n\nVolgende vraag: zijn het moffen van één type of uit één periode? Dan is het een typeprobleem voor het assetmanagement. Kijk ook welke strengen de meeste minuten maken; daar helpen op afstand bedienbare stations het snelst. De campagne tegen graafschade kan door, maar is niet de grootste hefboom. En die 80 “overig en onbekend”: verbeter de registratie.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Graafschade halen we vaak, maar dat is één straat. Die moffen leggen een hele ring plat.”',
      recall: [
        {
          q: 'Bij een groot deel van de storingen in een regio staat als oorzaak “onbekend” geregistreerd. Wat is daarvan het belangrijkste gevolg voor de analyse?',
          options: ['De klantminuten per oorzaak worden te hoog berekend', 'De storingen tellen niet mee in het jaarrapport', 'Je ziet niet waar de minuten vandaan komen, dus de analyse wordt blind', 'De monteurs krijgen de schuld van de onbekende storingen'],
          answer: 'Je ziet niet waar de minuten vandaan komen, dus de analyse wordt blind',
          why: 'Wat de monteur ’s nachts invult, bepaalt de kwaliteit van elke analyse. Is de oorzaak vaak onbekend, dan kun je niet zien waar de winst zit.',
        },
        {
          q: 'Waarom kijk je naar klantminuten per oorzaak en niet alleen naar het aantal storingen?',
          options: ['Klantminuten zijn nauwkeuriger geregistreerd dan het aantal storingen', 'Een oorzaak met weinig storingen kan de meeste minuten kosten', 'Het aantal storingen dient voor de monteursplanning, niet voor analyse', 'Graafschade is de grootste oorzaak, dus daar zit de winst'],
          answer: 'Een oorzaak met weinig storingen kan de meeste minuten kosten',
          why: 'Een MS-storing raakt veel meer klanten dan een LS-storing; het aantal alleen zegt niet waar de winst zit.',
        },
        {
          q: 'Een regio heeft een goede SAIDI, maar één dorp valt vier keer per jaar uit. Hoe heet die groep?',
          options: ['Klanten met een herhaalstoring', 'Klanten met graafschade', 'Klanten op een typeprobleem', 'Slechtst bediende klanten'],
          answer: 'Slechtst bediende klanten',
          why: 'Gemiddelden verbergen klanten die vaak of lang zonder stroom zitten.',
        },
        {
          q: 'In 2025 zijn de geplande uitvalminuten per klant groter dan de ongeplande. Waarom stijgen ze de komende jaren waarschijnlijk verder?',
          options: ['Omdat er meer verzwaring en vervanging nodig is', 'Omdat de ACM anders gaat tellen', 'Omdat er meer graafschade in de straten komt', 'Omdat aannemers vaker te laat komen bij het werk'],
          answer: 'Omdat er meer verzwaring en vervanging nodig is',
          why: 'Meer werk aan het net betekent meer geplande onderbrekingen, tenzij je bundelt of aggregaten inzet.',
        },
        {
          q: 'Zet de stappen van een lerende evaluatie na een grote storing op volgorde.',
          kind: 'order',
          items: [
            'Reconstrueer de tijdlijn met de betrokkenen',
            'Vraag wat mensen op elk moment wisten',
            'Zoek wat werkte en wat niet, zonder schuld te zoeken',
            'Vertaal de les naar planning of assets',
          ],
          why: 'Je begint met de tijdlijn en wat mensen wisten, zoekt zonder schuld wat werkte en wat niet, en vertaalt de les naar planning of assets.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke term aan wat hij betekent.',
          kind: 'match',
          pairs: [
            ['Herhaalstoring', 'Dezelfde faalwijze op dezelfde asset die terugkomt'],
            ['Typeprobleem', 'Meerdere storingen in moffen of installaties van één type'],
            ['Slechtst bediende klanten', 'Klanten die vaak of lang zonder stroom zitten, meestal aan één lange streng'],
          ],
          why: 'Een herhaalstoring laat zien dat de grondoorzaak niet is opgelost. Meerdere storingen in één type maken er een typeprobleem van, en een goede SAIDI kan slechtst bediende klanten verbergen.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. Na een storing van zes uur in een stadswijk wil de directie weten “wie dit fout heeft gedaan”.',
        ask: 'Wat stel je voor?',
        model: 'Ik zou een lerende evaluatie voorstellen in plaats van een schuldvraag: met de betrokkenen de tijdlijn reconstrueren en vragen wat ze op elk moment wisten. Daarna kijken of het een herhaalstoring of typeprobleem is, en wat het voor de planning betekent: afstandsbediening op die streng, een moffenprogramma, of andere afspraken met de meldkamer.',
        rubric: [
          'Kiest een lerende evaluatie boven schuld zoeken',
          'Reconstrueert de tijdlijn met wat mensen toen wisten',
          'Vertaalt de les naar maatregelen in planning of assets',
        ],
      },
      sayIt: 'Leg een regiomanager in 60 seconden uit waarom de grootste oorzaak van storingen niet altijd de grootste oorzaak van uitvalminuten is.',
      terms: [
        { term: 'Storingsregistratie', def: 'Het vastleggen van elke onderbreking met oorzaak, asset, aantal klanten en duur.' },
        { term: 'Graafschade', def: 'Schade aan een kabel door graafwerk, de grootste externe oorzaak van storingen.' },
        { term: 'Herhaalstoring', def: 'Dezelfde faalwijze op dezelfde asset die terugkomt, een teken dat de grondoorzaak niet is opgelost.' },
        { term: 'Slechtst bediende klanten', def: 'Klanten die veel vaker of langer dan gemiddeld zonder stroom zitten.' },
        { term: 'Lerende evaluatie', def: 'Een bespreking na een incident die zoekt wat er gebeurde en wat mensen wisten, zonder schuld te zoeken.' },
      ],
    },

    // ── Onderwerp 4: Congestiemanagement in de bedrijfsvoering ──
    {
      id: 'eng.gridops.cmbasics',
      gist: 'Congestiemanagement stuurt afname of invoeding op piekmomenten: redispatch via GOPACS, of een contract waarbij de klant onder een afgesproken grens blijft.',
      title: 'Congestiemanagement in de bedrijfsvoering',
      pre: [
        {
          q: 'Een netbeheerder verwacht morgen tussen 17:00 en 19:00 dat een transformator in een onderstation te zwaar belast wordt. Wat kan hij vandaag nog doen?',
          options: ['De transformator vóór morgenavond laten vervangen', 'Flexibiliteit inkopen bij een klant in het gebied', 'De toezichthouder ACM vragen de limiet van de transformator voor morgen te verhogen', 'Afwachten: de beveiliging schakelt de transformator zo nodig uit'],
          answer: 'Flexibiliteit inkopen bij een klant in het gebied',
          why: 'Vervangen kost jaren; voor morgen koopt de netbeheerder flexibiliteit in, bijvoorbeeld via GOPACS of een contract.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'Wat congestiemanagement is',
          teach: [
            'Congestiemanagement betekent afname of invoeding op piekmomenten sturen met contracten of betaalde flexibiliteit, zodat er meer klanten op een vol net passen. De module Het elektriciteitsnet legt uit waarom het net vol zit, Netplanning en de energietransitie welke contractvormen er zijn. Deze les gaat over het dagelijkse werk.\n\nBij veel netbeheerders zit daarvoor een team naast het bedrijfsvoeringscentrum. Het voorspelt elke dag de belasting voor morgen, per station en per kwartier, en grijpt in waar die boven de grens komt.',
          ],
          ask: ['r4'],
        },
        {
          id: 'redispatch',
          title: 'Redispatch via GOPACS',
          teach: [
            'Het eerste middel is redispatch: productie of verbruik verschuiven van binnen een congestiegebied naar erbuiten. Dat gaat via GOPACS, het gezamenlijke platform van TenneT en de regionale netbeheerders, sinds 2019.\n\nDe netbeheerder zet een vraag uit. Een partij binnen het gebied biedt aan om minder af te nemen of minder in te voeden, via een handelsplatform dat op GOPACS is aangesloten, zoals ETPA of EPEX SPOT. GOPACS koppelt dat aan een tegengestelde order buiten het gebied, zodat de landelijke balans gelijk blijft.',
          ],
          ask: ['r1'],
        },
        {
          id: 'contract',
          title: 'CSP en capaciteitscontract',
          teach: [
            'De netbeheerder betaalt het prijsverschil tussen die twee orders, de spread. De meeste bedrijven doen niet zelf mee, maar via een CSP (congestion service provider): een partij die het flexibele vermogen van klanten bundelt en aanbiedt.\n\nHet tweede middel is een contract. Met het capaciteitsbeperkingscontract (CBC) krijgt een klant betaald om onder een afgesproken grens te blijven als de netbeheerder erom vraagt, op vaste momenten of een dag vooraf afgeroepen; sinds mei 2026 heeft het capaciteitssturingscontract (CSC) het grotendeels vervangen. Dat is zekerder dan hopen op biedingen.',
          ],
          ask: ['r2', 'r3', 'c0'],
        },
        {
          id: 'regulated',
          title: 'Gereguleerde vergoeding en prognose',
          teach: [
            'Wat als de biedingen te duur zijn? Dan mag de netbeheerder, volgens de regels in de Systeemcode, overstappen op een gereguleerde vergoeding in plaats van de marktprijs. Netbeheer Nederland noemt dat niet-marktgebaseerd congestiemanagement.\n\nEen typische fout in de praktijk: een prognose die alleen op vorig jaar leunt, terwijl er sinds dit voorjaar een laadplein en drie warmtepompen bij zijn gekomen. Vraag het team: “Hoe vaak klopte de prognose van gisteren voor vandaag?”',
          ],
          ask: ['r0'],
        },
        {
          id: 'cycle',
          title: 'De dagelijkse cyclus',
          teach: [
            'De dagelijkse cyclus: prognose voor morgen, beslissen of er een tekort is, flexibiliteit inkopen of afroepen, de belasting in de gaten houden, en achteraf controleren of de klant echt leverde en afrekenen.\n\nDat is werk met deadlines: biedingen moeten op tijd binnen zijn, en een afroep onder een contract moet vóór een afgesproken tijdstip. Een team dat dit soepel doet, kan meer klanten op hetzelfde net toelaten.',
          ],
          example: {
            kind: 'worked',
            text: 'Een onderstation bij een bedrijventerrein van Liander mag 40 MW dragen. De prognose voor morgen: 43 MW tussen 17:00 en 19:00, door koude en een nieuw laadplein. Tekort: 3 MW, 2 uur lang.\n\nHet team zet een vraag uit op GOPACS. Een koelhuis in het gebied biedt via zijn CSP aan om 3 MW minder af te nemen; buiten het gebied neemt een partij 3 MW meer af, zodat de landelijke balans gelijk blijft. Het prijsverschil is € 80 per MWh.\n\nDat is 6 MWh aan redispatch en kost de netbeheerder € 480. Morgen om 19:15 kijkt het team of het koelhuis echt minderde.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “De prognose zegt 43 op een trafo van 40. We hebben drie megawatt nodig van vijf tot zeven, de vraag staat op GOPACS.”',
      recall: [
        {
          q: 'De biedingen voor redispatch in een gebied zijn te duur. Wat mag de netbeheerder dan volgens de regels in de Systeemcode doen?',
          options: ['De biedingen weigeren en de klant op de wachtrij zetten', 'Overstappen op een gereguleerde vergoeding in plaats van de marktprijs', 'De transformator binnen een week laten vervangen', 'Het GOPACS-platform voor dat gebied sluiten'],
          answer: 'Overstappen op een gereguleerde vergoeding in plaats van de marktprijs',
          why: 'Zijn de biedingen te duur, dan mag de netbeheerder een gereguleerde vergoeding gebruiken in plaats van de marktprijs. Netbeheer Nederland noemt dat niet-marktgebaseerd congestiemanagement.',
        },
        {
          q: 'Waarom koppelt GOPACS een order binnen het congestiegebied aan een tegengestelde order erbuiten?',
          options: ['Omdat de klant anders niet betaald krijgt voor zijn bod', 'Zodat de landelijke balans gelijk blijft', 'Omdat TenneT dat als eigenaar van GOPACS eist', 'Zodat de prijs voor de netbeheerder zo laag mogelijk is'],
          answer: 'Zodat de landelijke balans gelijk blijft',
          why: 'Minder binnen en evenveel meer buiten het gebied: het knelpunt verdwijnt zonder het landelijke evenwicht te verstoren.',
        },
        {
          q: 'Wat doet een CSP?',
          options: ['Het bundelt het flexibele vermogen van klanten en biedt het aan', 'Het koppelt een order in het gebied aan een order erbuiten', 'Het keurt de biedingen goed namens de toezichthouder ACM', 'Het voorspelt voor de netbeheerder de belasting per station'],
          answer: 'Het bundelt het flexibele vermogen van klanten en biedt het aan',
          why: 'De meeste bedrijven handelen niet zelf; een CSP doet dat voor ze, ook op GOPACS.',
        },
        {
          q: 'Wat is het voordeel van een capaciteitsbeperkingscontract boven alleen redispatch?',
          options: ['Het verschuift productie naar buiten het gebied', 'Er is geen prognose van de belasting voor nodig', 'De netbeheerder weet vooraf dat hij kan afroepen', 'Het geldt ook voor huishoudens met een warmtepomp'],
          answer: 'De netbeheerder weet vooraf dat hij kan afroepen',
          why: 'Met een CBC is de klant verplicht onder de grens te blijven als erom gevraagd wordt; bij redispatch hoop je op biedingen.',
        },
        {
          q: 'Welke omschrijving past bij congestiemanagement?',
          options: ['Een transformator zwaarder maken zodat het net minder vol zit', 'Klanten van het net afkoppelen als het te druk wordt', 'Een nieuw onderstation bouwen zodat de piek past', 'Afname of invoeding op piekmomenten sturen met contracten of betaalde flexibiliteit'],
          answer: 'Afname of invoeding op piekmomenten sturen met contracten of betaalde flexibiliteit',
          why: 'Congestiemanagement stuurt afname of invoeding op piekmomenten met contracten of betaalde flexibiliteit, zodat er meer klanten op een vol net passen. Verzwaren is wat het overbrugt.',
        },
        {
          q: 'Zet de dagelijkse cyclus van het congestieteam op volgorde.',
          kind: 'order',
          items: [
            'Prognose voor morgen maken',
            'Beslissen of er een tekort is',
            'Flexibiliteit inkopen of afroepen',
            'De belasting in de gaten houden',
            'Achteraf controleren of de klant leverde en afrekenen',
          ],
          why: 'Het team begint met de prognose, beslist over een tekort, koopt flexibiliteit in of roept af, houdt de belasting in de gaten en controleert achteraf de levering.',
        },
      ],
      practice: [
        {
          q: 'Koppel elk middel aan hoe het werkt.',
          kind: 'match',
          pairs: [
            ['Redispatch', 'Productie of verbruik verschuiven van binnen naar buiten het congestiegebied'],
            ['Capaciteitsbeperkingscontract', 'Een klant blijft op afroep onder een afgesproken grens'],
            ['CSP', 'Bundelt flexibel vermogen van klanten en biedt het aan'],
            ['Gereguleerde vergoeding', 'Een vaste vergoeding in plaats van de marktprijs als de biedingen te duur zijn'],
          ],
          why: 'Redispatch verschuift vermogen over de grens van het gebied, een contract verplicht de klant op afroep onder een grens te blijven, een CSP bundelt het aanbod en een gereguleerde vergoeding vervangt een te dure marktprijs.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. Het congestieteam is drie mensen groot en werkt elke dag tot laat om biedingen op tijd uit te zetten. Ze vragen of jij “het proces kunt stroomlijnen”.',
        ask: 'Wat vraag je eerst?',
        model: 'Ik zou met ze één dag doorlopen: hoe komt de prognose tot stand, welke deadlines zijn er, en waar gaat de tijd heen? Hoe vaak klopte de prognose, en hoe vaak zetten ze een vraag uit die achteraf niet nodig was? En welk deel van het werk is handwerk, zoals data overtypen, dat geautomatiseerd kan?',
        rubric: [
          'Wil de dagelijkse cyclus met deadlines zien',
          'Vraagt naar de kwaliteit van de prognose',
          'Zoekt naar handwerk dat vervalt of geautomatiseerd kan',
        ],
      },
      sayIt: 'Leg een collega van de klantenservice in 60 seconden uit wat er gebeurt als het congestieteam morgen een tekort ziet.',
      terms: [
        { term: 'Congestiemanagement', def: 'Afname of invoeding op piekmomenten sturen met contracten of betaalde flexibiliteit, zodat er meer klanten op een vol net passen.' },
        { term: 'GOPACS', def: 'Het gezamenlijke platform van de Nederlandse netbeheerders om flexibiliteit tegen congestie in te kopen, vooral als redispatch.' },
        { term: 'Redispatch', def: 'Productie of verbruik verschuiven van binnen een congestiegebied naar erbuiten.' },
        { term: 'CSP', def: 'Congestion service provider: een partij die het flexibele vermogen van klanten bundelt en aanbiedt voor congestiemanagement.' },
        { term: 'Capaciteitsbeperkingscontract', def: 'CBC: een klant krijgt betaald om onder een afgesproken grens te blijven als de netbeheerder erom vraagt; sinds mei 2026 grotendeels vervangen door het CSC.' },
      ],
    },
    {
      id: 'eng.gridops.cmstudy',
      gist: 'Voor er een wachtrij komt, onderzoekt de netbeheerder of congestiemanagement het tekort oplost, eerst met vrijwillig flexibel vermogen en pas daarna met verplichte deelname.',
      title: 'Het congestieonderzoek',
      pre: [
        {
          q: 'Er komen meer aanvragen binnen dan een onderstation kan dragen. Wat moet de netbeheerder doen voordat hij nieuwe klanten op een wachtrij zet?',
          options: ['Onderzoeken of flexibiliteit het oplost', 'Direct de wachtrij openen, op volgorde van binnenkomst', 'De nieuwe aanvragen schriftelijk weigeren', 'Meteen een nieuw onderstation gaan bouwen'],
          answer: 'Onderzoeken of flexibiliteit het oplost',
          why: 'De code vraagt eerst een congestieonderzoek; pas als congestiemanagement het niet oplost, volgt de wachtrij.',
        },
      ],
      parts: [
        {
          id: 'shortage',
          title: 'Transportschaarste en het onderzoek',
          teach: [
            'Als de vraag naar transport groter wordt dan het net kan dragen, spreekt de netbeheerder eerst van transportschaarste: de verwachte piek, inclusief toegezegde capaciteit en groei, is groter dan wat het net kan dragen.\n\nVoordat er een wachtrij komt, doet hij een congestieonderzoek (congestion study): kan congestiemanagement het tekort oplossen, en hoeveel ruimte maakt dat vrij? Hij kondigt het onderzoek aan en vraagt klanten in het gebied om hun flexibel vermogen.',
          ],
          ask: ['r0'],
        },
        {
          id: 'voluntary',
          title: 'Vrijwillig flexibel vermogen',
          teach: [
            'Flexibel vermogen is vermogen dat een klant op afroep kan verschuiven of verlagen: een koelhuis dat een uur later koelt, een batterij, een fabriek met een gasketel als reserve. Volgens Netbeheer Nederland worden klanten met een aansluiting boven 500 kW gevraagd om aan te bieden; ze bepalen zelf hoeveel en tegen welke prijs.\n\nPas als er te weinig vrijwillig aanbod is, volgt verplichte deelname.',
          ],
          ask: ['r4'],
        },
        {
          id: 'mandatory',
          title: 'Verplichte deelname',
          teach: [
            'Verplichte deelname: in een congestiegebied kan de netbeheerder klanten met een aansluiting vanaf 1 MW verplichten om mee te doen; hij legt zelf de ondergrens vast. Bedrijven met 60 MW of meer gecontracteerd vermogen doen altijd mee, ook buiten congestiegebieden. Bedrijven in de vitale infrastructuur zijn vrijgesteld.\n\nOok verplicht bepaalt de klant zelf zijn prijs. In principe biedt hij al zijn gecontracteerd vermogen aan; een afnemer die dat niet kan, legt schriftelijk uit waarom. Producenten krijgen drie maanden voor een aanbod, afnemers zes.',
          ],
          ask: ['r1'],
        },
        {
          id: 'outcome',
          title: 'De uitkomst van het onderzoek',
          teach: [
            'De uitkomst. Is congestiemanagement mogelijk, dan maakt het capaciteit vrij die de netbeheerder via de wachtrij uitgeeft, volgens de regels voor maatschappelijk prioriteren. Is het niet mogelijk, dan staat in het rapport waarom, en wanneer de verzwaring klaar is.\n\nZijn de prijzen van het aanbod onredelijk hoog, dan krijgen klanten een gereguleerde vergoeding: een vaste, wettelijk bepaalde prijs in plaats van hun eigen bod.',
          ],
          ask: ['r2', 'r3', 'c0'],
        },
        {
          id: 'reliable',
          title: 'Hoe betrouwbaar is flex',
          teach: [
            'Waar experts over discussiëren: hoe betrouwbaar is aangeboden flexibiliteit? Een bedrijf dat op papier 2 MW kan minderen, doet dat misschien niet op een koude dinsdag in januari met een volle orderportefeuille.\n\nEen goed onderzoek kijkt daarom niet alleen naar het totaal aangeboden, maar naar wat er op het piekmoment zeker is. Vraag het team: “Hoeveel van het aangeboden vermogen hebben we vorige winter echt zien leveren?”',
          ],
          example: {
            kind: 'worked',
            text: 'Een onderstation van Enexis mag 50 MW dragen. Met bestaande klanten en toegezegde capaciteit verwacht Enexis een winterpiek van 56 MW: 6 MW tekort, op zo’n 200 uur per jaar. Op de wachtrij staat 9 MW aan nieuwe aanvragen.\n\nIn het congestieonderzoek bieden vier bedrijven samen 10 MW flexibel vermogen aan dat op het piekmoment zeker beschikbaar is. Daarvan is 6 MW nodig om het bestaande tekort te dekken. Er blijft 4 MW over.\n\nDie 4 MW gaat naar de wachtrij, in de volgorde van de prioriteringsregels. De andere 5 MW blijft wachten op de verzwaring of op meer flexibel vermogen.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Het onderzoek leverde tien megawatt op, zes gaan op aan het gat dat er al was. Vier kunnen we vrijgeven.”',
      recall: [
        {
          q: 'Een station heeft nu ruimte, maar er is veel capaciteit toegezegd aan klanten die nog moeten bouwen. Waarom kan er toch transportschaarste zijn?',
          options: ['Omdat de netbeheerder de huidige belasting telt, zonder groei', 'Omdat toegezegde capaciteit en groei meetellen in de verwachte piek', 'Omdat toegezegde capaciteit pas bij de bouw in de belasting verschijnt', 'Omdat de ACM de grens van het station voor de piek verlaagt'],
          answer: 'Omdat toegezegde capaciteit en groei meetellen in de verwachte piek',
          why: 'Transportschaarste ontstaat als de verwachte piek, inclusief toegezegde capaciteit en groei, groter is dan wat het net kan dragen. Alleen kijken naar de belasting van nu mist dat.',
        },
        {
          q: 'Welk bedrijf doet volgens de regels altijd mee aan congestiemanagement, ook buiten congestiegebieden?',
          options: ['Een bedrijf met een aansluiting boven 500 kW', 'Een bedrijf met een aansluiting vanaf 1 MW, ook in een gebied zonder congestie', 'Een bedrijf met 60 MW of meer gecontracteerd vermogen', 'Een bedrijf dat deel is van de vitale infrastructuur'],
          answer: 'Een bedrijf met 60 MW of meer gecontracteerd vermogen',
          why: 'Vanaf 60 MW is deelname altijd verplicht; bedrijven in de vitale infrastructuur zijn juist vrijgesteld.',
        },
        {
          q: 'Wat gebeurt er als het congestieonderzoek uitwijst dat congestiemanagement niet mogelijk is?',
          options: ['De klanten in het gebied krijgen een gereguleerde vergoeding', 'Nieuwe klanten wachten; het rapport zegt waarom en tot wanneer', 'De netbeheerder mag dan nieuwe aanvragen weigeren zonder enige uitleg', 'TenneT neemt het station en de wachtrij over'],
          answer: 'Nieuwe klanten wachten; het rapport zegt waarom en tot wanneer',
          why: 'Zonder oplossing via flexibiliteit blijft alleen verzwaren over, en het rapport moet dat onderbouwen.',
        },
        {
          q: 'Wanneer krijgen klanten een gereguleerde vergoeding in plaats van hun eigen prijs?',
          options: ['Als ze verplicht deelnemen', 'Als ze een aansluiting onder 1 MW hebben', 'Als hun aanbod na de deadline uit de aankondiging binnenkomt', 'Als de aangeboden prijzen onredelijk hoog zijn'],
          answer: 'Als de aangeboden prijzen onredelijk hoog zijn',
          why: 'Dan werkt de markt niet meer, en zet de netbeheerder een vaste vergoeding in.',
        },
        {
          q: 'Welke vormen van flexibel vermogen kan een klant op afroep verschuiven of verlagen? Kies alles wat past.',
          kind: 'all',
          options: ['Een transformator die de netbeheerder zwaarder maakt', 'Een koelhuis dat een uur later koelt', 'Een batterij die op afroep laadt of ontlaadt', 'Een fabriek met een gasketel als reserve'],
          answers: ['Een koelhuis dat een uur later koelt', 'Een batterij die op afroep laadt of ontlaadt', 'Een fabriek met een gasketel als reserve'],
          why: 'Flexibel vermogen is vermogen dat een klant op afroep kan verschuiven of verlagen, zoals een koelhuis, een batterij of een fabriek met een reserveketel. Een zwaardere transformator is verzwaren, geen flexibiliteit.',
        },
        {
          q: 'Waarom kijkt een goed congestieonderzoek naar wat er op het piekmoment zeker is, en niet naar het totaal aangeboden vermogen?',
          options: ['Omdat het totaal aangeboden vermogen wettelijk niet openbaar mag zijn', 'Omdat een bedrijf dat op papier 2 MW kan minderen dat op een koude, drukke dag misschien niet doet', 'Omdat de gereguleerde vergoeding voor het zekere deel geldt', 'Omdat het piekmoment bepaalt hoeveel de klant per megawatt krijgt'],
          answer: 'Omdat een bedrijf dat op papier 2 MW kan minderen dat op een koude, drukke dag misschien niet doet',
          why: 'Aangeboden flexibiliteit is niet gelijk aan geleverde flexibiliteit. Daarom telt wat er op het piekmoment zeker is, en kijk je hoeveel er vorige winter echt werd geleverd.',
        },
      ],
      practice: [
        {
          q: 'Zet de stappen van het congestieonderzoek op volgorde.',
          kind: 'order',
          items: [
            'Het onderzoek wordt aangekondigd en klanten worden om flexibel vermogen gevraagd',
            'Klanten met een aansluiting boven 500 kW bieden vrijwillig aan',
            'Bij te weinig aanbod volgt verplichte deelname',
            'Het rapport zegt of congestiemanagement ruimte vrijmaakt, en tot wanneer',
          ],
          why: 'Eerst kondigt de netbeheerder het onderzoek aan en bieden klanten vrijwillig aan. Pas bij te weinig aanbod volgt verplichte deelname, en het rapport zegt wat er uitkomt.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. Een gemeente vraagt boos waarom een nieuw bedrijventerrein op de wachtrij staat: “Jullie hebben toch flexibiliteit ingekocht?”',
        ask: 'Wat zoek je uit voordat je antwoordt?',
        model: 'Ik zou het congestieonderzoek erbij pakken: hoeveel flexibel vermogen is er aangeboden, hoeveel is er op het piekmoment zeker, en hoeveel ging op aan het tekort dat er al was? Wat er overbleef, is via de wachtrij uitgegeven in de volgorde van de prioriteringsregels. Dan kan ik de gemeente laten zien waarom dit terrein nog wacht, en wanneer de verzwaring klaar is.',
        rubric: [
          'Gebruikt het congestieonderzoek als bron',
          'Scheidt aangeboden, zeker en al gebruikt flexibel vermogen',
          'Verwijst naar de prioriteringsregels en de datum van de verzwaring',
        ],
      },
      sayIt: 'Leg een wethouder in 60 seconden uit wat een congestieonderzoek is en waarom het niet altijd ruimte oplevert.',
      terms: [
        { term: 'Transportschaarste', def: 'De verwachte piek, inclusief toegezegde capaciteit en groei, is groter dan wat het net kan dragen.' },
        { term: 'Congestieonderzoek', def: 'Het onderzoek van de netbeheerder of congestiemanagement een tekort kan oplossen, voordat er een wachtrij komt.' },
        { term: 'Flexibel vermogen', def: 'Vermogen dat een klant op afroep kan verschuiven of verlagen.' },
        { term: 'Verplichte deelname', def: 'De plicht voor grote klanten in een congestiegebied om flexibel vermogen aan te bieden.' },
        { term: 'Gereguleerde vergoeding', def: 'Een vaste, wettelijk bepaalde prijs voor flexibel vermogen als de aangeboden prijzen onredelijk hoog zijn.' },
      ],
    },
    {
      id: 'eng.gridops.cmdesk',
      gist: 'De congestiedesk maakt een prognose per station, zet flexibiliteit in en controleert achteraf de levering tegen de baseline.',
      title: 'De congestiedesk draaien',
      pre: [
        {
          q: 'Een klant was gevraagd 2 MW minder af te nemen. Hoe weet de netbeheerder achteraf of hij dat deed?',
          options: ['Hij vergelijkt de meting met een verwacht profiel zonder afroep', 'De klant levert zelf een rapport aan met zijn eigen meetgegevens', 'Hij kijkt of de klant de afroep op tijd heeft bevestigd', 'Hij vergelijkt de meting met de prognose voor het hele station'],
          answer: 'Hij vergelijkt de meting met een verwacht profiel zonder afroep',
          why: 'Dat referentieprofiel heet de baseline; geleverd is baseline min meting.',
        },
      ],
      parts: [
        {
          id: 'forecast',
          title: 'De prognose',
          teach: [
            'De prognose (forecast) is het begin van alles: de verwachte belasting per station per kwartier voor morgen, uit gemeten kwartierwaarden, het weer, de dag van de week en wat klanten hebben opgegeven.\n\nTe laag, en het station raakt overbelast; te hoog, en je betaalt voor flexibiliteit die niet nodig was. Een goede desk meet elke dag hoe ver de prognose ernaast zat, per station, en leert ervan.',
          ],
          ask: ['r4'],
        },
        {
          id: 'deploy',
          title: 'Inzet: vraag en afroep',
          teach: [
            'Dan de inzet. Via GOPACS zet het team een vraag uit voor een periode, een gebied en een richting. Voor klanten met een capaciteitscontract (CBC of CSC) volgt een afroep (call-off): het verzoek om voor een bepaalde periode onder de afgesproken grens te blijven, vóór een afgesproken tijdstip.\n\nIntraday kan de desk bijsturen als de prognose verschuift. Tijdens de piek kijkt het bedrijfsvoeringscentrum mee naar de echte belasting.',
          ],
          ask: ['r5'],
        },
        {
          id: 'baseline',
          title: 'Baseline en leveringsgraad',
          teach: [
            'Achteraf de controle. De baseline is wat de klant zonder afroep zou hebben afgenomen of ingevoed. Geleverd is baseline min meting; de leveringsgraad (delivery rate) is geleverd gedeeld door besteld.\n\nEen baseline is een schatting, en daar zit de discussie. Een klant die op de dagen vóór een afroep extra afneemt, krijgt een hogere baseline en lijkt meer te leveren dan hij deed. Netbeheerders gebruiken daarom vaste regels en kijken naar patronen.',
          ],
          ask: ['r1', 'r0'],
        },
        {
          id: 'incdec',
          title: 'Het inc-dec-risico',
          teach: [
            'Inc-dec is het risico dat een partij zijn plan zo inricht dat hij betaald wordt om een knelpunt op te lossen dat hij zelf veroorzaakt: eerst veel invoeding opgeven in een vol gebied, dan geld krijgen om die weer terug te nemen. Experts en toezichthouders letten erop; voorkomen doe je met regels voor biedingen en met toezicht op opvallende patronen.\n\nEen ander risico is te weten komen dat je flexibiliteit er niet is op de dag zelf.',
          ],
          ask: ['r2'],
        },
        {
          id: 'link',
          title: 'Veldwerk en KPI’s',
          teach: [
            'Congestiemanagement en het werk in het veld raken elkaar. Een geplande onderbreking voor een verzwaring kan een station tijdelijk minder sterk maken, en dan is er juist meer flexibiliteit nodig. Een goede desk zit dus in het weekoverleg met de planning.\n\nKPI’s die ertoe doen: hoe ver de prognose ernaast zat, de leveringsgraad, de kosten per vermeden overbelasting, en hoe vaak het station toch boven de grens kwam. Vraag: “Hoe vaak kwam het station vorige maand boven de grens, ondanks inzet?”',
          ],
          example: {
            kind: 'faded',
            text: 'Gisteren riep de desk van Stedin een klant met een capaciteitssturingscontract af: 4 MW minder van 17:00 tot 19:00. De baseline van de klant voor die uren was 10 MW. Gemeten: gemiddeld 7 MW.\n\nIntussen bleek de prognose voor het station 1,5 MW te laag, en de transformator kwam even op 102% van zijn grens.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'Er werd 3 MW geleverd van de 4 besteld, een leveringsgraad van 75%. Met de prognose 1,5 MW te laag zat de desk samen 2,5 MW tekort in de piek: vandaar de 102%.\n\nTwee sporen. Met de klant: waarom 1 MW minder, en klopt de baseline? Is dit vaker zo, reken dan met een veiligheidsmarge op zijn levering. Voor de prognose: welke nieuwe klanten of welk weer zaten er niet in? Leg beide vast, en kijk over een maand of de leveringsgraad en de prognosefout verbeteren.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Hij zou vier megawatt minderen, het werden er drie. En onze prognose zat ook nog anderhalf te laag.”',
      recall: [
        {
          q: 'Een klant moest volgens de afroep een deel van zijn verbruik terugbrengen en leverde maar driekwart daarvan. Wat vertelt zijn leveringsgraad de desk?',
          options: ['Hoeveel de klant per megawatt aan de afroep heeft verdiend', 'Hoeveel van de bestelde flexibiliteit echt is geleverd, en dus hoeveel marge je op zijn levering nodig hebt', 'Hoeveel flexibiliteit de klant maximaal kan aanbieden in het gebied', 'Hoe nauwkeurig de prognose voor het station was'],
          answer: 'Hoeveel van de bestelde flexibiliteit echt is geleverd, en dus hoeveel marge je op zijn levering nodig hebt',
          why: 'De leveringsgraad is geleverd gedeeld door besteld. Een klant die maar driekwart levert, vraagt om een veiligheidsmarge op zijn levering.',
        },
        {
          q: 'De netbeheerder en een klant twisten over hoeveel flexibiliteit er na een afroep werkelijk is geleverd. Waarom zit die discussie meestal bij de baseline?',
          options: ['Omdat TenneT hem eenmaal per jaar centraal vaststelt voor het hele land', 'Omdat het een schatting is die een klant kan beïnvloeden', 'Omdat de meter van de klant en die van het station andere waarden geven', 'Omdat hij per kwartier verandert en dat moeilijk te volgen is'],
          answer: 'Omdat het een schatting is die een klant kan beïnvloeden',
          why: 'Wat een klant zonder afroep had gedaan, meet je niet; je schat het, en wie de dagen ervoor meer afneemt, lijkt meer te leveren.',
        },
        {
          q: 'Een partij geeft in een vol gebied eerst veel invoeding op en wordt daarna betaald om die weer terug te nemen. Wat is hier aan de hand?',
          options: ['Inc-dec: betaald worden voor een knelpunt dat je zelf veroorzaakte', 'Een gewone redispatchbieding: de partij levert flexibiliteit', 'Een baselinefout: de baseline van de partij is te laag vastgesteld', 'Een intraday-aanpassing van de prognose door de desk'],
          answer: 'Inc-dec: betaald worden voor een knelpunt dat je zelf veroorzaakte',
          why: 'Eerst veel opgeven in een vol gebied, dan geld krijgen om het terug te nemen; regels en toezicht moeten dat voorkomen.',
        },
        {
          q: 'Waarom hoort de congestiedesk in het weekoverleg met de planning van het veldwerk?',
          options: ['De desk stuurt dagelijks de ploegen in het veld aan', 'Het veldwerk bepaalt welke klanten een capaciteitscontract krijgen', 'Het planningsteam maakt de dagelijkse prognose voor de desk', 'Gepland werk kan een station tijdelijk zwakker maken'],
          answer: 'Gepland werk kan een station tijdelijk zwakker maken',
          why: 'Werk aan het net haalt soms capaciteit weg, en dan is er juist meer flexibiliteit nodig op die dagen.',
        },
        {
          q: 'De prognose van de congestiedesk voor morgen blijkt achteraf te laag te zijn geweest. Wat is daarvan het gevolg?',
          options: ['De desk betaalt voor flexibiliteit die niet nodig was', 'De baseline van de klanten wordt daardoor automatisch hoger', 'Het station raakt overbelast, want er is te weinig flexibiliteit ingekocht', 'De leveringsgraad van de klanten daalt'],
          answer: 'Het station raakt overbelast, want er is te weinig flexibiliteit ingekocht',
          why: 'Een prognose die te laag zit, laat het station overbelast raken omdat er te weinig flexibiliteit is ingekocht. Een prognose die te hoog zit, kost juist geld voor flexibiliteit die niet nodig was.',
        },
        {
          q: 'De prognose laat voor morgen een tekort zien op een station. Welke middelen heeft de desk dan om in te grijpen? Kies alles wat past.',
          kind: 'all',
          options: ['Een vraag uitzetten op GOPACS voor een periode, een gebied en een richting', 'Een afroep onder een capaciteitscontract (CBC of CSC)', 'De wachtrij voor nieuwe klanten tijdelijk sluiten', 'Intraday bijsturen als de prognose verschuift'],
          answers: ['Een vraag uitzetten op GOPACS voor een periode, een gebied en een richting', 'Een afroep onder een capaciteitscontract (CBC of CSC)', 'Intraday bijsturen als de prognose verschuift'],
          why: 'Via GOPACS zet de desk een vraag uit, onder een capaciteitscontract volgt een afroep, en intraday kan ze bijsturen. De wachtrij sluiten lost een tekort van morgen niet op.',
        },
      ],
      practice: [
        {
          q: 'Koppel elk begrip aan wat het is.',
          kind: 'match',
          pairs: [
            ['Baseline', 'Wat de klant zonder afroep zou hebben afgenomen of ingevoed'],
            ['Leveringsgraad', 'Geleverde flexibiliteit gedeeld door bestelde flexibiliteit'],
            ['Afroep', 'Het verzoek om voor een periode onder de afgesproken grens te blijven'],
            ['Inc-dec', 'Betaald worden voor een knelpunt dat je zelf veroorzaakte'],
          ],
          why: 'De baseline is de maat om levering te meten, de leveringsgraad deelt geleverd door besteld, een afroep is het verzoek zelf en inc-dec is betaald worden voor een knelpunt dat je zelf veroorzaakte.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. De kosten van congestiemanagement zijn dit jaar verdubbeld. De controller wil “de knop dichtdraaien”.',
        ask: 'Wat vraag je?',
        model: 'Waar komt de verdubbeling vandaan: meer inzet, hogere prijzen, of een prognose die te hoog zit zodat we te veel inkopen? Hoe is de leveringsgraad, en betalen we voor levering die we niet kregen? En wat levert het op: hoeveel klanten zijn er dankzij deze inzet aangesloten? Dichtdraaien kan betekenen dat die klanten weer op de wachtrij moeten.',
        rubric: [
          'Splitst de kostenstijging in volume, prijs en prognosefout',
          'Vraagt naar de leveringsgraad',
          'Zet de kosten af tegen wat de inzet mogelijk maakt',
        ],
      },
      sayIt: 'Leg een controller in 60 seconden uit wat een baseline is en waarom je die nodig hebt om congestiemanagement af te rekenen.',
      terms: [
        { term: 'Prognose', def: 'De verwachte belasting per station per kwartier voor de komende dag.' },
        { term: 'Afroep', def: 'Het verzoek van de netbeheerder aan een klant met een contract om voor een periode onder de afgesproken grens te blijven.' },
        { term: 'Baseline', def: 'Wat een klant zonder afroep zou hebben afgenomen of ingevoed; de maat om levering te meten.' },
        { term: 'Leveringsgraad', def: 'Geleverde flexibiliteit gedeeld door bestelde flexibiliteit.' },
        { term: 'Inc-dec', def: 'Het risico dat een partij betaald wordt om een knelpunt op te lossen dat hij zelf veroorzaakt.' },
      ],
    },
    {
      id: 'eng.gridops.cmvalue',
      gist: 'Congestiemanagement is een brug tot de verzwaring klaar is; flexibiliteit werkt het best bij korte pieken en minder bij lange winterpieken.',
      title: 'Flexibiliteit of wachten: de afweging',
      pre: [
        {
          q: 'Een netbeheerder kan met congestiemanagement 12 MW vrijspelen tot de verzwaring over vier jaar klaar is. Wat is de beste maat om te zien of dat de moeite waard is?',
          options: ['De totale kosten van het hele programma per jaar, in euro’s', 'Het aantal afroepen dat per jaar naar klanten in het gebied gaat', 'Kosten per vrijgespeelde MW, tegen wat het mogelijk maakt', 'Het aantal bedrijven dat in het gebied meedoet aan congestiemanagement'],
          answer: 'Kosten per vrijgespeelde MW, tegen wat het mogelijk maakt',
          why: 'Kosten alleen zeggen niets; het gaat om wat je ervoor terugkrijgt: klanten die jaren eerder aan de slag kunnen.',
        },
      ],
      parts: [
        {
          id: 'bridge',
          title: 'Een brug tot de verzwaring',
          teach: [
            'Congestiemanagement is een brug, geen eindpunt. De overbruggingsperiode is de tijd tot de verzwaring klaar is; zolang zorgt flexibiliteit ervoor dat klanten niet hoeven te wachten.\n\nDe winst is vrijgespeelde capaciteit: het vermogen dat de netbeheerder dankzij congestiemanagement aan klanten op de wachtrij kan geven. Een fabriek die drie jaar eerder kan elektrificeren, een woonwijk die eerder wordt aangesloten. Dat is wat je afzet tegen de kosten.',
          ],
          ask: ['r0'],
        },
        {
          id: 'reliable',
          title: 'Hoe betrouwbaar is de brug',
          teach: [
            'Hoe betrouwbaar is de brug? Flexibiliteit werkt het best bij korte pieken: een paar uur op een zomermiddag met veel zon. Lange winterpieken, uren per avond en dagen achter elkaar, zijn moeilijker: een batterij is na twee uur leeg, en een koelhuis kan niet de hele week later koelen.\n\nDaarom zijn netbeheerders voorzichtig met wat ze uitgeven. Vaak krijgen nieuwe klanten non-firm capaciteit: capaciteit die de netbeheerder mag terugregelen, bijvoorbeeld als de reserve nodig is.',
          ],
          ask: ['r1'],
        },
        {
          id: 'contract',
          title: 'Slimmere contracten: het CSC',
          teach: [
            'De contracten worden slimmer. In december 2025 nam de ACM het capaciteitssturingscontract (CSC) op in de code: de netbeheerder mag een klant niet alleen vragen minder te gebruiken, maar ook méér in de richting tegengesteld aan de congestie, bijvoorbeeld een batterij die juist laadt als er veel zon wordt ingevoed. Sinds mei 2026 heeft het het CBC grotendeels vervangen; de voorwaarden veranderen nog, dus check de actuele code.\n\nDe ACM zet druk: in juni 2026 maakte ze bindende afspraken met zeven netbeheerders, TenneT inbegrepen, om het net beter te benutten.',
          ],
          ask: ['r2'],
        },
        {
          id: 'reserve',
          title: 'Niet te veel op flex uitgeven',
          teach: [
            'Een grens die experts noemen: als je te veel capaciteit op flexibiliteit uitgeeft, stapel je risico. Valt op een koude avond een kabel uit en is de reserve al verkocht (N-1, zie Netplanning en de energietransitie), dan heb je geen buffer meer.\n\nDe afweging gaat dus over drie dingen tegelijk: de kosten per vrijgespeelde MW, de zekerheid van de flexibiliteit op het piekmoment, en hoeveel reserve het net overhoudt.',
          ],
          ask: ['r4'],
        },
        {
          id: 'kpi',
          title: 'Welke KPI’s tellen',
          teach: [
            'KPI’s voor een congestieprogramma: vrijgespeelde MW naar de wachtrij, kosten per vrijgespeelde MW per jaar, leveringsgraad, en hoe vaak het station boven de grens kwam. Euro’s uitgegeven zonder MW vrijgespeeld is het verkeerde doel.\n\nEen fout die je ziet: congestiemanagement als excuus om een verzwaring uit te stellen, tot de flexibiliteit op een winteravond tekortschiet. Vraag: “Wanneer is de verzwaring klaar, en wat doen we als de flex het eerder niet meer haalt?”',
          ],
          example: {
            kind: 'faded',
            text: 'In een gebied van Liander kost congestiemanagement € 1,2 miljoen per jaar. Het speelt 12 MW vrij, die naar de wachtrij gaan: een bedrijventerrein en een nieuwe wijk. De verzwaring is over vier jaar klaar.\n\nDe flexibiliteit komt vooral uit batterijen en een koelhuis. De piek in dit gebied is een winteravond van 17:00 tot 21:00.',
            ask: 'Wat zou jij nu doen?',
            reveal: 'De kosten per vrijgespeelde MW zijn € 100.000 per jaar, over vier jaar € 4,8 miljoen. Zet dat af tegen wat het terrein en de wijk opleveren als ze vier jaar eerder kunnen starten; voor veel bedrijven is dat meer waard.\n\nMaar kijk naar de zekerheid: een piek van vier uur is lang voor batterijen. Hoeveel van de 12 MW is er op een koude avond zeker? Geef het deel dat onzeker is non-firm uit, houd de N-1-reserve buiten de verkoop, en zorg dat de verzwaring niet schuift omdat “de flex het toch oplost”.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'Wat engineers zeggen: “Die flex is goud waard in de zomer. Maar een winteravond van vier uur trekken die batterijen niet; dat deel geven we non-firm uit.”',
      recall: [
        {
          q: 'Een directeur wil een verzwaring uitstellen omdat congestiemanagement zo goed werkt. Wat is daarvan het risico op termijn?',
          options: ['De vrijgespeelde capaciteit verdwijnt, omdat flexibiliteit na een jaar niet meer mag', 'De flexibiliteit haalt de pieken op een gegeven moment niet meer, en klanten wachten alsnog', 'De netbeheerder mag geen nieuwe klanten meer op de wachtrij zetten', 'De kosten per vrijgespeelde MW dalen, waardoor het contract vervalt'],
          answer: 'De flexibiliteit haalt de pieken op een gegeven moment niet meer, en klanten wachten alsnog',
          why: 'Congestiemanagement is een brug, geen eindpunt. Wordt het een excuus om de verzwaring uit te stellen, dan haalt de flexibiliteit op een zware winteravond de piek niet meer en wachten de klanten alsnog.',
        },
        {
          q: 'Een netbeheerder wil een gebied met flexibiliteit uit een koelhuis en batterijen door de winter helpen, met een piek van vier uur per avond. Waarom is dat minder zeker dan bij een korte zomerpiek?',
          options: ['Batterijen raken leeg en processen kunnen niet uren schuiven', 'Zonnepanelen leveren in de winter niets, dus de prognose klopt niet', 'De spread op GOPACS is in de winter te hoog om te bieden', 'Er zijn ’s winters minder klanten aangesloten'],
          answer: 'Batterijen raken leeg en processen kunnen niet uren schuiven',
          why: 'Een batterij levert een paar uur; een piek die elke avond vier uur duurt, vraagt meer dan de meeste flex kan.',
        },
        {
          q: 'Een netbeheerder wil dat een batterij op een zonnige middag juist méér laadt om een invoedingsknelpunt te verlichten. Wat maakt dat mogelijk onder het capaciteitssturingscontract?',
          options: ['Het contract geldt ook voor huishoudens met zonnepanelen', 'De netbeheerder bedient de batterij op afstand zonder afroep', 'Het contract kan ook om méér gebruik vragen, tegen de congestie in', 'Het contract vervangt de wachtrij voor transportcapaciteit'],
          answer: 'Het contract kan ook om méér gebruik vragen, tegen de congestie in',
          why: 'Waar het CBC alleen beperkt, kan het CSC ook vragen om juist te laden of af te nemen als dat het knelpunt helpt.',
        },
        {
          q: 'Welke KPI zegt het meest over de waarde van een congestieprogramma?',
          options: ['Het totaal aan euro’s dat dit jaar aan flexibiliteit is uitgegeven', 'Het aantal afroepen dat dit jaar naar klanten is verstuurd', 'Het aantal CSP’s dat actief is in het gebied en daaromheen', 'Vrijgespeelde MW naar de wachtrij, met de kosten per MW'],
          answer: 'Vrijgespeelde MW naar de wachtrij, met de kosten per MW',
          why: 'Het doel is klanten eerder aansluiten; uitgaven zonder vrijgespeelde MW leveren niets op.',
        },
        {
          q: 'Welke dingen weegt de afweging over congestiemanagement tegelijk? Kies alles wat past.',
          kind: 'all',
          options: ['De kosten per vrijgespeelde MW', 'De naam van de CSP die de flexibiliteit levert', 'De zekerheid van de flexibiliteit op het piekmoment', 'Hoeveel reserve het net overhoudt'],
          answers: ['De kosten per vrijgespeelde MW', 'De zekerheid van de flexibiliteit op het piekmoment', 'Hoeveel reserve het net overhoudt'],
          why: 'De afweging gaat over drie dingen tegelijk: de kosten per vrijgespeelde MW, de zekerheid op het piekmoment en de reserve die het net overhoudt, bijvoorbeeld voor een N-1-storing.',
        },
      ],
      practice: [
        {
          q: 'Koppel elk begrip aan wat het is.',
          kind: 'match',
          pairs: [
            ['Overbruggingsperiode', 'De tijd tot de verzwaring klaar is'],
            ['Vrijgespeelde capaciteit', 'Vermogen dat dankzij congestiemanagement naar de wachtrij kan'],
            ['Non-firm', 'Capaciteit die de netbeheerder mag terugregelen'],
            ['CSC', 'Contract dat ook kan vragen om méér gebruik, tegen de congestie in'],
          ],
          why: 'De overbruggingsperiode loopt tot de verzwaring klaar is, de vrijgespeelde capaciteit gaat naar de wachtrij, non-firm mag worden teruggeregeld en het CSC kan ook om méér gebruik vragen.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. Een directeur stelt voor de verzwaring van een onderstation twee jaar uit te stellen: “Congestiemanagement werkt prima, waarom zouden we nu bouwen?”',
        ask: 'Wat vraag je?',
        model: 'Hoe zeker is de flexibiliteit op het zwaarste moment, een koude winteravond van uren? Hoeveel van de vrijgespeelde capaciteit is firm uitgegeven, en hoeveel reserve houdt het net over bij een storing? En wat kost twee jaar extra congestiemanagement, tegenover de klanten die blijven wachten als de flex het niet meer haalt?',
        rubric: [
          'Vraagt naar de zekerheid van flexibiliteit bij lange pieken',
          'Vraagt naar firm en non-firm uitgegeven capaciteit en de reserve',
          'Zet de kosten van uitstel af tegen het risico voor klanten',
        ],
      },
      sayIt: 'Leg een directeur in 60 seconden uit waarom congestiemanagement een brug is en geen vervanging van verzwaren.',
      terms: [
        { term: 'Overbruggingsperiode', def: 'De tijd tot een verzwaring klaar is, waarin congestiemanagement de klanten helpt.' },
        { term: 'Vrijgespeelde capaciteit', def: 'Het vermogen dat de netbeheerder dankzij congestiemanagement aan klanten op de wachtrij kan geven.' },
        { term: 'Non-firm', def: 'Capaciteit die de netbeheerder mag terugregelen, bijvoorbeeld als de reserve nodig is.' },
        { term: 'Capaciteitssturingscontract', def: 'CSC: een contract waarin een klant zijn gebruik op afroep of in vaste blokken beperkt of verhoogt tegen een vergoeding; sinds mei 2026 het hoofdcontract voor congestiemanagement.' },
      ],
    },
  ],
};
