// node tests/compare-runs.mjs before.json after.json
import { readFileSync } from 'node:fs';

function check(ok, reason) {
  if (!ok) throw new Error(reason);
}

function readGroup(path) {
  let rows;
  try {
    rows = JSON.parse(readFileSync(path, 'utf8').replace(/^\uFEFF/, ''));
  } catch {
    throw new Error('Cannot read JSON');
  }
  check(Array.isArray(rows) && rows.length, 'Expected a nonempty array');
  const index = new Map();
  for (const row of rows) {
    for (const key of ['id', 'promptHash', 'fixtureHash'])
      check(typeof row?.[key] === 'string' && row[key].trim(), 'Invalid ' + key);
    for (const key of ['loaded', 'expectedLoad', 'accepted'])
      check(typeof row[key] === 'boolean', 'Invalid ' + key);
    for (const key of ['input', 'cached', 'output', 'failedCalls'])
      check(Number.isSafeInteger(row[key]) && row[key] >= 0, 'Invalid ' + key);
    check(Number.isFinite(row.seconds) && row.seconds >= 0, 'Invalid seconds');
    check(row.cached <= row.input, 'Cached exceeds input');
    check(!index.has(row.id), 'Duplicate id');
    index.set(row.id, row);
  }
  return index;
}

function summarize(group) {
  const s = { seconds: 0, input: 0, cached: 0, output: 0, failedCalls: 0,
    expectedLoads: 0, hits: 0, falsePositives: 0, accepted: 0 };
  for (const r of group.values()) {
    for (const key of ['seconds', 'input', 'cached', 'output', 'failedCalls']) s[key] += r[key];
    if (r.expectedLoad) s.expectedLoads++;
    if (r.loaded && r.expectedLoad) s.hits++;
    if (r.loaded && !r.expectedLoad) s.falsePositives++;
    if (r.accepted) s.accepted++;
  }
  s.meanSeconds = s.seconds / group.size;
  s.uncached = s.input - s.cached;
  s.total = s.input + s.output;
  check(Number.isFinite(s.seconds) && Number.isSafeInteger(s.total) &&
    Number.isSafeInteger(s.failedCalls), 'Aggregate overflow');
  return s;
}

try {
  check(process.argv.length === 4, 'Expected before.json and after.json');
  const [a, b] = process.argv.slice(2).map(readGroup);
  const pairs = a.size;
  check(pairs === b.size, 'Unpaired groups');
  for (const [id, row] of a) {
    check(b.has(id), 'Unpaired id');
    for (const key of ['promptHash', 'fixtureHash', 'expectedLoad'])
      check(row[key] === b.get(id)[key], 'Mismatch in ' + key);
  }
  const before = summarize(a), after = summarize(b);
  const gatePassed = [before, after].every(s =>
    s.accepted === pairs && s.hits === s.expectedLoads && !s.falsePositives);
  console.log(JSON.stringify({ pairs, before, after, gatePassed }));
} catch (error) {
  console.error(JSON.stringify({ error: error.message }));
  process.exitCode = 1;
}
