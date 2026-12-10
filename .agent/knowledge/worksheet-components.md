# Worksheet Components

Read this when you build or edit a fillable, printable document page (a worksheet, tracker, or
handout) in any course. It is the catalog for the shared worksheet library, the way
`html5-activities-index.md` is for deck widgets. Check here before building a new question
type, and add an entry whenever you add one.

The library lives in `Decks/shared/worksheet/` and is published at `/shared/worksheet/`
(the site index does not list it, because it holds no `.html` pages):

| File | What it holds |
|---|---|
| `worksheet.css` | Theme variables, page shell, structure, one block per component, print rules |
| `worksheet.js` | Storage, field saving, the print dialog, and one registered component per question type |

A starter page is at `.agent/templates/worksheet-template.html`. How to lay out and check a
printed page (hand-split columns, writing lines, page counts) is in `printable-worksheets.md`.

## Wiring a page

```html
<meta name="syncdeck-doc-type" content="document" />
<meta name="worksheet-id" content="csp-unit-3-loops-worksheet">
<link rel="stylesheet" href="../../shared/worksheet/worksheet.css">
<link rel="stylesheet" href="../worksheet-theme.css">
<style> /* page-only pieces, if any */ </style>
...
<script src="../../shared/worksheet/worksheet.js"></script>   <!-- end of <body> -->
```

- Paths are relative to the page's published location. For `Decks/<course>/<unit>/page.html`
  the library is `../../shared/worksheet/` and the course theme is `../worksheet-theme.css`.
- `worksheet-id` names the saved answers. Keep it unique and never change it once students
  have used the page, or their saved work disappears. Without it, the page path is used.
- Give each printable part `data-print="Label"` (and `data-print-id` when the part is not a
  `section.ws`) so it shows up in the print dialog, and `data-print-pages="N"` so
  `print_check.py` knows how many pages to expect.

## Course themes

A course restyles the library only through the `--ws-*` variables, in a
`Decks/<course>/worksheet-theme.css` (or in the course's `theme.css` if that file is already
linked by its documents). Never override the library's rules from a course file; if a course
needs a different layout, that is a new option in the library.

| Variable | Use |
|---|---|
| `--ws-accent` | Links, focus rings, the print dialog's Print button, radio buttons |
| `--ws-band`, `--ws-band-text` | Section and day header bands |
| `--ws-text`, `--ws-muted`, `--ws-bg`, `--ws-soft`, `--ws-border`, `--ws-rule`, `--ws-dot` | Body text, hints, page, panels, borders, writing lines, drawing-space dots |
| `--ws-font`, `--ws-mono` | Body and code fonts (load any web font you name; `check-fonts` runs on these pages) |
| `--ws-print-scale` | Print size, default 1.5 (about the 17px screen size). Text, writing lines, and boxes scale together. Set 1 on a page that must stay compact (about 8.5pt body text), such as the CSP review packet, and check `data-print-pages` after changing it |

Keep every text color at 7:1 contrast on its background: `--ws-text` and `--ws-muted` on white, `--ws-band-text` on `--ws-band`, `--ws-accent` on `--ws-soft` (the top bar link), and white on `--ws-accent` (the print dialog's Print button). Check a new theme with `python3 .agent/tools/contrast_check.py <page>`. Existing themes:
`Decks/CSP/worksheet-theme.css`, `Decks/AR1/worksheet-theme.css`, and `Decks/HPy/worksheet-theme.css` (which also loads Manrope and Fira Code).

## Saving and storage

Answers are one flat object of string values, saved as an opaque JSON string. The default
adapter keeps it in `localStorage` under the worksheet id. To host the page somewhere that
collects work (for example, a Buzz custom question on ActiveBits), call before
`DOMContentLoaded`:

```js
Worksheet.useStorage({
  load: () => blobFromHost,          // a string, a Promise of one, or null
  save: (blob) => sendToHost(blob),  // called after every change
});
```

`Worksheet.exportState()` returns the same string and `Worksheet.importState(blob)` replaces
it and reloads, returning a Promise of `true`. If the storage adapter does not keep the new state
(storage blocked or full), `importState` keeps the old state, does not reload, and the Promise gives
`false`. It awaits the adapter's `save` and `load`, so adapters that return Promises work too.
While it waits, the page is locked (`main` is inert, and Clear, Open answers, and Save answers are disabled; `answersFile()` returns the answers still on screen), so no
edit can land between the save and the readback; a second `importState` call gives `false` at once.
Every save goes through one queue, so saves to an async adapter finish in the order they were made:
an import waits for saves already in flight, and a failed import's rollback save finishes before
the page unlocks. Clear uses `importState('{}')`, so it gets the same lock and check. `Worksheet.get(key)` and `Worksheet.set(key, value)` read and write one value.
The page dispatches `worksheet:ready` on `document` once components and fields are set up.

### Answer files

The library adds **Save answers** and **Open answers** to every page, so no page markup is needed.
It then gathers Open answers, Save answers, and the page's `#print-btn` into a **File** menu
(`buildFileMenu()`) at the left end of the top bar, and leaves `#clear-btn` alone in `.ws-actions`
on the right. Labels have no ellipsis ("Print", "Open answers"), because the glyph reads as dots
in the worksheet fonts. The menu supports the arrow keys, Home,
End, Escape, and Tab, skips disabled items (such as during the import lock), and closes on an outside
click. Pages keep the same markup: `.ws-actions` with `#print-btn` and, optionally, `#clear-btn`.

A page with no answer fields (no `data-save`, radio, or `data-save-grid` in `main` once the
components have run, such as a formula sheet) gets no Save or Open, its `#clear-btn` is hidden,
and no File menu is built: the bar shows a plain Print button. A page with
`data-answer-files="off"` also keeps a plain Print button beside Clear.

Save downloads the answers as `<title>-<name>.json`:

```json
{ "worksheet": "<worksheet id>", "title": "<page title>", "saved": "<ISO time>",
  "answers": { "name": "Ada", "ws1-3": "...", "ws1-11": "B" } }
```

Open loads such a file. It asks before replacing answers already on the page, and before loading a
file whose `worksheet` is a different id. When a file has an `answers` property, that property
must be an object (it may be empty, as Save writes for a blank page); anything else is rejected
rather than read as answers. A file without one is read as a bare `{ key: value }` object, which
must hold at least one answer. Every answer must be a string, number, or boolean: a file with any
other value (an array, an object, `null`) is rejected whole, not opened with that answer dropped.
If the browser will not store the answers, Open says so and leaves the page as it was. Fields other than `answers` are ignored, so an answer key's `Keys/**/*.answers.json` opens on the
real worksheet. A student can hand in or move their work as a file, and a teacher can open it.
`Worksheet.answersFile()` returns the object Save writes. Turn the buttons off for a page with
`<div class="ws-actions" data-answer-files="off">`.

Keys: any `input`, `textarea`, or `select` with `data-save="key"` is saved, and fields that
share a key stay in sync (a Name box on every part). Radio buttons inside `<main>` save under
their `name`. Prefix keys with the section's `data-ws` value (`ws3-4a`) so every key on the
page is unique.

## Structure

| Markup | What it is |
|---|---|
| `<section class="ws" data-ws="ws1" data-print="Day 1 Worksheet">` | One worksheet; starts a new printed page; `data-ws` prefixes its keys |
| `<h2>`, `<h3>` | Worksheet title band, section band (`A &middot; Title`) |
| `<div class="q"><p><span class="num">1.</span>...</p> ... </div>` | One question |
| `.ws-split` > two `.ws-col` | Two printed columns split by hand |
| `.ws-page` | A single-column block in larger type on its own page (a practice set) |
| `.name-row`, `.intro`, `.note` | Name line, instructions, small hint text |
| `<div class="ws-blank" aria-hidden="true">` | A blank page printed only with "Everything" |

## Components

Each entry lists the markup an author writes. Components marked **JS** are built by
`worksheet.js`; the rest are CSS only.

### Answer row

`<div class="ans"><label for="id">Label</label><input type="text" id="id" data-save="key" autocomplete="off"></div>`.
Several label and input pairs can share a row. Use for short answers (a number, a word).

### Ruled answer box

`<textarea rows="4" data-lines="4" data-save="key" aria-label="..."></textarea>`.
Prints as ruled lines; `data-lines` is 2 to 8 (3 by default). Put a
`<label class="tlabel">` above it to name the box.

### Multiple choice (JS: `mcq`)

```html
<div class="q mcq-q" data-q="11"><p><span class="num">11.</span>Question</p>
  <ul class="mcq" data-opts="First|Second|Third|Fourth"></ul></div>
```

Builds lettered radio buttons A to D (up to H), saved as `<data-ws>-<data-q>`. `|` separates
options; write `'` as `&#x27;`. Add `code-q` to the question and a `<pre class="code">`
before the list to set the code beside stacked options. Vary the position of the correct
answer, as in decks.

### Ordering or labeling list

`<ul class="order-list"><li><input type="text" data-save="key" maxlength="1" aria-label="..." autocomplete="off">Item text</li>...</ul>`.
A one-character box before each item, for numbering steps or marking I or O. Add `two-col`
for short items.

### Code block

`<pre class="code">` (keep the code flush left in the source). Add `numbered` and wrap each
line in a `<span>` for line numbers. Use literal `←` and `≥`, not entities.

### Memory table for tracing (JS: `memory-table`)

`<div class="trace-row"><pre class="code">...</pre><table class="mem" data-mem="key" data-vars="a|b" data-rows="3"></table></div>`.
One column per variable, `data-rows` boxes each, saved as `key-<var>-<row>` (rows count from 0). Give a column one
box per assignment to that variable.

### Side column beside code

`<div class="trace-row"><pre class="code">...</pre><div class="trace-side"> answers and/or a memory table </div></div>`.
Stacks `.ans` rows (or a memory table with its answer row under it) to the right of the code
instead of below it, which saves a row when a page is tight. With a memory table inside, the
column keeps the table's width; with answers only, it takes the rest of the row.

### Fill-in blank (note catchers)

`<p class="cloze">A cylinder turns <input class="blank" type="text" data-save="key" style="--w: 11ch" aria-label="Blank 1" autocomplete="off"> into motion.</p>`.
An underline inside a sentence. `--w` sets its width in characters for typing; blanks print 1.5
times as wide, since handwriting takes more room. `.cloze` on the paragraph leaves room above
each blank for handwriting. Reword the slide's idea rather than copying its sentence, blank out
the words that carry it, and keep the items in slide order using only what the slides show (not
the speaker notes). Example: `Decks/AR1/Fluid Power/4 - Pressure_Into_Motion_Worksheet.html`.

### Formula

`<p class="formula">Force: F = P &times; A</p>`. A formula set apart in a tinted bar with an
accent rule, for the equations students will use in the exercises. For several formulas, use
`<div class="formula formula-set">` with one `<div><span class="formula-name">Force</span>F = P &times; A</div>`
per formula: a full-width bar with each formula in its own cell, its name above it, and a rule
between cells.

### Drawing space

`<div class="sketch" style="--h: 2.5in" aria-hidden="true"></div>`.
A blank box with a light 1/8in dot grid, for students to draw a circuit, a schematic, or a sketch.
`--h` is its height on paper (3in by default); the print rules divide by `--ws-print-scale`, so
the box and its dots print at true size on any page. The dot color is `--ws-dot`. Not saved:
students draw on the printout. Inside a table cell, drop the box's own frame with a page rule
such as `.ws .symbol-table .sketch { margin: 0; border: 0; border-radius: 0; }` (example:
`Decks/AR1/Fluid Power/6 - Pneumatic_Schematics_Worksheet.html`).

### Labeled diagram

```html
<div class="label-diagram" style="--ratio: 1360 / 345" role="group" aria-label="...">
  <svg viewBox="0 0 1360 345" aria-hidden="true">...</svg>
  <input class="label-slot" type="text" data-save="key" style="--x: 27.3%; --y: 2.3%; --w: 12.5%" aria-label="...">
</div>
```

An SVG drawing with answer boxes over it. `--ratio` is the drawing's width / height (its
viewBox), and each slot's `--x`, `--y` (top-left corner) and `--w` are percentages of the
drawing, so the boxes stay in place at any width and in print. To reuse a deck's drag-to-label
activity, take its SVG and divide each slot's pixel `left`, `top`, and `width` by the viewBox
size. Draw for paper: dark strokes and light fills, not the deck's dark-theme colors. Give each
slot an `aria-label` that says where it points.

### Fill-in table (JS: `fill-table`)

`<table class="fill-table" data-key="key" data-cols="Single-acting|Double-acting" data-rows="How many ports it has|One advantage" data-lines="1"></table>`.
A header row, a label for each row, and a ruled writing box in every cell (`data-lines` lines,
1 to 8), saved as `key-<row>-<col>` counting from 0. `data-corner` fills the top-left cell. Use
it to compare two things, or with `Work|Answer with units` columns to lay out a calculation
step by step (give work cells 2 lines). The row labels take 30% of the width; add `fit-labels` to the class
when they are short (`3 in² piston`), so the column shrinks to fit them and the writing cells
get the room.

### Pixel grid (JS: `pixel-grid`)

`<div class="pixel-grid" data-save-grid="key" data-size="4x4"></div>`.
Click a cell (cells are buttons, so Enter and Space work too) to shade it; saved as a string of 0s and 1s. Prints
at 0.26in cells.

### Place-value boxes (JS: `place-value`)

`<div class="pv" data-places="32|16|8|4|2|1"></div>`.
A row of place values over empty boxes for writing digits. Paper only; not saved.

### Self-rating table (JS: `rating-table`)

```html
<table class="ws-rating" data-levels="I got this|With help|Not yet">
  <thead><tr><th scope="col">Skill</th></tr></thead>
  <tbody>
    <tr class="band"><th scope="colgroup">Day 1 &middot; Topic</th></tr>
    <tr data-skill="binary"><td class="skill">Skill name<span>What it covers.</span></td></tr>
    <tr class="reflect" data-prompts="mistake-1=One mistake I corrected|practice-1=One thing I will practice"></tr>
  </tbody>
</table>
```

Adds a column per level and a radio per skill (saved as `skill-<id>`), stretches band rows,
and turns each `key=Label` prompt into a labeled text box.

## Optional checks

- **Practice copied from a deck.** Wrap the questions in
  `<div class="ws-page" data-practice-source="deck.html" data-practice-key="resonance:22:0">`
  and `scripts/check-worksheet-sync.mjs` (CI) checks them against that activity's questions.
  Pages without `data-practice-source` are skipped, so a worksheet that is not a copy of
  online work needs nothing. Details in `printable-worksheets.md`.
- **Printing.** `python3 .agent/tools/print_check.py <page>` prints each print-menu choice and
  checks page counts and the right edge.

## Adding a component

1. Pick a class or data attribute as its hook, and make the markup readable without JS
   where you can (the page should still print sensibly).
2. Add a CSS block to section 4 of `worksheet.css`, with its print sizes in section 5, using
   only `--ws-*` variables for color.
3. If it needs behavior, register it at the end of `worksheet.js` with
   `Worksheet.component(name, selector, function (el, ws) { ... })`. Save through `ws.set`
   with a key built from `ws.prefix(el)` or an author-given attribute, so it works with any
   storage adapter. A component used by one page only can be registered in that page after
   the library script.
4. Add an entry above, with the markup an author writes and how it saves.
5. Check it on screen (save, reload, Clear) and with `print_check.py --out`.
