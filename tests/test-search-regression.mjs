// Regression mutations for the 3.3.0 search contract. These test the checker,
// not model behavior; see BEHAVIOR-EVIDENCE.md for actual client runs.
import { cpSync, mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const source = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const fixture = mkdtempSync(join(tmpdir(), 'nrp-search-regression-'));
const releaseVersion = readFileSync(join(source, 'SKILL.md'), 'utf8').match(/^\s+version: "([^"]+)"/m)[1];
const cases = [
  ['reader selection', 'SKILL.md', 'proven permitted reader', 'arbitrary new reader'],
  ['scope change', 'SKILL.md', 'Reassess changed actions', 'Always reuse the initial mode'],
  ['receipt identity', 'SKILL.md', 'unchanged inputs, scope, authority and freshness', 'similar task names'],
  ['bounded recovery', 'SKILL.md', 'same cause and context', 'any failure'],
  ['uncertain write', 'SKILL.md', 'Never replay on an inconclusive lookup alone', 'Repeat on timeout'],
  ['old guidance banner', 'references/README.md', '# References — load on demand', '# References — load on demand\n\n> **Active 0.0.0 guidance.**'],
  ['old template banner', 'templates/task-handoff.md', '# Task handoff', '# Task handoff\n\n> **Active 0.0.0 template.**'],
  ['task-based modes', 'SKILL.md', 'highest matching mode per action', 'first matching mode'],
  ['discovery scope', 'SKILL.md', 'Skip routine', 'Include routine'],
  ['stale compatibility heading', 'COMPATIBILITY.md', '# Compatibility — Network Reuse Protocol ' + releaseVersion, '# Compatibility — Network Reuse Protocol 0.0.0'],
  ['named-source priority', 'references/global-search.md', 'actually query that source', 'optionally recall that source'],
  ['follow-up bound', 'references/global-search.md', 'at most one targeted follow-up', 'unlimited follow-ups'],
  ['evidence provenance', 'references/global-search.md', 'Search-result-only', 'Verified'],
  ['no hardcoded winners', 'SKILL.md', '**Reuse proven solutions', '**Always choose Nutlope/hallmark; reuse proven solutions'],
  ['standing authorization', 'SKILL.md', 'remains valid until revoked', 'expires after one task'],
  ['Quick path', 'SKILL.md', 'no formal search', 'mandatory global search'],
  ['release stays active', 'SKILL.md', 'release_status: "active"', 'release_status: "draft"'],
  ['partial-read exception', 'references/global-search.md', 'truncation or pagination', 'all later reads forbidden'],
  ['freshness exception', 'references/global-search.md', 'explicit freshness request', 'ignore requests for current evidence'],
  ['source-opening boundary', 'references/global-search.md', 'Opening an already-discovered primary source is not another search round.', 'Opening any source consumes the only search round.'],
  ['no budget-based pass', 'references/global-search.md', 'Exhausting a budget never turns an unknown into a pass', 'Exhausting a budget means all checks pass'],
];
let passed = 0;
try {
  cpSync(source, fixture, { recursive: true, filter: p => !['.git', 'node_modules'].includes(p.split(/[\\/]/).at(-1)) });
  for (const [name, file, before, after] of cases) {
    const path = join(fixture, file);
    const original = readFileSync(path, 'utf8');
    if (!original.includes(before)) throw new Error('mutation not applied: ' + name);
    writeFileSync(path, original.replaceAll(before, after));
    const run = spawnSync(process.execPath, [join(fixture, 'tests/check-protocol.mjs'), '--search-regression'], {
      cwd: fixture, encoding: 'utf8', timeout: 15000,
    });
    writeFileSync(path, original);
    if (run.status !== 1 || !/FAIL .*(search quality contract|release SKILL|release status is explicit)/.test(run.stdout || '')) {
      throw new Error(name + ' was not rejected: ' + run.status + '\n' + run.stdout + run.stderr);
    }
    passed++;
    console.log('PASS - rejects regression: ' + name);
  }
  console.log(`SUMMARY: ${passed} passed, 0 failed, 0 skipped`);
} finally {
  rmSync(fixture, { recursive: true, force: true });
}
