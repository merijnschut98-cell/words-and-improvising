// Blueprint eng.drawings: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// Engineering rule (Merijn, 7 Dec): how it works and how to spar with engineers, not how to calculate; at most 2 basic one-step calculation items.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'eng.drawings',
  topics: {
    draw: {
      1: L(
        ["Een doorsnede, een detail en de projectie lezen in een tekening die je nog niet zag, zonder te meten."],
        ["Read a section, a detail and the projection on a drawing not seen before, without measuring."],
        ["Een wit vlak in een gearceerde doorsnede als zachter materiaal zien.","Verschillende aanzichtindeling lezen als verschil in ontwerp.","Maten uit het isometrische plaatje halen."],
        ["Seeing a white area in a hatched section as softer material.","Reading a different layout of views as a difference in design.","Taking dimensions from the isometric picture."],
      ),
      2: L(
        ["Lijnsoorten, onderdelenlijst en algemene opmerkingen toepassen op een samenstelling om te bepalen wat gemaakt of ingekocht wordt."],
        ["Apply line types, the parts list and general notes to an assembly to decide what is made and what is bought."],
        ["Een uiterste stand van een bewegend deel als extra onderdeel zien.","Een normdeel een eigen tekening geven.","Een algemene opmerking boven een lokale opmerking zetten."],
        ["Seeing the far position of a moving part as an extra part.","Giving a standard part its own drawing.","Putting a general note above a local note."],
      ),
      3: L(
        ["Ruwheidssymbolen en hun kosten lezen en de functie van een eis bevragen."],
        ["Read surface symbols and their cost, and question the function behind a requirement."],
        ["Een gewoon vinkje met een Ra-waarde lezen als 'moet verspaand worden'.","Een fijne ruwheid als vanzelfsprekend zien.","De vraag naar de functie overslaan en het symbool alleen controleren."],
        ["Reading a plain tick with an Ra value as 'must be machined'.","Treating a very fine roughness as a given.","Skipping the question about function and only checking the symbol."],
      ),
      4: L(
        ["De gevolgen van een revisie zonder nieuw nummer en van een onduidelijke master doorzien."],
        ["See the consequences of a revision without a new number and of an unclear master."],
        ["Een niet-uitwisselbaar deel onder hetzelfde nummer laten.","Gokken welke bron de master is.","Aannemen dat het 3D-model altijd leidend is."],
        ["Leaving a non-interchangeable part under the same number.","Guessing which source is the master.","Assuming the 3D model always rules."],
      ),
    },
    tol: {
      1: L(
        ["Maten, eenzijdige toleranties en referentiematen lezen en weten waar de algemene tolerantie vandaan komt."],
        ["Read dimensions, one-sided tolerances and reference dimensions, and know where the general tolerance comes from."],
        ["Een eenzijdige tolerantie als ± lezen.","Een maat tussen haakjes laten controleren.","Een ontbrekende algemene tolerantie zelf invullen."],
        ["Reading a one-sided tolerance as ±.","Having a bracketed dimension inspected.","Filling in a missing general tolerance yourself."],
      ),
      2: L(
        ["Referenties, bonustolerantie en wat een ±-tolerantie niet begrenst toepassen op een onderdeel."],
        ["Apply datums, bonus tolerance and what a ± tolerance does not control to a part."],
        ["Een extra aanslag op de mal als nauwkeuriger zien.","Een maattolerantie ook voor vorm of stand laten gelden.","De gatlogica op een pen toepassen: denken dat een kleinere pen minder afwijking mag hebben."],
        ["Seeing an extra stop on the fixture as more accurate.","Letting a size tolerance cover form or orientation.","Applying hole logic to a pin: thinking a smaller pin may have less deviation."],
      ),
      3: L(
        ["Het juiste GD&T-symbool of de juiste toevoeging kiezen bij een eis."],
        ["Choose the right GD&T symbol or modifier for a requirement."],
        ["Ⓜ gebruiken om een wanddikte te beschermen.","Vlakheid of slag met een positietolerantie verwarren.","Een profieltolerantie zonder referenties de plaats laten vastleggen."],
        ["Using Ⓜ to protect a wall thickness.","Confusing flatness or runout with a position tolerance.","Letting a profile without datums fix the location."],
      ),
      4: L(
        ["Een meetverschil tussen kaliber en CMM verklaren en de beslisregel met meetonzekerheid toepassen."],
        ["Explain a measuring difference between gauge and CMM and apply the decision rule with measurement uncertainty."],
        ["Een meting onder de grens zonder onzekerheid als bewijs nemen.","Opnieuw meten tot er een mooie waarde verschijnt.","Normale correcties als oorzaak van een verschil zien."],
        ["Taking a reading below the limit as proof without uncertainty.","Measuring again until a good reading shows up.","Seeing normal corrections as the cause of a difference."],
      ),
    },
    schematics: {
      1: L(
        ["Een stukje P&ID lezen: tags, lijnsoorten en klepsymbolen, en weten wat het wel en niet toont."],
        ["Read a piece of P&ID: tags, line types and valve symbols, and know what it does and does not show."],
        ["Een regelaar met een aanwijzer of een veiligheidsklep verwarren.","Lengtes of tracé uit een P&ID halen.","Een tagletter verkeerd lezen, zoals A of S voor een regelaar aanzien."],
        ["Mixing up a controller with an indicator or a safety valve.","Taking lengths or routes from a P&ID.","Misreading a tag letter, such as taking A or S for a controller."],
      ),
      2: L(
        ["Onderscheid maken tussen een procesinterlock en een veiligheidsfunctie en een vastzittende stap diagnosticeren."],
        ["Tell a process interlock from a safety function and diagnose a hanging sequence step."],
        ["Een veiligheidssignaal op een gewone PLC-ingang laten lopen.","Elke wijziging in een robotcel als gewone wijziging zien.","Een hangende stap als vastgelopen PLC lezen."],
        ["Running a safety signal through a normal PLC input.","Seeing every change in a robot cell as an ordinary change.","Reading a hanging step as a crashed PLC."],
      ),
      3: L(
        ["Een contactnummering en een start-stopschakeling lezen en een fout herleiden naar het schema."],
        ["Read contact numbering and a start-stop circuit and trace a fault to the schematic."],
        ["Een contact 31-32 als maakcontact zien.","De zelfhouding vergeten bij een motor die alleen draait zolang start ingedrukt is.","De fout bij het thermisch relais zoeken terwijl dat in orde is."],
        ["Seeing a 31-32 contact as a make contact.","Forgetting the self-holding for a motor that runs only while start is held.","Looking at the overload relay when it is fine."],
      ),
      4: L(
        ["De C&E-matrix en faalstanden naast de logica lezen en een wijziging beoordelen."],
        ["Read the C&E matrix and fail positions next to the logic and judge a change."],
        ["Een matrix die afwijkt van de logica als samenvatting zien.","Elke klep dezelfde faalstand geven voor consistentie.","Een extra beveiligingsactie zonder review accepteren."],
        ["Seeing a matrix that differs from the logic as a summary.","Giving every valve the same fail position for consistency.","Accepting an extra trip action without review."],
      ),
    },
    control: {
      1: L(
        ["SP, PV en OP op het regelaarvenster lezen en open en gesloten regeling en vertraging in een nieuwe situatie duiden."],
        ["Read SP, PV and OP on the faceplate and interpret open and closed loop and delay in a new situation."],
        ["Een rustige uitgang lezen als een bevroren sensor.","Hand-stand als gesloten regeling zien.","Meer versterking als oplossing voor een lange vertraging zien."],
        ["Reading a steady output as a frozen sensor.","Seeing manual mode as closed loop.","Seeing more gain as the cure for a long delay."],
      ),
      2: L(
        ["De werking van P, I en D en windup herkennen op een trend, en kiezen wat een probleem oplost."],
        ["Recognise the effect of P, I and D and windup on a trend, and choose what fixes a problem."],
        ["Een trage kring als kapot zien.","Differentiërende actie aanzetten om een trillend signaal te kalmeren.","De oorzaak van doorschot na een lange uitval niet in de I-term zoeken."],
        ["Seeing a sluggish loop as broken.","Switching on derivative action to calm a jittery signal.","Not looking for the cause of overshoot after a long outage in the I term."],
      ),
      3: L(
        ["Beoordelen of een staptest te vertrouwen is en bij lambda-tuning een haalbaar doel kiezen."],
        ["Judge whether a bump test can be trusted and choose a feasible target in lambda tuning."],
        ["Een staptest met drift als schoon resultaat gebruiken.","Lambda korter kiezen dan de dode tijd om een snelle kring te krijgen.","Lambda gelijkstellen aan de tijdconstante als enige juiste waarde."],
        ["Using a bump test with drift as a clean result.","Choosing lambda shorter than the dead time to get a fast loop.","Setting lambda equal to the time constant as the only right value."],
      ),
      4: L(
        ["Kringen rangschikken op waarde en een patroon van slingerende kringen terugvoeren op een bron."],
        ["Rank loops by value and trace a pattern of swinging loops back to a source."],
        ["Eerst het grootste aantal kringen oplossen.","Alle kringen met dezelfde instellingen inregelen.","Een gelijk slingeren aan een gedeelde historian toeschrijven."],
        ["Fixing the largest number of loops first.","Retuning all loops with the same settings.","Blaming a shared historian for the same swing."],
      ),
    },
  },
};
