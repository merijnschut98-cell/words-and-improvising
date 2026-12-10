// Blueprint eng.improve: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// Engineering rule (Merijn, 7 Dec): how it works and how to spar with engineers, not how to calculate; no calculation items in this bank.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'eng.improve',
  topics: {
    cause: {
      1: L(
        ['Een 5-keer-waaromketen opbouwen en beoordelen: elk antwoord is gecheckt, voegt informatie toe en klopt achterstevoren gelezen.'],
        ['Build and judge a 5-whys chain: every answer is checked, adds information and holds when read backwards.'],
        ['Een antwoord dat het probleem herhaalt of een gok is als stevig zien.', 'Een oplossing in de vorm van een oorzaak opschrijven.', 'Denken dat de volgorde van de antwoorden er niet toe doet.'],
        ['Seeing an answer that repeats the problem, or a guess, as solid.', 'Writing a solution as if it were a cause.', 'Thinking the order of the answers does not matter.'],
      ),
      2: L(
        ['Zien dat een enkele keten bijdragende oorzaken en de ontsnapping mist, en dat feiten de kandidaten van de visgraat versmallen.'],
        ['See that a single chain misses contributing causes and the escape, and that facts narrow the candidates of a fishbone.'],
        ['Een gehalveerd probleem als opgelost zien of dezelfde hendel verder indraaien.', 'Een tweede keten over de controles zien als iets voor een andere les.', 'Een kandidaat-oorzaak als bewezen zien zodra hij op de visgraat staat.'],
        ['Seeing a halved problem as solved, or pushing the same lever further.', 'Seeing a second chain on the checks as something for another topic.', 'Seeing a candidate cause as proven once it is on the fishbone.'],
      ),
      3: L(
        ['Een theorie toetsen aan elke ‘is’ en ‘is niet’, onderscheiden herkennen en zien wanneer een is-niet niets zegt.'],
        ['Test a theory against every ‘is’ and ‘is not’, recognise distinctions and see when an is-not says nothing.'],
        ['Een theorie kiezen die het defect verklaart maar niet waar het ontbreekt.', 'Wat aan beide kanten gelijk is zien als onderscheid.', 'Een is-niet met bijna geen volume als sterk bewijs zien.'],
        ['Choosing a theory that explains the defect but not where it is absent.', 'Seeing what is equal on both sides as a distinction.', 'Seeing an is-not with almost no volume as strong evidence.'],
      ),
      4: L(
        ['Bepalen wat een fix echt bewijst als er tegelijk iets anders veranderde, en het weglekpunt vinden dichtbij de oorzaak.'],
        ['Decide what a fix really proves when something else changed at the same time, and find the escape point near the cause.'],
        ['Een daling na twee veranderingen aan één van beide toeschrijven.', 'Langer kijken zien als manier om onduidelijkheid weg te nemen.', 'Het weglekpunt leggen bij de eindtest of bij de klant.'],
        ['Crediting one of two changes for a drop that followed both.', 'Seeing longer watching as a way to remove the ambiguity.', 'Placing the escape point at the end test or at the customer.'],
      ),
    },
    facts: {
      1: L(
        ['Een bevinding van de vloer scheiden in verteld, geteld, gezien en indruk, en weten wat je eerst met het echte deel doet.'],
        ['Separate floor findings into told, counted, seen and impression, and know what to do first with the actual part.'],
        ['Wat een ervaren iemand zegt als feit noteren.', 'Eerst een lab laten zoeken naar wat het verslag al aanneemt.', 'Verhalen van operators afwachten voordat je de delen bekijkt.'],
        ['Writing down what an experienced person says as fact.', 'Letting a lab look first for what the report already assumes.', 'Waiting for the operators’ stories before looking at the parts.'],
      ),
      2: L(
        ['Een groot probleem met data opknippen tot een stuk met een doel, ook als de data nog niet te splitsen is of kosten anders wegen dan aantallen.'],
        ['Break a big problem down with data to a piece with a target, also when the data cannot yet be split or cost weighs differently from count.'],
        ['Een doel opschrijven als actie of zonder getal en datum.', 'Een sessie over het hele getal starten omdat de data niet te splitsen is.', 'Alleen op aantal kiezen of alleen op kosten zonder de ander te checken.'],
        ['Writing a target as an action, or without a number and date.', 'Starting a session on the whole figure because the data cannot be split.', 'Choosing on count alone or cost alone without checking the other.'],
      ),
      3: L(
        ['Meetfout en normale variatie meenemen voordat je een verandering beoordeelt: reproduceerbaarheid, een gelijktijdige verandering en zeldzame defecten.'],
        ['Take measurement error and normal variation into account before judging a change: reproducibility, a simultaneous change and rare defects.'],
        ['Verschil tussen mensen aan het meetmiddel wijten.', 'Een lange reeks als bewijs zien terwijl de mix ook veranderde.', 'Nul defecten in een kleine steekproef als bewijs zien, of denken dat zorgvuldigheid de steekproef vervangt.'],
        ['Blaming the gauge for a difference between people.', 'Seeing a long run as proof when the mix changed too.', 'Seeing zero defects in a small sample as proof, or thinking care replaces sample size.'],
      ),
      4: L(
        ['Een interactie herkennen in tegengestelde effecten en een proefopzet kiezen die veel factoren binnen een budget screent.'],
        ['Recognise an interaction in opposing effects and choose a design that screens many factors within a budget.'],
        ['Effecten die elkaar opheffen zien als bewijs dat een factor weg kan.', 'Eén factor tegelijk of vooraf twee factoren vertrouwen zien als een screening.', 'Een volledig ontwerp kiezen dat niet in het budget past.'],
        ['Seeing effects that cancel as proof that a factor can go.', 'Seeing one factor at a time, or trusting two factors in advance, as a screen.', 'Choosing a full design that does not fit the budget.'],
      ),
    },
    a3: {
      1: L(
        ['Een voorspelling opschrijven vóór de proef, een resultaat dat afwijkt van de voorspelling lezen als informatie, een proef klein houden en na een gehaalde voorspelling standaardiseren en delen.'],
        ['Write a prediction before the trial, read a result that differs from the prediction as information, keep a trial small and, once the prediction is met, standardise and share.'],
        ['Een wens of een conclusie zien als hypothese.', 'Een resultaat beter dan voorspeld meteen standaardiseren.', 'Alle lijnen tegelijk omzetten om het in de maandcijfers te zien.', 'Een gehaalde voorspelling archiveren zonder standaard en zonder het te delen met vergelijkbare lijnen.'],
        ['Seeing a wish or a conclusion as a hypothesis.', 'Standardising at once a result better than predicted.', 'Switching all lines at once to see it in the monthly figures.', 'Filing a met prediction with no standard and no sharing with similar lines.'],
      ),
      2: L(
        ['Beoordelen wat in het vak huidige situatie hoort en wat een A3 die achteraf is geschreven wel en niet doet.'],
        ['Judge what belongs in the current-condition box and what an A3 written afterwards does and does not do.'],
        ['Een volledig logboek of een fabrieksrapport als huidige situatie zien.', 'Denken dat de volgorde van schrijven niets uitmaakt.', 'Een achteraf geschreven A3 afwijzen omdat de analyse verzonnen zou zijn.', 'Nette, volledige vellen zien als bewijs dat de eigenaren goed nadachten.'],
        ['Seeing a full log or a plant report as the current condition.', 'Thinking the order of writing makes no difference.', 'Rejecting an A3 written afterwards because the analysis must be invented.', 'Seeing neat, complete sheets as proof that the owners thought hard.'],
      ),
      3: L(
        ['Zwakke regels in een concept-8D aanwijzen en de juiste vraag koppelen, en eerlijk omgaan met een termijn van de klant.'],
        ['Point out weak lines in a draft 8D, link the right question, and deal honestly with a customer deadline.'],
        ['Meer inspectie of een herinnering zien als blijvende maatregel.', 'Een door het team vastgestelde oorzaak als bewezen zien.', 'Een onbewezen oorzaak als bevestigd sturen om de termijn te halen.', 'Een 8D-team van alleen kwaliteitsmensen, of een D2 zonder cijfers, goed genoeg vinden.', 'Valideren met dezelfde test die het defect miste.'],
        ['Seeing more inspection or a reminder as a permanent action.', 'Seeing a cause fixed by the team as proven.', 'Sending an unproven cause as confirmed to meet the deadline.', 'Accepting an 8D team of quality people only, or a D2 without numbers.', 'Validating with the same test that missed the defect.'],
      ),
      4: L(
        ['Catchball gebruiken bij een doel van bovenaf en bepalen hoe een eigenaar zonder zeggenschap instemming verdient.'],
        ['Use catchball for a target from above and decide how an owner without authority earns agreement.'],
        ['Het doel herhalen of gelijk over diensten verdelen als catchball zien.', 'Een bevel van de stuurgroep zien als manier om instemming te krijgen.', 'De scope beperken of het vak door de afdeling laten schrijven.', 'Een bezwaar van de andere afdeling (‘goede reden’) zien als weerstand in plaats van als informatie.'],
        ['Seeing repeating the target or splitting it evenly over shifts as catchball.', 'Seeing an order from the steering group as a way to get agreement.', 'Narrowing the scope or letting the department write the box.', 'Seeing the other department’s objection (‘good reasons’) as resistance rather than information.'],
      ),
    },
    kaizen: {
      1: L(
        ['Een kaizen-event afbakenen op één gebied met een doel uit data, en een andon-trekking als dagelijkse kaizen afhandelen.'],
        ['Scope a kaizen event to one area with a target from data, and handle an andon pull as daily kaizen.'],
        ['Een event over een heel onderwerp in meer fabrieken tegelijk plannen.', 'Na een snelle fix stoppen zonder eigenaar voor de oorzaak.', 'Een verandering die werkt niet in het standaardwerk opnemen.'],
        ['Planning an event on a whole topic in several plants at once.', 'Stopping after a quick fix with no owner for the cause.', 'Not putting a change that works into the standard work.'],
      ),
      2: L(
        ['Op een waardestroomkaart een familie kiezen, trekken in plaats van duwen, en bevindingen koppelen aan verbeteringen.'],
        ['On a value stream map choose a family, pull instead of push, and link findings to improvements.'],
        ['Alle varianten of het product met de meeste klachten in kaart brengen.', 'Een fijner schema zien als oplossing voor duwen.', 'Een extra cel of alle voorraad in één keer weghalen als toekomstbeeld.'],
        ['Mapping all variants or the product with most complaints.', 'Seeing a finer schedule as a fix for push.', 'Adding a cell or removing all stock at once as the future state.'],
      ),
      3: L(
        ['Een sessie feitelijk houden: bewering, theorie en open vraag scheiden, vaktaal laten uitleggen en het ankereffect van een senior doorbreken.'],
        ['Keep a session factual: separate claim, theory and open question, have jargon explained and break the anchoring of a senior person.'],
        ['Een overtuiging als feit op het bord zetten.', 'Zwijgen of anderen laten instemmen als je iets niet begrijpt.', 'De senior eerst laten presenteren of een stemming houden over de oorzaak.'],
        ['Putting a conviction on the board as a fact.', 'Staying silent, or asking others to agree, when you do not understand.', 'Letting the senior present first or holding a vote on the cause.'],
      ),
      4: L(
        ['Een gebroken regel van Spear en Bowen herkennen in een symptoom en bepalen hoe events en dagelijkse kaizen elkaar aanvullen.'],
        ['Recognise a broken rule of Spear and Bowen in a symptom and decide how events and daily kaizen complement each other.'],
        ['Een symptoom aan de verkeerde regel koppelen.', 'Denken dat dagelijkse kaizen alleen een grote stap in een omstelling oplost.', 'De borden stoppen of alleen events blijven doen.'],
        ['Linking a symptom to the wrong rule.', 'Thinking daily kaizen alone solves a big step such as a changeover.', 'Stopping the boards or continuing with events only.'],
      ),
    },
  },
};
