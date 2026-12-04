# Printable Worksheets and Trackers

Read this when you add or change a fillable, printable HTML document page: a review tracker,
a day's worksheet, or a handout that copies questions from a deck. The working example is
`Decks/CSP/First Semester Review/final-exam-review-packet.html` (a one-page tracker plus a worksheet for
each review day).

## Page structure

Every such page is built on the shared worksheet library in `Decks/shared/worksheet/`
(`worksheet.css` and `worksheet.js`), styled per course by a small theme file such as
`Decks/CSP/worksheet-theme.css`. The question types, storage, and how to add a component are
in `worksheet-components.md`; start a new page from `.agent/templates/worksheet-template.html`.

- Mark the page as a document: `<meta name="syncdeck-doc-type" content="document" />`, and
  name its saved answers with `<meta name="worksheet-id" content="...">`.
- Each worksheet is a `<section class="ws" data-ws="ws1" data-print="Day 1 Worksheet"
  data-print-pages="2">` (`ws2`, `ws3`, ... for later days). The `data-ws` value prefixes
  radio-button names and saved keys, so each day's answers stay separate. Any other printable
  part (the tracker) is a `<div data-print="Tracker" data-print-id="tracker" data-print-pages="1">`.
- Every field that should survive a reload gets a unique `data-save` key. Fields that share a
  key (such as the name boxes) stay in sync.
- Keep page-only pieces (an ASCII table, a diagram) in a `<style>` after the two stylesheet
  links. If a second page needs the same piece, move it into the library as a component.
- Pages print on Letter with hole-punch margins for two-sided printing: 1in on the binding
  edge and 0.5in on the outside, swapping sides on even pages (`@page :left` and `:right`), so
  every page has a 7in-wide content area. A part meant to start a new sheet must begin on an
  odd page; add a `.ws-blank` before it when the part ahead of it ends on an odd page.
- Pages print at `--ws-print-scale: 1.5` by default (about the screen size). A packet that must
  stay compact, such as the CSP review, sets `:root { --ws-print-scale: 1; }` in its `<style>`.

## What each section holds

Sections A to E record the deck's in-class problems as the slides give them: the same code, the
same numbers, and the same questions (teacher decision, 2026-12-03). The worksheet intro says
"Record your work here as the review reaches each problem," and a student who missed class can
work the slides and check each answer against the reveals. Do not swap in new values. When a
page is too full, drop a follow-up question or trim wording rather than change a problem.
Section F is the deck's independent practice, copied exactly and checked in CI.

## Two columns, split by hand

Sections A to E go in a two-column grid, and you choose which sections go in which column:

```html
<div class="ws-split">
  <div class="ws-col"> A, B, C </div>
  <div class="ws-col"> D, E </div>
</div>
```

Do not use CSS `columns` for this. Balanced columns split a question across the gap, and
`column-fill: auto` needs a fixed height that prints blank pages as soon as content changes.
With a hand split, the left column fills first, a question never breaks across columns, and if
a column grows too long the page simply continues onto the next sheet.

To rebalance, move a whole section `<h3>` and its questions from one `.ws-col` to the other.

## Independent practice on its own page

Section F (the deck's independent practice questions) goes in a single-column block after the
split, which always starts a new printed page:

```html
<div class="ws-page" data-practice-source="day-2-the-internet.html"
     data-practice-key="resonance:18:0">
  <h3>F &middot; Independent Practice</h3>
  <div class="q mcq-q" data-q="10"><p><span class="num">10.</span>Question text</p>
    <ul class="mcq" data-opts="Option A|Option B|Option C|Option D"></ul></div>
  ...
</div>
```

- `data-practice-source` is the deck, relative to the worksheet, and `data-practice-key` is the
  practice activity's `data-activity-instance-key`.
- The library's `mcq` component turns each `data-opts` list into lettered radio buttons. Write `'` as
  `&#x27;` inside `data-opts`, and `|` separates options.
- A question with a code block puts a `<pre class="code">` between its `<p>` and its options,
  and adds `code-q` to the question's classes, so the code sits on the left and the options
  stack on the right. That keeps a page of code questions to one sheet. Write `←` and `≥` as
  characters, not `&larr;` or `&ge;`: the check's entity decoder knows only common entities.
- When the code questions are too long for one page even with `code-q` (Day 4), put a
  `.ws-split` with two `.ws-col`s inside the `.ws-page` and drop `code-q`, so each question's
  options sit under its code. Fill the left column first so the questions still read in order.
- Keep the questions and options in the same order as the deck's activity JSON. Paper may
  format differently (`<code>` where the activity has backticks, an inline SVG where it has a
  thumbnail image), but the words must match.
- `node scripts/check-worksheet-sync.mjs` (run in CI) fails if the count, the text (code blocks
  included), or the options differ. The check is optional: it runs only on blocks with
  `data-practice-source`, so a worksheet that does not copy a deck's questions needs nothing. When you change a practice question in a deck, change the worksheet too; the
  check tells you exactly which question drifted. If the activity's instance key changes
  (after `validate-deck.py --renumber`), update `data-practice-key`.

## Writing space

Long answers use a `<textarea>` with ruled lines. Give it `data-lines="N"` (3 by default; the
print CSS defines 2 to 8) for the number of printed lines. To label a box, put a
`<label class="tlabel">` above it. Short answers use `.ans` rows with inline labels.

The lines are a sized `linear-gradient` repeated down the box. Chrome prints
`repeating-linear-gradient` unevenly, and a line drawn at the very bottom of each band leaks a
faint sliver at the top of the box, so each line sits slightly above the band's bottom edge.

## Code and tracing problems

Show code in `<pre class="code">`; add `numbered` and wrap each line in a `<span>` when the
question refers to line numbers. A tracing problem pairs the code with a memory table in a
`.trace-row`:

```html
<table class="mem" data-mem="ws3-4" data-vars="a|b" data-rows="3"></table>
```

The `memory-table` component builds one column per variable and `data-rows` empty boxes in each, saved like
any other field. Students write each new value in the next box, which takes the place of
crossing out on a whiteboard, so give a column one box for each assignment to that variable.

A table with `border-collapse: collapse` draws part of its outer border outside its box. If
the table reaches the right edge of the page (any table in the right column, or a full-width
one), that part is cut off in print. Keep such tables a few points short of the edge, as
`.mem` (`margin-right`) and the tracker table (`width: calc(100% - 2pt)`) do. `print_check`
measures collapsed borders and reports this as OVERFLOW.

## Print dialog

The Print button in the top bar (`<button id="print-btn">Print&hellip;</button>`) opens a dialog
that the library builds, so a page needs no menu markup:

- **What to print:** a dropdown with "Everything" or one part. Each element with `data-print="Label"` becomes a
  choice, with its page count from `data-print-pages`, so a new part needs no script change.
- **Paper:** two-sided (the default; the 1in hole-punch margin switches sides on even pages) or
  one-sided (the 1in margin stays on the left of every page).
- **Answers:** with the page's answers (the default), or a blank worksheet for handing out.
  Blank clears text fields, choices, and shaded grid squares for the printout only and puts
  them back afterward; nothing saved changes. A new component that shows answers some other
  way must be added to `hideAnswers()` in `worksheet.js`.

The choice is applied on `beforeprint`, so the browser's own Print command follows the last
choice too.

A `<div class="ws-blank" aria-hidden="true">` prints a blank page, only with "Everything" on
two-sided paper, so the part after it starts on its own sheet. The review packet has one after
its one-page tracker; the AR1 Pressure Into Motion worksheet has one after its five-page note
catcher. If the part before a blank page changes to an even number of pages, remove the blank.

## Checking the printout

```sh
python3 .agent/tools/print_check.py "Decks/CSP/First Semester Review/final-exam-review-packet.html" --out /tmp/print
```

It prints every print-dialog choice to a Letter PDF (Everything two-sided and one-sided, and
each part) and reports the page count against each part's `data-print-pages` (the tracker is 1
page and each worksheet 2: Sections A to E, then F; "Everything" is their sum, plus one per
`.ws-blank` when two-sided) and anything past the right edge.
`--out` saves each page as a PNG; add `--dpi 200` to see fine detail such as ruled lines. Look
at the pages after every change: the check counts pages, but it cannot tell whether they read
well.

Check contrast too, after any color or theme change:

```sh
python3 .agent/tools/contrast_check.py "Decks/CSP/First Semester Review/final-exam-review-packet.html"
```

It measures every text color against the background it sits on, on screen and in print, and
fails anything under 7:1. CI runs it on every document page, and the dev server warns in its
terminal about on-screen contrast as soon as you open a page.
