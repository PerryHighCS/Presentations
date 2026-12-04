# AP CSP: First Semester Final Exam Review

**Course:** AP Computer Science Principles

**Length:** Five 45-minute periods, plus part of a sixth if the Day 2 reading runs over

**Grouping:** Pairs at stand-up whiteboards for practice, then individual work for the independent practice and exit ticket

**Core Tools:** the five review decks, one whiteboard and marker for each pair, Resonance on student devices, and one printed [Final Exam Review Packet](final-exam-review-packet.html) for each student

This plan covers the whole review week. The shared routines come first, then a section for each day with its goals, sequence, and slide-by-slide teaching notes. Every answer is also in the decks' speaker notes.

| Day | Slides | Focus |
| --- | --- | --- |
| 1 Digital Information | `day-1-digital-information.html` (19 slides) | Binary, patterns, overflow and rounding, text and image encoding, compression, and intellectual property |
| 2 The Internet | `day-2-the-internet.html` (27 slides) | Addresses, routes, redundancy, packets, UDP and TCP, DNS and HTTP, the digital divide, and an article summary |
| 3 Programming Fundamentals | `day-3-programming-fundamentals.html` (22 slides) | Events, inputs and outputs, variable tracing, arguments, debugging, `randomNumber`, and `REPEAT n TIMES` |
| 4 Conditionals and Functions | `day-4-conditionals-and-functions.html` (24 slides) | Boolean expressions, boundaries, `REPEAT UNTIL`, `if` chains, functions and parameters, and a troubleshooting activity |
| 5 Lists and Cumulative Review | `day-5-lists-and-cumulative-review.html` (21 slides) | List access and changes, index variables, one-based AP indexes, list patterns, a bug hunt, and cumulative practice |

---

## Review Overview

This week is review, not new instruction. Each day revisits one unit through short reminders, worked problems that pairs solve before the answer appears, and exam-style questions that students answer on their own.

The week is organized around one app: a Reminder App on a phone, with a right arrow that moves to the next reminder. Each day zooms into one layer of what happens when that arrow is tapped, from the bottom up, in the order the units were taught:

| Day | Layer | Question |
| --- | --- | --- |
| 1 | Data | How can bits represent everything on the screen? |
| 2 | Network | How did the app reach the phone? |
| 3 | Program | What code runs when the arrow is tapped? |
| 4 | Decisions | How does the code decide what to do? |
| 5 | Lists | Where do the reminders live? |

Day 5 closes the week by naming the idea that ties the layers together: **layers of abstraction**.

### Exam Scope

- Unit 5 is not on the final.
- AP Pseudocode is on the final. Days 3 to 5 each include an "On the Exam" segment and some independent practice questions written only in AP Pseudocode.
- Loops are reviewed only in their AP Pseudocode forms: `REPEAT n TIMES` on Day 3 and `REPEAT UNTIL` on Day 4. App Lab `while` loops were not taught.
- List traversals were not taught. Do not add questions that loop over a list, filter a list, or use an accumulator.
- Procedures that `RETURN` a value were not part of Units 3 to 6, so the review does not cover them.

---

## Materials

Each pair needs:

- One stand-up whiteboard, a dry-erase marker, and an eraser.
- One device to open Resonance questions (each student answers on their own device when possible).

Each student needs:

- A printed [Final Exam Review Packet](final-exam-review-packet.html): the tracker page, then a two-page worksheet for each day. The page also works on a device and saves answers in that browser. Its print button can print the whole packet or any one part.

Day 2 also needs the article packet for the reading: "How the Internet Works" by Jonathan Cook, the summary sentence starters, and the peer-review rubric.

There are no printed TraceLift sheets for the review. The program stays on the projector, and each pair's whiteboard holds only the Memory Trace and a Console.

---

## Daily Routine

Every day follows the same shape.

| Minutes | Part | What happens |
| --- | --- | --- |
| 0 to 5 | Warmup | A Resonance question set from memory, with one question from each earlier day and one from today |
| 5 to 30 | Focused review and practice | Short reminders, then practice slides that pairs solve on the whiteboard before each reveal, with a Resonance check after each topic |
| 30 to 32 | Mistakes to avoid | A thirty-second recap of the day's misconceptions |
| 32 to 42 | Independent practice | Eight exam-style Resonance questions (ten on Day 5), answered alone and from memory |
| 42 to 45 | Exit ticket and closing | Two exit questions, then the tracker rows and reflection |

### Practice Slides

On every practice slide, pairs write a prediction on the whiteboard **before** anything is revealed. Then reveal one step at a time and have pairs check their reasoning against each step, not just their final answer. Ask a pair that disagreed with the reveal to explain where their reasoning split.

### Resonance Questions

Each Resonance question has its own slide, and each one is timed. The warmup, checks, independent practice, and exit ticket are all Resonance sets. A class working without devices can answer the same questions in Section F of that day's worksheet, which copies the independent practice in the same order.

### Using the Exit Ticket

Each exit ticket's results choose the next day's warmup emphasis. If many students missed an item, spend an extra minute on the matching warmup question the next day. Each day's "Mistakes to Avoid" slide lists the misconceptions to watch for.

### The Tracker

At the end of each day, students fill in that day's rows on the tracker page of the packet. For each skill they mark **I got this**, **With help**, or **Not yet**, then write one mistake they corrected and one specific thing they will practice. On Day 5 they also circle the row they will study first.

| Day | Tracker rows |
| --- | --- |
| 1 | Binary and digital representation; compression and intellectual property |
| 2 | Networks, packets, and redundancy; DNS and HTTP |
| 3 | App interfaces, events, and debugging; variables and expressions; random numbers and `REPEAT n TIMES` |
| 4 | Boolean expressions and branching; `REPEAT UNTIL` loops; functions and parameters |
| 5 | Lists, indexes, and changes; list patterns and data abstraction; reading AP Pseudocode |

### The Worksheets

Each day's worksheet is two printed pages. Sections A to E hold the problems from that day's practice slides, with room to work, and Section F is the independent practice. Students record their work in Sections A to E as the deck reaches each problem.

---

## Whiteboard Tracing (Days 3 to 5)

Days 3 to 5 use the Unit 4 tracing routine. The program is on the projector, and each pair's whiteboard holds the Memory Trace and a Console.

```text
┌───────────────────────────────────────────┐
│ MEMORY TRACE                              │
│                                           │
│   score       a           b               │
│   ─────       ─────       ─────           │
│   3  (x)      4  (x)      7  (x)          │
│   13 (x)      14          21              │
│   26 (x)                                  │
│   22                                      │
├───────────────────────────────────────────┤
│ CONSOLE                                   │
│ 22                                        │
└───────────────────────────────────────────┘
```

- Each variable gets its own column. When a variable changes, students cross out the old value (shown as `(x)` above) and write the new one below it.
- Students **evaluate first, then assign**. Read `score = score + 10` aloud as "score gets score plus 10."
- Pairs rotate roles each round: one partner points to the next line on the screen, and the other keeps the Memory Trace. Both predict before anything changes on the board.

### Lists on the Whiteboard (Day 5)

Students draw each list as a row of cells with the list's name above it and the indexes underneath. They fill the cells from index 0 with no gaps, and only filled cells count toward the length. Unlike variable columns, list cells are erased and rewritten instead of crossed out.

- **Element assignment:** erase that one cell and write the new value.
- **appendItem:** write the new item in the first empty cell.
- **insertItem:** starting from the last element, move each value one cell to the right until the target index is free, then write the new item there.
- **removeItem:** erase the removed value, then move each value to its right one cell to the left.

A plain index variable still gets its own Memory Trace column beside the list. For the AP Pseudocode round, students erase their boards and number the cells from 1.

---

## Day 1: Digital Information

**Slides:** `day-1-digital-information.html` (19 slides)

**Units reviewed:** Unit 1, Lessons 1.2 to 1.11

### Goals

By the end of the day, students should be able to:

- Convert between binary and decimal, and find the number of patterns and the largest value for a number of bits.
- Explain that a bit pattern has no meaning until a program decides how to read it.
- Tell overflow apart from rounding.
- Decode text from a supplied character table, decode a black and white bitmap, and count the bits in a color image.
- Use run-length encoding, and choose lossless or lossy compression for a file.
- Explain why a publicly viewable work is not automatically free to reuse.

### Sequence

| Slides | Part | Student Action |
| --- | --- | --- |
| 1 to 2 | The week's frame | Meet the app and its layers |
| 3 to 4 | Warmup | Convert binary and count patterns, then check place values |
| 5 to 9 | Meaning and limits | Read one byte three ways, then solve overflow and rounding problems |
| 10 to 12 | Text and images | Decode a reminder, decode a bitmap, and count image bits |
| 13 to 14 | Compression | Encode with run-length encoding and choose lossless or lossy |
| 15 | Intellectual property | Decide whether the icons can be reused |
| 16 to 19 | Wrap-up | Mistakes to avoid, independent practice, exit ticket, and tracker |

### Teaching Plan

#### Slides 1 and 2: The Layers Under One Tap

Frame the week in about a minute. Each review day zooms into one layer of a single tap, from the bottom up. Students only need to recognize the app. Today is the bottom layer: the bits that make up everything on the screen.

#### Slides 3 and 4: Warmup

Answers: `101101` is 45, 5 bits make 32 patterns, and the largest unsigned value is 31. Students who choose 32 for the largest value forgot that one pattern is zero. The answer slide is the worked example for the binary skill, with the Flippy-Do from 1.4 as the callback.

#### Slides 5 to 9: Meaning, Overflow, and Rounding

Ask what `01000001` could be before each reveal. The program that reads the bits decides what they mean, and students should say that last line aloud because it returns in the practice and exit questions.

The overflow and rounding reminder lands one contrast: **overflow is a number too big for the bits, and rounding is a number too precise for the bits.** On the overflow problem, the exam asks only what overflow means unless it describes a specific behavior. On the rounding problem, ask whether 3.15 is "wrong."

The check answers are rounding for 1/3, no error for 15 in 4 bits, and overflow for 255 plus one in 8 bits. Students who call the 15 overflow are treating "the largest value" as "too big."

#### Slides 10 to 12: Text and Images

The text problem supplies a full table of capital letters, so students never memorize codes. The answer is `GYM` (71, 89, 77).

The bitmap slide deals each copy its own random puzzle. Build one on the projector with the class first. The agreement that 1 means white is what makes the bits an image.

On the color problem, a 4×4 image at 24 bits per pixel needs 384 bits. Watch for students who stop at 16 pixels.

#### Slides 13 and 14: Compression

The test for lossless is whether the original can be rebuilt exactly, not whether the result is smaller. For lossy compression, ask for a file where losing data would be a bad choice, such as a bank statement, a medical scan, or source code.

#### Slide 15: Who Made the Icons?

The misconception to target is that publicly accessible means free to reuse. Copyright applies as soon as a work is created, and a license is how a creator grants permission in advance.

#### Slides 16 to 19: Wrap-Up

Independent practice takes about twelve minutes. Answers: (1) 6 bits, (2) overflow error, (3) 25, (4) 800, (5) `6W3B1W`, (6) the spreadsheet of grades, (7) a license for the stock photo, followed by its terms, and (8) it depends on how a program reads them.

The exit ticket asks for the largest value in 6 bits (63) and which compression rebuilds the exact original (lossless). Use the results to choose the Day 2 warmup emphasis.

### Misconceptions

- More bits means more patterns, and the largest value is one less than the pattern count.
- Bits have no meaning of their own.
- Overflow and rounding are different errors.
- Compression is not always lossy.
- Publicly viewable does not mean free to reuse.

---

## Day 2: The Internet

**Slides:** `day-2-the-internet.html` (27 slides)

**Units reviewed:** Unit 2, Lessons 2.1 to 2.7

### Goals

By the end of the day, students should be able to:

- Explain why devices on a network need addresses.
- Trace routes through a network diagram, and explain how redundancy provides fault tolerance and where it does not.
- Find a broken link from test evidence.
- Reassemble a message from numbered packets, and explain what UDP and TCP do about a missing packet.
- Put the steps of a web request in order, and tell DNS apart from HTTP.
- Describe one consequence of the digital divide.

### Sequence

| Slides | Part | Student Action |
| --- | --- | --- |
| 1 to 2 | Warmup | Two Day 1 questions and one network question |
| 3 to 4 | The network diagram | Read the model network and explain addresses |
| 5 to 8 | Routes and redundancy | Trace two routes, break a link, and find a hidden broken link |
| 9 to 11 | Packets | Reassemble a message, find a missing packet, and compare UDP with TCP |
| 12 to 14 | Loading a web page | Order the steps, then tell DNS from HTTP |
| 15 to 16 | The digital divide | Write one consequence of unequal access |
| 17 to 20 | Wrap-up | Mistakes to avoid, independent practice, exit ticket, and tracker |
| 21 to 27 | Article summary | Read, annotate, summarize, and peer-score an article |

### Teaching Plan

#### Slides 1 and 2: Warmup

Answers: `110010` is 50; lossy compression is the kind that cannot be rebuilt exactly; a router forwards each message one step closer to its destination. Students who say a router turns domain names into IP addresses are mixing up routers and DNS, which returns later in the day.

#### Slides 3 and 4: From the Server to the Phone

The diagram is the model for the next several slides and for the worksheet, so give students a moment to read it. Links work in both directions. The numbered packets travel three different routes and arrive in the order 2, 1, 3, 4, so ask students to watch for that before the packets slide.

A strong answer about addresses names both directions: the request needs the server's address, and the response needs the phone's.

#### Slides 5 to 8: Routes and Redundancy

The two routes from C to S are C–A–B–S and C–A–D–S. If A–B fails, messages still get through by way of D. If C–A fails, the phone is cut off, because it has only one link. Redundancy is having more than one path, and fault tolerance is the network still working when something fails.

Find the Broken Link is a troubleshooting activity. Each copy of the slide hides its own broken link. Teach the reasoning: every link on a working path is fine, and a message between neighbors that does not go straight across means that link is down. A careful pair needs at most three of its four tests, and C to S is a strong first test because it checks three links at once.

On the check, watch for "yes, because the network has redundancy" when C–A is down. The network has redundancy, but the phone does not.

#### Slides 9 to 11: Packets

Packets can arrive in any order, and the numbers let the receiver sort them (the message is INTERNET). The numbers are also what make a missing packet visible. Let pairs guess what the receiver can do before the UDP and TCP slide. Live video and games often use UDP, because a late packet is no use anyway, while web pages and files use TCP.

#### Slides 12 to 14: Loading a Web Page

Pairs order the steps of a first-time page load on a device, or the class does it together on the projector: DNS lookup, HTTP request, HTTP response, then display. "For the first time" matters, because a computer that remembers an address can skip the DNS step. The last step targets the misconception that the Web and the Internet are the same thing.

Make sure every pair can say one sentence about DNS and one about HTTP, because the exit ticket asks for both.

#### Slides 15 and 16: The Digital Divide

Keep the introduction to two or three minutes, and don't list consequences there, because the Resonance question asks for one. Strong answers name a specific consequence, such as online homework, job applications, telehealth, or banking, and connect it to the access gap with "because" or "so." Share two or three anonymous responses and ask which one explains the cause most clearly.

#### Slides 17 to 20: Wrap-Up

Independent practice takes about ten minutes. Answers: (1) to identify a device so messages can be delivered to it, (2) R3 to R4, (3) ROUTERS, (4) the receiver asks for the missing packet again, (5) DNS translates a domain name into an IP address, (6) the DNS lookup, (7) the Web is one service on the Internet, and (8) if one route breaks, messages use the other.

The exit ticket asks students to tell DNS from HTTP and to explain how a second route helps. "Every packet is now guaranteed to arrive" is the over-reach to watch for.

#### Slides 21 to 27: Article Summary

Students read "How the Internet Works" and summarize it in six steps: preview, read and annotate, identify the gist, draft, check, then swap and score with the rubric. Allow about 12 to 15 minutes for the two reads. This part may run into the next period, so restart from Step 1 or Step 2 as needed. Collect the summaries with their completed rubrics once students have read their feedback.

### Misconceptions

- Redundancy does not protect against every failure.
- Packets do not all take one fixed path, and arrival order does not change the message.
- Whether every packet arrives depends on the protocol.
- DNS finds an address; it does not deliver the page.
- The Web is one service on the Internet, not the whole Internet.

---

## Day 3: Programming Fundamentals

**Slides:** `day-3-programming-fundamentals.html` (22 slides)

**Units reviewed:** Unit 3 and Unit 4, Lessons 4.1 to 4.4

### Goals

By the end of the day, students should be able to:

- Identify the inputs, outputs, and events in an app.
- Explain that an event handler runs each time its event happens, not when it is registered.
- Trace assignments and updates in a Memory Trace, evaluating the right side first.
- Explain that assigning one variable to another copies a value and does not link them.
- Identify the arguments in a command call, and find a misspelled element ID from evidence.
- List every value `randomNumber` can return.
- Trace `REPEAT n TIMES` in AP Pseudocode and a counting `for` loop in App Lab.

### Sequence

| Slides | Part | Student Action |
| --- | --- | --- |
| 1 to 2 | Warmup | One question each from Days 1 and 2, and a variable trace |
| 3 to 5 | Events | Decide when handler code runs, then sort inputs and outputs |
| 6 to 11 | Tracing variables | Learn the routine, then trace Rounds 1 to 3 with checks |
| 12 to 14 | Arguments and debugging | Read a command's arguments and find why a reminder never shows |
| 15 to 18 | Random numbers and repetition | List random values, then trace a loop in Round 4 |
| 19 to 22 | Wrap-up | Mistakes to avoid, independent practice, exit ticket, and tracker |

### Teaching Plan

#### Slides 1 and 2: Warmup

Answers: `100110` is 38; UDP does not resend lost packets; `x` is 20. Students who answer 14 multiplied before adding, as if all three lines were one expression, and students who answer 16 multiplied the original 6. Both mistakes come back in Round 1.

#### Slides 3 to 5: Events

This is the hook for the day: the tap is an event, and the code inside the handler runs only when the event happens. Students who say "it runs once at the start" are the target.

On the sorting slide, pairs drag each element ID into the Input or Output bin. The inputs are `rightButton`, `leftButton`, `addButton`, and `reminderInput`; the outputs are `reminderOutput` and `countOutput`. A text input is still an input even though it shows text: the test is who changes it. These IDs return all day, so point out that each is spelled exactly.

#### Slides 6 to 11: Tracing Rounds 1 to 3

Model the routine on slide 6, then have pairs rotate roles each round.

- **Round 1:** `score` is 3, 13, 26, then 22, and the console shows 22. Each line reads the value the line before it wrote.
- **Round 2:** `a` is 4, `b` is 7, `a` becomes 14, and `b` becomes 21. The key moment is that assigning to `a` does not go back and change `b`. The check asks the same question, and students who answer 22 think `b` stays connected to `a`.
- **Round 3:** at startup, `index` gets 0 and the handler is registered, but its body does not run. Each tap adds 1 and updates `countOutput`. The payoff is that `index` keeps its value between taps, which is how the Reminder App remembers which reminder is showing.

#### Slides 12 to 14: Arguments and Debugging

A parameter is the name in a command's definition, and an argument is the value passed in one call. On the exam, the reference sheet plays the role of the documentation.

The Reminder Never Shows is a short find-the-fault activity. Ask the first question before revealing anything: the changing count proves that clicks are being handled. Then reveal the console. A misspelled ID does not stop the program, because App Lab warns and keeps running, so the console is where to look.

#### Slides 15 to 18: Random Numbers and Repetition

`randomNumber` includes both ends. Count the values by listing them, not by subtracting: 5 minus 2 is 3, but `randomNumber(2, 5)` can return four values.

Lead with the AP Pseudocode `REPEAT n TIMES` because its count is stated in plain words. With the App Lab `for` loop, the common mistake is counting 0, 1, 2, 3 as four runs. In Round 4, `total` is 10, 15, 20, 25, and the console shows 25. If time is short, step through the first pass together and let pairs finish. `REPEAT UNTIL` waits for Day 4, after Boolean expressions.

#### Slides 19 to 22: Wrap-Up

Independent practice takes about twelve minutes. Answers: (1) the text box and the Search button, (2) 17, (3) 10 then 5, (4) `taps` is 0 and the handler has not run, (5) the spelling of the element ID, (6) 5, 6, 7, and 8, (7) 12, and (8) 0 1 2 3. Questions 3, 6, and 7 are AP Pseudocode only.

The exit ticket traces `x` to 21 and asks when a handler runs (each time its event happens).

### Misconceptions

- Assignment is not mathematical equality; evaluate the right side first.
- Assigning one variable to another copies the current value.
- Registering a handler does not run it.
- `randomNumber` includes both ends.
- A loop check that fails does not count as a run.

---

## Day 4: Conditionals and Functions

**Slides:** `day-4-conditionals-and-functions.html` (24 slides)

**Units reviewed:** Unit 4, Lessons 4.5 to 4.12

### Goals

By the end of the day, students should be able to:

- Evaluate comparisons and AND, OR, and NOT, including at boundary values.
- Read comparisons, logic, and MOD in AP Pseudocode, where `=` compares.
- Trace `REPEAT UNTIL`, including a loop that never stops and one that runs zero times.
- Trace an `if`, `else if`, `else` chain, and explain how it differs from separate `if` statements.
- Read a nested `IF` and `ELSE` in AP Pseudocode, which has no `ELSE IF`.
- Trace function calls and the value each parameter gets, and explain why a definition alone runs nothing.
- Find a wrong condition from test evidence.

### Sequence

| Slides | Part | Student Action |
| --- | --- | --- |
| 1 to 3 | Warmup and hook | Four warmup questions, then decide whether the arrow should do anything |
| 4 to 7 | Boolean expressions | Reduce, then compare; test the boundary; read AP operators |
| 8 to 10 | REPEAT UNTIL | Trace Round 1, then decide whether two loops ever stop |
| 11 to 14 | Branches | Trace Round 2, contrast separate `if` with `else if`, and read nested IF |
| 15 to 18 | Functions | See why functions help, trace Round 3, and read PROCEDURE |
| 19 to 20 | Troubleshooting | Read a tester's report, then find the wrong condition |
| 21 to 24 | Wrap-up | Mistakes to avoid, independent practice, exit ticket, and tracker |

### Teaching Plan

#### Slides 1 to 3: Warmup and Hook

Warmup answers: DNS finds the server's IP address; `n` is 7; 7 in binary is `111`; and `randomNumber(1, 4)` can return 1, 2, 3, and 4.

The hook is the Reminder App's right arrow on the last reminder, which does nothing, and that is the right behavior. Ask who decided nothing should happen: the condition did. Without the `if`, `index` would become 3, and Day 5 shows why that is a problem.

#### Slides 4 to 7: Boolean Expressions

Give pairs a minute before each reveal. The trap in the second expression is that `10 < 10` is false, and `!` flips it to true. On the boundary slide, a tester who tries only 75 and 91 never learns whether 40 itself should warn. That idea returns in the troubleshooting activity.

In AP Pseudocode, `=` compares instead of assigning, and the reference sheet lists every operator. `x MOD 2 = 0` is the even-number test.

#### Slides 8 to 10: REPEAT UNTIL

This is the first time the review covers `REPEAT UNTIL`, and it appears in AP Pseudocode only. In Round 1, the condition is checked four times and the body runs three times. The trap to name is that `REPEAT UNTIL` stops when the condition becomes **true**.

On "Does This Loop Ever Stop?", Loop A skips over its target, so its condition is never true. Ask pairs how to fix it before revealing. Loop B checks first, so its body can run zero times.

#### Slides 11 to 14: Branches

In Round 2, a score of 70 gives 75, 90 gives 100, and 69 gives 89. From 90, only the first branch runs, even though `90 >= 70` is also true.

The contrast slide is the centerpiece of the day. A chain runs at most one branch, and once a branch runs, the rest are skipped. Separate `if` statements each check their own condition with the current value. AP Pseudocode has no `ELSE IF`, so a chain is written as an `IF` nested inside an `ELSE`.

#### Slides 15 to 18: Functions

The definition of `updateScreen` runs nothing by itself; its body runs each time a line calls it. In Round 3, the calls set `points` to 3 and then 5, `score` goes 0, 3, 8, and the console shows 8. Students who say 5 replaced `score` with `points` instead of adding. In AP Pseudocode, `PROCEDURE` replaces `function`.

#### Slides 19 and 20: Find the Wrong Condition

This troubleshooting activity uses the Decision Maker app from 4.12. The rule is a fictional app rule, not actual law. Every suspect rejects age 16 with a permit, so the tester's report alone cannot decide; give pairs a minute to confirm that before revealing.

Each copy of the app hides one of four wrong conditions. Pairs choose an age and a permit answer, run one test at a time, and rule out suspects. The suspects are A `age > 16 && hasPermit`, B `age >= 18 && hasPermit`, C `age >= 16 && !hasPermit`, and D `age < 16 && hasPermit`. Here is what each one says (E is Eligible, N is Not eligible):

| Test | Should say | A | B | C | D |
| --- | --- | --- | --- | --- | --- |
| 16, permit | E | N | N | N | N |
| 17, permit | E | E | N | N | N |
| 18, permit | E | E | E | N | N |
| 16, no permit | N | N | N | E | N |
| 15, permit | N | N | N | N | E |

17 with a permit clears or convicts A, 16 without a permit does the same for C, and 15 with a permit for D. 18 with a permit cannot convict B by itself, because A also says Eligible. Three tests always decide it: if 17 with a permit, 16 without, and 15 with a permit all come back Not eligible, the bug is B. Ask a pair that finished quickly which test convicted the suspect, then have them name the fix.

#### Slides 21 to 24: Wrap-Up

Independent practice takes about twelve minutes. Answers: (1) true, (2) false, (3) Silver, (4) 10, (5) medium, (6) 27, (7) 8, and (8) 70. Questions 2, 5, and 6 are AP Pseudocode only. Watch for "Silver and Bronze" on question 3, which means a student thinks a chain can run two branches.

The exit ticket asks what happens after the first true branch in a chain (the rest are skipped) and traces two calls to 7.

### Misconceptions

- AND needs both sides true, and OR needs at least one.
- Boundary values matter: `<` and `<=` differ exactly at the boundary.
- `REPEAT UNTIL` stops when its condition becomes true, and it can run zero times.
- An `else if` chain runs at most one branch.
- Defining a function does not call it, and arguments supply the parameter values.

---

## Day 5: Lists and Cumulative Review

**Slides:** `day-5-lists-and-cumulative-review.html` (21 slides)

**Units reviewed:** Unit 6, Lessons 6.1, 6.2, and 6.4 (no traversals), then all five days

### Goals

By the end of the day, students should be able to:

- Tell an index apart from the value stored there, and evaluate expressions with list accesses.
- Trace element assignment, `appendItem`, `insertItem`, and `removeItem`, including the length after each.
- Explain that an index variable does not move when the list changes around it.
- Trace the same list program in AP Pseudocode, where indexes start at 1.
- Trace the Random Element, Next Element, and List Scrolling patterns, and tell a list that wraps from one that stops.
- Find an off-by-one bug from evidence and fix it.
- Explain what `getColumn` returns and why a list is a data abstraction.

### Sequence

| Slides | Part | Student Action |
| --- | --- | --- |
| 1 to 2 | Warmup | One question from each earlier day |
| 3 to 4 | The list model | See where the reminders live, then draw a list and evaluate expressions |
| 5 to 8 | Changing a list | Review the four changes, then trace Rounds 1 and 2 with a check |
| 9 to 11 | Lists on the exam | Renumber from 1, trace Round 3, and answer a check |
| 12 to 13 | List patterns | Pick a random element, then predict wrapping and stopping |
| 14 to 16 | Bug hunt | Read a bug report, diagnose it, and trace the cause |
| 17 | Data | `getColumn` and data abstraction |
| 18 to 21 | Cumulative wrap-up | Mistakes to avoid, cumulative practice, exit ticket, and tracker |

### Teaching Plan

#### Slides 1 and 2: Warmup

Answers: 7 bits make 128 values (127 is the largest value, not the count); the receiving computer reassembles packets in order; a handler runs each time its button is clicked; and the left arrow at the first reminder leaves `index` at 0. If the Day 4 exit ticket showed trouble with chains or calls, take a minute on it here.

#### Slides 3 and 4: The List Model

The hook closes the Day 4 loop: without the boundary `if`, tapping right on the last reminder would make `index` 3, and `reminders[3]` is undefined. Have pairs say the mantra out loud.

On "Index or Value?", pairs grab a whiteboard, draw the list with its indexes, and write what each expression evaluates to. Every value in the list is also a valid index, which forces students to say which one they mean. Have one partner point to the cell and the other read its value. The last expression, `scores[scores[1]]`, is a stretch: evaluate the inner access first.

#### Slides 5 to 8: Changing a List

After the reminder of the four changes, name the trap: inserting or removing changes the index of every element after that point.

- **Round 1:** the list goes `[10, 20, 30]`, `[10, 50, 20, 30]`, `[10, 50, 60, 30]`, `[50, 60, 30]`, then `[50, 60, 30, 80]`, and the console shows 4. Students who get 30 on line 3 used the list from before the insert.
- **Round 2:** after the insert, `index` is still 1, so the first console line is `cat`. Then `index` becomes 2, the remove deletes `"dog"`, and the second line is `fox`. Students who say `dog` first moved the index along with the list.

#### Slides 9 to 11: Lists on the Exam

One-based indexes are the most likely trap on the exam's list questions. On the exam, an index outside 1 to `LENGTH(aList)` is an error that stops the program, while App Lab gives `undefined`. Pairs erase their boards, number the cells from 1, and trace Round 3: the same program as Round 1, with the same results. Point at each changed index as you reveal it.

On the check, students who answer blue, 15, or `LENGTH(aList) - 1` are still counting from 0.

#### Slides 12 and 13: List Patterns

In the Random Element pattern, `randomNumber` includes both ends, so the upper bound must be the last index. The bug in the last fragment shows up only one time in five, which is what makes it hard to catch by clicking around.

On "Wrap Around or Stop?", both versions of the Outfit Picker start on `"jacket"`, the last top. The list appears first so students can predict, then fades. Version A wraps to `"hoodie"`, then `"tee"`. Version B stops and shows `"jacket"` both times. Neither is wrong; each app chose a rule, and on the exam students must read which rule the code uses.

#### Slides 14 to 16: The Outfit Picker Bug Hunt

This bug hunt was saved from 6.2, so students have not seen it. Allow about six minutes. The report already names the test that shows the bug: start on the jacket and click next.

Starting at index 0 or 1 with one click, all three suspects show the same top. Starting at index 2 with two clicks separates them: A shows `"hoodie"`, then `"tee"`, so it wraps correctly; B shows a blank, then `"hoodie"`, which matches the report; C shows a blank, then `"tee"`. Suspect A is the working version, which students can use to check the fix.

The diagnosis is a staged Resonance set, one question at a time. Answers: Suspect B, and change its condition to `index > tops.length - 1`. Adding a fourth top only moves the blank. Slide 16 traces the cause: Suspect B compares with `tops.length`, which is 3, so index 3 slips through, and `tops[3]` is undefined.

#### Slide 17: A List Someone Else Built

`getColumn` returns a list of the values in one column of a dataset table, as long as the table and column exist and their names are spelled exactly. Data abstraction is an exam term: one list name stands for a whole collection, so code can work with it without knowing how many values it holds.

#### Slides 18 to 21: Cumulative Wrap-Up

Before the cumulative practice, remind students that it covers all five days, so the other days' mistakes count too: overflow versus rounding, DNS versus HTTP, defining versus calling, and `else if`.

The cumulative practice has ten questions, one per topic, from the bottom of the stack to the top. Allow about twelve minutes. Answers: (1) overflow, (2) lossy, (3) by the other path, (4) HTTP, (5) 0, (6) 5, (7) other, (8) 3, (9) 6, and (10) `index < reminders.length`. Questions 7 and 9 are AP Pseudocode only. Use the misses to choose what each student studies before the final.

The exit ticket starts with `[3, 7, 9]`, inserts 5 at index 1, and removes index 2, leaving `[3, 5, 9]` with length 3. Its free response should name a topic and a specific task, such as "trace two insertItem problems," rather than "study lists."

Close by naming the week's idea, **layers of abstraction**. Students fill in the three Day 5 tracker rows and circle the row they will study first.

### Misconceptions

- An index is not the value stored there.
- The last index is one less than the length.
- Inserting and removing change the index of every later element.
- Assigning an element does not change the length.
- An index variable does not move when the list changes.
- AP Pseudocode list indexes start at 1.
- A random index or a next-element boundary must stay within the list.
