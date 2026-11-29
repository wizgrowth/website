#!/usr/bin/env node
// DESIGN.md (the repo root) names every design token and says what it is for; tailwind.config.js and
// src/app/(frontend)/global.css hold the values. This fails when the two lists differ: a token added to
// the config without a row in DESIGN.md (nobody knows what it is for), or a row in DESIGN.md for a token
// the config no longer has (a rule nobody can follow).
//
//   node scripts/check-tokens.mjs       (part of `yarn verify`; exit 1 on a difference)
//
// In DESIGN.md's "## Tokens" section, each token is the first cell of a table row, in backticks, spelled
// as a developer types it: colours bare (`primary`, `surface-dark`), the rest as their utility
// (`text-body-md`, `font-serif`, `rounded-lg`, `animate-rise`, `ease-expo`).
import fs from 'node:fs';
import path from 'node:path';

const { default: config } = await import(path.resolve('tailwind.config.js'));
const theme = config.theme.extend;

/** Tailwind's colour names: nested keys joined with "-", DEFAULT dropped. */
function colourNames(obj, prefix = '') {
  return Object.entries(obj).flatMap(([key, value]) => {
    const name = key === 'DEFAULT' ? prefix : prefix ? `${prefix}-${key}` : key;
    return typeof value === 'object' ? colourNames(value, name) : [name];
  });
}

const fromConfig = new Set([
  ...colourNames(theme.colors ?? {}),
  ...Object.keys(theme.fontSize ?? {}).map((k) => `text-${k}`),
  ...Object.keys(theme.fontFamily ?? {}).map((k) => `font-${k}`),
  ...Object.keys(theme.borderRadius ?? {}).map((k) => `rounded-${k}`),
  ...Object.keys(theme.boxShadow ?? {}).map((k) => `shadow-${k}`),
  ...Object.keys(theme.animation ?? {}).map((k) => `animate-${k}`),
  ...Object.keys(theme.transitionTimingFunction ?? {}).map((k) => `ease-${k}`),
]);

const design = fs.readFileSync('DESIGN.md', 'utf8');
const section = design.match(/^## Tokens\b[\s\S]*?(?=^## )/m);
if (!section) {
  console.error('DESIGN.md has no "## Tokens" section.');
  process.exit(1);
}
const documented = new Set(
  section[0]
    .split('\n')
    .filter((line) => line.startsWith('|'))
    .flatMap((line) => [...(line.split('|')[1] ?? '').matchAll(/`([^`]+)`/g)].map((m) => m[1])),
);

const undocumented = [...fromConfig].filter((t) => !documented.has(t)).sort();
const stale = [...documented].filter((t) => !fromConfig.has(t)).sort();

if (undocumented.length || stale.length) {
  if (undocumented.length)
    console.error(
      `In tailwind.config.js but not in DESIGN.md's tokens: ${undocumented.join(', ')}`,
    );
  if (stale.length)
    console.error(`In DESIGN.md's tokens but not in tailwind.config.js: ${stale.join(', ')}`);
  process.exit(1);
}
console.log(`Tokens: all ${fromConfig.size} tokens in tailwind.config.js are named in DESIGN.md.`);
