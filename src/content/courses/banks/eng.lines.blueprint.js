// Blueprint eng.lines: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// Engineering rule (Merijn, 7 Dec): how it works and how to spar with engineers, not how to calculate; at most 2 basic one-step calculation items.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'eng.lines',
  topics: {
    design: {
      1: L(
        ['Een lijn lezen: de cyclustijd van een station omvat alles tussen beginnen en klaar zijn voor het volgende, en de takt volgt uit vraag en werktijd.'],
        ['Read a line: the cycle time of a station covers everything between starting and being ready for the next, and takt follows from demand and working time.'],
        ['Alleen de machinetijd als cyclustijd nemen en het handwerk van de operator vergeten.', 'Denken dat een hogere vraag de takt langer maakt.', 'Takt en cyclustijd door elkaar halen.'],
        ['Taking only the machine time as cycle time and forgetting the operator’s handling.', 'Thinking that higher demand makes the takt longer.', 'Mixing up takt and cycle time.'],
      ),
      2: L(
        ['Een lijnopzet kiezen bij volume en variatie, en weten wat een buffer wel en niet doet.'],
        ['Choose a line set-up for the volume and variation, and know what a buffer does and does not do.'],
        ['Een buffer zien als iets dat de bottleneck sneller maakt.', 'Denken dat buffers het balanceren overbodig maken.', 'Voor veel varianten en laag volume een getakte lijn kiezen.'],
        ['Seeing a buffer as something that makes the bottleneck faster.', 'Thinking buffers make balancing unnecessary.', 'Choosing a paced line for many variants at low volume.'],
      ),
      3: L(
        ['Uit bufferniveaus en blocked- en starved-stations afleiden waar de grens van een lijn zit, en het verloop van een stop volgen.'],
        ['Read from buffer levels and blocked and starved stations where the limit of a line sits, and follow how a stop travels through the line.'],
        ['Het station met de volste buffer aanwijzen als bottleneck.', 'Een blocked station verwarren met een starved station.', 'Denken dat een lege buffer erachter bij een snellere voorganger hoort.'],
        ['Pointing at the station with the fullest buffer as the bottleneck.', 'Confusing a blocked station with a starved one.', 'Thinking an empty buffer behind a station means its predecessor is faster.'],
      ),
      4: L(
        ['Een simulatiemodel beoordelen: eerst het heden nabootsen, dan pas voorspellen, en de stopdata ter discussie stellen.'],
        ['Judge a simulation model: reproduce today first, forecast later, and question the stop data.'],
        ['Een vaste correctie op de uitkomst toepassen in plaats van de oorzaak te zoeken.', 'Denken dat een spreadsheet voor een gekoppelde lijn voldoende is.', 'De bestaande lijn de schuld geven als het model te veel voorspelt.'],
        ['Applying a flat correction to the result instead of finding the cause.', 'Thinking a spreadsheet is enough for a coupled line.', 'Blaming the existing line when the model predicts too much.'],
      ),
    },
    robots: {
      1: L(
        ['Weten dat een robotprogramma posities van het TCP zijn en dat een ander gereedschap het TCP verschuift.'],
        ['Know that a robot program is a list of TCP positions and that another tool moves the TCP.'],
        ['Denken dat de robot een nieuw gereedschap zelf opmerkt en corrigeert.', 'Het TCP verwarren met het midden van de robotvoet.', 'Alleen het extra gewicht van het gereedschap als gevolg zien.'],
        ['Thinking the robot notices a new tool and corrects for it.', 'Mixing up the TCP with the centre of the robot base.', 'Seeing only the extra weight of the tool as the consequence.'],
      ),
      2: L(
        ['De juiste beveiliging bij een celsituatie kiezen en begrijpen waarom de payload verder van de flens daalt.'],
        ['Pick the right safeguard for a cell situation and understand why the payload drops further from the flange.'],
        ['Een lichtscherm kiezen voor zeldzame toegang of een deur voor een open zijde.', 'De daling van het toegestane gewicht aan software of wetgeving toeschrijven.', 'Denken dat een cobot geen beoordeling van de toepassing nodig heeft.'],
        ['Choosing a light curtain for rare access or a door for an open side.', 'Blaming software or law for the drop in allowed weight.', 'Thinking a cobot needs no assessment of the application.'],
      ),
      3: L(
        ['Een robotcel doorgronden: de machine bepaalt het tempo en de veiligheidsafstand hangt af van de gemeten stoptijd.'],
        ['Understand a robot cell: the machine sets the pace and the safety distance depends on the measured stopping time.'],
        ['Denken dat een snellere arm de output evenredig verhoogt.', 'Aannemen dat een snellere robot eerder stopt.', 'Denken dat de resolutie van het lichtscherm de hele veiligheidsafstand bepaalt.'],
        ['Thinking a faster arm raises the output in proportion.', 'Assuming a faster robot stops sooner.', 'Thinking the resolution of the curtain decides the whole safety distance.'],
      ),
      4: L(
        ['De collaboratieve modi uit elkaar houden en het vision-middel kiezen dat bij het probleem past.'],
        ['Tell the collaborative modes apart and pick the vision tool that fits the problem.'],
        ['3D-vision kiezen voor platte onderdelen op een band.', 'Denken dat vision niet werkt op een bewegende band.', 'Bewaakte stop, handgeleiding en kracht- en vermogensbegrenzing door elkaar halen.'],
        ['Choosing 3D vision for flat parts on a belt.', 'Thinking vision cannot work on a moving belt.', 'Mixing up monitored stop, hand guiding and power and force limiting.'],
      ),
    },
    errorproof: {
      1: L(
        ['Een maatregel herkennen die een vergissing onmogelijk maakt, in plaats van een die op opletten rekent.'],
        ['Recognise a measure that makes a mistake impossible, rather than one that relies on attention.'],
        ['Kleurcodes en grotere labels zien als voorkomen.', 'Een tweede controleur zien als oplossing van de oorzaak.', 'Training zien als blijvende oplossing.'],
        ['Seeing colour codes and larger labels as prevention.', 'Seeing a second checker as a fix of the cause.', 'Seeing training as a lasting fix.'],
      ),
      2: L(
        ['Per soort vergissing kiezen tussen voorkomen en detecteren, en weten dat voorkomen van detecteren wint.'],
        ['Choose between prevention and detection per kind of mistake, and know that prevention beats detection.'],
        ['Detecteren met interlock even sterk vinden als voorkomen.', 'Een instructie of training als maatregel naast een mal zetten.', 'Een sensor kiezen waar de vorm van het onderdeel de fout kan uitsluiten.'],
        ['Rating detection with an interlock as strong as prevention.', 'Putting an instruction or training on a par with a fixture.', 'Choosing a sensor where the shape of the part could rule the error out.'],
      ),
      3: L(
        ['Een sensor kiezen op wat goed van fout fysiek onderscheidt en een check valideren met referentiedelen, ook na een aanpassing.'],
        ['Choose a sensor by what physically separates good from bad, and validate a check with reference parts, also after a change.'],
        ['Een reflectietaster niet door een glanzende achtergrond laten misleiden.', 'Alleen kijken naar klachtendata na het verbreden van een venster.', 'Een inductieve sensor kiezen voor kunststof of rubber.'],
        ['Not letting a shiny background fool a diffuse sensor.', 'Looking only at complaint data after widening a window.', 'Choosing an inductive sensor for plastic or rubber.'],
      ),
      4: L(
        ['Beoordelen wat een red rabbit bewijst en hoe het controle-interval de omvang van een terughaalactie bepaalt.'],
        ['Judge what a red rabbit proves and how the check interval sets the size of a recall.'],
        ['Denken dat een rabbit met een ontbrekend deel ook grensgevallen dekt.', 'Het defect aan transport wijten zonder de check te toetsen.', 'Het interval van de check als papierwerk zien.'],
        ['Thinking a rabbit with a missing part also covers borderline cases.', 'Blaming transport without testing the check.', 'Seeing the check interval as paperwork.'],
      ),
    },
    variants: {
      1: L(
        ['Begrijpen dat de seriegrootte het aantal wisselingen en daarmee het outputverlies bepaalt.'],
        ['Understand that the batch size sets the number of changeovers and with it the output lost.'],
        ['Denken dat kleinere series minder wisselingen geven.', 'Denken dat de duur van een wissel vanzelf meekrimpt.', 'Meer output verwachten van minder tijd per variant.'],
        ['Thinking smaller batches give fewer changeovers.', 'Thinking the length of a changeover shrinks by itself.', 'Expecting more output from less time per variant.'],
      ),
      2: L(
        ['Omstelwerk kunnen verplaatsen naar extern werk en weten wat servo-instelling wegneemt en wat blijft.'],
        ['Move changeover work to external work and know what servo setting removes and what stays.'],
        ['Meer mensen of een krachtiger verwarming als eerste stap kiezen.', 'Denken dat de eerstestukcontrole verdwijnt met servoassen.', 'Het recept zien als iets dat servoassen overbodig maakt.'],
        ['Choosing more people or a stronger heater as the first step.', 'Thinking the first-product check disappears with servo axes.', 'Seeing the recipe as something that makes servo axes unnecessary.'],
      ),
      3: L(
        ['Een zwaar variant bij een station aanpakken en het effect van een andere mix op de lijn doorzien.'],
        ['Tackle a heavy variant at a station and see the effect of a different mix on the line.'],
        ['Een tweede vliegende kracht of een langere takt zien als blijvende oplossing.', 'Zware varianten in één serie bouwen om ze te laten wennen.', 'Denken dat de takt meeverandert met de mix.'],
        ['Seeing a second floater or a longer takt as a lasting fix.', 'Building heavy variants in one batch so the station gets used to them.', 'Thinking the takt changes with the mix.'],
      ),
      4: L(
        ['Een volgorderegel tegen de mix toetsen en weten wat een volledig gemengde volgorde mogelijk maakt.'],
        ['Test a sequencing rule against the mix and know what makes a fully mixed sequence possible.'],
        ['Denken dat extra rekentijd een onmogelijke regel oplost.', 'Het probleem naar het eind van de week schuiven.', 'Een snellere robot of een buffer zien als oplossing voor een malwissel.'],
        ['Thinking more computing time solves an impossible rule.', 'Pushing the problem to the end of the week.', 'Seeing a faster robot or a buffer as the answer to a fixture swap.'],
      ),
    },
    control: {
      1: L(
        ['Weten welke apparaten op een PLC-ingang en welke op een uitgang worden aangesloten.'],
        ['Know which devices connect to a PLC input and which to an output.'],
        ['Ingangen en uitgangen omdraaien.', 'Denken dat een PLC alleen signalen ontvangt.', 'Denken dat een PLC alleen signalen verstuurt.'],
        ['Swapping inputs and outputs.', 'Thinking a PLC only receives signals.', 'Thinking a PLC only sends signals.'],
      ),
      2: L(
        ['De regels voor machineveiligheid toepassen: wie een lijn maakt wordt maker, en blootstelling bepaalt het vereiste niveau.'],
        ['Apply the rules of machine safety: whoever builds a line becomes the maker, and exposure sets the required level.'],
        ['Denken dat CE-gemarkeerde machines samen een CE-gemarkeerde lijn vormen.', 'Het niveau alleen door de ernst van het letsel laten bepalen.', 'Denken dat performance levels alleen voor noodstoppen gelden.'],
        ['Thinking CE-marked machines together make a CE-marked line.', 'Letting only the severity of the injury set the level.', 'Thinking performance levels only apply to emergency stops.'],
      ),
      3: L(
        ['Machinedata lezen: de bottleneck verschuift na een verbetering en de lijn-OEE hoort bij de bottleneck.'],
        ['Read machine data: the bottleneck moves after a fix and line OEE belongs at the bottleneck.'],
        ['Denken dat de verbetering niet werkte als de winst kleiner is dan verwacht.', 'De OEE bij de eerste machine meten.', 'De lijn-OEE als gemiddelde van alle machines berekenen.'],
        ['Thinking the fix did not work when the gain is smaller than expected.', 'Measuring OEE at the first machine.', 'Calculating line OEE as the average of all machines.'],
      ),
      4: L(
        ['Alarmdata beoordelen: de keten van alarmen volgen naar het first-out alarm en weten wat stopdata misleidt.'],
        ['Judge alarm data: follow the chain of alarms to the first-out alarm and know what makes stop data misleading.'],
        ['Elk alarm in een keten als een eigen stop tellen.', 'Alleen lange stops registreren.', 'Een vaste lijst met redenen als bron van vertekening zien.'],
        ['Counting every alarm in a chain as a stop of its own.', 'Logging only long stops.', 'Seeing a fixed list of reasons as a source of distortion.'],
      ),
    },
    business: {
      1: L(
        ['Beoordelen wat een claim over stabielere kwaliteit door een robot echt waar maakt: de aangeleverde onderdelen.'],
        ['Judge what a claim about steadier quality from a robot really depends on: the incoming parts.'],
        ['Denken dat vision alle variatie wegneemt.', 'Denken dat alleen het gewicht van de onderdelen telt.', 'Onderhoud als voorwaarde voor stabiele kwaliteit zien.'],
        ['Thinking vision removes all variation.', 'Thinking only the weight of the parts counts.', 'Seeing maintenance as the condition for steady quality.'],
      ),
      2: L(
        ['Een terugverdientijd toetsen op de volledige investering en kosten en weten wat capex, lopende kosten en besparing is.'],
        ['Test a payback time against the full investment and costs, and know what is capex, running costs and saving.'],
        ['De prijs van de robotarm als de hele investering nemen.', 'Alleen een toeslag voor de opstartfase vragen.', 'Hekwerk of service in de verkeerde categorie zetten.'],
        ['Taking the price of the robot arm as the whole investment.', 'Asking only for a ramp-up allowance.', 'Putting guarding or service in the wrong category.'],
      ),
      3: L(
        ['Een automatiseringscase kaderen: welk probleem wordt opgelost, en wat beschermt de investering bij wisselende ontwerpen.'],
        ['Frame an automation case: which problem is being solved, and what protects the investment when designs change.'],
        ['Alleen op volume en repeterende taak automatiseren.', 'Een eenvoudiger oplossing altijd of nooit kiezen.', 'Een cel strak om het huidige onderdeel bouwen voor de kortste cyclus.'],
        ['Automating on volume and repetitive task alone.', 'Always or never choosing the simpler fix.', 'Building a cell tightly around today’s part for the shortest cycle.'],
      ),
      4: L(
        ['Een gevoeligheidstabel lezen op waar het risico zit en weten dat een hogere disconteringsvoet de NPV verlaagt en niet de terugverdientijd.'],
        ['Read a sensitivity table for where the risk sits, and know that a higher discount rate lowers the NPV but not the payback time.'],
        ['Een case solide noemen omdat twee scenario’s weinig kosten.', 'De effecten optellen en van de investering aftrekken.', 'Denken dat de terugverdientijd meebeweegt met de disconteringsvoet.'],
        ['Calling a case solid because two scenarios cost little.', 'Adding up the effects and subtracting them from the investment.', 'Thinking the payback time moves with the discount rate.'],
      ),
    },
  },
};
