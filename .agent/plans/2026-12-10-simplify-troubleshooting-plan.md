# Simplified Troubleshooting Activity Plan

## Summary

The service call and work order activity (`buildServiceCall` / `buildWorkOrders`) is too much for
students to handle at once. This plan replaces it with a one-screen layout built as a shared engine
with features students turn on gradually. It keeps the design principles in
`.agent/knowledge/troubleshooting-activities.md`: a hidden cause, tests that return evidence,
unsafe choices, and rule-outs that must be backed by the student's own readings.

Pilot it in `Decks/AR1/Fluid Power/2 - Pushing_on_Fluids.html` (slide 15), where students meet the
format first. Then decide which later activities to move over.

## What Overwhelms Students Today

Observed by driving the Fluid Power Deck 2 service call through every stage:

1. **Tabs hide what students need to compare.** Ticket, log, and Causes are separate tabs, so the
   symptom, the leads, and the candidate causes are never on screen together.
2. **Only one reading shows at a time.** Earlier results collapse into one-word chips ("Feel",
   "Tap"), so comparing readings means clicking back and forth.
3. **Ruling out happens away from the evidence, with no prompt.** Strike toggles live on the
   Causes tab. Nothing asks students to use them, and the only feedback is a ✗ on the final record.
4. **Students justify their answer twice.** Ruling out and Defend draw on the same readings but are
   two acts, scored separately. Defend ("tag every reading that supports it") is where students
   stall.
5. **There are four modes plus several tradeoffs at once.** The stages are Investigate, Diagnose,
   Defend and Record. On top of them come a minutes budget with mixed costs, unsafe choices, noise
   tests, a history log, and a symptom-hiding fix, all in the first activity.

The HPy bug hunt (`BugHunt`, `Decks/HPy/First Semester Review/semester-1-exam-review.html`
slide 49) already shows a lighter model: suspects stay on screen with Rule out and Accuse buttons,
a "Runs left" counter, and every reading in one table.

## Target Design

### One screen, no tabs

```
Station 2: output moves 1.4 cm instead of 2 cm          Tests left ●●●○○
┌ CAUSES ───────────────┐ ┌ TESTS ───────────────────────────────┐
│ Trapped air           │ │ Feel the plunger      Tap for bubbles │
│  [Rule out] [Accuse]  │ │ Release and watch     Paper towel     │
│ Leak at joint         │ │ Load and hold         Measure barrels │
│  [Rule out] [Accuse]  │ │ ⚠ Finger along joints                 │
│ Mismatched syringe    │ └───────────────────────────────────────┘
│  [Rule out] [Accuse]  │ ┌ YOUR READINGS ────────────────────────┐
└───────────────────────┘ │ Towel: wet spot at output joint       │
                          │ Feel: smooth the whole way            │
                          └───────────────────────────────────────┘
```

- **Symptom banner:** one line across the top, always visible.
- **Cause cards:** always visible on the left, each with Rule out and Accuse. The optional
  `hint` ("Expect...") shows under the name when hints are on.
- **Tests:** the grid stays as it is. Unsafe choices stay in the grid, are charged, are never
  carried out, and show the warning in the readings list.
- **Readings list:** every reading the student has taken, newest first, each with its short name
  and full text. No chips, no single-reading viewer. The area has a fixed height, sized for the
  most readings a careful path can take within the budget.
- **Overview, setup sheet, and log:** move to the briefing slide before the activity. The log can
  instead become an optional cheap test ("Read the station log") that adds its entries to the
  readings list.

### Rule out with a reason (replaces the Causes tab and Defend)

Pressing **Rule out** opens a small inline picker on that card: "Which reading rules it out?",
listing the student's readings, plus Cancel.

- If the chosen reading really differs between that cause and the actual cause, the card is
  struck and shows the reading's name ("Ruled out by: Towel").
- If not, the card stays and shows short feedback right away: "That reading would look the same
  if this were the cause." This counts toward the record (see below), so students can't
  trial-and-error their way through for free.
- With no readings yet, the button says "Run a test first."
- A struck card can be restored.

This removes the separate Defend stage. Students justify each step when they take it, while the
evidence is in front of them.

### Accuse, then fix

**Accuse** on a card opens one follow-up question in the tests area: "What fix do you
recommend?", with the existing `repairs` list, including the symptom-hiding distractor. Choosing
a fix submits the record. Accusing doesn't require striking the other cards first. It just costs
the rule-out row.

### Shorter record

Four rows plus the explanation:

| Row | Passes when |
|---|---|
| Diagnosis | The accused cause is the actual cause. |
| Fix | The fix cures the actual cause. |
| Evidence | Every rule-out the student attempted was backed by a reading that tells the causes apart, and at least one key reading (`causes[id].key`) was taken. |
| Safety | No unsafe choices, and the fix is not unsafe. |

Keep the "Why" text and the stats line (tests used, how many could tell the causes apart).

## Turn Features On as the Unit Goes

One engine, with feature flags in each activity's data object:

| Flag | Default | Effect |
|---|---|---|
| `budget` | `{ kind: 'count', n: 4 }` | `count`: dots for "Tests left". `minutes`: the current meter, with per-test `min`. |
| `hints` | `true` | Show each cause's `hint` on its card. |
| `unsafe` | `true` | Include tests marked `unsafe`. When false they are dropped from the grid. |
| `distractor` | `false` | Include causes with no `cause` id (ruled out by `ruledBy`). |
| `logAsTest` | `false` | Put `history` behind a cheap test instead of on the briefing slide. |
| `fixStep` | `true` | Ask for a fix after Accuse. When false, Accuse submits directly. |

Suggested ladder:

- **First exposure (Fluid Power Deck 2):** count budget, hints on, unsafe on, no distractor.
- **Fluid Power Decks 5 and 7:** minutes budget, hints off.
- **AR2 (AC Motors Day 5, Silicon in Control Day 4):** minutes budget, distractor, log as a test.

This also respects the rule that troubleshooting formats should vary within a unit: the engine is
one of several formats, not a replacement for the Mystery Driver, Gate Hunt, mystery cylinder, or
matching boards.

## Implementation

### 1. Shared engine

- New library at `Decks/shared/troubleshoot/` (published at `/shared/troubleshoot/`), following
  the worksheet library's layout: `troubleshoot.js` (one `buildTroubleshoot(root, data)` entry
  point) and `troubleshoot.css`.
- Colors come from theme tokens the deck already defines (text, panel, accent, bad, warn, ok)
  through a small set of `--ts-*` custom properties that each course theme maps. No hard-coded
  palette.
- The data shape stays compatible with `SERVICE_CALL` / `WORK_ORDERS`: `causes`, `tests` (with
  `r.def` and per-cause readings), `diagnoses`, `repairs`, `history`, plus the flags above. Port
  the existing helpers unchanged: the shuffled cause deck (`pickCause`), `reading()`,
  `relevant()`, and the `justified()` rule-out check.
- Skip `#storyboard` clones. Every root gets its own state, so SyncDeck copies stay independent.
- All panels have fixed heights, so nothing moves as readings, strikes and pickers appear.
- Sizes follow the floors: 30px body text, 22px labels and chips.

### 2. Pilot: Fluid Power Deck 2

- Replace `buildServiceCall` and its markup on slide 15 with the shared engine, keeping the
  `SERVICE_CALL` data.
- Rewrite the slide 14 briefing to match: the setup sheet and the reported problem move here, and
  the three step cards become "Test, Rule out with a reading, Accuse and fix".
- Remove the now-unused `.wo` rules from `Decks/AR1/Fluid Power/theme.css` section 5 only after
  Decks 5 and 7 have moved over too (they share it).

### 3. Checks

- `validate-deck.py`, `audit.py`, and `shots.py` on slides 14 and 15.
- Stability check: drive every state (no readings, full readings list, picker open on each card,
  a refused rule-out, every cause accused, the record for each cause, an unsafe choice) and
  confirm the cause cards, test grid, and readings panel never move.
- Play through each hidden cause with a careful path and confirm it fits the budget with room to
  spare, and that running every test does not.
- Try with students and decide whether to move the other activities over.

### 4. Roll-out (after the pilot)

Port, one per change, keeping each ticket's data:

- `Decks/AR1/Fluid Power/5 - Controlling_Motion.html` (slide 14)
- `Decks/AR1/Fluid Power/7 - Building_the_VEX_Circuit.html` (slide 14)
- `Decks/AR2/ACMotors/Day5_Motor_Selection_and_Troubleshooting.html` (slide 11, four work orders:
  the work-order tabs stay as the one remaining tab row, or split into four slides)
- `Decks/AR2/Silicon in Control/Day4_Rectifiers_and_Protection.html` and its breadboard twin
  (`semiconductor-sims.js`)

Leave alone unless the pilot shows the same problems there: the Mystery Driver and Gate Hunt
(`.md-*` engine), HPy "Who Changed the List?", and the HPy bug hunt.

### 5. Docs

- Update `.agent/knowledge/troubleshooting-activities.md`: "Rule out, diagnose, defend" becomes
  "Rule out with a reading, then accuse", plus the advice to turn features on gradually.
- Update the activities index entry for the work orders, and add one for the shared engine.

## Open Questions

- Should a refused rule-out cost anything beyond the Evidence row (for example a test from the
  budget)?
- Should the readings list mark which readings differ across the causes, or is that giving too
  much away? (Default: no marking.)
- AR2 Day 5 has four work orders: keep the tab row, or one slide per work order?
- Should the briefing slide be printed as a handout so students can check the setup sheet while
  testing?
