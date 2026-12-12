// eng.drawings (EN): Drawings and control, 4 topics × 4 levels: reading a technical drawing, tolerances and GD&T, P&IDs and schematics, control loops and PID.
export default {
  lessons: [
    // Topic: Reading a technical drawing
    {
      id: 'eng.drawings.views',
      gist: 'A part is drawn in views, sections and details; read the dimensions and never measure with a ruler on a printout.',
      title: 'Reading a technical drawing',
      pre: [
        {
          q: 'You pick up a drawing at a machine. Where do you look first to know whether it’s the valid version?',
          options: [
            'The largest view on the sheet, usually the front',
            'The dimension with the tightest tolerance',
            'The revision in the title block',
            'The print date in the header of the printout',
          ],
          answer: 'The revision in the title block',
          why: 'The title block is the box bottom right; its revision letter says which version you hold. Much drawing-related scrap comes from someone working to an old revision.',
        },
      ],
      parts: [
        {
          id: 'projection',
          title: 'Views and projection',
          teach: [
            'A part is shown in orthographic views: flat, straight-on pictures from the front, top and side, each looking from one direction, without perspective.\n\nEurope uses first-angle projection, the US third-angle; both are valid. A small cone symbol in the title block, the box at the bottom right of the drawing, says which. Mix them up and you mirror the part: the top view sits below the front view in first angle, above it in third angle.',
          ],
          why: [
            'A view is the part projected onto a flat plane. Europe puts that plane behind the part, the US in front of it, like the wall of a glass box. That moves the top view to a different place.',
          ],
          simpler: [
            'Think of the shadow of a chair on a wall. A shadow is flat and shows only one side. A view is a flat shadow of the part too, from the front, from above or from the side. Which rule decides where each one goes on the sheet is shown by a symbol on the drawing.',
          ],
          ask: ['r2'],
        },
        {
          id: 'section',
          title: 'Section, detail, isometric',
          teach: [
            'A section view shows the inside: an imaginary cut along a line marked A-A with arrows. Hatching, thin diagonal lines, marks the material the cut passes through.\n\nA detail view enlarges a small area, for example “Detail B, scale 5:1”. An isometric view, the 3D-looking picture in a corner, is there for orientation only; you never take dimensions from it.',
          ],
          why: [
            'A section is an imaginary saw cut: the front piece is taken away and you look into the gap. Only what the cut touches is solid material, so only that gets hatching. Hollow spaces stay empty.',
          ],
          simpler: [
            'Think of a loaf of bread you cut open. On the cut face you see what it is like inside, while the crust stays on the outside. A section does that with the part: you look at what is under the outside, and the material that was cut gets thin diagonal lines.',
          ],
          ask: ['r1'],
        },
        {
          id: 'scale',
          title: 'Scale and dimensions',
          teach: [
            'Scale says how big the drawing is compared with the real part: 1:2 means drawn at half size, 2:1 at double size.\n\nNever measure off a print with a ruler: paper stretches and prints get shrunk to fit. Read the dimensions, the numbers on the drawing. Many drawings say it outright: “do not scale”.',
          ],
          why: [
            'A big part does not fit a sheet at full size, so the drawing is shrunk or enlarged. The scale says by how much. A print can shrink or stretch too, so only the number on the drawing is reliable.',
          ],
          simpler: [
            'Think of the floor plan of a house. A room does not fit on a sheet at real size, so everything is drawn smaller and the scale says how much smaller. Still, you read the number written next to it and do not reach for a ruler, because a print can shrink.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'stamp',
          title: 'Title block and version control',
          teach: [
            'The title block, bottom right, is where you start: part number, name, material, scale, projection symbol, the general tolerance, drawn, checked and approved by, and the revision letter. The revision table lists what changed in each revision and when.\n\nThe general tolerance covers every dimension without its own tolerance. With general tolerance class m (medium), a 50 mm dimension may for example be 49.7 to 50.3 mm.',
            'What goes wrong is rarely reading; it is version control. An old print in a plastic sleeve at the machine beats any procedure. Good plants show drawings on a screen, pulled from the PDM system (the database that holds the released drawings).\n\nEngineers now argue about dropping 2D drawings for a 3D model that carries its own tolerances. A sharp question: when a revision is released, how do the old prints leave the floor?',
          ],
          why: [
            'A drawing has many dimensions, and not every one can carry its own tolerance. So one rule covers all dimensions without a tolerance, in a fixed place where you always look first: the title block.',
            'A print is a copy of one moment. When the drawing changes later, the copy stays the same and goes out of date without showing it. Only a screen that pulls from the archive is always current.',
          ],
          simpler: [
            'Think of the plate on the back of a washing machine with the type, the number and the rules. Everything you need to know about the machine is in one fixed place. The title block of a drawing is such a plate: number, material, scale and the rule for dimensions without a tolerance of their own.',
            'Think of a printed road map in your car. When the map was printed everything was right, but a new roundabout is not on it. An old print is the same: the drawing has changed since, but the print does not show it. A screen with the latest version does not have that problem.',
          ],
          example: {
            kind: 'worked',
            text: 'Drawing 4711-203, bracket, S235 steel (a common structural steel), scale 1:1, general tolerance class m, revision C. The revision table: rev B (March 2024) changed hole Ø8.5 to Ø9; rev C (January 2025) changed the bend radius from R2 to R3.\n\nAt the press brake, the machine that bends sheet metal, the setter works from a printed rev B kept in a plastic sleeve. Result: 400 brackets with R2 bends, rejected at the customer.\n\nThe fix is not “be more careful”: it’s drawings on a screen at the machine, pulled from the PDM system, so only the current revision exists on the floor.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'What engineers say: “Which rev are you working from? Because the R3 came in with rev C and that print says B.”',
      recall: [
        {
          q: 'A drawing has scale 1:5. A line on the paper measures 40 mm. How long is the real feature, in mm, if the print is true to scale?',
          number: 200,
          tolerance: 0.5,
          unit: 'mm',
          hint: 'At 1:5 the paper shows a fifth of real size, so scale the paper length up.',
          why: '1:5 means the drawing is a fifth of real size: 40 × 5 = 200 mm. In practice you read the dimension instead.',
        },
        {
          q: 'What does hatching (thin diagonal lines) in a view mean?',
          options: [
            'Part of the material that still needs finishing work',
            'Material that has been cut through in a section',
            'An area that is welded on both sides of the joint',
            'An edge hidden behind the visible material',
          ],
          answer: 'Material that has been cut through in a section',
          why: 'Hatching shows the solid material where the imaginary cut passes.',
        },
        {
          q: 'A drawing shows three views. How do you know which layout, European or American, they follow?',
          options: [
            'From the cone symbol in the title block',
            'From the unit of measure, mm or inch',
            'From the scale in the title block',
            'From the arrows at section A-A',
          ],
          answer: 'From the cone symbol in the title block',
          why: 'The small cone symbol states the convention; never assume it.',
        },
        {
          q: 'A dimension on the drawing has no tolerance next to it. Where do you find what applies?',
          options: [
            'In the revision table',
            'In the isometric view',
            'The tolerance of the dimension next to it',
            'In the general tolerance note in the title block',
          ],
          answer: 'In the general tolerance note in the title block',
          why: 'The title block states the general tolerance, such as ISO 2768-m.',
        },
      ],
      practice: [
        {
          q: 'Match each term to what it says.',
          kind: 'match',
          pairs: [
            ['Section view', 'You look into the part along an imaginary cut'],
            ['Detail view', 'A small area of the part enlarged'],
            ['Isometric view', 'A 3D-looking picture, for orientation only'],
            ['Scale 2:1', 'The part is drawn at double size'],
          ],
          why: 'A section looks into the part, a detail enlarges, an isometric picture is for orientation only and 2:1 is double size.',
        },
        {
          q: 'Which details are in the title block of a drawing? Select all that apply.',
          kind: 'all',
          options: ['The material of the part', 'The price of the part', 'The scale of the drawing', 'The customer’s order number', 'The revision letter'],
          answers: ['The material of the part', 'The scale of the drawing', 'The revision letter'],
          why: 'Material, scale and revision letter belong in the title block. The price and the order size are on the purchase or production order, not on the drawing.',
        },
      ],
      situation: {
        scene: 'You’re at a sheet metal supplier after a customer complaint. The production manager says: “We built it exactly to drawing. Their drawing is wrong.”',
        ask: 'What do you ask first?',
        model: 'Which drawing number and revision did we build to, and which revision did the customer order against? Can we check the revision table together? If there’s a mismatch, the next question is how an old print ended up at the machine, and not whose fault it is.',
        rubric: [
          'Asks for drawing number and revision on both sides',
          'Checks the revision table rather than arguing',
          'Looks at the document control system, not at blame',
        ],
      },
      sayIt: 'Explain to a new operator in 60 seconds how to check that a drawing is the right one and where to find the key information.',
      terms: [
        { term: 'Section view', def: 'A view of an imaginary cut through the part, with hatching on cut material.' },
        { term: 'Title block', def: 'Box bottom right with part number, material, scale, tolerances and revision.' },
        { term: 'Revision', def: 'The version of a drawing; each change gets a new letter and a line in the table.' },
        { term: 'First-angle projection', def: 'European view layout; the top view sits below the front view.' },
        { term: 'Scale', def: 'Drawing size compared with real size: 1:2 is half size, 2:1 double.' },
        { term: 'General tolerance', def: 'The tolerance in the title block that applies to every dimension without its own.' },
      ],
    },
    {
      id: 'eng.drawings.assembly',
      gist: 'Every line type means something; the parts list on an assembly drawing gives quantity, part number and description per item number.',
      title: 'Lines, assembly drawings and the parts list',
      pre: [
        {
          q: 'On an assembly drawing, small circles with a number sit at the end of thin lines pointing at the parts. What are they for?',
          options: [
            'They mark the points a CMM must probe on the part',
            'They show where each weld goes on the frame',
            'They count the assembly steps in their order',
            'They link each part to its row in the parts list',
          ],
          answer: 'They link each part to its row in the parts list',
          why: 'Each balloon carries the item number of a part; the same number is a row in the parts list with quantity, part number and description.',
        },
      ],
      parts: [
        {
          id: 'lines',
          title: 'Line types',
          teach: [
            'Every line on a drawing means something. A thick continuous line is a visible edge. A thin dashed line is a hidden line: an edge behind material. A thin chain line, long dash and dot, is a centre line: the axis of a hole or shaft.\n\nThin continuous lines carry dimensions and hatching. A thin line with two dots between the dashes shows a neighbouring part or the far position of a moving part.',
          ],
          why: [
            'A drawing is one flat picture, and everything has to fit in it: visible edges, hidden edges, axes. The difference sits in the line itself, thick, dashed or chain, so it is clear without words.',
          ],
          simpler: [
            'Think of a paper craft sheet. You cut along the solid line and fold along the dotted line, and nobody needs to explain it. A drawing works the same way: thick, broken or with dots. That is how you read what is visible, what is hidden and where the centre of a hole is.',
          ],
          ask: ['r1'],
        },
        {
          id: 'types',
          title: 'Part and assembly drawings',
          teach: [
            'A part drawing (also called a detail drawing) shows one part with every dimension you need to make it. An assembly drawing shows how parts go together. It has few dimensions, mostly the ones that matter after assembly.\n\nEach part gets an item number in a balloon: a small circle on a thin leader line. An exploded view pulls the parts apart along the direction they are assembled, which helps the people building it.',
          ],
          why: [
            'Whoever makes a part needs every dimension. Whoever fits it only wants to know how it fits. So each gets its own drawing, and the balloon with the item number links the two.',
          ],
          simpler: [
            'Think of the instructions of a wardrobe that comes in a box. The booklet shows how the parts go together and gives each part a number. How to saw a board is not in it. An assembly drawing is like that: it shows the fitting, not the making of the separate parts.',
          ],
          ask: ['r0'],
        },
        {
          id: 'list',
          title: 'The parts list',
          teach: [
            'The parts list is the table on the assembly drawing: item number, quantity, part number, description, and material or standard. A bought standard part has no drawing of its own; its standard name says it all, such as “ISO 4762 M8×25”: a socket head cap screw, M8 thread, 25 mm long.\n\nThe bill of materials (BOM) in the ERP system should match this list; the ERP planning system orders and kits from it, not from the paper.',
          ],
          why: [
            'An assembly consists of parts that keep coming back, like bolts and bearings. A table with quantities saves drawing or counting them. A standard part has a code that describes it fully, so it needs no drawing.',
          ],
          simpler: [
            'Think of a shopping list for a meal: beside the things on it, it says how many you need. The parts list works the same way. You do not have to describe a packet of pasta, the name on the packet says enough. A code for a bolt or bearing says exactly what it is, too.',
          ],
          ask: ['r2', 'r3', 'c0'],
        },
        {
          id: 'notes',
          title: 'Notes and staying in sync',
          teach: [
            'General notes apply to the whole drawing unless a dimension says otherwise: “all dimensions in mm”, “break sharp edges”, “unless otherwise specified”, a coating or heat treatment. An assembly drawing may add assembly instructions: a tightening torque, a thread glue, a check after assembly.\n\nRead the notes before you start. They are often where the expensive requirement hides, such as “all edges deburred” on 400 holes.',
            'The classic failure is not reading but syncing: the drawing gets a new revision, the BOM in the ERP does not, and the kit for assembly comes with the old screw. Balloon numbers reused after a change cause the same mess.\n\nA sharp question: who keeps the ERP BOM in line with the parts list on the drawing, and how many days after a revision is it updated?',
          ],
          why: [
            'A drawing is one sheet, and what applies to every dimension does not fit next to each one. So it is stated once in the general notes. Whoever skips them often misses the most expensive requirement.',
            'The drawing and the BOM are two copies of the same list, in two systems. When one changes, the other is wrong until someone updates it. That is why a change must update the ERP system too.',
          ],
          simpler: [
            'Think of the small print at the bottom of a rental contract. It applies to the whole contract unless an article says otherwise, and it often holds the clause that costs the most later. The notes on a drawing are like that: read them before anything else.',
            'Think of the contacts on your phone and a paper address book. When a friend moves and you change only one of them, you later call the old number. The drawing and the BOM are two such books: they have to be updated together.',
          ],
          example: {
            kind: 'worked',
            text: 'Assembly drawing 5520-100, bearing unit, rev D. Parts list: item 1 housing 5520-101, qty 1; item 2 shaft 5520-102, qty 1; item 3 ball bearing 6205-2RS, qty 2; item 4 circlip DIN 471 25×1.2, qty 2; item 5 screw ISO 4762 M8×25, qty 4.\n\nThis week’s order is 60 units: 120 bearings, 120 circlips and 60 × 4 = 240 screws. At the bench the fitter finds M8×20 screws in the kit: the ERP BOM still follows rev C, when the housing flange was thinner. The fix is a check in the change process: the ERP BOM is updated before a revision is released to the floor.',
          },
          ask: ['r4', 'c1'],
        },
      ],
      said: 'What fitters say: “Item five on the drawing says M8 by 25, the kit has twenties. Which one’s right, the paper or the system?”',
      recall: [
        {
          q: 'A fitter wants to know how two parts go together. A turner wants to know how big the hole in the housing will be. Which drawing does each take?',
          options: [
            'The fitter the part drawing, the turner the assembly drawing',
            'Both the assembly drawing, because it carries the dimensions',
            'Both the part drawing, because it shows the connections',
            'The fitter the assembly drawing, the turner the part drawing',
          ],
          answer: 'The fitter the assembly drawing, the turner the part drawing',
          why: 'An assembly drawing shows how parts go together and has few dimensions. A part drawing has every dimension you need to make the part.',
        },
        {
          q: 'What does a thin dashed line in a view show?',
          options: [
            'The centre line of a hole or shaft',
            'An edge hidden behind material',
            'A neighbouring part shown for context',
            'A line that carries a dimension',
          ],
          answer: 'An edge hidden behind material',
          why: 'Dashed is hidden; a chain line (dash and dot) is a centre line; a line with two dots shows a neighbouring part.',
        },
        {
          q: 'Where do you find how many of each part go into an assembly?',
          options: [
            'In the general notes beside the title block',
            'In the title block, right next to the drawing scale',
            'In the parts list on the assembly drawing',
            'In the exploded view of the assembly, by counting the parts',
          ],
          answer: 'In the parts list on the assembly drawing',
          why: 'The parts list gives item number, quantity, part number and description per part.',
        },
        {
          q: 'A ball bearing appears in the parts list as “6205-2RS”. What do you usually expect to find for it?',
          options: [
            'Nothing more: it is a standard part named by its code',
            'A part drawing of its own, with its full dimensions and tolerances on it',
            'A section view of it on the assembly drawing',
            'A weld symbol for it on the housing drawing',
          ],
          answer: 'Nothing more: it is a standard part named by its code',
          why: 'Bought standard parts are ordered by their standard designation; they have no drawing of their own in your system.',
        },
        {
          q: 'After a change, a designer reuses item number 4 for a different part. What is the risk?',
          options: [
            'Old orders, kits and notes that say item 4 now point to the wrong part',
            'The drawing is automatically declared invalid in the PDM system',
            'The ERP system refuses the new bill of materials because the number already exists',
            'Nothing, because an item number is just a number on the drawing itself',
          ],
          answer: 'Old orders, kits and notes that say item 4 now point to the wrong part',
          why: 'An item number is a reference that also lives outside the drawing, in orders and kits. Give it another part and every old reference points to the wrong one.',
        },
      ],
      practice: [
        {
          q: 'Which details are in a parts list on an assembly drawing? Select all that apply.',
          kind: 'all',
          options: [
            'The item number',
            'The price per part',
            'The quantity per assembly',
            'The order in which the parts are assembled',
            'The part number',
            'The description of the part',
          ],
          answers: ['The item number', 'The quantity per assembly', 'The part number', 'The description of the part'],
          why: 'A parts list has item number, quantity, part number, description and material or standard. Costs and assembly sequence are not in it.',
        },
        {
          q: 'Match each term to what it does.',
          kind: 'match',
          pairs: [
            ['Item number', 'Links a part to its line in the list'],
            ['Exploded view', 'Pulls the parts apart in the direction of assembly'],
            ['BOM in the ERP', 'Orders and collects the parts per order'],
            ['General note', 'Applies to the whole drawing unless a dimension says otherwise'],
          ],
          why: 'The item number links drawing and list, the exploded view helps the builder, the ERP orders from the BOM and a note applies everywhere.',
        },
      ],
      situation: {
        scene: 'At an assembly line for pumps, kitting errors (wrong or missing parts in the box of parts per order) cause about one stop a day. The logistics lead blames the pickers.',
        ask: 'What do you look at before blaming the pickers?',
        model: 'Let’s take the last ten kitting errors and compare each kit with the parts list on the current drawing revision and with the BOM in the ERP. If the ERP BOM lags behind the drawing, the pickers did exactly what the system said. Then the question is who updates the BOM when a drawing changes, and how fast.',
        rubric: [
          'Compares kit, drawing parts list and ERP BOM for real cases',
          'Checks whether the BOM follows the current revision',
          'Looks at the change process, not at the pickers',
        ],
      },
      sayIt: 'Explain to a new planner in 60 seconds the difference between a part drawing and an assembly drawing, and why the parts list must match the ERP.',
      terms: [
        { term: 'Hidden line', def: 'A thin dashed line: an edge that lies behind material in that view.' },
        { term: 'Centre line', def: 'A thin chain line (long dash, dot) marking the axis of a hole, shaft or symmetric shape.' },
        { term: 'Assembly drawing', def: 'A drawing that shows how parts go together, with item numbers and a parts list.' },
        { term: 'Item number', def: 'The number in a balloon that links a part on an assembly drawing to its row in the parts list.' },
        { term: 'Parts list', def: 'The table on an assembly drawing: item, quantity, part number, description, material or standard.' },
        { term: 'General notes', def: 'Notes that apply to the whole drawing unless a dimension says otherwise, such as edge breaks or coating.' },
      ],
    },
    {
      id: 'eng.drawings.callouts',
      gist: 'Threads, holes, roughness and welds appear as short codes: M10 is a metric thread of 10 mm with a coarse pitch of 1.5 mm.',
      title: 'Callouts: threads, holes, surface finish and welds',
      pre: [
        {
          q: 'A hole callout reads “M10”, with nothing after it. What is the thread pitch, the distance between two thread crests?',
          options: [
            'The coarse pitch for M10: 1.5 mm',
            '1.0 mm, because a missing pitch means fine thread',
            'You cannot tell without the tolerance class added',
            'It depends on the material of the part',
          ],
          answer: 'The coarse pitch for M10: 1.5 mm',
          why: 'A metric thread without a pitch is the coarse series; a fine thread is written out, such as M10×1.25.',
        },
      ],
      parts: [
        {
          id: 'thread',
          title: 'Thread and tapped hole',
          teach: [
            'Threads: “M10” is a metric thread of 10 mm nominal diameter with the coarse thread pitch, the distance between two crests, of 1.5 mm. A fine thread is written out: M10×1.25. A tolerance class, like 6H, follows.\n\nA tapped hole callout often reads “M8 – 16 deep, drill Ø6.8 – 20 deep”. The drill is thinner than the thread, because the thread is cut into the wall of the hole. And the drill goes deeper than the thread, so the thread can run over its full length.',
          ],
          why: [
            'A thread is a spiral groove. The pitch is how far a bolt moves forward per turn. Because the coarse series is the standard, a drawing only has to state a deviation: that is then written out.',
          ],
          simpler: [
            'Think of the lid of a jam jar. The thread is a spiral, and as you turn it the lid moves a little further. That little bit is the pitch. A tapped hole is a bit narrower than the thread itself, because the spiral is cut into the wall of the hole.',
          ],
          ask: ['r4'],
        },
        {
          id: 'holes',
          title: 'Counterbore and countersink',
          teach: [
            'Holes for screw heads: a counterbore is a flat-bottomed widening so a cap screw head sits below the surface; a countersink is a cone for a flat-head screw. ASME drawings use symbols for both, with a ↧ for depth; ISO drawings often show them in a section or write them out.\n\n“4× Ø9, counterbore Ø15, 9 deep” means four holes for M8 cap screws, each with a pocket for the head.',
          ],
          why: [
            'A head that sticks out of the surface keeps catching on things. A recess lets the head sink in. The shape of the head decides which: a cylinder fits a counterbore with a flat bottom, a cone fits a countersink.',
          ],
          simpler: [
            'Think of a glasses case with a recess that has exactly the shape of what goes in it. A counterbore is such a recess for a head with straight sides, a countersink for a head that tapers like a cone. That way the head lies neatly below the surface.',
          ],
          ask: ['r0'],
        },
        {
          id: 'roughness',
          title: 'Surface texture symbol',
          teach: [
            'The surface texture symbol is a tick with a value, such as Ra 1.6: an average roughness of 1.6 µm. A bar across the tick means material must be removed, by machining; a circle in it means no material may be removed.\n\nISO 21920-1 replaced ISO 1302 for this symbol in 2021, and the drawing now also fixes how the surface is measured.',
          ],
          why: [
            'Every machined surface has small peaks and valleys. Ra is their average height: the lower, the smoother. The symbol also says how the surface must be made, because a machined surface differs from a cast one.',
          ],
          simpler: [
            'Think of sandpaper. Coarse paper leaves deep scratches, fine paper shallow ones. Ra is a number for how deep those scratches are on average. The symbol says whether the surface has to be worked for that, or has to stay as it is.',
          ],
          ask: ['r2'],
        },
        {
          id: 'weld',
          title: 'The weld symbol',
          teach: [
            'Weld symbols (ISO 2553): an arrow line points to the joint and ends on a reference line. In the European system a dashed line runs beside it, above or below. A symbol on the solid line means the weld is on the arrow side; on the dashed line, the other side.\n\nA triangle is a fillet weld, the weld in a corner between two plates. “a5” means a throat of 5 mm; “z7” a leg length of 7 mm. A flag means weld on site; a circle, all around.',
          ],
          why: [
            'A weld is metal in a corner: the drawing must say where it sits and how big. An arrow points to the joint, and the solid or dashed line the symbol sits on picks the side.',
          ],
          simpler: [
            'Think of a teacher who points a stick at a spot on the blackboard, with a note beside it saying what to do there. The arrow line is the stick, pointing at the joint. The symbol is the note: which weld it is, and its side of the reference line tells which side of the joint.',
          ],
          ask: ['r3', 'c0', 'c1'],
        },
        {
          id: 'az',
          title: 'a versus z',
          teach: [
            'The expensive mix-up is a versus z. The throat of a fillet is the leg divided by about 1.41 (√2), so z7 is only about a5. Welders who read z5 as a5 put in twice the weld metal; the other way round, the weld is too weak.\n\nUS drawings (AWS A2.4) have no dashed line: below the line is arrow side. A sharp question: is this size a or z, and which standard does the drawing use?',
          ],
          why: [
            'A fillet weld is a small triangle. The a size is its thickness, the z size the length of a leg, and the thickness is about 0.7 times the leg. The same number therefore means two different welds.',
          ],
          simpler: [
            'Think of a square handkerchief folded diagonally into a triangle. The straight side is longer than the distance from the right-angle corner to the fold. A weld also has a leg, z, and a thickness, a. Give the same number for both and the weld with a is smaller.',
          ],
          example: {
            kind: 'faded',
            text: 'A frame drawing shows a fillet weld symbol with “z6”, length 2× 150 mm, on the arrow side. The welder lays an a6 fillet weld, because “6 is 6”. A z6 weld has a throat of about 4.2 mm, so the weld laid holds about twice as much weld metal as the drawing asks.',
            ask: 'What went wrong, and what do you propose so it does not happen again?',
            reveal: 'The welder read z, the leg length, as a, the throat, and those are different welds. The oversize weld costs extra metal and time, and more heat means more distortion of the frame.\n\nProposal: a card with weld symbols at the welding cells, and a check on every new drawing that says whether it is a or z.',
          },
          ask: ['r1'],
        },
      ],
      said: 'What welders say: “Is that a z or an a? Because a z-six is basically an a-four, and I’ve been laying sixes all morning.”',
      recall: [
        {
          q: 'A flat-head screw has to sit flush with the surface. Which hole does the drawing ask for?',
          options: [
            'A counterbore: a widening with a flat bottom',
            'A countersink: a cone-shaped widening',
            'A tapped hole with a Ø6.8 tap drill',
            'A through hole with thread over its full depth',
          ],
          answer: 'A countersink: a cone-shaped widening',
          why: 'A flat-head screw has a conical head, so it fits in a countersink. A counterbore is for a head with straight sides, like a socket head cap screw.',
        },
        {
          q: 'A drawing says “a6” for a fillet weld. The welder reads 6 as the leg length and lays a z6 weld. What is the result?',
          options: [
            'The weld has the size asked, because 6 is 6',
            'The weld holds more metal than asked, with extra heat and distortion',
            'The weld is too small: its throat is smaller than the drawing asks',
            'The weld is on the other side of the joint than the drawing shows',
          ],
          answer: 'The weld is too small: its throat is smaller than the drawing asks',
          why: 'An a6 asks for a throat of 6 mm. A z6 weld has a throat of about 4 mm: too thin. The other way round, reading z as a, gives too much metal.',
        },
        {
          q: 'A surface texture symbol has a bar across the tick. What does the bar add?',
          options: [
            'The surface must be polished to a mirror finish',
            'No material may be removed from the surface',
            'The value also applies to the adjoining surfaces',
            'Material must be removed, by machining',
          ],
          answer: 'Material must be removed, by machining',
          why: 'A bar means material removal is required; a circle means it is not allowed.',
        },
        {
          q: 'On an ISO drawing (European system), a weld symbol sits on the dashed line under the reference line. Where is the weld?',
          options: [
            'On the arrow side of the joint',
            'On the other side from the arrow',
            'On both sides of the joint at once',
            'Around the whole part, as one closed ring',
          ],
          answer: 'On the other side from the arrow',
          why: 'Solid line: arrow side. Dashed line: other side. Symbols on both: both sides.',
        },
        {
          q: 'A tapped hole for M8 is drilled at Ø6.8 on the drawing, thinner than the thread. Why?',
          options: [
            'The thread is cut into the wall, so the hole must be thinner than the thread',
            'The drill wears while tapping, so the hole ends up larger than drawn',
            'A thinner hole makes the bolt jam, and that makes the joint stronger',
            'A thinner hole is needed because fine thread is smaller than coarse thread',
          ],
          answer: 'The thread is cut into the wall, so the hole must be thinner than the thread',
          why: 'A tap cuts the thread into the material around the hole. The drill therefore makes a core hole smaller than the nominal diameter, so material is left for the thread flanks.',
        },
      ],
      practice: [
        {
          q: 'Match each weld symbol to its meaning.',
          kind: 'match',
          pairs: [
            ['Triangle', 'A fillet weld, in the corner between two plates'],
            ['Flag', 'Weld on site'],
            ['Circle', 'Weld all around'],
            ['a5', 'A throat of 5 mm'],
          ],
          why: 'A triangle is a fillet weld, a flag means on site, a circle means all around and a5 is a throat of 5 mm.',
        },
        {
          q: 'Complete the sentence.',
          kind: 'gap',
          text: 'In “z7” the 7 is the ___ of the weld, in mm.',
          accept: ['leg'],
          choices: ['leg', 'length', 'throat', 'depth'],
          why: 'A z size is the leg length of the weld; the a size is the thickness.',
        },
      ],
      situation: {
        scene: 'At a machine frame builder, welding hours per frame run 30% over the estimate. The welding lead says the drawings are “unreadable”. You see z-sizes on some drawings and a-sizes on others.',
        ask: 'What do you ask and propose?',
        model: 'Can we take five frames and compare the weld sizes on the drawing, a or z, with what was actually welded, measured with a weld gauge? If welders read z as a, we’re putting in up to twice the weld metal. Then I’d agree one convention with design, put a symbol card at the cells, and check the hours again after a month.',
        rubric: [
          'Compares drawn and actual weld sizes on real frames',
          'Names the a/z confusion and its effect on weld metal',
          'Proposes one convention plus a check of the effect',
        ],
      },
      sayIt: 'Explain to a production lead in 60 seconds how to read a thread callout and a fillet weld symbol, and why a and z are not the same.',
      terms: [
        { term: 'Thread pitch', def: 'Distance between two thread crests; how far the nut moves per turn.' },
        { term: 'Counterbore', def: 'A flat-bottomed widening of a hole so a screw head sits below the surface.' },
        { term: 'Surface texture symbol', def: 'A tick with a value such as Ra 1.6; a bar means machining required, a circle means no material removal.' },
        { term: 'Weld symbol', def: 'Arrow line, reference line and symbol that say which weld goes where, at what size (ISO 2553).' },
        { term: 'Throat', def: 'The size a of a fillet weld: the depth from the corner to the weld face; about the leg divided by 1.41.' },
      ],
    },
    {
      id: 'eng.drawings.change',
      gist: 'A change goes from ECR through ECN to a new revision; the effectivity says from when it applies.',
      title: 'Drawing control: changes, effectivity and the 3D model',
      pre: [
        {
          q: 'An engineering change makes a hole slightly bigger; the new part still fits wherever the old one went. What does it usually get?',
          options: [
            'A brand-new part number in the ERP system',
            'Nothing: small changes need no record',
            'A new revision on the same part number',
            'A new serial number for the changed parts',
          ],
          answer: 'A new revision on the same part number',
          why: 'If form, fit and function stay interchangeable, the common rule is a new revision; a non-interchangeable change needs a new part number. Companies set their own rule.',
        },
      ],
      parts: [
        {
          id: 'steps',
          title: 'From request to revision',
          teach: [
            'A drawing change runs in steps. An ECR (engineering change request) asks for it. It is assessed for cost, stock and risk. An ECN (engineering change notice, also ECO for order) approves it: what changes, why and from when.\n\nThen the new revision is released in the PDM system and the old one becomes obsolete. Release states are typically: in work, in review, released, obsolete. Only released drawings belong on the floor.',
          ],
          why: [
            'The person who asks for a change is not the one who decides. A request is first assessed for what it costs and touches, and only then approved. That way there is one released version at any moment.',
          ],
          simpler: [
            'Think of a request for a new laptop at work. You file it, your manager checks what it costs and whether it is needed, and only with approval may you buy. A drawing change goes the same way: first a request, then assessment and approval, and only after that the new drawing applies.',
          ],
          ask: ['r4'],
        },
        {
          id: 'effectivity',
          title: 'Effectivity and number',
          teach: [
            'Effectivity says from when a change applies: a date, a serial number, a batch, or “use up stock first”. With a safety, fit or customer problem it is immediate; if the change is only a convenience, old stock can be used up.\n\nInterchangeability decides the number. If the new part still fits where the old one went, with the same form, fit and function, the common rule is a new revision letter. If not, it needs a new part number, or old and new parts get mixed in stock.',
          ],
          why: [
            'Old parts are lying around, in the warehouse and in work in progress. The effectivity says which parts the new version applies to. If the new part does not fit everywhere, one number would mean two parts.',
          ],
          simpler: [
            'Think of bags for a vacuum cleaner. If the new version still fits all the old vacuum cleaners, it stays the same bag with a new version. If it no longer fits, it gets a new name and number, otherwise someone buys the wrong one. The effectivity says from when the new version counts.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'model',
          title: '3D model and first article',
          teach: [
            'Model-based definition (MBD): the 3D model carries the dimensions, tolerances and notes as PMI (product and manufacturing information); ASME Y14.41 and ISO 16792 set out how. A CMM program can read the PMI directly, without retyping.\n\nBut the floor still often wants a 2D print. When model and drawing disagree, the company must have said which one rules, called the master. Ask which.',
            'A first article inspection (FAI) measures the first parts against every characteristic on the drawing. Each characteristic gets a number in a balloon on a copy, the ballooned drawing, and a line in the report. Aerospace uses AS9102 for this; automotive does it inside PPAP, the approval procedure for production parts.\n\nAfter a revision, a delta FAI measures only what changed, not the whole part again.',
          ],
          why: [
            'A model with all the requirements is one source for machines and software. A CMM reads them directly, with no retyping. If both a model and a drawing exist they can contradict each other, so one has to rule.',
            'The first part shows whether the whole chain works: drawing, program and tooling. So you measure it completely and number each characteristic. After a small change the rest is the same, so you measure only the difference.',
          ],
          simpler: [
            'Think of a parcel with a barcode that the scanner at the depot reads, so nobody has to retype the address. If the parcel also carries a handwritten label with a different address, you have to know which one counts.',
            'Think of a printer looking at the first proof of a book. All pages are checked and ticked off. If later only a chapter has been rewritten, only that chapter has to be checked again.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'default',
          title: 'Effectivity is a decision',
          teach: [
            'The usual failure: the ECN says “immediate”, but 3,000 old parts sit in stock, in work in progress and at the supplier, who still has the old revision. Engineers want changes fast; planners want them cheap. Both are right, so effectivity is a decision, not a default.\n\nA sharp question: what is the effectivity of this change, and who checked stock, work in progress and the supplier’s copy of the drawing?',
          ],
          why: [
            'A change takes effect on paper, but the parts are already somewhere. As long as old parts exist, the change takes effect later in practice. The effectivity chooses what happens to those old parts.',
          ],
          simpler: [
            'Think of a sports club that introduces a new rule while members are still walking around with a pass from the old rule. The decision is not only that the rule is new, but from when it applies and what happens to the old passes.',
          ],
          example: {
            kind: 'faded',
            text: 'ECN 2025-118 takes bracket 4711-203 from rev C to rev D: hole Ø9 becomes Ø9.5 to ease assembly. The part stays interchangeable. There are 2,400 old brackets in the warehouse and in work in progress, and the line uses 400 a week: that is six weeks of stock. The ECN proposes effectivity “use up stock”.',
            ask: 'Is “use up stock” a good choice here, and what else has to happen?',
            reveal: 'Yes. Rev C still works, it only makes assembly harder, so using up six weeks of old brackets costs nothing extra.\n\nThe old stock does have to be clearly marked “use up”, and the warehouse must stop reordering rev C. Otherwise the new revision is still not at the line in six weeks.',
          },
          ask: ['r1'],
        },
      ],
      said: 'What engineers say: “Effectivity is ‘use up’. Fine, but who told the supplier? Because their next batch is still being cut to rev C.”',
      recall: [
        {
          q: 'A change solves a safety problem. There are still old parts in the warehouse. Which effectivity fits?',
          options: [
            'Use up stock: scrapping costs too much',
            'From the next production batch on, so the lines do not stall',
            'Immediately: the old parts are reworked or rejected',
            'In a year, so suppliers get enough time',
          ],
          answer: 'Immediately: the old parts are reworked or rejected',
          why: 'With a safety problem no old part may go on the floor any more. Using up stock only makes sense when the old version still works safely.',
        },
        {
          q: 'An ECN says effectivity “immediate”, but 3,000 old parts are still around. What is the best question to ask?',
          options: [
            'Which revision letter will the next change to this part get?',
            'Who checked stock, work in progress and the supplier’s drawing copy?',
            'Which engineer signed the ECR for this change?',
            'Is the new part number free in the supplier’s ERP system?',
          ],
          answer: 'Who checked stock, work in progress and the supplier’s drawing copy?',
          why: 'Effectivity is a decision, not a default: the old parts in stock, in progress and at the supplier decide what “immediate” costs and what must be reworked.',
        },
        {
          q: 'You want a CMM program to read the requirements straight from the 3D file, without retyping. What must that file contain?',
          options: [
            'PMI: tolerances and notes in the model itself',
            'A 2D print attached to the file as a PDF',
            'The approved ECN and the revision table',
            'The ballooned drawing of the first parts',
          ],
          answer: 'PMI: tolerances and notes in the model itself',
          why: 'Product and manufacturing information is the tolerancing and notes stored in the model itself.',
        },
        {
          q: 'A drawing in the PDM system is in the state “in review”. May the shop floor build from it?',
          options: [
            'Yes, once the reviewer has looked at the drawing',
            'Yes, but only on the shop floor for prototypes',
            'Only when the drawing change is a small one',
            'No: only released drawings belong on the floor',
          ],
          answer: 'No: only released drawings belong on the floor',
          why: 'A drawing in review can still change before it is approved. Only a released drawing has been checked and approved, so only that one belongs on the floor.',
        },
        {
          q: 'Put the steps of a drawing change in order.',
          kind: 'order',
          items: [
            'Someone files a change request (ECR)',
            'The request is assessed for cost, stock and risk',
            'The ECN approves the change, with what, why and from when',
            'The new revision is released and the old one becomes obsolete',
          ],
          why: 'A request comes first, then the assessment, then the approval in the ECN, and only after that the new revision is released.',
        },
      ],
      practice: [
        {
          q: 'You do a first article inspection after a revision. Which statements are right? Select all that apply.',
          kind: 'all',
          options: [
            'You measure one part and that result holds for the whole series',
            'The characteristics get a number in a balloon on a copy of the drawing',
            'You measure the dimensions with a tolerance under 0.1 mm, not the rest',
            'A delta FAI measures the difference after a revision, not the whole part again',
          ],
          answers: [
            'The characteristics get a number in a balloon on a copy of the drawing',
            'A delta FAI measures the difference after a revision, not the whole part again',
          ],
          why: 'A first article inspection measures the first parts against every characteristic, with a number for each. After a revision a delta FAI measures only the difference.',
        },
      ],
      situation: {
        scene: 'At an equipment maker, three times this quarter a customer received machines with parts from an old revision. Engineering says: “We release changes on time; production doesn’t follow.”',
        ask: 'What do you ask?',
        model: 'For those three cases: what effectivity did the ECN state, and who checked stock, work in progress and the supplier? Did the ERP BOM and the supplier’s drawing change on the same day as the PDM? Let’s map the change process from ECR to the first new part on the line and see where the old revision leaks through.',
        rubric: [
          'Asks about the effectivity stated in each ECN',
          'Checks stock, WIP, ERP BOM and supplier, not only the PDM',
          'Proposes to map the change process end to end',
        ],
      },
      sayIt: 'Explain to an operations manager in 60 seconds what effectivity is and why “immediate” on an ECN rarely is.',
      terms: [
        { term: 'ECN', def: 'Engineering change notice: the approved change, with what, why and from when; also called ECO.' },
        { term: 'Effectivity', def: 'From when a change applies: a date, a serial number, a batch, or after old stock is used up.' },
        { term: 'Interchangeability', def: 'Whether a new part fits wherever the old one went, with the same form, fit and function.' },
        { term: 'PMI', def: 'Product and manufacturing information: dimensions, tolerances and notes carried in the 3D model.' },
        { term: 'First article inspection', def: 'Measuring the first parts against every characteristic on the drawing, numbered on a ballooned drawing. Short: FAI.' },
      ],
    },
    // Topic: Tolerances and GD&T
    {
      id: 'eng.drawings.dims',
      gist: 'A tolerance is written as plus-minus, one-sided, limit dimensions or a fit code; with none, the general tolerance (ISO 2768) in the title block applies.',
      title: 'Reading dimensions and tolerance notes',
      pre: [
        {
          q: 'A dimension on a drawing is written in brackets: (25). What does that mean?',
          options: [
            'A reference dimension, for information only',
            'The dimension is optional: the maker may adjust it',
            'It is given in inches instead of millimetres',
            'Its tolerance is twice the general tolerance',
          ],
          answer: 'A reference dimension, for information only',
          why: 'A reference dimension follows from other dimensions; it is not toleranced and not inspected.',
        },
      ],
      parts: [
        {
          id: 'writing',
          title: 'Reading dimensions and tolerances',
          teach: [
            'A dimension is a number on a dimension line, in mm unless the drawing says otherwise. A symbol before it tells you what it measures: Ø a diameter, R a radius, SØ a sphere diameter, □ a square, M a thread.\n\nA number in brackets, such as (25), is a reference dimension: it follows from other dimensions and is for information only. A number in a box is an exact value with no ± of its own: the tolerance is stated elsewhere.',
            'A tolerance can be written in four ways. Symmetric: 50 ±0.1. Unilateral or unequal: 10 +0.1/0, or 30 +0.2/−0.1. As limit dimensions, the largest over the smallest: 10.2 over 10.0. Or as a fit code such as Ø20 H7.\n\nA dimension without any of these falls under the general tolerance in the title block. In a fit code a capital letter is a hole tolerance and a small letter a shaft tolerance.',
          ],
          why: [
            'A drawing has only one spot per dimension, so each symbol must say what the number measures. A reference dimension is for reading only and follows from other dimensions. With a tolerance too, it could contradict the rest.',
            'A dimension can never be made exactly, so the drawing says how far it may deviate. That can be symmetric, one-sided or as limit dimensions. A fit code is shorthand for a hole or shaft with a standard tolerance.',
          ],
          simpler: [
            'Think of the size label in trousers with a number for the waist and a number for the length. Only the place tells you what a number measures. In the same way the symbol before a dimension says whether it is a diameter, a radius or a thread. A number in brackets is for information only.',
            'Think of a key in a lock. The key does not have to match the lock exactly, but it must not be too thick or too thin. A tolerance says how much too thick or too thin is still fine. You write that with plus and minus, or with an upper limit and a lower limit.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'general',
          title: 'The general tolerance',
          teach: [
            'A dimension without its own tolerance falls under a general tolerance, in classes: f (fine), m (medium), c (coarse) and v (very coarse). The standard is ISO 2768-1. The title block then reads, for example, “ISO 2768-m”: class m. The bigger the size, the wider the tolerance.\n\nUnder class m an untoleranced 80 mm dimension may be 79.7 to 80.3 mm. Class f is tighter, class c looser.',
          ],
          why: [
            'A drawing has many dimensions, and not every dimension fits its own tolerance. One rule for all dimensions without a tolerance saves writing. It is wider for big sizes, because a big part is harder to make precisely.',
          ],
          simpler: [
            'Think of the default setting of an app. Everything follows that setting, unless you set something else for one item. The general tolerance is such a default: it applies to every dimension without a tolerance of its own. Big sizes get more room, because a big part is harder to make precisely.',
          ],
          ask: ['r0', 'c1'],
        },
        {
          id: 'chain',
          title: 'Chain or baseline',
          teach: [
            'How dimensions are laid out matters. Chain dimensioning puts each dimension from the previous feature, so tolerances add up along the chain. Baseline dimensioning puts every dimension from one edge, so each stays independent.\n\nThree holes chained at 40 ±0.1 put the third hole 120 from the edge at ±0.3 worst case; from a baseline, ±0.1.',
          ],
          why: [
            'In a chain each dimension starts at the previous hole, so the deviations of all steps add up at the last one. From one edge each hole deviates only by its own tolerance.',
          ],
          simpler: [
            'Think of hanging shelves on a wall. If you measure each shelf from the previous one, every small error counts again for the next, and the last shelf ends up well off. If you measure from the corner every time, each shelf has only its own small error.',
          ],
          example: {
            kind: 'worked',
            text: 'A steel plate, title block “ISO 2768-m”. The length is 160 with no tolerance: class m, over 120 up to 400, gives ±0.5, so 159.5 to 160.5 mm. A bore reads Ø30 +0.1/0: 30.0 to 30.1 mm.\n\nThree holes are chain dimensioned from the left edge: 40, 40, 40, each ±0.1. Worst case the third hole sits 120 ±0.3 from the edge. That hole lines up with a pin on the mating part, so the designer changes to baseline dimensioning: 40, 80 and 120, each ±0.1 from the edge.',
          },
          ask: ['r1', 'r2'],
        },
        {
          id: 'fits',
          title: 'Fits and drawing errors',
          teach: [
            'A fit code has two parts, hole and shaft. With H7/g6 the shaft slides in the hole; with H7/p6 it must be pressed in.\n\nThe usual drawing failures are a missing dimension, so someone measures off the print, or a dimension given twice with different values. A sharp question: which dimension is functional, and is it toleranced from the right edge?',
          ],
          why: [
            'A hole and a shaft fit through their tolerances. With H7/g6 the shaft is always a little smaller than the hole, with H7/p6 a little larger. Double or missing dimensions leave the maker guessing, or measuring on the print.',
          ],
          simpler: [
            'Think of a puzzle piece that is slightly too big: it has to be pressed in. If it is slightly smaller, it drops in loosely. The tolerances of hole and shaft decide in the same way whether a shaft slides or sits tight. If a dimension is missing, someone starts measuring on the print.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “Don’t chain those holes, dimension them all from datum edge A. Otherwise the last one wanders three tenths.”',
      recall: [
        {
          q: 'On a drawing with class m, an untoleranced dimension of 20 mm and one of 200 mm appear. What applies to their tolerance?',
          options: [
            'Both have the same general tolerance, because the class is one value',
            'The small dimension may deviate more, because it is harder to measure',
            'The large dimension may deviate more than the small one',
            'A dimension without a tolerance has no limit',
          ],
          answer: 'The large dimension may deviate more than the small one',
          why: 'Within a class the allowed deviation grows with the size: for class m it is ±0.2 for 20 mm and ±0.5 for 200 mm. A dimension without its own tolerance is therefore not unlimited.',
        },
        {
          q: 'A shaft is dimensioned as a chain of four steps, each ±0.05, and the overall length is not dimensioned itself. How far can the overall length be off in the worst case?',
          options: [
            'No more than ±0.05, the tolerance of one step',
            'More than ±0.05, as the tolerances of the steps add up',
            'Less than ±0.05, as the tolerances of the steps partly cancel out',
            'It is set by the general tolerance in the title block',
          ],
          answer: 'More than ±0.05, as the tolerances of the steps add up',
          why: 'Each step brings its own deviation, so in the worst case they add up: four steps of ±0.05 give ±0.2 on the total. Dimensioned from one edge, each position keeps only its own tolerance.',
        },
        {
          q: 'Holes are all dimensioned from one edge. The designer changes the position of hole 3. What happens to hole 4?',
          options: [
            'It moves with hole 3, because it is measured from it',
            'Its tolerance becomes wider, because hole 3 changed',
            'Nothing: it is measured from the edge, so only hole 3 moves',
            'It must first be dimensioned again from hole 3',
          ],
          answer: 'Nothing: it is measured from the edge, so only hole 3 moves',
          why: 'From one edge every position is its own dimension, so changing one leaves the others where they are. In a chain, all later holes would shift with it.',
        },
        {
          q: 'A drawing says “Ø20 H7”. What does the capital H tell you?',
          options: ['It is a shaft tolerance', 'It is a roughness tolerance', 'It is a thread class', 'It is a hole tolerance'],
          answer: 'It is a hole tolerance',
          why: 'In ISO 286 fit codes, capitals are holes and small letters are shafts.',
        },
        {
          q: 'A dimension appears twice on the drawing, with two different values. What is the best first step?',
          kind: 'best',
          options: [
            'Ask the drawing office which value is right',
            'Use the wider of the two values',
            'Measure on the print and pick a value yourself',
            'Take the average of the two values',
          ],
          answer: 'Ask the drawing office which value is right',
          close: 'Use the wider of the two values',
          why: 'A dimension given twice with two values is a drawing error. Only the drawing office knows which dimension is functional and which value is right; picking one yourself is guessing, even if you take the wider one.',
        },
      ],
      practice: [
        {
          q: 'Which of these dimensions carry a tolerance of their own on the drawing? Select all that apply.',
          kind: 'all',
          options: ['(25)', 'Ø20 H7', '160', '50 ±0.1'],
          answers: ['Ø20 H7', '50 ±0.1'],
          why: 'Ø20 H7 has a fit code and 50 ±0.1 a ± tolerance. A bracketed number is a reference dimension and 160 has no tolerance of its own, so the general tolerance applies.',
        },
        {
          q: 'Put the classes of the general tolerance in order, from tight to wide.',
          kind: 'order',
          items: ['Class f (fine)', 'Class m (medium)', 'Class c (coarse)', 'Class v (very coarse)'],
          why: 'From tight to wide: f, m, c, v. The coarser the class, the more a dimension may deviate.',
        },
      ],
      situation: {
        scene: 'At a sheet metal shop, parts often fail at the customer on the position of the last hole in a row, while each single dimension checks fine.',
        ask: 'What do you look at on the drawing?',
        model: 'Let’s look at how the holes are dimensioned. If they’re chained, every step can be in tolerance while the last hole is out against the mating part. Which dimension really matters for the customer: the position from one edge, or the spacing? If it’s the position, I’d ask the customer whether the drawing can be changed to baseline dimensioning.',
        rubric: [
          'Checks chain versus baseline dimensioning',
          'Explains how chained tolerances add up',
          'Asks which dimension is functional and proposes a drawing change',
        ],
      },
      sayIt: 'Explain to an operator in 60 seconds the four ways a tolerance can be written, and what happens when a dimension has none.',
      terms: [
        { term: 'Reference dimension', def: 'A dimension in brackets that follows from others; for information only, not inspected.' },
        { term: 'Limit dimensions', def: 'A tolerance written as the largest and smallest size, one above the other.' },
        { term: 'ISO 2768-1', def: 'The standard for general tolerances on lengths and angles, in classes f, m, c and v.' },
        { term: 'Chain dimensioning', def: 'Each dimension measured from the previous feature, so tolerances add up along the chain.' },
        { term: 'Baseline dimensioning', def: 'Every dimension measured from one edge or datum, so each tolerance stays independent.' },
      ],
    },
    {
      id: 'eng.drawings.gdt',
      gist: 'A plus-minus tolerance sets only the size; GD&T adds form and position through a feature control frame and datums, whose order matters.',
      title: 'Tolerances on drawings and GD&T',
      pre: [
        {
          q: 'A hole has a position tolerance of Ø0.2 mm relative to datums A, B and C (the reference surfaces the part is measured from). What shape is the zone its centre must fall in?',
          options: ['A square of 0.2 × 0.2', 'A circle of Ø0.2', 'A strip of 0.2', 'A rectangle 0.1 × 0.2'],
          answer: 'A circle of Ø0.2',
          why: 'Position zones are round, which matches how a bolt actually fits a hole: it can shift the same amount in every direction.',
        },
      ],
      parts: [
        {
          id: 'frame',
          title: 'Size, form and location',
          teach: [
            'A ± tolerance, how much a size may deviate, controls size. It does not control form (flat, round, straight) or where features sit relative to each other.\n\nGD&T (geometric dimensioning and tolerancing; ISO in Europe, ASME in the US) adds that, in a feature control frame: a small box with a symbol, a tolerance and the datums it refers to.',
          ],
          why: [
            'A ± tolerance measures only a distance between two points. Form and location are not a distance, so they need a tolerance of their own, with a zone and a datum to measure from.',
          ],
          simpler: [
            'Think of a painting you hang up. The frame can have exactly the right size and still hang crooked or in the wrong spot. A size tolerance checks only the frame. GD&T also checks how straight it hangs and where.',
          ],
          ask: ['r4'],
        },
        {
          id: 'datum',
          title: 'Datums',
          teach: [
            'A datum is a reference feature the part is located on, marked with a triangle and a letter. Think of the corner of a room.\n\nPrimary A: the part rests on it (three points). Secondary B: it’s pushed against it (two points). Tertiary C: one point. The order matters, because that’s how the part sits in the fixture and on the CMM (coordinate measuring machine, a machine that touches the part with a probe and computes positions).',
          ],
          why: [
            'A part is only fixed when all six movements are gone. Three points put it on a surface, two points against an edge, one point against a second edge. A different order lets it sit differently.',
          ],
          simpler: [
            'Think of laying a tile that is not perfectly square in the corner of a floor. Lay it flat on the floor, press it against one wall, then against the other. Swap the two walls and the tile ends up a hair differently, because neither the tile nor the corner is perfect.',
          ],
          ask: ['r1'],
        },
        {
          id: 'symbols',
          title: 'Symbols in plain words',
          teach: [
            'Symbols in plain words. Flatness: the surface lies between two planes 0.05 apart. Perpendicularity: square to a datum. Parallelism: parallel to a datum.\n\nA position tolerance: the centre of a hole within a round zone around its exact spot. Runout: how much a surface wobbles when the part turns on its axis. Profile: a surface within a band around its ideal shape.',
          ],
          why: [
            'Each tolerance describes a zone the feature must lie in. Flatness is a band between two planes, position a round zone around the exact point. That is why it is a zone and not a distance between two points.',
          ],
          simpler: [
            'Think of a pasture with a fence. The cow may walk anywhere inside the fence, but not outside it. A tolerance is such a fence: a band, a circle or a tunnel the feature has to stay inside. The symbol says what shape the fence has.',
          ],
          ask: ['r0', 'r3', 'c0'],
        },
        {
          id: 'basic',
          title: 'Exact dimensions and Ⓜ',
          teach: [
            'A basic dimension is shown in a box: an exact theoretical value without ±; the tolerance sits in the frame. A round zone that just encloses a ±0.1 square (Ø0.28) has 57% more area, so more parts that will fit get accepted.\n\nAn Ⓜ in the frame means maximum material condition (MMC), the size with the most material: the smallest hole. As the hole measures bigger, it gets bonus tolerance.',
            'The usual failure: supplier and customer measure from different datums, and both are right. A frame with its datums in a different order gives the same part a different result.\n\nA sharp question: where are A, B and C on this part, and did we align in that order?',
          ],
          why: [
            'A tolerance is measured from an exact spot, so that spot is given as an exact value in a box. A hole that comes out bigger has more clearance for the bolt, and with Ⓜ may sit further off.',
            'A measurement depends on how the part sits. Both sides must therefore align on the same datums, in the same order, or you measure a different deviation.',
          ],
          simpler: [
            'Think of a parking bay with a car in it. If the bay is much wider than the car, it hardly matters whether the car is exactly in the middle. In the same way a hole that comes out bigger gets more room for an error in location.',
            'Think of walkers covering the same distance, some measured from the front door and others from the gate. They all measure correctly and still end up with a different number. Only when they agree where to start can they compare.',
          ],
          example: {
            kind: 'worked',
            text: 'A plate has four holes Ø10.2 +0.1/0 for M10 bolts, position Ø0.3 Ⓜ relative to A B C. A is the bottom face, B the long edge, C the short edge.\n\nOne hole sits at basic 25 from B and 40 from C. The CMM measures its centre 0.12 off in X and 0.09 off in Y.\n\nTaken together that is a position deviation of Ø0.30: right on the limit. But the hole measures Ø10.25, 0.05 above its smallest size, so with Ⓜ it gets 0.05 bonus: allowed 0.35. The part is good.',
          },
          ask: ['r2', 'c1'],
        },
      ],
      said: 'What engineers say: “Position is point-three at MMC to A-B-C. Did you measure it from the datums, or from the edge you happened to clamp on?”',
      recall: [
        {
          q: 'A CMM reports a hole centre 0.06 mm off in X and 0.08 mm off in Y. Why do you not compare those two separately with the position tolerance?',
          options: [
            'Because the CMM cannot measure the two directions separately',
            'Because the larger of the two deviations decides',
            'Because both together lie further from the point and the zone is round',
            'Because datums A and B already fix the two directions',
          ],
          answer: 'Because both together lie further from the point and the zone is round',
          why: 'The centre lies on the diagonal of the two deviations: further from the exact point than either alone. The zone is round, so that distance counts in every direction.',
        },
        {
          q: 'What is datum A in a feature control frame that reads A B C?',
          options: [
            'The datum with the tightest tolerance on the part',
            'The primary datum the part is located on first',
            'The feature that the frame itself is attached to',
            'The datum that is machined last',
          ],
          answer: 'The primary datum the part is located on first',
          why: 'The order of datums is the order in which the part is located.',
        },
        {
          q: 'A dimension is shown in a box, with no ± next to it. What does that mean?',
          options: [
            'It is a reference dimension; its tolerance follows from other dimensions',
            'It is exact; its tolerance sits in a feature control frame',
            'Its tolerance is the general tolerance from the title block',
            'It is a guide value: the maker may deviate from it',
          ],
          answer: 'It is exact; its tolerance sits in a feature control frame',
          why: 'Basic dimensions define the true position or profile; the frame gives the tolerance.',
        },
        {
          q: 'Which of these controls usually needs no datum?',
          options: ['Position', 'Perpendicularity', 'Parallelism', 'Flatness'],
          answer: 'Flatness',
          why: 'Flatness only compares a surface with itself; the others relate to a datum.',
        },
        {
          q: 'Two holes both have the right diameter, but the second sits 1 mm too far from the first. Which tolerance should have caught that?',
          options: [
            'A position tolerance with datums',
            'A ± tolerance on the diameter',
            'A flatness tolerance on the surface',
            'A tolerance on the roughness of the wall',
          ],
          answer: 'A position tolerance with datums',
          why: 'A ± tolerance on the diameter says nothing about where the hole is. That needs a position tolerance, measured from datums.',
        },
      ],
      practice: [
        {
          q: 'Match each tolerance to what it limits.',
          kind: 'match',
          pairs: [
            ['Flatness', 'The surface lies between two planes'],
            ['Perpendicularity', 'Square to a datum'],
            ['Position', 'The centre of a hole within a round zone'],
            ['Runout', 'How much a surface wobbles as the part turns'],
          ],
          why: 'Flatness is a band between two planes, perpendicularity refers to a datum, position is a round zone and runout is the wobble when turning.',
        },
        {
          q: 'Complete the sentence.',
          kind: 'gap',
          text: 'A hole that comes out larger than its smallest size gets ___ tolerance with Ⓜ.',
          accept: ['bonus'],
          choices: ['bonus', 'flatness', 'runout', 'profile'],
          why: 'At maximum material condition every bit of extra hole size earns bonus tolerance.',
        },
      ],
      situation: {
        scene: 'You’re at a machining supplier. Their customer rejected a batch on hole position. The supplier’s quality engineer says: “Our caliper check says it’s fine, their CMM must be wrong.”',
        ask: 'What do you ask?',
        model: 'How did you measure position: from datums A, B and C in that order, as the frame says, or from whichever edges were easy to reach with the caliper? If the datums differ, both measurements can be right and still disagree. Can we measure two parts the same way the customer does, ideally on a CMM with the same alignment?',
        rubric: [
          'Asks how the part was aligned to the datums',
          'Explains that different datums give different results',
          'Proposes measuring a few parts the customer’s way',
        ],
      },
      sayIt: 'Explain to a buyer in 60 seconds what datums and a position tolerance are, and why a caliper can’t check them.',
      terms: [
        { term: 'Datum', def: 'A surface or axis with a letter (A, B, C) that you measure from, in a fixed order.' },
        { term: 'Feature control frame', def: 'The row of boxes with symbol, tolerance value and references of a geometric characteristic.' },
        { term: 'Position tolerance', def: 'The centre of a hole or pin lies within a small cylinder around the ideal spot.' },
        { term: 'Basic dimension', def: 'Exact boxed value without ±; its tolerance sits in a frame.' },
        { term: 'MMC', def: 'Maximum material condition: smallest hole or thickest shaft; departure from that size gives bonus tolerance at MMC.' },
        { term: 'CMM', def: 'Coordinate measuring machine: measures points in 3D against the datums.' },
      ],
    },
    {
      id: 'eng.drawings.gdtsymbols',
      gist: 'GD&T symbols come in families: form, orientation, location, runout and profile; the value is the full width of the tolerance zone, with Ø a cylinder.',
      title: 'The GD&T symbols in depth: form, runout and profile',
      pre: [
        {
          q: 'A face carries a flatness tolerance of 0.05 mm. How much may the face be out of flat in total?',
          options: [
            '0.10 mm in total, because it is ±0.05',
            '0.025 mm on both sides of the face',
            'As much as the size tolerance allows',
            '0.05 mm in total: the band width',
          ],
          answer: '0.05 mm in total: the band width',
          why: 'A geometric tolerance is the full width of its zone, not a ± value.',
        },
      ],
      parts: [
        {
          id: 'families',
          title: 'Families of symbols',
          teach: [
            'ISO 1101 groups the symbols in families. Form, which needs no datum: flatness, straightness, roundness, cylindricity. Orientation, which needs one: perpendicularity, parallelism, angularity. Location: position, and in ISO also concentricity and symmetry. Runout: circular and total. Profile, of a line or a surface, can act as form, orientation or location.\n\nThe ASME standard no longer has concentricity and symmetry, leaving 12 symbols; ISO keeps them. Older drawings still carry them, and they are read by the standard they were drawn to.',
          ],
          why: [
            'A tolerance limits one kind of deviation: form, orientation, location or runout. Form looks at the feature itself, the rest at a datum. Profile fits in more families, depending on how you use it.',
          ],
          simpler: [
            'Think of a toolbox with drawers. A drawer holds a kind of tool. The symbols are grouped in the same way by kind of deviation: the form of the feature, the orientation, the location and the wobble. If you know the drawer, you find the symbol.',
          ],
          ask: ['r4'],
        },
        {
          id: 'zones',
          title: 'The tolerance zone',
          teach: [
            'The tolerance zone is the space the feature must lie in. A value with Ø in front means a cylinder, used for an axis. Without Ø it is two parallel planes or lines. Roundness lies between two circles with the same centre; cylindricity between two coaxial cylinders.\n\nThe value is always the full width: flatness 0.05 is a band 0.05 wide, not ±0.05.',
          ],
          why: [
            'A tolerance is a zone in space that the feature must stay inside. An axis can deviate in any direction, so the zone is a cylinder; a surface deviates sideways only, so the zone is a band.',
          ],
          simpler: [
            'Think of a bowling lane with gutters. The ball must stay between the gutters. A tolerance zone is such a lane for the feature. An axis may stray in any direction and gets a round tube, a surface gets a flat strip, and the value is the full width.',
          ],
          ask: ['r2'],
        },
        {
          id: 'runout',
          title: 'Measuring runout',
          teach: [
            'Runout is checked with a dial indicator, a gauge with a needle, while the part turns on its datum axis, often two bearing seats called A-B. Circular runout checks each cross-section on its own; total runout sweeps the whole surface, so it also catches a taper.\n\nThe result is the full indicator movement (FIM): highest reading minus lowest. Runout ties straight to wobble at bearings and seals.',
          ],
          why: [
            'A wobbling shaft does not turn about its own centreline. The dial follows the surface while the part turns. Circular runout looks at each section, total runout over the whole surface, and only the latter sees a taper.',
          ],
          simpler: [
            'Think of a bicycle wheel that wobbles a little. Hold a finger close to the rim while the wheel turns and you feel the play. A dial indicator does that accurately. If you look at that spot alone, you miss a wheel that wobbles further along.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'profile',
          title: 'Profile of a surface',
          teach: [
            'Profile of a surface: the surface must lie in a band around the exact CAD shape, set by basic dimensions. With datums it controls location too; without, only shape. It is common on castings, sheet metal and plastic parts.\n\nA profile of 0.4 is a band 0.4 wide, by default 0.2 on each side of the true shape. A modifier can shift the band to one side: UZ in ISO, U in ASME.',
          ],
          why: [
            'A curved surface cannot be described by a line or a distance. So the drawing gives the ideal shape and a band around it. With datums the band also fixes the location; without them only the shape.',
          ],
          simpler: [
            'Think of a stencil you cut a shape out of card with. Your cut may fall a little outside or inside the line. That strip around the line is the band of the profile, and the line itself is the exact shape from the CAD model.',
          ],
          ask: ['r1'],
        },
        {
          id: 'modifiers',
          title: 'Modifiers',
          teach: [
            'Modifiers change the meaning. Ⓜ gives bonus tolerance at MMC; Ⓛ does the same at least material condition (LMC), to protect a wall thickness. Ⓔ is the ISO envelope requirement. Ⓟ, the projected tolerance zone, checks a threaded hole’s position above the surface, where the bolt sticks out. Ⓕ means measured in the free state, for flexible parts.\n\nA sharp question: how will this frame be measured, and is the fixture built on the same datums?',
          ],
          why: [
            'A tolerance has a default meaning. A modifier adapts it to the purpose: Ⓜ gives bonus for a bolt, Ⓛ protects a wall that must not get too thin, Ⓟ checks where the bolt meets the mating part.',
          ],
          simpler: [
            'Think of a tailor. A standard suit fits most people, but with a small adjustment to the sleeve or the leg it fits exactly. A modifier on a tolerance is such an adjustment: the default meaning is tailored to what the part has to do.',
          ],
          example: {
            kind: 'faded',
            text: 'A pump shaft has two bearing seats, together datum A-B. The seal surface, Ø40 h7, carries total runout 0.03 A-B. The inspector turns the shaft in V-blocks and sweeps the dial along the seal surface. The movement, the FIM, is 0.033 mm. Section by section, no single circle shows more than 0.018 mm.',
            ask: 'Does the shaft pass, and why would a circular runout check have passed it?',
            reveal: 'No: 0.033 is more than the 0.03 allowed, so reject.\n\nEach single section stays within 0.018, so circular runout of 0.03 would pass. The extra comes from the change along the length: the surface is tapered or bent between sections. Total runout sees that; a seal running on it would see it too.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'What inspectors say: “Every section’s fine, but sweep it end to end and you get thirty-three microns. Total runout, not circular. It’s out.”',
      recall: [
        {
          q: 'A runout check gives a lowest and a highest reading. Which number do you compare with the tolerance?',
          options: [
            'The highest reading, because it is the worst',
            'The average of the lowest and the highest reading',
            'The difference between the highest and the lowest reading',
            'The lowest reading, because it is closest to zero',
          ],
          answer: 'The difference between the highest and the lowest reading',
          why: 'A wobbling shaft makes the needle swing to and fro. The tolerance is about the total movement, so the difference between highest and lowest reading.',
        },
        {
          q: 'A surface profile of 0.6 is on the drawing, with no modifier. How is the tolerance band laid out around the true shape?',
          options: [
            'A band 0.6 on each side, so 1.2 wide in total',
            'A band 0.6 wide, all on the material side',
            'A cylinder of Ø0.6 around the true axis',
            'A band 0.6 wide, 0.3 on each side of the true shape',
          ],
          answer: 'A band 0.6 wide, 0.3 on each side of the true shape',
          why: 'A profile value is the full width of the band, by default split evenly over both sides of the true shape: 0.6 wide is 0.3 on each side.',
        },
        {
          q: 'The centre of a hole must stay inside a cylindrical zone around the true axis. Which control is that?',
          options: [
            'A position tolerance written with Ø',
            'Flatness of a machined face',
            'Profile of a surface without datums',
            'Parallelism of a face to datum A',
          ],
          answer: 'A position tolerance written with Ø',
          why: 'The Ø in front of the value makes the zone a cylinder around the true axis.',
        },
        {
          q: 'A tapped hole carries a Ⓟ after its position tolerance. What is that Ⓟ there to do?',
          options: [
            'Let a CMM probe the thread of the tapped hole',
            'Check position where the bolt meets the mating part',
            'Drill the hole deeper than drawn',
            'Give bonus tolerance, as MMC does for holes',
          ],
          answer: 'Check position where the bolt meets the mating part',
          why: 'A small tilt in the hole grows at the height of the mating part; Ⓟ checks position where it matters.',
        },
        {
          q: 'An old drawing carries a symbol for concentricity. What do you do?',
          options: [
            'You ignore it, because that symbol no longer exists',
            'You replace it with position, because ASME requires that',
            'You ask for a new drawing, because old symbols are invalid',
            'You read it by the standard the drawing was made to',
          ],
          answer: 'You read it by the standard the drawing was made to',
          why: 'A drawing is read by the standard it was made to. ISO still has concentricity, so the symbol is not wrong or invalid.',
        },
      ],
      practice: [
        {
          q: 'Match each term to what it means.',
          kind: 'match',
          pairs: [
            ['Value with Ø in front', 'The zone is a cylinder'],
            ['Value without Ø', 'The zone is two parallel planes or lines'],
            ['Circular runout', 'Each cross-section is checked on its own'],
            ['Total runout', 'The whole surface is swept in one go'],
          ],
          why: 'Ø makes the zone a cylinder, without Ø it is a band. Circular runout checks per section, total runout the whole surface.',
        },
        {
          q: 'Which modifiers added to a tolerance frame match their meaning? Select all that apply.',
          kind: 'all',
          options: [
            'Ⓕ: measured with a gauge',
            'Ⓜ: bonus tolerance at most material',
            'Ⓟ: bonus tolerance for the smallest hole',
            'Ⓛ: protects a wall thickness',
            'Ⓔ: the ISO envelope requirement',
          ],
          answers: ['Ⓜ: bonus tolerance at most material', 'Ⓛ: protects a wall thickness', 'Ⓔ: the ISO envelope requirement'],
          why: 'Ⓜ gives bonus at MMC, Ⓛ protects a wall thickness and Ⓔ is the ISO envelope requirement. Ⓕ means measured in the free state and Ⓟ is the projected zone.',
        },
      ],
      situation: {
        scene: 'A pump maker sees seals leaking within weeks. The shafts “pass inspection”. You find the drawing asks for total runout 0.03, but the inspection plan checks circular runout at three sections.',
        ask: 'What do you ask?',
        model: 'Is the inspection plan checking what the drawing asks? Total runout sweeps the whole seal surface; three circular checks can pass a tapered or bent shaft. Can we sweep ten shafts end to end, including some from leaking pumps, and compare? If they fail, the plan changes first, and then we look at why the shafts are out.',
        rubric: [
          'Spots the gap between drawing (total) and inspection plan (circular)',
          'Proposes measuring real shafts the drawing’s way',
          'Fixes the inspection before chasing the process',
        ],
      },
      sayIt: 'Explain to an inspector in 60 seconds the difference between circular and total runout, and why the tolerance is a full band, not ±.',
      terms: [
        { term: 'Tolerance zone', def: 'The space a feature must lie in: a band, a cylinder or two circles, the full width of the tolerance.' },
        { term: 'Runout', def: 'How much a surface moves on a dial indicator while the part turns on its datum axis; circular per section, total over the surface.' },
        { term: 'Full indicator movement', def: 'The highest dial reading minus the lowest during a runout check. Short: FIM.' },
        { term: 'Profile of a surface', def: 'The surface must lie in a band around the exact CAD shape set by basic dimensions.' },
        { term: 'Projected tolerance zone', def: 'Ⓟ: position of a threaded hole checked above the surface, where the bolt meets the mating part.' },
      ],
    },
    {
      id: 'eng.drawings.gps',
      gist: 'The first question in a drawing dispute is which rules apply, ISO or ASME; the same bent pin can get a different verdict under each.',
      title: 'ISO versus ASME, and settling drawing disputes',
      pre: [
        {
          q: 'A Ø20 ±0.05 pin is slightly bent, but every two-point measurement across it is within size. Under ISO 8015 defaults, with no Ⓔ on the drawing, is it good?',
          options: [
            'No, a bent pin fails, whatever the standard',
            'Not unless a go ring gauge fits over the whole pin',
            'Yes: size and form are independent by default',
            'Not unless the drawing states that the pin is measured on a CMM',
          ],
          answer: 'Yes: size and form are independent by default',
          why: 'ISO’s independency principle checks size locally; under ASME Rule #1 the same pin would fail its envelope.',
        },
      ],
      parts: [
        {
          id: 'rules',
          title: 'Which rules apply?',
          teach: [
            'First question in any dispute: which rules apply? The title block should name ISO 8015 (the ISO GPS default rules) or ASME Y14.5 with its edition. Under ISO 8015:2011, invoking one ISO GPS standard invokes the whole system.\n\nIf the drawing names nothing, supplier and customer each assume their own, and the dispute starts there.',
          ],
          why: [
            'A drawing is only unambiguous when it is settled which rules read it. ISO and ASME have different default rules, so the same drawing can give two outcomes. That is why the title block should name the standard.',
          ],
          simpler: [
            'Think of a board game you play with friends from different countries. Without an agreement everyone plays by their own rules, and the first argument shows it. A good drawing therefore names which rules apply.',
          ],
          ask: ['r4'],
        },
        {
          id: 'envelope',
          title: 'Independency or envelope',
          teach: [
            'Independency versus envelope. ISO: size and form are independent unless Ⓔ, the envelope requirement, is added. ASME Rule #1: at maximum material size the form must be perfect.\n\nSame bent pin, two verdicts. A go ring gauge, a ring at the largest allowed size, checks the envelope; a micrometer checks only local size. So the gauge you pick quietly decides which rule you applied.',
          ],
          why: [
            'With independency you measure the size at each point separately; with the envelope the whole part must fit an imaginary gauge. A bent pin can have the right thickness at every point and still not go through the ring.',
          ],
          simpler: [
            'Think of a bent drinking straw you push into a tube. If you measure the straw only for thickness, it is fine. If it has to go through the tube, it does not fit. The same straw, two rules, two outcomes.',
          ],
          ask: ['r0'],
        },
        {
          id: 'general',
          title: 'General tolerances and editions',
          teach: [
            'General tolerances. ISO 2768-1, for lengths and angles, is still current. ISO 2768-2, the general geometric tolerances behind the K in “ISO 2768-mK”, was withdrawn in 2021 and replaced by ISO 22081.\n\nMany drawings still say mK, so the contract should state which edition applies. ASME has no general tolerance standard; US title blocks give their own, such as “X.X ±0.1”.',
          ],
          why: [
            'General tolerances sit in a standard, and a standard gets new editions. If a part is withdrawn, the old code points to something that no longer exists. That is why the contract must say which edition applies.',
          ],
          simpler: [
            'Think of a travel guide that has stood in the cupboard for ages. The title is the same, but the addresses have changed. A code like mK points to an edition of a standard. If it is not settled which, you may be reading the old booklet.',
          ],
          ask: ['r2'],
        },
        {
          id: 'measure',
          title: 'Measuring the frame',
          teach: [
            'Measuring the frame. A CMM must align in datum order. A functional gauge, a fixed block with pins, checks position at MMC in one go: its pin is the virtual condition, the smallest hole size minus the position tolerance.\n\nAnd a decision rule: under ISO 14253-1, a supplier proves conformity only with a reading inside the spec narrowed by the measurement uncertainty, the guard band.',
          ],
          why: [
            'A gauge imitates the worst allowed case: its pin has the virtual size. If the part fits, it is good. Every measurement has uncertainty, and a decision rule says what you do with a result close to the limit.',
          ],
          simpler: [
            'Think of the metal frame at an airport that your cabin bag has to fit in. If the bag fits, it is fine. If a bag is right on the edge, you hesitate, because the frame is not perfect either. An agreement on what to do then helps.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'dispute',
          title: 'Settling a dispute',
          teach: [
            'Settling a dispute: agree the standard and edition, the datums in order, the gauge or CMM program, and the decision rule. Then measure the same three to five parts both ways and compare.\n\nIf the tolerance is truly too tight, change it properly: a deviation for this batch or an ECN for the drawing, never an informal “we accept it”. A sharp question: which standard, which datums, which decision rule do we both use?',
          ],
          why: [
            'A dispute is settled by repeating the same measurement under equal rules. If the tolerance is then still too tight, that is a drawing problem, and you settle it on paper, with a deviation or an ECN.',
          ],
          simpler: [
            'Think of neighbours who weigh themselves on different scales and argue about the number. They do not settle it by shouting, but by stepping on the same scale and looking there.',
          ],
          example: {
            kind: 'faded',
            text: 'A plate has holes Ø10.2 +0.1/0 with position Ø0.3 Ⓜ to A B C. The customer checks with a functional gauge with a Ø9.9 pin, the supplier with a CMM. Part 1: hole Ø10.20, position deviation Ø0.32. Part 2: hole Ø10.28, position deviation Ø0.36.',
            ask: 'Do the two parts pass by the CMM, and by the gauge?',
            reveal: 'Part 1 is out: at the smallest hole size there is no bonus and 0.30 is allowed, so 0.32 is too much. The pin would not go in either.\n\nPart 2 is good: the hole is 0.08 larger than its smallest size, so 0.38 is allowed and 0.36 fits. The pin goes in. CMM and gauge agree once both apply Ⓜ.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'What engineers say: “Our drawing says ISO 2768-mK, theirs is ASME. Before we argue about microns, let’s agree which rulebook we’re in.”',
      recall: [
        {
          q: 'A bent pin is rejected by a go ring gauge and accepted by a micrometer. Which rule does the ring gauge apply?',
          options: [
            'The independency rule: size and form are judged separately',
            'The envelope requirement: the whole pin must fit within its largest size',
            'The free-state rule: size and form are measured without clamping force',
            'The unilateral rule: the deviation of the pin lies on one side of the size',
          ],
          answer: 'The envelope requirement: the whole pin must fit within its largest size',
          why: 'A go ring gauge is a ring at the largest allowed size: the whole pin must pass through. That is the envelope. A micrometer measures only the local size, so it does not see the bend.',
        },
        {
          q: 'A spec is 50.00 ±0.05 and the expanded measurement uncertainty U is 0.01. Under ISO 14253-1, which reading proves that a supplier’s part conforms?',
          options: [
            'Any reading inside the spec itself: 49.95 to 50.05',
            'A reading inside the spec narrowed by U: 49.96 to 50.04',
            'A reading inside the spec widened by U: 49.94 to 50.06',
            'A reading inside the spec, provided the gauge was calibrated',
          ],
          answer: 'A reading inside the spec narrowed by U: 49.96 to 50.04',
          why: 'The decision rule narrows the spec by the uncertainty at both limits, the guard band: 50.05 − 0.01 = 50.04 and 49.95 + 0.01 = 49.96. A reading in between proves conformity; one just inside the spec does not.',
        },
        {
          q: 'A drawing says “ISO 2768-mK”. What is the catch with the K?',
          options: [
            'K means the part must be hardened before inspection',
            'K is the coarse class for angles in ISO 2768-1',
            'It means ASME Y14.5 rules apply to the part',
            'It points to ISO 2768-2, withdrawn in 2021',
          ],
          answer: 'It points to ISO 2768-2, withdrawn in 2021',
          why: 'The K class comes from the withdrawn part 2, so the contract should say which edition applies.',
        },
        {
          q: 'Supplier and customer disagree on a hole position. What do you agree first?',
          options: [
            'The standard, the datums and the decision rule',
            'What happens to the rejected batch',
            'A wider tolerance on the next drawing revision',
            'Which of the two is first to issue a new measurement report',
          ],
          answer: 'The standard, the datums and the decision rule',
          why: 'Without the same rules, datums and decision rule, both measurements can be right and still disagree.',
        },
        {
          q: 'A drawing names no standard for its tolerances in the title block. What usually happens?',
          options: [
            'An ISO standard applies automatically, because it is the worldwide basis',
            'The customer decides per order which standard applies to the delivery',
            'Each side assumes its own rules, and that is where the dispute starts',
            'The general tolerance in the title block replaces the missing standard',
          ],
          answer: 'Each side assumes its own rules, and that is where the dispute starts',
          why: 'Without a named standard both sides read the drawing with their own default rules. That gives two verdicts on the same part.',
        },
      ],
      practice: [
        {
          q: 'Put the steps for settling a dispute over a hole position in order.',
          kind: 'order',
          items: [
            'Agree the standard and the edition',
            'Agree the datums, in order',
            'Choose the gauge or CMM program and the decision rule',
            'Measure the same parts both ways and compare',
          ],
          why: 'First the same rules and datums, then the measuring means and decision rule, and only then measure and compare.',
        },
        {
          q: 'Match each measuring means to what it checks.',
          kind: 'match',
          pairs: [
            ['Go ring gauge', 'The envelope of the pin'],
            ['Micrometer', 'The local size'],
            ['Functional gauge', 'Position at MMC in one go'],
            ['CMM', 'Aligning in the order of the datums'],
          ],
          why: 'The go ring checks the envelope, the micrometer the local size, the functional gauge position at MMC and a CMM must align in datum order.',
        },
      ],
      situation: {
        scene: 'A Dutch supplier makes housings for a US customer. The customer rejects 8% on “form”, using ASME drawings; the supplier’s inspection follows ISO habits and finds nothing wrong.',
        ask: 'What do you propose?',
        model: 'First check the drawing: it invokes ASME Y14.5, so Rule #1 applies and size limits form. Our micrometer checks local size only, so we can miss what their go gauge catches. Can we get their gauge or program, measure five rejected housings both ways, and agree the decision rule? Then we see whether it is a measuring gap or a real process problem.',
        rubric: [
          'Identifies the standard on the drawing and what Rule #1 means',
          'Explains why local size checks miss envelope failures',
          'Proposes measuring the same parts both ways and agreeing rules',
        ],
      },
      sayIt: 'Explain to a commercial manager in 60 seconds why the same part can pass in the Netherlands and fail in the US, and what to agree in the contract.',
      terms: [
        { term: 'ISO 8015', def: 'The ISO GPS default rules, including the independency principle: size and form are independent unless stated.' },
        { term: 'Envelope requirement', def: 'Ⓔ in ISO, the default Rule #1 in ASME: at maximum material size the form must be perfect.' },
        { term: 'Functional gauge', def: 'A gauge with pins at the exact places: if the part fits on it, the position is good.' },
        { term: 'Virtual condition', def: 'The worst-case boundary of a feature at MMC: for a hole, smallest size minus position tolerance.' },
        { term: 'Decision rule', def: 'The agreed rule for when a reading proves conformity, such as ISO 14253-1’s spec narrowed by the uncertainty.' },
      ],
    },
    // Topic: P&IDs, schematics and the control system
    {
      id: 'eng.drawings.pid',
      gist: 'A P&ID shows, not to scale, what in a plant is connected to what; line types and tags say what each item is.',
      title: 'Reading a P&ID',
      pre: [
        {
          q: 'An instrument bubble (a small circle with letters) on a P&ID, a process plant’s piping diagram, reads “PT 101”. What is it?',
          options: ['Pump 101', 'Pipe tee 101', 'Pressure transmitter in loop 101', 'Temperature probe on process line 101'],
          answer: 'Pressure transmitter in loop 101',
          why: 'First letter is the measured variable (P, pressure); next letters the function (T, transmit); the number is the loop.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'What a P&ID shows',
          teach: [
            'A P&ID (piping and instrumentation diagram) is a schematic of pipes, equipment, valves and instruments in a process plant: food, chemicals, water, energy.\n\nIt is not to scale and doesn’t show the real pipe routes. It shows what is connected to what, and how it is measured and controlled. Changes to the plant start with a marked-up P&ID.',
          ],
          why: [
            'A P&ID draws connections and control, not distances. That is why it need not be to scale and stays readable. A change starts here, because only here is the whole picture on one sheet.',
          ],
          simpler: [
            'Think of a family tree. It shows who is related to whom, but not how far apart people live. A P&ID does the same: you see what is connected to what and how it is controlled, but not how long a pipe really is.',
          ],
          ask: ['r4'],
        },
        {
          id: 'lines',
          title: 'Lines and arrows',
          teach: [
            'Lines: a thick solid line is process pipe, with a line number such as DN150-CW-1203 (the size, the medium cooling water and a serial number). A dashed line is an electrical signal. A line with double slashes is pneumatic, a compressed-air signal. Arrows show flow direction.\n\nEquipment has its own tags: P-101 a pump, T-101 a tank, E-101 a heat exchanger.',
          ],
          why: [
            'A line style is a code for what passes through: a liquid, an electrical signal or compressed air. So at a glance you see whether a connection carries material or only information. Arrows give the direction.',
          ],
          simpler: [
            'Think of coloured bins for waste. The colour tells what goes in, without reading a label. In the same way the line type on a P&ID tells what passes through: a liquid, an electrical signal or compressed air.',
          ],
          ask: ['r2'],
        },
        {
          id: 'valves',
          title: 'Valves',
          teach: [
            'Valves are drawn as a bowtie. Filled in black: normally closed.\n\nA bowtie with a dome on top is a control valve: a valve that a controller opens and closes, moved by a pneumatic actuator (an air-driven piston or diaphragm). A check valve lets flow go one way only. A PSV, a pressure safety valve, is a spring-loaded valve that pops open at a set pressure: the last line of defence against overpressure.',
          ],
          why: [
            'A valve decides what happens when things go wrong. A control valve follows a controller, a check valve needs no actuator and a PSV opens through the pressure itself. That last one therefore works without signal or power.',
          ],
          simpler: [
            'Think of the valve of an air mattress. Air goes in, but none comes out, even when you lie on it. A check valve does that with a liquid. A safety valve is the plug that opens when the pressure gets too high.',
          ],
          ask: ['r5', 'c0'],
        },
        {
          id: 'tags',
          title: 'Instrument tags',
          teach: [
            'Every instrument has a tag number, built by ISA 5.1. First letter: what is measured: F flow, P pressure, T temperature, L level. Next letters: what it does: I indicate, T transmit, C control, A alarm, S switch, V valve.\n\nFT 201 is a flow transmitter, sending a 4–20 mA signal; TIC 305 a temperature indicating controller. A plain circle is in the field; a circle in a square is on the screen of the DCS, the plant’s central control system.',
          ],
          why: [
            'A tag is a code: the first letter is what is measured, the rest what the instrument does. So you read from letters what it is. A plain circle is in the field, a circle in a square on screen.',
          ],
          simpler: [
            'Think of a licence plate. The letters and digits are not random: they follow a fixed build-up, so you read from them what it is. A tag on a P&ID works the same way. The first letter says what you measure and the next letters say what the instrument does.',
          ],
          ask: ['r1', 'r3', 'c1'],
        },
        {
          id: 'asbuilt',
          title: 'Does the drawing still match?',
          teach: [
            'The classic failure: the P&ID no longer matches the plant. A valve added in a weekend, a bypass never drawn. Engineers call an up-to-date drawing as-built, and walking the plant to check it a walkdown.\n\nCompanies also bend ISA 5.1 their own way, so always read the legend sheet, the first page that defines the symbols. A sharp question: when was this P&ID last walked down?',
          ],
          why: [
            'A plant changes faster than its drawing: an added valve is only on paper once someone updates it. That is why a walkdown compares the drawing with the plant, and the legend sheet says how the symbols are meant.',
          ],
          simpler: [
            'Think of a manual for an older model that sits in the box of a newer device. The pictures look right, but a button is now somewhere else. A P&ID that was not updated after a change in the plant is just as risky.',
          ],
          example: {
            kind: 'worked',
            text: 'Tank T-101 is a large storage tank. On its side sits LT 101, a level transmitter. A dashed line runs to LIC 101, a circle in a square: the level controller on the DCS. Another dashed line runs to LV 101, a control valve on the outlet.\n\nReading: the controller keeps the level at setpoint, its target value, by opening or closing the outlet. LAH 101, a level alarm high, warns the operator at a high level.\n\nSeparately, LSHH 102, at 95%, is wired to close inlet valve XV 103: an independent safety function, not part of normal control.',
          },
          ask: ['r0'],
        },
      ],
      said: 'What engineers say: “LIC one-oh-one throttles the outlet, but the high-high on one-oh-two trips XV one-oh-three. Don’t confuse the control loop with the trip.”',
      recall: [
        {
          q: 'A 20 m³ tank has its level alarm high (LAH) at 80% of its volume. At what volume does the alarm go off, in m³?',
          number: 16,
          tolerance: 0.1,
          unit: 'm³',
          hint: 'Take the alarm percentage of the full tank volume.',
          why: '0.8 × 20 = 16 m³.',
        },
        {
          q: 'What is a TIC?',
          options: [
            'A temperature indicating controller',
            'A temperature transmitter to the DCS',
            'A temperature switch with a local indicator',
            'A test instrument connection',
          ],
          answer: 'A temperature indicating controller',
          why: 'T for temperature, I for indicate, C for control.',
        },
        {
          q: 'On a P&ID, what does a dashed line between instruments usually show?',
          options: ['A pipe for cooling water', 'A future pipe', 'An electrical signal', 'A drain line'],
          answer: 'An electrical signal',
          why: 'Dashed is electrical; double slashes mean pneumatic; solid is process pipe.',
        },
        {
          q: 'What does LSHH stand for?',
          options: ['Level sensor, high temperature', 'Level switch high-high', 'Level controller, high-high', 'Level switch with a low-level alarm'],
          answer: 'Level switch high-high',
          why: 'L level, S switch, HH the second, higher alarm point, usually a trip that shuts something down.',
        },
        {
          q: 'A colleague measures the length of the pipe between two tanks on the P&ID. Why is that number wrong?',
          options: [
            'The length is in the legend sheet and not on the pipe',
            'The pipe is drawn on the P&ID in a different colour from the tank',
            'The tag numbers of the tanks are not legible',
            'A P&ID is not to scale and does not show how the pipes run',
          ],
          answer: 'A P&ID is not to scale and does not show how the pipes run',
          why: 'The P&ID draws connections, not distances: symbols are placed so the diagram stays readable. For a length you measure in the plant or use another drawing.',
        },
        {
          q: 'A tank must not exceed its design pressure, even if control and alarm fail. Which valve on the P&ID is the last defence for that?',
          options: [
            'A control valve with a pneumatic actuator',
            'A check valve in the outlet',
            'A safety valve (PSV) with a spring',
            'A black filled-in shut-off valve before the pump',
          ],
          answer: 'A safety valve (PSV) with a spring',
          why: 'A PSV needs no controller or signal: a spring holds it shut until the pressure beats the spring force. That is why it works even if control, alarm and power all fail.',
        },
      ],
      practice: [
        {
          q: 'Match each valve to what it does.',
          kind: 'match',
          pairs: [
            ['Control valve', 'Is opened and closed by a controller'],
            ['Check valve', 'Lets flow go one way only'],
            ['Safety valve (PSV)', 'Opens by itself at a set pressure'],
            ['Black filled-in bowtie', 'A valve that is normally closed'],
          ],
          why: 'The control valve follows a controller, the check valve sends flow one way, the PSV opens through pressure and black filled-in means normally closed.',
        },
        {
          q: 'Which tags belong to an instrument and not to equipment? Select all that apply.',
          kind: 'all',
          options: ['FT 201', 'P-101', 'TIC 305', 'E-101', 'LAH 101'],
          answers: ['FT 201', 'TIC 305', 'LAH 101'],
          why: 'FT, TIC and LAH are instruments: the first letter is what you measure. P-101 is a pump and E-101 a heat exchanger, so equipment with a dash in the tag.',
        },
      ],
      situation: {
        scene: 'You’re in a project meeting at a dairy. A process engineer has the P&ID on the table and proposes removing a manual bypass valve (a hand valve in a pipe that goes around the control valve) “because nobody uses it”.',
        ask: 'What do you ask before the change goes ahead?',
        model: 'Is this P&ID as-built, does it match what’s actually in the plant today? What happens when the control valve fails or needs maintenance: is the bypass how they keep running? And is anything in this loop part of a safety function or an interlock, so that this needs a formal change review?',
        rubric: [
          'Asks whether the P&ID is up to date (as-built)',
          'Asks what the bypass is for in failure or maintenance',
          'Asks about safety functions and the change procedure',
        ],
      },
      sayIt: 'Explain to a colleague in 60 seconds how to read an instrument tag like FIC 201 on a P&ID.',
      terms: [
        { term: 'P&ID', def: 'Piping and instrumentation diagram: what is connected to what and how it’s controlled.' },
        { term: 'Tag number', def: 'Code like PT 101: measured variable, function, loop number.' },
        { term: 'Transmitter', def: 'Instrument that measures and sends a signal, usually 4–20 mA, to the control system.' },
        { term: 'Control valve', def: 'Valve with an actuator that a controller opens and closes to steer the process.' },
        { term: 'PSV', def: 'Pressure safety valve: opens by itself at a set pressure to protect equipment from overpressure.' },
        { term: 'DCS', def: 'Distributed control system: the central control and operator screens of a process plant.' },
      ],
    },
    {
      id: 'eng.drawings.plc',
      gist: 'A PLC reads inputs and drives outputs; an interlock protects machine and product, a separately designed safety function protects people.',
      title: 'PLC, HMI, SCADA and safety',
      pre: [
        {
          q: 'A guard door on a robot cell is opened while the robot is running. What should stop the robot?',
          options: [
            'The normal stop step in the PLC program',
            'The operator pressing stop on the HMI',
            'The robot’s own collision detection, which senses unexpected force',
            'A safety relay or safety PLC wired for that purpose',
          ],
          answer: 'A safety relay or safety PLC wired for that purpose',
          why: 'Protecting people is a separate, certified safety function, not ordinary program logic.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'What a PLC does',
          teach: [
            'A PLC (programmable logic controller) is an industrial computer that reads inputs (sensors, buttons) and sets outputs (motors, valves) in a fast cycle, often every 10 ms. Common makes: Siemens, Rockwell (Allen-Bradley), Beckhoff, Omron.\n\nMachine sequences are written as steps: step 10 clamp, step 20 drill, step 30 unclamp, each waiting for a condition.',
          ],
          why: [
            'A PLC works in a fixed, fast cycle: read inputs, run the logic, set outputs. A machine sequence is built from steps that each wait for a condition, and that makes the machine predictable.',
          ],
          simpler: [
            'Think of a player piano. The roll with holes decides when which key goes down, and the machine reads the holes again and again. A PLC reads sensors the same way and then switches motors and valves on or off, step by step.',
          ],
          ask: ['r4'],
        },
        {
          id: 'hmi',
          title: 'HMI and SCADA',
          teach: [
            'The HMI (human-machine interface) is the touchscreen at the machine: start, stop, recipes, alarms, setpoints.\n\nSCADA (supervisory control and data acquisition) supervises many PLCs: overview screens, trends, alarms for a whole plant or a whole grid; grid operators run SCADA for their substations. In process plants a DCS combines control and screens in one system.',
          ],
          why: [
            'An HMI belongs to one machine and lets the operator operate. SCADA looks across many PLCs, so it shows trends and alarms for a whole plant or grid. The difference is the reach, not the technology.',
          ],
          simpler: [
            'Think of the panel at one swimming pool and of the lookout tower above a whole beach. At the pool you operate one thing. From the tower you see it all together. An HMI is like that for one machine and SCADA oversees many controllers.',
          ],
          ask: ['r2'],
        },
        {
          id: 'interlock',
          title: 'Interlock or safety function',
          teach: [
            'An interlock is a condition that blocks an action: the pump can’t start with the suction valve closed. Process interlocks protect equipment and product.\n\nA safety function protects people and is designed separately: a safety PLC or safety relays, with its own reliability level (such as PL or SIL): the higher the level, the more reliable the function must be. It is never bypassed with a wire bridge.',
          ],
          why: [
            'A process interlock may sometimes fail without anyone getting hurt, a safety function may not. That is why it gets its own device and a reliability level, and you never remove it with a wire bridge.',
          ],
          simpler: [
            'Think of a train. The driver controls the speed to keep to the timetable. The automatic brake that stops the train at a red signal is separate: it protects people and does not depend on the driver. A safety function stands apart from the normal control in the same way.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'change',
          title: 'Before you change a sequence',
          teach: [
            'Before changing a sequence, ask: what does this step protect? Is it part of a safety function, which needs a risk assessment and validation? Who owns the code, and is there a backup? How do we test and roll back?\n\nAnd ask for the bypass list. A bypass is a sensor or interlock deliberately switched off or bridged; many plants have them “temporarily” in place for years.',
          ],
          why: [
            'A step in a sequence can protect something you cannot see. That is why you first ask what it protects, and whether you can roll back. Bypasses that stayed “temporary” are protections nobody counts any more.',
          ],
          simpler: [
            'Think of a pilot before take-off. They go through a list, even if the plane has flown for years. Before you change a step in a machine you do the same: what does this step protect, who has the code and can you go back?',
          ],
          ask: ['r3'],
        },
        {
          id: 'bypass',
          title: 'Defeating protections',
          teach: [
            'Defeating guards is common: a German survey by the statutory accident insurers estimated that over a third of protective devices on machines were manipulated, temporarily or permanently. Usually because the guard gets in the way of the job.\n\nSo the fix is often a better design, not a stricter rule. A sharp question on a plant walk: which bypasses are active right now, who approved them, and when do they expire?',
          ],
          why: [
            'People defeat a protection that gets in the way of their work. A stricter rule only moves that around, while a design that keeps the protection out of the way removes the reason.',
          ],
          simpler: [
            'Think of a gap in a hedge that people walk through because the way round is long. A sign forbidding it helps little. A gate where people actually walk does help. The same goes for protections that get in the way of the work.',
          ],
          example: {
            kind: 'worked',
            text: 'A packaging machine runs at 28 seconds a cycle. The team wants to start the pusher before sensor B12 confirms “box in position”, saving 3 seconds.\n\nThe controls engineer checks: step 40 waits for B12 to prevent jams, a process interlock, not a safety function. The infeed light curtain, a row of light beams that stops the machine when someone reaches in, is wired to the safety PLC (PL d) and stays untouched.\n\nPlan: back up program v2.3, change in test mode, run one shift, measure. Result: cycle 25 seconds, jams still 2 per shift. On an 8-hour shift that’s about 123 extra cycles.',
          },
          ask: ['r0', 'c1'],
        },
      ],
      said: 'What engineers say: “Sure, we can skip that wait step, it’s just a process interlock. But the light curtain’s on the safety PLC, nobody touches that without a risk assessment.”',
      recall: [
        {
          q: 'Skipping a wait step on a line would save 2 seconds on a 20-second cycle, and the line runs all day. What is the best way to judge whether it is worth it?',
          kind: 'best',
          options: [
            'Ask the operators whether the line feels faster than before',
            'Look at the gain per cycle in percent, as a share of the cycle',
            'Count the extra cycles per day and weigh them against what the step protects',
            'Wait for the next overhaul and decide then, when the line stops anyway',
          ],
          answer: 'Count the extra cycles per day and weigh them against what the step protects',
          close: 'Look at the gain per cycle in percent, as a share of the cycle',
          why: 'A small gain per cycle adds up over a whole day, so count the cycles. But you weigh that gain against what the skipped step protects.',
        },
        {
          q: 'Which of these is a safety function rather than a process interlock?',
          options: [
            'A pump that won’t start with the suction valve closed',
            'A conveyor that stops when the next machine downstream is completely full',
            'A light curtain that stops a robot when someone reaches in',
            'A step that waits for a box to be in position',
          ],
          answer: 'A light curtain that stops a robot when someone reaches in',
          why: 'It exists to protect a person, so it’s designed and rated as a safety function.',
        },
        {
          q: 'What is the main difference between an HMI and SCADA?',
          options: [
            'SCADA watches many PLCs; an HMI serves one machine',
            'An HMI works wirelessly, SCADA over cables',
            'SCADA runs the safety functions of a plant, an HMI the control',
            'An HMI is an older form of SCADA for small machines',
          ],
          answer: 'SCADA watches many PLCs; an HMI serves one machine',
          why: 'SCADA is the supervisory layer over many controllers and sites.',
        },
        {
          q: 'Someone proposes changing a machine sequence. What is the first question?',
          options: [
            'How fast can it be done?',
            'Is the PLC code written in ladder or structured text?',
            'Can the operators be trained after go-live?',
            'What does this step protect?',
          ],
          answer: 'What does this step protect?',
          why: 'If the step is part of a safety function, changing it needs a risk assessment and validation first.',
        },
        {
          q: 'What does a PLC do in its fast cycle with sensors and motors?',
          options: [
            'It reads the inputs and drives the outputs',
            'It measures the motor speed and stores it',
            'It shows the machine status to the operator',
            'It protects people by switching the motors off',
          ],
          answer: 'It reads the inputs and drives the outputs',
          why: 'A PLC is an industrial computer that reads inputs (sensors, buttons) and sets outputs (motors, valves), over and over. Showing is the HMI’s job, protecting people a safety function’s.',
        },
      ],
      practice: [
        {
          q: 'Match each term to what it is.',
          kind: 'match',
          pairs: [
            ['Process interlock', 'Protects machine and product'],
            ['Safety function', 'Protects people and is designed separately'],
            ['Bypass', 'A sensor or interlock deliberately switched off or bridged'],
            ['HMI', 'The touchscreen at one machine'],
          ],
          why: 'A process interlock protects the machine, a safety function people. A bypass switches one of them off and an HMI is the screen at one machine.',
        },
        {
          q: 'Put the steps of a careful change in order.',
          kind: 'order',
          items: ['Back up the program', 'Make the change in test mode', 'Run a shift', 'Measure and compare with the old situation'],
          why: 'First a backup so you can go back, then test safely, then run for real, and only then measure and compare.',
        },
      ],
      situation: {
        scene: 'You’re on a plant walk at a building materials client. At the palletiser, the machine that stacks products onto pallets, a sensor is bypassed with a wire bridge in the cabinet. The team leader says: “It gave false stops, so maintenance bridged it last year.”',
        ask: 'What do you ask?',
        model: 'What does that sensor protect: is it part of the guarding or just a process check? Who approved the bypass, and is it on a bypass register? If it’s safety-related, this needs fixing today; if not, it still needs a proper repair of the false stops rather than a permanent bridge. I’d like the maintenance lead and the safety officer to look at it now.',
        rubric: [
          'Asks whether the sensor is safety-related',
          'Asks about approval and a bypass register',
          'Escalates appropriately and asks for the real cause to be fixed',
        ],
      },
      sayIt: 'Explain to a project sponsor in 60 seconds the difference between a process interlock and a safety function, and why it matters for your project.',
      terms: [
        { term: 'PLC', def: 'Programmable logic controller: the small industrial computer that runs a machine’s sequence.' },
        { term: 'HMI', def: 'Human-machine interface: the screen where the operator sees states and alarms and chooses recipes.' },
        { term: 'SCADA', def: 'Supervisory control and data acquisition: a system to monitor and operate a whole installation on screens.' },
        { term: 'Interlock', def: 'A rule in the PLC that blocks the next step until all checks are OK.' },
        { term: 'Safety function', def: 'What the safety system does when a risk occurs, such as stopping the robot when the door opens.' },
        { term: 'Bypass', def: 'A sensor or interlock deliberately switched off or bridged; it needs approval, a register and an end date.' },
      ],
    },
    {
      id: 'eng.drawings.electrical',
      gist: 'Contacts are drawn at rest; a reference designation gives function, location and device; contact numbers ending in 3-4 are make contacts, 1-2 break contacts.',
      title: 'Reading an electrical schematic',
      pre: [
        {
          q: 'On a circuit diagram, in what state are the contacts of a relay drawn?',
          options: [
            'At rest: coil off, nothing pressed',
            'In the state while the machine is running',
            'Closed, so the circuit diagram reads easily',
            'Energised: coil on, so you see the action',
          ],
          answer: 'At rest: coil off, nothing pressed',
          why: 'Circuit diagrams show contacts de-energised and not actuated, so you can reason from rest to running.',
        },
      ],
      parts: [
        {
          id: 'types',
          title: 'Kinds of diagrams',
          teach: [
            'A circuit diagram shows how a circuit works, with symbols from IEC 60617; a wiring diagram shows the physical wires and terminals; a layout shows where devices sit in the cabinet. Contacts are drawn in rest: no power on the coil, nothing pressed.\n\nMost machine schematics split a power circuit (supply, breaker, contactor, overload relay, motor) from a control circuit at 24 V DC or 230 V AC: buttons, coils and PLC inputs and outputs.',
          ],
          why: [
            'A circuit raises three questions: how it works, which wires run where, and where everything sits. Each kind answers one, so you use them side by side. Contacts drawn at rest make the operation easy to follow.',
          ],
          simpler: [
            'Think of an orchestra. The score shows how the piece sounds, the seating plan shows where the musicians sit and the cable list for the microphones shows what hangs on what. In the same way there are different kinds of diagrams for a circuit.',
          ],
          ask: ['r4'],
        },
        {
          id: 'refs',
          title: 'Reference designation',
          teach: [
            'Each device has a reference designation (IEC 81346). The sign tells you the aspect: “=” what it does (function), “+” where it is (location, such as +CAB1), “−” which device it is (product).\n\nCommon letters: −Q1 a contactor, −M1 a motor, −K1 a relay, −F1 a fuse or overload relay, −S1 a push button. Older drawings use other codes, such as K1M for a contactor.',
          ],
          why: [
            'A code like =PUMP1+CAB1−Q1 says in one line what it does, where it is and what it is. So you find a device in cabinet and schematic without guessing, even on older drawings with other codes.',
          ],
          simpler: [
            'Think of an address. Street, house number and town together say where something is. A reference designation does that for a device in a cabinet: the sign in front says whether you read the function, the place or the device.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'contacts',
          title: 'Make and break contacts',
          teach: [
            'Contact numbers tell the type. A normally open contact (NO) closes when actuated; its terminals end in 3-4, such as 13-14. A normally closed contact (NC) opens; it ends in 1-2, such as 11-12. A coil is A1-A2; main contacts 1-2, 3-4, 5-6; the overload relay’s NC is 95-96.\n\nUnder each coil a small table, the cross-reference, says on which page and column each of its contacts is drawn: /5.3 is page 5, column 3.',
          ],
          why: [
            'The last digits of the terminal numbers say how a contact reacts: ending in 3-4 it closes when actuated, ending in 1-2 it opens. So you read the behaviour without the symbol, even in a cross-reference.',
          ],
          simpler: [
            'Think of an alarm loop along the windows. While the loop is closed, current flows and it stays quiet. If the wire is cut, the alarm sounds. That is a break contact: closed at rest, open when actuated. A doorbell works the other way round, like a make contact.',
          ],
          ask: ['r1'],
        },
        {
          id: 'selfhold',
          title: 'Self-holding',
          teach: [
            'The classic start–stop circuit: the overload NC 95-96 and the stop button NC in series, then the start button NO, with a NO contact of the contactor itself in parallel. Press start, the coil pulls in, and that own contact keeps it on after you let go: self-holding.\n\nStop is NC on purpose: a broken wire stops the machine. Coils also need enough voltage: IEC 60947 requires a contactor to close anywhere between 85% and 110% of its rated coil voltage; below that, closing is not guaranteed.',
          ],
          why: [
            'The own contact in parallel with start takes over from the button once the coil pulls in: the coil keeps itself on. Stop is an NC contact, so a broken wire stops the machine instead of leaving it on.',
          ],
          simpler: [
            'Think of the button at a pedestrian crossing. You press it briefly and the waiting light stays on after you let go, because the circuit keeps itself switched on. The coil holds itself on in the same way, with a contact of its own.',
          ],
          ask: ['r2', 'r0', 'c1'],
        },
        {
          id: 'use',
          title: 'Using the schematic',
          teach: [
            'In practice: terminal X1:12 is terminal 12 on strip X1, so the drawing tells an electrician exactly where to measure. You read; a skilled person appointed under NEN 3140 measures (Safety on the floor and in the substation).\n\nThe usual failure is the same as on P&IDs: the cabinet was changed and the schematic in its door pocket was not. A sharp question: is the schematic in this cabinet the as-built revision?',
          ],
          why: [
            'A schematic tells an electrician exactly where to measure, but only if it matches the cabinet. If the cabinet was changed and the schematic was not, you measure in the wrong place.',
          ],
          simpler: [
            'Think of the stickers in a meter cupboard. After a renovation the circuits are wired differently, but the stickers were not replaced. Whoever trusts them switches off the wrong circuit. A schematic that does not match the cabinet is just as dangerous.',
          ],
          example: {
            kind: 'faded',
            text: 'Conveyor motor −M1 won’t start. Schematic page 4, control circuit at 24 V DC: −F2 (95-96) → −S0 stop (11-12) → −S1 start (13-14), with −Q1 (13-14) in parallel → coil −Q1 (A1-A2). The electrician measures, with the start button held: 24 V on −S0 terminals 11 and 12, 24 V on −S1 terminal 13, 0 V on terminal 14. The overload relay is not tripped.',
            ask: 'Where is the fault, and which parts of the chain are fine?',
            reveal: 'Voltage arrives at −S1 13 but not at 14 while start is held, so the start button’s NO contact does not close: a worn or broken button, or a loose wire on it.\n\nStop and overload are fine: both pass 24 V.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What electricians say: “Twenty-four on thirteen, nothing on fourteen with start held. It’s the button, not the contactor. Check the drawing’s as-built before I swap anything.”',
      recall: [
        {
          q: 'A contactor with a 24 V coil sometimes does not pull in. The electrician measures 19 V at the coil terminals. What is the right conclusion?',
          options: [
            'The coil is faulty, because a good coil measures the full 24 V at its terminals',
            'This is normal: the contactor needs just half of the coil voltage to pull in',
            'The stop button in the control circuit is open, so the coil is dead',
            'The coil voltage is too low for reliable closing: look for a voltage drop',
          ],
          answer: 'The coil voltage is too low for reliable closing: look for a voltage drop',
          why: 'A contactor needs a minimum coil voltage for enough force against the spring. Below that limit it pulls in unreliably, so 19 V on a 24 V coil is a signal to look for the voltage drop.',
        },
        {
          q: 'An auxiliary contact is numbered 21-22. What type is it?',
          options: [
            'Normally open: it closes when actuated',
            'A coil connection of the contactor or relay',
            'Normally closed: opens when actuated',
            'A main power contact for the motor current',
          ],
          answer: 'Normally closed: opens when actuated',
          why: 'Second digits 1-2 mean NC, 3-4 mean NO; the first digit just numbers the contact.',
        },
        {
          q: 'In a start–stop circuit, a NO contact of contactor −Q1 sits in parallel with the start button. What does it do?',
          options: [
            'It stops the motor when it overloads',
            'It keeps the coil on after start is let go',
            'It protects the stop button from wear and arcing',
            'It switches the main three-phase power to the motor',
          ],
          answer: 'It keeps the coil on after start is let go',
          why: 'That is the self-holding contact: once the coil pulls in, its own contact bridges the start button.',
        },
        {
          q: 'In a reference designation like =PUMP1+CAB1−Q1, what does the “+” part tell you?',
          options: ['Where the device is located', 'The type of device it is', 'The function the device serves', 'The terminal the wire lands on'],
          answer: 'Where the device is located',
          why: '“=” is function, “+” is location, “−” is the product, in IEC 81346.',
        },
        {
          q: 'An electrician looks in the cabinet for the real wires and terminals that belong to a fault. Which diagram does the electrician need for that?',
          options: [
            'A wiring diagram: it shows the real wires and terminals',
            'A circuit diagram: it shows with symbols how the wires work together',
            'A layout: it shows where the terminals and wires sit in the cabinet',
            'A parts list: it gives the devices with their order numbers',
          ],
          answer: 'A wiring diagram: it shows the real wires and terminals',
          why: 'Each kind of diagram answers its own question: how it works (circuit diagram), the real wires and terminals (wiring diagram) and the place in the cabinet (layout).',
        },
        {
          q: 'A schematic shows that terminal X1:12 must carry voltage. Who measures that in the cabinet?',
          options: [
            'Any engineer who can read the schematic',
            'The machine operator, because they know the cabinet best',
            'A skilled person appointed for it, under NEN 3140',
            'The supplier of the schematic, from their office',
          ],
          answer: 'A skilled person appointed for it, under NEN 3140',
          why: 'Measuring in a live cabinet can cause an electrical accident. Whoever reads the schematic knows where to measure, but does not measure for that reason: an appointed skilled person does.',
        },
      ],
      practice: [
        {
          q: 'Match each designation to the device.',
          kind: 'match',
          pairs: [
            ['−Q1', 'Contactor'],
            ['−M1', 'Motor'],
            ['−K1', 'Relay'],
            ['−S1', 'Push button'],
          ],
          why: 'Common letters: Q for the contactor, M for the motor, K for a relay and S for a push button.',
        },
        {
          q: 'Complete the sentence.',
          kind: 'gap',
          text: 'Stop is deliberately an ___ contact: a broken wire stops the machine.',
          accept: ['NC'],
          choices: ['NC', 'NO', 'coil', 'main'],
          why: 'A normally closed contact is closed at rest, so a broken wire acts like a pressed stop button.',
        },
      ],
      situation: {
        scene: 'At a food plant, a filler stops several times a week with “motor fault”. Each time an electrician spends an hour finding the cause, because, he says, “the drawings in the cabinet are useless”.',
        ask: 'What do you ask?',
        model: 'Is the schematic in that cabinet the as-built revision, or have changes been made since? If the drawings are wrong, every fault costs an hour of searching, and the fix is updating them, not faster electricians. Can we log the next five faults with where they were found on the drawing, and ask who owns updating the schematics after a modification?',
        rubric: [
          'Asks whether the cabinet schematic is as-built',
          'Links wrong drawings to long fault-finding time',
          'Proposes logging faults and naming an owner for drawing updates',
        ],
      },
      sayIt: 'Explain to a maintenance planner in 60 seconds how to read a contact number and a reference designation on an electrical schematic.',
      terms: [
        { term: 'Circuit diagram', def: 'A schematic that shows how a circuit works, with contacts drawn in rest (IEC 60617 symbols).' },
        { term: 'Reference designation', def: 'The code of a device under IEC 81346: “=” function, “+” location, “−” product, such as −Q1.' },
        { term: 'Normally open contact', def: 'A contact that closes when actuated; terminals ending in 3-4. Short: NO.' },
        { term: 'Normally closed contact', def: 'A contact that opens when actuated; terminals ending in 1-2. Short: NC.' },
        { term: 'Self-holding', def: 'A contactor’s own NO contact in parallel with start, keeping the coil on after start is released.' },
        { term: 'Cross-reference', def: 'The note under a coil that says on which page and column each of its contacts is drawn.' },
      ],
    },
    {
      id: 'eng.drawings.sis',
      gist: 'A process plant protects in layers; a safety function is sensor, logic and final element, and the SIL says how much risk reduction is needed.',
      title: 'Trips and safety functions on the drawings',
      pre: [
        {
          q: 'A trip on a tank has not operated once in three years. Why is that no proof that it still works?',
          options: [
            'A trip is designed for a single operation, so it may be used up',
            'The law requires a trip to operate at least once a year',
            'A dead sensor or a stuck valve stays hidden until the trip is needed',
            'Without trips, the alarm settings of the tank are probably wrong',
          ],
          answer: 'A dead sensor or a stuck valve stays hidden until the trip is needed',
          why: 'A trip waits silently, so a failed sensor or a stuck valve shows only when it is called on. A periodic proof test finds those hidden failures before the plant needs the trip.',
        },
      ],
      parts: [
        {
          id: 'layers',
          title: 'Layers of protection',
          teach: [
            'A process plant protects in layers: basic control (the DCS loops), alarms with an operator who responds, the safety instrumented system (SIS) with its own sensors, logic and valves, then mechanical relief such as a PSV.\n\nIEC 61511 is the standard for the SIS in process plants. On the P&ID its instruments often have their own tag series or marking; the legend sheet tells you which.',
          ],
          why: [
            'A layer can fail, so a plant protects itself in layers that work independently. A failing control loop or an operator who is too late does not become an accident right away.',
          ],
          simpler: [
            'Think of a castle with a moat, a wall and a tower. If the moat fails, the wall still holds. A plant protects itself in layers in the same way: control, alarm with an operator, a safety system and then a safety valve.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'sif',
          title: 'Sensor, logic, final element',
          teach: [
            'Each safety instrumented function (SIF) is sensor, logic and final element: LSHH 102 sees high-high level, the logic closes XV 103. Its SIL (safety integrity level) follows from the risk reduction needed; for rarely demanded functions: SIL 1 is a factor 10 to 100, each higher level a factor 10 more.\n\nThe factor is 1/PFD, the average probability of failure on demand. A HAZOP (a structured what-if review) finds hazards; a LOPA (layer of protection analysis) sets the target. A SIF usually has its own sensor.',
          ],
          why: [
            'A trip is a chain of sensor, logic and valve, and as strong as its weakest link. That is why the whole chain gets a SIL: the failure probability of the sum, not of the valve alone.',
          ],
          simpler: [
            'Think of a sprinkler head with a small glass bulb. The bulb feels the heat, bursts and the water flows. Sensing, deciding and acting all sit in the small thing itself. In a safety function they are a sensor, a logic and a valve.',
          ],
          ask: ['r0', 'c1'],
        },
        {
          id: 'ce',
          title: 'The cause and effect matrix',
          teach: [
            'The cause and effect matrix (C&E) shows all trips on one sheet. Rows are causes, the trip initiators such as LSHH 102 or PSHH 205; columns are effects, such as close XV 103 or stop P-101. An X where they cross means that cause triggers that effect.\n\nRead a row to see everything one trip does; read a column to see everything that stops one pump.',
          ],
          why: [
            'A trip with many causes and effects cannot be overseen in text. The matrix puts them in rows and columns, so you see what one cause stops or what makes one pump stop.',
          ],
          simpler: [
            'Think of a school timetable. The rows hold the classes and the columns the lessons. A cross says where something coincides. An X in a matrix likewise says which cause has which effect.',
          ],
          ask: ['r2'],
        },
        {
          id: 'failsafe',
          title: 'Fail-safe and proof test',
          teach: [
            'Fail-safe: trip valves are drawn with a fail position, FC (fail closed), FO (fail open) or FL (fail last), per ISA 5.1. Trips usually work de-energise-to-trip, so a power or air failure also drives the valve to safe.\n\nA proof test is the periodic test that a SIF really works, for example yearly, with the sensor driven to its trip point and the valve seen to move. Any bypass during the test is logged and removed.',
          ],
          why: [
            'A trip must work when everything fails, so a loss of power or air must drive to the same state as a trip. That is why a spring pushes the valve to safe and you trip by removing the signal.',
          ],
          simpler: [
            'Think of the brake of a lift. A spring presses the brake shut and only power holds it open. If the power fails, the lift stays put. A trip valve likewise falls to the safe position on loss of air or signal.',
          ],
          ask: ['r3'],
        },
        {
          id: 'failure',
          title: 'How trips fail',
          teach: [
            'Failure modes: a trip bypassed for start-up and forgotten; false trips that teach operators to bypass; a trip setpoint changed in the DCS without review; a C&E matrix not updated after a change, so it no longer matches the logic.\n\nA bypass is extra dangerous here, because it switches a trip off.\n\nAny change to a trip goes through management of change (MOC): a formal review before it goes live. A sharp question: which trips are bypassed right now, since when, and is the C&E matrix as-built?',
          ],
          why: [
            'A trip rarely fails through technology, more often through what changes around it: a bypass, a trip setpoint or a matrix that was not updated. That is why every change goes through a review and the drawing stays as-built.',
          ],
          simpler: [
            'Think of a warning light in a car with a piece of tape on it because it stays on. The problem is not gone, only no longer visible. It is the same with a bypassed trip that nobody tracks any more.',
          ],
          example: {
            kind: 'faded',
            text: 'Tank T-101’s overfill trip LSHH 102 is a single level switch. Last year it tripped 6 times, all false: the switch was fouled. Each false trip stops the plant for 3 hours at 12 tonnes per hour: 216 tonnes of lost output in all. The team proposes three level transmitters with 2oo3 voting.',
            ask: 'Does 2oo3 solve this problem, and does it make the trip weaker?',
            reveal: 'It solves it and does not make the trip weaker: one fouled transmitter no longer stops the plant, and if one fails dangerously the other two still trip.\n\nThe 216 tonnes of false downtime go away. The change itself is still a change to a trip, though, and needs care.',
          },
          ask: ['r1'],
        },
      ],
      said: 'What engineers say: “That high-high has tripped us six times for nothing. Fine, go two-out-of-three, but it goes through MOC and the C&E gets updated the same day.”',
      recall: [
        {
          q: 'A safety function must go from SIL 1 to SIL 2. What does that mean for the risk the function must remove?',
          options: [
            'The function must act faster, so its response time has to get shorter and shorter',
            'The operator gets more time to limit the risk before the function has to act',
            'The function needs a second valve, because a higher level adds one more valve',
            'It must remove ten times more risk, so it may fail on demand ten times less often',
          ],
          answer: 'It must remove ten times more risk, so it may fail on demand ten times less often',
          why: 'The SIL follows from the risk reduction needed: 1 divided by the probability of failure on demand. A higher SIL therefore needs a smaller failure probability, for example with better sensors, extra redundancy or more testing.',
        },
        {
          q: 'The team wants to replace the single level switch of a trip with three transmitters on 2oo3 voting. What must happen before the change goes live?',
          options: [
            'An MOC review, with the SIL, P&ID, C&E matrix and proof test updated',
            'A note to the operators, since a safer trip needs no review',
            'The P&ID is redrawn, and the C&E matrix is left for the next HAZOP',
            'The old switch is bypassed in the DCS until the new ones are proven',
          ],
          answer: 'An MOC review, with the SIL, P&ID, C&E matrix and proof test updated',
          why: 'A change to a trip goes through management of change: the SIL verification is recalculated, the P&ID, C&E matrix and proof test procedure are updated, and the trip is tested before start-up. A forgotten bypass is a failure mode, not a step.',
        },
        {
          q: 'In a cause and effect matrix, there is an X where row PSHH 205 meets column “stop P-101”. What does it mean?',
          options: [
            'P-101 trips PSHH 205 when it stops',
            'When PSHH 205 trips, P-101 stops',
            'PSHH 205 is bypassed during start-up',
            'P-101 has no trip of its own',
          ],
          answer: 'When PSHH 205 trips, P-101 stops',
          why: 'Rows are causes, columns are effects; the X links them.',
        },
        {
          q: 'A trip valve on the P&ID is marked FC. What happens when it loses air or signal?',
          options: [
            'It stays where it was',
            'It opens, because a trip valve must relieve pressure',
            'It closes',
            'It opens or closes, depending on the last signal from the DCS',
          ],
          answer: 'It closes',
          why: 'FC means fail closed: on loss of air or signal the spring drives it shut.',
        },
        {
          q: 'An operator does not respond to a high-level alarm. Which layer steps in next?',
          options: [
            'The basic control in the DCS, working on its own again',
            'The safety instrumented system, with its own sensors and valve',
            'The safety valve (PSV), as the mechanical last resort',
            'A second alarm that goes to another operator',
          ],
          answer: 'The safety instrumented system, with its own sensors and valve',
          why: 'The layers step in in order: control, alarm with an operator, the SIS, then mechanical relief. The SIS is the first layer that does not depend on a person.',
        },
      ],
      practice: [
        {
          q: 'Put the layers of protection in the order they step in, from first to last.',
          kind: 'order',
          items: [
            'Basic control (the DCS loops)',
            'Alarm with an operator who responds',
            'Safety instrumented system (SIS)',
            'Mechanical relief, such as a safety valve',
          ],
          why: 'First the DCS controls, then the alarm comes, then the SIS steps in and last the mechanics relieve.',
        },
        {
          q: 'Match each term to what it is.',
          kind: 'match',
          pairs: [
            ['SIF', 'A protection function of sensor, logic and final element'],
            ['HAZOP', 'A structured what-if review that finds hazards'],
            ['LOPA', 'Sets how much risk reduction is needed'],
            ['PFD', 'The average probability of failure on demand'],
          ],
          why: 'A SIF is the chain sensor-logic-final element. HAZOP finds hazards, LOPA sets the target and PFD is the failure probability on demand.',
        },
      ],
      situation: {
        scene: 'At a chemicals client, the shift log shows that a high-pressure trip on a reactor has been in bypass for “start-up” for five weeks. Production says it keeps tripping falsely and they can’t afford the stops.',
        ask: 'What do you ask and propose?',
        model: 'Who approved this bypass, is it on the register, and what compensates for it now: extra rounds, a manual watch? Five weeks is not start-up. The false trips are a real cost, so let’s fix their cause, whether a sensor, its setpoint or voting, through MOC, and get the trip back in service. I’d escalate today to the plant manager and the process safety engineer.',
        rubric: [
          'Asks about approval, the register and compensating measures',
          'Treats the false trips as a cause to fix, not a reason to bypass',
          'Escalates to plant management and process safety',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds how to read a cause and effect matrix, and why a bypassed trip is a management issue.',
      terms: [
        { term: 'Safety instrumented system', def: 'The separate sensors, logic and valves that bring a process to a safe state when control fails (IEC 61511). Short: SIS.' },
        { term: 'Safety instrumented function', def: 'One protective function of the SIS: sensor, logic and final element, with its own SIL. Short: SIF.' },
        { term: 'Cause and effect matrix', def: 'A table with trip causes as rows and effects as columns; an X means that cause triggers that effect. Short: C&E.' },
        { term: 'Fail position', def: 'Where a valve goes on loss of air or signal: FC fail closed, FO fail open, FL fail last.' },
        { term: 'Proof test', def: 'A periodic test that a safety function really works, from sensor to valve.' },
      ],
    },
    // Topic: Control loops and PID
    {
      id: 'eng.drawings.loop',
      gist: 'A control loop measures, compares with the setpoint and corrects; SP, PV and OP together show whether the loop can still cope.',
      figure: 'eng.drawings.loop',
      title: 'The control loop',
      pre: [
        {
          q: 'A dishwasher runs a fixed 90-minute program without measuring how clean the dishes are. What kind of control is that?',
          options: ['Closed loop', 'Open loop', 'Cascade control', 'PID control'],
          answer: 'Open loop',
          why: 'Nothing measures the result, so nothing corrects when the dishes are dirtier than usual.',
        },
      ],
      parts: [
        {
          id: 'parts',
          title: 'The parts of a control loop',
          teach: [
            'Every control loop has four parts. A sensor measures the process value (PV), say 72.4 °C. The controller compares it with the setpoint (SP), the target, say 75 °C, and computes the error: SP − PV = 2.6 °C.\n\nAn actuator, the part that acts, for example a steam valve, changes the process. What the controller sends it is the output (OP), 0 to 100%. And the process responds, with some delay.',
          ],
          why: [
            'A control loop closes a circle: measure, compare, act. The error SP − PV is all the controller needs to know what to do, and the process reacts with a delay.',
          ],
          simpler: [
            'Think of the thermostat at home. A sensor measures the room temperature, the thermostat compares it with what you have set, and the boiler works harder or softer. The house then warms up slowly. The four parts of a control loop work together in the same way.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'feedback',
          title: 'Feedback or not',
          teach: [
            'Closed loop means feedback: measure, compare, correct, and again, many times a second.\n\nOpen loop means no measurement of the result: a timer, a fixed valve position, a recipe that says “heat for 10 minutes”. Open loop can’t correct for disturbances, outside changes such as colder product or lower steam pressure.',
          ],
          why: [
            'Only a measured result can be fed back. With open control nothing knows whether the result is right, so a disturbance from outside goes unnoticed and uncorrected.',
          ],
          simpler: [
            'Think of a tightrope walker. With open eyes you notice straight away that you lean and correct. Working through a fixed routine blindfold leaves a side wind unnoticed. The former is feedback, the latter open control.',
          ],
          ask: ['r2'],
        },
        {
          id: 'faceplate',
          title: 'Reading SP, PV and OP',
          teach: [
            'Every controller faceplate, its small window on the control screen, shows three numbers: SP, PV and OP. Together they tell the story.\n\nPV below SP with OP at 100%: the actuator is saturated, fully open, and the loop can’t do more; the valve is too small or the steam supply is low. OP at 0% and PV still above SP: the disturbance is bigger than the actuator can handle.',
          ],
          why: [
            'SP, PV and OP together show whether the controller can do what it asks. If OP is at a limit while PV is off SP, the cause is the actuator or the process, not the controller.',
          ],
          simpler: [
            'Think of a sports watch that shows your target, your current heart rate and your effort. If you are far below your target while already at maximum effort, trying harder does not help. SP, PV and OP tell the story of a loop together in the same way.',
          ],
          ask: ['r1'],
        },
        {
          id: 'modes',
          title: 'Controller modes',
          teach: [
            'Modes: AUTO, the controller acts. MAN (manual), the operator sets the output by hand. CAS (cascade), the setpoint comes from another controller.\n\nSurveys since the 1990s keep finding that only about a third of loops perform well, and that many run in manual. “How many loops run in manual, and why?” is a question that gets an engineer’s attention.',
          ],
          why: [
            'The mode says who sets the output: the controller, the operator or another controller. If a loop is in manual, nothing corrects disturbances any more, so many loops in manual means much unguarded process.',
          ],
          simpler: [
            'Think of a camera with an automatic and a manual mode. In automatic mode the camera picks the shutter time itself. In manual mode you do that, and nobody adjusts any more when the light changes. A controller in manual is like that.',
          ],
          ask: ['r3'],
        },
        {
          id: 'delays',
          title: 'Delays in the process',
          teach: [
            'The delay matters. Dead time is the time before the PV starts to move at all; lag is how slowly it then follows. The longer the delays, the gentler the controller must be, or the loop swings.\n\nIn the figure you can try it: a tank level with a valve, a controller in Hand, P or PI, and a disturbance on the outlet. A sharp question on any loop: what happens to the PV when someone opens a valve downstream?',
          ],
          why: [
            'A correction only works after the dead time and then slowly through the lag. If the controller corrects too hard meanwhile, it overshoots and has to go back: the loop swings.',
          ],
          simpler: [
            'Think of a shower with a long pipe. If you turn the tap warmer, nothing happens for a while, and only then does the water change. Whoever keeps turning meanwhile will scald soon after. A controller that corrects too hard with a delay does the same.',
          ],
          example: {
            kind: 'worked',
            text: 'A milk pasteuriser must hold product at 72 °C for 15 seconds. TT 401, the temperature transmitter, reads 71.2 °C. TIC 401, the controller, has a setpoint of 72.5 °C, so the error is 1.3 °C. The output rises from 45% to 58%, hot-water valve TV 401 opens further, and in about 40 seconds the temperature reaches 72.5.\n\nSeparately, if the temperature drops below 72.0 °C, a divert valve sends the milk back to the balance tank. That is a food safety function, independent of the control loop.',
          },
          ask: ['r4', 'c1'],
        },
      ],
      said: 'What engineers say: “That loop’s been in manual at forty percent for months. Nobody trusts it in auto, so the operators just babysit it.”',
      recall: [
        {
          q: 'The setpoint is 80 °C and the process value is 76.5 °C. What is the error (SP − PV), in °C?',
          number: 3.5,
          tolerance: 0.05,
          unit: '°C',
          hint: 'Subtract the measured value from the target value.',
          why: 'Error = SP − PV = 80 − 76.5 = 3.5 °C.',
        },
        {
          q: 'PV sits well below SP and the output is stuck at 100%. What does that tell you?',
          options: [
            'The controller needs retuning with a higher gain and faster integral',
            'The sensor is broken for sure',
            'The setpoint is wrong',
            'The actuator is saturated: the loop can’t push harder',
          ],
          answer: 'The actuator is saturated: the loop can’t push harder',
          why: 'The controller is asking for everything it has; the limit is the valve or the supply.',
        },
        {
          q: 'Which of these is open-loop control?',
          options: [
            'A thermostat measuring the temperature and switching the heating',
            'A cruise control in a car',
            'A level controller holding a tank at 60%',
            'A timer running a pump for 10 minutes',
          ],
          answer: 'A timer running a pump for 10 minutes',
          why: 'The timer doesn’t measure the result, so it can’t correct.',
        },
        {
          q: 'What does MAN mode mean on a controller?',
          options: [
            'The operator sets the output directly',
            'The controller runs on maximum gain',
            'The setpoint comes from another controller',
            'The loop is shut down',
          ],
          answer: 'The operator sets the output directly',
          why: 'In manual, the controller stops acting and the operator holds the valve position.',
        },
        {
          q: 'A loop with a long delay keeps swinging after each correction. Which change fits best?',
          options: [
            'A more aggressive controller that removes the error faster',
            'A gentler controller that corrects less hard and less fast',
            'A lower setpoint, so the error gets smaller',
            'The loop in manual, so the delay disappears',
          ],
          answer: 'A gentler controller that corrects less hard and less fast',
          why: 'A correction only works after the delay. If the controller keeps correcting hard in the meantime, it stacks its own corrections and overshoots. Correcting gently lets the effect arrive first.',
        },
      ],
      practice: [
        {
          q: 'Put the path of the signal through a control loop in order.',
          kind: 'order',
          items: [
            'The sensor measures the process value (PV)',
            'The controller compares PV with the setpoint',
            'The controller sends an output (OP) to the actuator',
            'The process reacts, with a delay',
          ],
          why: 'First measure, then compare, then act through the output, and then the process reacts, after which the sensor measures again.',
        },
        {
          q: 'Match each term to what it is.',
          kind: 'match',
          pairs: [
            ['Dead time', 'The time before the PV starts to move'],
            ['Lag', 'How slowly the PV follows after that'],
            ['Disturbance', 'A change from outside, such as colder product'],
            ['Setpoint', 'The target for the process value'],
          ],
          why: 'Dead time is the wait, lag the slow following, a disturbance comes from outside and the setpoint is the target.',
        },
      ],
      situation: {
        scene: 'You’re at a client with a spray dryer, which turns a liquid into powder with hot air. Operators complain that the outlet temperature swings, which affects product moisture. On the DCS you see that TIC 210 is in MAN at 40% output.',
        ask: 'What do you ask?',
        model: 'Why is this loop in manual, and since when? If it was put in manual because it oscillated in auto, the cause might be the tuning or a sticky valve, and that’s fixable. As long as it’s in manual, every change in feed or weather is corrected by hand, so the swings make sense. Who could look at it with the operators this week?',
        rubric: [
          'Notices the loop is in manual and asks why',
          'Links manual mode to the swings in temperature',
          'Proposes getting a control engineer to look at tuning or valve',
        ],
      },
      sayIt: 'Explain to an operator in 60 seconds what SP, PV and OP mean on a controller faceplate.',
      terms: [
        { term: 'Setpoint (SP)', def: 'The value the controller is trying to reach.' },
        { term: 'Process value (PV)', def: 'The measured actual value.' },
        { term: 'Output (OP)', def: 'What the controller sends to the actuator, 0 to 100%.' },
        { term: 'Error', def: 'Setpoint minus process value: how far the process is from its target.' },
        { term: 'Closed loop', def: 'Control with feedback: measure, compare, correct, repeat.' },
        { term: 'Open loop', def: 'Control without measuring the result, such as a timer; it can’t correct disturbances.' },
      ],
    },
    {
      id: 'eng.drawings.pid_control',
      gist: 'P reacts to the error, I removes the lasting error but can overshoot, D brakes; most industrial loops run PI.',
      title: 'PID control intuition',
      pre: [
        {
          q: 'A controller has only P action (it reacts in proportion to the error), no I. Where does the process value settle after a disturbance?',
          options: [
            'At the setpoint, because P keeps correcting until the error is zero',
            'Slightly away from the setpoint: an offset',
            'It oscillates around the setpoint and does not settle',
            'Far from the setpoint: P cannot correct a disturbance',
          ],
          answer: 'Slightly away from the setpoint: an offset',
          why: 'P needs an error to produce output, so a small error always remains.',
        },
      ],
      parts: [
        {
          id: 'p',
          title: 'P: reacting in proportion',
          teach: [
            'A PID controller combines three actions, P, I, D. Each looks at the error, the gap between setpoint and process value, in its own way.\n\nP (proportional): the output changes in proportion to the current error. The gain sets how much: the change in output is the gain times the change in error. More gain means a stronger, faster reaction.',
          ],
          why: [
            'P pushes in proportion to the error: more gain is a stronger push. Push too strongly and the value overshoots the setpoint and the controller must push back.',
          ],
          simpler: [
            'Think of a rubber band you pull on. The further you stretch it, the harder it pulls back. P works like that: the bigger the error, the bigger the output. The gain decides how stiff the band is.',
          ],
          ask: ['r0'],
        },
        {
          id: 'offset',
          title: 'I removes the offset',
          teach: [
            'Pure P leaves an offset: a steady error that never goes away, because P needs some error to produce output. Too much gain makes the loop oscillate, swing up and down.\n\nI (integral): adds up the error over time and keeps pushing until the error is zero. It removes the offset. Too much I gives overshoot, the value shooting past the setpoint, and slow swinging.',
          ],
          why: [
            'P needs some error to give output, so a lasting error remains. I adds up the error over time and keeps pushing until it is zero, but too much I overshoots.',
          ],
          simpler: [
            'Think of the float in a cistern. The float valve closes only when the water is almost at level, so while water is being used a small shortfall remains. A patient hand that keeps opening the valve a little further until the shortfall is gone does what I does.',
          ],
          ask: ['r1'],
        },
        {
          id: 'windup',
          title: 'Windup and D',
          teach: [
            'Integral windup: if the actuator sits at its limit for a long time, the I term keeps growing, and the loop overshoots badly afterwards. Modern controllers have anti-windup that stops the growth.\n\nD (derivative): reacts to how fast the error is changing, so it brakes before overshoot. It’s sensitive to noise on the measurement, so most industrial loops run PI, with D switched off.',
          ],
          why: [
            'If the actuator is at its limit, I cannot remove the error and keeps growing. At the turn that built-up value pushes the loop past the setpoint. D brakes ahead, but also amplifies noise.',
          ],
          simpler: [
            'Think of a jammed door that you push harder and harder against. It does not move, so your force keeps growing. When the door finally gives way, you fall through. That is windup: the built-up force overshoots when the blockage is gone.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'trend',
          title: 'Behaviour on a trend',
          teach: [
            'On a trend: a sluggish loop crawls to setpoint over minutes without overshoot. An aggressive loop overshoots and then swings, slowly dying out. An unstable loop swings bigger and bigger.\n\nBut oscillation isn’t always tuning: a sticking valve (stiction, from static friction) gives a sawtooth on the output and square-ish steps in the process value. Check the valve before you retune.',
          ],
          why: [
            'Each behaviour on a trend has a cause: tuning that is too slow, too aggressive or unstable, or a valve that sticks. A sawtooth and block steps point at the valve, not at the tuning.',
          ],
          simpler: [
            'Think of a child on a swing. A soft push gives a calm movement. Pushing too hard makes the swing overshoot and then die out. Push at the wrong moment and it swings higher and higher. Sluggish, aggressive and unstable loops look like that.',
          ],
          example: {
            kind: 'worked',
            text: 'A PI level loop on a buffer tank, setpoint 60%. The trend shows the level swinging between 52 and 68% every 4 minutes, with the output swinging between 20 and 80%.\n\nThe control engineer puts the loop in manual at 50%: the swinging stops, so the loop itself causes it. Next, valve test: step the output from 50 to 51%, nothing moves; to 53%, the valve jumps.\n\nThe fix is the valve (packing, the seal around the valve stem, and the positioner, which sets the valve to the controller’s signal), not new tuning.',
          },
          ask: ['r2', 'r3', 'c1'],
        },
        {
          id: 'tuning',
          title: 'Choosing a tuning',
          teach: [
            'Tuning is choosing the gain and the integral time. Engineers argue about methods: the classic Ziegler-Nichols rules aim for each swing to be a quarter of the one before, which is aggressive. Many process plants now prefer lambda tuning, where you choose how fast the loop should settle.\n\nIn practice many loops still run on factory defaults. A sharp question: when was this loop last tuned, and was the valve tested first?',
          ],
          why: [
            'Tuning chooses how hard and how fast the controller reacts. Ziegler-Nichols finds the edge of stability, lambda tuning picks the desired speed itself. A valve that works badly makes any tuning worthless.',
          ],
          simpler: [
            'Think of tuning a guitar. You turn a peg until the note is right. A guitar with a broken string cannot be tuned properly, however long you turn. In the same way the valve must work before you tune a loop again.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Before you touch the tuning, put it in manual and step the valve. Very often it’s a sticky valve, not the PID.”',
      recall: [
        {
          q: 'A P-only controller has a gain of 2. The error increases by 5% (of the measuring range). By how many % does the output change?',
          number: 10,
          tolerance: 0.1,
          unit: '%',
          hint: 'With P only, the output change is the gain times the change in error.',
          why: 'Output change = gain × error change = 2 × 5 = 10%.',
        },
        {
          q: 'Which part of PID removes the steady offset?',
          options: ['P', 'D', 'I', 'The setpoint ramp'],
          answer: 'I',
          why: 'The integral keeps pushing as long as any error remains.',
        },
        {
          q: 'The process value swings with ever larger amplitude. What is most likely?',
          options: [
            'The loop is too sluggish and needs a lot more gain to catch up',
            'The loop is unstable: gain or integral action is too high',
            'Integral action is missing: that gives a permanent offset',
            'The measurement is constantly off from the actual value',
          ],
          answer: 'The loop is unstable: gain or integral action is too high',
          why: 'Growing swings mean the loop over-reacts to its own corrections.',
        },
        {
          q: 'The output shows a sawtooth and the process value moves in square steps. What do you suspect?',
          options: ['A sticking valve (stiction)', 'Too little integral action', 'Noise on the sensor', 'A setpoint that is too high'],
          answer: 'A sticking valve (stiction)',
          why: 'The output builds up until the valve breaks free and jumps; then it repeats.',
        },
        {
          q: 'Why do many industrial loops run as PI, with D off?',
          options: [
            'D removes the lasting error, and these loops do not have such an error',
            'D works in these loops in manual but not in automatic mode',
            'D reacts to the speed of change, so it amplifies measurement noise',
            'D makes these loops overshoot, and operators do not want that',
          ],
          answer: 'D reacts to the speed of change, so it amplifies measurement noise',
          why: 'D looks at the slope of the error. Noise on the measurement has a lot of slope, so D turns it into big output jumps. That makes a restless valve, and that is why D is often off.',
        },
        {
          q: 'Many process plants choose lambda tuning. What do you choose yourself with it?',
          options: [
            'How large the ultimate gain of the loop is',
            'How large the lasting error of the loop may be',
            'How fast the loop should settle',
            'How long the dead time of the valve may be',
          ],
          answer: 'How fast the loop should settle',
          why: 'With lambda tuning you choose λ, the desired settling time, yourself. The rest follows from the process: the faster you choose, the harder the controller must react.',
        },
      ],
      practice: [
        {
          q: 'Match each term to what it does.',
          kind: 'match',
          pairs: [
            ['P', 'Reacts to the current error'],
            ['I', 'Adds up the error over time'],
            ['D', 'Reacts to how fast the error changes'],
            ['Anti-windup', 'Stops the I term growing at the limit'],
          ],
          why: 'P looks at now, I at the past, D at the change and anti-windup keeps I in check when the actuator is stuck.',
        },
        {
          q: 'Which pictures on a trend point to a loop that is too aggressive or unstable? Select all that apply.',
          kind: 'all',
          options: [
            'The value crawls to the setpoint over minutes',
            'The output shows a sawtooth',
            'The value overshoots and swings out slowly',
            'The PV swings with a growing amplitude',
          ],
          answers: ['The value overshoots and swings out slowly', 'The PV swings with a growing amplitude'],
          why: 'Overshooting with dying swings is aggressive, growing swings are unstable. Crawling is sluggish and a sawtooth points to a valve that sticks.',
        },
      ],
      situation: {
        scene: 'You’re at a chemicals client. An operator says: “The steam pressure loop is bad, it’s always swinging. Someone should retune it.” The control engineer is on holiday for two weeks.',
        ask: 'What do you ask or suggest?',
        model: 'Has anyone tried it in manual for a few minutes: does the swinging stop? If it does, the loop causes it, and the next check is whether the valve moves smoothly with small output steps. If it keeps swinging in manual, the cause is upstream, a disturbance, and retuning won’t help. Either way, let’s collect that before the engineer is back.',
        rubric: [
          'Proposes the manual test to see if the loop causes the swing',
          'Mentions checking the valve for stiction',
          'Separates a loop problem from an upstream disturbance',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds what P, I and D each do, in plain words.',
      terms: [
        { term: 'P, I, D', def: 'Proportional (react to error), integral (remove offset), derivative (brake on fast change).' },
        { term: 'Gain', def: 'How strongly the output reacts to the error: gain 2 turns a 5% error into 10% output.' },
        { term: 'Offset', def: 'A steady error that remains with P-only control.' },
        { term: 'Overshoot', def: 'The process value going past the setpoint before settling.' },
        { term: 'Integral windup', def: 'The integral growing while the actuator is at its limit, causing a big overshoot afterwards.' },
        { term: 'Stiction', def: 'A valve that sticks and then jumps, causing oscillation.' },
      ],
    },
    {
      id: 'eng.drawings.tuning',
      gist: 'A step test gives process gain, dead time and time constant; lambda tuning: choose λ, then Kc = τ / (Kp × (λ + θ)).',
      title: 'Tuning a loop: bump test and tuning rules',
      pre: [
        {
          q: 'A control engineer wants to tune a temperature loop properly. What does she do first, after checking the valve?',
          options: [
            'Copy the settings from a similar loop elsewhere',
            'Raise the gain until the operators start to complain',
            'Shorten the integral time until the loop is calm',
            'Step the output in manual and record the PV',
          ],
          answer: 'Step the output in manual and record the PV',
          why: 'That bump test gives the process gain, dead time and time constant that the tuning rules need.',
        },
      ],
      parts: [
        {
          id: 'bump',
          title: 'The bump test',
          teach: [
            'Tuning starts with a bump test: the loop in manual, the output stepped by a few percent, the PV recorded. Three numbers come out. Process gain: the PV change divided by the output change, both in % of range. Dead time: until the PV starts to move. Time constant: from then until it has made 63% of its final change.',
          ],
          why: [
            'You put the loop in manual so the controller does not correct along: then you see purely how the process reacts to a step. That reaction gives the gain, the dead time and the time constant.',
          ],
          simpler: [
            'Think of knocking on a wall to hear how hollow it is. You give a short tap and listen to what comes back. A bump test is such a tap on the process: you move the output a little and watch how the PV answers.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'lambda',
          title: 'Lambda tuning',
          teach: [
            'Lambda tuning for a PI controller: you choose λ (lambda), how fast the loop should settle, often one to three time constants and never shorter than the dead time.\n\nThen the controller gain is Kc = τ / (Kp × (λ + θ)), with τ the time constant, Kp the process gain and θ the dead time. The integral time Ti equals τ. A loop tuned this way finishes a setpoint change in about 4λ, without overshoot. Level loops on tanks need other formulas.',
          ],
          why: [
            'The controller takes over from the process behaviour: a larger λ gives less gain and so a slower, calmer loop. That way you decide how fast the loop settles, without overshoot.',
          ],
          simpler: [
            'Think of heating a pan of milk. You choose how fast it should get hot. On low heat it takes longer but hardly boils over; on high heat it is quick but needs watching. With lambda tuning you likewise choose how fast the loop settles, and the rest follows.',
          ],
          ask: ['r1'],
        },
        {
          id: 'zn',
          title: 'Ziegler-Nichols',
          teach: [
            'Ziegler–Nichols (1942) works differently: raise a P-only gain until the loop swings steadily. That ultimate gain is Ku, the swing period Pu. For PI: Kc = 0.45 × Ku and Ti = Pu / 1.2.\n\nThe settings aim for each swing to be a quarter of the last: fast, but with overshoot. And driving a live plant into steady oscillation is risky. Many practitioners call it a poor choice for production processes; it remains useful history.',
          ],
          why: [
            'Ziegler-Nichols finds the edge of stability and takes a fixed share of it. So you must let the loop swing, and the settings it picks then let the loop overshoot.',
          ],
          simpler: [
            'Think of a diving board where you bounce until it keeps bouncing along. That is how you find the limit: just barely steady bouncing. Ziegler-Nichols does that with a controller. In a running plant you would rather not look for such a limit.',
          ],
          ask: ['r3'],
        },
        {
          id: 'units',
          title: 'The units trap',
          teach: [
            'The units trap. Some controllers take a proportional band instead of a gain: PB = 100 / Kc, in %, so gain 2 is a band of 50%. The integral can be set as minutes, seconds, or repeats per minute, which is 1 / Ti.\n\nCopying settings between two DCS brands without converting is a classic mistake, as is mixing up PID forms (ideal, series, parallel) once D is used.',
          ],
          why: [
            'Brands write the same setting differently: band or gain, minutes or seconds. If you copy the number without the unit, the loop gets a gain or time far from the intended one.',
          ],
          simpler: [
            'Think of a recipe from abroad with an oven temperature in Fahrenheit. Read the number as Celsius and the oven ends up far too hot. The same number means something else in another unit, also on a controller from another brand.',
          ],
          ask: ['r2'],
        },
        {
          id: 'experts',
          title: 'What experts argue about',
          teach: [
            'What experts argue about: tune for setpoint changes or for disturbances, which most process loops mainly face; tight control or smooth control.\n\nMost DCSs offer an autotuner that does the bump test for you, but it still needs a working valve and a steady process during the test. A sharp question: which bump test was this tuning based on, and how fast does this loop need to be?',
          ],
          why: [
            'An autotuner automates the bump test, not the judgement. If the valve sticks or the process moves during the test, it measures noise and neatly works out wrong settings from it.',
          ],
          simpler: [
            'Think of an autopilot on a boat. It holds the course, but only if the rudder moves freely and the wind does not just drop. An autotuner is such an aid: it takes over the work, not the judgement about the conditions.',
          ],
          example: {
            kind: 'faded',
            text: 'A temperature loop, range 0–150 °C. Bump test in manual: output from 40 to 45%. The temperature starts to move after 20 seconds and settles 7.5 °C higher: 5% of range, so the process gain is 1.0. After 80 seconds it had made 63% of that rise, so the time constant is 60 seconds. The engineer chooses λ = 60 seconds for a calm loop and enters Kc = 0.75 and Ti = 60 s.',
            ask: 'Does this fit a calm loop, and what do you expect from a setpoint change?',
            reveal: 'Yes: Kc = 60 / (1.0 × (60 + 20)) = 0.75 and Ti equals τ. A setpoint change settles in about 240 seconds, without overshoot.\n\nIf the engineer wants it faster, a smaller λ is chosen, but never shorter than the dead time of 20 seconds.',
          },
          ask: ['r4', 'c1'],
        },
      ],
      said: 'What control engineers say: “Give me a clean bump first. Without gain, dead time and tau, any tuning is a guess with decimals.”',
      recall: [
        {
          q: 'Why do you do a bump test with the loop in manual and not in automatic?',
          options: [
            'In automatic the output cannot be changed by hand during a test',
            'In manual the PV measurement is more accurate than in automatic mode',
            'In automatic a bump test takes too long for the operators on shift',
            'In automatic the controller corrects along and hides the process reaction',
          ],
          answer: 'In automatic the controller corrects along and hides the process reaction',
          why: 'A bump test measures how the process itself reacts to an output step. If the controller corrects along, you measure a mix of process and controller, and gain and times are wrong.',
        },
        {
          q: 'An engineer retunes a PI loop by lambda tuning and raises λ, with the process numbers unchanged. What happens?',
          options: [
            'Kc rises and the loop settles faster',
            'Kc falls and the loop settles slower',
            'Kc stays the same and the loop settles slower',
            'Kc falls, but the loop settles faster',
          ],
          answer: 'Kc falls and the loop settles slower',
          why: 'Kc = τ / (Kp × (λ + θ)): a larger λ makes Kc smaller, and the loop settles in about 4λ, so slower. Ti stays equal to τ.',
        },
        {
          q: 'Someone copies the settings of a controller from one DCS brand into another, without converting. What can go wrong?',
          options: [
            'One brand uses a gain, the other a proportional band, so the same number means something else',
            'The controller does not take over the settings because the brands do not work together',
            'The dead time of the process changes because the new DCS brand reacts differently',
            'The sensor measures a different process value because the DCS brand is different',
          ],
          answer: 'One brand uses a gain, the other a proportional band, so the same number means something else',
          why: 'One brand writes the setting as a gain, another as a proportional band, and times in minutes, seconds or repeats per minute. The same number then gives a very different loop.',
        },
        {
          q: 'What is the main caveat of the Ziegler–Nichols ultimate gain method on a running plant?',
          options: [
            'It forces steady swinging and gives aggressive settings',
            'It is meant for level loops, such as those on buffer tanks',
            'It needs a full dynamic model of the whole plant before use',
            'It ignores the process gain of the loop entirely, unlike lambda',
          ],
          answer: 'It forces steady swinging and gives aggressive settings',
          why: 'Finding Ku means making the loop oscillate on purpose, and the rules aim for quarter-amplitude decay, which overshoots.',
        },
        {
          q: 'A DCS autotuner does the bump test for you. What does it still need to give good settings?',
          options: [
            'A working valve and a steady process during the test',
            'The settings of a comparable loop in another plant',
            'An operator who adjusts the output by hand during the test',
            'A gain high enough to make the loop swing',
          ],
          answer: 'A working valve and a steady process during the test',
          why: 'The autotuner automates the test, not the judgement. If the valve sticks or the process moves during the test, it measures that too and works out tidy but wrong settings from it.',
        },
      ],
      practice: [
        {
          q: 'Match each number from a bump test to what it means.',
          kind: 'match',
          pairs: [
            ['Process gain', 'PV change divided by output change'],
            ['Dead time', 'The time until the PV starts to move'],
            ['Time constant', 'The time from then until 63% of the final change'],
            ['Proportional band', 'A way to write the gain, as 100 divided by Kc'],
          ],
          why: 'The bump test gives gain, dead time and time constant. The proportional band is not a test result but another way to write the gain.',
        },
        {
          q: 'Put the steps of tuning with lambda tuning in order.',
          kind: 'order',
          items: [
            'Check the valve',
            'Put the loop in manual and give the output a step',
            'Read the dead time and time constant from the PV',
            'Choose λ and work out Kc and Ti',
          ],
          why: 'First the valve, because a sticking valve spoils any test. Then the step, then reading, and only then choosing λ and working it out.',
        },
      ],
      situation: {
        scene: 'At a brewery, a new hot-water loop was commissioned with settings copied from the old DCS. It overshoots badly. The commissioning engineer says the new valve is “too aggressive”.',
        ask: 'What do you ask?',
        model: 'Were the settings converted between the two systems? If the old one used a proportional band and repeats per minute and the new one a gain and minutes, the copied numbers mean something else. Can we check the units, and then do a bump test on the new loop to tune it from its own gain, dead time and time constant, after a quick valve check?',
        rubric: [
          'Asks whether settings were converted between systems',
          'Names the units trap: band versus gain, repeats versus minutes',
          'Proposes a bump test and tuning from the loop’s own data',
        ],
      },
      sayIt: 'Explain to a process engineer in 60 seconds what a bump test gives you and how lambda tuning turns it into settings.',
      terms: [
        { term: 'Bump test', def: 'Stepping a controller’s output in manual and recording the PV, to get gain, dead time and time constant.' },
        { term: 'Process gain', def: 'How much the PV changes per unit of output change, both in % of range.' },
        { term: 'Dead time', def: 'The delay before a measurement shows any effect; in a pipe, pipe volume divided by flow.' },
        { term: 'Time constant', def: 'The time a variable needs to make about 63% of its final change after a step.' },
        { term: 'Lambda tuning', def: 'A tuning method where you choose how fast the loop should settle (λ) and compute gain and integral time from the bump test.' },
        { term: 'Proportional band', def: 'Another way to set the gain: PB = 100 / gain, in %; a band of 50% is a gain of 2.' },
      ],
    },
    {
      id: 'eng.drawings.loopaudit',
      gist: 'A loop audit ranks loops using historian data, and you fix first those on the bottleneck, quality and energy: less variation pays off.',
      title: 'Loop performance: finding the loops that cost money',
      pre: [
        {
          q: 'A loop keeps oscillating even after you put it in manual with a fixed output. What does that tell you?',
          options: [
            'The tuning is too aggressive for this loop',
            'The valve is sticking and jumps in steps',
            'The swing comes from outside this loop',
            'The dead time in the loop is too long for this controller',
          ],
          answer: 'The swing comes from outside this loop',
          why: 'In manual this loop no longer acts, so what still swings is pushed in from elsewhere.',
        },
      ],
      parts: [
        {
          id: 'rank',
          title: 'Ranking loops on numbers',
          teach: [
            'A plant has hundreds of loops and nobody can tune them all. A loop audit ranks them on a few numbers from the historian, the database that stores every measurement over time: share of time in normal mode, time with the output stuck at 0 or 100%, oscillation, the spread of the error, and valve travel and reversals.\n\nMany DCS suppliers sell control performance monitoring software that does this daily.',
          ],
          why: [
            'Nobody checks hundreds of loops by hand, so you let the historian look: who is in manual, sits at a limit or swings. Those numbers sort the work.',
          ],
          simpler: [
            'Think of an emergency room. Not everybody can be helped at the same time, so a nurse quickly looks at a few signs and decides who needs help most urgently. A loop audit does that with a few numbers from the historian.',
          ],
          ask: ['r0'],
        },
        {
          id: 'value',
          title: 'Ranking by value',
          teach: [
            'Then rank by value, not by count. Loops on the bottleneck, loops that set a quality variable such as dryer moisture, and loops that steer energy come first.\n\nLess variation pays when it lets you move the setpoint closer to a limit: squeeze and shift. Ten loops fixed where the money is beat a hundred tuned at random.',
          ],
          why: [
            'Time and money are limited, so the order counts: loops that steer the bottleneck, quality or energy return the most per repair. Less variation lets the setpoint move closer to a limit.',
          ],
          simpler: [
            'Think of weeding a large garden. You do not start at the corner nobody sees, but at the path and the vegetable bed. That pays most. In the same way you start with loops that earn money: the bottleneck, the quality and the energy.',
          ],
          ask: ['r1'],
        },
        {
          id: 'patterns',
          title: 'Reading the pattern',
          teach: [
            'Diagnose from the pattern. Still swinging in manual: a disturbance or another loop. Swinging only in auto: tuning or stiction. Many loops in one area swinging with the same period: one source spreading; find the loop that starts first.\n\nValve sizing shows in the data too: a valve that only ever works between 5 and 15% open is probably oversized and controls coarsely; one often at 100% is probably too small.',
          ],
          why: [
            'The pattern points at the cause: if a loop still swings in manual, it comes from outside; if it swings in automatic only, it sits in the loop. One shared period points at one source.',
          ],
          simpler: [
            'Think of ripples in a pond. If you see the same waves everywhere, a stone fell in somewhere, and you look for where they begin. It is the same with many loops swinging with the same period: you look for the source that starts first.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'structure',
          title: 'When the structure is the problem',
          teach: [
            'Sometimes the structure, not the tuning, is the problem. A long dead time compared with the time constant means slow tuning or dead-time compensation, such as a Smith predictor, a model that predicts the delayed effect. A big disturbance you can measure calls for feedforward; a fast inner disturbance for cascade; several interacting loops for MPC (model predictive control).',
          ],
          why: [
            'A long dead time or a big measurable disturbance is not solved by tuning. Then you change the structure: a model that predicts the delay, feedforward or cascade.',
          ],
          simpler: [
            'Think of an umbrella. You take it when you see the clouds coming, not when you are already wet. Feedforward does the same with a disturbance you can measure: the controller acts before the PV moves.',
          ],
          ask: ['r3'],
        },
        {
          id: 'lasting',
          title: 'Making it last',
          teach: [
            'Fixes decay. A one-off tuning blitz looks good for months, then valves wear, products change and loops go back to manual. What lasts: a loop health KPI, such as the share of key loops in normal mode, reviewed monthly; an owner, usually a control engineer; valve work planned in the CMMS, the maintenance system.\n\nA sharp question: who owns loop performance after the project, and which number do they look at every month?',
          ],
          why: [
            'A loop is not a one-off repair: valves wear and products change. What keeps working is a number somebody reviews monthly, an owner and planned valve work.',
          ],
          simpler: [
            'Think of a shared kitchen that you clean thoroughly. After months it is a mess again, unless somebody is in charge and there is a fixed place for everything. A loop improvement also only stays with an owner and a number somebody reviews.',
          ],
          example: {
            kind: 'faded',
            text: 'An audit of 240 loops at a dairy powder plant: 58 in manual, 24% of the loops. Of the loops, 31 sit at a limit more than 30% of the time and 44 oscillate. Top of the value ranking is the dryer’s outlet moisture: spec at most 4.0%, standard deviation 0.4%, run at 2.8% to keep three standard deviations of margin. Tuning plus a valve repair halves the standard deviation to 0.2%, and the setpoint can then go to 3.4%.',
            ask: 'Why do you tackle the dryer first and not the loops in manual, and what does it yield?',
            reveal: 'The setpoint goes from 2.8 to 3.4%: 0.6 percentage points more moisture, sold as powder at powder prices. At 10 tonnes an hour that is roughly 60 kg an hour of extra saleable product.\n\nThe 58 loops in manual come second: they are a symptom, the dryer is the money.',
          },
          ask: ['r4', 'c1'],
        },
      ],
      said: 'What control engineers say: “Don’t bring me a list of 240 loops. Bring me the ten that cost money, with their trends.”',
      recall: [
        {
          q: 'Why does a loop audit look at the share of time a loop is in normal mode?',
          options: [
            'In normal mode a loop is easier to tune than a loop in manual',
            'A loop in manual usually means that its valve is oversized',
            'The audit just wants to know how long the plant ran in normal mode',
            'In manual the loop no longer corrects anything, so it contributes less',
          ],
          answer: 'In manual the loop no longer corrects anything, so it contributes less',
          why: 'In manual the controller no longer corrects and the operator holds the valve position. A loop often in manual therefore leaves disturbances unguarded, and that shows in this number.',
        },
        {
          q: 'An audit finds many loops with poor numbers. Which do you tackle first?',
          options: [
            'The loops on the bottleneck, on a quality variable and on energy',
            'The loops that give the most alarms on the operator screen',
            'The loops with the oldest controllers in the plant',
            'The loops that are easiest to tune again',
          ],
          answer: 'The loops on the bottleneck, on a quality variable and on energy',
          why: 'Per repair a loop that steers the bottleneck, quality or energy returns the most. Ranking by value, not by count or ease, puts the work in the right order.',
        },
        {
          q: 'Many loops in one area swing with the same period. What do you look for first?',
          options: [
            'The loop with the most alarms on the operator’s overview screen',
            'A new tuning for the loops in that area',
            'One source spreading it: the loop that starts first',
            'The oldest control valve anywhere in that part of the plant',
          ],
          answer: 'One source spreading it: the loop that starts first',
          why: 'A shared period points to one root, often a loop or a sticking valve, whose swing spreads to the others.',
        },
        {
          q: 'In a loop audit, which situation calls for feedforward rather than retuning the loop?',
          options: [
            'A valve that sticks and then jumps',
            'A big disturbance you can measure early',
            'A loop that has been in manual since last year',
            'A loop with a long dead time compared to its time constant',
          ],
          answer: 'A big disturbance you can measure early',
          why: 'Feedforward corrects for a measured disturbance before the PV moves; feedback alone can only react after.',
        },
        {
          q: 'A tuning blitz looks good for months, and then loops go back to manual. What keeps the improvement?',
          options: [
            'A new, even heavier tuning blitz next year',
            'A loop health KPI, an owner and planned valve work',
            'Asking operators to leave the loops in automatic',
            'A new version of the controller with an autotuner',
          ],
          answer: 'A loop health KPI, an owner and planned valve work',
          why: 'Valves wear and products change, so a one-off action decays. What lasts is a number somebody reviews monthly, an owner who steers on it and valve work that is planned.',
        },
      ],
      practice: [
        {
          q: 'Match each pattern in the data to the likely diagnosis.',
          kind: 'match',
          pairs: [
            ['Still swings in manual', 'A disturbance or another loop'],
            ['Swings in automatic only', 'The tuning or a sticking valve'],
            ['Valve works between 5 and 15% open', 'Probably oversized and controls coarsely'],
            ['Valve is often at 100%', 'Probably too small'],
          ],
          why: 'Swinging in manual points outside the loop, in automatic at the loop itself. A valve that opens little is too large, one often fully open too small.',
        },
        {
          q: 'Which measures keep an improvement in loop performance lasting for the long term? Select all that apply.',
          kind: 'all',
          options: [
            'A loop health KPI that is reviewed monthly',
            'An owner for loop performance',
            'A one-off tuning blitz by an outside party',
            'Valve work planned in the maintenance system',
            'Asking operators not to put loops in manual',
          ],
          answers: ['A loop health KPI that is reviewed monthly', 'An owner for loop performance', 'Valve work planned in the maintenance system'],
          why: 'A KPI, an owner and planned valve work keep working. A one-off action decays and a request to operators does not solve why loops go to manual.',
        },
      ],
      situation: {
        scene: 'At a refinery-scale plant the site director wants “all loops retuned” by a contractor in a six-week blitz. The control engineer is sceptical.',
        ask: 'What do you propose?',
        model: 'Before retuning everything, let’s rank the loops by value: bottleneck, quality and energy loops first, with the audit numbers from the historian. Valves first on the top ten, then tuning, then a check of whether any needs a different structure, like feedforward. And agree now who owns loop health after the contractor leaves, with one monthly KPI.',
        rubric: [
          'Proposes ranking loops by value using historian data',
          'Puts valve checks before tuning and considers structure',
          'Names an owner and a KPI to keep the gain',
        ],
      },
      sayIt: 'Explain to a site director in 60 seconds why ten well-chosen loops beat a retune of all of them.',
      terms: [
        { term: 'Loop audit', def: 'Ranking a plant’s loops on time in normal mode, saturation, oscillation, error spread and valve travel.' },
        { term: 'Control performance monitoring', def: 'Software that computes loop audit numbers from historian data, often daily.' },
        { term: 'Smith predictor', def: 'A dead-time compensator: a model inside the controller that predicts the delayed effect of its own output.' },
        { term: 'Loop health KPI', def: 'A number that tracks loop performance over time, such as the share of key loops in normal mode.' },
      ],
    },
  ],
};
