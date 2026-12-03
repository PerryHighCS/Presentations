# AP CSP: First Semester Final Exam Review Plan

## Purpose and scope

Five review workshops for the JavaScript / Code.org App Lab course. Use this document as a blueprint for guiding SyncDeck presentations, printable worksheets, physical tracing activities and independent practice in Buzz.

Assume 45 minute periods, pairs at stand-up whiteboards where appropriate, and individual work for the final practice segment. This is review, not new instruction.

### Source alignment

- [Original CSP presentations](https://perryhighcs.github.io/Presentations/CSP/index.html)
- [Source presentation directories](https://github.com/PerryHighCS/Presentations/tree/main/Decks/CSP)
- [Unit 6 lesson plan](https://github.com/PerryHighCS/Presentations/blob/main/Decks/CSP/Unit%206%20-%20Lists%2C%20Loops%2C%20and%20Traversals/Unit_6_Lists_Loops_Traversals_Lesson_Plan.md)
- TraceLift variable tracing worksheet generator plan: use `[[variable]]` to mark plain variable reads for physical flaps.

Scope follows the available lesson directory titles and the inspected Unit 6 plan, not an exhaustive audit of every slide. Unit 5 is not on the final. Loops are assessed in the AP Pseudocode forms `REPEAT n TIMES` (reviewed on Day 3) and `REPEAT UNTIL` (reviewed on Day 4, after Boolean expressions); loops must never process a list. List traversals have not been taught and must not appear in review or assessed practice. Do not introduce list filtering, accumulators, or loops that process a list. App Lab lists use zero-based indexes. AP Pseudocode is on the final: Days 3 to 5 each include an AP Pseudocode segment and pseudocode-only practice questions, and Day 5 must contrast App Lab's zero-based indexes with AP Pseudocode's one-based indexes.

## Five day overview

| Day | Unit | Central question | Main activity |
|---|---|---|---|
| 1 | 1: Digital Information | How can bits represent information? | Encoding and compression challenges |
| 2 | 2: The Internet | How does information reach its destination? | Network and protocol scenarios |
| 3 | 3 and 4: Programming fundamentals | How does a computer execute instructions? | TraceLift and event tracing |
| 4 | 4: Conditionals and functions | How does a program make decisions? | Boolean and branch tracing |
| 5 | 6: Lists | How does a program manage a collection? | List magnets and cumulative practice |

## Common workshop structure

| Minutes | Phase | Presentation and worksheet design |
|---|---|---|
| 0–5 | Retrieval warmup | Three or four short questions, initially without notes. Include earlier days after Day 1. |
| 5–12 | Focused review | Brief concept reminders and one worked example. Avoid replaying full original lessons. |
| 12–30 | Active practice | Pairs solve progressively challenging problems, predict before revealing answers, explain disagreements. |
| 30–42 | Independent practice | Students answer exam-style questions individually; no partner or simulator assistance on the first attempt. |
| 42–45 | Exit ticket | Two questions or one question and a specific study target. |

### Presentation authoring conventions

- One problem per slide where practical. Show the prompt before the answer; use progressive reveals for the reasoning.
- Use Resonance or another short response activity for retrieval and individual checks, if available in the deck.
- Prefer a diagram, code trace, scenario or concrete example over a slide of definitions.
- Assign each worksheet problem an ID matching the presentation, such as D3-B2. Provide separate instructor answers.
- For physical tracing, display the same code as the printed TraceLift sheet, with a separate Memory Trace and Console area. Students predict, trace, compare, then reveal the model answer.
- End each day with a specific misconception to revisit if the exit ticket indicates trouble.
- Suggested question formats and counts below are design targets, not an existing exam blueprint.

---

## Day 1: Digital Information

**Original lessons:** 1.2 Representing Information; 1.3 Patterns; 1.4 Binary Numbers; 1.5 Overflow and Rounding; 1.6 Representing Text; 1.7 Black and White Images; 1.8 Color Images; 1.9 Lossless Compression; 1.10 Lossy Compression; 1.11 Intellectual Property.

### Learning targets

Students can interpret binary representations, calculate the number of patterns available with a fixed number of bits, distinguish overflow from rounding, explain how text and images are encoded, compare compression methods and reason about responsible reuse of digital works.

### Presentation sequence

| Slide group | Focus | Student action |
|---|---|---|
| A (warmup) | Bits, patterns, binary | Convert a number; determine the number of patterns; explain why a bit pattern needs interpretation. |
| B | Representation limits | Solve fixed-width and precision scenarios. |
| C | Text and images | Decode a small bitmap using a specified convention; compare image representations. |
| D | Compression | Compress and reconstruct a short repeated sequence; compare lossless and lossy scenarios. |
| E | Intellectual property | Discuss a reuse scenario and identify what information is needed to establish permission. |
| F | Independent practice | 6–8 mixed questions, followed by two exit questions. |

### Worksheet blueprint and sample problems

| ID | Prompt | Instructor answer / reasoning |
|---|---|---|
| D1-A1 | Convert `101101` to decimal. | 45. |
| D1-A2 | How many different patterns can 5 bits represent? Largest unsigned value? | 32 patterns; 31. |
| D1-B1 | An unsigned 4-bit field must store 19. What limitation occurs? | Overflow; 19 exceeds 15. Do not assume a particular overflow behavior unless specified. |
| D1-B2 | A measurement of 3.147 is stored to two decimal places. What is lost? | Stored as 3.15; rounding loses precision. |
| D1-C1 | Decode the reminder `01000111 01011001 01001101` using a supplied ASCII table (69 E, 71 G, 77 M, 83 S, 84 T, 89 Y). | 71, 89, 77: `GYM`. |
| D1-C2 | Decode rows `0110`, `1001`, `1001`, `0110` into a 4×4 image, where 1 is white (the 1.7 convention). On the slide this is an interactive pixel puzzle that deals each student a random image; the worksheet keeps this fixed version. | Four rows with white pixels at columns 2–3, 1 and 4, 1 and 4, 2–3 (columns counted from 1); every other pixel is black. |
| D1-C3 | A 4×4 image uses 24 bits per pixel. How many raw pixel bits are needed, ignoring metadata? | 384 bits. |
| D1-D1 | Encode `AAAABBCCCC` using run-length encoding; reconstruct it. | `4A2B4C`; exact reconstruction, hence lossless. Actual storage savings depend on the encoding. |
| D1-D2 | Choose compression for source code and a preview photograph. Explain. | Source code: lossless; preview photo: lossy may be suitable if quality loss is acceptable. |
| D1-E1 | A student finds an image online and wants to publish it in an app. Is being publicly viewable sufficient permission? | No; check license, permission or applicable exception, and comply with terms. |

Worksheet layout: binary place-value strip, blank 4×4 grid, compression work area, short scenario response boxes. Add a text encoding exercise with a supplied small character table; students should not have to memorize character codes.

**Misconceptions to target:** more bits means more possible patterns, not simply a larger file in every context; bits have no inherent meaning; overflow is not rounding; compression is not necessarily lossy; publicly accessible does not automatically mean free to reuse.

**Exit ticket:** largest unsigned value in 6 bits (63); explain why a compressed text file should normally be recoverable exactly.

---

## Day 2: The Internet

**Original lessons:** 2.1 Welcome to the Internet; 2.2 Building a Network; 2.3 The Need for Addressing; 2.4 Routers and Redundancy; 2.5 Packets; 2.6 HTTP and DNS; 2.7 Internet Dilemmas.

### Learning targets

Students can explain addressing, routing, redundancy, packets, DNS and HTTP; distinguish the Internet from the Web; reason about network failure and Internet access dilemmas.

### Presentation sequence

| Slide group | Focus | Student action |
|---|---|---|
| A | Retrieval | Two Unit 1 questions and a network vocabulary question. |
| B | Network diagrams | Identify devices, paths and destinations. |
| C | Routing and redundancy | Remove a connection; predict whether a destination remains reachable. |
| D | Packets | Reassemble a message from numbered fragments and identify a missing fragment. |
| E | DNS and HTTP | Sequence a simplified web request using the same conceptual model as the original Internet activities. |
| F | Internet dilemmas and independent practice | Explain consequences of unequal access and answer 6–8 mixed questions. |

### Worksheet blueprint and sample problems

Draw a network with client C connected to router A; links A–B, A–D, B–D, B–S and D–S; S is the server. Use undirected links for this simplified classroom model. Include a blank copy for students to annotate.

| ID | Prompt | Instructor answer / reasoning |
|---|---|---|
| D2-B1 | Why do network devices need addresses? | To identify destinations and support delivery of information. |
| D2-C1 | Trace two distinct routes from C to S. | C–A–B–S and C–A–D–S. |
| D2-C2 | A–B fails. Can C still reach S? What if C–A fails? | Yes via D; no if C–A fails in this model. Redundancy reduces some failures, not every failure. |
| D2-D1 | Fragments arrive as 3:`NET`, 1:`IN`, 2:`TER`. Reconstruct the message. | INTERNET. Different arrival order need not change final message. |
| D2-D2 | Fragment 2 is missing. Is a complete message available? | No. A reliable transport mechanism may recover the missing data. |
| D2-E1 | Put these in order for a simplified uncached request: HTTP response, DNS lookup, HTTP request, display content. | DNS lookup, HTTP request, HTTP response, display content. |
| D2-E2 | A student knows a domain name but needs its IP address. Which service helps? | DNS. HTTP is for requesting and transferring web resources. |
| D2-F1 | Two communities have very different Internet access. Describe one consequence. | E.g., unequal access to education, services or job opportunities; explain the causal connection. |

**Misconceptions to target:** the Web is not the entire Internet; DNS does not deliver page content; routers do not require one fixed path for every packet; redundancy is not a guarantee against all failures; packet delivery guarantees depend on protocols.

**Exit ticket:** distinguish DNS from HTTP; explain how a second route improves fault tolerance.

---

## Day 3: App Design and Programming Fundamentals

**Original lessons:** Unit 3 (3.1–3.13, including design projects, debugging, simple commands, functions, top-down design, APIs, parameters, looping and random numbers); Unit 4 Lessons 4.1–4.4 (Variables Explore, Investigate, Practice, Make).

### Learning targets

Students can distinguish inputs, outputs and events; trace sequential statements and variable updates; evaluate arithmetic and string expressions; interpret function calls and arguments; identify simple errors; explain possible outcomes of `randomNumber`. Include basic repetition only if previously taught.

### Presentation sequence

| Slide group | Focus | Student action |
|---|---|---|
| A | Retrieval | One binary question, one protocol question, one assignment prediction. |
| B | App interfaces and events | Identify inputs, outputs, element IDs and handlers in a small app. |
| C | Variables | Model the Memory Trace routine; pairs complete TraceLift rounds. |
| D | APIs and parameters | Match commands to their effects and arguments; diagnose a mistaken ID or argument. |
| E | Random numbers and basic repetition | Predict possible outcomes, trace a short repeated action if taught. |
| F | Independent practice | Trace fresh code on paper without flaps; explain a debugging correction. |

### TraceLift round 1: assignment and update

Copy this authoring source into TraceLift. Marked reads are flaps; declarations and assignment targets stay unmarked.

```text
Title: D3-C1 Updating a Score
var score = 3;
score = [[score]] + 10;
score = [[score]] * 2;
score = [[score]] - 4;
console.log([[score]]);
```

Answer: `score` after each assignment: 3, 13, 26, 22. Console: 22.

### TraceLift round 2: independent variable values

```text
Title: D3-C2 Two Variables
var a = 4;
var b = [[a]] + 3;
a = [[b]] * 2;
b = [[b]] + [[a]];
console.log([[a]]);
console.log([[b]]);
```

Answer: `a=4`, `b=7`, `a=14`, `b=21`; console 14 then 21. Assigning to `a` does not retroactively change `b`.

### TraceLift round 3: events and persistent state

```text
Title: D3-C3 Two Button Clicks
var score = 0;
onEvent("addButton", "click", function() {
  score = [[score]] + 3;
  setText("scoreLabel", [[score]]);
});
```

Prompt: trace startup, then two clicks. Answer: startup initializes score to 0 and registers the handler; first click sets score and label to 3; second sets both to 6. Do not execute the handler at registration. Assume the specified UI elements exist.

### Additional worksheet tasks

| ID | Prompt | Answer |
|---|---|---|
| D3-B1 | Identify the input, event and output in the button example. | Button click is the input/event; displayed score is output. |
| D3-D1 | In `setText("scoreLabel", score)`, identify the arguments and their roles. | Element ID and value to display. |
| D3-D2 | `setText("scoreLable", score)` does not update the intended element. What should be checked? | Spelling of the UI element ID. |
| D3-E1 | What integers can `randomNumber(2, 5)` return? | 2, 3, 4, 5. |
| D3-E2 (optional) | Trace `for (var i = 0; i < 3; i++) { console.log(i); }`. | 0, 1, 2. Use only if this loop form was taught. |

Worksheet layout: program area, memory table with one column per variable, Console area, event sequence table and brief debugging explanation. For pairs, rotate the roles of line pointer operator and memory recorder; both predict before changing the board.

**Misconceptions to target:** assignment is not mathematical equality; evaluate the right side first; assigning a primitive value copies its current value; event handlers run when triggered; random number endpoints in App Lab are inclusive.

**Exit ticket:** trace `var x=5; x=x+2; x=x*3;` (21); explain why registering an event handler does not immediately execute its body.

---

## Day 4: Conditionals and Functions

**Original lessons:** 4.5–4.8 Conditionals; 4.9 Functions Explore and Investigate; 4.11 Functions Make; 4.12 Decision Maker App. Revisit Unit 3 functions, parameters and top-down design.

### Learning targets

Students evaluate Boolean expressions, trace conditional branches including boundaries, distinguish separate `if` statements from a mutually exclusive chain, trace function calls and parameters, and explain how functions organize repeated behavior and update an app interface.

### Presentation sequence

| Slide group | Focus | Student action |
|---|---|---|
| A | Retrieval | One Internet question, one assignment trace, one random range question. |
| B | Boolean expressions | Evaluate comparisons, AND, OR and NOT; test boundary values. |
| C | Branch execution | Use TraceLift or whiteboards; identify executed and skipped lines. |
| D | Functions | Trace a function call, argument binding and return to the caller; compare declaration with execution. |
| E | Decision Maker | Analyze a small event-driven decision app; fix a branch boundary or organize repeated UI updates. |
| F | Independent practice | Fresh Boolean, branch and function questions; two exit questions. |

### Worksheet problems

| ID | Prompt | Answer |
|---|---|---|
| D4-B1 | Evaluate `age >= 16 && hasPermit` for age 16 and hasPermit false. | false |
| D4-B2 | Evaluate `!(score < 10)` for score 10. | true |
| D4-B3 | Evaluate `temp < 40 || temp > 90` for temp 40, 75 and 91. | false, false, true |

### TraceLift round 1: branch boundaries

```text
Title: D4-C1 Which Branch?
var score = 70;
if ([[score]] >= 90) {
  score = [[score]] + 10;
} else if ([[score]] >= 70) {
  score = [[score]] + 5;
} else {
  score = [[score]] + 20;
}
console.log([[score]]);
```

Answer: 75. Repeat with starting values 90 (100), 69 (89). Students identify conditions evaluated and lines skipped, not just the output.

### Contrast problem: separate if statements

```javascript
var x = 5;
if (x >= 5) {
  x = x + 3;
}
if (x >= 8) {
  x = x * 2;
}
console.log(x);
```

Answer: 16. Replace the second `if` with `else if`: output 8. Ask why the second condition is not evaluated in the second version.

### TraceLift round 2: function calls

```text
Title: D4-D1 Function Calls
var score = 0;
function addPoints(points) {
  score = [[score]] + [[points]];
}
addPoints(3);
addPoints(5);
console.log([[score]]);
```

Answer: function definition does not execute its body; calls bind `points` to 3 and then 5; score progresses 0, 3, 8; console 8. Track parameter values during each call, separate from persistent score. Formal return-value and scope questions are optional if explicitly taught.

### Decision Maker application scenario

```javascript
var age = 16;
var hasPermit = false;
function updateScreen() {
  if (age >= 16 && hasPermit) {
    setText("result", "Eligible");
  } else {
    setText("result", "Not eligible");
  }
}
updateScreen();
```

Treat eligibility as a fictional app rule, not actual law. Test (15, true), (16, false), (16, true), (17, true). Answers: Not eligible, Not eligible, Eligible, Eligible. Ask why a function is useful if several handlers need the same screen update logic.

Worksheet layout: Boolean table; code with line numbers and executed/skipped column; function call sequence; four-row test case table. Add one Parsons problem using the decision app with scrambled lines and an unambiguous required behavior.

**Misconceptions to target:** `&&` requires both conditions; `||` allows either or both; equality boundaries matter; `else if` chains select at most one branch; function definition is not a call; arguments supply parameter values.

**Exit ticket:** explain separate `if` versus `else if`; trace two calls to a function that updates a variable.

---

## Day 5: Lists and Cumulative Review

**Original lessons:** 6.1 Lists Explore, 6.2 Lists Investigate, 6.4 Lists Make (Reminder App). No traversals.

### Learning targets

Students can create and interpret lists, access and change elements, trace list modifications and length, explain data abstraction, determine valid indexes, and trace Random Element, Next Element and List Scrolling patterns. They can explain that `getColumn` produces a list from a dataset column.

### Presentation sequence (adjusted pacing)

| Minutes | Slide group | Student action |
|---|---|---|
| 0–5 | A: Mixed retrieval | One question from each earlier topic cluster. |
| 5–10 | B: List model | Build a short list on a seven-cell magnet and identify element, index and length. |
| 10–23 | C: List manipulation | Trace two rounds, predicting before changing cells. |
| 23–30 | D: Familiar app patterns | Trace index changes, wrapping or stopping as specified, random selection and data columns. |
| 30–42 | E: Cumulative independent practice | 8–10 short questions across all assessed units. |
| 42–45 | F: Exit ticket | One list problem and individual study priorities. |

### Physical tracing rules

- Each pair uses the seven-cell dry-erase list magnet (indexes 0 to 6), line pointer, program sheet and Memory Trace.
- Only filled cells count toward length. Keep elements contiguous. Reading beyond the last index gives `undefined` in the App Lab JavaScript model.
- Assigning an element replaces one cell; appending fills the next empty cell; inserting shifts right from the end; removing shifts left from the removal point.
- List accesses have no TraceLift flaps. Students read them from the magnet and write substituted expressions beside the line. Plain index variables can have flaps, e.g. `items[ [[index]] ]`.

### List round 1: changing positions

```text
Title: D5-C1 List Manipulation
var nums = [10, 20, 30];
insertItem(nums, 1, 50);
nums[2] = nums[0] + nums[1];
removeItem(nums, 0);
appendItem(nums, 80);
console.log(nums.length);
```

| After line | List | Length |
|---|---|---|
| 1 | [10, 20, 30] | 3 |
| 2 | [10, 50, 20, 30] | 4 |
| 3 | [10, 50, 60, 30] | 4 |
| 4 | [50, 60, 30] | 3 |
| 5 | [50, 60, 30, 80] | 4 |
| 6 | unchanged; console 4 | 4 |

### List round 2: index variables

```text
Title: D5-C2 Index and Value
var items = ["cat", "dog", "fox"];
var index = 1;
insertItem(items, 0, "owl");
console.log(items[ [[index]] ]);
index = [[index]] + 1;
removeItem(items, [[index]]);
console.log(items[ [[index]] ]);
```

Answer: insertion produces `["owl", "cat", "dog", "fox"]`; first console output `cat`; index becomes 2; removal deletes `dog`; final list `["owl", "cat", "fox"]`; second console output `fox`.

### Familiar list patterns

| ID | Prompt | Answer |
|---|---|---|
| D5-D1 | For a list of length 4, which indexes may `randomNumber(0, list.length - 1)` select? | 0 through 3 inclusive. |
| D5-D2 | What is wrong with `randomNumber(0, list.length)`? | It can select an index outside the list. |
| D5-D3 | In a Next Element Pattern that wraps to zero, start at index 2 in `["red", "green", "blue"]`. What are the next two displayed elements? | red, then green. |
| D5-D4 | In a scrolling app that stops at the ends, what should happen when Next is clicked at the final index? | Index remains at final valid position. Verify that this is the rule in the specific app; do not confuse it with wrapping. |
| D5-D5 | What does `getColumn("Pets", "Name")` provide? | A list of values in the Name column of the Pets table, assuming the table and column exist. |
| D5-D6 | Why is one list preferable to 100 individually named temperature variables? | One collection provides consistent access by index and allows the same code patterns to work with changing quantities of data. |

Worksheet layout: blank indexed seven-cell list diagrams, length column, index variable memory column, predicted console output, and an event table for next/previous clicks. Use the exact scrolling boundary behavior from the original Reminder App code when building that slide.

**Misconceptions to target:** index is not element value; last index is length minus one; inserting/removing changes later indexes; updating an element does not increase length; an index variable does not automatically move when the list changes; random indexes must be valid.

**Exit ticket:** start with `[3, 7, 9]`, insert 5 at index 1 and remove index 2. Final list `[3, 5, 9]`; length 3. Identify one topic requiring further study.

---

## Cumulative practice blueprint

Use the final exam itself to adjust weighting if available. These suggested 10 items are a short diagnostic, not a prediction of exam content.

| Item | Topic | Suggested format |
|---|---|---|
| 1 | Binary and representation limits | MC, calculation |
| 2 | Compression or intellectual property | MC, scenario |
| 3 | Network redundancy and packets | MC, diagram |
| 4 | DNS vs HTTP | MC, scenario |
| 5 | Events and app behavior | MC, code interpretation |
| 6 | Variables and expressions | MC, output prediction |
| 7 | Boolean expressions and conditionals | MC, boundary case |
| 8 | Function calls and parameters | MC, trace |
| 9 | List access and modification | MC, final list state |
| 10 | List scrolling/random element | MC, debugging |

For daily quizzes, create fresh parallel examples rather than repeating the exact worked questions. Include plausible distractors tied to the misconceptions listed for each day. Have students record their reasoning for selected items before discussing answers. If using Buzz, keep a separate import-ready question bank and instructor key.

## Student review tracker

The tracker is a fillable, printable page beside the decks: [Review Tracker](review-tracker.html). It saves answers in the student's browser and prints on one page for the packet. After the tracker page come the day worksheets, two printed pages per day: Sections A to E (the problems from that day's practice slides, with writing lines and diagrams) on the first page, and Section F (the deck's eight independent practice questions, in the same order) on its own second page, for classes working without devices. Days 1 and 2 are done. Its rows follow the review days and add REPEAT UNTIL loops and reading AP Pseudocode to the list below. Add one copy to the packet. At the end of each day students mark each skill as Independent / With help / Not yet, then record one corrected mistake and one specific practice task.

| Skill cluster | Independent | With help | Not yet |
|---|---|---|---|
| Binary and digital representation | | | |
| Compression and intellectual property | | | |
| Networks, packets and redundancy | | | |
| DNS and HTTP | | | |
| App interfaces, events and debugging | | | |
| Variables and expressions | | | |
| Random numbers and basic repetition (if assessed) | | | |
| Boolean expressions and branching | | | |
| Functions and parameters | | | |
| Lists, indexes and modifications | | | |
| Familiar list patterns and data abstraction | | | |

## Production checklist

- [x] Verify exact final exam scope: no Unit 5; AP Pseudocode is on the final.
- [x] Confirm whether basic loop syntax is assessed: yes, `REPEAT n TIMES` and `REPEAT UNTIL`.
- [ ] Build five guiding SyncDeck decks using slide-group IDs and revealable solutions.
- [ ] Build Day 1 encoding worksheet and Day 2 network worksheet with printable diagrams.
- [ ] Generate Day 3 and Day 4 TraceLift sheets; print a test duplex copy and check flap spacing.
- [ ] Generate Day 5 list program sheets and seven-cell trace diagrams; prepare physical magnets.
- [ ] Create independent worksheet questions and answer keys, with space for reasoning.
- [ ] Create daily Buzz practice checks and Day 5 cumulative diagnostic.
- [ ] Prepare student confidence tracker and use exit ticket results to select next day's warmup.
- [ ] Verify that no list traversal, filtering or accumulator questions appear anywhere.

