import fs from 'node:fs/promises';
import path from 'node:path';

import { siteMounts } from '../config/site-map.mjs';

export const manifestName = '.pages-manifest';

export const defaultDirExcludes = new Set([
  '.git',
  '.github',
  '.devcontainer',
  '.vscode',
  '.agent',
  '.claude',
  '.build',
  'build',
  '_site',
  'node_modules',
]);

export const defaultFileExcludes = new Set([
  'AGENTS.md',
  'CLAUDE.md',
  'README.md',
  'LICENSE',
  'LICENSE.md',
  '.gitignore',
  '.gitattributes',
  '.gitmodules',
  '.editorconfig',
  'CODEOWNERS',
]);

function toPosix(value) {
  return value.split(path.sep).join('/');
}

function trimLeadingSlash(value) {
  return value.replace(/^\/+/, '');
}

function trimTrailingSlash(value) {
  return value.replace(/\/+$/, '');
}

export function normalizeMount(mount) {
  const publicPath = '/' + trimLeadingSlash(trimTrailingSlash(mount.publicPath || ''));
  const sourcePath = trimTrailingSlash(toPosix(mount.sourcePath || ''));
  return {
    publicPath,
    sourcePath,
    markdownPages: Boolean(mount.markdownPages),
  };
}

export function getNormalizedMounts() {
  return siteMounts.map(normalizeMount);
}

export function publicPathToSegments(publicPath) {
  return trimLeadingSlash(trimTrailingSlash(publicPath)).split('/').filter(Boolean);
}

export function pathIsWithin(relPosix, base) {
  return base === '.' || relPosix === base || relPosix.startsWith(base + '/');
}

export function includeAllows(relPosix, isDir, rule) {
  const rulePath = rule.path;
  if (rule.isDir) {
    if (relPosix === rulePath || relPosix.startsWith(rulePath + '/')) {
      return true;
    }
    if (isDir && rulePath.startsWith(relPosix + '/')) {
      return true;
    }
    return false;
  }
  if (relPosix === rulePath) {
    return true;
  }
  if (isDir && rulePath.startsWith(relPosix + '/')) {
    return true;
  }
  return false;
}

export async function loadManifestRules(rootDir, options = {}) {
  const mode = ['dev', 'index', 'publish'].includes(options.mode) ? options.mode : 'publish';
  const manifestPaths = [];

  async function walk(dir) {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      const absolutePath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (defaultDirExcludes.has(entry.name)) {
          continue;
        }
        await walk(absolutePath);
        continue;
      }
      if (entry.isFile() && entry.name === manifestName) {
        manifestPaths.push(absolutePath);
      }
    }
  }

  await walk(rootDir);

  const rules = [];
  for (const manifestPath of manifestPaths.sort()) {
    const manifestBase = toPosix(path.relative(rootDir, path.dirname(manifestPath))) || '.';
    const entry = {
      base: manifestBase,
      manifest: toPosix(path.relative(rootDir, manifestPath)),
      includes: [],
      excludes: [],
    };
    const content = await fs.readFile(manifestPath, 'utf8');
    for (const [index, rawLine] of content.split(/\r?\n/).entries()) {
      const lineNumber = index + 1;
      const line = rawLine.trim();
      if (!line || line.startsWith('#')) {
        continue;
      }
      let directive = null;
      if (line.startsWith('include-dev ')) {
        directive = 'include-dev';
      } else if (line.startsWith('exclude-dev ')) {
        directive = 'exclude-dev';
      } else if (line.startsWith('include-publish ')) {
        directive = 'include-publish';
      } else if (line.startsWith('exclude-publish ')) {
        directive = 'exclude-publish';
      } else if (line.startsWith('include-index ')) {
        directive = 'include-index';
      } else if (line.startsWith('exclude-index ')) {
        directive = 'exclude-index';
      } else if (line.startsWith('include ')) {
        directive = 'include';
      } else if (line.startsWith('exclude ')) {
        directive = 'exclude';
      } else {
        throw new Error(`Unsupported directive in ${manifestPath}: line ${lineNumber}: ${rawLine}`);
      }
      const value = line.slice(directive.length + 1).trim();
      if (!value) {
        throw new Error(`Empty ${directive} rule in ${manifestPath}: line ${lineNumber}`);
      }
      const isDir = value.endsWith('/');
      let normalized = isDir ? value.slice(0, -1) : value;
      if (normalized.startsWith('./')) {
        normalized = normalized.slice(2);
      }
      if (!normalized) {
        throw new Error(`Invalid ${directive} rule in ${manifestPath}: line ${lineNumber}`);
      }
      const joined = manifestBase !== '.' ? path.posix.join(manifestBase, normalized) : normalized;
      const isDevOnly = directive.endsWith('-dev');
      const isIndexOnly = directive.endsWith('-index');
      const isPublishOnly = directive.endsWith('-publish');
      if (isDevOnly && mode !== 'dev') {
        continue;
      }
      if (isIndexOnly && mode !== 'index') {
        continue;
      }
      if (isPublishOnly && mode !== 'publish') {
        continue;
      }
      const targetKey = directive.startsWith('include') ? 'includes' : 'excludes';
      entry[targetKey].push({
        path: joined,
        isDir,
        lineNumber,
      });
    }
    rules.push(entry);
  }

  return rules;
}

export function createExclusionChecker(rootDir, manifestRules) {
  // Markdown is only published from mounts that render it as documents.
  const markdownRoots = getNormalizedMounts()
    .filter((mount) => mount.markdownPages)
    .map((mount) => mount.sourcePath);

  return function isExcluded(relPath, isDir) {
    const relPosix = typeof relPath === 'string' ? relPath : toPosix(relPath);
    const parts = relPosix.split('/').filter(Boolean);

    if (parts.some((part) => defaultDirExcludes.has(part))) {
      return true;
    }
    if (
      !isDir &&
      relPosix.toLowerCase().endsWith('.md') &&
      !markdownRoots.some((root) => pathIsWithin(relPosix, root))
    ) {
      return true;
    }
    if (defaultFileExcludes.has(path.posix.basename(relPosix))) {
      return true;
    }
    if (path.posix.basename(relPosix) === manifestName) {
      return true;
    }

    for (const manifestRule of manifestRules) {
      if (!pathIsWithin(relPosix, manifestRule.base)) {
        continue;
      }

      if (
        manifestRule.includes.length > 0 &&
        !manifestRule.includes.some((rule) => includeAllows(relPosix, isDir, rule))
      ) {
        return true;
      }

      for (const rule of manifestRule.excludes) {
        const rulePath = rule.path;
        if (rule.isDir) {
          if (relPosix === rulePath || relPosix.startsWith(rulePath + '/')) {
            return true;
          }
        } else if (relPosix === rulePath) {
          return true;
        }
      }
    }

    return false;
  };
}

export async function walkMountedFiles(rootDir, manifestRules, onFile) {
  const mounts = getNormalizedMounts();
  const isExcluded = createExclusionChecker(rootDir, manifestRules);

  for (const mount of mounts) {
    const sourceRoot = path.join(rootDir, mount.sourcePath);
    const publicSegments = publicPathToSegments(mount.publicPath);

    async function walk(relativeDir = '') {
      const absoluteDir = path.join(sourceRoot, relativeDir);
      const entries = await fs.readdir(absoluteDir, { withFileTypes: true });
      for (const entry of entries) {
        const sourceRelative = relativeDir ? path.posix.join(relativeDir, entry.name) : entry.name;
        const sourceRepoRelative = toPosix(path.join(mount.sourcePath, sourceRelative));
        const publicRelative = publicSegments.length
          ? path.posix.join(...publicSegments, sourceRelative)
          : sourceRelative;

        if (entry.isDirectory()) {
          if (isExcluded(sourceRepoRelative, true)) {
            continue;
          }
          await walk(sourceRelative);
          continue;
        }

        if (!entry.isFile()) {
          continue;
        }
        if (isExcluded(sourceRepoRelative, false)) {
          continue;
        }

        await onFile({
          mount,
          sourceAbsolutePath: path.join(sourceRoot, sourceRelative),
          sourceRepoRelative,
          publicRelativePath: publicRelative,
        });
      }
    }

    await walk();
  }
}

// Public .html paths of every page, including the pages that Markdown
// documents will be published as.
export async function collectHtmlFiles(rootDir, manifestRules) {
  const htmlFiles = new Set();
  await walkMountedFiles(rootDir, manifestRules, async (file) => {
    const lower = file.publicRelativePath.toLowerCase();
    if (lower.endsWith('.html')) {
      htmlFiles.add(file.publicRelativePath);
    } else if (lower.endsWith('.md')) {
      htmlFiles.add(file.publicRelativePath.replace(/\.md$/i, '.html'));
    }
  });
  return [...htmlFiles].sort((a, b) => a.localeCompare(b));
}

// True when any segment of a posix path starts with a dot, the rule the site
// indexes use to leave hidden files and folders out.
export function isHiddenPath(relPath) {
  return relPath.split('/').some((part) => part.startsWith('.'));
}

// Symlinked files under a mount are not published (walkMountedFiles skips
// them). Instead each one becomes an alias: its folder's index lists it, and
// the link goes to the target's own public URL, so the target's relative
// CSS, image, and script paths keep working. Returns
// { aliases: [{ publicRelativePath, targetPublicPath }], problems: [string] }.
export async function collectSymlinkAliases(rootDir, manifestRules) {
  const mounts = getNormalizedMounts();
  const isExcluded = createExclusionChecker(rootDir, manifestRules);
  const aliases = [];
  const problems = [];

  const realMounts = [];
  for (const mount of mounts) {
    try {
      realMounts.push({
        mount,
        realRoot: await fs.realpath(path.join(rootDir, mount.sourcePath)),
        publicSegments: publicPathToSegments(mount.publicPath),
      });
    } catch {
      // A missing mount (such as an uninitialised submodule) has no aliases.
    }
  }

  function toPublicPath(realTarget) {
    for (const { mount, realRoot, publicSegments } of realMounts) {
      const rel = path.relative(realRoot, realTarget);
      if (!rel || rel.startsWith('..') || path.isAbsolute(rel)) {
        continue;
      }
      const relPosix = toPosix(rel);
      const repoRelative = toPosix(path.join(mount.sourcePath, relPosix));
      if (isExcluded(repoRelative, false)) {
        return { excluded: true };
      }
      let publicPath = publicSegments.length
        ? path.posix.join(...publicSegments, relPosix)
        : relPosix;
      if (publicPath.toLowerCase().endsWith('.md')) {
        publicPath = publicPath.replace(/\.md$/i, '.html');
      }
      return { publicPath };
    }
    return null;
  }

  for (const { mount, realRoot, publicSegments } of realMounts) {
    async function walk(relativeDir = '') {
      const entries = await fs.readdir(path.join(realRoot, relativeDir), { withFileTypes: true });
      for (const entry of entries) {
        const sourceRelative = relativeDir ? path.posix.join(relativeDir, entry.name) : entry.name;
        const sourceRepoRelative = toPosix(path.join(mount.sourcePath, sourceRelative));

        if (entry.isDirectory()) {
          if (!isExcluded(sourceRepoRelative, true)) {
            await walk(sourceRelative);
          }
          continue;
        }
        if (!entry.isSymbolicLink() || isExcluded(sourceRepoRelative, false)) {
          continue;
        }

        const linkPath = path.join(realRoot, sourceRelative);
        let realTarget;
        let stat;
        try {
          realTarget = await fs.realpath(linkPath);
          stat = await fs.stat(realTarget);
        } catch {
          problems.push(`${sourceRepoRelative}: broken symlink`);
          continue;
        }
        if (!stat.isFile()) {
          problems.push(`${sourceRepoRelative}: only symlinks to files are supported`);
          continue;
        }
        const mapped = toPublicPath(realTarget);
        if (!mapped) {
          problems.push(`${sourceRepoRelative}: target is outside the published folders`);
          continue;
        }
        if (mapped.excluded) {
          problems.push(`${sourceRepoRelative}: target is excluded from the site`);
          continue;
        }

        let publicRelativePath = publicSegments.length
          ? path.posix.join(...publicSegments, sourceRelative)
          : sourceRelative;
        if (publicRelativePath.toLowerCase().endsWith('.md')) {
          publicRelativePath = publicRelativePath.replace(/\.md$/i, '.html');
        }
        if (
          !publicRelativePath.toLowerCase().endsWith('.html') ||
          !mapped.publicPath.toLowerCase().endsWith('.html') ||
          path.posix.basename(mapped.publicPath).toLowerCase() === 'index.html'
        ) {
          // Only pages that link to listed pages appear in indexes; other
          // symlinked files are ignored, and a folder's index.html is never
          // listed as a page.
          continue;
        }
        if (isHiddenPath(publicRelativePath) || isHiddenPath(mapped.publicPath)) {
          // Indexes never list anything under a dot-folder, so an alias there,
          // or one pointing into one, would expose a hidden folder.
          continue;
        }
        aliases.push({ publicRelativePath, targetPublicPath: mapped.publicPath });
      }
    }
    await walk();
  }

  aliases.sort((a, b) => a.publicRelativePath.localeCompare(b.publicRelativePath));
  return { aliases, problems };
}
