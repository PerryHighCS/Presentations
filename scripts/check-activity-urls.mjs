#!/usr/bin/env node
// Checks that every relative image or link path inside a deck's
// data-activity-options points at a file that exists in the repo.
// Relative paths are rewritten to absolute URLs by the dev server and by
// stage-site (see activity-urls.mjs), so a typo would only show up as a
// broken image inside a live activity. Run in CI next to check-fonts.
//
// Usage: node scripts/check-activity-urls.mjs [Decks/<path>.html ...]

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { fileExists, relativeActivityTargets, sourcePathForTarget } from './activity-urls.mjs';
import { collectDeckFiles } from './permalink-utils.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

async function selectDecks(args) {
  if (args.length) {
    return args.map((arg) => ({ publicPath: arg, absolutePath: path.resolve(rootDir, arg) }));
  }
  return collectDeckFiles(rootDir);
}

const decks = await selectDecks(process.argv.slice(2));
const problems = [];
let checked = 0;

for (const deck of decks) {
  const html = await fs.readFile(deck.absolutePath, 'utf8');
  for (const target of relativeActivityTargets(html)) {
    const source = sourcePathForTarget(target, deck.absolutePath);
    if (!source) {
      continue;
    }
    checked += 1;
    if (!(await fileExists(source))) {
      problems.push(`${deck.publicPath}: activity path "${target}" does not exist (looked for ${path.relative(rootDir, source)})`);
    }
  }
}

if (problems.length) {
  console.error(problems.join('\n'));
  console.error(`\n${problems.length} missing activity file(s).`);
  process.exit(1);
}
console.log(`Activity path check passed: ${checked} relative path(s) in ${decks.length} deck(s).`);
