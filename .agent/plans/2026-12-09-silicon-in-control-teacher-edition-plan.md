# Silicon in Control: Teacher Edition

Plan for publishing the breadboard version of the AR2 Silicon in Control unit
(`Decks/AR2/Silicon in Control-Breadboard/`) as its own public repo that other teachers can use,
fork, and host. This repo keeps its own copy of the unit and stays the place where it is
developed; the teacher repo is updated from it.

Status: plan (2026-12-09). Branch: `silicon-in-control-teacher-edition`. Open decisions are at the
bottom.

---

## Goals

1. Other teachers can use the unit without the rest of this site: decks, worksheets, unit plan,
   secret gate cards, and parts list, at a public URL of its own.
2. Teachers can fork the repo and deploy their own copy to GitHub Pages with no build tooling
   beyond what the repo ships.
3. Student screens can follow the teacher's deck, so students run the simulators themselves.
   SyncDeck and ActiveBits give the full experience (Resonance, video sync, and students free to
   move around the deck). Without ActiveBits, every deck still works standalone.
4. This repo's copy stays where it is, with its current URLs and permalinks. Changes made here
   reach the teacher repo by a rerunnable export, not a submodule.

## Decisions made

- **Keep SyncDeck, do not convert to stock Reveal.** Every deck already works standalone: the
  runtime starts in standalone mode and each Resonance slide shows its printed prompt and choices.
  A full conversion (about a day, plus re-checking every slide) would fork the decks and lose
  Resonance and video sync for no gain in stability.
- **No Reveal multiplex.** An earlier version of this plan added multiplex as a fallback for
  ActiveBits. That is dropped: the plugin is unmaintained (version 0.1.0 on socket.io 2.x, with no
  stated Reveal version), and it pushes the presenter's state onto every student copy, which pulls
  students back to the presenter's slide on each change. It cannot give students the free
  movement SyncDeck allows. It would also have meant a second sync path to keep from fighting
  SyncDeck, plus a server for each teacher to host.
- **One public repo, laid out like this one,** so every relative path in the decks keeps working
  unedited (`../../runtime/...`, `../../shared/worksheet/...`, `../theme.css`).
- **No mount back.** An earlier idea was to make the teacher repo the source and mount it back here
  as a submodule. That is dropped: it added a commit, push, and bump step to every edit, and four
  check scripts would have needed to learn about mounts. This repo keeps its own copy.
- **Branch rules** (see memory "Branches for infrastructure only"): the export script and this
  plan go on this branch. Content edits to the unit itself
  (rewording cross-unit references, README text that lives with the decks) go on `main` before the
  split, or in the teacher repo after it.

## What the unit depends on today

| Dependency | Where it comes from | Teacher repo handling |
|---|---|---|
| SyncDeck runtime | `vendor/SyncDeck-Reveal` submodule, built in CI | Submodule plus build, or commit the prebuilt `dist/` at a pinned version (see open decisions) |
| Worksheet library | `Decks/shared/worksheet/` (this repo, not a submodule) | Copy; recopy when it changes |
| AR2 themes | `Decks/AR2/theme.css`, `Decks/AR2/worksheet-theme.css` | Copy |
| Simulators | `semiconductor-sims.js` in the unit folder | Moves with the unit |
| ActiveBits host | `standaloneHosting.activeBitsOrigin: 'https://bits.mycode.run'` | Unchanged; documented as optional and experimental |
| Build and checks | `scripts/`, `config/`, `.github/workflows/static.yml`, `package.json` | Trimmed copy |

## Phase 1: Prepare the content (on `main`)

1. **Cross-unit references.** Reword them as general prerequisites, or mark them as optional
   notes:
   - the AR1 555 flasher (Lesson 10 slide 3 and the unit plan);
   - the AC Circuits unit (Lessons 1 and 10, unit plan);
   - the AC Motors Work Orders and AR1 Fluid Power (unit plan);
   - "the PLC unit" (Lesson 10 and the unit plan).
2. **Image rights.** For each file in `media/`, record its source and license:
   `555-flasher.jpg` (ours), `asml-euv-scanner.jpg`, `cmp-polisher.png`, `eniac.jpg`,
   `ingot-puller.png`, `wafer-dicing-saw.jpg`, `wafer-probe.jpg`, `wire-bonds-sem.jpg`, and
   `2N3904-datasheet.pdf`. Replace anything that cannot be redistributed, and add credits.
3. **Course-specific details.** Check for school names, standards codes that only apply here, and
   class-size assumptions, and decide what stays.
4. **Folder name.** In the teacher repo the unit becomes `Decks/AR2/Silicon in Control/` (it is the
   only version there). This repo keeps `Decks/AR2/Silicon in Control-Breadboard/`.
5. **Where content edits go.** The cross-unit rewording changes the unit here too. Where a note
   only makes sense in this course (a link to another of our units), keep it here and let the
   export swap or drop it, rather than weakening this copy.

## Phase 2: Build the teacher repo

1. Create the repo (name and owner to be decided). Start it from the export in Phase 3, so the
   first commit and every later update come from the same script.
2. Layout:

   ```
   Decks/AR2/Silicon in Control/      the unit
   Decks/AR2/theme.css                copied
   Decks/AR2/worksheet-theme.css      copied
   Decks/shared/worksheet/            copied
   vendor/SyncDeck-Reveal             submodule (or prebuilt dist)
   scripts/, config/, package.json    trimmed copy
   .github/workflows/static.yml       deploy
   README.md, LICENSE, CLAUDE.md      new
   ```

3. **Trim the tooling.** Keep staging, index generation, permalinks, and the font, activity-URL,
   worksheet-sync, and contrast checks. Drop project tracking. Set `siteBaseUrl` and `repoUrl` in
   `config/site-map.mjs` to the new repo.
4. **Permalinks.** Keep the 10 existing hashes. Give the new repo its own `config/permalinks.json`
   with those entries at their new paths.
5. **README for teachers.**
   - what the unit covers, the lesson list, and the parts kit (from the unit plan);
   - presenting: standalone, or with ActiveBits (optional, experimental);
   - printing worksheets and the secret gate cards;
   - forking and deploying your own copy.
6. **Slim `CLAUDE.md`.** Carry over the deck rules (px sizes, no `position` on sections,
   contrast, text floors, writing style), so teachers who edit with an AI assistant keep the
   decks consistent.
7. Deploy and check every page on the new URL.

## Phase 3: Keeping the two copies in step (this branch)

1. **Export script** (for example `.agent/tools/export-teacher-edition.mjs`). It copies the unit
   folder, the AR2 themes, the worksheet library, and the trimmed tooling into a checkout of the
   teacher repo, then:
   - renames `Silicon in Control-Breadboard` to `Silicon in Control` and fixes any paths that
     name it;
   - removes `syncdeck-projects` meta tags (the teacher repo does not track projects) and keeps
     the permalink tags;
   - applies a small list of course-specific swaps (from Phase 1, item 5);
   - leaves teacher-repo-only files alone (README, LICENSE, CLAUDE.md, config, workflow).
2. Run the teacher repo's checks after each export, then review the diff and commit there.
3. **Direction.** Changes flow one way, from here to the teacher repo. Fixes from other teachers
   (issues or pull requests on the teacher repo) are made here first and then exported, so the
   copies do not split.
4. **When to export:** after a batch of changes to the unit, not on every commit. A line in the
   unit plan or the README can note the last export date.

## Risks

- **No sync without ActiveBits.** If ActiveBits is down or blocked, students can still open the
  decks standalone and run the simulators, but their screens do not follow the teacher. The
  README should say so plainly.
- **Drift.** The copied worksheet library, themes, and scripts will drift from this repo. Recopy
  them when they change in ways that matter.
- **Two copies.** An edit made directly in the teacher repo is lost on the next export unless it
  is also made here. The README and the teacher repo's `CLAUDE.md` should say so.

## Open decisions

1. Repo name and owner (PerryHighCS org or a personal account).
2. License: CC BY-NC-SA 4.0 or CC BY 4.0 for content; MIT for code.
3. Runtime in the teacher repo: SyncDeck as a submodule with a build step, or a committed prebuilt
   `dist/` (simpler for teachers, must be updated by hand).
4. Whether the README offers ActiveBits at all, or only mentions it.
5. Whether the teacher repo accepts outside pull requests, or only issues (pull requests would
   have to be copied back here by hand).
