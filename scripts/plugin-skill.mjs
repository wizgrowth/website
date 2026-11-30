#!/usr/bin/env node
// Prints an installed plugin skill's instructions, so an agent can run a skill that only a person may
// start with a slash command. Matt Pocock's to-spec, to-tickets and implement are marked that way;
// the owner chose to have Hannibal and Murdock run them without the marketer typing anything
// (2026-11-30). The agent reads what this prints and follows it exactly as if `/<skill>` had been typed.
//
//   node scripts/plugin-skill.mjs to-spec
//   node scripts/plugin-skill.mjs implement mattpocock-skills@claude-plugins-official
//
// It reads the install location Claude Code records in ~/.claude/plugins/installed_plugins.json, so it
// always prints the installed version. If the plugin renames a skill or Claude Code moves that file,
// it stops with a message saying what to fix.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const [skill, plugin = 'mattpocock-skills@claude-plugins-official'] = process.argv.slice(2);
if (!skill) {
  console.error('Usage: node scripts/plugin-skill.mjs <skill-name> [plugin@marketplace]');
  process.exit(2);
}

const fail = (message) => {
  console.error(
    `${message}\nThis needs the owner: tell the marketer "needs the owner's approval: plugin-skill.mjs cannot load ${skill}".`,
  );
  process.exit(1);
};

const registry = path.join(os.homedir(), '.claude', 'plugins', 'installed_plugins.json');
if (!fs.existsSync(registry)) fail(`No ${registry}: is the plugin installed? Run /setup.`);
const installed = JSON.parse(fs.readFileSync(registry, 'utf8'));
const entries = (installed.plugins ?? installed)[plugin];
if (!Array.isArray(entries) || entries.length === 0)
  fail(`${plugin} is not installed. Run /setup.`);
const latest = [...entries].sort((a, b) =>
  String(b.lastUpdated ?? '').localeCompare(String(a.lastUpdated ?? '')),
)[0];

function find(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.name === skill && fs.existsSync(path.join(full, 'SKILL.md'))) return full;
    const deeper = find(full);
    if (deeper) return deeper;
  }
  return null;
}

const folder = fs.existsSync(latest.installPath) ? find(latest.installPath) : null;
if (!folder)
  fail(`No skill "${skill}" in ${plugin} ${latest.version ?? ''} (${latest.installPath}).`);

const others = fs.readdirSync(folder).filter((name) => name !== 'SKILL.md');
console.log(
  `Loaded "${skill}" from ${plugin} ${latest.version ?? ''}. Follow it exactly as if the user had typed /${skill}.` +
    (others.length ? ` Files it refers to are in ${folder}: ${others.join(', ')}.` : ''),
);
console.log('');
console.log(fs.readFileSync(path.join(folder, 'SKILL.md'), 'utf8'));
