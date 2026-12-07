#!/usr/bin/env node
// Checks that a printed worksheet's practice questions match the deck
// activity they copy, so the paper version never drifts from the slides.
//
// A worksheet marks a block of copied questions like this:
//
//   <div class="ws-page" data-practice-source="day-2-the-internet.html"
//        data-practice-key="resonance:18:0">
//     <div class="q mcq-q" data-q="10"><p><span class="num">10.</span>Question text</p>
//       <ul class="mcq" data-opts="Option A|Option B|Option C|Option D"></ul></div>
//     ...
//
// data-practice-source is the deck, relative to the worksheet; data-practice-key
// is the activity's data-activity-instance-key. The check compares the
// questions in order: same count, same text, same options in the same order.
// Text, including any code block, is compared after removing tags,
// Markdown images, code fences with their language, and backticks,
// decoding entities, and collapsing whitespace, so formatting may differ
// (<code> on paper, `code` in the activity) but the words may not.
//
// Usage: node scripts/check-worksheet-sync.mjs [Decks/<path>.html ...]
//
// With no files, every worksheet under Decks/ is checked (CI). With files,
// only the checks that involve them run: a worksheet checks its own practice
// blocks, and a deck checks every worksheet that copies it, so the dev server
// can check just the page it serves.

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { decodeHtmlEntities } from './site-indexes.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

async function walk(dir) {
  const out = [];
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function normalize(text) {
  return decodeHtmlEntities(
    String(text)
      .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
      .replace(/<svg[\s\S]*?<\/svg>/g, ' ')
      .replace(/```[A-Za-z]*/g, ' ')
      .replace(/<\/?(?:p|pre|div|br|li|ul|ol|table|tr|td|th)\b[^>]*>/g, ' ')
      .replace(/<[^>]+>/g, '')
      .replace(/`/g, ''),
  )
    .replace(/\s+/g, ' ')
    .trim();
}

function attr(tag, name) {
  const m = tag.match(new RegExp(`\\s${name}=(["'])([\\s\\S]*?)\\1`));
  return m ? m[2] : null;
}

// Every <div class="ws-page" data-practice-...> block, with its inner HTML up
// to the next ws-page, section, or the end of the file.
function practiceBlocks(html) {
  const blocks = [];
  const re = /<div\b[^>]*\bdata-practice-source=[^>]*>/g;
  let m;
  while ((m = re.exec(html))) {
    const start = m.index + m[0].length;
    const rest = html.slice(start);
    const end = rest.search(/<\/section>|<div\b[^>]*\bdata-practice-source=/);
    blocks.push({
      source: decodeHtmlEntities(attr(m[0], 'data-practice-source') || ''),
      key: attr(m[0], 'data-practice-key'),
      body: end < 0 ? rest : rest.slice(0, end),
    });
  }
  return blocks;
}

function worksheetQuestions(body) {
  const qs = [];
  // The question is everything between the question's <div> and its options
  // list: the prompt and any code block, so code on paper is checked too.
  const re = /<div\b[^>]*\bmcq-q\b[^>]*>([\s\S]*?)<ul\b[^>]*\bdata-opts=(["'])([\s\S]*?)\2/g;
  let m;
  while ((m = re.exec(body))) {
    const text = m[1].replace(/<span class="num">[\s\S]*?<\/span>/, '');
    qs.push({ text: normalize(text), options: m[3].split('|').map(normalize) });
  }
  return qs;
}

function deckQuestions(deckHtml, key) {
  // Quoted attribute values may contain '>' (an activity question about a > 5).
  const sections = deckHtml.match(/<section\b(?:[^>"']|"[^"]*"|'[^']*')*>/g) || [];
  const tag = sections.find((s) => attr(s, 'data-activity-instance-key') === key);
  if (!tag) return null;
  const raw = attr(tag, 'data-activity-options');
  if (!raw) return null;
  const json = JSON.parse(decodeHtmlEntities(raw));
  return (json.questions || [])
    .slice()
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    .filter((q) => Array.isArray(q.options))
    // A deck may number its questions ("**3.** What does..."); the worksheet
    // numbers them in its own <span class="num">, which is stripped above.
    .map((q) => ({
      text: normalize(String(q.text).replace(/^\s*(?:\*\*)?\d+\.(?:\*\*)?\s+/, '')),
      options: q.options.map((o) => normalize(o.text)),
    }));
}

const args = process.argv.slice(2);
const targets = args.map((a) => path.resolve(rootDir, a));
const allFiles = await walk(path.join(rootDir, 'Decks'));
const problems = [];
let checked = 0;

// Worksheet files to read, each with the decks its blocks must copy from to
// be checked (null: every block).
const worksheets = new Map();
if (!targets.length) {
  for (const file of allFiles) worksheets.set(file, null);
} else {
  const targetSet = new Set(targets);
  for (const target of targets) worksheets.set(target, null);
  for (const file of allFiles) {
    if (worksheets.has(file)) continue;
    const html = await fs.readFile(file, 'utf8');
    if (!html.includes('data-practice-source')) continue;
    const sources = practiceBlocks(html).map((block) => path.resolve(path.dirname(file), block.source));
    const copied = sources.filter((source) => targetSet.has(source));
    if (copied.length) worksheets.set(file, new Set(copied));
  }
}

for (const [file, onlyDecks] of worksheets) {
  const html = await fs.readFile(file, 'utf8');
  if (!html.includes('data-practice-source')) continue;
  const rel = path.relative(rootDir, file);
  for (const block of practiceBlocks(html)) {
    if (onlyDecks && !onlyDecks.has(path.resolve(path.dirname(file), block.source))) continue;
    const where = `${rel} (${block.source} ${block.key})`;
    const deckPath = path.resolve(path.dirname(file), block.source);
    let deckHtml;
    try {
      deckHtml = await fs.readFile(deckPath, 'utf8');
    } catch {
      problems.push(`${where}: deck not found`);
      continue;
    }
    let want;
    try {
      want = deckQuestions(deckHtml, block.key);
    } catch (err) {
      problems.push(`${where}: activity options do not parse (${err.message})`);
      continue;
    }
    if (!want) {
      problems.push(`${where}: no activity with that instance key`);
      continue;
    }
    const have = worksheetQuestions(block.body);
    checked += 1;
    if (have.length !== want.length) {
      problems.push(`${where}: worksheet has ${have.length} question(s), deck has ${want.length}`);
    }
    for (let i = 0; i < Math.min(have.length, want.length); i += 1) {
      const n = i + 1;
      if (have[i].text !== want[i].text) {
        problems.push(`${where}: question ${n} text differs\n    worksheet: ${have[i].text}\n    deck:      ${want[i].text}`);
      }
      const a = have[i].options.join(' | ');
      const b = want[i].options.join(' | ');
      if (a !== b) {
        problems.push(`${where}: question ${n} options differ\n    worksheet: ${a}\n    deck:      ${b}`);
      }
    }
  }
}

if (problems.length) {
  console.error(problems.join('\n'));
  console.error(`\n${problems.length} worksheet mismatch(es).`);
  process.exit(1);
}
console.log(`Worksheet sync check passed: ${checked} practice block(s).`);
