#!/usr/bin/env node
// Fills a LOCAL database with five sample blog articles and their placeholder covers, so the blog
// index and an article page have something to show on a laptop. It runs the seed in
// design-system/tools/blog-seed/, which refuses any database host that is not local, keeps uploads in
// ./media (never S3) and sends no revalidation request. Safe to run twice: it stops if the samples exist.
//
//   yarn seed:local
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';

const SOURCE = 'design-system/tools/blog-seed/seed-blog.ts.txt';
const TEMP = '.seed-blog.ts'; // at the root: the seed imports ./src/payload.config

fs.copyFileSync(SOURCE, TEMP);
let result;
try {
  result = spawnSync('yarn', ['-s', 'payload', 'run', `./${TEMP}`], {
    encoding: 'utf8',
    env: {
      ...process.env,
      ISLOCALHOST: 'true',
      NEXT_PUBLIC_SITE_DOMAIN: '',
      REVALIDATION_SECRET: '',
    },
  });
} finally {
  fs.rmSync(TEMP, { force: true });
}

const output = `${result.stdout ?? ''}${result.stderr ?? ''}`;
if (/existing sample posts/.test(output)) {
  console.log('Seed: the sample articles are already there.');
  process.exit(0);
}
process.stdout.write(output);
process.exit(result.status ?? 1);
