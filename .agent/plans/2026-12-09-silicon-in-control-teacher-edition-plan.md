# Silicon in Control: Teacher Edition

Plan for publishing the breadboard version of the AR2 Silicon in Control unit
(`Decks/AR2/Silicon in Control-Breadboard/`) as its own public repo that other teachers can use,
fork, and host, while this repo keeps publishing the same files from one source of truth.

Status: plan (2026-12-09). Branch: `silicon-in-control-teacher-edition`. Open decisions are at the
bottom.

---

## Goals

1. Other teachers can use the unit without the rest of this site: decks, worksheets, unit plan,
   secret gate cards, and parts list, at a public URL of its own.
2. Teachers can fork the repo and deploy their own copy to GitHub Pages with no build tooling
   beyond what the repo ships.
3. Student screens can follow the teacher's deck, so students run the simulators themselves.
   SyncDeck and ActiveBits give the full experience (Resonance, video sync). A self-hosted Reveal
   multiplex server is the fallback, because ActiveBits is not guaranteed to be stable.
4. One source of truth: the teacher repo owns the unit, and this repo mounts it back as a
   submodule, so `/AR2/Silicon in Control-Breadboard/...` URLs and permalinks keep working.

## Decisions made

- **Keep SyncDeck, do not convert to stock Reveal.** Every deck already works standalone: the
  runtime starts in standalone mode and each Resonance slide shows its printed prompt and choices.
  A full conversion (about a day, plus re-checking every slide) would fork the decks and lose
  Resonance and video sync for no gain in stability.
- **Add Reveal multiplex as an optional mode, not a replacement.** Multiplex sends the presenter's
  full `Reveal.getState()` (slide, fragment, overview, pause) to every student copy, which calls
  `setState`. Fragment-driven slides follow, simulators run locally on each screen, and students
  are pulled back to the presenter's slide on the next change. It is one-way: no responses come
  back.
- **One public repo, laid out like this one,** so every relative path in the decks keeps working
  unedited (`../../runtime/...`, `../../shared/worksheet/...`, `../theme.css`).
- **Branch rules** (see memory "Branches for infrastructure only"): the multiplex loader, site-map
  mount, script changes, and this plan go on this branch. Content edits to the unit itself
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

## Phase 1: Multiplex prototype (this branch)

Prove that multiplex works with the SyncDeck runtime before building anything around it.

1. Install `reveal-multiplex` in the scratchpad and run its server locally (socket.io 2.x,
   Node 18 or later).
2. Write `multiplex-loader.js`, a small script shared by the unit's decks:
   - It does nothing unless the URL has `?mx=<id>`.
   - With `mx`, it loads the socket.io client from the multiplex server, then runs the client
     logic: listen on the `id` channel and call `Reveal.setState(message.state)`.
   - With `mx` and `mxs=<secret>`, it runs the master logic instead: on `slidechanged`,
     `fragmentshown`, `fragmenthidden`, `overviewshown`, `overviewhidden`, `paused`, and
     `resumed`, emit `multiplex-statechanged` with `Reveal.getState()`.
   - `mxu=<url>` overrides the server URL (default to be decided).
   - When multiplex is active, skip anything SyncDeck would use to drive the deck, so the two
     never fight over `setState`.
   - Vendor the master and client logic (MIT) instead of loading them from the plugin's server,
     so the decks control the code they run.
3. Test with one presenter tab and two student tabs on Lesson 7 and Lesson 10:
   - slides, vertical stacks, and fragments follow (including the `data-gate-a` fragments that
     drive the static gate schematics);
   - simulators work independently on each screen;
   - the storyboard and the image lightbox still work;
   - a student who clicks ahead is pulled back on the presenter's next change;
   - with no `mx` parameter, nothing changes.
4. Record the results here, including whether multiplex works with Reveal 5 as bundled.

Exit: a working loader, or a documented reason to drop multiplex.

## Phase 2: Prepare the content (on `main`)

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
   only version there). This repo keeps publishing it at
   `/AR2/Silicon in Control-Breadboard/`.

## Phase 3: Build the teacher repo

1. Create the repo (name and owner to be decided) with history for the unit folder
   (`git subtree split` or `git filter-repo`).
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
   - presenting: standalone, with ActiveBits (optional, experimental), or with multiplex;
   - setting up a multiplex server (one-click Railway or Render, or a laptop on the school
     network), getting a token, and building the presenter and student links;
   - printing worksheets and the secret gate cards;
   - forking and deploying your own copy.
6. **Slim `CLAUDE.md`.** Carry over the deck rules (px sizes, no `position` on sections,
   contrast, text floors, writing style), so teachers who edit with an AI assistant keep the
   decks consistent.
7. Deploy and check every page on the new URL.

## Phase 4: Mount it back here (this branch)

1. Add the teacher repo as a submodule, for example at `vendor/Silicon-in-Control`.
2. Add a mount to `config/site-map.mjs`:

   ```js
   {
     publicPath: '/AR2/Silicon in Control-Breadboard',
     sourcePath: 'vendor/Silicon-in-Control/Decks/AR2/Silicon in Control',
     markdownPages: true,
   },
   ```

   The decks' `../theme.css` and `../../shared/worksheet/` resolve against this site's own AR2
   theme and worksheet library, so nothing is duplicated here.
3. **Teach the checks about mounts.** Several scripts walk `Decks/` directly and would miss a
   mounted unit: `check-fonts.mjs`, `check-worksheet-sync.mjs`, `generate-permalink.mjs`, and
   `permalink-utils.mjs`. `check-activity-urls.mjs` and `project-status.mjs` need checking too.
   Move them to the mount list in `scripts/site-utils.mjs`. Exclude the submodule's own
   `scripts/`, `config/`, and workflow from publishing.
4. Delete `Decks/AR2/Silicon in Control-Breadboard/` and move its `config/permalinks.json`
   entries to the mounted paths.
5. **Keeping it current.** A pointer bump publishes the teacher repo's changes here. Either bump
   by hand, or add a workflow in the teacher repo that triggers a bump PR in this one.
6. Check the dev server, staging, permalink redirects, the index pages, and CI end to end.

## Risks

- **Multiplex is old.** It uses socket.io 2.x, is at version 0.1.0, and states no Reveal version.
  Phase 1 answers whether it works; if the master and client logic are vendored, the risk
  narrows to the server.
- **Multiplex servers need hosting.** The public server is "not guaranteed", and school networks
  may block a laptop server. The README has to be honest that this is the teacher's
  responsibility.
- **Drift.** The copied worksheet library, themes, and scripts will drift from this repo. Recopy
  them when they change in ways that matter.
- **Editing through a submodule** adds a commit, push, and bump step to every change.
- **Mounts.** The scripts that hard-code `Decks/` are the most likely place for things to break
  quietly in Phase 4.

## Open decisions

1. Repo name and owner (PerryHighCS org or a personal account).
2. License: CC BY-NC-SA 4.0 or CC BY 4.0 for content; MIT for code.
3. Runtime in the teacher repo: SyncDeck as a submodule with a build step, or a committed prebuilt
   `dist/` (simpler for teachers, must be updated by hand).
4. Default multiplex server URL, if any.
5. Whether the README offers ActiveBits at all, or only mentions it.
6. Whether the teacher repo keeps the `-Breadboard` name, or this repo's URL changes to match.
