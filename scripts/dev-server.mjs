import fs from 'node:fs';
import fsPromises from 'node:fs/promises';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';

import { buildIndexPages, defaultTitleForFile, isDocumentFile, permalinkHashForFile } from './site-indexes.mjs';
import { absolutizeActivityUrls } from './activity-urls.mjs';
import { isDocumentHtml, markdownSourceFor, renderDocumentFile } from './markdown-pages.mjs';
import { contrastClientScript, contrastProbePath, createDevChecks, devWarningPath } from './dev-checks.mjs';
import { loadManifest, redirectHtml, toRedirectTarget } from './permalink-utils.mjs';
import { completedProjectsForFile, loadProjects } from './project-utils.mjs';
import {
  collectHtmlFiles,
  collectSymlinkAliases,
  createExclusionChecker,
  getNormalizedMounts,
  loadManifestRules,
} from './site-utils.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const port = Number.parseInt(process.env.PORT || '4173', 10);
const host = process.env.HOST || '127.0.0.1';
const liveReloadPath = '/__dev__/live-reload';

const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.gif': 'image/gif',
  '.html': 'text/html; charset=utf-8',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.mp4': 'video/mp4',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webm': 'video/webm',
  '.webp': 'image/webp',
};

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

const liveReloadClientScript = `<script>
(() => {
  if (!window.EventSource) {
    return;
  }

  const source = new EventSource(${JSON.stringify(liveReloadPath)});
  source.addEventListener('message', (event) => {
    if (event.data === 'reload') {
      window.location.reload();
    }
  });
})();
</script>`;

// Document pages (worksheets, trackers, rendered Markdown) also get the
// contrast probe; see scripts/dev-checks.mjs.
function injectContrastProbe(html) {
  return html.includes('</body>') ? html.replace('</body>', `${contrastClientScript}\n</body>`) : `${html}\n${contrastClientScript}`;
}

function injectLiveReload(html) {
  const bodyCloseTag = '</body>';
  if (html.includes(liveReloadClientScript)) {
    return html;
  }
  if (html.includes(bodyCloseTag)) {
    return html.replace(bodyCloseTag, `${liveReloadClientScript}\n${bodyCloseTag}`);
  }
  return `${html}\n${liveReloadClientScript}`;
}

function decodePathname(urlPath) {
  try {
    return decodeURIComponent(urlPath);
  } catch {
    return urlPath;
  }
}

function findMountForPath(pathname, mounts) {
  for (const mount of mounts) {
    if (mount.publicPath === '/') {
      if (pathname.startsWith('/')) {
        return mount;
      }
      continue;
    }
    if (pathname === mount.publicPath || pathname.startsWith(mount.publicPath + '/')) {
      return mount;
    }
  }
  return null;
}

function stripMountPrefix(pathname, mount) {
  if (mount.publicPath === '/') {
    return pathname.replace(/^\/+/, '');
  }
  if (pathname === mount.publicPath) {
    return '';
  }
  return pathname.slice(mount.publicPath.length + 1);
}

function resolvePublicPathToSource(publicPath, mounts) {
  const pathname = publicPath.startsWith('/') ? publicPath : `/${publicPath}`;
  const mount = findMountForPath(pathname, mounts);
  if (!mount) {
    return null;
  }
  const relativePath = stripMountPrefix(pathname, mount);
  return path.join(rootDir, mount.sourcePath, relativePath);
}

// The source behind a public .html path: the file itself, or the Markdown
// document it is generated from.
async function sourceForPublicPath(publicPath, mounts) {
  const sourcePath = resolvePublicPathToSource(publicPath, mounts);
  if (!sourcePath || !sourcePath.toLowerCase().endsWith('.html')) {
    return sourcePath;
  }
  // A symlinked page is not published, so a Markdown document of the same
  // name wins, as it does in staging.
  if ((await exists(sourcePath)) && !(await isSymlink(sourcePath))) {
    return sourcePath;
  }
  return (await markdownSourceFor(sourcePath)) || sourcePath;
}

// Manifest rules apply to a document's Markdown source: a request for a
// `plan.html` generated from `plan.md` is checked as `plan.md`, so an
// `include plan.md` rule allows it and an `exclude plan.md` rule hides it.
async function exclusionPathFor(repoRelative, absolutePath) {
  if (repoRelative.toLowerCase().endsWith('.html') && (!(await exists(absolutePath)) || (await isSymlink(absolutePath)))) {
    const markdownPath = await markdownSourceFor(absolutePath);
    if (markdownPath) {
      return path.posix.join(path.posix.dirname(repoRelative), path.basename(markdownPath));
    }
  }
  return repoRelative;
}

async function isSymlink(filePath) {
  return Boolean((await fsPromises.lstat(filePath).catch(() => null))?.isSymbolicLink());
}

function notFoundSymlink(res, pathname) {
  res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
  res.end(`Not found: ${pathname} is a symlink; open the page it points to.`);
}

async function exists(filePath) {
  try {
    await fsPromises.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function listWatchDirectories(mounts, isExcluded) {
  const directories = new Set();

  async function walk(absoluteDir, repoRelativeDir) {
    if (isExcluded(repoRelativeDir, true)) {
      return;
    }

    directories.add(absoluteDir);

    let entries = [];
    try {
      entries = await fsPromises.readdir(absoluteDir, { withFileTypes: true });
    } catch {
      return;
    }

    for (const entry of entries) {
      if (!entry.isDirectory()) {
        continue;
      }
      const childAbsoluteDir = path.join(absoluteDir, entry.name);
      const childRepoRelativeDir = path.posix.join(repoRelativeDir, entry.name);
      await walk(childAbsoluteDir, childRepoRelativeDir);
    }
  }

  for (const mount of mounts) {
    await walk(path.join(rootDir, mount.sourcePath), mount.sourcePath);
  }

  return directories;
}

async function main() {
  const mounts = getNormalizedMounts();
  const manifestRules = await loadManifestRules(rootDir, { mode: 'dev' });
  const isExcluded = createExclusionChecker(rootDir, manifestRules);
  const liveReloadClients = new Set();
  const devChecks = createDevChecks(rootDir);
  const directoryWatchers = new Map();

  let watcherRefreshPromise = null;
  let reloadTimer = null;

  const broadcastReload = () => {
    for (const client of liveReloadClients) {
      try {
        client.write('data: reload\n\n');
      } catch {
        liveReloadClients.delete(client);
      }
    }
  };

  const refreshWatchers = async () => {
    if (watcherRefreshPromise) {
      return watcherRefreshPromise;
    }

    watcherRefreshPromise = (async () => {
      const nextDirectories = await listWatchDirectories(mounts, isExcluded);

      for (const watchedDir of directoryWatchers.keys()) {
        if (!nextDirectories.has(watchedDir)) {
          directoryWatchers.get(watchedDir)?.close();
          directoryWatchers.delete(watchedDir);
        }
      }

      for (const absoluteDir of nextDirectories) {
        if (directoryWatchers.has(absoluteDir)) {
          continue;
        }

        try {
          const watcher = fs.watch(absoluteDir, () => {
            if (reloadTimer) {
              clearTimeout(reloadTimer);
            }
            reloadTimer = setTimeout(async () => {
              reloadTimer = null;
              await refreshWatchers();
              broadcastReload();
            }, 100);
          });

          watcher.on('error', () => {
            watcher.close();
            directoryWatchers.delete(absoluteDir);
          });

          directoryWatchers.set(absoluteDir, watcher);
        } catch {
          // Ignore directories that cannot be watched.
        }
      }
    })();

    try {
      await watcherRefreshPromise;
    } finally {
      watcherRefreshPromise = null;
    }
  };

  await refreshWatchers();

  const keepAliveInterval = setInterval(() => {
    for (const client of liveReloadClients) {
      try {
        client.write(': keepalive\n\n');
      } catch {
        liveReloadClients.delete(client);
      }
    }
  }, 15000);

  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url || '/', `http://${host}:${port}`);
    let pathname = decodePathname(url.pathname);

    if (pathname === liveReloadPath) {
      res.writeHead(200, {
        'cache-control': 'no-store',
        connection: 'keep-alive',
        'content-type': 'text/event-stream; charset=utf-8',
      });
      res.write(': connected\n\n');
      liveReloadClients.add(res);

      req.on('close', () => {
        liveReloadClients.delete(res);
      });
      return;
    }

    if (pathname === contrastProbePath) {
      res.writeHead(200, { 'cache-control': 'no-store', 'content-type': 'text/javascript; charset=utf-8' });
      res.end(await fsPromises.readFile(path.join(rootDir, 'scripts', 'contrast-probe.js')));
      return;
    }

    if (pathname === devWarningPath && req.method === 'POST') {
      let body = '';
      req.on('data', (chunk) => { body += chunk; });
      req.on('end', () => {
        devChecks.contrastReport(body);
        res.writeHead(204);
        res.end();
      });
      return;
    }

    const permalinkMatch = pathname.match(/^\/p\/([0-9a-z]+)\.html$/i);
    if (permalinkMatch) {
      const manifest = await loadManifest(rootDir);
      const entry = manifest[permalinkMatch[1]];
      if (entry) {
        res.writeHead(200, {
          'cache-control': 'no-store',
          'content-type': 'text/html; charset=utf-8',
        });
        res.end(injectLiveReload(redirectHtml(toRedirectTarget(entry.path))));
      } else {
        res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
        res.end(`Not found: ${pathname}`);
      }
      return;
    }

    const htmlFiles = await collectHtmlFiles(rootDir, manifestRules);
    const indexPages = await buildIndexPages(
      htmlFiles,
      async (publicPath) => {
        const sourcePath = await sourceForPublicPath(publicPath, mounts);
        if (!sourcePath) {
          return publicPath;
        }
        return defaultTitleForFile(sourcePath);
      },
      async (publicPath) => {
        const sourcePath = await sourceForPublicPath(publicPath, mounts);
        if (!sourcePath) {
          return null;
        }
        return permalinkHashForFile(sourcePath);
      },
      {
        projects: await loadProjects(rootDir),
        getCompletedProjectsForPublicPath: async (publicPath) => {
          const sourcePath = await sourceForPublicPath(publicPath, mounts);
          return sourcePath ? completedProjectsForFile(sourcePath) : [];
        },
      },
      async (publicPath) => {
        const sourcePath = await sourceForPublicPath(publicPath, mounts);
        return sourcePath ? isDocumentFile(sourcePath) : false;
      },
      // Only aliases of pages that are themselves indexed, as in the build.
      (await collectSymlinkAliases(rootDir, manifestRules)).aliases.filter((alias) =>
        htmlFiles.includes(alias.targetPublicPath)
      )
    );

    const indexKey =
      pathname === '/'
        ? 'index.html'
        : pathname.endsWith('/')
          ? `${pathname.slice(1)}index.html`
          : pathname.startsWith('/') ? pathname.slice(1) : pathname;

    if (indexPages.has(indexKey)) {
      res.writeHead(200, {
        'cache-control': 'no-store',
        'content-type': 'text/html; charset=utf-8',
      });
      res.end(injectLiveReload(indexPages.get(indexKey)));
      return;
    }

    const mount = findMountForPath(pathname, mounts);
    if (!mount) {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      res.end(`Not found: ${pathname}`);
      return;
    }

    const relativePath = stripMountPrefix(pathname, mount);
    const sourceRepoRelative = relativePath
      ? path.posix.join(mount.sourcePath, relativePath)
      : mount.sourcePath;
    const sourcePath = relativePath
      ? path.join(rootDir, mount.sourcePath, relativePath)
      : path.join(rootDir, mount.sourcePath);
    if (isExcluded(await exclusionPathFor(sourceRepoRelative, sourcePath), pathname.endsWith('/'))) {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      res.end(`Not found: ${pathname}`);
      return;
    }

    let stat = null;
    try {
      stat = await fsPromises.stat(sourcePath);
    } catch {
      stat = null;
    }

    if (stat && stat.isDirectory()) {
      const generatedIndexPath = path.posix.join(pathname, 'index.html').replace(/^\/+/, '');
      if (indexPages.has(generatedIndexPath)) {
        res.writeHead(200, {
          'cache-control': 'no-store',
          'content-type': 'text/html; charset=utf-8',
        });
        res.end(injectLiveReload(indexPages.get(generatedIndexPath)));
        return;
      }
      const htmlIndexPath = path.join(sourcePath, 'index.html');
      if (await exists(htmlIndexPath)) {
        pathname = path.posix.join(pathname, 'index.html');
      } else {
        res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
        res.end(`Directory listing is not available for ${pathname}`);
        return;
      }
    }

    const finalRelativePath = stripMountPrefix(pathname, mount);
    const finalRepoRelative = finalRelativePath
      ? path.posix.join(mount.sourcePath, finalRelativePath)
      : mount.sourcePath;
    const finalSourcePath = path.join(rootDir, mount.sourcePath, finalRelativePath);
    if (isExcluded(await exclusionPathFor(finalRepoRelative, finalSourcePath), false)) {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      res.end(`Not found: ${pathname}`);
      return;
    }
    // A symlinked file is only an index entry that links to its target, and
    // the build publishes nothing at its path, so it 404s here as well. This
    // is checked on the file actually served: a directory's index.html here,
    // and a document's Markdown source below.
    const finalExt = path.extname(finalSourcePath).toLowerCase();
    const finalIsSymlink = await isSymlink(finalSourcePath);
    if (finalIsSymlink && finalExt !== '.html') {
      notFoundSymlink(res, pathname);
      return;
    }

    // Documents: raw Markdown is not published, and `plan.html` is rendered
    // from `plan.md` when no real page has that name.
    if (finalExt === '.md') {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      res.end(`Not found: ${pathname}`);
      return;
    }
    // A symlinked page is skipped by staging, so a real `notes.md` beside a
    // symlinked `notes.html` is what gets published at that URL.
    const markdownPath = finalExt === '.html' && (finalIsSymlink || !(await exists(finalSourcePath)))
      ? await markdownSourceFor(finalSourcePath)
      : null;
    if ((markdownPath && (await isSymlink(markdownPath))) || (finalIsSymlink && !markdownPath)) {
      notFoundSymlink(res, pathname);
      return;
    }
    if (markdownPath) {
      const markdownRepoRelative = path.posix.join(path.posix.dirname(finalRepoRelative), path.basename(markdownPath));
      if (!isExcluded(markdownRepoRelative, false)) {
        try {
          const page = await renderDocumentFile(markdownPath);
          res.writeHead(200, {
            'cache-control': 'no-store',
            'content-type': 'text/html; charset=utf-8',
          });
          res.end(injectLiveReload(injectContrastProbe(page)));
        } catch (error) {
          res.writeHead(500, { 'content-type': 'text/plain; charset=utf-8' });
          res.end(`Could not render ${markdownRepoRelative}: ${error.message}`);
        }
        return;
      }
    }

    try {
      const ext = finalExt;

      if (ext === '.html') {
        // Relative image paths in activity options become absolute URLs on this
        // server, so embedded activities (served from another origin) can load them.
        const devBase = `http://${req.headers.host || `${host}:${port}`}/`;
        const content = absolutizeActivityUrls(
          await fsPromises.readFile(finalSourcePath, 'utf8'),
          new URL(pathname.replace(/^\/+/, ''), devBase).href,
          devBase,
        );
        res.writeHead(200, {
          'cache-control': 'no-store',
          'content-type': 'text/html; charset=utf-8',
        });
        const isDocument = isDocumentHtml(content);
        res.end(injectLiveReload(isDocument ? injectContrastProbe(content) : content));
        devChecks.pageServed(finalSourcePath, { isDocument });
        return;
      }

      const content = await fsPromises.readFile(finalSourcePath);
      res.writeHead(200, {
        'cache-control': 'no-store',
        'content-type': contentTypes[ext] || 'application/octet-stream',
      });
      res.end(content);
    } catch {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      res.end(`Not found: ${pathname}`);
    }
  });

  server.listen(port, host, () => {
    console.log(`Serving preview at http://${host}:${port}`);
  });

  server.on('close', () => {
    clearInterval(keepAliveInterval);
    if (reloadTimer) {
      clearTimeout(reloadTimer);
      reloadTimer = null;
    }
    for (const watcher of directoryWatchers.values()) {
      watcher.close();
    }
    directoryWatchers.clear();
    liveReloadClients.clear();
  });
}

await main();
