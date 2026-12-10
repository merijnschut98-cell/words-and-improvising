// Blueprint eng.process: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// Engineering rule (Merijn, 7 Dec): how it works and how to spar with engineers, not how to calculate; at most 2 basic one-step calculation items.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'eng.process',
  topics: {
    types: {
      1: L(
        ['De unit operations herkennen die in elke fabriek terugkomen, en weten dat de verblijftijd het volume van een stap gedeeld door het debiet is.'],
        ['Recognise the unit operations that turn up in every plant, and know that residence time is the volume of a step divided by the flow.'],
        ['Een ander toerental, druk of temperatuur zien als manier om de verblijftijd te herstellen.', 'Filtreren, centrifugeren en indampen door elkaar halen.', 'Denken dat meer debiet de verblijftijd niet verandert.'],
        ['Seeing a different speed, pressure or temperature as a way to restore the residence time.', 'Mixing up filtering, centrifuging and evaporating.', 'Thinking that more flow does not change the residence time.'],
      ),
      2: L(
        ['Weten welk schema (blok, PFD, P&ID, stroomtabel) bij welke vraag hoort, en de stroomtabel zien als de ontwerpbelofte.'],
        ['Know which diagram (block, PFD, P&ID, stream table) belongs to which question, and see the stream table as the design promise.'],
        ['Een stroomtabel aanpassen aan de praktijk in plaats van het verschil te verklaren.', 'De PFD en de stroomtabel verwarren met de P&ID.', 'Meteen een grotere machine bestellen zonder te vragen wat er veranderd is.'],
        ['Changing a stream table to fit practice instead of explaining the gap.', 'Confusing the PFD and the stream table with the P&ID.', 'Ordering a bigger machine at once without asking what has changed.'],
      ),
      3: L(
        ['Een buffertank dimensioneren: gemiddelde aanvoer, schommeling per cyclus, marge voor een late batch en de maximale wachttijd.'],
        ['Size a buffer tank: average supply, swing per cycle, margin for a late batch and the hold time limit.'],
        ['Denken dat een grotere tank altijd beter is voor de kwaliteit.', 'Middelende niveauregeling zien als de oorzaak van een leeglopende tank.', 'Een buffer ontwerpen op precies de schommeling zonder marge.'],
        ['Thinking that a bigger tank is always better for quality.', 'Seeing averaging level control as the cause of a tank that runs empty.', 'Designing a buffer for exactly the swing with no margin.'],
      ),
      4: L(
        ['Het verlies bij wissels en opstarten op een continue lijn beoordelen: lijninhoud, mengfase, partijtracering en wat een kleinere lijninhoud oplevert.'],
        ['Judge the loss at changeovers and start-ups on a continuous line: hold-up, interface, lot tracing and what a smaller hold-up delivers.'],
        ['Product van het tijdvenster van de fout tegenhouden en de verblijftijd door de lijn vergeten.', 'Sneller doorduwen zien als manier om het wisselverlies te verkleinen.', 'Een hele dag blokkeren omdat een continue lijn geen batchnummer heeft.'],
        ['Holding back the product from the fault window and forgetting the residence time through the line.', 'Seeing pushing faster as a way to cut the changeover loss.', 'Blocking a whole day because a continuous line has no batch number.'],
      ),
    },
    control: {
      1: L(
        ['De meter bij de klus kiezen en weten wat een meting echt toont: overdruk of absoluut, volume of massa.'],
        ['Choose the meter for the job and know what a reading really shows: gauge or absolute, volume or mass.'],
        ['Een magnetisch-inductieve meter inzetten op zuiver water.', 'Een negatieve manometerstand zien als een defecte meter.', 'Overdruk en absolute druk door elkaar halen.'],
        ['Using a magnetic flow meter on pure water.', 'Seeing a negative gauge reading as a faulty meter.', 'Mixing up gauge pressure and absolute pressure.'],
      ),
      2: L(
        ['Een pendelende kring beoordelen: eerst de klep en de sensor, en dode tijd afwegen tegen de tijdconstante.'],
        ['Judge a cycling loop: valve and sensor first, and weigh dead time against the time constant.'],
        ['Een kring met een lange tijdconstante als de moeilijkste zien.', 'Het pendelen oplossen door trager in te stellen of handbediening.', 'Denken dat de dode tijd alleen de regelbaarheid bepaalt, los van de tijdconstante.'],
        ['Seeing a loop with a long time constant as the hardest.', 'Solving the cycling by tuning slower or by manual mode.', 'Thinking that the dead time alone decides controllability, apart from the time constant.'],
      ),
      3: L(
        ['De juiste regelstructuur bij een probleem kiezen en weten waar die op faalt: cascade, verhouding, voorwaartskoppeling, split-range.'],
        ['Choose the right control structure for a problem and know where it fails: cascade, ratio, feedforward, split range.'],
        ['Voorwaartskoppeling uitstellen tot het model perfect is.', 'Terugkoppeling uitzetten als er voorwaartskoppeling bij komt.', 'Een overlap van split-range-kleppen niet opmerken omdat de temperatuur goed oogt.'],
        ['Postponing feedforward until the model is perfect.', 'Switching off feedback when feedforward is added.', 'Not noticing overlapping split-range valves because the temperature looks fine.'],
      ),
      4: L(
        ['Winst uit regeling in de juiste volgorde halen: basislaag, spreiding meten, setpoint verschuiven, dan pas MPC, en kritisch kijken naar leveranciersclaims.'],
        ['Take the gain from control in the right order: base layer, measure variability, move the setpoint, only then MPC, and look critically at vendor claims.'],
        ['MPC kopen voordat de basiskringen zijn gecontroleerd.', 'Het setpoint verder van de grens zetten om de spreiding te verkleinen.', 'Handbediening zien als een manier om de variatie te verkleinen.'],
        ['Buying MPC before the basic loops have been checked.', 'Moving the setpoint further from the limit to reduce the variability.', 'Seeing manual mode as a way to reduce variability.'],
      ),
    },
    balances: {
      1: L(
        ['Weten welke balans blijft kloppen als er iets reageert, en een massabalans in de goede volgorde opzetten, voorraadverandering meegeteld.'],
        ['Know which balance still closes when something reacts, and set up a mass balance in the right order, including the change in stock.'],
        ['Een componentbalans laten gelden voor een stof die reageert.', 'Een volumebalans zien als sluitend.', 'De voorraadverandering in tanks vergeten en dan een verlies zien.'],
        ['Letting a component balance hold for a substance that reacts.', 'Seeing a volume balance as closing.', 'Forgetting the stock change in tanks and then seeing a loss.'],
      ),
      2: L(
        ['Weten waar energie in een fabriek naartoe gaat en waarom verdampen veel kost: eerst water mechanisch verwijderen, en meertraps indampen.'],
        ['Know where energy goes in a plant and why evaporating costs a lot: remove water mechanically first, and multi-effect evaporation.'],
        ['Een hetere of snellere droger zien als energiebesparing.', 'Denken dat meer trappen minder latente warmte per kg water nodig hebben.', 'Isolatie zien als de grootste besparing op een droger.'],
        ['Seeing a hotter or faster dryer as an energy saving.', 'Thinking that more effects need less latent heat per kg of water.', 'Seeing insulation as the biggest saving on a dryer.'],
      ),
      3: L(
        ['Een terugvoerlus lezen: twee kaders, spuistroom en first time right tegenover totale opbrengst.'],
        ['Read a recycle loop: two boxes, the purge, and first-pass yield versus total yield.'],
        ['De terugvoer in het kader om de hele fabriek ook als voeding meetellen.', 'Een spuistroom halveren zonder naar de concentratie te kijken.', 'Herbewerking gratis vinden omdat het product toch wordt verkocht.'],
        ['Counting the recycle as feed in the box around the whole plant too.', 'Halving a purge without looking at the concentration.', 'Finding rework free because the product is sold anyway.'],
      ),
      4: L(
        ['Pinch-regels en het minimale temperatuurverschil toepassen, en weten wanneer een warmtepomp nodig is.'],
        ['Apply the pinch rules and the minimum temperature difference, and know when a heat pump is needed.'],
        ['Denken dat een kleiner temperatuurverschil goedkopere wisselaars geeft.', 'Stoom boven de pinch of koelwater eronder als regelbreuk zien.', 'Denken dat een grotere wisselaar water boven de temperatuur van de restwarmte kan brengen.'],
        ['Thinking that a smaller temperature difference gives cheaper exchangers.', 'Seeing steam above the pinch or cooling water below it as a rule breach.', 'Thinking that a bigger exchanger can bring water above the temperature of the waste heat.'],
      ),
    },
    capacity: {
      1: L(
        ['Tijdverlies in een batchcyclus koppelen aan de juiste aanpak, en het verschil tussen snelle en trage batches als capaciteit lezen.'],
        ['Link time lost in a batch cycle to the right approach, and read the gap between fast and slow batches as capacity.'],
        ['De gemiddelde cyclus als de capaciteit zien en de snelste batch als uitschieter.', 'Bij elk tijdverlies een tweede vat willen.', 'Wachten op het lab als een vaste eigenschap van het proces zien.'],
        ['Seeing the average cycle as the capacity and the fastest batch as an outlier.', 'Wanting a second vessel at every time loss.', 'Seeing waiting for the lab as a fixed property of the process.'],
      ),
      2: L(
        ['Uitleggen waarom opschalen misgaat op warmteafvoer en doseren: koeloppervlak per kg daalt, dus de reactie moet in de tijd worden verdeeld.'],
        ['Explain why scale-up goes wrong on heat removal and dosing: cooling area per kg falls, so the reaction has to be spread over time.'],
        ['Een grotere breekplaat zien als werkwijze voor een warmteafgevende reactie.', 'Denken dat meer massa in een groter vat de warmte vanzelf opvangt.', 'Een dikkere wand of warmer koelwater als hoofdoorzaak zien.'],
        ['Seeing a bigger rupture disc as a way of working for a heat-releasing reaction.', 'Thinking that more mass in a bigger vessel absorbs the heat by itself.', 'Seeing a thicker wall or warmer cooling water as the main cause.'],
      ),
      3: L(
        ['Een planning voor gedeelde vaten toetsen aan het werkvolume en de echte reinigings- en vrijgavetijden.'],
        ['Test a schedule for shared vessels against the working volume and the real cleaning and release times.'],
        ['Een batch onder het minimumniveau van het vat plannen.', 'Groeperen van allergeenproducten of voorafwegen zien als oorzaak van uitloop.', 'Het Gantt-diagram zien als verklaring voor een planning die uitloopt.'],
        ['Scheduling a batch below the vessel’s minimum level.', 'Seeing grouping of allergen products or pre-weighing as a cause of overruns.', 'Seeing the Gantt chart as an explanation for a schedule that overruns.'],
      ),
      4: L(
        ['Een fabriek debottlenecken: capaciteitsprofiel met utilities, aangetoonde capaciteit, goedkoopste opties eerst en wijzigingsbeheer.'],
        ['Debottleneck a plant: capacity profile with utilities, demonstrated capacity, cheapest options first and change control.'],
        ['Plannen op ontwerpcapaciteit in plaats van aangetoonde capaciteit.', 'Een hogere vraag direct met een tweede lijn beantwoorden.', 'Een wijziging in een gereguleerde fabriek zien als alleen techniek.'],
        ['Planning on design capacity instead of demonstrated capacity.', 'Answering higher demand at once with a second line.', 'Seeing a change in a regulated plant as purely engineering.'],
      ),
    },
  },
};
