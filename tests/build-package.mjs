// Build a self-contained release package in a temp or isolated directory.
// Repository-only maintainer tool; it is not copied into the installed package.
// Usage: node tests/build-package.mjs [output-parent-dir]

import { constants, copyFileSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

import { packageDirs, packageFiles, verifyTree } from './package-files.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(here, '..');
verifyTree(repoRoot, { source: true });
const outputParent = process.argv[2]
  ? resolve(process.argv[2])
  : mkdtempSync(join(tmpdir(), 'nrp-release-'));
const packageRoot = join(outputParent, 'network-reuse-protocol');

// Read the release version from the canonical body instead of hardcoding it.
const skillText = readFileSync(join(repoRoot, 'SKILL.md'), 'utf8');
const version = (skillText.match(/^\s*version:\s*"([^"]+)"/m) || [])[1] ?? 'unknown';
const revision = skillText.match(/^\s*revision:\s*"([^"]+)"/m)?.[1];
const status = (skillText.match(/^\s*release_status:\s*"([^"]+)"/m) || [])[1] ?? 'unknown';

function sha256(path) {
  return createHash('sha256').update(readFileSync(path)).digest('hex');
}

// Reject junctions and symlinks before creating anything under the destination.
function ensureDirectory(path) {
  const parent = dirname(path);
  if (path !== parent) ensureDirectory(parent);
  const stat = lstatSync(path, { throwIfNoEntry: false });
  if (!stat) mkdirSync(path);
  else if (stat.isSymbolicLink() || !stat.isDirectory()) throw new Error('unsafe output directory: ' + path);
}

ensureDirectory(outputParent);
if (lstatSync(packageRoot, { throwIfNoEntry: false })) {
  throw new Error('refusing to overwrite existing package: ' + packageRoot);
}
// Only clean up a directory this invocation created exclusively.
mkdirSync(packageRoot);
try {
  for (const dir of packageDirs) mkdirSync(join(packageRoot, dir));
  for (const file of packageFiles) {
    copyFileSync(join(repoRoot, file), join(packageRoot, file), constants.COPYFILE_EXCL);
  }
  verifyTree(packageRoot);

  console.log('PASS - ' + status + ' ' + version + (revision ? ' (' + revision + ')' : '') + ' package built');
  console.log('package=' + packageRoot);
  console.log('name=' + basename(packageRoot));
  console.log('files=' + packageFiles.length);
  console.log('SKILL.sha256=' + sha256(join(packageRoot, 'SKILL.md')));
  console.log('LICENSE.sha256=' + sha256(join(packageRoot, 'LICENSE')));
} catch (error) {
  rmSync(packageRoot, { recursive: true, force: true });
  throw error;
}
