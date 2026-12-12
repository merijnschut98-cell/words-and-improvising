// Blueprint eng.quality: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// Engineering rule (Merijn, 7 Dec): how it works and how to spar with engineers, not how to calculate; at most 2 basic one-step calculation items.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'eng.quality',
  topics: {
    tolerances: {
      1: L(
        ['Een tolerantie lezen als de rand van wat de klant accepteert, en weten wat een afwijking op elk moment van de keten kost.'],
        ['Read a tolerance as the edge of what the customer accepts, and know what a deviation costs at each step down the chain.'],
        ['Denken dat het nominale maat altijd het midden van het tolerantieveld is.', 'Een deel op de grens afkeuren, of juist zonder nadenken goedkeuren.', 'Een fout liever laat vinden omdat dat tijd bespaart bij de machine.'],
        ['Thinking the nominal is always the centre of the tolerance band.', 'Rejecting a part on the limit, or accepting it without a thought.', 'Preferring to find a fault late because it saves time at the machine.'],
      ),
      2: L(
        ['Het meetmiddel kiezen bij de tolerantie en de taak, en kalibratie als herleidbare keten begrijpen.'],
        ['Choose the gauge for the tolerance and the job, and understand calibration as a traceable chain.'],
        ['Denken dat meer decimalen op het scherm een nauwkeurigere meting betekenen.', 'Een duur meetmiddel inzetten voor een ruime tolerantie, of een grof voor een krappe.', 'Kalibratie zien als een sticker en niet als een keten naar een standaard.'],
        ['Thinking that more decimals on the display mean a more accurate measurement.', 'Using an expensive gauge for a wide tolerance, or a coarse one for a tight one.', 'Seeing calibration as a sticker rather than a chain to a standard.'],
      ),
      3: L(
        ['Weten wat een ±-maat niet zegt, en vorm, richting en plaats aan de functie koppelen.'],
        ['Know what a ± size does not say, and tie form, orientation and location to the function.'],
        ['Denken dat een nauwere diametertolerantie ook een rechte as geeft.', 'Een algemene tolerantie in de stempel zien als dekking voor vormfouten.', 'Vorm-, richting- en plaatstoleranties door elkaar halen.'],
        ['Thinking a tighter diameter tolerance also gives a straight shaft.', 'Seeing the general tolerance in the title block as cover for form errors.', 'Mixing up form, orientation and location tolerances.'],
      ),
      4: L(
        ['Een tolerantiestapeling beoordelen: typische fouten in de keten, en worst case, RSS en de correctiefactor op hun aannames.'],
        ['Judge a tolerance stack-up: typical mistakes in the chain, and worst case, RSS and the correction factor on their assumptions.'],
        ['RSS even veilig vinden als worst case.', 'De correctiefactor 1,5 zien als een wet of juist als onnodig.', 'Een maat of een teken in de keten vergeten en toch op het getal vertrouwen.'],
        ['Seeing RSS as just as safe as worst case.', 'Seeing the factor 1.5 as a law, or as unnecessary.', 'Forgetting a dimension or a sign in the chain and still trusting the number.'],
      ),
    },
    capability: {
      1: L(
        ['Spreiding lezen: bulten in een histogram, een patroon in de tijd, en wat gewone en speciale oorzaken vragen van het management.'],
        ['Read variation: humps in a histogram, a pattern over time, and what common and special causes ask of management.'],
        ['Twee bulten zien als normale klokvorm.', 'Stabiele afkeur oplossen door operators harder te laten opletten.', 'Een gemiddelde op doel zien als bewijs dat er geen afkeur is.'],
        ['Seeing two humps as a normal bell shape.', 'Solving stable scrap by telling operators to try harder.', 'Seeing an average on target as proof that there is no scrap.'],
      ),
      2: L(
        ['Cp, Cpk en Ppk lezen en weten welke maatregel erbij hoort: centreren, spreiding verkleinen of de tijd onderzoeken.'],
        ['Read Cp, Cpk and Ppk and know which action goes with them: centring, reducing spread or looking at time.'],
        ['Cp als de betere index zien dan Cpk.', 'Denken dat Cpk en Ppk dezelfde index zijn.', 'Een lage Cpk altijd met een nieuwe machine willen oplossen.'],
        ['Seeing Cp as the better index than Cpk.', 'Thinking Cpk and Ppk are the same index.', 'Wanting to solve a low Cpk with a new machine every time.'],
      ),
      3: L(
        ['Een capability-studie zo opzetten dat de data te splitsen is, en weten hoe je een eenzijdige eis rekent.'],
        ['Set up a capability study so the data can be split, and know how to treat a one-sided requirement.'],
        ['Een bult weghalen als uitschieter, of een Cpk over een mengsel uitrekenen.', 'Een eenzijdige eis omzetten naar een symmetrische tolerantie.', 'Meer ongelabelde delen meten in de hoop dat het beeld duidelijk wordt.'],
        ['Removing a hump as outliers, or calculating one Cpk over a mixture.', 'Turning a one-sided requirement into a symmetrical tolerance.', 'Measuring more unlabelled parts and hoping the picture clears up.'],
      ),
      4: L(
        ['Sigma-niveaus en ketenrendement kritisch lezen: afspraken over de verschuiving, en het verband met Cpk.'],
        ['Read sigma levels and rolled yield critically: the shift convention, and the link with Cpk.'],
        ['Twee gelijke sigma-getallen met een verschillende afspraak als gelijk beschouwen.', 'Denken dat 3,4 DPMO volgt uit een gecentreerd 6σ-proces.', 'Een sigma-niveau als officiële standaard zien.'],
        ['Taking two equal sigma figures on different conventions as equal.', 'Thinking that 3.4 DPMO follows from a centred 6σ process.', 'Seeing a sigma level as an official standard.'],
      ),
    },
    spc: {
      1: L(
        ['Het juiste hulpmiddel kiezen voor de vraag: turflijst, pareto, histogram of verloopgrafiek, en tellen op kosten waar dat kan.'],
        ['Choose the right tool for the question: check sheet, Pareto, histogram or run chart, and count by cost where possible.'],
        ['Altijd met de hoogste staaf van een pareto beginnen, ongeacht de kosten.', 'Een turflijst gebruiken zonder de foutsoorten vooraf te benoemen.', 'Een maandgemiddelde zien als genoeg om een probleem te kiezen.'],
        ['Always starting with the tallest bar of a Pareto, whatever it costs.', 'Using a check sheet without naming the defect types beforehand.', 'Seeing a monthly average as enough to choose a problem.'],
      ),
      2: L(
        ['Een X-bar/R-kaart lezen: regelgrenzen tegenover specgrenzen, de rol van de R-kaart en de signaalregels.'],
        ['Read an X-bar/R chart: control limits against spec limits, the role of the R chart and the signal rules.'],
        ['Denken dat een beheerst proces ook capabel is.', 'Een R-kaart negeren zolang het gemiddelde rustig blijft.', 'Reageren op elk punt, of juist op geen enkel patroon binnen de grenzen.'],
        ['Thinking an in-control process is also capable.', 'Ignoring an R chart as long as the average stays calm.', 'Reacting to every point, or to no pattern inside the limits.'],
      ),
      3: L(
        ['De juiste kaart kiezen bij het soort data, en valkuilen herkennen zoals een verzonnen steekproef.'],
        ['Choose the right chart for the kind of data, and spot pitfalls such as a made-up subgroup.'],
        ['Losse metingen groeperen in een steekproef om een X-bar-kaart te kunnen gebruiken.', 'Een I-MR-kaart gebruiken voor tellingen, of een p-kaart voor metingen.', 'Aannemen dat een steekproef van tien dagen het probleem oplost.'],
        ['Grouping single readings into a subgroup to be able to use an X-bar chart.', 'Using an I-MR chart for counts, or a p chart for measurements.', 'Assuming a subgroup of ten days solves the problem.'],
      ),
      4: L(
        ['SPC in de praktijk opzetten: grenzen uit een fase 1-studie, afwegingen tussen regels en loos alarm, en pre-control.'],
        ['Set up SPC in practice: limits from a Phase I study, the trade-off between rules and false alarms, and pre-control.'],
        ['Grenzen na enkele steekproeven vastzetten of elke week herberekenen.', 'Regelgrenzen uit de tolerantie op de tekening halen.', 'Pre-control gebruiken bij een matige Cpk.'],
        ['Freezing limits after a few subgroups, or recalculating them every week.', 'Taking control limits from the tolerance on the drawing.', 'Using pre-control on a mediocre Cpk.'],
      ),
    },
    risk: {
      1: L(
        ['Afwijkend product beheersen: quarantaine, wie beslist en welke beslissing bij welk deel past.'],
        ['Control nonconforming product: quarantine, who decides and which decision fits which part.'],
        ['Afwijkende delen in de schrootbak of een gewone doos zetten.', 'Eén persoon of de ploegleider laten beslissen en de klant achteraf informeren.', 'Nabewerken en repareren als hetzelfde zien.'],
        ['Putting nonconforming parts in the scrap bin or an ordinary box.', 'Letting one person or the shift leader decide and telling the customer afterwards.', 'Seeing rework and repair as the same.'],
      ),
      2: L(
        ['Een FMEA gebruiken: de hefboom per score, de zwaktes van de RPN en het bijwerken na een klacht.'],
        ['Use an FMEA: the lever per score, the weaknesses of the RPN and updating after a complaint.'],
        ['Een ernstscore verlagen zonder het ontwerp te veranderen.', 'Training of een extra controle als sterke maatregel zien.', 'Een FMEA na de start opbergen als papierwerk.'],
        ['Lowering a severity score without changing the design.', 'Seeing training or an extra check as a strong action.', 'Filing an FMEA after launch as paperwork.'],
      ),
      3: L(
        ['Control plan, meetsysteemanalyse en PPAP in verband brengen: wat een gauge R&R kan tonen en hoe het bewijs opbouwt.'],
        ['Link control plan, measurement system analysis and PPAP: what a gauge R&R can show and how the evidence builds up.'],
        ['Een R&R-studie met één persoon voldoende vinden.', 'Het aantal delen of herhalingen als hoofdprobleem zien.', 'Het PPAP-pakket als papierwerk zonder volgorde zien.'],
        ['Finding an R&R study with one person sufficient.', 'Seeing the number of parts or repeats as the main problem.', 'Seeing the PPAP package as paperwork with no order.'],
      ),
      4: L(
        ['Een 8D beoordelen: een goede probleembeschrijving en de twee oorzaken, ontstaan en weglekken.'],
        ['Judge an 8D: a good problem description and the two causes, occurrence and escape.'],
        ['Een oorzaak in de probleembeschrijving noemen.', 'De 5 keer waarom laten eindigen bij een persoon.', 'Ruimer sorteren zien als antwoord op de vraag waarom de fout wegglipte.'],
        ['Stating a cause in the problem description.', 'Letting the 5 whys end at a person.', 'Seeing wider sorting as the answer to why the fault escaped.'],
      ),
    },
  },
};
