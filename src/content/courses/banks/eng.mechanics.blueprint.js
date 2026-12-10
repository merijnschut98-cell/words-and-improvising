// Blueprint eng.mechanics: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// Engineering rule (Merijn, 7 Dec): how it works and how to spar with engineers, not how to calculate; at most 2 basic one-step calculation items.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'eng.mechanics',
  topics: {
    load: {
      1: L(
        ["Zien dat een moment kracht maal arm is, en dat dynamische en stootbelastingen meer zijn dan het gewicht, in een situatie die je nog niet eerder zag."],
        ["See that a moment is force times arm, and that dynamic and impact loads exceed the weight, in a situation not seen before."],
        ["Denken dat een last zwaarder wordt als hij verder van het draaipunt zit.","Een remmende of trillende belasting als statisch zien.","Denken dat een tandwielkast vermogen toevoegt of wegneemt."],
        ["Thinking a load gets heavier when it sits further from the pivot.","Seeing a braking or vibrating load as static.","Thinking a gearbox adds or removes power."],
      ),
      2: L(
        ["Elastisch gedrag herkennen aan terugveren en inzien dat een zachter materiaal vooral een vraag over bewegen oproept."],
        ["Recognise elastic behaviour by the spring back, and see that a less stiff material mainly raises a question about movement."],
        ["Een kleine meetbare rek lezen als vloeien.","Bij een minder stijf materiaal alleen naar sterkte kijken en niet naar doorbuiging.","Denken dat een lichtere rail minder doorbuigt."],
        ["Reading a small measurable stretch as yielding.","Looking only at strength for a less stiff material and not at deflection.","Thinking a lighter rail bends less."],
      ),
      3: L(
        ["Doorbuiging, wringing en vorm gebruiken om een wijziging te beoordelen zonder te rekenen."],
        ["Use deflection, twisting and shape to judge a change without calculating."],
        ["Een veiligheidsfactor tegen vloeien lezen als bewijs dat een uitlijning behouden blijft.","Denken dat dezelfde hoeveelheid staal dezelfde wringing geeft, wat de vorm ook is.","De gevolgen van lengte en hoogte lineair in plaats van tot de derde macht schatten."],
        ["Reading a safety factor against yield as proof that an alignment stays kept.","Thinking the same amount of steel twists the same, whatever the shape.","Estimating the effects of length and height linearly and not to the third power."],
      ),
      4: L(
        ["Een FEM-plot kritisch lezen: mesh, eenheden, opleggingen, belastinggevallen en puntlasten."],
        ["Read an FEA plot critically: mesh, units, supports, load cases and point loads."],
        ["Een rustige kleur op een grof mesh lezen als lage spanning.","Een grote waarde afdoen als eenheid of mesh zonder de eenheid te controleren.","Opleggingen star modelleren terwijl het echte frame veert."],
        ["Reading a calm colour on a coarse mesh as low stress.","Brushing a large value off without checking the unit or the mesh.","Modelling supports rigid while the real frame sways."],
      ),
    },
    strength: {
      1: L(
        ["Sterkte van stijfheid scheiden en de veiligheidsfactor tegen vloeien en tegen onzekerheid redeneren."],
        ["Separate strength from stiffness, and reason about the safety factor against yield and against uncertainty."],
        ["Een sterkere bout of staalsoort zien als stijver.","Een marge meten tegen de treksterkte in plaats van de vloeigrens.","Denken dat een zichtbare waarschuwing of lange ervaring een grotere factor vraagt."],
        ["Seeing a stronger bolt or steel as stiffer.","Measuring a margin against the tensile strength instead of yield.","Thinking a visible warning or a long record calls for a larger factor."],
      ),
      2: L(
        ["Een trek- of hardheidsmeting op de plek en de waarde ervan beoordelen: ondergrond, rek en vervormbaarheid."],
        ["Judge a tensile or hardness test by place and value: surface, elongation and formability."],
        ["Metingen op een ruw, gebogen oppervlak als echt lezen.","Gelijke sterkte lezen als gelijk zetgedrag.","Lage rek lezen als hogere hardheid in plaats van minder vervormbaarheid."],
        ["Reading measurements on a rough, curved surface as true.","Reading equal strength as equal forming behaviour.","Reading low elongation as higher hardness and not as less ductility."],
      ),
      3: L(
        ["Taaiheid, breuktaaiheid en waterstofbrosheid onderscheiden van sterkte en hardheid."],
        ["Tell toughness, fracture toughness and hydrogen embrittlement apart from strength and hardness."],
        ["Harder staal zien als beter bij stoten.","Een andere eigenschap dan breuktaaiheid kiezen voor de toelaatbare scheurgrootte.","Denken dat alleen het allersterkste staal waterstofbros wordt, of juist elk staal."],
        ["Seeing harder steel as better for impacts.","Choosing a property other than fracture toughness for the tolerable flaw size.","Thinking only the strongest steels, or all steels, suffer from hydrogen."],
      ),
      4: L(
        ["Een certificaat en een PMI-uitslag aan een onderdeel koppelen: chargenummer, wat XRF wel en niet ziet."],
        ["Tie a certificate and a PMI result to a part: heat number, and what XRF does and does not see."],
        ["Een bevestigde legering zien als bewijs voor de testwaarden op het certificaat.","Een hardheidsmeting als schakel naar een certificaat zien.","XRF koolstof of de warmtebehandelingstoestand laten meten."],
        ["Seeing a confirmed alloy as proof of the test values on the certificate.","Seeing a hardness reading as a link to a certificate.","Letting XRF measure carbon or the heat-treatment condition."],
      ),
    },
    failure: {
      1: L(
        ["Zien waar vermoeiing ontstaat: wisselende spanning bij een constante last en spanningsconcentraties in nieuwe situaties."],
        ["See where fatigue starts: a swinging stress under a constant load, and stress concentrations in new situations."],
        ["Denken dat staal moe wordt van een constante last zonder wisselende spanning.","Een gat of kleiner gat als vermindering van de spanning zien.","Gepolijste of afgeronde plekken voor risico houden."],
        ["Thinking steel tires from a constant load without a swinging stress.","Seeing a hole, or a smaller hole, as lowering the stress.","Taking polished or rounded places for a risk."],
      ),
      2: L(
        ["Een breukvlak lezen op belasting en tijdsverloop: restbreuk en oude scheur."],
        ["Read a fracture surface for load and time: final zone and old crack."],
        ["De grootte van de restbreuk omkeren: groot is lage spanning.","Een roestig vlak lezen als de laatste breuk.","Een grotere restbreuk lezen als meer lastwisselingen."],
        ["Turning the size of the final zone round: large as low stress.","Reading a rusty area as the final break.","Reading a larger final zone as more load cycles."],
      ),
      3: L(
        ["Vermoeiingslevensduur beoordelen op helling, middenspanning en echte afmetingen, zonder te rekenen."],
        ["Judge fatigue life by slope, mean stress and real size, without calculating."],
        ["Een gelast detail gevoeliger vinden dan een glad verspaand detail.","Een vaste spanning overal even schadelijk vinden, ook in lassen.","De vermoeiingsgrens van een gepolijste staaf direct gebruiken voor een ruw smeedstuk."],
        ["Finding a welded detail more sensitive than a smooth machined one.","Finding a steady stress equally harmful in welds and in machined parts.","Using the endurance limit of a polished bar directly for a rough forging."],
      ),
      4: L(
        ["Een gelaste constructie op detail, dikte en nabehandeling beoordelen en weten wat een claim vraagt."],
        ["Judge a welded structure by detail, thickness and post-weld treatment, and know what a claim needs."],
        ["Een dikke plaat even sterk inschatten als een dunne bij hetzelfde detail.","Een claim voor nabehandeling op woord geloven of juist elke winst ontkennen.","Denken dat alleen een sterkere staalsoort de vermoeiing van lassen verbetert."],
        ["Rating a thick plate as strong as a thin one at the same detail.","Believing a post-treatment claim on its word, or denying any gain.","Thinking only a stronger steel grade improves the fatigue of welds."],
      ),
    },
    choice: {
      1: L(
        ["De eigenschappen van gietijzer en aluminium koppelen aan wat gebruikers merken: demping, brosheid en stijfheid."],
        ["Tie the properties of cast iron and aluminium to what users notice: damping, brittleness and stiffness."],
        ["Aluminium even stijf achten als staal omdat het even sterk kan zijn.","Gietijzer zacht en buigzaam achten.","Een stalen bed met gelijke stijfheid gelijk achten in trillingsgedrag."],
        ["Thinking aluminium is as stiff as steel because it can be as strong.","Thinking cast iron is soft and bendable.","Thinking a steel bed of equal stiffness behaves the same in vibration."],
      ),
      2: L(
        ["Warmtebehandeling plaatsen: wat harden vraagt, wat scheuren veroorzaakt en in welke volgorde."],
        ["Place heat treatment: what hardening needs, what causes cracks and in which order."],
        ["Elk afgeschrikt staal als hard zien, ook met weinig koolstof.","Een langzamere afschrikking als oplossing voor scheuren zien.","Slijpen voor het harden doen."],
        ["Seeing any quenched steel as hard, even with little carbon.","Seeing a slower quench as the fix for cracks.","Doing the grinding before the hardening."],
      ),
      3: L(
        ["Staalnamen en letters lezen: gebruiksletter, samenstelling en toestand."],
        ["Read steel names and letters: use letter, composition and condition."],
        ["Gelijke vloeigrens in de naam zien als uitwisselbaar staal.","P lezen als koolstofgehalte.","Letters als J2 en NH door elkaar halen."],
        ["Seeing equal yield in the name as interchangeable steel.","Reading P as carbon content.","Mixing up letters such as J2 and NH."],
      ),
      4: L(
        ["Een materiaalvervanging beoordelen op specifieke stijfheid en op alle functies van het ontwerp."],
        ["Judge a material substitution by specific stiffness and by all functions of the design."],
        ["Gewichtswinst afleiden uit dichtheid alleen.","Een hogere vloeigrens zien als meer vermoeiingssterkte bij lassen.","Een dunnere plaat zien als gelijkwaardig in stijfheid."],
        ["Deriving a weight saving from density alone.","Seeing a higher yield as more fatigue strength in welds.","Seeing a thinner plate as equal in stiffness."],
      ),
    },
  },
};
