#!/usr/bin/env node
// Each pattern kind (src/app/components/pattern/) is used in exactly one place on the site: the owner's
// rule since 2026-11-27 (design-system/design-preferences.md, "Pattern uniqueness is site-wide"). A
// page that needs a pattern and finds none free gets a new kind with its own geometry. This fails
// when a kind turns up in a second file.
//
//   node scripts/check-patterns.mjs     (part of `yarn verify`; exit 1 on a reuse)
import fs from 'node:fs';
import path from 'node:path';

const PATTERN_DIR = 'src/app/components/pattern';
const KIND_SOURCE = path.join(PATTERN_DIR, 'geometric-pattern.tsx');

// One shared role drawn by more than one file. Adding to this list is the owner's decision.
const SHARED = {
  // The services hero card: the service-page kit's hero, the hub's growth check and the
  // consultation page's triage card are the same card.
  kagome: [
    'src/app/(frontend)/services/components/kit/hero.tsx',
    'src/app/(frontend)/services/components/growth-check.tsx',
    'src/app/(frontend)/services/marketing-consultation/components/triage-card.tsx',
  ],
};

const union = fs.readFileSync(KIND_SOURCE, 'utf8').match(/export type PatternKind =([^;]+);/);
if (!union) {
  console.error(`Could not find the PatternKind type in ${KIND_SOURCE}.`);
  process.exit(1);
}
const kinds = [...union[1].matchAll(/'([a-z0-9]+)'/g)].map((m) => m[1]);

function sourceFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return full === PATTERN_DIR ? [] : sourceFiles(full);
    return /\.(tsx?|mjs|js)$/.test(entry.name) ? [full] : [];
  });
}

// Comments mention kinds ("a `kagome` medallion behind it"); only code counts.
const stripComments = (text) =>
  text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');
const files = sourceFiles('src').map((file) => [
  file,
  stripComments(fs.readFileSync(file, 'utf8')),
]);

let failed = false;
const unused = [];
for (const kind of kinds) {
  const quoted = new RegExp(`['"]${kind}['"]`);
  const users = files.filter(([, text]) => quoted.test(text)).map(([file]) => file);
  if (users.length === 0) unused.push(kind);
  const allowed = SHARED[kind] ?? [];
  if (users.length > 1 && !users.every((file) => allowed.includes(file))) {
    failed = true;
    console.error(`Pattern "${kind}" is used in ${users.length} places (each kind is used once):`);
    for (const file of users) console.error(`  ${file}`);
  }
}

if (failed) {
  console.error(
    'Give the new place a new pattern kind with its own geometry (signature-geometry.md).',
  );
  process.exit(1);
}
console.log(
  `Patterns: ${kinds.length - unused.length} kinds, each used once.` +
    (unused.length ? ` Not used anywhere yet: ${unused.join(', ')}.` : ''),
);
