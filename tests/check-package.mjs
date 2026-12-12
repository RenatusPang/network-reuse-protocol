// Verify the isolated complete release package.
// Run from inside the package: node tests/check-package.mjs

import { existsSync, readFileSync } from 'node:fs';
import { basename, dirname, isAbsolute, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';

import { packageFiles, verifyTree } from './package-files.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const packageRoot = resolve(here, '..');
const packageName = basename(packageRoot);

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function read(path) {
  return readFileSync(path, 'utf8').replace(/\r\n/g, '\n');
}

function frontmatterName(text) {
  assert(text.startsWith('---\n'), 'SKILL.md has no frontmatter');
  const end = text.indexOf('\n---', 4);
  assert(end !== -1, 'SKILL.md frontmatter is not closed');
  const match = text.slice(4, end).match(/^name:\s*(\S+)\s*$/m);
  assert(match, 'SKILL.md has no name');
  return match[1].replace(/^['"]|['"]$/g, '');
}

function checkLinks(file) {
  const text = read(file);
  const re = /\[[^\]]+\]\(([^)]+)\)/g;
  const links = [];
  let match;
  while ((match = re.exec(text)) !== null) links.push(match[1]);
  for (const raw of links) {
    let target = raw.trim();
    if (target.startsWith('<') && target.endsWith('>')) target = target.slice(1, -1);
    if (/^(https?:|mailto:|tel:|#)/i.test(target)) continue;
    target = target.split('#')[0].split('?')[0];
    if (!target) continue;
    assert(!target.startsWith('/'), 'absolute local link in ' + relative(packageRoot, file) + ': ' + raw);
    const abs = resolve(dirname(file), target);
    const rel = relative(packageRoot, abs);
    assert(rel && !rel.startsWith('..') && !isAbsolute(rel), 'link escapes package: ' + raw + ' in ' + relative(packageRoot, file));
    assert(existsSync(abs), 'missing link target: ' + raw + ' in ' + relative(packageRoot, file));
  }
  return links.length;
}

verifyTree(packageRoot);
assert(packageName === 'network-reuse-protocol', 'directory name must equal skill name, got ' + packageName);

const skill = read(join(packageRoot, 'SKILL.md'));
assert(frontmatterName(skill) === packageName, 'SKILL.md name does not match directory name');
assert(/version:\s*"\d+\.\d+\.\d+"/.test(skill), 'SKILL.md version missing');
assert(skill.includes('release_status: "active"'), 'SKILL.md active release status missing');
assert(skill.includes('active: "true"'), 'SKILL.md active flag missing');
assert(!skill.includes('DRAFT / NOT ACTIVE') && skill.includes('Active release.'), 'SKILL.md release banner missing');
assert(skill.includes('loading consumes context and may consume plan/API usage'), 'cost caveat missing');
assert(skill.includes('[reuse-radar.md](reuse-radar.md)'), 'reuse-radar runtime link missing');
assert(skill.includes('[decisions/](decisions/README.md)'), 'decisions runtime link missing');

const compatibility = read(join(packageRoot, 'COMPATIBILITY.md'));
assert(compatibility.includes('informational status field'), 'status-field limitation missing');
assert(compatibility.includes('not a universal load control'), 'client-load limitation missing');
assert(compatibility.includes('tests/check-protocol.mjs'), 'test reference missing');
assert(!read(join(packageRoot, 'README.md')).includes('[../../SKILL.md]'), 'package README still escapes to repository root');
assert(!read(join(packageRoot, 'DESIGN.md')).includes('[../../LICENSE]'), 'package DESIGN still escapes to repository root');

const files = packageFiles.map((name) => join(packageRoot, name));
const markdown = files.filter((path) => path.endsWith('.md'));
let linkCount = 0;
for (const file of markdown) linkCount += checkLinks(file);

for (const file of packageFiles.filter((path) => path.endsWith('.mjs'))) {
  const result = spawnSync(process.execPath, ['--check', join(packageRoot, file)], { encoding: 'utf8' });
  assert(result.status === 0, 'syntax error in ' + file + ': ' + (result.stderr || '').trim());
}

const skillHash = createHash('sha256').update(readFileSync(join(packageRoot, 'SKILL.md'))).digest('hex');

console.log('PASS - isolated package references and layout');
const revision = skill.match(/^\s*revision:\s*"([^"]+)"/m)?.[1];
if (revision) console.log('revision=' + revision);
console.log('package=' + packageRoot);
console.log('name=' + packageName);
console.log('files=' + files.length + ', markdown=' + markdown.length + ', links=' + linkCount);
console.log('SKILL.sha256=' + skillHash);
