# Images in Embedded Activity Questions

Read this when a Resonance (or other embedded activity) question needs a picture, or when working
on `scripts/activity-urls.mjs`, the dev server, or `scripts/stage-site.mjs`.

## The problem

Embedded activities render their questions on the ActiveBits origin (`bits.mycode.run`), not on
the deck's page. A relative path such as `media/diagram.png` inside `data-activity-options` would
resolve against the activity server and load nothing. Questions used to need hand-written absolute
URLs to the published site, so their images could not be tested until the deck was deployed.

## How to add an image

Write the image as Markdown in the question's `text`, with a path relative to the deck file:

```html
data-activity-options='{"questions":[{"id":"q1","type":"multiple-choice",
  "text":"![A network: C connects to A; the link between A and B is broken.](media/network-ab-broken-thumb.png)\n\nCan C still send a message to S?",
  ...}]}'
```

- Put the image in the deck's `media/` folder and use a small `-thumb` copy (about 800 px wide).
- Write spaces as `%20`.
- Put the image first and the question after a blank line (`\n\n`), the same as existing decks.
- Write alt text that carries the information the question needs.
- The question's text must still stand on its own (see step 10 in `AGENTS.md`), and the slide
  should show the same picture for the room when the activity is not running.

## What rewrites the paths

`scripts/activity-urls.mjs` holds the shared logic. It finds every `data-activity-options='...'`
attribute and rewrites each relative Markdown target, `](target)`, to an absolute URL for the page
being served:

| Where | Base URL | Result for `media/x.png` in `CSP/First Semester Review/day-2.html` |
|---|---|---|
| Dev server (`npm run dev`) | the address you opened, e.g. `http://127.0.0.1:4173/` | `http://127.0.0.1:4173/CSP/First%20Semester%20Review/media/x.png` |
| Deploy (`scripts/stage-site.mjs`) | `SITE_URL`, default `https://perryhighcs.github.io/Presentations/` | `https://perryhighcs.github.io/Presentations/CSP/First%20Semester%20Review/media/x.png` |

The source files are never changed; the dev server rewrites each response, and staging rewrites
the copy in `.build/site`.

- A target that starts with `/` is read from the site root (the published `Presentations/`
  folder), not the server's origin root.
- Absolute URLs (`https:`, `data:`, any scheme), protocol-relative `//` URLs, and `#anchors` are
  left alone, so older decks with hand-written absolute URLs keep working unchanged.
- Only Markdown link and image targets are rewritten. Other fields that hold URLs, such as a
  video address, are not touched, and neither is HTML such as `<img src>` inside question text.

## The CI check

`node scripts/check-activity-urls.mjs` scans every deck (or the decks given as arguments) and
fails if a relative activity path points to a file that does not exist. It runs in both
workflows, next to the font check. Root-relative (`/...`) targets are not checked, because the
dev and deploy mounts remap the site root.

```sh
node scripts/check-activity-urls.mjs                                # every deck
node scripts/check-activity-urls.mjs "Decks/CSP/First Semester Review/day-2-the-internet.html"
```

## Testing locally

- Restart the dev server after changing `scripts/activity-urls.mjs`; it loads the module once,
  when it starts.
- Dev URLs point at the machine running the server, so images load only in a browser on that
  machine. A student device on the network cannot reach `localhost`. Everyone sees the images
  once the deck is deployed.
- `node scripts/stage-site.mjs` and a look at the deck in `.build/site/` shows the deployed
  URLs; staging prints how many decks it rewrote.
