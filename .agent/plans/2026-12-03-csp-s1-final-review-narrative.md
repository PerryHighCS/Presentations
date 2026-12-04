# CSP First Semester Final Review: Narrative

Companion to `Decks/CSP/First Semester Review/CSP_First_Semester_Review_Lesson_Plan.md` (which replaced the earlier review plan). The plan says *what* each day
covers. This document says *how the days hang together*: the through-line, each day's story arc,
and the callbacks to the original lessons that let review feel like recognition instead of
re-teaching.

Status: draft 1 (2026-12-03). Open decisions are at the bottom.

---

## The through-line: one tap, five layers

Every day opens on the same picture: **the Reminder App from 6.4**, with one finger tapping the
right arrow. The question for the week is:

> *What has to be true for this one tap to work?*

Each day zooms into one layer of that tap, bottom to top, in the same order the units were
taught:

| Day | Layer that gets lit up | The tap, seen from that layer |
|---|---|---|
| 1 | **Data**: bits | The reminder text, the arrow icon and the screen pixels are all just bits that we agreed how to read. |
| 2 | **Network**: the Internet | The app itself had to reach the phone from a server: an address, a route, packets, DNS, HTTP. |
| 3 | **Program**: events and variables | The tap is an event; a handler runs; a variable remembers where we are. |
| 4 | **Decisions**: conditionals and functions | An `if` decides whether there is a next reminder; `updateScreen()` redraws it. |
| 5 | **Collection**: lists | The reminders live in a list; the index picks one. Then all five layers light up at once. |

The title slide of every deck shows the same five-layer stack (a simple diagram beside the app
screenshot), with the day's layer highlighted and earlier layers in a softer "already reviewed"
color. This is "layers of abstraction" made visible, which is itself an AP CSP big idea that
students have already met by name (1.8 "Layers of Abstraction in Color Images", 3.10 "Functions
Build Layers", 6.1 "Lists Are a Data Abstraction"). Day 5 closes by naming it.

Why this anchor: it touches every unit honestly (text encoding, an icon image, loading from a
server, events, a boundary `if`, an update function, a list), and it ends the week where the
semester's programming ended.

Slide wording calls it "the Reminder App" or "RemindME" and never "the app you built." Every code
excerpt on a slide stands on its own and uses only patterns shown on 6.4's slides (the `onEvent`
handlers, the boundary `if`, `updateScreen()`).

### The screen (from the 6.4 starter project)

Starter project: <https://studio.code.org/projects/applab/368b40df-5081-416a-8e76-cf363875e526>
(design only, no code). Rebuild it on the slides as an HTML/SVG mockup so it can be highlighted
layer by layer; screenshots of the starter are a fallback.

320 x 450 screen, red background `rgb(235, 87, 87)`, darker red title bar, yellow buttons
`rgb(249, 221, 84)`.

| Element ID | Kind | Where | Notes |
|---|---|---|---|
| `appName` | label | top bar | text "RemindME" |
| `appLogo` | image | top right | built-in icon `fa-list-ol` |
| `reminderOutput` | text area | large white box, center | shows the current reminder |
| `leftButton` | button | left, under the box | icon `fa-angle-double-left` |
| `countOutput` | label | between the arrows | starts at "0" |
| `rightButton` | button | right, under the box | icon `fa-angle-double-right` |
| `reminderInput` | text input | bottom left | where a new reminder is typed |
| `addButton` | button | bottom right | text "Add" |

Use these exact IDs in every code excerpt all week, so the same names keep reappearing:
`onEvent("rightButton", "click", ...)`, `setText("reminderOutput", ...)`,
`getText("reminderInput")`, `appendItem(reminders, ...)`.

Hooks this screen gives each day:

- Day 1: the reminder text is characters (ASCII), the screen is pixels (the red is three RGB
  bytes: 235, 87, 87), and the arrow and list icons are images someone else made, which sets up
  the intellectual property scenario (App Lab's icons come from the Font Awesome library, which is
  shared under an open license).
- Day 3: every element ID above is a name the code must spell exactly; a misspelled
  `"reminderOuput"` is the debugging case (replaces the plan's `"scoreLable"`).
- Day 5: `countOutput` starts at "0" in the starter; confirm with the teacher whether it shows the
  number of reminders or the current position before building on it. The Day 1 mockup shows "3"
  with three reminders assumed.

**Retrieval warmups climb the stack.** Each warmup draws one question from each layer already
reviewed, so the stack in the title slide doubles as the warmup menu. Day 5's cumulative practice
walks all five layers in order.

---

## Recurring mantras

Short phrases that reappear on every relevant slide so students have a script to say out loud.
All come from the original decks; reuse their exact wording.

- **"Bits mean nothing until we agree how to read them."** (Day 1, from 1.2 and 1.6)
- **"Look up, substitute, evaluate, then assign."** (Days 3 to 5, from 4.1)
- **"Reduce, then compare."** (Day 4, from 4.5)
- **"Defining is not calling."** (Days 3 and 4, from 4.9)
- **"The last index is length minus one."** (Day 5, from 6.2)

---

## Day 1: Data. "Same bits, different meanings"

**Hook (opening slide).** The same eight bits, `01000001`, shown three ways: as the number 65,
as the letter `A` from the ASCII table, and as a row of black and white pixels. Question: *which
one is it really?* Answer: none, until we agree how to read them. Callback: the two-answer device
from 1.2.

**Arc, as a chain of questions:**

1. *How many things can we tell apart?* Patterns and binary (A). Callback: the Flippy-Do and
   "Two Places, Four Patterns" from 1.4.
2. *What happens when we run out?* Overflow versus rounding (B). Callbacks: the Pac-Man kill
   screen (overflow) and the Candy Shop Challenge (rounding) from 1.5. The contrast to land:
   overflow is *too big for the bits*, rounding is *too precise for the bits*.
3. *How do pictures and text become bits?* (C). Callback: the pixelation widgets from 1.7 and
   1.8. Decode the 4x4 grid, then count the bits in a color image.
4. *Can we make it smaller?* (D). Callback: the Aloe Blacc compression video and the lossy
   widget from 1.9 and 1.10. Lossless means you can get it all back; lossy means you chose to
   throw some away.
5. *Is it ours to use?* (E). Bring back the anchor: the arrow and list icons on the RemindME
   screen were made by someone else. Who gave permission? Then the plan's scenario: a student
   wants to swap in an icon found online. Callback: Thing #17240 and Creative Commons from 1.11.

**Closing line:** everything on a screen, including the reminders, is bits plus an agreement.

**Misconception slide:** "A bit pattern has one true meaning."

---

## Day 2: Network. "Getting the app to your phone"

**Hook.** Before you can tap the arrow, the app has to get to you. Show the classroom network
diagram from the plan (C, A, B, D, S) with S labeled "Code.org server" and C labeled "your
phone." Question: *what has to happen for the app to arrive?*

**Arc, following one request:**

1. *Who are you?* Addressing (B). Callback: "Same Name, Same Room" scheduling from 2.3.
2. *Which way?* Routing and redundancy (C). Callbacks: "Cheap, But Fragile" and "Expect Cuts"
   from 2.2, and "Same Path Every Time?" from 2.4.
3. *Too big to send at once?* Packets (D). Callback: "Moving the Library" from 2.5. Reassemble
   `IN TER NET`, then lose a fragment.
4. *How did the phone know where the server was?* DNS, then HTTP (E). Callback: the
   bits.mycode.run fragment activity from 2.6, where students played client, server and DNS.
5. *Who gets to make this trip at all?* Internet dilemmas (F). Callback: "You're Hired!" from
   2.7. The digital divide connects directly to the anchor: no access, no app.

**Closing line:** the tap only works because a whole network agreed on protocols first.

**Misconception slide:** "DNS sends you the web page."

**Part 2: article summary (required, on paper).** After the review and exit ticket, students
read "How the Internet Works" (Jonathan Cook) and write a summary, using the six-step routine from
AR1 Fluid Power 1: preview, read and annotate, gist, draft (4 to 6 sentences, title and author
first, 2 or 3 starters), check, then swap and score with someone who read the same article. There
is no second swap. May run into the next period. The article's footer prohibits using its content
in AI prompts or AI-made material, so the slides carry only its title and author; no summaries,
keys or questions are drawn from its text.

---

## Day 3: Program. "What happens when you tap"

**Hook.** The tap is an *event*. Show the `onEvent("rightButton", "click", ...)` line from the
6.4 List Scrolling Pattern, with the body greyed out. Question: *when does the code inside
actually run?* (Not when the line is reached; when the click happens.)

**Arc:**

1. *What is input, what is output, what is the event?* (B). Callback: Design Mode and element IDs
   from 3.2 and the Photo Liker from 4.4.
2. *How does the program remember?* Variables with TraceLift (C). Callback: the 4.1 whiteboard
   routine and "Evaluate First, Then Assign." Round 3 (two button clicks) is the payoff: the
   variable remembers between taps, which is exactly how the Reminder App remembers its index.
3. *How do commands know what to do?* Arguments and APIs (D). Callback: "Memorization Is Out"
   from 3.11. The `"reminderOuput"` typo is a quick find-the-fault moment: the app shows evidence
   (nothing updates, a console warning), students name the cause.
4. *What if we want surprise, or repetition?* `randomNumber` and counted loops (E). Callback:
   3.13. Random endpoints are inclusive. Repetition here is **count-controlled only**: the App Lab
   `for` loop from 3.13's Code.org levels beside AP Pseudocode `REPEAT n TIMES`, traced on
   TraceLift (a short round that adds a fixed amount three times). Condition-controlled loops
   wait for Day 4, where Boolean expressions are reviewed first.

**Closing line:** a tap runs a handler, the handler changes a variable, and the variable remembers.

**Misconception slide:** "Registering a click handler runs it."

**No TraceLift sheets for the review (teacher decision, 2026-12-03).** The program stays on the projector, and each pair's whiteboard holds only a Memory Trace (one column per variable) and a Console. The paper worksheet's tracing problems need their own memory table, since there is no sheet to write on.

**Worksheet note (Day 3):** the deck's slide 4 sorts the six RemindME IDs into Input and Output bins. On the worksheet, list the six IDs and have students write I or O next to each one.

---

## Day 4: Decisions. "Should the arrow do anything?"

**Hook.** Tap the right arrow on the *last* reminder. Nothing happens, and that is correct.
Show the boundary `if (index < myList.length - 1)`. Question: *who decided nothing should
happen?* A Boolean expression did.

**Arc:**

1. *Is it true?* Boolean expressions (B). Callbacks: "Reduce, Then Compare" and the AND, OR and
   NOT truth tables from 4.5. Boundary values first (the Water Park Ride from 4.6).
2. *How long should it keep going?* `REPEAT UNTIL` (B, right after Booleans). A condition can
   also decide when repetition stops. Anchor: a user keeps tapping the right arrow until the
   counter reads 3, written as `index ← 0` and `REPEAT UNTIL (index = 3) { index ← index + 1 }`.
   Two traps to land: `REPEAT UNTIL` stops when its condition becomes **true** (the opposite of
   a JavaScript `while`, which keeps going while its condition is true), and it checks the
   condition first, so the body can run zero times. Include one trace whose condition is never
   reached (an infinite loop) for students to spot. No list processing.
3. *Which path runs?* Branch tracing (C). Callbacks: Lemon Squeeze and "Most Specific Case
   First" from 4.6. The separate `if` versus `else if` contrast is the centerpiece.
4. *Why put it in a function?* Functions and parameters (D). Callbacks: song lyrics and the
   chorus from 4.9, and the `updateScreen()` pattern from 4.9 and 4.11. Every Reminder App
   button calls `updateScreen()`, so students already relied on this.
5. *Does the app make the right call?* Decision Maker (E). A troubleshooting moment: a tester
   reports that 16-year-olds with a permit are rejected. Students choose test cases to find which
   of several plausible boundaries (`>`, `>=`, `&&` versus `||`) is wrong. Callback: "Be a
   Useful Tester" from 4.12 part 3.

**Closing line:** the arrow does nothing at the end because a condition said so, and the screen
updates because one function does it the same way every time.

**Misconception slide:** "An `else if` checks every condition."

**Built (2026-12-03):** `day-4-conditionals-and-functions.html`, 24 slides. `RETURN` is left out:
Units 3 to 6 taught functions with parameters (3.12, 4.9, 4.11) but not return values, so the
review does not introduce them. The PROCEDURE slide's notes say so. The troubleshooting moment
is the "Find the Wrong Condition" widget (four suspect conditions, four tests). The Day 4
worksheet is built in the final exam review packet (2026-12-03). Sections A to E record the slides' own
problems (the arrow condition, the three Boolean expressions, the greenhouse boundary, the MOD
expression, the REPEAT UNTIL trace, Loops A and B, the score chain, separate ifs against a chain,
the addPoints trace, PROCEDURE double, and the tester's report with the class app's result).
Section F copies `resonance:22:0` in two columns, because its code questions are too long for one.
The Day 3 worksheet was rewritten the same day to match its slides too.

---

## Day 5: Collection, then the whole stack. "Where the reminders live"

**Hook.** Open the anchor app with three reminders. Question: *where are they?* One variable,
one list, three elements. Callback: "A Variable Holds One Value" from 6.1.

**Arc:**

1. *What is in the list?* The list magnet (B). Element, index, length. Callback: the list magnet
   from 6.1, the same physical prop.
2. *What happens when it changes?* List manipulation rounds (C). Insert shifts right, remove
   shifts left, the index variable does not move on its own.
3. *How do apps move through a list?* (D). Random Element, then wrap (the Outfit Picker from
   6.2) versus stop (the Reminder App from 6.4). Then the **Outfit Picker bug hunt** saved in
   `.agent/plans/csp-6.2-bug-hunt.md`, which students have not seen: the jacket goes blank, then
   the hoodie comes back. Then `getColumn` as "a list someone else built for you."
4. *The whole tap* (E, cumulative). Return to the anchor, now with all five layers lit. One
   question per layer, bottom to top, matching the cumulative blueprint in the plan.

**Closing slide:** name the idea. Each layer let us ignore the one below it: we used lists
without thinking about bits, and `onEvent` without thinking about packets. That is abstraction,
and it is how a single tap can be this simple.

**Misconception slide:** "Index and value are the same thing."

**Built (2026-12-03):** `day-5-lists-and-cumulative-review.html`, 21 slides. The plain list
magnet from Unit 6 shows the reminders and the "Index or Value?" list (`scores = [2, 0, 1]`).
Three trace rounds use the Unit 6 magnet engine: Round 1 changes positions, Round 2 shows that
the index stays put, and Round 3 replays Round 1 in AP Pseudocode on a magnet relabeled 1 to 7.
For Round 3, `lists-magnet.js` gained a `base` option (and `data-base="1"` on static magnets).
The Outfit Picker bug hunt uses three suspect versions of the next-button code. Suspect B
(`index > tops.length`) is the cause, and a magnet trace shows it reaching `tops[3]`. The
cumulative practice is `resonance:19:0`, with ten questions, two per layer, from bits to lists.
The Day 5 worksheet is built in the final exam review packet. Sections A to E record the slides' problems:
the reminders list, the scores expressions, Rounds 1 and 2, App Lab to AP translations, Round 3,
the random index ranges, wrap versus stop, getColumn, and the bug hunt. Section F copies
`resonance:19:0`.

---

## Troubleshooting moments across the week

Per the repo preference for find-the-fault activities, with the format varied so no two days feel
the same:

| Day | Fault | Format |
|---|---|---|
| 2 | Which link is down? (given which destinations a router can still reach) | Network diagram, rule out links |
| 3 | Reminder never shows (`"reminderOuput"`) | Quick spot-the-bug from app behavior and a console message |
| 4 | Eligible students rejected | Choose test cases, rule out boundary suspects |
| 5 | Outfit Picker goes blank at the end | Existing three-suspect bug hunt, reused |

Day 1 has no natural fault; its active piece is decoding and compressing.

---

## AP Pseudocode strand ("On the Exam")

AP Pseudocode is on the final. Students met it in 4.3 (Code.org levels 11 and 12, with the
reference sheet) and, optionally, on 6.1's "Lists on the AP Exam" slide. It runs through the three
programming days as a recurring segment, not a separate day:

- **App Lab beside AP Pseudocode.** Each programming day has one "On the Exam" slide that shows a
  RemindME excerpt from that day in App Lab beside the same logic in AP Pseudocode, with the
  differences revealed one fragment at a time.
- **Pseudocode-only practice.** In each day's independent practice (phase F), at least two of the
  exam-style questions are written only in AP Pseudocode, so students practice reading it cold.
- **Reference sheet in hand.** Students use the official AP CSP exam reference sheet, as they will
  on the final. Slides mirror its notation exactly.

| Day | Pseudocode focus | Watch for |
|---|---|---|
| 3 | `a ← expression`, `DISPLAY(x)`, `RANDOM(a, b)`, procedure calls with arguments | The arrow reads "gets" (4.1's reading of `=`); there is no `var`; `RANDOM` includes both ends. Events (`onEvent`) have no pseudocode form, so event questions stay in App Lab. |
| 4 | `IF (cond) { } ELSE { }`, `=` and `≠` as comparisons, `AND`, `OR`, `NOT`, `MOD`, `PROCEDURE name(param) { }`, `RETURN` | `=` compares in pseudocode but assigns in App Lab. There is no `else if` keyword: an `ELSE` holding an `IF` does the same job, so the separate `if` versus `else if` contrast needs a pseudocode version. |
| 5 | `aList ← [ ]`, `aList[i]`, `LENGTH(aList)`, `APPEND`, `INSERT`, `REMOVE` | **Indexes start at 1.** This is the single most likely trap. Run one list round twice, once per language, on the same magnet: label the strip 0 to 6 on one side and 1 to 7 on the other (or with sticky notes), and flip it for the pseudocode round. Random element becomes `RANDOM(1, LENGTH(aList))`. |
| 3 and 4 (loops) | Day 3: `REPEAT n TIMES { }`. Day 4: `REPEAT UNTIL (cond) { }`, after Booleans (pseudocode only; App Lab `while` loops have not been taught) | Loops are assessed. `REPEAT n TIMES` is easier to read than a JavaScript `for` loop, so lead with it. `REPEAT UNTIL` stops when the condition is true and may run zero times. No `FOR EACH` (traversals are out of scope). |

The Day 5 cumulative practice includes at least two pseudocode items: one list item that depends
on 1-based indexing, and one conditional or procedure item.

---

## Decisions

1. **Anchor app.** Reminder App (6.4). Screen design captured above; the hook slides use an HTML
   mockup of it.
2. **Deck location and naming.** `Decks/CSP/First Semester Review/`, one deck per day, flat in
   that folder (runtime path `../../runtime/`):
   - `day-1-digital-information.html`
   - `day-2-the-internet.html`
   - `day-3-programming-fundamentals.html`
   - `day-4-conditionals-and-functions.html`
   - `day-5-lists-and-cumulative-review.html`
   Shared review styles (the layer stack, the RemindME mockup) go in a `review.css` beside them,
   loaded after `../theme.css`.
3. **Scope.** No Unit 5. AP Pseudocode is on the final (strand above). Loops are assessed in the
   `REPEAT n TIMES` and `REPEAT UNTIL` forms: counted loops on Day 3, and `REPEAT UNTIL` on Day 4 only, after Booleans (pseudocode only). The first look at `REPEAT UNTIL` was cut from Day 3 (teacher decision, 2026-12-03): Day 4 teaches it better, so its tracker row is back in Day 4.
4. **Title stack diagram.** One shared SVG reused by all five decks, with the active layer
   highlighted by a class and earlier layers in a softer "already reviewed" color. It lives in
   `review.css` plus a shared markup snippet copied into each title slide.
