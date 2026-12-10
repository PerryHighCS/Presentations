import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { buildIndexPages, defaultTitleForFile, isDocumentFile, permalinkHashForFile } from './site-indexes.mjs';
import { completedProjectsForFile, loadProjects } from './project-utils.mjs';
import { collectSymlinkAliases, createExclusionChecker, loadManifestRules } from './site-utils.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const siteDir = path.resolve(rootDir, process.argv[2] || '.build/site');

function isHidden(relPath) {
  return relPath.split('/').some((part) => part.startsWith('.'));
}

async function collectHtmlFiles(baseDir, relativeDir = '') {
  const dir = path.join(baseDir, relativeDir);
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const htmlFiles = [];

  for (const entry of entries) {
    const rel = relativeDir ? path.posix.join(relativeDir, entry.name) : entry.name;
    if (isHidden(rel)) {
      continue;
    }
    const absolute = path.join(baseDir, rel);
    if (entry.isDirectory()) {
      htmlFiles.push(...await collectHtmlFiles(baseDir, rel));
      continue;
    }
    if (entry.isFile() && rel.toLowerCase().endsWith('.html') && path.posix.basename(rel) !== 'index.html') {
      htmlFiles.push(rel);
    }
  }

  return htmlFiles;
}

async function main() {
  const manifestRules = await loadManifestRules(rootDir, { mode: 'index' });
  const isExcludedFromIndex = createExclusionChecker(rootDir, manifestRules);
  const htmlFiles = (await collectHtmlFiles(siteDir))
    .filter((relPath) => !isExcludedFromIndex(relPath, false));

  // Symlinked pages in the source are listed in their folder's index and
  // link to the target, which must have been staged and indexed itself.
  const publishRules = await loadManifestRules(rootDir, { mode: 'publish' });
  const { aliases: allAliases, problems } = await collectSymlinkAliases(rootDir, publishRules);
  for (const problem of problems) {
    console.warn(`Skipping symlink ${problem}`);
  }
  const indexed = new Set(htmlFiles);
  const aliases = allAliases.filter(
    (alias) => indexed.has(alias.targetPublicPath) && !isExcludedFromIndex(alias.publicRelativePath, false)
  );
  const pages = await buildIndexPages(
    htmlFiles,
    async (publicPath) => defaultTitleForFile(path.join(siteDir, publicPath)),
    async (publicPath) => permalinkHashForFile(path.join(siteDir, publicPath)),
    {
      projects: await loadProjects(rootDir),
      getCompletedProjectsForPublicPath: async (publicPath) => completedProjectsForFile(path.join(siteDir, publicPath)),
    },
    async (publicPath) => isDocumentFile(path.join(siteDir, publicPath)),
    aliases
  );

  for (const [relativePath, html] of pages) {
    const outputPath = path.join(siteDir, relativePath);
    await fs.mkdir(path.dirname(outputPath), { recursive: true });
    await fs.writeFile(outputPath, html + '\n', 'utf8');
  }

  const folderCount = [...pages.keys()].filter((item) => item !== 'index.html').length;
  console.log(`Generated root index.html with ${htmlFiles.length} link(s) and ${aliases.length} symlink alias(es).`);
  console.log(`Generated ${folderCount} folder index.html file(s).`);
}

await main();
