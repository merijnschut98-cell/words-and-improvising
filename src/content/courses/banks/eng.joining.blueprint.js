// Blueprint eng.joining: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// Engineering rule (Merijn, 7 Dec): how it works and how to spar with engineers, not how to calculate; at most 2 basic one-step calculation items.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'eng.joining',
  topics: {
    arc: {
      1: L(
        ["Een proces kiezen bij een opdracht (snelheid, netheid, materiaal) en zien dat snelheid, stroom en spanning de warmte per millimeter sturen."],
        ["Choose a process for a job (speed, cleanliness, material) and see that speed, current and voltage drive the heat per millimetre."],
        ["TIG kiezen omdat het de schoonste las geeft, ook waar snelheid telt.","Een inert gas als beste keuze voor staal zien.","Sneller lassen zien als meer warmte per millimeter.","Beschermgas zien als een bron van warmte."],
        ["Choosing TIG for the cleanest weld where speed counts.","Seeing an inert gas as the best choice for steel.","Seeing faster travel as more heat per millimetre.","Seeing shielding gas as a source of heat."],
      ),
      2: L(
        ["Zien wat elke knop van de lasmachine doet, waar je de spanning meet en welke metaaloverdracht bij welke positie past."],
        ["See what each knob of the welding machine does, where to measure the voltage and which metal transfer suits which position."],
        ["De draadsnelheid als de knop voor de spanning zien.","Gasverlies als oorzaak van koude lassen met bindingsfouten zien.","Een sproeiboog ook in verticale posities gebruiken.","De spanning aan de stroombron gelijkstellen aan de spanning aan de boog."],
        ["Seeing wire feed speed as the knob for the voltage.","Taking gas loss for the cause of cold welds with lack of fusion.","Using a spray arc in vertical positions as well.","Equating the voltage at the power source with the voltage at the arc."],
      ),
      3: L(
        ["Zien wat een lasmethodekwalificatie en een lasserscertificaat wel en niet dekken, en wat een audit daarvan vraagt."],
        ["See what a procedure qualification and a welder certificate do and do not cover, and what an audit asks of them."],
        ["Een gezonde las met goede testresultaten als gedekt zien.","Een nieuwe procedure laten dekken door een certificaat van de lasser.","Alleen het lasserscertificaat laten tellen.","Een verklaring van de lasser zien als vervanging van een kwalificatie."],
        ["Seeing a sound weld with good test results as covered.","Letting a welder certificate cover a new procedure.","Letting only the welder certificate count.","Seeing a statement by the welder as a replacement for a qualification."],
      ),
      4: L(
        ["Voorspellen wat warmte met een metaal doet: afkoeltijd en voorwarmen bij staal, tussenlaagtemperatuur en aanloopkleuren bij rvs."],
        ["Predict what heat does to a metal: cooling time and preheating for steel, interpass temperature and heat tint for stainless."],
        ["Minder warmte-inbreng zien als zachter staal.","Afschrikken met water zien als een middel tegen hardheid.","Rvs voorwarmen tegen waterstofscheuren.","Meer warmte-inbreng zien als middel tegen vervorming van rvs."],
        ["Seeing less heat input as softer steel.","Seeing water quenching as a cure for hardness.","Preheating stainless steel against hydrogen cracks.","Seeing more heat input as a cure for distortion of stainless steel."],
      ),
    },
    spot: {
      1: L(
        ["Een laspunt dat er goed uitziet maar niets houdt herkennen, en zien welke verbindingen met puntlassen te maken zijn."],
        ["Recognise a spot weld that looks fine but holds nothing, and see which joints spot welding can make."],
        ["Een net punt zonder vonken als een goed punt zien.","Te weinig warmte verwarren met te veel warmte.","Puntlassen zien als een manier om dikke plaat rand aan rand te verbinden.","De plaat de schuld geven in plaats van de instellingen."],
        ["Seeing a neat spot without sparks as a good spot.","Mixing up too little heat with too much heat.","Seeing spot welding as a way to join thick plate edge to edge.","Blaming the sheet instead of the settings."],
      ),
      2: L(
        ["Symptomen bij kappenslijtage herleiden tot uitlijning en stepper, en zien wat een vaste stroom doet."],
        ["Trace tip-wear symptoms back to alignment and stepper, and see what a fixed current does."],
        ["Een te hoge stroom als oorzaak van ovale lenzen zien.","Denken dat een hogere basisstroom de stepper overbodig maakt.","Een hogere stroom zien als dubbele slijtage.","De stepper zien als een teller voor het kappenfrezen."],
        ["Seeing too high a current as the cause of oval nuggets.","Thinking a higher base current makes the stepper redundant.","Seeing a higher current as double the wear.","Seeing the stepper as a counter for tip dressing."],
      ),
      3: L(
        ["Zien hoe je een ultrasone controle betrouwbaar houdt en hoe een controleplan de frequentie volgt uit wat kritiek is."],
        ["See how to keep an ultrasonic check reliable and how a control plan sets the frequency by what is critical."],
        ["Een operator vertrouwen omdat de metingen goedkoop zijn.","Zeven op de tien goede metingen als normale spreiding zien.","Alle punten even vaak controleren.","Een controle stoppen voor een las die niet kritiek lijkt."],
        ["Trusting an operator because the readings are cheap.","Seeing seven in ten correct readings as normal scatter.","Checking every spot equally often.","Stopping the check on a weld that does not look critical."],
      ),
      4: L(
        ["Het lasvenster lezen als een reeks bij stijgende stroom en weten wat aluminium vraagt voordat je staalinstellingen hergebruikt."],
        ["Read the weld lobe as a series along rising current and know what aluminium asks before reusing steel settings."],
        ["De volgorde van plakpunt, kleine lens, goede lens en uitspatten verwisselen.","De programma’s en het lasvenster van staal voor aluminium hergebruiken.","Denken dat aluminium dezelfde stroom nodig heeft als staal.","Aluminium zien als een materiaal zonder koperslijtage."],
        ["Mixing up the order of stick weld, small nugget, good nugget and expulsion.","Reusing the steel schedules and lobe for aluminium.","Thinking aluminium needs the same current as steel.","Seeing aluminium as a material without copper wear."],
      ),
    },
    defects: {
      1: L(
        ["Lasfouten koppelen aan hun oorzaak (zink, gas, warmte) en het kwaliteitsniveau kiezen dat bij het product past."],
        ["Link weld defects to their cause (zinc, gas, heat) and choose the quality level that fits the product."],
        ["Zink zien als oorzaak van waterstofscheuren.","Meer warmte-inbreng zien als middel tegen poriën.","Overal niveau B eisen.","Een tuinhek en een hijsframe op hetzelfde niveau zetten."],
        ["Seeing zinc as the cause of hydrogen cracks.","Seeing more heat input as a cure for pores.","Demanding level B everywhere.","Putting a garden gate and a hoisting frame on the same level."],
      ),
      2: L(
        ["De methode kiezen bij de vraag: smeltdiepte, goedkeuring van een methode en wat NDO wel en niet meet."],
        ["Choose the method for the question: depth of fusion, approving a procedure and what NDT does and does not measure."],
        ["Penetrantonderzoek voor smeltdiepte gebruiken.","Een lasmaat zien als meting van de inbranding.","Een methode goedkeuren met alleen NDO.","Denken dat NDO niet op proefplaten mag."],
        ["Using dye penetrant testing for depth of fusion.","Seeing a weld gauge as a measure of penetration.","Approving a procedure with NDT alone.","Thinking NDT is not allowed on test plates."],
      ),
      3: L(
        ["De NDO-methode kiezen bij de gevreesde fout en de wachttijd bij hogesterktestaal meenemen in de planning."],
        ["Choose the NDT method for the flaw you fear and take the hold time for high-strength steel into the plan."],
        ["Ultrasoon zien als beste methode voor ronde poriën.","Magnetisch onderzoek poriën diep in de las laten vinden.","Een vroege test laten meetellen.","Een proefstuk laten gelden voor de lassen aan de delen."],
        ["Seeing ultrasound as the best method for round pores.","Letting magnetic particle testing find pores deep in the weld.","Letting an early test count.","Letting a coupon stand in for the welds on the sections."],
      ),
      4: L(
        ["Een foutpatroon in de data lezen (tijdstip, positie, lasser) en de kosten van overlassen verdedigen met het kwadraat van de keel."],
        ["Read a defect pattern in the data (time of day, position, welder) and defend the cost of overwelding with the square of the throat."],
        ["Een cursus voor alle lassers inzetten bij een patroon dat een tijdstip volgt.","Naar de WPS kijken terwijl het patroon bij een tijdstip hoort.","Een grotere las als gratis extra veiligheid zien.","De kosten van een las lineair met de maat laten stijgen."],
        ["Sending all welders on a course for a pattern that follows a time of day.","Looking at the WPS when the pattern belongs to a time slot.","Seeing a bigger weld as free extra safety.","Letting the cost of a weld rise linearly with its size."],
      ),
    },
    bolting: {
      1: L(
        ["Moer en bout als paar zien (klasse) en een andere boutsoort niet zomaar op dezelfde manier aandraaien."],
        ["See nut and bolt as a pair (class) and not tighten another bolt type in the same way."],
        ["Denken dat de bout alleen de sterkte van de verbinding bepaalt.","Rvs sterker vinden dan verzinkt staal.","Rvs-bouten weigeren in stalen delen.","Een ongemerkte moer als gelijkwaardig zien."],
        ["Thinking the bolt alone sets the strength of the joint.","Finding stainless stronger than zinc-plated steel.","Refusing stainless bolts in steel parts.","Seeing an unmarked nut as equivalent."],
      ),
      2: L(
        ["Zien dat wrijving bepaalt hoeveel van het moment voorspanning wordt, en zetting en terugdraaien uit elkaar houden."],
        ["See that friction decides how much of the torque becomes preload, and keep settling and turning back apart."],
        ["Denken dat een klikmomentsleutel een vaste voorspanning geeft.","Roest zien als iets dat de voorspanning verhoogt.","Schroefdraadborging inzetten tegen zetting.","Een hogere klasse inzetten tegen verlies van voorspanning."],
        ["Thinking a click wrench gives a fixed preload.","Seeing rust as something that raises the preload.","Using thread locking against settling.","Using a higher class against loss of preload."],
      ),
      3: L(
        ["Zien hoe je een momentspecificatie valideert en wat een eenvoudiger aandraaimethode doet met de spreiding."],
        ["See how to validate a torque specification and what a simpler tightening method does to the scatter."],
        ["Een gekalibreerde sleutel zien als controle op de wrijving.","Een tabelwaarde zien als bewijs.","Moment zien als directe maat voor de boutkracht.","Denken dat dezelfde gemiddelde voorspanning dezelfde spreiding geeft."],
        ["Seeing a calibrated wrench as a check on friction.","Seeing a table value as proof.","Seeing torque as a direct measure of the bolt force.","Thinking the same average preload means the same scatter."],
      ),
      4: L(
        ["De verdeling van een externe kracht over bout en delen volgen, ook als de delen soepeler worden of de verbinding opengaat."],
        ["Follow how an external force divides between bolt and parts, also when the parts get softer or the joint opens."],
        ["Stijve delen zien als reden voor een grotere boutbelasting.","Denken dat de delen geen rol spelen in de verdeling.","Zwaardere platen zien als grotere boutbelasting.","De bout de volle kracht laten dragen zodra er een kracht komt."],
        ["Seeing stiff parts as a reason for a bigger bolt load.","Thinking the parts play no role in the split.","Seeing heavier plates as a bigger bolt load.","Letting the bolt carry the full force as soon as a force arrives."],
      ),
    },
    bonding: {
      1: L(
        ["Een verbinding kiezen bij lak, belasting en aantal, en een afpelbelasting herkennen en opvangen."],
        ["Choose a joint for paint, load and volume, and recognise and take up a peel load."],
        ["Puntlassen zien als beste keuze voor gelakte plaat.","Alleen een sterkere lijm inzetten tegen afpellen.","Een afpelbelasting zien als druk.","Aannemen dat een schone lijmnaad geen afpellen aankan."],
        ["Seeing spot welding as the best choice for painted sheet.","Using only a stronger adhesive against peel.","Seeing a peel load as compression.","Assuming a clean bond has no peel problem."],
      ),
      2: L(
        ["Zien wat een steekproef wel en niet controleert, en de volgorde van open tijd, hanteerbaarheid en volle sterkte."],
        ["See what a sample check does and does not control, and the order of open time, handling strength and full strength."],
        ["Vaker wegen zien als controle op elk onderdeel.","Een dikkere rups zien als oplossing voor gaten.","Volle sterkte vóór de hanteerbaarheid zetten.","De open tijd zien als de tijd tot volle sterkte."],
        ["Seeing more frequent weighing as a check on every part.","Seeing a thicker bead as the cure for gaps.","Putting full strength before handling strength.","Seeing the open time as the time to full strength."],
      ),
      3: L(
        ["Een doorsnede van een klinknagel lezen op corrosie en een langzame drift in een bewaakte maat serieus nemen."],
        ["Read a rivet cross-section for corrosion and take a slow drift in a monitored dimension seriously."],
        ["Een dunne onderplaat zien als lage insluiting.","Aannemen dat een goede insluiting alle andere maten dekt.","Wachten tot de grens wordt overschreden.","De tolerantie verruimen of de kracht verhogen tegen drift."],
        ["Seeing a thin bottom sheet as a low interlock.","Assuming a good interlock covers all other dimensions.","Waiting until the limit is crossed.","Widening the tolerance or raising the force against drift."],
      ),
      4: L(
        ["Een materiaalpaar en een kostenvergelijking beoordelen: galvanische koppels met carbon en de kosten per verbinding."],
        ["Judge a material pair and a cost comparison: galvanic couples with carbon and the cost per joint."],
        ["Carbon zien als het metaal dat corrodeert.","Aannemen dat carbon geen galvanisch koppel vormt.","Alleen de prijs per bevestiging vergelijken.","Denken dat een groter aluminium deel het probleem oplost."],
        ["Seeing carbon as the partner that corrodes.","Assuming carbon forms no galvanic couple.","Comparing only the price per fastener.","Thinking a bigger aluminium part solves the problem."],
      ),
    },
    production: {
      1: L(
        ["Zien wanneer een tweede station loont en wat een positioner oplevert in de las zelf."],
        ["See when a second station pays off and what a positioner brings to the weld itself."],
        ["Betere afzuiging zien als een invloed op de wachttijd.","Een positioner zien als middel om tegelijk te laden en te lassen.","Een gekantelde naad zien als koeler lassen.","Aannemen dat de tafel de naad zelf vindt."],
        ["Seeing better fume extraction as an effect on waiting time.","Seeing a positioner as a way to load and weld at the same time.","Seeing a tilted seam as cooler welding.","Assuming the table finds the seam itself."],
      ),
      2: L(
        ["De logica van een mal volgen (3-2-1) en een voorzetting bijsturen op proefstukken."],
        ["Follow the logic of a fixture (3-2-1) and adjust a preset on trial pieces."],
        ["Een extra aanslag zien als betere positionering.","Het voorzetten verhogen terwijl de platen al te ver staan.","Harder klemmen zien als vervanging van voorzetten.","Rechtzetten achteraf als oplossing laten staan."],
        ["Seeing an extra stop as better positioning.","Raising the preset while the plates are already too far off.","Seeing harder clamping as a replacement for presetting.","Leaving straightening afterwards as the solution."],
      ),
      3: L(
        ["Kosten per meter lezen als boogtijd gedeeld door bedrijfsfactor, en een goedkopere draad afwegen tegen arbeid."],
        ["Read cost per metre as arc time divided by operating factor, and weigh a cheaper wire against labour."],
        ["De draadprijs zien als wat de kosten per meter bepaalt.","Sneller lassen zien als vanzelf goedkoper.","Aannemen dat een toegestane draad ook goedkoper is.","Een robot die wacht duurder vinden per uur."],
        ["Seeing the wire price as what decides the cost per metre.","Seeing faster welding as automatically cheaper.","Assuming an approved wire is also cheaper.","Finding a waiting robot dearer per hour."],
      ),
      4: L(
        ["Een stap naar een hogere uitvoeringsklasse doordenken en zien dat ISO 3834 het hele proces omvat, ook opslag en traceerbaarheid."],
        ["Think through a step to a higher execution class and see that ISO 3834 covers the whole process, also storage and traceability."],
        ["Offreren als voor EXC2 en later aanvullen.","De coördinator pas regelen na de order.","Papieren van lassers en procedures zien als het hele systeem.","Het aandeel NDO zien als enig verschil tussen de klassen."],
        ["Quoting as for EXC2 and adding later.","Arranging the coordinator only after the order.","Seeing the papers of welders and procedures as the whole system.","Seeing the share of NDT as the only difference between the classes."],
      ),
    },
  },
};
