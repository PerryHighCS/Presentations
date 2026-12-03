import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { isDocumentHtml } from './markdown-pages.mjs';
import {
  collectDeckFiles,
  computeUniqueHash,
  extractPermalinkHash,
  extractTitle,
  insertPermalinkTag,
  loadManifest,
  saveManifest,
} from './permalink-utils.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

function usageAndExit() {
  console.error(
    'Usage:\n' +
      '  node scripts/generate-permalink.mjs <deck.html> [<deck2.html> ...]\n' +
      '  node scripts/generate-permalink.mjs --all\n' +
      '  node scripts/generate-permalink.mjs --check [<deck.html> ...]'
  );
  process.exit(1);
}

function stemFor(publicPath) {
  return path.posix.basename(publicPath, path.posix.extname(publicPath));
}

// Idempotent: safe to re-run against a deck that already has a permalink.
// Assigns a new hash only when the deck has none yet; otherwise just keeps
// the manifest's cached path/title in sync with the deck's current location.
async function ensurePermalink(deck, manifest) {
  const html = await fs.readFile(deck.absolutePath, 'utf8');
  const existingHash = extractPermalinkHash(html);
  const title = extractTitle(html) || stemFor(deck.publicPath);

  if (existingHash) {
    const entry = manifest[existingHash];
    if (!entry || entry.path !== deck.publicPath || entry.title !== title) {
      manifest[existingHash] = { path: deck.publicPath, title };
      console.log(`Synced manifest for existing permalink ${existingHash} -> ${deck.publicPath}`);
    }
    return;
  }

  const stem = stemFor(deck.publicPath);
  const hash = computeUniqueHash(stem, manifest, { excludePath: deck.publicPath });
  const updatedHtml = insertPermalinkTag(html, hash);
  await fs.writeFile(deck.absolutePath, updatedHtml, 'utf8');
  manifest[hash] = { path: deck.publicPath, title };
  console.log(`Assigned permalink ${hash} -> ${deck.publicPath}`);
}

async function runAdd(targetPaths) {
  const manifest = await loadManifest(rootDir);

  const decks = targetPaths.map((targetPath) => {
    const absolutePath = path.resolve(process.cwd(), targetPath);
    const relFromRoot = path.relative(rootDir, absolutePath).split(path.sep).join('/');
    if (!relFromRoot.startsWith('Decks/')) {
      console.error(`Not a deck under Decks/: ${targetPath}`);
      process.exit(1);
    }
    return { publicPath: relFromRoot.slice('Decks/'.length), absolutePath };
  });

  for (const deck of decks) {
    await ensurePermalink(deck, manifest);
  }

  await saveManifest(rootDir, manifest);
}

async function runAll() {
  const manifest = await loadManifest(rootDir);
  const decks = await collectDeckFiles(rootDir);

  for (const deck of decks) {
    await ensurePermalink(deck, manifest);
  }

  await saveManifest(rootDir, manifest);
}

// --check with files checks just those decks, reading only them and any deck
// the manifest says already owns their hash (CI runs it with no files).
async function runCheckFiles(targetPaths) {
  const manifest = await loadManifest(rootDir);
  const failures = [];
  let checked = 0;

  for (const targetPath of targetPaths) {
    const absolutePath = path.resolve(rootDir, targetPath);
    const rel = path.relative(rootDir, absolutePath).split(path.sep).join('/');
    if (!rel.startsWith('Decks/') || !rel.toLowerCase().endsWith('.html') || path.posix.basename(rel) === 'index.html') continue;
    const publicPath = rel.slice('Decks/'.length);
    let html;
    try {
      html = await fs.readFile(absolutePath, 'utf8');
    } catch {
      failures.push(`Deck not found: ${rel}`);
      continue;
    }
    if (isDocumentHtml(html)) continue; // documents get no permalink
    checked += 1;

    const hash = extractPermalinkHash(html);
    if (!hash) {
      failures.push(`Missing syncdeck-permalink meta tag: ${publicPath}\n    Fix: node scripts/generate-permalink.mjs ${rel}`);
      continue;
    }
    const entry = manifest[hash];
    if (!entry) {
      failures.push(`Deck has permalink "${hash}" but no manifest entry: ${publicPath}\n    Fix: node scripts/generate-permalink.mjs --all`);
      continue;
    }
    if (entry.path === publicPath) continue;
    // The manifest gives this hash to another path: a copy, or a move.
    let ownerHash = null;
    try {
      ownerHash = extractPermalinkHash(await fs.readFile(path.join(rootDir, 'Decks', entry.path), 'utf8'));
    } catch {
      // The other path no longer exists, so this deck was moved there from it.
    }
    if (ownerHash === hash) {
      failures.push(
        `Duplicate permalink hash "${hash}" used by: ${entry.path}, ${publicPath}\n` +
          `    Fix: remove the copied syncdeck-permalink tag from ${publicPath}, then run node scripts/generate-permalink.mjs ${rel}`
      );
    } else {
      failures.push(
        `Manifest entry for "${hash}" points at "${entry.path}" but that deck is now at "${publicPath}"\n` +
          `    Fix: node scripts/generate-permalink.mjs --all`
      );
    }
  }

  if (failures.length) {
    console.error(`Permalink check failed with ${failures.length} issue(s):\n`);
    for (const failure of failures) {
      console.error(`- ${failure}`);
    }
    process.exit(1);
  }
  console.log(`Permalink check passed for ${checked} deck(s).`);
}

async function runCheck() {
  const manifest = await loadManifest(rootDir);
  const decks = await collectDeckFiles(rootDir);
  const failures = [];
  const hashToDecks = new Map();

  for (const deck of decks) {
    const html = await fs.readFile(deck.absolutePath, 'utf8');
    const hash = extractPermalinkHash(html);

    if (!hash) {
      failures.push(
        `Missing syncdeck-permalink meta tag: ${deck.publicPath}\n` +
          `    Fix: node scripts/generate-permalink.mjs Decks/${deck.publicPath}`
      );
      continue;
    }

    if (!hashToDecks.has(hash)) {
      hashToDecks.set(hash, []);
    }
    hashToDecks.get(hash).push(deck.publicPath);

    const entry = manifest[hash];
    if (!entry) {
      failures.push(
        `Deck has permalink "${hash}" but no manifest entry: ${deck.publicPath}\n` +
          `    Fix: node scripts/generate-permalink.mjs --all`
      );
    } else if (entry.path !== deck.publicPath) {
      failures.push(
        `Manifest entry for "${hash}" points at "${entry.path}" but that deck is now at ` +
          `"${deck.publicPath}"\n` +
          `    Fix: node scripts/generate-permalink.mjs --all`
      );
    }
  }

  for (const [hash, paths] of hashToDecks) {
    if (paths.length > 1) {
      failures.push(`Duplicate permalink hash "${hash}" used by: ${paths.join(', ')}`);
    }
  }

  for (const hash of Object.keys(manifest)) {
    const entry = manifest[hash];
    const deckExists = decks.some((deck) => deck.publicPath === entry.path);
    if (!deckExists) {
      failures.push(
        `Manifest entry "${hash}" points at "${entry.path}", which no longer exists.\n` +
          `    Fix: remove the entry from config/permalinks.json if the deck was deleted intentionally.`
      );
    }
  }

  if (failures.length) {
    console.error(`Permalink check failed with ${failures.length} issue(s):\n`);
    for (const failure of failures) {
      console.error(`- ${failure}`);
    }
    process.exit(1);
  }

  console.log(`Permalink check passed for ${decks.length} deck(s).`);
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length === 0) {
    usageAndExit();
  }
  if (args.includes('--check')) {
    const files = args.filter((arg) => arg !== '--check');
    await (files.length ? runCheckFiles(files) : runCheck());
    return;
  }
  if (args.includes('--all')) {
    await runAll();
    return;
  }
  await runAdd(args);
}

await main();
