// Blueprint eng.safety: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// Engineering rule (Merijn, 7 Dec): how it works and how to spar with engineers, not how to calculate; no calculation items in this bank.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'eng.safety',
  topics: {
    risk: {
      1: L(
        ['Een maatregel kiezen aan de bron in plaats van bij de mens, hazard en risico uit elkaar houden en weten wat de RI&E van een klein bedrijf vraagt.'],
        ['Choose a measure at the source rather than at the person, keep hazard and risk apart and know what an RI&E asks of a small firm.'],
        ['Gehoorbescherming of een cursus zien als de sterkste maatregel.', 'Denken dat gelijke gevaren gelijk risico betekenen, of dat afschermen het gevaar zelf weghaalt.', 'Denken dat een branche-RI&E het eigen plan van aanpak overbodig maakt.'],
        ['Seeing hearing protection or a course as the strongest measure.', 'Thinking equal hazards mean equal risk, or that fencing off removes the hazard itself.', 'Thinking a sector RI&E makes the own plan of action unnecessary.'],
      ),
      2: L(
        ['Een LMRA toepassen bij een onduidelijk antwoord en het stopzetten bij ernstig, direct gevaar herkennen, en zien wat een LMRA echt laat werken.'],
        ['Apply the LMRA to an unclear answer, recognise stopping work under serious, immediate danger, and see what makes an LMRA really work.'],
        ['Een getekende vergunning zwaarder laten wegen dan wat je op de werkplek ziet.', 'Elke afwijking van de werkorder of elke zorg zien als reden voor artikel 29.', 'Volledig ingevulde kaarten en een stijgend invulpercentage zien als bewijs dat de LMRA werkt.'],
        ['Letting a signed permit outweigh what you see at the workplace.', 'Seeing any deviation from the work order or any concern as a reason for article 29.', 'Seeing fully completed cards and a rising completion rate as proof that the LMRA works.'],
      ),
      3: L(
        ['Echte barrières onderscheiden van ondersteunende maatregelen en een bowtie-cijfer kritisch bevragen op onafhankelijkheid en bron van de cijfers.'],
        ['Tell real barriers from supporting measures and question a bow-tie figure on independence and the source of the rates.'],
        ['Borden, lijnen, talks en bewustzijn zien als barrières.', 'Een zeldzaam getal uit een bowtie accepteren als bewijs dat actie niet nodig is.', 'Een extra barrière met dezelfde zwakte zien als verbetering.'],
        ['Seeing signs, lines, talks and awareness as barriers.', 'Accepting a rare figure from a bow-tie as proof that no action is needed.', 'Seeing an extra barrier with the same weakness as an improvement.'],
      ),
      4: L(
        ['Een wijzigingsprocedure beoordelen op de vraag of ze risico of kosten en duur als maat neemt, en bepalen welke wijzigingen een screening vragen.'],
        ['Judge a change procedure on whether it uses risk or cost and duration as its measure, and decide which changes need a screen.'],
        ['Kleine of korte wijzigingen vrijstellen omdat ze weinig kosten.', 'Achteraf melden zien als voldoende in plaats van beoordelen vooraf.', 'Alleen fysieke wijzigingen screenen en wijzigingen in bezetting of overdracht overslaan.'],
        ['Exempting small or short changes because they cost little.', 'Seeing reporting afterwards as enough instead of assessing beforehand.', 'Screening physical changes only and skipping changes in staffing or handover.'],
      ),
    },
    energy: {
      1: L(
        ['Scheiden over een ploegenwissel heen houden met een eigen slot per persoon, een niet-kloppend label herkennen aan de startpoging en alle energiebronnen van een machine benoemen.'],
        ['Keep isolation intact over a shift handover with a personal lock each, recognise a wrong label from the start attempt and name all energy sources of a machine.'],
        ['Slotsleutels doorgeven of onder andermans slot werken.', 'Een draaiende machine na het vergrendelen als normale uitkomst zien.', 'Denken dat het hoofdslot ook lucht, veren en warmte afhandelt.'],
        ['Passing keys on or working under someone else’s lock.', 'Seeing a running machine after lockout as a normal result.', 'Thinking the main lock also deals with air, springs and heat.'],
      ),
      2: L(
        ['Taken van een VOP afbakenen, bepalen wie toestemming geeft voor werk aan een installatie en als leek de juiste toegang vragen.'],
        ['Delimit the tasks of a VOP, decide who gives permission for work on an installation and ask for the right access as a layperson.'],
        ['Een VOP laten beoordelen of onder spanning werken kan.', 'De werkverantwoordelijke of de directeur toestemming laten geven in plaats van de IV.', 'Een bedrijfsleider zonder aanwijzing toegang laten geven, eventueel met een getekend briefje.'],
        ['Having a VOP judge whether live work is possible.', 'Letting the person in control of the work or the manager give permission instead of the IV.', 'Letting a manager without appointment grant access, perhaps with a signed note.'],
      ),
      3: L(
        ['Beoordelen of een extra klus binnen een werkvergunning valt en weten waarom metingen voor een besloten ruimte vlak voor betreden moeten gelden.'],
        ['Judge whether an extra job falls within a permit and know why measurements for a confined space must hold just before entry.'],
        ['Een vergunning uitbreiden omdat de gevaren lijken op elkaar of omdat productie het per e-mail vraagt.', 'Een meting van gisteren of alleen ventileren als bewijs voor een veilige ruimte zien.', 'Een persoon eerst naar binnen sturen om te voelen of het veilig is.'],
        ['Extending a permit because the hazards are similar or production asks by e-mail.', 'Seeing yesterday’s reading or ventilation alone as proof of a safe space.', 'Sending a person in first to find out whether it is safe.'],
      ),
      4: L(
        ['Redeneren over vlamboogenergie als tijd en stroom veranderen, en werk in de nabijheidszone met de juiste maatregelen beoordelen.'],
        ['Reason about arc flash energy when time and current change, and judge work in the vicinity zone with the right measures.'],
        ['Denken dat een gelijke foutstroom gelijke energie betekent, ook als het opruimen langer duurt.', 'Een vlamboogpak zien als vervanging voor afschermen en afstand.', 'Denken dat elk werk in een schakelruimte opleiding voor werken onder spanning vraagt.'],
        ['Thinking an equal fault current means equal energy, also when clearing takes longer.', 'Seeing an arc-rated suit as a replacement for screens and distance.', 'Thinking any work in a switch room needs live-working training.'],
      ),
    },
    machine: {
      1: L(
        ['Per situatie de passende afscherming kiezen, de grens van tweehandenbediening kennen en weten dat de werkgever het arbeidsmiddel veilig houdt.'],
        ['Choose the fitting guard per situation, know the limit of two-hand control and know that the employer keeps work equipment safe.'],
        ['Tweehandenbediening zien als bescherming voor iedereen bij de machine.', 'Denken dat de verkoper of een CE-verklaring de plicht van de gebruiker overneemt.', 'Een beveiligde afscherming kiezen waar niemand aan hoeft te komen, of een vaste waar vaak toegang nodig is.'],
        ['Seeing two-hand control as protection for everyone at the machine.', 'Thinking the seller or a CE declaration takes over the duty of the user.', 'Choosing an interlocked guard where nobody needs access, or a fixed one where access is frequent.'],
      ),
      2: L(
        ['Taken en levensfasen beoordelen met de mensen die het werk doen, de driestappenmethode toepassen en bepalen wanneer een veiligheidsafstand opnieuw moet.'],
        ['Assess tasks and life phases with the people who do the work, apply the three-step method and decide when a safety distance must be redone.'],
        ['Een leveranciersbeoordeling voor productie laten gelden voor reinigen en instellen.', 'Een bord of instructie zien als stap 1 van het ontwerp.', 'Een stoptijd uit een catalogus nemen of de afstand evenredig met de remtijd laten schalen.'],
        ['Letting a supplier assessment for production count for cleaning and setting.', 'Seeing a sign or instruction as step 1 of the design.', 'Taking a stopping time from a catalogue or scaling the distance in proportion to the brake time.'],
      ),
      3: L(
        ['Een claim over categorie en PL kritisch bevragen en uit een fouttest afleiden wat een tweekanaals functie bewijst.'],
        ['Question a claim about category and PL and read from a fault test what a two-channel function proves.'],
        ['Denken dat een categorie al het PL geeft.', 'Een CE-verklaring van de hele cel zien als berekening van deze functie.', 'Een geslaagde fouttest zien als bewijs van een bepaald PL of als bewijs dat het relais defect is.'],
        ['Thinking a category already gives the PL.', 'Seeing a CE declaration for the whole cell as the calculation of this function.', 'Seeing a passed fault test as proof of a given PL or as proof that the relay is faulty.'],
      ),
      4: L(
        ['Bepalen wanneer een machineverplaatsing of een aanpassing de rol van fabrikant verandert en een zelflerend systeem bevragen op grenzen en validatie.'],
        ['Decide when moving or changing a machine changes the role of manufacturer and question a self-learning system on limits and validation.'],
        ['Denken dat het bedrijf fabrikant wordt door een ongewijzigde machine te verplaatsen.', 'Denken dat de CE-markering de plicht van de werkgever op de nieuwe plek overneemt.', 'Alleen naar nauwkeurigheid of dataportabiliteit vragen bij een systeem dat de veiligheidsfunctie beïnvloedt.'],
        ['Thinking the plant becomes the manufacturer by moving an unchanged machine.', 'Thinking the CE marking takes over the employer’s duty at the new place.', 'Asking only about accuracy or data portability for a system that influences the safety function.'],
      ),
    },
    culture: {
      1: L(
        ['Een eerlijke fout in een systeem onder druk onderscheiden van roekeloosheid, bijna-ongevallen en letsel herkennen en weten wat een verzuimongeval is.'],
        ['Tell an honest mistake in a pressured system from recklessness, recognise near misses and injuries and know what a lost-time injury is.'],
        ['Een cursus of waarschuwing zien als passende reactie op een eerlijke fout.', 'Een zichtbaar letsel zien als verzuimongeval, ook als iemand zijn dienst afmaakt.', 'Een gepland testresultaat of een kleine snee als bijna-ongeval zien.'],
        ['Seeing a course or a warning as the fitting response to an honest mistake.', 'Seeing a visible injury as lost-time even if the person finishes the shift.', 'Seeing a planned test result or a small cut as a near miss.'],
      ),
      2: L(
        ['Doorvragen waarom iets logisch leek, een vijf-waaromketen niet bij de persoon laten eindigen en controleren of acties echt veranderd zijn.'],
        ['Keep asking why something made sense, not let a five-whys chain end at the person and check that actions really changed things.'],
        ['De overtreding vaststellen en de snelheidsbegrenzer of het straffen als oplossing zien.', 'Meer stappen in de keten of een getekende presentielijst zien als sterkere actie.', 'Gesloten acties in het systeem zien als bewijs dat het werkt.'],
        ['Establishing the violation and seeing a limiter or punishment as the solution.', 'Seeing more steps in the chain or a signed attendance list as a stronger action.', 'Seeing closed actions in the system as proof that it works.'],
      ),
      3: L(
        ['Een voorlopende indicator kiezen die de staat van een barrière meet en LTIF en TRIR niet naast elkaar leggen.'],
        ['Choose a leading indicator that measures the state of a barrier and not put LTIF and TRIR side by side.'],
        ['Aantallen talks of dagen zonder ongeval zien als voorlopende indicator.', 'TRIR en LTIF door omrekenen vergelijken.', 'Eén van de twee getallen als betrouwbaarder zien op locatieniveau.'],
        ['Seeing numbers of talks or days without an accident as a leading indicator.', 'Comparing TRIR and LTIF by converting.', 'Seeing one of the two figures as more reliable at site level.'],
      ),
      4: L(
        ['Een Safety-II-onderzoek van gewoon werk beginnen met het verhaal van de ploeg en de cultuurladder gebruiken als gespreksinstrument.'],
        ['Start a Safety-II study of normal work from the crew’s own account and use the culture ladder as a conversation tool.'],
        ['Afwijkingen van de procedure op een rij zetten of een naleefcampagne voeren.', 'Meer audits, een certificaat of een laag letselcijfer zien als teken van de generatieve trede.', 'De ladder zien als precieze meting van de hele organisatie.'],
        ['Listing deviations from the procedure or running a compliance campaign.', 'Seeing more audits, a certificate or a low injury figure as a sign of the generative rung.', 'Seeing the ladder as a precise measurement of the whole organisation.'],
      ),
    },
  },
};
