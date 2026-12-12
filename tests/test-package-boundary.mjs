// Exercise the real builder when available, and the checker even after unpacking.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, lstatSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { packageDirs, packageFiles, verifyTree } from './package-files.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const builder = 'tests/build-package.mjs';
const hasBuilder = lstatSync(join(root, builder), { throwIfNoEntry: false })?.isFile();
verifyTree(root, { source: hasBuilder === true });
const temp = mkdtempSync(join(tmpdir(), 'nrp-boundary-'));
const pkg = join(temp, 'network-reuse-protocol');
const src = hasBuilder ? join(temp, 'fixture') : pkg;

function run(script, args, expectedError) {
  const result = spawnSync(process.execPath, [script, ...args], { cwd: temp, encoding: 'utf8' });
  if (result.error) throw result.error;
  if (expectedError) {
    assert.equal(result.status, 1, result.stdout);
    assert.match(result.stderr, expectedError);
  } else assert.equal(result.status, 0, result.stderr);
}

try {
  mkdirSync(src);
  for (const dir of packageDirs) mkdirSync(join(src, dir));
  for (const file of packageFiles) copyFileSync(join(root, file), join(src, file));
  const note = 'records/local-note.txt';
  const required = 'references/blocked-and-unexecutable.md';
  const build = (out, error) => run(join(src, builder), [out], error);
  const check = (error) => run(join(pkg, 'tests/check-package.mjs'), [], error);
  if (hasBuilder) {
    copyFileSync(join(root, builder), join(src, builder));
    writeFileSync(join(src, note), 'private fixture');
    build(temp);
    assert(!existsSync(join(pkg, note)));
    build(temp, /refusing to overwrite existing package/);
    const alias = join(temp, 'alias');
    symlinkSync(src, alias, 'junction');
    build(join(alias, 'out'), /unsafe output directory/);
    assert(!existsSync(join(src, 'out')));
    rmSync(join(src, required));
    build(temp, /missing package files: references\/blocked-and-unexecutable.md/);
    copyFileSync(join(pkg, required), join(src, required));
    rmSync(join(src, 'records'), { recursive: true });
    symlinkSync(join(pkg, 'records'), join(src, 'records'), 'junction');
    build(temp, /linked package path/);
  }
  check();
  writeFileSync(join(pkg, note), 'contamination');
  check(/unexpected package entry: records\/local-note.txt/);
  rmSync(join(pkg, note));
  rmSync(join(pkg, required));
  check(/missing package files: references\/blocked-and-unexecutable.md/);
  copyFileSync(join(root, required), join(pkg, required));
  rmSync(join(pkg, 'records'), { recursive: true });
  symlinkSync(join(pkg, 'templates'), join(pkg, 'records'), 'junction');
  check(/linked package path/);
  console.log('PASS - isolated package boundary (' + (hasBuilder ? 'builder and checker' : 'checker') + ')');
} finally {
  rmSync(temp, { recursive: true, force: true });
}
