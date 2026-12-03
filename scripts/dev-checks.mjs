// Dev-server checks: the same checks CI runs, reported as warnings in the
// dev server's terminal while you author, instead of only failing CI later.
//
// - When the server sends a page from Decks/, it runs CI's checks on just
//   that page: fonts, activity image paths, permalink and project tags,
//   validate-deck.py when it is a slide deck (activity JSON, slide-number
//   comments), and the worksheet check (a worksheet against the decks it
//   copies, or a deck against every worksheet that copies it). Each check runs
//   once per version of the page (keyed by its modification time), in the
//   background, so pages are never slowed down.
// - Document pages (fillable HTML pages and rendered Markdown) also get the
//   contrast probe (scripts/contrast-probe.js). It measures text contrast in
//   the browser on screen and posts pairs under 7:1 back to the server.
//   Print colors are checked by CI (.agent/tools/contrast_check.py).
//
// Each page version prints a start line naming its checks and a summary line
// with the count and time. Details print only for failures, and a warning is
// not repeated until it changes; "fixed" prints when one goes away.
import fsPromises from 'node:fs/promises';
import path from 'node:path';
import { execFile } from 'node:child_process';

export const contrastProbePath = '/__dev__/contrast-probe.js';
export const devWarningPath = '/__dev__/warning';
const MIN_CONTRAST = 7;

const color = (code) => (text) => (process.stdout.isTTY ? `\x1b[${code}m${text}\x1b[0m` : text);
const yellow = color(33);
const dim = color(2);
const seconds = (start) => `${((Date.now() - start) / 1000).toFixed(1)}s`;

export function createDevChecks(rootDir) {
  const checked = new Map();   // repo-relative page -> mtime last checked
  const lastOutput = new Map(); // check + page -> last warning text

  // Prints a warning when it is new or has changed, and "fixed" when an earlier
  // warning goes away. Returns true when the check failed.
  function report(key, label, text) {
    const previous = lastOutput.get(key) || '';
    lastOutput.set(key, text);
    if (previous !== text) {
      if (!text) {
        console.log(`[check] ${label}: fixed`);
      } else {
        console.warn(yellow(`[check] ${label}`));
        for (const line of text.split('\n')) console.warn(yellow(`    ${line}`));
      }
    }
    return Boolean(text);
  }

  // Runs a command and resolves to true when it failed. clean() picks the
  // warning text out of a failing command's output.
  function run(command, args, key, label, clean = (out) => out.trim()) {
    return new Promise((resolve) => {
      execFile(command, args, { cwd: rootDir }, (error, stdout, stderr) => {
        if (error && error.code === 'ENOENT') {
          console.warn(yellow(`[check] ${command} not found; skipping ${label}`));
          resolve(false);
          return;
        }
        // Exit 0 means the check passed; clear any earlier warning.
        resolve(report(key, label, error ? clean(`${stdout}${stderr}`) : ''));
      });
    });
  }

  const node = (script, args, key, label) => run(process.execPath, [path.join(rootDir, 'scripts', script), ...args], key, label);

  // validate-deck.py prints an OK line per passing check; keep only the problems.
  const validator = path.join(rootDir, '.agent', 'skills', 'vendor', 'syncdeck', 'scripts', 'validate-deck.py');
  const validatorProblems = (out) => out.split('\n').filter((line) => line.trim() && !line.startsWith('OK')).join('\n').trim();

  // isDocument: the page is a document (worksheet, tracker), not a slide deck.
  async function pageServed(sourcePath, { isDocument = false } = {}) {
    const repoRelative = path.relative(rootDir, sourcePath).split(path.sep).join('/');
    if (!repoRelative.startsWith('Decks/') || !repoRelative.endsWith('.html')) return;
    let mtime;
    try {
      mtime = (await fsPromises.stat(sourcePath)).mtimeMs;
    } catch {
      return;
    }
    if (checked.get(repoRelative) === mtime) return;
    checked.set(repoRelative, mtime);

    const checks = [
      ['fonts', () => node('check-fonts.mjs', [repoRelative], `fonts:${repoRelative}`, `fonts, ${repoRelative}`)],
      ['activity paths', () => node('check-activity-urls.mjs', [repoRelative], `activity:${repoRelative}`, `activity image paths, ${repoRelative}`)],
    ];
    if (!isDocument) {
      checks.push(['validate-deck', () => run('python3', [validator, repoRelative], `validate:${repoRelative}`, `validate-deck.py, ${repoRelative}`, validatorProblems)]);
    }
    checks.push(
      ['worksheets', () => node('check-worksheet-sync.mjs', [repoRelative], `worksheets:${repoRelative}`, `worksheets match their decks, ${repoRelative}`)],
      ['permalinks', () => node('generate-permalink.mjs', ['--check', repoRelative], `permalinks:${repoRelative}`, `permalink tag, ${repoRelative}`)],
      ['projects', () => node('project-status.mjs', ['--check', repoRelative], `projects:${repoRelative}`, `project tags, ${repoRelative}`)],
    );

    const start = Date.now();
    console.log(dim(`[check] ${repoRelative}: running ${checks.length} checks (${checks.map(([name]) => name).join(', ')})${isDocument ? '; contrast runs in the browser' : ''}`));
    const results = await Promise.all(checks.map(([, check]) => check()));
    const failed = checks.filter((_, i) => results[i]).map(([name]) => name);
    if (failed.length) {
      console.warn(yellow(`[check] ${repoRelative}: ${failed.length} of ${checks.length} checks failed in ${seconds(start)}: ${failed.join(', ')}. Details print when a warning is new or changes.`));
    } else {
      console.log(dim(`[check] ${repoRelative}: all ${checks.length} checks passed in ${seconds(start)}`));
    }
  }

  // POST body from the contrast probe: { page, pairs: [[label, { ratio, text }], ...] }.
  function contrastReport(body) {
    let data;
    try {
      data = JSON.parse(body);
    } catch {
      return;
    }
    const pairs = data.pairs || [];
    const low = pairs.filter(([, v]) => v.ratio < MIN_CONTRAST);
    const text = low.map(([label, v]) => `${v.ratio}:1  ${label}  "${v.text}"`).join('\n');
    const key = `contrast:${data.page}`;
    const firstResult = !lastOutput.has(key);
    report(key, `contrast under ${MIN_CONTRAST}:1, ${data.page}`, text);
    if (firstResult && !text) console.log(dim(`[check] ${data.page}: contrast passed (${pairs.length} color pairs at ${MIN_CONTRAST}:1 or better)`));
  }

  return { pageServed, contrastReport };
}

// Script tags added to document pages: the probe, then a runner that measures
// once the page has settled and posts the result.
export const contrastClientScript = `<script src="${contrastProbePath}"></script>
<script>
window.addEventListener('load', () => setTimeout(() => {
  if (!window.__contrastPairs) return;
  const pairs = window.__contrastPairs();
  const low = pairs.filter(([, v]) => v.ratio < ${MIN_CONTRAST});
  if (low.length) console.warn('Text under ${MIN_CONTRAST}:1 contrast', low);
  fetch(${JSON.stringify(devWarningPath)}, { method: 'POST', body: JSON.stringify({ page: decodeURIComponent(location.pathname), pairs }) }).catch(() => {});
}, 600));
</script>`;
