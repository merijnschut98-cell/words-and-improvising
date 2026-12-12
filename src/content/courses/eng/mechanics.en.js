// eng.mechanics (EN): Materials and strength, 4 topics × 4 levels: forces, moments and stress; material strength and testing; fatigue and failure; heat treatment and material choice.
export default {
  lessons: [
    // Topic: Forces, moments and stress
    {
      id: 'eng.mechanics.forces',
      gist: 'Weight is mass × 9.81 m/s² and a moment is force × arm; dynamic and impact loads can be a multiple of the static weight.',
      title: 'Force, weight and torque',
      pre: [
        {
          q: 'A crate with a mass of 100 kg hangs still from a hook. Roughly how large is the force on the hook?',
          options: ['About 10,000 N', 'About 10 N', 'About 100 N (0.1 kN)', 'About 1,000 N (1 kN)'],
          answer: 'About 1,000 N (1 kN)',
          why: 'Weight = mass × 9.81 m/s²: 100 × 9.81 = 981 N, about 1 kN.',
        },
      ],
      parts: [
        {
          id: 'weight',
          title: 'Mass, weight and the newton',
          teach: [
            'Force is a push or a pull, measured in newtons (N). Mass is how much material there is, in kilograms. Weight is the force gravity puts on a mass: mass × 9.81 m/s². So a 100 kg crate pulls on its hook with about 981 N; engineers round to “1 kN per 100 kg” (a kilonewton, kN, is 1,000 N).\n\nDrawings and data sheets give loads, the forces a part must carry, in N or kN.',
          ],
          why: [
            'The earth pulls on every kilogram with the same force, about 9.81 N. Double the mass gives double the pull. Weight is therefore a force that grows with the mass, not a property of the material.',
          ],
          simpler: [
            'Think of a shopping bag. What is inside is the amount of stuff: the mass. How hard the bag pulls on your hand is the weight. On the moon the same stuff is in it, but it pulls much less.',
          ],
          ask: ['r0'],
        },
        {
          id: 'moment',
          title: 'Moment: force times arm',
          teach: [
            'Torque is a turning force: force × lever arm, the distance from the turning point to where the force acts. Pushing 200 N on a wrench 0.25 m long gives 50 Nm (newton-metres).\n\nDouble the arm and you need half the force for the same torque. Bolts are tightened to a set torque, motors deliver torque at their shaft, and a gearbox trades speed for torque: slower out, more torque.',
          ],
          why: [
            'A lever multiplies your force. At the end of a long arm you push less hard for the same turning effect. The turning effect depends on how far from the pivot you push, not only on how hard.',
          ],
          simpler: [
            'Think of a door. Push close to the hinges and it takes a lot of force. Push at the edge, by the handle, and it opens easily. The further from the pivot, the less force you need.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'balance',
          title: 'Equilibrium: what does each support carry?',
          teach: [
            'A part that doesn’t move is in equilibrium: all its forces and torques balance out. That simple rule lets engineers work out what each support, bolt or bearing carries.\n\nA load exactly in the middle of a beam on two supports puts half its weight on each. Move it close to one support and that support takes nearly all of it. The total stays the same; the split changes.',
          ],
          why: [
            'When something does not move, all forces push and pull exactly against each other. What pushes the load down, the supports must together push up. How that is shared between the supports follows from where the load sits.',
          ],
          simpler: [
            'Think of a plank that you carry with a friend, with a heavy bucket on it. With the bucket in the middle, you both feel the same. With the bucket close to you, you feel almost all of it and your friend almost nothing.',
          ],
          ask: ['r2'],
        },
        {
          id: 'kinds',
          title: 'Static, dynamic and impact',
          teach: [
            'Loads come in kinds, and each has a familiar example. A static load is constant, like a tank on its legs. A dynamic load changes over time, like a press stroke or a vibrating motor. An impact load is a sudden blow: a dropped load, an emergency stop.\n\nDynamic and impact loads can be several times the static weight. Designers multiply the weight by a dynamic factor, often somewhere between 1.1 and 2. When someone says “it only weighs 200 kg”, ask how it is loaded.',
          ],
          why: [
            'A load that arrives suddenly has no time to build up gently: the part must catch it all at once. A varying load pushes again and again. The same mass can load a part far harder than a still one.',
          ],
          simpler: [
            'Think of a rucksack. Standing still, it weighs on your shoulders calmly. Walk, and it bounces along with every step, so you feel extra pull all the time. Jump off a step and you feel a jolt much bigger than its weight.',
          ],
          pictures: [
            {
              id: 'eng.mechanics.forces.loads',
              alt: 'Table of three kinds of load with an example of each: static, dynamic and impact.',
            },
          ],
          ask: ['r3'],
        },
        {
          id: 'lift',
          title: 'Lifting gear and working load',
          teach: [
            'Lifting gear such as slings, shackles (U-shaped links closed by a pin) and hoists carries a working load limit (WLL): the maximum load it may lift in normal use, on a tag or stamped on the part. The breaking load is several times higher, typically 4 to 7 times, but that margin is not yours to use.\n\nA common mistake: forgetting the sling angle: with two legs spread 120° apart, each leg carries the full load. On the floor, ask: where is the WLL tag, and who checked the angle?',
          ],
          why: [
            'A slanted sling leg must pull sideways as well as up. The more slanted the leg, the harder it has to pull to carry the load. That is why each leg carries more than its own share of the weight.',
          ],
          simpler: [
            'Think of a hammock between trees. Hang it tight and the ropes pull much harder on the trees than when it sags deeply. Slings that stand wide apart are loaded harder in the same way than the load alone suggests.',
          ],
          ask: ['r4'],
        },
        {
          id: 'motor',
          title: 'A motor on the wall',
          pictures: [
            {
              id: 'eng.mechanics.forces.moment',
              alt: 'Flow of the worked example: weight 490 N, moment at the wall 196 Nm, and 392 Nm with the motor out at 0.8 m.',
            },
          ],
          example: {
            kind: 'worked',
            text: 'A 50 kg motor is mounted on a wall bracket, with its centre 0.4 m from the wall. Weight: 50 × 9.81 = 490 N. The turning moment at the wall: 490 N × 0.4 m = 196 Nm, and the top bolts take that as tension, a pull.\n\nA redesign moves the motor out to 0.8 m: the moment doubles to 392 Nm, with the same motor. Because the motor vibrates, the engineer also applies a factor for the dynamic load on top. The weight didn’t change; the lever arm and the way it’s loaded did.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “It’s only fifty kilos, but it hangs eight hundred mil out and it vibrates. Check the bolts.”',
      recall: [
        {
          q: 'A load has a mass of 250 kg. Using g = 9.81 m/s², what is its weight, in newtons?',
          number: 2452.5,
          tolerance: 10,
          unit: 'N',
          hint: 'Multiply the mass in kg by the acceleration of gravity.',
          why: '250 × 9.81 = 2,452.5 N.',
        },
        {
          q: 'A bolt must be tightened to 60 Nm. The fitter picks a wrench that is twice as long. What is true?',
          options: [
            'The moment on the bolt becomes twice as big',
            'They need twice as much force',
            'Nothing changes, because the moment does not depend on the wrench',
            'They reach the same moment with about half the force',
          ],
          answer: 'They reach the same moment with about half the force',
          why: 'Moment is force times arm. With an arm twice as long, half the force is enough for the same moment.',
        },
        {
          q: 'A beam rests on two supports. A heavy load sits close to the left support. What happens to the forces on the supports?',
          options: [
            'The left support carries almost the whole load, the right one almost nothing',
            'Both supports keep carrying half of the load',
            'The right support carries the most, because it sits at a greater distance',
            'Together they carry less than the load, because the beam carries part itself',
          ],
          answer: 'The left support carries almost the whole load, the right one almost nothing',
          why: 'Together the supports must carry the whole load. With the load close to one support, that one carries almost all of it; the total stays the same.',
        },
        {
          q: 'A press hits a part once every second, all day. What kind of load is that on the press frame?',
          options: ['Static', 'Dynamic', 'No load', 'Only a weight load'],
          answer: 'Dynamic',
          why: 'The load changes with every stroke; repeated changing loads are dynamic.',
        },
        {
          q: 'A crew lifts a machine part with a two-leg sling. Which questions belong in a good check beforehand? Select all that apply.',
          kind: 'all',
          options: [
            'What is the working load limit (WLL) on the label?',
            'How many kWh does the hoist use per year?',
            'What angle is there between the two legs?',
            'How old is the paint on the hook?',
            'Who checked the label and the angle?',
            'How heavy is the load that hangs on it?',
          ],
          answers: [
            'What is the working load limit (WLL) on the label?',
            'What angle is there between the two legs?',
            'Who checked the label and the angle?',
            'How heavy is the load that hangs on it?',
          ],
          why: 'The working load on the label and the angle of the legs decide what the slings carry, and someone must have checked that. Energy use and paint say nothing about the carrying capacity.',
        },
        {
          q: 'Put the steps in order to judge whether a wall bracket can take a vibrating motor.',
          kind: 'order',
          items: [
            'Work out the weight of the motor',
            'Multiply the weight by the distance to the wall: that is the moment',
            'Add a dynamic factor on top for the vibration',
            'Compare the result with what the bolts and the wall can take',
          ],
          why: 'You start with the weight, turn it into a moment with the arm, count the vibration and compare the result with what the fixing can take.',
        },
      ],
      practice: [
        {
          q: 'Match each quantity to its unit.',
          kind: 'match',
          pairs: [
            ['Mass', 'Kilogram (kg)'],
            ['Weight, a force', 'Newton (N)'],
            ['Moment', 'Newton metre (Nm)'],
            ['A thousand newtons', 'Kilonewton (kN)'],
          ],
          why: 'Mass is measured in kilograms, a force like weight in newtons, a moment in newton metres, and a thousand newtons is a kilonewton.',
        },
      ],
      situation: {
        scene: 'You’re at a plant where maintenance wants to hang a new 400 kg electric hoist from an existing roof beam, “because the old one was 300 kg and that was fine”.',
        ask: 'What do you ask before it goes up?',
        model: 'What load is the beam designed for, and who checked it? The hoist weighs 400 kg, but what will it lift on top of that, and how hard can a load stop or swing: the dynamic load can be well above the static weight. Where on the beam does it hang: near a support or in the middle of the span, the distance between supports? And what are the beam and the hoist’s rated WLL? Someone qualified should sign off the calculation.',
        rubric: [
          'Asks for the beam’s rated capacity and a calculation, not a comparison with the old hoist',
          'Includes the lifted load and dynamic effects, not just the hoist’s weight',
          'Asks where on the span the load hangs',
        ],
      },
      sayIt: 'Explain to a production supervisor in 60 seconds the difference between mass, weight and torque.',
      terms: [
        {
          term: 'Newton',
          def: 'Unit of force (N); 100 kg weighs about 1,000 N, or 1 kN.',
        },
        {
          term: 'Torque',
          def: 'Turning force: force × lever arm, in Nm.',
        },
        {
          term: 'Equilibrium',
          def: 'All forces and torques on a part that doesn’t move balance out; used to work out what each support carries.',
        },
        {
          term: 'Static load',
          def: 'A load that stays constant, like a tank on its legs.',
        },
        {
          term: 'Dynamic load',
          def: 'A load that changes over time; can be several times the static weight.',
        },
        {
          term: 'Working load limit (WLL)',
          def: 'The maximum load lifting gear may carry in normal use, marked on the gear.',
        },
      ],
    },
    {
      id: 'eng.mechanics.stress',
      gist: 'Stress (F / A, in MPa) decides whether a part fails; stiffness is not strength, because stronger steel has nearly the same E.',
      film: 'eng.mechanics.stress',
      title: 'Stress, strain and stiffness',
      pre: [
        {
          q: 'Two rods of the same diameter, one steel and one aluminium, carry the same pulling force. Both stay elastic. Which stretches more?',
          options: [
            'The aluminium rod',
            'The steel rod',
            'Both stretch exactly the same',
            'Neither: elastic means no stretch',
          ],
          answer: 'The aluminium rod',
          why: 'Aluminium is about a third as stiff as steel (E about 70,000 against 210,000 MPa), so it stretches about three times as much.',
        },
      ],
      parts: [
        {
          id: 'sigma',
          title: 'Stress: force per area',
          teach: [
            'Stress is force per area: σ = F / A. The area is the cross-section: the surface you would see if you sawed the part straight through. Stress is in N/mm², which is the same as MPa (megapascal). A 10 kN pull on a rod with a 100 mm² cross-section gives 100 MPa.\n\nStress, not force, decides whether a part fails: the same force is harmless on a thick bar and fatal on a thin one.',
          ],
          why: [
            'The same force spreads over the area of the cross-section. When that area is small, every bit of material carries a lot and it fails there. So force per area decides, not force alone.',
          ],
          simpler: [
            'Think of stiletto heels. Someone on stilettos sinks through a soft floor, while an elephant on broad feet does not, although the elephant is far heavier. The same force on a small area is much harder on the material than spread over a large area.',
          ],
          ask: ['r0'],
        },
        {
          id: 'strain',
          title: 'Strain and the elastic range',
          teach: [
            'Strain is how much a part stretches relative to its length: ε = ΔL / L, the change in length divided by the original length. A 1,000 mm bar that gets 0.5 mm longer has a strain of 0.0005.\n\nUp to a limit, metals behave like a spring: pull harder and they stretch more, let go and they spring back. That is the elastic range.',
          ],
          why: [
            'Metal is made of atoms held together by forces, like balls with springs between them. Pull a little and the springs stretch and pull back when you let go. Only with too much do the atoms slide past each other.',
          ],
          simpler: [
            'Think of a rubber band. Pull it gently and it springs back when you let go. Pull it far too hard and it stays slack or snaps. Metal does the same, only you need a much bigger force.',
          ],
          ask: ['r1'],
        },
        {
          id: 'modulus',
          title: 'E: the stiffness of the material',
          teach: [
            'In the elastic range, stress = E × strain. E, Young’s modulus, is the stiffness of the material itself: about 210,000 MPa (210 GPa) for steel, 70,000 for aluminium, 2,000 to 3,000 for many plastics.\n\nSo under the same stress, aluminium stretches three times as much as steel, and plastic about a hundred times as much. E barely changes between grades: a cheap steel and an expensive one have almost the same E.',
          ],
          why: [
            'E depends on how firmly the atoms hold together: the stiffer that bond, the less you can pull them apart. All steels are mostly iron, so E stays almost the same, even when the steel gets stronger.',
          ],
          simpler: [
            'Think of a steel wire and a rubber cord of the same thickness. Hang the same weight on both and the rubber cord stretches much further. The material itself is floppier. That is what E says: how stiff the material is, apart from its shape.',
          ],
          ask: ['r4'],
        },
        {
          id: 'stiff',
          title: 'Stiffness is not strength',
          teach: [
            'Stiffness and strength are different things. Stiffness is how much a part deflects, bends or stretches, under load; strength is how much load it takes before it bends permanently or breaks.\n\nHigh-strength steel is much stronger than mild steel, the common low-carbon structural steel, but just as stiff: the same E. If a frame flexes too much, a stronger grade won’t help; more material or a better shape will.',
          ],
          why: [
            'Stiffness is about the elastic range: how much a part gives before anything permanent happens. Strength is about the edge of that range. A stronger grade moves that edge, but not the slope, and so not the stiffness.',
          ],
          simpler: [
            'Think of a ruler sticking out over the edge of a table. It does not break, but it sags under a small eraser. A ruler made of stronger material sags just as far. Stand it on its edge and it hardly sags.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'shape',
          title: 'Shape counts as much',
          teach: [
            'Shape matters as much as material. The bending stiffness of a beam rises with its height cubed: a beam twice as tall is eight times stiffer. That is why beams are I-shaped and why a tube beats a solid rod of the same weight.\n\nIn practice you see it as a frame that shakes when the machine runs, or a dial gauge needle that moves when someone leans on the table. The sharp question: is this about breaking, or about moving?',
          ],
          why: [
            'When bending, the outer layers are stretched or squeezed most and the middle hardly at all. Material far from the middle does most of the work. So a tall section is stiffer than a flat one with the same steel.',
          ],
          simpler: [
            'Think of a stack of paper. As loose sheets they bend with almost no force. Glue them into a thick stack and it feels stiff. The same amount of material, but taller: that is where the stiffness comes from.',
          ],
          ask: ['r3'],
        },
        {
          id: 'rod',
          title: 'Tie rod: steel versus aluminium',
          film: true,
          example: {
            kind: 'worked',
            text: 'A steel tie rod, a rod that only carries a pull, of Ø20 mm (20 mm diameter) has a cross-section of 314 mm². It carries 31.4 kN: stress = 31,400 / 314 = 100 MPa. Strain = 100 / 210,000 = 0.000476. Over its 2,000 mm length that is 0.95 mm of stretch.\n\nThe same rod in aluminium: 100 / 70,000 × 2,000 = 2.86 mm. Both are well below their yield strength, the stress where they would start to bend for good (assuming structural steel and a structural aluminium alloy such as 6082), so both are strong enough.\n\nBut if the rod holds a machine alignment, the aluminium version moves three times as much. The question was never only “will it break?”, but also “how much will it move?”',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Strength isn’t the issue, it’s stiffness. High-tensile steel won’t help; we need a deeper section.”',
      recall: [
        {
          q: 'A rod with a cross-section of 400 mm² carries a pull of 20 kN. What is the stress, in MPa (N/mm²)?',
          number: 50,
          tolerance: 0.5,
          unit: 'MPa',
          hint: 'Convert kN to N, then divide by the cross-section in mm².',
          why: '20,000 N / 400 mm² = 50 N/mm² = 50 MPa.',
        },
        {
          q: 'A fitter pulls a steel bar a little and lets go: it springs all the way back to its old length. What does that tell you?',
          options: [
            'The stress stayed within the elastic range',
            'The stress went above yield and the steel recovered',
            'The bar did not stretch, because steel is too stiff to stretch',
            'The bar has become stiffer from the pulling',
          ],
          answer: 'The stress stayed within the elastic range',
          why: 'Springing back is the sign of the elastic range. Above yield, part of the deformation stays, even when you let go.',
        },
        {
          q: 'A steel machine frame deflects too much under load, but nothing breaks. What helps?',
          options: [
            'Swap to high-strength steel of the same dimensions',
            'Make the section taller or add stiffeners',
            'Paint it to protect against corrosion damage',
            'Tighten all the frame bolts a lot harder than before',
          ],
          answer: 'Make the section taller or add stiffeners',
          why: 'All steels have about the same E; only more material in the right place adds stiffness.',
        },
        {
          q: 'A beam is made twice as tall, with the same width and material. What happens to its bending stiffness?',
          options: [
            'It doubles',
            'It becomes four times as large',
            'It becomes eight times as large',
            'It stays the same, as only the width counts',
          ],
          answer: 'It becomes eight times as large',
          why: 'Bending stiffness rises with height cubed: 2 × 2 × 2 = 8.',
        },
        {
          q: 'Which statements about E, the modulus of elasticity, are true? Select all that apply.',
          kind: 'all',
          options: [
            'Steel has a higher E than aluminium',
            'A stronger steel has a much higher E',
            'At the same stress, plastic stretches far more than steel',
            'E tells you how stiff the material itself is',
            'E is the force a part can carry before it breaks',
          ],
          answers: [
            'Steel has a higher E than aluminium',
            'At the same stress, plastic stretches far more than steel',
            'E tells you how stiff the material itself is',
          ],
          why: 'E is the stiffness of the material: steel is stiffer than aluminium and much stiffer than plastic. E hardly changes between steels, and the load capacity is a different property.',
        },
        {
          q: 'An aluminium tie rod passes the strength check with room to spare. What is the best next question before it replaces a steel rod that keeps a machine aligned?',
          kind: 'best',
          options: [
            'Is the yield strength of the alloy high enough for this load?',
            'Can the rod be thicker, so the stress gets even lower?',
            'How far does the rod stretch, now that aluminium is about three times as floppy?',
            'Does aluminium have a fatigue limit, like steel?',
          ],
          answer: 'How far does the rod stretch, now that aluminium is about three times as floppy?',
          close: 'Can the rod be thicker, so the stress gets even lower?',
          why: 'The strength is already checked. What remains is the stiffness: with a third of the E, the rod stretches three times as far. A thicker rod can help, but you only know whether you need one once you know the stretch.',
        },
      ],
      practice: [
        {
          q: 'Match each term to what it describes.',
          kind: 'match',
          pairs: [
            ['Strength', 'How much load a part takes before it deforms permanently or breaks'],
            ['Stiffness', 'How little a part bends or stretches under load'],
            ['Stress', 'The force per area of the cross-section'],
            ['Strain', 'The stretch relative to the original length'],
          ],
          why: 'Strength is about the limit where something deforms permanently or breaks, stiffness about how much it gives, stress about force per area and strain about stretch relative to length.',
        },
      ],
      situation: {
        scene: 'You’re at a machine builder. To save weight, an engineer proposes replacing a steel bracket that holds a camera with an aluminium bracket of exactly the same dimensions. The line has vibration issues already.',
        ask: 'What do you ask?',
        model: 'Aluminium is about a third as stiff as steel: with the same dimensions the bracket will deflect and vibrate about three times as much. Is the bracket there for strength or for stiffness? For a camera, stiffness and vibration matter most. Can the aluminium version be given a deeper or boxed section to match the stiffness, and does it still save weight then?',
        rubric: [
          'Notes that aluminium is about a third as stiff as steel',
          'Separates the strength question from the stiffness and vibration question',
          'Suggests changing the shape to recover stiffness and rechecking the weight gain',
        ],
      },
      sayIt: 'Explain the difference between stiffness and strength to a project manager in 60 seconds.',
      terms: [
        {
          term: 'Stress',
          def: 'Force per area, in N/mm² or MPa.',
        },
        {
          term: 'Cross-section',
          def: 'The surface you would see if you sawed a part straight through; its area carries the load.',
        },
        {
          term: 'Strain',
          def: 'Stretch relative to the original length: ΔL / L.',
        },
        {
          term: 'Young’s modulus',
          def: 'E: the stiffness of a material, stress divided by strain in the elastic range; about 210,000 MPa for steel.',
        },
        {
          term: 'Stiffness',
          def: 'How little a part deflects under load; set by the material’s E and the part’s shape.',
        },
        {
          term: 'Strength',
          def: 'How much load a part takes before it bends permanently or breaks.',
        },
      ],
    },
    {
      id: 'eng.mechanics.bending',
      gist: 'Bending stress is moment divided by section modulus (M / W); with a load at the tip, deflection grows with the length cubed.',
      title: 'Bending and torsion in beams and shafts',
      pre: [
        {
          q: 'A flat steel bar, 60 mm wide and 20 mm thick, bends easily when you load it on its flat side, but hardly when you stand it on its edge. Why?',
          options: [
            'On edge, the bar is taller in the load direction',
            'On edge, the steel is harder because it was rolled that way',
            'On edge, the load is shared by more of the supports',
            'It is the same bar, so it only feels stiffer',
          ],
          answer: 'On edge, the bar is taller in the load direction',
          why: 'Bending strength rises with the height squared and stiffness with the height cubed; on edge the height in the load direction is 60 mm instead of 20 mm.',
        },
      ],
      parts: [
        {
          id: 'moment',
          title: 'Bending moment at the fixed end',
          teach: [
            'Most machine parts don’t simply get pulled; they bend or twist. A bending moment is the turning effect that bends a beam: force × distance. A cantilever, a beam fixed at one end and free at the other, like a wall bracket, has its largest bending moment at the wall: 2 kN at 0.5 m gives 1 kNm.\n\nThat is why brackets crack at the wall or at the first weld, not at the tip.',
          ],
          why: [
            'A load at the free end pulls with a long arm on the place where the beam is fixed. That place takes all the turning effect. That is where the moment is largest and where it cracks.',
          ],
          simpler: [
            'Think of a wall shelf with books. The weight hangs at the far end, but the shelf is loaded hardest where it meets the wall. If it is overloaded, it breaks at the wall, not at the books.',
          ],
          ask: ['r0'],
        },
        {
          id: 'section',
          title: 'Bending stress and section modulus',
          teach: [
            'Bending stress is σ = M / W: the bending moment divided by the section modulus W, a number that says how well a cross-section resists bending. For a rectangle W = b × h² / 6 (b the width, h the height in the load direction); for a solid round shaft W ≈ 0.1 × d³.\n\nWork in N and mm: a moment in Nm × 1,000 gives Nmm, and Nmm / mm³ gives MPa. Most hand calculation errors are unit errors.',
          ],
          why: [
            'When bending, the outer fibres do the hardest work and the middle hardly any. A tall section puts material far from the middle, where it carries the most. That is why the height counts squared in the section modulus.',
          ],
          simpler: [
            'Think of a piece of cardboard. Lay it flat across a gap between bricks and it sags. Fold the edges up into a kind of roof and it holds much more. Material far from the middle makes a section stronger against bending.',
          ],
          ask: ['r1'],
        },
        {
          id: 'torsion',
          title: 'Torsion: a shaft that twists',
          teach: [
            'Torsion is twisting: a shaft that drives a pump carries the motor torque. The shear stress, the stress that tries to slide layers of material past each other, is τ = T / Wp, with Wp ≈ 0.2 × d³ for a solid shaft.\n\nBecause d is cubed, a slightly thicker shaft helps a lot: from 40 to 50 mm, the stress drops to about half. A torsional fatigue crack often runs at 45° along the shaft, like a spiral.',
          ],
          why: [
            'When twisting, one layer of the shaft turns relative to the next, most at the outside. A thicker shaft has more material further from the middle, and those effects multiply. So the diameter counts to the third power.',
          ],
          simpler: [
            'Think of a washcloth that you wring out. The cloth at the outside turns furthest, the cloth in the middle hardly at all. A shaft is the same: the outer layer gets the most stress, so a slightly thicker shaft helps a lot.',
          ],
          ask: ['r2'],
        },
        {
          id: 'deflect',
          title: 'Deflection: the length counts most',
          teach: [
            'Deflection is how far a beam moves under load. For a cantilever with a load at the tip, δ = F × L³ / (3 × E × I). I is the moment of inertia (more exactly the second moment of area), the section’s resistance to bending deflection: b × h³ / 12 for a rectangle.\n\nLength is cubed too: a bracket twice as long deflects eight times as much. A camera arm or a sensor mount usually fails on deflection long before stress matters.',
          ],
          why: [
            'A longer beam has a longer lever, so a bigger moment. That moment bends every little piece a bit, and those small angles add up over the whole length. Both effects grow with the length, together to the third power.',
          ],
          simpler: [
            'Think of a long fishing rod. Hold it out with a weight at the end and the tip sags much further than with a short rod. A longer overhang has a much bigger effect than you would expect.',
          ],
          ask: ['r3'],
        },
        {
          id: 'check',
          title: 'What does an engineer check?',
          teach: [
            'In practice an engineer checks three things: stress against the yield strength with a safety factor, deflection against what the function allows (often a fraction of a millimetre for alignment), and fatigue if the load varies.\n\nWhat you can ask without doing the sums: where is the largest moment, which way is the profile turned, and did the change make the part longer or thinner? Those three questions catch most of the surprises.',
          ],
          why: [
            'A part can fail in three ways: the stress goes above the limit, it bends too much, or a varying load grows a crack. Each check catches one of those ways, and none covers the others.',
          ],
          simpler: [
            'An inspector does not only ask whether a bridge will collapse. They also look at whether it sags too much and whether cracks have formed after years. Each question fits its own kind of failure, and only together do they give the full picture.',
          ],
          example: {
            kind: 'faded',
            text: 'A steel bracket of S235, a flat strip 20 mm wide and 60 mm high, sticks out 500 mm from a column and carries 2 kN at its tip. The moment at the column is 1,000,000 Nmm. With a section modulus of 12,000 mm³ the bending stress is 83 MPa. S235 only guarantees 225 MPa yield strength at 20 mm thickness: a safety factor of 2.7.\n\nDuring a modification a fitter mounts the same strip flat, 60 mm wide and 20 mm high, because it fits better. The section modulus is then a third: 4,000 mm³. The bending stress comes out at 250 MPa and the deflection becomes nine times as big.',
            ask: 'Can the strip stay like this, and what do you ask the fitter?',
            reveal: 'No. At 250 MPa the stress is above the yield strength of 225 MPa: the strip bends permanently. The safety factor of 2.7 has dropped below 1.\n\nSame strip, same load, turned 90°: only the height in the load direction changed. Ask why the strip was turned, who reviewed that change and whether it can go back on its edge. If that does not fit, choose another section with the same height.',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'What engineers say: “It’s the same flat bar, but you’ve put it on its weak axis. Turn it on edge or it’ll fold.”',
      recall: [
        {
          q: 'A cantilever bracket carries a load at its free end. Where is the bending moment largest?',
          options: [
            'Halfway along the bracket',
            'At the free end, where the load hangs',
            'The same along the whole bracket',
            'At the fixed end, where it is attached',
          ],
          answer: 'At the fixed end, where it is attached',
          why: 'The moment is the force times the distance to the place you look at. That distance is largest at the fixed end, so that is where the moment is largest.',
        },
        {
          q: 'An engineer works out bending stress as σ = M / W. The section is made twice as tall, with the same width and the same moment. What happens to the stress, roughly?',
          options: [
            'The bending stress halves',
            'The bending stress stays the same',
            'The bending stress becomes about a quarter',
            'The bending stress becomes about eight times smaller',
          ],
          answer: 'The bending stress becomes about a quarter',
          why: 'The section modulus of a rectangle grows with the height squared: twice as tall gives four times the W, so about a quarter of the stress.',
        },
        {
          q: 'A solid shaft is made thicker, from 40 to 50 mm diameter, with the same torque. What happens to the shear stress from torsion?',
          options: [
            'It drops by about 20%, like the diameter',
            'It drops to about a quarter of what it was',
            'It stays the same, as torque does not change',
            'It drops to about half of what it was before',
          ],
          answer: 'It drops to about half of what it was before',
          why: 'Wp grows with d³: (40 / 50)³ = 0.51, so the stress roughly halves.',
        },
        {
          q: 'A sensor arm is made twice as long, with the same profile and load at the tip. What happens to the deflection at the tip?',
          options: [
            'About eight times as large as before',
            'It doubles, in line with the length',
            'It becomes four times as large',
            'It stays the same, as the load is equal',
          ],
          answer: 'About eight times as large as before',
          why: 'Cantilever deflection grows with the length cubed: 2³ = 8.',
        },
        {
          q: 'Which questions can you ask about a change to a bracket without calculating? Select all that apply.',
          kind: 'all',
          options: [
            'How nice is the paint on the bracket?',
            'Where is the largest moment?',
            'Which brand of bolt is in the bracket?',
            'How is the section turned?',
          ],
          answers: ['Where is the largest moment?', 'How is the section turned?'],
          why: 'The moment and the way the section is turned together decide the stress and the deflection. The brand of the bolt and the paint do not change that.',
        },
      ],
      practice: [
        {
          q: 'Match each term to what it describes.',
          kind: 'match',
          pairs: [
            ['Bending moment', 'The turning effect that bends a beam'],
            ['Section modulus', 'How well a cross-section resists bending stress'],
            ['Shear stress', 'Layers of material trying to slide past each other'],
            ['Deflection', 'How far a beam moves under load'],
          ],
          why: 'The bending moment is the turning effect, the section modulus the resistance of the cross-section, shear stress the sliding of layers and deflection the distance the beam moves.',
        },
      ],
      situation: {
        scene: 'You’re on a gemba walk at a bottling plant. To give operators more room, the team wants to move a vision camera 300 mm further out on its existing aluminium arm. Nobody mentions a calculation.',
        ask: 'What do you ask the engineer?',
        model: 'A longer arm raises the bending moment at the clamp in proportion to the length, and the deflection with the length cubed: from, say, 400 to 700 mm that is (700 / 400)³, more than five times the deflection. Does the camera tolerate that, with the conveyor vibrating? Is the arm turned the strong way, and is the clamp still strong enough? Can we stiffen it with a deeper profile or a brace instead?',
        rubric: [
          'Links a longer arm to a larger moment and a much larger deflection',
          'Asks whether the camera function tolerates the extra movement and vibration',
          'Suggests a stiffer profile or brace and a quick check of the clamp',
        ],
      },
      sayIt: 'Explain to a team leader in 60 seconds why a bracket that gets longer or is turned flat can suddenly bend or shake.',
      terms: [
        {
          term: 'Bending moment',
          def: 'The turning effect that bends a beam: force × distance, largest at the fixed end of a cantilever.',
        },
        {
          term: 'Cantilever',
          def: 'A beam fixed at one end and free at the other, like a wall bracket or a sensor arm.',
        },
        {
          term: 'Section modulus',
          def: 'W: how well a cross-section resists bending stress; b × h² / 6 for a rectangle. Bending stress = M / W.',
        },
        {
          term: 'Torsion',
          def: 'Twisting of a shaft by a torque; gives shear stress τ = T / Wp.',
        },
        {
          term: 'Deflection',
          def: 'How far a beam moves under load; for a cantilever it grows with the length cubed.',
        },
        {
          term: 'Moment of inertia',
          def: 'I, the second moment of area: a section’s resistance to bending deflection; b × h³ / 12 for a rectangle.',
        },
      ],
    },
    {
      id: 'eng.mechanics.calccheck',
      gist: 'An FEM plot is only as good as its input: ask about loads and supports, check by hand, distrust peaks that keep climbing on refinement.',
      title: 'Reading a strength calculation and an FEA plot',
      pre: [
        {
          q: 'An engineer shows a colourful FEA plot of a frame with one red spot. What does the red spot tell you on its own?',
          options: [
            'That the frame will crack at that spot in service',
            'That the steel there is of a lower grade than elsewhere',
            'Little, without the scale, loads and supports',
            'That the frame was modelled too coarsely',
          ],
          answer: 'Little, without the scale, loads and supports',
          why: 'Colour only shows the highest value of that run. Whether it matters depends on the colour scale, what was loaded and held, and what the stress is compared with.',
        },
      ],
      parts: [
        {
          id: 'fem',
          title: 'What an FEA plot is',
          teach: [
            'FEA (finite element analysis) cuts a 3D model of a part into thousands of small pieces and computes the stress in each. The result is a colour plot: blue low, red high.\n\nThe pieces together are the mesh. A coarse mesh, with big elements, smooths out peaks; a fine mesh in the right places catches them. A plot is only as good as its inputs: the geometry, the material, the loads and how the part is held.',
          ],
          why: [
            'A computer cannot calculate a complicated shape in one go. So it cuts the shape into small blocks and calculates per block, with the shape, material and loads you entered. A mistake in the input is therefore in every block.',
          ],
          simpler: [
            'Think of a calculator where you key in a sum. Key in a wrong number and it still gives a confident answer. An FEA plot is like that: colourful and convincing, but the result is only as good as what was put in.',
          ],
          ask: ['r2'],
        },
        {
          id: 'mises',
          title: 'The von Mises stress',
          teach: [
            'The plot usually shows the von Mises stress: one number that combines tension, bending and shear into an equivalent stress you can compare with the yield strength. For bending plus torsion in a shaft, σv = √(σ² + 3τ²).\n\nSo 80 MPa of bending plus 40 MPa of torsional shear gives about 106 MPa, not 120. The units on the colour bar matter too: MPa, Pa or psi.',
          ],
          why: [
            'A piece of material can be pulled, bent and sheared at the same time. Those stresses act in different directions and do not simply add up. Von Mises combines them into one number for the total load.',
          ],
          simpler: [
            'Think of a suitcase that is pulled, twisted and squeezed at the same time. Each force gives its own load, but the suitcase feels them together. Von Mises is the single figure that says how hard the suitcase has it in total.',
          ],
          ask: ['r0'],
        },
        {
          id: 'bc',
          title: 'Boundary conditions',
          teach: [
            'The boundary conditions are how the model is held and loaded: which faces are fixed, where the forces act, and how large they are. A frame modelled as rigidly fixed at its feet, while in reality it stands on rubber mounts, gives a different answer.\n\nMost wrong FEA results come from boundary conditions, not from the software. Ask to see them, and which load cases, the combinations of loads, were run.',
          ],
          why: [
            'How a part behaves depends on how it is held. A stiff support lets nothing move, a rubber block does. The model only knows that if you say so, so a different support gives a different answer.',
          ],
          simpler: [
            'Think of a swing seat. Fixed to a solid beam it does not sway, hung from an elastic cord it does. If the computer calculates as if it is firmly fixed while in reality it hangs from an elastic cord, the result is wrong.',
          ],
          ask: ['r3'],
        },
        {
          id: 'singular',
          title: 'Singularity: a false peak',
          teach: [
            'A singularity is a spot where the model shows a stress that isn’t real: usually a perfectly sharp inside corner, or a point load. Refine the mesh and the peak keeps climbing, 300, 450, 700 MPa, without settling.\n\nEngineers handle it by modelling the real radius, or by reading the stress a small distance away. A peak that settles when the mesh is refined is real; one that keeps climbing is the model.',
          ],
          why: [
            'In a perfectly sharp corner the radius is zero, and the stress rises towards infinity in theory. A finer mesh gets closer to that point, so the value keeps climbing. Real corners always have a small rounding.',
          ],
          simpler: [
            'Think of the tip of a drawing pin. The sharper the tip, the greater the pressure under the point. For a perfectly sharp point the computer calculates towards endless. A real corner is always a little round, so the real pressure stays finite.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'hand',
          title: 'The hand calculation as a check',
          teach: [
            'A good engineer checks FEA with a hand calculation: a quick sum with σ = F / A or M / W that should give the right order of magnitude. If the FEA says 500 MPa and the hand calculation 120, one of them is wrong, often a unit or a load entered as 1,000 times too big.\n\nAs a consultant you don’t judge the mesh. You ask: which loads and supports, which stress compared with what, and does a hand check agree?',
          ],
          why: [
            'A hand sum with rough formulas does not fall for a wrong unit or a set-up error in the model. If both land in the same range, that is good. If they differ widely, one of them is wrong.',
          ],
          simpler: [
            'Think of a hiker who guesses the distance to the next village before reading the signpost. If the sign agrees with the guess, they trust it. If it is far off, something is not right.',
          ],
          example: {
            kind: 'faded',
            text: 'An output shaft of a gearbox, in quenched and tempered 42CrMo4, has a diameter of 60 mm. At the most heavily loaded cross-section the bending stress is 80 MPa and the shear stress from torsion 40 MPa. Combined with von Mises that gives about 106 MPa. The material standard gives a minimum yield strength of 650 MPa for this diameter: a static safety factor of well over 6.\n\nThe FEA plot shows a red peak of 410 MPa in the sharp corner of a shoulder, the step where the diameter changes. In the model that corner is perfectly sharp, with no rounding.',
            ask: 'Is the shaft safe, and how do you read the 410 MPa peak?',
            reveal: 'Static failure is unlikely: 106 MPa against a yield strength of 650 MPa. The peak sits in a perfectly sharp corner and is probably a singularity. Ask for a calculation with the real rounding from the drawing.\n\nBecause the shaft rotates, the real question remains fatigue at that shoulder, not yielding. So ask about the rounding on the drawing, the number of load cycles and a hand check of the stress in that corner.',
          },
          ask: ['r1'],
        },
      ],
      said: 'What engineers say: “That red spot is a singularity, it’s a sharp corner in the model. Put the real radius in and run it again.”',
      recall: [
        {
          q: 'A shaft takes bending and torsion at the same time. What does an engineer use the von Mises stress for?',
          options: [
            'For the sum of the bending stress and the shear stress',
            'For one comparison number to hold against the yield strength',
            'For the stress at which the shaft gets fatigue',
            'For the average stress over the cross-section',
          ],
          answer: 'For one comparison number to hold against the yield strength',
          why: 'Von Mises combines tension, bending and shear into one number you can compare with the yield strength. It is not the sum, because the stresses act in different directions.',
        },
        {
          q: 'The FEA gives 520 MPa in a cross-section, your hand calculation 120 MPa. What do you do?',
          options: [
            'Take the hand calculation, because a lower number is safer',
            'Take the average of the FEA and the hand calculation',
            'Take the FEA, because a computer calculates more accurately',
            'Look for a mistake in one of them: units, loads or boundary conditions',
          ],
          answer: 'Look for a mistake in one of them: units, loads or boundary conditions',
          why: 'A difference this large is not a matter of accuracy. One of them is wrong, often through a unit, a load entered too big or a wrong support.',
        },
        {
          q: 'The peak stress in a sharp inside corner rises from 280 to 410 to 590 MPa each time the mesh is refined. What is the best reading?',
          options: [
            'A model singularity: add the real radius',
            'The part really sees 590 MPa and will yield at once',
            'The finest mesh is always right, so 590 MPa is the design value',
            'The software is unreliable and FEA should be dropped',
          ],
          answer: 'A model singularity: add the real radius',
          why: 'A real peak settles when the mesh is refined; one that keeps climbing at a sharp corner is an artefact of the model.',
        },
        {
          q: 'You may only ask one question about an FEA result before a design review. Which gives most insight?',
          options: [
            'How many elements did the mesh have in total?',
            'Which software package and version was used?',
            'Was the plot made in colour or in grey tones?',
            'Which loads and supports, compared with what?',
          ],
          answer: 'Which loads and supports, compared with what?',
          why: 'Most wrong results come from boundary conditions and from comparing with the wrong limit; the element count or software says little on its own.',
        },
        {
          q: 'Put the steps in order to read an FEA plot critically.',
          kind: 'order',
          items: [
            'Ask which loads and supports were used',
            'Ask what the stress is compared with',
            'Check whether a peak stabilises with a finer mesh',
            'Let a hand calculation check the order of magnitude',
          ],
          why: 'You start with the input, then the yardstick, then the peaks, and you finish with an independent hand check.',
        },
      ],
      practice: [
        {
          q: 'Which things can make an FEA result wrong? Select all that apply.',
          kind: 'all',
          options: [
            'The colours in the FEA plot',
            'A load entered 1,000 times too big',
            'A support that is rigid in the model but rubber in reality',
            'The name of the file with the plot',
            'A perfectly sharp inside corner in the model',
          ],
          answers: [
            'A load entered 1,000 times too big',
            'A support that is rigid in the model but rubber in reality',
            'A perfectly sharp inside corner in the model',
          ],
          why: 'Wrong loads, wrong supports and sharp corners without rounding give a wrong result. The colour or the file name changes nothing in the calculation.',
        },
      ],
      situation: {
        scene: 'At a machine builder, a design review for a lighter frame is stuck. The engineer says the FEA shows “everything green, max 140 MPa”. The production manager wants to release it today.',
        ask: 'What do you ask before the release?',
        model: 'Which load cases were run: only the static weight, or also the dynamic loads when the machine starts, stops and vibrates? How is the frame held in the model compared with the real feet or mounts? What is the 140 MPa compared with: yield with a safety factor, or a fatigue limit for the welds? And is there a hand check that lands in the same range? If those answers are solid, the release can go; if not, it’s a day’s extra work.',
        rubric: [
          'Asks which load cases, including dynamic ones, were modelled',
          'Asks how the supports in the model match reality',
          'Asks what the stress is compared with and whether a hand check agrees',
        ],
      },
      sayIt: 'Explain to a production manager in 60 seconds why “the FEA is green” is not yet a reason to release a design.',
      terms: [
        {
          term: 'FEA',
          def: 'Finite element analysis: a computer model that splits a part into small elements and computes the stress in each.',
        },
        {
          term: 'Mesh',
          def: 'The network of small elements in an FEA model; finer where stresses change quickly.',
        },
        {
          term: 'Von Mises stress',
          def: 'One equivalent stress that combines tension, bending and shear, to compare with the yield strength.',
        },
        {
          term: 'Boundary conditions',
          def: 'How an FEA model is held and loaded: fixed faces, forces and where they act.',
        },
        {
          term: 'Singularity',
          def: 'A false stress peak in a model, at a perfectly sharp corner or point load, that keeps rising as the mesh gets finer.',
        },
        {
          term: 'Hand calculation',
          def: 'A quick sum with basic formulas, used to check that an FEA result has the right order of magnitude.',
        },
      ],
    },
    // Topic: Material strength and testing
    {
      id: 'eng.mechanics.strength',
      gist: 'The safety factor is yield strength divided by working stress; always ask: safety factor against what, and on which load?',
      film: 'eng.mechanics.strength',
      title: 'Yield, tensile strength and safety factor',
      pre: [
        {
          q: 'A structural steel is called S355. What does the 355 stand for?',
          options: [
            'The carbon content, in hundredths of a percent',
            'The maximum service temperature in °C',
            'The year the grade was standardised',
            'A minimum yield strength of 355 MPa',
          ],
          answer: 'A minimum yield strength of 355 MPa',
          why: 'European structural steels carry their minimum yield strength in the name.',
        },
      ],
      parts: [
        {
          id: 'curve',
          title: 'The tensile test: the curve',
          teach: [
            'A tensile test pulls a sample bar until it breaks and plots stress against strain. At first the line is straight: elastic, the sample springs back when you let go.\n\nAt the yield strength the material starts to deform permanently. Pull on and the stress still rises, to the highest point: the tensile strength (UTS, ultimate tensile strength). Then the bar necks, gets visibly thinner in one spot, and breaks.',
          ],
          why: [
            'At first the atomic bonds stretch elastically. Above yield, layers of atoms slide past each other and the deformation stays. Only after the highest point does the bar neck at one spot, and it breaks there.',
          ],
          simpler: [
            'Think of the handle of a plastic bag that you stretch. Early on it springs back when you let go. Pull harder and it stays longer and gets thinner in a single spot, until it snaps.',
          ],
          ask: ['r3'],
        },
        {
          id: 'names',
          title: 'The number in the name',
          teach: [
            'Designers keep stresses below yield, because a permanently bent part has usually failed. European structural steels carry their minimum yield in their name: S235 yields at 235 MPa or more, S355 at 355 MPa, for plate up to 16 mm thick; thicker plate is slightly lower.\n\nBolts carry a property class (ISO 898-1). In 8.8, the first number × 100 is the tensile strength in MPa (800); the second number × 10 is the yield as a percentage of it (80%), so 640 MPa: nominal values, used in calculations.',
          ],
          why: [
            'The mill tests its steel and guarantees every plate a minimum yield strength. That minimum goes into the name or class, so you can read the limit off a label. It is a floor, not a measured value.',
          ],
          simpler: [
            'Think of the washing instruction in a jumper. The number is there so you do not have to ask how hot you may wash it. A steel name gives, in the same way, the limit the material can take.',
          ],
          ask: ['r1'],
        },
        {
          id: 'ductile',
          title: 'Ductile or brittle',
          teach: [
            'A ductile material stretches a lot before it breaks, which gives a warning: it bends, necks, sags. Most steels, aluminium and copper are ductile. A brittle material breaks with little warning: cast iron, glass, ceramics, very hard steels.\n\nCold makes some steels brittle. That is why steel certificates show an impact test: a notched bar is broken by a swinging hammer and the energy it absorbs is measured, for example at least 27 J at −20 °C.',
          ],
          why: [
            'A ductile metal lets layers of atoms slide past each other and so absorbs a lot of energy before it breaks. A brittle material cannot do that and cracks in one go. Cold makes that sliding harder in some steels.',
          ],
          simpler: [
            'Think of a biscuit and a piece of chewing gum. The biscuit snaps without warning; you stretch the gum a long way before it tears. The biscuit is brittle, the gum ductile. A ductile material warns before it fails.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'safety',
          title: 'The safety factor',
          teach: [
            'The safety factor is the margin between strength and the expected stress: yield divided by working stress, the stress the part sees in normal use. Typical values run from about 1.5 for well-known static loads to 3 or more for uncertain or dynamic loads. Lifting gear uses 4 to 7 against breaking, depending on type.\n\nA safety factor covers unknowns: scatter in the material, a load nobody foresaw, a sloppy weld. It is not spare capacity for extra load.',
          ],
          why: [
            'Nobody knows the real stress exactly. The load can turn out higher, the material can be weaker and a weld can be sloppy. The safety factor is the margin that absorbs such uncertainties, not a reserve for extra load.',
          ],
          simpler: [
            'Think of a lift with a sign for the maximum weight. The cable can carry far more than the sign says. That difference is the margin for unexpected things, like a crowd of heavy passengers or a bad spot in the cable.',
          ],
          ask: ['r0'],
        },
        {
          id: 'cert',
          title: 'The material certificate',
          teach: [
            'Each batch of steel should come with a material certificate, often a 3.1 certificate (EN 10204): the measured yield, tensile strength, elongation (stretch at break) and impact energy of that batch. Ask for it on safety-critical parts.\n\nA common failure: someone quotes a safety factor of 2, but against breaking instead of yield, or on the static weight while the load is dynamic. Experts argue less about the number than about what it is measured against. The sharp question: “Safety factor against what, and on which load?”',
          ],
          why: [
            'Steel from one melt has the same composition and properties, but another melt can differ. The certificate is therefore valid for that one heat. To know what your part can do, you must know the properties of that heat.',
          ],
          simpler: [
            'Think of the label on a bottle of wine: it says which harvest and which vineyard it comes from. A certificate says the same about steel: which batch it comes from and what that batch can do. Without a label you do not know.',
          ],
          ask: ['r4'],
        },
        {
          id: 'console',
          title: 'A console loaded twice as hard',
          film: true,
          example: {
            kind: 'worked',
            text: 'A bracket of S235 sees a working stress of 120 MPa. Safety factor: 235 / 120 = 1.96, fine for a steady load. After a process change the load doubles: 240 MPa, above yield. The bracket will bend permanently.\n\nSwitching to S355 gives 355 / 240 = 1.48: it holds, but the margin is thin if the load vibrates, and fatigue, cracking from repeated loading, may become the next problem. A thicker bracket in S235, bringing the stress back to 120 MPa, restores the original margin. The question is always: what is the stress now, and what margin do we need for this kind of load?',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “It’s not about whether it breaks. At that load it yields, and then it’s scrap anyway.”',
      recall: [
        {
          q: 'A part made of S355 (yield 355 MPa) carries a working stress of 142 MPa. What is its safety factor against yield?',
          number: 2.5,
          tolerance: 0.02,
          unit: '',
          hint: 'Divide the yield strength by the working stress.',
          why: '355 / 142 = 2.5.',
        },
        {
          q: 'A fitter replaces a class 10.9 bolt with a class 8.8 bolt, “because it was in the drawer”. What goes down?',
          options: [
            'The size of the bolt',
            'The tensile strength, but not the yield strength',
            'The yield strength, but not the tensile strength',
            'The tensile strength and the yield strength',
          ],
          answer: 'The tensile strength and the yield strength',
          why: 'The first number of the class gives the tensile strength and the second the yield strength as a share of it. With 8.8 both are lower than with 10.9.',
        },
        {
          q: 'Which of these materials breaks with the least warning?',
          options: ['Mild steel', 'Aluminium', 'Cast iron', 'Copper'],
          answer: 'Cast iron',
          why: 'Grey cast iron is brittle: it barely stretches before it breaks.',
        },
        {
          q: 'What does the yield strength mark?',
          options: [
            'The stress at which the part finally breaks in two',
            'The stress at which permanent deformation starts',
            'The highest working stress the designer allows',
            'The stiffness of the material in the elastic range',
          ],
          answer: 'The stress at which permanent deformation starts',
          why: 'Below yield the material springs back; above it, it stays bent.',
        },
        {
          q: 'What is on a 3.1 certificate for a batch of steel? Select all that apply.',
          kind: 'all',
          options: [
            'The sales price of the delivered batch',
            'The measured yield strength of that batch',
            'The elongation at fracture',
            'The measured tensile strength of that batch',
            'The impact energy',
          ],
          answers: [
            'The measured yield strength of that batch',
            'The elongation at fracture',
            'The measured tensile strength of that batch',
            'The impact energy',
          ],
          why: 'A 3.1 certificate gives the measured values of the delivered batch: yield strength, tensile strength, elongation at fracture and impact energy. A sales price does not belong on it.',
        },
        {
          q: 'The load on an S235 console doubles, and the new stress is above the yield strength. What is the best reaction?',
          kind: 'best',
          options: [
            'Switch straight to S355, because it has a higher yield strength',
            'First work out the new stress and see what margin this load needs',
            'Leave the console, because it has held so far',
            'Tighten the bolts of the console harder',
          ],
          answer: 'First work out the new stress and see what margin this load needs',
          close: 'Switch straight to S355, because it has a higher yield strength',
          why: 'The question is always what the stress is now and what margin this kind of load needs. Switching to S355 may be part of the answer, but without that question you do not know whether the margin is enough.',
        },
      ],
      practice: [
        {
          q: 'Match each term to its description.',
          kind: 'match',
          pairs: [
            ['Yield strength', 'The stress at which permanent deformation begins'],
            ['Tensile strength', 'The highest stress before the bar necks and breaks'],
            ['Ductile', 'Stretches a long way before it breaks'],
            ['Brittle', 'Breaks almost without warning'],
          ],
          why: 'Yield strength is where permanent deformation begins, tensile strength the highest stress, a ductile material stretches before it breaks and a brittle one breaks almost without warning.',
        },
      ],
      situation: {
        scene: 'You’re at a food plant. A bolt on a mixer drive broke. Maintenance replaced it with “whatever was in the drawer” and restarted the line.',
        ask: 'What do you ask?',
        model: 'What grade was the original bolt, for example 8.8 or 10.9, and what grade went in? A lower grade has a lower yield and may stretch or break at the same tightening torque. Was it tightened to the specified torque? And why did the first one break: overload, fatigue from vibration, or corrosion? Replacing it like for like without knowing that may just repeat the failure. (The module Welding and joining covers bolt grades, preload and tightening in depth.)',
        rubric: [
          'Asks for the original and replacement bolt grades',
          'Raises tightening torque',
          'Asks why the first bolt failed before closing the issue',
        ],
      },
      sayIt: 'Explain to a maintenance technician in 60 seconds what yield strength and a safety factor are.',
      terms: [
        {
          term: 'Tensile test',
          def: 'Pulling a sample bar until it breaks while plotting stress against strain.',
        },
        {
          term: 'Yield strength',
          def: 'The stress at which permanent deformation starts.',
        },
        {
          term: 'Tensile strength',
          def: 'UTS: the highest stress a material reaches before it necks and breaks.',
        },
        {
          term: 'Ductile',
          def: 'Stretches a lot before breaking, which gives a warning; most steels, aluminium, copper.',
        },
        {
          term: 'Brittle',
          def: 'Breaks with little warning; cast iron, glass, very hard steel.',
        },
        {
          term: 'Safety factor',
          def: 'Strength divided by the working stress: the margin for unknowns.',
        },
      ],
    },
    {
      id: 'eng.mechanics.testing',
      gist: 'The tensile test gives a batch\'s tensile strength, yield strength and elongation; hardness is a cheap screen and a converted strength stays an approximation.',
      title: 'The tensile test and hardness tests in practice',
      pre: [
        {
          q: 'Aluminium and many hardened steels show no clear point where they start to yield. Which value does the lab report instead?',
          options: [
            'Only the tensile strength, as yield cannot be measured',
            'The hardness, converted to a yield value',
            'The stress at the moment the bar breaks',
            'The stress that leaves 0.2% permanent stretch',
          ],
          answer: 'The stress that leaves 0.2% permanent stretch',
          why: 'For materials without a distinct yield point, EN ISO 6892-1 uses the 0.2% proof strength, Rp0.2.',
        },
      ],
      parts: [
        {
          id: 'setup',
          title: 'How a tensile test works',
          teach: [
            'The tensile test is done to EN ISO 6892-1. A test specimen, a machined round or flat bar cut from the material, is clamped in a test machine and pulled at a controlled rate while force and stretch are recorded.\n\nThe gauge length is the marked length over which stretch is measured. For round bars it is usually proportional: 5.65 × √(cross-section), so 50 mm for a 10 mm diameter specimen.',
          ],
          why: [
            'A bar that is pulled slowly and evenly shows what the material itself does. The standard prescribes shape and speed, so two labs get the same result and your batch can be compared with another.',
          ],
          simpler: [
            'Think of a swimming race: always the same pool and the same start, so the times can be compared. A tensile test does that with steel: a standard bar, pulled in a standard way, so every lab measures the same.',
          ],
          ask: ['r4'],
        },
        {
          id: 'report',
          title: 'What the report says',
          teach: [
            'The report gives a few values. Rm, the tensile strength: maximum force / original cross-section. ReH, the upper yield strength, for steels with a clear yield point; otherwise Rp0.2, the 0.2% proof strength: the stress that leaves 0.2% permanent stretch.\n\nA, the elongation after fracture: how much longer the gauge length is after the break, in %. Z, the reduction of area at the neck. A and Z show how ductile the batch is.',
          ],
          why: [
            'More than one number follows from a single curve. The highest force gives the tensile strength, the point where it deforms permanently gives the yield strength, and how much longer the bar gets says how deformable it is.',
          ],
          simpler: [
            'Think of a school report with several subjects. A curve gives more figures: the highest force, the point where it deforms permanently and how much the bar stretches. Each figure says something different about the same bar.',
          ],
          example: {
            kind: 'worked',
            text: 'A batch of S355 plate is tested. The round specimen has a diameter of 10 mm: a cross-section of 78.5 mm² and a gauge length of 50 mm. The force at yield is 29.0 kN: 29,000 / 78.5 = 369 MPa, above the 355 MPa minimum. The maximum force is 41.6 kN: 41,600 / 78.5 = 530 MPa, inside the 470 to 630 MPa range for this plate.\n\nAfter the break the gauge marks are 61 mm apart: (61 − 50) / 50 = 22% elongation, which just meets the 22% minimum. On the certificate this batch passes, without much margin on ductility.',
          },
          ask: ['r0', 'r1'],
        },
        {
          id: 'hardness',
          title: 'Measuring hardness with an indent',
          teach: [
            'Hardness tests press an indenter into the surface. Brinell (ISO 6506): a 10 mm carbide ball, often with a 3,000 kgf load, and the dent diameter is measured; written as HBW. Vickers (ISO 6507): a diamond pyramid, the diagonals are measured, any load from tiny to large, written as HV10 for 10 kgf.\n\nRockwell (ISO 6508): a diamond cone for HRC, the depth is measured automatically. Fast, so it suits the shop floor.',
          ],
          why: [
            'Hard material resists being pressed in. The indenter therefore leaves a smaller dent, or sinks less deep. That is how you measure hardness without breaking a bar, in seconds.',
          ],
          simpler: [
            'Think of your footprint in wet sand and on a packed path. In the wet sand you leave a deep print, on the path only a faint one. Hardness testers do that with an indenter and measure the dent.',
          ],
          ask: ['r5'],
        },
        {
          id: 'place',
          title: 'Which test where',
          teach: [
            'Each test has its place. Brinell averages over a large dent: good for castings and coarse material. Vickers with a small load can measure thin layers and case depth on a cut section. Rockwell is quick but needs a part thick enough, very roughly ten times the dent depth, and a clean, flat spot.\n\nA decarburised skin, where the surface lost carbon in the furnace, reads soft. Grind it off first, or the test lies.',
          ],
          why: [
            'An indent must fit what you measure. A big ball averages over a coarse casting, a small pyramid fits in a thin layer. A soft surface, like a decarburised skin, gives a low value that says nothing about the core.',
          ],
          simpler: [
            'Think of a map. A map of the whole country shows broad strokes, a city plan shows one street. The right scale depends on what you want to see. In the same way a large dent suits coarse material and a tiny dent a thin layer.',
          ],
          ask: ['r2'],
        },
        {
          id: 'convert',
          title: 'Converting hardness to strength',
          teach: [
            'A hardness conversion translates one scale into another, or into an estimated tensile strength, with tables in ISO 18265; for steels, very roughly Rm ≈ 3.4 × HB (in MPa). The standard itself warns that these conversions are approximate and least reliable for strength.\n\nSo a hardness test is a cheap screening check: fine to spot a soft batch, not a replacement for a tensile test when the strength matters. A sharp question: “Converted or measured?”',
          ],
          why: [
            'Hardness and strength are related, but not by one fixed formula. A conversion is an average over many tests, and your batch can differ a lot from it. So a converted value stays an estimate.',
          ],
          simpler: [
            'Think of a shoe size that you guess from someone’s height. It is usually about right, but some people have bigger or smaller feet than average. A converted strength is such a guess: for your batch it can be off.',
          ],
          ask: ['r3', 'c0'],
        },
      ],
      said: 'What engineers say: “Is that 260 HB measured, or converted from HRC? Converted is a guess; I want a proper tensile test on this heat.”',
      recall: [
        {
          q: 'A tensile test report says “Rm = 520 MPa”. What is Rm?',
          options: [
            'The stress at which the material starts to yield',
            'The tensile strength: the maximum force divided by the original cross-section',
            'The elongation at fracture, in percent',
            'The hardness, converted to MPa',
          ],
          answer: 'The tensile strength: the maximum force divided by the original cross-section',
          why: 'Rm is the tensile strength: the highest force in the test divided by the original cross-section. The yield strength is called ReH or Rp0.2.',
        },
        {
          q: 'Which figure in a tensile test report says how much longer the test bar became before it broke?',
          options: [
            'Rm, the tensile strength',
            'ReH, the upper yield strength',
            'A, the elongation at fracture',
            'Rp0.2, the proof stress',
          ],
          answer: 'A, the elongation at fracture',
          why: 'A is the elongation at fracture: how much longer the gauge length is after the break, in percent. Rm, ReH and Rp0.2 are stresses, not stretch.',
        },
        {
          q: 'You need to check the hardness of a 0.5 mm deep hardened layer on a cut, polished cross-section of a gear. Which test fits?',
          options: [
            'Brinell with a 10 mm ball, for a big average dent',
            'Rockwell C on the outside of the tooth',
            'Vickers with a small load',
            'A file test by the operator',
          ],
          answer: 'Vickers with a small load',
          why: 'A small Vickers dent fits inside a thin layer and can be placed at steps from the surface inward.',
        },
        {
          q: 'An incoming check measures 200 HB on a steel bar, and a table converts that to about 675 MPa tensile strength. How should you treat the 675 MPa?',
          options: [
            'An estimate: confirm with a tensile test if needed',
            'As a measured value, as good as a tensile test',
            'As the yield strength, for the design check',
            'As meaningless: hardness and strength are unlinked',
          ],
          answer: 'An estimate: confirm with a tensile test if needed',
          why: 'ISO 18265 conversions are approximate; they screen a batch but don’t replace a tensile test.',
        },
        {
          q: 'What belongs to a tensile test according to EN ISO 6892-1? Select all that apply.',
          kind: 'all',
          options: [
            'A swinging hammer breaks the bar',
            'Force and elongation are recorded',
            'The bar is pulled at a controlled speed',
            'The bar is first heated red-hot',
            'A machined test bar is clamped in a testing machine',
          ],
          answers: [
            'Force and elongation are recorded',
            'The bar is pulled at a controlled speed',
            'A machined test bar is clamped in a testing machine',
          ],
          why: 'A machined bar goes in a testing machine and is pulled at a controlled speed while force and elongation are recorded. The swinging hammer belongs to the impact test.',
        },
        {
          q: 'Match each hardness test to its feature.',
          kind: 'match',
          pairs: [
            ['Brinell (HBW)', 'A big carbide ball; you measure the diameter of the dent'],
            ['Vickers (HV)', 'A diamond pyramid; you measure the diagonals, any load'],
            ['Rockwell (HRC)', 'A diamond cone; the depth is measured automatically'],
          ],
          why: 'Brinell uses a big ball and measures the diameter of the dent, Vickers a diamond pyramid whose diagonals you measure, and Rockwell a diamond cone whose depth is measured automatically.',
        },
      ],
      practice: [
        {
          q: 'A supplier gives a tensile strength that was converted from a hardness test. What is the best reaction when the strength matters?',
          kind: 'best',
          options: [
            'Accept the figure, because hardness and strength are the same thing',
            'Ask whether the conversion is confirmed by a tensile test on this batch',
            'Accept the figure, because hardness is more accurate than a tensile test',
            'Ask which hardness tester was used',
          ],
          answer: 'Ask whether the conversion is confirmed by a tensile test on this batch',
          close: 'Ask which hardness tester was used',
          why: 'A conversion is an estimate. When the strength matters, you ask for a measured tensile test. The make of the tester says little about that.',
        },
      ],
      situation: {
        scene: 'At a supplier audit for forged flanges, the quality manager proudly shows that every forging gets a Rockwell test, and that the result is converted to a tensile strength for the certificate. No tensile tests are done.',
        ask: 'What do you ask?',
        model: 'What does the order or the material standard require: a measured tensile test per heat, or is hardness accepted? Converted strength is an estimate, so if the customer specification asks for Rm, Rp0.2 and elongation, a conversion doesn’t meet it. Where on the forging is the hardness measured, and is the surface skin removed first? Hardness is a good 100% screening check; ask whether a tensile test per heat or per batch can be added.',
        rubric: [
          'Distinguishes measured tensile values from converted estimates',
          'Checks the requirement in the order or standard',
          'Keeps hardness as a screening check and asks about surface preparation',
        ],
      },
      sayIt: 'Explain to a buyer in 60 seconds what a tensile test report tells you and why a converted hardness is not the same thing.',
      terms: [
        {
          term: 'Test specimen',
          def: 'A machined bar cut from the material, pulled in the tensile test.',
        },
        {
          term: 'Gauge length',
          def: 'The marked length over which stretch is measured in a tensile test; usually 5.65 × √(cross-section).',
        },
        {
          term: 'Proof strength',
          def: 'Rp0.2: the stress that leaves 0.2% permanent stretch; used when there is no clear yield point.',
        },
        {
          term: 'Elongation after fracture',
          def: 'A: how much longer the gauge length is after the break, in %; a measure of ductility.',
        },
        {
          term: 'Vickers',
          def: 'Hardness test with a diamond pyramid (HV); small loads can measure thin layers.',
        },
        {
          term: 'Hardness conversion',
          def: 'Translating one hardness scale into another, or into an estimated tensile strength, with ISO 18265 tables; approximate.',
        },
      ],
    },
    {
      id: 'eng.mechanics.toughness',
      gist: 'Toughness is the energy (J) a material absorbs before it breaks (impact test); carbon steel turns brittle below a certain temperature, austenitic stainless does not.',
      title: 'Toughness, brittle fracture and the Charpy test',
      pre: [
        {
          q: 'Two structural steels are called S355JR and S355J2. What is the difference?',
          options: [
            'J2 is impact tested at −20 °C, JR at +20 °C',
            'J2 has a higher yield strength than JR, by about 10%',
            'J2 contains more chromium, so it rusts less',
            'JR is for welding, J2 only for bolting',
          ],
          answer: 'J2 is impact tested at −20 °C, JR at +20 °C',
          why: 'Both need 27 J in the Charpy test; JR at +20 °C, J2 at −20 °C (EN 10025-2). The yield strength is the same.',
        },
      ],
      parts: [
        {
          id: 'charpy',
          title: 'Toughness and the impact test',
          teach: [
            'Toughness is the energy a material absorbs before it breaks, and its resistance to a crack running through it. Strength and toughness are different: very hard steel is strong but often not tough.\n\nThe Charpy test (EN ISO 148-1) measures it. A 10 × 10 × 55 mm bar with a 2 mm V-shaped notch is broken by a swinging pendulum; the energy it absorbs, in joules (J), is the impact energy.',
          ],
          why: [
            'A crack runs on when there is enough energy to keep tearing new material. Tough material uses a lot of energy on deformation around the crack tip, brittle material hardly any. The impact test measures that difference with one blow.',
          ],
          simpler: [
            'Think of a glass and a plastic cup that you drop. The glass shatters at once; the cup dents and stays whole. Toughness is how much of a blow a material absorbs before it breaks.',
          ],
          ask: ['r4'],
        },
        {
          id: 'grades',
          title: 'JR, J0, J2 and K2',
          teach: [
            'Structural steels carry a quality grade after the yield number: JR means at least 27 J at +20 °C, J0 at 0 °C, J2 at −20 °C, and K2 means 40 J at −20 °C (EN 10025-2).\n\nThe certificate shows three specimens per test. EN 10025 takes the average against the minimum, and lets one value fall below it, but not below 70% of the minimum.',
          ],
          why: [
            'Steel gets more brittle in the cold, so the test is done at a fixed temperature to compare grades. Each grade fixes a temperature and a minimum. The letters say something about cold and blows, not strength.',
          ],
          simpler: [
            'Think of a coat for a cold winter: you choose it for the lowest temperature you walk outside in. The letters after the steel name are such a coat label: the steel is tested at a certain cold.',
          ],
          example: {
            kind: 'faded',
            text: 'A steel supplier delivers S355J2 plate for an outdoor transport bridge. The 3.1 certificate shows three impact values (Charpy V) at −20 °C: 31, 24 and 35 J. The average is 30 J, above the 27 J that J2 requires. The lowest single value is 24 J. The lower limit for a single value is 70% of 27 J, about 19 J.',
            ask: 'Does the batch meet J2, and is that enough for this bridge?',
            reveal: 'Yes, the batch passes: the average is above the minimum and no single value drops below the lower limit. The margin is small though, 3 J on the average.\n\nFor an outdoor bridge in a Dutch winter J2 is fine. If a part takes blows in the cold, ask for K2 (40 J) and ask who has fixed the lowest service temperature.',
          },
          ask: ['r0', 'r1', 'c0'],
        },
        {
          id: 'transition',
          title: 'The ductile-to-brittle transition',
          teach: [
            'Ordinary carbon steels have a ductile-to-brittle transition: above a certain temperature they break tough and fibrous, below it they break like glass with little energy. The Liberty ships of the Second World War, some of which cracked in cold seas, made this famous.\n\nAustenitic stainless steels such as 304 and 316, and aluminium, have no such transition: they stay tough in the cold. That is why cryogenic tanks use them.',
          ],
          why: [
            'In carbon steel, layers of atoms slide less easily in the cold. When warm they slide and the steel deforms in a ductile way; when cold it breaks instead. Austenitic stainless steel and aluminium keep sliding.',
          ],
          simpler: [
            'Think of chocolate. From the fridge it breaks into sharp pieces, at room temperature it still bends. Carbon steel behaves like that: in the cold it breaks suddenly. Stainless steel stays tough in the cold.',
          ],
          ask: ['r2'],
        },
        {
          id: 'risk',
          title: 'When brittle fracture threatens',
          teach: [
            'Brittle fracture becomes more likely with low temperature, thick sections, fast loading such as an impact, and a sharp notch or crack. A crane on an outdoor quay in winter, or a thick welded frame with a crack at a weld, has all of them.\n\nFracture toughness, a material property often written KIc, says how large a crack a part tolerates at a given stress. It matters for heavy, high-stress parts; most plant engineers meet it only in failure reports.',
          ],
          why: [
            'Brittle fracture needs a sharp spot where stress gathers, and a fast blow where the material has no time to deform. In thick material the middle cannot give way sideways. Cold makes it worse.',
          ],
          simpler: [
            'Think of a sheet of ice on a ditch. A calm footstep holds, but a hard blow on a single spot splits it, especially if there is already a crack in it.',
          ],
          ask: ['r5'],
        },
        {
          id: 'hydrogen',
          title: 'Hydrogen embrittlement',
          teach: [
            'Hydrogen embrittlement is a separate trap. High-strength steels, roughly above 1,000 MPa tensile strength such as 10.9 and 12.9 bolts, can absorb hydrogen during pickling or electroplating and crack hours or days after they are tightened, without any overload.\n\nISO 4042 describes baking after plating, which lowers the risk but does not remove it; hot-dip galvanised bolts stop at class 10.9 (ISO 10684). Hydrogen cracks in welds are covered in Welding and joining. The sharp question for broken plated bolts: “Which class, which coating, and was it baked?”',
          ],
          why: [
            'Hydrogen is so small that it creeps between the atoms of the steel. Under stress it gathers at the weak spots and makes the steel brittle, sometimes only after hours. Stronger steel is under more stress and so more sensitive.',
          ],
          simpler: [
            'Think of a wooden gate that soaked up rain and only warps and cracks after days. Hydrogen creeps into hard steel in the same way during plating. Only later, under the tension of the bolt, a crack starts.',
          ],
          ask: ['r3'],
        },
      ],
      said: 'What engineers say: “It’s outside and it gets knocked by forklifts. I want J2 at least, and no plated 12.9 bolts on that bracket.”',
      recall: [
        {
          q: 'A J2 plate shows three impact values at −20 °C: 41, 38 and 11 J. The average is 30 J, above the 27 J minimum. How do you read that?',
          options: [
            'The batch passes, because the average is above the minimum',
            'The batch fails: one value is below 70% of the minimum',
            'The batch passes, because 11 J is one bar out of three',
            'The 11 J bar is dropped, because the lowest of three does not count',
          ],
          answer: 'The batch fails: one value is below 70% of the minimum',
          why: 'The average meets 27 J, but J2 also limits a single value: it may be lower than the minimum, but not below 70% of it, about 19 J. At 11 J the batch fails.',
        },
        {
          q: 'A supplier offers plate in J2 or in K2 for a bridge in the cold. In what way do those two grades differ?',
          options: [
            'K2 requires more impact energy at the same temperature',
            'K2 is meant for a higher temperature than J2',
            'K2 and J2 differ in strength, not in toughness',
            'K2 and J2 are the same toughness class',
          ],
          answer: 'K2 requires more impact energy at the same temperature',
          why: 'J2 and K2 are both tested at −20 °C, but K2 requires more energy (40 J against 27 J). The difference is in toughness, not strength.',
        },
        {
          q: 'Which of these materials shows no ductile-to-brittle transition and stays tough in deep cold?',
          options: [
            'S235JR structural steel',
            'Grey cast iron, as used for machine beds',
            'Stainless steel 304',
            'Hardened tool steel at 60 HRC',
          ],
          answer: 'Stainless steel 304',
          why: 'Austenitic stainless steel and aluminium keep their toughness at low temperatures; carbon steels and cast iron lose it.',
        },
        {
          q: 'Electroplated 12.9 bolts on a press tool crack two days after assembly, without any overload. What is the most likely cause?',
          options: [
            'Fatigue from the press strokes in two days',
            'A tightening torque that was set too low',
            'Creep of the bolt steel at room temperature',
            'Hydrogen embrittlement from the plating',
          ],
          answer: 'Hydrogen embrittlement from the plating',
          why: 'High-strength bolts can take up hydrogen during plating and crack later under their own preload; baking after plating reduces the risk.',
        },
        {
          q: 'Which statements about toughness and the impact test are true? Select all that apply.',
          kind: 'all',
          options: [
            'Strong and tough mean the same thing',
            'A notched bar is broken by a swinging pendulum',
            'The impact energy tells you how hard the steel is',
            'Very hard steel is often strong, but not tough',
            'The absorbed energy is measured in joules',
          ],
          answers: [
            'A notched bar is broken by a swinging pendulum',
            'Very hard steel is often strong, but not tough',
            'The absorbed energy is measured in joules',
          ],
          why: 'The test breaks a notched bar with a pendulum and measures the absorbed energy in joules. Strength and toughness are different, and hardness is another measurement.',
        },
        {
          q: 'Which combination of material, thickness, temperature and load makes a brittle fracture most likely?',
          options: [
            'Carbon steel, thick section, frost, a blow and a sharp crack',
            'Austenitic stainless steel, thin plate, frost and a calm load',
            'Carbon steel, thin plate, summer weather and a calm load',
            'Aluminium, thick section, frost and a blow on the sharp crack',
          ],
          answer: 'Carbon steel, thick section, frost, a blow and a sharp crack',
          why: 'Brittle fracture needs carbon steel below the transition temperature, a thick section, a fast blow and a sharp notch. Stainless steel and aluminium stay tough in the cold.',
        },
      ],
      practice: [
        {
          q: 'Match each steel grade to its impact requirement.',
          kind: 'match',
          pairs: [
            ['JR', 'At least 27 J at +20 °C'],
            ['J0', 'At least 27 J at 0 °C'],
            ['J2', 'At least 27 J at −20 °C'],
            ['K2', 'At least 40 J at −20 °C'],
          ],
          why: 'JR, J0 and J2 ask for 27 J at ever lower temperatures (+20, 0 and −20 °C), and K2 asks for 40 J at −20 °C.',
        },
      ],
      situation: {
        scene: 'At a steel fabricator, purchasing wants to switch the steel for the frames of outdoor loading ramps from S355J2 to S355JR, which is cheaper and in stock. The ramps are used all winter and get hit by forklifts.',
        ask: 'What do you ask?',
        model: 'JR is only impact tested at +20 °C; J2 at −20 °C. The ramps stand outside in winter and see impacts, which is exactly where brittle fracture risk lies. Does the design standard or the customer ask for J2? What does the structural engineer say about the lowest service temperature? If the saving is small per ramp, is it worth the risk? Any change should be approved by engineering, not by purchasing alone.',
        rubric: [
          'Explains that JR and J2 differ in impact test temperature, not strength',
          'Links outdoor winter use and impacts to brittle fracture risk',
          'Asks for engineering approval and the requirement in the design standard',
        ],
      },
      sayIt: 'Explain to a buyer in 60 seconds why S355JR and S355J2 have the same strength but are not interchangeable.',
      terms: [
        {
          term: 'Toughness',
          def: 'The energy a material absorbs before breaking; its resistance to a running crack.',
        },
        {
          term: 'Charpy test',
          def: 'Impact test (EN ISO 148-1): a notched bar is broken by a pendulum and the absorbed energy, in J, is measured.',
        },
        {
          term: 'Impact energy',
          def: 'The energy in joules a Charpy specimen absorbs when it breaks.',
        },
        {
          term: 'Ductile-to-brittle transition',
          def: 'The temperature range in which carbon steel changes from tough to brittle fracture.',
        },
        {
          term: 'Fracture toughness',
          def: 'KIc: how large a crack a material tolerates at a given stress before it runs.',
        },
        {
          term: 'Hydrogen embrittlement',
          def: 'Delayed cracking of high-strength steel that took up hydrogen, for example during plating.',
        },
      ],
    },
    {
      id: 'eng.mechanics.traceability',
      gist: 'A material certificate only proves something while the heat number travels with the part; PMI catches many mix-ups, though XRF sees carbon poorly.',
      title: 'Material certificates, traceability and mix-ups',
      pre: [
        {
          q: 'A steel bar has a painted code like “H 4417852” on its end. What is that?',
          options: [
            'The order number of the customer, for the dispatch department',
            'The bar’s weight in grams, for the stock system',
            'The heat number, linking the bar to its certificate',
            'The price code of the stockholder',
          ],
          answer: 'The heat number, linking the bar to its certificate',
          why: 'The heat number identifies the melt the steel came from; the certificate gives the tests for that heat.',
        },
      ],
      parts: [
        {
          id: 'docs',
          title: 'Types of certificates',
          teach: [
            'EN 10204 defines the types of inspection documents. A 2.1 is only a declaration that the product meets the order. A 2.2 test report gives results of the maker’s routine tests, not necessarily from your batch. An inspection certificate 3.1 gives test results of the actual delivered batch, signed by the maker’s inspector, independent of production. A 3.2 is also signed by an inspector of the buyer or a third party.\n\nSafety-critical parts usually ask for 3.1; pressure equipment and offshore often 3.2.',
          ],
          why: [
            'The more a document proves, the more parties sign for it. A 2.1 is a promise from the maker, a 3.1 shows results from your batch signed by the maker’s inspector, and a 3.2 adds an independent inspector.',
          ],
          simpler: [
            'Think of a warranty card with a bicycle. A stamp from the shop says little, a mechanic’s report on your own bike says more. Certificates work like that: the more signatures on your own batch, the more proof.',
          ],
          ask: ['r1'],
        },
        {
          id: 'heat',
          title: 'The heat number',
          teach: [
            'The heat number is the identity of the melt, the batch of steel cast at the mill. It is stamped or painted on the bar and printed on the certificate.\n\nTraceability means you can follow that number from the certificate through cutting, machining and assembly to the finished part. Each time a bar is cut, the number must move to the pieces; once it is lost, the certificate no longer proves anything about the part.',
          ],
          why: [
            'Each melt has its own composition and properties. The number is the only link between the metal in your hand and the test on paper. If it is lost when sawing, the certificate proves nothing about that piece.',
          ],
          simpler: [
            'Think of the tracking label on a parcel: the number ties the parcel to its record. Peel the label off, and nobody knows which record belongs to the parcel. The number must stay on each piece in the same way.',
          ],
          ask: ['r4'],
        },
        {
          id: 'read',
          title: 'Reading a certificate',
          teach: [
            'Reading a certificate: does it name the right grade, dimension and delivery condition, for example 42CrMo4 quenched and tempered, Ø50? Are the measured yield, tensile strength, elongation and impact values above the minimums of the standard for that size? Does the chemistry fit?\n\nA certificate can also be wrong or even forged. If numbers look too round, or identical across heats, ask questions.',
          ],
          why: [
            'A certificate only means something if it matches what you ordered. You compare grade, size and condition with the order, and the measured values with the minima. Too round or identical figures suggest a copy or error.',
          ],
          simpler: [
            'Think of a till receipt that you check before leaving the shop. Is everything on it that you bought, are the amounts right? You check a certificate the same way: does it say what you ordered, and do the figures meet the requirements?',
          ],
          ask: ['r3'],
        },
        {
          id: 'mixup',
          title: 'Mix-ups and PMI',
          teach: [
            'A material mix-up is common and invisible: C45 and 42CrMo4 look the same, so do 304 and 316. PMI (positive material identification) checks the alloy on the spot, often with a handheld XRF analyser, a gun that reads the elements in seconds.\n\nXRF sees chromium, nickel and molybdenum well, but light elements such as carbon poorly; spark spectrometry (OES) can measure carbon. So XRF tells 304 from 316, but not a low-carbon steel from a medium-carbon one.',
          ],
          why: [
            'Some steel grades look identical but differ in alloy. An XRF gun measures the elements by exciting them with X-rays. It reads heavy elements well, but carbon is so light that its signal is missing.',
          ],
          simpler: [
            'Think of sugar and salt in identical jars. You cannot see the difference until you taste. A PMI measurement is that taste for steel: it reads the alloy on the spot, but does not taste every ingredient equally well.',
          ],
          ask: ['r2', 'r0'],
        },
        {
          id: 'action',
          title: 'What to do after a mix-up',
          teach: [
            'When a mix-up is found, the response follows the heat number: quarantine every bar of that heat, check which parts were already made from it, and ask the supplier for root cause.\n\nExperts argue about cost: 100% PMI on incoming bar costs time; skipping it costs a recall. Many plants do 100% PMI on stainless and alloy steel for critical parts, and sample checks elsewhere. A sharp question: “Can you show me the heat number on this part, and the certificate behind it?”',
          ],
          why: [
            'A single mix-up means more bars may match the certificate but not the heat. So you follow the heat number: you hold the heat, find what has already been made from it, and have the supplier find the cause.',
          ],
          simpler: [
            'Think of a food recall: a wrong batch and everything with the same batch code leaves the shelf. With steel you do the same: the whole heat on hold, and check what has already been made from it.',
          ],
          example: {
            kind: 'faded',
            text: 'A machinist receives 40 bars of 42CrMo4 quenched and tempered, Ø60, for drive shafts. The 3.1 certificate shows Rp0.2 760 MPa and Rm 980 MPa; the standard requires at least 650 MPa and 900 to 1,100 MPa at this size, so the values are fine. A PMI check with a handheld XRF on all 40 bars finds 3 bars with almost no chromium and no molybdenum. That is 7.5% of the bars.',
            ask: 'What are those three bars probably, and what do you do with the delivery?',
            reveal: 'Without chromium and molybdenum it is probably plain carbon steel such as C45. XRF shows the missing chromium and molybdenum well, but it cannot tell how much carbon there is.\n\nPut the whole delivery in quarantine, mark the three bars, check whether shafts have already been sawn from this delivery and test them, and ask the steel dealer how the bars were mixed up. The certificate was right for the heat; the bars were not all from that heat.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What engineers say: “The cert is fine, but three bars don’t have any chrome in them. Somebody mixed the racks.”',
      recall: [
        {
          q: 'A PMI check on 120 incoming stainless bars finds 8 that are 304 instead of 316. What share of the bars is wrong, in %?',
          number: 6.67,
          tolerance: 0.1,
          unit: '%',
          hint: 'Divide the wrong bars by all bars checked and make it a percentage.',
          why: '8 / 120 = 0.0667 = 6.67%.',
        },
        {
          q: 'Which EN 10204 document gives test results of the delivered batch itself, signed by the maker’s inspector who is independent of production?',
          options: [
            'Inspection certificate 3.1',
            'Test report 2.2',
            'Declaration of compliance 2.1',
            'A delivery note with the grade on it',
          ],
          answer: 'Inspection certificate 3.1',
          why: 'A 3.1 gives specific test results for the batch; a 2.2 gives non-specific results, a 2.1 none at all.',
        },
        {
          q: 'Which mix-up can a handheld XRF analyser not reliably detect?',
          options: [
            '304 delivered instead of 316, both stainless',
            'Brass delivered instead of bronze',
            'Aluminium delivered instead of stainless, or the reverse',
            'A low-carbon steel instead of C45',
          ],
          answer: 'A low-carbon steel instead of C45',
          why: 'XRF reads heavier elements such as Cr, Ni and Mo well, but not carbon; C45 and a low-carbon steel differ mainly in carbon.',
        },
        {
          q: 'A 3.1 certificate for 42CrMo4, quenched and tempered, Ø60, shows Rp0.2 = 620 MPa, while the standard asks for at least 650 MPa at this size. What do you do?',
          options: [
            'Accept it: 620 is close enough to 650 for most use',
            'Accept it, but tighten the bolts a little less',
            'Hold the batch: it fails its own certificate',
            'Retest the hardness and use that instead',
          ],
          answer: 'Hold the batch: it fails its own certificate',
          why: 'The certificate itself shows non-conformity; the batch goes on hold until engineering and the supplier decide.',
        },
        {
          q: 'What belongs to good traceability of steel? Select all that apply.',
          kind: 'all',
          options: [
            'The certificate mentions the customer’s order number, not the heat number',
            'The number is stamped or painted on the part',
            'After sawing the number may disappear, the certificate stays valid',
            'The certificate is linked to the heat number in the order file',
            'The number can be followed from certificate to end product',
          ],
          answers: [
            'The number is stamped or painted on the part',
            'The certificate is linked to the heat number in the order file',
            'The number can be followed from certificate to end product',
          ],
          why: 'Traceability means the heat number is on the part and can be followed from certificate to end product. If it is lost when sawing, the certificate proves nothing any more.',
        },
        {
          q: 'A bar arrives at goods-in with a 3.1 certificate. Put the checks in the right order.',
          kind: 'order',
          items: [
            'Find the heat number on the bar and on the certificate',
            'Check that grade, size and condition match the order',
            'Compare the measured values with the minimums of the standard',
            'Take a PMI check on a few bars to confirm the alloy',
          ],
          why: 'First the heat number links the bar to its certificate. Then you see whether the certificate describes what you ordered, then whether the values meet the minimums, and finally a PMI check confirms on the spot that the metal is what the paper says.',
        },
      ],
      practice: [
        {
          q: 'For a hook block that failed, nobody can find out which heat the steel came from. What is the best improvement of the process?',
          kind: 'best',
          options: [
            'Add an extra inspector at the proof load',
            'Proof load the hooks more often',
            'Put the heat number on the pieces when sawing',
            'Let the supplier keep the certificate',
          ],
          answer: 'Put the heat number on the pieces when sawing',
          close: 'Add an extra inspector at the proof load',
          why: 'The number was lost at sawing. You fix it where it went wrong: a standard step that carries the number to each piece.',
        },
      ],
      situation: {
        scene: 'At a manufacturer of lifting equipment, a hook block failed a proof load test. During the investigation, nobody can find which heat of steel the hook was made from: the bar ends were cut off and thrown away.',
        ask: 'What do you propose for the process?',
        model: 'Traceability broke at the saw. Can we make transferring the heat number a fixed step at every cut, with a simple check, for example stamping the number on each piece or keeping it on the travel card? Safety-critical parts should carry the number to the end, and the certificate should be linked in the order file. PMI on incoming alloy bar is cheap compared with this investigation. Then we can look back for other parts from the same rack.',
        rubric: [
          'Finds the point where traceability was lost',
          'Proposes a standard step to transfer the heat number at each cut',
          'Suggests PMI or certificate checks at goods-in for critical material',
        ],
      },
      sayIt: 'Explain to a warehouse lead in 60 seconds why the painted number on the end of a bar matters.',
      terms: [
        {
          term: 'EN 10204',
          def: 'The standard for types of inspection documents for metal products: 2.1, 2.2, 3.1 and 3.2.',
        },
        {
          term: 'Inspection certificate 3.1',
          def: 'Document with test results of the delivered batch, signed by the maker’s inspector, independent of production.',
        },
        {
          term: 'Heat number',
          def: 'The identity of the melt the steel came from; it links a bar to its certificate.',
        },
        {
          term: 'Traceability',
          def: 'Being able to follow material from its certificate through every step to the finished part.',
        },
        {
          term: 'PMI',
          def: 'Positive material identification: checking the alloy on the spot, often with a handheld XRF analyser.',
        },
        {
          term: 'Material mix-up',
          def: 'A wrong grade delivered or used, often invisible because the steels look alike.',
        },
      ],
    },
    // Topic: Fatigue and failure
    {
      id: 'eng.mechanics.fatigue',
      gist: 'Fatigue breaks a part through repeated stress below yield, usually at a notch; stronger material helps little, removing the notch does.',
      film: 'eng.mechanics.fatigue',
      title: 'Fatigue and stress concentrations',
      pre: [
        {
          q: 'A shaft breaks after two years in service. The calculated stress was always well below yield. What is the most likely mechanism?',
          options: [
            'Fatigue: millions of load cycles grew a crack',
            'A single overload that went past the yield strength',
            'The steel softened from heat in the bearing',
            'Corrosion of the surface paint only',
          ],
          answer: 'Fatigue: millions of load cycles grew a crack',
          why: 'Repeated stress far below yield can still grow a crack over time.',
        },
      ],
      parts: [
        {
          id: 'cycles',
          title: 'Millions of small cycles',
          teach: [
            'Fatigue is, by many estimates, the most common way machine parts break: a load that repeats millions of times grows a small crack until the part snaps, even though the stress stays well below yield.\n\nEach repeat is one load cycle: for a rotating shaft that bends, one revolution is one cycle. A shaft at 1,500 rpm (revolutions per minute) sees over 2 million load cycles a day.',
          ],
          why: [
            'With each cycle the metal slips a very small amount at microscopic level, even well below the yield strength. Once is harmless, but the damage adds up to a crack. A bending, turning shaft collects millions of cycles a day.',
          ],
          simpler: [
            'Think of a paperclip that you bend back and forth. Bend it a little and nothing happens, but after enough times it snaps, even though you never bend it hard. Fatigue works like that: small bends add up to a fracture.',
          ],
          ask: ['r0'],
        },
        {
          id: 'marks',
          title: 'Beach marks in the fracture',
          teach: [
            'A fatigue fracture has a typical look. Beach marks, curved rings like the lines a wave leaves on sand, spread out from where the crack started. The crack grows a little in each period of running, and each stop or change of load leaves a ring.\n\nAt the end the remaining metal is too small and breaks at once: a rough, grainy final zone. A small final zone means the stress was low; the crack had time to grow.',
          ],
          why: [
            'The crack only grows while the load is on. Each period of turning pushes the crack tip a little further and leaves a ring. When the rest gets too thin, it gives way in a blow: the rough final fracture.',
          ],
          simpler: [
            'Think of the rings in a tree trunk: each ring is a period of growth, and together they tell the story from the middle outward. A fatigue fracture shows rings like that, fanning out from where the crack began.',
          ],
          ask: ['r1'],
        },
        {
          id: 'curve',
          title: 'The Wöhler curve',
          teach: [
            'The S-N curve plots stress (S) against the number of cycles to failure (N): the lower the stress, the more cycles a part survives. Many steels show an endurance limit: below roughly half their tensile strength, polished test samples survive 10 million cycles and are taken to last indefinitely.\n\nAluminium has no real limit: it eventually fails at any repeated stress, so designs state a life in cycles. Researchers also see steels fail far beyond 10 million cycles, so “infinite life” is a useful approximation, not a law.',
          ],
          why: [
            'The lower the stress, the smaller the damage per cycle, so the more cycles until fracture. In steel, below a threshold the damage is so small that no crack starts. Aluminium has no such threshold.',
          ],
          simpler: [
            'Think of climbing stairs: a step you do not notice, but countless steps tire your legs. And at a calm pace you last much longer than running. The life of a part depends on stress in the same way.',
          ],
          ask: ['r4'],
        },
        {
          id: 'notch',
          title: 'Notch effect',
          teach: [
            'Cracks start at a stress concentration: a spot where the shape makes the stress pile up. Think of sharp corners, holes, keyways (the slot in a shaft for a key, a steel block that locks a gear to it), threads, weld toes (where weld metal meets the plate), scratches and corrosion pits.\n\nA small round hole in a wide plate locally triples the stress. A generous radius where a shaft steps down, a smooth surface and shot peening (blasting with steel balls, which compresses the skin) can multiply fatigue life.',
          ],
          why: [
            'A notch forces the force to take a bend, and at the tip of the notch it piles up. There the stress rises locally far above the rest, so that is where the crack starts.',
          ],
          simpler: [
            'Think of a crisp packet that you open at the little nick. It tears exactly there, with little force, because the stress gathers at the nick. A notch in steel works like that.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'real',
          title: 'Why real parts break sooner',
          teach: [
            'Real fatigue strength is much lower than the polished-sample value: rough surfaces, larger sizes, corrosion and welds all cut it. So a static calculation that says “strong enough” proves nothing for a vibrating part.\n\nOn site, cracks are found with dye penetrant: a red liquid that seeps into cracks and shows them on a white coating. When a part breaks again after being replaced with a stronger one, suspect fatigue: ask about the cycles, the vibration and the corner radius.',
          ],
          why: [
            'A polished test bar has no notches and no roughness. A real part has a rough skin, a large size, corrosion and welds: each gives a weak spot where a crack starts. So the real limit is far lower.',
          ],
          simpler: [
            'Think of a rope that rubs along a rough edge. On paper it is just as strong, but the rubbed spot is the weak spot where it starts to fray. Roughness lowers the fatigue strength in the same way.',
          ],
          ask: ['r3'],
        },
        {
          id: 'shaft',
          title: 'A stirrer shaft that broke twice',
          film: true,
          example: {
            kind: 'worked',
            text: 'The shaft of an agitator, a mixer in a tank, broke at the end of its keyway twice in 18 months. After the first failure it was replaced with a stronger steel; it broke again in the same place. The fracture shows beach marks starting at the sharp corner of the keyway.\n\nTwo things combine: the liquid keeps pushing the impeller, the mixing blades on the shaft, to the same side, so the shaft bends and every revolution swaps tension and compression; and the sharp keyway corner concentrates that stress. An unbalanced impeller also makes the shaft vibrate. The fix: a rounded keyway end, an alignment check and a balanced impeller. Stronger steel alone did little, because high-strength steels are often more sensitive to notches. How often such failures come back, and what that says about the asset, is a topic of the module Reliability and asset strategy.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Look at those beach marks. It started at the keyway corner. Stronger steel won’t fix a sharp corner.”',
      recall: [
        {
          q: 'A bending shaft turns at 1,500 rpm. Why does it collect millions of load cycles in a few days?',
          options: [
            'Starting and stopping count as load cycles, the turning does not',
            'Each turn takes a point at the edge from tension to compression and back',
            'A load cycle is counted per hour of turning, not per turn',
            'At higher speeds the shaft gets stronger and counts fewer cycles',
          ],
          answer: 'Each turn takes a point at the edge from tension to compression and back',
          why: 'On a bending shaft a point at the edge goes from tension to compression and back with every turn. One turn is therefore one load cycle, and at 1,500 rpm that adds up fast.',
        },
        {
          q: 'What does a fatigue fracture surface typically show?',
          options: [
            'A stretched, necked break with a cup and cone shape, as after one overload',
            'Beach marks spreading from a start point, with a small rough final zone',
            'A flat, shiny break with arrow-shaped marks across the whole surface',
            'Smooth, melted metal along the edge, as after overheating',
          ],
          answer: 'Beach marks spreading from a start point, with a small rough final zone',
          why: 'The crack grows step by step, leaving rings, until the rest breaks suddenly.',
        },
        {
          q: 'Where on a shaft is a fatigue crack most likely to start?',
          options: [
            'In the middle of a smooth, polished section',
            'At the sharp corner of a keyway',
            'Inside the shaft’s centre',
            'On the painted surface far from any change in shape',
          ],
          answer: 'At the sharp corner of a keyway',
          why: 'Sharp changes in shape concentrate stress, and cracks start there.',
        },
        {
          q: 'A part fails by fatigue again after it was replaced with a stronger grade. What is the best next step?',
          options: [
            'Fit an even stronger grade of steel and keep the same design',
            'Remove the notch and the vibration: radius, finish, balance',
            'Paint the part so cracks cannot start at the surface',
            'Keep the design but replace the part twice as often',
          ],
          answer: 'Remove the notch and the vibration: radius, finish, balance',
          why: 'Fatigue is driven by repeated stress at a notch; removing either is more effective than a stronger material.',
        },
        {
          q: 'What is true about the Wöhler curve and the fatigue limit? Select all that apply.',
          kind: 'all',
          options: [
            'Lower stress gives more cycles to fracture',
            'Aluminium has a true fatigue limit',
            'Many steels have a fatigue limit with polished test bars',
            'A higher stress lengthens the life',
            'Infinite life is an approximation, not a law of nature',
          ],
          answers: [
            'Lower stress gives more cycles to fracture',
            'Many steels have a fatigue limit with polished test bars',
            'Infinite life is an approximation, not a law of nature',
          ],
          why: 'Lower stress gives more cycles to fracture. Many steels have a limit with polished bars, but infinite life is an approximation. Aluminium has no true limit.',
        },
        {
          q: 'A static calculation says a vibrating bracket is strong enough. What is the best reaction?',
          kind: 'best',
          options: [
            'Accept it: the stress is below the yield strength',
            'Choose a stronger steel and change nothing else',
            'Make the bracket thicker, so the stress drops',
            'Ask for the number of cycles, the stress range and the notches',
          ],
          answer: 'Ask for the number of cycles, the stress range and the notches',
          close: 'Make the bracket thicker, so the stress drops',
          why: 'A static calculation says nothing about repeated loads. Ask about the cycles, the stress range and the notches. Making it thicker does help, but does not tackle the notch.',
        },
      ],
      practice: [
        {
          q: 'Match each feature of a shaft to what it means.',
          kind: 'match',
          pairs: [
            ['A rough, grainy final fracture', 'The remaining metal broke in one blow'],
            ['A small final fracture', 'The stress was low and the crack had time'],
            ['A polished test bar', 'The limit from the test is higher than for a real part'],
          ],
          why: 'A rough final fracture is the blow in which the rest gave way, a small one points to low stress, and a polished bar gives a higher limit than a real part.',
        },
      ],
      situation: {
        scene: 'You’re at a packaging client. The welds on a conveyor frame crack every few months. Each time, a welder grinds the crack out and welds it again.',
        ask: 'What do you ask?',
        model: 'Where exactly do the cracks start: at the weld toe, and always in the same spot? What vibrates or loads that frame repeatedly: a drive, an unbalanced roller, a stop-start cycle? How many cycles per day does it see? Re-welding resets the crack but not the cause; can we reduce the vibration, move the weld away from the stress peak, or add a gusset, a stiffening plate, with smooth transitions?',
        rubric: [
          'Recognises repeated cracking at welds as likely fatigue',
          'Asks for the source and frequency of the repeated load',
          'Proposes a design or vibration fix instead of only re-welding',
        ],
      },
      sayIt: 'Explain fatigue to a plant manager in 60 seconds, and why a stronger part doesn’t always help.',
      terms: [
        {
          term: 'Fatigue',
          def: 'Failure by a crack that grows under repeated loading, below the yield strength.',
        },
        {
          term: 'Load cycle',
          def: 'One repeat of a changing load; for a bending, rotating shaft, one revolution.',
        },
        {
          term: 'Beach marks',
          def: 'Curved rings on a fatigue fracture, spreading from where the crack started.',
        },
        {
          term: 'S-N curve',
          def: 'Stress against number of cycles to failure.',
        },
        {
          term: 'Endurance limit',
          def: 'The stress below which many steels survive 10 million cycles and are treated as lasting indefinitely; aluminium has none.',
        },
        {
          term: 'Stress concentration',
          def: 'A local stress peak at a hole, corner, keyway or weld toe.',
        },
      ],
    },
    {
      id: 'eng.mechanics.fracture',
      gist: 'The fracture surface tells how a part failed: necking points to ductile overload, beach marks to fatigue; keep both halves dry and apart.',
      title: 'Reading a broken part',
      pre: [
        {
          q: 'A steel bolt broke. The fracture is dull grey and fibrous, and the bolt is visibly thinner just next to the break. What happened most likely?',
          options: [
            'Fatigue over many months of vibration and load',
            'Brittle fracture in the cold, without any warning',
            'Hydrogen embrittlement after plating',
            'A ductile overload: it was pulled too hard once',
          ],
          answer: 'A ductile overload: it was pulled too hard once',
          why: 'Necking and a dull, fibrous surface are the signs of a ductile overload fracture.',
        },
      ],
      parts: [
        {
          id: 'types',
          title: 'The fracture surface tells',
          teach: [
            'The fracture surface, the face of the break, tells how a part failed. Fractography is the study of it, from the naked eye and a magnifier up to an electron microscope in a lab.\n\nThree basic types: an overload fracture, a single load too high for the part; a fatigue fracture, a crack that grew under repeated loads; and fracture helped by the environment, such as corrosion or hydrogen. Each leaves its own marks.',
          ],
          why: [
            'A fracture is the last moment of a process, and that process leaves marks on the surface. A single overload, a growing crack and an attack by the environment each break the metal in their own way.',
          ],
          simpler: [
            'Think of an X-ray at the doctor’s. The doctor sees from the break line whether the bone broke by a blow or by a stress fracture from long walking. A fracture surface in metal tells how the part failed in the same way.',
          ],
          ask: ['r4'],
        },
        {
          id: 'ductile',
          title: 'Ductile or brittle overload',
          teach: [
            'A ductile overload fracture shows necking, the part got thinner before it broke, and a dull, grey, fibrous surface. A round bar often breaks as cup and cone: one half hollow, the other pointed.\n\nA brittle overload fracture is flat, often shiny or grainy, with hardly any deformation. Chevron marks, V-shaped ridges on the surface, point back to where the crack started, like arrows.',
          ],
          why: [
            'Ductile metal stretches and thins before it tears, so you get necking and a fibrous surface. Brittle metal does not stretch, and the crack races through with a flat surface. The V-ridges point back to the start.',
          ],
          simpler: [
            'Think of wet clay and a dry lump of clay. Pull the wet clay and it thins and stretches. The dry lump snaps flat without stretching. Ductile and brittle steel behave like that.',
          ],
          ask: ['r3'],
        },
        {
          id: 'fatigue',
          title: 'Reading fatigue',
          teach: [
            'A fatigue fracture shows beach marks spreading from the start, and a rough final zone where the rest broke at once. The size of that final zone shows the load: small means a low nominal stress and a long life; large means a high stress.\n\nRatchet marks, small steps on the edge between several crack starts, point to several origins: a high stress or a sharp stress concentration all around, such as a sharp shoulder on a shaft.',
          ],
          why: [
            'A big load makes the crack grow fast until a big remainder breaks, a small load lets it grow long. The final fracture measures the stress. Several starting points mean high stress or a sharp notch all round.',
          ],
          simpler: [
            'Think of a window pane that a pebble hit. A pebble hitting the pane gives a star of cracks. If you see several stars, several pebbles hit the pane. Ratchet marks point to several starting points in the same way.',
          ],
          example: {
            kind: 'worked',
            text: 'The drive shaft of a conveyor broke after 14 months. Behind its gearbox the shaft turns at about 58 rpm, 24 hours a day: in 14 months that is some 35 million load cycles.\n\nThe fracture shows beach marks from one origin at the end of a keyway and a small final zone, about 15% of the section. Reading: one crack start, a low nominal stress, a long time growing. That points to the keyway corner and a bending load, perhaps a misaligned coupling, not to a material too weak.',
          },
          ask: ['r0', 'r1', 'c0'],
        },
        {
          id: 'aid',
          title: 'First aid for a fracture',
          teach: [
            'First aid for a broken part matters more than the analysis. Keep both halves dry and don’t fit them together: the surfaces get damaged. Don’t wire-brush, clean or oil them. Photograph the part in place before it is removed.\n\nWrite down the running hours, the load and anything unusual before the failure, and keep a sister part, an unbroken one from the same batch, for comparison. A lab can only read what is left.',
          ],
          why: [
            'The fine marks on the surface are thin and fragile. Any touch, brush or oil wipes them out. A break can be read only once, so you keep it as it is and record what happened before the break.',
          ],
          simpler: [
            'Think of a vase that fell to pieces and that you want to glue. You do not push the shards together, because the edges would grind. Keep a broken shaft the same way: dry, apart and photographed.',
          ],
          ask: ['r2'],
        },
        {
          id: 'lab',
          title: 'The lab and the sharp question',
          teach: [
            'A lab failure analysis typically adds a hardness test, a microscope look at the steel’s structure, and a chemical analysis, to check whether the material and heat treatment were right. Expect days to weeks, and a cost often in the low thousands of euros.\n\nThe module Reliability and asset strategy shows how to see whether failures are random or wear-out. Here you learn to read one broken part. The sharp question: “Where did the crack start, and why there?”',
          ],
          why: [
            'A lab reads what the fracture itself does not show: hardness, structure and composition. It costs time and money, but without it you do not know whether material, heat treatment or design was the cause.',
          ],
          simpler: [
            'Think of a gardener with a sick plant. The leaves tell something, but a soil sample shows what the leaves cannot. It takes longer, but it points to the real cause. A lab does that for a broken part.',
          ],
          ask: ['r5'],
        },
      ],
      said: 'What engineers say: “Don’t touch the fracture. Bag both halves, take photos, and find me a sister shaft from the same batch.”',
      recall: [
        {
          q: 'A shaft breaks by fatigue and shows a small final fracture. What does that say about the loading?',
          options: [
            'The stress was high and the crack grew fast',
            'The nominal stress was low and the crack had time to grow',
            'The part was overloaded by a single blow',
            'The part was too tough for the load',
          ],
          answer: 'The nominal stress was low and the crack had time to grow',
          why: 'A large final fracture means the crack gave way fast at high stress. A small final fracture means the crack could grow for long at a low nominal stress.',
        },
        {
          q: 'A fatigue fracture on a shaft shoulder shows ratchet marks all around the edge. What do they point to?',
          options: [
            'Many crack starts: a high stress or a sharp notch all round',
            'One crack start, with a very low stress over a long time',
            'A brittle overload in the cold, from one single blow or impact',
            'Corrosion only, without any cycling load',
          ],
          answer: 'Many crack starts: a high stress or a sharp notch all round',
          why: 'Ratchet marks separate several crack origins; many origins mean the stress at the edge was high everywhere.',
        },
        {
          q: 'A gearbox shaft has just broken. What should the technicians do first with the two halves?',
          options: [
            'Fit them together to see how well they match',
            'Clean them with a wire brush first',
            'Keep them dry and apart, and photograph them',
            'Oil them against rust till the lab sees them',
          ],
          answer: 'Keep them dry and apart, and photograph them',
          why: 'Fitting, brushing or oiling destroys the fine marks a lab needs to read the fracture.',
        },
        {
          q: 'A flat, grainy fracture on a cold steel part shows chevron marks. What do they show?',
          options: [
            'How many load cycles the part has seen',
            'The hardness of the steel near the surface',
            'The direction the weld was laid',
            'Where the brittle crack started',
          ],
          answer: 'Where the brittle crack started',
          why: 'Chevron marks are V-shaped ridges on a brittle fracture that point back to the origin.',
        },
        {
          q: 'Which statements about reading a fracture are true? Select all that apply.',
          kind: 'all',
          options: [
            'An overload fracture comes from a single load that is too high',
            'A fatigue fracture comes from a single blow in the cold',
            'A fatigue fracture comes from a crack that grows under repeated loads',
            'Corrosion or hydrogen can assist a fracture',
            'The fracture surface shows nothing without a lab',
          ],
          answers: [
            'An overload fracture comes from a single load that is too high',
            'A fatigue fracture comes from a crack that grows under repeated loads',
            'Corrosion or hydrogen can assist a fracture',
          ],
          why: 'The three basic types are overload from a single load that is too high, fatigue from repeated loads, and fracture assisted by the environment. The surface already tells a lot before a lab is involved.',
        },
        {
          q: 'A supplier says: “That lab investigation costs thousands of euros, we will just replace the shaft.” What is the best reaction?',
          kind: 'best',
          options: [
            'Agree, a new shaft is cheaper than investigating the fracture surface',
            'First ask where the crack began and why there, or the next shaft breaks too',
            'Order a stronger shaft and leave the design as it is',
            'Mainly clean the broken shaft nicely and keep it',
          ],
          answer: 'First ask where the crack began and why there, or the next shaft breaks too',
          close: 'Order a stronger shaft and leave the design as it is',
          why: 'Without knowing where the crack began and why there, the same fault can break the next shaft. A stronger shaft without a cause is a gamble.',
        },
      ],
      practice: [
        {
          q: 'Match each fracture feature to what it says.',
          kind: 'match',
          pairs: [
            ['Necking and a dull, fibrous surface', 'Ductile overload'],
            ['Chevron marks on a flat surface', 'Brittle fracture; they point to the start'],
            ['Ratchet marks all round the edge', 'Several crack starts'],
          ],
          why: 'Necking and a fibrous surface belong to ductile overload, chevron marks point back to the start of a brittle fracture, and ratchet marks separate several crack starts.',
        },
      ],
      situation: {
        scene: 'At a feed mill, a bucket elevator shaft broke at night. The morning shift has already cleaned the pieces, put them in the scrap bin and fitted a new shaft. The plant manager asks you why it keeps happening.',
        ask: 'What do you ask and propose?',
        model: 'Can we get the pieces back out of the scrap bin, even if cleaned? Where did the crack start: at a keyway, a shoulder, a weld? Were there beach marks and a small final zone, or a single overload? How many hours did the shaft run, and what changed before? For next time, agree a simple rule: a broken part goes into a bag with a label and photos, not in the bin, and someone qualified looks at it before it is thrown away.',
        rubric: [
          'Tries to recover the evidence and reads the origin and fracture type',
          'Asks for running hours and changes before the failure',
          'Proposes a standard for keeping broken parts',
        ],
      },
      sayIt: 'Explain to a shift leader in 60 seconds why you should never clean or fit together a broken part before someone has looked at it.',
      terms: [
        {
          term: 'Fracture surface',
          def: 'The face of a break; its marks show how and where the part failed.',
        },
        {
          term: 'Fractography',
          def: 'The study of fracture surfaces, from the naked eye to the electron microscope.',
        },
        {
          term: 'Overload fracture',
          def: 'A break from a single load too high for the part; ductile with necking, or brittle and flat.',
        },
        {
          term: 'Chevron marks',
          def: 'V-shaped ridges on a brittle fracture that point back to where the crack started.',
        },
        {
          term: 'Ratchet marks',
          def: 'Small steps on the edge of a fatigue fracture between several crack starts.',
        },
        {
          term: 'Sister part',
          def: 'An unbroken part from the same batch, kept to compare with the failed one.',
        },
      ],
    },
    {
      id: 'eng.mechanics.snlife',
      gist: 'For welded steel details (slope 3), 20% less stress range gives about twice the life; Miner adds up damage until D = 1.',
      title: 'Calculating fatigue life',
      pre: [
        {
          q: 'A part vibrates with the same stress swing as before, but now a steady pulling stress is added on top. What happens to its fatigue life?',
          options: [
            'It gets shorter',
            'It stays the same, as only the swing counts',
            'It gets longer, as the part is held tight',
            'It becomes unlimited, as the load is steadier',
          ],
          answer: 'It gets shorter',
          why: 'For unwelded parts, a tensile mean stress lowers the stress swing a part can survive (Goodman and similar rules).',
        },
      ],
      parts: [
        {
          id: 'range',
          title: 'Range, amplitude and mean',
          teach: [
            'A fatigue calculation starts with the stress cycle. The stress range Δσ is the difference between the highest and lowest stress: σmax − σmin. The stress amplitude is half of that, and the mean stress is the middle: (σmax + σmin) / 2.\n\nA shaft that swings from −100 to +100 MPa has a range of 200, an amplitude of 100 and a mean of 0. A bolt swinging from 400 to 460 has a range of only 60 but a high mean.',
          ],
          why: [
            'A stress cycle has a high and a low point. The difference is the range, half of it the amplitude, the middle the mean stress. The same range can sit at another mean, with other damage.',
          ],
          simpler: [
            'Think of ebb and flood. The difference between lowest and highest water level is the range, the middle is the average level. Harbours can have the same range but a very different middle.',
          ],
          ask: ['r2'],
        },
        {
          id: 'mean',
          title: 'Mean stress and welds',
          teach: [
            'For unwelded parts, a tensile mean stress lowers the amplitude a part survives; the Goodman line is the classic way to correct for it. A compressive mean stress helps, which is why shot peening and rolled threads last longer.\n\nWelds behave differently: they hold tensile residual stresses near yield, so codes for welds use the stress range only and ignore the mean.',
          ],
          why: [
            'A tensile mean stress holds small cracks open, so they grow faster. Compression closes them. Welds already have tensile stress up to the yield strength from cooling, so the mean stress no longer matters.',
          ],
          simpler: [
            'Think of a tent cloth that is already taut: small gusts do more damage there than on a slack cloth. A tensile mean stress makes the cycles more harmful in the same way. Compression acts like a slack cloth.',
          ],
          ask: ['r4'],
        },
        {
          id: 'slope',
          title: 'The S-N curve and its slope',
          teach: [
            'On a log-log chart the S-N curve is close to a straight line: N = Nref × (Sref / S)^m. The slope m tells how sensitive life is to stress. For welded steel details m = 3: a 20% lower stress gives about twice the life. Smooth machined parts have a flatter curve, a larger m, so life is even more sensitive.\n\nFatigue life is the number of cycles a part survives at a stress level, read from that curve.',
          ],
          why: [
            'On a log-log graph the curve is a straight line. The slope says how strongly the life changes with stress. With slope 3 a small drop in stress gives a large gain in cycles.',
          ],
          simpler: [
            'Think of an incandescent bulb on slightly lower voltage: it lasts much longer. A small reduction gives a large gain in life. An S-N curve says how big that gain is for a part.',
          ],
          ask: ['r0'],
        },
        {
          id: 'miner',
          title: 'Adding damage with Miner',
          teach: [
            'Real parts see a mix of loads: many small cycles and a few big ones. Miner’s rule (Palmgren-Miner) adds the damage: for each level, cycles applied / cycles to failure, summed into D. At D = 1 failure is predicted.\n\nIt is a rough rule: tests show failures anywhere from about D = 0.3 to 3, and the order of loads matters. Some designers use D = 0.5 for safety; codes use D = 1 with safety factors on the stress.',
          ],
          why: [
            'Each cycle uses a bit of the life at that stress level. Cycles divided by cycles to failure gives that bit, and the bits add up. At a total of D = 1 the part is used up, roughly.',
          ],
          simpler: [
            'Think of a water bottle that you empty in sips: small sips and sometimes a large gulp. Each sip makes it a bit emptier. Each load level uses up part of the life in the same way, until the bottle is empty.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'marin',
          title: 'Why it is only an estimate',
          teach: [
            'The polished-sample endurance limit is cut down for real parts: Shigley’s Marin factors reduce it for surface finish, size, load type, temperature and reliability. A machined surface typically loses 10 to 30%, more in stronger steels; a rough forged surface can lose more than half.\n\nSo a fatigue calculation has big uncertainty: a factor of two in life is normal. Engineers argue less about the formula than about the load spectrum. The sharp question: “Where does the load data come from: measured or assumed?”',
          ],
          why: [
            'A test bar is smooth, small and made at room temperature. A real part has a rough skin, a large size, another temperature and a less certain load spectrum. Each deviation lowers the limit, so the uncertainty stays large.',
          ],
          simpler: [
            'Think of a car’s fuel use according to the factory. On the road with a roof box and rain it is higher. A life from the calculation is an estimate that can differ in real life in the same way.',
          ],
          example: {
            kind: 'faded',
            text: 'A welded machine part follows the S-N line N = 2,000,000 × (80 / Δσ)³. Per year it gets 200,000 cycles of 120 MPa (starts and stops) and 1,000,000 cycles of 80 MPa (normal running). At 120 MPa it survives 592,593 cycles, so the starts and stops give 0.34 damage per year. Normal running gives 0.50. Together that is 0.84 damage per year.',
            ask: 'About how long does the part last, and what gives more life: a stronger steel or fewer starts and stops?',
            reveal: 'At D = 0.84 per year the life is about 1 / 0.84 = 1.2 years. The starts and stops do 40% of the damage, though they are only a sixth of the cycles.\n\nFewer stops or a softer start gives more life than a stronger material, because the S-N line depends mainly on the stress range.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What engineers say: “The running load is harmless. It’s the start-stops: fifty a day at full torque eat up most of the life.”',
      recall: [
        {
          q: 'A redesign lowers the stress range of a welded detail by 20%. The S-N slope is 3. What happens to the life, roughly?',
          options: [
            'The life becomes 20% longer',
            'The life becomes about twice as long',
            'The life becomes about five times as long',
            'The life stays the same, because the slope decides it',
          ],
          answer: 'The life becomes about twice as long',
          why: 'With slope 3 the life grows with (1 / 0.8)³, about 1.95. A 20% drop in stress gives roughly a doubling of the life.',
        },
        {
          q: 'A part gets many small and sometimes large cycles, at different load levels. What does Miner’s rule add up?',
          options: [
            'The stresses of the levels, added together',
            'The cycles of the levels, added without dividing',
            'The amplitudes divided by the yield strength',
            'For each level the cycles divided by the cycles to failure',
          ],
          answer: 'For each level the cycles divided by the cycles to failure',
          why: 'For each load level you divide the number of cycles by the cycles to failure. You add those fractions up to D. At D = 1 Miner predicts failure.',
        },
        {
          q: 'The stress at a point swings between 50 and 150 MPa. What are the stress amplitude and the mean stress?',
          options: [
            'Amplitude 100 MPa, mean 50 MPa',
            'Amplitude 150 MPa, mean 100 MPa',
            'Amplitude 50 MPa, mean 100 MPa',
            'Amplitude 100 MPa, mean 100 MPa',
          ],
          answer: 'Amplitude 50 MPa, mean 100 MPa',
          why: 'Range 150 − 50 = 100, amplitude half of it = 50; mean (150 + 50) / 2 = 100 MPa.',
        },
        {
          q: 'A Miner calculation gives D = 1 at the end of the planned life. What does that mean?',
          options: [
            'Predicted failure, with wide real-life scatter',
            'The part is guaranteed to last exactly the planned life',
            'The part has used none of its fatigue life',
            'The stress is exactly at the endurance limit of the part',
          ],
          answer: 'Predicted failure, with wide real-life scatter',
          why: 'Miner’s rule is approximate; failures in tests range from roughly D = 0.3 to 3.',
        },
        {
          q: 'Which statements about mean stress, residual stress and fatigue of welded and non-welded parts are true? Select all that apply.',
          kind: 'all',
          options: [
            'Welded parts have no residual stress',
            'A tensile mean stress lowers the amplitude a non-welded part survives',
            'A compressive mean stress shortens the life',
            'Shot peening and rolled threads help through compressive stress',
            'Standards for welds look at the range and ignore the mean stress',
          ],
          answers: [
            'A tensile mean stress lowers the amplitude a non-welded part survives',
            'Shot peening and rolled threads help through compressive stress',
            'Standards for welds look at the range and ignore the mean stress',
          ],
          why: 'A tensile mean stress lowers the amplitude a non-welded part survives, and compression helps. Welds have residual stress, so standards use the range and ignore the mean stress.',
        },
        {
          q: 'A colleague gives a fatigue life for a shaft, without saying where the loads come from. What is the best follow-up question?',
          kind: 'best',
          options: [
            'How many decimals does the S-N curve give in the calculation?',
            'Which steel did you choose for the load cycles?',
            'Are the load data measured or estimated?',
            'Which calculator did you use for the cycles?',
          ],
          answer: 'Are the load data measured or estimated?',
          close: 'Which steel did you choose for the load cycles?',
          why: 'The biggest uncertainty is in the load spectrum, not in the formula. So ask where the load data came from: measured or estimated.',
        },
      ],
      practice: [
        {
          q: 'Put the steps of a life calculation in the right order.',
          kind: 'order',
          items: [
            'Determine the stress range per load level',
            'Read the cycles to failure from the S-N curve for each level',
            'Divide the cycles by that life',
            'Add the damage of the levels up to D',
          ],
          why: 'First the stress range per level, then the cycles to failure from the curve, then the ratio with the actual number of cycles, and finally add up to D.',
        },
      ],
      situation: {
        scene: 'At a packaging plant, a fatigue calculation by the machine builder says the new robot gripper arm lasts “22 years”. The plant wants to double the robot speed to raise output.',
        ask: 'What do you ask?',
        model: 'Doubling the speed doubles the cycles per year, so on the same stress the life roughly halves, to 11 years. But faster motion also means higher accelerations and so higher stresses: with m = 3, 26% more stress halves the life again. Which load spectrum did the calculation use: measured or assumed? Can the builder rerun it with the new speed and accelerations? And how will we check: an inspection for cracks at the weld or clamp after the first months?',
        rubric: [
          'Recognises that more cycles per year shortens the life in years',
          'Notes that higher accelerations raise stress, which cuts life steeply',
          'Asks for a rerun with real loads and an inspection plan',
        ],
      },
      sayIt: 'Explain to an operations manager in 60 seconds why a fatigue life of “22 years” is not a promise.',
      terms: [
        {
          term: 'Stress range',
          def: 'Δσ: the difference between the highest and lowest stress in a load cycle.',
        },
        {
          term: 'Stress amplitude',
          def: 'Half the stress range: how far the stress swings from the middle.',
        },
        {
          term: 'Mean stress',
          def: 'The middle of the stress cycle; a tensile mean lowers the fatigue strength of unwelded parts.',
        },
        {
          term: 'Fatigue life',
          def: 'The number of cycles a part survives at a given stress level.',
        },
        {
          term: 'Miner’s rule',
          def: 'Adds fatigue damage over load levels: the sum of cycles applied / cycles to failure; failure predicted at D = 1.',
        },
      ],
    },
    {
      id: 'eng.mechanics.weldfatigue',
      gist: 'For welded details the detail and stress range count, not the steel grade; with slope 3 the life is 2 million × (FAT / Δσ)³.',
      title: 'Fatigue of welded structures',
      pre: [
        {
          q: 'On a vibrating frame, why does a fatigue crack almost always start at a weld and not in the plate next to it?',
          options: [
            'Weld metal is always much softer than the plate',
            'Welds are painted less well, so they rust',
            'The weld is the thinnest part of the frame',
            'The weld toe is a notch, with residual stress',
          ],
          answer: 'The weld toe is a notch, with residual stress',
          why: 'The weld toe is a sharp change of shape, the weld leaves tensile residual stress, and small flaws act as ready-made crack starts.',
        },
      ],
      parts: [
        {
          id: 'weak',
          title: 'Why welds are weak',
          teach: [
            'Welds are the weak spots of a structure in fatigue. The weld toe, where weld metal meets the plate, is a notch; welding leaves residual stress, stress locked in by cooling, often near yield; and small flaws act as ready-made cracks.\n\nSo welded details are designed by stress range alone, with S-N curves from codes such as EN 1993-1-9 (Eurocode 3) or the IIW recommendations of the International Institute of Welding.',
          ],
          why: [
            'At the weld toe the shape runs sharply from plate to weld: a notch. Welding also leaves tensile stress up to about the yield strength, and small flaws are already cracks. So a crack starts there without losing time.',
          ],
          simpler: [
            'Think of the seam of a pair of trousers: the place where pieces of cloth are joined tears soonest. A weld is such a seam in steel, with a sharp transition and stress that stayed in.',
          ],
          ask: ['r4'],
        },
        {
          id: 'fat',
          title: 'The FAT detail category',
          teach: [
            'Each type of weld gets a detail category, also written FAT: the stress range in MPa it survives for 2 million cycles. A ground butt weld might be FAT 100 or more, a fillet-welded attachment 71 or 80, a poor detail 36.\n\nWith slope 3, life = 2 million × (FAT / Δσ)³. A better detail beats a stronger steel: as-welded details have about the same fatigue strength in S235 as in S690.',
          ],
          why: [
            'A weld detail has its own S-N curve, captured in a number: the stress range at which it reaches 2 million cycles. A better shape has a higher number. The steel grade hardly matters: notch and residual stress decide.',
          ],
          simpler: [
            'Think of the stars of a hotel. The number says how well the hotel performs, regardless of what it cost to build. A FAT value says in the same way how well a weld detail resists fatigue.',
          ],
          example: {
            kind: 'faded',
            text: 'The frame of a vibrating screen has a bracket attached with fillet welds, detail category 71. Strain gauges measure a stress range of 60 MPa and the screen makes about 3 million cycles per year. By the formula the life is 3.3 million cycles, about 1.1 years. The supplier proposes making the frame in S690. The engineer proposes a redesign with a smooth, ground transition, detail category 90, and a stiffener that brings the stress range to 45 MPa. That is good for 16 million cycles, about 5.3 years.',
            ask: 'Which proposal lengthens the life, and what does S690 do for it?',
            reveal: 'The redesign lengthens the life from 1.1 to 5.3 years: a better detail and a lower stress range multiply the life.\n\nS690 changes almost nothing: the fatigue strength of a welded detail hardly depends on the steel grade, so the life stays about 1.1 years.',
          },
          ask: ['r0', 'r1'],
        },
        {
          id: 'hotspot',
          title: 'The hot-spot stress',
          teach: [
            'Real codes add more: a flatter slope or a cut-off at low stress ranges, partial safety factors, and a thickness correction for thick plates. The constant slope of 3 is a simplification for a first look.\n\nFor complex shapes where no category fits, engineers use the hot-spot stress: the stress at the weld toe read from FEA or strain gauges in a set way, compared with a hot-spot S-N curve.',
          ],
          why: [
            'With a complex shape no category fits. Then you read the stress close to the weld toe in a standard way, from FEM or strain gauges, and compare it with a curve made for that way of reading.',
          ],
          simpler: [
            'Think of measuring a fever: always at the same place, for example under the tongue. Measure somewhere else and you cannot compare the numbers. A hot-spot stress works like that: a fixed reading place at the weld toe.',
          ],
          ask: ['r5'],
        },
        {
          id: 'treat',
          title: 'Post-weld treatment',
          teach: [
            'Post-weld treatment can raise the fatigue strength of an existing weld toe: grinding it smooth, TIG dressing (remelting the toe), or hammer peening and HFMI (high-frequency mechanical impact), which leave compressive stress. The IIW gives credit for these, with conditions; they need a procedure and inspection.\n\nThe cheaper route is usually design: keep welds out of high-stress zones, avoid attachments ending on a tension flange, and give transitions a gentle shape.',
          ],
          why: [
            'Grinding smooth removes the sharp notch, remelting softens the transition and hammering with HFMI squeezes the skin into compressive stress. So the start spot of the crack gets stronger.',
          ],
          simpler: [
            'Think of a tile with a sharp edge that you file down. By rounding the edge no point is left where it can splinter. Grinding a weld toe smooth works like that.',
          ],
          ask: ['r2'],
        },
        {
          id: 'plan',
          title: 'Inspection and returning cracks',
          teach: [
            'Welded frames that vibrate need an inspection plan: where cracks will appear first, how often to look, and with which method. Visual and dye penetrant find surface cracks; the module Welding and joining explains the NDT methods.\n\nA crack ground out and rewelded without changing the detail or the stress usually returns, often faster. The sharp question: “Which detail category is this, what is the stress range, and who checks it?”',
          ],
          why: [
            'A crack that is ground out and welded shut has the same notch, the same residual stress and the same load, so it comes back. Without an inspection plan you do not know where to look and how often.',
          ],
          simpler: [
            'Think of a check-up at the dentist. They look at the same places at fixed moments, so they find small problems before they hurt. A vibrating frame needs such a plan.',
          ],
          ask: ['r3', 'c0'],
        },
      ],
      said: 'What engineers say: “S690 won’t help a fillet weld in fatigue. Change the detail or bring the stress range down.”',
      recall: [
        {
          q: 'A weld detail has FAT 80 and gets a stress range of 100 MPa. What does that say about the life?',
          options: [
            'The life is above 2 million cycles, because 100 is larger than 80',
            'The life is below 2 million cycles, because 100 is higher than 80',
            'The life equals 2 million cycles, because that is what FAT means',
            'The life depends mostly on the steel grade, not on the stress range',
          ],
          answer: 'The life is below 2 million cycles, because 100 is higher than 80',
          why: 'FAT is the stress range that goes with 2 million cycles. If the real range is higher than FAT, the life is shorter than 2 million. Here it is about 1 million.',
        },
        {
          q: 'A fillet-welded frame cracks in fatigue. The supplier proposes the same design in S960 instead of S355. What does that do for fatigue at the welds?',
          options: [
            'Little or nothing, for as-welded details',
            'It doubles the fatigue life, in line with the yield strength',
            'It removes the residual stress from welding',
            'It makes the welds immune to cracking',
          ],
          answer: 'Little or nothing, for as-welded details',
          why: 'The weld toe notch and residual stresses govern; codes give the same detail category for all structural steel grades.',
        },
        {
          q: 'Which treatment raises the fatigue strength of an existing weld toe?',
          options: [
            'Painting the weld with a thick coat',
            'Adding an extra layer of weld on top',
            'Grinding the toe smooth, or HFMI peening',
            'Heating the weld red-hot and quenching it in water',
          ],
          answer: 'Grinding the toe smooth, or HFMI peening',
          why: 'Grinding removes the notch and flaws; peening adds compressive stress. Both are recognised by the IIW, with conditions.',
        },
        {
          q: 'A new bracket must survive 5 million cycles at a stress range of 50 MPa. Detail category FAT 71 gives about 5.7 million by the formula. What is the verdict?',
          options: [
            'Plenty: the life is enough, so no check is needed',
            'Just enough: the margin is small, so check the stress',
            'Not enough, because the life is shorter than needed',
            'Cannot be judged without the steel grade',
          ],
          answer: 'Just enough: the margin is small, so check the stress',
          why: '5.7 million is just above 5 million. That passes, but the margin is small, and the stress range and weld details have scatter. So you check the measured stress.',
        },
        {
          q: 'Why are welded joints on a vibrating frame more sensitive to fatigue than the plate next to them? Select all that apply.',
          kind: 'all',
          options: [
            'Weld metal is too soft to carry repeated loads',
            'The weld toe acts as a notch',
            'Welding leaves tensile stress up to about the yield strength',
            'Welding makes the steel thicker and so stiffer',
            'Small weld flaws act as ready-made cracks',
          ],
          answers: [
            'The weld toe acts as a notch',
            'Welding leaves tensile stress up to about the yield strength',
            'Small weld flaws act as ready-made cracks',
          ],
          why: 'The weld toe is a notch, welding leaves residual stress up to about the yield strength, and small flaws act as cracks. That is why you design welds on stress range.',
        },
        {
          q: 'For a complex shape no detail category fits. How do you still get a life?',
          options: [
            'Take the highest stress from a FEM plot, even in a singularity',
            'Estimate a detail category from the weight of the frame',
            'Use the tensile strength of the plate as the FAT value',
            'Read the hot-spot stress at the weld toe and use a hot-spot curve',
          ],
          answer: 'Read the hot-spot stress at the weld toe and use a hot-spot curve',
          why: 'With complex shapes you read the hot-spot stress at the weld toe in a standard way and compare it with a hot-spot S-N curve.',
        },
      ],
      practice: [
        {
          q: 'Match each measure to what it does.',
          kind: 'match',
          pairs: [
            ['Grinding the weld toe smooth', 'Removes the sharp notch and small flaws'],
            ['HFMI hammering', 'Leaves compressive stress in the skin'],
            ['A stiffer design with a softer transition', 'Lowers the stress range at the detail'],
          ],
          why: 'Grinding removes the notch, HFMI leaves compressive stress, and another design lowers the stress range itself. That last one is usually the cheapest gain.',
        },
      ],
      situation: {
        scene: 'At a recycling plant, the welds on a shaker table crack every three to four months. Maintenance grinds them out and rewelds them. The plant manager wants to buy a new table in a higher-strength steel.',
        ask: 'What do you propose before buying?',
        model: 'A stronger steel won’t raise the fatigue strength of the welds. Where exactly do the cracks start, and what detail is that? Can we measure the stress range with strain gauges, or ask the maker for it? The fix is usually the detail and the stress: a smoother transition, the weld moved out of the peak, a stiffener, and perhaps toe grinding. Then an inspection plan with dye penetrant at the known spots, so cracks are caught early.',
        rubric: [
          'Explains that higher-strength steel does not help welded fatigue',
          'Asks for the crack location, detail and stress range',
          'Proposes detail redesign, possible toe treatment and an inspection plan',
        ],
      },
      sayIt: 'Explain to a plant manager in 60 seconds why rewelding a fatigue crack, or buying stronger steel, doesn’t stop it coming back.',
      terms: [
        {
          term: 'Residual stress',
          def: 'Stress locked into a part by welding or other processes, without any outside load.',
        },
        {
          term: 'Detail category',
          def: 'FAT: the stress range in MPa a weld detail survives for 2 million cycles in a fatigue code.',
        },
        {
          term: 'EN 1993-1-9',
          def: 'The Eurocode part for fatigue of steel structures, with detail categories and S-N curves.',
        },
        {
          term: 'Hot-spot stress',
          def: 'The stress at a weld toe read from FEA or strain gauges in a set way, for complex shapes.',
        },
        {
          term: 'Post-weld treatment',
          def: 'Grinding, TIG dressing or peening a weld toe to raise its fatigue strength.',
        },
      ],
    },
    // Topic: Heat treatment and material choice
    {
      id: 'eng.mechanics.materials',
      gist: 'Choose the material for the environment: 316 stainless resists chlorides better than 304, and two different metals in wet contact cause galvanic corrosion.',
      title: 'Common engineering materials',
      pre: [
        {
          q: 'A steel part weighs 3 kg. An aluminium part of exactly the same shape weighs roughly how much?',
          options: ['3 kg, as the shape is the same', 'About 2 kg', 'About 1 kg', 'About 0.3 kg'],
          answer: 'About 1 kg',
          why: 'Aluminium (2,700 kg/m³) is about a third as dense as steel (7,850 kg/m³).',
        },
      ],
      parts: [
        {
          id: 'steel',
          title: 'Carbon steel, the workhorse',
          teach: [
            'Carbon steel is the workhorse: iron with a little carbon, strong, stiff, cheap and weldable, with a density (mass per volume) of about 7,850 kg/m³. More carbon means harder and stronger, but harder to weld.\n\nIt rusts, so it is painted, galvanised (zinc-coated) or oiled. Structural grades such as S235 and S355 go into frames; medium-carbon and alloy grades such as C45 or 42CrMo4 into shafts and gears.',
          ],
          why: [
            'A little carbon in iron makes it strong and stiff, and more carbon makes it harder but harder to weld. Iron combines with oxygen and moisture into rust, so steel always needs a protective layer.',
          ],
          simpler: [
            'Think of an iron garden fence: strong and cheap, but without paint it soon turns brown. Carbon steel is such a fence: it carries a lot, but you must protect it with paint, zinc or oil.',
          ],
          ask: ['r0'],
        },
        {
          id: 'stainless',
          title: 'Stainless steel',
          teach: [
            'Stainless steel contains at least about 10.5% chromium, which forms a thin, invisible oxide layer that protects it. 304 (1.4301 in the European numbering) is the general grade; 316 (1.4401) adds molybdenum for better resistance to chlorides: salt and many cleaning and disinfecting agents. That is why food and pharma plants often specify it.\n\nStainless costs more, machines harder, and can still corrode: as pitting (small deep holes) or in crevices, narrow gaps where the oxide layer can’t repair itself.',
          ],
          why: [
            'The chromium in stainless steel forms a thin oxide layer that seals the steel. A damaged layer repairs itself while oxygen can reach it. Chlorides break the layer, and in narrow crevices no oxygen gets in.',
          ],
          simpler: [
            'Think of a scraped knee that closes by itself. Stainless steel repairs its protective film when air can reach it. If the spot is sealed off, in a narrow crevice, it cannot repair and the steel is still attacked.',
          ],
          ask: ['r1'],
        },
        {
          id: 'aluminium',
          title: 'Aluminium',
          teach: [
            'Aluminium weighs about a third of steel (2,700 kg/m³) and is about a third as stiff. Alloys such as 6082 or 7075 can match mild steel in strength. It machines fast and doesn’t rust.\n\nBut it has no endurance limit for fatigue, loses strength next to welds, and is attacked by strong alkaline cleaners such as caustic soda (sodium hydroxide). Its oxide layer protects it in neutral conditions, not in strong lye.',
          ],
          why: [
            'Aluminium has a low density and so little weight, but also little stiffness. The oxide layer keeps moisture out, except in strong caustic. Without a fatigue limit and with strength loss next to welds it does not suit every load.',
          ],
          simpler: [
            'Think of a box of polystyrene balls and a box of sand of the same size: the sand weighs much more. Aluminium is the box of balls next to steel: light, but also less stiff and with its own weak spots.',
          ],
          ask: ['r4'],
        },
        {
          id: 'cast',
          title: 'Cast iron and plastics',
          teach: [
            'Cast iron is iron with a lot of carbon, poured into moulds. It is cheap, casts into complex shapes and damps vibration well, so it is used for machine beds and pump housings, but grey cast iron is brittle.\n\nPlastics such as PA (nylon), POM (acetal) and PE-UHMW (ultra-high-molecular-weight polyethylene) are used for wear strips and guides: light and quiet, but far less stiff than metal. Under a constant load they show creep: they keep slowly deforming over weeks or months. Heat speeds it up.',
          ],
          why: [
            'Cast iron holds a lot of carbon in flakes that absorb vibration, but those flakes also let it break without stretching. Plastic chains slowly slide past each other under a constant load, and heat speeds that up: creep.',
          ],
          simpler: [
            'Think of a table on a thick carpet: the carpet dampens the shaking. Cast iron does that in a machine. Think also of a washing line that slowly sags under wet laundry: plastic sags like that under a fixed load.',
          ],
          ask: ['r2', 'r5'],
        },
        {
          id: 'galvanic',
          title: 'Galvanic corrosion',
          teach: [
            'Galvanic corrosion: put two different metals in contact in a wet environment and they form a battery. The less noble metal, the one that gives up electrons more easily, corrodes fast: aluminium or zinc against stainless steel, for example.\n\nOn site you see white powder around stainless bolts in an aluminium frame. The fix is to break the circuit: insulating washers and sleeves, sealant, or keeping it dry. The sharp question: which metals touch here, and does it get wet?',
          ],
          why: [
            'Two different metals with moisture between them form a battery. The less noble metal gives up electrons and dissolves, the noble metal stays whole. Remove the moisture or the contact and the current stops.',
          ],
          simpler: [
            'Think of a potato battery: different metal nails in a wet potato give current. With an aluminium frame and stainless bolts the same happens, and the aluminium dissolves instead of the potato.',
          ],
          example: {
            kind: 'worked',
            text: 'A food client is choosing the frame material for a new washdown machine, cleaned daily with chlorinated foam and sometimes with caustic soda. Painted carbon steel: paint flakes can end up in food, not acceptable in the product zone. Aluminium: light, but caustic cleaners attack it.\n\nStainless 304: common, but chlorides in the foam can cause pitting over time. Stainless 316: better against chlorides, but noticeably more expensive than 304 (the gap moves with nickel and molybdenum prices). The engineer picks 316 in the splash zone and 304 for the parts away from the product. For the plastic guides and wear strips, the module Injection moulding explains how polymers behave.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'What engineers say: “With chlorinated foam every day, 304 will pit in the splash zone. Spec 316 there, 304 is fine underneath.”',
      recall: [
        {
          q: 'Why does an aluminium part with the same shape as a steel part weigh a lot less?',
          options: [
            'Aluminium is softer, so there is less material in it',
            'The density of aluminium is about a third of that of steel',
            'Aluminium parts get a thinner wall',
            'Aluminium contains many air inclusions',
          ],
          answer: 'The density of aluminium is about a third of that of steel',
          why: 'With the same shape you have the same volume. Aluminium has a density of about 2,700 kg/m³ against 7,850 for steel, so it weighs about a third.',
        },
        {
          q: 'Why do food plants often specify 316 rather than 304 stainless steel?',
          options: [
            '316 is cheaper, and easier to buy in sheet, bar and tube sizes',
            'Its molybdenum resists chlorides from salt and cleaners better',
            '316 is magnetic, so metal detectors find its fragments',
            '316 welds more easily than any other stainless grade on the market',
          ],
          answer: 'Its molybdenum resists chlorides from salt and cleaners better',
          why: 'Chlorides cause pitting; molybdenum improves resistance to it.',
        },
        {
          q: 'A plastic bracket carrying a constant load slowly sags over several months. What is this called?',
          options: ['Fatigue', 'Creep', 'Corrosion', 'Yield'],
          answer: 'Creep',
          why: 'Creep is slow deformation under a constant load, common in plastics.',
        },
        {
          q: 'Stainless steel bolts hold an aluminium frame outdoors. After a year the aluminium around the bolts is badly corroded. Why?',
          options: [
            'The bolts were overtightened and crushed the aluminium around them',
            'Galvanic corrosion: wet contact with stainless attacks the aluminium',
            'Aluminium corrodes this fast outdoors anyway, with or without bolts',
            'The stainless bolts rusted first, and that rust then ate into the frame',
          ],
          answer: 'Galvanic corrosion: wet contact with stainless attacks the aluminium',
          why: 'Two different metals plus moisture form a cell; the less noble one corrodes.',
        },
        {
          q: 'What is true about aluminium as a construction material? Select all that apply.',
          kind: 'all',
          options: [
            'Caustic soda does not attack aluminium',
            'It weighs about a third of steel and is about a third as stiff',
            'Aluminium rusts just like steel',
            'It has no true fatigue limit',
            'Next to a weld it loses part of its strength',
          ],
          answers: [
            'It weighs about a third of steel and is about a third as stiff',
            'It has no true fatigue limit',
            'Next to a weld it loses part of its strength',
          ],
          why: 'Aluminium weighs about a third of steel and is about a third as stiff, has no true fatigue limit and loses strength next to welds. It does not rust, but strong caustic attacks it.',
        },
        {
          q: 'A pump on a new machine bed shakes the whole workshop. The bed must absorb that and not be too expensive. What is the best material?',
          kind: 'best',
          options: [
            'PE-UHMW, because it is light and quiet',
            'Aluminium, because it is light',
            'Hardened tool steel, because it is hard and strong',
            'Grey cast iron, because it damps vibration',
          ],
          answer: 'Grey cast iron, because it damps vibration',
          close: 'Aluminium, because it is light',
          why: 'Grey cast iron is cheap, can be cast in complex shapes and damps vibration well, hence the machine beds. Aluminium is light but damps less.',
        },
      ],
      practice: [
        {
          q: 'Match each material to its weak spot.',
          kind: 'match',
          pairs: [
            ['Carbon steel', 'Rusts without protection'],
            ['Stainless 304', 'Pitting by chlorides'],
            ['Aluminium', 'Is attacked by caustic soda'],
            ['PE-UHMW', 'Creep under a constant load'],
          ],
          why: 'Carbon steel rusts, 304 stainless pits in chlorides, aluminium dissolves in strong caustic, and plastics like PE-UHMW creep under a constant load.',
        },
      ],
      situation: {
        scene: 'You’re at a machine builder. To save weight and cost, the team wants to switch the steel frame of a washdown filling machine to aluminium.',
        ask: 'What do you ask?',
        model: 'Which cleaning agents does the customer use? Caustic cleaners attack aluminium, and chlorinated ones are hard on it too. The frame will be about a third as stiff with the same section: does that matter for vibration and alignment of the filler? How will it be joined to stainless parts without galvanic corrosion? And does welding weaken the alloy where the frame is loaded?',
        rubric: [
          'Asks about the cleaning chemicals and corrosion',
          'Raises the drop in stiffness',
          'Raises galvanic corrosion and weld strength',
        ],
      },
      sayIt: 'Explain to a buyer in 60 seconds why “just use aluminium, it’s lighter” is not a simple swap.',
      terms: [
        {
          term: 'Carbon steel',
          def: 'Iron with a little carbon: strong, stiff, cheap and weldable, but it rusts.',
        },
        {
          term: 'Stainless steel',
          def: 'Steel with at least about 10.5% chromium; 316 adds molybdenum for chloride resistance.',
        },
        {
          term: 'Aluminium',
          def: 'A third of the weight and a third of the stiffness of steel; no fatigue limit, attacked by caustic cleaners.',
        },
        {
          term: 'Cast iron',
          def: 'Iron with a lot of carbon, cast into shape; damps vibration well but grey cast iron is brittle.',
        },
        {
          term: 'Creep',
          def: 'Slow deformation under a constant load, especially in plastics and at high temperature.',
        },
        {
          term: 'Galvanic corrosion',
          def: 'Fast corrosion of the less noble metal when two different metals touch in a wet environment.',
        },
      ],
    },
    {
      id: 'eng.mechanics.heattreat',
      gist: 'Hardening makes steel with enough carbon hard but brittle, tempering trades hardness for toughness; stress relieving after welding helps stop a part distorting later.',
      film: 'eng.mechanics.heattreat',
      title: 'Hardness and heat treatment',
      pre: [
        {
          q: 'A medium-carbon steel shaft is heated until red-hot and then quenched in water. What happens to it?',
          options: [
            'It becomes soft and easy to machine',
            'Nothing changes; only slow cooling matters',
            'It becomes stainless at the surface',
            'It becomes very hard and brittle',
          ],
          answer: 'It becomes very hard and brittle',
          why: 'Fast cooling from the hardening temperature traps a hard, brittle structure; tempering is needed afterwards.',
        },
      ],
      parts: [
        {
          id: 'hardness',
          title: 'Measuring hardness',
          teach: [
            'Hardness is a material’s resistance to being dented. A tester presses a hard ball, diamond or cone into the surface and measures the dent. Three common scales: Brinell (HB) for softer steels and castings, Vickers (HV) for any material and thin layers, Rockwell C (HRC) for hardened steel.\n\nMild steel is about 120 HB; a hardened tool steel 60 HRC or more. Hardness tracks strength and wear resistance, and the test is quick and cheap, so it is a common incoming check.',
          ],
          why: [
            'A hard indenter presses a small dent into the surface. The harder the material, the smaller the dent. The scale depends on the indenter: a large ball for soft steel, a diamond cone for hardened steel.',
          ],
          simpler: [
            'Think of a marble that you press into butter and into hard cheese. In the butter it sinks deep, in the cheese it makes a tiny dent. A hardness tester does that with steel and measures the size.',
          ],
          ask: ['r0'],
        },
        {
          id: 'quench',
          title: 'Hardening by quenching',
          teach: [
            'Steel with enough carbon, roughly 0.3% or more, can be hardened. Heat it to roughly 800 to 900 °C, until its internal structure changes, then cool it very fast. That fast cooling is quenching: plunging the part into water, oil or a polymer solution. The steel becomes very hard, but also brittle.\n\nQuenching also causes distortion and sometimes quench cracks, especially at sharp corners and sudden changes in thickness.',
          ],
          why: [
            'Heated steel changes its structure. Cool slowly and it returns soft, cool fast and a hard, brittle form freezes in. The quick shrinking causes distortion and sometimes cracks.',
          ],
          simpler: [
            'Think of caramel: warm it is liquid, but cool it quickly and it turns hard and brittle. Quenching makes steel hard in the same way, and brittle too.',
          ],
          ask: ['r4'],
        },
        {
          id: 'temper',
          title: 'Tempering',
          teach: [
            'Then comes tempering: reheating to typically 150 to 650 °C, which trades some hardness back for toughness, the ability to take a blow without cracking. Low tempering keeps it hard (tools); high tempering makes it tough (shafts).\n\nQuench and temper together is how shafts, gears and tools get their properties. A quenched part that is never tempered can crack by itself, sometimes days later.',
          ],
          why: [
            'Quenched steel is full of stress and too brittle. Heating it again releases part of that stress and makes the structure a bit softer. You trade some hardness for toughness, and the higher you temper, the tougher it gets.',
          ],
          simpler: [
            'Think of a blacksmith who warms a knife again after hardening. The knife stays sharp but no longer snaps at the slightest tap. Tempering makes hardened steel usable.',
          ],
          ask: ['r1'],
        },
        {
          id: 'anneal',
          title: 'Annealing and stress relieving',
          teach: [
            'Annealing does the opposite: heating and then cooling slowly makes steel soft and easy to machine or form. Stress relieving is a gentler treatment, for steel typically around 550 to 650 °C, that removes internal stresses after welding or rough machining, so parts don’t warp (bend out of shape) later. The module Welding and joining explains what welding heat does to the steel.\n\nYou see the need when a welded frame moves after machining: the stresses locked in by welding are released as material is cut away.',
          ],
          why: [
            'Cooling slowly gives the atoms time to find their soft rest form. Stress relieving releases the frozen stress of welds. Machine without it and the stress is released and the part bends.',
          ],
          simpler: [
            'Think of a concrete slab that dries slowly under a damp cloth. Dried fast in the sun, it cracks from the stress. Steel after welding gets a calm cooling in the same way, so the stress disappears.',
          ],
          ask: ['r2'],
        },
        {
          id: 'surface',
          title: 'Surface hardening',
          teach: [
            'Case hardening gives a hard skin, the case, on a tough core: carburising (adding carbon to the surface at about 900 °C, then quenching), nitriding (nitrogen into the surface at around 500 °C, little distortion) and induction hardening (heating only the surface with an electric coil, then quenching). Gears and bearing seats use it.\n\nA drawing note like “58–62 HRC, case depth 0.8–1.2 mm” is a spec to check, not decoration. The sharp question to a supplier: “Show me the hardness profile and furnace record for this batch.”',
          ],
          why: [
            'Wear and fatigue start at the surface, but a blow must be absorbed by the core. So you harden only the outer layer and leave the core tough. A gear gets a hard skin and a tough middle.',
          ],
          simpler: [
            'Think of a loaf with a hard crust and a soft crumb. The crust resists scratching, the crumb absorbs a squeeze. Surface hardening gives steel such a crust on a tough core.',
          ],
          ask: ['r3'],
        },
        {
          id: 'gears',
          title: 'Gears that wear too fast',
          film: true,
          example: {
            kind: 'worked',
            text: 'Gear teeth from a new supplier wear out within weeks. The drawing says “carburised and hardened, 58–62 HRC, case depth 0.8–1.2 mm”. The incoming hardness check measures 48 HRC at the surface.\n\nPossible causes: the carburising was skipped or too short, the surface lost carbon in the furnace, or the quench was too slow. Actions: quarantine the stock, cut one gear and measure the hardness profile in HV from the surface inward to see the real case depth, and ask the supplier for the furnace records and heat-treatment certificate for that batch.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'What engineers say: “The drawing says 58 to 62 HRC, we measure 48. At 48 that gear is just soft; it was never going to last. Cut one and check the case depth.”',
      recall: [
        {
          q: 'Which hardness scale is typically used for hardened steel?',
          options: ['Brinell (HB)', 'Rockwell C (HRC)', 'Shore A (for rubber)', 'Mohs (for minerals)'],
          answer: 'Rockwell C (HRC)',
          why: 'HRC is the standard scale for hardened steels; HB for softer steels and castings.',
        },
        {
          q: 'Why is steel tempered after quenching?',
          options: [
            'To make it harder still, since quenching alone leaves it soft',
            'To regain toughness, because quenched steel is too brittle',
            'To clean the scale off the surface before it is painted',
            'To make the surface stainless so it no longer rusts outdoors',
          ],
          answer: 'To regain toughness, because quenched steel is too brittle',
          why: 'Tempering trades some hardness for toughness.',
        },
        {
          q: 'A welded steel frame warps after it is machined. Which step before machining would most likely have prevented that?',
          options: [
            'Painting the frame before machining',
            'Stress relieving after welding',
            'Quenching the frame in cold water',
            'A hardness test on each of the welds',
          ],
          answer: 'Stress relieving after welding',
          why: 'Welding leaves internal stresses; machining releases them and the part moves. Stress relieving removes them first.',
        },
        {
          q: 'Which treatment gives a hard surface on a tough core?',
          options: [
            'Annealing: heating and cooling slowly so the whole part softens',
            'Case hardening, such as carburising or induction hardening',
            'Stress relieving at about 600 °C after welding or machining',
            'Galvanising: dipping the part in a bath of molten zinc',
          ],
          answer: 'Case hardening, such as carburising or induction hardening',
          why: 'Case hardening hardens only the surface layer, leaving the core tough.',
        },
        {
          q: 'Which statements about hardening are true? Select all that apply.',
          kind: 'all',
          options: [
            'Quenched steel is tough',
            'Steel with enough carbon can be hardened',
            'Quenching causes distortion and sometimes hardening cracks',
            'Steel without carbon becomes the hardest',
            'A quenched part that is not tempered can crack by itself',
          ],
          answers: [
            'Steel with enough carbon can be hardened',
            'Quenching causes distortion and sometimes hardening cracks',
            'A quenched part that is not tempered can crack by itself',
          ],
          why: 'Steel with enough carbon becomes hard by quenching, but also brittle: it can distort, crack, or even break by itself without tempering.',
        },
        {
          q: 'At incoming inspection a shaft that should be “hardened, 60 HRC” reads 120 HB. What is the best conclusion?',
          kind: 'best',
          options: [
            'The shaft is probably not hardened: hold it and ask questions',
            'A Brinell tester is not suited for hardened steel',
            'That is normal for hardened steel',
            'The shaft is too hard and must be tempered again',
          ],
          answer: 'The shaft is probably not hardened: hold it and ask questions',
          close: 'A Brinell tester is not suited for hardened steel',
          why: '120 HB belongs to plain structural steel, not to hardened steel of 60 HRC. So the shaft is probably not hardened. Holding it and asking questions is the logical step.',
        },
      ],
      practice: [
        {
          q: 'Put the steps of quench and temper in the right order.',
          kind: 'order',
          items: [
            'Heat the steel to roughly 800 to 900 °C',
            'Quench quickly in water or oil',
            'Temper at a lower temperature',
            'Check the hardness',
          ],
          why: 'You heat the steel, quench it quickly, temper it for toughness and finally check the hardness.',
        },
      ],
      situation: {
        scene: 'You’re at a machine builder. A supplier proposes dropping the nitriding step on a set of guide shafts “to save cost and two weeks of lead time”.',
        ask: 'What do you ask?',
        model: 'Why was nitriding specified: wear resistance, fatigue strength, or both? What surface hardness and depth does the drawing ask for, and what would the shafts have without it? Has anyone tested the life of untreated shafts in this application? If they wear faster, what does a field replacement cost compared with the saving? Engineering should approve any change to a heat-treatment spec in writing.',
        rubric: [
          'Asks what function the nitriding serves',
          'Asks for the spec and the effect on hardness, wear and life',
          'Compares the saving with the cost of earlier failures and asks for formal approval',
        ],
      },
      sayIt: 'Explain to a buyer in 60 seconds what hardening and tempering do, and why a heat-treatment note on a drawing matters.',
      terms: [
        {
          term: 'Hardness',
          def: 'Resistance to being dented, measured on the Brinell (HB), Vickers (HV) or Rockwell C (HRC) scale.',
        },
        {
          term: 'Quenching',
          def: 'Cooling hot steel very fast in water, oil or polymer to harden it; leaves it hard but brittle.',
        },
        {
          term: 'Tempering',
          def: 'Reheating quenched steel to 150–650 °C to trade some hardness for toughness.',
        },
        {
          term: 'Annealing',
          def: 'Heating and slowly cooling steel to make it soft and easy to machine or form.',
        },
        {
          term: 'Stress relieving',
          def: 'A gentle heat treatment that removes internal stresses after welding or rough machining.',
        },
        {
          term: 'Case hardening',
          def: 'Hardening only the surface layer: carburising, nitriding or induction hardening.',
        },
      ],
    },
    {
      id: 'eng.mechanics.designation',
      gist: 'A steel name gives the type and the composition or yield strength; all three of type, condition and size must be on the order.',
      title: 'Reading steel names: EN 10027 and material numbers',
      pre: [
        {
          q: 'A drawing calls for S355J2+N. What does the “+N” say?',
          options: [
            'That the steel contains nitrogen',
            'That it must be nickel-plated',
            'The delivery condition: normalised',
            'That it is a new grade, after 2019',
          ],
          answer: 'The delivery condition: normalised',
          why: 'After the plus sign comes the delivery condition; N means normalised, a heat treatment that gives an even, fine structure.',
        },
      ],
      parts: [
        {
          id: 'usage',
          title: 'Names by use',
          teach: [
            'EN 10027-1 sets how European steel names are built. Steels named by use start with a letter: S structural steel, E engineering steel, P for pressure equipment. The number is the minimum yield strength in MPa for the thinnest products: S355, P265.\n\nThe quality grade follows: JR, J0, J2 or K2 for the impact test. After a plus sign comes the delivery condition, how the steel is supplied: +N normalised, +AR as rolled, +QT quenched and tempered.',
          ],
          why: [
            'A name by use says what you do with the steel and which yield strength you get at minimum. The letter gives the purpose, the number the minimum yield strength, and the class and condition say how it is delivered.',
          ],
          simpler: [
            'Think of a postcode: letters and digits together point to a place. A steel name works like that: each letter and each digit says something about the purpose, the strength or the delivery.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'composition',
          title: 'Names by composition',
          teach: [
            'Steels named by chemistry tell you their composition. Unalloyed: C45 is carbon steel with 0.45% carbon. Low-alloyed: 42CrMo4 has 0.42% carbon; the 4 belongs to chromium, divided by a factor of 4: about 1% chromium, plus some molybdenum. The factor is 4 for Cr, Ni, Mn and Si, 10 for Mo, V and Cu, 100 for P, S and N.\n\nHigh-alloyed starts with X: X5CrNi18-10 has 0.05% carbon, 18% chromium, 10% nickel, in plain percent.',
          ],
          why: [
            'Here the name tells what is in the steel. The number before the letters is carbon in hundredths of a percent. The number after the elements is divided by a factor per element: it is not the percentage itself.',
          ],
          simpler: [
            'Think of the ingredients list on a packet. You read what is in it, and often in order from most to least. A steel name by composition is such a list, in letters and digits.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'number',
          title: 'The material number',
          teach: [
            'EN 10027-2 gives every steel a material number: 1.0577 for S355J2, 1.7225 for 42CrMo4, 1.4301 for X5CrNi18-10, which the US calls 304. The number is short, unambiguous and easy to search in a stock system.\n\nAmerican names such as AISI 4140 or 316L are common on the floor. 4140 is close to 42CrMo4, but close is not identical: chemistry ranges and test requirements differ.',
          ],
          why: [
            'Each steel grade gets a short, unambiguous number. That number is easy to search in a stock system, while names differ per standard or supplier. An American name is close but not identical.',
          ],
          simpler: [
            'Think of an ISBN of a book: a number that points to the same book anywhere in the world, even if the title differs. A material number points to a single steel grade in the same way.',
          ],
          ask: ['r5'],
        },
        {
          id: 'aluminium',
          title: 'Aluminium: alloy and temper',
          teach: [
            'Aluminium has its own system: EN AW-6082 is a wrought alloy (AW) of the 6000 series, aluminium with magnesium and silicon. The temper designation after it says how it was treated: O annealed and soft, T6 solution heat treated and artificially aged, the strong condition.\n\nWelding destroys T6 locally: next to the weld the alloy can lose a large part of its strength. The module Welding and joining explains the heat-affected zone.',
          ],
          why: [
            'The series says which element makes the alloy strong, the temper how it was treated. T6 is solution treated and artificially aged, and so strong. The heat of welding breaks that condition locally.',
          ],
          simpler: [
            'Think of an egg: raw or hard-boiled, the same egg in another state. The same alloy is soft when annealed and strong after ageing. The heat of welding makes the strong state weaker again around the weld.',
          ],
          ask: ['r4'],
        },
        {
          id: 'order',
          title: 'Grade, condition and size',
          teach: [
            'Name, number and condition belong together. 42CrMo4 annealed and 42CrMo4+QT are the same steel, but the first is soft for machining and the second has roughly one and a half times the yield strength, or more.\n\nA common failure: an order says only “42CrMo4”, and the stockholder delivers whatever is on the rack. Also, S355 meets 355 MPa only up to 16 mm thick; at 16 to 40 mm the minimum is 345. The sharp question: “Grade, condition and size: are all three on the order?”',
          ],
          why: [
            'The same name can be a soft or a strong material, and the minimum yield strength drops with thicker plate. So grade, condition and size together make the order. If one is missing, the dealer sends what is in stock.',
          ],
          simpler: [
            'Think of ordering curtains: width, length and fabric all belong in the order. Without a width you get what the shop has. For steel, grade, condition and size belong together on the order.',
          ],
          example: {
            kind: 'faded',
            text: 'A drawing for a drive shaft says: “42CrMo4+QT (1.7225), Ø80”. That is 0.42% carbon, about 1% chromium, some molybdenum and quenched and tempered. The standard gives a tensile strength of 900 to 1,100 MPa for it. A steel dealer offers “AISI 4140, annealed, Ø80” from stock, to save cost and lead time. Annealed steel is soft, well below 900 MPa.',
            ask: 'Is this offer an equivalent replacement, and what do you ask the steel dealer?',
            reveal: 'No. The composition is close, but annealed is soft and the shaft is designed for at least 900 MPa. Such a shaft would bend or wear fast.\n\nAsk for 4140 in condition +QT with a certificate, or 42CrMo4+QT itself. Or have the workshop harden and temper it with a certificate. Engineering approves every replacement in writing.',
          },
          ask: ['r1'],
        },
      ],
      said: 'What engineers say: “4140 annealed is not 42CrMo4 QT. Same family, a lot weaker. Send it to the heat treater or don’t use it.”',
      recall: [
        {
          q: 'In the low-alloy steel 34CrNiMo6 the 6 belongs to chromium, with factor 4. About how much chromium does it contain?',
          options: ['About 6%', 'About 1.5%', 'About 0.6%', 'About 24%'],
          answer: 'About 1.5%',
          why: 'The number after the elements is divided by the factor of chromium, so 6 by 4. That is about 1.5% chromium, not 6%.',
        },
        {
          q: 'A bracket is made of S355 plate 30 mm thick. Which yield strength do you use for the calculation?',
          options: [
            '355 MPa, because that is in the name',
            'Well above 355 MPa, because thicker plate is stronger',
            '345 MPa, from the table for 16 to 40 mm',
            'Any value, because the yield strength does not depend on thickness',
          ],
          answer: '345 MPa, from the table for 16 to 40 mm',
          why: 'The number in the name applies to the thinnest products. For 16 to 40 mm thickness the standard gives a minimum of 345 MPa. That is what you use for the bracket.',
        },
        {
          q: 'What does “+QT” behind a steel name mean?',
          options: [
            'Quenched and tempered',
            'Quality tested by a third party',
            'Quick turning, a free-machining grade',
            'Quarter-hard temper, as in aluminium',
          ],
          answer: 'Quenched and tempered',
          why: 'QT is the delivery condition quenched and tempered: hardened, then tempered for toughness.',
        },
        {
          q: 'What does the name X2CrNiMo17-12-2 tell you?',
          options: [
            'A low-alloy steel with 2% carbon, 17% nickel and some chromium',
            'A tool steel for cutting, hardened to 17 HRC',
            'An aluminium alloy of the 2000 series',
            'A stainless steel: 17% chromium, 12% nickel, 2% molybdenum',
          ],
          answer: 'A stainless steel: 17% chromium, 12% nickel, 2% molybdenum',
          why: 'X marks a high-alloyed steel with plain percentages; the 2 at the start is 0.02% carbon. It is 1.4404, known as 316L.',
        },
        {
          q: 'A designer chooses EN AW-6082-T6 for a welded aluminium frame. What is true about the name and the welding? Select all that apply.',
          kind: 'all',
          options: [
            'T6 means annealed and soft',
            'It is a wrought alloy from the 6000 series with magnesium and silicon',
            'AW stands for a casting alloy',
            'T6 is the strong temper: solution treated and artificially aged',
            'Welding can strongly lower the strength next to the weld',
          ],
          answers: [
            'It is a wrought alloy from the 6000 series with magnesium and silicon',
            'T6 is the strong temper: solution treated and artificially aged',
            'Welding can strongly lower the strength next to the weld',
          ],
          why: 'EN AW-6082 is a wrought alloy with magnesium and silicon. T6 is the strong temper, and welding lowers the strength next to the weld.',
        },
        {
          q: 'A buyer searches the stock system for 42CrMo4 and finds nothing under that name. Why does the material number 1.7225 help more?',
          options: [
            'The number is short and unambiguous, so easy to search',
            'The number also tells the delivery condition and the size',
            'The number is a price code of the steel dealer',
            'The number replaces the quality grade',
          ],
          answer: 'The number is short and unambiguous, so easy to search',
          why: 'EN 10027-2 gives each steel a short, unambiguous number that is easy to search, while names differ per standard or supplier. The condition and size are not in it.',
        },
      ],
      practice: [
        {
          q: 'Match each first letter of a steel name to its use.',
          kind: 'match',
          pairs: [
            ['S', 'Structural steel'],
            ['E', 'Engineering steel'],
            ['P', 'Steel for pressure equipment'],
          ],
          why: 'S stands for structural steel, E for engineering steel and P for pressure equipment. The number after it is the minimum yield strength in MPa.',
        },
      ],
      situation: {
        scene: 'At a machine builder’s goods-in, you see bars labelled only “42CrMo4” being booked into stock for drive shafts. The drawing says 42CrMo4+QT. The receiving clerk says, “It’s the right steel.”',
        ask: 'What do you ask?',
        model: 'Which delivery condition did we receive: QT or annealed? The name is the same, but the QT bar has roughly one and a half times the yield strength or more. Does the certificate show the condition and tensile values for this size? Does the purchase order state grade, condition and size, and does goods-in check all three? If the condition is missing, these bars should be held until it’s clear, before they become shafts.',
        rubric: [
          'Notices that the delivery condition is missing',
          'Explains that the condition changes the strength a lot',
          'Asks for order and goods-in checks on grade, condition and size',
        ],
      },
      sayIt: 'Explain to a buyer in 60 seconds how to read a steel name like S355J2+N or 42CrMo4+QT.',
      terms: [
        {
          term: 'EN 10027',
          def: 'The European standard for steel names (part 1) and material numbers (part 2).',
        },
        {
          term: 'Quality grade',
          def: 'The letters after a structural steel’s yield number, such as JR or J2, that set the impact test.',
        },
        {
          term: 'Delivery condition',
          def: 'How the steel is supplied, after a plus sign: +N normalised, +AR as rolled, +QT quenched and tempered.',
        },
        {
          term: 'Material number',
          def: 'The EN 10027-2 number of a steel, such as 1.7225 for 42CrMo4.',
        },
        {
          term: 'Temper designation',
          def: 'The letters after an aluminium alloy, such as O or T6, that say how it was treated.',
        },
      ],
    },
    {
      id: 'eng.mechanics.selection',
      gist: 'Material choice weighs function, process, supply and cost per part; a substitution is a design change, because equivalent from another standard is rarely identical.',
      title: 'Choosing and substituting materials',
      pre: [
        {
          q: 'Aluminium costs several times more per kg than structural steel. Can an aluminium part still be the cheaper option?',
          options: [
            'Yes, per part: less mass, faster machining',
            'No: the price per kg always decides in the end',
            'Only if it is welded rather than machined',
            'Only for parts under 100 grams',
          ],
          answer: 'Yes, per part: less mass, faster machining',
          why: 'Aluminium weighs about a third of steel and machines much faster, so the cost per part can come out lower.',
        },
      ],
      parts: [
        {
          id: 'function',
          title: 'Choosing by function and cost',
          teach: [
            'Material choice starts from the function: strength, stiffness, wear, corrosion, temperature, weight. Then the process: can it be machined, welded, formed and heat treated in your shop? Then supply: standard sizes, lead time, more than one source. Then cost per part, not per kg.\n\nMichael Ashby’s method, from his book on materials selection, ranks materials on such combinations, for example strength per kg or stiffness per euro.',
          ],
          why: [
            'The price per kilo says little about the price per part. A lighter material or one that machines faster can make the part cheaper, even if the kilo costs more. Function and process come before price.',
          ],
          simpler: [
            'Think of getting a pizza: the pizza itself is cheap, but the delivery counts. You look at the total price per pizza, not at the price of the dough. With material you look at the price per part in the same way.',
          ],
          example: {
            kind: 'faded',
            text: 'A machined bracket is made of S355: 2.4 kg, steel at € 1.50 per kg, machining 12 minutes at a machine hourly rate of € 80. That is € 3.60 material plus € 16.00 machining: € 19.60 per piece. The proposal: the same shape in aluminium EN AW-6082-T6. It weighs 0.83 kg at € 5.00 per kg, € 4.15, and machines in 6 minutes for € 8.00. Together € 12.15 per piece.',
            ask: 'Is the switch a good idea, and what must you check before you make it?',
            reveal: 'Aluminium is € 7.45 per piece cheaper. But with the same shape it is a third as stiff, has no fatigue limit and must be isolated from stainless bolts.\n\nCheck deflection, the load cycles and corrosion, and approve it as a design change. Only then is the saving real.',
          },
          ask: ['r0'],
        },
        {
          id: 'stiffness',
          title: 'Stiffness per kilo',
          teach: [
            'Specific stiffness, E divided by density, is almost the same for steel, aluminium and titanium: about 26 GPa per 1,000 kg/m³. So for a rod in tension, aluminium gives no weight gain at equal stiffness.\n\nIn bending, it does: stiffness grows with thickness cubed, so an aluminium plate about 44% thicker matches steel at about half the weight. Shape and load case decide, not the material alone.',
          ],
          why: [
            'Steel, aluminium and titanium have almost the same stiffness per kilo. In tension aluminium gives no gain. In bending the thickness counts to the third power: a slightly thicker aluminium plate is as stiff and still lighter.',
          ],
          simpler: [
            'Think of a bamboo cane: hollow, light and still firm. The shape does the work. A slightly thicker aluminium plate can match steel in bending in the same way, while a tension bar gives no gain.',
          ],
          ask: ['r1', 'r5'],
        },
        {
          id: 'machining',
          title: 'Machinability and weldability',
          teach: [
            'Machinability is how easily a material cuts: tool life, speed, chips. Free-cutting steels with added sulphur, such as 11SMnPb30, cut fast but weld poorly. 303 stainless machines better than 304, but resists corrosion worse and is not meant for welding.\n\nWeldability is how easily a steel welds without cracking; it falls with carbon and alloy content. The module Welding and joining explains the carbon equivalent that engineers use for it.',
          ],
          why: [
            'Additions that make cutting easier, like sulphur, also make the material weaker for welding and corrosion. More carbon and alloy make steel harder and more prone to cracks when welded.',
          ],
          simpler: [
            'Think of a lawn mower in short dry grass and in thick wet grass. In the dry grass it glides along, in the wet grass it struggles. What helps the cutting can make the material weaker: sulphur in steel cuts nicely but welds badly.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'swap',
          title: 'Replacing a material',
          teach: [
            'Material substitution, swapping one material for another in an existing part, is a favourite of cost-down projects. Check all functions, not just strength: stiffness, fatigue, corrosion, temperature, wear, and the downstream processes such as heat treatment, welding procedure and coating.\n\nAn equivalent grade from another standard, such as AISI 4140 for 42CrMo4, is close but rarely identical. Treat every substitution as a design change.',
          ],
          why: [
            'Another material changes more than the strength. The behaviour in stiffness, fatigue, corrosion, temperature and wear changes too, and so do the processes after it. A table that says two grades are equivalent does not check that.',
          ],
          simpler: [
            'Think of replacing cream with milk in a cookbook: it looks the same, but the sauce gets thinner and the taste changes. With steel you replace more than just the name in the same way.',
          ],
          ask: ['r3'],
        },
        {
          id: 'approval',
          title: 'Approval and recording',
          teach: [
            'In automotive and other regulated sectors the customer must approve a material change, often through a new PPAP (production part approval process) submission; the module Quality basics explains PPAP. Elsewhere it goes through engineering change control, with a test where a property is critical.\n\nExperts argue about how much testing is enough. A sound minimum: compare the data sheets per function, run the critical test, and document the decision. The sharp question: “Which functions did we check, and who signed off?”',
          ],
          why: [
            'A change must be checked by whoever carries the consequences. With a regulated customer that goes through approval, elsewhere through engineering change control. You record the decision so the reasoning can be followed later.',
          ],
          simpler: [
            'Think of a renovation for which you ask the council for permission. The drawing goes along, then the signature. For a material change, have the customer or engineering agree before you start in the same way.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'What engineers say: “Cheaper per part, sure. Now show me the deflection and the fatigue check before it goes on the machine.”',
      recall: [
        {
          q: 'A plastic guide strip costs € 2.50 per piece against € 9.00 for a stainless one. It will carry a constant load all day in a warm washdown zone. What decides the choice?',
          options: [
            'The piece price, because plastic is far cheaper per piece',
            'Whether the strip can do its job under that load, heat and wear',
            'The weight, because a lighter strip is better',
            'The price per kilo, because that sets the price of the strip',
          ],
          answer: 'Whether the strip can do its job under that load, heat and wear',
          why: 'The piece price is only one criterion. The strip must be able to do its job under the load, the heat and the wear, otherwise the cheap version is an expensive mistake.',
        },
        {
          q: 'A steel cover plate is made in aluminium with the same bending stiffness. What happens to the thickness and the weight?',
          options: [
            'About 44% thicker, and about half the weight',
            'About three times as thick, so no weight saved',
            'The same thickness, because the shape stays the same',
            'About 10% thicker, and about a third of the weight',
          ],
          answer: 'About 44% thicker, and about half the weight',
          why: 'Bending stiffness goes with E × thickness³. Aluminium is about a third as stiff, so the thickness grows with about the cube root of three: roughly 44%. The weight is then still about half.',
        },
        {
          q: 'To speed up machining, someone proposes 303 stainless instead of 316 for parts in a washdown zone that are welded to the frame. What is the answer?',
          options: [
            'Yes: 303 is the same steel, just cheaper',
            'Yes, if the parts are polished',
            'Only if the welds get painted',
            'No: 303 corrodes faster and welds poorly',
          ],
          answer: 'No: 303 corrodes faster and welds poorly',
          why: 'The added sulphur that makes 303 cut well lowers its corrosion resistance and weldability.',
        },
        {
          q: 'A cost-down team wants to switch a shaft from 42CrMo4+QT to a cheaper equivalent grade from another standard. How should the change be handled?',
          options: [
            'The buyer decides, since the table says the grades are equivalent',
            'Production tries it on one machine first, then decides',
            'As a design change: check functions, test, approve',
            'No action is needed as long as the hardness matches',
          ],
          answer: 'As a design change: check functions, test, approve',
          why: 'Equivalent grades are close, not identical; a substitution needs engineering review, tests on critical properties and customer approval where required.',
        },
        {
          q: 'Which steps belong to a material change for a regulated customer? Select all that apply.',
          kind: 'all',
          options: [
            'Following the equivalence table without checking',
            'Comparing the datasheets per function',
            'Informing the customer afterwards',
            'Doing the critical test',
            'Recording the decision with a signature',
          ],
          answers: [
            'Comparing the datasheets per function',
            'Doing the critical test',
            'Recording the decision with a signature',
          ],
          why: 'You compare the datasheets per function, do the critical test and record the decision. The customer approves the change beforehand, not afterwards.',
        },
        {
          q: 'A designer wants to make a steel tension bar in aluminium to save weight, at equal stiffness. What is the best reaction?',
          kind: 'best',
          options: [
            'Take the same cross-section in aluminium, then it is three times lighter',
            'Take a thinner cross-section in aluminium, because it is stronger',
            'Keep the cross-section and check the stiffness afterwards',
            'Expect little gain: the specific stiffness is almost equal',
          ],
          answer: 'Expect little gain: the specific stiffness is almost equal',
          close: 'Keep the cross-section and check the stiffness afterwards',
          why: 'In tension E divided by density is almost equal for steel and aluminium. The same cross-section in aluminium is far less stiff, and for equal stiffness you need more cross-section.',
        },
      ],
      practice: [
        {
          q: 'Match each material or property to what goes with it.',
          kind: 'match',
          pairs: [
            ['Free-cutting steel 11SMnPb30', 'Cuts fast, welds badly'],
            ['Stainless 303', 'Machines better than 304, less corrosion resistant'],
            ['Steel with much carbon', 'Harder to weld'],
          ],
          why: 'Free-cutting steel cuts fast but welds badly, 303 machines better than 304 but is less corrosion resistant, and more carbon makes welding harder.',
        },
      ],
      situation: {
        scene: 'In a cost-down workshop at an automotive supplier, the team proposes to replace a 42CrMo4 shaft by C45, “because the stresses are low anyway”. The saving is €0.80 per part on 200,000 parts a year.',
        ask: 'What do you ask before it goes into the plan?',
        model: 'The saving is €160,000 a year, worth looking at. Which functions does the shaft have: static strength, fatigue at the shoulder, wear at the bearing seat, and the response to hardening? C45 hardens less deeply than 42CrMo4, so a larger shaft may come out softer inside. Who checked the fatigue, and on which loads? And because it’s automotive, the customer has to approve a material change, often with a new PPAP; how long does that take, and does it eat the saving?',
        rubric: [
          'Computes the saving and takes it seriously',
          'Asks about all functions, including fatigue and hardenability',
          'Raises customer approval and its lead time and cost',
        ],
      },
      sayIt: 'Explain to a cost-down team in 60 seconds what you must check before swapping a material.',
      terms: [
        {
          term: 'Specific stiffness',
          def: 'E divided by density; about the same for steel, aluminium and titanium.',
        },
        {
          term: 'Machinability',
          def: 'How easily a material cuts: tool life, speed and chip form.',
        },
        {
          term: 'Weldability',
          def: 'How easily a material welds without cracking; it falls with carbon and alloy content.',
        },
        {
          term: 'Material substitution',
          def: 'Swapping one material for another in an existing part; treated as a design change.',
        },
        {
          term: 'Equivalent grade',
          def: 'A grade from another standard with similar properties, such as AISI 4140 for 42CrMo4; close but rarely identical.',
        },
        {
          term: 'PPAP',
          def: 'Production part approval process: the automotive procedure to get customer approval for a new or changed part.',
        },
      ],
    },
  ],
};
