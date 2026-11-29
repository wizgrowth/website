#!/usr/bin/env node
// Every static page must be in the page registry (src/app/constants/pages.ts), and every registry
// entry must have a page. The registry feeds the sitemap, /llms.txt, the menus and the footer, so a
// page missing from it is a page search engines and AI crawlers never hear about.
//
//   node scripts/check-pages.mjs        (part of `yarn verify`; exit 1 on a mismatch)
import fs from 'node:fs';
import path from 'node:path';

const ROOT = 'src/app/(frontend)';
const REGISTRY = 'src/app/constants/pages.ts';

/** The address of a page.tsx, or null for dynamic routes (blog articles, the catch-all 404). */
function routeOf(file) {
  const segments = path
    .dirname(path.relative(ROOT, file))
    .split(path.sep)
    .filter((s) => s !== '.');
  if (segments.some((s) => s.startsWith('['))) return null;
  // Route groups "(x)" and private folders "_x" are not part of the address.
  const parts = segments.filter((s) => !/^\(.*\)$/.test(s) && !s.startsWith('_'));
  return parts.length ? `/${parts.join('/')}/` : '/';
}

function pageFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return pageFiles(full);
    return entry.name === 'page.tsx' ? [full] : [];
  });
}

const routes = new Set(pageFiles(ROOT).map(routeOf).filter(Boolean));
const registered = new Set(
  [...fs.readFileSync(REGISTRY, 'utf8').matchAll(/^\s*\{?\s*path: '([^']+)'/gm)].map((m) => m[1]),
);

const missing = [...routes].filter((route) => !registered.has(route)).sort();
const orphaned = [...registered].filter((route) => !routes.has(route)).sort();

if (missing.length || orphaned.length) {
  for (const route of missing) console.error(`Page ${route} has no entry in ${REGISTRY}.`);
  for (const route of orphaned) console.error(`${REGISTRY} lists ${route}, which has no page.`);
  process.exit(1);
}
console.log(`Pages: all ${routes.size} static pages are in the registry.`);
