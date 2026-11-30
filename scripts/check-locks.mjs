#!/usr/bin/env node
// The locked paths of ARCHITECTURE.md ("Locked paths") change only in the owner's pull requests, and a
// new migration from anyone else only adds (no DROP, RENAME or type change). Run by the `verify`
// workflow on every pull request; the owner's own pull requests pass.
//
//   node scripts/check-locks.mjs --base origin/main --author <github-login>
//
// LOCKED must match the table in ARCHITECTURE.md.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { parseArgs } from 'node:util';

const OWNERS = new Set(['NikhilJosephK']);

// A path ending in "/" locks the whole folder.
const LOCKED = [
  'DESIGN.md',
  'ARCHITECTURE.md',
  'CLAUDE.md',
  'docs/agents/',
  'src/app/components/ui/',
  'src/app/components/pattern/',
  'tailwind.config.js',
  'src/app/(frontend)/global.css',
  'eslint.config.mjs',
  'scripts/',
  'design-system/tools/',
  'vercel.json',
  '.github/',
  '.claude/',
  '.agents/',
  'skills-lock.json',
  '.mcp.json',
  'src/access/',
  'src/collections/Users.ts',
  'src/payload.config.ts',
  'src/app/(payload)/custom.scss',
  'package.json',
  'yarn.lock',
  'next.config.mjs',
  'tsconfig.json',
  'postcss.config.js',
  'components.json',
  '.prettierrc.json',
  '.prettierignore',
  '.gitignore',
  'src/app/icon.svg',
  'src/app/favicon.ico',
  'src/app/apple-icon.png',
  'src/app/opengraph-image.png',
  'public/logo.png',
];

// Locked, except that lines may be added: a new pattern kind adds its name, size and drawing here
// (DESIGN.md, "Patterns"); an existing kind never changes.
const ADDITIVE_ONLY = new Set(['src/app/components/pattern/geometric-pattern.tsx']);

const { values } = parseArgs({
  options: { base: { type: 'string', default: 'origin/main' }, author: { type: 'string' } },
});
if (!values.author) {
  console.error('Usage: node scripts/check-locks.mjs --base origin/main --author <github-login>');
  process.exit(2);
}
if (OWNERS.has(values.author)) {
  console.log(`Locks: ${values.author} is the owner; locked paths may change.`);
  process.exit(0);
}

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
const range = `${values.base}...HEAD`;
const changes = git('diff', '--name-status', '--no-renames', range)
  .split('\n')
  .filter(Boolean)
  .map((line) => {
    const [status, file] = line.split('\t');
    return { status, file };
  });
const numstat = new Map(
  git('diff', '--numstat', '--no-renames', range)
    .split('\n')
    .filter(Boolean)
    .map((line) => {
      const [added, deleted, file] = line.split('\t');
      return [file, { added: Number(added), deleted: Number(deleted) }];
    }),
);

const isLocked = (file) => LOCKED.some((p) => (p.endsWith('/') ? file.startsWith(p) : file === p));
const problems = [];

for (const { status, file } of changes) {
  if (ADDITIVE_ONLY.has(file) && status === 'M' && numstat.get(file)?.deleted === 0) continue;
  if (isLocked(file)) problems.push(`${file}: locked (ARCHITECTURE.md, "Locked paths").`);

  if (file.startsWith('src/migrations/') && file !== 'src/migrations/index.ts') {
    if (status !== 'A') {
      problems.push(`${file}: an existing migration changed; migrations are history.`);
    } else if (file.endsWith('.ts')) {
      const text = fs.readFileSync(file, 'utf8');
      const up = text.slice(text.indexOf('function up'), text.indexOf('function down'));
      if (/\bDROP\b|\bRENAME\b|ALTER\s+COLUMN\s+"?\w+"?\s+(SET\s+DATA\s+)?TYPE\b/i.test(up)) {
        problems.push(
          `${file}: drops, renames or retypes something. Only additive schema changes are open to the team (ARCHITECTURE.md, "The CMS").`,
        );
      }
    }
  }
}

if (problems.length) {
  console.error(`These changes need the owner (${values.author} is not the owner):`);
  for (const problem of problems) console.error(`  ${problem}`);
  process.exit(1);
}
console.log(`Locks: ${changes.length} changed files, none locked; any new migration only adds.`);
