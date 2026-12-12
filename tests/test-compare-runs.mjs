import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('./compare-runs.mjs', import.meta.url));
const dir = mkdtempSync(join(tmpdir(), 'nrp-pairs-'));
const files = ['before.json', 'after.json'].map(name => join(dir, name));
const a = { id: 'one', promptHash: 'private-marker', fixtureHash: 'f', seconds: 1.5,
  input: 10, cached: 8, output: 4, failedCalls: 1, loaded: true, expectedLoad: true, accepted: true };
const b = { ...a, id: 'two', loaded: false, expectedLoad: false, seconds: 2.5 };

function run(before, after, status = 0) {
  [before, after].forEach((rows, i) => writeFileSync(files[i], JSON.stringify(rows)));
  const p = spawnSync(process.execPath, [script, ...files], { encoding: 'utf8' });
  assert.equal(p.status, status, p.stderr);
  assert.ok(!(p.stdout + p.stderr).includes('private-marker'));
  assert.ok(!(p.stdout + p.stderr).includes(JSON.stringify(dir).slice(1, -1)));
  return JSON.parse(status ? p.stderr : p.stdout);
}

try {
  const result = run([a, b], [b, { ...a, input: 9, seconds: 0.5 }]);
  assert.equal(result.pairs, 2);
  assert.equal(result.gatePassed, true);
  assert.deepEqual(result.before, { seconds: 4, meanSeconds: 2, input: 20, cached: 16,
    uncached: 4, output: 8, total: 28, failedCalls: 2, expectedLoads: 1, hits: 1,
    falsePositives: 0, accepted: 2 });
  assert.deepEqual(result.after, { ...result.before, seconds: 3, meanSeconds: 1.5,
    input: 19, uncached: 3, total: 27 });
  assert.equal(run([{ ...a, accepted: false }], [a]).gatePassed, false);
  assert.equal(run([a], [{ ...a, loaded: false }]).gatePassed, false);
  const extra = run([b], [{ ...b, loaded: true }]);
  assert.equal(extra.after.falsePositives, 1);
  assert.equal(extra.gatePassed, false);
  for (const rows of [[], [a, a], [a, b], [b], [null]]) assert.ok(run([a], rows, 1).error);
  for (const change of [{ promptHash: 'x' }, { fixtureHash: 'y' }, { expectedLoad: false },
    { id: ' ' }, { seconds: -1 }, { loaded: 1 }, { output: undefined }, { cached: 11 },
    { input: 10.1 }, { failedCalls: '0' }]) assert.ok(run([a], [{ ...a, ...change }], 1).error);
  console.log('Paired run comparison tests passed');
} finally {
  rmSync(dir, { recursive: true, force: true });
}
