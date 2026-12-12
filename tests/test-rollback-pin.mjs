// node tests/test-rollback-pin.mjs (full local Git checkout, no network)
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const version = readFileSync(join(root, 'SKILL.md'), 'utf8').match(/^ +supersedes: *["']?([\d.]+)/m)?.[1];
const tag = 'v' + version;
const temp = mkdtempSync(join(tmpdir(), 'nrp-pin-'));
const origin = join(temp, 'origin.git');
const work = join(temp, 'work');
const env = { ...process.env };
for (const key of Object.keys(env)) if (/^GIT_/i.test(key)) delete env[key];
Object.assign(env, { GIT_ALLOW_PROTOCOL: 'file', GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: join(temp, 'empty-config') });

function git(cwd, ...args) {
  return execFileSync('git', args, { cwd, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
}

function verify(status, localCheck) {
  const result = spawnSync(process.execPath, ['tests/check-protocol.mjs'], { cwd: work, env, encoding: 'utf8' });
  const output = result.stdout + result.stderr;
  assert.equal(result.status, status, output);
  assert.match(output, /PASS \d+ - remote main is independently verified/);
  assert.match(output, localCheck);
  assert.match(output, new RegExp('SUMMARY: [0-9]+ passed, ' + status + ' failed, 0 skipped'));
}

try {
  git(temp, 'clone', '--bare', '--no-hardlinks', root, origin);
  git(origin, 'update-ref', 'refs/heads/main', 'HEAD');
  git(origin, 'symbolic-ref', 'HEAD', 'refs/heads/main');
  git(temp, 'clone', '--no-checkout', '--no-hardlinks', origin, work);
  cpSync(root, work, { recursive: true, filter: path => !['.git', 'node_modules'].includes(basename(path)) });
  verify(0, /PASS \d+ - local Git and rollback tag are consistent/);
  console.log('PASS - reviewed annotated rollback tag ' + tag);

  // Both copies agree on a genuine main ancestor, but it predates the release.
  const wrong = git(work, 'rev-parse', tag + '^');
  git(work, 'merge-base', '--is-ancestor', wrong, 'origin/main');
  git(origin, '-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.invalid',
    'tag', '-f', '-a', tag, wrong, '-m', 'Wrong rollback target');
  git(work, 'fetch', 'origin', '+refs/tags/' + tag + ':refs/tags/' + tag);
  verify(1, /FAIL \d+ - local Git and rollback tag are consistent :: .* rollback commit mismatch:/);
  console.log('PASS - identical local and remote annotated tags on wrong main ancestor rejected: ' + wrong);
} finally {
  rmSync(temp, { recursive: true, force: true });
}
