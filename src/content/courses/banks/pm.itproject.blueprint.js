// Blueprint pm.itproject: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'pm.itproject',
  topics: {
    scope: {
      1: L(
        ['Een requirementregel beoordelen op de vraag of hij een behoefte of een vermomde oplossing is, en begrijpen waarom vage regels leveranciersprijzen uit elkaar laten lopen.'],
        ['Judge a requirement line on whether it is a need or a disguised solution, and see why vague lines make vendor prices drift apart.'],
        ['Een apparaat of schermwens zonder vraag naar de taak als requirement overnemen', 'Een regel schrappen omdat hij over hardware gaat', 'Denken dat een ID en een bron een oplossing al tot een behoefte maken', 'Prijsverschillen toeschrijven aan risicomarges of aan de producten in plaats van aan de leesbaarheid van de lijst'],
        ['Taking a device or screen wish over as a requirement without asking for the task', 'Deleting a line because it is about hardware', 'Thinking an ID and a source already turn a solution into a need', 'Blaming price differences on risk margins or on the products instead of on how the list can be read'],
      ),
      2: L(
        ['Regels met MoSCoW indelen op basis van wet, omweg en gemak, en een MVP herkennen als een dun maar compleet proces.', 'Met de 60%-vuistregel uitrekenen hoeveel Musts moeten verschuiven.'],
        ['Sort lines with MoSCoW on the basis of law, workaround and convenience, and recognise an MVP as a thin but complete process.', 'Use the 60 percent rule of thumb to work out how many Musts have to move.'],
        ['Een regel Must noemen omdat hij vervelend of ongemakkelijk is zonder dat de go-live ervan afhangt', 'Een Won’t have zien als een vergeten regel', 'Een MVP zien als één module tot in detail of een proces waarvan de laatste stappen ontbreken', 'De percentages van de vuistregel op de verkeerde grootheid toepassen'],
        ['Calling a line a Must because it is tiresome or inconvenient, though go-live does not depend on it', 'Seeing a Won’t have as a forgotten line', 'Seeing an MVP as one module in full detail or a process whose last steps are missing', 'Applying the percentages of the rule of thumb to the wrong quantity'],
      ),
      3: L(
        ['Voor een gat in de standaard kiezen tussen proces aanpassen, configuratie, extensie en maatwerk, met de kosten over de levensduur in het hoofd.', 'Uitleggen waarom een vaste koppeling van de leverancier updates beter overleeft dan eigen code.'],
        ['For a gap in the standard, choose between changing the process, configuration, an extension and customisation, with the lifetime cost in mind.', 'Explain why a vendor’s fixed interface survives updates better than own code.'],
        ['Eigen code bouwen omdat gebruikers precies willen wat ze vroegen', 'De werkwijze van gebruikers voor een veldvolgorde behandelen als een wettelijke eis', 'Denken dat de leverancier extensies op eigen kosten bouwt en test', 'Een deel van de behoefte via de roadmap van de leverancier oplossen in plaats van de go-live te regelen'],
        ['Building own code because users want exactly what they asked for', 'Treating a users’ preference for a field order as a legal demand', 'Thinking the vendor builds and tests extensions at its own cost', 'Solving part of the need through the vendor’s roadmap instead of arranging go-live'],
      ),
      4: L(
        ['Bij een vaste datum scopereserve aanwijzen met behulp van de traceability-matrix, en kiezen wat wel en niet kan meebewegen.'],
        ['With a fixed date, point out scope contingency with the help of the traceability matrix, and decide what can and cannot flex.'],
        ['Requirements zonder uitkomst meteen schrappen zonder te controleren op wettelijke plichten', 'Het besluit bij toeval laten vallen door ze als laatste te bouwen', 'Extra mensen laat in het project als oplossing voor achterstand', 'Regels van de toezichthouder of de wet behandelen als scopereserve'],
        ['Removing requirements without an outcome at once, without checking for legal duties', 'Letting the decision happen by accident by building them last', 'Adding people late in the project as the answer to a delay', 'Treating rules from the regulator or the law as scope contingency'],
      ),
    },
    vendor: {
      1: L(
        ['Taken verdelen over leverancier, implementatiepartner en eigen bedrijf, en zien dat een ondertekende verdeling vastlopers tussen contracten voorkomt.'],
        ['Divide tasks between vendor, implementation partner and the company itself, and see that a signed division prevents stalemates between contracts.'],
        ['Denken dat de partner of de leverancier de eigen keuzes en vrijmaken van mensen kan overnemen', 'Een hogere vaste prijs zien als oplossing voor onduidelijke verantwoordelijkheid', 'Meer overleg of een extra controleur zien als vervanging voor een duidelijke verdeling'],
        ['Thinking the partner or the vendor can take over the company’s own choices and freeing up of people', 'Seeing a higher fixed price as the answer to unclear responsibility', 'Seeing more meetings or an extra checker as a replacement for a clear division'],
      ),
      2: L(
        ['Een selectie eerlijk houden: een belofte op de roadmap niet scoren, gewichten niet achteraf aanpassen en de scores met de mensen van het werk vastleggen.'],
        ['Keep a selection honest: not score a roadmap promise, not change weights afterwards, and record scores with the people who do the work.'],
        ['Een halve score geven voor een toezegging op de roadmap', 'Een scenario weglaten omdat één leverancier het niet kan', 'Het gewicht aanpassen omdat de beheerder weet wat belangrijk is', 'Alleen op schriftelijke voorstellen scoren of op de eigen voorbeelddata van de leverancier'],
        ['Giving half a score for a promise on the roadmap', 'Leaving a scenario out because one vendor cannot do it', 'Adjusting the weight because the system administrator knows what matters', 'Scoring only from written proposals or on the vendor’s own sample data'],
      ),
      3: L(
        ['Vijf jaar aan kosten tegen elkaar afzetten, met het omslagpunt tussen abonnement en eigen installatie, en weten welke vragen bij een langere looptijd of één offertegetal horen.'],
        ['Set five years of cost against each other, with the break-even between subscription and own installation, and know which questions belong with a longer term or a single quote.'],
        ['Delen door het verkeerde jaarbedrag bij het omslagpunt', 'Een kortingspercentage beoordelen zonder naar exitkosten en indexatie te kijken', 'Om een korting of een vaste prijs vragen in plaats van een bandbreedte en uitsluitingen', 'Het aantal versies of andere klanten als belangrijkste vraag zien'],
        ['Dividing by the wrong yearly amount for the break-even', 'Judging a discount percentage without looking at exit costs and indexation', 'Asking for a discount or a fixed price instead of a range and exclusions', 'Seeing the number of versions or other customers as the main question'],
      ),
      4: L(
        ['Een exitclausule en een wijzigingsprocedure beoordelen op de details die ze bruikbaar maken: formaat, termijn, kosten, wissen, schatten en goedkeuren.'],
        ['Judge an exit clause and a change procedure on the details that make them usable: format, term, cost, deletion, estimating and approving.'],
        ['Een auditrecht, een maandelijkse export of een kortere looptijd zien als vervanging voor de ontbrekende details', 'Denken dat een vaste prijs ook alle wijzigingen omvat', 'Het besluit over wijzigingen bij een van de partijen leggen', 'Bij het eerste wijzigingsverzoek het hele project op nacalculatie zetten'],
        ['Seeing an audit right, a monthly export or a shorter term as a replacement for the missing details', 'Thinking a fixed price also covers all changes', 'Leaving the decision on changes to one of the parties', 'Switching the whole project to time and materials at the first change request'],
      ),
    },
    golive: {
      1: L(
        ['Een go-livemoment kiezen buiten de pieken en met ruimte om te wennen, en weten wat een gefaseerde start extra vraagt.'],
        ['Choose a go-live moment outside the peaks and with room to settle, and know what a phased start requires.'],
        ['Een moment vlak voor een piek kiezen omdat de zomer rustig lijkt', 'Het boekjaar of het begin van een semester laten bepalen', 'Denken dat het oude systeem bij de eerste vestiging al voor iedereen uitgaat', 'Een gezamenlijke training of een boekingsstop zien als antwoord op een gefaseerde start'],
        ['Picking a moment just before a peak because the summer looks quiet', 'Letting the budget year or the start of a semester decide', 'Thinking the old system is switched off for everyone at the first site', 'Seeing a joint training or a booking stop as the answer to a phased start'],
      ),
      2: L(
        ['Bepalen wat bij een migratie meegaat en wat achterblijft, en de opvolging van een proefmigratie in een verstandige volgorde zetten.'],
        ['Decide what goes along in a migration and what stays behind, and put the follow-up of a mock migration in a sensible order.'],
        ['Historie meenemen omdat het nieuwe systeem die zou nodig hebben', 'Een artikel met een ontbrekende eenheid achterlaten terwijl er voorraad van is', 'Opnieuw draaien voordat de oorzaken zijn opgelost', 'De afstemming door IT laten tekenen in plaats van door de business'],
        ['Taking history along because the new system supposedly needs it', 'Leaving an article with a missing unit behind although there is stock of it', 'Running again before the causes are fixed', 'Letting IT sign the reconciliation instead of the business'],
      ),
      3: L(
        ['Het laatste omkeermoment van een cutover terugrekenen vanaf de eerste ploeg, het besluit bij een benoemde klantkant leggen en de freeze benoemen.'],
        ['Work the last turn-back moment of a cutover back from the first shift, put the decision with a named client-side person, and name the freeze.'],
        ['De marge of de herstelduur vergeten bij het terugrekenen', 'De partner laten beslissen omdat hij de toestand het best kent', 'Een stemming van de key users in de plaats van een benoemde beslisser', 'De go/no-go uitstellen tot een afwezige sponsor terug is en daarmee draaiboektijd opeten'],
        ['Forgetting the margin or the restore time when working back', 'Letting the partner decide because it knows the state best', 'A vote of the key users instead of a named decision maker', 'Postponing the go/no-go until an absent sponsor is back and eating the time of the plan'],
      ),
      4: L(
        ['Hypercare sturen op wat echt draait: meldingen sorteren op prioriteit en de beste mensen van de partner via het contract behouden.'],
        ['Steer hypercare on what really runs: sort reports by priority, and keep the partner’s best people through the contract.'],
        ['Dalende tickets zien als bewijs dat een specialist niet meer nodig is', 'Een overdracht op papier zien als vervanging van de persoon', 'Een korting op de slotbetaling zien als compensatie', 'Meldingen op volgorde van binnenkomst of van lawaai behandelen in plaats van op prioriteit'],
        ['Seeing falling tickets as proof that a specialist is no longer needed', 'Seeing a paper handover as a replacement for the person', 'Seeing a discount on the final payment as compensation', 'Handling reports in order of arrival or noise instead of priority'],
      ),
    },
    adoption: {
      1: L(
        ['Zien wat een UAT mist die alleen rechttoe-rechtaan gevallen test, en weten wie een proces accepteert.'],
        ['See what a UAT misses that tests only straightforward cases, and know who accepts a process.'],
        ['Meer scripts van dezelfde soort of een ronde door de partner zien als oplossing', 'Een ketentest als vervanging voor lastige scenario’s zien', 'De projectleider, de partner of IT laten tekenen voor een proces dat zij niet bezitten'],
        ['Seeing more scripts of the same kind or a round by the partner as the answer', 'Seeing a chain test as a replacement for awkward scenarios', 'Letting the project lead, the partner or IT sign for a process they do not own'],
      ),
      2: L(
        ['Bevindingen indelen naar ernst en prioriteit, en een regressietest benoemen na een oplossing.'],
        ['Classify defects by severity and priority, and name a regression test after a fix.'],
        ['Ernst laten stijgen omdat een datum dreigt', 'Prioriteit gelijkstellen aan ernst', 'De auditor of de partner de ernst laten bepalen', 'Een hertest, ketentest of acceptatietest verwarren met een regressietest'],
        ['Raising severity because a date looms', 'Equating priority with severity', 'Letting the auditor or the partner set the severity', 'Confusing a retest, chain test or acceptance test with a regression test'],
      ),
      3: L(
        ['Rollen, functiescheiding en train-the-trainer toepassen op een lastige situatie, en trainingsgereedheid lezen als getraind én kunnen inloggen.'],
        ['Apply roles, segregation of duties and train-the-trainer to a difficult situation, and read training readiness as trained and able to log in.'],
        ['Een verklaring van goede wil of een handmatige controle zien als functiescheiding', 'De training overnemen van een key user die liever niet traint', 'Een videoles of een andere trainer vervangt de kennis van het werk', 'Training en accounts als aparte onderwerpen zonder gevolg voor de cijfers zien'],
        ['Seeing a statement of good will or a manual check as segregation of duties', 'Taking the training over from a key user who prefers not to train', 'Letting a video lesson or another trainer replace knowledge of the work', 'Seeing training and accounts as separate topics without consequence for the figures'],
      ),
      4: L(
        ['Adoptie meten in gebruiksdata en eerst luisteren waarom een vestiging achterblijft, en uitkomst onderscheiden van output.'],
        ['Measure adoption in usage data and listen first to why a site lags, and distinguish outcome from output.'],
        ['Gebruik afdwingen of meetellen in de beoordeling voordat de oorzaak bekend is', 'Een andere handeling uitzetten zodat scannen de enige weg wordt', 'Training herhalen zonder te kijken naar de plek zelf', 'Opgeleverde trainingen, datums of geslaagde scripts als bewijs van baten zien'],
        ['Forcing use or counting it in reviews before the cause is known', 'Switching off another way so scanning becomes the only way', 'Repeating training without looking at the site itself', 'Seeing delivered training, dates or passed scripts as proof of benefits'],
      ),
    },
  },
};
