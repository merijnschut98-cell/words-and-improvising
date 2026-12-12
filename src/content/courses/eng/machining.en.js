// eng.machining (EN): Machining: turning, milling, drilling, grinding, CNC, cutting data, tools, fixtures, part quality.
export default {
  lessons: [
    {
      id: 'eng.machining.processes',
      gist: 'Turning makes round parts, milling flats and slots, drilling holes; grinding reaches ±0.005 mm or better, but is slow and only used where needed.',
      film: 'eng.machining.processes',
      title: 'Turning, milling, drilling, grinding',
      pre: [
        {
          q: 'You need a round steel shaft with two shoulders (places where the diameter steps up or down) and a groove around it. Which machine makes it?',
          options: ['A milling machine', 'A drill press', 'A lathe', 'A surface grinder'],
          answer: 'A lathe',
          why: 'Round parts come from turning on a lathe: the part spins and a fixed cutting tool shapes it. A milling machine spins the tool instead, a drill press only makes holes, and a surface grinder makes flat faces very accurately.',
        },
      ],
      parts: [
        {
          id: 'turn',
          title: 'Machining and turning',
          teach: [
            'Machining means making a part by cutting away material in small curls called chips, until the shape on the drawing is left. You start from a bar, plate or casting that is too big.\n\nIt is the opposite of casting or moulding, where you push material into a shape. Machining is accurate and flexible, but every gram you cut off costs machine time and ends up as scrap metal.',
            'Turning, on a lathe: the part spins and a fixed cutting tool moves along it. It makes round shapes: shafts, bushings (short tubes), flanges (round discs with bolt holes), threads, grooves and bores (accurate holes along the centre).\n\nOn the floor you hear a steady hiss and see chips fly off. Many modern lathes also have driven tools: small motorised cutters that mill a flat or drill a cross hole (a hole sideways through the part) without moving the part to another machine.',
          ],
          why: [
            'A cutting edge can only peel material away, never add it. So you always start too big, and everything that comes off costs time and ends up as chips.',
            'When the part spins on its own axis and the tool stays put, the tool takes off the same amount all the way round. So what comes out is always round.',
          ],
          simpler: [
            'Think of someone carving a wooden duck from a block. Everything that is not duck falls to the floor as shavings. Machining works the same way: you start too big and cut away what does not belong to the part.',
            'Think of a potter at a spinning wheel. The clay turns while the hand stays still against it, so the shape is always round. A lathe does this with metal, using a steel cutting tool instead of a hand.',
          ],
          ask: ['r3'],
        },
        {
          id: 'mill',
          title: 'Milling',
          teach: [
            'Milling: the tool spins and the part, clamped on the table, moves under it. It makes flat faces, pockets (recesses), slots and contours (curved outlines).\n\nA typical milled slot is a keyway: a slot in a shaft where a key, a small steel block, sits, so a gear or pulley turns with the shaft. A standard mill moves in three directions, called axes: left-right (X), front-back (Y), up-down (Z). Five-axis machines also tilt the part or the tool head, for shapes like pump impellers (bladed wheels).',
          ],
          why: [
            'A spinning cutter only cuts where it touches the part. So the shape depends on how the part slides underneath: in a straight line that gives a flat face or a slot.',
          ],
          simpler: [
            'Think of a lawn mower. The blade spins and you push the mower along the grass. Push straight and a straight strip appears; push in an arc and you get an arc. A milling machine does the same with metal, with far more force.',
          ],
          ask: ['r1'],
        },
        {
          id: 'drill',
          title: 'Drilling',
          teach: [
            'Drilling: a spinning drill makes round holes, usually on a milling machine. A drilled hole comes out a few hundredths to a tenth of a millimetre too big.\n\nFor an accurate hole you drill slightly too small, then finish with a reamer: a tool that takes off the last 0.1 to 0.3 mm. For a thread you use a tap, a screw-shaped cutter. Holes deeper than about five times the diameter get slow and risky: chips jam and drills break.',
          ],
          why: [
            'In a deep hole the chips cannot get out. They pile up, the drill gets hot and jams. The deeper the hole compared with its diameter, the bigger that problem.',
          ],
          simpler: [
            'Think of a sink with a drain full of hair. The water cannot get away and stays put. In a deep hole the chips cannot escape either: they stay in, and the drill jams.',
          ],
          ask: ['r0'],
        },
        {
          id: 'grind',
          title: 'Grinding',
          teach: [
            'Grinding: a fast-spinning abrasive wheel, made of hard grains like very fine sandpaper, removes tiny amounts. It reaches a tight tolerance, the allowed deviation from the drawing size, and a fine finish, also on hardened steel (heat-treated to be very hard), which wears normal cutting tools fast.\n\nTurning holds about ±0.02 mm; grinding ±0.005 mm or better. Grinding is slow and needs its own machine, so engineers grind only where the drawing demands it, like bearing seats: the diameters where a ball bearing sits.',
          ],
          why: [
            'A grinding wheel takes off a minuscule bit at a time with very many small grains, without big forces. That makes it very accurate and lets it work on hard steel too.',
          ],
          simpler: [
            'Think of a nail file: with small strokes you take off a very thin layer. It is slow, but you get a smooth and exact edge. Grinding works like this on metal, even on steel that is hard.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'route',
          title: 'A shaft routed',
          example: {
            kind: 'worked',
            text: 'A gearbox output shaft. The route, the list of steps and machines: saw a steel bar of Ø55 mm (55 mm diameter) to length (1 minute). Turn it on a CNC lathe, a computer-controlled lathe, to Ø50 with shoulders, leaving 0.2 mm extra on the Ø35 bearing seat for grinding (6 minutes). Mill a 10 mm wide keyway (3 minutes).\n\nHarden it at an outside heat treater, who heats the steel and cools it fast to make it hard (3 days). Grind the bearing seat to Ø35 k6, a standard size class that allows 16 µm, or 0.016 mm (4 minutes).\n\nCutting time: 14 minutes. Lead time, the calendar time from start to finished part: about 6 days, almost all of it hardening, transport and waiting.',
          },
          film: true,
          ask: ['r4', 'c1'],
        },
      ],
      said: 'What engineers say: “We turn it, mill the keyway, send it out for hardening, then grind the bearing seats. The grinding’s four minutes, the hardener’s three days.”',
      recall: [
        {
          q: 'A hole of Ø8 mm (8 mm diameter) must be 60 mm deep. Depth divided by diameter: how many times the diameter is that?',
          number: 7.5,
          tolerance: 0.05,
          unit: '× D',
          why: '60 / 8 = 7.5: well beyond the 5 × D where drilling gets slow and risky.',
        },
        {
          q: 'Which process makes a keyway, the slot for a key, in a shaft?',
          options: ['Milling', 'Turning', 'Reaming', 'Grinding'],
          answer: 'Milling',
          why: 'A keyway is a slot, cut with a spinning end mill (a milling cutter that cuts with its tip and sides).',
        },
        {
          q: 'A hardened bearing seat must stay within ±0.005 mm of its drawing size. Which process finishes it?',
          options: ['Drilling', 'Rough turning (fast, coarse cuts)', 'Sawing', 'Grinding'],
          answer: 'Grinding',
          why: 'Grinding holds a few microns (thousandths of a millimetre) and works on hardened steel.',
        },
        {
          q: 'In turning, what spins?',
          options: ['The tool', 'The workpiece', 'Both', 'Neither, the table moves'],
          answer: 'The workpiece',
          why: 'On a lathe the part spins and the cutting tool moves along it. In milling it is the other way round.',
        },
        {
          q: 'A shaft drawing asks only for ±0.1 mm on its main diameter, and has no bearing seat. A colleague wants it ground to be safe. What do you say?',
          options: ['Grinding is more accurate, so the safe choice is to grind the whole shaft', 'Grinding is only possible on shafts that have been hardened first', 'Turning already holds that tolerance, so grinding only adds time and cost', 'Grinding is quicker than turning, so it saves machine time'],
          answer: 'Turning already holds that tolerance, so grinding only adds time and cost',
          why: 'Turning holds about ±0.02 mm, far inside ±0.1. Grinding is slow and needs its own machine, so it is used only where the drawing demands it.',
        },
      ],
      practice: [
        {
          q: 'Match each process to what it mainly makes.',
          kind: 'match',
          pairs: [
            ['Turning', 'Round parts such as shafts and bushings'],
            ['Milling', 'Flat faces, slots and pockets'],
            ['Drilling', 'Round holes'],
            ['Grinding', 'Very tight sizes, also in hard steel'],
          ],
          why: 'What spins, the tool or the part, decides the shape: round parts from the lathe, flats and slots from the cutter, holes from the drill, and the tightest sizes from the grinding wheel.',
        },
        {
          q: 'A steel bushing needs a hardened, accurate bearing bore. Put the route in a sensible order.',
          kind: 'order',
          items: ['Saw the bar to length', 'Turn the bushing to size, leaving a little extra in the bore', 'Have it hardened', 'Grind the bore to final size'],
          why: 'Grinding also works on hardened steel and reaches the tightest size, so it comes last. Before hardening you leave a little extra to grind away.',
        },
      ],
      situation: {
        scene: 'You’re at a machining company. Sales complains that a standard shaft has a lead time of three weeks, while the cutting time is only 14 minutes. The production manager says the machines are full.',
        ask: 'What do you ask?',
        model: 'Can we walk the route: which steps, which machines, and what happens between them? How much of the three weeks is the outside hardening and the transport and waiting around it? And what batch size, the number of parts made in one go, do we run per step? A batch of 200 waiting at every machine adds days without anyone noticing.',
        rubric: [
          'Asks for the full route, step by step',
          'Asks about outsourced steps and the waiting around them',
          'Asks about batch sizes between steps',
        ],
      },
      sayIt: 'Explain to a buyer in 60 seconds which machining process makes which shape, and why grinding costs extra.',
      terms: [
        { term: 'Turning', def: 'The part spins against a fixed cutting tool; makes round parts. Done on a lathe.' },
        { term: 'Milling', def: 'A spinning tool cuts a part that moves under it; makes flat faces, pockets and slots.' },
        { term: 'Keyway', def: 'A slot in a shaft for a key, a small steel block, so a gear or pulley turns with the shaft.' },
        { term: 'Reamer', def: 'A tool that finishes a slightly undersized drilled hole to an accurate size.' },
        { term: 'Grinding', def: 'An abrasive wheel removes tiny amounts for tight tolerances and a fine finish, also on hardened steel.' },
        { term: 'Tolerance', def: 'How far a size may deviate from the drawing, for example ±0.02 mm.' },
      ],
    },
    {
      id: 'eng.machining.cutting',
      gist: 'Cutting speed drives most of the heat and tool wear, so engineers raise feed and depth of cut first and cutting speed last.',
      film: 'eng.machining.cutting',
      figure: 'eng.machining.lathe',
      title: 'Cutting speed, feed and depth of cut',
      pre: [
        {
          q: 'Cutting speed is how fast the cutting edge moves through the metal. What is a typical cutting speed for turning steel with a carbide insert, a small replaceable tip of very hard material?',
          options: ['About 2 m/min', 'About 20 m/min', 'About 200 m/min', 'About 2,000 m/min'],
          answer: 'About 200 m/min',
          why: 'Carbide in steel runs at roughly 150 to 300 metres per minute.',
        },
      ],
      parts: [
        {
          id: 'speed',
          title: 'Cutting speed and spindle speed',
          teach: [
            'Cutting speed (Vc, in metres per minute) is how fast the cutting edge moves through the material. Tool and material set it.\n\nMost tools today use a carbide insert: a small, replaceable tip of very hard tungsten carbide, clamped in a holder. Carbide runs at 150 to 300 m/min in steel, 100 to 200 in stainless steel, 300 to 1,000 or more in aluminium, 40 to 80 in titanium. Older HSS tools (high-speed steel) run about 30 in steel.',
            'Spindle speed n, in rpm (revolutions per minute), follows from the diameter D in mm: n = Vc × 1,000 / (π × D). A Ø50 part (50 mm diameter) at 200 m/min needs 200,000 / 157 = 1,273 rpm.\n\nA smaller diameter needs more rpm for the same cutting speed. That is why a lathe speeds up audibly when the tool moves towards the centre: the control keeps Vc constant, up to a set maximum rpm.',
          ],
          why: [
            'The material rubs past the cutting edge at that speed. The faster, the more friction and heat, so the right speed depends on what you cut and what you cut with.',
            'A part covers its circumference with each revolution, and that is smaller at a smaller diameter. For the same speed past the edge, a thin part has to turn more often.',
          ],
          simpler: [
            'Think of rubbing your hands together. Rub slowly and they stay cool; rub fast and they get hot. At the cutting edge it works the same way: faster through the metal means more heat.',
            'Think of a big and a small carousel where you want to race along the rim at the same pace. On the small carousel you go round more often, because each lap is shorter. A thin part needs more revolutions in the same way.',
          ],
          ask: ['r0'],
        },
        {
          id: 'feed',
          title: 'Feed and depth of cut',
          teach: [
            'Feed is how far the tool moves forward while it cuts. In turning: mm per revolution (f, say 0.25). In milling: mm per tooth of the cutter (fz, say 0.1), so table feed in mm/min = fz × number of teeth × rpm.\n\nDepth of cut (ap) is how deep the tool goes in, in mm. Metal removed per minute, in cm³, is Vc (m/min) × ap (mm) × f (mm). All three raise that volume equally, but speed also drives most of the heat and tool wear.',
          ],
          why: [
            'With each revolution the tool moves on a bit and leaves a track. The further it moves, the wider and deeper that track, and the rougher the surface.',
          ],
          simpler: [
            'Think of a farmer ploughing a field. The plough goes deep into the soil and moves over a bit on every pass. More of both shifts a lot of soil, but furrows far apart are coarse.',
          ],
          ask: ['r3'],
        },
        {
          id: 'trade',
          title: 'Faster or longer-lasting',
          teach: [
            'Time for one turning pass = length / (f × n). Higher speed shortens the cycle time but cuts tool life, how long an edge lasts, fast. A rule of thumb for carbide: 20% more speed roughly halves it. Raising feed instead costs less tool life, but leaves a rougher surface.\n\nSo engineers push feed and depth first, then speed. Roughing passes remove most of the metal; a separate, gentler finishing pass gives the final size and surface.',
          ],
          why: [
            'A cutting edge wears from heat. A higher cutting speed makes much more heat per cut, whereas more feed mainly gives a thicker chip. That is why speed costs far more tool life than feed does.',
          ],
          simpler: [
            'Think of a car you always drive flat out. It gets home sooner, but the tyres and the engine wear out much faster. A higher cutting speed costs a lot of tool life in the same way; more feed costs much less.',
          ],
          ask: ['r1', 'r2', 'c0'],
        },
        {
          id: 'floor',
          title: 'Listening to the cut',
          teach: [
            'On the floor, a good cut sounds like a steady hiss. A high whine or screech is chatter: vibration that leaves a wavy surface. Chips should break into short curls, shaped like a 6 or a 9; long strings wrap around the part.\n\nEngineers argue about catalogue values from the tool supplier versus “what always worked”. A good question: who set the current values, and when were they last tested?',
          ],
          why: [
            'Vibration in the edge and the part shows up as sound and leaves a wave pattern. A good cut runs smoothly, so sound and chips tell you whether the process is right.',
          ],
          simpler: [
            'Think of a bicycle chain. When it runs well you hear a soft hum; when it grinds or squeaks you know something is wrong. A setter listens to the cut in the same way: a steady hiss is good, a whine is not.',
          ],
          ask: ['r4', 'c1'],
        },
        {
          id: 'pass',
          title: 'Roughing a shaft',
          example: {
            kind: 'worked',
            text: 'Roughing a Ø60 shaft over 200 mm in C45 (a common medium-carbon steel) with a carbide insert, Vc 220 m/min, f 0.3 mm/rev. n = 220,000 / (π × 60) = 220,000 / 188.5 = 1,167 rpm. Feed rate, the distance the tool travels per minute: 0.3 × 1,167 = 350 mm/min. Time per pass = 200 / 350 = 0.57 min, 34 seconds.\n\nRaise the roughing feed to 0.4: 467 mm/min, 26 seconds, about 8.6 seconds saved per pass. With 3 roughing passes per part (each counted at this same time, for simplicity) and 5,000 parts a year, that’s about 36 hours of machine time a year.\n\nThe finishing pass stays at 0.15 mm/rev for the surface.',
          },
          film: true,
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Don’t crank up the speed, you’ll just eat inserts. Push the feed on the roughing passes and leave the finish pass alone.”',
      recall: [
        {
          q: 'A tool turns a bar down and moves towards the centre while the cutting speed stays the same. What does the spindle speed do?',
          options: ['It stays the same as the diameter shrinks', 'It goes down as the diameter shrinks', 'It goes up as the diameter shrinks', 'It cannot be set while the diameter shrinks'],
          answer: 'It goes up as the diameter shrinks',
          why: 'A smaller diameter has a shorter circumference. To keep the same speed past the edge, the spindle has to turn more often.',
        },
        {
          q: 'You raise the feed at the same spindle speed and the same cut length. What happens to the time of the pass?',
          options: ['It gets shorter, because the tool moves along faster', 'It gets longer, because the feed makes the cut thicker', 'It stays the same, because the spindle speed has not changed', 'It depends on the cutting speed, not on the feed'],
          answer: 'It gets shorter, because the tool moves along faster',
          why: 'The time of a pass is the length divided by how fast the tool moves along. More feed means moving along faster, so a shorter pass.',
        },
        {
          q: 'Which cutting parameter affects tool wear the most?',
          options: ['Depth of cut', 'Cutting speed', 'Feed', 'Length of the cut'],
          answer: 'Cutting speed',
          why: 'Speed drives the heat at the edge, and heat drives wear.',
        },
        {
          q: 'What happens to the surface finish when you raise the feed?',
          options: ['It gets smoother', 'Nothing changes', 'It gets rougher', 'It depends on the speed, nothing else'],
          answer: 'It gets rougher',
          why: 'A bigger feed leaves wider, deeper tool marks.',
        },
        {
          q: 'An operator says the values have always worked. The supplier’s catalogue gives different ones. Which question helps most?',
          options: ['Which operator has run these values on the machine the longest?', 'Which values are the cheapest for this cutting edge?', 'Which machine from the supplier is the newest?', 'Who set the current values, and when were they last tested?'],
          answer: 'Who set the current values, and when were they last tested?',
          why: 'Without knowing who chose the values and when they were last tested, you cannot compare them with the catalogue. The other questions say nothing about the values themselves.',
        },
        {
          q: 'Why do shops often take a separate finishing pass after the roughing passes?',
          options: ['One pass cannot reach the right size, because the tool has to cool down in between', 'Roughing takes off most of the metal quickly; a gentler pass then gives the size and surface', 'A finishing pass at a higher feed gives a smoother surface than roughing does', 'The first pass cuts to the right size, and the second cleans the chips off'],
          answer: 'Roughing takes off most of the metal quickly; a gentler pass then gives the size and surface',
          why: 'Roughing runs hard to remove metal fast and leaves a rough surface. A separate gentler pass at a low feed then gives the final size and surface without that load on the part.',
        },
      ],
      practice: [
        {
          q: 'Match each change to what mainly happens.',
          kind: 'match',
          pairs: [
            ['More cutting speed', 'Much less tool life'],
            ['More feed', 'A rougher surface'],
            ['Smaller diameter at the same cutting speed', 'A higher spindle speed'],
            ['More depth of cut', 'More metal removed per minute'],
          ],
          why: 'Speed costs tool life, feed leaves wider tracks, a thin part needs more revolutions and a deeper cut takes more metal each pass.',
        },
        {
          q: 'You hear and see the following while turning. Which things point to a problem with the cut? Choose all that apply.',
          kind: 'all',
          options: ['A steady hiss', 'A high whine or screech', 'Chips that break into short curls', 'Long strings of chips wrapping around the part', 'A wavy surface after the cut'],
          answers: ['A high whine or screech', 'Long strings of chips wrapping around the part', 'A wavy surface after the cut'],
          why: 'A whine points to vibration, which leaves a wavy surface, and long strings point to chips that do not break. A steady hiss and short curls belong to a good cut.',
        },
      ],
      situation: {
        scene: 'You’re at a machining client. The production manager wants to raise all cutting speeds by 30% across the shop “to get more out of the machines”.',
        ask: 'What do you ask?',
        model: 'Which machines are actually the bottleneck, the step that limits total output? Speeding up the others won’t give a single extra part. And 30% more speed can cut tool life by more than half, so more tool changes and more risk of scrap. Can we pick the bottleneck machine, look at feed and depth first, and test one product with the tooling supplier before rolling anything out?',
        rubric: [
          'Asks where the bottleneck is',
          'Names the tool life and scrap cost of higher speed',
          'Proposes a controlled test, starting with feed and depth',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds what cutting speed, feed and depth of cut are, and why faster isn’t always cheaper.',
      terms: [
        { term: 'Cutting speed', def: 'Vc: speed of the cutting edge through the material, in m/min.' },
        { term: 'Spindle speed', def: 'Revolutions per minute, from cutting speed and diameter.' },
        { term: 'Feed', def: 'How far the tool advances per revolution (turning) or per tooth (milling).' },
        { term: 'Depth of cut', def: 'ap: how deep the tool cuts into the material, in mm.' },
        { term: 'Carbide insert', def: 'A small replaceable cutting tip of tungsten carbide, clamped in a holder.' },
        { term: 'Tool life', def: 'How long a cutting edge lasts before it must be changed.' },
      ],
    },
    {
      id: 'eng.machining.turnfinish',
      gist: 'Theoretical roughness follows feed² over nose radius; overhang beyond about 3 × D needs a tailstock, beyond about 6 × D also a steady rest.',
      film: 'eng.machining.turnfinish',
      title: 'Finish turning: roughness, chips and slender parts',
      pre: [
        {
          q: 'You are finish turning a shaft: the last, fine cut. What mainly decides how rough the surface gets?',
          options: ['The cutting speed', 'The feed and the rounding of the insert’s tip', 'The depth of cut', 'The colour of the coolant'],
          answer: 'The feed and the rounding of the insert’s tip',
          why: 'In finish turning the tip of the insert leaves a fine spiral track. The distance between the tracks is the feed; the rounding of the tip decides how deep the grooves are.',
        },
      ],
      parts: [
        {
          id: 'groove',
          title: 'Roughness when finish turning',
          teach: [
            'In finish turning the insert leaves a track like the groove in a vinyl record: a fine spiral. The distance between two grooves is the feed per revolution.\n\nThe tip of the insert is rounded. That rounding is the nose radius, usually 0.4, 0.8 or 1.2 mm. A larger nose radius makes the grooves shallower, so the surface is smoother. More feed puts the grooves further apart, and makes them deeper.\n\nRoughness is given as Ra: the average deviation from the mean surface line, in µm (thousandths of a millimetre).',
            'The rule of thumb from the literature: Ra ≈ f² / (32 × r) × 1,000, with the feed f in mm/rev, the nose radius r in mm and Ra in µm. At f 0.2 and r 0.8 that is 0.04 / 25.6 × 1,000 = 1.56 µm.\n\nMind the square: halve the feed and Ra drops to a quarter. This is the theoretical value for a sharp insert in a rigid setup. In practice you often measure up to about twice that, through wear and vibration.',
          ],
          why: [
            'The tip of the insert traces a spiral and leaves ridges of metal between the grooves. If the grooves lie further apart or the tip is sharper, the ridges get higher.',
            'A small arc of a circle gets much taller as it gets wider: the height grows with the square of the width. That is why feed counts in the square, and why a bigger corner radius helps.',
          ],
          simpler: [
            'Think of the rows in a knitted scarf. Rows far apart feel coarser than fine rows. When finish turning, the grooves are the rows: the further apart, the rougher the surface feels.',
            'Think of a marble you roll over a corrugated sheet. If the waves are far apart it sinks deep into each dip; if they are close together it rolls almost straight on. Wider grooves give much deeper valleys in the same way.',
          ],
          ask: ['r0', 'r1', 'c0'],
        },
        {
          id: 'chips',
          title: 'Chips that break',
          teach: [
            'On top of the insert is a small shape, the chip breaker, that curls the chip until it snaps. Each chip breaker works in a window of feed and depth of cut; the catalogue draws it as a small area.\n\nIn finish turning, with little feed and depth of cut, you are often below that window: long strings that wrap around the part and scratch the surface. What suppliers advise: an insert with a finishing chip breaker, a bit more depth of cut or feed, or a smaller nose radius.',
          ],
          why: [
            'A chip only breaks when it curls tightly enough. The chip breaker curls it, but on a thin finishing cut it curls too little and stays on the part as a string.',
          ],
          simpler: [
            'Think of a pencil sharpener. A thick curl snaps off by itself, but if you sharpen very thinly a long string comes out that does not break. Chips are thin in finish turning, so strings appear.',
          ],
          ask: ['r3'],
        },
        {
          id: 'slender',
          title: 'Slender parts',
          teach: [
            'A shaft that sticks far out of the chuck bends away under the tool, or starts to vibrate. The number that counts is slenderness: the overhang, how far the part sticks out unsupported, divided by the diameter (L/D).\n\nMachine builders’ rule of thumb: up to about 3 × D the chuck alone will do. Above that, the tailstock supports the free end with a centre. Above about 6 × D a steady rest is added: a support with rollers halfway along.',
          ],
          why: [
            'A protruding part bends like a diving board: the longer it is compared with its thickness, the more it gives way under the tool. So the ratio L/D, not the length alone, tells you when it needs support.',
          ],
          simpler: [
            'Think of a ruler sticking out over the edge of a table. If little sticks out it stays stiff; if a lot sticks out it springs at a tap. A long shaft bends under the tool in the same way.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'shaft',
          title: 'A shaft to Ra 1.6',
          example: {
            kind: 'faded',
            text: 'A Ø40 shaft in C45 (a common medium-carbon steel) must reach Ra 1.6 µm; that is what the drawing says. The setter finish turns with a nose radius of 0.8 mm and a feed of 0.25 mm/rev.\n\nIn theory: 0.25² / (32 × 0.8) × 1,000 = 0.0625 / 25.6 × 1,000 = 2.4 µm. Too rough, even before any wear. The team wants margin and aims, in theory, at half the drawing value, 0.8 µm, because in practice it can come out up to twice as high.',
            ask: 'Which feed gives 0.8 µm in theory with this nose radius? Work f back from the formula.',
            reveal: 'f = √(Ra × 32 × r / 1,000) = √(0.8 × 32 × 0.8 / 1,000) = √0.02048 = 0.143, so about 0.14 mm/rev. Check: 0.14² / 25.6 × 1,000 = 0.77 µm. The finishing cut now takes 0.25 / 0.14 = 1.8 times as long.\n\nAlternative: a 1.2 mm nose radius with a feed of 0.18 gives 0.0324 / 38.4 × 1,000 = 0.84 µm. But a larger radius pushes harder against the part. On this stiff shaft that works; on a slender shaft you are asking for chatter.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “You won’t get Ra 1.6 at 0.25 feed on a point-eight radius. Take the one-point-two and go to 0.18, that shaft is stiff enough.”',
      recall: [
        {
          q: 'You want a smoother surface when finish turning. What do you do with the feed and the corner radius?',
          options: ['Less feed and a bigger corner radius', 'More feed and a bigger corner radius', 'Less feed and a smaller corner radius', 'More feed and a smaller corner radius'],
          answer: 'Less feed and a bigger corner radius',
          why: 'Less feed puts the grooves closer together and a bigger corner radius makes them shallower. Both give a smoother surface.',
        },
        {
          q: 'You halve the feed when finish turning. What happens to the theoretical Ra?',
          options: ['It halves', 'It drops to a quarter', 'It stays the same', 'It doubles'],
          answer: 'It drops to a quarter',
          why: 'The feed is squared: (1/2)² = 1/4.',
        },
        {
          q: 'A Ø20 shaft sticks 160 mm out of the chuck. What does it need by the rule of thumb?',
          options: ['Nothing, that is short enough', 'The tailstock, and a steady rest too', 'Just more clamping force in the chuck', 'A higher cutting speed'],
          answer: 'The tailstock, and a steady rest too',
          why: '160 / 20 = 8 × D: above the roughly 3 × D for the tailstock, and above the roughly 6 × D where a steady rest is added.',
        },
        {
          q: 'While finish turning, long chip strings wrap around the part. What do you try first?',
          options: ['Lower the cutting speed a lot, so the chips get shorter', 'Flood the cut with much more coolant to wash the strings away', 'A finishing chip breaker, or slightly more depth of cut or feed', 'A larger nose radius, so the chip curls more'],
          answer: 'A finishing chip breaker, or slightly more depth of cut or feed',
          why: 'Long chips mean you are below the working window of the chip breaker. A larger nose radius makes it worse.',
        },
        {
          q: 'A shop calculates a theoretical Ra of 1.0 µm for a finishing cut, then measures 1.8 µm on the part. What is the most sensible reaction?',
          options: ['The formula is wrong, so nobody should use it', 'Normal: the formula assumes a sharp insert and a rigid setup', 'The measuring device must be wrong, because real Ra cannot be above the theory', 'The feed must have been set at double the programmed value'],
          answer: 'Normal: the formula assumes a sharp insert and a rigid setup',
          why: 'The formula gives the best case: a sharp insert in a rigid setup. Wear and vibration push the real value up, in practice to about twice the theory.',
        },
      ],
      practice: [
        {
          q: 'Match each term to what it is.',
          kind: 'match',
          pairs: [
            ['Feed', 'The distance between two grooves'],
            ['Corner radius', 'The rounding of the insert’s tip'],
            ['Ra', 'The average roughness of the surface'],
            ['Chip breaker', 'A shape on the insert that makes the chip break'],
          ],
          why: 'Feed is the distance between grooves, the corner radius is the rounding of the tip, Ra is the average roughness and the chip breaker is the shape that curls the chip.',
        },
        {
          q: 'A shaft gets longer and longer compared with its diameter. Put the support in order from short to long overhang.',
          kind: 'order',
          items: ['Only the chuck', 'The tailstock with a centre as well', 'A steady rest halfway too'],
          why: 'Up to about three times the diameter the chuck alone is enough, above that the tailstock supports the free end, and above about six times a steady rest comes in as well.',
        },
      ],
      situation: {
        scene: 'Gemba walk at a hydraulics supplier. On one lathe, 8% of the piston rods (long, thin shafts) are rejected on roughness, mostly in the middle of the rod. The operator has already lowered the feed twice.',
        ask: 'What do you ask?',
        model: 'How far does the rod stick out, and how thick is it: is the tailstock supporting it, and is there a steady rest? Is the scrap really in the middle, where it can bend the most? Can you see or hear chatter? If it is a slenderness problem, lowering the feed helps little and costs time. Then better support, or a smaller nose radius that pushes less, is the first test.',
        rubric: [
          'Asks about overhang, diameter and support',
          'Links where the scrap occurs to the rod bending or vibrating',
          'Sees that lowering the feed again and again does not fix the real problem',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds why the roughness of a turned part depends on the feed and the nose radius, and why a long thin shaft needs extra support.',
      terms: [
        { term: 'Nose radius', def: 'The rounding of an insert’s tip, usually 0.4, 0.8 or 1.2 mm; larger gives a smoother surface but more force on the part.' },
        { term: 'Chip breaker', def: 'A shape on the insert that curls the chip until it snaps, within a window of feed and depth of cut.' },
        { term: 'Slenderness', def: 'Overhang divided by diameter (L/D); the higher it is, the more a part bends and vibrates.' },
        { term: 'Overhang', def: 'How far a part or tool sticks out unsupported beyond its clamp or holder.' },
        { term: 'Tailstock', def: 'The opposite end of a lathe that supports the free end of a long part with a centre.' },
        { term: 'Steady rest', def: 'A support with rollers that holds a long, slender shaft halfway along while it is turned.' },
      ],
    },
    {
      id: 'eng.machining.turncell',
      gist: 'A turn-mill centre makes a part complete in one machine and beats two machines when second-setup scrap, lead time or unmanned hours matter.',
      film: 'eng.machining.turncell',
      title: 'Turn-mill centres: everything in one setup',
      pre: [
        {
          q: 'A flange is turned on a lathe today, and then gets its bolt holes on a milling machine. What is the biggest gain if one machine does both?',
          options: ['A lower hour rate, because one machine is simpler', 'One setup: less waiting, and the holes sit true to the turned part', 'No CNC program is needed for the second operation', 'The tools last longer when they stay in one machine'],
          answer: 'One setup: less waiting, and the holes sit true to the turned part',
          why: 'Every time a part is clamped again it costs time and shifts a little. In one setup everything stays on the same reference.',
        },
      ],
      parts: [
        {
          id: 'cell',
          title: 'A lathe that also mills',
          teach: [
            'A turn-mill centre is a CNC lathe that can also mill and drill. The part spins in the main spindle as usual, but the turret, the rotating disc that holds the tools, also carries driven tools: cutters and drills with their own small motor.\n\nSo one machine makes a shaft with a flat, a keyway and cross holes, or a flange with a bolt-hole pattern. That is called complete machining: from bar to finished part in one machine.',
          ],
          why: [
            'A tool with its own motor can spin even when the main spindle stands still. That lets a lathe mill and drill, so the part does not have to go to a second machine.',
          ],
          simpler: [
            'Think of a pocket knife with a blade, a screwdriver and little pliers. You do not have to walk to the toolbox for each little job. A turn-mill centre is such a pocket knife: turning, milling and drilling in the same machine.',
          ],
          ask: ['r0'],
        },
        {
          id: 'axes',
          title: 'C axis, Y axis and sub-spindle',
          teach: [
            'Two extra axes make it possible. The C-axis stops the main spindle at a controlled angle, or turns it slowly: that is how you drill six holes exactly 60° apart. The Y-axis moves the tool above or below the centre line, so you can mill a flat or keyway straight.\n\nMany machines also have a second spindle, the sub-spindle. It takes over the part, so the back side gets machined too without anyone turning it around.',
          ],
          why: [
            'A controlled angle of the spindle and a sideways move of the tool give you places all around the part. Without those two the tool can only move along the centre line.',
          ],
          simpler: [
            'Think of a lazy Susan in the middle of a table. You stop it at the dish you want and take some. The C axis stops the part at an angle in the same way, so the tool can reach it all around.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'night',
          title: 'Unmanned turning',
          teach: [
            'Running unmanned. A bar feeder pushes a bar of about 3 metres a little further into the spindle each time. The machine makes a part, parts it off (cuts it loose) and starts the next one. That way it keeps running after the last shift, into the night.\n\nThat only works if three things are right: chips break short, so nothing jams; tool life (how long an edge lasts) is monitored, with sister tools (identical spares) ready; and the size stays stable, or the machine measures it itself.',
          ],
          why: [
            'A machine can only run unmanned if nobody has to step in. So material feeding, chip removal and tool wear all have to be handled by themselves.',
          ],
          simpler: [
            'Think of a bread machine that you fill in the evening and let run overnight. Dough, timing and heat must be right beforehand, or there is a failed loaf in the morning. Unmanned turning asks for everything to be arranged beforehand.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'wins',
          title: 'When the complete machine wins',
          teach: [
            'When does one complete machine beat two simple ones? The hour rate (cost per machine hour) of a turn-mill centre is much higher, and programming and setting up are more complex. It wins when the second setup causes scrap on the position between turned and milled features, when lead time matters, or when unmanned hours bring the cost per hour down.\n\nGood questions: how many hours a week does it run unmanned? What does the second setup cost today in waiting and scrap? How much capacity goes into setups?',
          ],
          why: [
            'A complete machine costs more per hour. Against that, every hand-over between two machines costs waiting time, setting up and a new clamping, and none of that is in the hourly rate.',
          ],
          simpler: [
            'Think of a house move where you choose between many trips with small vans or the big removal truck. The truck itself costs more, but you save the back-and-forth, the waiting and the chance that something gets lost.',
          ],
          ask: ['r3'],
        },
        {
          id: 'flange',
          title: 'A flange: one machine or two',
          example: {
            kind: 'faded',
            text: 'A Ø80 flange now goes over two machines: 4.0 minutes on a CNC lathe at €70 per hour, and 3.0 minutes on a CNC mill at €80 per hour (assumed hour rates). That is 4.0 / 60 × 70 + 3.0 / 60 × 80 = €4.67 + €4.00 = €8.67 machine cost per part.\n\nA turn-mill centre makes it complete in 6.0 minutes. Assume a manned hour rate of €120. Then it costs 6.0 / 60 × 120 = €12.00 per part: more expensive.',
            ask: 'At what hour rate does the turn-mill centre cost the same per part as the two machines together? And what does that say about unmanned hours?',
            reveal: '€8.67 per part divided by 6.0 minutes, times 60: €86.70 per hour. Manned, at €120, it loses on machine cost.\n\nIt wins when a good share of its hours is unmanned, with no operator in the rate, or when the second setup really costs money today: scrap on the position of the holes, an extra changeover per order, and days of waiting between machines. Count those in before you approve or reject the investment.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “On hour rate it always loses. You buy it for the nights on the bar feeder, and because the holes finally line up with the turned diameter.”',
      recall: [
        {
          q: 'What makes a turn-mill centre different from a plain CNC lathe?',
          options: ['The part stands still and the tool spins around it', 'The main spindle turns much faster than on a plain lathe', 'The turret holds driven tools: cutters and drills with a motor', 'It has a second turret that works faster than a plain lathe'],
          answer: 'The turret holds driven tools: cutters and drills with a motor',
          why: 'The turret carries tools with their own motor. That lets the machine mill and drill while the part stays in the spindle.',
        },
        {
          q: 'What does the C-axis do on a turn-mill centre?',
          options: ['It moves the tool sideways above the centre line', 'It stops the spindle at a set angle for driven tools', 'It pushes the bar forward into the spindle', 'It clamps the part in the spindle'],
          answer: 'It stops the spindle at a set angle for driven tools',
          why: 'Without a C-axis the spindle only spins freely. With one you can stop it at an angle and put holes or flats at fixed places around the part.',
        },
        {
          q: 'What do you need to run a lathe unmanned at night?',
          options: ['Just a faster program', 'A higher cutting speed', 'An extra operator on the night shift', 'A bar feeder, short chips and monitored tool life'],
          answer: 'A bar feeder, short chips and monitored tool life',
          why: 'The bar feeder supplies the material; short chips prevent jams; monitored tool life with sister tools prevents a broken edge in the middle of the night.',
        },
        {
          q: 'A turn-mill centre costs much more per hour than a plain lathe. Which question helps most in deciding?',
          options: ['What does the second clamping cost now in waiting and scrap?', 'Which machine has the nicest control?', 'How many tools fit in the turret?', 'What does the supplier’s cheapest machine cost?'],
          answer: 'What does the second clamping cost now in waiting and scrap?',
          why: 'The higher hourly rate can only be judged against what the second clamping costs now in waiting and scrap. The other questions are not about the cost of the hand-over.',
        },
        {
          q: 'A part must also be machined on its back side, without anyone turning it round by hand. What does the machine need?',
          options: ['A C-axis, because it turns the part round', 'A bigger turret with more driven tools', 'A sub-spindle that takes over the part', 'A bar feeder that pushes the bar forward'],
          answer: 'A sub-spindle that takes over the part',
          why: 'A sub-spindle takes the part over from the main spindle, so the back side is machined without anyone turning it round. A C-axis only stops the spindle at an angle.',
        },
      ],
      practice: [
        {
          q: 'Match each part to what it does.',
          kind: 'match',
          pairs: [
            ['C axis', 'Stops the main spindle at a controlled angle'],
            ['Y axis', 'Moves the tool above or below the centre line'],
            ['Sub-spindle', 'Takes over the part for the back side'],
            ['Driven tools', 'Milling and drilling with their own motor in the turret'],
          ],
          why: 'The C axis controls the spindle angle, the Y axis moves sideways, the sub-spindle takes over the part and driven tools make milling and drilling possible in the lathe.',
        },
        {
          q: 'Put the steps of unmanned turning with a bar feeder in order.',
          kind: 'order',
          items: ['The bar feeder pushes the bar a bit further into the spindle', 'The machine turns a part', 'It parts the piece off', 'It starts on the next piece'],
          why: 'The feeder moves the bar forward, the machine makes the part, parts it off and starts again. That way it keeps going without anyone there.',
        },
      ],
      situation: {
        scene: 'Board meeting at a family business in the east of the Netherlands. The workshop manager wants to buy a turn-mill centre to replace two old machines. The finance director only sees a much higher hour rate.',
        ask: 'Which questions do you ask to get the conversation onto the right numbers?',
        model: 'Which parts will run on it, and how many of them go over two machines today? What does that second setup cost us now: waiting time, an extra changeover per order, scrap on the position between turned and milled features? How many hours a week can it run unmanned with a bar feeder, and is our programming ready for that? Then we compare cost per part, not hour rate.',
        rubric: [
          'Asks which parts have two setups today',
          'Puts a number on the second setup: waiting, changeovers, scrap',
          'Asks about unmanned hours and compares cost per part instead of hour rate',
        ],
      },
      sayIt: 'Explain to a finance director in 60 seconds when one expensive turn-mill machine is cheaper than two simple machines.',
      terms: [
        { term: 'Turn-mill centre', def: 'A CNC lathe with driven tools and extra axes, so it can also mill and drill a part.' },
        { term: 'Driven tools', def: 'Cutters and drills with their own motor in the turret of a lathe.' },
        { term: 'C-axis', def: 'Controlled rotation of the main spindle, so you can drill or mill at a fixed angle.' },
        { term: 'Y-axis', def: 'On a turn-mill centre: tool movement above or below the centre line of the part.' },
        { term: 'Bar feeder', def: 'A device that keeps pushing bar stock into the spindle, so a lathe runs on without an operator.' },
        { term: 'Complete machining', def: 'Finishing a part entirely in one machine, without moving it to a second machine.' },
      ],
    },
    {
      id: 'eng.machining.mill',
      gist: 'A machining centre changes its own tools, and a round cutter leaves an inside corner with at least the radius of the cutter.',
      film: 'eng.machining.mill',
      figure: 'eng.machining.mill',
      title: 'Milling: the machining centre',
      pre: [
        {
          q: 'What makes a machining centre different from a plain milling machine?',
          options: ['It is smaller and cheaper, made for light work', 'It is CNC-controlled and swaps its own tools from a magazine', 'The part spins while the tool stays in place', 'It has no spindle, because the table does the cutting'],
          answer: 'It is CNC-controlled and swaps its own tools from a magazine',
          why: 'A machining centre is a CNC milling machine with an automatic tool changer. So one program can face, mill pockets, drill and tap without anyone stepping in.',
        },
      ],
      parts: [
        {
          id: 'centre',
          title: 'The machining centre',
          teach: [
            'Most milled parts come from a machining centre: a CNC milling machine that changes its own tools. Behind a door with a window is the table, with the part clamped on it in a vice or fixture. Above the table is the spindle, which spins the tool.\n\nTo one side is the magazine with dozens of tools in holders. The program calls up a tool, the tool changer puts it into the spindle in a few seconds, and the next operation starts.',
            'Three axes. On a vertical machining centre, the most common kind, the spindle stands upright. X is left-right, Y front-back and Z up-down; usually the table moves in X and Y and the spindle in Z.\n\nOn a horizontal machining centre the spindle lies flat and the table rotates, so you reach four sides of a block. You see those for series and heavy work, often with two pallets: the operator clamps one part while the other is being machined.',
          ],
          why: [
            'A tool change costs downtime unless the machine does it itself. With a magazine and a changer one operation follows the next right away, without anyone having to change anything over.',
            'Three directions pin down every point in space. The spindle can reach anywhere that way, but only from one side; on a horizontal centre the table turns too, which gives more sides.',
          ],
          simpler: [
            'Think of a jukebox. It picks the record you choose from the stack by itself, puts it on the player, and the music starts. A machining centre picks a tool from its magazine by itself and puts it in the spindle in the same way.',
            'Think of a claw machine at the fair. The claw moves left-right, front-back and up-down, and that way it can reach anywhere in the box. A milling machine moves in the same way.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'cutters',
          title: 'Face mill and end mill',
          teach: [
            'Two kinds of cutters. A face mill is a wide disc with inserts all around: it makes the top of a block flat in a few passes. An end mill is a narrow bar with cutting edges on its side and tip: it makes slots, side walls and pockets.\n\nEnd mills are often solid carbide and have a few cutting edges, called teeth. More teeth can feed faster, but leave less room for the chips.',
          ],
          why: [
            'A wide disc with inserts all round takes a large flat in each pass, whereas a narrow rod with cutting edges on its side and tip can cut deeper and narrower. The shape of the tool decides what you make.',
          ],
          simpler: [
            'Think of a potato peeler and a pointed knife. With the wide peeler you take a flat layer off a large surface; with the tip of the pointed knife you dig out small grooves.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'shapes',
          title: 'Pockets, contours and corners',
          teach: [
            'What you mill. A pocket is a recess with a floor, like a small tray in the part. A contour is the outline: the end mill runs with its side along the outside or inside of the shape.\n\nA round cutter never makes a sharp inside corner: the corner is at least as round as the cutter’s radius. A Ø10 cutter leaves an inside corner with a 5 mm radius. If the drawing wants it sharper, it becomes a smaller, slower cutter, or spark erosion (EDM).',
          ],
          why: [
            'The cutter itself has a round cross-section. A round shape never fits fully into a sharp corner, so the corner ends up at least as round as the cutter.',
          ],
          simpler: [
            'Think of a round spoon you use to scoop out a square tub. However hard you try, a rounded bit is left in the corner. The cutter is round, so the inside corner ends up round too.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'lid',
          title: 'A pump housing cover',
          example: {
            kind: 'worked',
            text: 'A cover for a pump housing from an aluminium block of 100 × 80 × 25 mm, on a vertical machining centre. The program, with the times the CAM software (the program that plans the tool’s route) predicts:\n\nT1, face mill: the top flat, 1 minute. T2, Ø10 end mill: rough a pocket of 60 × 40 mm and 8 mm deep, 3 minutes. T3, Ø8 end mill: finish the pocket and the outside contour, 2 minutes. T4 and T5: spot (a short starting dimple) and drill four holes, 1 minute.\n\nTogether 7 minutes, plus 1 minute loading and unloading: 8 minutes per part. The inside corners of the pocket get a 4 mm radius, the radius of the Ø8 cutter.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “You can’t get a sharp inside corner with a ten-millimetre cutter. Ask the customer if a five-millimetre radius is fine; otherwise it’s a tiny cutter and a much longer cycle.”',
      recall: [
        {
          q: 'A pocket is milled with a Ø10 end mill. What is the smallest radius the inside corners can get, in mm?',
          number: 5,
          tolerance: 0.1,
          unit: 'mm',
          why: 'The corner is as round as the cutter’s radius: 10 / 2 = 5 mm.',
        },
        {
          q: 'Which tool do you use to make the large top face of a block flat in a few passes?',
          options: ['A reamer', 'A face mill', 'A tap', 'A lathe tool'],
          answer: 'A face mill',
          why: 'A face mill is a wide disc with inserts all around, made for milling flat faces.',
        },
        {
          q: 'What does the Z-axis do on a vertical machining centre?',
          options: ['Table left-right', 'Table front-back', 'Spindle up and down', 'Turns the part round'],
          answer: 'Spindle up and down',
          why: 'X and Y usually move the table; Z moves the spindle, and so the tool, up and down.',
        },
        {
          q: 'What is a pocket in milling?',
          options: ['The space behind the machine door', 'A hole straight through the part', 'The outer outline of the part', 'A recess with a floor, milled into the part'],
          answer: 'A recess with a floor, milled into the part',
          why: 'A pocket is a tray in the part; the outer outline is called the contour.',
        },
        {
          q: 'A customer demands a sharp inside corner in a milled pocket. Even the smallest cutter that fits has a radius. What is the most sensible reaction?',
          options: ['Say it can be done with a bigger cutter if you mill slower', 'Use a face mill instead, because it cuts sharp corners', 'Ask if a small radius is allowed; a sharp corner needs spark erosion', 'Skip the corner on the drawing and just mill the pocket'],
          answer: 'Ask if a small radius is allowed; a sharp corner needs spark erosion',
          why: 'A round cutter always leaves a radius. If the customer wants it sharper, that costs a smaller, slower cutter or spark erosion, so first ask whether a radius is allowed.',
        },
      ],
      practice: [
        {
          q: 'Match each tool or axis to its job.',
          kind: 'match',
          pairs: [
            ['Face mill', 'Making the top of a block flat in a few passes'],
            ['End mill', 'Cutting slots, side walls and pockets'],
            ['Z axis', 'Moving the spindle up and down'],
            ['Tool changer', 'Putting a tool from the magazine into the spindle'],
          ],
          why: 'The face mill makes big flats, the end mill slots and pockets, the Z axis moves the spindle up and down and the changer puts the tool in the spindle.',
        },
        {
          q: 'Put the steps of a tool change in order.',
          kind: 'order',
          items: ['The program calls up a tool', 'The changer takes the tool from the magazine', 'It puts the tool into the spindle', 'The next operation starts'],
          why: 'The program asks for the tool, the changer takes it and puts it in the spindle, and then the next operation starts, within a few seconds.',
        },
      ],
      situation: {
        scene: 'You walk through the milling department with a production manager. He points at a machining centre with its door open: “That one stands still half the time, and there’s plenty of work.” An operator is re-clamping a part and looking for a tool holder.',
        ask: 'What do you ask?',
        model: 'Where does the idle time go: re-clamping, finding and measuring tools, waiting for a program or for the first-off check? How many setups does an average part have? And are the tools for the next order ready before this one is done? Let’s log for one shift what happens whenever the spindle is not turning.',
        rubric: [
          'Asks where the idle time actually goes',
          'Asks about setups per part and getting tools ready in advance',
          'Proposes measuring for one shift instead of guessing',
        ],
      },
      sayIt: 'Explain to a new planner in 60 seconds what a machining centre is and how a milling program turns a block into a cover.',
      terms: [
        { term: 'Machining centre', def: 'A CNC milling machine that changes its own tools from a magazine.' },
        { term: 'Face mill', def: 'A wide cutter with inserts all around, for milling large flat faces.' },
        { term: 'End mill', def: 'A narrow cutter that cuts with its side and tip; for slots, side walls and pockets.' },
        { term: 'Pocket', def: 'A recess with a floor, milled into the part.' },
        { term: 'Contour', def: 'The outline of a shape, which the cutter follows with its side.' },
      ],
    },
    {
      id: 'eng.machining.millfeeds',
      gist: 'In milling, think in cutting speed and feed per tooth, not S and F: raise the speed and leave F alone, and the cutter rubs.',
      film: 'eng.machining.millfeeds',
      figure: 'eng.machining.mill',
      title: 'Cutting data in milling',
      pre: [
        {
          q: 'A cutter with 4 teeth runs at 1,000 rpm. How many times per minute does a cutting edge take a bite out of the material?',
          options: ['250 times', '1,000 times', '4,000 times', '40,000 times'],
          answer: '4,000 times',
          why: 'In each revolution every tooth cuts once: 4 × 1,000 = 4,000 bites per minute.',
        },
      ],
      parts: [
        {
          id: 'speed',
          title: 'Spindle speed and feed per tooth',
          teach: [
            'In milling the tool spins, so the spindle speed follows from the cutter’s diameter: n = Vc × 1,000 / (π × D), the same formula as in turning.\n\nTake a Ø12 end mill in steel and a cutting speed of 150 m/min, a common starting value for carbide in steel. Then n = 150,000 / (π × 12) = 150,000 / 37.7 = 3,980 rpm. The real cutting speed comes from the tool supplier’s catalogue, per material and per cutter.',
            'Feed per tooth (fz) is how far each cutting edge advances per revolution: the thickness of the bite it takes. Usually a few hundredths to a tenth of a millimetre.\n\nThe table feed (vf) is the speed at which cutter and part move past each other, in mm/min: vf = fz × number of teeth (z) × spindle speed (n). With fz 0.05 mm, 3 teeth and 3,980 rpm: 0.05 × 3 × 3,980 = 597 mm/min. That number is the F in the program.',
          ],
          why: [
            'Cutting speed depends on the circumference that passes the cutting edge. A bigger cutter has a bigger circumference, so it turns slower to keep the same speed past the edge.',
            'Each tooth takes a bite with every revolution. The speed at which table and part move past each other follows from the thickness of that bite, the number of teeth and how often the cutter turns.',
          ],
          simpler: [
            'Think of a measuring wheel you roll along the ground. A small wheel has to turn more often to cover the same distance than a big wheel. In the same way a small cutter turns faster than a big cutter.',
            'Think of a cheese grater with many holes. Each hole takes a small bit of cheese with every stroke. Grate faster with more holes and far more cheese comes off.',
          ],
          ask: ['r0'],
        },
        {
          id: 'engage',
          title: 'Depth, width and volume of cut',
          teach: [
            'How much the cutter takes is set by two numbers. The depth of cut (ap) is how deep it cuts along the cutter’s length. The width of cut (ae) is how far it sits sideways in the material.\n\nThe metal removal rate, the amount of metal per minute, is Q = ap × ae × vf / 1,000, in cm³/min. With ap 10 mm, ae 3 mm and vf 597 mm/min: 10 × 3 × 597 / 1,000 = 17.9 cm³/min. That number lets you compare two approaches fairly.',
          ],
          why: [
            'What the cutter removes per minute is the volume of the slot it cuts: width, depth and the distance it travels. So those three together decide the metal removal rate.',
          ],
          simpler: [
            'Think of digging a ditch. How much soil you shift in the same time depends on how wide and how deep the ditch is and how fast you move forward. Those measures together decide what goes.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'floor',
          title: 'Where it goes wrong',
          teach: [
            'Where it goes wrong on the floor. Raise the spindle speed and leave the F in the program alone, and you lower the feed per tooth. The edge then rubs instead of cutting: heat, wear, sometimes chatter. The other way round, too much feed per tooth can break the edge.\n\nThat is why engineers think in fz and Vc, not in F and S. A good question when someone says a cutter “doesn’t last”: what fz does the catalogue give, and what are you really running?',
          ],
          why: [
            'An edge only cuts well when each tooth takes a bite of the right thickness. If the cutter turns faster at the same table feed, the bite gets thinner, and a chip that is too thin scrapes instead of cutting.',
          ],
          simpler: [
            'Think of a paint scraper. With enough pressure a neat strip of paint comes off, but with too little pressure it only rubs over the paint and gets warm and blunt. A chip that is too thin does the same.',
          ],
          ask: ['r2', 'r3', 'c1'],
        },
        {
          id: 'pocket',
          title: 'Roughing a pocket',
          example: {
            kind: 'worked',
            text: 'Roughing a pocket of 60 × 40 mm and 10 mm deep in steel, with a Ø12 end mill with 3 teeth. Assumptions from the catalogue: Vc 150 m/min, fz 0.05 mm.\n\nSpindle speed: 150,000 / (π × 12) = 150,000 / 37.7 = 3,980 rpm. Table feed: 0.05 × 3 × 3,980 = 597 mm/min. With ap 10 mm (the full depth) and ae 3 mm (a quarter of the cutter): Q = 10 × 3 × 597 / 1,000 = 17.9 cm³/min.\n\nThe pocket is 60 × 40 × 10 = 24,000 mm³ = 24 cm³. So at least 24 / 17.9 = 1.3 minutes of cutting, plus entry and exit moves.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “You turned up the S but left the F alone, so it’s rubbing. Work it back to feed per tooth and you’ll see it’s at half the catalogue.”',
      recall: [
        {
          q: 'What determines the table feed in milling?',
          options: ['The diameter of the cutter and the depth of the cut', 'The depth of cut, the width of cut and the coolant flow', 'The material, the coating and the length of the cutter', 'The feed per tooth, the number of teeth and the spindle speed'],
          answer: 'The feed per tooth, the number of teeth and the spindle speed',
          why: 'Each tooth takes a bite per revolution. The table feed follows from the thickness of that bite, the number of teeth and how often the cutter turns.',
        },
        {
          q: 'What do you use to find how much metal a cutter removes per minute?',
          options: ['With the spindle speed and the number of teeth of the cutter', 'With the depth of cut, the width of cut and the table feed together', 'With the diameter and the length of the cutter', 'With the number of tools in the magazine'],
          answer: 'With the depth of cut, the width of cut and the table feed together',
          why: 'The volume per minute is the volume of the slot: how deep, how wide and how far the cutter advances per minute. Those three together decide the metal removal rate.',
        },
        {
          q: 'An operator doubles a cutter’s spindle speed but leaves the table feed F the same. What happens to the feed per tooth?',
          options: ['It doubles, so the chip gets thicker', 'It stays the same, since the table feed stays', 'It halves, so the edge starts to rub', 'It drops to a quarter of what it was'],
          answer: 'It halves, so the edge starts to rub',
          why: 'fz = vf / (z × n). Twice the speed at the same vf gives half the feed per tooth.',
        },
        {
          q: 'Why do engineers work with feed per tooth, and not just with the F in the program?',
          options: ['Because fz is the chip thickness per edge, which decides whether it cuts well', 'Because the F in the program is the same on any machine', 'Because fz is a fixed number for any cutter and material', 'Because a table feed in mm/min does not affect the cycle time'],
          answer: 'Because fz is the chip thickness per edge, which decides whether it cuts well',
          why: 'F depends on speed and number of teeth; fz is what the edge actually feels, and what the supplier specifies.',
        },
        {
          q: 'A programmer doubles the table feed to save time and leaves the spindle speed alone. What happens to the feed per tooth?',
          options: ['It halves, so the cutter starts to scrape', 'It stays the same, because the spindle speed has not changed', 'It doubles, and a chip that is too thick can break the cutting edge', 'That depends on the diameter of the cutter'],
          answer: 'It doubles, and a chip that is too thick can break the cutting edge',
          why: 'The feed per tooth is the table feed divided by the number of teeth times the spindle speed. Double the table feed at the same speed is double the feed per tooth, and that can be too much for the cutting edge.',
        },
      ],
      practice: [
        {
          q: 'Match each symbol to what it means.',
          kind: 'match',
          pairs: [
            ['fz', 'Feed per tooth'],
            ['vf', 'Table feed in mm/min'],
            ['ap', 'Depth of cut: how deep the cutter cuts along its length'],
            ['ae', 'Width of cut: how far the cutter sits sideways in the material'],
          ],
          why: 'fz is the thickness of the bite per tooth, vf the speed of table and part, ap how deep along the length and ae how far sideways.',
        },
        {
          q: 'An operator raises the spindle speed but leaves F in the program alone. What can go wrong? Choose all that apply.',
          kind: 'all',
          options: ['The cutting edge breaks because the chip is too thick', 'The cutting edge scrapes instead of cutting', 'The tool life gets longer', 'The cutting edge gets warmer', 'The cutting edge wears faster'],
          answers: ['The cutting edge scrapes instead of cutting', 'The cutting edge gets warmer', 'The cutting edge wears faster'],
          why: 'With a higher spindle speed and the same F the feed per tooth gets smaller: the edge scrapes, gets warmer and wears faster. That is the opposite of too thick chips or a longer tool life.',
        },
      ],
      situation: {
        scene: 'A tooling engineer at an agricultural machinery maker complains that the new carbide end mills “only last half a shift”. The supplier says they should last three times as long.',
        ask: 'What do you ask to get to the bottom of it?',
        model: 'What cutting speed and feed per tooth does the supplier give for this material, and what are we really running? Work the S and F in the program back to Vc and fz. How far does the cutter stick out, and what width of cut are we taking? If we are at half the catalogue feed, it will rub. Can we run one test cut with the catalogue values, with the supplier there?',
        rubric: [
          'Asks for the catalogue values against the real values',
          'Works S and F back to cutting speed and feed per tooth',
          'Proposes a joint test cut with the supplier',
        ],
      },
      sayIt: 'Explain to an operator in 60 seconds why a higher spindle speed also needs a higher table feed.',
      terms: [
        { term: 'Feed per tooth', def: 'fz: how far each cutting edge of a cutter advances per revolution, the thickness of the bite, in mm.' },
        { term: 'Table feed', def: 'vf: how fast cutter and part move past each other, in mm/min; vf = fz × z × n.' },
        { term: 'Width of cut', def: 'ae: how far the cutter sits sideways in the material, in mm.' },
        { term: 'Metal removal rate', def: 'Q: the amount of metal removed per minute, in cm³/min; Q = ap × ae × vf / 1,000.' },
      ],
    },
    {
      id: 'eng.machining.millstrategy',
      gist: 'Climb milling is standard on modern CNC machines; at small width of cut, correct feed per tooth for chip thinning; trochoidal milling often removes more.',
      film: 'eng.machining.millstrategy',
      figure: 'eng.machining.mill',
      title: 'Milling strategy: climb, chip thinning, trochoidal',
      pre: [
        {
          q: 'A cutter engages only 10% of its diameter in the side of the part. You keep the feed per tooth the same. What happens to the real chip thickness?',
          options: ['It gets thicker', 'It gets thinner than the feed per tooth', 'It stays equal to the feed per tooth', 'It goes to zero'],
          answer: 'It gets thinner than the feed per tooth',
          why: 'When the cutter sits only a little way into the material, each tooth meets the metal at a shallow angle. The chip comes out thinner than the feed per tooth you set.',
        },
      ],
      parts: [
        {
          id: 'climb',
          title: 'Climb and conventional milling',
          teach: [
            'In climb milling each tooth enters the material thick and leaves it thin. In conventional milling it is the other way round: the tooth starts at zero thickness, rubs briefly over the surface and ends thick.\n\nOn a modern CNC machine climb is the standard: less heat, longer tool life, a better surface. Conventional is still the choice on an old machine with play in the table drive, which climb milling can jerk forward.',
          ],
          why: [
            'In climb milling the tooth starts thick, where it cuts at once. In conventional milling it first rubs over the surface before it bites, and that gives heat and wear.',
          ],
          simpler: [
            'Think of cutting a tomato. Press the sharp knife straight down on the skin and it bites at once; drag it flat over the skin first and it only slides and squashes until it catches. Climb milling bites thick straight away, conventional milling rubs first.',
          ],
          ask: ['r1', 'r3', 'c0'],
        },
        {
          id: 'thin',
          title: 'Chip thinning',
          teach: [
            'Chip thinning. With the cutter only a little way into the material, the chip gets thinner than the feed per tooth. The maximum chip thickness is hex = 2 × fz × √(D × ae − ae²) / D.\n\nFor a Ø10 cutter at a 1 mm width of cut: √(10 − 1) = 3, so hex = 0.6 × fz. Enter the catalogue fz unchanged and the cutter rubs, so you raise fz until the real chip is right.',
          ],
          why: [
            'A cutter that sits only a small way sideways cuts a narrow arc of its circumference. So the chip is thin and never gets as thick as the feed per tooth says.',
          ],
          simpler: [
            'Think of an axe that only just grazes a tree trunk. A very thin chip comes off, much thinner than the distance the axe advances per swing. With a small width of cut the chip is thinner than the feed per tooth in the same way.',
          ],
          ask: ['r0'],
        },
        {
          id: 'troch',
          title: 'Trochoidal milling',
          teach: [
            'Trochoidal milling. CAM software (the program that plans the tool’s route) can mill a slot or pocket with small, circular passes: the cutter sits only about 5 to 15% of its diameter sideways in the material, but cuts along almost its full length. Suppliers also call it adaptive or dynamic milling.\n\nBecause each tooth cuts only briefly, heat and force stay low. So you use the whole cutting edge instead of just the tip, with a much higher table feed and longer tool life.',
            'What the process engineer weighs. A full slot in one go loads the cutter all around and easily causes vibration. Trochoidal often removes more volume per minute, but the program gets longer, and the machine must accelerate quickly in the curves.\n\nGood questions when choosing a strategy: is the feed corrected for the width of cut? How much of the cutting length do we use? And what does the metal removal rate, not the table feed, say about the old and the new approach?',
          ],
          why: [
            'A tooth that stays in the material only briefly has time to cool before it cuts again. That lets you cut deep and fast without it getting too hot.',
            'A full slot loads the cutter all round at once, which causes vibration. Small paths spread the load, but make the program longer and need a machine that can accelerate quickly in the bends.',
          ],
          simpler: [
            'Think of a broom. With short, quick strokes along the edge you sweep the dirt away without tiring your arm. Pushing through the whole width together is far heavier. Trochoidal milling takes a narrow strip each time.',
            'Think of a hiker who has to climb a steep mountain. Straight up is hard and they soon run out of steam; a winding path is longer but much calmer. Trochoidal milling is such a winding path: a longer program, but a calmer process.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'pocket',
          title: 'A pocket in steel',
          example: {
            kind: 'faded',
            text: 'A pocket in steel is milled trochoidally with a Ø10 end mill with 4 teeth, at 6,000 rpm and a width of cut of 1 mm. The catalogue gives a chip thickness of 0.05 mm. The programmer enters fz 0.05: table feed 0.05 × 4 × 6,000 = 1,200 mm/min.\n\nBut at a width of cut of 1 mm the real chip is 2 × √(10 × 1 − 1) / 10 = 0.6 times fz: 0.6 × 0.05 = 0.03 mm. The cutter rubs and wears fast.',
            ask: 'Which feed per tooth and which table feed go with this, so the real chip is 0.05 mm again?',
            reveal: 'fz = 0.05 / 0.6 = 0.083 mm. Table feed: 0.083 × 4 × 6,000 = 2,000 mm/min, about 67% faster than before.\n\nThat feels scary to the operator, but the cutter now really cuts and lasts longer. Try it on one pocket, look at the chips and the spindle load, and store the new values in the CAM software’s tool library, so the next programmer uses them too.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “At one millimetre sideways you get chip thinning, so the feed has to go up. At twelve hundred it rubs, at two thousand it cuts.”',
      recall: [
        {
          q: 'The cutter sits only a small way sideways in the material and the catalogue gives a chip thickness. What do you do with the feed per tooth?',
          options: ['Lower it, because the cutting edge is loaded more heavily', 'Choose it as small as possible, because a thin chip is safe', 'Raise it, so that the real chip is as thick as the catalogue intends', 'Leave it the same as the catalogue'],
          answer: 'Raise it, so that the real chip is as thick as the catalogue intends',
          why: 'With a small width of cut the real chip is thinner than the feed per tooth. Raise the feed per tooth and the real chip is as intended again, so the cutter does not scrape.',
        },
        {
          q: 'What marks climb milling?',
          options: ['The tooth starts at zero chip thickness and ends thick', 'The tooth starts thick and ends thin', 'The cutter does not spin', 'It works on a lathe, not on a mill'],
          answer: 'The tooth starts thick and ends thin',
          why: 'Climb: thick in, thin out. That means less rubbing on entry, less heat and a better surface.',
        },
        {
          q: 'Why does trochoidal milling use a small width of cut?',
          options: ['To keep the program shorter and the machine simpler', 'Because the machine cannot handle a larger width of cut', 'To save coolant and make the chips easier to collect', 'Heat and force stay low, so the whole edge can cut at high feed'],
          answer: 'Heat and force stay low, so the whole edge can cut at high feed',
          why: 'Each tooth cuts only briefly, so it cools between bites. That lets you cut deep and fast.',
        },
        {
          q: 'When do you still choose conventional milling on purpose?',
          options: ['On an older machine with play in the table drive', 'In aluminium, because the chips are soft', 'On a finishing pass, because it gives a finer surface', 'On a modern CNC machine, because it is stiffer'],
          answer: 'On an older machine with play in the table drive',
          why: 'Climb milling pulls the table forward; with play in the drive it can jerk. Modern CNC machines have almost no such play.',
        },
        {
          q: 'A supplier says trochoidal milling is twice as fast, because the table feed in the program doubles. Which number do you ask for to check that?',
          options: ['The number of teeth and the diameter of the cutter', 'The length of the program in lines of code', 'The metal removed per minute, in cm³ per minute', 'The top speed of the machine’s axes'],
          answer: 'The metal removed per minute, in cm³ per minute',
          why: 'On a narrow path the cutter takes only a thin strip, so a higher table feed does not have to mean more metal. The volume per minute combines depth, width and feed, so it shows whether the new approach really removes more.',
        },
      ],
      practice: [
        {
          q: 'Which statements about climb milling on a modern CNC machine are true? Choose all that apply.',
          kind: 'all',
          options: ['The tooth starts at zero chip thickness', 'Less heat is produced', 'The tool life is longer', 'It does not work with a small width of cut', 'It is forbidden on modern machines'],
          answers: ['Less heat is produced', 'The tool life is longer'],
          why: 'Climb milling goes in thick and out thin, so there is less heat and the tool lasts longer. Starting at zero thickness is conventional milling.',
        },
        {
          q: 'Match each term to what it means.',
          kind: 'match',
          pairs: [
            ['Climb milling', 'Thick in, thin out'],
            ['Conventional milling', 'In at zero thickness, thick out'],
            ['Chip thinning', 'A thinner chip at a small width of cut'],
            ['Trochoidal', 'Small round paths with a small width of cut'],
          ],
          why: 'Climb and conventional milling differ in where the chip is thick, chip thinning comes from a small width of cut and trochoidal milling uses exactly such small paths.',
        },
      ],
      situation: {
        scene: 'Meeting with a CAM programmer and the milling team leader. The programmer wants to mill all pockets trochoidally from now on; the team leader finds the programs “too long and scarily fast”.',
        ask: 'How do you help them reach a decision?',
        model: 'Let’s measure it on one common part: cycle time, metal removal rate, cutter life and surface, old against new. Are the feeds corrected for chip thinning, and can this machine really reach that table feed in the curves? If it saves time and tooling per part, we make it the standard on those machines, and we explain to the operators why it is allowed to run that fast.',
        rubric: [
          'Proposes measuring one part, old against new',
          'Asks about chip thinning and what the machine can handle',
          'Thinks about explaining it to the operators when introducing it',
        ],
      },
      sayIt: 'Explain to a team leader in 60 seconds why a cutter that cuts only a little way sideways must feed faster.',
      terms: [
        { term: 'Climb milling', def: 'Milling where each tooth enters the material thick and leaves thin; the standard on modern CNC machines.' },
        { term: 'Conventional milling', def: 'Milling where each tooth starts at zero thickness and ends thick; still used on machines with play.' },
        { term: 'Chip thinning', def: 'At a small width of cut the real chip is thinner than the feed per tooth, so the feed must go up.' },
        { term: 'Trochoidal milling', def: 'Milling with small circular passes, a small width of cut and almost the full cutting length, at high feed.' },
      ],
    },
    {
      id: 'eng.machining.fiveaxis',
      gist: 'A five-axis machine saves setups; most suppliers use 3+2, and simultaneous motion is needed for free-form shapes such as impellers and turbine blades.',
      film: 'eng.machining.fiveaxis',
      figure: 'eng.machining.fiveaxis',
      title: 'Five-axis milling: 3+2 or simultaneous',
      pre: [
        {
          q: 'A block must be machined on five sides. On a three-axis machine the cutter only reaches the top. How many times must the block be re-clamped at least?',
          options: ['Not once', 'Once', 'Four times', 'Twice'],
          answer: 'Four times',
          why: 'Five sides, and each setup reaches one of them: the first setup plus four re-clamps.',
        },
      ],
      parts: [
        {
          id: 'machine',
          title: 'Five axes and 3+2',
          teach: [
            'A five-axis machine has two rotary axes on top of X, Y and Z. Usually the part sits on a trunnion table: a table that tilts and rotates. On large machines the spindle head tilts instead of the table.\n\nThat way the cutter reaches five sides of a block in one setup; only the bottom, where it is clamped, is left.',
            'In 3+2 machining the machine tilts the part to a fixed angle, locks the rotary axes and then simply mills with X, Y and Z. Then the next angle. Programming is like three-axis work, and the locked axes keep the machine stiff.\n\nThis is what most suppliers do with a five-axis machine: blocks, housings, fixtures. The gain is fewer setups and shorter tools: you tilt the part towards the cutter, instead of plunging a long cutter with a big overhang deep into it.',
          ],
          why: [
            'A table that tilts and turns points each side of the block at the cutter. So the part does not have to be unclamped for a new side.',
            'If the rotary axes are locked while milling, the machine is as stiff as an ordinary three-axis one. You gain from the tilting without the hard programming work of moving all at once.',
          ],
          simpler: [
            'Think of a globe on a stand. You turn and tilt it and bring each country towards you without picking it up. A tilting table does that with a part under the cutter.',
            'Think of a photographer who sets the tripod to the right angle, locks the head and only then takes a picture. A fixed position is stable. The machine works like that: it tilts, locks the axes and then mills.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'sim',
          title: 'Simultaneous five-axis',
          teach: [
            'In simultaneous 5-axis all five axes move at once, so the cutter stays at an angle to a curved surface all the time. You need that for free-form shapes: the blades of a pump impeller (the spinning wheel inside a pump), turbine blades, some moulds and dies.\n\nIt takes more expensive CAM software, experienced programmers, a simulation that finds collisions in advance, and an accurate machine. For a block with a few angled holes it is overkill.',
          ],
          why: [
            'A curved surface has a different angle at every point. To keep the cutter at the same angle to it, all the axes have to move along together.',
          ],
          simpler: [
            'Think of a hairdresser cutting around a round head. They keep the scissors at a good angle even while working round the head, by constantly tilting hand and scissors along.',
          ],
          ask: ['r2'],
        },
        {
          id: 'pay',
          title: 'When it pays back',
          teach: [
            'When does it pay back? Every setup you remove saves changeover time, handling per part and a chance of position errors between features on different sides. Against that stand a more expensive machine and more expensive programming, and often a smaller work envelope (the space it can reach) than a three-axis machine of the same size.\n\nGood questions: how many setups do our parts have on average? How much scrap is on dimensions between two sides? And do we use the machine simultaneously, or really only for 3+2?',
          ],
          why: [
            'Each time you unclamp a part and clamp it again, it sits a fraction differently. That makes sizes between two sides less accurate and it costs time.',
          ],
          simpler: [
            'Think of a painting that you keep taking off the wall and hanging up again. Each time it hangs a fraction differently. A part that is clamped again and again ends up sitting slightly differently in the same way.',
          ],
          ask: ['r0', 'r3', 'c1'],
        },
        {
          id: 'housing',
          title: 'A housing with five sides',
          example: {
            kind: 'faded',
            text: 'An aluminium housing has features on five sides. On a three-axis machine it takes 4 setups, on a five-axis machine 1. Assumptions: batches of 50 parts, 40 batches a year. Each extra setup costs 30 minutes of changeover and measuring per batch, plus 3 minutes per part to re-clamp.\n\nPer batch that saves 3 × 30 = 90 minutes of changeover, and 3 × 3 × 50 = 450 minutes of re-clamping.',
            ask: 'How many hours a year does that save, and what else do you want to know before you back the investment?',
            reveal: '90 + 450 = 540 minutes = 9 hours per batch; × 40 batches = 360 hours a year. That is about a fifth of the hours of one 8-hour shift in a year of 220 working days (1,760 hours).\n\nAlso ask about scrap on dimensions between two sides, which largely disappears with one setup, and about utilisation: can the five-axis machine fill the freed-up hours? Put it next to the difference in machine price and hour rate.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “We’ve got a five-axis, but really we run almost everything 3+2 on it. Simultaneous is only for the impellers.”',
      recall: [
        {
          q: 'A housing goes from four clampings to one. Where is the gain mainly?',
          options: ['A higher cutting speed of the cutter itself', 'Fewer re-clampings and fewer position errors between sides', 'Cheaper clamping than on a three-axis machine', 'A smaller spindle that needs less power'],
          answer: 'Fewer re-clampings and fewer position errors between sides',
          why: 'Each clamping that goes saves set-up time and handling per piece, and removes a chance of a position error between features on different sides.',
        },
        {
          q: 'What does 3+2 machining mean?',
          options: ['Three tools that cut in two passes', 'The five axes move at the same time while cutting', 'The part tilts to a fixed angle, then you mill with X, Y and Z', 'Three setups on a machine with two spindles'],
          answer: 'The part tilts to a fixed angle, then you mill with X, Y and Z',
          why: 'Two rotary axes set the angle, three linear axes mill. The rotary axes stay locked while milling.',
        },
        {
          q: 'Which part really needs simultaneous five-axis milling?',
          options: ['The blades of a pump impeller', 'A rectangular block with four holes', 'A flat plate', 'A shaft with a keyway'],
          answer: 'The blades of a pump impeller',
          why: 'Curved free-form shapes need a cutter that keeps changing its angle; a block is fine with 3+2.',
        },
        {
          q: 'Why do dimensions between two sides get more accurate when the part stays in one setup?',
          options: ['Because the machine cuts faster in one setup', 'Because the tool stays sharper in one setup', 'Because the cooling reaches every side better', 'Because every re-clamp adds a small position error'],
          answer: 'Because every re-clamp adds a small position error',
          why: 'In one setup all features share the same zero point; with re-clamping every small shift adds up.',
        },
        {
          q: 'A company bought a five-axis machine but runs almost everything as 3+2. Which question do you ask?',
          options: ['How many clampings do we save, and do we use simultaneous motion?', 'Why do we not simply run everything simultaneously?', 'Which supplier offers the cheapest five-axis machine today?', 'Which operator can programme the most complicated parts?'],
          answer: 'How many clampings do we save, and do we use simultaneous motion?',
          why: 'The good question puts the gain from fewer clampings next to the real use of simultaneous motion. The other questions assume an outcome or are not about costs and benefits.',
        },
      ],
      practice: [
        {
          q: 'Match each term to what it means.',
          kind: 'match',
          pairs: [
            ['Tilt-rotary table', 'A table that tilts and turns'],
            ['3+2 machining', 'Tilting to a fixed angle, then milling with X, Y and Z'],
            ['Simultaneous five-axis', 'All five axes move at the same time'],
            ['Working envelope', 'The space the machine can reach'],
          ],
          why: 'A tilt-rotary table gives the two extra axes, 3+2 locks them while milling, simultaneous moves everything at once and the working envelope is what the machine can reach.',
        },
        {
          q: 'You set the gain from fewer clampings next to what a five-axis machine costs. Which things do you put on the other side? Choose all that apply.',
          kind: 'all',
          options: ['More re-clamping time per piece', 'A more expensive machine', 'More expensive programming work', 'A bigger chance of position errors', 'Often a smaller working envelope'],
          answers: ['A more expensive machine', 'More expensive programming work', 'Often a smaller working envelope'],
          why: 'Against the gain stand a more expensive machine, more expensive programming work and often a smaller working envelope. More re-clamping time and more position errors belong to more clampings.',
        },
      ],
      situation: {
        scene: 'Investment meeting at a supplier to the semiconductor industry in the Eindhoven region. Engineering wants a simultaneous five-axis machine; the managing director asks you whether that is “the future”.',
        ask: 'What do you ask to make it concrete?',
        model: 'Which parts will run on it, and how many of them really have free-form shapes, against blocks that 3+2 can do as well? How many setups and changeover hours do we save a year, and how much scrap is there now on dimensions between sides? And do we have the CAM licences, the programmers and the simulation to run simultaneous safely? Then we know whether this is the future, or an expensive 3+2 machine.',
        rubric: [
          'Splits the parts into free-form work and 3+2 work',
          'Asks about setups saved and scrap between sides',
          'Asks about CAM, programmers and simulation as a precondition',
        ],
      },
      sayIt: 'Explain to a managing director in 60 seconds the difference between 3+2 and simultaneous five-axis, and when each pays off.',
      terms: [
        { term: 'Trunnion table', def: 'A machine table that tilts and rotates, so the cutter reaches five sides of a part.' },
        { term: '3+2 machining', def: 'Tilting the part to a fixed angle and then milling with X, Y and Z; the rotary axes stay locked.' },
        { term: 'Simultaneous 5-axis', def: 'All five axes move at once; needed for curved free-form shapes such as blades.' },
      ],
    },
    {
      id: 'eng.machining.drill',
      gist: 'A twist drill makes cheap but imprecise holes, a few hundredths oversize; read the drawing for what kind of hole is wanted.',
      film: 'eng.machining.drill',
      figure: 'eng.machining.drill',
      title: 'Drilling: the basics',
      pre: [
        {
          q: 'A Ø6 drill and a Ø24 drill run at the same cutting speed. Which one spins faster?',
          options: ['The Ø24, four times as fast', 'Both equally fast', 'The Ø6, four times as fast', 'The Ø6, twice as fast'],
          answer: 'The Ø6, four times as fast',
          why: 'Spindle speed is inversely proportional to diameter: a drill four times thinner must spin four times as fast to reach the same cutting speed at its outside.',
        },
      ],
      parts: [
        {
          id: 'drill',
          title: 'The twist drill',
          teach: [
            'Almost every part has holes: for bolts, pins, oil or cables. The standard tool is the twist drill: a bar with two cutting edges at the tip and two grooves that spiral around it. Along each flute the chips twist their way out.\n\nThe tip is a cone. The angle of that cone is the point angle: on ordinary high-speed steel (HSS) drills it is 118°. Drills of carbide, a much harder tool material, cost more, but drill much faster.',
          ],
          why: [
            'Two cutting edges on the tip cut together in a cone shape, and the spirals carry the chips out. That makes the drill a complete tool for a round hole.',
          ],
          simpler: [
            'Think of a water screw, the spiral that lifts water out of a ditch. The turning spiral carries the water upwards along its grooves. A twist drill carries chips out along its grooves in the same way, while the cutting edges at the tip do the cutting.',
          ],
          ask: ['r2'],
        },
        {
          id: 'walk',
          title: 'Centre drilling against wandering',
          teach: [
            'A drill that starts on a flat surface slides a fraction sideways before it bites. That is called drill wander. So you first make a short dimple with a centre drill: a short, stiff drill with a broad tip. The twist drill then finds its place.\n\nOn CNC machines a spot drill is often used for this; the idea is the same.',
          ],
          why: [
            'On a flat surface the tip has no grip and slides sideways before it bites. A small dimple gives the tip a place to settle.',
          ],
          simpler: [
            'Think of a walking stick on smooth tiles. Without grip the tip slides away; placed in a dip between the tiles it stays put. A spot drill gives the drill grip in the same way.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'rpm',
          title: 'Spindle speed per diameter',
          teach: [
            'Spindle speed works as in turning: n = Vc × 1,000 / (π × D), with Vc the cutting speed in m/min and D the diameter in mm. An HSS drill runs at about 20 to 30 m/min in mild steel, a carbide drill at about 80 to 120.\n\nAn Ø8 HSS drill at 25 m/min: 25,000 / (π × 8) = 25,000 / 25.1 = 995 rpm. Leave one speed set for all drills, and you burn the thick ones and let the thin ones rub.',
          ],
          why: [
            'A thick drill has a bigger circumference, so at the same spindle speed it cuts much faster. Leave the speed alone and the thick drill gets too hot while the thin one runs too slow.',
          ],
          simpler: [
            'Think of a ceiling fan. At the same turning speed the tip of a blade rushes through the air much faster than the part near the axle. A wide drill is such a blade tip: it cuts faster and gets too hot.',
          ],
          ask: ['r0'],
        },
        {
          id: 'holes',
          title: 'Kinds of holes',
          teach: [
            'A hole is not just a hole. On a drawing it can be a through hole or a blind hole, with a bottom. It can be a hole for a thread, or a fitted hole for a pin, with a tolerance of a few hundredths.\n\nA drilled hole is cheap but not precise: a few hundredths oversize, and its position shifts a little. Anything tighter needs a second tool afterwards. So always read what the drawing says next to the hole.',
          ],
          why: [
            'A drill never cuts perfectly round and straight: the tip and the cutting edges deviate a fraction. That makes a drilled hole a bit too big and not exactly in place, so tight fits need a second tool.',
          ],
          simpler: [
            'Think of trousers that are cut roughly to length in the shop. They are never quite right, so the tailor hems them to size. A drilled hole is roughly on size, and a follow-up step makes it exact.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'plate',
          title: 'Four holes in a plate',
          example: {
            kind: 'worked',
            text: 'A steel plate gets four Ø8 through holes for bolts, 20 mm deep, on a machining centre.\n\nStep 1: spot with a spot drill, a few seconds per hole. Step 2: drill with an Ø8 HSS twist drill at 25 m/min: 995 rpm. At a feed of 0.15 mm/rev, assumed from the drill supplier’s table, the feed rate is 0.15 × 995 = 149 mm/min. So 20 / 149 = 0.13 minutes: about 8 seconds per hole.\n\nWith a carbide drill at 100 m/min and the same feed: 3,980 rpm, 597 mm/min, 2 seconds per hole. Four times faster, but the drill costs a lot more.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “Spot it first, or it’ll wander. And don’t run those eights at the same revs as the threes, you’ll burn them.”',
      recall: [
        {
          q: 'You drill with small and large drills and leave one spindle speed on for all of them. What happens?',
          options: ['The thick drill burns and the thin one scrapes', 'The thin drill burns and the thick one scrapes', 'The drills cut equally fast, the diameter does not matter', 'The drill shank gets warm, the cutting edges stay cool'],
          answer: 'The thick drill burns and the thin one scrapes',
          why: 'A thick drill has a bigger circumference and cuts much faster at the same spindle speed, so it gets too hot. A thin drill then cuts too slowly and scrapes.',
        },
        {
          q: 'Why do you use a centre drill or spot drill before drilling?',
          options: ['To make the hole a little deeper', 'So the twist drill does not wander at the start', 'To use less coolant on the first pass', 'Because the drill would otherwise get too hot'],
          answer: 'So the twist drill does not wander at the start',
          why: 'The dimple gives the drill’s tip a place straight away, so it does not slide sideways.',
        },
        {
          q: 'What is the standard point angle of an HSS twist drill?',
          options: ['90°', '100°', '118°', '180°'],
          answer: '118°',
          why: '118° is the common point for ordinary HSS drills: a good balance between tool life and stable drilling.',
        },
        {
          q: 'On a drawing, an Ø10 hole has a tolerance of 0 to +0.015 mm. Is a plain drill alone enough?',
          options: ['Yes, an Ø10 drill makes a hole of Ø10', 'Yes, if the drill is sharp and the speed is right', 'No, such a hole needs a bigger drill and a slower feed', 'No: the hole comes out too rough, so a reamer or similar follows'],
          answer: 'No: the hole comes out too rough, so a reamer or similar follows',
          why: 'A drilled hole comes out a few hundredths to a tenth oversize, more than the whole 0.015 mm tolerance.',
        },
        {
          q: 'One order has just a few holes, another thousands. Why does an expensive carbide drill pay off sooner on the big order?',
          options: ['Because carbide drills much more accurately than HSS', 'The time saved per hole adds up, against a higher drill price', 'Because HSS drills cannot be used above a certain batch size', 'Because carbide needs no centre drill or spot drill'],
          answer: 'The time saved per hole adds up, against a higher drill price',
          why: 'A carbide drill is expensive but drills much faster. With a few holes you do not earn the price back, with thousands you do.',
        },
      ],
      practice: [
        {
          q: 'Match each term to what it is.',
          kind: 'match',
          pairs: [
            ['Twist drill', 'Two cutting edges at the tip and spiral grooves'],
            ['Point angle', 'The angle of the cone-shaped tip'],
            ['Walking', 'The drill slides sideways before it bites'],
            ['Centre drill', 'A short, stiff drill for a starting dimple'],
          ],
          why: 'The twist drill cuts with its tip, the point angle is the angle of that tip, walking is the slide before biting and the centre drill makes the dimple that prevents it.',
        },
        {
          q: 'Put the steps for making an ordinary bolt hole in order.',
          kind: 'order',
          items: ['Make a starting dimple with a spot drill', 'Drill the hole with the twist drill', 'If needed, make the hole accurate with a second tool'],
          why: 'First the dimple so the drill does not walk, then drilling, and only if the drawing asks for a tight tolerance does a second tool follow.',
        },
      ],
      situation: {
        scene: 'Gemba walk at a sheet-metal shop that also does machining. Next to a pillar drill lie three broken drills on the bench. The operator says: “Drills are rubbish these days.”',
        ask: 'What do you ask?',
        model: 'At what spindle speed and feed do you drill, and where do those values come from? Do you spot first? Which drills break: the thin or the thick ones, and when starting, halfway or when breaking through? If the speed is the same for every size, a thick drill gets too much cutting speed and a thin one too little. Can we hang a table of speeds per diameter on the machine?',
        rubric: [
          'Asks about speed and feed, and where they come from',
          'Asks about spotting and the moment of breaking',
          'Proposes a simple table of speeds per diameter',
        ],
      },
      sayIt: 'Explain to a new colleague in 60 seconds how a twist drill works and why a drilled hole is not always good enough.',
      terms: [
        { term: 'Twist drill', def: 'The standard drill: two cutting edges at the tip and two spiral grooves for the chips.' },
        { term: 'Flute', def: 'The spiral groove in a drill or cutter along which the chips leave.' },
        { term: 'Point angle', def: 'The angle of a drill’s cone-shaped tip; 118° on ordinary HSS drills.' },
        { term: 'Drill wander', def: 'A drill sliding a fraction sideways as it starts, so the hole ends up in the wrong place or crooked.' },
        { term: 'Centre drill', def: 'A short, stiff drill that makes a dimple so the twist drill does not wander.' },
        { term: 'Blind hole', def: 'A hole with a bottom, which does not go through the part.' },
      ],
    },
    {
      id: 'eng.machining.holes',
      gist: 'A fitted hole gets an ISO 286 code such as H7 (at Ø10: 0 to +0.015 mm); drill slightly undersize, then ream or bore.',
      film: 'eng.machining.holes',
      figure: 'eng.machining.drill',
      title: 'Holes to size: reaming, tapping, boring',
      pre: [
        {
          q: 'A drawing says “Ø10 H7” next to a hole. What does H7 mean?',
          options: ['The hole must be 7 mm deep, with a small margin', 'The hardness class of the material around the hole', 'A tolerance class: the hole may measure 10.000 to 10.015 mm', 'A pattern of seven holes of Ø10'],
          answer: 'A tolerance class: the hole may measure 10.000 to 10.015 mm',
          why: 'H7 is a tolerance class from the ISO 286 standard. At Ø10 it means: no smaller than 10.000 and no larger than 10.015 mm.',
        },
      ],
      parts: [
        {
          id: 'h7',
          title: 'The H7 tolerance',
          teach: [
            'A fitted hole gets a tolerance written as a letter and a number, following the ISO 286 standard. H7 is the most used for holes: the H says the hole may never be smaller than the nominal size (the plain size on the drawing), the 7 how wide the band is. At Ø10 that is 0 to +0.015 mm, at Ø40 0 to +0.025 mm.\n\nThe shaft or pin that goes in has a code like that too. Together they are called a fit.',
          ],
          why: [
            'A pin and a hole have to fit together, and that only works with agreements about how large each may be. The letter says where the band starts and the number how wide it is.',
          ],
          simpler: [
            'Think of a letterbox and a letter. The slot has to be at least as big as the letter, but not much bigger. The tolerance of a hole gives the lower limit and the width of the margin in the same way.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'fit',
          title: 'Fits and gauges',
          teach: [
            'The fit decides how it feels. H7/g6 is a clearance fit: the pin slides in. H7/p6 is an interference fit: the pin is slightly thicker than the hole, has to be pressed in and then stays put.\n\nAt the machine you often check an H7 hole with a go/no-go gauge: one pin must go in, the other must not. No number to read, so fast and hard to get wrong.',
          ],
          why: [
            'Whether a pin slides or sticks depends on whether it is smaller or bigger than the hole. A gauge tests that without measuring: if one pin goes in and the other does not, the size is inside the band.',
          ],
          simpler: [
            'Think of a key and a lock. If the key just fits, it turns smoothly; if it is too thick, you have to force it. A gauge is such a key: if it fits, the hole is within size.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'ream',
          title: 'Reaming and boring',
          teach: [
            'Reaming. For an H7 hole you drill slightly undersize and a reamer takes off the last 0.1 to 0.3 mm on the diameter. For Ø10 H7: drill Ø9.8, ream Ø10.\n\nBoring. Larger fitted holes, like Ø40 H7 for a bearing, are made with a boring head: a tool with one adjustable cutting edge that opens up the pre-drilled hole. The edge can be set to a few microns (thousandths of a millimetre).',
          ],
          why: [
            'A drill makes the hole too big and a bit rough, so you leave a few tenths for a tool that only finishes. A reamer cuts off that last layer lightly and evenly.',
          ],
          simpler: [
            'Think of a sandbox. You scoop the sand away roughly, and then you level the last layer smooth with a straight edge. The drill does the rough work and the reamer takes off the last layer.',
          ],
          ask: ['r2'],
        },
        {
          id: 'tap',
          title: 'Tapping threads',
          teach: [
            'Tapping. For a thread you first drill the tap drill hole: the screw size minus the pitch, the distance between two threads. For M8, with a pitch of 1.25 mm, that is 8 − 1.25 = 6.75, and in practice a 6.8 drill.\n\nThen a tap cuts the thread. Taps break easily, especially in a blind hole where the chips cannot get out. A broken tap in an almost finished part often means scrap.',
          ],
          why: [
            'A tap cuts a thread by removing material. The tap drill hole therefore has to be the size of the core of the screw, otherwise too much or too little material is left for the thread.',
          ],
          simpler: [
            'Think of a screw in a wall plug. If the drilled hole is too big the plug sits loose; if it is too small you cannot get the plug in and it breaks. The hole for the thread has to fit just right.',
          ],
          ask: ['r0'],
        },
        {
          id: 'plate',
          title: 'Dowel holes and tapped holes',
          example: {
            kind: 'worked',
            text: 'A steel plate gets two Ø10 H7 dowel holes, for pins that put the plate exactly in place, and four M8 threaded holes.\n\nDowel holes: spot, drill Ø9.8, ream Ø10 H7. The hole must measure between 10.000 and 10.015 mm. The reamer takes 0.2 mm off the diameter, within the 0.1 to 0.3 that suppliers advise.\n\nThreaded holes: spot, tap drill hole Ø6.8, tap M8. Checks: a go/no-go pin Ø10 H7 for the dowel holes, a thread gauge for the M8. Five tools for six holes.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “Drill it at nine-eight and ream it, then you’re right in the middle of the H7. Straight in with a ten-millimetre drill and you’re a few hundredths over.”',
      recall: [
        {
          q: 'Which tap drill hole do you drill for M10, with a pitch of 1.5 mm, in mm?',
          number: 8.5,
          tolerance: 0.05,
          unit: 'mm',
          why: '10 − 1.5 = 8.5 mm.',
        },
        {
          q: 'A hole Ø10 H7 measures 9.995 mm. Is that allowed?',
          options: ['Yes, because that is within a hundredth of the size', 'Yes, because H7 gives a band around the nominal size', 'No, because H means the hole may never be smaller than the nominal size', 'No, because H7 only allows a smaller hole'],
          answer: 'No, because H means the hole may never be smaller than the nominal size',
          why: 'The H in H7 says the hole may never be smaller than the nominal size. So the band only goes upward, from 10.000 to 10.015 mm.',
        },
        {
          q: 'How do you make an Ø40 H7 fitted hole for a bearing in a housing?',
          options: ['With a tap, because it cuts a precise hole', 'Pre-drill and bore it with an adjustable boring head', 'With an Ø40 twist drill at a low speed', 'With a spot drill and a good coolant flow'],
          answer: 'Pre-drill and bore it with an adjustable boring head',
          why: 'A big drill is too inaccurate for 0.025 mm. A boring head opens up the hole with a finely adjustable edge.',
        },
        {
          q: 'What is a fit?',
          options: ['The tolerance of the hole alone, such as H7', 'The range of sizes one drill can make', 'Hole and shaft tolerances together: they decide slide or press', 'The clamping of a part for drilling'],
          answer: 'Hole and shaft tolerances together: they decide slide or press',
          why: 'H7/g6 slides, H7/p6 has to be pressed in. The two codes together make the fit.',
        },
        {
          q: 'A pin has to slide freely into a hole and come out again easily. Which fit do you choose?',
          options: ['An interference fit, such as H7/p6', 'A fit tighter than H7/p6, to be safe', 'Any fit will do, because the reamer sets the size', 'A clearance fit, such as H7/g6'],
          answer: 'A clearance fit, such as H7/g6',
          why: 'A clearance fit leaves the pin a little smaller than the hole, so it slides. An interference fit makes the pin slightly thicker than the hole, so it must be pressed in and then stays put.',
        },
      ],
      practice: [
        {
          q: 'Match each code or term to what it means.',
          kind: 'match',
          pairs: [
            ['H7', 'A hole that may not be smaller than the nominal size'],
            ['g6', 'A clearance fit: the pin slides in'],
            ['p6', 'An interference fit: the pin has to be pressed in'],
            ['Go/no-go gauge', 'One pin must go in, the other must not'],
          ],
          why: 'H7 is the hole tolerance, g6 gives clearance, p6 gives an interference fit and the gauge tests without measuring whether the hole is inside the band.',
        },
        {
          q: 'What can go wrong when tapping in a blind hole? Choose all that apply.',
          kind: 'all',
          options: ['The tap breaks', 'The tap drill hole becomes too big because of the tap', 'The chips cannot get out', 'An almost finished part is scrapped', 'The pitch of the thread changes'],
          answers: ['The tap breaks', 'The chips cannot get out', 'An almost finished part is scrapped'],
          why: 'Taps break easily, especially in a blind hole where the chips cannot get out, and a broken tap in an almost finished part often means scrap. The tap drill hole and the pitch do not change from tapping.',
        },
      ],
      situation: {
        scene: 'A quality engineer at a machine builder shows you a bin of rejected frames: the dowel pins either don’t go in or sit loose. The drawing says Ø10 H7 for the hole.',
        ask: 'What do you ask?',
        model: 'How is the hole made today: drilled only, or drilled and reamed? At what pre-drill size, so how much do we leave for the reamer? How do we check it at the machine, with a go/no-go pin or with a calliper? And which pin goes in, for a clearance fit or an interference fit? If we drill straight to Ø10 now, drilling 9.8 and reaming is the first step.',
        rubric: [
          'Asks about the sequence: drill, ream',
          'Asks about the measuring method at the machine',
          'Asks which fit the drawing intends',
        ],
      },
      sayIt: 'Explain to a buyer in 60 seconds what H7 means and why a fitted hole costs more than a bolt hole.',
      terms: [
        { term: 'Fit', def: 'The combination of hole and shaft tolerances, which decides whether a part slides or stays put.' },
        { term: 'H7', def: 'The most used tolerance class for holes (ISO 286): never smaller than nominal, at Ø10 up to 0.015 mm larger.' },
        { term: 'Tap drill hole', def: 'The hole you drill before tapping: screw size minus pitch, for example 6.8 mm for M8.' },
        { term: 'Tapping', def: 'Cutting a thread in a hole with a tap.' },
        { term: 'Boring', def: 'Opening up a pre-drilled hole to an accurate size with an adjustable boring head.' },
      ],
    },
    {
      id: 'eng.machining.deephole',
      gist: 'Beyond about 3 to 5 × D, deep drilling is about chip evacuation; among others, peck drilling, through-spindle coolant and a gun drill solve it.',
      film: 'eng.machining.deephole',
      figure: 'eng.machining.drill',
      title: 'Deep-hole drilling: getting the chips out',
      pre: [
        {
          q: 'Why is a hole 20 mm deep at Ø2 much harder than a hole 20 mm deep at Ø20?',
          options: ['Because thin drills cost more and the machine must slow down', 'Because the coolant is thinner in small holes', 'Because the spindle has to turn slower for thin drills', 'The thin hole is ten times as deep as wide, so chips cannot escape'],
          answer: 'The thin hole is ten times as deep as wide, so chips cannot escape',
          why: '20 / 2 = 10 × D against 20 / 20 = 1 × D. The ratio of depth to diameter decides, not the depth itself.',
        },
      ],
      parts: [
        {
          id: 'ld',
          title: 'The L/D ratio',
          teach: [
            'The number that decides everything in deep holes is depth divided by diameter: L/D. A hole of Ø6 and 90 mm deep is 15 × D.\n\nUp to about 3 to 5 × D an ordinary twist drill goes through in one go. Beyond that each flute fills up, the chips jam, the tip gets hot and the drill breaks or runs crooked. Above about 10 × D suppliers speak of deep-hole drilling, with its own techniques.',
          ],
          why: [
            'A drill carries chips away through its flutes. The deeper the hole compared with its diameter, the longer that path, and the sooner the flutes clog.',
          ],
          simpler: [
            'Think of a milkshake through a straw. Through a short, wide straw everything flows easily. If the straw is long and narrow, the thick mixture gets stuck inside. The flutes of a drill clog in the same way in a deep, narrow hole.',
          ],
          ask: ['r1'],
        },
        {
          id: 'peck',
          title: 'Pecking and through-spindle coolant',
          teach: [
            'In peck drilling the drill goes in a little way, pulls back to clear the chips, and goes on. In G-code, the language of the CNC program, that is the drilling cycle G83. It works with ordinary drills, but every retract costs time.\n\nWith through-spindle coolant a carbide drill with coolant channels gets coolant at high pressure through the spindle and the drill. The fluid cools the tip and flushes the chips out along the flutes, often without pecking.',
          ],
          why: [
            'Retracting takes the drill out of the hole, so the chips can fall out of the flutes. Through-spindle coolant instead pushes them out under pressure, without the drill having to stop.',
          ],
          simpler: [
            'Think of a mop. After every stretch you stop to rinse it, and that costs time. A mop that cleans itself while you keep going saves all the stopping. Pecking is the stop-and-rinse; coolant through the spindle keeps rinsing as you go.',
          ],
          ask: ['r0', 'r2', 'c0'],
        },
        {
          id: 'gun',
          title: 'Gun drill and trade-off',
          teach: [
            'Such drills reach about 12 to 30 × D according to suppliers, with a short drill making a pilot hole first. Deeper still, or extremely straight, it becomes a gun drill: a drill with one cutting edge and a hollow shank. Coolant goes through the shank at high pressure and carries the chips out along a groove on the outside.\n\nSo deep drilling is about chip evacuation: getting the chips out before they jam. The cut itself is not the problem.',
            'What the process engineer weighs: pecking with a cheap drill on a machine without through-spindle coolant, or an expensive carbide drill that goes through in one go but needs a machine with high-pressure coolant. For a few parts pecking often wins; for series, through-spindle coolant usually does.\n\nAlso look in the chip bin: long strings or blue-coloured chips mean the evacuation or the cooling falls short.',
          ],
          why: [
            'A gun drill has just a cutting edge and follows its own hole. Fluid at high pressure goes through the hollow shaft to the tip and carries the chips out through the groove.',
            'A cheap drill with pecking pays in time per hole. An expensive drill with high-pressure coolant pays up front in tooling and machine, and earns that time back when there are many parts.',
          ],
          simpler: [
            'Think of someone drilling a well with a hollow pipe. Water goes down the pipe and presses the mud up along the outside. So the bottom stays clean, even when the hole gets very deep.',
            'Think of a handyman who drills a hole in a wall now and then: a cheap hand drill is fine. A contractor who drills holes all the time buys an expensive tool that works faster.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'block',
          title: 'A hydraulic block',
          example: {
            kind: 'faded',
            text: 'A hydraulic block gets one hole of Ø6 and 90 mm deep per part (15 × D); 10,000 parts a year. Option A: an HSS drill, peck drilling in steps of 6 mm. Assumed feed rate 100 mm/min: 90 / 100 = 0.9 minutes = 54 seconds of cutting. Plus 15 retracts and re-entries, about 2 seconds each: 30 seconds. Total 84 seconds.\n\nOption B: a carbide drill with through-spindle coolant, at an assumed 400 mm/min, without pecking. We leave the short pilot hole out of it.',
            ask: 'How long does option B take per hole, and how many hours a year does it save?',
            reveal: 'B: 90 / 400 = 0.225 minutes = 13.5 seconds. Difference: 84 − 13.5 = 70.5 seconds per hole; × 10,000 = 705,000 seconds = 196 hours a year.\n\nAgainst that: a more expensive drill, a machine with through-spindle coolant or a retrofit, and the pilot hole. At 196 hours a year that usually pays back quickly. Do ask whether the machine really delivers that pressure at the drill, and whether the coolant is filtered well.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “Fifteen times D with an HSS drill and you’re pecking all day. Put in a drill with internal coolant and it goes straight through in one go.”',
      recall: [
        {
          q: 'Why does pecking make a deep hole slower than drilling without pecking?',
          options: ['The drill turns much slower when pecking', 'Every retraction and re-entry costs time without cutting', 'The chips get thicker and heavier when pecking', 'Pecking needs a heavier spindle and more power'],
          answer: 'Every retraction and re-entry costs time without cutting',
          why: 'During every retraction the drill does not cut. A deep hole needs many pecks, and all that standing still adds up.',
        },
        {
          q: 'A hole is 4 × D deep. What does an ordinary twist drill usually need?',
          options: ['Nothing special: it goes through in one go', 'A gun drill, because 4 × D is already deep-hole drilling', 'Pecking in small steps, because chips jam from 2 × D', 'A reamer first, to open the hole before drilling'],
          answer: 'Nothing special: it goes through in one go',
          why: 'Up to about 3 to 5 × D the flutes can still carry the chips out, so an ordinary twist drill goes through in one go. Beyond that the chips jam, which is where pecking and coolant come in.',
        },
        {
          q: 'What is the main job of through-spindle coolant in deep drilling?',
          options: ['Keeping the machine table clean after the cut', 'Letting the drill run at a higher cutting speed', 'Cooling the tip and flushing the chips out of the hole', 'Lowering the load on the spindle bearings'],
          answer: 'Cooling the tip and flushing the chips out of the hole',
          why: 'The pressure pushes the fluid all the way to the tip and the chips out along the flutes.',
        },
        {
          q: 'A hole must be 40 × D deep and very straight. What do you think of?',
          options: ['A longer twist drill without pecking', 'A gun drill with high-pressure coolant', 'A carbide twist drill with extra feed', 'A centre drill followed by a reamer'],
          answer: 'A gun drill with high-pressure coolant',
          why: '40 × D is beyond what most twist drills reach; a gun drill is made for very deep, straight holes.',
        },
        {
          q: 'A customer orders a small series with the same deep hole, on a machine without through-spindle coolant. What is usually the smartest move?',
          options: ['Buy a machine with high-pressure coolant first', 'Let the HSS drill go through in one go without pecking', 'Peck with a cheap drill and accept the extra time', 'Make the diameter of the hole bigger'],
          answer: 'Peck with a cheap drill and accept the extra time',
          why: 'With a small series the time saved by expensive coolant does not add up. Without pecking the flutes fill up and the drill breaks.',
        },
      ],
      practice: [
        {
          q: 'Match each technique to what it does.',
          kind: 'match',
          pairs: [
            ['Pecking', 'The drill retracts to clear chips'],
            ['Through-spindle coolant', 'Pressurised fluid flushes the chips away'],
            ['Gun drill', 'A single edge and a hollow shaft for very deep holes'],
            ['Pilot hole', 'A short hole that puts the long drill on track'],
          ],
          why: 'Pecking clears the chips by stopping, through-spindle coolant flushes them away, a gun drill is made for extreme depth and a pilot hole gives the drill a good start.',
        },
        {
          q: 'What tells you in the chip bin that chip clearing or cooling falls short? Choose all that apply.',
          kind: 'all',
          options: ['Small, loose chips', 'Long strings', 'Shiny, clean chips', 'Blue-coloured chips', 'A large pile of chips'],
          answers: ['Long strings', 'Blue-coloured chips'],
          why: 'Long strings show that the chips do not break and blue chips that the hole ran too hot. Small loose chips and a pile are normal.',
        },
      ],
      situation: {
        scene: 'At a maker of hydraulic blocks, a few drills break every week in the long oil holes on one machining centre. The team leader wants to make the peck step smaller, “then they won’t break any more”.',
        ask: 'What do you ask before the peck step is changed?',
        model: 'What is the L/D of those holes, and which drill is in there: HSS, or carbide with coolant channels? Does the machine have through-spindle coolant, and what pressure really reaches the drill? What do the chips look like? A smaller peck step costs time on every hole. If the chips are the problem, through-spindle coolant is often the real fix, and we can work out what it is worth.',
        rubric: [
          'Asks about L/D and the type of drill',
          'Asks about through-spindle coolant and the real pressure',
          'Names that a smaller peck step costs cycle time and works out the alternative',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds why deep holes are about chip evacuation, and when through-spindle coolant pays for itself.',
      terms: [
        { term: 'Peck drilling', def: 'Drilling in steps: the drill keeps pulling back to clear the chips (cycle G83).' },
        { term: 'Through-spindle coolant', def: 'Coolant at high pressure through the spindle and drill to the tip, flushing the chips out.' },
        { term: 'Gun drill', def: 'A drill with one cutting edge and a hollow shank for very deep, straight holes, with high-pressure coolant.' },
        { term: 'Chip evacuation', def: 'Getting the chips out of the hole; the main problem in deep drilling.' },
      ],
    },
    {
      id: 'eng.machining.holequality',
      gist: 'A hole of the right size can sit in the wrong place; position is a diameter, so check whether the CMM reports diameter or radius.',
      figure: 'eng.machining.drill',
      title: 'Hole quality: position and perpendicularity',
      pre: [
        {
          q: 'A hole sits 0.03 mm to the right and 0.04 mm up from its exact place. How far is the hole’s centre from that place?',
          options: ['0.07 mm', '0.05 mm', '0.01 mm', '0.12 mm'],
          answer: '0.05 mm',
          why: 'Pythagoras: √(0.03² + 0.04²) = √0.0025 = 0.05 mm.',
        },
      ],
      parts: [
        {
          id: 'tol',
          title: 'Position tolerance',
          teach: [
            'A hole can have the right size and still sit in the wrong place. For that the drawing has a position tolerance following ISO 1101, the standard for geometrical tolerances: a frame with the symbol ⌖, for example Ø0.1, and the datums A, B and C: the reference faces you measure from.\n\nThe exact place is given as a theoretically exact dimension: a dimension in a small box, with no tolerance of its own. The axis of the hole must lie inside a cylinder of Ø0.1 around that exact place.',
          ],
          why: [
            'The tolerance puts a cylinder around the exact spot and only looks at where the axis of the hole runs. The size of the hole itself does not matter here.',
          ],
          simpler: [
            'Think of a dartboard. It does not matter how thick the dart is; what counts is where the tip lands compared with the centre. A position tolerance is such a circle around the target, and the centre of the hole has to fall inside it.',
          ],
          ask: ['r1'],
        },
        {
          id: 'calc',
          title: 'Distance or position?',
          teach: [
            'A measuring machine (CMM) measures the deviation in X and Y and works out the position: 2 × √(dx² + dy²). The factor 2 is there because the tolerance is a diameter. A hole shifted by 0.03 and 0.04 mm lies 0.05 mm from the exact place: position 0.10.\n\nThe trap: some reports give the distance from the exact place (a radius), others the position as a diameter. A distance of 0.06 mm is position 0.12, so outside a tolerance of Ø0.1.',
          ],
          why: [
            'The tolerance is a diameter, the measured deviation is a distance from the centre. A distance is a radius, and a radius is half a diameter. That is why it is doubled.',
          ],
          simpler: [
            'Think of a pancake on a plate. You measure how far it lies from the centre, the radius. If you want to know how wide the circle is in which it may lie, you have to count that distance on both sides.',
          ],
          pictures: [
            { id: 'eng.machining.holequality.position', alt: 'The same shift as distance and position: 0.03 and 0.04 mm is a distance of 0.05 mm and position 0.10; a distance of 0.06 mm is position 0.12.' },
          ],
          ask: ['r0', 'r3', 'c0'],
        },
        {
          id: 'causes',
          title: 'Why does a hole shift?',
          teach: [
            'Perpendicularity says whether the hole stands straight: its axis must be square to datum A, within for example a cylinder of Ø0.05 over the depth. A drill that starts on a sloped or rough surface can run off at an angle.\n\nCauses of a shifted position: a drill that wanders without spotting, a big overhang, a fixture that does not locate well, a wrong offset (a stored correction value), and a machine warming up. You recognise warming up when all holes slowly shift the same way over the day.',
          ],
          why: [
            'A drill that starts on a sloping or rough surface wanders off. Heat makes the machine grow, so all holes slide the same way as the working day goes on.',
          ],
          simpler: [
            'Think of a steel bridge in the sun. It gets warm and grows longer, so its far end slowly moves along. The holes move along in the same way with a machine that warms up.',
          ],
          pictures: [
            { id: 'eng.machining.holequality.causes', alt: 'Causes of a shifted position: a drill that wanders, a big overhang, a fixture that does not locate well, a wrong offset and a machine warming up.' },
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'manager',
          title: 'What the manager asks',
          teach: [
            'What the manager weighs. You measure position on the CMM; for series often also with a functional gauge on the line: a plate with pins at the exact places, which the part must slide onto. A capable process uses only part of the tolerance; you measure that with Cpk (how comfortably the spread fits the tolerance), from the module on quality.\n\nGood questions: how much of the tolerance do we use now? Does the CMM report diameter or radius? Do the holes shift with the machine’s temperature?',
          ],
          why: [
            'A functional gauge shows whether the part fits, a CMM shows how much of the tolerance is already used up. With those two answers you know whether the process has room to spare or is on the edge.',
          ],
          simpler: [
            'Think of a check-in desk at an airport. A size frame shows whether a bag fits; the scale shows how close you are to the limit. Gauge and measuring machine complete each other in the same way.',
          ],
          ask: ['r4'],
        },
        {
          id: 'pump',
          title: 'A pump cover',
          example: {
            kind: 'faded',
            text: 'A pump cover has four bolt holes with position Ø0.1 relative to A, B and C. The CMM reports that hole 3 lies 0.04 mm from the exact place: a distance, not yet a position.\n\nIn the morning all holes were within a position of 0.03. In the afternoon they all shift the same way.',
            ask: 'Is hole 3 still good, how much of the tolerance is used, and what does the pattern tell you?',
            reveal: 'The position is twice the distance: 2 × 0.04 = 0.08 mm. Still good, but 80% of the tolerance is used up.\n\nAll holes shifting the same way over the day point to heat: the machine grows as it warms up. Ask whether a warm-up program runs, whether the machine compensates for heat, and whether a probing cycle, the machine touching the part with a probe, can correct the zero point in between.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Size is fine, position isn’t. In the afternoon they all drift two hundredths to the right; that’s the machine warming up.”',
      recall: [
        {
          q: 'Why is the distance from the hole to the exact spot doubled to get the position?',
          options: ['The distance is a radius, while the tolerance is a diameter', 'The CMM measures half of the hole itself', 'A double measurement is safer for the position of the hole', 'A drill wanders off on two sides, so the position builds up double'],
          answer: 'The distance is a radius, while the tolerance is a diameter',
          why: 'The measured distance runs from the centre to the axis of the hole, a radius. Position is given as a diameter, so 2 × the distance.',
        },
        {
          q: 'What does a position tolerance of Ø0.1 mean?',
          options: ['The hole may be 0.1 mm larger than its nominal size', 'The hole may be 0.1 mm deeper than the drawing says', 'The hole axis must lie within a Ø0.1 cylinder around the exact place', 'The hole may shift 0.1 mm in any direction'],
          answer: 'The hole axis must lie within a Ø0.1 cylinder around the exact place',
          why: 'The tolerance is a diameter: the centre may lie at most 0.05 mm from the exact place, in any direction.',
        },
        {
          q: 'Holes on a machining centre slowly all shift the same way over the day. What is the most likely cause?',
          options: ['The machine warming up', 'A worn drill', 'An error in the drawing', 'Too low a cutting speed'],
          answer: 'The machine warming up',
          why: 'A slow, equal shift of all holes fits heat; a worn drill rather gives size and surface problems.',
        },
        {
          q: 'A CMM report gives a distance of 0.07 mm from the exact place, against a position tolerance of Ø0.1. Good or bad?',
          options: ['Good, 0.07 mm is below the 0.1 tolerance', 'Good, position does not count for bolt holes', 'You cannot tell without knowing the hole size', 'Bad: as a diameter that is 0.14, more than 0.1'],
          answer: 'Bad: as a diameter that is 0.14, more than 0.1',
          why: 'The position is 2 × the distance: 2 × 0.07 = 0.14, outside Ø0.1.',
        },
        {
          q: 'A hole sits just outside the position tolerance. Which question gives the manager the most?',
          options: ['Who last sharpened the drill for this hole, and when?', 'Why is the position tolerance not simply much bigger?', 'What does a new CMM with a better probe cost?', 'How much of the tolerance do we use, and do the holes move with heat?'],
          answer: 'How much of the tolerance do we use, and do the holes move with heat?',
          why: 'That question points to the room in the process and to heat as a cause. The other questions look for someone to blame or for another tolerance, but do not tackle the cause.',
        },
        {
          q: 'A new supplier sends CMM reports in which every hole is exactly half of what your own measurement gives. What is the most likely explanation?',
          options: ['His machine is twice as accurate as yours at drilling holes', 'His report shows the distance to the exact spot, yours the position as a diameter', 'He drills the holes at another place than on the drawing', 'His drawing has another size for the holes in the report'],
          answer: 'His report shows the distance to the exact spot, yours the position as a diameter',
          why: 'A distance is a radius and the position is a diameter, so half of the position. So always check what the report states.',
        },
      ],
      practice: [
        {
          q: 'Put the steps for determining the position of a hole in the right order.',
          kind: 'order',
          items: ['Measure the deviation in X and in Y', 'Calculate the distance to the exact spot', 'Double the distance to a diameter', 'Compare with the position tolerance'],
          why: 'First you measure dx and dy, the distance follows from them, you double it into the position and then you put it next to the tolerance.',
        },
        {
          q: 'What can make the position of a hole shift? Choose all that apply.',
          kind: 'all',
          options: ['A drill that wanders off', 'A long tool overhang', 'A position tolerance that is too tight on the drawing', 'A wrong offset', 'A fixture that does not position well'],
          answers: ['A drill that wanders off', 'A long tool overhang', 'A wrong offset', 'A fixture that does not position well'],
          why: 'Wandering, overhang, offsets and a poor fixture all move the centre of the hole. The thickness of a line on the drawing does nothing on the machine.',
        },
      ],
      situation: {
        scene: 'Escalation meeting at a supplier: the customer rejects a batch of frames on the position of four bolt holes. According to the supplier’s own CMM they are good. The quality manager asks you to prepare the conversation with the customer.',
        ask: 'Which questions do you put on the agenda?',
        model: 'Do both measuring machines report position as a diameter, or as a distance? Do we measure from the same datums A, B and C, and do we clamp the frame the same way? How much of the tolerance do our holes use, even when measured right? And is there a pattern over time or per fixture position, such as warming up? Let’s measure five frames on both sides with the same measuring plan.',
        rubric: [
          'Asks about diameter versus distance in the report',
          'Asks about the same datums and clamping when measuring',
          'Asks how much of the tolerance is used and about patterns over time',
        ],
      },
      sayIt: 'Explain to an account manager in 60 seconds why a hole can have the right size and still be rejected.',
      terms: [
        { term: 'Position tolerance', def: 'How far a hole’s axis may lie from its exact place, as the diameter of a cylinder around that place (ISO 1101).' },
        { term: 'Theoretically exact dimension', def: 'A dimension in a small box on the drawing, with no tolerance of its own: the exact place the position tolerance surrounds.' },
        { term: 'Perpendicularity', def: 'How square a hole or face stands to a datum, within a tolerance zone.' },
        { term: 'Functional gauge', def: 'A gauge with pins at the exact places: if the part fits on it, the position is good.' },
      ],
    },
    {
      id: 'eng.machining.cnc',
      gist: 'CNC runs a G-code program; most crashes and rejected first parts come from wrong offsets, so measure the first part fully.',
      film: 'eng.machining.cnc',
      figure: 'eng.machining.gcode',
      title: 'CNC basics',
      pre: [
        {
          q: 'After a setup (changing a machine over to a new job), why does the setter, the person who prepares the machine, measure the first part before the batch runs?',
          options: ['It is mostly a customer requirement and not a real need', 'To check that the machine has enough coolant for the batch', 'To let the operator learn the program on the first part', 'One wrong setting, tool or program line can scrap the whole batch'],
          answer: 'One wrong setting, tool or program line can scrap the whole batch',
          why: 'A machine repeats exactly what it was told. One wrong number in a setup repeats on every part until someone checks.',
        },
      ],
      parts: [
        {
          id: 'cnc',
          title: 'Machine, axes and G-code',
          teach: [
            'CNC (computer numerical control) means a computer drives the machine’s motors, following a program. The spindle is the spinning shaft that holds the part (on a lathe) or the tool (on a mill), driven by a motor of typically 10 to 40 kW.\n\nOn a lathe, X sets the diameter and Z runs along the spindle. On a mill, X and Y move the table and Z moves the spindle up and down; a fourth and fifth axis rotate the part or the spindle head.',
            'The program is G-code: a list of short commands. G00 is a rapid move (fast, not cutting), G01 a straight cut, G02 and G03 arcs. M03 starts the spindle, M08 the coolant (the cooling liquid), M06 changes the tool. F sets the feed (how fast the tool advances), S the spindle speed, T the tool.\n\nMost programs are written in CAM software (computer-aided manufacturing), which turns the 3D model of the part into G-code. They go to the control, the computer on the machine (Fanuc, Siemens, Heidenhain).',
          ],
          why: [
            'The control reads the program line by line and turns each line into movement of the motors. The axes have fixed directions, so a code such as X or Z means the same on every machine.',
            'CAM software works out where the cutting edge has to go and writes it out as lines of G-code. The control does not have to think anything up, it only carries out the list.',
          ],
          simpler: [
            'Think of a player piano. The paper roll with holes decides which key is struck when. The machine only does what the roll prescribes. G-code is the roll for the machine in the same way.',
            'Think of a choreographer who writes down the dance steps, which the dancers then carry out. The CAM software writes down the path, the control is the dancer who carries it out.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'zero',
          title: 'Zero points and offsets',
          teach: [
            'Zero points. Machine zero is a fixed home position. The work offset (G54) tells the machine where the part sits on the table. A tool offset stores each tool’s length and radius, because every tool sticks out a different amount.\n\nThe setter measures and types in these numbers, together called the offsets. Most crashes (the tool hitting the part or the clamps) and scrapped first parts come from wrong offsets, not from wrong programs.',
          ],
          why: [
            'The machine only knows where its own axis is, not where the part lies or how long the tool is. Those two numbers are measured by hand and typed in, so that is where the errors creep in.',
          ],
          simpler: [
            'Think of a navigation app. It knows where the satellite sees you, but it does not know that you stand at the wrong house number if you typed the address wrongly. The machine trusts the typed offsets in the same way.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'first',
          title: 'The first-piece check',
          teach: [
            'Before the first cut, a careful setter runs a new program in single block (one line per button press), with rapid moves slowed down and a hand on the stop button.\n\nThen first-off inspection: after every setup, program change or tool change, measure the first part fully before the batch runs. Many shops also check the last part. It costs 10 to 20 minutes and can save a batch of 200 wrong parts.',
          ],
          why: [
            'An error in setup, tooling or program repeats on every part of the series. If you measure the first part straight away, at most that one part is lost instead of the whole series.',
          ],
          simpler: [
            'Think of a cook who tastes a spoon of soup before the whole pan is served. If there is too much salt in it, they notice straight away and the whole pan is not spoiled.',
          ],
          ask: ['r0', 'c1'],
        },
        {
          id: 'master',
          title: 'The master version',
          teach: [
            'What engineers argue about: edits at the machine. If a setter fixes a program on the control and the fix never goes back into the CAM file, the old error returns at the next repeat order.\n\nGood questions: is this program proven, meaning it has run before without problems? Where is the master version? How many crashes last year, and what did they cost? A spindle crash can cost €5,000 to €30,000 in repairs plus days to weeks of downtime (machine standing still).',
          ],
          why: [
            'A fix made only on the control is not in the CAM file. At the next order the program is generated again from CAM, and then the old error comes back.',
          ],
          simpler: [
            'Think of a user manual in which you correct a mistake by hand, while the factory has the same booklet printed again. The correction is gone as soon as the new print run arrives.',
          ],
          ask: ['r4'],
        },
        {
          id: 'flange',
          title: 'A wrong drill length',
          example: {
            kind: 'worked',
            text: 'A setter starts a job of 200 flanges. He sets G54 by touching the jaw of the vice (a clamp with two jaws) with a probe, a measuring pin held in the spindle.\n\nFor tool 5, a drill, he types a length of 112.43 mm instead of 121.43. The machine thinks the drill is 9 mm shorter than it is, so it drills 9 mm deeper.\n\nThe first-off check finds the hole 9 mm too deep: one part scrapped, €35. Without the check, 200 × €35 = €7,000 of scrap, and if the hole should stop just above a thin floor, possibly a broken drill and a damaged fixture (the holder made for this part).',
          },
          film: true,
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “First-off is good, release the batch. But double-check the tool length on T5 next time, that’s the second typo this month.”',
      recall: [
        {
          q: 'In the middle of a batch a setter changes a worn tool for a new one of the same type. What does a careful shop do with the next part?',
          options: ['Nothing special, as the tool is the same type', 'Measure the last part of the batch', 'Measure it in full before the batch carries on', 'Reset the work offset G54 and start again'],
          answer: 'Measure it in full before the batch carries on',
          why: 'A new tool can sit a little differently, and its length is entered by hand. After every tool change the first part is measured in full, so an error costs one part instead of the rest of the batch.',
        },
        {
          q: 'What does G54 tell the machine?',
          options: ['The spindle speed', 'Where the workpiece sits: the work offset', 'Which tool to use', 'To switch on the coolant'],
          answer: 'Where the workpiece sits: the work offset',
          why: 'G54 is the first work offset: the part’s zero point on the table.',
        },
        {
          q: 'On a CNC lathe, what does the X axis control?',
          options: ['The length along the spindle', 'The spindle speed', 'The diameter', 'The tool change'],
          answer: 'The diameter',
          why: 'X moves the tool towards or away from the centre line; Z runs along the spindle.',
        },
        {
          q: 'What is the most common cause of a scrapped first part after a setup?',
          options: ['A wrong work or tool offset', 'A bug in the CAM software', 'Wrong material', 'A worn spindle bearing (the bearing the spindle turns in)'],
          answer: 'A wrong work or tool offset',
          why: 'Offsets are measured and typed in by hand at every setup; proven programs are usually right.',
        },
        {
          q: 'A manager asks how to judge the crash risk of a program before it runs on the machine. Which question tells most?',
          options: ['Who wrote the program, and how long have they been programming?', 'How many lines of code does the program have?', 'Is it proven: has it run before without problems, and where is the master?', 'Which control brand will run the program?'],
          answer: 'Is it proven: has it run before without problems, and where is the master?',
          why: 'A program that has run before without problems has already been tested on the machine, and one master version keeps old errors from coming back. Length, author and control brand say little about the risk.',
        },
        {
          q: 'A setter types the length of a new tool a few millimetres too long in an offset. What does the machine do?',
          options: ['It reports an error as soon as the tool starts to move', 'It measures the tool on the first cut and corrects itself', 'It goes too deep and crashes into the part', 'It thinks the tool is longer and stops short of the part'],
          answer: 'It thinks the tool is longer and stops short of the part',
          why: 'The machine trusts the typed length. If it is too long, the control stops the spindle too high, so the tool cuts air or only skims the part.',
        },
      ],
      practice: [
        {
          q: 'Match each code or letter to its meaning.',
          kind: 'match',
          pairs: [
            ['G00', 'Rapid move, travelling without cutting'],
            ['G01', 'Straight cut at feed'],
            ['M06', 'Change the tool'],
            ['S', 'Spindle speed'],
          ],
          why: 'G00 travels without cutting, G01 cuts straight, M06 changes the tool and S sets the speed.',
        },
        {
          q: 'Put in the right order what a careful setter does after a changeover.',
          kind: 'order',
          items: ['Measure and enter the zero point and tool offsets', 'Run the program in single block with slow rapids', 'Measure the first part in full', 'Start the series'],
          why: 'First get the offsets right, then dry-run the program safely, then check the first part and only then the series.',
        },
      ],
      situation: {
        scene: 'You’re at a job shop, a company that machines small batches to order for many customers. One in four setups produces a scrapped first part. The production manager wants to send the CAM programmers on a training course.',
        ask: 'What do you ask before the training is booked?',
        model: 'What were the causes of the last 20 scrapped first parts: program errors, offsets, wrong tools, clamping problems? If most are offsets typed in by hand, training the programmers won’t help; probing the part and measuring tools on a presetter, a measuring device outside the machine, might. Can we go through the scrap tickets with the setters this week?',
        rubric: [
          'Asks for the actual causes of first-part scrap',
          'Questions whether the programmers are the right target',
          'Suggests involving the setters and looking at offset errors',
        ],
      },
      sayIt: 'Explain to a new planner in 60 seconds what a setup involves on a CNC and why the first part is checked.',
      terms: [
        { term: 'Spindle', def: 'The spinning shaft that holds the part (lathe) or the tool (mill).' },
        { term: 'G-code', def: 'The program language of CNC machines: moves, speeds, tool changes.' },
        { term: 'Work offset', def: 'G54 and similar: tells the machine where the part’s zero point is.' },
        { term: 'Tool offset', def: 'Each tool’s stored length and radius.' },
        { term: 'First-off', def: 'Full check of the first part after a setup, before the batch runs.' },
        { term: 'Proven', def: 'A program that has run before without problems.' },
      ],
    },
    {
      id: 'eng.machining.gcode',
      gist: 'Read G-code line by line, asking where the tool is and where it goes next; watch for modal codes, G90 versus G91, and rapid moves.',
      film: 'eng.machining.gcode',
      figure: 'eng.machining.gcode',
      title: 'Reading a G-code program',
      pre: [
        {
          q: 'Line N60 of a program says G01 Z-3 F150. Line N70 only says Y40. How does the tool move on line N70?',
          options: ['As a rapid move, because no G-code is given', 'As a straight cut at feed, because G01 stays active', 'It does not move', 'The control stops with an alarm'],
          answer: 'As a straight cut at feed, because G01 stays active',
          why: 'G01 stays active until another motion code replaces it. A line with only coordinates repeats the last motion.',
        },
      ],
      parts: [
        {
          id: 'words',
          title: 'Words and blocks',
          teach: [
            'A program is a list of lines; each line is called a block. The control reads them from top to bottom, one block at a time. A block starts with a line number (N10, N20) and holds a few words: a letter plus a number.\n\nG-words say how to move, X, Y and Z say where to. F is the feed (in mm/min on a mill), S the spindle speed in rpm, T the tool number.',
          ],
          why: [
            'The control reads each line from top to bottom. Each word is a letter that says what it is and a number that gives the value, so F640 says that the feed is 640.',
          ],
          simpler: [
            'Think of an order at the coffee bar: ‘cappuccino, large, oat milk’. Each word has a fixed place: what, which size, which milk. A word in a block is likewise a letter that says what it is, followed by a number.',
          ],
          ask: ['r0'],
        },
        {
          id: 'modal',
          title: 'Modal codes and absolute',
          teach: [
            'Most codes are modal: they stay active until another code of the same group replaces them. Write G01 once, and every following line with only coordinates is also a straight cut at the same F. That keeps programs short, but you must read upwards to know what a line does.\n\nG90 switches on absolute programming: X20 means 20 mm from the zero point (G54). G91 switches on incremental programming: X20 means 20 mm further from where the tool is now. Mixing them up is a classic crash.',
          ],
          why: [
            'A modal code stays set until another from the same group replaces it. With G91 a coordinate counts from where the tool is now, with G90 from the zero point.',
          ],
          simpler: [
            'Think of a radio that is tuned to a station. It keeps playing that station until you choose another, even if you do not touch it for a while. A modal code works exactly like that.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'codes',
          title: 'Motion and M-codes',
          teach: [
            'The motion codes: G00 a rapid move, as fast as the machine can go and never in the material; G01 a straight cut at feed F; G02 an arc clockwise and G03 anticlockwise, with R the radius.\n\nAn M-code is a machine switch: M03 spindle on clockwise, M05 spindle stop, M06 tool change, M08 coolant on, M09 coolant off, M30 end of program. Every control has extras, but these basics follow ISO 6983 and are the same almost everywhere.',
          ],
          why: [
            'G-codes determine how the tool moves, M-codes switch parts of the machine on or off. A rapid moves as fast as the machine can, so it must never end in the material.',
          ],
          simpler: [
            'Think of a boat: the rudder and the engine decide how you sail, the switches for lamps and pump turn something on or off. G-codes are the steering, M-codes the switches.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'read',
          title: 'Reading a program',
          teach: [
            'How a setter reads a new program: first the top (which work offset, which tools, which speeds), then the first moves of each tool, asking every time: where is the tool now, and where will it go?\n\nThe dangerous lines are rapid moves near the part. A G00 to Z2, 2 mm above the part, is fine; a G00 to Z-3 goes into the material at full speed. That is why the setter watches the distance-to-go (the distance left in the current move) on the screen during the first run.',
          ],
          why: [
            'The tool does not guard itself. A rapid into the material therefore goes on at full speed, unless the setter sees on the first run that the distance-to-go is wrong and presses stop.',
          ],
          simpler: [
            'Think of someone building flat-pack furniture. First check the parts list, then the first steps for each part, and take extra care at the steps where one wrong move splits the wood. A setter reads a new program the same way.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'slot',
          title: 'A slot in a steel plate',
          example: {
            kind: 'worked',
            text: 'A slot in a steel plate, 3 mm deep, with a 10 mm end mill (tool 3). The program:\n\nN10 G90 G54\nN20 T3 M06\nN30 S3200 M03\nN40 G00 G43 H3 Z25 M08\nN50 X0 Y-10\nN60 G01 Z-3 F150\nN70 Y40 F640\nN80 G02 X20 Y60 R20\nN90 G00 Z25 M09\nN100 M30\n\nN10: absolute, from zero point G54. N20: tool 3 in. N30: 3,200 rpm, clockwise. N40: rapid to 25 mm above the part with the tool length switched on (the next level explains G43), coolant on. N50: rapid above the start. N60: feed down to 3 mm deep at 150 mm/min. N70: still G01, a straight cut of 50 mm (Y-10 to Y40) at 640 mm/min, assumed as 0.05 mm per tooth × 4 teeth × 3,200 rpm. N80: a quarter circle of radius 20 mm, clockwise. N90: up, coolant off. N100: end.\n\nOne thing to fix: N60 feeds 28 mm, from Z25 to Z-3, at 150 mm/min: 11 seconds, mostly through air. A G00 to Z2 first leaves 5 mm at feed: 2 seconds. On 2,000 parts that saves 9 × 2,000 = 18,000 seconds, 5 hours.',
          },
          film: true,
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “N60 feeds down all the way from twenty-five. Rapid to two first, you’re cutting air for nine seconds a part.”',
      recall: [
        {
          q: 'What does F640 say in the block G01 Y40 F640?',
          options: ['The speed at which the spindle turns', 'The depth of the cut in the part', 'The feed: how fast the tool advances along the path', 'The number of the tool in the magazine'],
          answer: 'The feed: how fast the tool advances along the path',
          why: 'F is the feed, in mm/min on a milling machine. The speed has the letter S and the tool the letter T.',
        },
        {
          q: 'Earlier the program set G90 and G01. Now a line says G00 X50. Which of the two does it replace?',
          options: ['G90 only, because G00 is about positions', 'G01 only: it is in the same motion group, G90 stays active', 'Both: G00 starts with a clean sheet', 'Neither: a G00 only counts for the one line'],
          answer: 'G01 only: it is in the same motion group, G90 stays active',
          why: 'G00 and G01 are both motion codes, so the new one replaces the old. G90 belongs to another group (the kind of coordinates) and stays active until G91 replaces it.',
        },
        {
          q: 'The control is in G91 (incremental). A line says X20. What happens?',
          options: ['The tool goes to 20 mm from the zero point', 'The tool moves 20 mm further from where it is now', 'The machine changes to tool 20', 'The spindle turns at 20 rpm'],
          answer: 'The tool moves 20 mm further from where it is now',
          why: 'In incremental mode a coordinate is a distance from the current position, not from the zero point.',
        },
        {
          q: 'Which line is the most dangerous to get wrong close to the part?',
          options: ['M08', 'G00 Z-3', 'S3200 M03', 'M30'],
          answer: 'G00 Z-3',
          why: 'G00 is a rapid move: if it ends inside the material, the tool goes in at full speed.',
        },
        {
          q: 'A program sets F300 on one line. Three lines later a G01 move has no F in it. At which feed does it cut?',
          options: ['At rapid speed, because the line carries no feed word', 'At a feed the control picks from the tool table', 'At F300, because the feed stays set until it is changed', 'It does not move: a G01 without F gives an alarm'],
          answer: 'At F300, because the feed stays set until it is changed',
          why: 'F is modal like G01: once set it stays active until another F replaces it. A line without F therefore keeps cutting at F300.',
        },
        {
          q: 'A line says G03 X20 Y60 R20. Compared with G02 and the same numbers, what changes?',
          options: ['The arc runs anticlockwise instead of clockwise', 'The arc turns into a straight cut at the same feed', 'The arc is cut at rapid instead of at feed', 'The arc is machined from the other side of the part'],
          answer: 'The arc runs anticlockwise instead of clockwise',
          why: 'G02 cuts an arc clockwise and G03 anticlockwise, with the same end point and radius. Only the direction of travel differs.',
        },
      ],
      practice: [
        {
          q: 'Match each code to what it does.',
          kind: 'match',
          pairs: [
            ['G90', 'Coordinates from the zero point'],
            ['G91', 'Coordinates from the current position'],
            ['M05', 'Spindle stop'],
            ['M30', 'End of the program'],
          ],
          why: 'G90 and G91 differ in where a coordinate counts from, M05 stops the spindle and M30 closes the program.',
        },
        {
          q: 'Put in the right order how a setter reads a new program.',
          kind: 'order',
          items: ['The header: zero point, tools and speeds', 'The first movements of each tool', 'The rapids close to the part', 'The distance-to-go on the first run'],
          why: 'You start with the header, then look at how each tool begins, watch the dangerous rapids and monitor the distance-to-go on the first run.',
        },
      ],
      situation: {
        scene: 'On a gemba walk at a job shop, a setter runs a new program line by line, one hand on the stop button. The production manager next to you sighs: “Every new program costs us an hour of this.”',
        ask: 'What do you ask?',
        model: 'How many new programs a week, and how many of them actually go wrong on the first run? Which lines does he check most carefully: the rapid moves near the part? Is the program simulated before it reaches the machine? If an hour of careful running prevents one crash, it is cheap. If nearly all programs run fine, simulation or proven templates could shorten it.',
        rubric: [
          'Asks how often a first run actually goes wrong',
          'Recognises why the setter checks rapid moves near the part',
          'Asks whether the program is checked before it reaches the machine',
        ],
      },
      sayIt: 'Explain to a new planner in 60 seconds how to read a line of G-code, and why one line can mean more than it says.',
      terms: [
        { term: 'Block', def: 'One line of a CNC program, read and carried out as one step.' },
        { term: 'Modal', def: 'A code that stays active on the following lines until another code of its group replaces it.' },
        { term: 'Absolute programming', def: 'G90: coordinates are measured from the zero point.' },
        { term: 'Incremental programming', def: 'G91: coordinates are distances from the current position.' },
        { term: 'M-code', def: 'A machine switch in the program: spindle, coolant, tool change, program end.' },
      ],
    },
    {
      id: 'eng.machining.offsets',
      gist: 'The program describes the part, the offsets describe the tool; crashes usually come from a table that is wrong, not from the program.',
      film: 'eng.machining.offsets',
      figure: 'eng.machining.gcode',
      title: 'Offsets and compensation: why crashes happen',
      pre: [
        {
          q: 'A setter measures a new 10 mm end mill at 9.98 mm. Where does he enter that, so the program can stay the same?',
          options: ['He changes the coordinates in the program', 'In the radius offset of that tool, so the path shifts', 'He asks the programmer to rewrite the program', 'Nowhere: 0.02 mm is too little to matter'],
          answer: 'In the radius offset of that tool, so the path shifts',
          why: 'The program describes the part; the tables describe the tool. The control combines them.',
        },
      ],
      parts: [
        {
          id: 'three',
          title: 'The three corrections',
          teach: [
            'The program describes the part, not the tool. The control adds the tool from tables, the offsets. Three matter. The work offset (G54 to G59) says where the part zero sits. Tool length compensation (G43 with an H number) adds how far each tool sticks out of the spindle. Cutter radius compensation (G41 left of the contour, G42 right, with a D number) shifts the path sideways by the tool radius.\n\nG49 and G40 switch them off again.',
          ],
          why: [
            'The program knows only the shape of the part. Where it lies and how long and wide the tool is, is in tables that the control adds in while running.',
          ],
          simpler: [
            'Think of a route planner for a lorry. The map is the same for everyone; how high and how wide the lorry is, is in a separate list. If you change that list, the map stays the same.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'split',
          title: 'Why split them?',
          teach: [
            'Why this split: the programmer writes the contour of the part once. If a new 10 mm end mill measures 9.98 mm, the setter enters radius 4.99 and the same program still makes the right size.\n\nOn top of each measured value sits a wear offset: a small correction the operator enters when sizes drift. A bore measures 0.01 mm small on diameter? He changes the radius wear by 0.005 mm, half the error, because a radius counts twice in a diameter.',
          ],
          why: [
            'The programmer describes the contour of the part, the setter the deviation of this particular tool. So for a cutter that deviates only a number has to change, not the whole program.',
          ],
          simpler: [
            'Think of a glasses frame that is the same for everybody, while the optician adjusts only the strength of the lenses for each person. So the design stays the same and only the number that belongs to you changes.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'crash',
          title: 'Where crashes come from',
          teach: [
            'A crash is the tool or spindle hitting the part, the fixture or the machine. Typical causes: a wrong number typed in (121.43 becomes 112.43), the wrong H number (tool 5 with the length of tool 3), the wrong work offset active (G55 while the part sits on G54), a tool in the wrong pocket of the magazine, or an incremental move where absolute was meant.\n\nThe common thread: a table that does not match reality. The program itself is usually fine.',
          ],
          why: [
            'The machine carries out the table without thinking for itself. If a wrong length, a wrong H number or a wrong zero point is in it, the spindle moves exactly to the wrong place, even though the program is right.',
          ],
          simpler: [
            'Think of kitchen scales that are not set to zero. Everything you weigh comes out wrong, even though the recipe is right. The error is in the zero setting, not in what you do.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'auto',
          title: 'Automating the measuring',
          teach: [
            'What the process engineer decides: which numbers are typed by hand, and which are measured. A presetter, a measuring stand next to the machine, sends tool lengths to the control electronically; a touch probe in the spindle sets G54 itself; a tool setter in the machine checks the length after every tool change.\n\nEach automatic step removes a chance to mistype. The question for the engineer: which crashes did we have, and which step would have stopped each one?',
          ],
          why: [
            'Every number that someone retypes is a chance of a typing error. If a device measures the value and sends it straight to the control, that chance disappears.',
          ],
          simpler: [
            'Think of a supermarket where the till reads the price from a barcode instead of the cashier typing it in. The scanner makes no typing errors and always reads what is there.',
          ],
          ask: ['r4'],
        },
        {
          id: 'cell',
          title: 'A cell with crashes',
          example: {
            kind: 'faded',
            text: 'A cell had 6 crashes last year. Causes from the reports: 3 wrong tool lengths typed in, 2 wrong H numbers, 1 wrong work offset. Each crash cost on average €12,000 in repairs and lost machine hours (the shop’s own figure, stated as an assumption).\n\nProposal: a presetter that sends tool data to the control electronically, an assumed €25,000 including the link. It removes typed lengths and H-number mix-ups. It does nothing for the work offset.',
            ask: 'Which crashes would it have prevented, what does that save a year, and how long is the payback?',
            reveal: '3 + 2 = 5 of the 6 crashes: 5 × €12,000 = €60,000 a year. Payback: €25,000 / €60,000 = 0.42 years, about 5 months.\n\nThe sixth crash, the wrong work offset, needs another fix: setting the part zero with a touch probe, or a check at the start of the program that stops when the wrong offset is active. Also ask whether last year was typical: six crashes in one cell is a lot.',
          },
          film: true,
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “The program was fine. It called H3 on tool 5, so it thought the drill was forty millimetres shorter. Link the presetter and nobody types lengths any more.”',
      recall: [
        {
          q: 'A bore measures too small on the diameter. Why do you adjust the radius offset by half of that error?',
          options: ['A radius counts twice in a diameter', 'The measuring machine doubles the diameter', 'The control divides a correction by two', 'The tool wears evenly on two sides'],
          answer: 'A radius counts twice in a diameter',
          why: 'The diameter is two radii, so the error in the diameter is twice the error in the radius. Half of it in the radius offset restores the size.',
        },
        {
          q: 'What does G43 H5 do?',
          options: ['It selects tool 5', 'It adds the length stored in register 5 to the Z moves', 'It shifts the path by the radius of tool 5', 'It sets the work offset to number 5'],
          answer: 'It adds the length stored in register 5 to the Z moves',
          why: 'G43 switches on tool length compensation; H says which stored length to use.',
        },
        {
          q: 'Tool 5 is in the spindle, but the program calls G43 H3: the length of a tool 40 mm shorter. What happens?',
          options: ['Nothing, the control checks it', 'The tool stops 40 mm above the part and cuts air', 'The tool goes 40 mm deeper than programmed: a crash', 'Just the spindle speed changes'],
          answer: 'The tool goes 40 mm deeper than programmed: a crash',
          why: 'The control thinks the tool is 40 mm shorter, so it moves the spindle 40 mm further down.',
        },
        {
          q: 'Why does the programmer use cutter radius compensation (G41/G42) instead of programming the tool centre?',
          options: ['It lets the tool cut at a higher feed', 'One program stays right when the real tool radius differs', 'It stops the tool from vibrating in the corners', 'The control cannot move a path without it'],
          answer: 'One program stays right when the real tool radius differs',
          why: 'The setter enters the real radius; the control shifts the path. No new program needed.',
        },
        {
          q: 'Why does a presetter that sends tool lengths electronically help against crashes?',
          options: ['It makes the cutting edge sharper', 'It makes the machine run faster', 'No length is retyped by hand any more', 'It picks the right tool from the magazine'],
          answer: 'No length is retyped by hand any more',
          why: 'A typed number is a chance of a typing error. A device that measures the length and sends it on removes that chance.',
        },
        {
          q: 'A new tool is put into the magazine in the middle of a batch. Which step catches a wrong length before the first cut?',
          options: ['A touch probe sets the work offset G54 again', 'The first part is measured after the batch', 'A tool setter in the machine checks the length after the change', 'The cutter radius compensation is switched on'],
          answer: 'A tool setter in the machine checks the length after the change',
          why: 'A tool setter in the machine measures the tool after every change and updates the length by itself, so nothing is typed. A probe on the work offset or the radius offset says nothing about tool length.',
        },
      ],
      practice: [
        {
          q: 'Match each code to its offset.',
          kind: 'match',
          pairs: [
            ['G54', 'Workpiece zero'],
            ['G43', 'Length offset on'],
            ['G41', 'Radius offset left of the contour'],
            ['G40', 'Radius offset off'],
          ],
          why: 'G54 gives the zero of the part, G43 adds the length, G41 shifts the path sideways and G40 switches that offset off again.',
        },
        {
          q: 'Which of these errors can cause a crash when turning or milling? Choose all that apply.',
          kind: 'all',
          options: ['A wrongly typed tool length', 'A wrong H number', 'A program with short line numbers', 'A tool with a sharp cutting edge', 'The wrong zero point active'],
          answers: ['A wrongly typed tool length', 'A wrong H number', 'The wrong zero point active'],
          why: 'A wrong number in the table and a wrong zero point make the tool end up in the wrong place. Short line numbers and a sharp cutting edge do not move the tool anywhere.',
        },
      ],
      situation: {
        scene: 'At a supplier of machined housings, the plant manager shows you the crash list: seven this year, all on the night shift. He wants to hire a second setter for nights.',
        ask: 'What do you ask before he hires?',
        model: 'What caused each crash: typed lengths, a wrong H number, a wrong work offset, a tool in the wrong pocket? Who set up those jobs, and when were the numbers typed in: during the night, or in the afternoon before? If most are typing errors, a presetter link or a probing cycle removes the cause; a second person only adds a check. Can we sort the seven reports together?',
        rubric: [
          'Asks for the cause of each crash',
          'Separates typing errors from other causes',
          'Weighs removing the typing step against adding a person',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds why most crashes come from the offset tables, not from the program.',
      terms: [
        { term: 'Tool length compensation', def: 'G43 with an H number: the control adds the stored tool length to every Z move.' },
        { term: 'Cutter radius compensation', def: 'G41 or G42 with a D number: the control shifts the path sideways by the tool radius.' },
        { term: 'Wear offset', def: 'A small correction on top of the measured tool value, entered when sizes drift.' },
        { term: 'Crash', def: 'The tool or spindle hitting the part, the fixture or the machine.' },
      ],
    },
    {
      id: 'eng.machining.cam',
      gist: 'CAM makes the toolpath and a postprocessor turns it into G-code per machine; simulation catches collisions, but is only as good as its models.',
      film: 'eng.machining.cam',
      figure: 'eng.machining.gcode',
      title: 'CAM, simulation and prove-out',
      pre: [
        {
          q: 'A new part takes 6 hours of CAM programming in the office and 3 hours of careful first running on the machine. Which kind of hour usually costs more per hour?',
          options: ['An hour of CAM: programmers cost more than machines', 'An hour on the machine: it carries the machine rate plus the setter', 'They cost the same, as both are paid work', 'Neither: programming hours are overhead'],
          answer: 'An hour on the machine: it carries the machine rate plus the setter',
          why: 'An hour on the machine costs the machine rate plus the setter, and the machine makes nothing else in that hour.',
        },
      ],
      parts: [
        {
          id: 'post',
          title: 'CAM and the post processor',
          teach: [
            'CAM software (computer-aided manufacturing) turns the 3D model into a toolpath: the route of the tool, with feeds and speeds, chosen by the programmer feature by feature. A pocket gets an adaptive roughing path, a hole a drilling cycle, a face a finishing pass.\n\nThen a post-processor translates that toolpath into the G-code dialect of one specific machine and control. Same part, two machines: two posts, two programs. A bad post is a hidden crash risk in every program it writes.',
          ],
          why: [
            'Every control speaks its own dialect of G-code. The CAM path itself is neutral and only the post converts it into the lines that exactly this machine understands.',
          ],
          simpler: [
            'Think of a translator. The same text goes to every country, but each country gets it in its own language. A bad translator makes the same mistake in every translation.',
          ],
          ask: ['r1'],
        },
        {
          id: 'sim',
          title: 'Simulation',
          teach: [
            'Simulation runs the posted G-code on a digital copy of the machine, with the fixture, the holders and the raw part. It shows collisions, cuts into clamps and material left behind, before the real machine sees the program.\n\nIt is only as good as its models: a fixture drawn 10 mm too low gives a clean simulation and a real crash. Ask whether the simulation runs the real G-code after the post, or only the CAM path.',
          ],
          why: [
            'A simulation checks the program against a digital model, not against the real machine. If the model differs from reality, the simulation shows safe while the machine collides.',
          ],
          simpler: [
            'Think of a flight simulator. Pilots practise in a replica cockpit. If the replica does not match the real aircraft, you learn habits that go wrong in the air.',
          ],
          ask: ['r2'],
        },
        {
          id: 'trial',
          title: 'Trial running and release',
          teach: [
            'Prove-out is the first real run of a new program: single block (the machine stops after every line), rapid moves slowed down, sometimes cutting air first. Then first-off approval: the first part fully measured, and the program released as proven. Edits made at the machine must go back into CAM, or the next repeat order starts with the old error.\n\nGood shops track how many hours prove-out takes per new program, and why. That shows whether the bottleneck is the programming or the trust in it.',
          ],
          why: [
            'With a new program nobody is sure that the simulation is right. Running line by line with slow rapids gives time to stop before the tool hits the material.',
          ],
          simpler: [
            'Think of a theatre rehearsal before the premiere. The cast practises scene by scene, calmly, so that mistakes do not happen in front of a full house. Trial running is the rehearsal of the program in the same way.',
          ],
          ask: ['r0', 'r3', 'c0'],
        },
        {
          id: 'manage',
          title: 'What the manager weighs',
          teach: [
            'What a manager weighs. Programming time grows with complexity and with the number of new parts; for small batches it can exceed the machine time. Levers: templates for recurring features, a validated post per machine, full-machine simulation, and a tool library in CAM that matches the real tool rack.\n\nCredible questions: how many hours of prove-out per new program? How many programs are edited at the machine and never fed back? Which machine has a post nobody trusts?',
          ],
          why: [
            'Programming time and trial-running time are costs per new part, and with small series they weigh heavily. Templates and a validated post reuse what already works, so those hours do not come back with every new part.',
          ],
          simpler: [
            'Think of a restaurant that makes basic sauces in advance. Every new dish uses them again, so the cook does not have to think them up and try them out each time.',
          ],
          ask: ['r4', 'c1'],
        },
        {
          id: 'toolshop',
          title: 'A job shop',
          example: {
            kind: 'faded',
            text: 'A job shop writes about 150 new programs a year. Today: CAM 4 hours per program (programmer at €70 an hour) and prove-out 2.5 hours on the machine (machine and setter together at €110 an hour). These are the shop’s own figures, stated as assumptions.\n\nProposal: full-machine simulation software at an assumed €20,000 a year including support. The shop expects prove-out to drop to 1 hour, while CAM time rises by 0.25 hours to run the simulation.',
            ask: 'What does it save a year, net of the extra programming time, and is it worth the €20,000?',
            reveal: 'Machine: 1.5 hours × 150 × €110 = €24,750 saved. Programmer: 0.25 × 150 × €70 = €2,625 extra. Net €22,125 a year against €20,000: only €2,125 ahead on hours alone.\n\nSo the case rests on two other things: the crashes it prevents, and the 225 machine hours it frees (1.5 × 150), which only count if there is work for them. Ask for last year’s crash cost before deciding.',
          },
          film: true,
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “The post was fine, the fixture model wasn’t. Simulation said clean, and we hit the clamp on the second operation.”',
      recall: [
        {
          q: 'Why does a setter run a new program line by line with slow rapids first?',
          options: ['To run the tool in gently on the machine', 'To replace the simulation of the path', 'Because the control will not start a new program otherwise', 'To stop an error before the tool touches the material'],
          answer: 'To stop an error before the tool touches the material',
          why: 'A new program has never really run before. With slow steps the setter has time to press stop if a movement is wrong.',
        },
        {
          q: 'What does a post-processor do?',
          options: ['It measures the first part on the machine', 'It translates the CAM toolpath into the G-code of one machine', 'It checks the program for collisions with the fixture', 'It stores the tool lengths of the machine'],
          answer: 'It translates the CAM toolpath into the G-code of one machine',
          why: 'Each control speaks its own dialect; the post turns one toolpath into that machine’s code.',
        },
        {
          q: 'The simulation showed no collision, but the machine hit a clamp. What is the most likely cause?',
          options: ['The control made a mistake while reading the program', 'The fixture or clamp in the simulation does not match reality', 'The feed in the program was set too high', 'The coolant was switched off during the move'],
          answer: 'The fixture or clamp in the simulation does not match reality',
          why: 'A simulation checks against its models; a wrong model gives a false all-clear.',
        },
        {
          q: 'A setter fixes a program at the control, and the fix never goes back into CAM. What happens at the next repeat order?',
          options: ['Nothing, the control remembers the fix', 'The CAM program is posted again and the old error returns', 'The post-processor corrects it by itself', 'The simulation catches it before the next run'],
          answer: 'The CAM program is posted again and the old error returns',
          why: 'The master is in CAM; an edit only at the machine is lost at the next post.',
        },
        {
          q: 'A company keeps track of how many hours of trial running each new program takes. What does that show?',
          options: ['Whether programming is the bottleneck, or the trust in the programs', 'How fast the machine can run after the programming', 'Which operator does the trial running fastest', 'How long the tools last in the machine'],
          answer: 'Whether programming is the bottleneck, or the trust in the programs',
          why: 'Many trial-run hours point to programs nobody trusts, or to a process that finds errors only at the machine. That is where the improvement lies.',
        },
        {
          q: 'A job shop mostly makes small series, with many new parts. Which measure lowers the cost per program the most?',
          options: ['Make the operators run the program faster', 'Let the spindle turn faster while milling', 'Templates for recurring shapes and a trusted post', 'Switch off the simulation for small programs'],
          answer: 'Templates for recurring shapes and a trusted post',
          why: 'With small series programming and trial running weigh the most. Reusing what already works often cuts those hours, unlike a faster spindle.',
        },
      ],
      practice: [
        {
          q: 'Put the steps of a new program in the right order.',
          kind: 'order',
          items: ['Create the path in CAM', 'Post to the machine’s G-code', 'Simulate on the digital model', 'Trial run on the machine'],
          why: 'First the path, then the post for this machine, then the simulation of that real G-code and last the trial on the machine.',
        },
        {
          q: 'Match each term to what it is.',
          kind: 'match',
          pairs: [
            ['Tool path', 'The route of the tool from CAM'],
            ['Post processor', 'Translator to a machine’s G-code'],
            ['Simulation', 'Check against a digital model'],
            ['Trial running', 'The first real run, line by line'],
          ],
          why: 'The path comes from CAM, the post translates it, the simulation tests it digitally and the trial run tests it for real.',
        },
      ],
      situation: {
        scene: 'In a meeting with the head of engineering at a machine builder. He wants to hire a third CAM programmer because “programming is our bottleneck”. The planner says new jobs wait for the machines, not for programs.',
        ask: 'What do you ask to find out who is right?',
        model: 'Where do new jobs wait longest: in the CAM queue, or between program ready and first good part? How many hours of prove-out does a new program take on the machine, and how many programs get edited there? If jobs wait in prove-out, a third programmer only adds programs to the same queue; a trusted post and simulation might shorten it. Can we follow five new jobs from order to first good part?',
        rubric: [
          'Asks where new jobs actually wait',
          'Separates CAM time from prove-out time on the machine',
          'Proposes to follow real jobs before choosing',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds what happens between a 3D model and the first good part, and where the hours go.',
      terms: [
        { term: 'CAM', def: 'Computer-aided manufacturing: software that turns a 3D model into toolpaths and a CNC program.' },
        { term: 'Toolpath', def: 'The route the tool follows, with feeds and speeds, as planned in CAM.' },
        { term: 'Post-processor', def: 'The translator from CAM toolpath to the G-code of one specific machine and control.' },
        { term: 'Simulation', def: 'Running the program on a digital copy of the machine to find collisions before the real run.' },
        { term: 'Prove-out', def: 'The first careful real run of a new program, up to an approved first part.' },
      ],
    },
    {
      id: 'eng.machining.toolbasics',
      gist: 'A cutting tool must stay hard when hot: carbide cuts about three to four times faster than HSS but is brittle.',
      figure: 'eng.machining.insert',
      title: 'Cutting tools: materials, inserts and holders',
      pre: [
        {
          q: 'Why do most CNC shops cut with carbide tools rather than tool steel (HSS)?',
          options: ['Carbide is cheaper to buy and lasts longer in storage', 'Carbide stays hard when hot, so it cuts about three to four times faster', 'Carbide is easier to sharpen on the shop floor', 'HSS is too soft to cut any steel'],
          answer: 'Carbide stays hard when hot, so it cuts about three to four times faster',
          why: 'In mild steel an HSS drill runs at about 20 to 30 m/min, a solid carbide drill at about 80 to 120 m/min.',
        },
      ],
      parts: [
        {
          id: 'material',
          title: 'HSS, carbide and coating',
          teach: [
            'A cutting tool is a hard, sharp edge that peels a chip off a softer workpiece. The edge gets very hot, so the tool material must stay hard when hot.\n\nHSS (high-speed steel) is a tough tool steel: cheap, easy to grind sharp, used for small drills, taps and special tools. Cemented carbide is tiny grains of tungsten carbide bound with cobalt: much harder, and it stays hard when hot, so it cuts about three to four times faster. But it is brittle.',
            'Most carbide tools carry a coating: a layer of a few thousandths of a millimetre that resists heat and wear. You see it as a colour: gold, grey-violet, black.\n\nThin coatings (PVD, about 1 to 7 µm) keep the edge sharp and suit milling, where the cut keeps starting and stopping. Thicker ones (CVD, about 5 to 20 µm) resist heat and suit continuous turning of steel.',
          ],
          why: [
            'A cutting edge gets hot, and most steels then go soft. Carbide stays hard in heat and therefore cuts much faster, but the hard grains crack more easily than tough steel.',
            'A coating is a hard, heat-resistant skin around the cutting edge. It holds off the heat and the rubbing of the chip, so the core of the insert does not wear as fast.',
          ],
          simpler: [
            'Think of a glass dish and a frying pan. Glass is hard and withstands heat, but if it falls on the floor, it breaks. Steel is tough and bends. Carbide behaves like the glass.',
            'Think of a raincoat. A thin layer holds off the water, without the coat itself changing. A coating protects the cutting edge against heat and rubbing in the same way.',
          ],
          ask: ['r3'],
        },
        {
          id: 'insert',
          title: 'The insert',
          teach: [
            'Small tools are often made entirely of carbide: solid carbide drills and end mills, reground when dull. For turning and larger milling cutters, shops use inserts: small carbide plates with several cutting edges.\n\nThe insert sits in a tool holder: the steel body that clamps the insert and fits into the turret of a lathe or the spindle of a mill. Edge worn? Turn the insert to the next edge. No regrinding, and the size stays the same.',
          ],
          why: [
            'An insert has multiple cutting edges on one small plate. If an edge is dull, you turn the plate to a fresh edge. That one sits in the same place in the holder, so the size stays the same.',
          ],
          simpler: [
            'Think of an eraser with sharp corners. If a corner is dirty, you turn it to a clean corner and go on. You do not have to sand anything off and it stays the same size.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'code',
          title: 'Reading the ISO code',
          teach: [
            'The box carries an ISO insert code (ISO 1832), for example CNMG 120408. Read it left to right. C: the shape, a diamond with 80° corners. N: no clearance angle under the edge (0°), so both faces can be used. M: the tolerance class. G: a hole for clamping and chip breakers on both faces. 12: the edge length in whole millimetres; here a 12.7 mm inscribed circle (the largest circle that fits inside). 04: the thickness, 4.76 mm. 08: the nose radius, the rounding of the tip, 0.8 mm.',
          ],
          why: [
            'The code is a row of fixed positions. Each letter or digit says something different about the insert in its place, such as shape, thickness and tip, so you can choose the insert without measuring it.',
          ],
          simpler: [
            'Think of a number plate. Each letter and digit stands in a fixed place and tells you something, such as the type of vehicle or the series. If you read the row from left to right, you know what you have.',
          ],
          pictures: [
            { id: 'eng.machining.toolbasics.code', alt: 'The ISO code CNMG 120408 read letter by letter: shape, clearance angle, tolerance class, clamping hole, length, thickness and nose radius.' },
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'group',
          title: 'The material groups',
          teach: [
            'The second line on the box is the grade: the carbide and coating, chosen for a material group (ISO 513). P, blue: steel. M, yellow: stainless steel. K, red: cast iron. N, green: aluminium and other non-ferrous metals. S, brown: heat-resistant alloys and titanium. H, grey: hardened steel.\n\nA P grade in stainless steel works, but badly. A good question at the machine: which material group is this job, and does the grade on the box match?',
          ],
          why: [
            'The grade determines how hard and how tough the carbide is and which coating it has. A grade chosen for steel wears quickly in stainless steel, because that material treats the cutting edge differently.',
          ],
          simpler: [
            'Think of waste bins with colours. Every colour is for another kind of waste, and if you throw glass in the paper bin, it goes wrong. Each colour on the box belongs to another group of material in the same way.',
          ],
          pictures: [
            { id: 'eng.machining.toolbasics.groups', alt: 'The six material groups with their colour: P blue steel, M yellow stainless steel, K red cast iron, N green aluminium, S brown superalloys, H grey hardened steel.' },
          ],
          ask: ['r2'],
        },
        {
          id: 'shaft',
          title: 'Rough-turning a steel shaft',
          example: {
            kind: 'worked',
            text: 'A setter needs an insert for roughing a steel shaft. The box on the shelf says CNMG 120408 with a P grade. Read it: 80° diamond, usable on both faces, 12.7 mm size, 4.76 mm thick, 0.8 mm nose radius, for steel. The right insert.\n\nThis shape has two usable 80° corners per face, and two faces: 4 edges. Assume €14 per insert (this shop’s price): €3.50 per edge. Each edge lasts 70 parts: €3.50 / 70 = €0.05 of insert per part.\n\nAn HSS tool would be cheaper to buy, but at about a quarter of the cutting speed each pass takes about four times as long. At €90 an hour of machine time, that costs far more than five cents a part.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “That’s an M grade, that’s for stainless. Grab the blue box, the P grade, for this shaft.”',
      recall: [
        {
          q: 'Why does a setter turn a worn insert to the next edge instead of regrinding it?',
          options: ['Regrinding needs a grinding machine next to every lathe', 'Each edge is a fresh cutting edge in the same place, so the size stays', 'Turning the insert saves the setter from reading the tool number', 'A ground insert has a different thickness and fits no holder'],
          answer: 'Each edge is a fresh cutting edge in the same place, so the size stays',
          why: 'By turning, a fresh cutting edge ends up in the same place in the holder, so the size does not change and the setter does not have to correct anything.',
        },
        {
          q: 'In the code CNMG 120408, what do the last two digits, 08, tell you?',
          options: ['The thickness: 8 mm', 'The nose radius: 0.8 mm', 'The number of edges: 8', 'The grade'],
          answer: 'The nose radius: 0.8 mm',
          why: 'The last pair of digits is the nose radius in tenths of a millimetre.',
        },
        {
          q: 'Which ISO material group and colour stand for ordinary steel?',
          options: ['P, blue', 'M, yellow', 'K, red', 'N, green'],
          answer: 'P, blue',
          why: 'P is steel, M stainless steel, K cast iron, N non-ferrous metals such as aluminium.',
        },
        {
          q: 'Why are HSS tools still used for small drills and taps?',
          options: ['They hold their hardness better when hot', 'They are tough and cheap, and less likely to snap', 'They wear much more slowly than carbide', 'They fit a drill chuck, which carbide cannot'],
          answer: 'They are tough and cheap, and less likely to snap',
          why: 'Carbide is brittle; a thin carbide tap or drill snaps more easily when something goes wrong.',
        },
        {
          q: 'A setter has to turn a whole batch of stainless steel and finds only boxes with a P grade in the cupboard. What does the setter do?',
          options: ['He uses the P grade, the insert is carbide anyway', 'He sets the cutting speed higher for the stainless steel', 'He takes an HSS insert for the tool', 'He looks for a box with a grade for stainless steel'],
          answer: 'He looks for a box with a grade for stainless steel',
          why: 'A P grade does work in stainless steel but wears fast. The grade has to match the material group, so you look for an insert for stainless steel.',
        },
      ],
      practice: [
        {
          q: 'Match each material to its property.',
          kind: 'match',
          pairs: [
            ['HSS', 'Tough and cheap, for small drills and taps'],
            ['Carbide', 'Stays hard in heat, but is brittle'],
            ['Coating', 'Protects the cutting edge against heat and wear'],
            ['Tool holder', 'Steel body that clamps the insert'],
          ],
          why: 'HSS is tough, carbide is hard and brittle, the coating protects and the holder clamps the insert.',
        },
        {
          q: 'What does the ISO code CNMG 120408 say about the insert? Choose all that apply.',
          kind: 'all',
          options: ['The shape of the insert', 'The thickness of the insert', 'The price of the insert', 'The speed at which it runs', 'The corner radius of the tip'],
          answers: ['The shape of the insert', 'The thickness of the insert', 'The corner radius of the tip'],
          why: 'The code gives shape, thickness and corner radius. Price and speed are not in it.',
        },
      ],
      situation: {
        scene: 'On a gemba walk in a turning department, you see three different insert boxes for the same job at one machine. The setter says each shift uses “whatever is in the cabinet”.',
        ask: 'What do you ask?',
        model: 'Which insert and grade does the tool sheet for this job specify? How do the three boxes differ: grade, chip breaker, nose radius? Do tool life or scrap differ per shift? If the tool sheet is clear and the cabinet only holds the specified inserts, every shift runs the job the same way, and we can compare results fairly.',
        rubric: [
          'Asks what the tool sheet specifies',
          'Asks how the three boxes differ',
          'Links the insert choice per shift to differences in results',
        ],
      },
      sayIt: 'Explain to a new buyer in 60 seconds what the code on an insert box means and why the grade matters.',
      terms: [
        { term: 'HSS', def: 'High-speed steel: a tough, cheap tool steel for drills, taps and special tools.' },
        { term: 'Cemented carbide', def: 'Grains of tungsten carbide bound with cobalt: very hard and heat resistant, but brittle.' },
        { term: 'Coating', def: 'A layer of a few µm on a tool that resists heat and wear.' },
        { term: 'Tool holder', def: 'The steel body that clamps the insert and fits into the turret or spindle.' },
        { term: 'ISO insert code', def: 'The letters and digits on an insert box (ISO 1832): shape, clearance, tolerance, type, size, thickness, nose radius.' },
        { term: 'Material group', def: 'ISO 513 groups P, M, K, N, S, H, each with a colour, that match a grade to a work material.' },
      ],
    },
    {
      id: 'eng.machining.tools',
      gist: 'Wear shows in, among others, size drift and spindle load; set a tool life per edge: too late costs scrap, too early wastes cheap edges.',
      film: 'eng.machining.tools',
      figure: 'eng.machining.insert',
      title: 'Tool wear, tool life and coolant',
      pre: [
        {
          q: 'On a typical CNC-machined part, which costs more: the cutting tools that get used up, or the machine time?',
          options: ['The cutting tools, by far', 'Machine time, by far', 'About equal', 'The coolant'],
          answer: 'Machine time, by far',
          why: 'Cutting tools are often only around 3% of the part cost; machine time is many times that.',
        },
      ],
      parts: [
        {
          id: 'wear',
          title: 'Wear types and signs',
          teach: [
            'Tools wear in different ways. Flank wear: the cutting edge itself rubs away, seen as a dull band along the edge. Crater wear: a hollow forms on top, where the hot chip slides over.\n\nChipping: small pieces break out of the edge. Built-up edge: workpiece material welds onto the edge, common in aluminium and soft steel. Each type points to a different cause: speed, heat, vibration or stickiness.',
            'Wear grows slowly, then fast. A worn tool shows as sizes drifting, a worse surface, burrs (sharp ridges on the edges) and rising spindle load, meaning the motor works harder; the control shows it as a percentage.\n\nYou often hear it first: the cut sounds harsher or starts to squeal. Then the tool breaks, which can scrap the part and damage the machine.',
          ],
          why: [
            'Each form of wear comes from something different: rubbing gives a dull land, the hot chip a crater, vibration chipping and sticking material a built-up edge. So the shape points to the cause.',
            'A dull cutting edge has to push harder to cut. So the load rises, the size drifts and the surface gets rougher, which you notice before the tool breaks.',
          ],
          simpler: [
            'Think of the soles of a pair of shoes. The edge wears dull, the middle gets a dip and sometimes a piece chips off. Where and how you walk decides how the sole wears.',
            'Think of a bar of soap. It slowly gets smaller and then seems to be gone suddenly. A tool also wears slowly and then quickly, so you watch for signals before it is finished.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'life',
          title: 'Setting the tool life',
          teach: [
            'Tool life is set in minutes of cutting or in parts per edge, for example 15 minutes or 120 parts. The control counts it. At the limit it calls a sister tool, an identical spare in the magazine (the machine’s tool store), or stops for a change.\n\nToo late means scrap; too early wastes edges, but edges are cheap. An insert with 4 edges costing €12 is €3 per edge.',
          ],
          why: [
            'The control counts cutting minutes or parts and steps in at the limit, before wear ruins the size or the tool. Changing a cheap cutting edge costs less than a rejected part.',
          ],
          simpler: [
            'Think of a torch with batteries. You replace them in good time, not only when the light goes out in the dark. Replacing a cheap battery is easier than standing on a dark path.',
          ],
          ask: ['r0'],
        },
        {
          id: 'coolant',
          title: 'Coolant',
          teach: [
            'Coolant cools, lubricates and flushes chips away. Most shops use emulsion: oil mixed into water, usually 5 to 8% oil. It is checked with a refractometer, a small hand-held meter that reads the oil share from a drop.\n\nToo lean: rust, poor tool life, bacteria; after a weekend standstill the tank can stink of rotten eggs. Too rich: foam and skin problems. High-pressure coolant, around 70 bar (70 times normal air pressure), pumped through the tool, breaks up chips in deep holes.',
          ],
          why: [
            'Coolant cools and lubricates the cutting edge and washes chips away, but only if the emulsion has the right strength. Too little oil lubricates and protects against rust too little, too much gives foam.',
          ],
          simpler: [
            'Think of a garden hose that you use to clean a patio. The water washes the dirt away and cools the stones. If there is too little force, the dirt stays. Coolant works like that for the chips.',
          ],
          ask: ['r3'],
        },
        {
          id: 'mgmt',
          title: 'Tool management',
          teach: [
            'Tool management drives uptime, the time a machine can actually cut. Presetting means measuring each tool’s length and radius on a separate device before it goes into the machine, so the machine doesn’t stand still while the setter measures. Kitting means collecting all tools for the next job in advance.\n\nOperators and engineers argue about stretching tool life. A good question: how was the tool-life limit set, and how often does a tool break before reaching it?',
          ],
          why: [
            'Time in which the machine measures or waits for tools is time in which it does not cut. Everything that can be done outside the machine, such as presetting and kitting, keeps the spindle running.',
          ],
          simpler: [
            'Think of an operating theatre. The instruments are already laid out on the tray before the operation starts, so the surgeon does not have to wait. Presetting and kitting keep the machine busy in the same way.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'insertlife',
          title: 'Stretching inserts',
          example: {
            kind: 'worked',
            text: 'An insert costs €12 and has 4 edges: €3 per edge. Each edge does 80 parts: €0.0375 of insert per part. Stretching it to 100 parts saves €0.0075 per part, €7.50 per 1,000 parts.\n\nBut a stretched edge breaks about once every 1,000 parts. Each break scraps a part worth €45 and stops the machine 30 minutes at €90 an hour: another €45. Saving €7.50 risks €90. Changing at 80 is cheaper.',
          },
          film: true,
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “Stop stretching the inserts. We save seven fifty on carbide per thousand parts and lose ninety euros every time one snaps.”',
      recall: [
        {
          q: 'What does the control do when a tool reaches its set tool life?',
          options: ['It simply carries on until the tool breaks', 'It calls the sister tool or stops for a change', 'It restarts the cutting minutes from zero without a change', 'It lowers the spindle load of the tool'],
          answer: 'It calls the sister tool or stops for a change',
          why: 'The control counts cutting minutes or parts. At the limit it steps in, so there is no scrap or breakage.',
        },
        {
          q: 'Which signs point to a worn tool?',
          options: ['Spindle load rising and sizes drifting', 'The coolant getting colder', 'Faster cycle times', 'Shinier chips'],
          answer: 'Spindle load rising and sizes drifting',
          why: 'A dull edge needs more force and cuts slightly differently as it wears.',
        },
        {
          q: 'Why do shops preset tools, measuring them outside the machine?',
          options: ['It makes the tools wear more slowly in the cut', 'The machine keeps cutting while tools are measured elsewhere', 'Customers require tools to be measured outside the machine', 'It replaces the first-off check on the first part'],
          answer: 'The machine keeps cutting while tools are measured elsewhere',
          why: 'Measuring in the machine is lost spindle time; a presetter moves that work outside.',
        },
        {
          q: 'The emulsion concentration (share of oil in the water) has dropped to 2%, against a target of 5 to 8%. What do you expect?',
          options: ['Better surface finish', 'More foam', 'Nothing, concentration doesn’t matter', 'Rust and shorter tool life'],
          answer: 'Rust and shorter tool life',
          why: 'Too lean an emulsion lubricates and protects too little.',
        },
        {
          q: 'An operator says the tool-life limit is too low, because the inserts still look fine at the limit. Which question helps most?',
          options: ['How was the limit set, and how often does an edge break before it?', 'Which insert supplier has the longest list of grades?', 'Can the operator skip the counter on busy days?', 'Is the coolant tank big enough for a longer tool life?'],
          answer: 'How was the limit set, and how often does an edge break before it?',
          why: 'A limit balances wasted edge life against the risk of a breakage. Knowing how it was set, and how often an edge breaks first, shows whether it can move.',
        },
      ],
      practice: [
        {
          q: 'Match each wear form to how it looks.',
          kind: 'match',
          pairs: [
            ['Flank wear', 'A dull land along the side'],
            ['Crater wear', 'A dip on top'],
            ['Chipping', 'Pieces break out of the edge'],
            ['Built-up edge', 'Workpiece material welds on'],
          ],
          why: 'Rubbing gives the dull land, the hot chip the dip, vibration makes pieces break out and sticking gives the built-up edge.',
        },
        {
          q: 'Put the steps of tool management for the next order in the right order.',
          kind: 'order',
          items: ['Collect the tools for the order', 'Measure length and radius on the presetter', 'Load the tools with their sizes into the magazine', 'Start the order'],
          why: 'Collecting and measuring happen outside the machine, then you load everything, and only then does the order start, so the spindle does not have to wait.',
        },
      ],
      situation: {
        scene: 'You’re at a machining client. The night shift has three drill breakages a week on one operation. The shift supervisor wants to switch to a cheaper drill supplier, “since they keep breaking anyway”.',
        ask: 'What do you ask?',
        model: 'Is there a tool-life counter on that drill, and what is it set to? What’s the coolant concentration on that machine, and does the coolant reach the drill tip? And is it only nights? If so, what’s different on nights: material batch, tool changes, who sets it up? A cheaper drill in the same conditions will probably break more often.',
        rubric: [
          'Asks about the tool-life setting',
          'Asks about coolant concentration and delivery',
          'Asks what is different on the night shift',
        ],
      },
      sayIt: 'Explain to a buyer in 60 seconds why the cheapest cutting tool rarely gives the cheapest part.',
      terms: [
        { term: 'Flank wear', def: 'Wear along the cutting edge, seen as a dull band; the main measure of a worn tool.' },
        { term: 'Built-up edge', def: 'Workpiece material welded onto the cutting edge, spoiling size and surface.' },
        { term: 'Spindle load', def: 'How hard the spindle motor works, shown as a percentage on the control.' },
        { term: 'Sister tool', def: 'An identical spare tool in the magazine that takes over at end of life.' },
        { term: 'Emulsion', def: 'Coolant of oil mixed into water, usually 5 to 8% oil.' },
        { term: 'Presetting', def: 'Measuring tool length and radius outside the machine.' },
      ],
    },
    {
      id: 'eng.machining.toollife',
      gist: 'The Taylor equation shows how fast tool life falls with speed: at n = 0.25, 25% more speed leaves less than half the life.',
      figure: 'eng.machining.insert',
      title: 'Tool life: Taylor, wear limits and tool management',
      pre: [
        {
          q: 'A shop raises the cutting speed by 25 %. What happens to the tool life of a carbide insert, roughly?',
          options: ['It drops by about 25 %', 'It stays the same', 'It drops by more than half', 'It rises'],
          answer: 'It drops by more than half',
          why: 'With a typical Taylor exponent of 0.25: tool life × 0.8⁴ = 0.41, so about 59 % shorter.',
        },
      ],
      parts: [
        {
          id: 'taylor',
          title: 'The Taylor equation',
          teach: [
            'In 1907 F.W. Taylor published how tool life depends on cutting speed. The Taylor equation: V × Tⁿ = C. V is the cutting speed in m/min, T the tool life in minutes of cutting, n and C are constants for one tool and work material.\n\nThe Taylor exponent n is small: textbooks give about 0.1 to 0.2 for HSS and about 0.2 to 0.5 for carbide. The smaller n, the harder tool life reacts to speed.',
          ],
          why: [
            'The tool life goes with a power of the speed, not along a straight line. If the exponent is small, that power is large, so a small step in speed gives a big change in tool life.',
          ],
          simpler: [
            'Think of a campfire. If you blow a little harder, the wood burns up much faster. The heat rises quickly, so the burning time drops sharply. A cutting edge reacts to speed in the same way.',
          ],
          ask: ['r1'],
        },
        {
          id: 'speed',
          title: 'Faster or slower',
          teach: [
            'Rewritten: T2 = T1 × (V1 / V2) to the power 1/n. With n = 0.25 that power is 4. Raise the speed 25 %, from 200 to 250 m/min: T2 = T1 × 0.8⁴ = 0.41 × T1. More than half the tool life gone for 25 % more speed.\n\nIt works the other way too: slow down 20 % and tool life more than doubles. That is why operators who “turn it down a bit” see tools last much longer, while the cycle time creeps up.',
          ],
          why: [
            'A higher speed makes the cutting edge hotter and the heat speeds up the wear more than in proportion. Conversely a little slower gives a lot of tool life, for a small rise in cycle time.',
          ],
          simpler: [
            'Think of a runner. A little slower and they last much longer. If they run at top speed, they are soon out of breath. The cutting edge behaves in the same way.',
          ],
          pictures: [
            { id: 'eng.machining.toollife.speed', alt: 'What a change of speed does to tool life: 25 % faster gives 0.41 times the tool life, 20 % slower gives more than double.' },
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'end',
          title: 'When is the tool finished?',
          teach: [
            'When is a tool worn out? Laboratory tests use a wear criterion: usually a flank wear band (VB) of 0.3 mm on average, or 0.6 mm at the worst spot (ISO 3685, the standard tool-life test). On the floor the real criterion is the part: size, surface or burrs going out of spec.\n\nSo the engineer sets tool life per operation from data: the parts per edge at which quality starts to slip, minus a safety margin.',
          ],
          why: [
            'In a test a tool is finished when the wear reaches an agreed value. In production it is finished when the part goes outside the specification, so the limit comes from data of the real job.',
          ],
          simpler: [
            'Think of a toothbrush. You replace it when the bristles are bent and no longer clean well, not only when it is broken. The result decides when it is finished.',
          ],
          ask: ['r2'],
        },
        {
          id: 'mgmt',
          title: 'Tool management',
          teach: [
            'Tool management turns that into routine: a counter per tool in the control, a sister tool (an identical spare in the magazine) that takes over when the counter runs out, and tool monitoring that watches the spindle load and stops the machine when a tool breaks.\n\nUnmanned shifts depend on it. Ask: how was each tool-life limit set, how often does a tool fail before its limit, and is there a sister tool for every tool that runs out during the night?',
          ],
          why: [
            'A counter, a sister tool and monitoring take the decision out of the operator’s hands. So a machine keeps running even if nobody is watching, and stops if a tool breaks.',
          ],
          simpler: [
            'Think of a football team with a bench. The coach swaps a tired player in good time, and a substitute takes over straight away, so the game does not stop.',
          ],
          pictures: [
            { id: 'eng.machining.toollife.management', alt: 'Tool management in three steps: a counter per tool, a sister tool that takes over and tool monitoring that stops the machine at a break.' },
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'turning',
          title: 'A turning operation',
          example: {
            kind: 'faded',
            text: 'A turning operation runs at 200 m/min with a carbide insert. Tool life is 15 minutes of cutting per edge and each part needs 0.5 minutes of cutting, so one edge makes 30 parts. The supplier’s data gives n = 0.25.\n\nThe planner wants shorter cycles and proposes 220 m/min, 10 % faster. At that speed the tool life falls to about 10 minutes and the cutting time per part to about 0.45 minutes: about 22 parts per edge.',
            ask: 'Does the 10 % extra speed pay off? What do you compare before deciding?',
            reveal: 'Each part is about 10 % faster, but one edge makes about a quarter fewer parts, so you change edges more often. It only pays if the saved machine time is worth more than the extra edges and the extra stops. Compare edge cost and change time with machine time: the next level works that out.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “You went from two hundred to two-twenty and wonder why the edges last a third shorter? That’s Taylor, not the supplier.”',
      recall: [
        {
          q: 'An operator turns the speed back a little. What happens to tool life and cycle time?',
          options: ['Tool life rises slightly, cycle time rises sharply', 'Tool life and cycle time hardly change', 'Tool life rises sharply, cycle time rises only slightly', 'Tool life drops, cycle time drops too'],
          answer: 'Tool life rises sharply, cycle time rises only slightly',
          why: 'Tool life reacts strongly to speed, the time per part only in proportion. A little slower therefore gains a lot of tool life for a bit of cycle time.',
        },
        {
          q: 'What does a small Taylor exponent n mean?',
          options: ['Tool life hardly depends on speed', 'Tool life reacts strongly to cutting speed', 'The tool is made of ceramic', 'The coolant is too lean'],
          answer: 'Tool life reacts strongly to cutting speed',
          why: 'Tool life changes with the speed ratio to the power 1/n; a small n makes that power large.',
        },
        {
          q: 'In a standard tool-life test, what is a common end-of-life criterion?',
          options: ['The insert breaks', 'A flank wear band of 0.3 mm on average', 'The coolant reaches 40 °C', 'The spindle load reaches 100 %'],
          answer: 'A flank wear band of 0.3 mm on average',
          why: 'ISO 3685 tests commonly use VB 0.3 mm on average, or 0.6 mm at the worst spot.',
        },
        {
          q: 'A machine runs unmanned at night. What prevents a stop when an edge reaches its limit at 2 a.m.?',
          options: ['A bigger coolant tank for the night shift', 'A sister tool in the magazine that takes over when the counter runs out', 'A lower spindle speed for the tools in the program', 'A longer program that cuts the same part twice'],
          answer: 'A sister tool in the magazine that takes over when the counter runs out',
          why: 'The control switches to the spare by itself; nobody has to be there.',
        },
        {
          q: 'The planner wants shorter cycles and raises the speed a little. What is the effect on tool changes?',
          options: ['Fewer edge changes are needed, since a part is done sooner', 'The number of changes stays the same, since speed does not matter here', 'Edges last longer, because they cut faster and finish sooner', 'More changes per part; whether it pays depends on the change costs'],
          answer: 'More changes per part; whether it pays depends on the change costs',
          why: 'Tool life drops faster than cutting time. So you change more often, and the gain in machine time has to outweigh change and tool costs.',
        },
      ],
      practice: [
        {
          q: 'What happens at a higher cutting speed? Choose all that apply.',
          kind: 'all',
          options: ['The cutting time per part becomes shorter', 'The tool life becomes longer', 'The tool life becomes much shorter', 'The Taylor exponent n changes', 'The cutting edge stays just as cool'],
          answers: ['The cutting time per part becomes shorter', 'The tool life becomes much shorter'],
          why: 'Faster cutting gives less cutting time, but the cutting edge gets hotter and the tool life drops fast. The exponent is a fixed property of tool and material.',
        },
        {
          q: 'Match each part of tool management to its job.',
          kind: 'match',
          pairs: [
            ['Counter', 'Keeps track of the cutting minutes or parts of a tool'],
            ['Sister tool', 'Takes over when the counter runs out'],
            ['Tool monitoring', 'Stops the machine at a breakage'],
            ['Wear criterion', 'The limit at which a tool is finished'],
          ],
          why: 'The counter counts, the sister tool takes over, the monitoring stops the machine at a breakage and the criterion says when the tool is finished.',
        },
      ],
      situation: {
        scene: 'At a supplier of turned parts, the plant manager wants to run 15 % faster on all lathes to win capacity. The tooling engineer warns that “the insert bill will go through the roof”.',
        ask: 'What do you ask to put numbers on both sides?',
        model: 'What are the current tool life and parts per edge on the main jobs, and do we know the Taylor exponent for these grades from the supplier? At n = 0.25, 15 % faster cuts tool life by about 40 %. How often do we change edges then, and does someone have to be there for it? Can we try it on one job for a week and count parts per edge and scrap?',
        rubric: [
          'Asks for current tool life and parts per edge',
          'Uses the Taylor relation to estimate the effect',
          'Proposes a short trial with counted results',
        ],
      },
      sayIt: 'Explain to a planner in 60 seconds why a little more cutting speed costs a lot of tool life.',
      terms: [
        { term: 'Taylor equation', def: 'V × Tⁿ = C: the link between cutting speed and tool life.' },
        { term: 'Taylor exponent', def: 'The constant n in the Taylor equation; small n means tool life reacts strongly to speed.' },
        { term: 'Wear criterion', def: 'The agreed amount of wear at which a tool counts as worn out, such as VB 0.3 mm.' },
        { term: 'Tool monitoring', def: 'The control watches spindle load and stops the machine when a tool breaks or wears out.' },
      ],
    },
    {
      id: 'eng.machining.toolcost',
      gist: 'Cutting cost per part is machine time, tool changes and tool cost; faster cutting shrinks only machine time, so the total has a minimum.',
      figure: 'eng.machining.insert',
      title: 'Tool cost per part: the economic cutting speed',
      pre: [
        {
          q: 'Cutting tools are often only about 3 % of a machined part’s cost. Does that mean tool choice hardly matters for cost?',
          options: ['Yes, 3 % is too small to bother about', 'No: the tool sets speed and stops, and those drive machine time', 'Yes, unless a tool breaks during the job', 'No, because tools are really 30 % of the cost'],
          answer: 'No: the tool sets speed and stops, and those drive machine time',
          why: 'Machine time is the large share of part cost, and the tool decides how fast and how long the machine can cut.',
        },
      ],
      parts: [
        {
          id: 'pieces',
          title: 'The three cost parts',
          teach: [
            'The cost per part from cutting has three pieces. Machine time: cutting time × the machine hour rate (cost engineering explains where that rate comes from). Tool changes: the time to change an edge, shared over the parts per edge. Tool cost: the price of an edge, shared the same way.\n\nFaster cutting shrinks the first piece and grows the other two, because tool life falls fast (Taylor). In between lies the lowest total: the economic cutting speed.',
          ],
          why: [
            'Faster cutting reduces only the machine time. Because of the higher heat the cutting edge is used up sooner, so changes and tooling get bigger. So the lowest total lies somewhere in the middle.',
          ],
          simpler: [
            'Think of a pupil studying for a test. Reading faster saves time, but less sticks and then you have to reread more often. The best way is somewhere in the middle.',
          ],
          pictures: [
            { id: 'eng.machining.toolcost.pieces', alt: 'The three pieces of the cost per part: machine time shrinks with faster cutting, tool changes and tool cost grow.' },
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'levers',
          title: 'Two levers',
          teach: [
            'The textbook result gives the economic tool life: T = (1/n − 1) × (change time + edge cost / machine cost per minute). With n = 0.25 the first factor is 3.\n\nExample: changing an edge takes 1 minute, an edge costs €3, the machine costs €90 an hour, so €1.50 a minute. €3 / €1.50 = 2 minutes. T = 3 × (1 + 2) = 9 minutes. Set the speed so that an edge lasts about 9 minutes of cutting.',
            'Two levers follow. A shorter change time, with a sister tool or a quick-change holder, makes the economic tool life shorter, so you may cut faster. An expensive tool, such as a €60 solid carbide end mill, makes it longer, so you run it slower and gentler.\n\nThe cost curve is flat near its bottom: a little off the optimum usually costs little. Far off, slow out of habit or fast out of hope, costs real money.',
          ],
          why: [
            'The tool life has to earn back the whole cost of a change: the time the machine stands still plus the price of the cutting edge. If changing gets cheaper, a shorter tool life and so more speed pays off.',
            'An expensive tool makes each cutting edge more costly to throw away. So it pays to let it run calmly, so that it lasts longer. The cost curve is flat around the minimum, so small deviations cost little.',
          ],
          simpler: [
            'Think of a light bulb. If changing a bulb is quick, you prefer to replace it early. If it takes a lot of effort, you let it burn as long as possible.',
            'Think of an expensive vase and a cheap mug. You put the vase in a safe place and handle it carefully; you throw the mug in the sink. Expensive tooling runs more calmly in the same way.',
          ],
          pictures: [
            { id: 'eng.machining.toolcost.levers', alt: 'Two levers on the economic tool life: a shorter change time lets you cut faster, an expensive tool means running slower and gentler.' },
          ],
          ask: ['r1', 'r2', 'c1'],
        },
        {
          id: 'std',
          title: 'Standardisation',
          teach: [
            'The bigger money is often in tool standardisation: fewer different inserts and holders, the same tool for the same feature on every machine. That means fewer items in stock, bigger purchase volumes, fewer tool changes between jobs, and proven cutting data that every setter knows.\n\nCredible questions: how many insert types do we stock, and how many do we need? Who sets the cutting data, and from what? Do we buy tools per piece or pay per part machined?',
          ],
          why: [
            'With fewer different items you buy more of each and hold less stock. Everyone then knows the same tools and cutting data, so fewer changes and errors are made at a new order.',
          ],
          simpler: [
            'Think of a kitchen with a single kind of cutlery. It is easy to buy more, the drawer is tidy and nobody has to look for which small spoon goes with which.',
          ],
          ask: ['r3'],
        },
        {
          id: 'sister',
          title: 'A sister tool',
          example: {
            kind: 'faded',
            text: 'The insert from the tool-life lesson cuts at 200 m/min and lasts 15 minutes per edge. Changing an edge takes the operator 2 minutes, an edge costs €4, and the machine costs €90 an hour. These are the shop’s figures, stated as assumptions.\n\nWorked out with the economic-life formula, the cheapest tool life is about 14 minutes, at about 204 m/min, so today’s speed is about right. With a sister tool the stop for a change drops to about 0.3 minutes: the cheapest tool life becomes about 9 minutes, at about 228 m/min.',
            ask: 'Why does a sister tool move the cheapest cutting speed up, and what does that tell you about when to run faster?',
            reveal: 'A change now costs almost no machine time, so using an edge up sooner is cheap. A shorter tool life then pays, and the lowest total cost sits at a higher speed. Faster only becomes cheaper once changing is cheap.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “Don’t chase the cheapest insert, chase the cheapest part. If a change takes two minutes, run slower; fix the change and you can run faster.”',
      recall: [
        {
          q: 'Why does the total cost per part have a minimum at a certain cutting speed?',
          options: ['Because the machine cannot go beyond that speed in practice', 'Because the part then gets too hot to measure afterwards', 'Because faster cutting cuts machine time but raises changes and tooling', 'Because the coolant is then used up faster in the tank'],
          answer: 'Because faster cutting cuts machine time but raises changes and tooling',
          why: 'One part falls with speed, the other two rise. The sum therefore has a lowest point, the economic cutting speed.',
        },
        {
          q: 'Why does a shorter change time allow a higher economic cutting speed?',
          options: ['Because the coolant works better when changes are quick', 'Because each change costs less, so using edges up faster gets cheaper', 'Because the spindle gets more power after a quick change', 'Because the inserts get harder when changes are quick'],
          answer: 'Because each change costs less, so using edges up faster gets cheaper',
          why: 'The change time is part of the cost of every edge; make it smaller and a shorter tool life pays.',
        },
        {
          q: 'An expensive solid carbide end mill replaces a cheap one. What happens to its economic tool life?',
          options: ['It gets longer, so you run it slower', 'It gets shorter, so you run it faster', 'It stays the same, since price does not matter', 'It no longer matters, since the tool is now so good'],
          answer: 'It gets longer, so you run it slower',
          why: 'A costly edge is only worth its price if it cuts for longer, so the cheapest tool life gets longer.',
        },
        {
          q: 'What does tool standardisation mainly bring?',
          options: ['Higher cutting speeds for the whole shop', 'Fewer items, fewer changes between jobs and proven cutting data', 'Longer tool life for an edge in the cut', 'No more need for presetting the tools'],
          answer: 'Fewer items, fewer changes between jobs and proven cutting data',
          why: 'The gain is in stock, purchasing, setups and knowledge, not in the cut itself.',
        },
        {
          q: 'The calculated economic speed is 200 m/min. The planner runs 190 instead, to be safe. How much does the total cost per part change?',
          options: ['Hardly at all: the cost curve is flat near its lowest point', 'By about 5 %, in proportion to the speed', 'Sharply, because tool life depends so strongly on speed', 'It falls, since a slower speed saves tooling'],
          answer: 'Hardly at all: the cost curve is flat near its lowest point',
          why: 'Near the lowest point the total cost changes very little with speed, so a slightly safer speed costs almost nothing.',
        },
      ],
      practice: [
        {
          q: 'Match each cost part to how it changes with the cutting speed.',
          kind: 'match',
          pairs: [
            ['Machine time per part', 'Gets smaller with faster cutting'],
            ['Change cost per part', 'Gets bigger, because changes happen more often'],
            ['Tool cost per part', 'Gets bigger, because cutting edges are used up faster'],
            ['The total', 'Has a lowest point in between'],
          ],
          why: 'Only the machine time falls with speed, changes and tooling rise and the total therefore has a minimum.',
        },
        {
          q: 'Which measures or conditions make faster cutting more worthwhile? Choose all that apply.',
          kind: 'all',
          options: ['A quick-change holder', 'More expensive tooling', 'A sister tool', 'Running slowly out of habit', 'A longer change time'],
          answers: ['A quick-change holder', 'A sister tool'],
          why: 'A quick-change holder and a sister tool shorten the change time, so a shorter tool life pays. Expensive tooling and long changes argue for running more calmly.',
        },
      ],
      situation: {
        scene: 'In a meeting with the purchasing manager of a machine shop. She has negotiated 15 % off inserts with a new supplier and wants to switch all machines next month.',
        ask: 'What do you ask before the switch?',
        model: 'What share of our part cost is inserts, and what share is machine time? Do the new inserts give the same parts per edge at the same cutting data? We can test them on two main jobs and count parts per edge and scrap. If tool life drops 20 %, the extra changes may eat the 15 % saving. And does the switch replace item numbers, or add new ones next to the old?',
        rubric: [
          'Compares tool cost with machine time',
          'Asks for a trial that counts parts per edge',
          'Considers the effect on the number of tool items',
        ],
      },
      sayIt: 'Explain to a purchasing manager in 60 seconds why the cheapest insert is not the same as the cheapest part.',
      terms: [
        { term: 'Economic cutting speed', def: 'The cutting speed with the lowest total cost per part: machine time, tool changes and tools together.' },
        { term: 'Economic tool life', def: 'The tool life at that lowest cost: (1/n − 1) × (change time + edge cost / machine cost per minute).' },
        { term: 'Change time', def: 'The time the machine stands still to change an edge or tool.' },
        { term: 'Tool standardisation', def: 'Using fewer, agreed tools for the same features on every machine.' },
      ],
    },
    {
      id: 'eng.machining.fixtures',
      gist: 'Workholding holds the part in the same place every time, firmly and without distortion; the 3-2-1 principle fixes all six degrees of freedom.',
      figure: 'eng.machining.fixture',
      title: 'Fixtures, clamping and setup',
      pre: [
        {
          q: 'In a typical job shop (a company that machines small batches to order), what share of the available time does a CNC machine actually cut metal?',
          options: ['About 30–50%', 'About 80–90%', 'About 65%', 'Nearly 100%'],
          answer: 'About 30–50%',
          why: 'Setups, waiting for tools or programs, measuring and loading parts take the rest.',
        },
      ],
      parts: [
        {
          id: 'hold',
          title: 'Clamping',
          teach: [
            'Workholding is how the part is held: a vice (a clamp with two jaws), a three-jaw chuck on a lathe (three jaws that close around the part), a collet (a slotted sleeve that squeezes a bar), or a fixture, a holder made for one specific part.\n\nIts job: put the part in exactly the same place every time and hold it firmly against the cutting forces, without bending it.',
          ],
          why: [
            'The part has to withstand the cutting forces and lie in the same place every time. The device fits the shape: a vice for blocks, a chuck for round parts and a fixture for an own shape.',
          ],
          simpler: [
            'Think of a hand holding a pen. Firm enough to write without it slipping away, but not so hard that it bends. A fixture does that with a workpiece.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'dof',
          title: 'Six degrees of freedom',
          teach: [
            'A loose part can move in six ways: slide in three directions and turn around three axes. These are its six degrees of freedom.\n\nThe 3-2-1 principle stops all six: three support points under the main face, two along a side, one at the end. Good fixtures position the part on the datums, the reference faces the drawing marks A, B and C, and clamp the part towards these points, never into empty space.',
          ],
          why: [
            'A part can only not move if every way of moving is blocked by a support point. Six ways therefore need six points, and more points give a part that rocks and is over-constrained.',
          ],
          simpler: [
            'Think of a book you put against a corner of a room. The floor and the walls hold it in place, without gluing anything. The principle holds a workpiece in the same way.',
          ],
          ask: ['r0'],
        },
        {
          id: 'force',
          title: 'Clamping force',
          teach: [
            'Clamping force is a balance. Too little and the part shifts under the cut; too much and a thin wall bends while it is machined, then springs back when released.\n\nFixes engineers use: clamp on a thick section, tighten with a torque wrench (a wrench set to a fixed twisting force), or use soft jaws, aluminium jaws machined to the exact shape of the part so they grip over a large area.',
          ],
          why: [
            'A thin wall gives way under the clamp. The part is machined round while it is pressed in, and springs back after release to its own shape, so it then measures out of round.',
          ],
          simpler: [
            'Think of a plastic cup. If you squeeze it hard, it dents; make a hole while it is squeezed and let go, and the hole is no longer right. Thin walls spring back in the same way.',
          ],
          ask: ['r2'],
        },
        {
          id: 'change',
          title: 'Changeover',
          teach: [
            'Setup time is everything from the last good part of one job to the first good part of the next: removing the old fixture, mounting the new one, loading tools, setting offsets, first-off. Typically 30 minutes to 3 hours.\n\nA pallet is a base plate with the part already clamped on it outside the machine. A zero-point clamping system, a quick-lock base on the machine table, puts each pallet back within 0.005 mm, so it drops in and runs.',
          ],
          why: [
            'Everything that has to happen after the last good part is time the machine stands still. A pallet and zero-point system move the clamping and aligning outside the machine, where the spindle just keeps cutting.',
          ],
          simpler: [
            'Think of a printer with a cartridge. The new cartridge is already at hand, fits exactly and clicks in, and you can print again straight away. The preparing was already done elsewhere.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'error',
          title: 'Clamping errors',
          teach: [
            'Workholding errors are a big source of scrap: a chip under the part (it tilts), too much clamping force, a part not pushed fully against its stops (the fixed points it should rest against), worn jaws.\n\nTelltale: a size that varies between clampings but not within one, or one fixture position always worse than the others. A good question: does the scrap follow the fixture position, the operator or the time of day?',
          ],
          why: [
            'An error in the clamping is small, but every cut carries it over. So it stands out because the rejects follow the fixture position and not the operator or the time.',
          ],
          simpler: [
            'Think of a table leg with a crumb under it. The whole table rocks, but only on that side. A fault that is tied to a single position points to the fixture there in the same way.',
          ],
          ask: ['r3'],
        },
        {
          id: 'housing',
          title: 'A thin-walled housing',
          example: {
            kind: 'worked',
            text: 'An aluminium housing with 2 mm walls and a bore of Ø40 H7 (a size class allowing 0.025 mm). Clamped hard in a vice, the bore measures round in the machine. Unclamped, it is 0.04 mm out of round: scrap.\n\nFix: clamp on the thick flange, tightened with a torque wrench, and the bore stays within 0.008 mm. A second problem: chips under the part tilt it by 0.05 mm, so an air blast before loading goes into the work instruction.\n\nSetup also drops from 90 to 25 minutes with a zero-point pallet loaded outside the machine.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “It measures perfect in the machine and oval on the measuring machine. You’re clamping it too hard, it springs back.”',
      recall: [
        {
          q: 'How many degrees of freedom (ways a loose part can move) does the 3-2-1 principle fix?',
          number: 6,
          tolerance: 0.5,
          unit: '',
          why: 'Three slides and three rotations: 3 + 2 + 1 = 6 points.',
        },
        {
          q: 'Why does a zero-point pallet make the changeover much shorter?',
          options: ['The machine runs at a higher speed while a pallet is on it', 'The machine measures the part by itself once the pallet is on', 'The part is clamped outside the machine and returns to the same place', 'The fixture is lighter than a vice, so it can be lifted quicker'],
          answer: 'The part is clamped outside the machine and returns to the same place',
          why: 'The clamping and aligning happen elsewhere, while the machine cuts. In the machine the pallet is only set down in a known place.',
        },
        {
          q: 'A thin-walled part measures round in the machine but oval after unclamping. What is the likely cause?',
          options: ['Tool wear', 'Clamping distortion', 'Wrong program', 'Coolant temperature'],
          answer: 'Clamping distortion',
          why: 'The clamp bends the part while it is cut; it springs back once released.',
        },
        {
          q: 'A pallet holds four parts in four fixture positions. Parts from one position are always worse. Where do you look first?',
          options: ['The CAM program', 'The material certificate (the steel mill’s test report)', 'The operator’s training', 'That fixture position: locating points, jaws, chips'],
          answer: 'That fixture position: locating points, jaws, chips',
          why: 'A problem tied to one position points to the workholding there: its locating points, its jaws, or chips under the part.',
        },
        {
          q: 'A bar of round material has to be held on a lathe. What fits best?',
          options: ['A vice with two jaws on a milling table', 'A chuck with jaws that close around the bar', 'A fixture made for a square block', 'A torque wrench on the spindle'],
          answer: 'A chuck with jaws that close around the bar',
          why: 'A chuck closes all around a round part, and the lathe turns it along. A vice is for blocks on a milling machine.',
        },
        {
          q: 'A cast housing sits on four fixed pads and rocks a little. What happens if you simply tighten the clamps?',
          options: ['The housing sits flat and the part gets better', 'The clamps bend the housing, and it springs back after release', 'The pads wear down and the problem fixes itself', 'The cutting speed has to be raised to make up for it'],
          answer: 'The clamps bend the housing, and it springs back after release',
          why: 'The clamps pull the rocking housing down onto the pads and bend it. Once released it springs back, so the machined size is off.',
        },
      ],
      practice: [
        {
          q: 'Match each work holder to what it is for.',
          kind: 'match',
          pairs: [
            ['Vice', 'Blocks on a milling machine'],
            ['Chuck', 'Round parts on a lathe'],
            ['Collet', 'A bar that is squeezed tight'],
            ['Fixture', 'A holder for a specific part'],
          ],
          why: 'Each work holder fits a shape: block, round part, bar or an own workpiece.',
        },
        {
          q: 'Put the steps of a changeover in the right order.',
          kind: 'order',
          items: ['Old fixture off', 'New fixture on', 'Load tools and set offsets', 'First-piece check'],
          why: 'First remove the old, then mount the new, then tools and offsets and finally measure the first part.',
        },
      ],
      situation: {
        scene: 'You’re at a CNC cell, a few machines run as one unit, with 6% scrap on a bracket. The programmer blames the operators. You notice chips lying everywhere on the fixtures and the machine table.',
        ask: 'What do you ask?',
        model: 'When does the scrap happen: after a reload, on particular fixture positions, or randomly through the run? Which dimension is out, and by how much? If it’s flatness or position that varies between clampings, chips under the part are a good suspect, and an air blast and a cleaning step in the work instruction cost almost nothing to try.',
        rubric: [
          'Asks when and where the scrap occurs',
          'Asks which dimension fails and by how much',
          'Links the visible chips to a possible workholding cause',
        ],
      },
      sayIt: 'Explain to a team leader in 60 seconds why clamping and fixtures cause so much scrap and setup time.',
      terms: [
        { term: 'Fixture', def: 'A holder made for one part that locates and clamps it during machining.' },
        { term: 'Degrees of freedom', def: 'The six ways a loose part can move: three slides, three rotations.' },
        { term: '3-2-1 principle', def: 'Three, two and one locating points fix all six degrees of freedom.' },
        { term: 'Datums', def: 'Reference faces marked A, B, C on the drawing; sizes are measured from them.' },
        { term: 'Zero-point clamping', def: 'Quick-change pallet system that repeats its position within 0.005 mm.' },
        { term: 'Setup time', def: 'Last good part of one job to first good part of the next.' },
      ],
    },
    {
      id: 'eng.machining.quality',
      gist: 'Measure to a resolution of about a tenth of the tolerance, at 20 °C: 200 mm of steel is 0.023 mm longer at 30 °C.',
      figure: 'eng.machining.fixture',
      title: 'Surface finish, measuring and defects',
      pre: [
        {
          q: 'A bore (an accurate hole) has a tolerance of ±0.005 mm. What do you measure it with?',
          options: ['A steel ruler with fine marks', 'A caliper with a digital display', 'A tape measure', 'A bore gauge or air gauge'],
          answer: 'A bore gauge or air gauge',
          why: 'A caliper, the sliding measuring tool, is good to about ±0.02 to 0.03 mm in practice. This needs a dedicated hole gauge: a bore gauge with small measuring pins, or an air gauge that measures by air flow.',
        },
      ],
      parts: [
        {
          id: 'ra',
          title: 'Surface roughness',
          teach: [
            'Surface finish is given as Ra: the average height of the tiny peaks and valleys on the surface, in µm (thousandths of a millimetre). Rough turning gives Ra 3.2 to 6.3, fine turning 0.8 to 1.6, grinding 0.2 to 0.8.\n\nSeal faces (faces where a gasket or seal sits) and bearing seats need a low Ra. A note like “Ra 0.8” on a drawing means a finishing pass or grinding, so extra cost.',
          ],
          why: [
            'Ra is the average of the height of all peaks and valleys. A finer finish needs a sharper cut or an extra pass, so a low Ra is a roughness wish that costs extra machining time.',
          ],
          simpler: [
            'Think of a gravel path and a smooth tarmac road. Over gravel you bounce up and down, over tarmac you glide. Ra measures how high the hills and valleys are on average, so lower is smoother.',
          ],
          ask: ['r3'],
        },
        {
          id: 'meas',
          title: 'The right instrument',
          teach: [
            'Measuring tools at the machine. A caliper, the sliding measuring tool, reads 0.01 mm but is really accurate to about ±0.02 to 0.03, fine for ±0.1 tolerances. A micrometer, a screw-driven measuring clamp, reads 0.001 mm, for ±0.01.\n\nAn instrument should read about ten times finer than the tolerance it checks: for ±0.01 mm, read to 0.001 mm. Measuring tools are calibrated, compared with a known reference, on a schedule.',
          ],
          why: [
            'An instrument can only see differences that are bigger than its own reading step. If the tolerance is much bigger than the step, you see the deviation well; if it is as small, the deviation disappears in the rounding.',
          ],
          simpler: [
            'Think of an hourglass and a stopwatch. If you want to know a short time precisely, the hourglass has too coarse a scale. The stopwatch does see the difference.',
          ],
          ask: ['r2'],
        },
        {
          id: 'holes',
          title: 'Measuring holes',
          teach: [
            'Holes: a bore gauge or an air gauge, or go/no-go plug gauges: fixed pins where one end must fit and the other must not. No number to read, so fast and hard to get wrong.\n\nA CMM (coordinate measuring machine) touches points in 3D with a probe, a small measuring pin, and reports them against the datums, the reference faces on the drawing. It stands in a room kept at 20 °C.',
          ],
          why: [
            'A go/no-go gauge compares the size with two fixed limits, so nothing has to be read off. The CMM, by contrast, probes points and calculates everything relative to the datums.',
          ],
          simpler: [
            'Think of a coin in a coin slot. If it goes through, it is small enough; if it gets stuck, it is too thick. You do not have to read a number anywhere.',
          ],
          ask: ['r4', 'c1'],
        },
        {
          id: 'temp',
          title: 'Temperature',
          teach: [
            'Temperature matters. Steel grows about 0.0115 mm per metre for every °C; aluminium twice that. A 200 mm steel part measured at 30 °C, warm from the machine, is 0.023 mm bigger than at 20 °C: more than many tolerances.\n\nSo measure at 20 °C, let parts cool in a set place, or correct for it.',
          ],
          why: [
            'Metal expands when it gets warm, aluminium more than steel. A part warm out of the machine is bigger than at 20 °C, so a size within tolerance may be too small once cooled.',
          ],
          simpler: [
            'Think of a thermometer. The liquid expands in the heat and rises in the tube. Metal does the same, but you only see it with a very fine instrument.',
          ],
          ask: ['r0'],
        },
        {
          id: 'errors',
          title: 'Errors and causes',
          teach: [
            'Typical defects and their usual causes. Size drift: tool wear or the machine warming up. Chatter: a wavy pattern from vibration, caused by a tool sticking out too far, thin walls or the wrong speed. Burrs, sharp ridges on edges: worn tools, or edges where the tool exits.\n\nPoor finish: worn insert or too high a feed. Position errors: fixture or offset. Out of round: clamping.',
          ],
          why: [
            'Every error leaves its own pattern, so the pattern points to the cause. A regular wave pattern points to vibration, a gradually drifting size to wear or heat.',
          ],
          simpler: [
            'Think of a family doctor who links symptoms to causes. Fever, coughing or pain: each sign points a different way. An engineer reads the marks on a part in the same way.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'shaft',
          title: 'A warm shaft',
          example: {
            kind: 'worked',
            text: 'A shaft Ø30 h6, a standard size class: it must measure between 29.987 and 30.000 mm. The operator measures it with a micrometer straight from the machine, at 35 °C: 29.990, within tolerance.\n\nAt 20 °C, 15 °C cooler, it shrinks by about 0.005 mm, to 29.985: out of tolerance. The customer measures at 20 °C and rejects the batch.\n\nFix: measure after the part has cooled in a set place for 15 minutes, or set the gauge with a master part (a reference part of known size) at the same temperature.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “You measured it warm. Let it cool fifteen minutes and it’s five microns smaller, and then it’s out.”',
      recall: [
        {
          q: 'A part comes warm out of the machine and is measured straight away. Why is that a risk?',
          options: ['The measuring machine overheats from the warm part', 'The part is bigger warm than at 20 °C and shrinks later, so the size changes', 'The part is bigger cold than warm, so the measurement comes out higher', 'The roughness of the surface is higher warm than cold'],
          answer: 'The part is bigger warm than at 20 °C and shrinks later, so the size changes',
          why: 'Metal expands with heat. A size that measures within tolerance at 30 °C may be too small at 20 °C.',
        },
        {
          q: 'A turned part shows a regular wavy pattern of chatter marks. What is the most likely cause?',
          options: ['Vibration from too much tool overhang or a thin wall', 'The wrong material grade was loaded into the machine', 'Too much coolant flowing over the tool', 'An old drawing revision in the program'],
          answer: 'Vibration from too much tool overhang or a thin wall',
          why: 'Chatter is a vibration problem: stiffness of tool and part, and speed.',
        },
        {
          q: 'A shaft has a tolerance of ±0.01 mm. Which measuring tool do you use at the machine?',
          options: ['A caliper', 'A steel ruler', 'A micrometer', 'A tape measure'],
          answer: 'A micrometer',
          why: 'A micrometer reads 0.001 mm; a caliper is too coarse for ±0.01.',
        },
        {
          q: 'What does a lower Ra value mean?',
          options: ['A rougher surface', 'A smoother surface', 'A harder surface', 'A tighter tolerance'],
          answer: 'A smoother surface',
          why: 'Ra is average roughness: lower is smoother.',
        },
        {
          q: 'A hole in a series has to be checked quickly by an operator without numbers. What do you use?',
          options: ['A micrometer for outside sizes', 'A bore gauge with a display and a number to read', 'A CMM in the measuring room', 'A go/no-go gauge'],
          answer: 'A go/no-go gauge',
          why: 'A gauge gives good or bad without reading off: quick and hard to get wrong. A micrometer and a bore gauge give numbers to read, and a CMM is too slow for part after part.',
        },
        {
          q: 'The shop warms up by 10 °C. Which grows more, an aluminium block or a steel block of the same size?',
          options: ['The aluminium block, since aluminium expands about twice as much', 'The steel block, since steel is the heavier metal', 'Both grow the same, since they have the same size', 'Neither grows, since heat changes just the surface'],
          answer: 'The aluminium block, since aluminium expands about twice as much',
          why: 'For each degree, aluminium expands about twice as much as steel. The same temperature change therefore moves an aluminium part’s size about twice as far.',
        },
      ],
      practice: [
        {
          q: 'Which instruments belong to checking an accurate hole? Choose all that apply.',
          kind: 'all',
          options: ['A steel ruler', 'A tape measure', 'A bore gauge or air gauge', 'A limit plug gauge', 'A micrometer for outside sizes'],
          answers: ['A bore gauge or air gauge', 'A limit plug gauge'],
          why: 'A bore gauge or air gauge measures the diameter of the hole, the plug gauge checks good or bad. Ruler and tape measure are too coarse and a micrometer measures outside sizes.',
        },
        {
          q: 'Match each error to its usual cause.',
          kind: 'match',
          pairs: [
            ['Size drift', 'Tool wear or a machine that warms up'],
            ['Chatter', 'Vibration from overhang or thin walls'],
            ['Burrs', 'Worn tool or an exit edge'],
            ['Out of round', 'Clamping'],
          ],
          why: 'The pattern points to the cause: drifting size to wear and heat, wave pattern to vibration, burrs to wear and out-of-round to the clamping.',
        },
      ],
      situation: {
        scene: 'You’re at a supplier. The customer’s CMM (3D measuring machine) says a bore is 0.012 mm too big. The supplier’s own check at the machine says it’s fine. Both sides send angry emails.',
        ask: 'What do you ask to settle it?',
        model: 'At what temperature was each measurement taken: warm at the machine, or in a 20 °C room? With what gauge, and when was it last calibrated? And did both measure at the same depth and against the same datums? If we measure three parts on both sides under the same conditions, the emails can stop.',
        rubric: [
          'Asks about temperature at measurement',
          'Asks about the gauges and calibration',
          'Proposes a joint comparison under the same conditions',
        ],
      },
      sayIt: 'Explain to a new quality inspector in 60 seconds why a part can measure good at the machine and bad at the customer.',
      terms: [
        { term: 'Ra', def: 'Average surface roughness in µm; lower is smoother.' },
        { term: 'Micrometer', def: 'Screw-driven measuring clamp that reads 0.001 mm.' },
        { term: 'Go/no-go', def: 'A fixed gauge where one end must fit and the other must not: good or bad without reading a number.' },
        { term: 'CMM', def: 'Coordinate measuring machine: measures points in 3D against the datums.' },
        { term: 'Chatter', def: 'Vibration during cutting that leaves a wavy pattern and a screeching sound.' },
        { term: 'Burrs', def: 'Sharp ridges of metal left on edges where the tool exits.' },
      ],
    },
    {
      id: 'eng.machining.metrology',
      gist: 'Resolution does not say how good a measurement is; gauge R&R tests the whole system, and by AIAG rules over 30% of tolerance is unacceptable.',
      figure: 'eng.machining.cmm',
      title: 'Measuring you can trust: uncertainty and gauge R&R',
      pre: [
        {
          q: 'A tolerance is ±0.02 mm, a band of 0.04 mm. By the usual rule, which instrument reads fine enough?',
          options: ['A caliper reading 0.01 mm', 'A micrometer reading 0.001 mm', 'A steel ruler with fine marks', 'A tape measure with a lock'],
          answer: 'A micrometer reading 0.001 mm',
          why: 'The step it shows should be at most a tenth of the band: 0.004 mm. A caliper’s 0.01 is too coarse.',
        },
      ],
      parts: [
        {
          id: 'res',
          title: 'Resolution and uncertainty',
          teach: [
            'Every measurement has a measurement uncertainty: a range around the reading in which the true value lies. It comes from the instrument, the person, the part, the temperature and the method.\n\nThe quality lesson gave the ladder of instruments and the rule that an instrument reads ten times finer than the tolerance. That rule is about resolution: the smallest step the instrument shows. The 10 % rule: resolution at most a tenth of the tolerance band. But a gauge can show 0.001 mm and still scatter by 0.005.',
          ],
          why: [
            'Resolution only says how finely the display reads, not how close the reading is to the real value. An instrument can therefore show finely and still give a different number at every measurement.',
          ],
          simpler: [
            'Think of a camera with very many pixels in a shaking hand. The picture holds fine detail, but every shot comes out a little different. The detail is fine, the result is not reliable.',
          ],
          ask: ['r3'],
        },
        {
          id: 'grr',
          title: 'Gauge R&R',
          teach: [
            'So you test the whole measuring system with a gauge R&R study. A typical setup: 10 parts, 3 operators, each part measured 2 or 3 times, blind and in random order.\n\nRepeatability is the spread when one person measures the same part again and again: mostly the instrument. Reproducibility is the difference between people: method and handling. Together they give the GRR, usually expressed as 6 standard deviations (the typical scatter of readings around their average) against the tolerance band.',
          ],
          why: [
            'A measuring system consists of instrument, person, method and environment, so you test them together. Repeatability shows the own scatter of the instrument, reproducibility how people and method shift the result.',
          ],
          simpler: [
            'Think of a jury at figure skating. If a judge gives a different mark every time for the same jump, that judge is unsure. If the judges give different marks from each other, their way of looking differs.',
          ],
          ask: ['r0', 'r2', 'c0'],
        },
        {
          id: 'judge',
          title: 'The assessment',
          teach: [
            'The common acceptance, from the AIAG MSA manual used in the car industry: under 10 % of the tolerance is good, 10 to 30 % is conditionally acceptable depending on how critical the feature is, above 30 % is not acceptable. A second check is the number of distinct categories, how many groups the system can tell apart across the parts: at least 5.\n\nA bad result shows where to look: poor repeatability points to the instrument or how the part is held, poor reproducibility to the method or training.',
          ],
          why: [
            'The limits are agreements from practice. The more of the tolerance the measuring system itself eats up, the less room is left for the process, so a critical dimension asks for a stricter standard.',
          ],
          simpler: [
            'Think of a school mark. Below a certain limit it is a fail, in between it just passes, and a subject that counts more demands a higher mark. So the limit depends on what is at stake.',
          ],
          ask: ['r1'],
        },
        {
          id: 'why',
          title: 'Why this matters',
          teach: [
            'Why the process engineer cares: a measuring system that uses 30 % of the tolerance leaves 70 % for the process. Good parts get rejected, bad parts get through, and capability numbers (the quality module explains Cpk) lose their meaning.\n\nBefore anyone argues about a process, check the measuring. Ask: when was the last gauge R&R on this feature, what was the result, and was it repeatability or reproducibility?',
          ],
          why: [
            'Every reading is the real size plus a measuring error. When the error is large, good parts read out of tolerance and bad parts read within it, so any capability figure computed from the readings is wrong too.',
          ],
          simpler: [
            'Think of a smoke alarm that often beeps without a fire and sometimes stays silent when there is. You no longer believe it, so every signal becomes unreliable. A poor measuring system does that to every measurement.',
          ],
          ask: ['r4', 'c1'],
        },
        {
          id: 'shaft',
          title: 'A shaft with GRR',
          example: {
            kind: 'faded',
            text: 'A shaft of Ø20 ±0.02 mm: a tolerance band of 0.04 mm. A gauge R&R study with a digital micrometer, 10 parts × 3 operators × 3 repeats, shows that the measuring system alone spreads about 0.009 mm. That is 22.5 % of the band.',
            ask: 'Is this micrometer acceptable for this feature, and what would you do about it?',
            reveal: 'At 22.5 % it is conditionally acceptable. Usable for a non-critical diameter, not for a fit or safety feature.\n\nOptions: a stand that holds the micrometer and the part, an air gauge (it measures with air pressure) for this diameter, or one agreed method for all three operators if reproducibility is the bigger part. With a tolerance of ±0.05 (band 0.1) the same system would give 9 %: good.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Twenty-two percent GRR on a plus-minus two-hundredths shaft. Before we touch the process, we fix the measuring.”',
      recall: [
        {
          q: 'Which two quantities does a %GRR set against each other when assessing a measuring system?',
          options: ['The scatter of the measuring system with the process mean', 'The scatter of the measuring system with the tolerance band', 'The resolution with the tolerance band', 'The number of operators with the number of parts'],
          answer: 'The scatter of the measuring system with the tolerance band',
          why: 'Six standard deviations of the measuring system are set against the tolerance band. That shows which part of the tolerance the measuring itself eats up.',
        },
        {
          q: 'A gauge R&R comes out at 35 % of the tolerance. What do you conclude?',
          options: ['Good, since it is below 50 %', 'Conditionally acceptable, for non-critical features', 'Not acceptable: fix the measuring first', 'The process is out of control and must stop'],
          answer: 'Not acceptable: fix the measuring first',
          why: 'Above 30 % the measuring system is not acceptable by the usual MSA rule.',
        },
        {
          q: 'Three operators measure the same parts. Each one is consistent, but their averages differ. Which part of the GRR is large?',
          options: ['Repeatability', 'Reproducibility', 'Resolution', 'Thermal growth'],
          answer: 'Reproducibility',
          why: 'Differences between people are reproducibility; each person’s own scatter is repeatability.',
        },
        {
          q: 'A micrometer shows 0.001 mm, yet three measurements of the same part differ by 0.01 mm. What is going on?',
          options: ['The micrometer shows more digits than it needs', 'The reading is fine, but the measuring system scatters', 'The tolerance is too wide for the instrument', 'The part itself keeps changing size'],
          answer: 'The reading is fine, but the measuring system scatters',
          why: 'Resolution is only the size of the smallest step on the display. The scatter between repeated measurements is another thing, and a gauge R&R shows it.',
        },
        {
          q: 'A department wants to improve a deviating process, but the gauge R&R on the dimension was done long ago. What is the wisest first step?',
          options: ['Change the process straight away to fix the deviation', 'Buy a more expensive measuring machine for the dimension', 'Check the measuring system first with a gauge R&R', 'Replace the operators of the measuring work'],
          answer: 'Check the measuring system first with a gauge R&R',
          why: 'If the measuring itself scatters, you see a process that looks worse or better than it is. Put the measuring in order first.',
        },
        {
          q: 'A supplier reports a GRR of 22 % on a safety dimension. What do you advise?',
          options: ['Only conditionally acceptable: improve it for a safety dimension', 'Fine, below 30 % the measuring system is good', 'Fine, the resolution is fine enough for the tolerance', 'Make the tolerance of the safety dimension wider'],
          answer: 'Only conditionally acceptable: improve it for a safety dimension',
          why: 'At 22 % the system is conditionally acceptable, and a safety dimension asks for a stricter standard. So improve the measuring first.',
        },
      ],
      practice: [
        {
          q: 'Match each term to what it means.',
          kind: 'match',
          pairs: [
            ['Repeatability', 'Scatter when a person measures the same part again'],
            ['Reproducibility', 'Difference between people and methods'],
            ['Resolution', 'The smallest step the instrument shows'],
            ['Gauge R&R', 'Test of the whole measuring system against the tolerance'],
          ],
          why: 'Repeatability is about one person, reproducibility about differences, resolution about the display and the gauge R&R about everything together.',
        },
        {
          q: 'What can an unreliable measuring system cause? Choose all that apply.',
          kind: 'all',
          options: ['A process that improves by itself', 'Good parts are rejected', 'Bad parts get through', 'A tolerance that automatically becomes wider', 'A capability you cannot rely on'],
          answers: ['Good parts are rejected', 'Bad parts get through', 'A capability you cannot rely on'],
          why: 'The measuring system determines what you see: good and bad get mixed up and capability loses its meaning. The process itself does not change because of it.',
        },
      ],
      situation: {
        scene: 'At a supplier, the quality engineer shows you a bore with a Cpk of 0.9. The production manager wants to buy a new boring head for €15,000.',
        ask: 'What do you ask first?',
        model: 'Has the gauge on that bore had a gauge R&R, and what was the %GRR? If the measuring uses a third of the tolerance, the Cpk says as much about the gauge as about the boring head. Can we run a quick study, 10 parts and 3 operators, before we spend €15,000?',
        rubric: [
          'Asks for a gauge R&R before judging the process',
          'Explains how measuring spread lowers the apparent capability',
          'Proposes a quick study before the investment',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds why you check the measuring before you blame the process.',
      terms: [
        { term: 'Measurement uncertainty', def: 'The range around a reading in which the true value lies.' },
        { term: 'Resolution', def: 'The smallest step an instrument shows; by the 10 % rule at most a tenth of the tolerance band.' },
        { term: 'Gauge R&R', def: 'A study of how much spread the measuring system itself adds: repeatability plus reproducibility.' },
        { term: 'Repeatability', def: 'The spread when one person measures the same part again and again with one instrument.' },
        { term: 'Reproducibility', def: 'The difference between operators measuring the same parts.' },
      ],
    },
    {
      id: 'eng.machining.capable',
      gist: 'A capable machining process keeps its Cpk high all day despite wear and thermal growth; among others, a warm-up program helps.',
      figure: 'eng.machining.cmm',
      title: 'A capable machining process',
      pre: [
        {
          q: 'A CNC mill makes good parts all afternoon, but the first parts on Monday morning are 0.02 mm off. What is the most likely cause?',
          options: ['The operator on Monday', 'The machine is still cold and grows as it warms up', 'The material batch of Monday', 'The program version of Monday'],
          answer: 'The machine is still cold and grows as it warms up',
          why: 'Spindle, screws and frame expand as they warm up; positions move until the machine is at a stable temperature.',
        },
      ],
      parts: [
        {
          id: 'growth',
          title: 'Thermal growth',
          teach: [
            'A capable process makes every part well inside tolerance, all day, every day, not just the first-off. In machining four effects eat into that margin: tool wear, thermal growth, clamping distortion and the measuring itself.\n\nThermal growth: spindle, ball screws (the threaded shafts that drive the axes) and frame warm up and expand. Steel grows about 0.0115 mm per metre per °C, so a few degrees across a machine shift positions by hundredths of a millimetre, most of it while the machine warms up.',
          ],
          why: [
            'A machine is a big piece of steel that gets warm when used, and warm steel is longer. Every axis therefore moves a little, especially while the machine warms up, and every hole moves along with it.',
          ],
          simpler: [
            'Think of railway tracks in a hot summer. They get longer and need room to expand. A machine made of steel also changes in size when it gets warm, even though you cannot see it.',
          ],
          ask: ['r4'],
        },
        {
          id: 'counter',
          title: 'Countermeasures',
          teach: [
            'Countermeasures: a warm-up cycle, a program that runs the spindle and axes at stepped speeds before production (machine builders supply one; Haas, for example, ships one of about 20 minutes), a stable hall temperature, and the control’s own thermal compensation.\n\nClamping distortion, the part bending under the clamp and springing back, came up in the fixtures lesson. At this level the question is whether it is stable: the same distortion every time can be corrected in the program, a varying one cannot.',
          ],
          why: [
            'Most of the expansion happens in the warm-up phase and afterwards the temperature becomes stable. Warming up before production lets the machine reach temperature first, so the parts are then made on a stable machine.',
          ],
          simpler: [
            'Think of an orchestra tuning before the concert. It does not want to begin with a cold instrument, which goes out of tune while playing. Tune and warm up beforehand, and then everything sounds stable.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'cpk',
          title: 'The Cpk',
          teach: [
            'Capability on one dimension: Cpk compares the distance from the process average to the nearest tolerance limit with three standard deviations of the process (the quality module explains it). Cpk 1.33 means that distance is four standard deviations. Many car-industry customers ask 1.67 for a new process and 1.33 in series.\n\nIn machining the average drifts with wear and heat, so Cpk can fall through the day while the spread stays the same.',
          ],
          why: [
            'Cpk sets the distance to the nearest limit next to the scatter of the process. If the mean moves towards a limit, that distance gets smaller and the Cpk drops, even if the scatter stays the same.',
          ],
          simpler: [
            'Think of a bowler. The closer their average ball is to the gutter and the wider their balls are spread out, the greater the chance that a ball goes in the gutter.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'loop',
          title: 'In-machine measuring',
          teach: [
            'In-machine probing closes the loop: a touch probe in the spindle measures a critical feature in the machine, and the control corrects the wear offset before the next parts drift out. It costs cycle time, and only works if the probe itself is calibrated and checked by a gauge R&R.\n\nCredible questions: which features drive the scrap? Does Cpk drop between morning and afternoon? Is the warm-up cycle run, and who checks that?',
          ],
          why: [
            'A probe measures the dimension in the machine, and the control adjusts the offset before the mean drifts too far. So the mean is pulled back, but the probe itself has to be reliable.',
          ],
          simpler: [
            'Think of a greenhouse with a sensor that opens the windows when it gets too warm and closes them again when it cools down. The measured value drives the correction, before the plants suffer.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'bore',
          title: 'A bore through the day',
          example: {
            kind: 'faded',
            text: 'A bore of Ø25 ±0.015 mm with a small spread. In the morning the average sits on nominal and Cpk is 1.67. By the afternoon heat and wear have moved the average towards a limit, with the same spread, and Cpk has fallen to 1.0. With in-machine probing that keeps the average within 0.001 mm of nominal, Cpk would stay around 1.56 all day.',
            ask: 'The customer asks for 1.33. What does the afternoon value tell you, and what do you fix: the spread or the average?',
            reveal: 'The afternoon 1.0 is below the 1.33 a series customer asks. The spread did not change; only the centring did. So the fix is not a better machine but keeping the average in place: warm-up, probing, wear offsets. If the spread were the problem, probing would not help.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “The spread is fine, the average walks. Probe the bore every tenth part and let the control fix the wear offset.”',
      recall: [
        {
          q: 'A customer demands a Cpk of at least 1.33 for a series. What does that say about the position of the process mean?',
          options: ['The process makes about 1.33 % scrap', 'The scatter is 1.33 times as wide as the band', 'The mean lies at least four standard deviations from a limit', 'The tolerance is 1.33 mm wide on the drawing'],
          answer: 'The mean lies at least four standard deviations from a limit',
          why: 'Cpk 1.33 is the distance to the nearest limit divided by three standard deviations. So the distance is four standard deviations.',
        },
        {
          q: 'Cpk falls from 1.6 in the morning to 1.0 in the afternoon, while the spread stays the same. What changed?',
          options: ['The measuring system', 'The process average drifted, from heat or wear', 'The tolerance on the drawing', 'The number of operators on the shift'],
          answer: 'The process average drifted, from heat or wear',
          why: 'Same spread, lower Cpk: the average has moved towards a limit.',
        },
        {
          q: 'What does in-machine probing do in a closed loop?',
          options: ['It replaces the first-off check for good', 'It measures a feature in the machine and adjusts the wear offset', 'It cools the spindle during the cut', 'It sets the cutting speed for the tool'],
          answer: 'It measures a feature in the machine and adjusts the wear offset',
          why: 'Measure, correct, cut: the average is pulled back before parts go out of tolerance.',
        },
        {
          q: 'A machine starts cold on Monday morning. What does a warm-up cycle do before the first part?',
          options: ['It cleans the coolant before the first part', 'It runs spindle and axes up in steps until the machine settles', 'It tests the program for collisions', 'It charges the probe for the first measurement'],
          answer: 'It runs spindle and axes up in steps until the machine settles',
          why: 'Running spindle and axes up in steps heats the machine evenly, so most of the growth is over before the first good part.',
        },
        {
          q: 'A shop keeps its temperature stable all day. Why does that help the accuracy of the parts?',
          options: ['It keeps the coolant from foaming in the tank', 'Machine and part do not grow and shrink with the air', 'It makes the cutting edges wear more slowly', 'It lets the cutting tools run at a higher speed'],
          answer: 'Machine and part do not grow and shrink with the air',
          why: 'Machine and part change size with every degree of room temperature. A steady room keeps both in place.',
        },
        {
          q: 'A process has the same scatter in the morning and in the afternoon, but the Cpk is lower in the afternoon. What helps most?',
          options: ['Buy a more accurate machine with less scatter', 'Keep the mean in place: warming up, in-machine measuring', 'Make the tolerance of the dimension tighter', 'Reduce the scatter of the process even more'],
          answer: 'Keep the mean in place: warming up, in-machine measuring',
          why: 'The scatter is not the problem, the mean is wandering. Only measures that keep the mean in place help.',
        },
      ],
      practice: [
        {
          q: 'Match each measure to what it counters.',
          kind: 'match',
          pairs: [
            ['Warm-up program', 'Drift while warming up'],
            ['Stable shop temperature', 'Growth caused by the surroundings'],
            ['Thermal compensation', 'Growth that the control corrects itself'],
            ['In-machine measuring', 'Mean drifting away through wear and heat'],
          ],
          why: 'Warming up covers the first hours, a stable shop and compensation dampen growth and in-machine measuring corrects the mean.',
        },
        {
          q: 'Put the steps of in-machine measuring in the right order.',
          kind: 'order',
          items: ['The probe measures the critical dimension', 'The control compares with the nominal size', 'The control adjusts the wear offset', 'The next part is cut'],
          why: 'Measure, compare, adjust and only then cut the next part: the mean is pulled back before scrap occurs.',
        },
      ],
      situation: {
        scene: 'At a supplier of brake parts, the customer’s quality engineer demands a Cpk of 1.33 on a critical bore; today it is 1.1. The plant manager talks about buying a new machining centre.',
        ask: 'What do you ask before the investment?',
        model: 'Is the problem the spread or the centring? If the average drifts through the day, a warm-up cycle and in-machine probing on that bore may get us above 1.33 for a fraction of a new machine. Has the gauge on that bore had a gauge R&R? And what does the Cpk look like by time of day?',
        rubric: [
          'Separates spread from drift of the average',
          'Proposes warm-up and probing before a new machine',
          'Checks the measuring system first',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds what makes a machining process capable, and why a new machine is not always the answer.',
      terms: [
        { term: 'Thermal growth', def: 'A machine or part expanding as it warms up, which shifts positions and sizes.' },
        { term: 'Warm-up cycle', def: 'A program that runs spindle and axes at stepped speeds until the machine is at a stable temperature.' },
        { term: 'Cpk', def: 'Distance from the process average to the nearest tolerance limit, divided by three standard deviations.' },
        { term: 'In-machine probing', def: 'Measuring a feature with a touch probe in the machine, so the control can correct the wear offset.' },
      ],
    },
  ],
};
