// Blueprint eng.machining: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// Engineering rule (Merijn, 7 Dec): how it works and how to spar with engineers, not how to calculate; at most 2 basic one-step calculation items.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'eng.machining',
  topics: {
    turning: {
      1: L(
        ["Zien waarom verspanen duur is per gram weggesneden materiaal, en wanneer een draaibank iets wel of niet kan maken."],
        ["See why machining costs machine time for every gram cut away, and what a plain lathe can and cannot make."],
        ["Denken dat spanen geld opbrengen dat de machinetijd goedmaakt.","Denken dat een gewone draaibank elk detail aan een as kan maken.","Verspanen zien als de zuinigste route bij veel afval."],
        ["Thinking chips earn back the machine time.","Thinking a plain lathe can make any detail on a shaft.","Seeing machining as the thrifty route when most of the blank is cut away."],
      ),
      2: L(
        ["Snijparameters en snijkantgeometrie koppelen aan spaanvorm en oppervlak."],
        ["Link cutting parameters and edge geometry to chip shape and surface."],
        ["Denken dat een grotere voeding altijd een mooier oppervlak geeft.","De hoekradius van de wisselplaat zien als iets zonder effect op de ruwheid.","Spaanbreking als bijzaak zien."],
        ["Thinking more feed gives a better surface.","Seeing the insert corner radius as something with no effect on roughness.","Treating chip breaking as a side issue."],
      ),
      3: L(
        ["Een afwerkprobleem aan de draaibank herleiden tot gereedschap, instelling of opspanning."],
        ["Trace a finish problem on the lathe back to the tool, the setting or the clamping."],
        ["Elk trillingsprobleem met meer snelheid willen oplossen.","De oorzaak altijd in het gereedschap zoeken.","Een slechte maat zien als meetfout zonder te kijken naar het proces."],
        ["Wanting to solve every vibration problem with more speed.","Always looking for the cause in the tool.","Calling a bad size a measuring error without looking at the process."],
      ),
      4: L(
        ["De volgorde en de voordelen van een draaicel met tegenspil beredeneren, en zien welke onderdelen er winst mee halen."],
        ["Reason about the sequence and the benefits of a turning cell with a sub-spindle, and see which parts gain from it."],
        ["Denken dat het deel eerst wordt afgestoken en daarna vastgepakt.","Een draaifreescentrum als beter zien voor elk onderdeel, ook voor een onderdeel dat alleen gedraaid wordt.","Handmatig omspannen als even snel zien."],
        ["Thinking the part is parted off before it is gripped.","Seeing a turn-mill centre as better for every part, even one that is only turned.","Seeing manual re-clamping as just as fast."],
      ),
    },
    milling: {
      1: L(
        ["Het aantal tanden en de ronde vorm van een frees koppelen aan spaanruimte en aan wat een frees wel of niet kan maken."],
        ["Link the number of teeth and the round shape of a cutter to chip room and to what a cutter can and cannot make."],
        ["Meer tanden als altijd beter zien.","Denken dat een grotere of kleinere frees een scherpe binnenhoek kan maken.","Denken dat een grotere frees altijd sneller is."],
        ["Seeing more teeth as always better.","Thinking a bigger or smaller cutter can make a sharp inside corner.","Thinking a bigger cutter is always faster."],
      ),
      2: L(
        ["Voeding per tand, voeding en toerental uit elkaar houden en hun gevolg zien."],
        ["Keep feed per tooth, feed rate and spindle speed apart and see their effect."],
        ["Voeding per tand en voedingssnelheid door elkaar halen.","Denken dat een lagere voeding het gereedschap spaart.","Het aantal tanden buiten beschouwing laten."],
        ["Mixing up feed per tooth and feed rate.","Thinking a lower feed spares the tool.","Leaving the number of teeth out of the picture."],
      ),
      3: L(
        ["Een freesstrategie kiezen die de belasting van het gereedschap gelijk houdt, en zien bij welke klus ze loont."],
        ["Choose a milling strategy that keeps the tool load even, and see on which job it pays."],
        ["Denken dat een volle sleuf de snelste manier van ruimen is.","Hoeken in het baanverloop als onschuldig zien.","Trochoïdaal frezen zien als winst bij elke kamer, ook een ondiepe."],
        ["Thinking a full slot is the fastest way to clear material.","Seeing corners in the toolpath as harmless.","Seeing trochoidal milling as a gain on every pocket, even a shallow one."],
      ),
      4: L(
        ["Weten wanneer vijfassig frezen echt iets oplost en wat het kost."],
        ["Know when five-axis milling really solves something and what it costs."],
        ["Vijfassig zien als altijd beter dan drieassig.","Denken dat vijfassig geen extra programmeer- of simulatiewerk geeft.","Aannemen dat een kantelbare tafel zelf nauwkeurig is."],
        ["Seeing five-axis as always better than three-axis.","Thinking five-axis adds no programming or simulation work.","Assuming a tilting table is accurate by itself."],
      ),
    },
    drilling: {
      1: L(
        ["Zien voor welke gaten een boor genoeg is, en wat de kegelvormige punt van een boor met de diepte doet."],
        ["See for which holes a drill alone is enough, and what the cone-shaped tip of a drill does to the depth."],
        ["Denken dat een geboord gat elke passing haalt.","Denken dat een blind gat over de hele geprogrammeerde diepte volle diameter heeft.","Een stompe boor met meer druk willen redden."],
        ["Thinking a drilled hole reaches any fit.","Thinking a blind hole has full diameter all the way to the programmed depth.","Trying to rescue a dull drill with more force."],
      ),
      2: L(
        ["Een toleranties-eis voor een gat koppelen aan het juiste proces en de juiste controle."],
        ["Link a hole tolerance to the right process and the right check."],
        ["Denken dat een geboord gat een H7-maat haalt.","Een gaat/gaat-niet-kaliber zien als maat voor verloop.","Ruimen zien als een tweede keer boren."],
        ["Thinking a drilled hole reaches an H7 size.","Seeing a go/no-go gauge as a measure of drift.","Seeing reaming as drilling a second time."],
      ),
      3: L(
        ["Diep boren herleiden tot spaanafvoer en koeling, niet tot snijkracht."],
        ["Reduce deep drilling to chip removal and coolant, not to cutting force."],
        ["Denken dat de snijkracht groeit met de diepte.","Denken dat een zacht materiaal een diep gat makkelijk maakt.","Een voorboor bij een lange boor zien als een stap die je kunt besparen."],
        ["Thinking the cutting force grows with depth.","Thinking a soft material makes a deep hole easy.","Seeing the pilot drill before a long drill as a step you can save."],
      ),
      4: L(
        ["Oorzaken van maat-, vorm- en positiefouten in gaten uit elkaar houden."],
        ["Keep the causes of size, form and position errors in holes apart."],
        ["Elke afwijking op de boor schuiven.","Denken dat een gat altijd recht is als het op maat is.","De opspanning buiten beschouwing laten."],
        ["Blaming every deviation on the drill.","Thinking a hole is straight whenever it is on size.","Leaving the clamping out of the picture."],
      ),
    },
    cnc: {
      1: L(
        ["Uitleggen wat nulpunten en correcties doen, en waarom naast een eerste-stukcontrole ook controles tijdens de serie nodig zijn."],
        ["Explain what work and tool offsets do, and why checks during the batch are needed besides a first-off check."],
        ["Denken dat een goed eerste stuk de hele serie bewijst.","Het werkstuknulpunt en de gereedschapscorrectie als hetzelfde zien.","Denken dat correcties in de besturing altijd blijven kloppen."],
        ["Thinking a good first part proves the whole batch.","Seeing work offset and tool offset as the same thing.","Thinking offsets in the control stay right by themselves."],
      ),
      2: L(
        ["Modale G-codes volgen en voorspellen waar het gereedschap eindigt."],
        ["Follow modal G-codes and predict where the tool ends up."],
        ["Denken dat elke regel alles opnieuw instelt.","G90 en G91 door elkaar halen.","Midden in een programma herstarten als veilig zien."],
        ["Thinking every line sets everything again.","Mixing up G90 and G91.","Seeing a restart in the middle of a program as safe."],
      ),
      3: L(
        ["Een fout in correctietabellen herkennen aan het patroon op de werkstukken."],
        ["Recognise a table error from the pattern on the parts."],
        ["Alle maatfouten aan het gereedschap wijten.","Een diameter en een radius als gelijk zien.","G41 en G42 als alleen de snijrichting zien."],
        ["Blaming every size error on the tool.","Treating a diameter and a radius as equal.","Seeing G41 and G42 as only the cutting direction."],
      ),
      4: L(
        ["De rol van CAM, postprocessor en simulatie beoordelen, met hun grenzen."],
        ["Judge the role of CAM, post-processor and simulation, with their limits."],
        ["Een post die de leverancier testte als bewezen op je eigen machine zien.","Een schone simulatie als bewijs dat er geen botsing komt.","Het aangepaste bestand aan de machine als master bewaren."],
        ["Seeing a post that the supplier tested as proven on your own machine.","Taking a clean simulation as proof of no collision.","Keeping the file edited at the machine as the master."],
      ),
    },
    tooling: {
      1: L(
        ["Gereedschapsmateriaal en coating kiezen bij de snede en de machine."],
        ["Pick tool material and coating to suit the cut and the machine."],
        ["Denken dat hardmetaal altijd meer output geeft.","Een dikkere coating als beter zien voor elke klus.","HSS als altijd taaier en dus beter zien."],
        ["Thinking carbide always gives more output.","Seeing a thicker coating as better for every job.","Seeing HSS as always tougher and so better."],
      ),
      2: L(
        ["Slijtagevormen herkennen en de juiste ingreep kiezen."],
        ["Recognise wear forms and choose the right action."],
        ["Opbouwsnede met lagere snelheid willen oplossen.","Een stijgende spilbelasting als onschuldig zien.","Wachten tot een stuk buiten tolerantie ligt."],
        ["Trying to cure built-up edge with a lower speed.","Seeing a rising spindle load as harmless.","Waiting until a part is out of tolerance."],
      ),
      3: L(
        ["Standtijd en snelheid koppelen via Taylor en gereedschapsbeheer inrichten."],
        ["Link tool life and speed through Taylor and set up tool management."],
        ["De standtijdlimiet boven het punt zetten waar gereedschap begint te falen.","Een standtijdteller als bewaking van breuk zien.","Denken dat de exponent n voor elke soort gelijk is."],
        ["Setting the tool-life limit above the point where tools start to fail.","Seeing a tool-life counter as break monitoring.","Thinking the exponent n is equal for every grade."],
      ),
      4: L(
        ["De economische standtijd beredeneren uit wisseltijd en gereedschapsprijs."],
        ["Reason about the economic tool life from change time and tool price."],
        ["Alle programma’s willen herschrijven voor een klein verschil met het optimum.","De wisseltijd als niet van invloed zien.","De machineuurprijs buiten de afweging laten."],
        ["Wanting to rewrite all programs for a small gap to the optimum.","Seeing change time as having no effect.","Leaving the machine hour rate out of the trade-off."],
      ),
    },
    workholding: {
      1: L(
        ["Een opspanning ontwerpen met het 3-2-1-principe en omstelwerk naar buiten de machine verplaatsen."],
        ["Design a fixture with the 3-2-1 principle and move set-up work outside the machine."],
        ["Vier vaste steunpunten als stabieler zien dan drie.","Meer klemkracht als oplossing voor elk wippend werkstuk zien.","Het voorinstellen als iets in de machine zien."],
        ["Seeing four fixed supports as more stable than three.","Seeing more clamping force as the cure for a rocking part.","Seeing presetting as something done in the machine."],
      ),
      2: L(
        ["Kwaliteitsproblemen als bramen en meetmiddelen met kalibratie op de juiste plek aanpakken."],
        ["Deal with quality problems such as burrs and with calibrated measuring tools in the right place."],
        ["Een uitgangsbraam met een duurdere boor willen oplossen.","Een nulstand als bewijs van een goed meetmiddel zien.","De kalibratiedatum als garantie na een val zien."],
        ["Trying to cure an exit burr with a dearer drill.","Seeing a zero reading as proof of a good gauge.","Seeing the calibration date as a guarantee after a drop."],
      ),
      3: L(
        ["Resolutie, herhaalbaarheid en gauge R&R uit elkaar houden en een studie beoordelen."],
        ["Keep resolution, repeatability and gauge R&R apart and judge a study."],
        ["Een studie waarin operators een stuk achter elkaar herhalen met zicht op de vorige meting als eerlijk zien.","Een percentage onder 10 als voldoende zien zonder de categorieen.","Een afgekeurde studie meteen als een afgekeurd instrument zien."],
        ["Seeing a study where operators repeat a part in a row with the last reading in view as a fair one.","Seeing a percentage under 10 as enough without the categories.","Seeing a failed study at once as a failed instrument."],
      ),
      4: L(
        ["Cpk lezen en bepalen of centreren of spreiding het probleem is, en meten in de machine beoordelen."],
        ["Read Cpk and decide whether centring or spread is the problem, and judge in-machine probing."],
        ["Meer meten als remedie voor spreiding zien.","Een volledige correctie na een meting als goed zien.","De taster als altijd juist zien."],
        ["Seeing more probing as the cure for spread.","Seeing a full correction after one reading as good.","Seeing the probe as always right."],
      ),
    },
  },
};
