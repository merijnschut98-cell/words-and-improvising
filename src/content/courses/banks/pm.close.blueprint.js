// Blueprint pm.close: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// DMAIC: the module is the second half of Control (the proven result, the closure decision, the retrospective at the end of Control, the closing report from Define to Control).
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'pm.close',
  topics: {
    proof: {
      1: L(
        ['Een nulmeting herkennen als de prestatie vóór de verandering met dezelfde definitie en ruis scheiden van effect.'],
        ['Recognise a baseline as the performance before the change with the same definition, and separate noise from effect.'],
        ['Een daling na de verandering bewijst dat het project werkt', 'De definitie mag onderweg veranderen als de nameting dat beter uitkomt', 'Een kortere periode na de verandering is genoeg als de daling groot is', 'Een vergelijkingsgroep lost een verschil in telregel op'],
        ['A drop after the change proves the project works', 'The definition may change along the way if that suits the after-measurement', 'A shorter period after the change is enough if the drop is large', 'A comparison group solves a difference in counting rule'],
      ),
      2: L(
        ['De mediaan bepalen, ook bij een even aantal, en de regels van een run chart toepassen.', 'Punten op de mediaan overslaan en een verschuiving tellen.'],
        ['Find the median, also for an even number of values, and apply the run chart rules.', 'Skip points on the median and count a shift.'],
        ['Het punt op de mediaan breekt de reeks', 'Vijf dalende punten zijn een verschuiving', 'Voor een verschuiving heb je minstens tien punten nodig', 'Het gemiddelde van de weken erna onder de oude mediaan is bewijs'],
        ['A point on the median breaks the run', 'Five falling points are a shift', 'A shift needs at least ten points', 'The average of the weeks after below the old median is proof'],
      ),
      3: L(
        ['Het effect schatten met verschil-in-verschillen en de parallelle trend controleren.', 'Normaliseren per eenheid als het volume veranderde en het aandachtseffect meenemen.'],
        ['Estimate the effect with difference-in-differences and check the parallel trend.', 'Normalise per unit when the volume changed and allow for the attention effect.'],
        ['De daling op je eigen lijn is het effect van het project', 'Het volume in een voetnoot noemen is genoeg', 'Een langere periode middelt een afwijkende vergelijkingslijn weg', 'Na de afsluiting hoef je niet meer te meten als de nameting duidelijk is'],
        ['The drop on your own line is the effect of the project', 'Mentioning the volume in a footnote is enough', 'A longer period averages out a deviating comparison line', 'After closing you need not measure again if the after-measurement is clear'],
      ),
      4: L(
        ['Een jaarbedrag opbouwen: netto, eenmalig en terugkerend gescheiden, met aanloop en bandbreedte.', 'Een claim verdedigen tegenover een kritische controller.'],
        ['Build a yearly amount: net, one-off and recurring kept apart, with ramp-up and a range.', 'Defend a claim in front of a critical controller.'],
        ['Tien weken effect maal 52 is het jaarbedrag', 'Eenmalige voorraadwinst en jaarlijkse besparing tel je bij elkaar op', 'Bruto melden is eerlijker dan netto', 'Een schijnzeker bedrag overtuigt beter dan een bandbreedte'],
        ['Ten weeks of effect times 52 is the yearly amount', 'You add one-off stock gain and yearly savings together', 'Reporting gross is more honest than net', 'A falsely certain amount convinces better than a range'],
      ),
    },
    closure: {
      1: L(
        ['Weten dat acceptatiecriteria vooraf in de projectopdracht staan en dat de sponsor tekent.', 'Een openpuntenlijst met eigenaar en datum herkennen.'],
        ['Know that acceptance criteria are agreed up front in the charter and that the sponsor signs.', 'Recognise an open points list with owner and date.'],
        ['Acceptatiecriteria spreek je aan het eind af, als je weet wat er bereikt is', 'Een project eindigt vanzelf op de einddatum in de offerte', 'Open punten horen bij het project en niet bij de lijn', 'De controller of de projectleider tekent het project af'],
        ['You agree acceptance criteria at the end, when you know what was achieved', 'A project ends by itself on the end date in the quote', 'Open points belong to the project, not to the line', 'The controller or the project manager signs the project off'],
      ),
      2: L(
        ['De afsluitchecklist doorlopen: urencode, eindfactuur, archief, persoonsgegevens en toegang.', 'De eindfactuur berekenen uit de laatste termijn en de goedgekeurde wijzigingen.'],
        ['Work through the close-out checklist: time code, final invoice, archive, personal data and access.', 'Calculate the final invoice from the last instalment and the approved changes.'],
        ['De urencode kan open blijven tot de eindfactuur is betaald', 'Het archief hoort op je eigen laptop of in je eigen bureau', 'Alle stukken, ook persoonsgegevens, bewaar je zeven jaar', 'Toegang trekt IT na een tijdje vanzelf in'],
        ['The time code can stay open until the final invoice is paid', 'The archive belongs on your own laptop or in your own firm', 'You keep all records, personal data too, for seven years', 'IT withdraws access by itself after a while'],
      ),
      3: L(
        ['Na een stopbesluit eerst de balans opmaken en een veilig stoppunt kiezen.', 'Verzonken kosten niet laten sturen en de beëindigingsclausule gebruiken.'],
        ['After a stop decision take stock first and choose a safe stopping point.', 'Keep sunk costs from steering and use the early termination clause.'],
        ['Twee werkwijzen naast elkaar laten bestaan is een goede tussenstand', 'Afmaken omdat de helft al betaald is', 'De toestand bij de laatste gefactureerde mijlpaal is een veilig stoppunt', 'Wat de klant betaalt staat in de projectopdracht of de businesscase'],
        ['Letting two ways of working exist side by side is a good interim state', 'Finishing because half is already paid for', 'The state at the last invoiced milestone is a safe stopping point', 'What the client pays is in the charter or the business case'],
      ),
      4: L(
        ['Registers overdragen: besluitenlijst naar het archief, restrisico’s met een eigenaar naar de lijn.', 'Weten dat de stuurgroep op voorstel van de projectleider het sluitingsbesluit neemt.'],
        ['Hand over the registers: decision log to the archive, residual risks with an owner to the line.', 'Know that the steering group takes the closure decision on the project manager’s proposal.'],
        ['De projectleider sluit het project af zodra de checklist klaar is', 'Het risicoregister mag met het project stoppen', 'Een restrisico vervalt als de maatregel is genomen', 'Open risico’s noem je in het eindrapport zonder eigenaar'],
        ['The project manager closes the project once the checklist is done', 'The risk register may stop with the project', 'A residual risk lapses once the measure has been taken', 'You mention open risks in the closing report without an owner'],
      ),
    },
    learn: {
      1: L(
        ['Psychologische veiligheid herkennen als voorwaarde en de drie vragen van de simpele terugblik kennen.', 'Een terugblik veilig maken als leider.'],
        ['Recognise psychological safety as the condition and know the three questions of the simple retrospective.', 'Make a retrospective safe as the leader.'],
        ['Een sponsor die opent laat het belang zien', 'Eerst het projectverslag voorlezen zodat iedereen dezelfde feiten kent', 'Lessons learned-documenten worden bij het volgende project opgehaald', 'Met een lijst vooraf opgeschreven lessen laat je de groep reageren'],
        ['A sponsor who opens shows the importance', 'Read out the project report first so everyone has the same facts', 'Lessons learned documents are fetched at the next project', 'With a list of lessons written beforehand you let the group react'],
      ),
      2: L(
        ['Reflecteren op je eigen aandeel en feedback vragen met een concrete vraag.', 'Een casus op één A4 opbouwen.'],
        ['Reflect on your own part and ask for feedback with a concrete question.', 'Build a case history on one page.'],
        ['Een algemene feedbackvraag geeft het nuttigste antwoord', 'Uitleggen waarom het zo ging helpt de ander de feedback begrijpen', 'Vertrouwelijke klantdata hoort in je casus', 'Een formulier of de eindpresentatie levert eerlijkere feedback op'],
        ['A general feedback question gets the most useful answer', 'Explaining why it went that way helps the other understand the feedback', 'Confidential client data belongs in your case history', 'A form or the closing presentation gives more honest feedback'],
      ),
      3: L(
        ['Een terugblik ontwerpen met de vijf fases van Derby en Larsen, de tijdverdeling en ROTI.', 'Stippenstemmen en de 4L kiezen en aanpassen aan spanning.'],
        ['Design a retrospective with the five phases of Derby and Larsen, the time split and ROTI.', 'Choose dot voting and the 4Ls and adapt them to tension.'],
        ['Verhalen verzamelen krijgt de meeste tijd, besluiten komt vanzelf', 'Stippenstemmen meten de tevredenheid over de sessie', 'Beide groepen apart laten terugblikken lost spanning op', 'De 4L staat voor goed, fout, veranderen en wie'],
        ['Collecting stories gets most of the time, deciding follows by itself', 'Dot voting measures satisfaction with the session', 'Letting both groups look back separately solves tension', 'The 4Ls stand for good, wrong, change and who'],
      ),
      4: L(
        ['Enkele- en dubbele-lusleren onderscheiden en lessen inbouwen in sjablonen en checklists.', 'Verhalen gebruiken om lessen te laten reizen.'],
        ['Tell single-loop from double-loop learning and build lessons into templates and checklists.', 'Use stories to make lessons travel.'],
        ['Een betere zoekfunctie lost een ongebruikte kennisbank op', 'Een regel in het sjabloon is dubbele-lusleren', 'Alle vijftien lessen in het rapport zetten', 'Een nieuwsbrief of mail brengt de les bij het volgende team'],
        ['A better search function solves an unused knowledge base', 'A rule in the template is double-loop learning', 'Put all fifteen lessons in the report', 'A newsletter or e-mail brings the lesson to the next team'],
      ),
    },
    client: {
      1: L(
        ['Weten wat op het A4 van een eindrapport staat en wat in een bijlage.', 'De piramide van Minto en antwoord eerst herkennen.'],
        ['Know what goes on the one page of a closing report and what in an appendix.', 'Recognise Minto’s pyramid and answer first.'],
        ['De projectgeschiedenis en alle analyses horen op het A4', 'Een eindpresentatie begint met achtergrond en aanpak', 'Het detail staat op de eerste slide', 'Een bedankje opent de presentatie'],
        ['The project history and all analyses belong on the one page', 'A closing presentation starts with background and approach', 'The detail goes on the first slide', 'A thank-you opens the presentation'],
      ),
      2: L(
        ['Follow-ups plannen na één, drie en zes maanden en nuttig blijven zonder te verkopen.', 'Helpen en verkopen onderscheiden.'],
        ['Plan follow-ups at one, three and six months and stay useful without selling.', 'Tell helping from selling.'],
        ['Een verkoopmail of maandelijks bellen om werk houdt het contact warm', 'Wachten tot de klant belt is netjes', 'Een voorstel is hulp als je het probleem noemt', 'Koude acquisitie levert de meeste opdrachten'],
        ['A sales e-mail or phoning monthly for work keeps the contact warm', 'Waiting until the client calls is polite', 'A proposal is help if you name the problem', 'Cold calling brings most assignments'],
      ),
      3: L(
        ['De Net Promoter Score berekenen en lezen wat een 8 betekent.', 'Een evaluatie en een verkoopgesprek gescheiden houden en de lus sluiten.'],
        ['Calculate the Net Promoter Score and read what an 8 means.', 'Keep an evaluation and a sales conversation apart and close the loop.'],
        ['Een 8 telt als promotor of als criticus', 'Met twaalf klanten is de NPS nauwkeurig genoeg om te vergelijken', 'Meteen een voorstel schetsen als de klant over een volgend probleem begint', 'Een klantcase vraagt geen schriftelijke toestemming'],
        ['An 8 counts as a promoter or a detractor', 'With twelve clients the NPS is accurate enough to compare', 'Sketch a proposal at once when the client raises a next problem', 'A client case needs no written permission'],
      ),
      4: L(
        ['Afhankelijkheid herkennen en kiezen tussen verlengen, opnieuw beginnen en beëindigen.', 'Een belangenconflict openlijk behandelen.'],
        ['Recognise dependency and choose between extension, recycle and termination.', 'Handle a conflict of interest openly.'],
        ['Een verlenging is goed voor klant en bureau', 'Een belangenconflict hoef je niet te noemen', 'Het advies door een collega laten geven lost het conflict op', 'Kritische vragen van de klant tonen afhankelijkheid'],
        ['An extension is good for client and firm', 'You need not mention a conflict of interest', 'Letting a colleague give the advice solves the conflict', 'Critical questions from the client show dependency'],
      ),
    },
  },
};
