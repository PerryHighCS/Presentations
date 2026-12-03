# Presentations
Manageable HTML presentations using the [SyncDeck-Reveal](https://github.com/perryHighCS/Syncdeck-Reveal) library and the
SyncDeck Activity on [ActiveBits](https://bits.mycode.run/manage) to synchronize presentation and activities across
instructor and students.

# Development
Claude has the syncdeck skill to convert notes/pdfs to a base syncdeck presentation in html.

`npm run dev` will start a HMR dev server to allow live editing of the html presentations.

### Images in activity questions
Embedded activities (such as Resonance questions) render on the ActiveBits site, so their images
need absolute URLs. Write them as paths relative to the deck instead, for example
`![alt text](media/diagram-thumb.png)` inside `data-activity-options`. The dev server rewrites
them to local URLs as it serves each deck, and `scripts/stage-site.mjs` rewrites them to the
published site when deploying. `node scripts/check-activity-urls.mjs` (run in CI) fails if a
relative path points to a missing file. Details: [.agent/knowledge/activity-images.md](.agent/knowledge/activity-images.md).

## License
Presentation content in this repository is licensed under
**CC BY-NC 4.0**.

See [LICENSE](LICENSE) for details.

Third-party code and assets (including the `SyncDeck-Reveal` submodule)
may be licensed separately by their respective owners.
