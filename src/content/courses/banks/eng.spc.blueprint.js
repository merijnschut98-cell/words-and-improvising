// Blueprint eng.spc: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// Engineering rule (Merijn, 7 Dec): how it works and how to spar with engineers, not how to calculate; at most 2 basic one-step calculation items.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'eng.spc',
  topics: {
    msa: {
      1: L(
        ['De meetfouten uit elkaar houden (bias, lineariteit, stabiliteit, herhaalbaarheid, reproduceerbaarheid) en weten dat weinig spreiding nog geen nauwkeurigheid is.'],
        ['Tell the measurement errors apart (bias, linearity, stability, repeatability, reproducibility) and know that small scatter is not accuracy.'],
        ['Denken dat een meetmiddel dat steeds dezelfde waarde geeft ook de juiste waarde geeft.', 'Een verschil tussen ploegen voor herhaalbaarheid houden.', 'Een bias die over de tijd verloopt zien als lineariteit.'],
        ['Thinking a gauge that gives the same value each time also gives the right value.', 'Taking a difference between shifts for repeatability.', 'Seeing a bias that drifts over time as linearity.'],
      ),
      2: L(
        ['Een gauge R&R lezen: % van de tolerantie tegenover % van de studievariatie, de ndc en de resolutie, en beoordelen of de studie met de goede onderdelen en mensen is gedaan.'],
        ['Read a gauge R&R: % of tolerance against % of study variation, the ndc and the resolution, and judge whether the study used the right parts and people.'],
        ['Denken dat een goed % van de tolerantie het meetmiddel ook geschikt maakt voor SPC.', 'Uitgezochte onderdelen met grote verschillen zien als een betere studie.', 'Een grove uitlezing zien als een probleem van het meetmiddel in plaats van de resolutie.'],
        ['Thinking a good % of tolerance also makes the gauge fit for SPC.', 'Seeing hand-picked parts with big differences as a better study.', 'Blaming a coarse readout on the gauge instead of the resolution.'],
      ),
      3: L(
        ['Een attributieve studie opzetten en lezen: twijfelgevallen in de set, een onafhankelijke referentie, en onderscheid tussen consistent zijn en juist zijn.'],
        ['Set up and read an attribute study: borderline parts in the set, an independent reference, and the difference between being consistent and being right.'],
        ['Een hoge overeenstemming met zichzelf zien als bewijs dat een inspecteur klopt met de standaard.', 'Een inspecteur die veel goed afkeurt de slechtste vinden terwijl een ander meer defecten doorlaat.', 'Denken dat een studie met alleen duidelijke onderdelen genoeg zegt.'],
        ['Seeing high agreement with themselves as proof that an inspector matches the standard.', 'Judging the inspector who rejects many good parts as the worst, while another lets more defects through.', 'Thinking a study with clear-cut parts only says enough.'],
      ),
      4: L(
        ['Meetonzekerheid in een beslissing toepassen: de veiligheidsband van ISO 14253-1, en sparren over %GRR en het klanthandboek.'],
        ['Apply measurement uncertainty in a decision: the ISO 14253-1 guard band, and spar about %GRR and the customer manual.'],
        ['Een meetwaarde binnen de spec zien als bewijs van conformiteit, ook als hij in de veiligheidsband ligt.', 'Dezelfde meetwaarde even sterk laten bewijzen bij een zekere en een onzekere meting.', 'Een audit gebruiken om het klanthandboek te weerleggen in plaats van het gevraagde getal te geven.'],
        ['Seeing a reading inside the spec as proof of conformity, even inside the guard band.', 'Letting the same reading prove as much with a certain and an uncertain measurement.', 'Using an audit to refute the customer manual instead of giving the figure asked for.'],
      ),
    },
    charts: {
      1: L(
        ['Een regelkaart lezen: regelgrenzen zijn de stem van het proces, een reeks aan één kant is ook een signaal.'],
        ['Read a control chart: control limits are the voice of the process, and a run on one side is a signal too.'],
        ['Een punt binnen de spec zien als bewijs dat er niets veranderd is.', 'Denken dat zolang geen punt buiten de grenzen valt het proces beheerst is.', 'Een lange reeks aan één kant zien als teken van rust.'],
        ['Seeing a point inside the spec as proof that nothing has changed.', 'Thinking the process is in control as long as no point is outside the limits.', 'Seeing a long run on one side as a sign of calm.'],
      ),
      2: L(
        ['De kaart kiezen en onderhouden: een meetwaarde boven een telling, de juiste telkaart, en nieuwe grenzen alleen na een bewuste wijziging.'],
        ['Choose and maintain the chart: a measured value over a count, the right count chart, and new limits only after a deliberate change.'],
        ['Een grotere steekproef zien als de oplossing voor een p-kaart die op nul staat.', 'Grenzen uit een handvol subgroepen als definitief zien, of zonder grenzen lopen tot er 25 zijn.', 'De u-kaart en de c-kaart door elkaar halen.'],
        ['Seeing a larger sample as the fix for a p chart that sits at zero.', 'Seeing limits from a handful of subgroups as final, or running without limits until 25 are in.', 'Mixing up the u chart and the c chart.'],
      ),
      3: L(
        ['CUSUM en EWMA gebruiken en lezen: geheugen voor kleine verschuivingen, de rol van λ en het dateren van een verschuiving.'],
        ['Use and read CUSUM and EWMA: memory for small shifts, the role of λ and dating a shift.'],
        ['Denken dat een grote λ meer geheugen geeft.', 'Een CUSUM-signaal alleen zien als het punt waar het gebeurde.', 'Denken dat een EWMA geen doelwaarde nodig heeft.'],
        ['Thinking a large λ gives more memory.', 'Seeing a CUSUM signal only as the point where it happened.', 'Thinking an EWMA needs no target.'],
      ),
      4: L(
        ['Kaarten inrichten voor kleine series en automatische data: gestandaardiseerde afwijkingen en de correctie van de regelaar als signaal.'],
        ['Set up charts for short runs and automatic data: standardised deviations and the controller’s correction as the signal.'],
        ['Dezelfde afwijking in millimeters even zwaar laten wegen voor een strak en een los artikel.', 'Een vlakke productkaart zien als bewijs dat een proces met een regelaar beheerst is.', 'De regelaar uitzetten in plaats van zijn correctie te volgen.'],
        ['Weighing the same deviation in millimetres equally for a tight and a loose part.', 'Seeing a flat product chart as proof that a process with a controller is in control.', 'Switching the controller off instead of following its correction.'],
      ),
    },
    capability: {
      1: L(
        ['Een capability-rapport lezen: verwachte tegenover waargenomen ppm, centrering en welke vragen vóór elk getal komen.'],
        ['Read a capability report: expected against observed ppm, centring, and which questions come before any number.'],
        ['Nul waargenomen stuks zien als weerlegging van wat de kromme voorspelt.', 'Eerst de spreiding verkleinen terwijl het gemiddelde naast het midden zit.', 'Een tweede softwarepakket vragen in plaats van de regelkaart.'],
        ['Seeing zero observed parts as refuting what the curve predicts.', 'Tightening the spread first while the mean sits off-centre.', 'Asking for a second software package instead of the control chart.'],
      ),
      2: L(
        ['Cpk en Ppk gebruiken: welke index bij welke eis hoort, en wat een verschil tussen de twee en signalen op de kaart betekenen.'],
        ['Use Cpk and Ppk: which index goes with which requirement, and what a gap between the two and signals on the chart mean.'],
        ['Een hoge Cpk zien als voldoen aan een Ppk-eis.', 'Metingen weglaten om een doel te halen.', 'Gelijke indexen zien als bewijs dat een proces stabiel is, ook met signalen op de kaart.'],
        ['Seeing a high Cpk as meeting a Ppk requirement.', 'Removing readings to reach a target.', 'Seeing equal indices as proof of stability, even with signals on the chart.'],
      ),
      3: L(
        ['Niet-normale data beoordelen: de kansplot lezen, een transformatie of fit controleren en verre staarten niet overschatten.'],
        ['Judge non-normal data: read the probability plot, check a transformation or fit, and not overrate far tails.'],
        ['Denken dat het midden van de data de ppm-schatting bepaalt.', 'Een gehaalde normaliteitstoets zien als genoeg controle.', 'De gunstigste van twee fits kiezen.'],
        ['Thinking the middle of the data decides the ppm estimate.', 'Seeing a passed normality test as enough of a check.', 'Picking the more favourable of two fits.'],
      ),
      4: L(
        ['Capability-eisen beoordelen en erover onderhandelen: sigmalabels, Cpm en de afweging tussen kosten en een afgesproken plan.'],
        ['Judge and negotiate capability requirements: sigma labels, Cpm and the trade-off between cost and an agreed plan.'],
        ['Six sigma gelijkstellen aan Ppk 1,5 ook bij een proces dat weinig verloopt.', 'Cp of Pp gebruiken waar afstand tot het doel geld kost.', 'Een eis halen met een flatteuze korte studie of bijgesneden data.'],
        ['Equating six sigma with Ppk 1.5 even for a process that drifts little.', 'Using Cp or Pp where distance from target costs money.', 'Meeting a requirement with a flattering short study or trimmed data.'],
      ),
    },
    practice: {
      1: L(
        ['De meetfrequentie afwegen tegen verdachte stuks: veel kleine controles boven weinig grote, en eerder signaal van procesparameters.'],
        ['Weigh the sampling frequency against suspect parts: many small checks over few large ones, and earlier warning from process parameters.'],
        ['Denken dat een grotere steekproef per dienst even snel problemen vindt als vaker meten.', 'Een klacht van de klant zien als een gewone controle.', 'Alleen naar het aantal gemeten stuks kijken, niet naar de tijd ertussen.'],
        ['Thinking a larger sample per shift finds problems as fast as measuring more often.', 'Treating a customer complaint as an ordinary check.', 'Looking at the number of parts measured, not the time between checks.'],
      ),
      2: L(
        ['Overbijsturen herkennen en afspraken maken over bijstellen: planmatige slijtagecorrectie, filteren van automatische correcties en niet bijstellen op losse metingen.'],
        ['Recognise tampering and agree rules for adjusting: planned wear compensation, filtering automatic corrections and not adjusting on single readings.'],
        ['Bijstellen op alleen de zeldzame stukken buiten de spec onschuldig vinden.', 'Minder vaak bijstellen op losse metingen zien als de oplossing.', 'Een reactieplan dat opnieuw meet en doorgaat zien als reageren.'],
        ['Seeing adjustment on only the rare out-of-spec parts as harmless.', 'Seeing less frequent adjustment on single readings as the fix.', 'Seeing a reaction plan that re-measures and carries on as reacting.'],
      ),
      3: L(
        ['Patronen lezen en de oorzaak vinden: stap, trend, cyclus en losse oorzaak, ook in het meetsysteem, met het proceslogboek als houvast.'],
        ['Read patterns and find the cause: step, trend, cycle and one-off cause, also in the measurement system, with the process log as the anchor.'],
        ['Een stap alleen aan het proces toeschrijven en niet aan het meetmiddel of de meetwijze.', 'Een stap door een correctie van een operator zien als een echte procesverschuiving.', 'Een losse oorzaak behandelen als een verandering in het hele proces.'],
        ['Attributing a step to the process only and not to the gauge or the way of measuring.', 'Seeing a step caused by an operator’s correction as a real process shift.', 'Treating a one-off cause as a change in the whole process.'],
      ),
      4: L(
        ['Een SPC-programma leiden: terugkerende oorzaken uit de signaalnotities halen en kaarten kiezen op risico, niet op gemak.'],
        ['Run an SPC programme: remove repeat causes found in the signal notes and choose charts on risk, not on convenience.'],
        ['Een hoge reactiegraad met volledige notities zien als bewijs dat niets hoeft te veranderen.', 'Terugkerende meetmiddelsignalen uit de telling halen.', 'Kaarten kiezen waar de data al beschikbaar is of waar al gemeten wordt.'],
        ['Seeing a high reaction rate with complete notes as proof that nothing needs to change.', 'Dropping repeat gauge signals from the count.', 'Choosing charts where the data are already available or where measuring already happens.'],
      ),
    },
  },
};
