// Blueprint eng.moulding: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// Engineering rule (Merijn, 7 Dec): how it works and how to spar with engineers, not how to calculate; at most 2 basic one-step calculation items.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'eng.moulding',
  topics: {
    machine: {
      1: L(
        ["Zien dat de sluitkracht het geprojecteerde oppervlak volgt (de schaduw), niet diepte of gewicht, en dat het matrijs-persoverzicht bepaalt waar een product kan draaien."],
        ["See that clamp force follows the projected area (the shadow), not depth or weight, and that the mould-press approval list decides where a product can run."],
        ["De diepste of zwaarste matrijs zien als de matrijs met de meeste sluitkracht.", "Stilstaande persen zien als vrije capaciteit voor elke matrijs.", "Een grotere pers zien als de oplossing voor elk capaciteitsprobleem.", "Sluitkracht zien als de kracht waarmee de kunststof wordt ingespoten."],
        ["Seeing the deepest or heaviest part as the one that needs the most clamp force.", "Seeing idle presses as free capacity for any mould.", "Seeing a bigger press as the fix for every capacity problem.", "Seeing clamp force as the force that injects the plastic."],
      ),
      2: L(
        ["Het effect van instellingen op de schroef begrijpen: stuwdruk geeft beter mengen maar langere doseertijd (en een cyclus die door het doseren wordt bepaald zodra dat langer duurt dan de koeling), en verblijftijd volgt uit shots in de cilinder maal de cyclustijd."],
        ["Understand what settings do on the screw: back pressure mixes better but lengthens dosing (and the cycle grows once dosing outlasts cooling), and residence time follows from shots in the barrel times the cycle time."],
        ["Stuwdruk zien als iets wat het doseren versnelt.", "Meer stuwdruk zien als gratis verbetering, ook als doseren de cyclus bepaalt.", "Verblijftijd zien als iets wat alleen van de temperatuurinstelling afhangt.", "Een langere cyclus zien als iets wat de kunststof in de cilinder niet raakt."],
        ["Seeing back pressure as something that speeds up dosing.", "Seeing more back pressure as free, even when dosing sets the cycle.", "Seeing residence time as something that depends on the temperature setting alone.", "Seeing a longer cycle as something that does not touch the plastic in the barrel."],
      ),
      3: L(
        ["Een persbeslissing nemen op meer dan de tonnage: holtedruk hangt af van wanddikte en materiaal, en de openingsslag moet het uitnemen toelaten."],
        ["Decide on a press with more than tonnage: cavity pressure depends on wall thickness and material, and the opening stroke must allow taking the part out."],
        ["Een dunnere wand zien als minder sluitkracht nodig hebben omdat er minder kunststof is.", "De openingsslag zien als alleen van belang voor de cyclussnelheid.", "Een langere robotarm zien als manier om een te korte slag op te vangen.", "De sluitkracht gelijkstellen aan het gewicht van het product."],
        ["Seeing a thinner wall as needing less clamp force because there is less plastic.", "Seeing the opening stroke as relevant to cycle speed alone.", "Seeing a longer robot arm as a way to make up for a short stroke.", "Equating clamp force with the weight of the part."],
      ),
      4: L(
        ["Een investering in persen of 2K beoordelen op meer dan energie: matrijsaandrijving, extra matrijs-, automatiserings- en goedkeuringskosten en de som van besparing tegen kosten; de besparing van een elektrische pers hangt af van het aandeel koeling in de cyclus."],
        ["Judge an investment in presses or 2K on more than energy: mould drives, extra mould, automation and approval costs, and the sum of saving against cost; the saving of an electric press depends on the share of cooling in the cycle."],
        ["Het kWh-cijfer uit de brochure als bewezen besparing zien.", "Aannemen dat elke matrijs zonder aanpassing op een volelektrische pers draait.", "Een handmatige stap weglaten zien als altijd goedkoper.", "Een duurdere matrijs afwijzen zonder de som te maken."],
        ["Taking the brochure kWh figure as a proven saving.", "Assuming every mould runs on an all-electric press without changes.", "Seeing the removal of a manual step as always cheaper.", "Rejecting a dearer mould without doing the sum."],
      ),
    },
    cycle: {
      1: L(
        ["Zien welke fase de cyclus bepaalt (koeling, vaak door één dikke plek) en dat te korte koeling aan het product te zien is bij het uitwerpen; de wanddikte levert de meeste seconden op, kleine winsten bij inspuiten of robot veel minder."],
        ["See which phase sets the cycle (cooling, often through one thick spot) and that too short a cooling time shows in the part at ejection; wall thickness wins the most seconds, small gains in injection or robot far fewer."],
        ["Het inspuiten zien als de fase waar de meeste tijd zit.", "Extra koeltijd zien als manier om de cyclus te verkorten.", "Een hetere smelt zien als manier om een dikke plek sneller te laten vullen en koelen.", "Putjes van de uitwerppennen aan de stand van de pennen toeschrijven."],
        ["Seeing injection as the phase that takes most of the time.", "Seeing extra cooling time as a way to shorten the cycle.", "Seeing a hotter melt as a way to fill and cool a thick spot faster.", "Blaming pin dents on the position of the pins."],
      ),
      2: L(
        ["De koeltijd goed onderzoeken: stapsgewijs verlagen en meten na afkoelen tot kamertemperatuur, en weten dat een hogere uitwerptemperatuur minder koeltijd vraagt."],
        ["Investigate cooling time properly: step it down and measure after cooling to room temperature, and know that a higher ejection temperature needs less cooling."],
        ["Warm meten bij de pers zien als voldoende.", "De eerste stap buiten specificatie zien als de instelling zonder marge.", "Grote stappen zien als snellere en even goede methode.", "Een hogere uitwerptemperatuur zien als meer koeltijd."],
        ["Seeing a warm measurement at the press as enough.", "Seeing the first step out of spec as the setting without a margin.", "Seeing big steps as a quicker and equally good method.", "Seeing a higher ejection temperature as needing more cooling."],
      ),
      3: L(
        ["Holtes en cyclus afwegen op kosten per stuk en vulbalans: een rechte aanspuiting vult ongelijk, een familiematrijs deelt koeling en nadruktijd en geeft overschot aan de snelste kant, en de matrijskeuze volgt volume en stabiliteit."],
        ["Weigh cavities against cycle on cost per part and fill balance: a straight runner fills unevenly, a family mould shares cooling and holding time and gives a surplus on the faster part, and the mould choice follows volume and stability."],
        ["Gelijke holtes zien als gelijk vullend.", "Een heetkanaal zien als noodzaak voor meer dan twee holtes.", "De holte het dichtst bij de aanspuitkegel als de kortste zien.", "Meer holtes zien als altijd goedkoper per stuk."],
        ["Seeing equal cavities as filling equally.", "Seeing a hot runner as a must for more than two cavities.", "Seeing the cavity nearest the sprue as the one that comes up short.", "Seeing more cavities as always cheaper per part."],
      ),
      4: L(
        ["De kostprijs van een product lezen en weten welke post bij een klein of groot product de hefboom is, en wie bij afnemend volume de matrijskosten draagt (een minimumvolume in het contract, de klant betaalt de rest)."],
        ["Read the cost of a part and know which line is the lever for a small or a large part, and who carries the mould cost when volume falls (a minimum volume in the contract, the customer pays the rest)."],
        ["Materiaal zien als de grootste post bij een klein product.", "Afschrijving zien als echte besparing in plaats van verschuiving.", "Aannemen dat de klant de matrijskosten draagt zonder contract.", "Aannemen dat de matrijzenmaker restkosten draagt."],
        ["Seeing material as the biggest line for a small part.", "Seeing amortisation as a real saving instead of a shift.", "Assuming the customer carries the mould cost without a contract.", "Assuming the toolmaker carries the unrecovered cost."],
      ),
    },
    materials: {
      1: L(
        ["De families amorf en semi-kristallijn kennen en zien wat een andere kunststof (zoals PA6) in een bestaande matrijs voor PP of ABS doet aan krimp, plus de regels voor maalgoed."],
        ["Know the amorphous and semi-crystalline families and see what another plastic (such as PA6) does to shrinkage in an existing mould cut for PP or ABS, plus the rules for regrind."],
        ["PP in een ABS-matrijs zien als een kleine wijziging van maat.", "Alle kunststoffen met dezelfde krimp zien als uitwisselbaar.", "Een leverancierswissel van hetzelfde type zien als geen wijziging.", "Een klein percentage maalgoed zien als toegestaan als het onder de gebruikelijke grens blijft."],
        ["Seeing PP in an ABS mould as a small change of size.", "Seeing all plastics as interchangeable on shrinkage.", "Seeing a supplier swap of the same grade as no change.", "Seeing a small share of regrind as allowed when under the usual limit."],
      ),
      2: L(
        ["Het gedrag van een familie toepassen op een keuze of een schade: spanningsscheuren bij amorf (bijvoorbeeld na reinigingsspray, verhelp met een warmere matrijs), krimp en maatvastheid bij amorf tegenover semi-kristallijn."],
        ["Apply the behaviour of a family to a choice or a failure: stress cracking in amorphous plastics (for example after cleaning spray, cured with a warmer mould), shrinkage and dimensional stability of amorphous against semi-crystalline."],
        ["Een scheur na maanden aan vocht in het granulaat toeschrijven.", "Nakrimp zien als iets van amorfe kunststoffen.", "Sterkte zien als maatvastheid.", "Een warme matrijs zien als het stoppen van alle krimp bij semi-kristallijn."],
        ["Blaming a crack after months on moisture in the granules.", "Seeing post-shrinkage as something of amorphous plastics.", "Seeing strength as dimensional stability.", "Seeing a warm mould as stopping all shrinkage in semi-crystalline plastics."],
      ),
      3: L(
        ["Droogfouten beoordelen: verborgen schade (hydrolyse) tegenover zichtbare, en weten welke meting bij welke grens past."],
        ["Judge drying faults: hidden damage (hydrolysis) against visible damage, and know which measurement fits which limit."],
        ["Een vochtmeter zien als geschikt voor elke grens.", "Een aflezing van nul zien als bewijs van droog.", "Zichtbare strepen zien als het grootste risico.", "De droogtemperatuur zien als genoeg bewijs dat het materiaal droog is."],
        ["Seeing a moisture analyser as suitable for every limit.", "Seeing a reading of zero as proof of dry.", "Seeing visible streaks as the biggest risk.", "Seeing the dryer temperature as enough proof that the material is dry."],
      ),
      4: L(
        ["Een materiaalkeuze met vulstoffen beoordelen: gate en vezeloriëntatie via simulatie voor het snijden, en de gevolgen voor slijtage en onderhoud."],
        ["Judge a material choice with fillers: gate and fibre orientation by simulation before the cut, and the consequences for wear and maintenance."],
        ["Staal corrigeren na de eerste proef zien als gelijkwaardig aan simuleren.", "Een ongevulde kwaliteit zien als vrij van kromtrekken.", "Slijtage zien als alleen afhankelijk van het aantal shots.", "Een geharde cilinder zien als bescherming van de matrijs."],
        ["Seeing steel correction after the first trial as equal to simulating.", "Seeing an unfilled grade as free of warpage.", "Seeing wear as dependent on the number of shots alone.", "Seeing a hardened barrel as protection for the mould."],
      ),
    },
    defects: {
      1: L(
        ["Een fout herkennen aan zijn beeld en zijn oorzaak: bindnaad, short shot, braam, inzakplek, vacuümbel, brandplek en kromtrekken."],
        ["Recognise a defect from its picture and its cause: weld line, short shot, flash, sink mark, void, burn mark and warpage."],
        ["Een vacuümbel zien als gevolg van vocht of lucht.", "Een bindnaad zien als ontluchtingsprobleem.", "Braam zien als een gevolg van te weinig nadruk.", "Een inzakplek en braam zien als dezelfde oorzaak."],
        ["Seeing a void as a result of moisture or air.", "Seeing a weld line as a venting problem.", "Seeing flash as a result of too little holding pressure.", "Seeing a sink mark and flash as the same cause."],
      ),
      2: L(
        ["Een oorzaak onderzoeken zoals een engineer: één ding tegelijk, wachten tot het proces stabiel is, en een gevolg lezen als teken van de echte oorzaak."],
        ["Investigate a cause like an engineer: one thing at a time, wait until the process is stable, and read a side effect as a sign of the real cause."],
        ["Na drie shots oordelen over een drukwijziging.", "Twee instellingen tegelijk wijzigen zien als sneller en veilig.", "Altijd 20 tot 30 minuten wachten, ook na een drukwijziging.", "Een snelheidsverhoging zien als oplossing voor een short shot zonder bijwerkingen."],
        ["Judging a pressure change after three shots.", "Seeing two changes at once as quicker and safe.", "Always waiting 20 to 30 minutes, even after a pressure change.", "Seeing a speed increase as a fix for a short shot with no side effects."],
      ),
      3: L(
        ["Kromtrekken en maatafwijking beoordelen: proces tegenover staal afwegen op kosten, en nakrimp als reden om niet te vroeg te oordelen."],
        ["Judge warpage and dimensional drift: weigh process against steel on cost, and see post-shrinkage as a reason not to judge too early."],
        ["Een procesoplossing zien als altijd goedkoper dan een staalwijziging.", "De meting na 24 uur zien als definitieve maat.", "Kromtrekken zien als pure ontwerpkwestie.", "Beide oplossingen tegelijk doen zien als de veilige weg."],
        ["Seeing a process fix as always cheaper than a steel change.", "Seeing the 24-hour measurement as the final size.", "Seeing warpage as a pure design matter.", "Seeing doing both fixes at once as the safe way."],
      ),
      4: L(
        ["Een fout blijvend oplossen met data: hoofdeffecten en interacties lezen (ook uit een DOE-tabel met braam), en bewaking inzetten waar een slecht product duur is."],
        ["Solve a defect for good with data: read main effects and interactions (also from a DOE table with flash), and put monitoring where a bad part is expensive."],
        ["Bewaking inzetten op de matrijs met het hoogste volume.", "Een gemiddeld effect zien als het effect bij elke instelling.", "Een interactie zien als een hoofdeffect.", "Goedkoop te zien fouten zien als reden voor sensoren."],
        ["Putting monitoring on the mould with the highest volume.", "Seeing an average effect as the effect at every setting.", "Seeing an interaction as a main effect.", "Seeing easy-to-spot faults as a reason for sensors."],
      ),
    },
    setting: {
      1: L(
        ["De vijf groepen instellingen koppelen aan wat ze doen: snelheid en brandplekken, smelttemperatuur en koeling en braam, en brandplekken oplossen met lagere snelheid, schone ontluchting en een controle van de sluitkracht."],
        ["Link the five groups of settings to what they do: speed and burn marks, melt temperature, cooling and flash, and cure burn marks with lower speed, clean vents and a check of the clamp force."],
        ["Brandplekken met meer nadruk willen verhelpen.", "Een hetere smelt zien als kortere koeltijd.", "Een hogere smelttemperatuur zien als zonder bijeffect.", "De koeltijd zien als remedie voor een verschroeiing."],
        ["Trying to cure burn marks with more holding pressure.", "Seeing a hotter melt as a shorter cooling time.", "Seeing a higher melt temperature as free of side effects.", "Seeing cooling time as a remedy for a scorch."],
      ),
      2: L(
        ["Een instelpunt kiezen in het midden van het procesvenster en weten dat een venster een combinatie van instellingen is; een smal venster vraagt om zoeken naar wat het proces kwetsbaar maakt."],
        ["Choose a set point in the middle of the process window and know that a window is a combination of settings; a narrow window calls for finding what makes the process fragile."],
        ["De laagste goede waarde zien als beste instelling.", "Het uiteinde van het bereik zien als goed omdat het het best vloeit.", "Seizoenscorrecties op de instelkaart zien als oplossing.", "Twee bereiken die apart zijn gevonden zien als geldig in combinatie."],
        ["Seeing the lowest good value as the best setting.", "Seeing the top of the range as good because it flows best.", "Seeing seasonal corrections on the sheet as the fix.", "Seeing two ranges found separately as valid in combination."],
      ),
      3: L(
        ["De uitkomst van een studie lezen: drukverhouding bij het vergelijken van persen, en de nadruktijd volgens de langzaamste holte."],
        ["Read the outcome of a study: the intensification ratio when comparing presses, and the holding time set by the slowest cavity."],
        ["Twee persen vergelijken zonder omrekening van de druk.", "Het gemiddelde van de plateaus als nadruktijd nemen.", "De eerste holte als maat nemen.", "Een zeer lange nadruktijd zien als de veilige keuze."],
        ["Comparing two presses without converting the pressure.", "Taking the average of the plateaus as holding time.", "Taking the first cavity as the measure.", "Seeing a very long holding time as the safe choice."],
      ),
      4: L(
        ["Bepalen wanneer hervalidatie nodig is en hoe een proces na validatie wordt bewaakt, inclusief het lezen van drift in een regelkaart."],
        ["Decide when revalidation is needed and how a process is watched after validation, including reading drift on a control chart."],
        ["Elke nieuwe dienst zien als aanleiding voor een volledige IQ, OQ en PQ.", "Punten binnen de grenzen zien als bewijs van geen verandering.", "Bewaking laten vallen na validatie.", "De grenzen verruimen om een trend te laten verdwijnen."],
        ["Seeing every new shift as a reason for a full IQ, OQ and PQ.", "Seeing points inside the limits as proof of no change.", "Dropping the monitoring after validation.", "Widening the limits to make a trend disappear."],
      ),
    },
    moulds: {
      1: L(
        ["Matrijskeuzes en onderhoud afwegen: koudkanaal tegenover heetkanaal op volume en kosten, en onderhoud op de shotteller, die op de matrijs hoort en niet op de pers."],
        ["Weigh mould choices and maintenance: cold against hot runner on volume and cost, and maintenance by the shot counter, which belongs on the mould and not on the press."],
        ["De goedkoopste matrijs zien als de veiligste.", "Maalgoed zien als gratis materiaal.", "Braam met meer sluitkracht willen verhelpen.", "Onderhoud koppelen aan de geplande levensduur in plaats van aan het interval."],
        ["Seeing the cheapest mould as the safest.", "Seeing regrind as free material.", "Trying to cure flash with more clamp force.", "Tying maintenance to the planned mould life instead of the interval."],
      ),
      2: L(
        ["De onderdelen van een matrijs gebruiken in een ontwerpvraag: lossingshoek bij structuur, en welke vormen een schuif vragen."],
        ["Use the parts of a mould in a design question: draft with texture, and which shapes need a slide."],
        ["Dikkere uitwerppennen zien als oplossing voor een product dat blijft hangen.", "Een structuur zien als ondersnijding.", "Een rib in de openingsrichting zien als vorm die een schuif vraagt.", "Een gat in de openingsrichting zien als ondersnijding."],
        ["Seeing thicker ejector pins as the fix for a part that sticks.", "Seeing a texture as an undercut.", "Seeing a rib in the opening direction as needing a slide.", "Seeing a hole in the opening direction as an undercut."],
      ),
      3: L(
        ["Onderhoud en wissels plannen: de shotteller omzetten naar een kalender en weten welk werk extern kan."],
        ["Plan maintenance and changes: turn the shot counter into a calendar and know which work can be external."],
        ["Een kortere cyclus zien als een langer interval in dagen.", "Het ophangen en aansluiten van de matrijs als extern zien.", "De matrijs controleren in de toolroom als intern zien.", "Het meten van de eerste producten als voorbereiding zien."],
        ["Seeing a shorter cycle as a longer interval in days.", "Seeing hanging and connecting the mould as external.", "Seeing the check of the mould in the toolroom as internal.", "Seeing measuring the first parts as preparation."],
      ),
      4: L(
        ["De kosten van een wijziging in de tijd en het nut van DFM beoordelen (zoals een ribdikte van ongeveer 40 tot 60 procent van de wand), ook onder tijdsdruk."],
        ["Judge the cost of a change over time and the value of DFM (such as a rib about 40 to 60 percent of the wall), also under time pressure."],
        ["Een wijziging na PPAP zien als even goedkoop als bij DFM.", "DFM overslaan met een extra proefronde als goedkoper zien.", "Aannemen dat de matrijzenmaker ontwerpproblemen gratis corrigeert.", "Een review na de staalbestelling zien als gelijkwaardig."],
        ["Seeing a change after PPAP as as cheap as at DFM.", "Seeing skipping DFM with an extra trial round as cheaper.", "Assuming the toolmaker corrects design problems for free.", "Seeing a review after the steel order as equivalent."],
      ),
    },
  },
};
