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
        ["Zien wat elke knop van de lasmachine doet, waar je de spanning meet en welke metaaloverdracht (kort, spray, puls) bij welke plaat en positie past."],
        ["See what each knob of the welding machine does, where to measure the voltage and which metal transfer (short, spray, pulsed) suits which sheet and position."],
        ["De draadsnelheid als de knop voor de spanning zien.","Gasverlies als oorzaak van koude lassen met bindingsfouten zien.","Een sproeiboog met minder draad zien als een koele boog.","De spanning aan de stroombron gelijkstellen aan de spanning aan de boog."],
        ["Seeing wire feed speed as the knob for the voltage.","Taking gas loss for the cause of cold welds with lack of fusion.","Seeing a spray arc with less wire as a cool arc.","Equating the voltage at the power source with the voltage at the arc."],
      ),
      3: L(
        ["Zien wat een lasmethodekwalificatie en een lasserscertificaat wel en niet dekken (ook warmte-inbreng), en wat een audit daarvan vraagt."],
        ["See what a procedure qualification and a welder certificate do and do not cover (heat input too), and what an audit asks of them."],
        ["Een gezonde las met goede testresultaten als gedekt zien.","Een koudere boog zien als vanzelf binnen de kwalificatie.","Alleen het lasserscertificaat laten tellen.","Een verklaring van de lasser zien als vervanging van een kwalificatie."],
        ["Seeing a sound weld with good test results as covered.","Seeing a colder arc as automatically within the qualification.","Letting only the welder certificate count.","Seeing a statement by the welder as a replacement for a qualification."],
      ),
      4: L(
        ["Voorspellen wat warmte met staal doet: afkoeltijd, voorwarmen en een te hoge tussenlaagtemperatuur."],
        ["Predict what heat does to steel: cooling time, preheating and an interpass temperature that is too high."],
        ["Minder warmte-inbreng zien als zachter staal.","Afschrikken met water zien als een middel tegen hardheid.","Een hoge tussenlaagtemperatuur zien als iets dat het staal harder maakt.","Een hoge tussenlaagtemperatuur zien als iets dat het waterstofscheurrisico verhoogt."],
        ["Seeing less heat input as softer steel.","Seeing water quenching as a cure for hardness.","Seeing a high interpass temperature as something that hardens the steel.","Seeing a high interpass temperature as something that raises the hydrogen-cracking risk."],
      ),
    },
    spot: {
      1: L(
        ["Een laspunt dat er goed uitziet maar niets houdt herkennen, weten hoe je de lensmaat echt vaststelt, en zien welke verbindingen met puntlassen te maken zijn."],
        ["Recognise a spot weld that looks fine but holds nothing, know how the nugget size is really established, and see which joints spot welding can make."],
        ["Een net punt zonder vonken als een goed punt zien.","De stroom op de besturing zien als bewijs voor de lensmaat.","Puntlassen zien als een manier om dikke plaat rand aan rand of een doorlopende naad te maken.","Blind meer stroom geven als voorzorg."],
        ["Seeing a neat spot without sparks as a good spot.","Seeing the current on the controller as proof of the nugget size.","Seeing spot welding as a way to join thick plate edge to edge or make a continuous seam.","Blindly raising the current as a precaution."],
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
        ["Weten hoe de plaatcombinatie de stroom bepaalt (verzinkt, aluminium) en wat AHSS vraagt bij grensvlakbreuk, voordat je staalinstellingen hergebruikt."],
        ["Know how the stack-up sets the current (galvanised, aluminium) and what AHSS asks when interfacial fracture shows up, before reusing steel settings."],
        ["Verzinkt staal zien als even weinig stroom vragend als onbekleed staal.","Elke grensvlakbreuk afkeuren zoals bij zacht staal, ook bij AHSS.","Denken dat aluminium dezelfde stroom nodig heeft als staal.","Het lasvenster van zacht staal hergebruiken voor AHSS."],
        ["Seeing galvanised steel as needing as little current as uncoated steel.","Rejecting every interfacial fracture as for mild steel, also on AHSS.","Thinking aluminium needs the same current as steel.","Reusing the lobe of mild steel for AHSS."],
      ),
    },
    defects: {
      1: L(
        ["Lasfouten koppelen aan hun oorzaak (zink, gas, warmte) en het kwaliteitsniveau kiezen dat bij het product past."],
        ["Link weld defects to their cause (zinc, gas, heat) and choose the quality level that fits the product."],
        ["Zink zien als oorzaak van waterstofscheuren.","Meer warmte-inbreng zien als middel tegen poriën.","Overal niveau B eisen.","Een drukdeel en een sierhekwerk op hetzelfde niveau zetten."],
        ["Seeing zinc as the cause of hydrogen cracks.","Seeing more heat input as a cure for pores.","Demanding level B everywhere.","Putting a pressure part and a decorative railing on the same level."],
      ),
      2: L(
        ["De methode kiezen bij de vraag: smeltdiepte, goedkeuring van een methode en wat NDO wel en niet meet."],
        ["Choose the method for the question: depth of fusion, approving a procedure and what NDT does and does not measure."],
        ["Penetrantonderzoek voor smeltdiepte gebruiken.","Een lasmaat zien als meting van de inbranding.","Een methode goedkeuren met alleen NDO.","Denken dat NDO niet op proefplaten mag."],
        ["Using dye penetrant testing for depth of fusion.","Seeing a weld gauge as a measure of penetration.","Approving a procedure with NDT alone.","Thinking NDT is not allowed on test plates."],
      ),
      3: L(
        ["De NDO-methode kiezen bij de gevreesde fout, zien wat een schone opname niet uitsluit en de wachttijd bij hogesterktestaal meenemen in de planning."],
        ["Choose the NDT method for the flaw you fear, see what a clean radiograph does not rule out, and take the hold time for high-strength steel into the plan."],
        ["Een schone radiografie zien als bewijs voor fouten van alle vormen.","Radiografie zien als een methode die alleen de buitenkant toont.","Een vroege test laten meetellen.","Een proefstuk laten gelden voor de lassen aan de delen."],
        ["Seeing a clean radiograph as proof against flaws of every shape.","Seeing radiography as a method that shows only the outside.","Letting an early test count.","Letting a coupon stand in for the welds on the sections."],
      ),
      4: L(
        ["Een reparatiepercentage en foutpatroon in de data lezen (noemer, vergelijking) en de kosten van overlassen verdedigen met het kwadraat van de keel."],
        ["Read a repair rate and defect pattern in the data (denominator, comparison) and defend the cost of overwelding with the square of the throat."],
        ["Een hoger reparatiepercentage vanzelf zien als meer gemaakte fouten.","Een cursus voor alle lassers inzetten bij een stijgend percentage.","Een grotere las als gratis extra veiligheid zien.","De kosten van een las lineair met de maat laten stijgen."],
        ["Seeing a higher repair rate as automatically more defects made.","Sending all welders on a course for a rising rate.","Seeing a bigger weld as free extra safety.","Letting the cost of a weld rise linearly with its size."],
      ),
    },
    bolting: {
      1: L(
        ["Moer en bout als paar zien (klasse) en een andere boutsoort niet zomaar op dezelfde manier aandraaien."],
        ["See nut and bolt as a pair (class) and not tighten another bolt type in the same way."],
        ["Denken dat de bout alleen de sterkte van de verbinding bepaalt.","Rvs sterker vinden dan verzinkt staal.","Rvs-bouten weigeren in stalen delen.","Een moer van een lagere klasse als gelijkwaardig zien."],
        ["Thinking the bolt alone sets the strength of the joint.","Finding stainless stronger than zinc-plated steel.","Refusing stainless bolts in steel parts.","Seeing a nut of a lower class as equivalent."],
      ),
      2: L(
        ["Zien dat wrijving bepaalt hoeveel van het moment voorspanning wordt, en weten waarom een langere bout minder aan zetting verliest."],
        ["See that friction decides how much of the torque becomes preload, and know why a longer bolt loses less to settling."],
        ["Denken dat een klikmomentsleutel een vaste voorspanning geeft.","Roest zien als iets dat de voorspanning verhoogt.","Een kortere, stijvere bout zien als beter tegen zetting.","Denken dat de boutlengte geen rol speelt bij zetting."],
        ["Thinking a click wrench gives a fixed preload.","Seeing rust as something that raises the preload.","Seeing a shorter, stiffer bolt as better against settling.","Thinking the length of the bolt plays no role in settling."],
      ),
      3: L(
        ["Zien wat een gekalibreerd gereedschap wel en niet bewijst en wat een eenvoudiger aandraaimethode doet met de spreiding."],
        ["See what a calibrated tool does and does not prove and what a simpler tightening method does to the scatter."],
        ["Een gekalibreerde schroefspindel zien als controle op de voorspanning.","Een schroefspindel de kracht in de bout direct laten meten.","Moment zien als directe maat voor de boutkracht.","Denken dat dezelfde gemiddelde voorspanning dezelfde spreiding geeft."],
        ["Seeing a calibrated nutrunner as a check on the preload.","Letting a nutrunner measure the force in the bolt directly.","Seeing torque as a direct measure of the bolt force.","Thinking the same average preload means the same scatter."],
      ),
      4: L(
        ["De verdeling van een externe kracht over bout en delen volgen, ook als de delen soepeler worden of de verbinding opengaat."],
        ["Follow how an external force divides between bolt and parts, also when the parts get softer or the joint opens."],
        ["Stijve delen zien als reden voor een grotere boutbelasting.","Denken dat de delen geen rol spelen in de verdeling.","Een korte, dikke bout zien als het minst belast door een wisselende kracht.","Zachtere delen zien als een kleiner aandeel voor de bout."],
        ["Seeing stiff parts as a reason for a bigger bolt load.","Thinking the parts play no role in the split.","Seeing a short, thick bolt as the least loaded by an alternating force.","Seeing softer parts as a smaller share for the bolt."],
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
        ["Een breukbeeld lezen als de sterkte laag is, en de volgorde van mengen, open tijd, hanteerbaarheid en volle sterkte kennen."],
        ["Read a fracture pattern when the strength is low, and know the order of mixing, open time, handling strength and full strength."],
        ["De voorbehandeling de schuld geven bij lijm op beide breukvlakken.","Een rupscamera zien als oorzaak van een lage sterkte in proefstukken.","Volle sterkte vóór de hanteerbaarheid zetten.","De open tijd zien als de tijd tot volle sterkte."],
        ["Blaming the surface preparation when both fracture surfaces carry adhesive.","Seeing a bead camera as the cause of a low strength in test pieces.","Putting full strength before handling strength.","Seeing the open time as the time to full strength."],
      ),
      3: L(
        ["Een doorsnede van een klinknagel lezen op corrosie en zien wat een vastgelegde krachtcurve wel en niet bewijst."],
        ["Read a rivet cross-section for corrosion and see what a recorded force curve does and does not prove."],
        ["Een dunne onderplaat zien als lage insluiting.","Aannemen dat een goede insluiting alle andere maten dekt.","Een curve binnen het venster zien als bewijs voor een goede verbinding.","Het zagen van proefstukken overbodig vinden naast een vastgelegde curve."],
        ["Seeing a thin bottom sheet as a low interlock.","Assuming a good interlock covers all other dimensions.","Seeing a curve inside the window as proof of a good joint.","Finding the sawing of sample joints redundant next to a recorded curve."],
      ),
      4: L(
        ["Een materiaalpaar en een kostenvergelijking beoordelen: galvanische koppels met carbon en hoe investering en verbruiksdeel per verbinding het volume volgen."],
        ["Judge a material pair and a cost comparison: galvanic couples with carbon and how investment and consumable per joint follow the volume."],
        ["Carbon zien als het metaal dat corrodeert.","Aannemen dat carbon geen galvanisch koppel vormt.","Alleen de prijs per bevestiging vergelijken.","Denken dat een groter aluminium deel het probleem oplost."],
        ["Seeing carbon as the partner that corrodes.","Assuming carbon forms no galvanic couple.","Comparing only the price per fastener.","Thinking a bigger aluminium part solves the problem."],
      ),
    },
    production: {
      1: L(
        ["Zien wanneer een tweede station loont en welk onderdeel van de cel bij welk probleem hoort."],
        ["See when a second station pays off and which part of the cell belongs to which problem."],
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
        ["Zien wat het niveau van de lascoördinator bepaalt (klasse, staalsoort, dikte) en dat ISO 3834 het hele proces omvat, ook opslag en traceerbaarheid."],
        ["See what sets the level of the welding coordinator (class, steel grade, thickness) and that ISO 3834 covers the whole process, also storage and traceability."],
        ["Aannemen dat het niveau van de coördinator alleen van de uitvoeringsklasse afhangt.","Voor elke dikke plaat een hoger deel van ISO 3834 eisen.","Papieren van lassers en procedures zien als het hele systeem.","Het aandeel NDO zien als enig verschil tussen de klassen."],
        ["Assuming the level of the coordinator depends on the execution class alone.","Demanding a higher part of ISO 3834 for every thick plate.","Seeing the papers of welders and procedures as the whole system.","Seeing the share of NDT as the only difference between the classes."],
      ),
    },
  },
};
