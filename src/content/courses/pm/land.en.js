// pm.land (English): landing, making the change stick: standardised work and training, adoption and handover, sustaining, benefits and reflection. Four topics, four levels each.
export default {
  lessons: [
    // Topic 1: standardised work and training
    {
      id: 'pm.land.training',
      gist: 'A training counts only when people work differently: train on the job just before go-live, and write the instruction with those who do the work.',
      title: 'Training and work instructions',
      pre: [
        {
          q: 'A training has been given to the whole shift. What is the best sign that it worked?',
          options: [
            'The smileys that participants put on the form afterwards',
            'The score on the written test straight after the session',
            'How people do the task on the job a week later',
            'The number of people who attended the session',
          ],
          answer: 'How people do the task on the job a week later',
          why: 'What people do on the job counts. Satisfaction, a test straight after the session and attendance say little about it.',
        },
      ],
      parts: [
        {
          id: 'write',
          title: 'A work instruction on one A4',
          teach: [
            'A grid operator brings in a new rule: fitters photograph every joint (the connection between two cable pieces) before the trench is closed. Without guidance one fitter does it and another does not. So you write the new way down as a work instruction: one A4 page per task, steps in order, and photos of the real equipment.',
            'Every step gets a key point: the detail that makes it go right or wrong, with why it matters. For the joint: "photograph it before you close the trench, because afterwards you can no longer."\n\nWrite the instruction with the people who do the work and test it. Let someone who was not there follow it while you watch. Where they hesitate, the instruction is unclear.',
          ],
          why: [
            'People fill a gap in an instruction with their own habit. That is why two fitters do the same job differently, until one fixed way is on paper.',
            'The writer knows the work so well that they no longer see their own gaps. A newcomer reads exactly what is there and so trips over what is missing.',
          ],
          simpler: [
            'Think of a recipe. Someone who has cooked a dish for years writes "a bit of salt". A beginner needs the amounts and the order. A work instruction is that kind of recipe for a task on the shop floor.',
            'Think of directions for a friend. You know the way so well that you forget to mention a turn. Only when your friend actually drives the route do you find out where they stop and have to call.',
          ],
          ask: ['r3'],
        },
        {
          id: 'twi',
          title: 'Learning a skill by doing',
          teach: [
            'The method comes from TWI, Training Within Industry, an American programme from 1940 that had to produce experienced workers fast during the war. Its Job Instruction method teaches a task in four steps: prepare the learner, show and explain, let them try while you correct, and check later how it goes.\n\nIts motto: if the worker has not learned, the instructor has not taught. Toyota adopted the method in the 1950s.',
            'A classroom is good for the why and the big picture, in a session of 30 to 60 minutes. A skill you learn with on-the-job training: show it, do it together, let them do it while you watch, check later.\n\nThe best trainers are shift leaders or experienced operators, once you have trained them first.',
          ],
          why: [
            'A skill lives in your hands, not only in your head. That is why it only works when the learner does it themselves and gets feedback while they are at it.',
            'Explanation builds understanding, practice builds the movement. An experienced colleague sees on the real machine what goes wrong and can correct it straight away.',
          ],
          simpler: [
            'Think of learning to ride a bike. You do not learn it by hearing an explanation. Someone rides ahead, you ride with a hand on your saddle, and then they let go while they keep watching. Only then do you ride alone.',
            'Think of cooking. In a cooking class you hear why meat needs to rest. You really learn it next to someone standing in your kitchen who says: turn it now.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'timing',
          title: 'When, and for whom',
          teach: [
            'A plastics plant goes live on Monday with a new changeover checklist (changeover: setting a machine up for the next product). A session weeks earlier is mostly forgotten by then. So train just before people need it: short sessions in the week before go-live and coaching on the floor in the first two weeks after.',
            'Make sure every shift gets its turn, nights and weekends too. A project often forgets them. If the day shift gets a session and the night shift gets slides by email, half the plant works with the checklist on Monday and the other half the old way.',
          ],
          why: [
            'What you do not use fades. The longer between training and use, the less is left, and after go-live someone is needed straight away who can correct.',
            'A project plans training in the hours the project team is there. Night and weekend shifts are not there and drop out of sight unless someone deliberately includes them.',
          ],
          simpler: [
            'Think of the theory exam for your driving licence, taken weeks before your first drive. By the time you get in the car you remember almost nothing. A lesson just before the drive, with someone next to you, sticks.',
            'Think of a wedding where only the guests of one side got an invitation. The rest know nothing. Whoever sends the invitations easily forgets the people they never see themselves.',
          ],
          ask: ['r2'],
        },
        {
          id: 'check',
          title: 'Check that it sticks',
          teach: [
            'A week after the training you look at how people do the task without help. Not to judge them, but to see whether the instruction or the training needs to be better. If eight of twelve operators skip the same step, it is the instruction or the training, not the people.',
            'Trainers often measure the wrong thing. The Kirkpatrick levels (Donald Kirkpatrick, 1959) line up four checks: reaction (did they like it?), learning (did they learn it?), behaviour (do they do it at work?) and results (is the work better?). Most projects stop at the first: a form with smileys.',
          ],
          why: [
            'A mistake many people share has a shared cause: the instruction or the training they all got. Carelessness rarely strikes eight of twelve people at once.',
            'A good feeling straight after the session says little about what someone does later. Only looking at the work itself shows whether something really changed.',
          ],
          simpler: [
            'Think of a crossing where someone takes the wrong turn every week. You do not ask who drives badly, you look at the signs. If many people do the same wrong thing, something is explained badly.',
            'Think of a cinema that only checks whether visitors smile on the way out. That says nothing about whether they come back. Whether it was really good, you only see from who buys a ticket again later.',
          ],
          example: {
            kind: 'worked',
            text: 'A grid operator brings in the joint photo. With the team leader you write a one-page instruction: six steps, photos of the app screens, and the key point "photograph the joint before the trench is closed again". A fitter who was not there tests it; they get stuck at step 4, which you rewrite.\n\nTraining: 30 minutes in the morning meeting on the why, then the team leader goes along on each fitter’s first job.\n\nA week later you check 20 reports: 15 complete, 5 without a joint photo. All 5 come from crews that start at 6:00, before the team leader is in. Next week a team leader starts earlier.',
          },
          ask: ['r1', 'c1'],
        },
      ],
      said: 'What you hear in projects: “We trained everyone in March. By June they were doing it the old way again.”',
      recall: [
        {
          q: 'A shift lead must teach operators a new changeover. How do they learn this skill best?',
          options: [
            'In a classroom, an hour of slides with a short quiz at the end',
            'From a clear instruction that is emailed to the shift',
            'With an e-learning that they can follow at their own pace',
            'On the job: show, do together, let them do it, check',
          ],
          answer: 'On the job: show, do together, let them do it, check',
          why: 'A skill needs practice on the real equipment, with feedback. The classroom is good for the why, not for the doing.',
        },
        {
          q: 'A week after the training you watch the changeover: eight of the twelve operators skip the same step. What does that point to most?',
          options: [
            'That they did not pay attention during the session',
            'That the instruction or the training must improve',
            'That they are quietly resisting the training itself',
            'That the training must be repeated for more people',
          ],
          answer: 'That the instruction or the training must improve',
          why: 'A mistake that many people share points to the system: the instruction or the training. Inattention or resistance does not explain a pattern of eight in twelve.',
        },
        {
          q: 'The new changeover checklist goes live in six weeks. When do you train the operators?',
          options: [
            'In the week before go-live, with coaching on the floor afterwards',
            'Right now, in one big session, so there is plenty of time to practise',
            'After go-live, once the real problems come up',
            'In a short quarterly session for the whole department',
          ],
          answer: 'In the week before go-live, with coaching on the floor afterwards',
          why: 'Training just before use sticks; a session six weeks earlier is mostly forgotten. Training only after go-live lets people make the mistakes first.',
        },
        {
          q: 'You and the team leader have written a one-page work instruction. How do you test that it works?',
          options: [
            'Let someone who was not involved follow it while you watch',
            'The writer reads it through critically again the next morning',
            'The process owner signs it off before it goes up on the floor',
            'Ask a few operators whether they find the instruction clear',
          ],
          answer: 'Let someone who was not involved follow it while you watch',
          why: 'Where a newcomer hesitates, the instruction is unclear. Asking for an opinion or a signature does not show that; the writer does not see their own gaps.',
        },
      ],
      practice: [
        {
          q: 'You teach a new operator a task with the four steps of Job Instruction. Put the steps in the right order.',
          kind: 'order',
          items: ['Prepare the learner', 'Show and explain', 'Let the learner try while you correct', 'Check later how it goes'],
          why: 'You start with preparing and showing, the learner then practises under your correction, and only last do you look back to see whether it sticks.',
        },
        {
          q: 'After a training you want to know whether it worked. Match each question to the Kirkpatrick level it checks.',
          kind: 'match',
          pairs: [
            ['Did the participants like the session?', 'Reaction'],
            ['Can they explain afterwards how it works?', 'Learning'],
            ['Do they do it at work a week later?', 'Behaviour'],
            ['Are there fewer faults in the end product?', 'Results'],
          ],
          why: 'Reaction is the smiley, learning is what they know, behaviour is what they do at work and results is what the work yields as a result.',
        },
      ],
      situation: {
        scene: 'You’re at a plastics plant. The new changeover checklist, for switching a machine to the next product, was trained in one classroom session for day shift. Night shift got the slides by e-mail. Go-live is Monday.',
        ask: 'What do you do before and after Monday?',
        model: 'Before Monday, I’d arrange a short session for night shift, ideally led by their own shift lead, whom I’d brief first. After go-live, I’d make sure a trained person is on the floor for the first changeovers on every shift. A week later I’d watch a few changeovers, without judging, to see where people get stuck and fix the checklist or the training.',
        rubric: [
          'Covers the forgotten shift before go-live',
          'Plans on-the-job support in the first days',
          'Checks a week later by watching, and fixes the instruction if needed',
        ],
        pushback: {
          lines: [
            '“Night shift are professionals. They can read slides. We’re not moving go-live.”',
            '“An extra session at night costs overtime. Who pays for that?”',
          ],
          model: '“I’m not asking to move Monday. Night shift are professionals, and still, slides don’t show where it goes wrong. Their shift lead and I will run a thirty-minute session at their shift start on Sunday night, and I’ll stand next to the first two night changeovers. That costs less than one bad changeover.”',
          rubric: [
            'Acknowledges the go-live date and the cost',
            'Holds to hands-on training for night shift',
            'Proposes a small, concrete session and support on the floor',
          ],
        },
      },
      sayIt: 'Explain to a team leader in 60 seconds how you train a new way of working so it actually sticks.',
      terms: [
        { term: 'Work instruction', def: 'One page per task: steps, photos, key points and why they matter.' },
        { term: 'Key point', def: 'The detail in a step that makes it go right or wrong.' },
        { term: 'TWI', def: 'Training Within Industry: a US wartime programme of the 1940s; its Job Instruction method teaches a job in four steps.' },
        { term: 'On-the-job training', def: 'Show, do together, let them do it, check: learning on the real work.' },
        { term: 'Kirkpatrick levels', def: 'Four ways to check a training: reaction, learning, behaviour on the job, results.' },
      ],
    },
    {
      id: 'pm.land.standardwork',
      gist: 'Standardized work records the current best way, with takt time, work sequence and standard work in process, so you can recognise an improvement.',
      title: 'Standardised work: the base under every improvement',
      pre: [
        {
          q: 'An operator says standardised work only exists to check that they work fast enough. What is it for in Lean, first of all?',
          options: [
            'A fixed base against which you recognise deviations and improvements',
            'Proof to the customer and the auditor that the process is under control',
            'A norm for the pace at which operators must keep working during the shift',
            'A reference for new employees on how a task should be done correctly',
          ],
          answer: 'A fixed base against which you recognise deviations and improvements',
          why: 'Without a recorded current best way you cannot see what deviates or whether a change is really better. The reference for newcomers is the work instruction, a different sheet.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'What standardised work is',
          teach: [
            'On a soup packing line one shift picks up the tub first and then the film, another shift does the opposite, and a third walks off halfway to fetch film. Standardised work captures the current best way to do a task: who does what, in which order, in how much time. It is not a thick procedure, but one sheet at the workplace.',
            'Standardised work has three elements: the takt time (the pace the customer asks for), the work sequence (the fixed order of the steps) and the standard work-in-process (the smallest number of pieces that must be in the process). If one is missing, you have a work instruction but not yet standardised work.',
          ],
          why: [
            'Without a fixed way, every shift solves the task its own way. Writing it down makes one way the yardstick, so you can see differences and improvements.',
            'A task needs a pace, an order and work on the way to run. Remove one and the sheet no longer tells you whether the work runs as planned.',
          ],
          simpler: [
            'Think of an orchestra. Every musician plays the same piece at the same tempo and in the same order. Only then do you hear at once when someone drifts out of time.',
            'Think of the building plan of a house. Without the contractor’s pace, the order of the jobs and the materials on site, it is a nice picture and not a plan.',
          ],
          pictures: [
            {
              id: 'pm.land.standardwork.elements',
              alt: 'Tree of standardised work with the three elements: takt time, work sequence and standard work-in-process.',
            },
          ],
          ask: ['r1'],
        },
        {
          id: 'base',
          title: 'Standard first, then improve',
          teach: [
            'Standardised work is not the same as a work instruction. The work instruction teaches a new employee how a task is done, with key points. Standardised work lets the supervisor see at a glance whether the work runs as planned.\n\nWrite it with the people who do the work and measure it on the floor: what a consultant writes behind a desk, nobody uses after a week.',
            'Three shifts that each work their own way cannot tell whether a change is an improvement. That is why Lean people say: where there is no standard, there can be no kaizen, which is improving step by step. The saying is often credited to Taiichi Ohno, the man behind the Toyota production system, although it is not established that he said it.',
          ],
          why: [
            'A work instruction is written for someone learning a task. Standardised work is written for whoever steers the work: it puts plan and practice side by side.',
            'An improvement is a difference from how it was. Without a fixed starting point you cannot see that difference, and every improvement stays a feeling.',
          ],
          simpler: [
            'Think of a textbook and a timetable. The textbook teaches a pupil the subject. The timetable lets the head teacher see at a glance whether all lessons run as planned.',
            'Think of losing weight without scales. Without a weigh-in at the start you cannot say later whether the diet works. The standard is that weigh-in at the start for your work.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'tempo',
          title: 'Pace and sequence',
          teach: [
            'Takt time is the pace the customer asks for: the available time divided by the demand. If that is 27,000 seconds per shift and 600 tubs, the takt is 45 seconds per tub.\n\nThe cycle time is how long an operator really takes for one round. Measure ten rounds in a row on the floor and note the lowest time that keeps coming back. A round with a problem belongs on the problem list, not in the standard.',
            'If the cycle time is longer than the takt, the station does not meet the customer’s demand. Then change the work or the sequence, not the operator.\n\nThe work sequence is the fixed order of the steps, walking included. That means less forgetting, less searching and equal quality between shifts.',
          ],
          why: [
            'Customer demand sets how much time you have per piece: takt is that demand converted into seconds. A round with a breakdown shows what can go wrong, not what the task normally costs.',
            'If a station takes longer per piece than the customer asks, it falls further behind, however hard anyone works. A fixed order removes variation: the same steps, the same walking route, the same quality.',
          ],
          simpler: [
            'Think of a baker who must have a set number of loaves ready before the morning rush. From that follows how much time there is per loaf. What they really manage, they measure on a normal morning, not on the day the oven broke down.',
            'Think of a pilot’s checklist. The steps are always in the same order, whoever flies. So nobody forgets anything and every crew does it the same way.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'wip',
          title: 'The work in process',
          teach: [
            'The standard work-in-process is the smallest number of pieces that must be in the process to keep working smoothly. That is one in each machine, plus the pieces that first have to cool, dry or cure. If there is much more, the stock hides problems. If there is less, someone waits.',
          ],
          why: [
            'Pieces that have to cool must lie somewhere, and their number follows from the cooling time divided by the takt. Extra pieces on top absorb breakdowns, but they also keep them out of sight.',
          ],
          simpler: [
            'Think of a buffet where the dishes are always filled just enough. With many dishes too many, you do not notice the food running out quickly. With too few, the guests wait.',
          ],
          example: {
            kind: 'worked',
            text: 'At a food factory you guide the soup packing line towards standardised work. The takt is 27,000 seconds per shift / 600 tubs = 45 seconds per tub.\n\nStep 1: with the team leader you measure ten rounds in a row at station 3, walking included. Nine rounds take 42 to 45 seconds, most of them 42; one takes 58 because the film roll was empty. You note 42 seconds, the lowest time that keeps coming back, and put the film roll on the problem list.\nStep 2: the work sequence. Halfway the operator walks off to fetch film; the film rack moves within reach and the order is fixed: pick up tub, check weight, lay film, seal, slide onto the cooling track.\nStep 3: the standard work-in-process. A sealed tub of hot soup has to cool for 90 seconds before station 4 labels it: 90 / 45 = 2 tubs on the cooling track, plus 1 in the sealer, so 3. More only hides problems.\nStep 4: one sheet per station with sequence, time and work in process. The team leader checks it every hour.',
          },
          ask: ['r0', 'c1'],
        },
      ],
      said: 'What you hear in projects: “Standardised work? Then we become robots. Everyone has their own way, and it works fine.”',
      recall: [
        {
          q: 'After injection moulding, each part must cool for 135 seconds before the next step can handle it. Takt is 45 seconds, and one part is always in the mould. How many parts make up the standard work-in-process for this step, cooling rack and mould together?',
          number: 4,
          tolerance: 0.1,
          unit: 'parts',
          hint: 'Every takt one part goes into the rack. How many takts does a part stay there? Then add the part in the mould.',
          why: '135 / 45 = 3 parts cooling, plus 1 in the mould = 4 parts. Fewer and the next step waits; more only hides problems.',
        },
        {
          q: 'A sheet at the station gives the steps in order, but no pace or stock rule yet. Which three elements belong together in standardised work, according to the Lean Enterprise Institute?',
          options: [
            'Takt time, work sequence and standard work-in-process',
            'Cycle time, work instruction and standard work-in-process',
            'Takt time, work sequence and key points per step',
            'Cycle time, work sequence and a skills matrix',
          ],
          answer: 'Takt time, work sequence and standard work-in-process',
          why: 'The customer’s pace, the sequence and the minimum work-in-process together make the standard. Key points belong to the work instruction; cycle time is what you measure, not an element.',
        },
        {
          q: 'The team leader asks whether the sheet with key points you wrote for new employees is the same as standardised work. What do you answer?',
          options: [
            'Yes, both record the steps of the task, the difference is the layout',
            'No, standardised work covers the whole line and the instruction a single station',
            'No, standardised work is for new employees and the instruction for experienced ones',
            'No, the instruction teaches the task and standardised work shows whether it runs as planned',
          ],
          answer: 'No, the instruction teaches the task and standardised work shows whether it runs as planned',
          why: 'The work instruction teaches a new employee the task, with key points. Standardised work is the norm against which the leader compares the running work at a glance.',
        },
        {
          q: 'A manager wants to improve the changeover time, but the three shifts each work their own way. Why do Lean people say you first need a standard?',
          options: [
            'Because the customer otherwise gets no proof that the process is controlled',
            'Because otherwise you cannot see whether a change is really an improvement',
            'Because otherwise you do not know which operator works fastest or slowest',
            'Because a standard stops operators from changing anything themselves',
          ],
          answer: 'Because otherwise you cannot see whether a change is really an improvement',
          why: 'An improvement is better than something; without a recorded starting point you cannot compare. The standard is the starting point for kaizen, not a brake on it and not a ranking of people.',
        },
        {
          q: 'An operator steadily does one round at their station in about 50 seconds. The takt is 45 seconds. What does that tell you?',
          options: [
            'They work too slowly and must learn to work faster',
            'The takt must go up to 50 seconds, because that is what they manage',
            'The station does not meet demand, so the work or the sequence must change',
            'Nothing is wrong, because the cycle time is simply what they do',
          ],
          answer: 'The station does not meet demand, so the work or the sequence must change',
          why: 'The takt comes from the customer and is fixed. If the cycle time is longer, that is down to how the work is set up, not to the operator’s pace.',
        },
      ],
      practice: [
        {
          q: 'You are building standardised work for a station. Match each term to what it means.',
          kind: 'match',
          pairs: [
            ['The pace the customer asks for', 'Takt time'],
            ['How long an operator really takes for one round', 'Cycle time'],
            ['The fixed order of the steps, walking included', 'Work sequence'],
            ['The smallest number of pieces that must be in the process', 'Standard work-in-process'],
          ],
          why: 'Takt comes from the customer, cycle time you measure on the floor, the work sequence fixes the steps and the work-in-process counts the pieces on the way.',
        },
        {
          q: 'You make standardised work for one station on a packing line. Put the steps in the right order.',
          kind: 'order',
          items: [
            'Measure ten rounds on the floor and note the lowest time that keeps coming back',
            'Fix the work sequence, walking included',
            'Determine the standard work-in-process',
            'Put sequence, time and work in process on one sheet at the station',
          ],
          why: 'First you measure what the work really costs, then you fix the order and count the pieces on the way, and only then do you put it all on the sheet at the station.',
        },
      ],
      situation: {
        scene: 'You are at a plastics plant working on a new assembly cell. The day-shift lead, Ronald, says: “You write something down, we’ll do it our way anyway. My people know perfectly well how to fit a lid.”',
        ask: 'How do you get standardised work the shifts will actually use?',
        model: '“Your people know it better than I do, so I don’t want to write it, I want them to write it. Let’s time ten rounds tomorrow with your two fastest operators and see why they’re faster. What works becomes the standard for all shifts. And if someone finds a better way later, we change the sheet.”',
        rubric: [
          'Lets the operators make the standard themselves',
          'Measures on the floor instead of writing at a desk',
          'Makes clear the standard can improve',
        ],
        pushback: {
          lines: ['“Timing ten rounds with a stopwatch? My people will feel watched.”', '“And then management uses those times to push us harder.”'],
          model: '“Understandable. We time the steps, not the people, and the operators can hold the stopwatch themselves if they like. The times don’t go into any appraisal; they show where the work gets stuck. If you see them used against you anyway, tell me and I’ll stop.”',
          rubric: [
            'Takes the fear of being watched seriously',
            'Explains what the timings are and are not for',
            'Gives the shift lead a concrete way to follow up on it',
          ],
        },
      },
      sayIt: 'Explain to a shift lead in 60 seconds why standardised work is not a straitjacket but the starting point for improvement.',
      terms: [
        { term: 'Standardised work', def: 'The recorded current best way to do a task: takt, work sequence and standard work-in-process.' },
        { term: 'Takt time', def: 'The pace the customer asks for: available production time divided by the quantity required.' },
        { term: 'Cycle time', def: 'How long an operator or machine really takes for one round, measured on the floor.' },
        { term: 'Work sequence', def: 'The fixed order of the steps of a task, including the walking.' },
        { term: 'Standard work-in-process', def: 'The smallest number of pieces in the process needed to keep work flowing.' },
      ],
    },
    {
      id: 'pm.land.skills',
      gist: 'A skills matrix on the shop floor shows daily who can work where and who must learn what; aim for three or more per station.',
      title: 'The skills matrix and cross-training',
      pre: [
        {
          q: 'In a cell a skills matrix hangs with last year’s date, although two people have left since. What does that most likely say?',
          options: [
            'That the skills are stable and one update a year is enough',
            'That the team leader does use the matrix, but forgot the date',
            'That the team leader does not plan staffing and training with the matrix',
            'That HR keeps a more current version that the team leader works with',
          ],
          answer: 'That the team leader does not plan staffing and training with the matrix',
          why: 'A matrix that is used daily changes often, certainly after people leave. An old date usually points to a wall decoration; a version in HR that nobody on the floor sees steers nothing.',
        },
      ],
      parts: [
        {
          id: 'matrix',
          title: 'The matrix on the floor',
          teach: [
            'It is Monday morning and two operators are sick. The team leader looks at the board next to the cell: a table with the employees in the rows and the tasks in the columns. This skills matrix shows in each cell how well someone masters that task.',
            'In Lean it hangs on the shop floor, by the team board, and the team leader uses it every day: who do I put where today, and who needs to learn what? A matrix in an HR system that nobody on the floor sees steers nothing.',
          ],
          why: [
            'Who can do what only becomes visible when it is laid out per person and per task. In a table a station with just one expert stands out at once.',
            'A table only steers if the people who plan see it daily. In a system that only HR opens, it drifts away from the shop floor.',
          ],
          simpler: [
            'Think of a football team with a list of who can play which position. If two players are injured, you see at a glance who can step in.',
            'Think of a weather forecast that lies in a drawer. It may be right, but nobody checks it before leaving the house. A board on the floor is the forecast at the front door.',
          ],
          ask: ['r2'],
        },
        {
          id: 'iluo',
          title: 'Four levels: ILUO',
          teach: [
            'Many plants use ILUO, a scale from Japanese industry with four letters. I: in training, only under supervision. L: does it alone to the standard. U: also meets the standard time and solves normal problems. O: can teach it to others.',
            'Companies define the letters differently. Agree per plant what each letter means, and rate on what you see, not on hours of training attended.\n\nOnly someone at O teaches a task to another person. Being good at it yourself does not mean you can pass it on.',
          ],
          why: [
            'Mastering a task has layers: first you cannot do it without help, then you can alone, then also at pace and with problems, and only then do you know enough to pass it on.',
            'A letter means nothing without an agreement on what it covers. And what someone can do you only see in the work itself: hours in a course measure attendance, not ability.',
          ],
          simpler: [
            'Think of driving lessons. First you drive with an instructor beside you. Then you drive alone, later also in traffic and when something breaks. Only at the very end can you teach someone else to drive.',
            'Think of a swimming diploma. It does not say how many hours you spent in the pool, but what you can do. An instructor watches whether you really do it.',
          ],
          pictures: [
            {
              id: 'pm.land.skills.iluo',
              alt: 'The four ILUO levels in order: in training, works alone, meets the standard time and solves problems, can teach others.',
            },
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'three',
          title: 'More than one expert',
          teach: [
            'Cross-training means people can run several stations. It covers sickness, holidays and changing demand, and makes rotation possible, which spreads heavy work more fairly.',
            'A widely used rule of thumb is the rule of three: at least three people per station who can do it alone, so at L or higher. With two you are exposed as soon as one is sick and one on holiday. It is a rule of thumb, not a norm; critical stations sometimes need more.',
          ],
          why: [
            'If only one person can do a task, the work hangs on that person. Every extra expert makes the work less dependent on who is in that day.',
            'On an ordinary day someone is always sick or on holiday. With three experts one can drop out and one can be away; with two you have no reserve left.',
          ],
          simpler: [
            'Think of a house with one key. If it is lost, you cannot get in. Spare keys make you less dependent on that one key.',
            'Think of a fire station. Enough people must always be on duty, even when a few are sick. A more dangerous building needs a bigger reserve.',
          ],
          ask: ['r1'],
        },
        {
          id: 'plan',
          title: 'From gaps to a plan',
          teach: [
            'Count per station how many people are at L or higher, and put the shortfalls in a training timetable: who, which station, which trainer, which week.\n\nTrain with Job Instruction (show, do together, let them do it, check) and let only someone at O train. Plan realistically: bringing a new task to L often takes weeks of practice, not an afternoon.',
            'What often goes wrong: the matrix becomes an appraisal tool, people feel judged and fill it in kindly. Or the team leader keeps putting the best operator, the only one at O, on the hardest station, so nobody else learns it. A sharp question: “Who can run this station if Fatima is sick tomorrow?”',
          ],
          why: [
            'A gap in the matrix only closes when someone practises, and practising takes time on the real machine. A timetable makes sure that time is actually given.',
            'Whoever is best at the hardest station gets put there again and again, because that is safest in the short term. So nobody else gets the chance to learn it and the dependency grows.',
          ],
          simpler: [
            'Think of a library that wants a stand-in for the front desk. Writing it down does not do it. Someone has to shadow weekly under a colleague’s eye, and the schedule has to plan that in.',
            'Think of a cook who cooks all the difficult dishes because they do it best. Nobody else learns them, and when they are sick the kitchen closes.',
          ],
          example: {
            kind: 'faded',
            text: 'At a plastics plant a cell runs with five stations and eight operators. The matrix, just updated with the team leader, shows how many people per station are at L or higher: station 1: four, station 2: two, station 3: two, station 4: one, station 5: none. One operator, Kees, is at O for stations 2, 3 and 4. Station 5 is the new leak tester; the process engineer runs it now.',
            ask: 'How many qualifications are you short under the rule of three, where do you start, and what does your training timetable look like?',
            reveal: 'Needed: 5 × 3 = 15. Present, counting at most three per station: 3 + 2 + 2 + 1 + 0 = 8. Short: 7.\n\nStart with the biggest risk: station 5, where no operator can do it, and station 4, which hangs on one person. The process engineer, the only one at O there, first teaches three operators station 5 with Job Instruction; Kees trains two on station 4 and then one each on stations 2 and 3.\n\nTimetable: two qualifications a month, because each learner needs weeks of practice. After four months every station is at three, and the team leader checks the matrix weekly at the team board.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'What you hear in projects: “Only Kees can run station 4. When Kees is on holiday, we just don’t schedule that order.”',
      recall: [
        {
          q: 'Station 4 has one operator at O and two at L. You want to train a fourth operator with Job Instruction. Who gives the training?',
          options: [
            'An operator at U, who meets the standard time and solves the ordinary problems',
            'An operator at L, who is close to the learner and knows how it feels',
            'The team leader, because they are responsible for staffing the cell',
            'The operator at O, because that level can teach the task to others',
          ],
          answer: 'The operator at O, because that level can teach the task to others',
          why: 'Only someone at O trains with Job Instruction. U meets the standard time but is not yet a trainer; the team leader does not have to master the task themselves.',
        },
        {
          q: 'A line has 7 stations. Under the rule of three you want three people at L or higher per station. There are now 13 such qualifications, and no station has more than three. How many more qualifications must you train?',
          number: 8,
          tolerance: 0.1,
          unit: 'qualifications',
          hint: 'First work out how many qualifications you need in total: stations times three.',
          why: '7 × 3 = 21 needed; 21 − 13 = 8 more.',
        },
        {
          q: 'Head office wants to keep your cell’s skills matrix only digitally in the HR system from now on. What is your best argument for keeping it on the floor too?',
          options: [
            'The team leader uses it daily to plan staffing and training',
            'Operators then see who has the highest score and pull themselves up by it',
            'The customer’s auditor prefers to check the matrix on paper',
            'HR then no longer has to manage and update the matrix itself',
          ],
          answer: 'The team leader uses it daily to plan staffing and training',
          why: 'A matrix is a steering tool for today and next week. A league table for operators is exactly how it becomes an appraisal tool, and you do not want that.',
        },
        {
          q: 'At every changeover the team leader puts Kees, the only one at O, on the hardest station 4. Quality there is good. What is the risk in the long run?',
          options: [
            'That the other operators feel passed over and leave the shift',
            'That Kees is left with too little time to train because of the hard work',
            'That nobody else learns the station and the cell depends on Kees',
            'That quality at station 4 drops because Kees works too much overtime',
          ],
          answer: 'That nobody else learns the station and the cell depends on Kees',
          why: 'Short-term certainty builds a dependency that stops the cell on sickness or departure. Hurt colleagues and overtime are possible side effects, but not the structural risk the lesson names.',
        },
      ],
      practice: [
        {
          q: 'You explain the ILUO scale to an operator. Match each description to the letter.',
          kind: 'match',
          pairs: [
            ['Works only under supervision', 'I'],
            ['Does it alone to the standard', 'L'],
            ['Also meets the standard time and solves normal problems', 'U'],
            ['Can teach it to others', 'O'],
          ],
          why: 'I is still in training, L can do it alone, U also meets time and problems and only O can have others learn it.',
        },
        {
          q: 'At station 4 only one operator can do the work alone: Kees, the only one at O. He is on holiday and you want this never to happen again. Select all the right measures.',
          kind: 'all',
          options: [
            'Kees has two other operators trained with Job Instruction',
            'The team leader puts Kees on station 4 daily from now on',
            'The training timetable names who, which station and which week',
            'The matrix goes back to being kept in the HR system, away from the floor',
            'The team leader checks the matrix weekly at the team board',
          ],
          answers: [
            'Kees has two other operators trained with Job Instruction',
            'The training timetable names who, which station and which week',
            'The team leader checks the matrix weekly at the team board',
          ],
          why: 'Kees trains others to a timetable and the team leader keeps the matrix fresh. Putting Kees on the station daily keeps the dependency in place, and a matrix in HR shows nobody on the floor anything.',
        },
      ],
      situation: {
        scene: 'At a metalworking company the production manager wants you to “quickly make a skills matrix” for a customer audit next month. They want a neat overview in Excel. The team leaders know nothing about it yet.',
        ask: 'What do you propose?',
        model: '“I can make an overview for the audit, but then we have a document. What I’d like: each team leader fills in the matrix with their people at the team board, on what they see, not on courses. Then you see where you’re exposed, for example stations with only one person. We make a training timetable for that. The auditor then sees a matrix that is really used.”',
        rubric: [
          'Makes the difference between an audit document and a steering tool clear',
          'Lets the team leaders fill in the matrix with their people on what they see',
          'Links the matrix to a training timetable for the gaps',
        ],
        pushback: {
          lines: [
            '“The audit is in four weeks. I don’t have time for a whole exercise with team leaders.”',
            '“And when people see they’re on I, I’ll have trouble with the works council.”',
          ],
          model: '“Four weeks is enough: filling it in takes each team leader an hour with their shift. On the works council, the elected employee body: fair point. Let’s bring it as a plan to train people more broadly, not as an appraisal, and inform the council beforehand. An I means ‘getting training’, not ‘doing badly’.”',
          rubric: [
            'Shows it fits in the time',
            'Takes the works council concern seriously and proposes informing it beforehand',
            'Presents the matrix as development, not judgement',
          ],
        },
      },
      sayIt: 'Explain to a production manager in 60 seconds why a skills matrix on the floor delivers more than an overview for the audit.',
      terms: [
        { term: 'Skills matrix', def: 'A table of employees and tasks that shows per cell how well someone masters a task.' },
        {
          term: 'ILUO',
          def: 'A four-step skill scale: in training, works alone, also on time and with problems, can train others. Companies define the letters differently.',
        },
        { term: 'Cross-training', def: 'Employees being able to do several stations or tasks on their own.' },
        { term: 'Rule of three', def: 'A rule of thumb: at least three people per station who can do it alone.' },
        { term: 'Training timetable', def: 'A plan of who learns which station from which trainer, and in which week.' },
      ],
    },
    {
      id: 'pm.land.sdca',
      gist: 'Keep the standard alive: SDCA maintains the current standard, PDCA improves it, and a better way becomes the new standard after a test.',
      title: 'Keeping the standard alive',
      pre: [
        {
          q: 'An operator has found a faster way to set up a mould and already does it that way in their own shift. What is the best reaction?',
          options: [
            'The shift lead asks them to go back to the sheet until management decides',
            'Test it with a measurement, adapt the sheet if it works and train the shifts',
            'Leave it, because shifts may keep their own best way of working',
            'Send the proposal to engineering for a study of a few months',
          ],
          answer: 'Test it with a measurement, adapt the sheet if it works and train the shifts',
          why: 'A standard is the current best way. A better way should become the new standard for everyone after a test; a small improvement stays close to the floor, not in a long study.',
        },
      ],
      parts: [
        {
          id: 'two',
          title: 'Maintaining and improving',
          teach: [
            'A project used PDCA to bring a press brake’s changeover time from 40 to 30 minutes. Three months later it is back at 38 minutes, because shifts fall back on their own way. Masaaki Imai, who made kaizen known in the West, therefore splits a manager’s work into two tasks: maintenance (making sure the current standard is followed) and improvement (raising the standard).',
            'For improvement you use PDCA: Plan, Do, Check, Act, the improvement cycle of planning, trying, checking and fixing. For maintenance you use SDCA: Standardize, Do, Check, Act. First fix the standard, then do, check whether the work follows the standard, and correct if it does not.\n\nThe two belong together. After every PDCA improvement comes SDCA, or the gain slips away.',
          ],
          why: [
            'A new way that is not fixed is only an agreement in people’s heads. Under pressure everyone reaches for what they know, and the gain slips away.',
            'SDCA holds on to what PDCA has won. Whoever does SDCA seriously also sees where the standard pinches, and that is the input for the next PDCA.',
          ],
          simpler: [
            'Think of a garden you have just laid out. Without upkeep the weeds grow back. An improvement without upkeep is like a garden you tidy and then leave to itself.',
            'Think of a mountain climber. Every step up is fixed with a piton, otherwise they slide back on the next step. PDCA is the step up, SDCA the piton.',
          ],
          ask: ['r0'],
        },
        {
          id: 'living',
          title: 'A standard is not a law',
          teach: [
            'Kaizen in Lean is improving step by step by the people who do the work. A standard is therefore the best known method of today, not a law. Tomorrow someone may find a better one, and then that becomes the new standard.',
            'Experts argue about who writes the standard. In the Toyota tradition, as Jeffrey Liker describes it, team members and team leaders write their own standards; in many Western plants the engineer does. The first gives ownership, the second sometimes more technical care.\n\nA sharp question: “When was this sheet last changed, and by whom?”',
          ],
          why: [
            'A standard is the best way you know now. Because people keep learning something in daily work, that best way moves on, and the sheet has to move with it.',
            'Whoever writes the sheet themselves feels they own it and changes it when it is wrong. An engineer knows more of the technology, but does not stand at the machine every day.',
          ],
          simpler: [
            'Think of the street map of your town. It is the best map of today. If a new road is built, you redraw the map, otherwise you get stuck.',
            'Think of the rules of a board game. If the players made them up themselves, they stick to them better and change them when something does not work. Rules from outside feel like someone else’s rules.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'route',
          title: 'How a standard changes',
          teach: [
            'Agree how a standard changes. A common route: the operator proposes something, the team leader tests it for a few days on one shift and measures, the process owner approves, the sheet is updated, all shifts are trained with Job Instruction, and the old version leaves the floor.\n\nProjects often forget that last step. Version control, with a version number and date on every sheet, prevents three versions hanging side by side.',
            'Big changes, such as a new machine or a different order that affects quality, go through engineering or quality. Small improvements you keep close to the floor, because a weeks-long approval round kills every proposal.\n\nTrack how many proposals come in and how fast they are tested. If none come, the standard is not perfect, but nobody feels they own it.',
          ],
          why: [
            'A change that has not been tested can affect quality. A change that has not been trained leaves two ways side by side, and then it goes wrong at the changeover.',
            'A long approval round teaches people that proposals achieve nothing, so they stop or do it in secret. Big changes can affect quality or safety, so they need a second pair of eyes.',
          ],
          simpler: [
            'Think of a new house rule in a family. First you try it for a few days, then everyone has their say, then the new rule goes on the fridge and the old list comes down. Otherwise two rules apply at the same time.',
            'Think of a suggestion box where nothing ever happens. After a while everyone stops writing notes. An empty box does not mean all is well, but that nobody believes it makes a difference.',
          ],
          example: {
            kind: 'faded',
            text: 'At a metalworking company, operator Yusuf on the day shift has devised a clamping order that makes the changeover of the press brake 4 minutes shorter. His shift has done it that way for three weeks. The evening shift has not: it works to the sheet at the machine. Last week the evening shift got scrap because a colleague did half the old and half the new way. The team leader wants “everyone back to the sheet”.',
            ask: 'What would you propose, step by step?',
            reveal: 'Not back to the old sheet, but record the improvement properly. PDCA: the team leader tests Yusuf’s order for a week on both shifts and measures the changeover time and the scrap. If it works, then SDCA: the sheet is updated with a new version number, Yusuf and the team leader train each shift with Job Instruction, the old sheet goes.\n\nThen the team leader checks for a few weeks that everyone follows the new order. And you agree with the process owner how the next proposal runs, so it does not again stay on one shift for three weeks.',
          },
          ask: ['r2', 'r3', 'c1'],
        },
      ],
      said: 'What you hear in projects: “The standard is the standard. You don’t just go changing it.”',
      recall: [
        {
          q: 'A project brought the changeover time from 40 to 30 minutes with PDCA. Three months later it is back at 38, because shifts fall back on their own way. Which step was skipped after the improvement?',
          options: [
            'PDCA once more, now with a sharper target for the changeover time',
            'A new baseline and a new project plan for the line',
            'SDCA: record the new standard and check that it is followed',
            'An improvement team with its own coordinator for the coming months',
          ],
          answer: 'SDCA: record the new standard and check that it is followed',
          why: 'After PDCA comes SDCA: record, do and check, otherwise the gain slips away. Another PDCA improves further, but does not hold the first gain.',
        },
        {
          q: 'An operator proposes a faster clamping order. The team leader refuses with “the standard is the standard”. Which Lean thought are they missing?',
          options: [
            'That a standard is a law and changing it is a matter for engineering or quality',
            'That the standard is the best known method of today and may change after a test',
            'That shifts may adapt the standard at their own discretion and pace',
            'That a standard is meant for new employees in their first month on the floor',
          ],
          answer: 'That the standard is the best known method of today and may change after a test',
          why: 'A standard records the current best way, precisely so you can see when something is better. The first option is what the team leader thinks; free adaptation per shift is the opposite extreme.',
        },
        {
          q: 'At a metal company a better clamping order was approved after a week-long trial and the sheet was changed. Which step do projects most often forget afterwards?',
          options: [
            'Thank the operator who had the idea in the weekly meeting',
            'Have engineering review the new sheet before it is used',
            'Report the result of the trial to the process owner',
            'Train the shifts and take the old version off the floor',
          ],
          answer: 'Train the shifts and take the old version off the floor',
          why: 'Without training and without removing the old sheet, two ways will hang side by side. Thanking, checking and reporting are good, but the floor falls apart without the fourth.',
        },
        {
          q: 'On a line with thirty operators no improvement proposals have come in for half a year, while the standard is three years old. What is the most likely explanation?',
          options: [
            'Nobody feels ownership of the standard, or proposals sit too long',
            'The standard has become so good that there is nothing left to improve',
            'The operators are satisfied with their work and have no complaints',
            'The ideas are so small that nobody bothers to write them down',
          ],
          answer: 'Nobody feels ownership of the standard, or proposals sit too long',
          why: 'Every process can be better; silence usually points to a system that discourages proposals. “So good there is nothing to improve” is the comfortable explanation, not the likely one.',
        },
      ],
      practice: [
        {
          q: 'You explain to a team leader the terms around a standard. Match each description to the term.',
          kind: 'match',
          pairs: [
            ['First fix it, then do, check that the standard is followed, and correct', 'SDCA'],
            ['Plan an improvement, try it, check it and fix it', 'PDCA'],
            ['Improving step by step by the people who do the work', 'Kaizen'],
            ['The best way we know now, not a law', 'Best known method'],
          ],
          why: 'SDCA keeps the standard upright and PDCA improves it. Kaizen is the improving itself, and the best known method is what the standard is today.',
        },
        {
          q: 'An operator has devised a better order. Put the steps of the change route in the right order.',
          kind: 'order',
          items: [
            'The operator proposes the new order',
            'The team leader tests it for a few days on one shift and measures',
            'The process owner approves and the sheet gets a new version number',
            'All shifts are trained and the old version leaves the floor',
          ],
          why: 'First a proposal, then a test with measurement, then approval and a new sheet, and only afterwards training of all shifts and removing the old sheet.',
        },
      ],
      situation: {
        scene: 'At a cable manufacturer you introduced standardised work on the extrusion line three months ago. At your follow-up you see the sheets at the machines are still version 1, while the operators proudly show you two improvements they “just started doing”. The quality manager is not pleased.',
        ask: 'What do you say to the quality manager and the team leader?',
        model: '“The good news: the operators improve things themselves. The risk: nobody records it, so the next shift or a new colleague does it differently. I propose a short route: proposal, a week’s test by the team leader, your approval if it affects quality, update the sheet with a version number, train all shifts. Then we keep the energy and you keep control.”',
        rubric: [
          'Values that the operators improve things themselves',
          'Names the risk of unrecorded changes',
          'Proposes a short, concrete change route with a role for quality',
        ],
        pushback: {
          lines: [
            '“This is exactly why I was against all that standardised work. Everyone just does whatever.”',
            '“Every change has to go through me. That’s how our quality system works.”',
          ],
          model: '“I get your concern; uncontrolled changes are a real risk. What affects product quality must go through you. But if every small improvement waits weeks, operators stop proposing, or do it quietly, as now. Can we decide together which changes need your approval and which the team leader may approve?”',
          rubric: [
            'Acknowledges the quality risk',
            'Shows that a heavy route makes the problem worse',
            'Proposes agreeing together on the line between big and small',
          ],
        },
      },
      sayIt: 'Explain to a quality manager in 60 seconds why a standard must be able to change, and how you do that in a controlled way.',
      terms: [
        { term: 'PDCA', def: 'Plan, Do, Check, Act: the improvement cycle of planning, trying, checking and locking in.' },
        { term: 'SDCA', def: 'Standardize, Do, Check, Act: the maintenance cycle that makes sure the current standard is followed.' },
        { term: 'Kaizen', def: 'Improving step by step, mainly by the people who do the work.' },
        { term: 'Best known method', def: 'The standard as the best way we know now, not as a law.' },
        { term: 'Version control', def: 'Giving every standard sheet a version number and date, so only one valid version hangs on the floor.' },
      ],
    },
    // Topic 2: adoption and handover
    {
      id: 'pm.land.change',
      gist: 'People adopt the new way when it is easier than the old one, their direct boss asks about it and the old way is gone.',
      title: 'What really drives adoption',
      pre: [
        {
          q: 'What best predicts whether operators keep using a new way of working after the project?',
          options: [
            'How clear and polished the slides of the training session were',
            'How many emails and posters announced the change beforehand',
            'Whether the director announced the change in person on the floor',
            'Whether their direct supervisor keeps asking about it',
          ],
          answer: 'Whether their direct supervisor keeps asking about it',
          why: 'People do what their direct boss pays attention to day after day. Slides, emails and a good kick-off help the start, but do not sustain the use.',
        },
      ],
      parts: [
        {
          id: 'adopt',
          title: 'What drives adoption',
          teach: [
            'A new terminal stands next to the line. After six weeks only 40% of the operators log their stops on it, although everyone had the training. Change management is the work of getting people to really work the new way. Adoption means people actually using the new way, also when nobody is watching.',
            'Four things drive adoption in practice. The new way is easier than the old one for the person doing the work. Their direct boss asks about it. They helped shape it. And the old way is gone, so there is no fallback.\n\nIf the new process costs the operator more time than the old one, no campaign will save it.',
          ],
          why: [
            'Under time pressure people take the route that costs least. Training makes a change known, but says nothing about how easy the work is afterwards.',
            'On a busy shift you reach for what is fastest and what your boss expects. An old way that is still within reach then beats a new one that takes effort.',
          ],
          simpler: [
            'Think of separating waste at home. Everyone knows how it works. Still the whole family throws everything in the same bin as soon as the new bins are far away and nobody is watching.',
            'Think of a new cycle route past the station. As long as the old, shorter road stays open, people in a hurry take that. Only when the old road is closed does everyone use the new one.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'models',
          title: 'Two views of change',
          teach: [
            'Two models you will keep meeting. Kotter’s eight steps (John Kotter, Leading Change, 1996) are for the organisation: create urgency, form a group to pull it, make the picture clear, communicate it, remove obstacles, win quick visible successes (quick wins), keep going, and anchor it in how things work. ADKAR, from the firm Prosci (Jeff Hiatt), looks at one person instead: what they go through to really work differently.',
          ],
          why: [
            'An organisation changes through groups, rules and leadership. A person changes through insight, will and practice. That is why you need one model for the whole and one for the individual employee.',
          ],
          simpler: [
            'Think of a city and a resident. The council has a plan for the whole city: roads, money, rules. A resident has to decide for themselves to live by it. You need both, but they are different plans.',
          ],
          ask: ['r4'],
        },
        {
          id: 'adkar',
          title: 'ADKAR: where is someone stuck?',
          teach: [
            'ADKAR describes what one person goes through: Awareness (I know it changes), Desire (I want to), Knowledge (I know how), Ability (I can do it in practice) and Reinforcement (it keeps being rewarded). An operator who knows the new process and wants it, but cannot yet do it fast enough on a busy shift, is stuck at Ability.',
            'Use ADKAR as a diagnosis, not as a slide. Not aware: they have to hear it from their boss. No desire: find out what they lose. No knowledge: explain. No ability: practice on the job. No reinforcement: someone has to ask about it every week.',
          ],
          why: [
            'The model assumes an order: first knowing, then wanting, being able and keeping it up. Whoever does not want it gains nothing from practice. Whether people always move through it this way is not proven.',
            'Each step has its own cause and so its own fix. Practice helps someone who wants to but cannot, and does not help someone who does not want to.',
          ],
          simpler: [
            'Think of someone starting to exercise. First they must know they need to move, then feel like it, then know how, then really be able, and afterwards keep it up. They can get stuck on any step.',
            'Think of a doctor who first asks where it hurts before any medicine. The same complaint, “I do not use it”, has different causes and so different treatments.',
          ],
          pictures: [
            {
              id: 'pm.land.change.adkar',
              alt: 'The five ADKAR steps of one person, each with what that person says: Awareness, Desire, Knowledge, Ability, Reinforcement.',
            },
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'people',
          title: 'Talk to the operators',
          teach: [
            'The people side: give the reason in their terms. Not “to improve OEE”, the figure for how much of its planned time a line makes good product, but “so you do not get called in on Saturday because the line is behind”.\n\nIf you do not know why people do not go along, ask five of them: “What makes this hard to use?” Usually you hear one practical thing you can fix this week.',
            'Watch the weeks after go-live, the day the new way officially starts. Then the old way tempts and the problems come up.\n\nExperts argue about the claim that 70% of change programmes fail: a 2011 review by Mark Hughes found no solid evidence for it. A sharp question: “What does the operator lose when they work the new way?”',
          ],
          why: [
            'People weigh a change against their own day. The obstacle is usually practical and only visible to whoever does the work, so that is where you get it.',
            'Around go-live the new way is still unfamiliar and the old one still familiar. People drift back to it under pressure, and the faults in the new design come up too.',
          ],
          simpler: [
            'Think of a new parking rule in your neighbourhood. “For liveability” tells residents little, “no more cars at your door at night” does. If you want to know what goes wrong, ask a few residents.',
            'Think of moving into a new house. For the first weeks you still look for the old light switch and drive to your old street by mistake. Then you also find the wardrobe does not fit.',
          ],
          example: {
            kind: 'worked',
            text: 'At a packaging company, operators must log every stop longer than 2 minutes on a new terminal, a touchscreen PC next to the line. After six weeks only 40% of the stops are logged. You walk the floor and ask eight operators.\n\nEveryone knows about it (Awareness) and knows how (Knowledge). But three say: “Nothing is ever done with it anyway.” And two say the terminal is at the end of the line, 30 metres from where the stops happen.\n\nTwo fixes: the shift leader opens every shift start with yesterday’s top three stops and what happens with them (Desire and Reinforcement), and maintenance moves the terminal to the middle of the line (Ability). Four weeks later: 85% logged.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'What you hear in projects: “They all got the training. They just don’t want to change.”',
      recall: [
        {
          q: 'Operators know the new process and want it too, but on a busy shift they cannot do it fast enough yet, so they fall back on the old way. Where are they stuck in ADKAR?',
          options: [
            'Awareness: they do not yet know the change is coming',
            'Desire: they do not really want to use the new way',
            'Ability: they cannot yet do it reliably in practice',
            'Knowledge: they do not know how the new process works',
          ],
          answer: 'Ability: they cannot yet do it reliably in practice',
          why: 'They know it and want it, but cannot yet do it reliably in practice: they need practice and support on the job. Awareness, Desire and Knowledge are already ruled out in the question.',
        },
        {
          q: 'You want operators to really use a new terminal beside the line. What drives adoption most?',
          options: [
            'A campaign with posters about the benefits on the notice boards of the plant',
            'That the new way is easier than the old one for the people doing the work',
            'Extra training for the operators on how the terminal works',
            'A clear message from head office about the reasons for the change',
          ],
          answer: 'That the new way is easier than the old one for the people doing the work',
          why: 'If the new way costs the operator more effort, no campaign saves it. A good message about the why helps, but counts for less than the ease of the work itself.',
        },
        {
          q: 'At go-live of a new planning board the old Excel list stays reachable. From the point of view of adoption, why do you argue for removing it?',
          options: [
            'To make clear that those who do not cooperate will be called to account',
            'Because Kotter’s eight steps prescribe this at that moment',
            'Because keeping two lists up to date costs the planners double the work',
            'So that people under pressure cannot fall back on the old way',
          ],
          answer: 'So that people under pressure cannot fall back on the old way',
          why: 'Under pressure people reach for what they know, if it is still there. Saving the planners work is a by-product, not a reason for adoption.',
        },
        {
          kind: 'best',
          q: 'After four weeks only 40% of the operators use the new planning board and you do not know why. What is the best first step?',
          options: [
            'Ask five operators what makes the board hard to use',
            'Ask the team leaders why their people do not use the board',
            'Send the operators a reminder email about the training',
            'Report the low adoption to the sponsor and ask for pressure from above',
          ],
          answer: 'Ask five operators what makes the board hard to use',
          close: 'Ask the team leaders why their people do not use the board',
          why: 'The reason is often practical and quick to fix, but only the operators themselves can tell you. The team leaders (runner-up) win when you cannot reach the operators, for example a night shift you are not on; their picture is second-hand.',
        },
        {
          q: 'A colleague says: “Kotter and ADKAR are the same, they are both step-by-step plans.” What is the difference?',
          options: [
            'Kotter has eight steps for the organisation, ADKAR five steps one person goes through',
            'Kotter is meant for the shop floor and ADKAR for management',
            'ADKAR has eight steps for the organisation and Kotter five for one person',
            'Kotter is about resistance and ADKAR about communication',
          ],
          answer: 'Kotter has eight steps for the organisation, ADKAR five steps one person goes through',
          why: 'Kotter looks at the organisation as a whole, ADKAR at what one person goes through. The other options swap the numbers or the audience.',
        },
      ],
      practice: [
        {
          q: 'Operators do not use a new process. Match each ADKAR diagnosis to what you do.',
          kind: 'match',
          pairs: [
            ['They are not aware of the change', 'Let their direct boss tell them'],
            ['They do not feel like it', 'Find out what they lose'],
            ['They do not know how it works', 'Explain it'],
            ['They cannot yet do it in practice', 'Practise at the workplace'],
          ],
          why: 'Each ADKAR step has its own fix: hearing it from the boss, understanding the loss, explanation and practice at the workplace.',
        },
        {
          q: 'A new terminal is only half used. Which actions help adoption? Select all the right answers.',
          kind: 'all',
          options: [
            'Move the terminal closer to the line',
            'At shift start the shift leader shows what happens with the entries',
            'Hang posters with an explanation of the terminal',
            'Remove the paper form as soon as the terminal is live',
            'Send a reminder email explaining the training',
            'Ask a few operators what makes it hard',
          ],
          answers: [
            'Move the terminal closer to the line',
            'At shift start the shift leader shows what happens with the entries',
            'Remove the paper form as soon as the terminal is live',
            'Ask a few operators what makes it hard',
          ],
          why: 'Making it easier, showing that something happens with it, removing the fallback and collecting the cause from the operators themselves help. Posters and a reminder email do not change the effort.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator, the company that runs the regional power network. A new work order app, which tells field technicians which job to do where, was rolled out three months ago. Half of them still call the planner instead. The IT lead says: “We need another training round.”',
        ask: 'What do you ask or do before agreeing to more training?',
        model: 'I’d ride along with two or three technicians and ask what makes the app hard to use in the field. Then check where they’re stuck: do they know how but lack signal or time, or don’t they see the point? And I’d ask whether their team leaders use the app data in their own morning meeting. Training only helps if knowledge is the problem.',
        rubric: [
          'Goes to the field to find the real reason before choosing a fix',
          'Diagnoses where people are stuck instead of assuming knowledge',
          'Checks whether their direct supervisors reinforce it',
        ],
        pushback: {
          lines: [
            '“The app works fine. The technicians just need to learn it. Training is what we always do.”',
            '“If you go asking technicians why, you’ll only get complaints about IT.”',
          ],
          model: '“The app may well work fine, and training may be part of it. Before we spend another round, I want to know why half of them still call. I’ll ride along with two technicians this week. If it’s skills, we train. If it’s something else, training won’t fix it.”',
          rubric: [
            'Acknowledges their view that the app works',
            'Holds to finding the cause before more training',
            'Proposes a quick, concrete way to find out',
          ],
        },
      },
      sayIt: 'Explain to a plant manager in 60 seconds why a good training doesn’t guarantee people will use a new process.',
      terms: [
        { term: 'Change management', def: 'The work of getting people to actually adopt a new way of working.' },
        { term: 'Kotter', def: 'Eight steps for organisational change, from urgency to anchoring it in the culture.' },
        { term: 'ADKAR', def: 'Awareness, Desire, Knowledge, Ability, Reinforcement: the steps one person goes through in a change.' },
        { term: 'Adoption', def: 'People actually using the new way of working, also when nobody is watching.' },
        { term: 'Go-live', def: 'The day the new way of working or system officially starts.' },
      ],
    },
    {
      id: 'pm.land.resistance',
      gist: 'Resistance is open, passive or hidden; open criticism tells you what is wrong, and a real loss you name.',
      title: 'Working with resistance',
      pre: [
        {
          q: 'Which form of resistance is easiest for a consultant to work with?',
          options: [
            'Passive resistance: yes in the meeting and then nothing',
            'Hidden resistance: quietly keeping the old spreadsheet going',
            'Quiet agreement: nodding in the meeting and asking no questions',
            'Open resistance: objections said out loud with arguments',
          ],
          answer: 'Open resistance: objections said out loud with arguments',
          why: 'Open resistance tells you what is wrong. Passive and hidden resistance you must find first, and quiet agreement hides problems until go-live.',
        },
      ],
      parts: [
        {
          id: 'forms',
          title: 'Open, passive or hidden',
          teach: [
            'A new planning board is introduced. One setter says out loud it is nonsense. A second says yes in the meeting and then does nothing. A third quietly keeps the old spreadsheet going. Resistance is people slowing or blocking a change, and these are the three forms you meet.',
            'Open resistance: arguments, anger, “this won’t work”. Passive resistance: yes in the meeting, nothing after; “too busy”; people missing sessions. Hidden resistance: “we tried that in 2019”, the old spreadsheet kept alive, data that never arrives.\n\nOpen resistance is a gift: it tells you what to work on. The other two are harder, because you have to find them first.',
          ],
          why: [
            'People resist in the way that feels safe to them. Whoever can speak freely says it out loud; whoever does not dare or see the point shows it in their behaviour.',
            'With open resistance the objection is on the table and you can talk about it. With the other forms it sits below the surface and you must first track it down before you can solve it.',
          ],
          simpler: [
            'Think of a child who does not want to go to bed. One child shouts that it will not go, a second says a polite yes and stays standing in the hallway, a third sneaks under the covers with a torch. The same wish, three ways.',
            'Think of a leaking tap. A dripping tap you hear and fix. A leak behind the wall you only see when the stain appears. An open objection is the sound of the drip.',
          ],
          pictures: [
            {
              id: 'pm.land.resistance.forms',
              alt: 'Tree of resistance in three forms, open, passive and hidden, each with an example from practice.',
            },
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'meaning',
          title: 'What resistance tells you',
          teach: [
            'Resistance tells you something real. Usually one of these: a loss, something they give up (status, skill, control, overtime pay); extra work for them; an earlier project that failed and they paid for it; or a flaw in your design they can see and you can’t.\n\nAsk before you judge: “What would have to be true for this to work for you?”',
            'Work with it, not against it. Invite the sharpest critic into the design: their objections make it better, and a converted critic convinces others more than you ever will.\n\nThis is old news. In 1948 Coch and French showed at a pyjama factory in Virginia that workers who helped design a new method got their output back faster, and quit less, than workers who were simply told.',
          ],
          why: [
            'An objection rarely comes from nowhere. Usually someone is protecting something they may lose, or has seen that something does not work. Then asking why is handier than persuading.',
            'Whoever works with the thing daily sees flaws in a design that you do not. And whoever helps build the solution feels it as theirs and defends it to colleagues.',
          ],
          simpler: [
            'Think of a neighbour who complains about the new bus stop. Usually it is not about the stop itself but about the parking spot they lose. Once you know that, you have something to work with.',
            'Think of a critical customer you let look over your new website first. They find the mistakes before the launch and later tell their colleagues they helped make it.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'honest',
          title: 'Honest about loss',
          teach: [
            'Be honest when a loss is real: “Yes, you’ll lose the Saturday overtime. Here’s why we still think it’s right.” Don’t label people as “resisters” in conversations with management; it sticks and closes the door.\n\nWhen you don’t know what’s behind it, have a coffee with the person, one-on-one, away from the meeting. Ask about their experience with earlier changes; often you hear the real story there.',
            'You’ll hear about the change curve: shock, denial, frustration, then acceptance. Management writers adapted it from Elisabeth Kübler-Ross’s 1969 stages for dying patients; she did not write about organisations. There is little evidence that people pass through fixed stages. With Ronald Heifetz, many say people don’t resist change, they resist loss. A common failure is treating all resistance as a bad attitude.',
          ],
          why: [
            'Whoever talks away a real loss loses trust, because the other person knows what they are losing. A label like troublemaker also changes how everyone reads that person, including their valid points.',
            'People resist mostly what they risk losing: status, habits, certainty. The objection is then about that loss, not about the change itself.',
          ],
          simpler: [
            'Think of a garage owner who has to report an expensive repair. If they play it down, you notice and stop trusting them. If they say honestly what it is and what can be done, you keep listening.',
            'Think of someone watching their regular café close. They are not against new cafés, they miss their own corner and the conversations there. The pain is in what they lose, not in the new.',
          ],
          example: {
            kind: 'worked',
            text: 'At a metal works, the most senior setter, Henk, who sets up the presses for each new order, keeps saying the new planning board “is for office people”. In meetings he crosses his arms; his colleagues follow him.\n\nYou ask him for coffee and ask what worries him. He says that in the old way he decided the order on the floor, and now a planner does it from the office. Also: the planner doesn’t know that the big press needs 40 minutes to warm up after a weekend.\n\nYou invite Henk to define the rules for the board with the planner. The warm-up rule goes in. Two weeks later Henk explains the board to the night shift himself.',
          },
          ask: ['r2', 'c1'],
        },
      ],
      said: 'What you hear in projects: “We tried exactly this in 2019. It didn’t work then either.”',
      recall: [
        {
          q: 'Everyone says yes to the new planning board. A month later the board is empty, three people said “too busy” and two sessions were missed. Which form of resistance is this?',
          options: [
            'Open resistance: objections are said out loud with arguments',
            'Hidden resistance: the old way is quietly kept alive',
            'Passive resistance: yes in the meeting and then nothing',
            'No resistance: people are simply busy with their own work',
          ],
          answer: 'Passive resistance: yes in the meeting and then nothing',
          why: 'Agreeing in the room and then not acting is the typical passive form. “Too busy” and missed sessions go with it; “simply busy” is exactly how passive resistance presents itself.',
        },
        {
          q: 'Henk, the most experienced setter, says out loud that the planning board is nonsense. Your team proposes keeping him out of the design. Why do you bring him in instead?',
          options: [
            'So that he feels heard and has no reason to object in meetings',
            'His objections improve the design and he persuades others better',
            'To show the team that management takes experienced setters seriously',
            'Because his seniority means the design needs his approval',
          ],
          answer: 'His objections improve the design and he persuades others better',
          why: 'Critics often see real flaws, and a convinced critic has credibility you lack. Making him feel heard is a side effect, not the aim; a label like “troublemaker” sticks and closes the door.',
        },
        {
          q: 'Henk really loses his Saturday overtime pay because of the planning board. He asks in the meeting whether that is true. What do you say?',
          options: [
            'That this is not settled yet and you first want to look at it with the planner',
            'That the decision is the planner’s and he should take it up with him',
            'That through more orders in the long run he will earn just as much',
            'That it is true, that it is a real loss for him and why it is still right',
          ],
          answer: 'That it is true, that it is a real loss for him and why it is still right',
          why: 'Denying or passing on a real loss destroys trust; naming it and explaining why you still think it is right keeps it intact. A promise about earning more later is a claim you cannot keep.',
        },
        {
          q: 'Henk folds his arms and says the board is for office people. Which question best brings out what his resistance is about?',
          options: [
            '“What would have to be right for this to work for you?”',
            '“Why do you have trouble with this when the rest agree?”',
            '“Do you understand the reason for the change, or shall I explain it again?”',
            '“What has the planner told you about how the board should work?”',
          ],
          answer: '“What would have to be right for this to work for you?”',
          why: 'That question invites conditions and concerns instead of defence. The other questions put him in a corner or assume he does not get it.',
        },
      ],
      practice: [
        {
          q: 'You hear three reactions to a new planning board. Match each reaction to the form of resistance.',
          kind: 'match',
          pairs: [
            ['“This will never work,” a setter says out loud in the meeting', 'Open resistance'],
            ['Everyone nods in the meeting, but nobody fills in the board', 'Passive resistance'],
            ['A planner quietly keeps the old spreadsheet going', 'Hidden resistance'],
          ],
          why: 'Objecting out loud is open, agreeing without acting is passive and keeping the old way alive without saying so is hidden.',
        },
        {
          q: 'A setter really loses their Saturday overtime pay because of the new planning board and is angry. Select all the good reactions.',
          kind: 'all',
          options: [
            'Say it is true and why you still think it is right',
            'Describe them to management as a troublemaker',
            'Offer a coffee, one-on-one, and ask about earlier changes',
            'Promise they will earn the same in the long run',
            'Involve them in designing the board rules',
          ],
          answers: [
            'Say it is true and why you still think it is right',
            'Offer a coffee, one-on-one, and ask about earlier changes',
            'Involve them in designing the board rules',
          ],
          why: 'Being honest, listening and letting them help design keeps trust intact. A label sticks and a promise about later cannot be kept.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator, the regional power network company, introducing a new readiness check: a check that each job has people, parts and permits before it is planned. The planners are on board, but a group of experienced work preparers, who put together the drawings, materials and permits for each job, keeps saying “this just adds paperwork” and their checklists come in half filled.',
        ask: 'How do you handle this?',
        model: 'I’d sit down with two of them, one-on-one, and ask what in the checklist feels like paperwork and what would make it useful for them. They may be right that some checks are pointless. I’d then invite one of them to rework the checklist with the planners, and drop what adds nothing. And I wouldn’t label them as resisters to their manager.',
        rubric: [
          'Talks to them individually to understand the objection',
          'Treats their objection as possibly valid and improves the design',
          'Involves them in reworking it and avoids labelling them',
        ],
        pushback: {
          lines: [
            '“We’ve prepared jobs for twenty years without your checklist. It just adds paperwork.”',
            '“If management wants it, fine, we’ll fill it in. Don’t expect us to like it.”',
          ],
          model: '“Fair, you know jobs better than any checklist. I’m not after paperwork; I want fewer jobs cancelled on the day itself. Which questions on it are useless to you? Let’s cut those together on Thursday. Whatever stays, you’ll have chosen.”',
          rubric: [
            'Acknowledges their experience and the extra work',
            'Makes the purpose behind the check clear',
            'Proposes improving it together, concretely',
          ],
        },
      },
      sayIt: 'Explain to a client manager in 60 seconds why resistance is useful information and how you work with it.',
      terms: [
        { term: 'Open resistance', def: 'Arguments and objections said out loud; the easiest form to work with.' },
        { term: 'Passive resistance', def: 'Agreeing in public but not acting, missing sessions, being “too busy”.' },
        { term: 'Hidden resistance', def: 'Keeping the old way alive quietly, or undermining with “we tried that”.' },
        { term: 'Loss', def: 'What someone gives up in a change: status, skill, control, money or comfort.' },
        { term: 'Change curve', def: 'The idea that people’s mood dips and then recovers during a change; useful, but not fixed stages.' },
      ],
    },
    {
      id: 'pm.land.communication',
      gist: 'Tell each group what changes for them, when and why; top management explains the why, the direct boss the what-it-means-for-me.',
      title: 'Communicating change',
      pre: [
        {
          q: 'A grid operator changes how jobs are released. Whom do planners most want to hear from about what that means for their own work?',
          options: [
            'From the director, in a town hall for the whole company',
            'From the project consultant who made the new design',
            'From their direct team leader, in their own team meeting',
            'From the head of planning, in an e-mail to the planners',
          ],
          answer: 'From their direct team leader, in their own team meeting',
          why: 'Senior management explains the why; the direct boss is trusted on “what does it mean for me”. A town hall is good for the why, not for the what-for-me.',
        },
      ],
      parts: [
        {
          id: 'plan',
          title: 'A plan on one A4',
          teach: [
            'A grid operator changes how jobs are released. Who needs to hear what, and when? A stakeholder is anyone affected by the change or able to influence it. Groups: directly affected (they work differently), indirectly affected (their input or output changes), and managers.\n\nPer group, answer five questions: what changes for me, when, why, what is expected of me, and where can I ask questions. That one-page table is your communication plan.',
            'Sequence matters. Managers hear it before their teams, so they can answer questions instead of being surprised. Passing it down level by level like this is called a cascade. Never let people hear it first in the corridor or from another site.\n\nIf a rumour is already out, communicate the same day, even if not everything is decided: “Here’s what we know, here’s what we don’t yet, and when we will.”',
          ],
          why: [
            'Each group notices the change differently, so the same email answers nobody’s own question. A table per group forces you to say what it means for that group.',
            'People fill silence themselves, and a rumour often sounds worse than the truth. An honest message about what is and is not settled is faster than the rumour.',
          ],
          simpler: [
            'Think of a school introducing a new timetable. Teachers, pupils and parents each have different questions. One letter to everyone with the same text answers the question that matters to nobody.',
            'Think of a street where workers suddenly dig up the road without explanation. The stories spread fast. A neighbour who immediately says what is going on and what is still unclear keeps the story small.',
          ],
          ask: ['r0', 'r1', 'c1'],
        },
        {
          id: 'bosses',
          title: 'Who tells what',
          teach: [
            'The middle manager, the shift lead or team leader between senior management and the floor, is the key channel. The plant manager can explain why. The shift lead is the one people ask “what does this mean for my Monday?”',
            'Equip middle managers first: their own questions answered, three talking points they can say in their own words, and a short list of likely questions with answers.\n\nProsci, the consulting firm behind the change model ADKAR, reports the same split in its own surveys: employees want the business reasons from senior leaders, and what it means for their own job from their direct supervisor.',
          ],
          why: [
            'People trust the person they see every day and who knows their work. The top is too far away to know what a change means for your Monday.',
            'A manager can only explain what they understand and support themselves. Without their own answers and a few key sentences they fall back on “I don’t know either”.',
          ],
          simpler: [
            'Think of a hospital introducing a new shift rota. The director explains why. But what it means for your night shift next week, you hear from your head of department.',
            'Think of an understudy in a play. They must be able to play the part in their own words, with the key lines ready. Without a script and rehearsal they stand searching.',
          ],
          ask: ['r2'],
        },
        {
          id: 'repeat',
          title: 'Repeat and check',
          teach: [
            'Repeat. One message in one meeting is not communication. A town hall, one big meeting for all staff, is good for the why, but people need to hear it several times, in several ways: the board, the shift start, a one-on-one. Kotter (1995) estimated from experience that leaders often under-communicate their vision by a factor of ten or more.',
            'Check if it landed: ask a few people what they understood. When you don’t know an answer, say so and say when you’ll know.\n\nA common failure: the cascade that stops halfway. The managers were briefed, but half never told their teams. A week later, ask each manager the sharp question: “Which of your people have you told, and what did they ask?”',
          ],
          why: [
            'A message falls among many other signals in a busy working week. Only through repetition, in different places, does it stick.',
            'A sent message says nothing about what arrived in someone’s head. Only asking what someone understood shows where it went wrong, even if the cascade stalled halfway.',
          ],
          simpler: [
            'Think of an advert that goes past while you are busy on your phone. The next day you do not remember what was sold. Only when it shows up on TV, on the radio and in the street do you remember it.',
            'Think of a teacher who asks after the explanation: “who can say in their own words what I just said?” It is not what was explained that counts, but what reached the pupil.',
          ],
          example: {
            kind: 'faded',
            text: 'A grid operator, the regional power network company, changes how planned jobs get released: from next month, no job enters the week plan without a passed readiness check (people, parts and permits confirmed).\n\nThree groups are affected: five planning team leaders, their planners, and the team leaders of the field crews, whose crews will see fewer but more reliable jobs. The head of planning wants to send one e-mail to all of them on Friday and be done with it.',
            ask: 'Plan the cascade week by week, and say how you check that the message landed.',
            reveal: 'Week 1: the head of planning tells the five team leaders first, with a one-page FAQ, a list of frequently asked questions with answers, and their own questions answered. Week 2: each team leader tells their planners in their own team meeting, using three talking points. Same week, a short message to the field team leaders, because their crews will notice.\n\nWeeks 3 and 4: the check is on the board at every planning meeting. In week 4 you ask six planners what they understood. Two think the check is optional; you put that right in the next meeting.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'What you hear in projects: “Nobody told us anything. We heard it from the guys in Zwolle.”',
      recall: [
        {
          kind: 'best',
          q: 'The director wants to announce the decision on the new release process to the whole company at once. The head of planning wants to inform the team leaders first. What is the best order?',
          options: [
            'Everyone at once, so nobody hears it second-hand',
            'First the managers, so they can answer their team’s questions',
            'First the people most affected, because it is their work',
            'First a few trusted planners, so they spread the news informally',
          ],
          answer: 'First the managers, so they can answer their team’s questions',
          close: 'Everyone at once, so nobody hears it second-hand',
          why: 'Managers hear it before their teams, so they can answer questions instead of being surprised. Everyone at once wins if the news leaks within hours anyway; then you brief the managers an hour earlier the same morning.',
        },
        {
          q: 'On Friday you hear that planners in Zwolle are already saying the weekly planning will be abolished. The decision is not complete yet. What do you do?',
          options: [
            'Report the same day what is settled, what is not and when it will be',
            'Wait until the decision is final and then announce it in one message',
            'Firmly deny the rumour until the steering group has decided',
            'Leave the rumour alone; without attention it will die down by itself',
          ],
          answer: 'Report the same day what is settled, what is not and when it will be',
          why: 'Silence lets the rumour set the story; partial honesty beats it. Firmly denying is risky if the decision later turns out differently.',
        },
        {
          q: 'Six team leaders must tell their planners about the new release rule on Monday. How do you best equip them?',
          options: [
            'Send the full project plan with a request to read it carefully before Monday',
            'Invite them to the next steering group meeting so they hear the background themselves',
            'Answer their own questions and give three key messages and expected questions',
            'Let them decide for themselves what to say; they know their planners better',
          ],
          answer: 'Answer their own questions and give three key messages and expected questions',
          why: 'They can only explain what they understand and support themselves. A thick plan or a steering group visit gives background, but no words for Monday.',
        },
        {
          q: 'Three weeks after the cascade you want to know whether the message reached the planners. How do you check?',
          options: [
            'Count how many planners opened or forwarded the email with the message',
            'Ask the team leaders whether they passed the message on',
            'Assume the message landed as long as no questions come in',
            'Ask a few planners what they remembered and understood of it',
          ],
          answer: 'Ask a few planners what they remembered and understood of it',
          why: 'What people understood counts, not what you sent. Asking the team leaders shows whether the cascade continues, but not whether the message was understood.',
        },
      ],
      practice: [
        {
          q: 'You set up the cascade for the new release rule. Put the steps in the right order.',
          kind: 'order',
          items: [
            'The head of planning tells the team leaders, with an FAQ',
            'Each team leader tells their planners in their own team meeting',
            'The check is on the board at every planning meeting',
            'You ask a few planners what they understood',
          ],
          why: 'First the managers, so they can answer questions, then their teams, then the check in the work, and last you ask what arrived.',
        },
        {
          q: 'You make the one-page communication plan for a group. Which questions do you answer per group? Select all the right answers.',
          kind: 'all',
          options: [
            'What changes for me?',
            'How much does the project cost?',
            'When does it happen?',
            'Why is it happening?',
            'Which manager came up with the project?',
            'Where can I go with questions?',
          ],
          answers: ['What changes for me?', 'When does it happen?', 'Why is it happening?', 'Where can I go with questions?'],
          why: 'Per group it is about what changes for them, when, why and where they can go with questions. The project cost and who thought of it do not help them further.',
        },
      ],
      situation: {
        scene: 'You’re at a food plant. The new shift pattern, which crews work which hours and days, starts in six weeks. The plant manager wants to announce it in a town hall next week and “then we’re done communicating”.',
        ask: 'What do you propose?',
        model: '“The town hall is good for the why. But people will ask their shift lead what it means for their weekends. Can we brief the shift leads first, with an FAQ, a sheet of likely questions and answers, so they can answer? Then the town hall, then each shift lead talks to their team in the shift start. And in week three we ask a few operators what they understood.”',
        rubric: [
          'Keeps the town hall for the why but adds more moments',
          'Briefs and equips the shift leads before their teams',
          'Plans repetition and a check on what landed',
        ],
        pushback: {
          lines: [
            '“A town hall reaches everyone at once. More sessions just stir things up.”',
            '“The shift leads have enough to do. I don’t want them answering questions all week.”',
          ],
          model: '“The town hall is a good start; everyone hears it from you. But people really make up their minds talking to their own shift lead. I’d like to give the shift leads a one-page Q and A and fifteen minutes at each shift start. That stirs up less than six weeks of rumours.”',
          rubric: [
            'Acknowledges the value of the town hall and their concern',
            'Holds to more than one moment of communication',
            'Proposes a light, concrete follow-up through the shift leads',
          ],
        },
      },
      sayIt: 'Explain to a plant manager in 60 seconds why the middle manager is the most important channel in a change.',
      terms: [
        { term: 'Stakeholder', def: 'Anyone affected by the change or able to influence it.' },
        { term: 'Communication plan', def: 'Per group: what changes, when, why, what is expected, where to ask.' },
        { term: 'Cascade', def: 'Passing a message down level by level: managers first, then their teams.' },
        { term: 'Talking points', def: 'Three or four key messages a manager can use in their own words.' },
        { term: 'Middle manager', def: 'The shift lead or team leader between senior management and the floor.' },
        { term: 'Town hall', def: 'One big meeting for all staff, good for explaining the why.' },
      ],
    },
    {
      id: 'pm.land.handover',
      gist: 'Hand over to one process owner in the line who can steer weekly, step by step and with resources; ownership is proven by doing.',
      title: 'Handing over to the line',
      pre: [
        {
          q: 'When is a handover to the line organisation really done?',
          options: [
            'When the final presentation to the steering group and the plant manager has been given',
            'When the documentation and the KPI sheet have been sent to the owner',
            'When the sponsor has signed the final report and the last invoice is paid',
            'When the owner ran it alone for a few cycles and solved a problem on their own',
          ],
          answer: 'When the owner ran it alone for a few cycles and solved a problem on their own',
          why: 'Ownership is proved by doing, not by documents, presentations or signatures.',
        },
      ],
      parts: [
        {
          id: 'owner',
          title: 'One owner in the line',
          teach: [
            'After you leave, the line organisation (the regular departments and managers who run the work every day) owns the result. So name one process owner for each new process: the one person responsible for how it runs and for its KPI, a key performance indicator, the number that shows whether it works.\n\nThe owner should have daily contact with the work, like a planning manager, not a staff role that only reports on it.',
            'What the owner must be able to do alone: read the KPI and know what’s normal, run the review meeting, train new people, solve the common problems, and know whom to call for the rare ones.\n\nWrite these down as a handover checklist and tick them off together, one by one, as the owner shows each skill in real work, not in a presentation.',
          ],
          why: [
            'Steering requires that you see every week what happens and can step in. Only someone close to the work can do that; a reporter or a group with no owner lacks that grip.',
            'If someone shows it in real work, you know they can do it. A presentation only shows that they know what they should do.',
          ],
          simpler: [
            'Think of a market trader who sets up the stall every morning and sees what does not sell. An accountant who reports on the stall afterwards cannot adjust anything. An owner must be the trader, not the accountant.',
            'Think of a plumber you hire. You do not ask for their diploma, you let them fix the tap and see whether it leaks. That shows what they can really do.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'steps',
          title: 'Handing over in three steps',
          teach: [
            'Hand over in steps. First the owner watches you run it. Then the owner runs it while you sit beside them. Then they run it alone and you only hear about it. Each step takes a few cycles, for example three weekly meetings.',
            'Put the KPIs in the reports and meetings the line already uses, not in a separate project dashboard that dies when you leave.',
          ],
          why: [
            'Skill and confidence grow by watching first, then doing with support, then alone. Each step keeps a safety net until the next one stands.',
            'A dashboard built for the project is needed by nobody in the line, so nobody keeps it up. What the meeting already uses keeps running by itself.',
          ],
          simpler: [
            'Think of a new cashier. First they watch a colleague check out customers, then they do it themselves with that colleague beside them, then they stand at the till alone.',
            'Think of a shopping list that you hang in the storeroom. Nobody goes there. Hang it on the fridge, where everyone passes, and it gets used.',
          ],
          pictures: [
            {
              id: 'pm.land.handover.steps',
              alt: 'The handover in three steps: the owner watches, the owner does it with you beside them, the owner does it alone.',
            },
          ],
          ask: ['r2', 'r1', 'c1'],
        },
        {
          id: 'support',
          title: 'What the owner needs',
          teach: [
            'The people side: owners often accept a handover reluctantly, as one more thing on their plate. Ask: “What would you need to be able to run this without me?”\n\nTake the answer seriously: time, an analyst, access to data. If the owner can’t get those, the handover isn’t realistic yet, and the sponsor needs to know.',
            'IT projects call the weeks right after go-live hypercare: extra support on call, often two to six weeks, before normal support takes over. Improvement projects need the same, with a clear end date.\n\nA common failure: the handover is a final presentation and a folder of documents, and three months later nobody opens the folder. Ask the sharp question: “Has the owner solved a problem with it without me?”',
          ],
          why: [
            'An owner without time or means cannot steer the work, however much they want to. The sponsor decides about time and money, so only they can close the gap.',
            'In the first weeks after the start most goes wrong and people are still unsure. Extra help with an end date absorbs that without the project hanging around forever.',
          ],
          simpler: [
            'Think of a volunteer who is given the running of the community centre with no hours to be there. However much they want to, the door stays shut. Only when the council frees up time does the centre open.',
            'Think of a new washing machine. The installer stays reachable for first questions for a while and then is no longer part of the house. That is how help after the start should be: temporary and with an end.',
          ],
          example: {
            kind: 'faded',
            text: 'At a cable manufacturer you hand over the new weekly planning meeting to the planning manager, Sanne. The KPI is on-time delivery, the share of orders delivered on the promised date; 92% is normal. You have nine weeks left. She will also have to explain the capacity model, the sheet of available machine and staff hours, to new planners, and deal with rush orders.',
            ask: 'What goes on the handover checklist, how do you split the nine weeks, and what would tell you the handover is done?',
            reveal: 'Checklist: she can read the KPI and knows 92% is normal; she chairs the meeting; she can explain the capacity model to a new planner; she knows what to do when a rush order comes in.\n\nWeeks 1 to 3: you chair, she watches. Weeks 4 to 6: she chairs, you sit beside her and debrief for 10 minutes after. Weeks 7 to 9: she runs it alone.\n\nThe proof: in week 8 a key machine breaks down and she re-plans the week without calling you. The KPI goes into the monthly operations report. Handover done.',
          },
          ask: ['r3'],
        },
      ],
      said: 'What you hear in projects: “So now that’s mine too? Next to everything else?”',
      recall: [
        {
          q: 'At a cable maker you hand over the weekly planning meeting. Four candidates could own the new process and its KPI. Whom do you choose?',
          options: [
            'The plant manager, who is the owner of the plant and its KPIs',
            'The planning manager, who has daily contact with the work',
            'A staff analyst, who reports on the process and the KPI',
            'The project team jointly, so the owner is not one person',
          ],
          answer: 'The planning manager, who has daily contact with the work',
          why: 'The owner must be close enough to the work to steer it every week. A staff analyst reports on it but does not steer; a group has no owner.',
        },
        {
          q: 'You built a nice project dashboard for on-time delivery and leave in two months. Where should the KPIs live after the handover?',
          options: [
            'In a separate project dashboard that the owner takes over from you',
            'In the final report and its appendices, so they can be found later',
            'In your own reports, so you can compare at the follow-up',
            'In the reports and meetings the line already uses',
          ],
          answer: 'In the reports and meetings the line already uses',
          why: 'A separate dashboard dies when you leave; what the line already uses stays in use. Handing over the dashboard seems kind, but it remains a side thing next to the working meeting.',
        },
        {
          q: 'You hand the weekly planning meeting over to Sanne, the planning manager, over nine weeks. Which approach fits a step-by-step handover?',
          options: [
            'First she watches you, then she does it with you beside her, then on her own',
            'She runs the meeting herself from week 1, with your phone number at hand in case she needs help',
            'You run it until the last week and then give her a clear manual',
            'You alternate weekly, as long as it takes to make her confident',
          ],
          answer: 'First she watches you, then she does it with you beside her, then on her own',
          why: 'Handing over step by step builds skill and confidence: watching, doing with you beside her, alone. An open end without a date never finishes the handover.',
        },
        {
          kind: 'best',
          q: 'The planning manager says they have no time to run the new meeting. You have six weeks left. What is the best approach?',
          options: [
            'Keep running the meeting for them a while longer until the busy season is over',
            'Look for another owner yourself, someone in the department with more time',
            'Ask what they need to run it and go to the sponsor if they cannot get it',
            'First simplify the process until it takes them little time, then hand over',
          ],
          answer: 'Ask what they need to run it and go to the sponsor if they cannot get it',
          close: 'First simplify the process until it takes them little time, then hand over',
          why: 'A handover without the means to run it fails; the sponsor must decide about time, an analyst or data. Simplifying (runner-up) wins when you both find real needless steps in it; the time shortage remains a question even then.',
        },
      ],
      practice: [
        {
          q: 'You write the handover checklist for the process owner. Which items belong on it? Select all the right answers.',
          kind: 'all',
          options: [
            'Reading the KPI and knowing what is normal',
            'Giving the final presentation to the steering group',
            'Running the review meeting',
            'Putting a folder of documents together',
            'Knowing whom to call for the rare problems',
          ],
          answers: ['Reading the KPI and knowing what is normal', 'Running the review meeting', 'Knowing whom to call for the rare problems'],
          why: 'The checklist is what the owner must be able to do without you: read the KPI, run the meeting and know whom to call. A presentation and an archive are your work, not theirs.',
        },
        {
          q: 'You hand the planning meeting over to the owner. Put the steps in the right order.',
          kind: 'order',
          items: [
            'The owner watches you run the meeting',
            'The owner runs the meeting while you sit beside them',
            'The owner runs it alone and you only hear about it',
          ],
          why: 'First watching, then doing with you beside them, then alone: each step builds skill and confidence before the support falls away.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator, the regional power network company. Your project ends in four weeks. The new readiness check works, but you still chair the weekly review. The team leader who should take over says: “It works fine like this, why change it?”',
        ask: 'What do you do?',
        model: '“Because in four weeks I’m gone, and I want it to keep working without me.” Then I’d agree a short checklist of what they must be able to do alone, let them chair next week with me beside them, and ask what they need to make time for it. If they can’t get that time, I’d raise it with the sponsor now, not in week four.',
        rubric: [
          'Makes the reason for handing over clear',
          'Starts a stepwise handover with a checklist',
          'Checks the owner’s means and escalates early if missing',
        ],
        pushback: {
          lines: [
            '“You chair it well. If I take over, it just becomes one more meeting on my plate.”',
            '“And when you’re gone and it falls apart, they’ll blame me, not you.”',
          ],
          model: '“Thank you, and that’s exactly the risk: it works because I chair it. In four weeks I’m gone. Let’s switch now: you chair from next week, and I sit next to you for three weeks. If something goes wrong, it happens while I’m still here to help fix it.”',
          rubric: ['Acknowledges their workload and their fear of blame', 'Holds to handing over before they leave', 'Proposes a concrete, supported transition'],
        },
      },
      sayIt: 'Explain to a client manager in 60 seconds how you hand over a new process so it keeps running after you leave.',
      terms: [
        { term: 'Line organisation', def: 'The regular departments and managers who run the work every day.' },
        { term: 'Process owner', def: 'The one person in the line who is responsible for a process and its KPI.' },
        { term: 'KPI', def: 'Key performance indicator: the number that shows whether a process works.' },
        { term: 'Handover checklist', def: 'What the owner must be able to do alone, ticked off together.' },
        { term: 'Hypercare', def: 'A short period of extra support right after go-live, with a clear end date.' },
      ],
    },
    // Topic 3: sustaining
    {
      id: 'pm.land.sustain',
      gist: 'Expect a dip after three months: plan regular brief attention and an agreed trigger for coming back.',
      title: 'Sustaining results',
      pre: [
        {
          q: 'A project raised on-time delivery from 72% to 90%. According to the rule of thumb, when does the result most often slip?',
          options: [
            'In the first week after the project goes live, when it is still new',
            'After about a year, at the yearly audit of the system',
            'When the owner of the process changes jobs and a successor takes over',
            'A few months after the project ends, when the attention is gone',
          ],
          answer: 'A few months after the project ends, when the attention is gone',
          why: 'A rule of thumb from practice: a few months after the project ends results often slip, when attention goes elsewhere. A departing owner is a separate risk, not the rule of thumb.',
        },
      ],
      parts: [
        {
          id: 'dip',
          title: 'The three-month dip',
          teach: [
            'A project brought on-time delivery from 72% to 90%. At the follow-up after three months it is 81%. Expect the three-month dip: results often slide a few months after the project ends. It is a practitioner rule of thumb, not a law.',
            'During the project everyone pays attention. After you leave, attention goes elsewhere, people change jobs, a busy season comes and exceptions become habits. Expect it and plan for it, instead of being surprised when the KPI slides.',
          ],
          why: [
            'A result only stays while something holds it in place. When the project and its attention fall away, after a few months the old habit wins again.',
            'Attention is scarce. During the project the extra work goes to your subject; afterwards it competes with everything else that is going on.',
          ],
          simpler: [
            'Think of a freshly tidied house. As long as the whole family watches it, it stays neat. After a few months things lie around everywhere again.',
            'Think of colleagues with a good resolution: a fixed fruit day. At the start everyone pays attention. Only when birthdays and busy periods arrive does it disappear.',
          ],
          ask: ['r0'],
        },
        {
          id: 'checks',
          title: 'Short checks, often',
          teach: [
            'Short, regular checks keep it alive. The line manager checks a few things every week on the floor: is the board up to date, is the checklist used, are the actions done.\n\nCar makers formalised this as the layered process audit: short checks by several layers of management, team leaders daily, managers weekly, the plant manager monthly. In DMAIC this is what the last phase, Control, stands for.',
            'The owner holds a KPI review with the team every month: the trend, the reasons behind the misses, the actions. Look at the trend, not one week; a single bad week is noise.\n\nCheck early whether a second person can run it. A common failure: the new way depended on one enthusiastic person, and when they move jobs it collapses.',
          ],
          why: [
            'Sliding back happens in small steps. A small check each week catches a step before it becomes a habit, while one big audit a year only comes when it has been off for a long time.',
            'One week fluctuates by chance. Only over several weeks do you see whether it is really going the wrong way. If the work hangs on one person, the result hangs on their job.',
          ],
          simpler: [
            'Think of brushing your teeth. A little regularly prevents cavities. One big clean a year at the dentist only removes what is already damaged.',
            'Think of a family where only one parent can cook. If they are ill, everyone eats bread. A second cook makes the household less vulnerable.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'return',
          title: 'Agree when you come back',
          teach: [
            'Agree in advance when you step back in: a follow-up, a planned return visit, at one, three and six months. And agree a trigger, like “if on-time delivery, the share of orders on time, is below 85% for three weeks in a row, the owner calls us”.\n\nThat trigger turns your return into a plan, not a sign of failure.',
            'When results slip, don’t fix it yourself; that undermines the owner. Ask the owner what changed: new people, more volume, a step that got skipped. Help the owner find the cause and act.\n\nExperts disagree on how long to stay involved: some consultants plan follow-ups for a year, others say that makes the client dependent. At each follow-up ask: “What have you changed in the process since I left, without me?”',
          ],
          why: [
            'Without an agreement the owner doubts when they may call, and waits until it really goes wrong. A fixed threshold removes that doubt and lets you step in before the damage is big.',
            'Whoever does the work daily knows the cause and has to carry the solution. If you take over, the owner learns nothing and depends on you again next time.',
          ],
          simpler: [
            'Think of the servicing of a car, which you put in the diary when you buy it. You do not wait until the engine gives out and the car is stranded on the verge, because then you are too late.',
            'Think of a parent who keeps doing a child’s homework. The child learns nothing and asks for help again next time. Looking together at where it went wrong and letting the child choose works better.',
          ],
          example: {
            kind: 'worked',
            text: 'At a food plant, your project raised on-time delivery, the share of orders delivered on the promised date, from 72% to 90%. At the three-month follow-up it is 81%. Half the gain is gone.\n\nYou sit with the owner, the operations manager, and look at what changed. Two new planners started in month two and never got the training; the weekly review was cancelled four times in the summer.\n\nThe owner decides: the senior planner trains the new two this month, and the weekly review becomes fixed in the calendar with a stand-in when the owner is away. You agree to look again in six weeks. At that point it is back at 88%.',
          },
          ask: ['r1', 'r2', 'c1'],
        },
      ],
      said: 'What you hear in projects: “It went really well while you were here. Then summer came and, well, you know how it goes.”',
      recall: [
        {
          q: 'On-time delivery went from 72% to 90%, then dropped to 81%. What percentage of the gain (the rise from 72% to 90%) was lost?',
          number: 50,
          tolerance: 1,
          unit: '%',
          hint: 'Work out the gain in points first, then how many of those points were lost.',
          why: 'Gain was 18 points; 9 points lost; 9 / 18 = 50%.',
        },
        {
          q: 'At the handover the client proposes: “just call us if it goes wrong”. Why do you prefer to agree a trigger up front for coming back?',
          options: [
            'So that the owner does not have to watch the KPI themselves',
            'Because a trigger guarantees that the result stays above the agreed level',
            'So that coming back is a plan and not a sign of failure',
            'So that you can step back in before the owner has noticed the dip',
          ],
          answer: 'So that coming back is a plan and not a sign of failure',
          why: 'An agreed trigger, such as three weeks under 85%, makes coming back normal and on time. “Just call” leaves the owner unsure when they may call. A trigger replaces neither the owner’s own KPI review nor guarantees a result.',
        },
        {
          q: 'At the follow-up after three months on-time delivery has slid from 90% to 81%. What do you do?',
          options: [
            'Take over the KPI review yourself until the result is back at 90%',
            'Help the owner find out what has changed and let them act',
            'Tell the sponsor the results did not hold and offer a second phase',
            'Run a short improvement round on the slipping steps with your own team',
          ],
          answer: 'Help the owner find out what has changed and let them act',
          why: 'Fixing it yourself takes ownership away from the person who must sustain it. Some slippage is normal; what matters is that the owner sees it and acts.',
        },
        {
          q: 'A planning department has introduced a new way of working. What keeps it alive best?',
          options: [
            'One thorough audit a year by an outside party, with an extensive report',
            'A clear final report that the managers involved have read and signed',
            'A poster in the canteen with the new way of working and the results achieved',
            'Short weekly checks by the supervisor and a monthly KPI review',
          ],
          answer: 'Short weekly checks by the supervisor and a monthly KPI review',
          why: 'Often a little attention catches drift before it becomes a habit. One big audit a year comes too late; a report or poster keeps nothing moving.',
        },
      ],
      practice: [
        {
          q: 'A department uses the layered process audit. Match each layer to how often it checks.',
          kind: 'match',
          pairs: [['Team leaders', 'Daily'], ['Managers', 'Weekly'], ['The plant manager', 'Monthly']],
          why: 'Lower layers check often, higher layers less often: team leaders daily, managers weekly and the plant manager monthly.',
        },
        {
          q: 'At the follow-up the KPI has slipped since the project. Which reactions of yours fit? Select all the right answers.',
          kind: 'all',
          options: [
            'Ask what changed: new people, more volume, a skipped step',
            'Take over the KPI review yourself until the result is back',
            'Help the owner find the cause and act',
            'Offer the sponsor a second phase straight away',
            'Agree a new follow-up moment',
          ],
          answers: ['Ask what changed: new people, more volume, a skipped step', 'Help the owner find the cause and act', 'Agree a new follow-up moment'],
          why: 'You ask, help look and agree a new moment, while the owner acts. Taking over yourself or offering a second phase straight away takes the ownership away.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator, the regional power network company, at the three-month follow-up of your readiness-check project. Cancelled jobs, as a share of planned jobs, went from 18% to 7% during the project, and are now 12%. The owner looks embarrassed.',
        ask: 'How do you run this conversation?',
        model: '“Twelve is still a lot better than eighteen, and some slipping is normal. Let’s look at what changed since the summer.” Then go through it with them: new people, skipped checks, cancelled reviews. Let them pick the actions, agree when we look again, and agree a trigger for when they call me in between.',
        rubric: [
          'Takes the embarrassment away and treats some slipping as normal',
          'Looks for what changed together, without fixing it yourself',
          'Lets the owner choose actions and agrees a next check and trigger',
        ],
        pushback: {
          lines: ['“It’s been busy, okay? The storms, the holidays. It’ll come back down on its own.”', '“I don’t need a lecture. I know it slipped.”'],
          model: '“No lecture; 12 is still far better than 18, and it’s been a busy quarter. I’m curious what changed: is the check still done every week? If we find the one step that dropped out, we fix it together today, and agree how you’ll spot it next time.”',
          rubric: [
            'Acknowledges the busy period and their embarrassment',
            'Names the slip factually, without blame',
            'Proposes a joint look and a signal for next time',
          ],
        },
      },
      sayIt: 'Explain to a sponsor in 60 seconds why results often slip after a project and how you plan for it.',
      terms: [
        { term: 'Three-month dip', def: 'A practitioner rule of thumb: results often slide a few months after project attention ends.' },
        { term: 'Layered process audit', def: 'Short, frequent checks by several layers of management, from team leader to plant manager.' },
        { term: 'KPI review', def: 'A monthly meeting where the owner and team look at the KPI trend, causes and actions.' },
        { term: 'Follow-up', def: 'A planned check after the project, for example at one, three and six months.' },
        { term: 'Trigger', def: 'An agreed KPI level that means the owner calls for help.' },
      ],
    },
    {
      id: 'pm.land.lsw',
      gist: 'Leader standard work is a fixed list of what a leader checks daily and weekly, gemba walk included; without discipline the rest falls over.',
      title: 'Leader standard work and the gemba walk',
      pre: [
        {
          q: 'A department leader walks a fixed round of the floor every morning. What is that round for in Lean?',
          options: [
            'Finding out which operators do not do their work well and noting it',
            'Being visible on the floor, so people know the boss is watching',
            'Collecting yesterday’s production figures on the spot for their own report',
            'Seeing whether the work runs to standard and helping where it sticks',
          ],
          answer: 'Seeing whether the work runs to standard and helping where it sticks',
          why: 'The round is about the process, not about catching people. What deviates is a signal to help; visibility or collecting figures is at most a side effect.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'A fixed list for leaders',
          teach: [
            'After handover, someone must give the new way attention every day. You arrange that with leader standard work: a fixed list of what a leader does daily and weekly to check the process. For example: 6:10 the start-of-shift meeting (the short meeting at the start of the shift), 9:00 look at the board, Tuesday the skills matrix.\n\nDavid Mann describes it in Creating a Lean Culture (2005) as the first of four elements of a lean management system.',
            'Mann’s other three elements: visual controls, often called visual management: boards and markings that show at a glance whether work is on schedule. Daily accountability: short meetings in which actions are agreed and followed up. And leadership discipline: leaders keeping this up, also in busy weeks.\n\nWithout that last one the rest falls over. That is why sustaining is mainly the behaviour of leaders, not of operators.',
          ],
          why: [
            'Attention slips when it is not a fixed part of the day. A fixed list takes the choice away: what is on the card, you do, even when it is busy.',
            'Boards and meetings are only tools. They work as long as a leader uses them, so without discipline from the leaders the system stalls, however good the rest is.',
          ],
          simpler: [
            'Think of a teacher with a fixed schedule for marking homework: every Tuesday and Friday. Because it is in the diary, it happens, even in busy weeks.',
            'Think of a traffic light. The lamps and poles do not help if nobody maintains the control system. A system stands or falls with who keeps it up.',
          ],
          pictures: [{ id: 'pm.land.lsw.mann', alt: 'Tree of the four elements of a lean management system according to Mann.' }],
          ask: ['r1', 'c0'],
        },
        {
          id: 'time',
          title: 'How much time goes in?',
          teach: [
            'How much time goes to standard work? Guide figures often linked to Mann’s book, though not every source gives them this way: a team leader spends about 80% of their shift on standard work, a supervisor about 50%, a value stream manager around 25%. A value stream manager leads a whole product stream, from raw material to customer. The higher the layer, the more time for improving and planning.\n\nThese are guide figures, quoted a little differently by different sources, not a norm.',
          ],
          why: [
            'The higher someone sits, the less their work consists of fixed, repeated tasks and the more of improving and planning. That is why the share of standard work falls per layer.',
          ],
          simpler: [
            'Think of a building site. The bricklayer lays bricks for most of the day. The project leader never lays bricks and mainly thinks about how the work will run in the coming months.',
          ],
          ask: ['r0'],
        },
        {
          id: 'gemba',
          title: 'The gemba walk',
          teach: [
            'A fixed part is the gemba walk. Gemba is Japanese for “the place where it happens”: the shop floor. The leader walks a fixed route, looks at the process and asks questions: “What is the standard here? How do you see it is going well? What is holding you back?”\n\nA leader doesn’t fix everything themselves or lecture. What they see goes on the action board, with an owner and a date.',
            'What often goes wrong: leader standard work becomes a tick list filled in all at once on Friday. Or the leader drops the gemba walk as soon as there is a crisis, exactly when it is most needed.\n\nExperts debate whether to enforce it strictly or let it grow. Start small: three fixed points that really happen beat fifteen on paper. Sharp question: “What did you see on your round today that you didn’t expect?”',
          ],
          why: [
            'You only see the real work when you are there yourself. Asking questions instead of solving lets people see for themselves what pinches and keeps the problem with whoever can change it.',
            'A list that does not fit the working day becomes paperwork filled in afterwards. A small list that really happens builds a habit that survives a crisis.',
          ],
          simpler: [
            'Think of a farmer who checks their fields every morning. They see for themselves which fence hangs crooked and ask the farmhand what is holding them up. A report from behind a desk would have missed it.',
            'Think of a music student with a practice schedule. Three fixed exercises that really happen build a habit. A schedule of fifteen that they try to catch up on all at once on Saturday, nobody manages.',
          ],
          example: {
            kind: 'worked',
            text: 'At a packaging company you hand over the new stop registration to department supervisor Petra. Together you put her leader standard work on one card.\n\nDaily: 7:30 start-of-shift meeting at the board of lines 1 and 2 (15 minutes); 8:00 gemba walk along both lines, with three fixed questions (30 minutes); 13:00 check that the morning’s actions have been picked up.\nWeekly: Monday the top three stops with maintenance, Thursday follow one operator through a changeover.\n\nThe first two weeks you walk along; after that she walks alone and on Friday you go through her card with her: what worked, what got squeezed, and why. In week 3 she doesn’t drop Thursday but moves it; that is exactly the discipline you want to see.',
          },
          ask: ['r2', 'r3', 'c1'],
        },
      ],
      said: 'What you hear in projects: “I don’t have time to walk rounds. I’m in meetings all day.”',
      recall: [
        {
          q: 'A supervisor works a 480-minute shift. Take the rough split quoted from Mann for this layer. Of that, 30 minutes go to the start-of-shift meeting and 60 minutes to the gemba walk. How many minutes of standard work are left for the other fixed checks?',
          number: 150,
          tolerance: 1,
          unit: 'min',
          hint: 'First take the supervisor’s share of the shift (about half), then subtract the fixed blocks.',
          why: '50% of 480 = 240 minutes; 240 − 30 − 60 = 150 minutes.',
        },
        {
          q: 'A factory has boards, short daily meetings and a leader standard work card, but after two busy months it falls apart. Which element of Mann is missing most?',
          options: [
            'Visual controls: more boards and markings on the lines',
            'Leadership discipline: keeping it up, also in busy weeks',
            'Daily accountability: longer meetings with more participants',
            'A digital dashboard with figures that the layers see in real time',
          ],
          answer: 'Leadership discipline: keeping it up, also in busy weeks',
          why: 'Boards and meetings only work as long as leaders keep using them; without that the rest falls over. More boards or a dashboard do not fix a lack of persistence.',
        },
        {
          q: 'Petra, a department leader, sees on her gemba walk that the checklist at station 3 is not used. What does she do?',
          options: [
            'She notes which operator skips the checklist and discusses it with the team leader',
            'She fixes it on the spot by filling in the checklist for the operator',
            'She asks about the standard and puts an action with owner and date on the board',
            'She notes it for her report and discusses the figures later in the office',
          ],
          answer: 'She asks about the standard and puts an action with owner and date on the board',
          why: 'Looking and asking helps the team see problems themselves; an action with an owner makes sure something happens. Noting the operator or fixing it herself works against ownership.',
        },
        {
          q: 'Team leader Kees fills in his leader standard work of fifteen items in one go every Friday. What do you do?',
          options: [
            'Cut it back together to three or four items that he really does daily',
            'Ask him to fill in the card on Monday for the whole week ahead',
            'Introduce a digital app that records the times of the checks',
            'Accept it, as long as the card is complete at the end of the week and signed',
          ],
          answer: 'Cut it back together to three or four items that he really does daily',
          why: 'A list that does not fit his working day becomes paperwork; three items that really happen beat fifteen on paper. An app records the behaviour without changing it.',
        },
      ],
      practice: [
        {
          q: 'You explain Mann’s four elements to a supervisor. Match each description to the element.',
          kind: 'match',
          pairs: [
            ['A fixed list of what a leader checks daily and weekly', 'Leader standard work'],
            ['Boards that show at a glance whether work is on schedule', 'Visual controls'],
            ['Short meetings in which actions are agreed and followed up', 'Daily accountability'],
            ['Leaders keeping it up, also in busy weeks', 'Leadership discipline'],
          ],
          why: 'The list is leader standard work, the boards are visual controls, the short meetings are daily accountability and keeping it up is discipline.',
        },
        {
          q: 'A supervisor walks the gemba walk along the line. What belongs to it? Select all the right answers.',
          kind: 'all',
          options: [
            'Walking a fixed route and looking at the process',
            'Noting which operators deviate for the report',
            'Asking questions like “What is the standard here?”',
            'Fixing the problems on the line yourself',
            'Putting what you see on the action board, with an owner and a date',
          ],
          answers: [
            'Walking a fixed route and looking at the process',
            'Asking questions like “What is the standard here?”',
            'Putting what you see on the action board, with an owner and a date',
          ],
          why: 'A fixed route, questions about the standard and an action with an owner and date belong to the walk. Noting operators for a report or fixing everything yourself works against ownership.',
        },
      ],
      situation: {
        scene: 'At a food plant the production manager, Erik, is in meetings all day. Your project put daily boards on the lines, but in three weeks Erik has not been there once. The team leaders notice: “If Erik doesn’t think it matters, why should we?”',
        ask: 'How do you raise this with Erik, and what do you propose?',
        model: '“Erik, the boards work, but the team leaders are watching you. They don’t see you there, so they think it doesn’t count. I propose: three times a week, twenty minutes past two boards, with one question per board: ‘What is holding you back?’ I’ll walk with you the first two times. Which meetings could get shorter for it?”',
        rubric: [
          'Is honest about the effect of their absence on the team leaders',
          'Proposes a small, doable rhythm with one concrete question',
          'Helps them free up time instead of only asking for more',
        ],
        pushback: {
          lines: [
            '“I steer on the numbers. I get them in my mail every morning. Why would I go to the floor for that?”',
            '“If I stand there, the team leaders will feel checked on.”',
          ],
          model: '“The numbers tell you what went wrong yesterday, not why. On the floor you see the why, and the team leaders see that it matters to you. They feel checked on if you come to find faults. If you come to ask what holds them back and fix some of it, they’ll start waiting for you.”',
          rubric: [
            'Acknowledges the value of the numbers',
            'Explains what the floor adds to the numbers',
            'Makes the difference between checking and helping concrete',
          ],
        },
      },
      sayIt: 'Explain to a production manager in 60 seconds why results only last if leaders have fixed standard work of their own.',
      terms: [
        { term: 'Leader standard work', def: 'A fixed list of what a leader does daily and weekly to check the process and help.' },
        { term: 'Visual management', def: 'Boards and markings that show at a glance whether work is on schedule and to standard.' },
        { term: 'Daily accountability', def: 'Short, fixed meetings in which actions are agreed and followed up.' },
        { term: 'Gemba', def: 'Japanese for the place where the work happens: the shop floor.' },
        { term: 'Gemba walk', def: 'A leader’s fixed round of the floor to see the process and ask questions.' },
      ],
    },
    {
      id: 'pm.land.tiered',
      gist: 'Tiered meetings send what the team cannot solve quickly one level up, with an answer back, kept short and focused on deviations.',
      title: 'Tiered meetings and escalation',
      pre: [
        {
          q: 'The same material problem has been on the start-of-shift board for three weeks. What does that say about the meeting system?',
          options: [
            'That the team does not take the problem seriously enough to solve it',
            'That the start-of-shift is too short to discuss such a problem properly',
            'That the board must be redesigned for material problems',
            'That what the team cannot solve itself does not go up the tiers',
          ],
          answer: 'That what the team cannot solve itself does not go up the tiers',
          why: 'A start-of-shift meeting is for what the team can do itself; the rest must go up a level quickly, with an answer coming back. Three weeks of the same problem means that step is missing.',
        },
      ],
      parts: [
        {
          id: 'ladder',
          title: 'The ladder of meetings',
          teach: [
            'Tiered meetings are a series of short, stand-up meetings that follow each other every morning. Tier 1: the team at its board at the start of the shift, the start-of-shift meeting, 10 to 15 minutes. Tier 2: the team leaders with their supervisor. Tier 3: the supervisors with the plant manager.\n\nIn many plants the whole ladder is done by 10 in the morning. Exact times vary; the order, from bottom to top, does not.',
            'Each level stands at a KPI board: a whiteboard or screen with a few key figures from yesterday and today, often coloured red or green. Many companies use the four letters SQDC: Safety, Quality, Delivery, Cost.\n\nThe board shows what deviates; the meeting only covers the red boxes. Green needs no discussion. That keeps a start-of-shift meeting short.',
          ],
          why: [
            'Problems arise on the floor, but the means to solve them sit higher up. A ladder from bottom to top brings a problem the same morning to someone who can do something about it.',
            'What runs to plan needs no decision. By discussing only the red, time goes to what needs attention and the meeting stays short.',
          ],
          simpler: [
            'Think of a postal worker who sees a broken letterbox. They report it to their team leader, who raises it with the council. So the problem quickly reaches whoever can fit a new letterbox.',
            'Think of your car’s dashboard. Nothing lights up as long as everything is fine. Only when a lamp comes on do you look. A dashboard that makes everything blink all the time is useless.',
          ],
          pictures: [{ id: 'pm.land.tiered.tiers', alt: 'The three tiers of tiered meetings from bottom to top, with who sits in each.' }],
          ask: ['r0', 'r1', 'c0'],
        },
        {
          id: 'escalate',
          title: 'Up, and back down',
          teach: [
            'The heart of the system is the escalation rule: an agreement on when a problem goes up a level. For example: anything the team cannot solve itself within 24 hours, or that needs another department, goes to tier 2 the same morning.\n\nJust as important is the way back: the answer must be on the team board the next day. Otherwise the team learns that raising things is pointless.',
            'Tiered meetings also connect the layers. At 9:30 the plant manager hears which problems were on the floor at 6:15, and can deploy resources straight away. In a plant without the ladder they sometimes only hear in the monthly report.\n\nThe ladder works as short meetings with actions, owners and dates that you check the next day.',
          ],
          why: [
            'Without an agreed threshold nobody knows when something should go up, so it stays put. And without an answer back, reporting seems pointless, so the team stops reporting.',
            'A monthly report comes weeks too late for a problem from this morning. When the floor and the management connect every morning, the distance between problem and means is one morning.',
          ],
          simpler: [
            'Think of a hotline for broken street lights. You report it and you want to hear when it is fixed. If you never hear anything back, you will not report the next lamp.',
            'Think of a shopping centre with a broken escalator. If the manager only hears about it from a report afterwards, visitors have been walking around it for a long time. A call the next morning fixes it.',
          ],
          ask: ['r2'],
        },
        {
          id: 'short',
          title: 'Short, with an action',
          teach: [
            'What often goes wrong: the meeting becomes a reporting round in which everyone reads out their figures, and it takes 45 minutes. Or escalation only works upwards, and nothing ever comes back.\n\nExperts differ on how many tiers make sense. In a small plant two layers are often enough; four make it slow. Sharp question for the supervisor: “Which problem from yesterday’s start-of-shift meetings did you solve today?”',
          ],
          why: [
            'A meeting in which everyone reads out their figures is a report, not a decision. Every extra layer adds a handover in which a problem can get stuck, so more layers means more delay.',
          ],
          simpler: [
            'Think of a family in which each member retells everything before anything is decided. It drags on and afterwards nobody knows who is doing what. A short round on only what went wrong works better.',
          ],
          example: {
            kind: 'faded',
            text: 'At a cable manufacturer tiered meetings have run for a month. Tier 1 at 6:15 at each line, tier 2 at 8:30 with the supervisor, tier 3 at 9:30 with the plant manager. The escalation rule: what the team can’t solve itself within 24 hours, or what needs another department, goes to tier 2 the same morning.\n\nOn Monday line 2 reports in tier 1: copper wire from a new supplier breaks more often, three times already this weekend. The team can’t contact the supplier itself. On Wednesday it is still on line 2’s board, and nobody knows whether anyone is acting on it.',
            ask: 'How should this have gone through the ladder, and what do you need to change now?',
            reveal: 'Monday at 6:15 the team leader should have marked it red on the board and raised it at 8:30 in tier 2, since the team can’t solve it and purchasing is needed. The supervisor should have taken it to tier 3 at 9:30, where the plant manager gives purchasing an action, with a date. Tuesday at 6:15 line 2’s board should have said: purchasing calls the supplier today, samples to quality.\n\nNow: check where it got stuck, probably between tier 1 and tier 2, and add a fixed question to tier 2: “Which red points from the teams need to come here today?” And the answer always goes back to the team board.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'What you hear in projects: “I’ve raised it three times at the morning meeting. Nothing ever happens with it.”',
      recall: [
        {
          q: 'A cable plant arranges the morning with three tiers. In which order do the meetings run and why?',
          options: [
            'From the bottom up: team, team leaders, management, so problems go up the same morning',
            'From the top down: management, team leaders, team, so the day’s targets cascade down to the floor',
            'In one joint meeting of the whole plant, so nobody misses anything',
            'First the team leaders, then management and last the team on the floor',
          ],
          answer: 'From the bottom up: team, team leaders, management, so problems go up the same morning',
          why: 'Problems arise on the floor; from the bottom up they reach whoever has the means the same morning. Top-down passes targets down, but leaves problems lying.',
        },
        {
          q: 'A start-of-shift meeting takes 25 minutes because the team reads out every KPI on the board, the green ones too. Why do you discuss only the red boxes?',
          options: [
            'Because otherwise the team focuses too much on successes',
            'Because management already sees the green figures in the report',
            'Because green boxes are discussed in tier 2 instead',
            'Because the meeting must stay short and be about deviations',
          ],
          answer: 'Because the meeting must stay short and be about deviations',
          why: 'Green is on plan; attention belongs to what deviates. That keeps the start-of-shift short, a steering moment and not a reporting round.',
        },
        {
          q: 'The team reports a material problem, but there is no agreement on when something must go up. What makes an escalation rule complete?',
          options: [
            'A list of the managers per tier and their deputies in case of absence',
            'When it goes up, and that the answer is on the team board the next day',
            'A maximum on the number of problems the team may report to tier 2 per week',
            'Written approval from the department leader for a report going up',
          ],
          answer: 'When it goes up, and that the answer is on the team board the next day',
          why: 'Without a way back the team learns that reporting is pointless. A number list or an approval step arranges the route, but not the answer.',
        },
        {
          kind: 'best',
          q: 'The start-of-shift now takes 45 minutes because everyone reads out their figures. What is your best proposal?',
          options: [
            'Split it into separate meetings per KPI, led by the KPI owners',
            'Introduce a digital dashboard, so reading out figures is no longer needed',
            'Back to 15 minutes, the red items, with an action, owner and date per item',
            'Lead the meeting yourself from now on and speed it up',
          ],
          answer: 'Back to 15 minutes, the red items, with an action, owner and date per item',
          close: 'Introduce a digital dashboard, so reading out figures is no longer needed',
          why: 'A start-of-shift is a steering moment, not reporting: short, on deviations and with actions. A dashboard (runner-up) helps to see the red and wins when the board is needed at a distance or for several sites, but without the rule of red items with actions it remains a reading round.',
        },
      ],
      practice: [
        {
          q: 'You explain the three tiers of tiered meetings. Match each tier to who sits in it.',
          kind: 'match',
          pairs: [
            ['Tier 1', 'The team at its board at the start of the shift'],
            ['Tier 2', 'The team leaders with their supervisor'],
            ['Tier 3', 'The supervisors with the plant manager'],
          ],
          why: 'The ladder runs from bottom to top: first the team, then the team leaders with their supervisor, and then the supervisors with the plant manager.',
        },
        {
          q: 'Copper wire from a new supplier breaks more often and the team cannot contact the supplier itself. Put the steps in the right order.',
          kind: 'order',
          items: [
            'The team leader marks it red on the board and reports it in tier 1',
            'The team leader raises it in tier 2 with the supervisor',
            'The supervisor takes it to tier 3 with the plant manager, who gives purchasing an action',
            'The answer is on the team board the next morning',
          ],
          why: 'The problem goes up step by step until someone has the means for it, and the answer goes back to the team, otherwise the team learns that raising things is pointless.',
        },
      ],
      situation: {
        scene: 'At a grid operator, the company behind the regional power network, the field operations manager wants to bring in tiered meetings for the field crews, with four layers. The crews start at 7:00 at different depots. They ask you to design it.',
        ask: 'What do you ask first, and what do you propose?',
        model: 'I would first ask which problems now stay unsolved and who can solve them. Then I would propose starting with two or three layers, not four: the crew briefly at 7:00 at the van or board, the team leaders at 8:30 with planning present, and the manager at 9:15. With an escalation rule and the agreement that every answer is back with the crew the next morning.',
        rubric: [
          'Starts from the problems that now stay unsolved',
          'Keeps the number of layers small and fits it to the crews’ working day',
          'Fixes an escalation rule and the way back',
        ],
        pushback: {
          lines: [
            '“The grid operator where I worked before has four layers too. That’s best practice.”',
            '“The crews are spread out. A board at every depot is too much hassle; let’s do it on Teams.”',
          ],
          model: '“That may work well there. Here the question is whether a 7:00 problem reaches you by 10:00. With four layers that gets hard. Let’s start with three and review after six weeks. Teams can work for the furthest crews, but a fixed board at the main depot keeps it visible for everyone.”',
          rubric: [
            'Acknowledges their experience without just adopting it',
            'Tests the design against how fast escalation happens',
            'Proposes a trial with a review and a practical mix for spread-out crews',
          ],
        },
      },
      sayIt: 'Explain to a plant manager in 60 seconds how tiered meetings get a 6 a.m. problem to the plant manager before 10.',
      terms: [
        {
          term: 'Tiered meetings',
          def: 'A series of short meetings that follow each other every morning, from the team on the floor up to management.',
        },
        { term: 'Start-of-shift meeting', def: 'A team’s short stand-up meeting at its board at the start of the shift.' },
        { term: 'KPI board', def: 'A board or screen with a few key figures, often red or green, where the meeting stands.' },
        { term: 'Escalation rule', def: 'The agreement on when a problem goes up a level, and how the answer comes back.' },
      ],
    },
    {
      id: 'pm.land.audits',
      gist: 'A layered process audit asks short yes-or-no questions about key points, and an audit that finds nothing for months signals audit fatigue.',
      title: 'Audits that actually catch something',
      pre: [
        {
          q: 'The layered process audits on a line have scored 100% green for four months, while scrap, measured the same way as before, rises. What is the most likely explanation?',
          options: [
            'The line has had bad luck with a poor batch of raw material',
            'The audits are fine, but the problem sits with a line upstream',
            'Operators deviate but do not report it because they fear punishment',
            'The audit questions are too easy or the auditors do not really look',
          ],
          answer: 'The audit questions are too easy or the auditors do not really look',
          why: 'An audit that finds nothing for months while the result gets worse does not measure what matters. Another line or fear of punishment may play a part, but the audits themselves should then still find something.',
        },
      ],
      parts: [
        {
          id: 'design',
          title: 'A good audit question',
          teach: [
            'The layered process audit is a fixed round of short checks by several layers of management, to see whether the process still runs as agreed. The car industry set it down in CQI-8, a guideline from the AIAG, the American car industry body. CQI-8 leaves frequency and questions to the company itself, based on risk. Lower layers audit often and in detail, higher layers less often and more broadly: for example team leaders daily, supervisors weekly and the plant manager monthly.',
            'The audit question is the heart. A good question is about a key point that matters: a step where it went wrong before, or a point from the risk analysis or the control plan (the agreements on what you measure and how you step in). It can be answered yes or no by looking: “Is the torque wrench set to 25 Nm and was it calibrated this week?”\n\nKeep an audit short: five to ten questions. Rotate questions, so people don’t only watch the familiar ones.',
          ],
          why: [
            'Frequency follows risk: with high risk you look more often and deeper, with low risk now and then and more broadly is enough. Also, a layer close to the work sees deviations first.',
            'A question you can answer yes or no by looking is judged the same by every auditor. And what has gone wrong before or is risky is most worth continuing to check.',
          ],
          simpler: [
            'Think of a neighbourhood watch and a mayor. The watch walks the same streets again and again and checks locks and lights. The mayor looks more broadly at the whole district now and then.',
            'Think of a car inspection: do the brake lights work? Yes or no. Every inspector answers such a question the same way, and it is about something that goes wrong if it is not right.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'findings',
          title: 'Deviations and counting',
          teach: [
            'If the auditor finds a deviation, the first step is to fix on the spot: set the part aside, show the operator the right way, and record it. What can’t be fixed there goes on the action board with an owner.',
            'Measure two things: the completion rate, the share of planned audits actually done, and what the audits find. If the same deviation keeps coming back, the problem is in the process, not the operator.',
          ],
          why: [
            'A deviation you leave goes on into the product and comes back more expensive later. So you first remove the risk and show the right way, and record it afterwards.',
            'An audit that is not done checks nothing, and an audit that never finds anything says little. Only both figures together show whether people really look and what comes out.',
          ],
          simpler: [
            'Think of a shop assistant who sees a leaking bottle on the shelf. They take it away at once and wipe the floor. Only afterwards do they report it to purchasing.',
            'Think of a caretaker who checks the smoke detectors in a block of flats. That they checked says something, what they found says more. If the same type of detector is flat again and again, it is not the residents but the type.',
          ],
          ask: ['r2'],
        },
        {
          id: 'fatigue',
          title: 'Audit fatigue',
          teach: [
            'Watch out for audit fatigue: after a few months audits become a ritual. Auditors tick boxes from their desk, questions are so familiar they are always green, and nobody does anything with the outcome.\n\nSignals: a 100% completion rate with zero findings, audits always at the same time, or rising scrap with green audits. Then refresh the questions and have a higher layer walk along.',
            'Experts argue about scoring. Some give each line a percentage and post league tables; others say that is exactly what leads to kind filling-in, and prefer to look at which findings were resolved.\n\nAn audit is about the process, not about judging people. Say so at the start, and act on it. Sharp question for the quality manager: “Which audit found something last month that made us change something?”',
          ],
          why: [
            'What is always the same stops being noticed. Familiar questions and a fixed time let people prepare, and if nothing happens with the outcome, the reason to look carefully disappears.',
            'A league table turns the audit into an assessment, and then filling in kindly is the smartest move. If you look at resolved findings, you reward finding and fixing.',
          ],
          simpler: [
            'Think of a traffic check that is always at the same spot at the same time. Everyone knows, slows down briefly and then drives on. Only when the check is a surprise do you see where it goes wrong.',
            'Think of a call centre that ranks agents by the score of their calls. Agents start making the scores look better. If you look at what customers actually got solved instead, it pays to really help.',
          ],
          example: {
            kind: 'faded',
            text: 'At a metalworking company layered process audits have run on the welding line for six months. Team leaders do them daily, supervisors weekly, the plant manager monthly. The overview: completion rate 98%, and 97% of answers green. Meanwhile complaints about weld seams rise from 2 to 6 a month. The ten questions haven’t changed since the start; three are about tidiness, none about the welding parameters.',
            ask: 'What do you see here, and how would you set the audit up again?',
            reveal: 'Audit fatigue and the wrong questions: the audit measures what is easy to see, not what causes the complaints. With the quality engineer, take the key points from the complaints and the control plan, such as current, wire speed and preheating, and turn them into questions you can answer by looking.\n\nRotate: a fixed core of five questions plus changing ones. Have the plant manager walk along twice in the first month. And from now on report not only the green percentage, but also the findings and what was done about them.',
          },
          ask: ['r3', 'c0', 'c1'],
        },
      ],
      said: 'What you hear in projects: “The audits are all green. So the problem must be somewhere else.”',
      recall: [
        {
          q: 'On a welding line complaints about welds rise, while the audit questions are about tidiness. Which question do you add?',
          options: [
            '“Does the operator know the welding standard by heart and can they explain it?”',
            '“Is the workplace file of the welding line complete and signed by the team leader?”',
            '“Has the welding line been approved by quality this year?”',
            '“Are current and wire speed set to the values of the control plan?”',
          ],
          answer: '“Are current and wire speed set to the values of the control plan?”',
          why: 'A good question is about a key point that matters and can be answered yes or no by looking. Quizzing the operator or checking a file does not touch the process.',
        },
        {
          q: 'A department has 4 team leaders who each do one audit every working day, 3 supervisors who each do one audit every week, and a plant manager who audits twice a month. Use 21 working days and 4 weeks per month. How many audits is that per month?',
          number: 98,
          tolerance: 0.5,
          unit: 'audits',
          hint: 'Work per layer: number of people times how often per month. Add the three layers.',
          why: '4 × 21 = 84; 3 × 4 = 12; 1 × 2 = 2; 84 + 12 + 2 = 98 audits.',
        },
        {
          q: 'During a layered audit the plant manager sees an operator skip a key step. What does the plant manager do first?',
          options: [
            'Note it and pass it to the department leader at the end of the day',
            'Plan a repeat training for the shift in the following week',
            'Fix it on the spot: set the part aside and show the right way',
            'Put the deviation on the action board with an owner and a date',
          ],
          answer: 'Fix it on the spot: set the part aside and show the right way',
          why: 'First remove the risk and show how it is done, then note it and see whether it happens more often. The action board is for what cannot be done on the spot.',
        },
        {
          q: 'A quality manager shows six months of audit results. Which signal in it points most strongly to audit fatigue?',
          options: [
            'A completion rate of nearly 100% and months without findings',
            'A few missed audits during the summer holidays and Christmas',
            'An audit that finds a new deviation at an important key point',
            'A higher layer that comes along on an audit on the floor for the first time',
          ],
          answer: 'A completion rate of nearly 100% and months without findings',
          why: 'Every process deviates sometimes; never finding anything usually means nobody is really looking. Missed audits in holidays, a new finding and a higher layer joining are part of a living system.',
        },
      ],
      practice: [
        {
          q: 'You go through the parts of the audit with a quality manager. Match each description to the term.',
          kind: 'match',
          pairs: [
            ['Setting the part aside and showing the operator the right way', 'Fix on the spot'],
            ['The share of planned audits actually done', 'Completion rate'],
            ['A question about a key point, answerable yes or no by looking', 'Audit question'],
            ['Audits that have become a ritual that nobody acts on', 'Audit fatigue'],
          ],
          why: 'Fixing on the spot removes the risk, the completion rate counts the audits done, the audit question is about a key point and audit fatigue is the audit as a ritual.',
        },
        {
          q: 'The audits on the welding line are green, but complaints rise. Put the steps to set the audit up again in the right order.',
          kind: 'order',
          items: [
            'Take the key points from the complaints and the control plan',
            'Turn them into questions you answer yes or no by looking',
            'Rotate: a fixed core of five questions plus changing ones',
            'Have the plant manager walk along and report the findings too',
          ],
          why: 'First you work out what causes the complaints, then you turn that into questions to look at, then you keep them fresh, and last you make the outcome visible and have a higher layer look along.',
        },
      ],
      situation: {
        scene: 'At a plastics plant the customer, an automotive supplier, has demanded layered process audits. The quality manager has made a list of 30 questions every team leader must go through daily. After two weeks the team leaders are fed up: “This costs me three quarters of an hour a day.”',
        ask: 'What do you propose?',
        model: 'I would go through the 30 questions with the quality manager and two team leaders and ask per question: is this about a key point that went wrong before or is in the control plan? That may leave eight. Team leaders do those daily in ten minutes; the rest rotates or moves to the weekly layer. And we report not only green, but also what was found and fixed.',
        rubric: [
          'Takes the team leaders’ workload seriously',
          'Brings the questions back to key points with risk',
          'Spreads questions over layers and looks at findings, not only green',
        ],
        pushback: {
          lines: [
            '“The customer wants to see that we cover everything. Fewer questions is a risk at their audit.”',
            '“If I drop questions and something goes wrong there, I’m the one to blame.”',
          ],
          model: '“Understandable. But thirty questions ticked off in three quarters of an hour cover less than eight that are really looked at. According to summaries, CQI-8 leaves the questions to us, based on risk. We record for every dropped question why, and the rest goes into the weekly audit. Then you can show the customer how we chose.”',
          rubric: [
            'Acknowledges the customer’s demand and their personal risk',
            'Shows that fewer but better questions cover more',
            'Proposes justifying and recording the choices',
          ],
        },
      },
      sayIt: 'Explain to a quality manager in 60 seconds why an audit that is always green can be a bad sign.',
      terms: [
        { term: 'CQI-8', def: 'The guideline of the AIAG, the American automotive trade body, for layered process audits.' },
        { term: 'Audit question', def: 'A short question about a key point that the auditor can answer yes or no by looking.' },
        { term: 'Fix on the spot', def: 'Correcting a deviation the auditor sees straight away and recording it, before moving on.' },
        { term: 'Completion rate', def: 'The share of planned audits actually done.' },
        { term: 'Audit fatigue', def: 'Audits becoming a ritual after a while: ticking without looking, always green, no action.' },
      ],
    },
    // Topic 4: benefits and reflection
    {
      id: 'pm.land.benefits',
      gist: 'A project delivers output; the benefit is the measurable improvement afterwards, so measure it from a starting point and have someone steer it.',
      title: 'Benefits: from delivered to delivering',
      pre: [
        {
          q: 'Your project has delivered a new changeover process: standardised work, a changeover cart and trained operators. Is the benefit realised with that?',
          options: [
            'No, the benefit is the measurable gain, such as shorter changeover times',
            'Yes, because the whole scope has been delivered and signed',
            'Yes, as soon as the operators do the new process right once',
            'No, not until the controller has seen the saving in the books',
          ],
          answer: 'No, the benefit is the measurable gain, such as shorter changeover times',
          why: 'What you deliver is a means. The benefit is the measurable improvement the organisation gets from it afterwards; the controller only comes in at the money, and that is a next question.',
        },
      ],
      parts: [
        {
          id: 'chain',
          title: 'Output, outcome and benefit',
          teach: [
            'A project delivers a new changeover process: standardised work, a changeover cart and trained operators. Is the improvement in? Not yet. Benefits realisation is the work of making sure the improvement a project promises actually arrives after delivery. The idea comes from programme management, among others from Gerald Bradley, who wrote a book on it in 2006.',
            'A simple chain helps: output, outcome, benefit. Output is what the project delivers: a standard, a board, a training. On its own it yields nothing yet. The outcome is the change: people work differently, changeovers follow the standard, the team holds a short meeting at the board every morning. The benefit is the measurable improvement the organisation gets from that: 30% shorter changeovers or €40,000 a year.',
          ],
          why: [
            'A project promises an improvement and delivers means, but the improvement only arises when people start working differently. That is why the work stays open until after delivery.',
            'A cart or training changes nothing while nobody uses it. Only the change in behaviour moves performance, and that movement is what you can measure as benefit.',
          ],
          simpler: [
            'Think of new running shoes you get as a present. The present alone doesn’t make you fitter. Only when you go running every week do you notice a difference. The shoes are what you got, the running is what you do differently.',
            'Think of a canteen that puts a new, healthier range in the fridge. It is there, but as long as nobody takes it, nothing changes. Only when people buy it does anything change, and the sales the canteen counts are the measurable result.',
          ],
          pictures: [{ id: 'pm.land.benefits.chain', alt: 'Chain from output via outcome to benefit, with an example at each step.' }],
          ask: ['r1', 'c0'],
        },
        {
          id: 'owner',
          title: 'Baseline and owner',
          teach: [
            'Every benefit needs a baseline, the level before the project, and an agreed way and moment of measuring. Without a starting point every claim is an opinion. Benefits usually come after go-live and grow slowly: a new changeover method is still awkward in week one; only after a few months do you see the full gain.',
            'The benefit owner is the person in the line responsible for the benefit coming in. Usually the sponsor, the one who commissioned the project, or the manager of the process, not the consultant. You will be gone; the benefit must stay. Record per benefit: what it is, how you measure it, the baseline, the target, when you expect it and who owns it. One line per benefit in a table is enough.',
          ],
          why: [
            'Without a starting point you cannot show a difference, and a starting point rebuilt afterwards leans on people with a stake in it. That is why you fix the measurement before the project changes the process.',
            'Benefits come in once the project team has left. Someone who stays and runs the process has to steer them, otherwise nobody is responsible when the benefit falls short.',
          ],
          simpler: [
            'Think of someone who wants to lower their energy bill. Without writing down the meter reading before they start, they can only say later that it feels cheaper. Only with the reading from the starting day can you show what the measure did.',
            'Think of a builder who lays a roof and then leaves. The resident, not the builder, notices whether the roof keeps leaking and chases it up. In the same way a benefit belongs to someone who stays.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'claim',
          title: 'Working out a benefit',
          teach: [
            'What often goes wrong: all attention goes to delivery, and nobody measures six months later whether the benefit is there. Or the project claims a saving that really comes from higher volumes. In DMAIC, the five-phase approach, you measure benefits in the last phase, Control, against the baseline from the second, Measure, with the same definition. An A3, the problem-solving sheet on one A3 page, also sets the target and the check up front.',
            'Experts argue whether to express benefits in euros. Finance people want that; others say safety or quality are benefits too, even when the amount is hard to pin down. Sharp question for the sponsor: “Which number will show you in six months that this project was worth it?”',
          ],
          why: [
            'After delivery attention moves to the next project, and nobody is appointed to keep measuring. A rise caused by volume looks like an improvement if you don’t use a baseline and the same definition.',
            'What cannot be caught in euros, such as safety, then falls outside the weighing. A number named up front forces the sponsor to say what they actually want to achieve.',
          ],
          simpler: [
            'Think of a street party. All attention goes to the evening itself. Whether the street has really become closer afterwards, nobody asks, and whatever happens to look better gets credited to the party.',
            'Think of a hairdresser who only counts how many customers pass through the chair. Whether customers are satisfied is harder to count and drops out of view. Whoever says up front which number shows success looks more honestly.',
          ],
          example: {
            kind: 'worked',
            text: 'At a packaging company your project delivered a new set-up procedure for the sealing machines.\n\nOutput: the procedure, a set-up card per product and ten trained operators.\nOutcome: every changeover follows the card; the team leader checks it on their round.\nBenefit: less scrap. Baseline over three months: 4.0% of 6,000,000 packs a year. Target: 2.5%.\n\nWork out the expected benefit if the target is met: 4.0% − 2.5% = 1.5 percentage points. 1.5% of 6,000,000 = 90,000 fewer scrapped packs a year. Material costs €0.30 per pack: 90,000 × €0.30 = €27,000 a year.\n\nBenefit owner: the production manager. Measurement: after three and after six months, in the monthly report.',
          },
          ask: ['r0', 'c1'],
        },
      ],
      said: 'What you hear in projects: “The project is done, everything is delivered. What happens next is no longer our problem.”',
      recall: [
        {
          q: 'A line makes 3,000,000 pieces a year. Scrap drops from 5% to 3%, and each scrapped piece costs €0.40 in material. What is the yearly benefit in euros?',
          number: 24000,
          tolerance: 10,
          unit: '€',
          hint: 'First work out how many fewer pieces are scrapped per year.',
          why: '5% − 3% = 2 percentage points; 2% of 3,000,000 = 60,000 pieces; 60,000 × €0.40 = €24,000 a year.',
        },
        {
          q: 'A changeover project delivers a cart, a training and a new standard and achieves a saving of € 30,000 a year. Which of these is the outcome, and not an output or benefit?',
          options: [
            'The new changeover cart the project built for line 2 and handed over',
            'A saving of € 30,000 a year on scrapped material, as the controller sees it',
            'The training that the operators took last month in the classroom',
            'That the operators do every changeover to the new standard',
          ],
          answer: 'That the operators do every changeover to the new standard',
          why: 'An outcome is changed behaviour. The cart and the training are output; the saving is the benefit.',
        },
        {
          q: 'The project delivers in March, but the benefit only comes in over the months after. Who should be the benefit owner?',
          options: [
            'The consultant who led the project and knows the figures best',
            'The sponsor or manager in the line who steers the process',
            'The controller, because they keep the figures and reports on them',
            'The steering group as a whole, so the benefit is widely supported',
          ],
          answer: 'The sponsor or manager in the line who steers the process',
          why: 'Benefits often only come after the project; someone who stays must steer them. The controller guards the figure, but does not steer the process.',
        },
        {
          q: 'The project is already under way and someone says: “we can reconstruct the baseline later”. Why do you prefer to record it now?',
          options: [
            'Because the controller has made it mandatory for projects of this size',
            'Because the steering group would otherwise not approve the project',
            'Because otherwise you cannot show afterwards what the project delivered',
            'Because the operators then still remember how the process ran before',
          ],
          answer: 'Because otherwise you cannot show afterwards what the project delivered',
          why: 'Without a starting point every claim is an opinion. A baseline reconstructed afterwards uses the memory of people who have a stake in it.',
        },
      ],
      practice: [
        {
          q: 'A project for a new planning is finished. Match each example to its step in the chain.',
          kind: 'match',
          pairs: [
            ['A planning board and a training for the planners', 'Output'],
            ['The planners work from the board every day', 'Outcome'],
            ['Two percentage points fewer late deliveries', 'Benefit'],
          ],
          why: 'What the project delivers is output, the changed way of working is the outcome, and the measurable improvement that follows is the benefit.',
        },
        {
          q: 'You want a benefit to stick. Put the steps in the right order.',
          kind: 'order',
          items: [
            'Record the baseline with a fixed definition',
            'Agree the measurement moment and the benefit owner',
            'Measure after three and after six months against the baseline',
            'Have the benefit owner report the difference to the sponsor',
          ],
          why: 'First the starting point and the agreements, then the measurement, and only then the difference. Without a baseline or an owner there is nothing to compare or steer.',
        },
      ],
      situation: {
        scene: 'At a food plant your project is almost done: a new schedule with fixed product wheels. The sponsor, the operations director, wants to tell the steering group the project delivers “€200,000 a year”. That number comes from the original proposal; nothing has been measured, and the new schedule has only run for two weeks.',
        ask: 'What do you say to the sponsor?',
        model: '“I understand you want to name the number. But it comes from the proposal and we haven’t measured it; if someone digs, the project looks weak. My proposal: name what was delivered, the outcome we already see, and that we measure the benefit at three and six months against the baseline. Who will own that, you or the planning manager?”',
        rubric: [
          'Is honest that the number has not been measured',
          'Proposes naming output, outcome and benefit separately',
          'Agrees measurement points and a benefit owner',
        ],
        pushback: {
          lines: [
            '“The steering group wants to hear a number. Without one it looks like the project delivers nothing.”',
            '“It’s in the proposal they approved themselves. Everyone knows where it comes from.”',
          ],
          model: '“You can name a number, as an expectation: ‘we expect around €200,000, the first measurement is in March’. Then it’s true, and in March you can prove it. If we say now it already delivers and the measurement comes in lower, that costs you credibility.”',
          rubric: [
            'Acknowledges the need for a number',
            'Turns the claim into an expectation with a measurement date',
            'Points out the risk to the sponsor directly',
          ],
        },
      },
      sayIt: 'Explain to a sponsor in 60 seconds the difference between output, outcome and benefit, and why it matters.',
      terms: [
        { term: 'Benefits realisation', def: 'The work of making sure the promised improvement actually arrives after delivery.' },
        { term: 'Output', def: 'What a project delivers: a standard, a board, a training.' },
        { term: 'Outcome', def: 'The change the output makes possible: people really working the new way, and performance changing with it.' },
        { term: 'Benefit', def: 'The measurable improvement the organisation gets from the outcome, for example less scrap or euros a year.' },
        { term: 'Benefit owner', def: 'The person in the line responsible for a benefit coming in; usually the sponsor or process manager.' },
      ],
    },
    {
      id: 'pm.land.savings',
      gist: 'A hard saving shows in the profit and loss account; freed-up hours stay soft until you sell more with them or cut costs.',
      title: 'Hard and soft savings',
      pre: [
        {
          q: 'After a project to change over faster, a press can run 6 hours more per week, but there is no extra demand now. What is that gain financially?',
          options: [
            'A hard saving, because the changeover time really is shorter',
            'An extra cost, because the project has cost money and hours',
            'A hard saving, as soon as the controller has seen the figure',
            'Freed capacity, which only becomes money when you use it',
          ],
          answer: 'Freed capacity, which only becomes money when you use it',
          why: 'Hours nobody needs do not lower the costs. They become money when you sell more with them or cut costs with them; the controller looks at costs, not at hours.',
        },
      ],
      parts: [
        {
          id: 'kinds',
          title: 'Hard and soft savings',
          teach: [
            'A metalworking company stops its Saturday shift. That money really stops going out. Controllers, the finance people, draw a sharp line here. Hard savings are money really no longer spent and visible in the profit and loss account: less material thrown away, less overtime paid, a rented warehouse given up.',
            'Soft savings are valuable but not directly visible in costs. There are two forms. Cost avoidance: money you don’t have to spend, such as a second machine you don’t need to buy because the first can now do enough. Real money, but it never shows as a fall. Freed capacity: hours of people or machines that come free. Only money when you use them.',
          ],
          why: [
            'Bookkeeping only shows what is really spent. So only what disappears from the costs shows up as profit on paper.',
            'You don’t spend money you otherwise would have spent, or time frees up that earns nothing yet. The costs that were already there don’t fall, so the controller sees nothing of it.',
          ],
          simpler: [
            'Think of a family that cancels a subscription. Less leaves the bank account, and you can see it. That is something quite different from a cupboard full of things you hardly use.',
            'Think of a house with an empty guest room. You save nothing as long as you do nothing with it. Only when you rent the room out does money come in. And a room you don’t have to build keeps money in your pocket.',
          ],
          pictures: [
            {
              id: 'pm.land.savings.kinds',
              alt: 'Outline of savings: hard savings, visible in the profit and loss account, and soft savings, split into cost avoidance and freed capacity.',
            },
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'check',
          title: 'The controller checks',
          teach: [
            'Have every saving checked by the controller, the finance person who guards the company’s numbers. They will ask two things. Recurring or one-off? A lower stock frees cash once; only the lower holding costs come back every year. And from when? If the Saturday shift stops in April, this year saves nine months; the run rate, the full-year amount from then on, is twelve.',
            'A saving the controller has approved survives the steering group, the meeting of the people who commissioned the project; one from your own spreadsheet turns into a debate about assumptions. That way the project has a number that stays standing.',
          ],
          why: [
            'A saving is only real when the books follow it. When the money comes in, and whether it comes back every year, decides what the saving is worth.',
            'The controller knows the books and the assumptions, and the steering group trusts a number that has been checked. A number the finance side has approved does not need defending.',
          ],
          simpler: [
            'Think of a wedding budget where the treasurer checks every item. A one-off discount you do not count every year. And a discount that only starts halfway through the year counts for part of this year. That gives you an honest figure.',
            'Think of counting the till at the end of the day. What the manager notes down can be disputed. What the cashier has counted and signed stays standing.',
          ],
          ask: ['r2'],
        },
        {
          id: 'people',
          title: 'Freed people, no layoffs',
          teach: [
            'A Lean principle belongs here: improving must not lead to layoffs of the people who improve. Many Lean authors, including James Womack and Daniel Jones in Lean Thinking (1996), advise promising that up front. Whoever loses their job through kaizen, improving step by step, rarely joins in again. So you deploy freed people on growth, on vacancies that arise anyway, or in an improvement team. The money comes through growth or natural turnover, not layoffs.',
          ],
          why: [
            'Whoever loses their job by improving sees improving as a danger and keeps their ideas to themselves. Without the people on the floor, improving stops.',
          ],
          simpler: [
            'Think of a cleaning crew that comes up with a smarter way of working, so the building is clean faster. If part of the crew is let go because of it, no more ideas come. Give the people with spare time a new task instead.',
          ],
          ask: ['r3'],
        },
        {
          id: 'claim',
          title: 'No hours times a rate',
          teach: [
            'What often goes wrong: a project adds up freed hours times an hourly rate and calls it savings. The controller sees no fall in costs, and the project loses credibility. Experts differ on soft savings: some leave them out of a project’s return, others include them, listed separately. Be open about which kind you mean. Sharp question to yourself: “Which cost line in the budget goes down because of this, and from when?”',
          ],
          why: [
            'An hourly rate turns free time into money that has not been earned yet. As long as the costs don’t fall, the number is wrong, and a wrong number costs you trust in the rest.',
          ],
          simpler: [
            'Think of someone who says that a faster route to work gives them spare time and that this is worth money. Nothing on their bank account has changed. Only when they use that time for extra jobs does anything change.',
          ],
          example: {
            kind: 'worked',
            text: 'At a metalworking company a SMED project, quick changeover, has halved changeover time on the big press. The project wants to report “€150,000 savings”. You take it apart with the controller.\n\nHard: the Saturday shift to catch up on backlog is no longer needed. Four operators × 8 hours × €45 an hour = €1,440 per Saturday. That was 40 Saturdays a year: 40 × €1,440 = €57,600.\nCost avoidance: the planned second press of €400,000 is no longer needed. Real money, but listed separately.\nFreed capacity: 5 hours a week still spare on the press. No money until sales brings in orders for it.\n\nIn the steering group: €57,600 hard a year, an avoided investment, and capacity for growth.',
          },
          ask: ['r1', 'c1'],
        },
      ],
      said: 'What you hear in projects: “Surely we just count those freed hours as savings? Everyone does.”',
      recall: [
        {
          q: 'An improvement in the warehouse means a second forklift does not have to be bought. What kind of saving is that?',
          options: [
            'A hard saving in this year’s profit and loss account',
            'Freed capacity of the forklift drivers in the warehouse',
            'Cost avoidance: real money, but no drop in existing costs',
            'No saving, because the forklift had not been bought yet and so cost nothing',
          ],
          answer: 'Cost avoidance: real money, but no drop in existing costs',
          why: 'You do not spend money you otherwise would have spent; current costs do not fall. That is why it is not a hard saving, but it is real money.',
        },
        {
          q: 'Thanks to an improvement the Saturday shift is no longer needed. That shift had 3 operators who each worked 6 hours, at €40 an hour, on 25 Saturdays a year. What is the hard saving per year?',
          number: 18000,
          tolerance: 10,
          unit: '€',
          hint: 'First work out the cost of one Saturday.',
          why: '3 × 6 × €40 = €720 per Saturday; 25 × €720 = €18,000 a year.',
        },
        {
          q: 'The project wants to report a € 150,000 saving to the steering group. Why do you have the controller check it first?',
          options: [
            'So that the figure is credible when someone in the steering group probes',
            'Because the controller decides which projects get budget next year',
            'So that the full-year amount can already be reported from the first month on',
            'So that the controller can include the saving in their own budget',
          ],
          answer: 'So that the figure is credible when someone in the steering group probes',
          why: 'A figure that the finance side has approved survives critical questions; a figure from your own spreadsheet becomes a discussion about assumptions.',
        },
        {
          q: 'A kaizen frees two operators and the controller wants to make the saving hard. What fits Lean?',
          options: [
            'Dismiss them, because then the saving is hard straight away',
            'Deploy them on growth, open vacancies or an improvement team',
            'Leave them where they are, so the line has a reserve of operators',
            'Move them to a temp agency until there is work again',
          ],
          answer: 'Deploy them on growth, open vacancies or an improvement team',
          why: 'Whoever loses their job through improving stops improving. The money then comes through growth or natural turnover, not through dismissal.',
        },
      ],
      practice: [
        {
          q: 'You explain the kinds of saving to a project lead. Match each description to the term.',
          kind: 'match',
          pairs: [
            ['Less overtime paid, visible in the profit and loss account', 'Hard savings'],
            ['A machine you don’t have to buy', 'Cost avoidance'],
            ['Hours on a machine that come free but earn nothing yet', 'Freed capacity'],
          ],
          why: 'What disappears from the costs is hard, what you don’t have to spend is cost avoidance, and what comes free but is not used is freed capacity.',
        },
        {
          q: 'A project reduces scrap and overtime, cancels a rented warehouse and frees an hour of machine time a day. Which items are hard savings? Select all the right answers.',
          kind: 'all',
          options: [
            'Less material thrown away through less scrap',
            'An extra hour of machine time a day',
            'Less overtime paid',
            'The second press that no longer needs to be bought',
            'The cancelled rent of the extra warehouse',
          ],
          answers: ['Less material thrown away through less scrap', 'Less overtime paid', 'The cancelled rent of the extra warehouse'],
          why: 'Less material, less overtime and a cancelled rent really fall in the costs. Freed machine time and a press you don’t have to buy are soft savings.',
        },
      ],
      situation: {
        scene: 'At a cable manufacturer your team has halved order lead time. The client’s project lead wants to write in the final report: “12 FTE freed, worth €720,000 a year.” FTE stands for full-time equivalents. Nobody has left, and the controller knows nothing about it yet.',
        ask: 'What do you say to the project lead?',
        model: '“It’s a great achievement, and that capacity is real. But if we call it €720,000 savings, the controller will ask which costs went down, and the answer is none. Let’s split it: what is hard, like less overtime or fewer temps; what is freed capacity for growth. And let’s check it with the controller before it goes in the report.”',
        rubric: [
          'Acknowledges the achievement and the real capacity',
          'Explains why freed hours are not a hard saving',
          'Proposes splitting it and checking it with the controller',
        ],
        pushback: {
          lines: [
            '“If we only name the hard part, the project looks small. The board must see what it’s worth.”',
            '“Other projects calculate it this way too. Why shouldn’t we?”',
          ],
          model: '“The board must see what it’s worth, I agree. That’s why I don’t want it to fall at the controller’s first question. We name the hard amount, and separately the capacity for growth with what it would yield if sales fills it. That’s big and it’s true.”',
          rubric: [
            'Shares the goal of showing the value',
            'Points out the risk of a number that doesn’t hold',
            'Proposes an honest presentation that still shows the value',
          ],
        },
      },
      sayIt: 'Explain to a project lead in 60 seconds why freed hours are not yet a saving, and when they become one.',
      terms: [
        { term: 'Hard savings', def: 'Money really no longer spent and visible in the profit and loss account.' },
        { term: 'Soft savings', def: 'A valuable improvement not directly visible in costs, such as cost avoidance or freed capacity.' },
        { term: 'Cost avoidance', def: 'Money you don’t have to spend, such as an investment no longer needed.' },
        { term: 'Freed capacity', def: 'Hours of people or machines that come free; only money when you use them.' },
        { term: 'Controller', def: 'The finance role that guards the company’s numbers and checks savings.' },
        { term: 'Run rate', def: 'The full-year amount of a saving from the moment it starts, as opposed to what it saves in the current year.' },
      ],
    },
    {
      id: 'pm.land.hansei',
      gist: 'Hansei is honest reflection on what you could have done better, even after success; a learning point counts only when it changes something lasting.',
      title: 'Reflecting: hansei and the after-action review',
      pre: [
        {
          q: 'The project nearly reached its goal and the client is satisfied. The sponsor wants to close without a review. What still belongs to it according to hansei?',
          options: [
            'Nothing more, because reflecting is for projects that failed',
            'Honestly looking at what could have been better, even if it went well',
            'A party with the team to celebrate the result and thank everyone',
            'A satisfaction survey with the client to prove the success',
          ],
          answer: 'Honestly looking at what could have been better, even if it went well',
          why: 'Hansei is reflection on your own shortcomings, especially after a success. A party or satisfaction survey celebrates or proves, but teaches nothing.',
        },
      ],
      parts: [
        {
          id: 'aar',
          title: 'Four questions afterwards',
          teach: [
            'A project nearly reaches its goal and the client is satisfied. Still, looking at what could have been better is hansei, Japanese for reflection. It is honestly looking at what you yourself could have done better, even when it went well. In The Toyota Way (2004) Jeffrey Liker describes it as a core of a learning organisation, next to kaizen. At Toyota it is often said that “no problem” is itself a problem.',
            'A practical form is the after-action review, developed by the US Army. Four questions, worded a little differently from guide to guide: What was supposed to happen? What actually happened? Why was there a difference? What do we keep and what do we do differently? A rule of thumb from guides based on army practice, not a fixed norm: spend most of the time on the last question, often 50%. The first two questions get 25% together, the third also 25%.',
          ],
          why: [
            'Whoever investigates nothing after a success doesn’t learn why it went well, and misses the small problems that were there anyway. That is why reflection belongs with a good result too.',
            'The gap between plan and reality shows where you can learn, but only the last question changes anything. That is why it gets the most time.',
          ],
          simpler: [
            'Think of a rowing crew that wins a race but still looks back at the times afterwards. Even in a won race things went wrong that the opponent can still use. Whoever does not look, does not notice.',
            'Think of a captain who goes through the logbook after a crossing. What was the route, what was actually sailed, why does it not match, and what do we do differently next trip? Most of the time goes to that last one.',
          ],
          pictures: [{ id: 'pm.land.hansei.review', alt: 'The four questions of an after-action review, in order.' }],
          ask: ['r0', 'c0'],
        },
        {
          id: 'a3',
          title: 'Reflection in the A3',
          teach: [
            'In Lean you often record the story in an A3 report: the problem, the cause, the countermeasures and the result on one A3 sheet. The last boxes, the check and the follow-up, are the place for reflection: what worked, what didn’t, and what it means for next time. That way reflection isn’t a loose chat but the last part of PDCA (plan, do, check, act): the A of Act.',
          ],
          why: [
            'Reflection belongs with Check and Act: seeing what the plan delivered and what you change because of it. On a separate sheet it comes loose from the story and is no longer read.',
          ],
          simpler: [
            'Think of a travel guide where you write at the bottom of each page what you would do differently next time. That way it is there when you travel again. On a loose note you lose it.',
          ],
          ask: ['r2'],
        },
        {
          id: 'line',
          title: 'Reflecting on the floor',
          teach: [
            'Hansei only lasts when the line owns it. The army holds short reviews straight after each exercise, with the people who were there. Do the same on the floor: fifteen minutes at the board after a changeover trial, a line stop or the first week of a new standard, led by the team leader.',
          ],
          why: [
            'Straight after an event memory is fresh and the people who were there know what really happened. A short meeting on the floor makes looking back a habit of the line.',
          ],
          simpler: [
            'Think of a photographer who looks through the pictures with their assistant straight after the shoot. Everything is still fresh. If they wait until the shoot is long behind them, nobody remembers why that one picture failed.',
          ],
          ask: ['r3'],
        },
        {
          id: 'point',
          title: 'A learning point that lasts',
          teach: [
            'A learning point counts when it changes something that stays: the standard, the checklist, the training timetable. And it has an owner. What often goes wrong: the review becomes a round of compliments, or a list of twenty learning points nobody reads again. Or only the project team reflects, without the line, who know the difference best.',
            'Experts argue whether to review a success as thoroughly as a failure. Whoever takes hansei seriously says yes. Sharp question for the team: “If we did this project again tomorrow, what would we change first?”',
          ],
          why: [
            'An intention without an owner or a place in the standard disappears once it gets busy. Only what changes in the way of working itself stays standing after the next rush.',
            'Whoever only discusses failures learns only after damage, and a success holds just as much to learn. A question about what you would do differently yourself makes the subject safe.',
          ],
          simpler: [
            'Think of New Year’s resolutions. Without a place in your diary and someone who holds you to them, they are soon forgotten. An appointment with a date stays.',
            'Think of a meeting in which the boss is the first to say what they would have done differently. After that the rest dare to be honest too. If only the others may say what went wrong, everyone goes quiet.',
          ],
          example: {
            kind: 'faded',
            text: 'At a grid operator you close the readiness check project in the North region: a checklist with which planners check beforehand whether a job can really go ahead. Target: the share of cancelled jobs from 20% to 8%. Result: 10%. The client is happy. Two things went differently from plan: the work preparers only came on board after they were allowed to revise the checklist themselves, which cost six weeks; and in the summer it slipped back for a while because the stand-in planners hadn’t been trained.\n\nYou run a one-hour after-action review with the planning team leader, two work preparers and the sponsor.',
            ask: 'Go through the four questions: what would you expect to hear for each, and which learning points do you take away?',
            reveal: 'What was supposed to happen: 8% cancelled jobs, with the check in use by week 6. What actually happened: 10%, and the check only settled into the work by week 12. Why: the work preparers were involved too late, and stand-ins weren’t in the training plan.\n\nWhat differently, half the hour: on the next project the people who do the work co-design the checklist from week 1; and stand-ins and holiday staff are in the training timetable by default. Each learning point gets an owner: the first you, the second the planning team leader. And you start yourself: “I should have gone to the work preparers sooner.”',
          },
          ask: ['r1', 'c1'],
        },
      ],
      said: 'What you hear in projects: “We nearly hit the target, everyone’s happy. Why would we still review it?”',
      recall: [
        {
          q: 'In an after-action review someone says: “It was because the replacements were not trained.” Which question of the review does that remark belong to?',
          options: ['What was supposed to happen?', 'What actually happened?', 'What do we keep and what do we do differently?', 'Why was there a difference?'],
          answer: 'Why was there a difference?',
          why: 'First the plan, then reality, then why they differ, and finally what you do differently. The remark explains a difference; the improvement belongs to the fourth question.',
        },
        {
          q: 'After a project the review produces four proposals. Which learning point is the most usable?',
          options: [
            '“The measuring sheet goes in as the first line of the changeover checklist; owner: the team leader”',
            '“Communication with the shop floor must really be a lot better next time”',
            '“We must involve the people in the change a lot earlier on”',
            '“Everyone must feel a stronger ownership of the result itself”',
          ],
          answer: '“The measuring sheet goes in as the first line of the changeover checklist; owner: the team leader”',
          why: 'Concrete, doable and with an owner. The other three are true, but too vague to change anything in the standard, the checklist or the timetable.',
        },
        {
          q: 'You are writing the project’s A3 report and are at the reflection on what worked and what did not. In which boxes do you put it?',
          options: [
            'At the top, with the description of the problem and the goal',
            'In the middle, with the analysis of the cause and the whys',
            'In the boxes for the check and the follow-up, at the end',
            'On a separate sheet that goes with the A3 but is not on it',
          ],
          answer: 'In the boxes for the check and the follow-up, at the end',
          why: 'Reflection belongs to the Check and Act of PDCA: what worked, what did not, and what it means for next time. On a separate sheet it comes loose from the story.',
        },
        {
          q: 'After a two-hour line stop the team leader wants to hold an after-action review. When and with whom does the team get the most out of it?',
          options: [
            'Once a year, in one big review with the departments together',
            'Straight after the line stop, with the people who were there',
            'At the end of the project, led by the consultant',
            'As soon as the monthly report after the line stop shows a red KPI figure',
          ],
          answer: 'Straight after the line stop, with the people who were there',
          why: 'Memory is still fresh and whoever was there knows what really happened. Short reviews after an event make reflection a habit of the line.',
        },
      ],
      practice: [
        {
          q: 'You lead an after-action review after a failed trial. Match each remark to the question it belongs to.',
          kind: 'match',
          pairs: [
            ['We wanted to do the changeover in 30 minutes', 'What was supposed to happen?'],
            ['It took 70 minutes', 'What actually happened?'],
            ['The cart wasn’t ready, so we looked for material', 'Why was there a difference?'],
            ['From now on the cart is on the checklist', 'What do we keep and what do we do differently?'],
          ],
          why: 'The four questions run from plan to reality, to the reason for the difference, and finally to what you change.',
        },
        {
          q: 'After a line stop the team leader wants to learn. Put the steps of a short review in the right order.',
          kind: 'order',
          items: [
            'Gather at the board with the people who were there',
            'Compare what was supposed to happen with what really happened',
            'Look together for why there was a difference',
            'Put a learning point with an owner into the standard',
          ],
          why: 'First the people who were there, then the gap between plan and reality, then the cause, and only then the improvement that goes into the standard.',
        },
      ],
      situation: {
        scene: 'At a food plant you handed over the new changeover standard two months ago. Yesterday team leader Sandra tried a new cleaning sequence on line 3 that should save 10 minutes; the changeover took 40 minutes longer. The production manager says: “It didn’t work. Back to the old way and move on.”',
        ask: 'How do you use hansei here?',
        model: '“Before we drop it, let’s spend fifteen minutes at the line with Sandra and the two operators who did it: what was supposed to happen, what happened, why the difference, what we try next. A failed trial is cheap if we learn from it. Sandra leads it, not me. I helped plan the trial, so I’ll start with what I missed.”',
        rubric: [
          'Treats the failed trial as something to learn from, not to bury',
          'Proposes a short after-action review at the line with the people who were there',
          'Lets the team leader lead it and owns their own part',
        ],
        pushback: {
          lines: ['“We don’t have time to discuss every failure. The line has to run.”', '“Sandra just shouldn’t have experimented without asking.”'],
          model: '“Fifteen minutes at the board, while the line runs. I don’t want to know who is to blame, but why it took longer; maybe one step was in the wrong order. If we skip this, Sandra stops trying things, and the next idea dies too. What comes out goes into the next trial or into the standard.”',
          rubric: [
            'Acknowledges the time pressure',
            'Steers away from blame towards the cause',
            'Links the review to keeping improvement alive and to the standard',
          ],
        },
      },
      sayIt: 'Explain to a production manager in 60 seconds why a failed trial deserves a short after-action review, and how you run one in fifteen minutes.',
      terms: [
        { term: 'Hansei', def: 'Japanese for reflection: honestly looking at what you could have done better, also after a success.' },
        {
          term: 'After-action review',
          def: 'A short review with four questions: what should have happened, what happened, why the difference, what we do differently.',
        },
        { term: 'A3 report', def: 'A problem-solving story on one A3 sheet: problem, cause, countermeasures, result and follow-up.' },
        { term: 'Learning point', def: 'A concrete agreement on what you will do differently next time, with an owner.' },
      ],
    },
    {
      id: 'pm.land.yokoten',
      gist: 'Yokoten spreads improvements sideways between colleagues, but never copy blindly: explain the why so each line can adapt the solution.',
      title: 'Yokoten: rolling out to other lines',
      pre: [
        {
          q: 'The new changeover approach works on line 1. The director wants the other four lines to do exactly the same next month. What is the biggest risk?',
          options: [
            'That the roll-out costs more time and money than planned',
            'That line 1 loses its lead and the people there lose their motivation',
            'That the solution is copied without the thinking and the local differences',
            'That management can no longer measure the results of line 1 separately',
          ],
          answer: 'That the solution is copied without the thinking and the local differences',
          why: 'What works on one line rarely fits another one to one. Copying without understanding falls over at the first difference.',
        },
      ],
      parts: [
        {
          id: 'copy',
          title: 'Copy and improve',
          teach: [
            'Line 1 has a changeover method that works. How do you get it to lines 2, 3 and 4? Yokoten is a Japanese word the Lean Enterprise Institute describes as spreading ideas and improvements horizontally across a company. Horizontally means: from line to line and site to site, between peers, not only from the top down. At Toyota it mainly means teams going to look at each other.',
            'Lean writers stress: copy and improve, not cut and paste. The other line takes over the thinking, such as why the changeover was split into steps, and adapts the solution to its own machines, products and people. That is why a roll-out by e-mail with a slide deck and a template rarely works. People must see it, understand why it works, and adapt it themselves.',
          ],
          why: [
            'An idea that only comes from above misses what colleagues can learn from each other. Whoever sees with their own eyes how someone else solved it understands it better.',
            'Each line has different machines, products and people. Whoever only copies the execution misses what doesn’t fit their own line, and whoever understands the thinking can adapt it.',
          ],
          simpler: [
            'Think of a painter who learns a technique from a colleague in another city. They go and watch how that colleague applies the paint instead of reading a description. At home they adapt it to their own walls.',
            'Think of a friend who shows you how they water their plants. You do not just copy the watering, but also why they give the cactus so little. Then you can make it work with your own plants.',
          ],
          ask: ['r0', 'r3', 'c0'],
        },
        {
          id: 'model',
          title: 'A stable model line first',
          teach: [
            'A strong approach is the model line: one line where the new way runs fully and stably, as an example and a place to learn. Team leaders from other lines spend a few days there, and the model line’s team leader helps with the first steps on their line. Only roll out once the model line is stable: a few months of good results, without the consultant stepping in. Otherwise you spread a half-working process.',
          ],
          why: [
            'What still depends on the consultant falls over as soon as they are gone. A few good weeks say little, so you check whether it holds for months without help.',
          ],
          simpler: [
            'Think of a trial restaurant where the new kitchen runs for a while first. Only when it runs stably without the chef who devised it can you show it to the other branches. A kitchen that leans on one person works nowhere else.',
          ],
          ask: ['r1'],
        },
        {
          id: 'ready',
          title: 'Ready for roll-out?',
          teach: [
            'Check each line’s roll-out readiness: is there a local owner, is there a baseline, are the differences from the model line known, and has time been freed for training? If one of the four is missing, better to wait a month. Plan the roll-out in waves, one or two lines at a time. What the first wave learns makes the next one faster.',
            'What often goes wrong: management wants speed and rolls out everywhere at once, with a project team that demonstrates it everywhere. Six months later it only runs on the model line. Experts argue about pace. Some say a fast roll-out builds momentum; others say yokoten looks slow but sticks better because each line learns it itself. Sharp question for each new line: “What do you do differently from the model line, and why?”',
          ],
          why: [
            'Without a local owner, baseline and time nobody knows whether it works on the new line or who steers it. Each wave learns what the next needs to know, so the next goes faster.',
            'A project team that is everywhere cannot stay everywhere, and afterwards the line falls back. Only what a line has learned itself stays standing without the roll-out.',
          ],
          simpler: [
            'Think of a fibre-optic roll-out through several districts. If nobody in a district knows where the cables should go, the trenches stay open. Better one district at a time, learning what went wrong.',
            'Think of a guide who wants to walk through the museum with all groups at the same time. Once they leave, no group knows the way. Let each group discover the route themselves, and they remember it longer.',
          ],
          example: {
            kind: 'faded',
            text: 'At a grid operator the readiness check has worked well in the North region for five months: a checklist with which planners check beforehand whether a job can really go ahead. The share of cancelled jobs went from 20% to 10% and stays stable, without you. The director wants it “in all four other regions next month”. In South there is already a team leader who wants the check; in East and West nobody knows about it yet; the Central region has just got a new planning system and is behind with its work.',
            ask: 'How would you set up the roll-out, and what do you tell the director?',
            reveal: 'North is the model line: stable and without a consultant. Check readiness per region. South is ready: a local owner, and the baseline can be done this month. East and West: first an owner and a baseline. Central: wait until the new system is stable.\n\nWave 1: South. Their team leader and two work preparers spend three days in North and adapt the checklist to their own jobs. Wave 2: East and West, with North and South as examples. Wave 3: Central. To the director: “In two months South runs and two more start. That way it sticks, instead of half-working everywhere.”',
          },
          ask: ['r2', 'c1'],
        },
      ],
      said: 'What you hear in projects: “It works in North. Just send that checklist to the other regions and we’re done.”',
      recall: [
        {
          q: 'Region South wants to take over the readiness check from North. The planner says: “Then we simply send their sheet.” What do Lean people mean by “copy and improve”?',
          options: [
            'Take over North’s checklist as it is, so the regions share one way of working',
            'Take over the thinking behind it and adapt the checklist to your own jobs',
            'Improve the checklist on the model line first and then send it to South',
            'Take North as the norm and hold South to account if the figures lag',
          ],
          answer: 'Take over the thinking behind it and adapt the checklist to your own jobs',
          why: 'Each line is different; whoever understands the why can adapt the solution well. Improving the model line first is sensible, but it is not what “copy and improve” means.',
        },
        {
          q: 'The director wants to roll out from line 1 next quarter, which has had green figures for two weeks. When is line 1 ready as a model line?',
          options: [
            'Once the first good weeks are over and the figures stay green',
            'When management has seen the results in a presentation',
            'When the standardised work is written down and signed by the team leaders',
            'When it has run stably for months without the consultant stepping in',
          ],
          answer: 'When it has run stably for months without the consultant stepping in',
          why: 'Spreading a half-working process produces a half-working process everywhere. Two good weeks with you there say nothing about what stays.',
        },
        {
          kind: 'best',
          q: 'Region East wants to join the readiness check but has no local owner. What is the best approach?',
          options: [
            'First arrange an owner; until then the roll-out waits there',
            'Start anyway; the owner will appear by themselves once it works',
            'Make the team leader of the model line owner for the time being',
            'Let the project team run it there until someone is found',
          ],
          answer: 'First arrange an owner; until then the roll-out waits there',
          close: 'Make the team leader of the model line owner for the time being',
          why: 'Without a local owner it falls over as soon as the project team leaves. The team leader of the model line (runner-up) wins when that is explicitly temporary, with an end date and a named local successor; otherwise they stay on loan.',
        },
        {
          q: 'The director proposes asking a central department to collect the improvements. According to the Lean Enterprise Institute, what is the core of yokoten?',
          options: [
            'A central department that approves and prescribes improvements',
            'A yearly contest in which lines present their best improvement',
            'A database in which the company’s improvement projects are stored',
            'Spreading improvements horizontally, between lines and sites',
          ],
          answer: 'Spreading improvements horizontally, between lines and sites',
          why: 'Yokoten goes sideways, between colleagues, not through a central prescriber. A database or contest can help, but does not teach anyone how another line did it.',
        },
      ],
      practice: [
        {
          q: 'You explain yokoten to a director. Match each description to the term.',
          kind: 'match',
          pairs: [
            ['Taking over the thinking behind a solution and adapting it to your own line', 'Copy and improve'],
            ['A line where the new way runs stably, as an example', 'Model line'],
            ['A local owner, a baseline and time for training', 'Roll-out readiness'],
          ],
          why: 'Copy and improve is about the thinking, the model line is the stable example, and roll-out readiness says whether a line is ready to join.',
        },
        {
          q: 'The check runs stably on line 1. Put the steps to bring it to a next line in the right order.',
          kind: 'order',
          items: [
            'Check whether the new line is ready: owner, baseline, known differences and time',
            'Have the team leader spend a few days on the model line',
            'Let the line adapt the solution to its own machines and products',
            'Learn from this wave and plan the next one',
          ],
          why: 'First readiness, then seeing it on the model line, then adapting it to their own line, and only after that the next wave.',
        },
      ],
      situation: {
        scene: 'At a packaging company with three sites, your project made stop registration and the start-of-shift meeting land well at one site. The operations director asks you to do the other two sites “in six weeks”, with the same project team.',
        ask: 'What do you propose?',
        model: '“I’d like to spread it, and it runs stably here. But if our team demonstrates it everywhere in six weeks, it will soon only run here. My proposal: per site first an owner and a baseline, then their team leaders spend three days with us, and the team leaders from here help with the start. One site at a time; the second goes faster than the first.”',
        rubric: [
          'Supports the goal of spreading it',
          'Explains why the project team should not demonstrate it everywhere',
          'Proposes a roll-out in waves with owner, baseline and spending time on the model',
        ],
        pushback: {
          lines: ['“Six weeks is what management has promised head office.”', '“You’ve already worked it all out here. Why should they reinvent the wheel?”'],
          model: '“They don’t have to reinvent the wheel; they take over the thinking and adapt it to their lines. On the six weeks: in six weeks the first site can be live, with a plan for the second. You can show head office that, and it will last.”',
          rubric: [
            'Acknowledges the promise to head office',
            'Explains the difference between copying and learning it yourself',
            'Gives a realistic alternative within the six weeks',
          ],
        },
      },
      sayIt: 'Explain to an operations director in 60 seconds why you don’t roll out an improvement by e-mail, and what yokoten does differently.',
      terms: [
        { term: 'Yokoten', def: 'Japanese for spreading ideas and improvements horizontally, between lines and sites.' },
        { term: 'Copy and improve', def: 'Taking over the thinking behind a solution and adapting the solution to your own situation.' },
        { term: 'Model line', def: 'One line where the new way runs fully and stably, as an example and place to learn for other lines.' },
        { term: 'Roll-out readiness', def: 'Whether a line is ready to join: a local owner, a baseline, known differences and time for training.' },
      ],
    },
  ],
};
