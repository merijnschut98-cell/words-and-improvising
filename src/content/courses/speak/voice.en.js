// speak.voice (EN): How you say it: your voice as an instrument. First topic, Pace and the pause, 4 levels as micro lessons.
// Written as T(nl, en) pairs and spelled out here; the Speaking modules pilot (docs/superpowers/specs/2026-12-10-speaking-modules-design.md).
export default {
  lessons: [
    {
      id: 'speak.voice.pace',
      gist: 'Pace is how much you say per second, and a pause gives the listener time to follow you.',
      title: 'What pace is',
      pre: [
        {
          q: 'You give your team a short update and want it to stick. What do you think helps the listener most?',
          options: [
            'Going quiet for a moment at the key point',
            'Talking faster to keep it short',
            'Repeating the whole story at the same pace',
            'Talking softer so they listen harder',
          ],
          answer: 'Going quiet for a moment at the key point',
          why: 'A short silence gives the key point room and the listener time to take it in. Talking faster does the opposite.',
        },
      ],
      parts: [
        {
          id: 'words',
          title: 'Pace in words and syllables',
          teach: [
            'Pace is how much you say per unit of time. You can count words per minute, but Dutch words are often long, so syllables per second are fairer. Count the pauses in and it is the speaking rate. Leave the pauses out and you measure the articulation rate: how fast you talk while you are talking.\n\nThere is no norm you have to meet. You compare yourself with yourself: first your own baseline, then every new take.',
          ],
          ask: ['r0'],
        },
        {
          id: 'nerves',
          title: 'Why nerves speed you up',
          teach: [
            'Under stress your body goes on alert. You breathe higher and shorter and you talk faster, often without noticing. You want it over with.\n\nFor the listener that is tiring. He cannot keep up and easily reads a hurried pace as doubt. That you do not hear it yourself is normal: that is why we record and look back.',
          ],
          ask: ['r1'],
        },
        {
          id: 'pause',
          title: 'What a pause does',
          teach: [
            'A pause is a silence of a quarter of a second or longer. It does three things. The listener gets time to take in what you just said. What comes before and after the pause stands out. And you can breathe and think.\n\nTo a speaker a pause of a second feels long, to the listener it is usually shorter. You do not have to fill it: just being quiet for a moment is enough.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'measure',
          title: 'Measure your pace',
          teach: [
            'Now you read a fixed text aloud at your own pace: “The North Wind and the Sun”. It is the standard text phoneticians use, so recordings of different people and different days can be compared.\n\nAfterwards the app shows your pauses, the length of your phrases and your syllables per second. This is not a test. It is your baseline, the starting point every later take is set against.',
          ],
          voice: {
            kind: 'read',
            text: 'The North Wind and the Sun were disputing which was the stronger, when a traveller came along wrapped in a warm cloak. They agreed that the one who first succeeded in making the traveller take his cloak off should be considered stronger than the other. Then the North Wind blew as hard as he could, but the more he blew the more closely did the traveller fold his cloak around him; and at last the North Wind gave up the attempt. Then the Sun shone out warmly, and immediately the traveller took off his cloak. And so the North Wind was obliged to confess that the Sun was the stronger of the two.',
            seconds: 75,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['calmPace', 'heardBack'],
            compare: 'none',
            baseline: true,
          },
          ask: ['r3'],
        },
        {
          id: 'listen',
          title: 'Listen back',
          example: {
            kind: 'worked',
            text: 'Sanne reads the text aloud and sees her picture. The pause strip has four blocks, mostly at the ends of sentences, and her longest stretch without a pause lasts nine seconds. She listens back and hears that she hardly has breath halfway through a sentence. She writes down: “My long stretch is my breath, not my pace.” A week later she reads the same text again. The question is not whether her number is good, but whether the longest stretch has become shorter.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What speakers say: “I thought I was talking calmly, until I heard myself played back.”',
      recall: [
        {
          q: 'Match each term with what it means.',
          kind: 'match',
          pairs: [
            ['Speaking rate', 'Syllables per second, pauses counted in'],
            ['Articulation rate', 'Syllables per second without the pauses'],
            [
              'Pause',
              'A silence of a quarter of a second or longer',
            ],
            ['Baseline', 'Your own first take, to compare with'],
          ],
          why: 'The speaking rate counts the pauses, the articulation rate does not. The baseline is your own starting point, not a norm from outside.',
        },
        {
          q: 'What do nerves usually do to your pace, and do you notice it yourself?',
          options: [
            'You talk faster and often do not notice',
            'You talk slower and notice at once',
            'Your pace stays the same, your tone changes',
            'You talk more evenly than usual',
          ],
          answer: 'You talk faster and often do not notice',
          why: 'Stress speeds up breath and speech, and you hear your own pace poorly. A recording makes it visible.',
        },
        {
          q: 'What does a short pause do for the listener? Pick every correct answer.',
          kind: 'all',
          options: [
            'He gets time to take in what you said',
            'What comes before or after the pause stands out more',
            'He immediately thinks you lost the thread',
            'He can keep up with you better',
          ],
          answers: [
            'He gets time to take in what you said',
            'What comes before or after the pause stands out more',
            'He can keep up with you better',
          ],
          why: 'A pause gives the listener time and lets the important part stand out. A short silence usually reads as calm, not as losing the thread.',
        },
        {
          q: 'Put the steps of your pace measurement in the right order.',
          kind: 'order',
          items: [
            'Read the fixed text aloud at your own pace',
            'Look at your pauses and syllables per second',
            'Listen to your recording',
            'Keep it as your baseline for later',
          ],
          why: 'Record first, then look, then listen, and only then keep it as the point later takes are compared with.',
        },
        {
          q: 'You see your picture and your number is higher than a colleague’s. What is the best next step?',
          kind: 'best',
          options: [
            'Listening back and looking at what changes for you',
            'Talking as slowly as your colleague',
            'Leaving the recording and doing nothing',
            'Stopping recording until your pace is lower',
          ],
          answer: 'Listening back and looking at what changes for you',
          close: 'Talking as slowly as your colleague',
          why: 'Phones, rooms and voices differ: someone else’s number is not a target. You compare with your own earlier take.',
        },
      ],
      practice: [
        {
          q: 'Fill in the missing word.',
          kind: 'gap',
          text: 'A pause gives the listener time to ___.',
          accept: ['process'],
          choices: ['process', 'leave', 'forget', 'speed up'],
          why: 'The listener still has to process your sentence while you have moved on.',
        },
      ],
      situation: {
        scene: 'You have just become team captain and you give your first team update. Afterwards a colleague kindly says he could not quite keep up with you.',
        ask: 'What do you say, and what will you do differently with your pace next time?',
        model: 'Thanks for telling me. I notice I speed up when I am nervous. Next time I will stop for a moment after each point, and after the third point I will ask whether it is easy to follow.',
        rubric: [
          'You thank him without defending yourself',
          'You name a cause without drama',
          'You name one concrete change, such as a pause after each point',
        ],
      },
      sayIt: 'In half a minute, say what pace is and why a pause helps the listener, as if you were explaining it to a colleague.',
      terms: [
        {
          term: 'speaking rate',
          def: 'How many syllables you say per second, pauses counted in.',
        },
        {
          term: 'articulation rate',
          def: 'How many syllables you say per second while you are talking, without the pauses.',
        },
        {
          term: 'baseline',
          def: 'Your own first recording of a fixed text, which you compare later takes with.',
        },
      ],
    },
    {
      id: 'speak.voice.pause',
      gist: 'Replace your filler with a silence, and put that silence before and after the point the listener must remember.',
      title: 'A pause instead of um',
      pre: [
        {
          q: 'You often say “um” when you think. What does a listener hear when you simply stay quiet at that spot?',
          options: ['Someone who sounds calm and sure in the silence', 'Someone who lost the thread in the silence', 'Someone who is bored by the silence', 'Someone who has nothing to say in the silence'],
          answer: 'Someone who sounds calm and sure in the silence',
          why: 'A short silence usually reads as calm and control. A filler sounds like searching.',
        },
      ],
      parts: [
        {
          id: 'swap',
          title: 'The pause replaces the filler',
          teach: [
            'A filler is a sound that occupies the silence: “um”, “uh”, “so”, “you know”. You use it to keep your turn while you think.\n\nYou also keep your turn with your mouth closed. Finish your phrase, close your mouth, breathe in calmly through your nose and then start the next stretch. At first it feels long. To the listener it sounds calm and sure.',
          ],
          ask: ['r0'],
        },
        {
          id: 'keypoint',
          title: 'Pauses around your key point',
          teach: [
            'Your key point is the sentence the listener must remember afterwards: the date, the decision, the request. Put a pause before it and a pause after it.\n\nThe silence before it signals that something important is coming. The silence after gives it time to land. That is how you show what counts without talking louder. In the text that follows, each silence is a bar: hold it for a count.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'read',
          title: 'Reading with pause bars',
          teach: [
            'Read the text aloud. At each bar you hold for a count, with your mouth closed. Between the bars, talk at a calm pace.\n\nThe point is not to get everything right. Afterwards you look at your picture: is there a pause where a bar stood? Then you are practising exactly that.',
          ],
          voice: {
            kind: 'read',
            text: 'Good morning. | Three points today. | One: the line was down for two hours yesterday. | The cause has been found, | and it can be fixed. | Two: the new operator starts on Monday. | Three, and this is the most important one: | we are missing a part for the next batch. | I need your help with that.',
            seconds: 60,
            measure: ['pauses', 'phrases', 'pace'],
            check: ['pauseAtMarks', 'calmPace'],
            compare: 'previous',
          },
          ask: ['r2'],
        },
        {
          id: 'free',
          title: 'Half a minute with pauses',
          teach: [
            'Now without a text. In half a minute, tell us what you are working on this week, and let a silence fall before the one thing you want them to remember. Say it calmly enough that you can breathe between phrases.\n\nIs there an “um” in it? That is not a mistake. Listen back for where it was and try to replace it with silence in the next take.',
          ],
          voice: {
            kind: 'free',
            seconds: 45,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['pauseAtKey', 'fewFillers'],
            compare: 'previous',
          },
          ask: ['r3'],
        },
        {
          id: 'compare',
          title: 'Before and after',
          example: {
            kind: 'worked',
            text: 'Daan records his weekly update and sees two pauses, both at the end of a sentence. He listens back and hears “um” right before his most important point: that the delivery is on Friday. In the second take he finishes his sentence, closes his mouth, counts one and then says “The delivery is on Friday”. His picture now has a pause directly before that point and one directly after it. There are no more of them than before, but they sit where it counts. When he listens back, he hears the difference in the key point itself.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What colleagues say: “As soon as you go quiet for a moment, I know it is about to matter.”',
      recall: [
        {
          q: 'Put the steps in the right order to replace an “um” with a pause.',
          kind: 'order',
          items: ['Finish your phrase', 'Close your mouth', 'Breathe in calmly through your nose', 'Start the next phrase'],
          why: 'Finish first, then the silence itself, with a breath, and only then carry on. That is how you keep your turn without a sound.',
        },
        {
          q: 'You want your team to remember that the delivery is on Friday. What is the best way to say it?',
          kind: 'best',
          options: [
            'Going quiet, then saying “the delivery is on Friday” and going quiet again',
            'Saying the sentence louder and carrying on straight away',
            'Dropping it between two other sentences',
            'Saying “um, the delivery is um Friday”, to sound careful',
          ],
          answer: 'Going quiet, then saying “the delivery is on Friday” and going quiet again',
          close: 'Saying the sentence louder and carrying on straight away',
          why: 'A silence before and after sets the key point apart. Talking louder helps a little, but without room afterwards it does not stick.',
        },
        {
          q: 'Match what you see or hear with what it means in the practice text.',
          kind: 'match',
          pairs: [
            ['A bar in the text', 'Hold here for a count'],
            ['An “um”', 'A filler you replace with silence'],
            ['The key point', 'The sentence they must remember'],
            ['A breath silence', 'Quiet to breathe in calmly'],
          ],
          why: 'The bar is your sign to be quiet. You replace the filler, you frame the key point, and you use the breath silence to stay calm.',
        },
        {
          q: 'What is a good replacement for “um” at the spot where you think?',
          options: [
            'Mouth closed and breathing calmly through your nose',
            'Another filler word, such as “so”',
            'Talking faster until you know it',
            'Saying the previous sentence once more',
          ],
          answer: 'Mouth closed and breathing calmly through your nose',
          why: 'A silence keeps your turn without a sound. Another filler word is still a filler.',
        },
        {
          q: 'Daan’s second take has no more pauses than the first, but sounds better. What is the best explanation here?',
          kind: 'best',
          options: ['The pauses now sit at his key point', 'He now talks much slower than before', 'His microphone was closer to his mouth', 'His second take was shorter than the first'],
          answer: 'The pauses now sit at his key point',
          close: 'He now talks much slower than before',
          why: 'What matters is where the pauses sit, not how many there are. They now sit before and after what he wants them to remember.',
        },
      ],
      practice: [
        {
          q: 'Where does a pause fit well? Pick every correct answer.',
          kind: 'all',
          options: ['Right before your key point', 'Directly after your key point', 'In the middle of a word', 'Between single words of a sentence'],
          answers: ['Right before your key point', 'Directly after your key point'],
          why: 'A pause sets the key point apart, and you place it at the ends of phrases. In the middle of a word or between single words it breaks the sentence.',
        },
      ],
      situation: {
        scene: 'You give the weekly update to your team. The most important point: a part only arrives on Friday, so the start of the new batch slips a day.',
        ask: 'Say the key point so that it sticks, with a pause before and after.',
        model: 'Now the most important thing. | The part only arrives on Friday. | So the start of the batch slips a day. | Whoever will be affected tomorrow, let me know now.',
        rubric: [
          'You put a silence right before the key point',
          'You put a silence right after the key point',
          'You do not fill that silence with “um” or “so”',
        ],
      },
      sayIt: 'In half a minute, say what you will do this week, with a clear silence before the point you want them to remember.',
      terms: [
        {
          term: 'filler',
          def: 'A sound or little word such as “um” that occupies the silence while you think.',
        },
        {
          term: 'key point',
          def: 'The sentence the listener must remember afterwards.',
        },
      ],
    },
    {
      id: 'speak.voice.chunk',
      gist: 'Speak in thought groups, slower on what counts and brisker through the context, and wait after a question.',
      title: 'Varying your pace',
      pre: [
        {
          q: 'Your update has context, a decision you need and a question for the team. Which part do you say the slowest?',
          options: ['The decision you need', 'The context', 'The question for the team', 'The same pace throughout'],
          answer: 'The decision you need',
          why: 'The decision is what they must know afterwards. You say what counts slower, the context can go brisker.',
        },
      ],
      parts: [
        {
          id: 'groups',
          title: 'Thought groups',
          teach: [
            'A thought group is a stretch of three to seven words that carries one thought, with a small silence or a breath after it. Listeners follow groups, not single words.\n\nSo split a long sentence on its thoughts: “Yesterday we stopped the line, | because the sensor drifted, | and that cost two hours.” It is the same words, but after each group the listener can catch up.',
          ],
          ask: ['r0'],
        },
        {
          id: 'vary',
          title: 'Slow for what counts, brisk context',
          teach: [
            'Vary your pace on purpose. Context and familiar things can go briskly: what happened, who was there. The number, the decision and the request you say more slowly, with a short silence before it.\n\nSlower is not dragging. You give the vowels a little more time and let the silence do the work. If you say everything slowly, everything sounds equally important, and then nothing stands out.',
          ],
          ask: ['r1'],
        },
        {
          id: 'wait',
          title: 'Waiting after a question',
          teach: [
            'When you are asked a question, count two in your head before you answer. That is wait time: you give yourself room to choose what you say. It sounds considered, not slow.\n\nWhen you ask the team a question, wait a good two to three seconds before you rescue yourself with an example or reword the question. People have to think. In Dutch that silence quickly feels awkward, so you will feel the urge to fill it. Hold on.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'standup',
          title: 'A stand-up, one slow key sentence',
          teach: [
            'Read the update aloud. Between the bars you talk briskly, in short groups. The bold sentence you say more slowly, with a silence before and after.\n\nThen look at your picture. Is the bold sentence slower than the rest? What matters is the difference within your own take, not a number you have to reach.',
          ],
          voice: {
            kind: 'read',
            text: 'Yesterday the line was running again. | The sensor has been replaced and tested. | Today we start the new batch. | **But note: | we check the first sixty pieces by hand.** | After that we switch back to the normal check. | You can ask questions afterwards.',
            seconds: 60,
            measure: ['pace', 'pauses', 'phrases'],
            check: ['slowKey', 'calmPace'],
            compare: 'previous',
          },
          ask: ['r3'],
        },
        {
          id: 'example',
          title: 'Worked example, half filled in',
          example: {
            kind: 'faded',
            text: 'You have two minutes in the management meeting. You open with the context, last week’s breakdown, at a brisk pace. Then you get to what you need: an extra four-hour shift for two weeks. In your recording you notice that you go as fast on that request as on the context.',
            ask: 'What do you change about your pace, and what do you do right after your request?',
            reveal: 'You put the request in a group of its own, slower and with a silence before it: “I am asking for an extra shift | of four hours | for two weeks.” Then you wait two to three seconds and say nothing. That silence lets the management team weigh the request. If you start explaining or softening straight away, you make your own request smaller. The context stays brisk.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What speakers say: “It was not the long sentence that made it hard, but that I had no breath points.”',
      recall: [
        {
          q: 'You say: “Yesterday we stopped the line because the sensor drifted and that cost two hours.” Where do you put a small silence? Pick every correct spot.',
          kind: 'all',
          options: ['After “yesterday we stopped the line”', 'After “because the sensor drifted”', 'Between “the” and “line”', 'In the middle of the word “sensor”'],
          answers: ['After “yesterday we stopped the line”', 'After “because the sensor drifted”'],
          why: 'A thought group ends where a thought is complete. Between an article and its word, or in the middle of a word, you break the thought.',
        },
        {
          q: 'You give an update with a decision you need. How do you best spread your pace over the update?',
          kind: 'best',
          options: [
            'Brisker through the context and slower, with silence, on the decision',
            'Calm and even throughout, so nothing goes too fast',
            'Brisk on the decision, so it does not drag',
            'Slower through the context, so they can follow',
          ],
          answer: 'Brisker through the context and slower, with silence, on the decision',
          close: 'Calm and even throughout, so nothing goes too fast',
          why: 'A difference in pace shows what counts. Even and calm throughout beats hurried, but then the decision does not stand out.',
        },
        {
          q: 'A colleague asks in the meeting how long the changeover will take. What do you do first, before you answer?',
          options: [
            'Stay quiet for a count of two and then answer',
            'Start straight away, to sound sure',
            'Repeat the question without adding anything',
            'First say that it is a good question',
          ],
          answer: 'Stay quiet for a count of two and then answer',
          why: 'With wait time you choose what you say, and it sounds considered. A stock phrase like “good question” buys time, but only fills the silence.',
        },
        {
          q: 'Match the part of your update with the pace that suits it.',
          kind: 'match',
          pairs: [
            ['Yesterday’s context', 'Brisk, in short groups'],
            ['The decision you need', 'Slower, with silence before it'],
            [
              'A question for the team',
              'Followed by waiting two to three seconds',
            ],
            ['A number or a date', 'Calm and clear, with a pause after it'],
          ],
          why: 'Context without risk can go briskly. What they must remember or answer gets time.',
        },
        {
          q: 'In the example the request went as fast as the context. What is the best adjustment?',
          kind: 'best',
          options: [
            'Say the request slower, with silence before and after it',
            'Say everything slower, including the context',
            'Repeat the request to stress it',
            'Leave out the context, so the request gets shorter',
          ],
          answer: 'Say the request slower, with silence before and after it',
          close: 'Say everything slower, including the context',
          why: 'The difference in pace makes the request stand out. Everything slower dampens that difference, and repeating costs time without the silence working.',
        },
      ],
      practice: [
        {
          q: 'You ask the team: “Who sees a risk?” and nobody reacts straight away. What do you do best?',
          options: [
            'Stay quiet for three seconds and look around calmly',
            'Reword the question straight away',
            'Name a risk yourself to get things started',
            'Move on to the next point',
          ],
          answer: 'Stay quiet for three seconds and look around calmly',
          why: 'People need time to think. If you fill the silence straight away, you never get their answer.',
        },
      ],
      situation: {
        scene: 'You are in the management meeting and must request an extra shift for two weeks. You have four minutes. A colleague is looking at his phone.',
        ask: 'Say your request, with your pace and your silences used on purpose.',
        model: 'Last week the line was down for three days. | That is fixed, and we will catch up on the backlog. | So I am asking for one thing. | An extra shift of four hours, | for two weeks. | I need that decision today.',
        rubric: [
          'The context goes briskly, in short groups',
          'The request comes slower and with silence before it',
          'After the request you wait without explaining',
        ],
      },
      sayIt: 'In a minute, say a short update in which one sentence clearly comes slower and with silence, and after which you wait a moment.',
      terms: [
        {
          term: 'thought group',
          def: 'A stretch of three to seven words that carries one thought, with a small silence after it.',
        },
        {
          term: 'wait time',
          def: 'The silence of two to three seconds in which you or the other person thinks before answering.',
        },
      ],
    },
    {
      id: 'speak.voice.silence',
      gist: 'Silence is a choice: after a hard question or a proposal it gives weight, and you tune it to who is listening.',
      title: 'Silence as an instrument',
      pre: [
        {
          q: 'A director unexpectedly asks you about the cause of a breakdown in a meeting. How fast do you answer?',
          options: [
            'After a short moment to think, even if it feels long',
            'Within a second, or you seem unsure',
            'After about half a minute',
            'As fast as possible, to keep the mood good',
          ],
          answer: 'After a short moment to think, even if it feels long',
          why: 'Two counts of silence feel long to you but sound considered to others. An answer that comes too fast is more often imprecise.',
        },
      ],
      parts: [
        {
          id: 'silence',
          title: 'Silence after question or proposal',
          teach: [
            'A hard question puts you under pressure to answer at once. If you stay quiet for two counts, you sound considered and you set the pace of the conversation. After a proposal of yours something similar holds: say it and stop. If you fill the silence straight away by repeating or softening, you make your own proposal smaller.\n\nDo weigh it. Under time pressure, in a crisis, or with people who read silence as disapproval, you keep it short or you name it: “I am thinking for a moment.”',
          ],
          ask: ['r0'],
        },
        {
          id: 'online',
          title: 'Pace for non-native listeners and online',
          teach: [
            'Someone listening in a second language needs more time for each group. Talk a little slower, in shorter thought groups, and let your pauses last a little longer. Use few proverbs or jokes that lean on language.\n\nIn a video call there is delay and you see few reactions. Wait a little longer after a question, so you do not talk over each other, and ask now and then: “Is this easy to follow?” That is not weakness, but craft.',
          ],
          ask: ['r1'],
        },
        {
          id: 'profile',
          title: 'Your pace profile',
          teach: [
            'Your pace profile is what your takes show over the weeks: your syllables per second, the number of pauses per minute and the length of your phrases. It differs by day, by nerves and by room.\n\nThat is why you only compare with yourself, preferably with the same text. Do not look at one number but at what keeps recurring, and choose one habit to keep: for example two counts of silence before a hard answer.',
          ],
          ask: ['r2'],
        },
        {
          id: 'answer',
          title: 'Answer with two counts of silence',
          teach: [
            'Suppose someone asks sharply: “Why is the delivery a day late?” You count two in your head, with your mouth closed. Then you answer in short groups, with the cause before the apology.\n\nRecord your answer, without a text, and look at the pause at the beginning. Is there silence before your first word? If so, you have done what this exercise asks.',
          ],
          voice: {
            kind: 'free',
            seconds: 45,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['twoCounts', 'calmPace'],
            compare: 'previous',
          },
          ask: ['r3', 'c0'],
        },
        {
          id: 'announce',
          title: 'Example: the captain announces a change',
          example: {
            kind: 'faded',
            text: 'You announce to your team that the break times shift from Monday. You are nervous and start straight away with the reason, in one breath. After your last sentence someone says sharply: “And who decides that?”',
            ask: 'How do you use silence and pace, in the announcement and with that question?',
            reveal: 'You open with one key sentence and let silence follow: “From Monday the break times shift.” Then the reason in brisk groups, and the new time slower. With the question you stay quiet for two counts and you do not defend yourself. You say: “I decide that together with planning, and I am happy to explain why.” If the silence gets too long for the room, you name it. For people who read silence as disapproval, you keep it shorter than for a colleague you know.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What experienced speakers say: “The silence after your proposal is the hardest part, and the part that does the most work.”',
      recall: [
        {
          q: 'A colleague asks sharply in the management meeting why your project is delayed. What is your best first response?',
          kind: 'best',
          options: [
            'Stay quiet for two counts and then answer calmly',
            'Answer at once, so you sound sure',
            'First say what is going well',
            'Bounce the question back to the one asking',
          ],
          answer: 'Stay quiet for two counts and then answer calmly',
          close: 'Answer at once, so you sound sure',
          why: 'A short silence gives you room to choose and sounds considered. Answering at once seems sure, but raises the chance of a hurried answer.',
        },
        {
          q: 'You talk to an international team in a video call. What helps? Pick every correct answer.',
          kind: 'all',
          options: [
            'Talk a little slower, in short thought groups',
            'Wait a little longer after a question',
            'Ask whether it is easy to follow',
            'Talk faster, because the connection costs time',
            'Use sayings and jokes to keep it lively',
          ],
          answers: [
            'Talk a little slower, in short thought groups',
            'Wait a little longer after a question',
            'Ask whether it is easy to follow',
          ],
          why: 'Listeners in a second language and delay ask for more time per group. Talking faster and language jokes make it harder.',
        },
        {
          q: 'Put in the right order how you use your pace profile.',
          kind: 'order',
          items: [
            'Record a baseline with the fixed text',
            'Record the same text again after a few weeks',
            'Look at what changed for you',
            'Choose one habit to keep',
          ],
          why: 'You only compare with your own baseline, with the same text, and end with one habit rather than a pile of numbers.',
        },
        {
          q: 'Match the choice with what it usually does.',
          kind: 'match',
          pairs: [
            [
              'Two counts of silence before your answer',
              'You sound considered rather than hurried',
            ],
            ['Making a proposal and stopping', 'The other person gets room to react'],
            [
              'Naming a silence: “I am thinking for a moment”',
              'A long silence feels calm rather than awkward',
            ],
            [
              'A long silence under time pressure',
              'Can raise the pressure, so keep it short',
            ],
          ],
          why: 'Silence works when you choose it and tune it. Under time pressure it becomes a source of pressure itself.',
        },
        {
          q: 'In the example someone asks sharply who makes the decision. What is the captain’s best reaction?',
          kind: 'best',
          options: [
            'Stay quiet for two counts and then calmly say who decides and why',
            'Explain at once why planning left no other choice',
            'Say you do not know yet and will come back to the decision',
            'Quietly ignore the question and carry on with the schedule',
          ],
          answer: 'Stay quiet for two counts and then calmly say who decides and why',
          close: 'Explain at once why planning left no other choice',
          why: 'The silence shows that you take the question seriously and do not get defensive. A quick defence sounds like guilt, ignoring it costs trust.',
        },
      ],
      practice: [
        {
          q: 'Fill in the missing word.',
          kind: 'gap',
          text: 'After a proposal of yours you let the ___ do the work.',
          accept: ['silence'],
          choices: ['silence', 'planning', 'appendix', 'deadline'],
          why: 'Whoever stops after his proposal gives the other room and the proposal weight.',
        },
      ],
      situation: {
        scene: 'In the management meeting you propose extending the night shift for one week. The director looks at you and says nothing. You feel the urge to soften your proposal.',
        ask: 'What do you do with that silence, and what do you say afterwards?',
        model: 'I wait. After three seconds I say: “I can see you are thinking about it. What do you need to decide?”',
        rubric: [
          'You do not fill the silence with a softening',
          'You keep it short enough not to get awkward',
          'Afterwards you open the conversation with a question',
        ],
      },
      sayIt: 'In a minute, say a proposal for your team, then stay quiet for two to three seconds and ask what they think.',
      terms: [
        {
          term: 'pace profile',
          def: 'What your takes show over the weeks about your pace, your pauses and your phrases.',
        },
        {
          term: 'craft',
          def: 'A choice you make on purpose and tune to the listener, rather than a habit.',
        },
      ],
    },
  ],
};
