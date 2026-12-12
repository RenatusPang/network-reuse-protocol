import { lstatSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

export const packageFiles = [
  'SKILL.md',
  'README.md',
  'DESIGN.md',
  'COMPATIBILITY.md',
  'reuse-radar.md',
  'LICENSE',
  'CHANGELOG.md',
  'decisions/README.md',
  'decisions/2026-11-03-keep-3.1.0-active.md',
  'decisions/2026-11-03-promote-3.2.0.md',
  'decisions/2026-11-04-promote-3.3.0.md',
  'records/README.md',
  'references/README.md',
  'references/blocked-and-unexecutable.md',
  'references/global-search.md',
  'references/evidence-and-scoring.md',
  'references/resource-inventory.md',
  'references/cost-control.md',
  'references/multi-agent-handoff.md',
  'references/security-governance.md',
  'references/validation.md',
  'references/knowledge-retention.md',
  'templates/README.md',
  'templates/task-handoff.md',
  'templates/resource-inventory.md',
  'templates/cost-ledger.md',
  'templates/validation-report.md',
  'templates/reuse-radar.md',
  'templates/decision-record.md',
  'templates/task-record.md',
  'tests/check-protocol.mjs',
  'tests/check-package.mjs',
  'tests/package-files.mjs',
  'tests/test-package-boundary.mjs',
  'tests/test-rollback-pin.mjs',
  'tests/compare-runs.mjs',
  'tests/test-compare-runs.mjs',
  'tests/test-cases.md',
  'tests/acceptance-criteria.md',
  'tests/test-missing-git.mjs',
  'tests/test-search-regression.mjs',
  'tests/TEST-REPORT.md',
  'tests/BEHAVIOR-EVIDENCE.md'
];

// Check each directory before looking at its children. Source trees may contain
// private files. Only inspect the listed paths there, even for validation.
export const packageDirs = [...new Set(packageFiles.filter((file) => file.includes('/'))
  .map((file) => file.split('/')[0]))];

export function verifyTree(root, { source = false } = {}) {
  const allowed = new Set([...packageDirs, ...packageFiles]);
  for (const name of ['', ...packageDirs, ...packageFiles]) {
    const path = join(root, name);
    const stat = lstatSync(path, { throwIfNoEntry: false });
    if (!stat) throw new Error('missing package files: ' + name);
    if (stat.isSymbolicLink()) throw new Error('linked package path: ' + path);
    if (!name || packageDirs.includes(name)) {
      if (!stat.isDirectory()) throw new Error('expected directory: ' + path);
      if (source) continue;
      for (const entry of readdirSync(path)) {
        const child = name ? name + '/' + entry : entry;
        if (!allowed.has(child)) throw new Error('unexpected package entry: ' + child);
      }
    } else if (!stat.isFile() || stat.nlink !== 1) {
      throw new Error('expected regular unlinked file: ' + path);
    }
  }
}
