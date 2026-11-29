#!/usr/bin/env node
// Runs the design audit (design-system/tools/audit-scale.mjs) on every page in the page registry at
// phone, tablet and desktop widths. The audit measures what the browser renders: every text style on
// the type scale, every padding and gap on the spacing scale, with tabs, accordions and dialogs opened.
//
//   node scripts/audit-site.mjs                    starts `next start` on the last build (part of `yarn verify`)
//   node scripts/audit-site.mjs --base http://wizgrowth.localhost:1355 --paths /about/,/work/ --widths 1440
//
// Needs Google Chrome (CHROME=/path/to/chrome elsewhere than the macOS default). Exit 1 if anything is off.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import { parseArgs } from 'node:util';

const { values } = parseArgs({
  options: {
    base: { type: 'string' },
    paths: { type: 'string' },
    widths: { type: 'string', default: '1440,768,390' },
    port: { type: 'string', default: '4100' },
    concurrency: { type: 'string', default: '4' },
  },
});

const registry = fs.readFileSync('src/app/constants/pages.ts', 'utf8');
const paths = values.paths
  ? values.paths.split(',')
  : [...registry.matchAll(/^\s*\{?\s*path: '([^']+)'/gm)].map((m) => m[1]);
const widths = values.widths.split(',');

let server;
let base = values.base;
if (!base) {
  base = `http://localhost:${values.port}`;
  server = spawn('node_modules/.bin/next', ['start', '-p', values.port], { stdio: 'ignore' });
  const deadline = Date.now() + 90_000;
  for (;;) {
    const up = await fetch(base).then(
      (r) => r.ok,
      () => false,
    );
    if (up) break;
    if (Date.now() > deadline) {
      server.kill();
      console.error(`next start did not answer on ${base} within 90s. Run \`yarn build\` first.`);
      process.exit(1);
    }
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
}

function audit(path, width) {
  return new Promise((resolve) => {
    const child = spawn('node', ['design-system/tools/audit-scale.mjs', base, path, width]);
    let out = '';
    child.stdout.on('data', (d) => (out += d));
    child.stderr.on('data', (d) => (out += d));
    child.on('close', (code) => resolve({ path, width, code, out }));
  });
}

const jobs = paths.flatMap((path) => widths.map((width) => [path, width]));
const results = [];
const workers = Array.from({ length: Number(values.concurrency) }, async () => {
  while (jobs.length) {
    const [path, width] = jobs.shift();
    results.push(await audit(path, width));
  }
});
await Promise.all(workers);
server?.kill();

const failed = results.filter((r) => r.code !== 0);
for (const r of failed) console.error(`\n✗ ${r.path} @ ${r.width}px\n${r.out.trim()}`);
console.log(
  `Design audit: ${results.length - failed.length}/${results.length} page widths on the scale` +
    ` (${paths.length} pages × ${widths.join('/')}px).`,
);
process.exit(failed.length ? 1 : 0);
