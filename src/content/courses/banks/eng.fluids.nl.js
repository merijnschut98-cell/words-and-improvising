// Toetsbank eng.fluids (Nederlands): vaste vragen voor de onderwerp- en niveautoetsen. Id’s b1, b2, ... worden nooit hergebruikt; een vervallen vraag komt in retired.
// Merijn, 6 dec: geen enkele vraag uit de lessen komt terug; een variant (zelfde vraag, alle getallen anders) is hooguit een vijfde van de bank. Deze bank heeft er geen.
export default {
  items: [
    // ---- pipes: Stroming en druk in leidingen ----
    {
      id: 'b1',
      topic: 'pipes',
      level: 1,
      source: {
        lesson: 'eng.fluids.flow',
        quote: 'Daarboven nemen erosie (de vloeistof slijt de leiding weg), geluid en drukval toe; daaronder kunnen vaste deeltjes bezinken.'
      },
      q: 'Een installatie pompt zandig spoelwater door een lange leiding naar een zuiveringstank. Om energie te besparen draaien de operators de pomp met een frequentieregelaar terug tot zo’n kwart van het oude debiet. Binnen enkele weken loopt de leiding vol zand. Wat is er het meest waarschijnlijk gebeurd?',
      options: [
        'De stroming werd laminair bij het lagere debiet, waardoor het water dik werd en het zand niet meer kon meevoeren',
        'De snelheid steeg bij het lagere debiet, en het zand schuurde de wand tot de leiding helemaal vastliep',
        'De snelheid zakte onder het niveau waarop zand in beweging blijft, waardoor het zand op de leidingbodem bezonk',
        'De drukval nam toe bij het lagere debiet, waardoor de pomp het zand niet meer met het water mee kon duwen'
      ],
      answer: 'De snelheid zakte onder het niveau waarop zand in beweging blijft, waardoor het zand op de leidingbodem bezonk',
      why: 'Snelheid = debiet / doorsnede, dus een kwart van het debiet geeft een kwart van de snelheid. Was die eerst zo’n 1,3 m/s, dan is hij nu rond 0,3 m/s, ruim onder de ruwweg 1 m/s waarbij zand in beweging blijft, dus het zand bezinkt. Het water blijft dun en de stroming blijft turbulent, en de drukval daalt met het kwadraat van het debiet, dus de andere verklaringen vallen af. Een frequentieregelaar bespaart alleen energie zolang de leiding het vaste materiaal in beweging houdt: stel een minimumtoerental in of kies een kleinere leiding.'
    },
    {
      id: 'b2',
      topic: 'pipes',
      level: 1,
      source: {
        lesson: 'eng.fluids.flow',
        quote: 'In de praktijk geeft elke bocht, afsluiter en filter zijn eigen drukval; engineers tellen elk als een stuk rechte leiding dat evenveel verliest.'
      },
      q: 'Een projectengineer zegt dat de nieuwe transferleiding van 15 m “nauwelijks druk verliest, omdat hij zo kort is”. De tekening toont 9 bochten, 3 afsluiters, een vuilfilter en een debietmeter. Wat is het beste antwoord?',
      options: [
        'Vraag om de onderdelen mee te tellen: een bocht, afsluiter of filter verliest evenveel als een stuk rechte buis, dus ze kunnen de drukval bepalen',
        'Ga akkoord: onderdelen verliezen weinig naast rechte buis en blijven in de praktijk buiten beschouwing, dus de lengte van de leiding bepaalt de drukval',
        'Ga akkoord als de stroming turbulent is, want bij turbulente stroming voegen bochten en afsluiters niets meer toe aan de drukval',
        'Vraag in plaats daarvan om de pompkarakteristiek: in een korte leiding werkt de pomp op zijn opvoerhoogte bij nuldebiet, dus wrijving doet er niet toe'
      ],
      answer: 'Vraag om de onderdelen mee te tellen: een bocht, afsluiter of filter verliest evenveel als een stuk rechte buis, dus ze kunnen de drukval bepalen',
      why: 'Elke bocht, afsluiter en filter geeft zijn eigen verlies, dat engineers tellen als een stuk rechte buis. Hier kunnen 9 bochten, 3 afsluiters, een filter en een meter makkelijk meer buis waard zijn dan de 15 m zelf. Turbulente stroming haalt die verliezen niet weg, en een pomp zit niet op nuldebiet omdat de leiding kort is. Vraag om de totale drukval inclusief de onderdelen voordat de pomp wordt gekozen.'
    },
    {
      id: 'b3',
      topic: 'pipes',
      level: 1,
      source: {
        lesson: 'eng.fluids.flow',
        quote: 'Het getal van Reynolds zegt welke: dichtheid × snelheid × diameter / viscositeit (hoe dik de vloeistof is).'
      },
      kind: 'all',
      q: 'Glucosesiroop stroomt door een DN50-leiding bij een getal van Reynolds van zo’n 900, dus de stroming is laminair en de siroop mengt nauwelijks. De fabriek wil turbulente stroming. Welke wijzigingen verhogen het getal van Reynolds, bij verder gelijke omstandigheden? Kies alle juiste.',
      options: [
        'De siroop opwarmen, zodat hij dunner wordt',
        'Meer siroop per uur door dezelfde leiding pompen',
        'Hetzelfde debiet door een wijdere DN80-leiding pompen',
        'De siroop koelen om verwarmingsenergie te besparen',
        'De leiding korter maken'
      ],
      answers: [
        'De siroop opwarmen, zodat hij dunner wordt',
        'Meer siroop per uur door dezelfde leiding pompen'
      ],
      why: 'Getal van Reynolds = dichtheid × snelheid × diameter / viscositeit. Warmere siroop heeft een lagere viscositeit en meer debiet geeft een hogere snelheid: beide verhogen het getal. Een wijdere leiding bij gelijk debiet verlaagt de snelheid met het kwadraat van de diameter, terwijl de diameter zelf maar evenredig stijgt, dus het getal daalt. Koelen maakt de siroop dikker. De lengte van de leiding komt in het getal van Reynolds niet voor.'
    },
    {
      id: 'b4',
      topic: 'pipes',
      level: 2,
      source: {
        lesson: 'eng.fluids.friction',
        quote: 'Bij laminaire stroming is hij gewoon 64 / getal van Reynolds.'
      },
      q: 'Een leiding met zware stookolie loopt in de zomer zonder problemen. In de winter zet de fabriek de tracing (de meeverwarming) van de leiding uit om energie te besparen, en de pomp slaat af op hoge druk terwijl het debiet gelijk is. Welke verklaring klopt?',
      options: [
        'Koude olie is dichter, waardoor de stroming turbulenter wordt en de drukval met het kwadraat van de snelheid van de olie toeneemt',
        'De koude leiding krimpt genoeg om de doorsnede te verkleinen, en dat verklaart de hogere druk al',
        'De viscositeit van de olie speelt geen rol in het wrijvingsverlies, dus de oorzaak zit in de motor van de pomp',
        'Koude olie is veel dikker, en bij laminaire stroming stijgt de wrijving mee met de viscositeit, dus de druk loopt op'
      ],
      answer: 'Koude olie is veel dikker, en bij laminaire stroming stijgt de wrijving mee met de viscositeit, dus de druk loopt op',
      why: 'Zware stookolie is dik, dus bij normale snelheden stroomt hij laminair, en dan stijgt de wrijving evenredig met de viscositeit (f = 64 / getal van Reynolds). Koude olie kan vele malen dikker zijn dan warme olie, dus hetzelfde debiet vraagt vele malen meer druk. De dichtheid verandert maar een paar procent, staal krimpt verwaarloosbaar weinig, en de viscositeit speelt wel degelijk mee in het verlies. De oplossing is de tracing herstellen of het debiet verlagen.'
    },
    {
      id: 'b5',
      topic: 'pipes',
      level: 2,
      source: {
        lesson: 'eng.fluids.friction',
        quote: 'Wandruwheid (roughness) is de hoogte van de oneffenheden op de binnenwand.'
      },
      kind: 'gap',
      q: 'Vul het ontbrekende woord in.',
      text: 'De pomp van een nieuwe rvs-leiding haalt het ontwerpdebiet niet. De binnenkant van de lassen bleek ruw en korstig omdat er bij het lassen geen beschermgas is gebruikt. De extra wrijving komt van de hogere ___ van de wand.',
      accept: [
        'ruwheid'
      ],
      why: 'Wandruwheid is de hoogte van de oneffenheden op de binnenwand. Bij dezelfde doorsnede geeft een hogere ruwheid een hogere wrijvingsfactor, dus hetzelfde debiet verliest meer druk. Getrokken rvs is een van de gladste buizen die er zijn; ruwe lassen maken dat ongedaan, en in een voedingsleiding houden ze ook product vast, wat een hygiëneprobleem is.',
      hint: 'Het is de hoogte van de oneffenheden op de binnenwand.'
    },
    {
      id: 'b6',
      topic: 'pipes',
      level: 2,
      source: {
        lesson: 'eng.fluids.friction',
        quote: 'Dat is het klassieke sluipende verlies: dezelfde pomp levert elk jaar een beetje minder, en niemand merkt het tot er een nieuwe gebruiker bijkomt.'
      },
      kind: 'match',
      q: 'Een engineer verzamelt drie klachten over leidingen in een fabriek. Koppel elke klacht aan de meest waarschijnlijke oorzaak.',
      pairs: [
        [
          'Dezelfde pomp levert elk jaar iets minder, zonder dat er aan de leiding iets is veranderd',
          'Roest en aanslag hebben de wand ruwer en de doorsnede nauwer gemaakt'
        ],
        [
          'Een korte skid met veel bochten en afsluiters verliest veel meer druk dan zijn lengte doet vermoeden',
          'De onderdelen geven elk een eigen verlies, gelijk aan een stuk rechte buis'
        ],
        [
          'Na een onderhoudsstop is het debiet lager en is de drukval over één filter verdrievoudigd',
          'Het filterelement is verstopt of verkeerd gemonteerd en werkt nu als een vernauwing'
        ]
      ],
      why: 'Een langzame daling over jaren is het klassieke teken van aanslag en roest: de wand wordt ruwer en de doorsnede nauwer, en niemand merkt het tot er een nieuwe gebruiker bijkomt. Een compacte skid met veel onderdelen verliest veel druk in die onderdelen, die engineers tellen als stukken rechte buis. Een plotselinge verandering na onderhoud wijst op het onderdeel waar aan gewerkt is: een filter dat meerdere malen zijn datasheetwaarde verliest, is verstopt of verkeerd gemonteerd.'
    },
    {
      id: 'b7',
      topic: 'pipes',
      level: 3,
      source: {
        lesson: 'eng.fluids.valves',
        quote: 'Tegen drukstoten: kleppen langzaam sluiten, ruim langer dan de tijd die de golf nodig heeft om de leiding op en neer te lopen, en windketels (surge vessels) op lange leidingen.'
      },
      q: 'Een lange waterleiding naar een opslagtank heeft aan het einde een motorklep. Jarenlang sloot die in zo’n 30 seconden zonder problemen. Na een renovatie sluit de nieuwe actuator de klep in 2 seconden. Sindsdien schudden de steunen aan het einde van de leiding en gaat er na elke stop een flens lekken. Welke verklaring klopt?',
      options: [
        'Een sneller sluitende klep laat tijdens het sluiten meer water door, dus de druk in de leiding loopt op met de extra stroom die erdoor gaat',
        'Veel sneller sluiten dan de drukgolf nodig heeft om de leiding op en neer te lopen geeft de volle drukstoot op steunen en flenzen',
        'De nieuwe actuator heeft de verkeerde maat en laat de klep niet helemaal dichtgaan, dus de lekkende flens is een los probleem',
        'De steunen zaten al los en vielen nu pas op, want de sluittijd van een klep verandert de druk in een leiding niet'
      ],
      answer: 'Veel sneller sluiten dan de drukgolf nodig heeft om de leiding op en neer te lopen geeft de volle drukstoot op steunen en flenzen',
      why: 'Langzaam sluiten, ruim langer dan de tijd die de drukgolf nodig heeft om de leiding op en neer te lopen, laat de golf wegebben en houdt de drukstoot klein. Bij 2 seconden sluit de klep sneller dan de golf over een lange leiding heen en weer is, dus de volle drukstoot treedt op, die steunen laat schudden en flenzen laat lekken. De sluittijd doet ertoe, en een snellere sluiting laat niet meer water door. De oplossing is de actuator weer te vertragen of een windketel (surge vessel) op de leiding te zetten.'
    },
    {
      id: 'b8',
      topic: 'pipes',
      level: 3,
      source: {
        lesson: 'eng.fluids.valves',
        quote: 'Experts discussiëren over het eindorgaan: een klep regelt snel en fijn; een toerenregeling (volgend onderwerp) verspilt minder.'
      },
      kind: 'best',
      q: 'Een pomp tilt water naar een tank 40 m hoger. Het grootste deel van het jaar draait hij op deellast, en een regelklep in de persleiding verstookt veel druk. De fabriek overweegt een frequentieregelaar in plaats van het smoren, en een leverancier zegt dat het vermogen met de derde macht van het toerental daalt. Wat is het beste oordeel?',
      options: [
        'Een regelaar bespaart een deel van het klepverlies, maar de pomp moet nog steeds de lift halen, dus de besparing is kleiner dan de derdemachtswet zegt',
        'Een regelaar bespaart niets, want een pomp die water naar een tank tilt moet op vol toerental draaien, wat het debiet ook is',
        'Een regelaar bespaart het volledige bedrag van de derdemachtswet, want de klep verdwijnt en er is geen smoorverlies meer, hoe hoog de lift ook is',
        'Houd de klep: die regelt fijner dan een regelaar en verstookt op deellast geen extra energie'
      ],
      answer: 'Een regelaar bespaart een deel van het klepverlies, maar de pomp moet nog steeds de lift halen, dus de besparing is kleiner dan de derdemachtswet zegt',
      close: 'Een regelaar bespaart niets, want een pomp die water naar een tank tilt moet op vol toerental draaien, wat het debiet ook is',
      why: 'Bij een grote statische opvoerhoogte kan het toerental maar beperkt omlaag voordat het debiet instort, want de pomp moet de hoogte van de lift nog steeds halen. De derdemachtswet geldt voor een systeem dat alleen uit wrijving bestaat. Hier haalt een regelaar wel een deel terug van wat de klep op deellast verstookt, maar duidelijk minder dan de leverancier zegt, dus vraag om de besparing uit de echte systeemkarakteristiek. Veel fabrieken combineren een regelaar die de druk instelt met een klep voor het laatste beetje bijregelen.'
    },
    {
      id: 'b9',
      topic: 'pipes',
      level: 4,
      source: {
        lesson: 'eng.fluids.sizing',
        quote: 'Ze stromen meestal laminair, waar de wrijving ruwweg evenredig met de snelheid stijgt, niet met het kwadraat.'
      },
      q: 'Een ontwerper dimensioneert een nieuwe leiding voor een afschuifverdunnende verf met de ontwerpsnelheden voor water, 1 tot 3 m/s, en kiest een pomp op de drukval die voor water wordt verwacht. De verf stroomt bij het geplande debiet langzaam en in lagen. Wat vraag je?',
      options: [
        'Vraag om een ruwere leidingwand, zodat de verf beter mengt en de stroming meteen turbulent wordt',
        'Vraag om de reologie van de verf en een pomp voor dikke producten, want de waterregels gelden niet voor laminaire stroming',
        'Vraag om de dichtheid van de verf, want de dichtheid bepaalt de wrijving van een dik product',
        'Vraag nergens om: de waterregels zitten aan de veilige kant, want een dikkere vloeistof verliest minder druk dan water doet in een leiding'
      ],
      answer: 'Vraag om de reologie van de verf en een pomp voor dikke producten, want de waterregels gelden niet voor laminaire stroming',
      why: 'Dikke producten zoals verf, sauzen en yoghurt zijn vaak afschuifverdunnend: ze worden dunner naarmate ze sneller geschoven worden, dus de viscositeit is niet één getal. Ze stromen meestal laminair, waar de wrijving ruwweg evenredig met de snelheid stijgt, niet met het kwadraat, dus de waterregels voor snelheid en drukval gaan niet op. Voor het dimensioneren heb je reologiedata nodig en meestal een verdringerpomp. Een ruwere wand maakt een dik product niet turbulent, en een dikkere vloeistof verliest meer druk, niet minder.'
    },
    {
      id: 'b10',
      topic: 'pipes',
      level: 4,
      source: {
        lesson: 'eng.fluids.sizing',
        quote: 'Vervangen door een dikkere legt de productie stil; een parallelle leiding ernaast verdeelt het debiet, en twee gelijke leidingen dragen elk de helft, dus de drukval zakt naar zo’n kwart.'
      },
      kind: 'best',
      q: 'Een DN100-leiding is de bottleneck van een fabriek die een klant erbij moet nemen die zo’n kwart meer debiet nodig heeft, en de pomp heeft geen reserve. De leiding vervangen door een grotere diameter legt de productie tien dagen stil, wat veel meer waard is dan de buis zelf. Een tweede, parallelle DN100-leiding wordt gebouwd terwijl de fabriek blijft draaien. Een leverancier stelt een sterkere pomp op de oude leiding voor. Wat is de beste keuze?',
      options: [
        'Vervang de leiding door een grotere diameter: de drukval daalt het meest en de pomp heeft jaren lang de minste energie nodig',
        'Bouw de parallelle leiding: het debiet verdeelt zich over twee leidingen, dus de drukval zakt naar een fractie en er gaat geen productie verloren',
        'Houd de leiding en plaats een sterkere pomp: dat vraagt geen leidingwerk, en het extra wrijvingsvermogen is klein',
        'Houd de leiding en verhoog het debiet in stappen: de drukval stijgt mee met het debiet'
      ],
      answer: 'Bouw de parallelle leiding: het debiet verdeelt zich over twee leidingen, dus de drukval zakt naar een fractie en er gaat geen productie verloren',
      close: 'Vervang de leiding door een grotere diameter: de drukval daalt het meest en de pomp heeft jaren lang de minste energie nodig',
      why: 'Wrijving volgt het debiet in het kwadraat, dus zo’n kwart meer debiet geeft ruim anderhalf keer zoveel wrijving in de oude leiding, meer dan de pomp erbij kan leveren. Twee gelijke leidingen dragen elk de helft van het debiet, dus bij hetzelfde totale debiet zakt de drukval naar zo’n kwart, en zelfs met een kwart meer debiet blijft hij ruim onder de huidige waarde, zonder dat er iets stilstaat. Een grotere leiding lost de drukval ook op, maar kost tien dagen productie. Een sterkere pomp op de oude leiding draait voor de rest van de levensduur op een hoog wrijvingsverlies, en een drukval die meestijgt met het debiet is de bekende lineaire denkfout.'
    },
    // ---- pumps: Pompen ----
    {
      id: 'b11',
      topic: 'pumps',
      level: 1,
      source: {
        lesson: 'eng.fluids.pumps',
        quote: 'Verander het leidingwerk en het werkpunt schuift over de pompkarakteristiek.'
      },
      kind: 'match',
      q: 'Een centrifugaalpomp voedt een koelcircuit. Koppel elke wijziging aan wat het doet met het debiet en met de druk aan de perszijde van de pomp.',
      pairs: [
        [
          'Een afsluiter na de pomp wordt verder dichtgedraaid',
          'Het debiet daalt en de persdruk stijgt'
        ],
        [
          'Een tweede aftakking naar een nieuwe gebruiker wordt geopend',
          'Het debiet stijgt en de persdruk daalt'
        ],
        [
          'De waaier is na jaren in bedrijf afgesleten',
          'Het debiet daalt en de persdruk daalt ook'
        ]
      ],
      why: 'Een afsluiter dichtdraaien maakt de leidingkarakteristiek steiler, dus het werkpunt schuift omhoog langs de pompkarakteristiek: minder debiet bij een hogere opvoerhoogte. Een aftakking openen maakt hem vlakker: meer debiet bij een lagere opvoerhoogte. Een versleten waaier verlaagt de pompkarakteristiek zelf, dus debiet en opvoerhoogte dalen allebei. Een pomp met minder debiet en minder druk is de verdachte; minder debiet met meer druk wijst naar het leidingwerk.'
    },
    {
      id: 'b12',
      topic: 'pumps',
      level: 1,
      source: {
        lesson: 'eng.fluids.pumps',
        quote: 'Een verdringerpomp (tandwiel, lob, schroef, zuiger, membraan) duwt per omwenteling een vast volume, dus zijn debiet verandert nauwelijks met de druk.'
      },
      q: 'Een reactor heeft 40 liter per uur van een geconcentreerd additief nodig. De reactordruk varieert tijdens de batch tussen 6 en 10 bar en de dosering moet binnen enkele procenten blijven. Welke pomp past?',
      options: [
        'Een centrifugaalpomp van 1 m³ per uur met een smoorklep in de perszijde om de dosering in te stellen',
        'Een centrifugaalpomp met een afgedraaide waaier, waardoor het debiet daalt naar zo’n 40 liter per uur',
        'Een membraandoseerpomp met een overdrukventiel, omdat het debiet nauwelijks verandert met de druk',
        'Twee kleine centrifugaalpompen parallel, zodat het debiet gelijk blijft als de druk varieert'
      ],
      answer: 'Een membraandoseerpomp met een overdrukventiel, omdat het debiet nauwelijks verandert met de druk',
      why: 'Een verdringerpomp, hier een membraanpomp, verplaatst per slag een vast volume, dus zijn debiet hangt nauwelijks af van de tegendruk; dat past bij doseren, kleine debieten en hoge druk. Het debiet van een centrifugaalpomp zakt als de tegendruk stijgt, dus een verschil van 6 naar 10 bar verschuift de dosering veel meer dan enkele procenten. Het overdrukventiel is nodig omdat een verstopte leiding de druk anders laat oplopen tot er iets breekt.'
    },
    {
      id: 'b13',
      topic: 'pumps',
      level: 1,
      source: {
        lesson: 'eng.fluids.pumps',
        quote: 'Hydraulisch vermogen = dichtheid × g × debiet × opvoerhoogte; de motor moet dat leveren gedeeld door het pomprendement.'
      },
      kind: 'num',
      q: 'Een centrifugaalpomp neemt 20 kW aan de as op bij het verpompen van water. De fabriek wil een pekel verpompen die 1,25 keer zo dicht is als water, bij gelijk debiet en toerental. Hoeveel kW neemt de pomp op bij de pekel? Neem aan dat het rendement gelijk blijft.',
      number: 25,
      tolerance: 0.5,
      unit: 'kW',
      why: 'Een centrifugaalpomp geeft bij elke dunne vloeistof en gelijk toerental dezelfde opvoerhoogte in meters, dus het hydraulisch vermogen = dichtheid × g × debiet × opvoerhoogte stijgt evenredig met de dichtheid. 20 kW × 1,25 = 25 kW. De persdruk stijgt met dezelfde factor, dus controleer motor en drukklasse voordat je de vloeistof verandert.',
      hint: 'De opvoerhoogte in meters blijft gelijk, dus het vermogen volgt de dichtheid.'
    },
    {
      id: 'b14',
      topic: 'pumps',
      level: 2,
      source: {
        lesson: 'eng.fluids.speed',
        quote: 'In zulke systemen is de besparing kleiner dan de derdemachtswet suggereert: vraag hoeveel van de opvoerhoogte statisch is.'
      },
      kind: 'match',
      q: 'Een frequentieregelaar verlaagt het toerental van een pomp met 10%. Koppel elk systeem aan wat er met het debiet gebeurt.',
      pairs: [
        [
          'Een gesloten koelcircuit zonder hoogteverschil',
          'Het debiet daalt zo’n 10%, in de pas met het toerental'
        ],
        [
          'Een leiding die water 30 m naar een tank tilt, met wat wrijving',
          'Het debiet daalt duidelijk meer dan 10%, want de pomp moet de lift nog steeds halen'
        ],
        [
          'Een pomp die in een vat perst met een druk dicht bij zijn opvoerhoogte op vol toerental',
          'Het debiet kan bijna tot nul zakken, want de pomp haalt de druk nauwelijks meer'
        ]
      ],
      why: 'In een systeem met alleen wrijving volgt het debiet het toerental. Bij statische opvoerhoogte moet de pomp eerst die hoogte halen, en zijn opvoerhoogte daalt met het kwadraat van het toerental, dus het debiet daalt sneller dan het toerental. Ligt de vatdruk dicht bij wat de pomp op vol toerental maakt, dan kan een kleine toerentaldaling het debiet stilzetten. Daarom bespaart een regelaar minder dan de derdemachtswet doet vermoeden waar het statische aandeel groot is.'
    },
    {
      id: 'b15',
      topic: 'pumps',
      level: 2,
      source: {
        lesson: 'eng.fluids.speed',
        quote: 'Bij systemen die vooral wrijving zijn, zoals circulatiecircuits, ventilatie en koelcircuits, bespaart toerenregeling meestal veel meer.'
      },
      kind: 'all',
      q: 'Een fabriek overweegt frequentieregelaars voor zes machines. Welke zijn goede kandidaten? Kies alle juiste.',
      options: [
        'Een koudwaterpomp van 75 kW in een gesloten kring zonder hoogteverschil, 8.000 uur per jaar, debiet tussen 40 en 100%',
        'Een ketelvoedingspomp van 30 kW die tegen 25 bar in een trommel perst bij een bijna constant debiet',
        'Een koelwaterpomp van 45 kW in een door wrijving bepaald circuit, het grootste deel van het jaar gesmoord tot zo’n 60% debiet',
        'Een brandwaterpomp van 90 kW die 20 uur per jaar wordt getest',
        'Een ventilator van 37 kW in een kanaalsysteem, met ’s nachts 50% en overdag 100% luchtdebiet',
        'Een pomp van 22 kW die water 50 m omhoog pompt naar een hoge tank, bij een debiet tussen 80 en 100%'
      ],
      answers: [
        'Een koudwaterpomp van 75 kW in een gesloten kring zonder hoogteverschil, 8.000 uur per jaar, debiet tussen 40 en 100%',
        'Een koelwaterpomp van 45 kW in een door wrijving bepaald circuit, het grootste deel van het jaar gesmoord tot zo’n 60% debiet',
        'Een ventilator van 37 kW in een kanaalsysteem, met ’s nachts 50% en overdag 100% luchtdebiet'
      ],
      why: 'Een regelaar loont waar het systeem vooral wrijving heeft en de machine veel uren op deellast draait: de gesloten koudwaterkring, het gesmoorde koelcircuit en de ventilator. De ketelvoedingspomp werkt tegen een hoge vaste druk bij een constant debiet, dus er is geen deellast om op te besparen. De brandpomp draait 20 uur per jaar, dus er valt niets te besparen. De pomp die 50 m hoog pompt is vooral statische opvoerhoogte met een smal debietbereik: de derdemachtswet levert hier bijna niets op.'
    },
    {
      id: 'b16',
      topic: 'pumps',
      level: 2,
      source: {
        lesson: 'eng.fluids.speed',
        quote: 'Kosten: de regelaar zelf, zo’n 3% verlies in de regelaar, harmonischen (harmonics: vervorming van de netspanning die transformatoren kan opwarmen en andere apparatuur kan storen), en lagerstromen: kleine stroompjes door de motorlagers die er putjes in branden.'
      },
      q: 'Een fabriek zet frequentieregelaars op drie pompen van 75 kW. Alle drie hangen aan één transformator van 630 kVA die eerst zo’n 330 kVA voerde. Een maand later draait de transformator warmer dan eerst, terwijl de pompen nu minder energie gebruiken, en gevoelige regelingen op dezelfde voeding hebben storingen. Wat is de meest waarschijnlijke oorzaak en wat doe je?',
      options: [
        'De pompen draaien langzamer, dus de transformator wordt minder gekoeld door het gebouw: plaats een grotere ventilator in de transformatorruimte zelf',
        'De regelaars vervormen de netspanning met harmonischen die de transformator verwarmen: meet de vervorming en plaats smoorspoelen of filters',
        'De affiniteitswetten kloppen niet bij laag toerental, dus de pompen nemen meer op dan eerst: ga terug naar direct starten',
        'Regelaarverliezen van 3% tellen op tot zo’n 7 kW en verwarmen de transformator: verplaats de regelaars naar een andere kast'
      ],
      answer: 'De regelaars vervormen de netspanning met harmonischen die de transformator verwarmen: meet de vervorming en plaats smoorspoelen of filters',
      why: 'Frequentieregelaars nemen stroom in pulsen op en zetten harmonischen op het net. Die extra frequenties geven extra verliezen in de wikkelingen en de kern van de transformator en storen gevoelige regelingen, ook terwijl de energierekening daalt. Meet de vervorming bij de transformator en plaats smoorspoelen of filters. De regelaarverliezen van zo’n 3% blijven in de regelaarkasten en verwarmen de transformator niet, en de affiniteitswetten kloppen goed genoeg om energie te besparen.'
    },
    {
      id: 'b17',
      topic: 'pumps',
      level: 3,
      source: {
        lesson: 'eng.fluids.cavitation',
        quote: 'Boven het ontwerpdebiet draaien verhoogt NPSHr.'
      },
      q: 'Een koelwaterpomp draait vandaag rustig, met een bescheiden NPSH-marge. De productie wil 30% meer debiet door dezelfde pomp en dezelfde zuigleiding. Wat vraag je de procesengineer als eerste?',
      options: [
        'Of de persleiding wijd genoeg is voor het nieuwe debiet, want cavitatie begint aan de perszijde van een pomp',
        'Of de motor vermogen over heeft, want de grootte van de motor bepaalt of een pomp caviteert',
        'Nog niets: een pomp die vandaag rustig loopt houdt zijn marge als het debiet omhoog gaat, dus er is niets te controleren',
        'Wat NPSHa en NPSHr zijn bij het nieuwe debiet, want een hoger debiet verhoogt NPSHr en verlaagt NPSHa'
      ],
      answer: 'Wat NPSHa en NPSHr zijn bij het nieuwe debiet, want een hoger debiet verhoogt NPSHr en verlaagt NPSHa',
      why: 'NPSHr stijgt met het debiet, en de zuigleiding geeft bij een hoger debiet meer wrijving, dus NPSHa daalt: de marge krimpt van twee kanten. Controleer beide bij het nieuwe debiet, bij het laagste tankniveau en op de heetste dag, voordat je akkoord gaat. Cavitatie begint bij de pompinlaat, niet aan de perszijde, en de grootte van de motor bepaalt het niet.'
    },
    {
      id: 'b18',
      topic: 'pumps',
      level: 3,
      source: {
        lesson: 'eng.fluids.cavitation',
        quote: 'NPSHa (available, beschikbaar) volgt uit de installatie: de druk op het vloeistofoppervlak als opvoerhoogte, plus de vloeistofhoogte boven de pompinlaat, min de wrijving in de zuigleiding (de leiding van tank naar pomp), min de dampspanning als opvoerhoogte.'
      },
      q: 'Een transferpomp zuigt water aan dat kookt in een vat onder vacuüm, en caviteert. De druk op het vloeistofoppervlak is gelijk aan de dampspanning. De operators willen het met één wijziging verhelpen. Welke wijziging doet dat?',
      options: [
        'Een dieper vacuüm op het vat trekken, zodat de vloeistof bij een lagere temperatuur kookt',
        'Een grotere waaier plaatsen, want meer opvoerhoogte aan de perszijde geeft meer beschikbare NPSH aan de zuigzijde',
        'De zuigafsluiter iets dichtdraaien, zodat de pomp bij een lager debiet minder NPSH nodig heeft en rustiger loopt',
        'De pomp lager plaatsen, zodat er een hogere vloeistofkolom boven de inlaat staat'
      ],
      answer: 'De pomp lager plaatsen, zodat er een hogere vloeistofkolom boven de inlaat staat',
      why: 'Bij kokende vloeistof heffen de oppervlaktedruk en de dampspanning elkaar op, dus wat overblijft is de vloeistofhoogte boven de pompinlaat min de wrijving in de zuigleiding. Een dieper vacuüm laat de vloeistof alleen koeler koken; de twee drukken heffen elkaar nog steeds op. Een grotere waaier verhoogt de opvoerhoogte aan de perszijde, niet de marge bij de inlaat, en een half dichte zuigafsluiter voegt wrijving toe. Extra hoogte (de pomp lager of het vloeistofniveau hoger) of minder zuigwrijving helpt wel.'
    },
    {
      id: 'b19',
      topic: 'pumps',
      level: 4,
      source: {
        lesson: 'eng.fluids.pumpsystem',
        quote: 'De waaier afdraaien (impeller trimming) volgt de affiniteitswetten voor de diameter: debiet met de diameter, opvoerhoogte met het kwadraat, vermogen ruwweg met de derde macht.'
      },
      kind: 'best',
      q: 'Een koelpomp in een circuit met alleen wrijving draait zo’n kwart boven het debiet dat de fabriek nodig heeft. De behoefte is constant voor de rest van de levensduur van de site, zonder seizoensvariatie. Een frequentieregelaar kost ongeveer tien keer zoveel als het afdraaien van de waaier. Wat is de beste keuze?',
      options: [
        'De persafsluiter dichtknijpen tot het debiet klopt: dat kost niets en het vermogen daalt mee met het debiet',
        'Een frequentieregelaar op het juiste toerental plaatsen: hetzelfde debiet bij ongeveer hetzelfde vermogen, en hij volgt een latere vraagverandering',
        'De waaier afdraaien op de behoefte: het vermogen daalt ongeveer evenveel als met een regelaar, voor een fractie van de kosten, en de vraag blijft gelijk',
        'De waaier tot de helft van zijn diameter afdraaien, want een kleiner wiel bespaart meer vermogen'
      ],
      answer: 'De waaier afdraaien op de behoefte: het vermogen daalt ongeveer evenveel als met een regelaar, voor een fractie van de kosten, en de vraag blijft gelijk',
      close: 'Een frequentieregelaar op het juiste toerental plaatsen: hetzelfde debiet bij ongeveer hetzelfde vermogen, en hij volgt een latere vraagverandering',
      why: 'In een circuit met alleen wrijving geeft het afdraaien van de waaier of het even ver terugtoeren van de pomp ongeveer hetzelfde vermogen. De regelaar voegt zo’n 3% verlies toe en kost ongeveer tien keer zoveel; omdat de vraag niet verandert, is er geen deellastvariatie om voor te betalen. Varieerde de vraag door het jaar, dan won de regelaar. Smoren verstookt het overschot in de klep, en ver onder zo’n 70% van de diameter afdraaien kost rendement en geeft ook het debiet niet.'
    },
    {
      id: 'b20',
      topic: 'pumps',
      level: 4,
      source: {
        lesson: 'eng.fluids.pumpsystem',
        quote: 'De opties, ruwweg op volgorde: uitzetten wat niet nodig is (pompen voor niks, open bypassleidingen); systeemverliezen weghalen (kleppen open, filters schoon); goed dimensioneren (waaier afdraaien, kleinere pomp); toerenregeling; rendement herstellen door revisie.'
      },
      kind: 'order',
      q: 'Een energieaudit van een koelwaterpompenhuis noemt vijf mogelijke maatregelen. Zet ze in de volgorde waarin ze normaal overwogen worden, van eerst naar laatst.',
      items: [
        'De bypassleiding sluiten die openstaat en water voor niks rondpompt',
        'Het verstopte filter schoonmaken en de half dichte kleppen in het circuit openen',
        'De waaiers afdraaien van de pompen die veel te groot zijn voor het werk',
        'Een frequentieregelaar plaatsen op de pomp die een wisselende vraag volgt',
        'De versleten slijtringen herstellen van de pomp die in bedrijf blijft'
      ],
      why: 'Ruwweg werk je van het goedkoopste en meest zekere naar het duurste: eerst uitzetten wat niet nodig is, zoals een bypass die water voor niks rondpompt; dan systeemverliezen weghalen, want een verstopt filter of een half dichte klep verstookt gratis energie; dan de te grote pompen goed dimensioneren; dan toerenregeling waar de vraag varieert; en als laatste het rendement herstellen van de pomp die in bedrijf blijft. Een regelaar op een pomp met een verstopt filter of een open bypass bespaart minder dan hij belooft.'
    },
    // ---- heat: Warmteoverdracht en warmtewisselaars ----
    {
      id: 'b21',
      topic: 'heat',
      level: 1,
      source: {
        lesson: 'eng.fluids.transfer',
        quote: 'Isolatie werkt omdat ze stilstaande lucht vasthoudt in vezels of schuim.'
      },
      q: 'Om ruimte te besparen rond een stoomleiding drukt een onderhoudsploeg de minerale wol plat onder een dunne mantel. Een paar weken later voelt de mantel veel heter dan eerst. Welke verklaring klopt?',
      options: [
        'Wol isoleert door stilstaande lucht vast te houden; plat gedrukt houdt ze weinig lucht vast, dus ze geleidt meer warmte',
        'Door het indrukken zit er meer materiaal in de laag, dus ze zou beter moeten isoleren en de hetere mantel moet een andere oorzaak hebben',
        'Een dunnere laag heeft een koeler oppervlak, dus de mantel is heter omdat de stoom heter moet zijn geworden',
        'Minerale wol isoleert beter als ze vochtig is, dus door het droog te drukken werd het slechter'
      ],
      answer: 'Wol isoleert door stilstaande lucht vast te houden; plat gedrukt houdt ze weinig lucht vast, dus ze geleidt meer warmte',
      why: 'Isolatie werkt omdat ze stilstaande lucht vasthoudt in de vezels. Plat drukken haalt het grootste deel van die lucht weg, dus de laag geleidt warmte veel beter, het oppervlak wordt heter en er gaat meer warmte verloren. Natte wol is slechter, niet beter. Isolatie moet haar dikte en haar droge, open structuur houden; is er te weinig ruimte, kies dan een dunner materiaal met een lagere warmtegeleiding in plaats van wol samen te persen.'
    },
    {
      id: 'b22',
      topic: 'heat',
      level: 1,
      source: {
        lesson: 'eng.fluids.transfer',
        quote: 'Natte isolatie isoleert slecht, en water onder de beplating veroorzaakt corrosie onder isolatie (corrosion under insulation).'
      },
      q: 'Een koudwaterleiding van 6 °C loopt door een warme, vochtige productiehal. Een aannemer wil hem isoleren met open minerale wol en een gewone aluminium mantel met niet-afgedichte naden, zoals op de stoomleiding van 150 °C ernaast. Waarom mislukt dat op de koudwaterleiding?',
      options: [
        'Vochtige lucht condenseert op de koude buis en maakt de wol nat; natte isolatie isoleert slecht en de buis corrodeert eronder',
        'Minerale wol geleidt meer warmte als hij koud is, dus op de koudwaterleiding is een veel dikkere laag nodig dan op de stoomleiding',
        'De aluminium mantel geleidt de warmte van de hal naar de buis, dus op een koude leiding mag geen mantel',
        'Het temperatuurverschil is klein, dus isolatie op een koude buis heeft geen effect op de warmtewinst'
      ],
      answer: 'Vochtige lucht condenseert op de koude buis en maakt de wol nat; natte isolatie isoleert slecht en de buis corrodeert eronder',
      why: 'Op een koude leiding drukt de dampspanning vochtige lucht door open naden naar de koude buis, waar hij condenseert. Natte minerale wol geleidt warmte veel beter dan droge, de leiding gaat zweten en corrosie onder isolatie begint. Koude leidingen krijgen daarom gesloten-celisolatie, zoals schuimglas of elastomeerschuim, met een dampdichte mantel en afgedichte naden. Een leiding van 150 °C heeft het omgekeerde probleem: de damp stroomt naar buiten en ontsnapt.'
    },
    {
      id: 'b23',
      topic: 'heat',
      level: 1,
      source: {
        lesson: 'eng.fluids.transfer',
        quote: 'Isolatie beschermt mensen ook tegen brandwonden.'
      },
      kind: 'all',
      q: 'Een heetwaterleiding van 120 °C loopt op hoofdhoogte door een productiehal. Wat zijn echte voordelen van isoleren? Kies alle juiste.',
      options: [
        'Er gaat minder warmte verloren, dus er wordt minder brandstof verstookt om het water heet te houden',
        'De buitenkant van de leiding blijft koel genoeg om mensen tegen brandwonden te beschermen',
        'Het water komt bij de gebruikers dichter bij zijn ingestelde temperatuur aan',
        'De isolatie maakt de buiswand sterker, zodat de leiding een hogere druk kan dragen',
        'Corrosie onder de isolatie stopt, omdat de leiding bedekt is'
      ],
      answers: [
        'Er gaat minder warmte verloren, dus er wordt minder brandstof verstookt om het water heet te houden',
        'De buitenkant van de leiding blijft koel genoeg om mensen tegen brandwonden te beschermen',
        'Het water komt bij de gebruikers dichter bij zijn ingestelde temperatuur aan'
      ],
      why: 'Isolatie houdt warmte tegen, dus er is minder brandstof nodig, het water komt heter bij de gebruikers aan en de buitenkant van de buis blijft op een veilige temperatuur; daarom hoort isolatie ook bij de veiligheid. Ze doet niets voor de sterkte van de buiswand en ze stopt corrosie niet: water dat onder de beplating blijft zitten veroorzaakt zelfs corrosie onder isolatie, dus de beplating moet dicht blijven.'
    },
    {
      id: 'b24',
      topic: 'heat',
      level: 2,
      source: {
        lesson: 'eng.fluids.heat',
        quote: 'Die volgt uit elk van beide stromen: Q = m × cp × ΔT (massadebiet × soortelijke warmte × temperatuurverschil).'
      },
      q: 'Een utilitiesengineer controleert het stoomverbruik van een verwarmer die thermische olie opwarmt. Het energierapport rekent het oliedebiet in m³ per uur om naar kilo’s alsof het water was (1 m³ is 1.000 kg), en vermenigvuldigt dat met de soortelijke warmte van de olie en de temperatuurstijging. De verwarmer lijkt minder stoom te gebruiken dan het rapport zegt. Wat is de waarschijnlijke oorzaak?',
      options: [
        'De stoom geeft meer warmte af dan het rapport aanneemt, want condenserende stoom geeft extra warmte vrij zodra de olie heet is',
        'De verwarmer is te groot, dus een deel van de stoom verlaat via de condensaatleiding zonder warmte af te geven',
        'De olie is lichter dan water, dus het echte massadebiet en de echte warmtelast zijn lager dan het rapport aanneemt',
        'De temperatuurstijging van de olie doet er niet toe, want de warmtelast hangt af van de ingangstemperatuur van de olie'
      ],
      answer: 'De olie is lichter dan water, dus het echte massadebiet en de echte warmtelast zijn lager dan het rapport aanneemt',
      why: 'De warmtelast Q = m × cp × ΔT heeft het massadebiet nodig. Thermische olie van zo’n 850 kg per m³ bevat ruwweg een zesde minder massa dan dezelfde hoeveelheid water, dus als water behandelen overschat de warmtelast met zoveel. Waterachtige vloeistoffen verbergen deze stap omdat 1 m³ ongeveer 1.000 kg is; bij olie heeft het volumedebiet zijn eigen dichtheid nodig. De andere opties veranderen de balans niet: de stoom geeft zijn latente warmte af en de temperatuurstijging zit in de formule.'
    },
    {
      id: 'b25',
      topic: 'heat',
      level: 2,
      source: {
        lesson: 'eng.fluids.heat',
        quote: 'Haalt een wisselaar zijn temperatuur niet meer, vraag dan wat er veranderd is: hoger debiet, vervuiling (fouling) op de wand (aanslag die U verlaagt), een warmer koelmedium, of lucht of condensaat (gecondenseerde stoom) dat een deel van het oppervlak blokkeert.'
      },
      q: 'Een productkoeler koelt normaal 4.000 kg per uur product van 70 naar 30 °C en verwarmt zijn koelwater van 15 naar 28 °C. Vandaag verlaat het product de koeler op 35 °C en het koelwater op 33 °C. Productdebiet, producttemperatuur aan de ingang en de ingangstemperatuur van het koelwater (15 °C) zijn niet veranderd. Waar kijk je eerst?',
      options: [
        'Naar vervuiling op de platen: een lagere U verklaart waarom het product warmer uitkomt, wat vaak voorkomt',
        'Naar de productpomp: een lager productdebiet zou het warmere product verklaren',
        'Naar de koelwatertemperatuur: een warmere ingang zou de warmere uitgang verklaren',
        'Naar de koelwatertoevoer: het water warmt meer op terwijl het minder warmte opneemt, dus zijn debiet is gedaald'
      ],
      answer: 'Naar de koelwatertoevoer: het water warmt meer op terwijl het minder warmte opneemt, dus zijn debiet is gedaald',
      why: 'Warmtebalans: het product geeft nu minder warmte af (35 °C afkoeling in plaats van 40), maar het water warmt meer op (18 °C in plaats van 13). Dezelfde of een kleinere warmtelast wordt door minder water gedragen, dus het waterdebiet is gedaald tot zo’n tweederde (0,875 × 13 / 18 = 0,63): een verstopte zeef of een half dichte afsluiter aan de koelwaterkant. Vervuiling geeft ook een warmer product, maar dan zou het water minder opwarmen. Controleer zeef, afsluiter en pomp aan de waterkant voordat je de wisselaar opent.'
    },
    {
      id: 'b26',
      topic: 'heat',
      level: 2,
      source: {
        lesson: 'eng.fluids.heat',
        quote: 'Een platenwarmtewisselaar is een pakket dunne, geprofileerde platen met rubberen pakkingen: compact, efficiënt, makkelijk open te maken en te reinigen; veel in voeding en installatietechniek, maar beperkt in druk en gevoelig voor deeltjes.'
      },
      kind: 'gap',
      q: 'Vul het ontbrekende woord in.',
      text: 'Een zuivelfabriek heeft een warmtewisselaar nodig voor een schoon product bij lage druk, die snel open kan voor reiniging en inspectie. De gebruikelijke keuze is dan een ___wisselaar.',
      accept: [
        'platen',
        'plaat'
      ],
      why: 'Een platenwisselaar is een pakket dunne platen met pakkingen: compact, efficiënt en makkelijk open te maken en te reinigen, wat past bij voeding. Hij is beperkt in druk en gevoelig voor deeltjes; bij hoge druk, hoge temperatuur of een vuile stroom is een pijpenbundelwisselaar de gebruikelijke keuze.',
      hint: 'Het type dat uit een stapel dunne, geribbelde vellen met pakkingen bestaat.'
    },
    {
      id: 'b27',
      topic: 'heat',
      level: 3,
      source: {
        lesson: 'eng.fluids.lmtd',
        quote: 'Vervuiling (fouling) voegt een weerstand toe, de vervuilingsweerstand (fouling resistance): 1 / U vuil = 1 / U schoon + vervuilingsweerstand, in m² °C per W.'
      },
      q: 'Een leverancier biedt een compacte platenwisselaar aan voor een melkkoeler en heeft hem zonder vervuilingsmarge gedimensioneerd: “de schone U is zo hoog dat een dun laagje aanslag niet uitmaakt.” Wat antwoord je?',
      options: [
        'Ga akkoord: een hoge schone U betekent dat er geen aanslag op de platen kan ontstaan, dus een vervuilingsmarge is niet nodig',
        'Vraag om een vervuilingsweerstand en extra oppervlak: bij een hoge U kost dezelfde aanslag een groter deel van U',
        'Ga akkoord: dezelfde aanslag kost in een willekeurige wisselaar hetzelfde deel van U, dus een hoge U is een veilig vertrekpunt',
        'Vraag in plaats daarvan om een grotere debietmarge, want vervuiling verlaagt het debiet door de platen en verandert U niet'
      ],
      answer: 'Vraag om een vervuilingsweerstand en extra oppervlak: bij een hoge U kost dezelfde aanslag een groter deel van U',
      why: 'Vervuiling voegt een vaste weerstand toe: 1 / U vuil = 1 / U schoon + vervuilingsweerstand. Is de schone U erg hoog, dan is 1 / U schoon klein, dus dezelfde aanslag weegt veel zwaarder: de vuile U kan een kwart of meer zakken. Ontwerpers geven daarom een vervuilingsmarge, vaak 10 tot 25% extra oppervlak, en vragen welke vervuilingsweerstand is gebruikt. Aanslag ontstaat wel, zeker op hete platen bij melk, en hij verlaagt U, niet het debiet.'
    },
    {
      id: 'b28',
      topic: 'heat',
      level: 3,
      source: {
        lesson: 'eng.fluids.lmtd',
        quote: 'Een krappe naderingstemperatuur verkleint de LMTD, dus het oppervlak moet groeien.'
      },
      kind: 'best',
      q: 'Een warmteterugwinwisselaar is te koop met drie plaatpakketten. Een krappe nadering wint meer warmte terug maar vraagt veel meer plaatoppervlak. De leverancier geeft de eenvoudige terugverdientijd van elke stap: van de ruimste naar de middelste nadering 2 jaar, van de middelste naar de krapste nadering 10 jaar. De fabriek accepteert stappen die zichzelf binnen 5 jaar terugbetalen, zoals de Nederlandse energiebesparingsplicht vraagt, en de wisselaar gaat minstens 15 jaar mee. Wat is de beste keuze?',
      options: [
        'Het ruimste pakket: het heeft het kleinste oppervlak, en extra platen zijn hun prijs niet waard, ook niet de eerste',
        'Het krapste pakket: het wint de meeste warmte terug en de wisselaar gaat minstens 15 jaar mee',
        'Het middelste pakket: de extra platen verdienen zich binnen de grens terug, de laatste stap niet',
        'Een willekeurig pakket, want de teruggewonnen warmte is gelijk, welke nadering je ook kiest'
      ],
      answer: 'Het middelste pakket: de extra platen verdienen zich binnen de grens terug, de laatste stap niet',
      close: 'Het krapste pakket: het wint de meeste warmte terug en de wisselaar gaat minstens 15 jaar mee',
      why: 'De middelste stap verdient zich in 2 jaar terug, binnen de grens van 5; de laatste stap in 10 jaar, erbuiten, ook al gaat de wisselaar 15 jaar mee. Een krappe nadering wint veel warmte terug, maar elke stap kost meer oppervlak voor minder extra warmte. Het ruimste pakket laat een stap met 2 jaar terugverdientijd liggen, en de drie pakketten winnen niet dezelfde warmte terug.'
    },
    {
      id: 'b29',
      topic: 'heat',
      level: 4,
      source: {
        lesson: 'eng.fluids.recovery',
        quote: 'Het reinigingsinterval dat het minst kost, ligt waar de gemiddelde kosten per productie-uur, energieverlies plus reinigen, het laagst zijn.'
      },
      kind: 'order',
      q: 'Een zuivelfabriek wil het reinigingsinterval van zijn plaatverwarmer bepalen op kosten in plaats van op gewoonte. Zet de stappen in de volgorde waarin ze worden genomen.',
      items: [
        'U in een trend zetten uit de eigen temperaturen en debieten van de fabriek na elke reiniging',
        'De daling van U omrekenen naar extra energiekosten per uur sinds de reiniging',
        'De kosten van één reiniging bij dat verlies optellen, voor elk interval dat wordt overwogen',
        'Het interval kiezen waarbij de gemiddelde kosten per productie-uur het laagst zijn'
      ],
      why: 'Eerst heb je de vervuilingscurve nodig: U gemeten na elke reiniging. Dan kun je de energie waarderen die de vervuiling per uur verspilt, de kosten van een reiniging erbij tellen voor elk interval dat je overweegt, en het interval kiezen waar het totaal per productie-uur het laagst is. Fabrieken die “elke vrijdag” reinigen, weten zelden waar dat punt ligt. Controleer de trend na een paar reinigingen opnieuw, want de echte aangroei verschilt per product en seizoen.'
    },
    {
      id: 'b30',
      topic: 'heat',
      level: 4,
      source: {
        lesson: 'eng.fluids.recovery',
        quote: 'Stopt de ene, dan moet de andere nog steeds op stoom of koelwater kunnen draaien.'
      },
      q: 'Een nieuwe lijn wint 160 kW warmte terug uit een warme productstroom naar de koude voeding, die in totaal 200 kW nodig heeft. De ontwerper dimensioneert de stoomverwarmer op 40 kW, de resterende warmtelast, en laat een bypass om de terugwinwisselaar weg. De fabrieksmanager vraagt wat er gebeurt als de terugwinwisselaar voor reiniging buiten bedrijf is. Wat is de juiste ontwerpreactie?',
      options: [
        'Dimensioneer verwarmer en koeler op de volle warmtelast en plaats een bypass, zodat de productie op stoom en koelwater kan doorgaan',
        'Houd de verwarmer van 40 kW: de voeding komt dan 160 kW kouder binnen en het proces loopt trager tot de wisselaar terug is',
        'Houd het ontwerp en reinig de wisselaar in het weekend, als de fabriek geen product maakt',
        'Dimensioneer de verwarmer op 100 kW, de helft van de volle warmtelast, wat een lager productietempo dekt'
      ],
      answer: 'Dimensioneer verwarmer en koeler op de volle warmtelast en plaats een bypass, zodat de productie op stoom en koelwater kan doorgaan',
      why: 'Terugwinning koppelt twee processtappen: als de wisselaar uit bedrijf is (reiniging, een lek, een storing), komt de voeding 160 kW tekort en het warme product 160 kW te warm. Een verwarmer van 40 kW en een bijpassende koeler kunnen helemaal geen product maken. Verwarmer en koeler moeten de volle warmtelast dragen, met een bypass of afsluiters om zonder terugwinning te draaien. Experts houden de wisselaar ook op een lijst van onderdelen in bedrijf en volgen zijn uitlaattemperatuur, want een vervuilde, omzeilde wisselaar ziet er vanuit de controlekamer prima uit.'
    },
    // ---- utilities: Stoom en utilities ----
    {
      id: 'b31',
      topic: 'utilities',
      level: 1,
      source: {
        lesson: 'eng.fluids.steam',
        quote: 'Experts zien het verschil aan de vorm: verse stoom uit een kapotte pot is de eerste centimeters helder; flashstoom is meteen wit, lui en nat.'
      },
      kind: 'match',
      q: 'Tijdens een rondgang noteert een energiecoach drie dingen aan het stoomsysteem. Koppel elke waarneming aan wat het waarschijnlijk is.',
      pairs: [
        [
          'Een witte, lome pluim uit de ontluchting van de condensaattank zodra de verwarmer draait',
          'Flashstoom: heet condensaat kookt een beetje op als de druk daalt'
        ],
        [
          'Een heldere, snelle straal vlak bij de uitlaat van een condenspot, die een paar centimeter verder wit wordt',
          'Verse stoom die langs een condenspot loopt die open is blijven staan'
        ],
        [
          'Een verwarmer die slecht verwarmt, met klappen in de leiding en een koude condenspot',
          'Een condenspot die dicht zit: de verwarmer loopt vol en proppen water geven waterslag'
        ]
      ],
      why: 'Niet elke pluim is een lek. Heet condensaat dat naar een lagere druk zakt kookt een beetje op als flashstoom: wit vanaf het begin, lui en nat, en altijd aanwezig bij een ontluchting. Verse stoom uit een pot die open staat is een paar centimeter vanaf de uitlaat helder, omdat stoom onzichtbaar is tot hij afkoelt. Een pot die dicht zit doet het tegenovergestelde: condensaat blijft in de verwarmer, de verwarming zakt en proppen water geven klappen, met een koude pot.'
    },
    {
      id: 'b32',
      topic: 'utilities',
      level: 1,
      source: {
        lesson: 'eng.fluids.steam',
        quote: 'Condenseert 1 kg van ongeveer 7 bar(g), dan komt er zo’n 2.050 kJ vrij, bij een vaste temperatuur van ongeveer 170 °C.'
      },
      q: 'Een voedingsmiddelenfabriek verwarmt een product tot 95 °C met stoom van 3 bar(g), die condenseert bij zo’n 143 °C. Een project stelt voor in plaats daarvan water van 90 °C uit een warmteterugwinlus te gebruiken, omdat die warmte gratis is. Wat is het probleem?',
      options: [
        'Heet water draagt per kilogram meer warmte dan condenserende stoom, dus de verwarmer moet kleiner worden gemaakt',
        'Heetwaterlussen hebben bij de verwarmer een condenspot nodig, dus het project bespaart geen apparatuur en ook geen onderhoud',
        'Waterlussen zijn moeilijker te regelen dan stoom, dus het product wordt ongelijk verwarmd en de partij raakt bedorven',
        'Het water is kouder dan het doel, dus het haalt geen 95 °C; het kan voorverwarmen, en stoom moet de laatste graden leveren'
      ],
      answer: 'Het water is kouder dan het doel, dus het haalt geen 95 °C; het kan voorverwarmen, en stoom moet de laatste graden leveren',
      why: 'Warmte stroomt alleen van warm naar koud, dus een product kan niet tot de temperatuur van het medium of erboven worden verwarmd, en in de praktijk heeft het een marge eronder nodig. Water van 90 °C kan het product voorverwarmen, een goed gebruik van teruggewonnen warmte, maar de laatste graden vragen een heetere bron zoals stoom. Stoom draagt bovendien veel meer warmte per kilogram, omdat het grootste deel latente warmte is die bij een vaste temperatuur vrijkomt, terwijl water alleen afgeeft wat het afkoelt.'
    },
    {
      id: 'b33',
      topic: 'utilities',
      level: 1,
      source: {
        lesson: 'eng.fluids.steam',
        quote: 'Daardoor is stoom compact te verdelen en makkelijk te regelen: de stoomdruk bepaalt de verwarmingstemperatuur.'
      },
      q: 'Een verwarmer verwarmt fruitpuree, die boven 125 °C op de wand aanbrandt. Neem aan dat de wand even heet is als de condenserende stoom. Verzadigde stoom kan worden ingesteld op 0,5, 1, 1,5 of 2 bar(g), met verzadigingstemperaturen van 111, 120, 127 en 134 °C. De fabriek wil zo snel mogelijk verwarmen zonder aanbranden. Welke stoomdruk stel je in?',
      options: [
        '0,5 bar(g) op 111 °C, de veiligste instelling, met genoeg warmte voor de puree',
        '1 bar(g) op 120 °C, de heetste stoom die de wand onder 125 °C houdt',
        '1,5 bar(g) op 127 °C, omdat een wand 2 °C boven de grens de puree niet laat aanbranden',
        '2 bar(g) op 134 °C, omdat een hogere druk meer warmte per kg stoom geeft'
      ],
      answer: '1 bar(g) op 120 °C, de heetste stoom die de wand onder 125 °C houdt',
      why: 'De stoomdruk bepaalt de verwarmingstemperatuur. De verwarmsnelheid groeit met het temperatuurverschil tussen stoom en product, dus je wilt de hoogste stoomtemperatuur die onder de grens van 125 °C blijft: 1 bar(g), 120 °C. Bij 0,5 bar(g) werkt de verwarmer maar trager. Bij 1,5 en 2 bar(g) komt de wand boven de aanbrandgrens en schroeit de puree vast, wat de verwarmer vervuilt en een reinigingsstop kost.'
    },
    {
      id: 'b34',
      topic: 'utilities',
      level: 2,
      source: {
        lesson: 'eng.fluids.cooling',
        quote: 'Een toren kan alleen koelen richting de natteboltemperatuur: de laagste temperatuur die verdamping in de buitenlucht kan halen.'
      },
      kind: 'all',
      q: 'Op de heetste ontwerpdag is de lucht 35 °C (drogebol) en 22 °C (natteboltemperatuur). Een proces heeft koelwater van 28 °C nodig. Welke opties kunnen dat op die dag leveren? Kies alle juiste.',
      options: [
        'Een open koeltoren die tot een paar graden boven de natte bol koelt',
        'Een droge koeler met vinnenbuizen en een heel groot oppervlak',
        'Een watergekoelde koelmachine ingesteld op 28 °C',
        'Een droge koeler met vinnenbuizen en een grotere ventilator',
        'Een droge koeler in serie met een platenwisselaar'
      ],
      answers: [
        'Een open koeltoren die tot een paar graden boven de natte bol koelt',
        'Een watergekoelde koelmachine ingesteld op 28 °C'
      ],
      why: 'Een droge koeler komt niet onder de luchttemperatuur van 35 °C, hoe groot hij ook is, met welke ventilator of wisselaar dan ook. Een open toren koelt richting de natte bol van 22 °C, een paar graden erboven, dus 28 °C is haalbaar. Een koelmachine kan elke temperatuur maken ten koste van elektriciteit, dus die levert ook 28 °C, maar waar een toren de temperatuur haalt, is de koelmachine de verspillende keuze.'
    },
    {
      id: 'b35',
      topic: 'utilities',
      level: 2,
      source: {
        lesson: 'eng.fluids.cooling',
        quote: 'De COP (coefficient of performance) van een koelmachine is de geleverde koude per eenheid elektriciteit, vaak zo’n 3 tot 6 voor watergekoelde machines.'
      },
      q: 'Een nieuwe watergekoelde koelmachine levert de koude die het proces nodig heeft. De koeltoren is gedimensioneerd op evenveel kilowatt als de koudebelasting, en op de eerste hete zomerdagen houdt de toren de koelwatertemperatuur niet vast. Welke verklaring klopt?',
      options: [
        'De toren moet de koude plus de elektriciteit afvoeren die de koelmachine gebruikte en die als warmte eindigt, dus hij was te klein',
        'De toren moet de elektriciteit van de koelmachine afvoeren, want de koude gaat naar het proces, dus hij is op het verkeerde getal gedimensioneerd',
        'Een hoge COP betekent dat de koelmachine zelf geen warmte toevoegt, dus een toren op de koudebelasting had genoeg moeten zijn',
        'Torens verliezen capaciteit als het proces op gekoeld water draait, omdat de natte bol stijgt met de belasting van de koelmachine'
      ],
      answer: 'De toren moet de koude plus de elektriciteit afvoeren die de koelmachine gebruikte en die als warmte eindigt, dus hij was te klein',
      why: 'Een koelmachine brengt de procesenergie naar zijn condensor en telt het werk van zijn compressor erbij op: af te voeren warmte = koude + elektriciteit. Bij een COP van 4 is dat een kwart meer dan de koudebelasting. Een toren op alleen de koude is dus te klein, en de eerste hete dagen laten dat zien. Dimensioneer de toren op de af te voeren warmte bij de ontwerpnatte bol. Een hoge COP verlaagt de elektriciteit, maar brengt hem niet naar nul.'
    },
    {
      id: 'b36',
      topic: 'utilities',
      level: 2,
      source: {
        lesson: 'eng.fluids.cooling',
        quote: 'Een droge koeler (dry cooler) blaast lucht over vinnenbuizen en komt nooit onder de luchttemperatuur.'
      },
      q: 'Een proces heeft het hele jaar gekoeld water van 8 °C nodig, gemaakt door een koelmachine. Een leverancier stelt een droge koeler met een platenwisselaar voor als gratis koeling in de winter. Wat vraag je de utilitiesengineer als eerste?',
      options: [
        'Hoeveel uur per jaar de buitenlucht een paar graden kouder is dan 8 °C, want dan kan de droge koeler de belasting dragen',
        'Wat de natteboltemperatuur in de winter is, want een droge koeler koelt richting de natte bol van de lucht',
        'Hoe groot de droge koeler is, want een groot genoeg oppervlak laat hem onder de luchttemperatuur koelen',
        'Of de koelmachine weg kan, want gratis koeling dekt de belasting ook in de zomer, wanneer de buitenlucht op zijn warmst is'
      ],
      answer: 'Hoeveel uur per jaar de buitenlucht een paar graden kouder is dan 8 °C, want dan kan de droge koeler de belasting dragen',
      why: 'Een droge koeler komt nooit onder de luchttemperatuur, dus hij kan de koelmachine alleen vervangen als de lucht kouder is dan het water dat het proces nodig heeft, met een paar graden voor de nadering. Voor water van 8 °C is dat een bescheiden deel van het Nederlandse jaar; de koelmachine neemt de rest over. De besparing volgt uit die uren en de elektriciteit van de koelmachine die je daarin uitspaart. De natte bol hoort bij een toren, en geen enkel oppervlak maakt een droge koeler kouder dan de lucht.'
    },
    {
      id: 'b37',
      topic: 'utilities',
      level: 3,
      source: {
        lesson: 'eng.fluids.steamloss',
        quote: 'Nederlandse fabrieken wegen nu ook e-boilers en warmtepompen af tegen gas; de gas- en stroomprijs beslissen.'
      },
      kind: 'best',
      q: 'Een leverancier stelt een elektrische ketel voor ter vervanging van een gasgestookte stoomketel: “99% rendement tegen 88%, dus hij moet goedkoper zijn.” Wat is het beste antwoord?',
      options: [
        'Wijs hem af: elektriciteit kan de temperatuur die nodig is om stoom te maken in een ketel niet halen',
        'Vergelijk de kosten per eenheid warmte in de stoom: elektriciteit kost per eenheid energie meestal meer dan gas',
        'Het rendement beslist: een ketel die 1% verspilt maakt goedkopere stoom dan een die 12% verspilt, wat de energieprijs ook is',
        'Ga akkoord als de e-boiler langer meegaat, want gas en elektriciteit kosten ongeveer hetzelfde per kWh energie'
      ],
      answer: 'Vergelijk de kosten per eenheid warmte in de stoom: elektriciteit kost per eenheid energie meestal meer dan gas',
      close: 'Het rendement beslist: een ketel die 1% verspilt maakt goedkopere stoom dan een die 12% verspilt, wat de energieprijs ook is',
      why: 'De kosten per MJ in de stoom zijn de prijs per MJ van de energie gedeeld door het rendement. Een beter rendement van 99% tegen 88% is zo’n 12% waard, veel minder dan het gebruikelijke prijsverschil tussen elektriciteit en gas per eenheid energie. De e-boiler loont als stroom goedkoop is, bijvoorbeeld in overschoturen, of als gas en CO₂ duurder worden; netkosten en belastingen tellen ook mee. In Nederland beslissen de gas- en stroomprijs. Elektrische ketels kunnen wel stoom maken, dus dat bezwaar vervalt.'
    },
    {
      id: 'b38',
      topic: 'utilities',
      level: 3,
      source: {
        lesson: 'eng.fluids.steamloss',
        quote: 'Een ketel die bij lage last aan en uit pendelt, verspilt ook: bij elke herstart spoelt koude lucht de hete vuurhaard door, en de mantelverliezen blijven bij elke last gelijk.'
      },
      q: 'In de zomer heeft een fabriek maar een klein deel van de capaciteit van zijn twee gelijke stoomketels nodig. De operators draaien liever beide op lage last, “zodat geen van beide zwaar werkt”. Een manager vraagt of dat een goede gewoonte is. Wat is het juiste oordeel?',
      options: [
        'Ja: een ketel slijt minder bij lage last, en het brandstofverbruik volgt de geproduceerde stoom, dus het verbruik is hoe dan ook hetzelfde',
        'Ja: een ketel is het zuinigst op zijn laagste last, dus twee op lage last verstoken minder dan één',
        'Dat hangt af van de grootte van de ketels, want het rendement van een ketel verandert niet met de last',
        'Nee voor het brandstofverbruik: mantelverliezen en spoelingen wegen zwaarder bij lage last, dus één ketel op hogere last verstookt minder'
      ],
      answer: 'Nee voor het brandstofverbruik: mantelverliezen en spoelingen wegen zwaarder bij lage last, dus één ketel op hogere last verstookt minder',
      why: 'Een ketel is het minst zuinig bij lage last: de mantelverliezen blijven bij elke last gelijk, en een ketel die aan en uit pendelt spoelt bij elke herstart de hete vuurhaard door met koude lucht. Twee ketels op lage last verstoken dus meer brandstof per ton stoom dan één op hogere last. Houd de tweede ketel als reserve (uit als de opstarttijd het toelaat), en wissel de taak door het jaar heen af zodat beide in gebruik blijven.'
    },
    {
      id: 'b39',
      topic: 'utilities',
      level: 4,
      source: {
        lesson: 'eng.fluids.audit',
        quote: 'Voorkom dubbeltellingen tussen projecten die dezelfde kWh claimen.'
      },
      kind: 'best',
      q: 'Een compressorhuis gebruikt 1.000.000 kWh per jaar. Project A herstelt lekken en is uitgeschreven als 20% besparing. Project B plaatst een toerengeregelde compressor en is uitgeschreven als 15% besparing, ook op het huidige verbruik. De energiemanager telt ze op en meldt 35% besparing. Wat is het beste oordeel?',
      options: [
        'Te hoog: project B bespaart 15% van wat er na project A nog over is, dus het echte totaal ligt onder de twee claims opgeteld',
        'Klopt: beide claims zijn een percentage van hetzelfde jaarverbruik, dus ze mogen gewoon worden opgeteld tot een besparing van 35%',
        'Te laag: de twee projecten versterken elkaar, dus de gezamenlijke besparing is meer dan de gemelde 35%',
        'Klopt, zodra beide projecten een vol jaar hebben gedraaid, want dan zijn de claims door de rekeningen bevestigd'
      ],
      answer: 'Te hoog: project B bespaart 15% van wat er na project A nog over is, dus het echte totaal ligt onder de twee claims opgeteld',
      close: 'Klopt: beide claims zijn een percentage van hetzelfde jaarverbruik, dus ze mogen gewoon worden opgeteld tot een besparing van 35%',
      why: 'Zodra project A het verbruik heeft verlaagd, kan project B alleen nog zijn 15% besparen van wat er over is, niet van het oorspronkelijke verbruik. In kWh: A bespaart 200.000 en laat 800.000 over; B bespaart dan 120.000 in plaats van de 150.000 die het claimt. Het echte totaal is 320.000 kWh, niet 350.000, en het verschil van 30.000 kWh is dubbel geteld. Schrijf het tweede project uit ten opzichte van de situatie na het eerste, anders belooft het rapport meer dan de rekeningen laten zien. Een jaar wachten verandert dit niet: de rekeningen laten het lagere totaal zien, en de projecten versterken elkaar hier niet.'
    },
    {
      id: 'b40',
      topic: 'utilities',
      level: 4,
      source: {
        lesson: 'eng.fluids.audit',
        quote: 'Dicht lekken voordat je een nieuwe compressor of ketel dimensioneert, anders koop je capaciteit voor verliezen.'
      },
      kind: 'best',
      q: 'Een zuivelfabriek plant een nieuwe ketel voor de huidige piekvraag naar stoom. Een condenspotonderzoek vindt defecte potten die een groot deel van die piek verliezen, en blote afsluiters en leidingen verliezen daar nog meer bovenop. Beide reparaties verdienen zich binnen een jaar terug. De leverancier biedt een grote ketel, gedimensioneerd op de huidige piek plus marge, of een kleinere die onder de huidige piek blijft. Wat is het beste plan?',
      options: [
        'Bestel nu de grote ketel en repareer de potten later: de besparing zie je dan terug als lager brandstofverbruik',
        'Repareer de potten nu maar houd de bestelling voor de grote ketel aan, zodat een latere groei van de productie gedekt is',
        'Repareer eerst potten en isolatie, meet de nieuwe piek en dimensioneer de ketel daarop plus marge',
        'Bestel nu de kleinere ketel en repareer de potten later: dan past hij bij wat de fabriek nodig heeft'
      ],
      answer: 'Repareer eerst potten en isolatie, meet de nieuwe piek en dimensioneer de ketel daarop plus marge',
      close: 'Repareer de potten nu maar houd de bestelling voor de grote ketel aan, zodat een latere groei van de productie gedekt is',
      why: 'De huidige piek bevat de stoom die door defecte potten en blote leidingen verloren gaat. Na de reparaties is de echte vraag duidelijk lager, en kan de ketel daarop met marge gedimensioneerd worden. Een ketel op de huidige piek koopt capaciteit voor verliezen en draait daarna op lage last, waar zijn rendement daalt. De kleinere ketel die voor de reparaties wordt besteld, zou tot die klaar zijn onder de huidige piek blijven. Los eerst de vraag op, meet opnieuw, dimensioneer dan het aanbod.'
    },
  ],
};
