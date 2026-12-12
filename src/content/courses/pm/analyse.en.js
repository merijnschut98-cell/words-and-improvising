// pm.analyse (EN): Analyse, the A of DMAIC: from symptom to cause, pareto and stratification, testing causes with data, and waste, flow and the constraint.
export default {
  "lessons": [
    {
      "id": "pm.analyse.funnel",
      "gist": "Analyse narrows many possible causes to a few likely ones and then to verified root causes, using the data from Measure.",
      "title": "The Analyse funnel",
      "pre": [
        {
          "q": "Measure showed that 3.6 of the 9 days of a connection request are waiting in the hand-off to design. In a session the team comes up with 30 possible reasons. What is the purpose of the Analyse phase now?",
          "options": [
            "To put the 30 reasons in the charter so that Define and Analyse say the same",
            "To sort the 30 reasons by popularity and design solutions for the three favourites",
            "To repeat the baseline with a bigger sample so that the 3.6 days can be signed off",
            "To use data to narrow the 30 possible causes to the few that really cause the wait"
          ],
          "answer": "To use data to narrow the 30 possible causes to the few that really cause the wait",
          "why": "Analyse uses data to find the why. Solutions belong to Improve, popularity is no evidence, and the baseline and the charter are already done."
        }
      ],
      "parts": [
        {
          "id": "phase",
          "title": "What Analyse does",
          "teach": [
            "A connection request takes nine days, and 3.6 of them sit idle in the hand-off to design. That is measured. Now the team wants to know why. In a session thirty possible reasons come up. Which one is right? Finding out is Analyse, the third phase of DMAIC: Define, Measure, Analyse, Improve, Control.",
            "The result is a short list of verified root causes. A root cause is the deepest cause you can still act on. The sponsor (the manager who pays for the project) and the process owner (the manager of the process) accept the list at the tollgate, the moment when it is decided whether the project goes on. Without that list, Improve starts from a hunch."
          ],
          "why": [
            "A reason can sound logical and still not be the cause. Only the data from Measure show which of the thirty reasons fits the waiting that was measured.",
            "Improve builds a fix on a cause. If the cause is wrong, the fix does not work and the money is gone. That is why the sponsor first signs for causes that are proven."
          ],
          "simpler": [
            "Think of a doctor with a patient who has a headache. There are thirty possible explanations. They first examine what the symptoms show and only then prescribe something. Analyse is that examination, before the treatment.",
            "Think of a builder who sees water in the house. If they lay new roof tiles at once, they may repair a roof that never leaked while the leak was at the drain. First find the leak, then repair."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "funnel",
          "title": "The funnel",
          "teach": [
            "Think of a funnel with three layers. At the top are the possible causes: everything the team thinks of, without judging. In the middle are the likely causes: they stay because the data from Measure point at them, for example at the step where the waiting sits. At the bottom are the verified causes: for these you showed that the effect follows the cause.",
            "An example: “design is understaffed” is on the list. The data point at design, because that is where work waits longest. That makes it likely. It is verified only when it turns out that the wait grows when the queue grows. A countermeasure, such as hiring people, is what you do about a cause. You choose it afterwards, in Improve."
          ],
          "why": [
            "Data rule out causes before you spend time on them. So of thirty possible causes, a few remain that you really test.",
            "That the waiting sits at a place does not prove that the cause you suspect there creates the waiting. Something else can be going on at the same place."
          ],
          "simpler": [
            "Think of a job application round. Many people send a letter. A check of the CVs keeps a few, and only a trial day, where someone really does the work, shows who gets the job.",
            "Think of a fire fighter who sees smoke from one house. That house is suspect, but only when they find the fire there do they know for sure. Only then do they choose what to put it out with."
          ],
          "ask": [
            "r0",
            "c1"
          ]
        },
        {
          "id": "fishbone",
          "title": "The fishbone diagram",
          "teach": [
            "How do you fill the top of the funnel? With a fishbone diagram (Ishikawa). The problem sits in the head of a fish, the possible causes sit on bones, by category. The diagram organises ideas. It does not say which idea is true.",
            "Which categories do you pick? For production, the 6M: man, machine, method, material, measurement and mother nature. For services, such as an office that handles requests, people, policies, procedures and place work better. Policies are the organisation’s rules, procedures the fixed ways of working, place the location and route of the work."
          ],
          "why": [
            "A blank sheet invites the first idea that comes up. The bones make the team think per category, so fewer causes are forgotten.",
            "A factory and an office go wrong in different places. Categories that fit the work send the team to the corners where something can really be hiding."
          ],
          "simpler": [
            "Think of a shopping list that you sort by supermarket aisle. Without the sorting you forget the dairy, with it you walk past every aisle. The sorting does not say what you buy, only where you did not look yet.",
            "Think of a mover who labels boxes by room. The rooms of an office differ from those of a factory. So you pick the sorting that fits the building, not the one you happen to know."
          ],
          "pictures": [
            {
              "id": "pm.analyse.funnel.tree",
              "alt": "Tree with the problem, the waiting before design, and four fishbone headings, each with one possible cause: people, policies, procedures and place."
            }
          ],
          "example": {
            "kind": "worked",
            "text": "The team looks for the cause of the 3.6 days of waiting before design. A fishbone with four service headings gets, among others: people: two vacancies in design; policies: large projects go first; procedures: forms are typed again; place: files go by courier to the second office. These are possible causes.\n\nThe data from Measure show that 30% of the requests reach design incomplete and that the queue grows after a full week. Those two stay as likely. The team tests them in the next lessons; only when the data confirm it is a cause verified."
          },
          "ask": [
            "r1"
          ]
        },
        {
          "id": "whys",
          "title": "5 why",
          "teach": [
            "A printer gives an error. Why? The paper is stuck. Why? The roller is dirty. Why? Nobody cleans it. That is how 5 why works: after each answer you ask why again, until you reach a cause you can act on. Ohno used it at Toyota.",
            "Five is a rule of thumb, not a law. The method works well for one chain of cause and effect, such as a broken part. In a process problem several causes often work together, and then one chain is too narrow. The answer also depends on who asks the questions."
          ],
          "why": [
            "Each answer is itself the effect of something else. By going on asking you walk the chain back from what you see to what causes it, until you reach something you can change.",
            "A chain follows the first answer the asker thinks of, so another asker walks another path. And a chain has one path, while a process can have several."
          ],
          "simpler": [
            "Think of a child who asks “why?” after every answer. Each answer turns out to be an effect itself. You dig on until you reach the place where you can change something.",
            "Think of a river that you follow upstream to its source. If the river has several tributaries, one path does not bring you to all of them. A process with several causes at once is such a river."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        }
      ],
      "said": "What you hear on projects: “We know the cause, let us fix it right away.”",
      "recall": [
        {
          "q": "A team puts “design is understaffed” on the fishbone. The data from Measure show the longest wait before design, but nobody has tested whether staffing explains it. Where is this cause now in the funnel?",
          "options": [
            "Verified: the longest wait sits before design, so the cause is established and can be acted on",
            "Likely: the data point at it, but that it causes the wait is not yet shown",
            "Root cause: it is the deepest cause the team can act on",
            "Countermeasure: the team can hire people for it right away"
          ],
          "answer": "Likely: the data point at it, but that it causes the wait is not yet shown",
          "why": "The data from Measure turn a possible cause into a likely one. It is verified only when you have shown that the effect follows the cause."
        },
        {
          "q": "You build a fishbone for late requests at a grid operator’s office. Which headings fit a service best?",
          "options": [
            "People, policies, procedures and place",
            "Problem, cause, effect and solution, as on an A3",
            "Man, machine, method, material, measurement and mother nature, the 6M of production",
            "Define, Measure, Analyse, Improve and Control, the phases of the project"
          ],
          "answer": "People, policies, procedures and place",
          "why": "For services, people, policies, procedures and place are the usual headings. The 6M belong to production; the phases and the A3 parts are not cause categories."
        },
        {
          "q": "What do you do with the answer to each why question in a 5 why?",
          "options": [
            "You ask why five times and stop at the fifth answer, whatever it is",
            "You ask who is responsible for the answer and note the name next to the cause",
            "You ask why again, until you reach a cause you can act on",
            "You ask what the best solution for the possible cause is and test it in a small pilot"
          ],
          "answer": "You ask why again, until you reach a cause you can act on",
          "why": "The chain stops at a cause you can act on; five is a rule of thumb. Noting names turns the process into a search for blame, and testing solutions comes later."
        },
        {
          "q": "Which description fits a root cause best?",
          "options": [
            "The cause most team members voted for",
            "The cause with the biggest effect, even when nobody can act on it",
            "The first cause the data from Measure point to",
            "The deepest cause you can still act on"
          ],
          "answer": "The deepest cause you can still act on",
          "why": "A root cause is the deepest cause you can act on. Popularity and the first clue say nothing about that; a cause nobody can act on is no handle for Improve."
        }
      ],
      "practice": [
        {
          "q": "You explain to a colleague what Analyse is about. Which things belong to Analyse? Select all that apply.",
          "kind": "all",
          "options": [
            "Putting a countermeasure in place and measuring whether it works",
            "Organising possible causes, for example on a fishbone diagram",
            "Using data to show which causes are likely",
            "Redoing the baseline from Measure with more samples",
            "Narrowing the list to verified root causes that the sponsor accepts"
          ],
          "answers": [
            "Organising possible causes, for example on a fishbone diagram",
            "Using data to show which causes are likely",
            "Narrowing the list to verified root causes that the sponsor accepts"
          ],
          "why": "Analyse organises the possible causes, tests them with data and ends with verified root causes. Putting a countermeasure in place belongs to Improve, and the baseline is already done in Measure."
        },
        {
          "q": "Put the layers of the funnel in order, from top to bottom.",
          "kind": "order",
          "items": [
            "Everything the team can think of, without judging",
            "Causes that the data from Measure point at",
            "Causes for which you showed that the effect follows them",
            "Choosing a countermeasure, in Improve"
          ],
          "why": "The funnel runs from possible to likely to verified. Only then do you choose a countermeasure, and you do that in Improve."
        }
      ],
      "situation": {
        "scene": "You are the project lead at a grid operator. The Measure tollgate is passed. The team lead says: “We know what it is: design is understaffed. Let us hire two people and skip the rest.”",
        "ask": "What do you say?",
        "model": "“That may be so, and it is top of my list. But two people cost two annual salaries and part of the waiting is incomplete requests. Give me two weeks to test the possible causes against the data from Measure. Then we hire for what we can show, and we need not gamble.”",
        "rubric": [
          "Takes the hunch seriously as a likely cause",
          "Names what being wrong costs (two salaries)",
          "Asks for a short, limited test with data"
        ],
        "pushback": {
          "lines": [
            "“Two weeks is too long. Customers are waiting now.”",
            "“I have worked with this process for twenty years, I know what it is.”"
          ],
          "model": "“Then I start where twenty years of experience and the data agree, which is a quick start. For the customer waiting now I look at a small, reversible measure, without betting on two permanent jobs.”",
          "rubric": [
            "Acknowledges the haste and the experience",
            "Starts where experience and data agree",
            "Proposes a small, reversible step"
          ]
        }
      },
      "sayIt": "Explain to a team lead in 60 seconds why you test possible causes before the team picks a solution.",
      "terms": [
        {
          "term": "Possible cause",
          "def": "Anything the team can think of as a cause, still without data or judgement."
        },
        {
          "term": "Verified cause",
          "def": "A cause for which the data show that the effect follows it."
        },
        {
          "term": "Root cause",
          "def": "The deepest cause you can still act on, so that the problem does not come back."
        },
        {
          "term": "Fishbone",
          "def": "A diagram by Ishikawa that arranges possible causes by category on bones around the problem."
        }
      ]
    },
    {
      "id": "pm.analyse.choose",
      "gist": "From 30 notes to three causes to test: score them in a cause-and-effect matrix, choose the depth and put a time-box around Analyse.",
      "title": "Which causes you will test",
      "pre": [
        {
          "q": "A fishbone session leaves 30 notes on the wall. What is the sensible next step, before you collect any data?",
          "options": [
            "Have the 30 notes tested in parallel so that nothing is missed",
            "Vote with dots, so that the whole team stands behind the three winners and the choice is shared",
            "Group the notes and score each candidate on how strongly it can move the Y, then pick a few",
            "Take the cause the sponsor mentioned first, because ownership counts"
          ],
          "answer": "Group the notes and score each candidate on how strongly it can move the Y, then pick a few",
          "why": "Scoring on effect on the Y makes the choice checkable. Voting measures popularity, testing 30 causes does not fit the time and the sponsor’s pick is not data."
        }
      ],
      "parts": [
        {
          "id": "notes",
          "title": "From thirty notes to candidates",
          "teach": [
            "A fishbone session puts thirty notes on the wall. You cannot test them all. First group the duplicates and remove what is not a cause, such as a solution in disguise (“two more people”). Then you have to choose from what is left.",
            "Voting with dots feels fair, but it measures how popular an idea is and who speaks loudest. It does not measure how strongly a cause can move the outcome you want to improve. In Six Sigma language that outcome is called the Y, here the lead time."
          ],
          "why": [
            "Testing thirty causes takes more time than the team has. Cleaning up first makes the list short enough to choose from.",
            "A vote depends on who is in the room and who persuades. How much a cause moves the outcome has nothing to do with that."
          ],
          "simpler": [
            "Think of a cupboard that is full before you move. You cannot take everything, so first you take out the duplicates and the rubbish. Only then do you see what is worth taking along.",
            "Think of a talent show where the audience votes. The winner is the most popular act, not the best singer. A vote measures how many people like something, not how good it is."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "matrix",
          "title": "The cause-and-effect matrix",
          "teach": [
            "A cause-and-effect matrix is a table that scores each candidate against what the customer cares about. Put those outcomes on top, each with a weight from 1 to 10. Give each candidate a score per outcome for how strongly it can move that outcome: 0 none, 1 weak, 3 medium, 9 strong. Multiply score by weight and add up per candidate. That is its total.",
            "Be honest about what the matrix is: structured opinion. The data from Measure must feed the scores: the step with 3.6 days of waiting scores higher. The matrix chooses what you test; it never proves a cause. Write the reason next to each score so that a critic can check it. A 9 everywhere means nobody thought."
          ],
          "why": [
            "By scoring per outcome and multiplying by the weight, a candidate counts for more when it moves an important outcome strongly.",
            "The scores come from people’s heads, not from a measurement. A reason next to each makes them checkable, so an opinion can be followed up in a way a vote cannot."
          ],
          "simpler": [
            "Think of comparing three cars with a points list. You give points per feature, let the features you care about count heavier and add up. The list helps you choose which to test drive; it does not drive the car for you.",
            "Think of a judge who gives a mark and writes down why. Another judge can check that mark and argue about it. Without the reason it is only a feeling."
          ],
          "pictures": [
            {
              "id": "pm.analyse.choose.matrix",
              "alt": "Table of a cause-and-effect matrix with three candidates, their scores for lead time and complaints and the total."
            }
          ],
          "example": {
            "kind": "worked",
            "text": "The team has three candidates left for requests that are late. Output 1: lead time within 10 working days, weight 10. Output 2: complaints, weight 5.\n\nIncomplete paper forms: 9 on lead time, 3 on complaints: 90 + 15 = 105. Understaffed design team: 9 and 1: 90 + 5 = 95. Wording of the quote template: 1 and 3: 10 + 15 = 25.\n\nThe template drops out. The team tests the forms and the staffing."
          },
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "depth",
          "title": "How deep do you go?",
          "teach": [
            "Not every problem needs a root cause. A batch of invoices went out with the wrong VAT rate and customers are calling in anger. Then you first recall the invoices and call the customers. That is containment. Containment is a temporary action that protects the customer while you are still looking for the cause.",
            "If the cause is clear and the fix cheap and reversible, you do a quick fix and measure whether it works. Look for a root cause when the problem returns or the fix is expensive or hard to undo. So choose by the harm to the customer and what a mistake costs."
          ],
          "why": [
            "A customer who is hurt now cannot wait until the cause is found. That is why protection comes before investigation.",
            "A cheap, reversible fix costs little if it fails, so trying is faster than finding out. An expensive or irreversible fix cannot be undone, so the cause comes first."
          ],
          "simpler": [
            "Think of a leaking tap in your kitchen. First you put a bucket down and shut the main valve, so the water does no more damage. Only then do you work out why it leaks.",
            "Think of a light bulb that blows. Screwing in a new one is cheap and you see at once whether it helps. If it keeps blowing, you look for the cause in the fitting or the wiring."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "timebox",
          "title": "Containment and the time-box",
          "teach": [
            "Containment is not a cure: the cause stays, and the symptom stays away only as long as the action is there. So write down what is temporary and who removes it again.",
            "Also set a time-box: a time limit for Analyse agreed in advance, for example three weeks, so that it does not run for months. Inside the box you test the top candidates of the matrix and keep the rest on a list, in case the top disappoints."
          ],
          "why": [
            "A temporary action hides the symptom without removing the cause. If it is forgotten, the problem looks solved while it is only covered up.",
            "Without a limit there is always one more candidate worth testing. A box forces a choice, and the list keeps the rest within reach."
          ],
          "simpler": [
            "Think of a plaster on a wound that is infected. The plaster hides the sight, but the infection goes on. You have to know it is only a plaster, and who takes it off again.",
            "Think of an exam with a fixed time. You answer the questions that earn the most first and leave the rest. Without a clock you would go on forever with the last detail."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        }
      ],
      "said": "What you hear on projects: “Let us just vote, then we know what the team thinks.”",
      "recall": [
        {
          "q": "Two outputs: lead time (weight 10) and complaints (weight 5). A candidate scores 3 on lead time and 9 on complaints. What is its total?",
          "number": 75,
          "tolerance": 0.5,
          "unit": "",
          "why": "3 × 10 + 9 × 5 = 30 + 45 = 75. You multiply the score by the weight per output and then add up.",
          "hint": "Multiply per output and add up."
        },
        {
          "q": "After the fishbone session the team votes with three dots each. The design manager’s cause gets the most dots. What does that vote tell you?",
          "options": [
            "How popular each cause is in the room; it does not say how strongly it moves the Y",
            "Which causes the team can remove first, since the owner voted too and has the most say",
            "That it is a root cause, since the team is closest to the work",
            "Which cause the data from Measure support most strongly"
          ],
          "answer": "How popular each cause is in the room; it does not say how strongly it moves the Y",
          "why": "A vote measures popularity and influence in the room. Whether a cause moves the Y comes from scores with reasons and later from data."
        },
        {
          "q": "A batch of 40 quotes went out with the wrong tariff and customers are calling in anger. The root cause is still unclear. What do you do first?",
          "options": [
            "Hold a fishbone session, so that the fix is right the first time",
            "Recall the 40 quotes, call the customers and then look for the cause",
            "Change the tariff table and measure for a month whether the complaints fall",
            "Fill in the matrix with the 30 candidates and test the best three"
          ],
          "answer": "Recall the 40 quotes, call the customers and then look for the cause",
          "why": "The customer is hurt now, so contain first. Changing the table can follow as a quick fix, and a session or matrix comes only once the customer is protected."
        },
        {
          "q": "You have three weeks for Analyse. After grouping, 12 candidates remain, with totals of 105, 95, 60, 45, 30 and the rest below 20. What do you do?",
          "options": [
            "Test the 12, because a low score can be a surprise",
            "Test the 105 and leave the rest, because the ranking decides and that saves the whole group time",
            "Test the top three or four inside the time-box and keep the rest on a list",
            "Extend the time-box until the last candidate has been tested"
          ],
          "answer": "Test the top three or four inside the time-box and keep the rest on a list",
          "why": "A time-box forces a choice: you test the top and keep the rest on the list in case the top disappoints. Testing everything or stretching the box makes Analyse endless, and one candidate is too narrow."
        }
      ],
      "practice": [
        {
          "q": "You use a cause-and-effect matrix with your team. What is true of it? Select all that apply.",
          "kind": "all",
          "options": [
            "A high total proves that the cause is real",
            "A score has a reason next to it, so a critic can check it",
            "The weight says how strongly a cause moves the outcome",
            "The data from Measure help to give the scores",
            "The matrix chooses which causes you will test"
          ],
          "answers": [
            "A score has a reason next to it, so a critic can check it",
            "The data from Measure help to give the scores",
            "The matrix chooses which causes you will test"
          ],
          "why": "The matrix is structured opinion: scores with reasons, fed by data, to choose what you test. A high score proves nothing, and the weight belongs to the outcome, not to the cause."
        },
        {
          "q": "Put the steps in a sensible order, from first to last.",
          "kind": "order",
          "items": [
            "Group duplicates and remove solutions in disguise",
            "Score the candidates in the matrix, with a reason per score",
            "Pick the top three or four",
            "Test those candidates with data, inside the time-box"
          ],
          "why": "First you make the list short, then you score, then you pick the top and only then you test with data, within the agreed time."
        }
      ],
      "situation": {
        "scene": "The team has a fishbone with 30 notes. After the session the sponsor wants to choose three causes right away: “Let the team vote, that gives support.” You have three weeks for Analyse.",
        "ask": "What do you propose?",
        "model": "“A vote gives support, but it does not say which cause hits the lead time hardest. Let me group the notes and score them with the team on lead time and complaints, with a reason per score. Then the three candidates are there tomorrow and everyone can see why.”",
        "rubric": [
          "Acknowledges the support a vote gives",
          "Says what a vote does not show",
          "Offers scoring with reasons in a short time"
        ],
        "pushback": {
          "lines": [
            "“A matrix is only opinions as well. What is the difference with voting?”",
            "“We have only three weeks. Let us just tackle the first one.”"
          ],
          "model": "“True, they remain opinions. The difference is that every score has a reason you can check and that the data from Measure are in it. Three weeks are enough if we pick three causes, and the first one that comes to mind is surely tested too.”",
          "rubric": [
            "Admits that they remain opinions",
            "Names the difference: a reason per score and data",
            "Keeps the time-box achievable"
          ]
        }
      },
      "sayIt": "Explain in 60 seconds how you get from 30 notes on a fishbone to three causes to test, and why voting is not enough.",
      "terms": [
        {
          "term": "Cause-and-effect matrix",
          "def": "A table that scores each candidate cause on how strongly it moves the outputs, with a weight per output."
        },
        {
          "term": "Containment",
          "def": "A temporary action that protects the customer while the cause is still being sought."
        },
        {
          "term": "Time-box",
          "def": "An agreed time limit for a step, so that Analyse does not run on endlessly."
        }
      ]
    },
    {
      "id": "pm.analyse.delivery",
      "gist": "In a delivery project Analyse means risks, dependencies and a fit-gap, light but separate, with a tollgate that signs for them.",
      "title": "Analysing in a delivery project",
      "pre": [
        {
          "q": "A plant manager is moving a production line to a new hall and says: “There is nothing to analyse, it is not a problem.” What is Analyse in such a delivery project?",
          "options": [
            "Judging what can stop the move and where the new set-up does not fit the current process",
            "Using a fishbone to look for the cause of the loss of output on the old line",
            "Writing out the move-day schedule to the hour and having it approved",
            "Making a new baseline of the output on the new line after the move"
          ],
          "answer": "Judging what can stop the move and where the new set-up does not fit the current process",
          "why": "In delivery, Analyse examines risks, dependencies and the fit between new and current. A cause search belongs to an improvement project, the schedule to Improve and a baseline afterwards to Control."
        }
      ],
      "parts": [
        {
          "id": "light",
          "title": "Analyse in a delivery project",
          "teach": [
            "A factory moves a production line to a new hall. That does not improve a running process: it is a delivery project, putting something new in place and taking it into use. A new ERP system (the system for planning and administration) or a new substation is such a project. It walks the same five DMAIC phases.",
            "Analyse stays light and asks a different question. Not “why does the process fail?”, but “what can stop us from delivering, and where does the new solution not fit the work it must carry?”. Light means shorter, not absent."
          ],
          "why": [
            "In a delivery there is no running loss to explain. What goes wrong sits in what still has to happen: things that block and parts that do not fit.",
            "In a delivery the price of a mistake lands at go-live, when people must work with it the next day. A short check beforehand finds blockers while they are still cheap to move."
          ],
          "simpler": [
            "Think of moving to a new house. You do not work out why the old house is broken. You look at what could hold up the move and whether your sofa fits through the door.",
            "Think of a short inspection before you buy a car. It costs little time and afterwards you know what can go wrong. Skip it and you find out on the road."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "risks",
          "title": "Risks and dependencies",
          "teach": [
            "A risk is something that can go wrong. You score it as probability times impact, both on a scale of 1 to 5. A probability of 2 and an impact of 5 gives 10. The higher the number, the sooner it gets attention. The top ones get an owner and an action.",
            "Dependencies are things that must be ready before something else can start: an interface the supplier builds, a permit, the data migration (moving data to the new system). Find the chain that sets the date. That is where the real risk of delay sits."
          ],
          "why": [
            "A large probability with a small impact and a small probability with a large impact are both less bad than both large. Multiplying gives that order.",
            "A task that has to wait for another slips along when that other one runs late. The longest chain of waiting therefore decides when you are done."
          ],
          "simpler": [
            "Think of a wedding. Rain on the day itself is a small chance with a big impact, a drunk uncle a big chance with a small impact. You arrange a tent for the first, because it weighs more.",
            "Think of a row of dominoes. One stone can fall only when the one before it falls. The total time depends on the long row, not on a stone at the side."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "fitgap",
          "title": "Fit-gap",
          "teach": [
            "In a fit-gap you lay the new solution next to the requirements and the current process from Measure. Each requirement fits as delivered, fits after a change, or does not fit. That last one is the gap. Say 30 of 40 requirements fit as delivered: that is 75%. The other ten need a decision.",
            "The usual choices for a gap: configure the solution, change the way people work, have custom work built, accept the gap with a workaround or drop the requirement with the sponsor’s consent. Custom work is the costliest, because it must be built, tested and maintained."
          ],
          "why": [
            "A requirement that does not fit only shows up when you lay the solution next to the real work. That is why you compare with the current process and not only with the brochure.",
            "Every choice moves the cost to another place: money, way of working, time or risk. That is why someone must choose, with a date."
          ],
          "simpler": [
            "Think of a new sofa that you lay next to your old sofa and your living room. Most furniture fits, a few pieces after a rearrangement, one does not. For that one you must choose: another sofa, another room or an extra table.",
            "Think of a tailor. A jacket can be fitted with another button, a new lining or a new pattern, and the pattern is the costliest. You choose the cheapest one that solves the problem."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "gate",
          "title": "Light but separate",
          "teach": [
            "A gap needs a decision, not a note. Give each decision an owner and a date. A few days of work, on paper, is enough. At the tollgate (the moment when the sponsor decides whether the project goes on) you ask the sponsor to accept the top risks with owners, the fit-gap with a decision per gap and the conditions for go-live, the day it goes into use.",
            "If the current process itself has a big problem, for instance 20% returns, you include it: otherwise the delivery automates the problem. And if you are designing something entirely new, DMADV (Define, Measure, Analyse, Design, Verify) or a stage-gate fits better than DMAIC."
          ],
          "why": [
            "A note commits nothing, so nobody acts. A decision with an owner and a date turns a gap into a task someone is held to.",
            "A new system copies what the current process does. If there is a fault in it, it moves into the new environment, only faster."
          ],
          "simpler": [
            "Think of a builder who says: “The floor is crooked.” A note on a list does not fix that. Only when someone gets the job, with a date, does the floor get straight.",
            "Think of a mover who also takes the junk from the old rooms. In the new home the junk is still there, only in a new place."
          ],
          "example": {
            "kind": "faded",
            "text": "Family C moves to a new request system in six weeks. The acceptance list has 40 criteria, including those from Measure. After the demo and a workshop with two planners: 31 fit as delivered, 6 fit after configuration or a changed way of working, 3 are not available, among them the second weekly report. There are 120 open requests to migrate, the interface with the planning system comes from the supplier in week 4, and one planner is the only one who knows the postcode rules. The sponsor says: “Analyse is for improvement projects. We have a plan.”",
            "ask": "What do you analyse in that week, and what do you take to the tollgate?",
            "reveal": "In one week you analyse the risks, the dependencies and the fit-gap, light. Fit-gap: 31 of 40 (77.5%) fit. The 6 partial fits each get a decision (configure or working method) with owner and date. The 3 gaps get accept, workaround or a change at the supplier; the planners use the second weekly report every day, so it becomes a go-live condition.\n\nDependencies: the interface in week 4 leaves two weeks to test and is the critical chain; the postcode rules in one head are a key-person risk. Risks, probability times impact: migration of 120 requests 3 × 5 = 15, trained planners 4 × 3 = 12, interface late 2 × 4 = 8. Sponsor and process owner sign the three risks with owners, the decisions per gap and the go-live conditions. A fishbone is not needed here."
          },
          "ask": [
            "r3",
            "c1"
          ]
        }
      ],
      "said": "What you hear on projects: “Analyse is for improvement projects. We are delivering a system.”",
      "recall": [
        {
          "q": "The sponsor of a system cut-over in six weeks finds Analyse unnecessary. The current process has 20% returns. You have one week. What is the best answer?",
          "kind": "best",
          "options": [
            "Plan the training and call it done, since the plan is already agreed",
            "Make a pareto of last quarter’s returns, so that the sponsor sees figures",
            "Look for the root cause of the 20% returns, so that the new system is built on the right fix and not on a mere symptom",
            "Spend the week on risks, dependencies and the fit-gap against the acceptance list and ask for a tollgate on those"
          ],
          "answer": "Spend the week on risks, dependencies and the fit-gap against the acceptance list and ask for a tollgate on those",
          "close": "Look for the root cause of the 20% returns, so that the new system is built on the right fix and not on a mere symptom",
          "why": "For a cut-over, risks, dependencies and the fit-gap are the right work. The returns cause is close and wins if the 20% returns are the reason for the move; the pareto and the training plan do not answer the question."
        },
        {
          "q": "The acceptance list has 40 criteria: 31 fit as delivered, 6 fit after a change and 3 do not. What percentage fits as delivered?",
          "number": 77.5,
          "tolerance": 0.1,
          "unit": "%",
          "why": "31 ÷ 40 = 0.775, so 77.5%. The 6 and the 3 each need a decision; they do not count as “fits”.",
          "hint": "Divide 31 by 40."
        },
        {
          "q": "Risks: migration of 120 requests (probability 3, impact 5), planners not trained (probability 4, impact 3), interface late (probability 2, impact 4). In which order do they get attention?",
          "options": [
            "Training, migration, interface: the highest probability first",
            "Migration (15), training (12), interface (8): probability times impact",
            "Migration, interface, training: the highest impact first",
            "Interface, training, migration: as they stand on the calendar"
          ],
          "answer": "Migration (15), training (12), interface (8): probability times impact",
          "why": "Probability times impact gives 15, 12 and 8. Sorting on probability only or on impact only gives another order and the calendar says nothing about the risk."
        },
        {
          "q": "The second weekly report does not exist in the new system and planners use it daily. What do you take to the tollgate?",
          "options": [
            "A decision with owner and date: a workaround at go-live, a supplier change after",
            "A note on the gap list that the planners know the report is missing",
            "Custom work in the new system now, because the planners use the report daily and the supplier has to build it anyway",
            "Dropping the requirement, because the new system gives better insight anyway"
          ],
          "answer": "A decision with owner and date: a workaround at go-live, a supplier change after",
          "why": "A gap gets a decision with an owner and a date. A note decides nothing, custom work now is the costliest answer and dropping the requirement without the users is not up to the project team."
        }
      ],
      "practice": [
        {
          "q": "Your team puts a new system in place and the sponsor asks what Analyse delivers here. Which things do you put before the tollgate? Select all that apply.",
          "kind": "all",
          "options": [
            "The risks, scored on probability and impact, with an owner for the top",
            "A decision per gap from the fit-gap, with owner and date",
            "The conditions for go-live",
            "A fishbone diagram of the faults in the old process",
            "The dependencies, with the chain that sets the date"
          ],
          "answers": [
            "The risks, scored on probability and impact, with an owner for the top",
            "A decision per gap from the fit-gap, with owner and date",
            "The conditions for go-live",
            "The dependencies, with the chain that sets the date"
          ],
          "why": "In a delivery the sponsor signs for risks, dependencies, decisions per gap and go-live conditions. A fishbone of the old process does not belong in this light Analyse."
        },
        {
          "q": "A colleague uses words from the delivery phase that you do not know. Match each term to its description.",
          "kind": "match",
          "pairs": [
            [
              "Risk",
              "What can go wrong, scored as probability times impact"
            ],
            [
              "Dependency",
              "What must be ready before something else can start"
            ],
            [
              "Fit-gap",
              "The new solution laid next to the requirements and the current process"
            ],
            [
              "Gap",
              "A requirement the new solution does not meet as delivered"
            ]
          ],
          "why": "A risk is something that can go wrong and a dependency is something that must be ready first. Fit-gap is the comparison, and a gap is the requirement that does not fit in it."
        }
      ],
      "situation": {
        "scene": "It is Tuesday. The cut-over of family C is in six weeks. The sponsor says: “Analyse is for improvement projects, write the schedule instead.” The Analyse tollgate is on Friday.",
        "ask": "What do you say?",
        "model": "“I will write the schedule, but it rests on three things we do not know yet: what can stop the cut-over, which requirements the system does not meet and which dependency sets the date. That is three days of work. On Friday I present the top risks, the fit-gap with decisions and the go-live conditions.”",
        "rubric": [
          "Connects the schedule to what is unknown now",
          "Names risks, fit-gap and dependencies",
          "Limits it in days and to the tollgate"
        ],
        "pushback": {
          "lines": [
            "“Three days is too much. The team is already full.”",
            "“If the supplier says it fits, then it fits.”"
          ],
          "model": "“Then we start with one day on the 3 gaps and the interface: those are the things that can break the date. The supplier says what fits in the demo; we have to show it fits our planners. That is an hour per planner.”",
          "rubric": [
            "Starts with the smallest useful part",
            "Separates the demo from the planners’ reality",
            "Gives a feasible effort"
          ]
        }
      },
      "sayIt": "Explain to a sponsor in 60 seconds what Analyse means in a system cut-over and what you ask at the tollgate.",
      "terms": [
        {
          "term": "Fit-gap",
          "def": "The comparison of a new solution with the requirements and the current process: fits, fits after a change, or does not fit."
        },
        {
          "term": "Dependencies",
          "def": "Something that must be ready before something else can start, such as a supplier interface."
        },
        {
          "term": "Delivery project",
          "def": "A project that delivers something new, such as a line move or an ERP roll-out, and does not improve a running process."
        }
      ]
    },
    {
      "id": "pm.analyse.outside",
      "gist": "A verified cause can lie outside your scope; bring it to the sponsor with evidence and options, and look for more than one cause.",
      "title": "Causes outside your scope",
      "pre": [
        {
          "q": "Deming estimated that about 94% of troubles belong to the system and not to the people. What follows for the question who made the error?",
          "options": [
            "You look for the person with most errors, as the other 6% stays with people",
            "You first ask what in the system made the error likely, before you look at the person",
            "You drop the question, since errors are unavoidable in any system",
            "You report the error to the person’s manager so that they can adjust"
          ],
          "answer": "You first ask what in the system made the error likely, before you look at the person",
          "why": "If most troubles belong to the system, a cause is more likely in the system. The 94% is Deming’s estimate, not a measured law; it is a reason to look at the system first."
        }
      ],
      "parts": [
        {
          "id": "system",
          "title": "The system, not the person",
          "teach": [
            "The third request this week has a wrong address. “Human error”, says the design manager. That is not a root cause: the search stops at the person, before you have found anything you can change. Just culture (Dekker) asks something else: what made the error likely? An unclear form, time pressure, a screen that hides a field. Name the condition, not the person.",
            "Deming estimated that about 94% of troubles belong to the system: the rules, set-up and means in which people work, which management owns. About 6% come from special causes. Read that as his judgement, not a measurement. It is a reason to look at the system first. People stop sharing facts when Analyse turns into a hunt for someone to blame."
          ],
          "why": [
            "The same condition makes the same error likely for the next person. If you deal only with the person, the condition stays.",
            "People work inside a system that others set up for them. An error that keeps happening therefore points to that system rather than to the people."
          ],
          "simpler": [
            "Think of a busy crossing where collisions keep happening. You can blame every driver for not paying attention. Or you ask why the signs are missing and who can build a roundabout.",
            "Think of a staircase where someone keeps tripping. Some people call that bad luck, others look at the step that is too narrow. Repairing the step helps everyone who takes the stairs."
          ],
          "ask": [
            "r1",
            "c1"
          ]
        },
        {
          "id": "several",
          "title": "More than one cause",
          "teach": [
            "In the late requests, incomplete forms and too little design capacity are both contributing causes: they work together. Fix one, and the other stays. A 5-why chain ends at “too few planners”, but are requests also late in weeks with full staffing? Then the chain missed at least one cause.",
            "Card (2017) criticised 5 why for exactly that reason: the answer depends on who asks, the chain stops where the asker can act, and causes that work together stay out of sight. Use 5 why for a simple chain, and the fishbone with data for the rest."
          ],
          "why": [
            "A process has more parts that cause delay. Remove one, and the delay from the other parts remains.",
            "A chain shows only one path. If a second path contributes, it is not on the chain, and then the picture is too small."
          ],
          "simpler": [
            "Think of a car that is hard to start. If the battery is weak and the spark plugs are worn, a new battery solves it only half. Only when you know both does it start well again.",
            "Think of a map with only one route. If a second road to the village is also busy, you never see it. So always check whether the map shows more roads."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "outside",
          "title": "A cause outside your scope",
          "teach": [
            "Sometimes the verified cause lies outside what your project may change: with another department, in a policy, or in a decision of the sponsor. Do not hide it and do not surprise the sponsor. Take the evidence to the owner first, in private, with a question: “whose number is this?”.",
            "Then go to the sponsor, before the tollgate, in private. Bring the cause and its size, what lies inside your scope and options with the cost of each: change the scope, ask the owner to act, or accept the limit. Meanwhile keep working on what lies inside your scope. That is how you keep the sponsor."
          ],
          "why": [
            "Someone who hears for the first time in a meeting that their own rule causes costs defends themselves instead of thinking along. In private and beforehand there is room to choose.",
            "Options with costs give the sponsor something to pick from. A reproach gives them only something to reject."
          ],
          "simpler": [
            "Think of a colleague who finds a mistake in your work. If they shout it out in the team meeting, you feel caught. If they come by first with a proposal, you work on the fix together.",
            "Think of a cook who sees an error in the chef’s menu. They do not say it in front of a full room, but discuss it in the kitchen, with an alternative."
          ],
          "example": {
            "kind": "faded",
            "text": "The 3.6 days of waiting before design turn out to come from two causes: 2.5 days from the rule that design picks up requests only on Monday, introduced by the management team, and 1.1 days of queue that grows because of incomplete requests that wait for missing data. The design manager says: “planners enter incomplete data, that is their mistake.” Your scope is the request process of family A. The sponsor is the head of the unit, who introduced the rule two years ago.",
            "ask": "What do you take to the tollgate, and whom do you talk to in which order?",
            "reveal": "Two causes, not one: the Monday rule is 2.5 of the 3.6 days (69%), the queue from incomplete requests 1.1 days (31%). The second lies inside your scope: change the form and the check at intake, so that a request without drawing does not go on. The rule belongs to the sponsor.\n\nOrder: first the design manager in private, with the figures and the question what their team needs. Then the sponsor before the tollgate, in private, with three options: change the rule to pick up daily, hand over complete requests daily next to the rule, or accept 2.5 days and put it in the business case. Do not write “planners enter incomplete data” but “the form lets a request without a drawing through”."
          },
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "accept",
          "title": "What you let stand",
          "teach": [
            "You do not tackle every cause outside the scope. A legal rule, such as the term the municipality takes for a permit, stays. Then you plan around it: you request the permit earlier and show the term honestly in the lead time.",
            "Questions a senior asks about each cause outside the scope: who owns it? What do the data show and how sure are we? What can we do inside our scope that still moves the outcome? What does the sponsor lose if we say it? Is the policy there for a reason, for instance a rule of the regulator?"
          ],
          "why": [
            "You cannot change a law with a project. You can limit the effects by starting earlier and putting the waiting time in the planning.",
            "These questions separate what you can change from what you must accept. That way you spend your time on causes you can really tackle."
          ],
          "simpler": [
            "Think of a river where you may not build a bridge. The river stays, so you plan the route around it and count the detour in your travel time. If you do not, you keep arriving late.",
            "Think of a parcel service whose delivery times you cannot change. You order earlier and allow for the delivery time, instead of complaining that it takes too long."
          ],
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "What you hear on projects: “This is human error. Train the people and it is solved.”",
      "recall": [
        {
          "q": "Verified: the Monday rule of the sponsor, which makes design pick up requests once a week, costs 2.5 of the 3.6 days of waiting. The sponsor meets you weekly. What is the best way to bring this to the tollgate?",
          "kind": "best",
          "options": [
            "Present it at the tollgate with the other findings, so that the steering group can decide with the full information in one go",
            "Leave the rule out of the report, since the sponsor introduced it himself",
            "Show the evidence and three options with costs in private beforehand, and meanwhile work on what lies inside the scope",
            "Have the design manager present it first, since they know the effect best"
          ],
          "answer": "Show the evidence and three options with costs in private beforehand, and meanwhile work on what lies inside the scope",
          "close": "Present it at the tollgate with the other findings, so that the steering group can decide with the full information in one go",
          "why": "In private beforehand with options lets the sponsor keep face and the project keep moving. The steering group first is the close alternative and wins when the sponsor wants everything in the group or the decision lies with the group."
        },
        {
          "q": "A pareto in the report puts “human error” at the top, with 38% of the returns. Which question do you ask first?",
          "options": [
            "Which employees make the most errors, so that they can be coached",
            "How many errors per employee are acceptable, as a target for Improve",
            "Whether the training material is up to date, since errors point to a training gap",
            "What made the error likely: the form, the screen or the time pressure"
          ],
          "answer": "What made the error likely: the form, the screen or the time pressure",
          "why": "Human error is a description, not a cause. The question about the conditions finds something you can change. Coaching, training and a norm per person leave the system untouched."
        },
        {
          "q": "A team’s 5-why chain ends at “too few planners”. The data show that requests are also late in weeks with full staffing. What does that mean?",
          "options": [
            "That the chain and the data contradict one another, so the data are unreliable",
            "That the team has not yet asked the fifth why",
            "That staffing plays no role and can come off the list",
            "That there are more contributing causes and the chain missed at least one"
          ],
          "answer": "That there are more contributing causes and the chain missed at least one",
          "why": "Late requests with full staffing show that staffing does not explain everything: more causes work together. Staffing may still contribute, so dropping it goes too far."
        },
        {
          "q": "A verified cause is the legal term of 12 working days for the municipality’s permit, 30 requests per half year. Your project cannot change it. What do you do?",
          "options": [
            "You plan around it: you request the permit earlier and show it in the lead time",
            "You leave the cause out of the report, because the project can do nothing about it",
            "You widen the scope to the municipality, so that the project can remove the cause",
            "You ask the municipality to shorten the term and make that a project goal"
          ],
          "answer": "You plan around it: you request the permit earlier and show it in the lead time",
          "why": "A legal term stays; you can request earlier and report honestly. Asking the municipality, hiding the cause or stretching the scope are attempts to change something the project does not control."
        }
      ],
      "practice": [
        {
          "q": "Your analysis shows a cause that lies outside your scope. What do you do? Select all that apply.",
          "kind": "all",
          "options": [
            "Leave the cause out of the report, since the project can do nothing about it",
            "First take the evidence to the owner of the number, in private",
            "Talk to the sponsor before the tollgate, with options and costs",
            "Keep working inside your scope on what moves the outcome anyway",
            "Quietly widen the scope so that the project tackles the cause itself"
          ],
          "answers": [
            "First take the evidence to the owner of the number, in private",
            "Talk to the sponsor before the tollgate, with options and costs",
            "Keep working inside your scope on what moves the outcome anyway"
          ],
          "why": "First the owner, then the sponsor with options, and meanwhile keep working inside your scope. Leaving the cause out or quietly widening the scope hides something from the people who sign for the report."
        },
        {
          "q": "A new colleague asks what the terms you used today mean. Match each term to its description.",
          "kind": "match",
          "pairs": [
            [
              "Human error",
              "A description where the search stops, not a cause"
            ],
            [
              "Just culture",
              "Asking what made the error likely, not who"
            ],
            [
              "Contributing causes",
              "Several causes that together create the problem"
            ],
            [
              "System",
              "Rules, set-up and means that management owns"
            ]
          ],
          "why": "Human error only describes, and just culture asks about the conditions. Contributing causes work together, and the system is what management owns."
        }
      ],
      "situation": {
        "scene": "Your analysis shows that the rule the head of the unit introduced two years ago (design picks up requests only on Monday) causes 2.5 of the 3.6 days of waiting. That head is your sponsor. The tollgate is next week.",
        "ask": "What do you tell the sponsor, and when?",
        "model": "“I want to show you something before Thursday, in private. The rule costs family A 2.5 days; I have the numbers. There are three options: adjust the rule to daily, hand over complete requests daily next to it, or accept it and put it in the business case. Which fits what you want to achieve?”",
        "rubric": [
          "Chooses the moment and place, before the tollgate",
          "Brings the number and three options to the sponsor",
          "Asks what the sponsor wants to achieve"
        ],
        "pushback": {
          "lines": [
            "“That rule is there for a reason. You are attacking my policy.”",
            "“Leave this out of the report. We will solve it ourselves.”"
          ],
          "model": "“I believe the rule has a reason, and I want to hear it. I am not attacking the policy, I am showing what it costs. I cannot leave it out of the report, because the tollgate signs for what we know. We can decide together how we bring it.”",
          "rubric": [
            "Asks for the rule’s reason",
            "Separates the policy from what it costs",
            "Stays honest and offers to phrase it together"
          ]
        }
      },
      "sayIt": "Explain in 60 seconds how you bring a cause that lies with the sponsor to the tollgate without losing the sponsor.",
      "terms": [
        {
          "term": "System",
          "def": "The whole of policy, set-up and resources in which people work; management owns it, not the individual employee."
        },
        {
          "term": "Contributing causes",
          "def": "Several causes that together create the problem, so that fixing one is not enough."
        },
        {
          "term": "Just culture",
          "def": "An approach in which you ask what made an error likely, and not who made it, so that people keep sharing facts."
        }
      ]
    },
    {
      "id": "pm.analyse.pareto",
      "gist": "A pareto chart sorts the categories from large to small and adds up the shares, so you see where most of the problem sits.",
      "title": "Reading a pareto chart",
      "pre": [
        {
          "q": "A team counted the reason for 200 late requests: 68, 54, 30, 22, 12, 8 and 6 for seven reasons. Which chart shows at a glance where most of the problem sits?",
          "options": [
            "A line chart of the number of late requests per week",
            "A pie chart of the seven reasons, with the percentage in the slices",
            "A pareto chart: bars from large to small with a cumulative line",
            "A scatter plot of reason against lead time"
          ],
          "answer": "A pareto chart: bars from large to small with a cumulative line",
          "why": "Sorted bars with a cumulative line show directly where most of it sits. A pie shows the shares but no order or running total, and a line per week or a scatter plot answer another question."
        }
      ],
      "parts": [
        {
          "id": "chart",
          "title": "What a pareto shows",
          "teach": [
            "For 200 late requests the reason was noted for each request. Which reason do you tackle first? A pareto chart shows that at a glance. In DMAIC it belongs to Analyse: it takes the counts from Measure and shows where most of the problem sits.",
            "It is a bar chart with the bars sorted from large to small. On top runs a line that adds up the shares, on a right-hand axis from 0 to 100%. The bars give the count per category, here per reason. The line gives the cumulative percentage, from left to right."
          ],
          "why": [
            "If you sort the reasons, you see the big ones at once and do not have to search a list. The order does the work: the largest bar comes first.",
            "By adding up the shares you see not only how large a bar is, but also how much of the whole problem you have covered after two, three or four bars."
          ],
          "simpler": [
            "Think of a pile of laundry that you sort by colour. The big heap of white lies at the front, the small heaps behind it. You see at a glance where most of the laundry is, without counting each piece.",
            "Think of a money box into which you put an amount every day. Each day is a bar, the level in the box is the line that keeps rising. You see how much is already in it, not just what was added today."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "build",
          "title": "Adding up to 100%",
          "teach": [
            "This is how you build the line. Count per reason, sort from large to small and put “other” at the end. Incomplete data comes first with 68 of the 200: that is 34%. For the next bar you add the counts together and divide by 200. The line always ends at 100%.",
            "Each bar is smaller than the one before, because they stand from large to small. So the line rises fast at the first bars and in ever smaller steps after. If you read the line at a bar, you know how much of the whole problem you have covered up to and including that bar."
          ],
          "why": [
            "The line is a running total: each bar adds its own share to the shares before it. The bars together are all the records, so the total has to end at 100%.",
            "Because the bars shrink, each next bar adds less to the total. That is why the line rises in ever smaller steps."
          ],
          "simpler": [
            "Think of a cake that you cut into pieces. The first piece is the largest, then come ever smaller pieces. If you eat them from large to small, you know after each piece how much of the cake is already gone.",
            "Think of a lorry that you unload, with the big boxes first. The first boxes take a lot of load away, the last ones hardly anything. So the unloaded part grows fast and then ever more slowly."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "vital",
          "title": "The vital few",
          "teach": [
            "Of the 200 requests, three of the seven reasons together cause 76% of the problem. Juran called the few categories that cause most of the loss “the vital few” and the rest the trivial many. The name comes from Pareto, who noted that about 80% of the land in Italy belonged to 20% of the owners.",
            "The 80/20 rule is a rule of thumb, not a law: sometimes two categories make 90%, sometimes five make only 60%. So you pick the vital few on what the data show, not on a fixed percentage."
          ],
          "why": [
            "Causes act separately and differ in size: one touches every request, another only a few. Sorted, the causes that touch many cases come first, so a few bars carry most of the loss.",
            "The spread depends on the process you measure. That is why there is no fixed number that holds for every problem: the data themselves show where the limit lies."
          ],
          "simpler": [
            "Think of a shop where a handful of customers bring most of the turnover. If you know those few well, you get the most for the least work. The many small customers count together, but hardly one by one.",
            "Think of a garden full of weeds, where a few species cover most of the ground. You start with those species. Whether it is two or five depends on the garden, not on a rule."
          ],
          "example": {
            "kind": "worked",
            "text": "You look at the planners’ log: for 200 late requests of family A the reason is noted. You count, sort and add up: 68, 122, 152, 174, 186, 194 and 200. As a percentage: 34%, 61%, 76%, 87%, 93%, 97% and 100%.\n\nYou read: three of the seven reasons cause 76% of the late requests. Those three are the vital few for Analyse. The other four together are 24%. You now know where to look, but not why: that needs the next step."
          },
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "knee",
          "title": "The bend and the limits",
          "teach": [
            "Read the bend: the point where the line flattens. Here the line is at 61% after two bars and at 76% after three, after that a bar adds less than 12 percentage points. So the bend sits around the third and fourth bar. That is where you stop choosing, and you say why.",
            "What the chart does not say. Count is not importance: a bar of a few expensive cases may weigh more than a long bar of small ones. It says where the problem sits, not why. And a flat chart, without a clear bend, says that there are no vital few."
          ],
          "why": [
            "The line rises steeply as long as the bars are large and flattens once they become small. The flattening point is therefore where extra work yields less and less.",
            "A count looks at how often something happens, not at what it costs or why it happens. For that you need other data or a next step."
          ],
          "simpler": [
            "Think of filling a bath from a tap that slowly closes. At first the level rises fast, later a minute adds hardly a centimetre. Where the level flattens, waiting longer adds little.",
            "Think of a list of stolen items, counted by number. Many bicycle bells are at the top, but one stolen car costs more. The list says what happens often, not what weighs most."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        }
      ],
      "said": "What you hear on projects: “They are all separate causes. Everything is equally important.”",
      "recall": [
        {
          "q": "The bars of a pareto are 68, 54, 30, 22, 12, 8 and 6 (total 200). At which cumulative percentage is the line after the second bar?",
          "number": 61,
          "tolerance": 0.5,
          "unit": "%",
          "why": "68 + 54 = 122 and 122 ÷ 200 = 0.61, so 61%. The line adds up the bars from left to right.",
          "hint": "Add the first two bars and divide by the total."
        },
        {
          "q": "What does the line in a pareto chart show?",
          "options": [
            "The trend of the count per category over time, to see whether it improves",
            "The cumulative share of the total after each bar, from left to right",
            "The average count per category",
            "The target each category has to reach"
          ],
          "answer": "The cumulative share of the total after each bar, from left to right",
          "why": "The line is the cumulative percentage. A trend over time belongs to a run chart; an average or target is not in a pareto."
        },
        {
          "q": "What did Juran mean by “the vital few” in a pareto chart?",
          "options": [
            "The first few categories that together cause most of the loss",
            "The categories that are cheapest to fix",
            "The categories above the 80% line, whatever they cost to remove",
            "The categories customers complain about most"
          ],
          "answer": "The first few categories that together cause most of the loss",
          "why": "The vital few are the first categories that together make most of the loss. Complaints, cost of fixing and a fixed 80% line are different questions."
        },
        {
          "q": "The cumulative percentages are 34, 61, 76, 87, 93, 97 and 100. Where is the bend?",
          "options": [
            "At the second bar, where the line first passes 50%",
            "At the first bar, because it is the largest",
            "At the last bar, because the line reaches 100% there and the whole total has been counted",
            "Around the third and fourth bar, where the line passes 76% and 87% and flattens"
          ],
          "answer": "Around the third and fourth bar, where the line passes 76% and 87% and flattens",
          "why": "The line rises fast to 76% and 87% and then creeps to 100% in small steps: that is the bend. The first bar is large, but that is no bend, and at 50% the line is still rising steeply."
        }
      ],
      "practice": [
        {
          "q": "You look at a pareto chart of late requests. What can you read from it directly? Select all that apply.",
          "kind": "all",
          "options": [
            "Why a category happens so often",
            "Which category weighs most in euros",
            "Whether the problem has been shrinking in recent weeks",
            "Which few categories together carry most of the problem",
            "In which order the categories stand, from large to small"
          ],
          "answers": [
            "Which few categories together carry most of the problem",
            "In which order the categories stand, from large to small"
          ],
          "why": "A pareto shows the order and the cumulative share, so where the problem sits. Why, the cost in euros and the development over time are not in it."
        },
        {
          "q": "Put the steps for reading a pareto in a sensible order.",
          "kind": "order",
          "items": [
            "See which bars on the left are largest",
            "Read the cumulative percentage off the line",
            "Find where the line flattens, the bend",
            "Choose the bars before the bend as the vital few"
          ],
          "why": "First you see the big bars, then you read how much they cover together, then you look for the bend and only then do you choose the vital few."
        }
      ],
      "situation": {
        "scene": "You show the planners the pareto chart of the 200 late requests. A planner says: “Those are seven separate causes. We have to fix them all, otherwise the problem stays.”",
        "ask": "What do you say?",
        "model": "“Seven causes, yes, but they do not weigh the same. Three together are 76% of the late requests. If we tackle those three, most of it goes away. We keep the rest on a list for later. We have only three weeks, and this puts them where they pay off most.”",
        "rubric": [
          "Acknowledges that there are seven",
          "Names the weight: three together 76%",
          "Links it to limited time"
        ],
        "pushback": {
          "lines": [
            "“But then the other 24% stays. Is that not sloppy?”",
            "“My cause is not in the first three. So my work does not count.”"
          ],
          "model": "“It stays on the list, not in the bin: when the three are done, we count again and see what comes to the top. Your cause counts; right now it is smaller than the first three, so we tackle it later.”",
          "rubric": [
            "Keeps the rest visible on a list",
            "Promises to count again",
            "Takes the planner’s feeling seriously"
          ]
        }
      },
      "sayIt": "Explain to a planner in 60 seconds how you find the vital few in a pareto chart and why you do not fix everything at once.",
      "terms": [
        {
          "term": "Pareto chart",
          "def": "A bar chart with the categories from large to small and a line that adds up the shares."
        },
        {
          "term": "Vital few",
          "def": "The few categories that together cause most of the loss (Juran)."
        },
        {
          "term": "80/20 rule",
          "def": "The rule of thumb that about 80% of the effect comes from 20% of the causes; not a law."
        }
      ]
    },
    {
      "id": "pm.analyse.split",
      "gist": "You build a pareto from the data plan: fix the categories, count, sort, add up, then stratify by the factors from Measure.",
      "title": "Building a pareto and stratifying",
      "pre": [
        {
          "q": "You have a spreadsheet of 200 records of late requests and a column with the reason as free text. You want to make a pareto. What do you do first?",
          "options": [
            "Sort the records by reason and take the longest group as the first bar",
            "Fix a list of categories and link each record to one category",
            "Compute the cumulative percentages on the free text",
            "Split the records by region to see which region scores worst"
          ],
          "answer": "Fix a list of categories and link each record to one category",
          "why": "Without fixed categories you count loose sentences. First categories, then count, sort and add up; stratifying comes after."
        }
      ],
      "parts": [
        {
          "id": "categories",
          "title": "Fixing the categories",
          "teach": [
            "You have 200 records of late requests, and each has the reason in free text. You cannot count that yet. First fix the categories: each record belongs to exactly one, they do not overlap and “other” stays small. Only then do you count, with a tally sheet (a list where you put a stroke per category) or from the system.",
            "With free text you first read a sample of 30 records and build the categories from what you see. Then classify. Let a second person classify ten records to check that you agree. That way someone else can check your pareto."
          ],
          "why": [
            "If you count and invent categories at the same time, you sometimes count the same record under two names. Fixed categories first make sure each record counts once.",
            "A classification that only one person understands gives another person a different result. A second classifier shows whether the categories are really clear."
          ],
          "simpler": [
            "Think of a cupboard where you sort socks, shirts and trousers. First you decide on the drawers and then put everything in one drawer. Without fixed drawers a sock lies sometimes with the shirts and sometimes with the trousers, and your count is wrong.",
            "Think of two judges who rate the same exercises. If they give almost the same marks, the rating list is clear. If the marks differ, the list must be sharper."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "build",
          "title": "Counting, sorting, adding up",
          "teach": [
            "Sort from large to small, with “other” always last, even if its count is larger than that of a small category. Other is not a cause but a leftover group. In the middle of the bars it would look like one real cause.",
            "Compute the cumulative percentage per bar, that is the running total: 68 of 200 is 34%, with 54 added that is 122 or 61%, with 30 added 152 or 76%. Choose the vital few where the line bends, around 70 to 80%, and say why you stop there."
          ],
          "why": [
            "A leftover group among the causes draws attention and is read as a cause. At the end it stays clear that it is a collection.",
            "You divide by the total, so each percentage says how much of the whole problem the bars cover so far. Where the line bends, a bar adds little more."
          ],
          "simpler": [
            "Think of a box of loose things at the end of a tidy-up day. You do not put that box among the neat boxes with a clear label, because it would look like one of the kind. It stays at the back, as the box with the rest.",
            "Think of the interim standings of a cup race. After the first rounds many runners have passed, then fewer and fewer trickle in. Where the standings flatten, you set your limit."
          ],
          "ask": [
            "r0",
            "r2"
          ]
        },
        {
          "id": "stratify",
          "title": "Stratifying",
          "teach": [
            "Then you stratify. Stratifying is splitting the data by a factor to see whether the problem piles up in one group. Use the factors you collected in Measure: shift, region, request type, channel. Of the 68 incomplete requests, 50 (74%) come via paper or e-mail, while that channel is 40% of all requests. That is a concentration.",
            "A concentration is a clue, not proof: it shows where to look next. If the factors are not in the data plan of Measure, you cannot stratify. With too few records per group a split says nothing. Always put the source and period on a chart: without those two it cannot be checked."
          ],
          "why": [
            "If one group contributes much more than its share of the work, something works differently there than elsewhere. A cause may sit in that difference.",
            "A small number of records can show a concentration by chance. And a chart without source or period cannot be checked or repeated."
          ],
          "simpler": [
            "Think of a school where many children arrive late. If you split the list by neighbourhood and most turn out to come from one village, you know where to look, for instance at the bus. That is not proof yet, but a trail.",
            "Think of a weather report without date or place. You cannot check it and so you cannot trust it. Only with source and period can someone else check whether it is right."
          ],
          "pictures": [
            {
              "id": "pm.analyse.split.pareto",
              "alt": "Table of the pareto of 200 late requests: per reason the count and the cumulative percentage, from 34% to 100%."
            }
          ],
          "example": {
            "kind": "worked",
            "text": "You build the pareto from the log of 200 late requests of family A. Categories: incomplete data 68, design capacity 54, municipality permit 30, crew planning 22, quote revised 12, customer slow to respond 8, other 6. Total 200.\n\nCumulative: 34%, 61%, 76%, 87%, 93%, 97%, 100%. The vital few are the first three, 76%. You split the largest bar by channel: 50 of the 68 incomplete requests come via paper or e-mail, 74% while that channel is 40% of the requests. You note the source (planning log) and the period (six months)."
          },
          "ask": [
            "r1",
            "c0",
            "c1"
          ]
        }
      ],
      "said": "What you hear on projects: “We already have the figures, it is just a few percent per region.”",
      "recall": [
        {
          "q": "A team counted 120 returned quotes: wrong tariff 42, missing site data 30, wrong customer details 24, discount not approved 12, template 8, other 4. What cumulative percentage do the first three have together?",
          "number": 80,
          "tolerance": 0.5,
          "unit": "%",
          "why": "42 + 30 + 24 = 96 and 96 ÷ 120 = 0.80, so 80%. Add first, then divide by the total of 120.",
          "hint": "Add the first three and divide by 120."
        },
        {
          "q": "Of the 30 quotes with missing site data, 24 come from region North, which supplies 25% of all requests. What do you read from this?",
          "options": [
            "That region North is the cause and that the staff there need extra training",
            "That the split is too small to say anything, because 24 is a small number",
            "A concentration: 80% comes from a region with 25% of the volume, so look at what North does differently",
            "That the pareto is wrong, because a region with 25% of the volume cannot cause 80%, so the data must be redone"
          ],
          "answer": "A concentration: 80% comes from a region with 25% of the volume, so look at what North does differently",
          "why": "24 of 30 is 80%, with 25% of the volume: a clear concentration. It is a clue to where you look, not proof of a cause or of a training need; 24 records are enough for such a difference."
        },
        {
          "q": "Why do you always put the category “other” as the last bar in a pareto, even if its count is larger than that of a small category?",
          "options": [
            "Because otherwise the cumulative percentages do not reach 100%",
            "Because it is a collection of small cases; among the bars it would look like one real cause",
            "Because other holds no records worth counting",
            "Because the chart must run from important to unimportant from left to right, and that holds for other too"
          ],
          "answer": "Because it is a collection of small cases; among the bars it would look like one real cause",
          "why": "“Other” is not a cause but a leftover group. In last place it does not pose as one cause. The percentages also add up if it sits elsewhere, and it is not unimportant by definition: it has to stay small."
        },
        {
          "q": "You have free text as the reason in 200 records and no categories yet. What is the most sensible order?",
          "options": [
            "Count, think up categories, sort and then have a second person check",
            "Let the most experienced planner classify the records, since they know the work and the jargon of the field",
            "Count the words that occur most and make a bar per word",
            "Build categories from a sample, classify, let a second person check ten, then count and add up"
          ],
          "answer": "Build categories from a sample, classify, let a second person check ten, then count and add up",
          "why": "Categories from the data, classifying and a check by a second person give a pareto others can verify. Counting words or letting one experienced planner judge is not reproducible."
        }
      ],
      "practice": [
        {
          "q": "You build a pareto from 200 records with free text as the reason. What do you do? Select all that apply.",
          "kind": "all",
          "options": [
            "Read a sample and build the categories from it",
            "Put “other” first as the largest bar",
            "Have a second person classify ten records to check",
            "Put the source and the period on the chart",
            "Count the words that occur most and make a bar per word"
          ],
          "answers": [
            "Read a sample and build the categories from it",
            "Have a second person classify ten records to check",
            "Put the source and the period on the chart"
          ],
          "why": "A sample, a check by a second person and the source with period make the pareto checkable. Other belongs at the end, and counting words does not give categories."
        },
        {
          "q": "A colleague uses words from this topic that you do not know. Match each term to its description.",
          "kind": "match",
          "pairs": [
            [
              "Stratifying",
              "Splitting the data by a factor, such as channel or region"
            ],
            [
              "Tally sheet",
              "A list where you put a stroke per category"
            ],
            [
              "Cumulative percentage",
              "The running share of the total up to and including that bar"
            ],
            [
              "Concentration",
              "A group that contributes much more than its share"
            ]
          ],
          "why": "Stratifying is splitting by a factor, and a concentration is what you see there. A tally sheet is counting with strokes, and the cumulative percentage is the running line."
        }
      ],
      "situation": {
        "scene": "You show the pareto of 200 records. The design manager says: “This is based on the planners’ log, and they write down what suits them. I do not trust it.”",
        "ask": "What do you say?",
        "model": "“It is right that you ask. I will show the source and the categories, and a second person classified ten records separately: eight times the same result. Would you check five records yourself? If the log has an error, I will count again before we decide anything.”",
        "rubric": [
          "Takes the doubt seriously",
          "Shows the source and a check",
          "Offers to count again if there is an error"
        ],
        "pushback": {
          "lines": [
            "“Is eight of ten not good enough? Two differences is a lot.”",
            "“I want the split per planner, then we see who is sloppy.”"
          ],
          "model": "“Agreed: eight of ten is barely enough, so I will sharpen the two categories that differ and have a third person check. I do not split per planner: this is about the process, and the data are per team and channel.”",
          "rubric": [
            "Admits eight of ten is tight",
            "Improves the definitions, not the counts",
            "Refuses a split by person, with a reason"
          ]
        }
      },
      "sayIt": "Explain in 60 seconds how you build a pareto from 200 records and why you stratify afterwards.",
      "terms": [
        {
          "term": "Stratify",
          "def": "Splitting the data by a factor, such as region or channel, to see whether the problem piles up in one group."
        },
        {
          "term": "Tally sheet",
          "def": "A simple form on which you make a mark per category, so that the count is ready at once."
        },
        {
          "term": "Cumulative percentage",
          "def": "The share of the total that the bars up to and including the current bar have together."
        }
      ]
    },
    {
      "id": "pm.analyse.weighted",
      "gist": "A pareto by days can reverse one by count; a second level, a large other bar or a flat chart each change what you do.",
      "title": "Pareto on what counts",
      "pre": [
        {
          "q": "A pareto by count puts “incomplete data” at the top of the late requests. The sponsor finds lost days more important than the number. What is the most sensible reaction?",
          "options": [
            "Make a second pareto in which you weigh each bar with the average days lost",
            "Tackle the incomplete data bar, because it is the largest",
            "Leave the pareto as it is, because counts are objective and days an estimate",
            "Merge the bars into one bar, so that it is about the total"
          ],
          "answer": "Make a second pareto in which you weigh each bar with the average days lost",
          "why": "Count, cost and time answer different questions. Weigh with the unit the sponsor counts. Leaving the first pareto ignores the question and merging gives no choice."
        }
      ],
      "parts": [
        {
          "id": "unit",
          "title": "Count, cost or time",
          "teach": [
            "A pareto by count shows what goes wrong most often. A pareto by cost or lost days shows what costs most. Those are two different questions, and they can give a different order. Choose the unit that the goal from Define counts: if the sponsor wants a shorter lead time, days count.",
            "If the largest bar on days lies outside your scope, for example a permit from the municipality, you do not tackle it. You choose the largest bar inside your scope and plan around the rest. That keeps your advice workable."
          ],
          "why": [
            "A rare, expensive cause can cause more loss than a common, cheap one. That is why the order depends on what you measure.",
            "A project can only change what lies within its reach. Advice for something outside your scope stays on paper."
          ],
          "simpler": [
            "Think of a list of reasons why you are late. By count the flat bicycle tyre is at the top, but each time it costs only a few minutes. Missing the train once costs an hour. What you count decides what you work on first.",
            "Think of a cyclist looking for a shorter route. The biggest detour is at a closed bridge. They cannot change that, so they pick the biggest stretch where they can do something."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "weigh",
          "title": "A weighted pareto",
          "teach": [
            "A weighted pareto multiplies the count by the average weight per case, in days or euros. Incomplete data: 68 requests × 2 days = 136 days. Do that per bar, add up the days and sort again. For the 200 requests the total comes to 924 lost days.",
            "On days the order shifts: the permit is at the top (39%), then design (68% cumulative), then incomplete (83%). Averages come from a sample. Say so, or an estimate sounds like a measurement."
          ],
          "why": [
            "A bar with few heavy cases gives, after multiplying by the weight, as much as a bar with many light ones. That is how the order can flip.",
            "An average from a sample can differ from the average of all cases. Whoever hides that makes the number look more certain than it is."
          ],
          "simpler": [
            "Think of a till receipt. Many small items add up to an amount, but one expensive bottle can cost as much. Only when you do count times price do you see what weighs most.",
            "Think of a weather report that says it will be seventeen degrees on average, based on a few readings. It stays an estimate. An honest report says how many readings it rests on."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "second",
          "title": "Looking inside a bar",
          "teach": [
            "Look inside the top bar: a second level. Of the 68 incomplete requests, 29 lack the cable drawing, 17 the identity data, 12 the photo of the meter cupboard and 10 something else. Making a drawing mandatory in the form tackles 43% of that bar. That takes you from “incomplete” to something you can change.",
            "Watch for two traps. If the “other” bar is above 10%, it hides categories: read the records, name what recurs and count again. If categories change halfway, for example through a new form, mark the date and count the two periods apart."
          ],
          "why": [
            "“Incomplete” says that something is missing, not what. Only when you know which piece is missing can you change the form for it.",
            "A large leftover group means the classification is too coarse. And two periods with different categories cannot be added, because they do not count the same."
          ],
          "simpler": [
            "Think of a doctor who hears: “The patient is ill.” That is too general to act on. Only when they know whether it is fever, cough or stomach ache can they choose a treatment.",
            "Think of an overview of spending where a third falls under “miscellaneous”. You cannot see where the money goes. Only when you split the miscellaneous do you see the biggest leak."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "flat",
          "title": "A flat chart",
          "teach": [
            "Sometimes a pareto has no bend. Seven bars of 11 to 17% is a flat pareto: there are no vital few. No cause stands out, so tackling one or two bars removes only a small part of the problem.",
            "Then split the problem by where, when and who: at which location, in which period and in which group does it occur and where not? Or look at the process as a whole. Collecting more records does not change a flat chart."
          ],
          "why": [
            "If the loss is spread evenly over many causes, one cause removes little. Then the problem sits in something they share.",
            "More records give a sharper picture of the same spread, but do not change it. A flat spread stays flat."
          ],
          "simpler": [
            "Think of a leaky bucket with seven small holes, all equally large. Closing one hole hardly helps. Then the bucket itself is the problem, not one hole.",
            "Think of a class where nobody scores strikingly low, but everybody scores a little too low. An extra hour for one pupil solves nothing. Then you have to look at the lesson itself."
          ],
          "example": {
            "kind": "faded",
            "text": "The planners count the 200 late requests by number: incomplete data 68 (34%), design capacity 54, permit 30, planning 22, revised quote 12, customer slow 8, other 6. The average delay per case is 2, 5, 12, 4, 3, 2 and 3 days. The sponsor wants to shorten the lead time. Your scope is the unit’s request process; the permit belongs to the municipality.",
            "ask": "Which pareto do you show the sponsor, and what do you do with the top bar?",
            "reveal": "You show both, because the sponsor wants a shorter lead time: on days lost (total 924) the permit is at the top with 360 (39%), design 270 (29%, cumulative 68%), incomplete 136 (15%, cumulative 83%). On count, incomplete is at the top. The permit is not yours; within your scope design capacity is the largest bar on days, incomplete the largest on count and the cheapest to tackle.\n\nYou split the bar of 68 incomplete requests by what is missing: cable drawing 29, identity data 17, meter cupboard photo 12 and other 10. A mandatory drawing in the form tackles 29 of the 68 (43%). State it honestly: days are averages from a sample of 20 requests."
          },
          "ask": [
            "r3",
            "c0",
            "c1"
          ]
        }
      ],
      "said": "What you hear on projects: “The biggest bar is the biggest problem. Tackle that.”",
      "recall": [
        {
          "q": "The sponsor wants to shorten the lead time of family A. A pareto by count puts incomplete data at the top, one by lost days the municipality’s permit. Your scope is the request process. What is the best choice?",
          "kind": "best",
          "options": [
            "Use the pareto by count and tackle incomplete data, because it lies inside your scope and you are responsible for it",
            "Merge both paretos into one list and let the sponsor choose which bars they want",
            "Use the pareto by days and pick the largest bar on days inside your scope, with the permit as a plan around it",
            "Tackle the permit first, because it costs the most days"
          ],
          "answer": "Use the pareto by days and pick the largest bar on days inside your scope, with the permit as a plan around it",
          "close": "Use the pareto by count and tackle incomplete data, because it lies inside your scope and you are responsible for it",
          "why": "The sponsor counts lead time, so days; inside your scope that is design capacity, with a plan around the permit. By count is the close alternative and wins if the goal counts complaints or rework."
        },
        {
          "q": "Design capacity causes 54 late requests with an average delay of 5 days; the total is 924 lost days. What percentage of the lost days is that?",
          "number": 29.2,
          "tolerance": 0.3,
          "unit": "%",
          "why": "54 × 5 = 270 days and 270 ÷ 924 = 0.292, so 29.2%. First multiply by the delay, then divide by the total.",
          "hint": "Multiply 54 by 5 and divide by 924."
        },
        {
          "q": "In a pareto the “other” bar is 30%, larger than the first named bar. What do you do?",
          "options": [
            "Leave it: “other” sits last and the first three bars are clear",
            "Take it out of the pareto, because it is noise",
            "Move it to the front, so that the sponsor sees the largest bar at once",
            "Read the records in “other”, name the recurring reasons and count again"
          ],
          "answer": "Read the records in “other”, name the recurring reasons and count again",
          "why": "An “other” bar of 30% hides categories; reading, naming and recounting makes the chart usable. Leaving it leaves 30% of the problem unnamed, moving it forward suggests one cause and removing it falsifies the totals."
        },
        {
          "q": "Seven categories are 17%, 16%, 15%, 15%, 14%, 12% and 11% of the late requests. What do you do?",
          "options": [
            "Take the first two bars, since the chart sorts them to the left and together they give 33% of the total",
            "Split by where, when and who, or look at the whole process, because no category stands out",
            "Collect more records until one bar stands out",
            "Merge the three smallest categories into a bar of 37%"
          ],
          "answer": "Split by where, when and who, or look at the whole process, because no category stands out",
          "why": "A flat chart has no vital few: split differently or look at the process. Taking the first two is chance, more records do not change a real flatness, and merging invents a bar."
        }
      ],
      "practice": [
        {
          "q": "You make a weighted pareto for the sponsor. Which statements are true? Select all that apply.",
          "kind": "all",
          "options": [
            "The order of the bars stays the same as on count",
            "The largest bar is automatically the biggest problem to tackle",
            "You multiply the count by the average weight per case",
            "You choose the unit that the goal from Define counts",
            "You say that averages come from a sample"
          ],
          "answers": [
            "You multiply the count by the average weight per case",
            "You choose the unit that the goal from Define counts",
            "You say that averages come from a sample"
          ],
          "why": "A weighted pareto multiplies count by weight, follows the goal and names the sample. The order can flip, and the largest bar can lie outside your scope."
        },
        {
          "q": "Put the steps of a split inside the largest bar in order.",
          "kind": "order",
          "items": [
            "Take the largest bar that lies inside your scope",
            "Split it by what is missing or goes wrong",
            "Find the largest part in that split",
            "Choose a measure that tackles that part"
          ],
          "why": "You start with the bar inside your scope, split it, see what the largest part is and only then choose a measure."
        }
      ],
      "situation": {
        "scene": "The design manager sees the pareto by days: design capacity is the second bar with 29%. He says: “You chose the unit in which my team scores badly. By count I am second.”",
        "ask": "What do you say?",
        "model": "“I show both, side by side. The sponsor wants a shorter lead time, so days: that is the reason for the choice, not your team. By count incomplete is first, and that sits at intake. If you find another weighing better, I will show that.”",
        "rubric": [
          "Shows both paretos",
          "Gives the reason for the unit, from the goal",
          "Is open to another weighing"
        ],
        "pushback": {
          "lines": [
            "“The days are averages. An average of five for design is too high.”",
            "“This makes my team the problem. It is the requests.”"
          ],
          "model": "“That may be: the average comes from 20 requests. Let us check ten together; if that gives 4 days, the bar falls to about 25%. It is not your team but the queue, and it grows because of incomplete requests.”",
          "rubric": [
            "Confirms it is a sample",
            "Proposes checking together with a number",
            "Separates team from queue"
          ]
        }
      },
      "sayIt": "Explain to a sponsor in 60 seconds why a pareto by count and one by lost days can put another bar at the top.",
      "terms": [
        {
          "term": "Weighted pareto",
          "def": "A pareto in which each bar is the count times the average weight per case, such as days or euros."
        },
        {
          "term": "Second level",
          "def": "A pareto inside the top bar, to see which part of the category you can change."
        },
        {
          "term": "Flat pareto",
          "def": "A pareto without a clear bend, in which no category stands out."
        }
      ]
    },
    {
      "id": "pm.analyse.rescope",
      "gist": "The pareto is a reason to narrow the scope at the tollgate; a flat one points at the system and calls for redesign.",
      "title": "What the pareto does to your scope",
      "pre": [
        {
          "q": "At the Analyse tollgate the pareto shows that two of the seven categories cause 61% of the late requests. The sponsor wants to keep the project scope unchanged “to be safe”. What is the main risk of that?",
          "options": [
            "The municipality’s permit lies outside the scope and so does not appear in the report",
            "The sponsor will be less satisfied later because the project costs more than planned",
            "The effort spreads over categories that together are 39%, and the two largest get too little",
            "The pareto loses its meaning, because a wide scope adds new categories"
          ],
          "answer": "The effort spreads over categories that together are 39%, and the two largest get too little",
          "why": "The pareto says where the loss sits; a wide scope spreads the effort over the rest. Costs, the permit and new categories are side issues for this question."
        }
      ],
      "parts": [
        {
          "id": "narrow",
          "title": "Narrowing at the tollgate",
          "teach": [
            "At the end of Analyse it often turns out that the scope from Define was wider than the loss. In our example, two of the seven categories together carry 61% of the late requests. That is a reason to narrow: the effort goes to the categories that carry most of the problem.",
            "That runs through the sponsor, at the tollgate, as a conscious rescoping: redefining the scope, with goal and plan adjusted on paper. Explain to the board what that 61% means. Ask the sponsor why they wanted the wide scope. Sometimes there is a reason, such as a promise to the board, and you include that in the plan."
          ],
          "why": [
            "Effort is limited. If you spread it over all categories, the two big bars get only part of it, while together they carry most of the problem.",
            "A scope that changes silently takes the choice away from the sponsor and gives the board a surprise later. On paper with the sponsor, everyone stays on one line."
          ],
          "simpler": [
            "Think of a gardener with one afternoon and a garden full of weeds. Three corners are half the problem. If they spread their time over the whole garden, the worst corners stay half untouched.",
            "Think of a mover who agrees a smaller space but does not tell the customer. Then the customer ends up with half a move. Adjusting together on paper prevents that."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "goal",
          "title": "The goal next to the pareto",
          "teach": [
            "Check the goal against the pareto. The goal was to go from 33% to 15% late requests, with 600 requests per half year: from 200 to 90 late. So 110 of the 200 have to go. The two largest categories have 122 together. So the two fixes must remove 110 of the 122, about 90%.",
            "Say it out loud at the tollgate. Either the goal is at risk, or the scope grows, or the goal moves. At a goal of 20% late requests (120) it is 80 of the 200, so about 66% of those two."
          ],
          "why": [
            "The goal is a number you must reach. The pareto shows how much you can at most remove in the chosen bars. If that does not fit, the plan does not add up.",
            "A sponsor who finds out along the way that the goal is not feasible loses trust. An honest conversation beforehand costs less."
          ],
          "simpler": [
            "Think of a savings goal for a holiday. You work out what you must save per month and check whether that fits with what comes into your account. If it does not, you extend the time or adjust the goal.",
            "Think of a cook who must cook for many guests and sees that the oven has room for only part of them. They say so beforehand: a smaller menu, more time or a second oven. On the evening itself is too late."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "people",
          "title": "Politics and names",
          "teach": [
            "Whoever is at the top of a bar feels singled out. So name the category a step in the process (“waiting for design capacity”), not a department (“design”). The bar then points at the flow, not at the people who work there.",
            "Show the numbers first to those they touch, in private, and ask them to think along on the solution. If someone reads only in the presentation that their department is at the top, they defend themselves instead of thinking along."
          ],
          "why": [
            "A department name points at people, a step name points at the process. Whoever feels addressed starts to defend themselves.",
            "Someone who hears it beforehand in private has time to react without an audience. That makes them an ally instead of an opponent."
          ],
          "simpler": [
            "Think of a report about a traffic jam at the tunnel. “The tunnel is too narrow” angers nobody. “The tunnel manager does a poor job” does. Name the thing and people help, name the person and they defend themselves.",
            "Think of a parent who sees that a child scores poorly. If they say so in private first, the child can react. If the mark is read out in class, the child feels caught."
          ],
          "example": {
            "kind": "faded",
            "text": "The charter: the late requests of family A from 33% to 15%. With 600 requests per half year that is 200 late now. After Analyse: incomplete data 68 and design capacity 54, together 122; permit 30, planning 22, the rest 26. The sponsor wants to keep the scope. The design manager says: “Why am I among the top two? We are the only department that is always on time.”",
            "ask": "What do you propose at the tollgate, and how do you handle the design manager?",
            "reveal": "You propose to narrow the scope to the two categories that carry 122 of the 200 (61%). The goal of 15% means 90 late, so 110 fewer; the two fixes must remove 110 of the 122, 90%. That is tight. You put the choice: keep the goal with a risk of missing it, move the goal to 20% (80 fewer, 66% of the two) or widen the scope.\n\nYou talk to the design manager first, in private, and you call the bar “waiting for design capacity”: a step in the flow, which arises from incomplete requests and fixed weeks. Their team performs; the queue does not. You ask them to help think about the solution."
          },
          "ask": [
            "r3",
            "c0"
          ]
        },
        {
          "id": "flat",
          "title": "A flat chart means the system",
          "teach": [
            "A pareto without vital few, seven bars of 10 to 18%, points at the system: the process as a whole, not at a fault in one place. The answer is then a redesign of the flow, not seven repairs. An improvement that pulls at seven small bars costs a lot and delivers little.",
            "Say so at the tollgate and let the sponsor choose: redesign, a smaller goal or stopping. Going back to Measure is usually not needed: the data are good, they only point in another direction than the sponsor hoped."
          ],
          "why": [
            "Without a large bar there is no place where one repair removes much. The loss comes from the way the steps work together, and you change that by redesigning the flow.",
            "An honest choice for the sponsor prevents the project from spending money on seven repairs that together hardly reach the goal."
          ],
          "simpler": [
            "Think of a garden hose that leaks a little in seven places. Patching seven times takes a lot of time and most of the water still leaks. A new hose is then smarter.",
            "Think of a team that feels a small delay every week, each time in a different place. Then nobody is to blame, but the whole schedule does not work. You have to revise the schedule itself."
          ],
          "ask": [
            "r2",
            "c1"
          ]
        }
      ],
      "said": "What you hear on projects: “Keep the scope as it is. If we find something new later, we have it covered.”",
      "recall": [
        {
          "q": "After Analyse two categories carry 122 of the 200 late requests. The sponsor wants to keep the wide scope for fear of criticism from the board. What is the best reaction?",
          "kind": "best",
          "options": [
            "Ask to narrow the scope, with an honest explanation to the board of what 61% of the problem means",
            "Keep the wide scope and put the two categories as a priority in the plan, so that nobody loses anything",
            "Narrow the scope quietly and mention it first in the final report",
            "Start a second project for the other five categories, so that the wide scope stays"
          ],
          "answer": "Ask to narrow the scope, with an honest explanation to the board of what 61% of the problem means",
          "close": "Keep the wide scope and put the two categories as a priority in the plan, so that nobody loses anything",
          "why": "Narrowing with an explanation to the board is honest and gives the two categories the effort. A wide scope with priority is the close alternative and wins if the board requires the wide scope and the effort is split anyway."
        },
        {
          "q": "The goal is to go from 33% to 15% late requests, with 600 requests per half year. Now 200 are late. How many late requests must disappear?",
          "number": 110,
          "tolerance": 1,
          "unit": "",
          "why": "15% of 600 is 90, so 200 − 90 = 110. That is 55% of the current late requests.",
          "hint": "Compute 15% of 600 and subtract from 200."
        },
        {
          "q": "A pareto shows seven bars of 10 to 18% and no bend. The sponsor asks for an improvement plan per bar. What do you say?",
          "options": [
            "We will, but the largest three get more time",
            "That the problem sits in the flow: a redesign, a smaller goal or stopping",
            "That the pareto does not work and that we must go back to Measure to count again",
            "That a plan per bar is possible, but the goal then gets lower"
          ],
          "answer": "That the problem sits in the flow: a redesign, a smaller goal or stopping",
          "why": "Without vital few, pulling at separate bars helps little; the system must change. Going back to Measure is too much and a plan per bar with a lower goal is still seven repairs."
        },
        {
          "q": "One of the two largest bars is “design”, at 27%. The design manager attends the presentation. What is the best name for the bar?",
          "options": [
            "“Waiting for design capacity”, a step in the flow, after you showed it to them in private",
            "“Design”, because that is how it stands in the log and changing it looks like glossing over",
            "“Other”, so that nobody feels singled out",
            "“Design, understaffed”, so that the cause is clear at once"
          ],
          "answer": "“Waiting for design capacity”, a step in the flow, after you showed it to them in private",
          "why": "Naming a step in the flow and showing it first in private respects the manager and stays honest. “Other” falsifies the pareto, “understaffed” is an assumption about the cause and “design” singles out the department."
        }
      ],
      "practice": [
        {
          "q": "Two bars of the pareto carry 61% of the problem, and the sponsor wants to keep the scope. What can you put to them at the tollgate? Select all that apply.",
          "kind": "all",
          "options": [
            "Narrow the scope to those two bars",
            "Keep the goal and say honestly that it may be missed",
            "Quietly narrow the scope and report it later",
            "Move the goal to a feasible number",
            "Widen the scope so that more categories take part"
          ],
          "answers": [
            "Narrow the scope to those two bars",
            "Keep the goal and say honestly that it may be missed",
            "Move the goal to a feasible number",
            "Widen the scope so that more categories take part"
          ],
          "why": "The sponsor chooses from narrowing, keeping the goal with a risk, moving the goal or widening the scope. Narrowing quietly takes that choice away."
        },
        {
          "q": "You use words from this topic with a new colleague. Match each term to its description.",
          "kind": "match",
          "pairs": [
            [
              "Rescoping",
              "Consciously adjusting scope, goal and plan on paper, through the sponsor"
            ],
            [
              "Vital few",
              "The few bars that carry most of the problem"
            ],
            [
              "Flat chart",
              "No bend: the problem sits in the process as a whole"
            ],
            [
              "Naming a bar as a step",
              "“Waiting for design capacity” instead of “design”"
            ]
          ],
          "why": "Rescoping is consciously adjusting the scope, and the vital few are the large bars. A flat chart points at the system, and a step name points at the flow and not at people."
        }
      ],
      "situation": {
        "scene": "The Analyse tollgate is tomorrow. The sponsor says: “Keep the scope, the board does not want a smaller project. And do not let ‘design’ stand out: the design manager sits in the steering group.”",
        "ask": "What do you say?",
        "model": "“I leave the pareto as it is, otherwise the steering group signs for a picture that is not right. I call the bar ‘waiting for design capacity’ and I will see the manager first this afternoon. For the scope I put three choices with the costs, so that the board sees that narrowing keeps the goal achievable.”",
        "rubric": [
          "Refuses to adjust the pareto, with a reason",
          "Names the bar as a step and shows the manager first",
          "Puts three scope choices with costs"
        ],
        "pushback": {
          "lines": [
            "“Then my own charter was wrong. The board must not hear that.”",
            "“You are making the project smaller and my role too.”"
          ],
          "model": "“The charter was right with what we knew then; now we know more, and that is the purpose of Analyse. Your role does not get smaller: you decide on a sharper project that can reach its goal. I will help you find the words for the board.”",
          "rubric": [
            "Places the charter in what was known then",
            "Rephrases the sponsor’s role positively",
            "Offers help with the message"
          ]
        }
      },
      "sayIt": "Explain to a sponsor in 60 seconds why a pareto at the tollgate is a reason to narrow the scope and what that means for the goal.",
      "terms": [
        {
          "term": "Rescoping",
          "def": "Deliberately and in writing changing scope, goal and plan with the sponsor, for example at a tollgate."
        },
        {
          "term": "Tollgate",
          "def": "The decision moment at the end of a phase at which the sponsor signs for what the phase delivered."
        }
      ]
    },
    {
      "id": "pm.analyse.hypothesis",
      "gist": "A cause is a hypothesis until data back it; you ask what you would see if it were true and what if it were not.",
      "title": "A cause is a hypothesis",
      "pre": [
        {
          "q": "A planner says: “The requests are late because paper forms arrive incomplete.” Nothing has been counted yet. What is that statement?",
          "options": [
            "A fact, because the planner works with the forms daily and sees it happen himself",
            "A root cause, because it names a concrete cause",
            "A hypothesis: a testable statement that data can confirm or refute",
            "An open question, because nobody has measured it yet"
          ],
          "answer": "A hypothesis: a testable statement that data can confirm or refute",
          "why": "A concrete, testable statement without data is a hypothesis. Experience does not make it a fact; an open question is a question without a statement."
        }
      ],
      "parts": [
        {
          "id": "hypothesis",
          "title": "A cause is a hypothesis",
          "teach": [
            "A planner says: “The requests are late because paper forms arrive incomplete.” Nothing has been counted yet. In DMAIC, such a cause in Analyse is a hypothesis: a statement you can test, not an outcome. That is not criticism of the team. It prevents Improve from being built on a statement that nobody has checked.",
            "Testable means that data can confirm or refute it. That works if the statement names a group, a measure and a direction: paper requests are late more often than online ones. “Design needs more people” is a solution. “People do not care” is a judgement. “Late requests are a problem” is a finding without a cause."
          ],
          "why": [
            "As long as nobody has tested the statement, it may or may not be true. Calling it a hypothesis keeps clear that the testing still has to happen.",
            "Data can only confirm or refute a statement if it says what to count and which way it goes. Without that, every outcome fits the statement."
          ],
          "simpler": [
            "Think of a weatherman who says: “Tomorrow it will rain.” That is a prediction that tomorrow can prove right or wrong. Until then it is a proposal, not a fact. That is how you treat a cause that nobody has measured yet.",
            "Think of a friend who says: “It will be a nice evening.” You cannot test that. If they say: “Most guests stay until midnight”, you can count and see whether they were right."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "two",
          "title": "Two questions beforehand",
          "teach": [
            "Ask two questions before you look at data: what do we see if this is true, and what do we see if it is not true? Write down both. If you cannot name anything that would change your mind, it is a conviction and not a hypothesis. That prevents you from bending the data to your idea afterwards."
          ],
          "why": [
            "Someone who only thinks about what the data mean after seeing them almost always finds a reason why they fit their idea. Writing it down beforehand fixes the yardstick."
          ],
          "simpler": [
            "Think of a coach who says beforehand: “If the practice works, the team scores more goals on Saturday.” Afterwards they can check. If they say only after the match what they had expected, it is always right."
          ],
          "example": {
            "kind": "worked",
            "text": "The team has three theories about late requests. A: paper and e-mail forms arrive incomplete more often. B: design is understaffed, so the wait grows with the queue. C: the quote template confuses customers, who then accept slowly.\n\nA: if true, a larger share late for paper than online and more returned requests; if not true, an equal share. B: if true, a longer wait with a longer queue; if not true, no relation. C: if true, a long wait at “customer accepts”; if not true, a short one. From the process map of Measure we know the wait at “customer accepts” is 1 day of the 9: C can explain only a small part."
          },
          "ask": [
            "r1"
          ]
        },
        {
          "id": "proof",
          "title": "What counts as evidence",
          "teach": [
            "Evidence is a measurement or count from the process, with the same definitions as the baseline, that could also have come out differently. An opinion, however senior, a story about one case or a feeling of “we see it often” is a clue, not evidence. Ask of each piece: could this have shown the opposite?",
            "Clues are valuable though: experience is a good source of theories. If the head of planning says: “In twenty years it has always been the forms”, you write that down as a theory, with a test next to it, until data show it is right. You do not note it as a fact and you do not leave it out."
          ],
          "why": [
            "A measurement that could only give one answer proves nothing. Only a measurement that could also have shown the opposite can really tell an idea from a guess.",
            "Experience often points in the right direction, but it is coloured by what someone remembers. A test takes it out of one person’s head and makes it checkable."
          ],
          "simpler": [
            "Think of a judge. A witness who says “I am sure” is a clue. Camera footage that could also have shown that the suspect was not there is evidence.",
            "Think of an old mechanic who says it is always the spark plugs. That is a good reason to check the spark plugs first. Only when the meter confirms it does it go in the file as a fact."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "lists",
          "title": "Three lists",
          "teach": [
            "Keep three lists, on the wall or in the report. Facts: measured, with source. Theories: hypotheses with their test. Open questions: what is still unknown. Mark each statement with the list it is on.",
            "Teams mix the lists up: a theory repeated three times in a meeting starts to look like a fact. “Of the 300 requests last quarter, 100 were late” (source: system time stamps) is a fact. “Paper is late more often” is a theory."
          ],
          "why": [
            "By giving each statement a fixed place, it stays visible what is shown and what still has to be tested. A repeated opinion then cannot quietly become a fact.",
            "Repetition makes a statement familiar, not true. Only a source or a test changes its status."
          ],
          "simpler": [
            "Think of a detective with a pinboard. On one side hang the proven things, such as a fingerprint. On the other side the suspicions, and below that what they do not know yet. That way they do not confuse a suspicion with a fact.",
            "Think of a rumour that everybody at the office repeats. The more often you hear it, the truer it seems. But until someone checks it, it stays a rumour."
          ],
          "ask": [
            "r3",
            "c0",
            "c1"
          ]
        }
      ],
      "said": "What you hear on projects: “This is the cause, everybody here knows that.”",
      "recall": [
        {
          "q": "Which statement is a testable hypothesis?",
          "options": [
            "Design needs more people",
            "The process is slow because people do not care enough and the motivation in the whole team is missing",
            "Late requests are a problem for the customer",
            "Paper and e-mail requests are late more often than online ones, because they arrive incomplete"
          ],
          "answer": "Paper and e-mail requests are late more often than online ones, because they arrive incomplete",
          "why": "Only the first names a group, a measure and a direction that data can confirm or refute. The other three are a judgement, a finding without a cause and a solution."
        },
        {
          "q": "The theory is: design is understaffed, so the wait grows with the queue. What would you see if it is not true?",
          "options": [
            "The lead time of requests is on average longer than the promised ten days",
            "The wait before design does not change with the number of open requests in the queue",
            "The design manager says that their team is understaffed",
            "The number of returned requests is higher in busy weeks"
          ],
          "answer": "The wait before design does not change with the number of open requests in the queue",
          "why": "If the wait does not move with the queue, that does not support the theory. A lead time above ten days or a statement of the manager says nothing about it, and returned requests belong to another theory."
        },
        {
          "q": "In the meeting the head of planning says: “In twenty years it has always been the forms.” How do you record that?",
          "options": [
            "As a fact, because they have the most experience with the process",
            "Not really, because opinions have no place in Analyse",
            "As a theory with a test next to it, until data show it holds",
            "As a fact, as soon as two others in the room agree"
          ],
          "answer": "As a theory with a test next to it, until data show it holds",
          "why": "Experience is a good source of theories. A theory with a test keeps the statement serious and testable. Noting it as a fact without data is not possible, and leaving it out wastes knowledge."
        },
        {
          "q": "“Of the 300 requests last quarter, 100 were late” (source: system stamps). In which list does this belong?",
          "options": [
            "Facts: it is measured and the source is given",
            "Theories: it is a statement about the process",
            "Open questions: the stamps may be wrong",
            "No list: it is a result of Measure and does not belong in Analyse"
          ],
          "answer": "Facts: it is measured and the source is given",
          "why": "A measured number with a source is a fact. That the stamps may be wrong is a check from Measure, and the baseline belongs in Analyse as the starting point."
        }
      ],
      "practice": [
        {
          "q": "Your team wants to know whether a theory is proven. What counts as evidence? Select all that apply.",
          "kind": "all",
          "options": [
            "The opinion of the most experienced planner in the room",
            "A story about one striking request",
            "A count from the process, with the same definitions as the baseline",
            "The feeling that you see it often",
            "A measurement that could also have shown the opposite"
          ],
          "answers": [
            "A count from the process, with the same definitions as the baseline",
            "A measurement that could also have shown the opposite"
          ],
          "why": "Evidence is a measurement or count that could also have come out differently. An opinion, a story about one case and a feeling are clues, not evidence."
        },
        {
          "q": "You put statements from the wall on the right list. Match each list to what belongs on it.",
          "kind": "match",
          "pairs": [
            [
              "Fact",
              "Measured, with source"
            ],
            [
              "Theory",
              "A hypothesis with a test next to it"
            ],
            [
              "Open question",
              "Still unknown, not yet measured"
            ],
            [
              "Clue",
              "An opinion or story: useful, but not evidence"
            ]
          ],
          "why": "A fact is measured with a source, a theory has a test and an open question is still unknown. A clue is useful for a theory, but proves nothing."
        }
      ],
      "situation": {
        "scene": "In the team meeting an experienced planner says for the third time that it is the forms. Others nod. You want to test it first, and the team lead says: “Everybody knows this, do not make it difficult.”",
        "ask": "What do you say?",
        "model": "“I think the planner is right and I want to be able to show it. What would we see if it is true? Paper requests are late more often than online ones. And if not? Then they are late equally often. Counting that takes an afternoon, and then the board knows it too.”",
        "rubric": [
          "Admits that the planner may be right",
          "Says what you would see if it is true and if it is not",
          "Keeps the test small"
        ],
        "pushback": {
          "lines": [
            "“If we have to test every theory, we will never do anything.”",
            "“And if the data show the opposite? Then I have been wrong three times.”"
          ],
          "model": "“Not every theory, only the few for which Improve will cost a lot; this is one. And if the data say otherwise, you have found something valuable: a cause we should not tackle, or one we should complement.”",
          "rubric": [
            "Limits testing to what costs a lot",
            "Takes the shame out of a refutation",
            "Stays respectful"
          ]
        }
      },
      "sayIt": "Explain to a team lead in 60 seconds why a cause is a hypothesis until data back it, and which two questions you ask.",
      "terms": [
        {
          "term": "Hypothesis",
          "def": "A testable statement about a cause, which data can show to be right or wrong."
        },
        {
          "term": "Evidence",
          "def": "A measurement or count from the process, with the same definitions as the baseline, that could have turned out differently."
        },
        {
          "term": "Three lists",
          "def": "Three separate lists: what is measured, what still has to be tested and what is not yet known."
        }
      ]
    },
    {
      "id": "pm.analyse.evidence",
      "gist": "Three simple tests with simple numbers: a stratified comparison, a scatter plot and a before-and-after on a run chart.",
      "title": "Simple evidence",
      "pre": [
        {
          "q": "The theory is: paper and e-mail requests are late more often than online requests. For last quarter you have each request’s channel and whether it was late. What is the simplest test?",
          "options": [
            "Compare the largest and the smallest week",
            "Compute the average number of late requests of the whole quarter",
            "Make a run chart of the weekly number of late requests",
            "Put the share of late requests per channel side by side"
          ],
          "answer": "Put the share of late requests per channel side by side",
          "why": "The theory compares two groups, so you put the shares per group side by side. The average, a run chart over time and two single weeks answer another question."
        }
      ],
      "parts": [
        {
          "id": "compare",
          "title": "Groups side by side",
          "teach": [
            "You want to know whether paper and e-mail requests are late more often than online ones. Put the share of late requests per group side by side, with the same definition of “late”. Last quarter: online 180 requests, 40 late, so 22%. Paper and e-mail 120 requests, 60 late, so 50%.",
            "You divide the number of late requests by the number of requests of that group, not by the total of both. The difference is 28 percentage points, more than double. That supports the hypothesis, but does not say why paper lags behind."
          ],
          "why": [
            "A count grows with the size of the group: a bigger group has more late requests even at the same share. Dividing by the group’s own size removes that effect and leaves the share.",
            "Dividing by the total of all requests would mix the groups up. Only the share within its own group says how often it goes wrong there."
          ],
          "simpler": [
            "Think of two basketball players. One throws many balls and scores many, the other throws few and scores few. If you compare only the counts, the first wins. The percentage shows who aims better.",
            "Think of two classes in which pupils arrive late. In the large class there are more, simply because there are more pupils. Only when you look at the share per class do you see which class really has a problem."
          ],
          "example": {
            "kind": "worked",
            "text": "You test theory A: paper and e-mail forms are late more often. The log of last quarter has 300 requests of family A: online 180, paper or e-mail 120. Of the online requests 40 are late (22%), of paper and e-mail 60 (50%). The same definition of late, the same source, the same quarter.\n\nYou note: “supports the theory: 50% against 22%; does not say why, and channel may relate to request type”. You plan a split by request type and then a small pilot with a check at the form."
          },
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "scatter",
          "title": "The scatter plot",
          "teach": [
            "A scatter plot shows two things at once. Each dot is a week: on one axis the suspected cause (open requests at design), on the other the effect (wait in days). You read direction and strength, without formulas.",
            "If the cloud rises from bottom left to top right and lies close around a line, there is a strong positive relation: more of one goes with more of the other. A wide cloud is a weak relation. A cloud with no direction is no relation. If the queue goes from 10 to 40 requests and the wait from 1 to 4 days, with dots close around a line, that is strong and positive."
          ],
          "why": [
            "Two measurements per week show whether they move together. If one rises when the other rises, the dots form a rising line.",
            "The closer the dots lie to a line, the better you can predict one number from the other. A wide cloud means that more is going on."
          ],
          "simpler": [
            "Think of people’s weight against their height. Taller people usually weigh more, so the dots rise. There are exceptions, but the cloud has a clear direction.",
            "Think of the number of letters in a surname against salary. The dots form a cloud with no direction: a longer name does not mean more pay. So there is no relation."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "median",
          "title": "The median and the run chart",
          "teach": [
            "A run chart is a line of a number over time, for example the number of late requests per week. The median is the middle number when you put them in order. For weeks with 4, 9 and 7 late requests, sorted that is 4, 7, 9, so the median is 7. With an even number of values you take the average of the two middle ones.",
            "Take the median of the baseline, the measurement from before your intervention in Measure, and draw it as a straight line. That gives you a fixed yardstick to see later whether something changes."
          ],
          "why": [
            "The median only looks at the order, not at how large the extreme values are. One outlier moves the middle by at most one place, while it pulls the average along fully.",
            "A line with a fixed yardstick shows whether new points lie structurally higher or lower than what was normal. Without that yardstick a point is just a point."
          ],
          "simpler": [
            "Think of a row of people in order of height. The middle person is the median. If one giant stands at the end, the middle person stays the same. An average would rise.",
            "Think of a mark on the door frame that shows how tall a child was. Later you see from that mark whether the child has grown. Without the mark you do not know."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "shift",
          "title": "Recognising a shift",
          "teach": [
            "After an intervention you draw the new weeks on the same run chart. Six or more points in a row below the median is a shift: the process really sits lower. Points that lie exactly on the median do not count and do not break the run.",
            "These three tests (stratified comparison, scatter plot and run chart) show a pattern worth investigating, not proof that the cause works. A relation between two things can come from a third, and a before-and-after can miss another effect. Use them as a first step and state the limit."
          ],
          "why": [
            "A chance run of six points on the same side of the median is rare. Such a run therefore points more to a real change than to chance.",
            "A before-and-after compares two periods, but the world may have changed in that time too. That is why the cause stays a suspicion until you test it on purpose."
          ],
          "simpler": [
            "Think of a coin you toss. Six heads in a row can happen, but it is rare. In the same way six weeks in a row under the usual line do not often arise by themselves: something probably changed.",
            "Think of someone who loses weight after a new diet and thinks the diet works. Maybe they also exercised more. A before-and-after shows that something changed, not what caused it."
          ],
          "ask": [
            "r2",
            "c1"
          ]
        }
      ],
      "said": "What you hear on projects: “Put it in a chart, then we will see.”",
      "recall": [
        {
          "q": "Paper and e-mail: 120 requests, 60 late. Online: 180 requests, 40 late. What percentage of the online requests is late?",
          "number": 22.2,
          "tolerance": 0.2,
          "unit": "%",
          "why": "40 ÷ 180 = 0.222, so 22.2%. You divide the late requests by the number of requests of that group, not by the total of 300.",
          "hint": "Divide 40 by 180."
        },
        {
          "q": "A scatter plot of 10 weeks shows the wait at design rising from 1.5 to 6.4 days as the queue grows from 20 to 65 requests, with dots close to a line. What do you read?",
          "options": [
            "A weak positive relation: the dots form a cloud without a clear line",
            "A strong positive relation: a longer queue goes with a longer wait",
            "A strong negative relation: a longer queue goes with a shorter wait",
            "No relation: at a given queue length different waits occur"
          ],
          "answer": "A strong positive relation: a longer queue goes with a longer wait",
          "why": "The dots rise and lie close to a line: strong and positive. Negative would mean falling, weak a wide cloud, and no relation a flat cloud."
        },
        {
          "q": "The median of the baseline is 8 late requests per week. After a check at the form the weeks are 6, 5, 7, 8, 5, 6 and 4. Is there a shift?",
          "options": [
            "No: the 8 lies on the median and breaks the run below the median, so there are five points left",
            "No: a shift needs at least ten points",
            "Yes, but just when the values are at least two below the median",
            "Yes: six points in a row below the median; the 8 on the median is skipped"
          ],
          "answer": "Yes: six points in a row below the median; the 8 on the median is skipped",
          "why": "Points on the median are skipped. Without the 8 six points remain below the median: a shift. The break and the minimum of ten are common misunderstandings, and a margin of two is no rule."
        },
        {
          "q": "The baseline has 9, 7, 8, 10, 6, 8, 9, 7, 11, 8, 9 and 7 late requests per week. What is the median?",
          "options": [
            "6",
            "7",
            "8",
            "9"
          ],
          "answer": "8",
          "why": "Sorted: 6, 7, 7, 7, 8, 8, 8, 9, 9, 9, 10, 11. The middle values are the sixth and seventh, 8 and 8, so the median is 8."
        }
      ],
      "practice": [
        {
          "q": "You compare the shares of late requests of two groups. What do you do right? Select all that apply.",
          "kind": "all",
          "options": [
            "You use the same definition of “late” for both groups",
            "You divide the number of late requests by the number of requests of that group",
            "You compare the numbers of late requests without dividing",
            "You take the same source and the same quarter",
            "You compare the best week of one group with the worst of the other"
          ],
          "answers": [
            "You use the same definition of “late” for both groups",
            "You divide the number of late requests by the number of requests of that group",
            "You take the same source and the same quarter"
          ],
          "why": "A fair comparison uses the same definition, source and period, and divides per group. Counts without dividing and picked weeks distort the picture."
        },
        {
          "q": "You explain three tools to a colleague. Match each term to its description.",
          "kind": "match",
          "pairs": [
            [
              "Scatter plot",
              "Each dot is a week, with cause and effect on the two axes"
            ],
            [
              "Median",
              "The middle number when you put the values in order"
            ],
            [
              "Run chart",
              "A number over time, with the median as a line"
            ],
            [
              "Shift",
              "Six or more points in a row on the same side of the median"
            ]
          ],
          "why": "A scatter plot shows cause and effect per week, and the run chart shows a number over time. The median is the middle value, and a shift is a run on one side of it."
        }
      ],
      "situation": {
        "scene": "You show the planning manager the comparison: 22% late online, 50% for paper and e-mail. He says: “So paper forms are the problem. Ban them.”",
        "ask": "What do you say?",
        "model": "“The numbers support the theory, and the difference is large. But they do not say why paper lags: it may be the form, or the customers who choose paper. I want to see the split by request type first and try a check at the form for four weeks. Banning can follow later, with proof.”",
        "rubric": [
          "Acknowledges what the number supports",
          "Says what it does not prove",
          "Proposes a small pilot before banning"
        ],
        "pushback": {
          "lines": [
            "“A four-week pilot is too long. I want a result now.”",
            "“50% against 22% is clear, is it not? Why more research?”"
          ],
          "model": "“Within the pilot you have a first picture after two weeks. The difference is clear, but it does not say that banning helps: customers who choose paper may also send more complicated requests. The pilot shows that before you lose customers.”",
          "rubric": [
            "Gives a first result after two weeks",
            "Explains that a difference is not a cause",
            "Names what a ban can cost"
          ]
        }
      },
      "sayIt": "Explain to a manager in 60 seconds how you test a hypothesis with a stratified comparison and what the result does not prove.",
      "terms": [
        {
          "term": "Stratified comparison",
          "def": "Putting the share or average per group side by side, with the same definition and source."
        },
        {
          "term": "Scatter plot",
          "def": "A chart in which each dot is a case (here a week), with the suspected cause on one axis and the effect on the other."
        },
        {
          "term": "Shift",
          "def": "Six or more points in a row on the same side of the median; points on the median do not count."
        }
      ]
    },
    {
      "id": "pm.analyse.traps",
      "gist": "A relation is not a cause; watch for a third factor, few points and picked weeks, and test by switching the cause on and off.",
      "title": "Traps in evidence",
      "pre": [
        {
          "q": "In weeks with more incomplete forms the wait before design is longer. A colleague says: “So incomplete forms cause the wait.” What is the first point of doubt?",
          "options": [
            "That a third factor, such as the number of requests per week, can make both rise",
            "That the data come from the log, and logs are not reliable enough to prove anything",
            "That the wait is an average, and averages are misleading",
            "That the relation is not large enough to see in a chart"
          ],
          "answer": "That a third factor, such as the number of requests per week, can make both rise",
          "why": "Two things that rise together can have a common cause, such as volume. The source, the average and the visibility are not the core of the doubt."
        }
      ],
      "parts": [
        {
          "id": "third",
          "title": "A third factor and other traps",
          "teach": [
            "In busy weeks there are more incomplete forms and a longer wait. Does it look as if the forms cause the wait? Not necessarily: a third factor, the busyness, can push both up. A relation is not a cause. Always ask: what could make both rise, such as volume, season or staff? Split the weeks by that factor and see whether the relation stays.",
            "Three other traps. Too few points: four weeks hardly tell chance from a pattern. Picking weeks: whoever starts from the week that turned out well always sees what they look for, so fix in advance which period you use. Regression to the mean: after an extremely bad week a better one usually follows, even without an intervention. So do not measure the effect on only the worst week."
          ],
          "why": [
            "If the busyness pushes two things up at the same time, those two move together without one causing the other. A relation only shows that they go together.",
            "An extreme week is often partly chance. Chance usually does not repeat, so the next week turns out more ordinary, even if you do nothing."
          ],
          "simpler": [
            "Think of ice cream sales and swimming accidents: both rise in summer. The ice creams cause nothing, the heat pushes both up. Always look for such a third factor before you declare a cause.",
            "Think of a footballer who has a top season. The next season they usually score less, even if nothing changed. Whoever credits their new boots confuses chance with a cause."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "onoff",
          "title": "Switching on and off",
          "teach": [
            "The strongest test is to switch the cause on and off, with a prediction beforehand. Switch the check at the form on for four weeks, then off, then on. Predict beforehand that the wait at equal volume falls by half a day and rises again. If the effect follows the switch every time, the cause is strongly verified.",
            "A small pilot with a prediction is worth more than a lot of passive data from a log, because you decide when the cause is there. So compare at equal volume. A scatter plot from the log is still a cheap first look if you cannot intervene."
          ],
          "why": [
            "If the effect follows the switch while everything else stays equal, a third factor cannot be the explanation. It would not move with your choice.",
            "In a log, chance and circumstances decide when the cause is there. In a pilot you decide that yourself, and that rules out the third factor."
          ],
          "simpler": [
            "Think of a lamp that does not light. You flip the switch on and off yourself, and each time the light follows. Because you chose the moments, nothing else can explain it: the switch does it.",
            "Think of a cook who puts salt in the soup for two weeks and leaves it out for two weeks. If the customer says each time that the soup was better with salt, that is more convincing than a survey about the soup."
          ],
          "example": {
            "kind": "faded",
            "text": "For eight weeks the team notes the requests per week, the number incomplete and the wait before design. Requests: 20, 22, 25, 25, 30, 32, 35, 38. Incomplete: 4, 4, 5, 5, 6, 6, 7, 8. Wait in days: 2.0, 2.2, 2.6, 2.8, 3.4, 3.7, 4.1, 4.5. The team: “The more incomplete forms, the longer the wait. Improve the forms and the wait goes down.”",
            "ask": "What is wrong with this conclusion, and what do you do?",
            "reveal": "The incomplete share is about 20% every week (4 of 20, 5 of 25, 8 of 38 is 21%). The number of incomplete forms thus rises with volume, and so does the wait: both follow the third factor. The relation does not show that incomplete forms cause the wait. Eight points are also few.\n\nYou test by switching on and off: four weeks with a check at the form, with the prediction that the incomplete share falls below 10% and the wait at equal volume falls by half a day, then four weeks off. Only when the effect follows the switch is the cause verified. For an expensive decision, such as permanent staff, you ask a statistician or Black Belt to review the pilot."
          },
          "ask": [
            "r0"
          ]
        },
        {
          "id": "pvalue",
          "title": "The p-value",
          "teach": [
            "Sometimes a statistician shows a p-value. A p-value is the probability of a difference of this size or larger if nothing is going on. If it is small, for example below 5%, such a difference rarely occurs by chance alone.",
            "But 5% is an agreement, not a law, and the p-value says nothing about the importance of the difference. It also does not predict whether the difference will come back. So always ask two things: what is the p-value and how many days is the difference?"
          ],
          "why": [
            "The p-value assumes “nothing is going on” and looks at how strange the measured result would then be. The stranger, the less likely chance alone explains it.",
            "A small p-value says that a difference is unlikely to be accidental, not that it is large. With a lot of data a small difference can still give a small p-value."
          ],
          "simpler": [
            "Think of someone who tosses heads six times in a row. With a fair coin that is rare. The p-value is the rarity of what you saw, assuming nothing special is going on.",
            "Think of a smoke alarm that goes off. It says there is probably something, not how big the fire is. The p-value says there is a difference, not how important it is."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "expert",
          "title": "When to call an expert",
          "teach": [
            "Call a statistician or Black Belt (a Lean Six Sigma expert) when the decision is expensive or irreversible, the effect is small against the weekly swing, there are few or skewed data, or several factors influence each other. You decide that. A simple piece of evidence with a clear pattern you can handle yourself.",
            "Ask the expert: which test, why that one, what is the p-value and what does the difference in days mean? Then you keep control and understand what you tell the tollgate."
          ],
          "why": [
            "The more expensive a mistake, the surer you must be. With a small effect or few data, evidence is easily an illusion, and that is where a bad decision costs most.",
            "You do not need to calculate to judge the outcome. With the right questions you check the expert and stay responsible."
          ],
          "simpler": [
            "Think of a fence you put up yourself. For a bridge you have an engineer calculate. The bigger the consequences of a mistake, the sooner you ask an expert.",
            "Think of a client who gets advice from an accountant. They do not have to do the calculation, but they do ask what the advice rests on and how certain it is."
          ],
          "ask": [
            "r3",
            "c0",
            "c1"
          ]
        }
      ],
      "said": "What you hear on projects: “The chart is clear: it goes together, so it is the cause.”",
      "recall": [
        {
          "q": "You want to test whether a check at the form shortens the wait before design. You may try the check for a quarter. What is the best test?",
          "kind": "best",
          "options": [
            "A scatter plot of the weekly incomplete share against the wait over twenty weeks from the log kept by the intake team",
            "Ask the three experienced planners whether the check at the form helps",
            "Switch the check on for four weeks with a prediction beforehand, then off and on again, and compare at equal volume",
            "Compare the best and the worst week to see the difference"
          ],
          "answer": "Switch the check on for four weeks with a prediction beforehand, then off and on again, and compare at equal volume",
          "close": "A scatter plot of the weekly incomplete share against the wait over twenty weeks from the log kept by the intake team",
          "why": "Switching on and off with a prediction shows whether the effect follows the switch. The scatter plot is the close alternative and wins if you cannot intervene or want to look cheaply first; the rest is opinion or two single points."
        },
        {
          "q": "The median is 8 late requests per week. Last week was the worst of the year with 14. You now introduce a fix; next week there are 9. What do you conclude?",
          "options": [
            "The median of 8 is wrong, because the last weeks are higher",
            "The fix works: a fall from 14 to 9 is more than a third",
            "The fix works halfway: five of the six extra late requests disappeared in the week after",
            "Nothing yet: after an extreme week values usually move back towards the median"
          ],
          "answer": "Nothing yet: after an extreme week values usually move back towards the median",
          "why": "An extreme week is usually followed by a more ordinary one, so 14 to 9 proves little. Measure over more weeks and compare with the median."
        },
        {
          "q": "A test of 22% late online against 50% for paper gives p below 0.001. What does that mean?",
          "options": [
            "That paper is the cause of the late requests with more than 99.9% certainty and that the effect is large",
            "That the difference of 28 points is large enough to be important",
            "That such a large difference almost never happens by chance; it says nothing about the size",
            "That the difference will surely come back, because the p-value gives the chance of repetition"
          ],
          "answer": "That such a large difference almost never happens by chance; it says nothing about the size",
          "why": "The p-value is the chance of such a difference by chance alone. It proves no cause and measures no importance. It also does not predict whether the difference will come back."
        },
        {
          "q": "Which of these situations most calls for a statistician or a Black Belt in the team?",
          "options": [
            "A decision to hire three permanent designers, based on twelve weeks with a small effect",
            "A run chart with seven points below the old median after a new check at the intake form of family A",
            "A pareto of 200 records with a clear bend after three bars",
            "A comparison of 22% and 50% late on 300 requests"
          ],
          "answer": "A decision to hire three permanent designers, based on twelve weeks with a small effect",
          "why": "An expensive, irreversible decision with a small effect and little data calls for help. The other three are simple evidence with a clear pattern."
        }
      ],
      "practice": [
        {
          "q": "Two graphs seem to rise together, but that need not be a cause. What can explain the relation without one causing the other? Select all that apply.",
          "kind": "all",
          "options": [
            "A third factor, such as volume, that pushes both up",
            "A trend line drawn in the chart",
            "Chance, because the data have few points",
            "Regression to the mean after an extreme week",
            "A chosen period that happened to turn out well"
          ],
          "answers": [
            "A third factor, such as volume, that pushes both up",
            "Chance, because the data have few points",
            "Regression to the mean after an extreme week",
            "A chosen period that happened to turn out well"
          ],
          "why": "A third factor, chance with few points, regression to the mean and a picked period can all give a relation without a cause. A drawn line does not change the data."
        },
        {
          "q": "You use words from this topic in a talk with an expert. Match each term to its description.",
          "kind": "match",
          "pairs": [
            [
              "Third factor",
              "Something that pushes two things up at once, such as busyness"
            ],
            [
              "Regression to the mean",
              "After an extreme week a more ordinary one often follows, even without an intervention"
            ],
            [
              "P-value",
              "The probability of such a difference if nothing is going on"
            ],
            [
              "Switching on and off",
              "Applying the cause in turns, with a prediction beforehand"
            ]
          ],
          "why": "A third factor pushes two things up at the same time, and regression to the mean follows an extreme week. The p-value measures the probability under chance, and switching on and off is the strongest test."
        }
      ],
      "situation": {
        "scene": "The team shows a chart: over 8 weeks incomplete forms and wait rise together. The sponsor says: “Clear. Add two people to check the forms.”",
        "ask": "What do you say?",
        "model": "“They rise together, but both follow volume: the incomplete share stays around 20% every week. Two people cost two annual salaries. Give me four weeks to switch the check on and see whether the wait falls at equal volume. Then we know whether it is the forms.”",
        "rubric": [
          "Points to volume as the third factor",
          "Names the cost of being wrong",
          "Proposes an on-off pilot with a duration"
        ],
        "pushback": {
          "lines": [
            "“Four weeks is too long. The customers are waiting.”",
            "“The relation is clear, is it not? A chart does not lie.”"
          ],
          "model": "“A temporary check without new people we can switch on tomorrow, so customers do not wait longer. The chart does not lie, but it only says both go with volume. That is why I test it before you commit salaries.”",
          "rubric": [
            "Offers a fast, cheap step",
            "Says what the chart does and does not show",
            "Links the test to the decision"
          ]
        }
      },
      "sayIt": "Explain to a sponsor in 60 seconds why two things that rise together do not prove a cause and how you do test the cause.",
      "terms": [
        {
          "term": "Third factor",
          "def": "A factor, such as volume or season, that makes two things rise at once and so creates a false relation."
        },
        {
          "term": "Regression to the mean",
          "def": "The phenomenon that after an extreme value a more ordinary one usually follows, even without action."
        },
        {
          "term": "P-value",
          "def": "The chance of a difference this large or larger by chance alone; it says nothing about size or importance."
        }
      ]
    },
    {
      "id": "pm.analyse.tollgate",
      "gist": "At the Analyse tollgate the burden of proof matches the cost of the decision; you show uncertainty honestly and ask the sponsor for five decisions.",
      "title": "Defending the analysis at the tollgate",
      "pre": [
        {
          "q": "The same analysis leads to two decisions: a check at the form (two days of work, reversible in a day) and three permanent designers (€285,000 a year). What is the sensible starting point for the evidence?",
          "options": [
            "The same standard for both, so that the report is consistent",
            "A light standard for the reversible check and a heavier one for the permanent staff",
            "The strictest burden of proof for both, because errors can be prevented",
            "No standard for the reversible check: the sponsor decides and the data are supporting"
          ],
          "answer": "A light standard for the reversible check and a heavier one for the permanent staff",
          "why": "The evidence matches what an error costs and whether you can reverse it. An equal or strictest standard wastes time on the check; without a standard the decision becomes an opinion."
        }
      ],
      "parts": [
        {
          "id": "burden",
          "title": "Evidence by decision cost",
          "teach": [
            "The same analysis can lead to two decisions: a check at the form (two days of work, reversible in a day) and three permanent designers (€285,000 a year). At the tollgate the burden of proof fits what a mistake costs. The burden of proof is how much evidence you need before you may decide.",
            "A reversible step that costs little, such as the check, deserves a small pilot with a prediction: a comparison and a run chart are enough. An irreversible decision, such as three permanent designers, asks for more: a pilot with temporary people, a second opinion, sometimes a statistician."
          ],
          "why": [
            "Evidence costs time and money. For a decision you can reverse tomorrow, a lot of evidence is waste, and for a decision you cannot reverse, little evidence is a gamble.",
            "A mistake in a reversible decision is repaired with a day of work. A mistake in an irreversible decision costs a year of salaries."
          ],
          "simpler": [
            "Think of buying a new coat. You try it on and can take it back, so you need not hesitate long. You do not buy a house without an inspection, because you cannot simply reverse that.",
            "Think of a test drive against a purchase. A test drive costs an hour and cannot break anything. Buying a car without a test drive is a decision you cannot undo."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "trial",
          "title": "A pilot with temporary people",
          "teach": [
            "For an expensive decision a pilot is the cheap middle step. Say a designer costs €95,000 a year, and a temporary one costs about the same for the weeks they work. A pilot of four weeks with one temporary designer then costs 95,000 × 4/52, about €7,300. Put that next to the €95,000 a year of one permanent designer: less than 8% of a year.",
            "You learn two things from it: whether the effect follows the staffing, and how big the effect is. Only when that shows do you ask the sponsor for the permanent people. If the effect does not come, you have spent a small amount and avoided a big decision."
          ],
          "why": [
            "A pilot costs a small part of a yearly salary. That buys information for a fraction of what a wrong decision would cost.",
            "A pilot shows what happens when there is more capacity, and that is exactly the question behind the decision. That turns an assumption into a measurement."
          ],
          "simpler": [
            "Think of renting before you buy. You live in the house for a few months and notice whether you like it. It costs a small part of the purchase price and prevents a wrong purchase.",
            "Think of a temporary cook in a restaurant for a season. If you notice that guests return more often, you hire them permanently. If not, you have lost little."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "uncertainty",
          "title": "Showing uncertainty honestly",
          "teach": [
            "Say what you know (measured, with source), how sure you are, what you do not know and what would change your mind. A count with the exception works well: “The queue explains the wait in eight of ten weeks; in two weeks it does not, and we do not yet know why.”",
            "A range is more honest than a point estimate. Certainty you do not have costs you credibility as soon as a number turns out wrong. Doubt you do not have does too. False precision such as “80% certainty” sounds hard, but is rarely measured."
          ],
          "why": [
            "An exception you mention yourself shows that you looked at the data and hide nothing. If a listener finds the exception themselves, it looks concealed.",
            "A precise number gives the impression that it was measured. If it was guessed, your credibility breaks as soon as someone asks."
          ],
          "simpler": [
            "Think of a weather report that says: “Tomorrow is dry, apart from a shower around noon in the east.” That makes you trust it more than a report that only says that tomorrow is dry.",
            "Think of a doctor who says: “This works for most patients, but not for everyone.” They show what they know and what not. That is more credible than “this always works”."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "hippo",
          "title": "The HiPPO and the five decisions",
          "teach": [
            "The opinion of the highest-paid person in the room (HiPPO) often outweighs the data. Catch that: have the hypotheses and their tests written down beforehand, show the data first and ask for the opinion only then, and talk to the HiPPO in private beforehand. Their experience is your best hypothesis, so test it.",
            "What must the sponsor decide at the end of Analyse? One: which causes Improve will tackle. Two: whether scope and goal still hold. Three: what money and people Improve gets. Four: who owns the causes outside the project. Five: go on, in what form, or stop. Put those five on one page, with your recommendation. On an A3 this is the left half: the story from Define to Analyse."
          ],
          "why": [
            "People give more weight to those higher in the organisation. A test fixed beforehand moves the discussion from who speaks to what the data show.",
            "Without a fixed list a tollgate drifts to whatever is loudest. A fixed list forces every open question into one of five decisions, so nothing stays without an owner."
          ],
          "simpler": [
            "Think of a meeting where the director says first what they think. The rest nod. If you show the figures first and only then ask what they think, they test their opinion against the figures instead of drowning them out.",
            "Think of a pre-flight checklist with a fixed set of items. Because the items are fixed, nothing is skipped and the captain does not rely on memory. Five fixed decisions do the same for the sponsor."
          ],
          "example": {
            "kind": "faded",
            "text": "Your analysis gives two possible decisions. A: a mandatory drawing in the form, two days of work, reversible in a day; evidence: 22% against 50% late per channel and a small pilot. B: three permanent designers, 3 × €95,000 = €285,000 a year; evidence: in eight of ten weeks the wait follows the queue. The head of the unit says: “It is the staffing, I have known that for years. Hire three people.”",
            "ask": "What burden of proof do you ask for each decision, and what do you put to the sponsor?",
            "reveal": "A is light, reversible and cheap: the evidence is enough; you do it as a pilot with a prediction and measure for four weeks. B is expensive and irreversible: eight of ten weeks is strong, but not certain, and two weeks fell outside it. You propose a six-week pilot with two temporary designers: 2 × €95,000 × 6/52 = €21,923, about 8% of a year of the three.\n\nTo the head of the unit beforehand, in private: “Your experience is my best hypothesis; I test it against data before we commit.” On the page for the tollgate: recommendation A directly, B after the pilot, and the five decisions with the uncertainty in words (“eight of ten weeks, two deviating”)."
          },
          "ask": [
            "r2",
            "c0",
            "c1"
          ]
        }
      ],
      "said": "What you hear on projects: “We have enough evidence. Let us decide now.”",
      "recall": [
        {
          "q": "Your analysis supports two decisions: a mandatory drawing in the form (two days, reversible in a day) and three permanent designers (€285,000 a year). The sponsor wants one level of evidence for the report. What is the best reaction?",
          "kind": "best",
          "options": [
            "Two levels: the drawing as a pilot, the permanent staff after a pilot with temporary staff",
            "The highest level for both, so that nobody can criticise the report later and the sponsor is at ease",
            "The lowest level for both, since the evidence points the same way",
            "Support the drawing and leave the permanent staff to the sponsor"
          ],
          "answer": "Two levels: the drawing as a pilot, the permanent staff after a pilot with temporary staff",
          "close": "The highest level for both, so that nobody can criticise the report later and the sponsor is at ease",
          "why": "Two levels let cost and reversibility decide what you must show. The highest level for both is the close alternative and wins if the organisation has one audit rule for all decisions; the rest leaves the costliest choice untested."
        },
        {
          "q": "A six-week pilot with two temporary designers costs 2 × €95,000 × 6/52. How much is that in euros, rounded to a hundred?",
          "number": 21900,
          "tolerance": 100,
          "unit": "€",
          "why": "2 × 95,000 = 190,000 a year; × 6/52 = 21,923, rounded €21,900. That is about 8% of €285,000, the cost of a year for the three permanent staff.",
          "hint": "Compute 190,000 times 6 divided by 52."
        },
        {
          "q": "The design director, the highest paid in the room, says in advance that the cause is staffing. How do you handle it?",
          "options": [
            "You adopt their judgement and test it just if someone asks",
            "You leave their statement out of the report, so that the data speak for themselves",
            "You record the hypothesis and its test beforehand, show the data first and speak to them in private beforehand",
            "You let them speak first, so that the room knows where the limit of the investigation lies and they feel heard by the room"
          ],
          "answer": "You record the hypothesis and its test beforehand, show the data first and speak to them in private beforehand",
          "why": "Their experience is a hypothesis with a test; showing data first and speaking beforehand protects them and the investigation. Adopting it drops the test, leaving it out makes them an opponent and letting them speak first anchors the room."
        },
        {
          "q": "At the tollgate you have to show the uncertainty about the queue and the wait. Which phrasing is best?",
          "options": [
            "“The queue explains the wait.”",
            "“The queue explains the wait with 80% certainty.”",
            "“There is some indication that the queue plays a role, but more research is needed before we say anything.”",
            "“The queue explains the wait in eight of ten weeks; in two weeks it does not, and we do not yet know why.”"
          ],
          "answer": "“The queue explains the wait in eight of ten weeks; in two weeks it does not, and we do not yet know why.”",
          "why": "A count with the exception and what you do not know is honest and testable. The most definite sentence hides two weeks, the vaguest is unusable and “80% certainty” is false precision."
        }
      ],
      "practice": [
        {
          "q": "You prepare the page for the Analyse tollgate. Which decisions do you put to the sponsor? Select all that apply.",
          "kind": "all",
          "options": [
            "Which causes Improve will tackle",
            "Which decision about the causes you take without the sponsor",
            "Which mistakes the sponsor made in Define",
            "What money and people Improve gets",
            "Go on, in what form, or stop"
          ],
          "answers": [
            "Which causes Improve will tackle",
            "What money and people Improve gets",
            "Go on, in what form, or stop"
          ],
          "why": "The sponsor decides on the causes, the money and people, and going on or stopping. Carrying it out on the shop floor belongs to Improve, and hunting for someone to blame does not fit just culture."
        },
        {
          "q": "You use words from the tollgate with a new colleague. Match each term to its description.",
          "kind": "match",
          "pairs": [
            [
              "Burden of proof",
              "How much evidence you need, by what a mistake costs"
            ],
            [
              "HiPPO",
              "The opinion of the highest-paid person in the room"
            ],
            [
              "Left half of the A3",
              "The story from Define to Analyse: situation, goal, cause"
            ],
            [
              "Pilot with a prediction",
              "A small, reversible step with what you expect said beforehand"
            ]
          ],
          "why": "The burden of proof follows the cost of a mistake, and the HiPPO is the opinion of the highest-paid person. The left half of the A3 is the story up to Analyse, and a pilot with a prediction is the small reversible step."
        }
      ],
      "situation": {
        "scene": "The Analyse tollgate is tomorrow. The sponsor emails: “Put only the good news on the page, the steering group does not want to hear doubt.” You have two deviating weeks and a cause outside your scope.",
        "ask": "What do you answer?",
        "model": "“I put the recommendations first, clear and short. The two deviating weeks and the cause outside our scope go on one line below, so that nobody later says we knew. If the steering group balks at doubt, it cannot trust this decision. Shall we read the wording together?”",
        "rubric": [
          "Starts with the recommendations",
          "Keeps the uncertainty visible, in one line",
          "Offers to read the wording together"
        ],
        "pushback": {
          "lines": [
            "“Doubt confuses the steering group and we lose momentum.”",
            "“If you do not mention it, it does not come up. Why make yourself vulnerable?”"
          ],
          "model": "“One line confuses nobody, and a surprise later costs more momentum than doubt now. I am not making myself vulnerable but reliable: the steering group then knows where we are sure and where we are still testing.”",
          "rubric": [
            "Weighs honesty against momentum",
            "Names the cost of a surprise later",
            "Chooses reliability"
          ]
        }
      },
      "sayIt": "Explain to a sponsor in 60 seconds how much evidence you ask per decision and why you show uncertainty in words.",
      "terms": [
        {
          "term": "Burden of proof",
          "def": "The evidence you ask for a decision; larger if the decision is expensive or irreversible."
        },
        {
          "term": "HiPPO",
          "def": "The opinion of the highest-paid person in the room, which often weighs more than data."
        },
        {
          "term": "Left half",
          "def": "The story from Define to Analyse on one sheet: background, current condition, goal and cause analysis."
        }
      ]
    },
    {
      "id": "pm.analyse.valueadd",
      "gist": "Sort each step of the map: value-adding, necessary but not value-adding, or waste from the eight of Measure.",
      "title": "Value-adding or not",
      "pre": [
        {
          "q": "You have the map of a request with seven steps and 3.5 hours of work. How do you decide whether a step adds value?",
          "options": [
            "You look at whether the step takes long, since long steps are usually the heavy ones and cost the customer most",
            "You ask whether the customer would pay for it, whether it changes the item and goes right first time",
            "You ask the employee whether the step is important, since they know the work",
            "You look at whether the step is in the procedure, since what is there is agreed"
          ],
          "answer": "You ask whether the customer would pay for it, whether it changes the item and goes right first time",
          "why": "Value-adding is defined from the customer’s side: willing to pay, changes the item, right the first time. Duration, the employee’s view of importance and a place in the procedure say nothing about that."
        }
      ],
      "parts": [
        {
          "id": "classes",
          "title": "Three classes for every step",
          "teach": [
            "In DMAIC, Analyse also asks the process itself where the time goes. Take each step of the map from Measure and sort it into one of three classes. Value-adding (VA): the customer would pay for it, the step changes the item or service and it goes right the first time. Necessary but not value-adding: the customer would not pay, but it is required, by law, safety or contract. Waste: the rest, such as waiting, rework or overprocessing, traced back to the eight wastes from Measure.",
            "Ask three questions per step. Would the customer pay for it if they saw it? Does it change the item? Does it go right the first time? Three yes answers is value-adding. “No, but it is required” is necessary. “No” is waste: name which of the eight. Do it with the people who do the work, not at a desk. The sorting is a judgement, so discuss it; the outcome is a conversation, not a measurement."
          ],
          "why": [
            "The customer pays for what changes their request, so that is where the definition starts. What they do not see or want costs time without giving them anything.",
            "Whoever does the work knows what a step does in practice and why it exists. A sorting made at a desk misses that, and then nobody feels they own it."
          ],
          "simpler": [
            "Think of a restaurant visit. The guest pays for the food. The washing up has to happen because hygiene demands it, but nobody pays for it. A plate that has to be made again because it failed is pure waste.",
            "Think of clearing out an attic with the whole family. Together you decide what is kept, what has to stay and what can go. Everyone knows the things from their own corner, so the choices are right and shared."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "calc",
          "title": "How much of the time counts",
          "teach": [
            "Calculate. Process time is the hours of the work itself; lead time is the time from request to finished, waiting included. Add up the hours of each class and divide by the process time: that is the share of the work. Divide by the lead time too: that share of the time is called flow efficiency, and in offices it is often only a few percent. Keep both numbers side by side: a high share of the work and a small share of the time say different things."
          ],
          "why": [
            "The work itself is only a part of the time a request is under way. Two denominators tell two stories: how useful the work is, and how little of the time is spent on it."
          ],
          "simpler": [
            "Think of a trip from home to a holiday destination. The driving itself is only a small part of the whole day, because you also stand in traffic and wait at the border. If you count only the driving, the trip seems much shorter than it felt."
          ],
          "pictures": [
            {
              "id": "pm.analyse.valueadd.strip",
              "alt": "Flow of the seven steps of a request, each with its class and time: waste, value-adding or necessary."
            }
          ],
          "example": {
            "kind": "worked",
            "text": "You sort the map of a request at the grid operator with the people who do the work. Receive and log: waste, 0.25 hours (typing the same data again is overprocessing). Check completeness: waste, 0.5 hours (inspection because 3 of 10 requests are incomplete). Design the connection: value-adding, 1.5 hours. Write the quote: necessary, 0.5 hours (the operator must give a price). Customer accepts: necessary, 0.25 hours. Schedule the crew: necessary, 0.25 hours. Confirm the date: necessary, 0.25 hours.\n\nOf the 3.5 hours, 1.5 hours is value-adding (43%), 1.25 hours necessary (36%) and 0.75 hours waste (21%). Of the 72 hours of lead time, 1.5 hours is value-adding: 2.1%."
          },
          "ask": [
            "r0",
            "r1",
            "c1"
          ]
        },
        {
          "id": "care",
          "title": "Two traps when sorting",
          "teach": [
            "Mind two things. Waste sits in the design of the step, not in the person: say what is in the way, not who does it. And necessary is not forever: ask whether the owner can change the requirement. A check that exists because there are errors is waste that you can drop only when the cause of the errors is gone; until then it stays."
          ],
          "why": [
            "A step is rarely pointless for no reason; it is usually an answer to an error or a requirement. If you remove it without the cause, the problem comes back."
          ],
          "simpler": [
            "Think of a bucket under a leaking roof. The bucket is really waste, but you remove it only when the roof is repaired. First the cause, and only then away with what catches the result."
          ],
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "What you hear on projects: “Every step is needed, otherwise it would not be there.”",
      "recall": [
        {
          "q": "Of the 3.5 hours of work, 1.5 hours is value-adding. What percentage of the process time is that?",
          "number": 42.9,
          "tolerance": 0.2,
          "unit": "%",
          "why": "1.5 ÷ 3.5 = 0.429, so 42.9%. That is the share of the work, not of the time.",
          "hint": "Divide 1.5 by 3.5."
        },
        {
          "q": "The lead time is 72 hours, of which 1.5 hours is value-adding. What percentage of the lead time is that, to one decimal?",
          "options": [
            "0.2%",
            "2.1%",
            "21%",
            "43%"
          ],
          "answer": "2.1%",
          "why": "1.5 ÷ 72 = 0.0208, so 2.1%. That number shows how little of the time the customer gets something they would pay for."
        },
        {
          "q": "A legal safety check on a connection takes 0.5 hours and the customer does not pay for it separately. How do you sort it?",
          "options": [
            "As value-adding, since the customer is safer because of it",
            "As waste, since the customer does not pay for it and it takes time",
            "As necessary but not value-adding, since the law requires it",
            "As waiting, since the connection stands still until the check is done"
          ],
          "answer": "As necessary but not value-adding, since the law requires it",
          "why": "A legal requirement makes a step necessary, even if the customer does not pay for it separately. It could become waste if the law changes; until then it stays. Waiting time is something other than work."
        },
        {
          "q": "Step 2, the completeness check, catches 30% incomplete requests every week. How do you sort it, and what is the long-term answer?",
          "options": [
            "As waste that exists because of defects: remove the cause first, then the check can go",
            "As necessary, since without the check errors enter the design",
            "As value-adding, since the customer is protected against a wrong design and a late quote",
            "As waste: drop the check now, so the lead time becomes shorter"
          ],
          "answer": "As waste that exists because of defects: remove the cause first, then the check can go",
          "why": "The check exists because there are incomplete requests; it is waste, but stays until the cause is gone. Dropping it at once sends errors on to the design."
        }
      ],
      "practice": [
        {
          "q": "Which questions do you ask to sort a step from the map? Select all that apply.",
          "kind": "all",
          "options": [
            "Would the customer pay for it if they saw it?",
            "Is the step in the procedure?",
            "Does the step change the item or the service?",
            "Does the step go right the first time?",
            "Does the employee find the step important?"
          ],
          "answers": [
            "Would the customer pay for it if they saw it?",
            "Does the step change the item or the service?",
            "Does the step go right the first time?"
          ],
          "why": "These three questions together are the definition of value-adding. A place in the procedure and the employee’s opinion say nothing about what the customer gets."
        },
        {
          "q": "A colleague uses words from the map that you do not know. Match each term to its description.",
          "kind": "match",
          "pairs": [
            [
              "Value-adding",
              "The customer would pay for it and it goes right the first time"
            ],
            [
              "Necessary but not value-adding",
              "The customer does not pay for it, but law or contract demands it"
            ],
            [
              "Waste",
              "Not needed by the customer and not required"
            ],
            [
              "Lead time",
              "The time from request to finished, waiting included"
            ]
          ],
          "why": "Value-adding is what the customer wants, necessary is what a requirement imposes and waste is the rest. Lead time is the whole time, waiting included."
        }
      ],
      "situation": {
        "scene": "You sort the map with the planners. The planner of step 1 says: “My step is waste, says your list? I have done this for twenty years. Do you want me to quit?”",
        "ask": "What do you say?",
        "model": "“No, it is not about you. The step, typing the same data again, takes time the customer notices nothing of; that sits in the design of the process. Your work stays needed. I want to look with you at how we remove the typing so that you keep time for what the customer does value.”",
        "rubric": [
          "Separates the step from the person",
          "Says what the customer does not notice",
          "Offers to improve together"
        ],
        "pushback": {
          "lines": [
            "“But my step is needed, otherwise we have no file.”",
            "“You only measure what the customer sees. The internal work then does not count.”"
          ],
          "model": "“The file is needed, the typing is not: if the data go straight from the form into the system, the file stays. And internal work counts: it is necessary if it is required. We drop nothing without asking what makes it necessary.”",
          "rubric": [
            "Separates file from typing",
            "Acknowledges necessary internal work",
            "Promises to ask before dropping"
          ]
        }
      },
      "sayIt": "Explain to a planner in 60 seconds how you sort a step as value-adding, necessary or waste, without it being about the person.",
      "terms": [
        {
          "term": "Value-adding",
          "def": "A step the customer would pay for, that changes the item or service and goes right the first time."
        },
        {
          "term": "Necessary but not value-adding",
          "def": "A step the customer would not pay for but that is required by law, safety or contract."
        }
      ]
    },
    {
      "id": "pm.analyse.waiting",
      "gist": "Work waits where it arrives faster than it leaves or until a batch is full; a WIP cap alone moves the wait.",
      "title": "Where the work waits",
      "pre": [
        {
          "q": "In the hand-off to design a request waits 28.8 hours on average. Design picks up new requests once a week, on Monday. What explains part of that wait?",
          "options": [
            "The number of steps in the map, because a step costs a day",
            "The fact that design does not like to pick up new requests",
            "The customer, who responds too slowly, since the request lies still until the customer answers",
            "Batching: with a weekly hand-off a request waits half a week on average"
          ],
          "answer": "Batching: with a weekly hand-off a request waits half a week on average",
          "why": "With a weekly batch a request waits half the interval on average. A slow customer belongs to another step, the number of steps says nothing about waiting, and motivation is a guess."
        }
      ],
      "parts": [
        {
          "id": "mostly",
          "title": "Lead time is mostly waiting",
          "teach": [
            "Lead time is the time from request to finished, waiting included. Process time is only the work itself. In the map of seven steps from Measure, the lead time is 72 hours and the process time 3.5 hours. That leaves 68.5 hours of waiting: 95% of the lead time. So the process works only a small part of the time; the rest it lies still."
          ],
          "why": [
            "A request is processed only a small part of the time and lies still the rest. Cutting the waiting therefore gains much more than doing the work itself faster."
          ],
          "simpler": [
            "Think of a parcel sent by post. On the way it is only briefly sorted and delivered, and most days it sits in a depot or a van. The journey is long because of the waiting, not because of the work."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "rank",
          "title": "Where does it wait longest",
          "teach": [
            "Put the waits per step in a row and rank them from large to small, as in a pareto (the chart with the biggest cause first): 28.8 hours before design, 16 hours before the check, and the other four together 23.7 hours. The two largest, 44.8 hours, are 65% of the waiting. Start there."
          ],
          "why": [
            "Waits differ a lot in size, and the time you win is the wait you remove. One change at a large wait removes many hours, while the same effort at a small wait removes few."
          ],
          "simpler": [
            "Think of a house move with a full car. You take the biggest cupboards first, not the small boxes. That way the car is emptied fastest, and the small things you keep for the end."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        },
        {
          "id": "batch",
          "title": "Queues and batches",
          "teach": [
            "Work waits for two reasons: it arrives faster than it leaves, or it is held until a batch is full. A batch is a group of work that is passed on together. Each hand-off is a queue: the work lies with one person and waits until the next is ready. More hand-offs mean more queues. At each large wait, look at two things: how the work is handed over and whether the next step has enough capacity.",
            "Batching is simple arithmetic. If requests arrive evenly and design picks them up once a week, a request waits on average half of five working days: 2.5 days, 20 hours. With a daily hand-off it is half a day, 4 hours. So in a wait of 28.8 hours, 20 hours is batch; the other 8.8 hours is a real queue. A daily hand-off saves 16 hours."
          ],
          "why": [
            "Work that arrives faster than it leaves builds up. Work that waits for a group lies still while the next step may already be free.",
            "With a fixed hand-off day, requests arrive spread over the week. Whoever comes just before waits briefly, whoever comes just after waits the whole week, so on average half."
          ],
          "simpler": [
            "Think of a car wash with a line of cars. The cars stand still, not because washing takes long, but because only one can go in at a time. A queue forms where work arrives faster than it can leave.",
            "Think of a bus that runs once a day. Whoever arrives just after it leaves waits all day, whoever arrives just before it waits hardly at all. On average everyone waits half of the time in between."
          ],
          "example": {
            "kind": "worked",
            "text": "In the map of seven steps the wait before design is 28.8 hours: the 3.6 days from Measure, converted to hours of eight a day, 3.6 × 8 = 28.8. Design picks up requests on Monday. A weekly hand-off gives 2.5 days or 20 hours of batch waiting; the other 8.8 hours is queue.\n\nA daily hand-off leaves on average 4 hours of batch waiting: 8.8 + 4 = 12.8 hours. That is 16 hours less and the lead time goes from 72 to 56 hours, 7 days. It costs an agreement, no people."
          },
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "cap",
          "title": "A cap moves the queue",
          "teach": [
            "A cap on work in progress (a WIP cap) alone moves the wait. Little’s law says: lead time = work in progress divided by throughput, the number of requests finished per week. For family C (a group of similar requests): 120 open requests and 30 a week is 4 weeks. Cap design at 60 open requests with throughput staying at 30, and the other 60 wait before the cap: the customer still waits 4 weeks.",
            "A cap makes the queue visible and forces a choice. The lead time falls only when throughput rises or the inflow falls."
          ],
          "why": [
            "Little’s law says that the wait follows from how much is open and how much is finished per week. If you move work to before the cap, it stays open and nothing changes for the customer.",
            "A cap does not change how much comes in or gets finished. Only those two set the total wait."
          ],
          "simpler": [
            "Think of a shop with a few tills. The queue stands outside or inside, but the customers wait just as long, because the tills serve the same number of people. Only when a till is added or fewer customers arrive does the wait get shorter.",
            "Think of a bath filling while the drain works slowly. A barrier in the bath does not remove the water, it just stands on another side. Only a faster drain or a smaller tap helps."
          ],
          "ask": [
            "r2"
          ]
        }
      ],
      "said": "What you hear on projects: “Put a cap on the number of open requests, then the lead time is shorter by itself.”",
      "recall": [
        {
          "q": "The lead time is 72 hours, the process time 3.5 hours. What percentage of the lead time is waiting, to one decimal?",
          "number": 95.1,
          "tolerance": 0.2,
          "unit": "%",
          "why": "72 − 3.5 = 68.5 hours of waiting and 68.5 ÷ 72 = 0.951, so 95.1%. It is the complement of the share of work.",
          "hint": "Subtract the process time from 72 and divide by 72."
        },
        {
          "q": "Requests arrive evenly and design picks them up once a week, over five working days. How many working days does a request wait on average for the batch?",
          "options": [
            "1 working day",
            "2.5 working days",
            "4 working days",
            "5 working days"
          ],
          "answer": "2.5 working days",
          "why": "Half of five working days is 2.5 working days. Whoever arrives just after the hand-off waits five days, whoever arrives just before waits almost nothing."
        },
        {
          "q": "Family C has 120 open requests and a throughput of 30 a week. You cap design at 60 open requests; throughput stays 30 and the rest waits before the cap. What happens to the lead time for the customer?",
          "options": [
            "It falls to 2 weeks, since design now holds half",
            "It stays about 4 weeks: the queue in design halves, but 60 requests wait before it",
            "It rises, because design works with fewer requests at the same time and has less to sort",
            "It falls to 3 weeks, the average of the old and the new queue"
          ],
          "answer": "It stays about 4 weeks: the queue in design halves, but 60 requests wait before it",
          "why": "Little’s law: 120 ÷ 30 = 4 weeks. The cap moves 60 requests to before design and the throughput is equal, so the customer still waits 4 weeks. Only higher throughput or lower inflow shortens the time."
        },
        {
          "q": "The waits before the steps are 16 hours (check), 28.8 hours (design), 6 hours (quote), 8 hours (accept), 6 hours (schedule) and 3.7 hours (confirm). Which two do you analyse first, and why?",
          "options": [
            "The two smallest waits, because they are quickest to fix",
            "The customer’s accept and the quote, because those are outside the team",
            "The six waits in the order of the process, so that nothing is missed",
            "Design and check: together 44.8 of the 68.5 hours of waiting, so 65%"
          ],
          "answer": "Design and check: together 44.8 of the 68.5 hours of waiting, so 65%",
          "why": "As in a pareto: the two largest waits carry 65% of the waiting. The smallest first yields little, what is outside the team is not the first choice and six at once spreads the effort."
        }
      ],
      "practice": [
        {
          "q": "Why does work wait in a process? Select all that apply.",
          "kind": "all",
          "options": [
            "It arrives faster than it leaves",
            "The work is done too slowly",
            "There are too few steps in the map",
            "The customer orders too often",
            "It is held until a batch is full"
          ],
          "answers": [
            "It arrives faster than it leaves",
            "It is held until a batch is full"
          ],
          "why": "Work waits because it arrives faster than it leaves or because it waits for a batch. Slow execution, the number of steps or the ordering frequency do not explain the waiting."
        },
        {
          "q": "Put the steps for investigating a large wait in a sensible order.",
          "kind": "order",
          "items": [
            "Put the waits per step in a row",
            "Rank them from large to small",
            "Choose the largest or the two largest",
            "Look at how the work is handed over there and whether the next step has capacity"
          ],
          "why": "First you put the waits in a row, then you rank them, then you choose the largest and only then do you look for the cause."
        }
      ],
      "situation": {
        "scene": "The team sees the queue before design and wants a cap: “At most 20 open requests in design, then it is solved.” The design team has the same capacity as now.",
        "ask": "What do you say?",
        "model": "“A cap makes the queue visible, and that is something. But with the same capacity throughput does not go up, so the requests then wait before the cap; the customer notices nothing. Next to the cap, let us look at the weekly hand-off and the incomplete requests, because those do cost time.”",
        "rubric": [
          "Acknowledges what the cap does",
          "Explains that the wait moves",
          "Points to batch and incomplete as real causes"
        ],
        "pushback": {
          "lines": [
            "“Without a cap design is overrun. We have to start somewhere.”",
            "“The customers notice nothing if the queue moves? Then it is only my problem.”"
          ],
          "model": "“Starting with a cap is fine, as long as we say the customer does not notice it yet and we try the daily hand-off within two weeks. Then the team takes the problem out of the queue, not just out of your sight.”",
          "rubric": [
            "Accepts the cap as a start",
            "Says honestly that the customer notices nothing",
            "Plans the real measure within two weeks"
          ]
        }
      },
      "sayIt": "Explain to a team lead in 60 seconds why a cap on the number of open requests only moves the wait, and what does shorten the lead time.",
      "terms": [
        {
          "term": "Batching",
          "def": "Holding work until there is enough to hand over or process together, for example once a week."
        },
        {
          "term": "WIP cap",
          "def": "An upper limit on the number of open items in a step; it makes the queue visible but does not shorten the lead time by itself."
        },
        {
          "term": "Hand-off",
          "def": "The moment work passes from one person or department to the next, a queue every time."
        }
      ]
    },
    {
      "id": "pm.analyse.constraint",
      "gist": "You recognise the constraint in a people process by the queue before it; above 80 to 85% utilisation the waiting grows fast.",
      "title": "The constraint in a process run by people",
      "pre": [
        {
          "q": "The design team has 84 hours of capacity per week and a demand of 75 hours. A team member says: “Then there are 9 hours of slack, so it runs fine.” What is the best reaction?",
          "options": [
            "That is right: as long as demand stays below capacity, no queue forms",
            "That the capacity must be raised to 100% of the demand",
            "That at 89% utilisation and varying requests the wait already rises sharply",
            "That 9 hours of slack is too little because design drops out weekly"
          ],
          "answer": "That at 89% utilisation and varying requests the wait already rises sharply",
          "why": "With varying requests and arrivals the wait rises sharply well before 100%. Capacity equal to demand is not the aim, and a weekly dropout is not given."
        }
      ],
      "parts": [
        {
          "id": "find",
          "title": "Finding the constraint",
          "teach": [
            "In a process run by people the constraint is the step with the least capacity relative to the demand. You recognise it by the queue before it, high utilisation and steps after it waiting for it. Capacity is people times productive hours per week; utilisation is the demand in hours divided by the capacity. Family C design (a group of similar requests): three designers with 28 productive hours give 84 hours; 30 requests a week of 2.5 hours is 75 hours; utilisation 89%."
          ],
          "why": [
            "The step with the least capacity decides how much the whole process can deliver. Everything before it piles up, and everything after it waits for what it passes on."
          ],
          "simpler": [
            "Think of a funnel in the kitchen. The narrowest part decides how much goes through per minute. Above the narrow spot the liquid waits, below it only drips."
          ],
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "kingman",
          "title": "Why a queue explodes",
          "teach": [
            "Why does a queue grow well before 100% utilisation? Kingman, a researcher of queues, says it in words: the average wait grows with utilisation divided by (1 − utilisation), times the variation, times the process time. Variation is how strongly requests differ and come in waves. That first factor is 1 at 50%, 4 at 80%, 9 at 90% and 19 at 95%.",
            "From 80 to 90% the wait becomes 9 ÷ 4 = 2.25 times as long. Many people notice problems from 80 to 85%; it is a rule of thumb."
          ],
          "why": [
            "The fuller a process, the less room to absorb a peak. That is why the wait grows faster and faster as utilisation nears 100%.",
            "At 80% there is still slack to absorb a wave, at 90% hardly any. You see that difference in the factor, which more than doubles."
          ],
          "simpler": [
            "Think of a motorway. When it is half full, traffic keeps moving. When it is almost full, one brake light causes a jam that stays for a long time. The fuller it is, the less room to absorb a disturbance.",
            "Think of a diary. With a few empty hours a day, an unexpected appointment fits. If it is filled to the brim, every extra thing pushes everything on, and catching up takes long."
          ],
          "ask": [
            "r1",
            "c1"
          ]
        },
        {
          "id": "lift",
          "title": "Three ways to more throughput",
          "teach": [
            "What do you do with the constraint? Three ways. Lift it, with Goldratt’s five focusing steps: find it, exploit it, subordinate the rest to it, elevate it, start again. Exploit it means: do not let it spend time on work that someone else can do. Remove the waste around it, such as rework that eats its time. Or reduce the variation, for example with a fast lane for standard requests. Choose on cost and speed: first waste and variation, adding capacity last, unless the demand exceeds the capacity."
          ],
          "why": [
            "An hour lost at the constraint is an hour lost for the whole process, so freeing its time through less waste and variation raises output at once. Adding capacity does the same, but costs money and takes months."
          ],
          "simpler": [
            "Think of a full sink of dishes before you buy a second dishwasher. First you take out the dirty pans that do not need the machine and load it smarter. Only if it still does not fit do you buy an extra machine."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "expert",
          "title": "One expert as the constraint",
          "teach": [
            "An exception: the constraint is one expert. Hiring takes six months. Exploit them then: take away from them everything others can do, protect their time from meetings, let only complete files reach them. Put the rest of the process at the service of their rhythm. Record their knowledge and train a second person; and acknowledge the risk that they fall ill or leave. That is elevating through training, not through recruitment."
          ],
          "why": [
            "Hiring an expert takes months, and their time decides what the process delivers. Every hour they spend on something else comes straight off the throughput."
          ],
          "simpler": [
            "Think of a surgeon in a hospital. They do not fill in the files that an assistant can do. Their time is the scarce thing, and everything around is arranged so that they can operate."
          ],
          "example": {
            "kind": "faded",
            "text": "Family B, new housing estates: 90 requests a year, lead time 120 days, every project different. All designs are signed off by one senior engineer, on average 12 hours per project. They have 1,000 productive hours a year. The sponsor wants to hire a second engineer, which takes six months: “Then we solve it.”",
            "ask": "What is the engineer’s utilisation, and what do you do in the six months?",
            "reveal": "Demand: 90 × 12 = 1,080 hours; capacity 1,000 hours. Utilisation 1,080 ÷ 1,000 = 108%: demand exceeds capacity, so the queue grows without limit, and that fits 120 days and rising. The engineer is the constraint.\n\nIn the six months you exploit them: take 2 hours of routine checks per project away from them (to the designers), which makes it 10 hours per project and 900 hours, 90%. Protect 150 hours of their year from meetings and side work: capacity 1,150, utilisation 900 ÷ 1,150 = 78%. That is still high for varying projects, so the second engineer remains needed. You train a designer as a reserve. Waiting for the recruitment lets the queue grow."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "What you hear on projects: “We are at 90%, that is efficient, is it not?”",
      "recall": [
        {
          "q": "Three designers with 28 productive hours give 84 hours of capacity. The demand is 30 requests of 2.5 hours. What utilisation is that, in percent to one decimal?",
          "number": 89.3,
          "tolerance": 0.2,
          "unit": "%",
          "why": "30 × 2.5 = 75 hours and 75 ÷ 84 = 0.893, so 89.3%. Demand divided by capacity.",
          "hint": "Compute the demand in hours first and divide by 84."
        },
        {
          "q": "The design team’s utilisation rises from 80% to 90%, with the same variation. What happens roughly to the average wait?",
          "options": [
            "It rises by an eighth, in proportion to the utilisation",
            "It becomes more than twice as long: the factor goes from 4 to 9",
            "It stays stable until utilisation reaches 100%",
            "It rises by 10%, as much as the utilisation"
          ],
          "answer": "It becomes more than twice as long: the factor goes from 4 to 9",
          "why": "The factor utilisation ÷ (1 − utilisation) goes from 0.8 ÷ 0.2 = 4 to 0.9 ÷ 0.1 = 9: 2.25 times. Proportional or stable until 100% is the intuition that Kingman corrects."
        },
        {
          "q": "Design is the constraint at 89%. One in five requests comes back and costs six hours of design time a week. An extra designer takes six months. What is the best first step?",
          "kind": "best",
          "options": [
            "Stop the returns at intake: that frees six hours and brings utilisation to 82% within weeks",
            "Set up a fast lane for standard requests to reduce the variation",
            "Put a cap of 20 open requests on design to limit the queue",
            "Wait for the extra designer, since capacity solves a constraint for good, even if it takes six months"
          ],
          "answer": "Stop the returns at intake: that frees six hours and brings utilisation to 82% within weeks",
          "close": "Set up a fast lane for standard requests to reduce the variation",
          "why": "Removing returns costs little, works within weeks and takes utilisation from 89% to 82%. The fast lane is the close alternative and wins if variation is the main cause and the returns are small; a cap moves the wait and waiting wastes six months."
        },
        {
          "q": "One senior engineer is the constraint for family B: 108% utilised. The sponsor wants to wait for the new hire. What is the first step?",
          "options": [
            "Let the requests run faster so that less lies with them",
            "Stop the projects of family B for the time being until the new engineer is there and has been trained",
            "Have them work more hours, since the demand is above his capacity",
            "Protect their time and take away from them everything others can do, while a second one is trained"
          ],
          "answer": "Protect their time and take away from them everything others can do, while a second one is trained",
          "why": "Exploiting and subordinating to their rhythm is the first step with a one-person constraint. Stopping causes damage, extra hours are not sustainable and passing work faster increases their queue."
        }
      ],
      "practice": [
        {
          "q": "You search a process run by people for the step that sets the throughput. How do you recognise that constraint? Select all that apply.",
          "kind": "all",
          "options": [
            "A queue of work before it",
            "High utilisation",
            "The step that takes longest",
            "Steps after it waiting for it",
            "The least capacity relative to the demand"
          ],
          "answers": [
            "A queue of work before it",
            "High utilisation",
            "Steps after it waiting for it",
            "The least capacity relative to the demand"
          ],
          "why": "You recognise a constraint by the queue before it, the high utilisation, waiting steps after it and the lowest capacity for the demand. A step can take long without a queue standing before it."
        },
        {
          "q": "A colleague uses words about queues that you do not know. Match each term to its description.",
          "kind": "match",
          "pairs": [
            [
              "Utilisation",
              "The demand in hours divided by the capacity"
            ],
            [
              "Capacity",
              "People times productive hours per week"
            ],
            [
              "Constraint",
              "The step with the least capacity relative to the demand"
            ],
            [
              "Variation",
              "How strongly requests differ and come in waves"
            ]
          ],
          "why": "Utilisation is demand divided by capacity, and capacity is people times hours. The constraint is the narrowest step and variation is the unevenness of the requests."
        }
      ],
      "situation": {
        "scene": "The design team lead says proudly: “My team is at 90% utilisation. That is efficient.” The lead time for family C is 20 days and customers complain about waiting.",
        "ask": "What do you say?",
        "model": "“The team does its best, and 90% shows nobody sits idle. But at 90% the factor in waiting is 9 against 4 at 80%: more than twice as much waiting. Let us look at which 6 hours of rework we can take out of the team, so that it comes under 85% without anyone having to work extra.”",
        "rubric": [
          "Appreciates the team’s effort",
          "Names the figure 9 against 4",
          "Offers a way without extra work"
        ],
        "pushback": {
          "lines": [
            "“People who are not busy cost money. The board wants high utilisation.”",
            "“That formula is theory. In practice it runs fine.”"
          ],
          "model": "“Slack costs money, that is right, but waiting costs the customer days and us complaints. Let us put both numbers side by side for the board. And it is a rule of thumb: look at the queue you see now, that is the formula in practice.”",
          "rubric": [
            "Acknowledges that slack costs money",
            "Puts the cost of waiting next to it",
            "Points to the queue as evidence"
          ]
        }
      },
      "sayIt": "Explain to a team lead in 60 seconds why 90% utilisation gives a long wait and what you do about it.",
      "terms": [
        {
          "term": "Constraint",
          "def": "The step with the least capacity relative to the demand; it sets how much the whole process delivers."
        },
        {
          "term": "Utilisation",
          "def": "The demand divided by the capacity of a step, as a percentage."
        },
        {
          "term": "Five focusing steps",
          "def": "Goldratt’s sequence for a constraint: identify, exploit, subordinate the rest, elevate, repeat."
        }
      ]
    },
    {
      "id": "pm.analyse.future",
      "gist": "Improve takes a few big moves that touch the whole stream; spare capacity costs money and buys lead time, and the case is updated first.",
      "title": "From analysis to the future state",
      "pre": [
        {
          "q": "Crew planning is 11% of the late requests and the planners want to make that step 10% faster. Design is the constraint and sits before it. What is the problem with this proposal?",
          "options": [
            "A step that is 11% of the problem is too small to tackle",
            "Planners have no time for it because they are already full with the daily run and a pilot would delay the requests",
            "A faster step after the constraint improves a local figure but not the lead time for the customer",
            "It yields too little money to justify a business case"
          ],
          "answer": "A faster step after the constraint improves a local figure but not the lead time for the customer",
          "why": "Throughput is set by the constraint; working faster after it does not serve the customer faster. Time, size and money are side issues for this question."
        }
      ],
      "parts": [
        {
          "id": "local",
          "title": "A few big moves",
          "teach": [
            "Analyse ends with the choice of what Improve will tackle. Trap: optimising locally, making a step faster that does not limit the stream. That improves a department’s figure and not the lead time. Look at the whole stream from request to delivery and choose a few big moves: a few that change the stream, instead of many small ones, because each action costs coordination and the team has limited attention.",
            "Questions for the future state, the design of how the process will run (after Rother and Shook): at what pace does the customer ask (takt, the rhythm of demand)? Where can you create continuous flow, without waiting between steps, for example by removing two hand-offs? Where do you need pull, with a signal that the next step has room, instead of push? At which single point do you schedule the work (the pacemaker)?"
          ],
          "why": [
            "If you improve a step that does not limit the stream, nothing changes for the customer. The lead time is set by where the work waits longest.",
            "Hand-offs, queues and pushing are the places where work waits. By changing the stream there you tackle the cause and not a symptom."
          ],
          "simpler": [
            "Think of a toll road with one open booth. A faster payment machine further down the street does not help: the queue is at the booth. So improve what really limits the stream.",
            "Think of a traffic circle. A roundabout lets traffic flow, where a junction with lights makes it stop again and again. The design of the crossing decides how often you have to wait."
          ],
          "ask": [
            "r3",
            "c0"
          ]
        },
        {
          "id": "space",
          "title": "Spare capacity costs money",
          "teach": [
            "Spare capacity costs money and buys lead time. The design team has 75 hours of demand. At 89% utilisation (84 hours) the waiting factor, how strongly the wait rises with utilisation, is 8.3; at 80% (93.75 hours needed) it is 4: about half. That is 9.75 hours extra, 0.35 fte (full-time equivalent: one full-time employee is 1 fte) at 28 hours per fte: at €95,000 per fte about €33,000 a year. Put both numbers to the sponsor: what the slack costs and what the customer gains."
          ],
          "why": [
            "Spare capacity means extra people or hours, and those cost money. Against that, the wait falls sharply at lower utilisation, so the sponsor weighs two numbers."
          ],
          "simpler": [
            "Think of a restaurant with a few empty tables. They cost rent, but guests do not stand in a queue and keep coming back. A packed restaurant earns more per chair, but those who have to wait walk away. The owner knows both sides."
          ],
          "ask": [
            "r1",
            "r2",
            "c1"
          ]
        },
        {
          "id": "case",
          "title": "Updating the business case",
          "teach": [
            "Update the business case before Improve starts. A business case lists what Improve delivers and costs: the gain per cause (days times volume times value), the cost of Improve, the risks and the sensitivity (what happens if an assumption turns out worse). If the case no longer holds, say so now, before money is spent: an honest stop at the tollgate costs far less than a failed Improve."
          ],
          "why": [
            "After Analyse you know more than at Define: the causes and their size have been measured. So the old case probably no longer holds."
          ],
          "simpler": [
            "Think of a renovation whose quote you have revised after the builder has opened up the walls. Now you see what is really there, and the budget from before no longer fits."
          ],
          "example": {
            "kind": "faded",
            "text": "Family C has a lead time of 20 working days. Improve has 60 days of work and a maximum of €40,000 a year. Four candidates: 1. Check and mandatory drawing at intake: 10 days of work, lead time about 1.0 day shorter. 2. Daily instead of weekly hand-off to design: 3 days of work, 2.0 days shorter. 3. Crew planning 10% faster: 30 days of work, 0.2 day shorter. 4. 0.35 fte extra design: €33,000 a year, 0.6 day shorter.",
            "ask": "What do you recommend Improve does, and what do you put in the updated business case?",
            "reveal": "Choose 2 and 1: together 13 days of work and no recurring costs, and 3.0 days shorter, from 20 to 17 days. Those are two big moves that change the stream. Candidate 3 is local optimisation: crew planning lies after the constraint and costs 30 days for 0.2 day. Candidate 4 you keep as a next step: €33,000 a year for 0.6 day.\n\nIn the business case: lead time from 20 to 17 days for 13 days of work (of the 60), with the assumptions (the effect per measure comes from estimates and is measured in the pilot) and the sensitivity: if measure 1 delivers only 0.5 day, it is 17.5 days. Candidate 4 is in as an option with its cost, for decision."
          },
          "ask": [
            "r0"
          ]
        }
      ],
      "said": "What you hear on projects: “Tackle everything, every improvement counts.”",
      "recall": [
        {
          "q": "Improve has 60 days of work and a maximum of €40,000 a year. Candidates: check at intake (10 days, −1.0 day), daily hand-off (3 days, −2.0 days), faster crew planning (30 days, −0.2 day), extra design (€33,000, −0.6 day). What is the best proposal?",
          "kind": "best",
          "options": [
            "Do the four, since the budget allows it and a day counts",
            "The daily hand-off and the check at intake: 13 days of work, 3.0 days shorter",
            "The extra design, since the constraint sets the throughput",
            "Faster crew planning and the check: together 40 days and 1.2 days shorter, within the budget of €40,000 a year"
          ],
          "answer": "The daily hand-off and the check at intake: 13 days of work, 3.0 days shorter",
          "close": "The extra design, since the constraint sets the throughput",
          "why": "Two cheap moves deliver 3.0 days and change the stream. Extra design is the close alternative and wins if the constraint still limits after the first two and the sponsor will pay the €33,000; doing all four spreads attention, crew planning is local."
        },
        {
          "q": "Design has 75 hours of demand per week. How many hours of capacity are needed for a utilisation of 80%?",
          "number": 93.75,
          "tolerance": 0.3,
          "unit": "hours",
          "why": "75 ÷ 0.8 = 93.75 hours. That is 9.75 hours more than the current 84 hours, about 0.35 fte at 28 hours.",
          "hint": "Divide the demand by 0.8."
        },
        {
          "q": "The board judges planners on a utilisation of 95%. In the future state you want to plan design at 80%. What do you tell the sponsor?",
          "options": [
            "That slack costs about 0.35 fte or €33,000 a year and halves the waiting factor; let them choose",
            "That utilisation is a bad measure and must be abolished",
            "That 80% is enough, so the board’s norm of 95% must come down",
            "That you will no longer measure utilisation, since the lead time counts and utilisation is an internal figure"
          ],
          "answer": "That slack costs about 0.35 fte or €33,000 a year and halves the waiting factor; let them choose",
          "why": "A utilisation of 80% is a choice with a price and a payoff; the sponsor decides with both figures. Abolishing a measure or demanding a norm anticipates that decision."
        },
        {
          "q": "Design is the constraint of the whole stream of requests. Which of these proposals is local optimisation?",
          "options": [
            "Stop returned requests at intake, before design",
            "Make the crew planning 10% faster, a step after design",
            "Hand over to design daily instead of weekly",
            "Run standard requests through design via a fast lane next to the queue"
          ],
          "answer": "Make the crew planning 10% faster, a step after design",
          "why": "A faster step after the constraint improves a local figure; throughput stays that of design. The other three touch the stream at or before the constraint."
        }
      ],
      "practice": [
        {
          "q": "You design the future state for the request process. Which questions help you shape the flow? Select all that apply.",
          "kind": "all",
          "options": [
            "The pace at which the customer asks",
            "Which department most wants to improve",
            "Which step can be made faster most quickly",
            "Where continuous flow is possible",
            "Where a signal from the next step is needed"
          ],
          "answers": [
            "The pace at which the customer asks",
            "Where continuous flow is possible",
            "Where a signal from the next step is needed"
          ],
          "why": "The customer’s pace, continuous flow and pull with a signal design the stream. Which department wants to improve or which step can be made faster quickly leads to optimising locally."
        },
        {
          "q": "Put the steps for putting the spare capacity to the sponsor in a sensible order.",
          "kind": "order",
          "items": [
            "Work out the capacity that fits 80% utilisation",
            "Calculate what that extra capacity costs per year",
            "Put the fall in the waiting factor next to it",
            "Put both numbers to the sponsor"
          ],
          "why": "First you work out the capacity needed, then the cost, then what the customer gains, and only then do you put both numbers forward so the sponsor can choose."
        }
      ],
      "situation": {
        "scene": "The team has twelve improvement ideas for Improve. The sponsor says: “Anything that shortens the lead time is allowed. Do them all.” You have 60 days of work and one project team of four people.",
        "ask": "What do you say?",
        "model": "“We cannot do them all: twelve ideas in 60 days means five days per idea and no attention for the questions that come with them. I propose two big moves that change the stream at the constraint, with 13 days of work and 3 days shorter. I keep the rest on a list, and we decide after the pilot.”",
        "rubric": [
          "Calculates the effort per idea",
          "Proposes two big moves with a figure",
          "Keeps the rest visible on a list"
        ],
        "pushback": {
          "lines": [
            "“If we do only two, the board will think we do too little.”",
            "“The planners’ idea is not among the two. Then they will drop out.”"
          ],
          "model": "“We show the board that the lead time falls by 3 of the 20 days: that is a shorter process, not a smaller project. And the planners’ idea gets a place on the list, with a reason and a date on which we look at it again.”",
          "rubric": [
            "Translates two moves into a result",
            "Gives the planners’ idea a place and a reason",
            "Names a date to revisit"
          ]
        }
      },
      "sayIt": "Explain to a sponsor in 60 seconds why Improve chooses two big moves instead of twelve small ones, and what slack in capacity costs.",
      "terms": [
        {
          "term": "Optimising locally",
          "def": "Making a step faster that does not limit the stream, so a local figure improves and the lead time does not."
        },
        {
          "term": "Future state",
          "def": "The design of how the process will run after Improve, with pace, flow, pull and a place to schedule."
        },
        {
          "term": "Pull",
          "def": "Starting work only when the next step has room and signals it, instead of pushing it on."
        }
      ]
    }
  ]
};
