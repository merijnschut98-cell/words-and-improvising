// pm.scaled (English): Scaling: SAFe and beyond: SAFe basics, portfolio and Lean budgets, hardware and software together (stage-gate plus agile), and other ways to scale with the criticism.
export default {
  lessons: [
    {
      id: 'pm.scaled.why',
      gist: 'Eight good Scrum teams get stuck on dependencies; a train with fixed roles and a fixed rhythm lets them deliver as one whole.',
      title: 'Eight teams, one train',
      pre: [
        {
          q: 'Eight Scrum teams at a grid operator build a data platform and a customer portal together. Each team plans its own sprints. What goes wrong first?',
          options: [
            'The teams become too small to do the work well',
            'There are so many meetings that nobody gets round to building',
            'One team waits for another team’s work, and nobody sees it',
            'The customer is shown a half-finished result too often',
          ],
          answer: 'One team waits for another team’s work, and nobody sees it',
          why: 'With many teams on one product, the dependencies between the teams are the biggest risk. Scaling is mostly about making those dependencies visible and plannable.',
        },
      ],
      teach: [
        'Maasveld Netbeheer, a regional grid operator for electricity and gas, is building the Digital Grid programme (Digitaal Net). A data platform brings the measurements of the substations together, and a portal lets customers apply for a connection and follow it.\n\nEight Scrum teams work on it. Each team does well, and still the whole gets stuck. The portal team can only continue when the Interfaces team has delivered a link. That is called a dependency: you cannot go on as long as another team has not finished something.',
        'Scaling means: agreements that let many teams plan and deliver as one whole. A well-known approach is SAFe, the Scaled Agile Framework.\n\nIts heart is the Agile Release Train, the train for short: a fixed group of teams, usually 50 to 125 people, that builds one product together and stays together for a long time. The work comes to the train. You do not put a new team together for every new idea.',
        'The Digitaal Net train has eight teams of eight people, each with a Product Owner and a Scrum Master. The Product Owner decides the order of the work of his own team.\n\nFor the whole train there is Product Management (Joost and Fatima): they decide which features the train builds. A feature is a piece of functionality that a user notices and that can be finished within one PI, such as the capacity check for an address. What a PI is follows below.',
        'The Release Train Engineer, RTE for short (Sanne), is the coach of the train. She guides the meetings that all teams hold together and removes obstacles; she does not hand out tasks. The System Architect (Pieter) makes sure everything fits together technically, for example the interfaces between the teams.\n\nThe Business Owners are the managers with business responsibility for what the train delivers. At Maasveld they are two directors, Marloes van Dijk (Grid Operations) and Kees Hoekstra (Customer and Market), and Anouk Verbeek, head of information security.',
        'The train works in a fixed rhythm. One round is called a Planning Interval, PI for short, and usually lasts 8 to 12 weeks. At Digitaal Net a PI lasts ten weeks: five iterations of two weeks. An iteration is what a Scrum team calls a sprint.\n\nIn the first four iterations the teams build. At the end of every iteration all teams show one working whole together in a System Demo. The fifth is the IP iteration: in it the train looks back and plans the next PI.',
      ],
      pictures: [
        {
          id: 'pm.scaled.why.train',
          after: 3,
          alt: 'Tree of the Digitaal Net train: eight teams with a Product Owner and Scrum Master, plus the Release Train Engineer, Product Management, System Architect and Business Owners.',
        },
        {
          id: 'pm.scaled.why.pi',
          after: 4,
          alt: 'Timeline of one ten-week PI: four iterations of two weeks and then the IP iteration.',
        },
      ],
      example: {
        kind: 'worked',
        text: 'Digitaal Net has 8 teams of 8 people and 4 people with a train role: 8 × 8 + 4 = 68 people. That is within the 50 to 125 of one train.\n\nA PI of ten weeks with iterations of two weeks gives 10 / 2 = 5 iterations: iteration 1 (weeks 1-2), iteration 2 (weeks 3-4), iteration 3 (weeks 5-6), iteration 4 (weeks 7-8) and the IP iteration (weeks 9-10).\n\nIP stands for Innovation and Planning. In that last round the whole train looks back in Inspect and Adapt, and all teams plan the next PI together in PI Planning. Per year: 52 / 10 = 5.2, so about five PIs.',
      },
      said: 'What you hear in the corridor at Maasveld: “Now we are suddenly called a train. Am I not simply still in the grid systems department?”',
      recall: [
        {
          q: 'A PI lasts 10 weeks and consists of iterations of 2 weeks. The last one is the IP iteration. How many iterations are left to build in?',
          number: 4,
          tolerance: 0.5,
          unit: 'iterations',
          why: '10 / 2 = 5 iterations in total. The last one is the IP iteration, so 5 − 1 = 4 to build in.',
        },
        {
          q: 'Sanne guides the meetings of all Digitaal Net teams, removes obstacles and does not hand out tasks. Which role does she have in the train?',
          options: ['Product Management', 'Business Owner', 'Scrum Master of one team', 'Release Train Engineer'],
          answer: 'Release Train Engineer',
          why: 'The Release Train Engineer is the coach of the whole train. A Scrum Master does such work for one team, not for the meetings of all the teams. Product Management chooses the features and the Business Owners are responsible for the business side.',
        },
        {
          q: 'What is the IP iteration at the end of a PI meant for in the first place?',
          options: [
            'Absorbing overrun of work that was not finished in the PI',
            'Planning leave and holidays for the teams at the same time',
            'An extra round of testing for the software of the whole train',
            'Looking back, improving and planning the next PI',
          ],
          answer: 'Looking back, improving and planning the next PI',
          why: 'IP stands for Innovation and Planning: looking back in Inspect and Adapt, improving and planning the next PI together. The round also gives a little slack, but whoever plans it in as overrun loses the room to improve and to plan.',
        },
        {
          q: 'How big is a train usually, according to SAFe?',
          options: ['Up to 10 people', '50 to 125 people', '20 to 40 people', '200 to 500 people'],
          answer: '50 to 125 people',
          why: 'SAFe gives 50 to 125 people: big enough for a product with several teams, small enough to still know each other. Ten or fewer is the size of one Scrum team.',
        },
      ],
      situation: {
        scene: 'You are doing a Lean assignment at Maasveld Netbeheer. The IT department of more than sixty people is going to work as a train. Marloes van Dijk, director of Grid Operations, asks you in the corridor: “You understand all that agile stuff. What is that train, and what will I notice of it in operations?”',
        ask: 'Explain it in two minutes, in her language.',
        model: '“The train is the fixed group of eight software teams that builds Digitaal Net together: the data platform for the substation data and the application portal. They plan together every ten weeks, and every two weeks they show one working whole together. For you that means a fixed moment to bring in your priorities, and something you can see and try every two weeks. Like takt time on a line: a fixed rhythm everyone can count on.”',
        rubric: [
          'Explains the train as a fixed group of teams on one product',
          'Names the ten-week and two-week rhythm in plain words',
          'Compares it with something from operations and says what it gives her',
        ],
        pushback: {
          lines: [
            '“Planning ten weeks ahead? Our grid priorities change every month.”',
            '“So if a fault problem comes up in the middle of such a period, I have to wait ten weeks?”',
          ],
          model: '“Good question. The ten weeks are the big plan, and it has room for unexpected work. You can adjust every two weeks. Something urgent simply goes in between, but then you also see what gives way for it. That is fairer than now, where everything is urgent at once.”',
          rubric: [
            'Acknowledges her concern about changing priorities',
            'Explains that the plan has room and that adjusting every two weeks is possible',
            'Makes the trade-off visible: something in means something out',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds to a director what the Digitaal Net train is, who is in it and how often the teams plan together.',
      terms: [
        {
          term: 'Dependency',
          def: 'A team can only continue when another team has delivered something. With many teams on one product the biggest planning risk.',
        },
        {
          term: 'Agile Release Train',
          def: 'The train: a fixed group of teams, usually 50 to 125 people, that builds one product together and stays together for a long time.',
        },
        {
          term: 'Product Management',
          def: 'The people who decide for the whole train which features get built.',
        },
        {
          term: 'Release Train Engineer',
          def: 'RTE: the coach of the train; guides the joint meetings and removes obstacles.',
        },
        {
          term: 'Planning Interval',
          def: 'PI: the fixed period of 8 to 12 weeks in which the train plans and delivers. Until SAFe 6.0 it was called Program Increment.',
        },
        {
          term: 'IP iteration',
          def: 'Innovation and Planning iteration: the last iteration of a PI, for looking back, improving and planning the next PI.',
        },
      ],
    },
    {
      id: 'pm.scaled.piplanning',
      gist: 'In PI Planning the whole train plans together for two days; a goal a team is not sure of becomes uncommitted: planned, but not promised.',
      title: 'PI Planning: two days of planning together',
      pre: [
        {
          q: 'More than sixty people from eight teams plan the next ten weeks of Digitaal Net together. What is the most important thing this delivers?',
          options: [
            'A task list per person for the next ten weeks',
            'Insight into dependencies and an achievable plan for the teams',
            'A signed contract with the Business Owners about the budget',
            'A new division of the teams by the Business Owners',
          ],
          answer: 'Insight into dependencies and an achievable plan for the teams',
          why: 'The goal of PI Planning is alignment: everyone hears the same goal, and dependencies are solved in the room instead of in weeks of email.',
        },
      ],
      teach: [
        'PI Planning is the event in which the whole train plans the coming PI: usually two days, preferably in one room. At Digitaal Net there are 68 people and the three Business Owners. It falls in the IP iteration of the previous PI, so it costs no build time.\n\nThe goal is to solve dependencies in the room. The portal team then hears straight from the Interfaces team when the link can be ready, instead of emailing for weeks.',
        'Day 1 starts with the business side. Marloes explains what the grid needs in the coming period, and Joost and Fatima present the most important features from the ART Backlog, the ordered list of features of the train. Then the teams make a first plan themselves, per iteration.\n\nAt the end of day 1 the managers look at the draft plans: where is capacity too low, where do priorities clash? On day 2 the teams adjust their plan and present it.',
        'Each team first works out what it can take on. It takes its average number of points per iteration (story points, the relative measure of size), multiplies that by the number of build iterations and keeps about 20% free for faults and unexpected work. That percentage is a common choice, not a rule.\n\nThe IP iteration does not count: it is for looking back and planning.',
        'Each team writes PI objectives: short goals in business language, such as “applicant sees at their address whether there is capacity”. If it does not fit in the capacity, or a goal depends on another team, it becomes uncommitted: planned, but not promised.\n\nThe Business Owners give each objective a business value from 1 to 10. That way a team hears straight away what weighs more. An objective with value 9 goes before one with value 3 when it gets tight.',
        'Dependencies go on the ART Planning Board: teams in rows, iterations in columns, and a red string from the work that waits to the work it waits for. The train discusses risks with ROAM: Resolved, Owned (someone takes it on), Accepted (we live with it) or Mitigated (we make it smaller).\n\nThe finale is the confidence vote: everyone holds up one to five fingers for how sure they are of the plan. An average of three or higher is a common lower limit. Whoever shows one or two speaks.',
      ],
      pictures: [
        {
          id: 'pm.scaled.piplanning.board',
          after: 4,
          alt: 'The ART Planning Board of three teams over four iterations, with the chain from Interfaces to the portal team marked.',
        },
      ],
      example: {
        kind: 'worked',
        text: 'The Connection Portal team averages 30 points per iteration. Capacity: 4 build iterations × 30 = 120 points. With 20% free: 120 × 0.8 = 96 points to really plan.\n\nObjectives: “Capacity check for an address” (40 points, value 9), “Link with work management” (30 points, value 7) and “Follow application status” (30 points, value 6). Together 100 points: that does not fit in 96.\n\nThe team promises the two with the highest value: 40 + 30 = 70 points. “Follow application status” at 30 no longer fits in the 26 points left and becomes uncommitted. The capacity check also depends on a link from Interfaces: that red string is on the ART Planning Board in the Interfaces row.\n\nOn that board the train sees the chain. In iteration 1 Substation Data works on the load data intake, Interfaces on the grid-model link and the portal team on the capacity-check screen. In iteration 2 and iteration 3 Interfaces builds the capacity API and Substation Data goes on with the load data validation. Meanwhile the portal team does the work-management link (iteration 2) and, if there is room, follow application status (iteration 3, uncommitted). In iteration 4 comes the capacity check for an address, with the red string to the capacity API. Substation Data then delivers the report for the regulator and Interfaces the GIS link.',
      },
      said: 'What you hear after the first PI Planning: “Two days in a room with seventy people. But in those two days I arranged more than in three months of emailing.”',
      recall: [
        {
          q: 'In the confidence vote ten people show: 3, 4, 3, 2, 4, 3, 5, 3, 4, 3 fingers. What is the average?',
          number: 3.4,
          tolerance: 0.05,
          unit: 'fingers',
          why: '3 + 4 + 3 + 2 + 4 + 3 + 5 + 3 + 4 + 3 = 34, divided by 10 is 3.4. That is above the lower limit of three, but do ask the person who showed two why.',
        },
        {
          q: 'The Faults team averages 24 points per iteration, has 4 build iterations and keeps 20% free. How many points can it plan?',
          number: 76.8,
          tolerance: 0.5,
          unit: 'points',
          why: '4 × 24 = 96 points, and 96 × 0.8 = 76.8. So the team plans about 77 points, not 96.',
        },
        {
          q: 'A team has objectives of 110 points together against 96 points of capacity. Which objective does it set as uncommitted?',
          options: [
            'The biggest objective, because that costs the most work',
            'The smallest objective, so that the rest surely fits',
            'The objective with the lowest value that no longer fits',
            'The objective planned latest in the PI',
          ],
          answer: 'The objective with the lowest value that no longer fits',
          why: 'The Business Owners show with their value what weighs more. What fits and has the most value, the team promises; what no longer fits afterwards becomes uncommitted. Size or place in the PI says nothing about what the Business Owners find most important.',
        },
        {
          q: 'The Interfaces team can only deliver a link in iteration 3 and the train decides to live with that. Which letter of ROAM fits?',
          options: ['R: Resolved', 'O: Owned', 'A: Accepted', 'M: Mitigated'],
          answer: 'A: Accepted',
          why: 'Accepted: the train knowingly takes the risk on board. With Owned one person takes it on, with Mitigated the risk is made smaller.',
        },
      ],
      situation: {
        scene: 'Tomorrow is the first PI Planning of Digitaal Net. Kees Hoekstra, director of Customer and Market and a Business Owner, says to you: “I will be there for two days. What exactly is expected of me?”',
        ask: 'What do you tell him, short and practical?',
        model: '“Three things. On day 1 you explain in ten minutes what matters most for customers in the coming period, and why. At the end of day 1 you are in the review of the draft plans: there you choose when something does not fit. On day 2 you give each objective a value from 1 to 10. That way the teams know what they drop first when it gets tight. Walk past the teams in between: that is where you hear the real problems.”',
        rubric: [
          'Names the business input on day 1, the review and the valuing of objectives',
          'Explains why his valuation matters: what is dropped when it gets tight',
          'Encourages him to walk past the teams',
        ],
        pushback: {
          lines: [
            '“Two days? I have a department to run. I will just drop in for the start and the end.”',
            '“I will simply give everything a 10. It is all important for the customer.”',
          ],
          model: '“If you only see the start and the end, others decide what gets dropped on the afternoon of day 1, without you. The review at the end of day 1 matters most. And a 10 for everything means to the teams that nothing weighs more. Then they choose later, under pressure. Which two things really must come?”',
          rubric: [
            'Points to the moment where he is really needed: the review',
            'Explains what giving everything a 10 means',
            'Forces a choice with a concrete question',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds what happens in two days of PI Planning and what comes out of it.',
      terms: [
        {
          term: 'PI Planning',
          def: 'Event of usually two days for the whole train, in which all teams plan the coming PI together and solve dependencies.',
        },
        {
          term: 'PI objectives',
          def: 'Short goals in business language that a team sets for the PI; the Business Owners give them a value from 1 to 10.',
        },
        {
          term: 'Uncommitted',
          def: 'An objective that is planned but that the team does not promise, for example because it does not fit in the capacity.',
        },
        {
          term: 'ART Planning Board',
          def: 'Board with teams in rows and iterations in columns, showing the features and their dependencies. Formerly program board.',
        },
        {
          term: 'ROAM',
          def: 'Way to discuss risks: Resolved, Owned, Accepted or Mitigated.',
        },
        {
          term: 'Confidence vote',
          def: 'Vote at the end of PI Planning with one to five fingers on how achievable the plan is.',
        },
      ],
    },
    {
      id: 'pm.scaled.roles',
      gist: 'Product Management decides on features, the Product Owner on stories; the System Demo and Inspect and Adapt show whether it works.',
      title: 'During the PI: who decides, and how do you know it works',
      pre: [
        {
          q: 'Product Management of Digitaal Net wants the portal team to do “Follow application status” first. That team’s Product Owner sees that the capacity check must come first because of a dependency. Who normally decides the order of those two features?',
          options: [
            'The Product Owner, because it is his team’s backlog',
            'The Release Train Engineer, because she guards the planning',
            'The portal team itself, with a vote in the Daily Scrum',
            'Product Management, once the consequence is visible',
          ],
          answer: 'Product Management, once the consequence is visible',
          why: 'Product Management orders the features for the whole train; the Product Owner orders his team’s stories within those features. With a visible dependency Product Management can take a good decision.',
        },
      ],
      teach: [
        'Who decides what? During the PI everyone decides something different. Order of features: Product Management, for the whole train. Order of stories: the Product Owner, for his own team. How it is built: the team. Value of an objective: the Business Owners. Removing obstacles: the Release Train Engineer. She does not decide on content, but makes sure nothing blocks the others.',
        'What if they disagree? Fatima (Product Management) wants “Follow application status” first, but Ahmed, the Product Owner of the portal team, sees that the capacity check must come first. First make the consequence visible: what waits for what, and what drops out if you reverse the order?\n\nThen Product Management decides the order of features, with the Business Owners when it is about value. Ahmed decides how his team orders the stories within that.',
        'Sanne, the RTE, does not make a task list per team. She keeps a list of obstacles: the control room’s test environment is not available, a team waits for a decision from a manager. She finds the owner, removes the obstacle or puts it with the right manager.\n\nIn the weekly meeting of the Scrum Masters, the Coach Sync, she sees where dependencies shift. That way she steers on the flow of work, not on tasks.',
        'Whether it works you see every iteration in the System Demo: all teams show one integrated whole together to the stakeholders, including the Business Owners. No separate team demos and no slides: what does not work together shows here.\n\nIt is the heartbeat of the train. You do not have to tell Marloes that a link is “almost done”: in iteration 3 she sees whether the capacity API really delivers data.',
        'The rhythm runs in a circle: PI Planning, iterations with System Demo, Inspect and Adapt and PI Planning again. Inspect and Adapt falls in the IP iteration: a demo of the whole PI, a measurement and a workshop.\n\nThe measurement is the ART predictability measure: business value achieved divided by planned value. Planned counts only the committed objectives; an achieved uncommitted objective does count in achieved, so the score can go above 100%. SAFe calls 80 to 100% healthy. In the workshop the train tackles one or two big problems.',
      ],
      pictures: [
        {
          id: 'pm.scaled.roles.decides',
          after: 1,
          alt: 'Table: who decides what during the PI, from the order of features to removing obstacles.',
        },
        {
          id: 'pm.scaled.roles.cycle',
          after: 4,
          alt: 'Cycle of the PI rhythm: PI Planning, iterations with System Demo, Inspect and Adapt and PI Planning again.',
        },
      ],
      example: {
        kind: 'faded',
        text: 'At the end of a PI at Digitaal Net the committed objectives together had 90 points of value from the Business Owners. 70 points were achieved. Sanne works out 70 / 90 = 78%.\n\nThe two missed objectives both depended on the capacity API from the Interfaces team, which already proved too slow in the System Demo of iteration 2. In Inspect and Adapt Kees asks: “This is below 80%. Should the teams promise less next PI?”',
        ask: 'What do you say, and what do you have the train do in the workshop?',
        reveal: 'The number alone says little: 78% is just under the 80 to 100% counted as healthy, but two failed objectives with one cause is a signal. Promising less does not remove the cause. Use the workshop to find the root: why did the capacity API stay behind after the System Demo of iteration 2, and why did nobody escalate? Possible measures: plan the API earlier, give Interfaces more room, or discuss the dependency as a risk at PI Planning. Prevent the train from steering on the number instead of on the work.',
      },
      said: 'What you hear from a team member: “We have a PO, a PM, an RTE and an architect. But when I want to know something, I still call the old department head.”',
      recall: [
        {
          kind: 'best',
          q: 'Fatima (Product Management) and Ahmed (Product Owner) want different things with the order of features. What is Sanne’s best first step?',
          options: [
            'Decide the order herself, because she guards the planning',
            'Make the consequence of both orders visible for Product Management',
            'Have Fatima and Ahmed check with Pieter whether the dependency is real',
            'Have the Business Owners hold a vote on the order',
          ],
          answer: 'Make the consequence of both orders visible for Product Management',
          close: 'Have Fatima and Ahmed check with Pieter whether the dependency is real',
          why: 'The RTE does not decide on content, but makes sure Product Management can choose with the consequence in view. Bringing in Pieter is good when nobody knows whether the dependency really exists technically; if that is already clear, it only delays the decision.',
        },
        {
          q: 'A train scores exactly 100% on the ART predictability measure for three PIs in a row and never achieves an uncommitted objective. What do you suspect first as RTE?',
          options: [
            'The train works well enough and has little to improve',
            'The Business Owners give too low values to the objectives',
            'The teams only promise what surely works and leave room unused',
            'The System Demos are too short to find errors',
          ],
          answer: 'The teams only promise what surely works and leave room unused',
          why: 'Achieved uncommitted objectives would lift the score above 100%; exactly 100% without ever anything extra suggests the teams promise tightly. Low values do not explain it: the measure is a ratio, so the scale drops out.',
        },
        {
          q: 'The Interfaces team reports that it waits for access to the control room’s test environment, which belongs to another department. What does Sanne do as RTE?',
          options: [
            'Redistribute the team’s work over the other teams',
            'Ask the team to build its own test environment',
            'Make a new plan for the team without the test environment',
            'Find the owner and arrange the access or escalate',
          ],
          answer: 'Find the owner and arrange the access or escalate',
          why: 'Removing obstacles is her work: find the owner and arrange or escalate. Building your own test environment or redistributing the work moves the problem and costs build time.',
        },
        {
          q: 'Why does the train hold one shared System Demo every iteration instead of each team showing its own part?',
          options: [
            'Only the integrated whole shows whether the parts work together',
            'It saves the stakeholders time, because they come once',
            'Then the teams no longer need their own sprint review',
            'The Business Owners can then choose the order of features themselves',
          ],
          answer: 'Only the integrated whole shows whether the parts work together',
          why: 'Partial results can each be good while the link between them does not work. The time saved is a side benefit, not the reason, and the teams simply keep their own review.',
        },
      ],
      situation: {
        scene: 'Sanne Willemsen was IT programme manager at Maasveld and is now RTE of Digitaal Net. She asks you: “I used to do the planning and the checking. What do I have to do differently now?”',
        ask: 'What do you tell her?',
        model: '“You used to make the plan and check it. Now the teams make their own plan in PI Planning and you make sure that can go well: guiding the events, removing obstacles, keeping dependencies visible. Less ‘what are you doing today’, more ‘what is holding you back’. Your knowledge of Maasveld is worth gold, only now you use it to clear the way.”',
        rubric: [
          'Makes the difference clear: not planning yourself, but letting teams plan',
          'Names concrete tasks of the RTE',
          'Values her experience and gives it a new place',
        ],
        pushback: {
          lines: [
            '“So I become a kind of secretary who arranges meetings?”',
            '“And if a team does not meet its plan, who is responsible then? Me, surely?”',
          ],
          model: '“No, you become the one who sees where things get stuck and solves it, often with the management. That is harder than keeping a plan. And if a team does not meet its plan, that is information, not blame. You help find out why. The team stays owner of its own plan.”',
          rubric: [
            'Refutes the secretary image with what the role really asks',
            'Redefines responsibility: tracing problems, not carrying blame',
            'Keeps ownership of the plan with the team',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds who decides what during a PI and what the train does to see whether it works.',
      terms: [
        {
          term: 'Order of features',
          def: 'Product Management decides it for the whole train; the Product Owner orders his team’s stories within it.',
        },
        {
          term: 'Removing obstacles',
          def: 'The work of the RTE: finding the owner of a blockage and resolving or escalating it, instead of handing out tasks.',
        },
        {
          term: 'System Demo',
          def: 'Every iteration: all teams show one integrated, working whole together to the stakeholders.',
        },
        {
          term: 'Inspect and Adapt',
          def: 'The event at the end of the PI: a demo of the result, a measurement and a workshop to tackle big problems at the root.',
        },
        {
          term: 'ART predictability measure',
          def: 'Business value achieved divided by the planned value of the committed objectives; achieved uncommitted objectives count in achieved. 80 to 100% counts as healthy.',
        },
      ],
    },
    {
      id: 'pm.scaled.configs',
      gist: 'A train follows the teams that deliver something working together, not the org chart; every extra SAFe layer must solve a problem you really have.',
      title: 'How much SAFe do you need?',
      pre: [
        {
          q: 'An adviser proposes to introduce Full SAFe at Maasveld straight away: the 68-person Digitaal Net train, a portfolio layer and solution trains. There is one train and one product. What is your first reaction?',
          options: [
            'Good idea, then SAFe is introduced completely in one go',
            'The portfolio layer first, so the money is divided well',
            'SAFe does not suit an organisation with just one product',
            'One train first; add a layer when there is a problem',
          ],
          answer: 'One train first; add a layer when there is a problem',
          why: 'Each layer solves a problem of its own. A layer that solves no problem is over-processing in Lean terms and costs people and time.',
        },
      ],
      teach: [
        'First the question which teams belong in one train. The best question: which teams must deliver together to give a user something working? At Digitaal Net those are the portal team, Interfaces and Substation Data, even though they sit in three departments.\n\nConway’s law, from the lesson on descaling, says why: organisations build systems that copy their own communication structure. A train along department lines therefore gets the same bottlenecks as the org chart.',
        'SAFe has four configurations, each with a problem of its own. Essential SAFe solves: teams on one product do not move in step. It is the train with its roles, PI Planning and fixed events.\n\nLarge Solution SAFe solves: one system is too big for one train. Then comes the Solution Train: several trains and suppliers building one system together, with its own Solution Train Engineer, the RTE of the trains.',
        'Portfolio SAFe solves: money and strategy run per project and per year. It adds the portfolio layer, with funding per value stream. Full SAFe is all the layers together, for an organisation with a big system and a big portfolio.\n\nBigger is not better. A layer adds roles, meetings and costs. Whoever puts six trains in Full SAFe for one product mainly builds organisation.',
        'When is a Solution Train needed? Suppose Maasveld renews its grid control system: software and substation hardware, built by three trains and two suppliers, with one date on which everything has to work together. No single train can do that alone. That is cyber-physical work, and SAFe has a part for it, Enterprise Solution Delivery.\n\nDigitaal Net itself stays one train.',
        'Also watch the names. If you hear program board, program backlog or Program Increment, the organisation was set up on a SAFe from before version 6.0. That is no disaster, but a question worth asking: what has been learned since?\n\nThe questions of a senior are always the same. Which problem does each layer solve? Who is in it and how do you know? What does the layer cost, and what does the user notice of it? If nobody can say, it is organisation for the sake of organisation.',
      ],
      pictures: [
        {
          id: 'pm.scaled.configs.ladder',
          after: 2,
          alt: 'Table with the four SAFe configurations, what each layer adds and which problem it solves.',
        },
      ],
      example: {
        kind: 'faded',
        text: 'Joost de Haan tells you that Maasveld’s IT director wants to divide the trains by department: one train for infrastructure, one for applications, one for data. On top he wants a portfolio layer for all IT projects, “just to be safe”.\n\nThe current customer requests, such as a capacity check, touch all three departments.',
        ask: 'What is wrong with this proposal, and what do you ask the IT director?',
        reveal: 'The trains follow the org chart, not the value. Every customer request would then have to pass three trains, and the dependencies remain, only between trains instead of between teams. Ask: which teams must deliver together to give the applicant something working? Put those in one train, like Digitaal Net. For the portfolio layer: which problem does Maasveld have with money and strategy that the train does not solve? Without an answer you start with Essential SAFe and add a layer when the problem is there.',
      },
      said: 'What you hear from a team leader: “We have the whole chart on the wall, all the layers. But I would not know who actually sits in the portfolio layer.”',
      recall: [
        {
          q: 'The IT director wants to divide trains by department: infrastructure, applications and data. Which question gives a better division?',
          options: [
            'Which department has the most employees and the biggest budget?',
            'Which teams have worked with the same technology the longest?',
            'Which teams must deliver together for something working?',
            'Which division fits the existing org chart best?',
          ],
          answer: 'Which teams must deliver together for something working?',
          why: 'A train follows the value stream, not the departments. A division by org chart, technology or size leaves the dependencies in place.',
        },
        {
          q: 'Maasveld renews its grid control system with three trains and two suppliers, and everything must work together on one date. Which layer solves that?',
          options: [
            'Essential SAFe with an extra RTE added',
            'The portfolio layer, so the budget is divided per value stream',
            'One big train of 200 people, so they can see one another',
            'A Solution Train with a Solution Train Engineer',
          ],
          answer: 'A Solution Train with a Solution Train Engineer',
          why: 'A Solution Train coordinates several trains and suppliers building one system. A train of 200 people is above the 125 where people still know each other; the portfolio layer solves a money problem, not an integration problem.',
        },
        {
          kind: 'best',
          q: 'A client shows all four layers on the chart, but nobody can say which problem the portfolio layer solves. What is the best next step?',
          options: [
            'Name each layer’s problem together; drop a layer without one',
            'Stop the layer until the problem is clear',
            'Let an external consultancy give the verdict',
            'Keep the portfolio layer and set up the other layers first',
          ],
          answer: 'Name each layer’s problem together; drop a layer without one',
          close: 'Stop the layer until the problem is clear',
          why: 'Naming it together makes it visible, and only then do you choose. Stopping can be right if the layer does harm, but without the conversation people learn nothing from it.',
        },
        {
          q: 'A manager keeps talking about the “program board” and “program backlog”. What does that say about the train, and what do you ask?',
          options: [
            'The train is set up wrongly and must start again with 6.0',
            'The manager does not know the framework and must take a training',
            'Set up on pre-6.0 SAFe; ask what has been learned since',
            'They use Large Solution SAFe, where those names still apply',
          ],
          answer: 'Set up on pre-6.0 SAFe; ask what has been learned since',
          why: 'The names changed in 6.0 (ART Planning Board, ART Backlog, Planning Interval), in every configuration. Old names are no mistake, but a reason to ask what has been learned.',
        },
      ],
      situation: {
        scene: 'Maasveld has one train, Digitaal Net. The IT director says: “A colleague at another grid operator works with Full SAFe and four layers. Surely we have to get at least that far?”',
        ask: 'What do you say to him?',
        model: '“That depends on the problem you have. With one train of 68 people on one product, Essential SAFe is enough. You need a Solution Train when several trains and suppliers must build one system, and a portfolio layer when money and strategy get stuck per project and per year. Which of those problems do you have now? Then we add that layer, not sooner.”',
        rubric: [
          'Links each layer to the problem it solves',
          'Says that Essential SAFe is enough for one train',
          'Steers the conversation towards his own problem instead of his colleague’s example',
        ],
        pushback: {
          lines: [
            '“But if we grow later, should we not set everything up properly right away?”',
            '“The colleague says his management is happy with it. Surely that is evidence?”',
          ],
          model: '“A layer that solves nothing yet already costs people and time now, and growth comes in a different form than you expect. Better to start small and adjust. That management is happy says something, but also ask what it delivers: shorter lead time, less waiting? That is what shows it.”',
          rubric: [
            'Names what a layer without a problem already costs now',
            'Proposes adjusting instead of setting up in advance',
            'Asks for evidence in results, not in satisfaction',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds why you start with Essential SAFe for one train and when you add a Solution Train or a portfolio layer.',
      terms: [
        {
          term: 'Essential SAFe',
          def: 'The train with its roles, PI Planning and fixed events; the simplest starting point.',
        },
        {
          term: 'Solution Train',
          def: 'Several trains and suppliers building one big system together, with a Solution Train Engineer.',
        },
        {
          term: 'Portfolio SAFe',
          def: 'The portfolio layer with funding per value stream, above the trains.',
        },
        {
          term: 'Full SAFe',
          def: 'All layers together: train, Solution Train and portfolio. Fits when the system and the portfolio are both big.',
        },
      ],
    },
    {
      id: 'pm.scaled.backlog',
      gist: 'Work comes down from epic via feature to story, each with its own owner; the train has a fixed budget, a project does not.',
      title: 'From big idea to small work',
      pre: [
        {
          q: 'A list for the application portal says: “As an applicant I see at my address whether there is power capacity, so that I know whether I can order a heat pump.” What is this?',
          options: [
            'An epic: a large initiative over several PIs',
            'A story: small enough for one team in one iteration',
            'A PI objective: a goal that the Business Owners value',
            'A feature: functionality that can be done within one PI',
          ],
          answer: 'A story: small enough for one team in one iteration',
          why: 'A sentence of the form “As … I want … so that …” is a user story: one team finishes it within one iteration. The feature above it is the capacity check for an address, which bundles several stories; an epic in turn bundles several features.',
        },
      ],
      teach: [
        'The work comes to the train in steps, from big to small. This is what the ladder looks like at Digitaal Net.\n\nEpic (Epic Owner): Connecting in weeks, not months. An epic is a large initiative, often bigger than one PI.\nFeature (Product Management): Capacity check for an address. A feature is a piece of functionality that a user notices and that can be finished within one PI.\nStory (Product Owner): Applicant sees capacity at their address. A story is small enough for one team in one iteration.',
        'Each step has an owner. The Epic Owner pulls the large initiative from idea to result. Product Management (Fatima) cuts the epic into features and orders them in the ART Backlog, the ordered list of features for the whole train. A team’s Product Owner (Ahmed) cuts a feature into stories and orders the team backlog.\n\nWho decides on the epics is the portfolio leadership: the people who decide where the money of the portfolio goes. The portfolio is all of Maasveld’s development investments together.',
        'How the money flows decides how fast an idea starts. With project funding every idea writes its own business case, gets budget in the annual round, a project team is put together and disbanded afterwards.\n\nWith a train the value stream is funded: the series of steps that brings value to a customer, here from application to connection. The train has a fixed budget and fixed teams. The work comes to the train, via the ART Backlog.',
        'You see the difference in the waiting time. A worked example with made-up months: the idea comes in at month 0. With the train it sits in the ART Backlog and the work starts at the next PI Planning, in month 2. With project funding the annual round comes first, in month 10, and only when the team is put together does the work start, in month 13.\n\nIn Lean terms that time is waiting: nothing is done to the idea, it waits for a decision moment.',
        'What does this mean for you as a Lean consultant? You look at the value stream from idea to use and look for the waiting time. Often it is not in the teams, but in deciding and funding.\n\nA sharp question to a management: “How long does it take from a good idea to people working on it, and where is that time?” The answer is often in months, and that surprises them too.',
      ],
      pictures: [
        {
          id: 'pm.scaled.backlog.ladder',
          after: 0,
          alt: 'Tree from epic to features to stories at Digitaal Net, with the owner of each step.',
        },
        {
          id: 'pm.scaled.backlog.routes',
          after: 3,
          alt: 'Timeline of two routes from idea to work: with the train after about two months, with a project after thirteen months.',
        },
      ],
      example: {
        kind: 'worked',
        text: 'Joost wants to cut the epic “Connecting in weeks, not months” into features. He makes three: Capacity check for an address, Follow application status and Link with work management. Each feature fits in one PI.\n\nAhmed cuts the capacity check into stories. Two of them: Applicant sees capacity at their address and Applicant gets a notification on congestion. A story is finished within one iteration.\n\nWaiting time: the idea comes in at month 0. Via the train the work starts at the next PI Planning, in month 2. Via a project that is month 13: 13 − 2 = 11 months less waiting.',
      },
      said: 'What you hear from a department head: “I have a good idea, but I can only ask for budget in the autumn. So I just wait.”',
      recall: [
        {
          q: 'Who orders the ART Backlog, the list of features for the whole train, at Digitaal Net?',
          options: ['The Epic Owner', 'The Product Owners together', 'Product Management', 'The Business Owners'],
          answer: 'Product Management',
          why: 'Product Management manages and orders the ART Backlog. The Product Owners order the stories in the backlog of their own team.',
        },
        {
          q: 'Which of these four is a feature at Digitaal Net?',
          options: [
            'Connecting in weeks, not months',
            'Testing the link with the grid model',
            'Applicant sees capacity at their address',
            'Capacity check for an address',
          ],
          answer: 'Capacity check for an address',
          why: 'A feature is a piece of functionality that a user notices and that can be finished within one PI. “Connecting in weeks” is an epic, “Applicant sees capacity” a story and testing a link a task.',
        },
        {
          q: 'What changes in the waiting time of an idea when it goes to a train with a fixed budget instead of to a project of its own?',
          options: [
            'No annual round and no new team; it waits for the next PI Planning',
            'The idea is approved faster, but the team still has to be put together',
            'The idea no longer needs assessing, because the train accepts ideas anyway',
            'The idea waits just as long, because the budget simply has a new name',
          ],
          answer: 'No annual round and no new team; it waits for the next PI Planning',
          why: 'The train has fixed teams and a fixed budget, so waiting for the annual round and for a new team falls away. The choice of which work comes first remains: Product Management orders the ART Backlog.',
        },
        {
          q: 'An idea comes in at month 0. With project funding the work starts in month 13, via the train in month 2. How many months does that save?',
          number: 11,
          tolerance: 0.5,
          unit: 'months',
          why: '13 − 2 = 11 months. That time is waiting for the annual round and for a new team, and no work on the idea.',
        },
      ],
      situation: {
        scene: 'At Maasveld Ruud Janssen, financial director, says: “We have always worked in annual rounds. Why would I give money to a train instead of deciding per idea?”',
        ask: 'What do you tell him, briefly?',
        model: '“Deciding per idea costs time: an idea that comes in in January starts here only after the annual round and the forming of a team, some thirteen months later. A train has fixed teams and a fixed budget. You keep the choice of what comes first, via Product Management and the ART Backlog, and the waiting time between idea and work drops to a few months.”',
        rubric: [
          'Names the waiting time of the annual round in months',
          'Explains that a fixed team and fixed budget remove the waiting time',
          'Shows that he keeps the choice of what comes first',
        ],
        pushback: {
          lines: [
            '“So I give a blank cheque to a train? How do I know the money is well spent?”',
            '“And if an idea does not fit in the train?”',
          ],
          model: '“The money goes to a value stream with visible work: a demo every two weeks and a plan every ten weeks. You see that better than with a project that only shows something at the end. If an idea is too big for the train, the portfolio leadership assesses it separately as a large initiative, with a short business case.”',
          rubric: [
            'Shows how he keeps following the work: demo and plan',
            'Compares with a project that only shows something at the end',
            'Gives a route for ideas that do not fit',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how a big idea ends up at the train: epic, feature, story, and who orders what.',
      terms: [
        {
          term: 'Epic',
          def: 'A large initiative, often bigger than one PI; the Epic Owner pulls it from idea to result.',
        },
        {
          term: 'Feature',
          def: 'A piece of functionality that a user notices and that can be finished within one PI; Product Management orders them.',
        },
        {
          term: 'Story',
          def: 'A small piece of work that one team finishes within one iteration; the Product Owner orders them.',
        },
        {
          term: 'ART Backlog',
          def: 'The ordered list of features for the whole train. Formerly program backlog.',
        },
        {
          term: 'Value stream',
          def: 'The series of steps that brings value to a customer, here from application to connection; the train is funded, not the project.',
        },
        {
          term: 'Portfolio',
          def: 'All development investments of an organisation together; the portfolio leadership decides on the epics and the money.',
        },
      ],
    },
    {
      id: 'pm.scaled.wsjf',
      gist: 'WSJF ranks work on cost of delay divided by size, so small work goes first at equal cost of delay; sunk costs do not count.',
      title: 'What first? Cost of delay and WSJF',
      pre: [
        {
          q: 'Two features each earn 10,000 euros a week once finished. One takes 2 weeks of work, the other 8 weeks. Which do you build first if you want to keep the lost income as small as possible?',
          options: [
            'The 8-week one, because it is bigger',
            'The 2-week one, because it starts earning sooner',
            'Both at the same time, so nobody waits long',
            'It makes no difference, the income is the same',
          ],
          answer: 'The 2-week one, because it starts earning sooner',
          why: 'The short one first: it earns after 2 weeks and the long one is only 2 weeks later. The other way round the short one waits 8 weeks: 20,000 euros missed against 80,000. That is the idea of Shortest Job First.',
        },
      ],
      teach: [
        'The cost of delay is what it costs to have something later, per week. At Maasveld an applicant calls once extra on average when they cannot see their application status. With 600 applicants a week and about 5 euros per call, every week without “Follow application status” costs 600 × 5 = 3,000 euros.\n\nEven without an exact amount you ask: what does it cost if this comes three months later, and who notices?',
        'WSJF, Weighted Shortest Job First, sets the cost of delay against the duration of the work: cost of delay divided by size. With equal cost of delay the smallest work goes first. With equal size the work with the highest cost of delay goes first.\n\nThat gives a ranking of the features in the ART Backlog. Product Management uses it to support the order.',
        'You often do not have an amount per week. SAFe therefore estimates the cost of delay relatively, as the sum of three scores. Value: what it brings a user and the company. Time criticality: does it lose value if you wait, or is there a fixed date? Risk or opportunity: does it remove a risk, or make later work possible?\n\nThe divisor is the size of the work, also as a score.',
        'The scores come from a series: 1, 2, 3, 5, 8, 13, 20. You score one column at a time, together with Product Management, the Business Owners and the architect, and the smallest item in each column gets a 1. So compare first: which feature is the smallest, which the least critical?\n\nThen you add up and divide. That way nobody has a scale of their own and you only compare with each other.',
        'Money already spent does not count. At Substation Data 400,000 euros has already been spent on a platform extension. Those are sunk costs: it does not come back, whatever you choose. It must not steer the decision. Only the question of what the work earns per week from now counts.\n\nUse WSJF as a conversation tool, not as an oracle: it puts “what does waiting cost?” on the table.',
      ],
      pictures: [
        {
          id: 'pm.scaled.wsjf.scores',
          after: 'example',
          alt: 'Table with four features, their cost of delay, size and WSJF, ranked from high to low.',
        },
      ],
      example: {
        kind: 'worked',
        text: 'Joost scores four features, with scores from 1, 2, 3, 5, 8, 13, 20. The cost of delay is value + time criticality + risk or opportunity.\n\nReport for the regulator, mandatory from a fixed date: value 3, time criticality 13, risk or opportunity 5. Cost of delay 21, size 1. WSJF = 21 / 1 = 21.\n\nFollow application status: value 8, time criticality 2, risk or opportunity 1. Cost of delay 11, size 2. WSJF = 11 / 2 = 5.5.\n\nCapacity check for an address: value 13, time criticality 3, risk or opportunity 2. Cost of delay 18, size 8. WSJF = 18 / 8 = 2.3.\n\nSubstation data in the platform: value 1, time criticality 1, risk or opportunity 13. Cost of delay 15, size 13. WSJF = 15 / 13 = 1.2.\n\nOrder: Report for the regulator, Follow application status, Capacity check for an address, Substation data in the platform. The feature with the most value is third, because it is big.',
      },
      said: 'What you hear from a Business Owner: “My feature earns the most, so surely it must come first?”',
      recall: [
        {
          q: 'A feature has value 5, time criticality 8 and risk or opportunity 3, and size 4. What is the WSJF?',
          number: 4,
          tolerance: 0.05,
          unit: '',
          why: 'Cost of delay: 5 + 8 + 3 = 16. WSJF = 16 / 4 = 4.',
        },
        {
          q: 'Feature A has cost of delay 20 and size 5. Feature B has cost of delay 18 and size 3. Which goes first according to WSJF?',
          options: [
            'A, because the cost of delay is higher',
            'B, because 18 / 3 = 6 is higher than 20 / 5 = 4',
            'A, because size 5 means more work and thus more value',
            'They are even, because the difference is small',
          ],
          answer: 'B, because 18 / 3 = 6 is higher than 20 / 5 = 4',
          why: 'WSJF divides the cost of delay by the size: 18 / 3 = 6 against 20 / 5 = 4. Looking only at the cost of delay gives A, but B earns more per week of work.',
        },
        {
          q: 'Substation Data has already spent 400,000 euros on a platform extension. That feature has WSJF 1.2, another feature has 3.0. What do you do with the amount spent?',
          options: [
            'It counts, so the investment is not lost',
            'It weighs in as extra value, because it is already paid',
            'It gives the extension extra time criticality in the score',
            'It does not count; you choose the feature with the higher WSJF',
          ],
          answer: 'It does not count; you choose the feature with the higher WSJF',
          why: 'Sunk costs do not come back, whatever you choose. Only what the work earns per week from now counts. The urge to save money already spent is a well-known thinking error.',
        },
        {
          q: 'Which feature gets the highest score for time criticality?',
          options: [
            'The one with a report that is mandatory in twelve weeks',
            'The one with the most value for the applicant',
            'The one that needs the most development capacity',
            'The one that removes the biggest risk in the grid',
          ],
          answer: 'The one with a report that is mandatory in twelve weeks',
          why: 'Time criticality is about waiting: does it lose value or is there a fixed date? Value, size and risk are the other columns of the score.',
        },
      ],
      situation: {
        scene: 'At a PI Planning Kees Hoekstra, Business Owner, says: “My feature, the capacity check for an address, earns the most for customers. Surely that one must come first?” Joost has just calculated the WSJF: the capacity check is third.',
        ask: 'What do you say to Kees, in two sentences?',
        model: '“The capacity check has the most value, but it is also eight times as big as the smallest feature. First the two smaller features with a date or quick result, then comes your feature with the most value. If you want it differently, we put the scores on the table together: which value or time criticality am I overlooking?”',
        rubric: [
          'Explains that size counts, not just value',
          'Gives him an open route: looking at the scores together',
          'Sticks to the numbers and does not make it a question of power',
        ],
        pushback: {
          lines: [
            '“Numbers? You make those up yourself. I know better what the customer needs.”',
            '“My feature has a fixed date. So give it a 20 for time criticality.”',
          ],
          model: '“The scores are estimates, so we do them together and one column at a time. You know the customer: show me which value I miss. A fixed date counts, but the date must be real: is it in a decision or agreement? Then it gets a high score in that column.”',
          rubric: [
            'Acknowledges that scores are estimates and therefore done together',
            'Asks for evidence for the date',
            'Keeps his knowledge of the customer involved',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds what the cost of delay is and how WSJF uses it to order features.',
      terms: [
        {
          term: 'Cost of delay',
          def: 'What it costs to have something later, per unit of time. In SAFe estimated as value + time criticality + risk or opportunity.',
        },
        {
          term: 'WSJF',
          def: 'Weighted Shortest Job First: cost of delay divided by size; the highest score goes first.',
        },
        {
          term: 'Time criticality',
          def: 'Does a feature lose value if you wait, or is there a fixed date? One of the three scores of the cost of delay.',
        },
        {
          term: 'Sunk costs',
          def: 'Money that has already been spent and does not come back; it does not count in the question of what earns the most from now.',
        },
      ],
    },
    {
      id: 'pm.scaled.epics',
      gist: 'You test an epic small with an MVP and a measurable hypothesis; the result decides whether you continue, adjust or stop.',
      title: 'Testing a big idea small',
      pre: [
        {
          q: 'Maasveld wants to roll out a capacity check across the whole grid, estimated cost 1.2 million euros. Nobody knows whether applicants will use it. What is the wisest first step?',
          options: [
            'Build the whole thing in one go, then you get the best price',
            'Wait until the capacity check is cheaper and proven',
            'First one grid area, with a measurement that decides',
            'A one-year feasibility study for the whole portfolio',
          ],
          answer: 'First one grid area, with a measurement that decides',
          why: 'That is a minimum viable product: the smallest version with which you learn whether the idea holds, before you spend the whole amount.',
        },
      ],
      teach: [
        'An epic is a large initiative, bigger than a feature. There are two kinds. A business epic delivers value to the customer directly, such as “Connecting in weeks, not months”. An enabler epic lays the technical base on which later features can land, such as “One data layer for the grid”, the platform for the substation data.\n\nSAFe calls that base the architectural runway. Without that data layer the capacity check keeps guessing.',
        'Each epic gets a Lean business case: short, often one A4. The problem, the hypothesis, what it costs and how you measure whether it works. A simple form for the hypothesis: “We believe that [this initiative] leads to [this result]. We know it holds when we see [this measurement].”\n\nAt Maasveld: “We believe that an automatic capacity check handles 60% of the applications of small consumers in grid area South without manual check. We know it holds when we see that after three months.”',
        'The MVP, minimum viable product, is the smallest version with which you test the hypothesis. Here: the capacity check for one grid area, three months. The idea comes from Lean Startup (Eric Ries, 2011).\n\nAfter the MVP the portfolio leadership decides on the number: persevere or pivot, or stop. Persevere: continue, the measurement supports the hypothesis. Pivot: adjust, for example a different approach or a different measure. Or stop. Unlike a classic project, stopping after an honest measurement is no failure, but money not spent further.',
        'Epics run through a Portfolio Kanban: Funnel (ideas), Reviewing (a first look), Analyzing (investigating and the business case), Ready (approved, waiting for room; formerly Portfolio Backlog), Implementing and Done. Implementing consists of two steps: MVP and Persevere. Reviewing, Analyzing and Ready have a WIP limit, so the portfolio does not analyse more than it can carry out.\n\nAn epic that wants to get past the limit must wait until there is room. That forces choosing. An epic that fails its MVP also goes to Done.',
        'You also rank epics with WSJF, but watch what the number says. The scores are ranks: whether an 8 is really four times as much as a 2, nobody knows, yet you add them up and divide. A difference of 0.5 between two epics is then no difference.\n\nAlternative: cost of delay in euros per week, divided by the duration. That is how you keep a session meaningful: use the number to open the conversation, not to close it.',
      ],
      pictures: [
        {
          id: 'pm.scaled.epics.kanban',
          after: 3,
          alt: 'Flow of the Portfolio Kanban from Funnel via Reviewing, Analyzing and Ready to Implementing with MVP and Persevere, and Done.',
        },
      ],
      example: {
        kind: 'faded',
        text: 'The MVP of the capacity check ran three months in grid area South. The hypothesis was 60% of the applications of small consumers without manual check. Measured: 45%.\n\nThe applications that still had to go to a planner were almost all in areas with grid congestion, where the answer is not “yes” or “no” but “queue”. Wouter, the Epic Owner, asks the portfolio leadership: “Roll out to all areas for 1.2 million, or stop?”',
        ask: 'What do you advise the portfolio leadership?',
        reveal: 'Neither roll out nor stop: pivot. 45% against 60% does not support the hypothesis, but the cause is known and small: the check cannot answer the congestion cases. Let the MVP in grid area South run another three months with an answer for the queue, and measure again against the same 60%. That costs a fraction of 1.2 million. If the measurement still falls short, you stop with a clear reason. Roll out only when the number holds.',
      },
      said: 'What you hear in a portfolio meeting: “It is called an epic now, but it is still our old project with a new label.”',
      recall: [
        {
          kind: 'best',
          q: 'The Epic Owner reports that the MVP reached 45% against 60% in the hypothesis, due to one known cause. What is the best advice to the portfolio leadership?',
          options: [
            'Stop, because the hypothesis was not met',
            'Continue rolling out, because 45% is almost enough',
            'Pivot: fix the cause and measure again against 60%',
            'Lower the hypothesis to 45%, so the MVP still succeeds',
          ],
          answer: 'Pivot: fix the cause and measure again against 60%',
          close: 'Stop, because the hypothesis was not met',
          why: 'With a known, small cause adjusting is cheaper than stopping. Stopping would be right if the cause could not be fixed. Lowering the hypothesis afterwards is adjusting the number instead of the work.',
        },
        {
          q: 'There are nine epics in Analyzing, while the portfolio can carry out only three a year. Which measure helps best?',
          options: [
            'Hire more analysts so the nine are finished faster',
            'Leave the epics in Funnel until the annual round',
            'Set up a second Portfolio Kanban for the small epics',
            'A WIP limit on Analyzing; a new one once there is room',
          ],
          answer: 'A WIP limit on Analyzing; a new one once there is room',
          why: 'The limit prevents the portfolio from analysing more than it can carry out. More analysts moves the problem, and waiting for an annual round brings back the old waiting time.',
        },
        {
          q: 'The capacity check uses data from the substations, but that data comes in unreliably. Which epic must then go through the Portfolio Kanban first?',
          options: [
            'The business epic “Connecting in weeks”, to show the customer something quickly',
            'The enabler epic “One data layer for the grid”, which lays the base',
            'The business epic, with the data layer as a feature inside it',
            'Both at the same time, so the teams do not wait on one another',
          ],
          answer: 'The enabler epic “One data layer for the grid”, which lays the base',
          why: 'Without reliable data the capacity check keeps guessing. The enabler lays the technical base on which the business epic can land. Starting in parallel brings the waiting back.',
        },
        {
          q: 'After a WSJF session epic X scores 5.5 and epic Y 5.0. A Business Owner wants to choose X straight away. What is the wisest thing?',
          options: [
            'Treat it as a tie and work it out in euros per week',
            'Choose X, because a higher score is a higher priority',
            'Let the Business Owner choose, because it is his epic',
            'Fill in the scores again until the difference grows',
          ],
          answer: 'Treat it as a tie and work it out in euros per week',
          why: 'The scores are ranks, not real numbers: 0.5 difference is noise. Cost of delay in euros per week makes the choice really comparable. Letting the Business Owner choose removes the justification the session was meant to give.',
        },
      ],
      situation: {
        scene: 'Wouter Smit, Epic Owner at Maasveld, shows a 40-page business case for a new epic. The MVP is “phase 1 of 3”, with fixed phases 2 and 3. He asks: “What do you think?”',
        ask: 'What do you say to Wouter?',
        model: '“This is a project with a new label. An MVP is not a first phase: it is the smallest version with which you test a hypothesis. Write one A4: what do we believe, which measurement decides, after how many months? Phases 2 and 3 only exist if the number holds. Which number decides here?”',
        rubric: [
          'Makes the difference between MVP and first phase clear',
          'Asks for one measurable number and a moment',
          'Makes phases 2 and 3 depend on the result',
        ],
        pushback: {
          lines: [
            '“Without a fixed plan for phases 2 and 3 the management will not give budget.”',
            '“If we stop after an MVP, the money is thrown away.”',
          ],
          model: '“The budget for the MVP is small and afterwards the management knows more than now. A plan for phases 2 and 3 is then an estimate of today. Stopping after a measurement is not money thrown away: it prevents you from spending the rest on something that does not work.”',
          rubric: [
            'Makes the MVP budget small and the later choice better founded',
            'Calls the plan for phases 2 and 3 an estimate',
            'Redefines stopping as money not spent further',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you test a big idea as an epic small and at what moment you decide to continue, adjust or stop.',
      terms: [
        {
          term: 'Enabler epic',
          def: 'An epic that lays the technical base on which later features can land; SAFe calls that base the architectural runway.',
        },
        {
          term: 'Lean business case',
          def: 'A short justification, often one A4: problem, hypothesis, costs and measurement.',
        },
        {
          term: 'MVP',
          def: 'Minimum viable product: the smallest version with which you test the hypothesis of an epic.',
        },
        {
          term: 'Persevere or pivot',
          def: 'After the MVP: continue (persevere) or adjust (pivot); otherwise stop. The decision follows the number.',
        },
        {
          term: 'Portfolio Kanban',
          def: 'Board with the steps of an epic: Funnel, Reviewing, Analyzing, Ready, Implementing (MVP and Persevere) and Done, with WIP limits.',
        },
      ],
    },
    {
      id: 'pm.scaled.budgets',
      gist: 'A Lean budget funds a value stream, not projects; four rules limit it, and a too low threshold turns it into an annual round.',
      title: 'Money per value stream: Lean budgets and rules',
      pre: [
        {
          q: 'Digitaal Net gets a fixed budget for half a year. A board member asks what prevents this money being spent on all sorts of things. What is the best answer from a portfolio adviser?',
          options: [
            'Nothing: you knowingly take that risk with a fixed budget',
            'Fix the tasks for the whole half year in advance',
            'Rules, such as a threshold for large initiatives',
            'Have the finance department approve the budget week by week',
          ],
          answer: 'Rules, such as a threshold for large initiatives',
          why: 'SAFe calls those rules guardrails: they give teams room within limits, without a steering group for every decision.',
        },
      ],
      teach: [
        'Lean Portfolio Management (LPM) is the set of agreements with which the top decides where the money goes, how the work is steered and how oversight works, without a project for every idea. SAFe distinguishes strategy and funding, the day-to-day steering of the work, and oversight (governance).\n\nThe money follows the value stream. The operational value stream is how Maasveld delivers to customers, from application to connection. The development value stream is the train that builds the software for it. SAFe funds the latter.',
        'A Lean budget gives the train a fixed amount per period. Digitaal Net: 68 people, about 110,000 euros per person per year, which is around 7.5 million per year and about 3.7 million per half year. It is adjusted at fixed moments.\n\nWith participatory budgeting stakeholders divide the total over the value streams together: the Business Owners, IT and finance in one conversation, instead of each department lobbying the financial director separately.',
        'Four guardrails limit the free budget. Investment horizons: spreading the money over work in different phases, from exploring to retiring: new opportunities, emerging services such as the capacity check, the current connection process and old systems. That way not all the money goes to what already exists. Business Owner engagement: Marloes, Kees and Anouk are at PI Planning and the demos every PI.\n\nThe other two follow below.',
        'Capacity allocation: which part of the capacity goes to which kind of work. At Digitaal Net that is 55% features, 25% enablers and 20% maintenance and faults; its own choice, not a SAFe figure. Adjusted per PI, so the data layer is not snowed under.\n\nThreshold for large initiatives: at Maasveld an epic above 500,000 euros or more than two PIs goes with a Lean business case to the portfolio leadership. Below it the train decides itself. The threshold determines whether the money really lies with the train.',
        'The controller has questions of their own: which development costs may you capitalise on the balance sheet? For a grid operator with regulated tariffs that plays an extra part; discuss it early with finance. Investments in cables and substations run via asset management and fall outside this budget.\n\nThe trap: keeping the annual project round and giving the epics a new name. Teams notice at once: their PI plan is fixed on a budget that was decided in November.',
      ],
      pictures: [
        {
          id: 'pm.scaled.budgets.guardrails',
          after: 3,
          alt: 'Table with the four guardrails, what each regulates and an example at Digitaal Net.',
        },
      ],
      example: {
        kind: 'faded',
        text: 'Ruud Janssen, financial director, gives Digitaal Net a Lean budget of 7.5 million for 2027. He sets as a guardrail: every epic of more than 100,000 euros must go through the October annual round, “to be safe”. Digitaal Net’s epics usually cost between 300,000 and 900,000 euros.\n\nThe capacity is fixed at 90% new features and 10% maintenance.',
        ask: 'What is wrong with these rules, and what do you propose?',
        reveal: 'The threshold of 100,000 euros is below almost every epic, so almost everything goes through the annual round: project funding in disguise, with the same waiting time. Propose a threshold around 500,000 euros or more than two PIs, so the train decides ordinary work itself. The capacity allocation leaves no room for enablers, while the data layer is needed: choose a split with real room for enablers, such as the 55% features, 25% enablers and 20% maintenance Maasveld uses, and discuss it each PI. Horizons and the engagement of the Business Owners are still missing.',
      },
      said: 'What you hear from a team leader: “We have a Lean budget now, but every new idea still has to go to the same committee as last year.”',
      recall: [
        {
          kind: 'best',
          q: 'The controller wants to go back to an annual project round, because then it is fixed in advance what Maasveld gets. Digitaal Net has run two PIs on a Lean budget. What is the best response from a portfolio adviser?',
          options: [
            'Propose an annual round for epics above a million, free below it',
            'Go back to the project round, because certainty in advance weighs more',
            'Keep the controller out of the conversation until the results are in',
            'Show what the train delivers per PI and ask what he misses',
          ],
          answer: 'Show what the train delivers per PI and ask what he misses',
          close: 'Propose an annual round for epics above a million, free below it',
          why: 'First the question behind the wish: what certainty does the controller miss? The compromise can be good if the threshold is high enough, but it starts with the conversation, not with a rule.',
        },
        {
          q: 'Ruud sets the threshold for an epic going to the portfolio leadership at 100,000 euros. Digitaal Net’s epics usually cost between 300,000 and 900,000 euros. What is the consequence?',
          options: [
            'The train itself decides on nearly all epics, so the guardrail does nothing',
            'Nearly every epic goes back to the portfolio leadership, as before',
            'The Business Owners get more influence on the order of features',
            'The train gets more budget because the oversight is stricter',
          ],
          answer: 'Nearly every epic goes back to the portfolio leadership, as before',
          why: 'A threshold below nearly every epic puts the decision back with the portfolio leadership, with the same waiting time as project funding. Too high would be the reverse: then the train gets a free hand.',
        },
        {
          q: 'A board member wants to spend the full 3.7 million of the half year on the current connection process, and look at new opportunities only “if we have time left”. Which guardrail is missing?',
          options: [
            'Investment horizons: money from exploring to retiring',
            'Capacity allocation: which share goes to which work',
            'Threshold: large initiatives go to the portfolio leadership',
            'Engagement: Business Owners at planning and demos',
          ],
          answer: 'Investment horizons: money from exploring to retiring',
          why: 'The horizons make sure money also goes to new opportunities, not only to what already runs. Whoever only makes the most of what exists gets overtaken. Capacity allocation is about types of work in the train, not about the choice between earning now and earning later.',
        },
        {
          q: 'For three PIs 85% of the capacity goes to new features and 5% to enablers. The substation data comes in less and less reliably. Which adjustment solves the cause best?',
          options: [
            'More capacity to enablers, agreed with the Business Owners',
            'Add an extra team that focuses on the substation data',
            'Have the Business Owners give higher values to enablers',
            'Lower the threshold for large initiatives to 100,000 euros',
          ],
          answer: 'More capacity to enablers, agreed with the Business Owners',
          why: 'The problem is the allocation: too little capacity for the technical base. You solve that in the allocation. An extra team costs money and does not solve why the allocation is skewed.',
        },
      ],
      situation: {
        scene: 'Ruud Janssen, financial director of Maasveld, asks you: “I understand the Lean budget for Digitaal Net, but how do I know I will not lose oversight later?”',
        ask: 'What do you say to him?',
        model: '“You do not lose oversight, it shifts. You no longer decide per project, but about the guardrails: the split over horizons, the capacity allocation per PI and the threshold for large initiatives. And you see every PI what the train delivers: the demos and the predictability. What you miss, we ask in the PI review.”',
        rubric: [
          'Moves his influence to the guardrails',
          'Names what he gets to see every PI',
          'Offers a moment to discuss what he misses',
        ],
        pushback: {
          lines: [
            '“So I may no longer stop an epic that falls under that 500,000?”',
            '“And the annual budget? That still has to go to the supervisory board.”',
          ],
          model: '“You can choose and adjust the threshold yourself, and you see what happens below it. The annual budget remains: the total for Digitaal Net is the amount you put to the board. What changes is that the split below it is adjusted per PI.”',
          rubric: [
            'Lets him keep the threshold in his own hands',
            'Keeps the annual budget standing as a total',
            'Explains what does change per PI',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds to a financial director how a Lean budget with guardrails works and where he keeps his oversight.',
      terms: [
        {
          term: 'Lean Portfolio Management',
          def: 'LPM: the agreements with which the top arranges money, steering and oversight for value streams instead of projects.',
        },
        {
          term: 'Guardrails',
          def: 'Rules of a Lean budget: investment horizons, capacity allocation, threshold for large initiatives and Business Owner engagement.',
        },
        {
          term: 'Participatory budgeting',
          def: 'Stakeholders divide the total budget over the value streams together.',
        },
        {
          term: 'Capacity allocation',
          def: 'The part of the train’s capacity per type of work, adjusted per PI.',
        },
        {
          term: 'Investment horizons',
          def: 'Spreading the money over work in different phases, from exploring new opportunities to retiring old systems.',
        },
      ],
    },
    {
      id: 'pm.scaled.stagegate',
      gist: 'You cannot change a station two weeks after roll-out, so hardware decides at gates, and the software train runs inside them.',
      title: 'Gates for hardware, sprints for software',
      pre: [
        {
          q: 'Maasveld has a supplier design a new type of smart medium-voltage station. Why can you not adjust that design every two weeks as easily as a piece of software?',
          options: [
            'Because the regulator has to approve every change',
            'Because suppliers do not want to work agile',
            'A change costs more the further the design has got',
            'Because a station has no users to give feedback',
          ],
          answer: 'A change costs more the further the design has got',
          why: 'Changing a drawing costs a few hours; changing a design that has been tested or installed costs much more. That is why hardware decides at fixed moments. The regulator plays a part in standards, but is not the reason changing gets more expensive.',
        },
      ],
      teach: [
        'Maasveld Netbeheer has a supplier build a new type of smart medium-voltage substation, MV station for short: a station with switchgear, a transformer and a controller that passes measurements to the Digitaal Net platform. That is hardware. The supplier makes it, and afterwards it stands in dozens of neighbourhoods.\n\nA mistake in software is fixed in the next iteration. A mistake in such a station costs more the further the work has got.',
        'This is called the cost of change: it rises with every step. Changing a drawing costs a few hours. If the design has been tested, part of the test has to be done again. If stations are already standing in the neighbourhood, a fitter has to visit every location.\n\nThat is why hardware decides at fixed moments, and more is planned up front than you are used to with software.',
        'That pattern is called stage-gate, known from the agile module and worked out by Robert Cooper: stages, with a gate between two stages. There management chooses from four decisions: go on, stop, hold or redo the stage. Maasveld has four stages: design, type test, pilot and roll-out in waves, one wave per grid area.\n\nThe gates are called design approved, type test passed and pilot approved. Each wave gets a decision: wave released. In the type test one specimen of the design has to prove it meets the standard.',
        'The software train runs inside those stages. Digitaal Net builds the link with the platform, the software for the type test and the software on the pilot station, and then delivers new versions per PI.\n\nThe supplier tests the controller with that software in the factory before a station leaves: the FAT, factory acceptance test. After installation Maasveld tests again on site: the SAT, site acceptance test. So train and gates meet at the type test, the FAT and the SAT.',
        'What is “done” after an iteration in a hardware stage? Usually not a product, but something to test or show: a drawing you walk through with the control-room operator, software on a test rig, a result of the type test. The question stays: what did we learn these two weeks?\n\nPitfall: a gate that turns into a paper check. At the gate ask: what has been proven, and which iteration delivered that proof?',
      ],
      pictures: [
        {
          id: 'pm.scaled.stagegate.tracks',
          after: 3,
          alt: 'Table with the four stages of the station and, for each stage, the gate of the hardware and the work of the software train.',
        },
      ],
      example: {
        kind: 'worked',
        text: 'The same change, a different place for a terminal of the controller, at three moments. The amounts are invented, for illustration.\n\nIn the design: 8 hours of engineering at 100 euros = 800 euros.\nAfter the type test: drawings and part of the test again, about 40,000 euros.\nAfter roll-out to 50 stations: a fitter at every location, 50 × 2,400 euros = 120,000 euros.\n\nThat is 120,000 / 800 = 150 times as expensive. The design stage takes 12 weeks: 12 / 2 = 6 iterations, six chances to find such a mistake while it still costs 800 euros.',
      },
      said: 'What you hear from Leon Bakker, project manager at asset management: “Agile is nice for software. I cannot redo a type test every two weeks.”',
      recall: [
        {
          q: 'The same change costs 800 euros in the design and 120,000 euros after roll-out to 50 stations. How many times as expensive is that?',
          number: 150,
          tolerance: 0.5,
          unit: 'times',
          why: '120,000 / 800 = 150. This is how the cost of change rises: every step further makes a change more expensive.',
        },
        {
          q: 'The type test of the new station has passed. What happens at the gate that follows?',
          options: [
            'The software train starts a new PI of ten weeks',
            'Management chooses: go on, stop, hold or redo',
            'The supplier receives the order for the first series',
            'The team celebrates finishing the stage with the supplier',
          ],
          answer: 'Management chooses: go on, stop, hold or redo',
          why: 'A gate is a decision moment based on what exists. The order follows only after that decision, and a PI runs separately from the gates of the hardware.',
        },
        {
          q: 'The delivered station with its controller is tested at the supplier before it leaves. What is that test called?',
          options: [
            'SAT, the site acceptance test',
            'The type test on one specimen of the design',
            'FAT, the factory acceptance test',
            'The inspection of the station by the regulator',
          ],
          answer: 'FAT, the factory acceptance test',
          why: 'The FAT tests the delivered station in the factory, the SAT tests it on site. The type test is about the design, with one specimen, and an inspection by the regulator is a different track.',
        },
        {
          q: 'After two weeks in the design stage the Substation Data team wants to show something. What fits?',
          options: [
            'A fully deliverable station that can go straight into a neighbourhood',
            'Software on a test rig that imitates the controller',
            'The design file for the next gate',
            'An approved type test of the final design',
          ],
          answer: 'Software on a test rig that imitates the controller',
          why: 'In a hardware stage “done” is something to test or show. A deliverable station or a type test comes later, and a file does not show what the team learned.',
        },
      ],
      situation: {
        scene: 'You walk along at Maasveld. Leon Bakker of asset management leads the project for the new station and hears that Digitaal Net will work on the controller “in sprints”. He says: “My gates stay. I am not redoing a type test every two weeks.”',
        ask: 'How do you respond?',
        model: '“Your gates stay, they are exactly right for decisions that cannot be undone, such as the order for the stations. The train works inside your stages: every two weeks something to test, for example the software on a test rig. Then there is proof at the gate instead of a file, and you find mistakes while they still cost 800 euros instead of 120,000.”',
        rubric: [
          'Leaves the gates in place for the big decisions',
          'Places the iterations inside the stages, with something testable per iteration',
          'Links it to the cost of change',
        ],
        pushback: {
          lines: [
            '“My people have no time for a meeting every day.”',
            '“What do you show after two weeks? Half a station?”',
          ],
          model: '“Fifteen minutes a day, standing, to see who is stuck. That often saves more time than it costs. And after two weeks you do not show half a station, but for example software running on a test rig, or a drawing the control-room operator walks through. A setback is a gain too then: you know it now.”',
          rubric: [
            'Makes the daily meeting small and concrete',
            'Gives examples of what an iteration delivers in hardware',
            'Shows that an early setback is valuable',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds to a project manager at asset management why the station decides at gates and what the software train does inside them.',
      terms: [
        { term: 'Gate', def: 'A gate in stage-gate: a decision moment between two stages where management chooses between going on, stopping, holding or redoing.' },
        { term: 'Cost of change', def: 'What a change costs; rises sharply the further a hardware design is, especially after testing and installation.' },
        { term: 'Type test', def: 'A test at the supplier in which one specimen of the design has to show that it meets the standard.' },
        { term: 'FAT', def: 'Factory acceptance test: the test of the delivered station in the factory, before it leaves.' },
        { term: 'SAT', def: 'Site acceptance test: the test of the installed station on location.' },
        { term: 'Wave', def: 'A part of the roll-out, at Maasveld one grid area; every wave gets its own decision.' },
      ],
    },
    {
      id: 'pm.scaled.longlead',
      gist: 'Plan backwards from the start of the roll-out to the design freeze; fix long lead times and interfaces early, keep the rest open.',
      title: 'Planning backwards from the roll-out',
      pre: [
        {
          q: 'The supplier says the switchgear for the MV station has a lead time of 16 weeks. The team wants to keep its design open for three more iterations. What do you need to know first?',
          options: [
            'How many story points the team averages per iteration',
            'Which finish the supplier gives the switchgear',
            'On what date the first wave of the roll-out must start',
            'Who finally pays for the switchgear, asset management or IT',
          ],
          answer: 'On what date the first wave of the roll-out must start',
          why: 'With a long lead time you plan backwards from the fixed date. Then you know how much room is left to learn before the design has to be fixed.',
        },
      ],
      teach: [
        'A long-lead item is a part with such a long lead time that it determines the planning. In the MV station these are the switchgear and the transformer. In the grid world lead times can run to months, sometimes more than a year; always ask the supplier, because they change with the market.\n\nMaasveld wants to start the first wave in week 40, a date promised to the municipalities in grid area South.',
        'Backward planning works from that fixed date backwards: week 40 minus installation, minus the FAT, minus building the series, minus the lead time, minus ordering. What is left is the last moment to fix the design of that part: the design freeze. After that every change goes through a formal change procedure (engineering change).',
        'Here agile collides with hardware. The train wants to learn and adjust, the part with the long lead time asks for an early choice. Make a distinction. Decide early about what takes long and about the interfaces: dimensions, connection points, the message format of the controller.\n\nThe inside, such as the controller’s software, can keep changing as long as the interfaces hold: you update it per PI.',
        'A second tool is set-based design, known from research into Toyota in the nineties and also mentioned in SAFe. You keep a few options open at the same time and let one drop out only when you know enough.\n\nMaasveld keeps two kinds of communication module open until the type test shows which gives the best connection. That costs a little extra, but you choose on evidence instead of on a guess.',
        'Purchasing is part of the planning. Put long-lead items on the ART Planning Board as fixed milestones, next to the dependencies, and invite purchasing to PI Planning. Otherwise purchasing hears about an order only when the design is “nearly done”, and by then the lead time is already too long.\n\nA sharp question in every hardware project: which part has the longest lead time, and in which week at the latest must its design be fixed?',
      ],
      pictures: [
        {
          id: 'pm.scaled.longlead.backward',
          after: 1,
          alt: 'Timeline from week 6 to week 40: design freeze, order, delivery, ready, FAT and start of the roll-out.',
        },
      ],
      example: {
        kind: 'worked',
        text: 'Maasveld starts wave 1 in week 40. Counting back, with assumed durations:\n\nStart of wave 1 of the roll-out: week 40.\nTransport and installation: 3 weeks, so FAT passed in week 37.\nFAT of the first series: 2 weeks, so series ready in week 35.\nBuilding the series by the supplier: 12 weeks, so switchgear delivered in week 23.\nLead time of the switchgear: 16 weeks, so switchgear ordered in week 7.\nOrdering and approving: 1 week, so design freeze in week 6.\n\nCheck: 40 − 3 − 2 − 12 − 16 − 1 = 6. Until week 6 the design of the switchgear can still change. The controller’s software stays flexible longer.',
      },
      said: 'What you hear from a buyer: “They want to order the switchgear next month. But the supplier has no free slot in his schedule until well after the summer.”',
      recall: [
        {
          q: 'The first wave starts in week 46. Transport and installation take 3 weeks, the FAT 2 weeks, building the series 12 weeks, the lead time of the transformer 18 weeks and ordering 1 week. In which week must the design freeze be at the latest?',
          number: 10,
          tolerance: 0.5,
          unit: 'week',
          why: '46 − 3 − 2 − 12 − 18 − 1 = 10. After week 10 the design of the transformer is fixed.',
        },
        {
          q: 'Which part of the MV station do you put as a fixed milestone on the ART Planning Board?',
          options: [
            'The controller’s software, which you update per PI',
            'The fitters’ schedule per neighbourhood, which follows per wave',
            'The manual for the fitters, which comes after the type test',
            'The switchgear, with a lead time of months',
          ],
          answer: 'The switchgear, with a lead time of months',
          why: 'A long-lead item determines the planning, so it belongs on the board as a milestone. Software, screens and manuals can keep changing or follow later.',
        },
        {
          q: 'Two communication modules both look suitable and the type test will show only in six weeks which is better. What do you do according to set-based design?',
          options: [
            'Choose one communication module now and fix the design on it',
            'Keep both open until the type test gives evidence',
            'Leave the choice to the supplier, who knows better',
            'Add an extra gate before you may test',
          ],
          answer: 'Keep both open until the type test gives evidence',
          why: 'Set-based design keeps options open until there is enough knowledge. An early guess has to be repaired afterwards, and an extra gate gives no knowledge.',
        },
        {
          q: 'The design freeze of the switchgear has passed. What happens to the controller’s software?',
          options: [
            'It is fixed too, so that nothing changes any more',
            'It keeps changing, as long as the interfaces hold',
            'It waits with development until after the roll-out',
            'It goes to the supplier, with no agreements about versions',
          ],
          answer: 'It keeps changing, as long as the interfaces hold',
          why: 'Only what takes long and the interfaces are fixed early. The inside of the software can change per PI as long as the interfaces hold.',
        },
      ],
      situation: {
        scene: 'At PI Planning the Substation Data team says it wants to “keep open” the link with the controller for three more iterations “to learn”. The switchgear is a long-lead item and Leon Bakker of asset management has not yet spoken to purchasing.',
        ask: 'What do you say during the planning?',
        model: '“Learning is good, but may I ask something? The switchgear has a 16-week lead time and wave 1 starts in week 40. By my calculation the design freeze has to be in week 6 at the latest. Can we count back with purchasing and put that on the board as a milestone? The controller’s message format is an interface, so it has to be fixed then too. What can still change after that is the software behind it.”',
        rubric: [
          'Brings it as a question, not a reproach',
          'Counts back with the lead time and the start date',
          'Proposes a milestone on the board, with purchasing involved',
        ],
        pushback: {
          lines: [
            '“We are agile. We do not fix things early.”',
            '“The design is not good enough yet. If we fix it now, we get complaints.”',
          ],
          model: '“Agile also means deciding at the last responsible moment, and we can calculate that moment. If the design is not good enough yet, let us have two variants tested before we choose. That way you still learn, without missing the start of wave 1.”',
          rubric: [
            'Reframes agile as deciding at the last responsible moment',
            'Offers set-based design as an alternative',
            'Keeps the start date as a hard limit',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you count back from the start of wave 1 to the design freeze of the switchgear.',
      terms: [
        { term: 'Long-lead item', def: 'A part with such a long lead time that it determines the planning, such as the switchgear or the transformer.' },
        { term: 'Backward planning', def: 'Counting back from a fixed end date to find which steps must start when at the latest.' },
        { term: 'Design freeze', def: 'The moment after which the design of a part is fixed; changes then go through a formal change procedure.' },
        { term: 'Set-based design', def: 'Keeping a few design options open at the same time and letting them drop out only when enough is known.' },
      ],
    },
    {
      id: 'pm.scaled.integration',
      gist: 'Integrate as often as the money allows: between the physical rounds with a simulator, and let a PI end just after a physical round.',
      title: 'Bringing hardware and software together',
      pre: [
        {
          q: 'The controller’s software is renewed every two weeks, but the first pilot station will stand only in week 22. How do you test the software as a system until then?',
          options: [
            'Wait until the pilot station stands, then test',
            'Run the real controller against a simulated station',
            'With a review of the code, without running the controller',
            'At another grid operator, on an existing station',
          ],
          answer: 'Run the real controller against a simulated station',
          why: 'With a simulator, such as hardware-in-the-loop, you can test every iteration as a system, even when there is no station yet.',
        },
      ],
      teach: [
        'An integration point is a moment when hardware, electronics and software come together and are tested as one system. Software is best integrated daily. A physical station is expensive and is available only a few times, so you plan those moments deliberately.\n\nSAFe says roughly: integrate as often as is economically sensible. More often means finding out sooner that something does not fit, but every physical round costs money and time.',
        'In invented weeks, Maasveld has three physical rounds before wave 1 starts in week 40: the type test in week 14, the pilot station in week 22 and the FAT of the first series, passed in week 37. Each round is an integration point and usually also input for a gate.\n\nWhat becomes visible only there: heat in the cabinet, moisture and behaviour on the real grid. A simulation never imitates that completely.',
        'Between the rounds you use virtual integration: testing with models instead of real parts, such as a simulation or a digital twin, a model that behaves like the real station. With hardware-in-the-loop the real controller runs against a simulated station on a computer.\n\nThe System Team of Digitaal Net already has a test environment with a control-room simulator. Add a station simulator, and the controller can integrate every iteration before any station is in place.',
        'You see the whole in the System Demo of every iteration, known from the lesson on the roles: in hardware partly simulated, physical at fixed moments. You can also tune the PI rhythm to the rounds. PIs last 8 to 12 weeks, so you can add or remove a few weeks. Let a PI end just after the pilot station: then Inspect and Adapt sees the real station, and the train plans the next PI with what the pilot taught.',
        'This costs something: a station simulator takes weeks of work from the System Team, and an extra physical round costs an extra station. Weigh that against what a late mistake costs.\n\nThe biggest pitfall is integration at the end: every team builds separately and everything comes together only in the last months. The bigger the batch, the later you see mistakes. Ask: when did the controller last run together with the platform, and what did you learn from it?',
      ],
      pictures: [
        {
          id: 'pm.scaled.integration.points',
          after: 1,
          alt: 'Timeline up to wave 1: simulator from week 4, type test in week 14, pilot station in week 22, FAT of the first series in week 37.',
        },
      ],
      example: {
        kind: 'faded',
        text: 'So far Maasveld tests the controller’s software only in the three physical rounds: type test, pilot station and first series. That is 3 integration points in 40 weeks, roughly one every three months.\n\nAt the type test in week 14 it turns out that the controller passes on the protection messages in a different order than the platform expects. The control-room screens therefore show a wrong alarm. Repair costs 5 weeks and the gate moves.',
        ask: 'How do you increase the number of integration points without extra stations, and what can only be seen physically?',
        reveal: 'With virtual integration between the rounds. A station simulator lets the real controller run against a simulated station every iteration. If it is ready in week 4, that leaves 18 iterations until week 40, so 18 integration points next to the 3 physical rounds. An order mistake like this then shows up in week 6 or 8, not in week 14. The physical rounds stay necessary for what a simulation does not show, such as heat, moisture and the real grid. The simulator costs the System Team some work; you weigh that against five weeks of repair plus a moved gate.',
      },
      said: 'What you hear from a control engineer: “Everything works on my laptop. But I will see the real station only in week 22.”',
      recall: [
        {
          q: 'You are the RTE. Interfaces and Substation Data want to merge their parts only in iteration 4, because every interim merge on the simulator costs a day. What do you advise?',
          options: [
            'Merge every iteration on the simulator, with the System Demo',
            'Merge in iteration 4, so you test the whole only once',
            'Each team shows its own part; merging follows at the pilot',
            'An extra physical round in iteration 4, so it is really tested',
          ],
          answer: 'Merge every iteration on the simulator, with the System Demo',
          why: 'A day per iteration is little next to a mistake that turns up only in iteration 4, when there is no time left to repair it: the bigger the batch, the later you see mistakes. Testing once looks cheaper, but pushes the risk to the end of the PI, and a physical round costs a station.',
        },
        {
          kind: 'best',
          q: 'Maasveld can have one extra test station built or a station simulator for the System Team. The biggest worry is a wrong order of messages to the platform. What is the best choice?',
          options: [
            'The test station, because it shows the real heat and the real grid',
            'The simulator, because it finds message mistakes every iteration',
            'Let both wait until the type test gives more clarity',
            'The test station, because a simulator proves nothing anyway',
          ],
          answer: 'The simulator, because it finds message mistakes every iteration',
          close: 'The test station, because it shows the real heat and the real grid',
          why: 'An order of messages is software against software: the simulator finds that every iteration. If the biggest worry were heat or behaviour on the grid, the test station would win, because only a physical station shows that.',
        },
        {
          q: 'You are the RTE. The pilot station is planned for week 22, two weeks after PI 2 ends in week 20. So the train plans PI 3 without the outcome of the pilot. What is a sensible adjustment?',
          options: [
            'Move the pilot forward, even if the station is not ready then',
            'Skip Inspect and Adapt of PI 2 until the pilot is there',
            'Extend PI 2 by two weeks, so that it ends with the pilot station',
            'Insert an extra PI of two weeks for the pilot',
          ],
          answer: 'Extend PI 2 by two weeks, so that it ends with the pilot station',
          why: 'A PI lasts 8 to 12 weeks, so extending PI 2 from 10 to 12 weeks is possible: then Inspect and Adapt sees the real station and the train plans PI 3 with what the pilot taught. A PI of two weeks does not fit in that range, and skipping Inspect and Adapt removes the learning.',
        },
        {
          q: 'A colleague wants to scrap the simulator because the physical rounds show everything anyway. Which mistake does only a physical round find, and no simulator?',
          options: [
            'A deviating message format between controller and platform',
            'A wrong order of the messages to the platform',
            'Too much heat in the cabinet at full load',
            'A mistake in the control-room screens',
          ],
          answer: 'Too much heat in the cabinet at full load',
          why: 'Heat, moisture and behaviour on the real grid need a physical station. Message formats, order of messages and screens are software against software, and a simulator finds those every iteration.',
        },
      ],
      situation: {
        scene: 'Sanne Willemsen, the RTE, reports that the System Team needs three weeks to build a station simulator. Leon Bakker of asset management says: “A simulator is never the real station. Wait for the pilot station, that is more honest.”',
        ask: 'How do you weigh that, and what do you advise?',
        model: '“Both have a point. A simulator shows no heat or real grid, so the pilot stays necessary. But order and format mistakes the simulator finds every iteration, instead of only at the pilot in week 22. One mistake costs five weeks and a moved gate, so three weeks of building pays itself back quickly. My advice: build, start small, and keep the pilot for what can only be seen physically.”',
        rubric: [
          'Acknowledges what only a physical station shows',
          'Weighs the building cost against the cost of a late mistake',
          'Arrives at advice with a small first step',
        ],
        pushback: {
          lines: [
            '“Who pays for that? The System Team already has a full schedule.”',
            '“A simulator is never like the real station. Then we test the wrong thing.”',
          ],
          model: '“Then I start small: only the messages of the protection, not the whole station. Put the three weeks next to the five weeks of repair of an order mistake, and let the Business Owners choose. And the simulator does not have to be perfect: it has to find the mistakes we now see only at the type test in week 14.”',
          rubric: [
            'Proposes a small first version',
            'Compares with the cost of late mistakes',
            'Makes clear what the simulator should and should not be able to do',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how Maasveld integrates the controller more often than the three physical rounds allow.',
      terms: [
        { term: 'Integration point', def: 'A moment when hardware, electronics and software come together and are tested as one system.' },
        { term: 'Virtual integration', def: 'Testing the system with models and simulations instead of real parts.' },
        { term: 'Digital twin', def: 'A model that behaves like the real station or the real machine.' },
        { term: 'Hardware-in-the-loop', def: 'The real controller runs against a simulated station on a computer, so that you can test without a station.' },
      ],
    },
    {
      id: 'pm.scaled.hybridgov',
      gist: 'A hybrid works when the gate asks for evidence instead of documents; otherwise it becomes Water-Scrum-Fall: agile in the middle, waterfall around it.',
      title: 'Setting up and steering a hybrid approach',
      pre: [
        {
          q: 'Maasveld decides at gate 3 on the order for 200 stations. The checklist counts 36 documents; the demos of the iterations are not discussed. What is missing first at this gate?',
          options: [
            'A second gate, so that decisions are taken more often',
            'Even more documents, so that the deciders do not miss anything',
            'Evidence from tests and demos, such as which risks are still open',
            'An extra signature of the supplier',
          ],
          answer: 'Evidence from tests and demos, such as which risks are still open',
          why: 'A gate has to show what has been proven. Documents mainly show that work was done on a file, and a second gate or a signature does not change that.',
        },
      ],
      teach: [
        'In a good hybrid the gates stay for big, irreversible decisions, such as the order for 200 stations. Inside the stages the train works in PIs. What changes are the gate criteria: a gate on evidence instead of a gate on documents.\n\nWhat is on the table? With documents, 36 documents, measured by the share of documents finished. With evidence, the results of the type test and the SAT, measured by the risks that are gone. The source is not a file made for the gate, but the demos.',
        'Besides go on, stop, hold and redo, Cooper describes for fast processes a conditional go: go on, on condition that something is still shown before an agreed moment. Maasveld can release wave 1 on condition that the new firmware passes the SAT before wave 2. That limits the risk and keeps the pace.',
        'The biggest pitfall is called Water-Scrum-Fall, a term from Dave West (Forrester, 2011): agile in the middle, but requirements and budget fixed up front and a long test and hand-over stage afterwards. The teams feel agile, but what they learn has no influence on the decisions.\n\nRolling wave planning helps: close by in detail, further away coarsely. PI Planning plans ten weeks in detail; wave 3 stands as a milestone with criteria on the board.',
        'Make the authority clear. The Product Owners and Product Management decide the order of the work in the train. The gate belongs to the Business Owners and asset management together. Measure what counts: risks that are gone, tests passed, reactions of the control room, not the percentage of documents finished. At every gate ask: which risks are still open, and which iteration tackles them?',
        'Not every piece of work needs a hybrid. The Connection Portal is pure software without decisions that cannot be undone: that fits in the train without gates. A known station in a new size fits in an ordinary plan. A hybrid fits where uncertainty and expensive irreversible decisions come together.\n\nOnly when several trains and suppliers have to deliver one system on one date, as with the grid control system, does the Solution Train come in, the layer above several trains from the lesson on the configurations.',
      ],
      pictures: [
        {
          id: 'pm.scaled.hybridgov.evidence',
          after: 3,
          alt: 'Table that sets a gate on documents next to a gate on evidence: what is on the table, what counts and where it comes from.',
        },
      ],
      example: {
        kind: 'faded',
        text: 'Gate 3 of Maasveld, pilot approved, has a checklist of 36 documents, 3 weeks of work to complete them. The demos of the iterations are not used at the gate.\n\nDuring the SAT it turned out that the controller restarts at low temperature. A fitter had already reported that in the demo of iteration 3, but it was nowhere in the gate documents.',
        ask: 'What do you change about gate 3 and about the link between demos and gate, and what do you leave?',
        reveal: 'The gate measures completeness of documents instead of evidence. Proposal: criteria on results of the type test and the SAT, risks that are gone and reactions of the control room, and limit the documents to what the law or the decision needs. The demos become the source of evidence: a report like the fitter’s goes on a risk list that has to be discussed at the gate. The decision stays with the Business Owners and asset management. That way Water-Scrum-Fall becomes a real hybrid.',
      },
      said: 'What you hear from a project manager: “We do iterations, and after every iteration I fill in the gate file a bit more. Nobody reads the demos.”',
      recall: [
        {
          kind: 'best',
          q: 'At the SAT of the pilot station in week 22 one mistake in the firmware stays open; the other tests pass. The repair takes two weeks, but the order for the series must go out now to make wave 1 in week 40. What is the best decision at gate 3?',
          options: [
            'A conditional go: order the series, with the fix shown before wave 1',
            'Hold the gate until the firmware mistake is repaired and the SAT is redone',
            'Scrap wave 1 and redesign the roll-out',
            'Go on and solve the mistake later in a PI',
          ],
          answer: 'A conditional go: order the series, with the fix shown before wave 1',
          close: 'Hold the gate until the firmware mistake is repaired and the SAT is redone',
          why: 'Firmware can still be loaded after the order, so the conditional go keeps the series on schedule and still asks for evidence before wave 1. If the mistake were in the hardware or touched safety, holding would win: that cannot be repaired after the order.',
        },
        {
          q: 'A steering group asks at every gate only whether the design file is complete, while the teams have been working in PIs for a year. What does that say about the approach?',
          options: [
            'A pure hybrid: the gates stay and the teams work agile',
            'Water-Scrum-Fall: what the teams learn does not reach the decision',
            'Pure agile, because the teams do work in PIs',
            'A Solution Train, because a steering group sits above the whole train',
          ],
          answer: 'Water-Scrum-Fall: what the teams learn does not reach the decision',
          why: 'Agile in the middle and a gate on documents is exactly Water-Scrum-Fall. In a real hybrid the gate decides on evidence from the iterations.',
        },
        {
          q: 'A manager also wants to introduce gates for the Connection Portal, “to be safe”. The portal is pure software that can be adjusted every iteration. What is your reaction?',
          options: [
            'Agreed, gates cost little and give the board something to hold on to',
            'Introduce gates, but with fewer documents than for the station',
            'Ask which irreversible decision a gate there would take',
            'Introduce a gate per PI, so that they coincide with the rhythm',
          ],
          answer: 'Ask which irreversible decision a gate there would take',
          why: 'A gate is for expensive, irreversible decisions. If it takes none, it is superfluous and costs time. Fewer documents or a gate per PI leaves that problem in place.',
        },
        {
          kind: 'best',
          q: 'The Business Owners want to plan wave 3, thirty weeks away, in detail now to have certainty. The train plans ten weeks at a time. What is the best reaction?',
          options: [
            'Plan wave 3 in detail to the day now and update per PI',
            'Fix wave 3 as a milestone with criteria, detail follows per PI',
            'Plan it when wave 2 is finished, otherwise it is mostly guesswork',
            'Outsource wave 3 to the supplier with a fixed date',
          ],
          answer: 'Fix wave 3 as a milestone with criteria, detail follows per PI',
          close: 'Plan wave 3 in detail to the day now and update per PI',
          why: 'Rolling wave planning gives certainty about what is fixed, the milestone and the criteria, and lets the detail follow. Planning in detail now can work if the roll-out is predictable, but thirty weeks ahead it stays false certainty.',
        },
      ],
      situation: {
        scene: 'You present your analysis to Marloes van Dijk and Leon Bakker. Marloes, a Business Owner, says: “You say our gate has become paperwork. But I must be able to decide before Maasveld orders 200 stations, surely?”',
        ask: 'How do you answer her?',
        model: '“Certainly, that decision stays with you and asset management. My proposal is that at that gate you do not get 36 documents, but an answer to three questions: what has been proven with tests and the control room, which risks are still open, and what does waiting cost? The evidence comes from the demos, which already exist. Then you decide on better information, and faster.”',
        rubric: [
          'Confirms that the decision stays with her',
          'Proposes evidence-based gate criteria',
          'Links the gate to the demos as the source of evidence',
        ],
        pushback: {
          lines: [
            '“Those documents are there for a reason. The regulator wants to see them.”',
            '“Three questions sounds too simple for 200 stations.”',
          ],
          model: '“What the law or the regulator requires stays. The rest is now mostly made for the gate and then not read again. And the three questions are simple, the answers are not: the real work of the teams is behind them, with test data. Better three good answers than 36 documents nobody reads.”',
          rubric: [
            'Keeps what is legally needed',
            'Shows that simple questions demand solid evidence',
            'Names the waste of documents nobody reads',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds to a Business Owner how you set up a gate on evidence without falling into Water-Scrum-Fall.',
      terms: [
        { term: 'Gate criteria', def: 'What has to be on the table at a gate to decide; in a good hybrid evidence, not only documents.' },
        { term: 'Conditional go', def: 'Going on at a gate, on condition that something is still shown before an agreed moment.' },
        { term: 'Water-Scrum-Fall', def: 'Agile in the middle, but requirements and budget fixed up front and a long test and hand-over stage afterwards (Dave West, Forrester, 2011).' },
        { term: 'Rolling wave planning', def: 'Planning the near term in detail, the far term coarsely, and refining at every planning round.' },
      ],
    },
    {
      id: 'pm.scaled.options',
      gist: 'Nexus, LeSS and SAFe each scale Scrum up in their own way; the “Spotify model” is a description, not a framework.',
      title: 'Three ways to scale up',
      pre: [
        {
          q: 'Three Scrum teams at Maasveld build the application portal together: Connection Portal, Connection Process and Interfaces. Merging their work goes wrong every time. What is the lightest change that does something about it?',
          options: [
            'A train with an RTE, Business Owners and a portfolio layer above the teams',
            'Dissolve the three teams and form one big team',
            'Let every team choose its own sprint length',
            'A small team that makes sure every sprint produces one working whole',
          ],
          answer: 'A small team that makes sure every sprint produces one working whole',
          why: 'The problem is merging, and a small integration team is meant for that, as in Nexus. A whole train is too heavy for three teams, and separate sprint lengths make merging even harder.',
        },
      ],
      teach: [
        'Several Scrum teams on one product get stuck on dependencies and on merging their work. There are three well-known answers, and besides them a story that is often mistaken for a fourth. You already know one: SAFe, with the train.\n\nFor each approach you look at what it adds to Scrum and where it fits.',
        'Nexus is the lightest step from Scrum, from Ken Schwaber and Scrum.org. It is meant for roughly three to nine Scrum teams with one Product Owner and one backlog. New is an integration team, the Nexus Integration Team: the Product Owner, a Scrum Master and a few experienced people. They make sure the teams deliver one working whole every sprint.',
        'LeSS, Large-Scale Scrum, comes from Craig Larman and Bas Vodde. It goes the other way: not adding, but leaving out. For up to about eight teams there is one Product Owner, one backlog, one sprint for all the teams. It does ask for a shift in the organisation: teams that build a customer wish from start to finish instead of one component.',
        'SAFe has the most structure: the train and the layers above it, with a fixed rhythm, PI Planning and roles above the teams. The “Spotify model” is not part of this: a description, not a framework. It describes how Spotify worked in 2012, with squads (teams) and tribes (groups of squads). See it as inspiration, not a recipe; later in the module you see why copying is risky.',
        'Which fits where? For the three teams of the application portal, one product, Nexus or LeSS fit: three teams, one Product Owner, no separate layers. For the whole train of eight teams SAFe fits: many teams, hardware and regulation, with Business Owners and a regulator involved, as Maasveld chose. There is no winner. It depends on the number of teams and on how much organisational change you want.',
      ],
      pictures: [
        {
          id: 'pm.scaled.options.map',
          after: 3,
          alt: 'Table with Nexus, LeSS, SAFe and the Spotify model: what each adds and where it fits.',
        },
      ],
      example: {
        kind: 'worked',
        text: 'Maasveld’s application portal has 3 teams of 8 people: 3 × 8 = 24 people. That falls within Nexus (3 to 9 teams) and within LeSS (up to about 8 teams).\n\nThe whole train has 8 teams: 8 × 8 + 4 = 68 people. That would still just fit in LeSS, but with four people in a train role, Business Owners and a regulator Maasveld chose SAFe.\n\nA Nexus Integration Team for the portal counts, for example, the Product Owner, a Scrum Master and 2 experienced developers: 4 people, next to the 24 in the teams.',
      },
      said: 'What you hear in the coffee corner at Maasveld: “Do we now have to choose yet another method, or is SAFe simply the only one?”',
      recall: [
        {
          q: 'Which approach adds a small integration team that guards one working whole every sprint?',
          options: ['LeSS', 'Nexus', 'SAFe', 'The Spotify model'],
          answer: 'Nexus',
          why: 'The Nexus Integration Team is the core of Nexus. LeSS adds nothing but leaves out, SAFe adds a train and layers, and the Spotify model is a description.',
        },
        {
          q: 'What belongs to LeSS for three teams that build one product together?',
          options: [
            'An integration team that guards one working whole per sprint',
            'A train with an RTE who coaches the teams',
            'Three Product Owners with a sprint of their own per team',
            'One Product Owner, one backlog and one sprint for the three',
          ],
          answer: 'One Product Owner, one backlog and one sprint for the three',
          why: 'LeSS scales up by leaving out: one of everything. An integration team is the mark of Nexus, and an RTE with a train belongs to SAFe.',
        },
        {
          q: 'A director calls the “Spotify model” a framework Maasveld can introduce. What is wrong with that?',
          options: [
            'It is a description of Spotify from 2012, not a framework',
            'It is meant for companies that build apps, not for grid operators',
            'It is a Nexus variant with other names',
            'It may not be used without a licence from Spotify',
          ],
          answer: 'It is a description of Spotify from 2012, not a framework',
          why: 'The article described how Spotify worked at that moment and was not meant as a framework to copy. So the problem is not the industry, and there is no Nexus variant or licence.',
        },
        {
          q: 'For eight teams Maasveld wants fixed roles above the teams, a joint planning with the Business Owners every ten weeks, and software that keeps pace with the gates of the hardware. Which approach supplies that structure?',
          options: [
            'SAFe, with the train and the layers above it',
            'Nexus, because that is the lightest approach',
            'One Nexus per three teams, side by side',
            'The Spotify model, because it suits many teams',
          ],
          answer: 'SAFe, with the train and the layers above it',
          why: 'SAFe supplies the train, the roles above the teams and the fixed rhythm with the Business Owners. Nexus fits the number of teams, but adds only an integration team; one Nexus per three teams leaves the dependencies between the groups in place, and the Spotify model is not a framework.',
        },
      ],
      situation: {
        scene: 'The IT director of Maasveld asks you: “For the three teams of the application portal a whole SAFe train feels heavy to me. What are the alternatives?”',
        ask: 'What do you say?',
        model: '“Two lighter ones, both starting from Scrum. Nexus: one Product Owner and one backlog, with a small integration team that guards one working whole every sprint. LeSS: one Product Owner, one backlog and one sprint for the three, though with teams that build a customer wish from start to finish. Which fits depends on what bothers you most now: merging or dependencies.”',
        rubric: [
          'Names Nexus and LeSS with their core in plain words',
          'Applies them to three teams on one product',
          'Links the choice to the problem that bothers them most',
        ],
        pushback: {
          lines: [
            '“Why not simply the Spotify model? They do that everywhere.”',
            '“If we get more teams later, should we not choose SAFe now already?”',
          ],
          model: '“The Spotify model is a description from 2012, not a framework, so there is nothing to introduce. You can take ideas from it, no more. And growth comes in a different form than you expect. Begin lighter, and add structure when there is a problem you do not solve with the current approach.”',
          rubric: [
            'Explains that the Spotify model is not a framework',
            'Points to ideas that are usable without the label',
            'Chooses starting small over setting up everything in advance',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds what Nexus, LeSS and SAFe each add to Scrum, and why the Spotify model does not belong with them.',
      terms: [
        { term: 'Nexus', def: 'Framework from Ken Schwaber and Scrum.org for roughly three to nine Scrum teams that deliver one product together.' },
        { term: 'Nexus Integration Team', def: 'Product Owner, Scrum Master and a few experienced members who make sure the Nexus delivers one working whole every sprint.' },
        { term: 'LeSS', def: 'Large-Scale Scrum from Craig Larman and Bas Vodde: Scrum for up to about eight teams, with one Product Owner, backlog and sprint.' },
        { term: 'Spotify model', def: 'A description from 2012 of how Spotify worked, with squads and tribes; not a framework. A squad is a team, a tribe a group of squads.' },
      ],
    },
    {
      id: 'pm.scaled.less',
      gist: 'In LeSS and Nexus the teams plan together and deliver one working whole; feature teams remove the handovers between teams.',
      title: 'One backlog, one sprint: LeSS and Nexus in practice',
      pre: [
        {
          q: 'The three teams of the application portal want to build one wish, “Applicant gets a message about congestion”, that runs through all three. How many handovers between teams are there if each builds a piece of its own?',
          number: 2,
          tolerance: 0.1,
          unit: 'handovers',
          why: 'Three teams in a row give two handovers: from the first to the second and from the second to the third. A team that builds the wish from start to finish has none.',
        },
      ],
      teach: [
        'One sprint for three teams works like this in LeSS. First Sprint Planning One: representatives of the three teams choose together with the Product Owner which backlog items each team takes, and look for shared work. Then each team, usually at the same time, holds Sprint Planning Two on how they will do it.\n\nAt the end there is one shared Definition of Done and one working whole.',
        'New compared with ordinary Scrum is the Overall Retrospective: the improvement session for the whole system. After the team retrospectives the Product Owner, the Scrum Masters, team representatives and any managers meet about the problems between the teams.\n\nAbove eight teams there is LeSS Huge: the product is divided into requirement areas, areas of the customer, each with an Area Product Owner.',
        'Nexus keeps the teams more separate and adds events. In Cross-Team Refinement the teams refine the work together and look for dependencies before they turn up in the sprint. Nexus Sprint Planning aligns the work. In the Nexus Daily Scrum representatives look at the integrated result.\n\nOne Nexus Sprint Review shows the whole instead of three separate pieces.',
        'The Nexus Integration Team makes sure every sprint produces one Integrated Increment: the working whole of what all the teams made. It does not necessarily do the integration work itself, but makes sure it happens, with tooling, agreements and coaching.\n\nAt Maasveld it consists of the Product Owner, a Scrum Master and two experienced developers.',
        'LeSS asks for feature teams: teams that build a customer wish from start to finish, through all layers. The opposite is a component team, which builds one component, such as only the links. At Maasveld Interfaces is such a team, and the message about congestion runs past Interfaces, Connection Process and Connection Portal.\n\nFeature teams reduce handovers but ask for a shift: specialists spread out and managers lose their role as planner. Nexus asks less of that.',
      ],
      pictures: [
        {
          id: 'pm.scaled.less.teams',
          after: 4,
          alt: 'Grid showing, for each piece of a customer wish, which team builds it with component teams and with a feature team.',
        },
      ],
      example: {
        kind: 'worked',
        text: 'The application portal has 3 teams of 8 people, so 3 × 8 = 24 people: ordinary LeSS, not LeSS Huge.\n\nThe wish “Applicant gets a message about congestion” has three pieces: the link with the grid model, the application flow and the screen. With component teams 3 teams each build a piece, with 2 handovers and 3 backlogs. A feature team does it with one team: the same team builds the link, the application flow and the screen, so 0 handovers.\n\nThe Overall Retrospective is not for all 24 people: the Product Owner, the 3 Scrum Masters and 1 representative per team make 1 + 3 + 3 = 7.',
      },
      said: 'What you hear from a developer of Interfaces: “I am a specialist in the link with the grid model. Do I now have to build screens too?”',
      recall: [
        {
          q: 'After a sprint it turns out that the message about congestion got stuck between Interfaces and Connection Process. Each team has already held its own retrospective. Where do you discuss this in LeSS?',
          options: [
            'In the Overall Retrospective, after the team retrospectives',
            'In the retrospective of the Interfaces team, where it started',
            'In Sprint Planning Two of the two teams together',
            'In the Sprint Review, with the stakeholders present',
          ],
          answer: 'In the Overall Retrospective, after the team retrospectives',
          why: 'The Overall Retrospective follows the team retrospectives and is meant for problems between the teams. A team retrospective sees only one side of the handover, and Sprint Planning Two is about how one team does its work.',
        },
        {
          q: 'In LeSS the three teams begin the sprint. What happens in Sprint Planning One?',
          options: [
            'Each team plans its own work without the other teams',
            'The Product Owner divides the work without consulting teams',
            'Representatives choose with the Product Owner what each team does',
            'The three teams hold a retrospective on the previous sprint together',
          ],
          answer: 'Representatives choose with the Product Owner what each team does',
          why: 'In Sprint Planning One representatives of the teams choose together with the Product Owner which items each team takes. The how follows in Sprint Planning Two, per team.',
        },
        {
          q: 'All three teams say their part is done, but the whole does not work. Who in Nexus makes sure there is a working whole every sprint?',
          options: [
            'The Nexus Integration Team, with the Integrated Increment as its goal',
            'The Product Owner, who decides the order of the backlog',
            'The teams separately, with a Scrum Master and a backlog of their own too',
            'The Area Product Owner of the part that does not work',
          ],
          answer: 'The Nexus Integration Team, with the Integrated Increment as its goal',
          why: 'The Nexus Integration Team is responsible for one working whole per sprint. The Product Owner orders the work but does not guard the integration alone, teams that each finish their own part are the very problem, and an Area Product Owner belongs to LeSS Huge.',
        },
        {
          q: 'The message about congestion runs past Interfaces, Connection Process and Connection Portal and gets stuck in the handover. What solves that most directly?',
          options: [
            'More consultation between the three teams in a weekly session',
            'A feature team that builds the wish from start to finish',
            'A third Scrum Master who guards the handovers',
            'A longer sprint, so that there is more time for the handover',
          ],
          answer: 'A feature team that builds the wish from start to finish',
          why: 'A feature team removes the handovers instead of managing them better. More consultation and an extra Scrum Master leave the dependency in place.',
        },
      ],
      situation: {
        scene: 'You are shadowing the application portal at Maasveld. The team leader of Interfaces hears that you are discussing LeSS and says: “Feature teams? Then my specialism gets scattered over three teams.”',
        ask: 'How do you respond to his worry?',
        model: '“Fair point: specialism must not disappear. In feature teams your knowledge is spread out, but you can keep a community where the link specialists discuss standards and difficult problems together. What changes is that a wish no longer waits for two handovers. Shall we look at how much of your work now waits for the other two teams?”',
        rubric: [
          'Takes the worry about specialism seriously',
          'Offers a concrete way to bundle knowledge',
          'Shows with data from practice what it yields',
        ],
        pushback: {
          lines: [
            '“A screen builder who does links? That is loss of quality.”',
            '“My people want to sit together. That is why they work here.”',
          ],
          model: '“Not everyone has to be able to do everything. Each team has one or two link specialists, who teach the rest enough to help. And sitting together is valuable, I will not brush that aside. Let us try it with one team and look together at what it does to quality and lead time.”',
          rubric: [
            'Corrects the misunderstanding that everyone must do everything',
            'Acknowledges the social side of his worry',
            'Proposes a small, reversible trial',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how a sprint with three teams goes in LeSS and in Nexus.',
      terms: [
        { term: 'Sprint Planning One', def: 'First part of the sprint planning in LeSS: representatives of all teams divide the backlog items with the Product Owner.' },
        { term: 'Overall Retrospective', def: 'Improvement session in LeSS after the team retrospectives, for the problems between the teams and in the whole system.' },
        { term: 'Cross-Team Refinement', def: 'Event in Nexus in which teams refine the work together and look for dependencies before they turn up in the sprint.' },
        { term: 'Integrated Increment', def: 'The working whole of what all the teams of a Nexus made in the sprint.' },
        { term: 'Feature team', def: 'A team that builds a customer wish from start to finish, through all technical layers.' },
        { term: 'Component team', def: 'A team that builds one technical component; every customer wish then runs past several teams.' },
      ],
    },
    {
      id: 'pm.scaled.descale',
      gist: 'Reduce the dependencies first before you add coordination; whoever only copies names changes nothing about who decides.',
      title: 'Fewer dependencies first, then coordinate',
      pre: [
        {
          q: 'Digitaal Net needs a lot of consultation because almost every wish runs past the Interfaces team. What tackles the cause instead of the consequence?',
          options: [
            'An extra weekly meeting between the teams and Interfaces',
            'A second RTE who guards the dependencies',
            'Let the teams that need the links build them',
            'A bigger board to stick the dependencies on',
          ],
          answer: 'Let the teams that need the links build them',
          why: 'Fewer dependencies tackles the cause. Consultation, an RTE and a board make the dependency more visible or manageable, but the waiting stays.',
        },
      ],
      teach: [
        'Scaling has two ways to deal with dependencies: coordinate better, with boards, consultation and an RTE as in SAFe, or have fewer of them. The latter is called descaling, the idea behind LeSS. Less to coordinate is better than better coordination.\n\nThe steps: find the dependencies, reduce them, coordinate what is left and adjust. Reducing works with feature teams and a simpler architecture.',
        'Conway’s law, from Melvin Conway in 1968, says why: organisations design systems that copy the communication structure of the organisation. A system built by three departments gets three seams. So team layout is design too. If you want a system with fewer seams, put the people who deliver something working together in one team.',
        'At Maasveld Interfaces builds the links with GIS, the grid model and work management for all teams. That is efficient for the specialists but every wish runs past it. Descaling is possible: let every team build its own link, with a small community of specialists that guards the standards. That costs something, because specialism scatters and double work lurks.',
        'The Spotify story is mostly a warning. The article by Henrik Kniberg and Anders Ivarsson (2012) itself described a snapshot, not a model to copy. Chapters are groups of people with the same craft within a tribe, guilds are voluntary communities; someone who works in a squad has a line manager in the chapter, so it is a matrix organisation. Former employee Jeremiah Lee argued in 2020 that the model was more ideal than daily practice at Spotify itself, and that a matrix quickly blurs who decides what.',
        'That is also the pitfall of copying: the names change, the deciding does not. A holding company that calls its four IT departments “tribes”, with the same managers and the same way of handing out tasks, has not descaled anything.\n\nWhat stays usable: small teams with a clear mission and communities of knowledge across teams. A sharp question: which problem do you want to solve?',
      ],
      pictures: [
        {
          id: 'pm.scaled.descale.order',
          after: 2,
          alt: 'Flow of four steps: find the dependencies, reduce them, coordinate what is left and adjust.',
        },
      ],
      example: {
        kind: 'faded',
        text: 'The holding company Maasveld belongs to introduces “the Spotify model” for its IT. After half a year you see this.\n\nThe four old departments are now called tribes, with the same managers. Teams are called squads but still get their tasks from the department manager.\n\nChapter leads have been appointed, but nobody knows whether they or the tribe lead decide on priorities. The guilds met twice and then stopped.',
        ask: 'What went wrong, and what do you tackle first?',
        reveal: 'Only the names have changed: the same managers and the same way of handing out tasks, so nothing has been descaled. The matrix is unclear, the well-known pitfall of a matrix without clear authority. First: a clear mission per squad and one person who decides on priorities, and record what the chapter lead does and does not do. Then look at which dependencies remain and coordinate them. Guilds are voluntary; that they stopped is not bad as long as there is a place to share craft knowledge.',
      },
      said: 'What you hear at the coffee machine of the holding company: “I am now in squad Delta of tribe North. But my boss is still Henk.”',
      recall: [
        {
          kind: 'best',
          q: 'Interfaces is a bottleneck for the teams of Digitaal Net. The Product Owners want to keep the specialists together for quality. What is the best first step to tackle the bottleneck?',
          options: [
            'A trial: one team builds its own link itself',
            'An extra planning board with the links on it',
            'Spread the specialists over the teams and dissolve Interfaces',
            'Add a SAFe layer that coordinates the links',
          ],
          answer: 'A trial: one team builds its own link itself',
          close: 'Spread the specialists over the teams and dissolve Interfaces',
          why: 'A trial lowers the dependency and shows what the specialism costs. Dissolving at once can work if the proof is already there, but it scatters the specialists before you know whether it works.',
        },
        {
          q: 'A holding company renames its departments to tribes and its teams to squads, with the same managers and the same division of tasks. What does Conway’s law predict for the systems it builds?',
          options: [
            'Fewer seams, because the new names make the teams self-managing',
            'More seams, because the squads build parts of their own',
            'The same seams as now, because who talks to whom has stayed the same',
            'No change to predict, because the law is about code',
          ],
          answer: 'The same seams as now, because who talks to whom has stayed the same',
          why: 'Conway links the system to the communication structure. If only the name changes and who talks to whom and who decides stays the same, the seams stay. The law is about organisations, not only about code.',
        },
        {
          q: 'A client wants to introduce squads and chapters and points to the Spotify article. Which lesson from the article and the criticism of Jeremiah Lee (2020) do you take along as an adviser?',
          options: [
            'Squads of eight people are too small to deliver anything',
            'Chapters work better without a line manager and without a chapter lead',
            'It was a snapshot: first record who decides what',
            'Guilds must be mandatory and have a fixed agenda to succeed',
          ],
          answer: 'It was a snapshot: first record who decides what',
          why: 'The article called itself a snapshot, and Lee pointed to the danger of a matrix in which it is unclear who decides what. Whoever copies the model records that first. About the size of squads or mandatory guilds neither says anything.',
        },
        {
          q: 'A colleague says the train makes every dependency visible and that descaling is therefore superfluous. What is the strongest counter-argument?',
          options: [
            'Making visible does not remove the waiting, reducing does',
            'SAFe does not allow descaling, so it fits nowhere in it',
            'Descaling is cheaper, so better than coordinating',
            'Making visible takes too much time in PI Planning',
          ],
          answer: 'Making visible does not remove the waiting, reducing does',
          why: 'Coordinating makes dependencies manageable, but the team still waits. Descaling is not always better: it costs specialism, and SAFe does not rule it out.',
        },
      ],
      situation: {
        scene: 'The IT director of the holding company wants to call all departments tribes and asks you to roll out the plan. He says: “Everyone knows the Spotify model, so people will get it at once.”',
        ask: 'What do you say, without dampening his enthusiasm?',
        model: '“Good that you want to change something. Before we choose names: which problem are you solving? If teams wait for each other, reducing dependencies helps. The article itself described a snapshot, and a former employee argued later that the model was more ideal than practice at Spotify too. Let us use the ideas, not the label.”',
        rubric: [
          'Starts from the problem instead of the solution',
          'Links usable ideas to concrete problems',
          'Names the known pitfalls without preaching',
        ],
        pushback: {
          lines: [
            '“But it works at Spotify, doesn’t it? They have grown enormously.”',
            '“My people like those names. It gives energy.”',
          ],
          model: '“Spotify grew, but the article called itself a snapshot, and growth does not prove that this model was the cause. Names are fine if they give energy. My worry is only that the names change and the deciding does not. Let us record per team who decides on priorities.”',
          rubric: [
            'Qualifies the success story with what is known',
            'Allows the names, but focuses on the substance',
            'Proposes a concrete first step',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds why you first reduce dependencies and only then coordinate, with an example from Maasveld.',
      terms: [
        { term: 'Descaling', def: 'First reducing dependencies, with feature teams and simpler architecture, before you add coordination.' },
        { term: 'Conway’s law', def: 'Organisations design systems that copy the communication structure of the organisation (Melvin Conway, 1968).' },
        { term: 'Chapter', def: 'Group of people with the same craft within a tribe; the chapter lead is their line manager.' },
        { term: 'Guild', def: 'Voluntary community across the whole organisation around a subject, such as test automation.' },
        { term: 'Matrix organisation', def: 'An organisation in which you work daily for one team and have a boss in another line.' },
      ],
    },
    {
      id: 'pm.scaled.critique',
      gist: 'The evidence for SAFe is thin and any framework can become a cargo cult; judge by what you see, not by the forms.',
      title: 'Criticism of SAFe, weighed fairly',
      pre: [
        {
          q: 'An agile coach says in the steering group of Maasveld: “SAFe is just waterfall in an agile coat.” What is the best reaction of an adviser?',
          options: [
            'Agree with him: SAFe is not a good idea',
            'Ask where he sees that, and check it yourself',
            'Contradict him: SAFe works if you do it right',
            'Leave the subject until the next steering group',
          ],
          answer: 'Ask where he sees that, and check it yourself',
          why: 'The criticism has real points, but whether they apply depends on how SAFe was introduced. Look for the evidence in the organisation itself.',
        },
      ],
      teach: [
        'Criticism of SAFe is as old as SAFe. In 2013 Ken Schwaber, co-creator of Scrum, wrote a sharp blog titled “unSAFe at any speed”. In 2018 Martin Fowler, one of the authors of the Agile Manifesto, spoke about the Agile Industrial Complex: an industry that imposes methods on people instead of letting teams choose themselves.',
        'The most common points: SAFe is big and adds many roles above the teams. It is often introduced from above, which clashes with the agile idea of self-management. PI Planning can become a mini waterfall if the plan for ten weeks is treated as a promise. And a large certification company stands behind it, which critics see as a conflict of interest: whoever sells the framework also judges whether it works.',
        'The fair other side: in large organisations with many dependencies, often with hardware, regulation and suppliers, a fixed rhythm and joint planning help. SAFe gives managers a clear role, which makes it easier to introduce than approaches that mostly leave managers out of the picture.\n\nThe evidence is thin, though. A literature review from 2018 by Putta, Paasivaara and Lassenius found mostly positive experiences, but most sources were experience reports outside science, and part of them came from SAFe parties themselves.',
        'At Maasveld this comes together. The dependencies are real: eight teams, a supplier, a regulator. That speaks for SAFe. But whoever mostly coordinates without reducing dependencies is building organisation for its own sake. So the question is not SAFe or not, but which part of the framework solves a problem you have, and which part is only form.',
        'The biggest pitfall is a cargo cult: copying the forms, such as boards, events and titles, without the mechanism behind them. That can happen with any framework.\n\nJudge by what you see. Do teams come to their plan themselves? Is something working integrated and shown every iteration? Does the plan change when something is learned? A sharp question: what did you learn in the last PI that changed the plan?',
      ],
      example: {
        kind: 'faded',
        text: 'After a year you assess the SAFe introduction at Maasveld. You see three things.\n\nPI Planning is held, but the features and dates are fixed beforehand in an annual plan of the board.\n\nThe confidence vote is always 4 or higher; whoever shows a 2 is spoken to by his manager afterwards.\n\nEvery iteration a working, integrated system is shown in the System Demo, and twice that led to a different order of features.',
        ask: 'Which points of criticism of SAFe apply here, and what does work?',
        reveal: 'The board’s annual plan turns PI Planning into a formality: the mini waterfall critics mention. The confidence vote is no real vote any more if a low vote has consequences; the plan is then imposed from above. What does work: showing an integrated system every iteration and adjusting the plan twice on what was learned. Advice: keep that integration and demo, and give the teams real room in the plan, with safety to voice doubt.',
      },
      said: 'What you hear from a senior developer: “We have SAFe, so we are agile. It says so in the annual report.”',
      recall: [
        {
          q: 'At Maasveld the teams keep giving a 4 or 5 in the confidence vote, and whoever shows a 2 is spoken to afterwards. Which point of criticism of SAFe fits here best?',
          options: [
            'It is a heavy framework with many extra roles above the teams',
            'PI Planning becomes a formality if the plan comes from above',
            'The certification stops teams from choosing their way of working',
            'There is too little evidence that it works, so nothing may be done with it',
          ],
          answer: 'PI Planning becomes a formality if the plan comes from above',
          why: 'A vote without safe low scores shows that the plan comes from above. That is the mini waterfall critics mention; heaviness, certification and evidence say nothing about this.',
        },
        {
          q: 'The agile coach says the evidence for SAFe convinces, because most published experiences are positive. What is missing in that argument?',
          options: [
            'That most published experiences are about software, not about hardware',
            'That a literature review cannot support anything',
            'That part of the positive sources comes from SAFe parties themselves',
            'That the experiences are too old to still apply',
          ],
          answer: 'That part of the positive sources comes from SAFe parties themselves',
          why: 'In the 2018 review part of the sources came from SAFe parties themselves, and whoever sells it is not an independent source. That makes the evidence thin, not worthless.',
        },
        {
          kind: 'best',
          q: 'After a year the steering group of Maasveld sees little improvement. The agile coach wants to stop SAFe, the RTE wants to continue. What is the best next step for an adviser?',
          options: [
            'Check which part solves a real problem and which part is only form',
            'Ask for a decision now, otherwise the organisation keeps drifting for months',
            'Let the coach prove that SAFe does not work in his practice',
            'Let the RTE explain why it works in his eyes',
          ],
          answer: 'Check which part solves a real problem and which part is only form',
          close: 'Ask for a decision now, otherwise the organisation keeps drifting for months',
          why: 'Both sides have a point, and observation shows where. A decision now can be necessary if the costs rise, but without that observation you choose on opinions.',
        },
        {
          q: 'At Maasveld the boards, events and titles are there, but the plan never changes through what teams learn. What do you call that, and what do you ask first?',
          options: [
            'Cargo cult; what in the last PI changed the plan',
            'Water-Scrum-Fall; what the gate criteria are',
            'Descaling; how many dependencies are left',
            'Agile Industrial Complex; who sold the training',
          ],
          answer: 'Cargo cult; what in the last PI changed the plan',
          why: 'The forms were copied without the mechanism: a cargo cult. Asking whether the plan changes on what was learned tests the mechanism. The other terms are about gates, dependencies and authority.',
        },
      ],
      situation: {
        scene: 'In the steering group of Maasveld an external agile coach says: “SAFe is waterfall in an agile coat, we must stop.” Sanne Willemsen, the RTE, looks at you and says: “You have been here for half a year. What do you think?”',
        ask: 'How do you give an honest, substantiated answer?',
        model: '“Both have a point. I see that the features are fixed beforehand in the annual plan, and then PI Planning is mostly filling in: that is the mini waterfall the coach is talking about. But I also see that we get a working system every two weeks, and we did not have that before. My proposal: do not stop, but loosen the annual plan so that teams can really plan. In two PIs we look at whether the plan then changes more often on what we learn.”',
        rubric: [
          'Gives both sides an honest point, with observations',
          'Makes a concrete proposal instead of a verdict',
          'Agrees a measurable moment to evaluate',
        ],
        pushback: {
          lines: [
            '“You are of two minds. Just choose.”',
            '“You are junior. The coach has twenty years of experience.”',
          ],
          model: '“I choose: continue, but adjust the annual plan. That is not doubt, that is what I see. And the coach has a lot of experience, I learn from that. My point is based on what happened here in the last six months, and anyone can check that in the PI plans and the demos.”',
          rubric: [
            'Makes a clear choice when asked for one',
            'Acknowledges the other’s experience without backing down',
            'Refers to verifiable evidence',
          ],
        },
      },
      sayIt: 'Give in 60 seconds the two strongest points of criticism of SAFe and the two strongest arguments for it, with an example from Maasveld.',
      terms: [
        { term: 'Agile Industrial Complex', def: 'Term from Martin Fowler (2018) for an industry that imposes agile methods on people instead of letting teams choose themselves.' },
        { term: 'Cargo cult', def: 'Copying the forms of a way of working, such as boards and titles, without the mechanism behind them.' },
        { term: 'Mini waterfall', def: 'A plan for ten weeks that is treated as a promise, so that learning no longer changes the plan.' },
      ],
    },
  ],
};
