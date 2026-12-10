// Blueprint eng.flow: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// Engineering rule (Merijn, 7 Dec): how it works and how to spar with engineers, not how to calculate; at most 2 basic one-step calculation items.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'eng.flow',
  topics: {
    takt: {
      1: L(
        ['Takt, cyclustijd, doorlooptijd en buffer uit elkaar houden, en weten wat in de beschikbare tijd zit en wat niet.'],
        ['Tell takt, cycle time, lead time and buffer apart, and know what is in the available time and what is not.'],
        ['Storingen van de beschikbare tijd aftrekken alsof ze gepland zijn.', 'Cyclustijd en takt door elkaar halen, of denken dat de takt van de machine afhangt.', 'Doorlooptijd als bewerkingstijd zien, terwijl vooral wachten telt.'],
        ['Subtracting breakdowns from available time as if they were planned.', 'Mixing up cycle time and takt, or thinking takt depends on the machine.', 'Seeing lead time as processing time, when waiting is most of it.'],
      ),
      2: L(
        ['Een lijnbalans lezen: het langzaamste station bepaalt het tempo, en spreiding en verouderde taaktijden verstoren een balans op papier.'],
        ['Read a line balance: the slowest station sets the pace, and spread and old task times upset a balance on paper.'],
        ['Op het gemiddelde van de stations vertrouwen terwijl één station boven de takt zit.', 'Balansverlies zien als reden dat de lijn de vraag mist.', 'Balanceren op oude standaardtijden zonder lopen en pakken.'],
        ['Trusting the average of the stations while one station is over takt.', 'Seeing balance loss as the reason a line misses demand.', 'Balancing on old standard times without walking and reaching.'],
      ),
      3: L(
        ['Voorrang en positioneel gewicht toepassen, en omgaan met spreiding op een station dat al tegen de grens zit.'],
        ['Apply precedence and positional weight, and handle spread on a station that is already at its limit.'],
        ['De langste taak vooraan zetten in plaats van de taak met het hoogste gewicht.', 'Een gemiddelde onder de geplande cyclustijd als bewijs nemen terwijl de taak sterk schommelt.', 'Plannen op de volle takt, zonder ruimte voor kleine stops.'],
        ['Putting the longest task first instead of the one with the highest weight.', 'Taking an average under the planned cycle time as proof while the task swings widely.', 'Planning at the full takt, with no room for small stops.'],
      ),
      4: L(
        ['Bezetting bij wisselende vraag en gemengde varianten beoordelen: balans en standaardwerk per niveau, vaardigheidsmatrix, volgorde van zwaar en licht.'],
        ['Judge staffing under changing demand and mixed variants: a balance and standard work per level, a skills matrix, the order of heavy and light.'],
        ['Altijd voor de piek bemensen of de rest met overwerk en uitzendkrachten dekken.', 'Alleen op de gewogen gemiddelde werkinhoud balanceren en de volgorde negeren.', 'Zware varianten in één blok draaien om ze weg te werken.'],
        ['Staffing for the peak all the time, or covering the rest with overtime and agency workers.', 'Balancing on the weighted average work content alone and ignoring the sequence.', 'Running heavy variants in one block to clear them.'],
      ),
    },
    bottleneck: {
      1: L(
        ['Een bottleneck herkennen aan wat continu draait en waar WIP zich ophoopt, en de woorden WIP, droogvallen, geblokkeerd en throughput juist gebruiken.'],
        ['Recognise a bottleneck by what runs continuously and where WIP piles up, and use the words WIP, starved, blocked and throughput correctly.'],
        ['De grootste stapel als bewijs nemen, ook als hij van een storing van gisteren is.', 'Het laatste station van de lijn als bottleneck zien.', 'Droogvallen en geblokkeerd door elkaar halen.'],
        ['Taking the biggest pile as proof, even when it is left from yesterday’s breakdown.', 'Seeing the last station of the line as the bottleneck.', 'Mixing up starved and blocked.'],
      ),
      2: L(
        ['Capaciteit realistisch plannen: belasting op de bottleneck rond 80 tot 85 procent, wachtrijen die sneller groeien dan de bezetting, de prijs van een derde ploeg.'],
        ['Plan capacity realistically: load on the bottleneck around 80 to 85 percent, queues that grow faster than utilisation, the price of a third shift.'],
        ['De bottleneck op bijna 100 procent plannen om geen uren te verspillen.', 'Denken dat wachttijd lineair met de bezetting groeit.', 'Een derde ploeg zien als gratis extra uren.'],
        ['Planning the bottleneck near 100 percent to avoid wasting hours.', 'Thinking waiting time grows in line with utilisation.', 'Seeing a third shift as free extra hours.'],
      ),
      3: L(
        ['De vijf focusstappen en drum-buffer-rope toepassen: wat bij benutten, onderschikken en verhogen hoort, en waarom bezetting per afdeling schaadt.'],
        ['Apply the five focusing steps and drum-buffer-rope: what belongs to exploit, subordinate and elevate, and why utilisation per department harms.'],
        ['Investeren in een machine voordat benutten en onderschikken zijn gedaan.', 'Elke afdeling afrekenen op zijn eigen bezetting.', 'Een controle achter de bottleneck zetten in plaats van ervoor.'],
        ['Investing in a machine before exploiting and subordinating are done.', 'Judging each department on its own utilisation.', 'Putting a check after the bottleneck instead of in front of it.'],
      ),
      4: L(
        ['Throughput accounting toepassen: wat een uur op de bottleneck waard is, wanneer het niets oplevert, en waarom kostprijs kan misleiden.'],
        ['Apply throughput accounting: what an hour on the bottleneck is worth, when it brings nothing, and why cost price can mislead.'],
        ['Een order weigeren omdat de kostprijs boven de prijs ligt terwijl hij op een machine met reserve draait.', 'Een extra bottleneckuur waarderen terwijl de markt de beperking is.', 'Producten rangschikken op marge per stuk in plaats van throughput per bottleneckminuut.'],
        ['Turning down an order because cost price is above the price while it runs on a machine with spare capacity.', 'Valuing an extra bottleneck hour when the market is the constraint.', 'Ranking products on margin per part instead of throughput per bottleneck minute.'],
      ),
    },
    oee: {
      1: L(
        ['Verliezen aan de juiste OEE-factor koppelen en weten wat buiten de geplande tijd valt; eerlijke OEE ligt vaak rond 40 tot 60 procent.'],
        ['Match losses to the right OEE factor and know what sits outside planned time; honest OEE is often around 40 to 60 percent.'],
        ['Kleine stops onder beschikbaarheid zetten of ze helemaal niet tellen.', 'Een geplande pauze als verlies zien.', 'Denken dat 85 procent het minimum is en lager bewijst dat het mis is.'],
        ['Putting small stops under availability, or not counting them at all.', 'Seeing a planned break as a loss.', 'Thinking 85 percent is the minimum and lower proves something is wrong.'],
      ),
      2: L(
        ['Stilstand vastleggen en lezen: korte codelijst, Pareto op minuten, microstops vinden met de teller.'],
        ['Log and read downtime: a short code list, a Pareto on minutes, finding micro-stops with the counter.'],
        ['Een lange codelijst voor de precisie.', 'Sorteren op aantal stops in plaats van minuten.', 'De ideale cyclustijd aanpassen om het verlies te verbergen.'],
        ['A long code list for precision.', 'Sorting on number of stops instead of minutes.', 'Adjusting the ideal cycle time to hide the loss.'],
      ),
      3: L(
        ['OEE eerlijk definiëren en TEEP gebruiken: wat in de geplande tijd zit, en capaciteit in nachten en weekenden zien voordat je koopt.'],
        ['Define OEE honestly and use TEEP: what sits in planned time, and seeing capacity in nights and weekends before buying.'],
        ['Een OEE-sprong na een definitiewijziging als verbetering lezen.', 'Een tweede machine kopen zonder naar kalenderbenutting te kijken.', 'Het world-class getal als doel voor elke machine zien.'],
        ['Reading an OEE jump after a definition change as improvement.', 'Buying a second machine without looking at calendar utilisation.', 'Seeing the world-class figure as the target for every machine.'],
      ),
      4: L(
        ['OEE-punten naar geld vertalen: alleen op de bottleneck met verkochte orders worden ze omzet; nulmeting, verliesboom en doelen zonder spelletjes.'],
        ['Turn OEE points into money: only on the bottleneck with sold orders do they become sales; baseline, loss tree and targets without games.'],
        ['Beginnen waar de OEE het laagst is in plaats van waar de bottleneck zit.', 'Hetzelfde doel op elke machine zetten.', 'Teams belonen op het percentage zodat het getal de discussie beslecht.'],
        ['Starting where OEE is lowest instead of where the bottleneck is.', 'Setting the same target on every machine.', 'Rewarding teams on the percentage so the number settles the discussion.'],
      ),
    },
    changeover: {
      1: L(
        ['Een omstelling opdelen: intern en extern werk, afstellen, en waar de omsteltijd begint en eindigt.'],
        ['Break a changeover down: internal and external work, adjustment, and where changeover time starts and ends.'],
        ['Zoeken naar gereedschap als intern werk zien omdat de omsteller bij de machine staat.', 'Afstellen buiten de omsteltijd rekenen.', 'Denken dat afstellen bij de klus hoort en niet te voorkomen is.'],
        ['Seeing the search for tools as internal work because the setter stands at the machine.', 'Counting adjustment outside changeover time.', 'Thinking adjustment is part of the job and cannot be prevented.'],
      ),
      2: L(
        ['Een SMED-workshop opzetten: kies de machine waar omstellen het meeste kost, film het proces, haal extern werk naar voren en leg het vast.'],
        ['Set up a SMED workshop: pick the machine where changeovers cost most, film the process, move external work forward and fix it.'],
        ['Beginnen met de makkelijkste machine voor een snelle winst.', 'Filmen zien als controle op de persoon.', 'De winst niet vastleggen in een standaard met eigenaar.'],
        ['Starting with the easiest machine for a quick win.', 'Seeing filming as a check on the person.', 'Not fixing the gain in a standard with an owner.'],
      ),
      3: L(
        ['Seriegrootte afwegen: omstelkosten tegen voorraadkosten, het omsteltijdbudget op de bottleneck, en wat een kortere omstelling met de serie doet.'],
        ['Weigh batch size: setup cost against holding cost, the changeover time budget on the bottleneck, and what a shorter changeover does to the batch.'],
        ['Een jaren geleden gezette seriegrootte blijven gebruiken na SMED.', 'Het budget negeren door onderhoud of overwerk elders aan te spreken.', 'Omstelkosten op een machine met reserve even hoog rekenen als op de bottleneck.'],
        ['Keeping a batch size set years ago after SMED.', 'Ignoring the budget by drawing on maintenance or overtime elsewhere.', 'Valuing setup cost on a machine with spare capacity as high as on the bottleneck.'],
      ),
      4: L(
        ['Een productwiel beheren: vaste volgorde, korte route door de omstelmatrix, ruimte voor spoed en storingen, en afspraken over wie het wiel mag breken.'],
        ['Run a product wheel: fixed sequence, short route through the changeover matrix, room for rush orders and breakdowns, and agreements on who may break the wheel.'],
        ['Elke spoedorder in het wiel schuiven.', 'Van donker naar licht of van allergeen naar allergeenvrij plannen zonder de reiniging mee te rekenen.', 'Het wiel loslaten voor planning op klantorder.'],
        ['Slotting every rush order into the wheel.', 'Planning dark to light or allergen to allergen-free without counting the cleaning.', 'Dropping the wheel for planning on customer orders.'],
      ),
    },
  },
};
