#!/usr/bin/env node
// The health check Hannibal runs at the start of every session, and `/setup` at the end. One line per
// check; exit 1 if anything the team needs is missing. It prints no secret: of `.env` it reports only
// whether the database host is local.
//
//   node scripts/doctor.mjs
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const DEV_URL = 'http://wizgrowth.localhost:1355/';
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PLUGIN = 'mattpocock-skills@claude-plugins-official';

const run = (cmd, args) => {
  try {
    return execFileSync(cmd, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  } catch {
    return null;
  }
};

const results = [];
const check = (name, ok, detail, fix) => results.push({ name, ok, detail, fix });

// Tools
const node = process.versions.node;
check(
  'Node 24',
  node.startsWith('24.'),
  `v${node}`,
  'brew install node@24 && brew link --overwrite --force node@24',
);
check(
  'Yarn 1',
  /^1\./.test(run('yarn', ['-v']) ?? ''),
  run('yarn', ['-v']) ?? 'missing',
  'npm install -g yarn@1',
);
const login = run('gh', ['api', 'user', '--jq', '.login']);
check(
  'GitHub sign-in',
  Boolean(login),
  login ?? 'not signed in',
  'run `gh auth login --with-token` in Terminal with the token from the owner',
);
check(
  'Google Chrome',
  fs.existsSync(CHROME),
  fs.existsSync(CHROME) ? 'found' : 'missing',
  'brew install --cask google-chrome',
);
const registry = path.join(os.homedir(), '.claude', 'plugins', 'installed_plugins.json');
const plugins = fs.existsSync(registry) ? JSON.parse(fs.readFileSync(registry, 'utf8')) : {};
check(
  'Matt Pocock skills',
  Boolean((plugins.plugins ?? plugins)[PLUGIN]),
  PLUGIN,
  `claude plugin install ${PLUGIN}`,
);

// Database
const env = fs.existsSync('.env') ? fs.readFileSync('.env', 'utf8') : '';
const uri = env
  .match(/^DATABASE_URI=(.*)$/m)?.[1]
  ?.trim()
  .replace(/^["']|["']$/g, '');
let host = null;
try {
  host = uri ? new URL(uri).hostname : null;
} catch {}
const local = ['127.0.0.1', 'localhost', '::1', '[::1]'].includes(host ?? '');
check(
  '.env points at a local database',
  local,
  host ? `host ${host}` : 'no DATABASE_URI',
  'run /setup',
);
const ready = run('pg_isready', ['-h', '127.0.0.1', '-p', '5432']);
check(
  'Postgres running',
  Boolean(ready),
  ready ? 'accepting connections' : 'not answering',
  'brew services start postgresql@18',
);

// Git
run('git', ['fetch', 'origin', '--quiet']);
const branch = run('git', ['branch', '--show-current']) ?? '?';
const behind = run('git', ['rev-list', '--count', 'main..origin/main']);
const ahead = run('git', ['rev-list', '--count', 'origin/main..main']);
check(
  'main matches origin/main',
  behind === '0' && ahead === '0',
  `main is ${behind ?? '?'} behind and ${ahead ?? '?'} ahead`,
  ahead === '0'
    ? 'git fetch origin main:main (or, on main, git pull --ff-only)'
    : 'stop and tell the owner: local main has commits of its own',
);
const dirty = run('git', ['status', '--porcelain']);
check('Working tree', true, `on ${branch}${dirty ? ', with uncommitted changes' : ', clean'}`, '');

// Dev server
let devOk = false;
try {
  const res = await fetch(DEV_URL, { signal: AbortSignal.timeout(15000) });
  devOk = res.ok;
} catch {}
check(
  'Dev server',
  devOk,
  devOk ? DEV_URL : `${DEV_URL} not answering`,
  'start it: yarn dev (in the background)',
);

for (const r of results) {
  console.log(
    `${r.ok ? '✓' : '✗'} ${r.name}: ${r.detail}${r.ok || !r.fix ? '' : ` (fix: ${r.fix})`}`,
  );
}
process.exit(results.every((r) => r.ok) ? 0 : 1);
