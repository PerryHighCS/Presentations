// Embedded activities (Resonance and the rest) render their questions on
// another origin, so a relative image path such as `media/net-thumb.png`
// inside `data-activity-options` would resolve against the activity server,
// not the deck. Authors write relative paths; this module turns them into
// absolute URLs for the page being served:
//   - the dev server rewrites against http://<host>/ on every request, so
//     images work in local testing before anything is deployed;
//   - stage-site rewrites against the published site URL at deploy time.
// Only Markdown link and image targets, `](target)`, are rewritten. Absolute
// URLs (any scheme), protocol-relative URLs, and #anchors are left alone.

import fs from 'node:fs/promises';
import path from 'node:path';

export const DEFAULT_SITE_URL = 'https://perryhighcs.github.io/Presentations/';

const OPTIONS_ATTR = /data-activity-options='([^']*)'/g;
const MARKDOWN_TARGET = /\]\(([^)\s\\]+)/g;
const NOT_RELATIVE = /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i;

export function siteUrl() {
  const url = process.env.SITE_URL || DEFAULT_SITE_URL;
  return url.endsWith('/') ? url : `${url}/`;
}

// `CSP/Unit 2/deck.html` -> `<base>CSP/Unit%202/deck.html`
export function pageUrlFor(publicRelativePath, base) {
  const encoded = publicRelativePath.split('/').map(encodeURIComponent).join('/');
  return new URL(encoded, base).href;
}

function resolveTarget(target, pageUrl, base) {
  if (NOT_RELATIVE.test(target)) {
    return null;
  }
  // `/CSP/x.png` means the site root, which is not the origin root on GitHub Pages.
  return target.startsWith('/') ? new URL(target.slice(1), base).href : new URL(target, pageUrl).href;
}

// Every relative Markdown target in the deck's activity options.
export function relativeActivityTargets(html) {
  const targets = [];
  for (const [, options] of html.matchAll(OPTIONS_ATTR)) {
    for (const [, target] of options.matchAll(MARKDOWN_TARGET)) {
      if (!NOT_RELATIVE.test(target)) {
        targets.push(target);
      }
    }
  }
  return targets;
}

export function absolutizeActivityUrls(html, pageUrl, base = siteUrl()) {
  if (!html.includes('data-activity-options=')) {
    return html;
  }
  return html.replace(OPTIONS_ATTR, (attr, options) => {
    const rewritten = options.replace(MARKDOWN_TARGET, (match, target) => {
      const absolute = resolveTarget(target, pageUrl, base);
      return absolute ? `](${absolute}` : match;
    });
    return `data-activity-options='${rewritten}'`;
  });
}

// The source file a relative target points at, for existence checks.
// `deckSourcePath` is the deck's absolute path in the repo; root-relative
// targets are not checked here because mounts remap the site root.
export function sourcePathForTarget(target, deckSourcePath) {
  if (NOT_RELATIVE.test(target) || target.startsWith('/')) {
    return null;
  }
  const clean = decodeURIComponent(target.split(/[?#]/)[0]);
  return path.resolve(path.dirname(deckSourcePath), clean);
}

export async function fileExists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}
