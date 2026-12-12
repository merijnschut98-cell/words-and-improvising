# Clarity standard for lesson text and questions

Date: 12 Dec 2026. Why: Merijn did eng.gridbasics.voltage on his phone. "De structuur vind ik top. Heel leerzaam. De lesstof vond ik vaag. Veel stukken die niet duidelijk uitgelegd werden." The questions felt vague too, because the teach text did not explain what they asked. This standard is what a writer applies to every teach block, example and question. Pilot: topic "power" of eng.gridbasics (basics, load, voltage, profile). Then the rest of eng.gridbasics, then the field.

The reader: smart, not an engineer, works among engineers, reads on a phone in a spare minute. He wants to understand how a thing works well enough to ask an engineer a sharp question. He does not want to calculate it.

## The rules

### Teach text

1. **One idea per paragraph.** A paragraph answers one question ("why does the voltage drop?"). If you need "en", "ook" or a semicolon to add a second fact, it is a second paragraph or it goes.
2. **The why before the number.** First say what happens and why it matters to the reader, then give the number that pins it down. A number without its why is noise.
3. **Never point at what the learner was not shown.** No "dezelfde formule", "zoals eerder", "zie hierboven", "zoals de volgende les laat zien", "(zie Transformatoren en kabels)". Name the thing itself ("weer stroom maal weerstand"). A part of the same lesson the learner just read may be named ("net als bij de daling"); another lesson or module may be named only as an extra, never as the explanation. The validator checks the dangling phrases (below).
4. **Every term explained in plain words, before or where it is first used.** The inline English gloss after a term stays as it is, but a gloss is not an explanation: "spanningsband (voltage band)" still needs "de marge waarbinnen de spanning bij de klant moet blijven". Jargon engineers really use (knop, streng, flex) is welcome, with one sentence on what it means.
5. **No unexplained abbreviations or bodies.** ACM, EN 50160, Systeemcode, LS, MS: say what it is and why the reader should care ("de ACM, de toezichthouder die de regels voor netbeheerders vastlegt"), or leave it out. At Basis and Werkkennis, leave out norms and codes by number; the rule itself is enough.
6. **At most two numbers per sentence, and each says what it means for the reader.** "De laatste woning krijgt zo'n 218 V: lampen branden iets zwakker, maar alles werkt" beats "150 A over 400 m van 0,2 Ω/km geeft 12 V".
7. **A concrete picture for every abstract idea.** A tuinslang, a straat met dertig huizen, een winteravond om 18:00. If you cannot give a picture, you probably do not need the idea at this level.
8. **Dutch like a good colleague explaining at the coffee machine.** Short sentences, active verbs, "je". No textbook constructions ("Men onderscheidt..."), no stacked nouns ("netstationstransformatorinstelling"). Read it aloud: if you would not say it, rewrite it.

### Questions

9. **Answerable from the teach text of its own part and the parts before it.** Every fact a question needs, including each cause in a select-all and each step in an order question, stands in the teach text the learner has read. If it is not there, add it to the teach text or drop it from the question.
10. **A clear situation.** A stem sets a scene in one or two sentences (who, where, what happens) and then asks one thing. "Wat is de spanningsband?" is a definition; "Een bewoner meet 212 V. Mag dat?" is a situation.
11. **One unambiguous right answer**, or for select-all a set that the teach text makes clear item by item. The why names the reason for the right answer and, in one clause, why the tempting wrong one is wrong.
12. **Plausible wrong answers.** Each wrong option is a mistake a smart newcomer could make (mixing up kW and kWh, thinking a thicker fuse fixes the voltage). No silly options, and no absolute words (altijd, nooit, alleen, precies) that only the wrong options carry: the lint counts those.

### Levels

13. **Each level teaches something the lower one does not** (design addendum 3, `2026-11-13-v17-big-picture-design.md`). A lower level may set up words a higher level uses (Basis explains LS and netstation, so Werkkennis can use them); a higher level never relies on a word only it, or another topic, explains.

## Before and after (eng.gridbasics.voltage)

**Rule 1, 4, 5 (band).** Before: "Klanten hebben recht op een spanning binnen de spanningsband (voltage band): 230 V plus of min 10%, dus 207 tot 253 V. De Systeemcode, het regelboek van de ACM, legt dat vast, in lijn met EN 50160: 95% van de tienminutengemiddelden in een week binnen de band, geen enkele boven 253 V of onder zo'n 196 V."
After: "Apparaten zijn gebouwd voor 230 V, maar kunnen wat speling aan. Daarom is er een afgesproken marge: de spanningsband (voltage band). Bij elke klant moet de spanning tussen 207 en 253 V blijven. Dat is 230 V met 10% speling naar boven of naar beneden." Then a separate paragraph on what goes wrong outside the band, and one on who sets the rule: "de ACM, de toezichthouder op de energiemarkt".

**Rule 3 (rise).** Before: "...spanningsstijging (voltage rise), met dezelfde formule." After: "Hoeveel hoger, rekent net als bij de daling: stroom maal weerstand. Meer teruglevering of een langere kabel geeft dus meer stijging."

**Rule 4 (field).** Before: "Een scherpe vraag: 'Zit deze kabel vol op stroom, of op spanning?'" (never explained). After: "Een kabel kan op twee manieren vol zitten. Vol op stroom: er loopt zoveel stroom door dat hij te warm wordt. Vol op spanning: de stroom is geen probleem, maar aan het eind komt de spanning buiten de band." Then the question engineers ask.

**Rule 4, 9 (levers).** Before: order item "Kies de goedkoopste knop die werkt", with "knop" never defined. After: the part opens with "Tegen te hoge spanning heb je vier maatregelen. Engineers noemen ze knoppen: dingen waar je aan kunt draaien." Each of the four gets its own line with what it does to the voltage and what it costs, so the select-all on "what pushes the far end up" has every cause in the text.

**Rule 10 (question).** Before: "Wat is de spanningsband voor klanten op LS in Nederland?" After: "Een bewoner aan het eind van een lange straat meet op een winteravond 212 V in zijn stopcontact en belt de netbeheerder. Wat zeg je?"

## What the validator checks

`danglingRefs` in `src/content/courses/validate.js` (test: `tests/clarity.test.js`) flags in any lesson text: "dezelfde formule" / "the same formula" unless an "=" stands before it in the same text, "zie hierboven", "zoals hierboven", "zoals eerder gezegd/genoemd/uitgelegd/beschreven", "eerder genoemde", "zoals gezegd", "see above", "as shown/said/described above", "as mentioned/explained/said earlier/before/above", "mentioned earlier". Existing hits sit in the ratchet `tests/fixtures/dangling-pending.json`, which only shrinks. The other rules need a reader: the content review checks them per lesson against this page.

## Checklist for a writer (per part)

- Can I say the idea of each paragraph in one line?
- Is every term, abbreviation and body explained in plain words before or where it is first used?
- Does any sentence point at something not on the screen?
- Does every number come after its why, at most two per sentence?
- Is there a picture or example the reader can see?
- Can each question of this part be answered from what the learner has read so far, with one clear right answer?

## Practical limits for a rewrite

- A lesson with a film pins its teach and example text by fingerprint (`films/_kit/assert.mjs`, `checkPoints`). Rewriting it fails `tests/filmcontent.test.js` until the film is rebuilt; plan the rewrite and the rebuild together (pilot: eng.gridbasics.load kept its teach text for this reason).
- A bank item quotes its lesson (`source.quote`); after a rewrite, point each quote at the new sentence that carries the same idea.
- Pinned recall slots keep their kind and answer position: reword the stem and options, do not move the key.

## 14. Every explanation has its why under it (Merijn, 12 Dec; revised the same day)

Every teach block has a `why`: up to three sentences (6 to 40 words) that give the cause behind what was just explained: the mechanism, why it works this way. It does not say why it matters. It sits under the text (and its pictures) as a fold button, "Waarom werkt het zo?", closed by default, above "Snap ik niet". It does not repeat the block's first sentence. Optional `whyMore` (up to 50 words) is the second paragraph of the same fold, only where it adds real depth. Checklist line per part: does the why explain how the thing works, so the reader can reason about it instead of memorising it? Design and content shape: `docs/superpowers/specs/2026-12-12-why-design.md`; the validator enforces it (`checkWhy`, ratchet `tests/fixtures/why-pending.json`).
