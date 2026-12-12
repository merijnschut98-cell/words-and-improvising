# The why in a micro lesson: design (12 Dec 2026)

Status: design for review. No app code or content changes in this commit. Built on `why-design` from the clarity standard (`2026-12-12-clarity-standard.md`) and the power topic rewrite of `eng.gridbasics`.

Merijn, 12 Dec (verbatim): "Er moet altijd een waarom in staan. Uitleg volgt een (relatief korte) waarom uitleg. Een goede optie waar ik nu aan denk, is om een minimalistische waarom-knop in de les te verwerken waarmee een stuk tekst zich uitvouwt. Laat /unslop:unslop bedenken hoe deze knop het mooist verwerkt kan worden. Het hoeft niet een exacte waarom-knop te zijn, als er een beter alternatief is."

Method: the unslop skill, in polish mode, on the direction set on 11 Dec (`docs/superpowers/plans/2026-12-11-unslop-ui-plan.md`, section 1). The lesson screen was served the way `e2e/micro.mjs` does it and shot at 390 px, deviceScaleFactor 1. The mockups below are the real app with the real `styles.css` and `brand/tokens.css`, with the why markup put into the live lesson screen. The throwaway mockup script is not committed.

## 1. The problem

Today a read screen of a micro lesson is one teach block: up to 90 words of explanation, then "Verder" (shot: `why-design/0-now.png`). The explanation says *what* happens. Why it matters to the reader is sometimes in it, sometimes in its last sentence, sometimes nowhere. Rule 2 of the clarity standard ("the why before the number") covers numbers, not each block.

Merijn asks for two things:

1. **Every explanation has a why**, and the why comes first: a short reason, then the explanation.
2. **A minimal way to show it**, maybe a why button that unfolds text, or something better.

The two pull against each other. If the why is behind a button, the learner reads the explanation first and the why only if he taps. Then the explanation no longer follows the why. On a phone, in a spare minute, a hidden text is usually skipped. That tension decides the design.

![Today: part 2 of eng.gridbasics.voltage at 390 px](why-design/0-now.png)

## 2. Direction (from 11 Dec, applied to this element)

- **Product.** A daily practice app for one professional who works among engineers: a few minutes a day, on a phone.
- **Character.** Calm, exact, a little literary.
- **World.** The factory floor seen from the office: andon lights, instrument panels, a beige notebook.
- **Moment on this screen.** The why itself. It is the one line the learner should take away from the screen, so it gets the display face, Fraunces, the "literary" voice of the brand. No colour, no box, no icon: type alone sets it apart.
- **Signature.** The lit petrol segment means "this is the one thing". On this screen the petrol stays on the part bar and on the one control. The why does not get petrol, because it is not an action.

Rules that follow from the direction and the 11 Dec decisions: the label "Waarom" is sentence case mono, and it is the card's one mono label (D3 a). Hint-like controls are quiet text buttons (D5 a). Radii from the tokens (3 and 6 px), no pills, no left accent bar, no glow, no emoji, no "?" bubble.

## 3. Options

All three use the same text: the "band" part of `eng.gridbasics.voltage`, block 1. The why is 21 words, the deeper why 37.

> **Waarom:** Zonder vaste marge weet niemand wanneer de spanning een probleem is. Deze band is de grens waar elke netbeheerder op stuurt.
>
> **Waarom precies:** Een dikkere kabel, een andere transformatorstand, minder teruglevering: elke maatregel tegen spanningsproblemen is bedoeld om binnen deze band te blijven. Daarom maakt een engineer zich bij 250 V al zorgen, terwijl er nog niets kapot is.

### A. A why button (Merijn's idea, as drawn)

A quiet text button "Waarom?" with a chevron sits on the right of the dots row, above the explanation. A tap unfolds the why in a light petrol wash panel between the dots and the text.

| Closed | Open |
|---|---|
| ![A closed](why-design/a-closed.png) | ![A open](why-design/a-open.png) |

- **Phone.** Costs nothing when closed: the screen looks like today. Open, the panel pushes the explanation down; the 44 px tap target fits on the dots row.
- **Reading flow.** The order Merijn asked for (why, then explanation) only holds for the learner who taps. Everyone else reads explanation only. The rule becomes "why optional".
- **Accessibility.** A real `<button type="button" aria-expanded aria-controls>`; the panel has `hidden` when closed. Enter and Space work natively. The panel fades in (260 ms, 4 px rise), no height animation, nothing under `prefers-reduced-motion`.
- **Is the hidden why skipped?** Yes, most of the time. A button that appears on every screen becomes wallpaper after a few screens; on a phone the thumb goes to "Verder". Questions may never rely on it, so the why can never carry anything that matters.

### B. The why as a lead line, with an unfold for depth (recommended)

Every read screen opens with the why, always visible: a small mono label "Waarom", then one or two sentences in Fraunces 500 at 18 px, in the heading colour. A hairline separates it from the explanation. Where the writer has more to say, a quiet text button "Waarom precies" unfolds the deeper why in the same wash panel as option A. That is the minimal unfold Merijn asked for, now used for depth rather than for the why itself.

| Closed | Open |
|---|---|
| ![B closed](why-design/b-closed.png) | ![B open](why-design/b-open.png) |

| First screen of the lesson (with the gist) | Dark |
|---|---|
| ![B first screen](why-design/b-first-screen.png) | ![B dark](why-design/b-dark.png) |

- **Phone.** About four lines more per screen (the why plus the label). On the band screen "Verder" stays in view at 390 x 844. On the first screen of a lesson the gist and the why stack two leads and push "Verder" below the fold (see D2).
- **Reading flow.** Exactly the order Merijn asked for: why first, then the explanation. The why is in the display face, so the eye lands on it first and the explanation reads as the answer to it.
- **Accessibility.** The why is plain text in reading order, before the explanation: a screen reader reads "Waarom", the sentence, then the text. The depth button follows the same pattern as A (`aria-expanded`, `aria-controls`, `hidden`, 44 px, focus ring, no animation under reduced motion). Contrast: heading colour on paper and on the dark card, petrol 700 / petrol 300 for the button text, as the rest of the app.
- **Is the hidden why skipped?** The why is never hidden. Only the depth can be skipped, and that is fine: nothing a question needs lives there.

### C. A margin cue

A small square "?" mark in a narrow left gutter of the text, with a 44 px hit area. A tap unfolds the why above the first paragraph.

| Closed | Open |
|---|---|
| ![C closed](why-design/c-closed.png) | ![C open](why-design/c-open.png) |

- **Phone.** The gutter costs 32 px on every line, about one word per line at 390 px and more at 320 px. The visible mark is 22 px, so it looks smaller than it is.
- **Reading flow.** As A: the why is behind a tap. A "?" says "help" or "information", not "why", so the cue reads as a tooltip.
- **Accessibility.** Needs an `aria-label` ("Waarom") because the visible text is a symbol. Otherwise as A.
- **Is the hidden why skipped?** Yes, more than in A: the mark is small and looks like decoration.

Two more ideas were looked at and dropped: the why as a question heading ("Waarom is er een spanningsband?"), which repeats the part title in the bar and leaves the answer to the reader; and the why after the explanation, which is the opposite of Merijn's order.

## 4. Recommendation: B

B is the only option where "uitleg volgt een waarom" is true for every learner on every screen. It keeps Merijn's unfold, but gives it a job that may be skipped: depth. It adds no colour and no new component, only one type treatment (Fraunces for the why) and one quiet button that already exists in spirit (the term definitions unfold the same way). It costs reading length, so the why has a hard word cap, and the explanation no longer repeats it.

## 5. Content shape

The why lives next to the teach blocks of a part, as parallel arrays, one entry per block:

```js
{
  id: 'band',
  title: 'De spanningsband',
  why: [
    'Zonder vaste marge weet niemand wanneer de spanning een probleem is. Deze band is de grens waar elke netbeheerder op stuurt.',
    'Wie de regels kent, weet wanneer een klacht een echte overtreding is en wanneer niet.',
  ],
  whyMore: [
    'Een dikkere kabel, een andere transformatorstand, minder teruglevering: elke maatregel tegen spanningsproblemen is bedoeld om binnen deze band te blijven. Daarom maakt een engineer zich bij 250 V al zorgen, terwijl er nog niets kapot is.',
    null,
  ],
  teach: [ '…', '…' ],
  ask: ['r1'],
}
```

Why parallel arrays and not `teach: [{ why, text }]`: the teach strings are read by many places that stay untouched this way: `flatLesson`, the film fingerprints (`films/_kit/assert.mjs` `checkPoints`, `tests/filmcontent.test.js`), bank `source.quote`, `danglingRefs`, `partFilmText`, the explain coach. A film lesson can get its why without a film rebuild.

- **`why`** (required on every part that has teach blocks): one entry per teach block. One or two sentences, 6 to 25 words, ending in a full stop. nl and en both.
- **`whyMore`** (optional): same length as `teach`, each entry a string of at most 50 words or `null`. Shown behind "Waarom precies" / "Why exactly".
- **The example and the voice part** get no why. The example's own question is its why. A part with only the example needs no `why`.
- **A main-film part** (one screen, the video) shows the why of its first block above the video.
- **Unsplit lessons** get no why. A lesson gets its why when it is split (the 6 Dec rule: every new or reworked lesson is split).
- **UI strings**: `whyLabel` ("Waarom" / "Why"), `whyMore` ("Waarom precies" / "Why exactly") in the nl and en string tables.

### What a why says

It answers "why should I care about this block?" for the reader at the coffee machine: what goes wrong without it, or what it lets him see or ask. It is not a summary of the block and not the gist.

| Block | Why (nl) |
|---|---|
| voltage, drop 1 | Elke kabel kost onderweg wat spanning. Daardoor krijgt de laatste woning in een straat minder dan de eerste, en daar begint elk spanningsprobleem. |
| voltage, drop 2 | Met één straat voor ogen zie je wat een paar volt verlies betekent voor de bewoner aan het eind. |
| voltage, band 1 | Zonder vaste marge weet niemand wanneer de spanning een probleem is. Deze band is de grens waar elke netbeheerder op stuurt. |
| voltage, rise 1 | Zonnepanelen draaien de stroom om. Daardoor kan dezelfde kabel 's avonds te weinig en 's middags te veel spanning geven. |

en example (band 1): "Without a fixed margin nobody knows when the voltage is a problem. This band is the line every grid operator steers by."

The clarity standard gets one rule and one checklist line: "Every teach block opens with its why (`why`, at most 25 words). The teach text does not repeat it." and "Does each block's why say why it matters, not what it says?"

## 6. Validator rule

A new `checkWhy(part, w, errs)` in `src/content/courses/validate.js`, called from `checkParts` for each part:

- A part with teach blocks has `why`, an array of the same length as `teach`.
- Each `why` entry is a string of 6 to 25 words, at most two sentences, ending in `.` (or `?`).
- A `why` entry is not the first sentence of its block (normalised compare: lower case, no punctuation), so the why is not a copy.
- `whyMore`, when present, has the same length as `teach`; each entry is `null` or a string of at most 50 words; an entry needs a `why` next to it.
- `danglingRefs` also scans `why` and `whyMore` (today it leaves `parts` out and reads the flattened lesson, which will not carry them).
- en/nl parity: the parts shape in `validateModule` adds, per block, whether a why and a whyMore are there, so both languages match.

Ratchet: `tests/fixtures/why-pending.json` lists the split lessons that have no why yet (today all of them: the seven split Engineering modules and the voice module). `ratchetProblems` makes it only shrink: a lesson on the list that now has every why must leave it, a split lesson not on the list must have every why. The power topic of `eng.gridbasics` (basics, voltage, profile; load after its film rebuild is planned) leaves the list first. Test: `tests/why.test.js`.

Two things the validator cannot check, so the content review does: the why says why it matters (not what the block says), and no question of the part needs a fact that stands only in `whyMore`. A question may use a fact from `why`, since it is always on screen.

## 7. Micro lessons, XP and progress

- **No new screen.** The why sits on the read screen of its block, so the number of screens, the dots and the part bar stay as they are.
- **No XP for the why or the unfold.** Points for a tap would teach tapping. XP stays per micro lesson (D1 of the micro lessons design).
- **No new state.** The depth panel opens closed on every visit and its state is not saved or synced. Progress, resume and the finish moment are unchanged.
- **Reading length.** A teach block keeps its cap of 90 words; the why adds at most 25. A writer who adds a why usually cuts the sentence in the block that said the same thing.
- **Review mode** (a done part opened again from the bar) shows the why the same way.

## 8. Rendering (for the build)

In `drawPart` (`src/ui/lesson.js`), before `prose('teach-text', …)`:

```html
<div class="why">
  <p class="why-text"><span class="why-label">Waarom</span> Zonder vaste marge …</p>
  <button type="button" class="why-btn" aria-expanded="false" aria-controls="why-more-band-0">
    Waarom precies <svg class="why-ico" aria-hidden="true">…</svg>
  </button>
  <div class="why-more" id="why-more-band-0" hidden><p>Een dikkere kabel …</p></div>
</div>
<hr class="why-rule">
```

The label is a block-level span inside the paragraph, so a screen reader reads label and sentence as one. CSS, from the mockups: label mono 12 px muted with 4 px below; why text Fraunces 500, 18 px, line height 1.4, heading colour; button 14 px weight 500 in `--accent-dark`, min height 44 px, gap 8 px, 16 px chevron with 1.5 stroke that turns 180 degrees in 150 ms; panel 12/16 px padding, `--tint`, hairline `--border-subtle`, radius 3 px, fades in over 260 ms with `--ease-entrance` and a 4 px rise; under reduced motion no animation and no turn. All spacing on the 4 px grid, no new colour.

## 9. Test plan

- **Validator, unit** (`tests/why.test.js`): accepts a good part; rejects a missing `why`, a length mismatch, an empty or 26-word why, a why equal to the block's first sentence, a dangling phrase in a why, a 51-word `whyMore`, a `whyMore` without a why, nl/en parity mismatch; ratchet: a listed lesson that is now complete fails, an unlisted split lesson without a why fails.
- **Renderer, unit** (fakedom, next to the existing lesson tests): the why comes before `.teach-text` on every teach screen of a part with `why`; no why element when the part has none; no button when the block has no `whyMore`; a click toggles `aria-expanded` and `hidden`; `aria-controls` points at the panel id and ids are unique per part and block; the example and voice screens have no why.
- **Browser** (a section in `e2e/micro.mjs`, so smoke runs it): at 320, 360 and 390 px no horizontal scroll with a why and with the panel open; keyboard: Tab reaches the button, Enter opens, focus stays on the button, Space closes; with `reducedMotion: 'reduce'` the panel has no running animations; light and dark screenshots for the review.
- **Untouched pins**: `tests/filmcontent.test.js` and the bank `source.quote` checks stay green with no change, which proves the why is outside the teach strings.
- **Brand**: `tests/brand.test.js` stays green (no new colours, no pill radius, no emoji).
- **Content review**: per lesson, a reviewer checks each why against section 5 and the clarity standard.
- **SHELL**: no new files (CSS in `styles.css`, code in `lesson.js`), so only the `CACHE` bump.

## 10. Build order

1. Validator, ratchet and renderer, test first (one build agent; review with opus, since it touches the shared lesson screen and the validator).
2. Why texts for the power topic of `eng.gridbasics`, nl and en (one content agent, one review).
3. The rest of `eng.gridbasics`, then the other split modules, one module per round, each leaving the ratchet.

## 11. Decisions for Merijn

**D1. How does the why appear?**
- A. A "Waarom?" button that unfolds the why.
- B. The why always visible at the top of each screen; "Waarom precies" unfolds more where there is more. **(recommended)**
- C. A small "?" mark in the margin that unfolds the why.

**D2. The first screen of a lesson has the gist (the one-sentence summary) and now also a why.**
- A. The gist stays, in normal body text instead of bold, so the why is the one lead. **(recommended)**
- B. The gist moves to the lesson's done card as the summary to take away.
- C. Both stay as they are (the "Verder" button falls below the fold on a phone).

**D3. The deeper why ("Waarom precies").**
- A. Optional per block, only where there is more worth saying. **(recommended)**
- B. Required on every block.
- C. Leave it out: only the short why.

## Revision (12 Dec, after Merijn tested the lead line)

Merijn: "de waarom bovenaan vind ik niet helemaal logisch. Waarom legt de uitleg uit die daaronder staat. Waarom werkt hetgeen zo wat net is uitgelegd?" His choice, as multiple choice: under the explanation, as a button.

- The why moves under the teach text and its pictures, and on a main-film screen under the film button. It is a quiet fold, "Waarom werkt het zo?" (en: "Why does it work this way?"), closed on every visit, nothing saved. It pairs with "Snap ik niet" beneath it, with the same weight.
- The panel holds the why and, where present, the whyMore as a second paragraph. The separate "Waarom precies" button is gone: one fold.
- The why now gives the cause behind what was just explained (the mechanism), no longer why it matters. The validator allows 6 to 40 words and up to 3 sentences.
- D2 is reverted: the gist on a lesson's first screen is bold again.

The audit method is unslop by Damir Sokolovsky (@heydamir), CC BY 4.0.
