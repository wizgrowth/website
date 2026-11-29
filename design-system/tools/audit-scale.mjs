#!/usr/bin/env node
// Audits a rendered page against the Claude design system's type scale and spacing scale.
// See design-system/claude-system.md ("Auditing a page"). It measures what the browser actually renders:
// every visible text element's size, weight, line-height, tracking and face, and every padding and gap.
// It clicks through every tab and opens every accordion item first, so hidden panes are measured too; on the
// contact page it also steps the booking form through its error, calendar and time-slot states, and it opens the site's
// enquiry dialog (error state, optional details) and the academy's lead sheet (error state), empty, so nothing is sent.
//
//   npm i --no-save puppeteer-core                      (not a project dependency)
//   node design-system/tools/audit-scale.mjs http://localhost:3000 / 1440
//   node design-system/tools/audit-scale.mjs http://localhost:3000 /about/ 390
//
// Env: CHROME=/path/to/chrome (default: macOS Google Chrome). Exit code 1 if anything is off the scale.
import puppeteer from 'puppeteer-core';

const [BASE = 'http://localhost:3000', PATH = '/', WIDTH = '1440'] = process.argv.slice(2);
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

// [name, size px, weight, line-height ratio, letter-spacing px, serif?]
const SCALE = [
  ['display-xl', 64, 400, 1.05, -1.5, true],
  ['display-lg', 48, 400, 1.1, -1, true],
  ['display-md', 36, 400, 1.15, -0.5, true],
  ['display-sm', 28, 400, 1.2, -0.3, true],
  ['title-lg', 22, 500, 1.3, 0, false],
  ['title-md', 18, 500, 1.4, 0, false],
  ['title-sm', 16, 500, 1.4, 0, false],
  ['body-md', 16, 400, 1.55, 0, false],
  ['body-sm', 14, 400, 1.55, 0, false],
  ['caption', 13, 500, 1.4, 0, false],
  ['caption-uppercase', 12, 500, 1.4, 1.5, false],
  ['button', 14, 500, 1.0, 0, false],
  ['nav-link', 14, 500, 1.4, 0, false],
  // phone steps of the display sizes (below 768px): 64 to 32, 48 to 36, 36 to 28
  ['display-xl (phone)', 32, 400, 1.05, -1.5, true],
  ['display-lg (phone)', 36, 400, 1.1, -1, true],
  ['display-md (phone)', 28, 400, 1.15, -0.5, true],
];
// the wordmark is a logo: the one text outside the scale (matched in lower case: it is written "WizGrowth")
const IGNORE_TEXT = new Set(['wizgrowth']);
const SPACING = new Set([0, 1, 2, 4, 8, 12, 14, 16, 20, 24, 32, 48, 64, 96]); // 1, 2: borders; 14 and 10: the input and tab paddings
const ALLOWED_EXTRA = new Set([10]);

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
const page = await browser.newPage();
await page.setViewport({ width: +WIDTH, height: 900 });
await page.goto(BASE + PATH, { waitUntil: 'networkidle2', timeout: 120000 });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// One snapshot per tab state (every tab list x every tab), plus the page as loaded.
const snapshots = [];
const measure = () =>
  page.evaluate(
    (SCALE_, IGNORE_, SPACING_, EXTRA_) => {
      const visible = (el) => {
        const r = el.getBoundingClientRect();
        const c = getComputedStyle(el);
        return (
          r.width > 0 &&
          r.height > 0 &&
          c.visibility !== 'hidden' &&
          c.display !== 'none' &&
          c.opacity !== '0'
        );
      };
      const text = [];
      const spacing = [];
      for (const el of document.querySelectorAll('body *')) {
        if (['SCRIPT', 'STYLE', 'NOSCRIPT', 'svg', 'path'].includes(el.tagName)) continue;
        if (el.closest('nextjs-portal, [data-nextjs-toast], [data-next-badge-root]')) continue;
        if (!visible(el)) continue;
        const own = [...el.childNodes].filter((n) => n.nodeType === 3 && n.textContent.trim());
        const c = getComputedStyle(el);
        if (own.length) {
          const label = el.textContent.trim().slice(0, 30);
          if (IGNORE_.includes(label.toLowerCase())) continue;
          const size = parseFloat(c.fontSize);
          const lh = c.lineHeight === 'normal' ? 1.2 : parseFloat(c.lineHeight) / size;
          const ls = c.letterSpacing === 'normal' ? 0 : parseFloat(c.letterSpacing);
          const weight = +c.fontWeight;
          const serif = /Newsreader/.test(c.fontFamily);
          const match = SCALE_.find(
            ([, s, w, l, t, f]) =>
              Math.abs(size - s) < 0.6 &&
              weight === w &&
              Math.abs(lh - l) < 0.03 &&
              Math.abs(ls - t) < 0.25 &&
              serif === f,
          );
          text.push({
            ok: !!match,
            key: `${size}px/${weight}/lh ${Math.round(lh * 100) / 100}/ls ${Math.round(ls * 100) / 100}/${serif ? 'serif' : 'sans'}`,
            tag: el.tagName.toLowerCase(),
            label,
          });
        }
        if (el.closest('[aria-hidden=true]')) continue; // decoration (patterns, connectors) is geometry, not layout
        for (const prop of [
          'paddingTop',
          'paddingRight',
          'paddingBottom',
          'paddingLeft',
          'rowGap',
          'columnGap',
        ]) {
          const v = Math.round(parseFloat(c[prop]) * 10) / 10;
          if (v > 0 && !SPACING_.includes(v) && !EXTRA_.includes(v))
            spacing.push(
              `${prop}=${v}px  ${el.tagName.toLowerCase()}  "${el.textContent.trim().slice(0, 20)}"`,
            );
        }
      }
      return { text, spacing };
    },
    SCALE,
    [...IGNORE_TEXT],
    [...SPACING],
    [...ALLOWED_EXTRA],
  );

snapshots.push(await measure());
const lists = await page.$$('[role=tablist]');
for (let li = 0; li < lists.length; li++) {
  const count = await page.evaluate(
    (i) => document.querySelectorAll('[role=tablist]')[i].querySelectorAll('[role=tab]').length,
    li,
  );
  for (let ti = 0; ti < count; ti++) {
    await page.evaluate(
      (i, t) =>
        document
          .querySelectorAll('[role=tablist]')
          [i].querySelectorAll('[role=tab]')
          [t].scrollIntoView({ block: 'center' }),
      li,
      ti,
    );
    const handle = (await page.$$('[role=tablist]'))[li];
    const tab = (await handle.$$('[role=tab]'))[ti];
    await tab.click();
    await wait(700);
    snapshots.push(await measure());
  }
}
// accordions: open every item in turn
const triggers = await page.$$('button[aria-expanded]');
for (const t of triggers) {
  const inMenu = await t.evaluate((e) => !!e.closest('header, [role=dialog]'));
  if (inMenu) continue;
  await t.evaluate((e) => e.scrollIntoView({ block: 'center' }));
  await t.click().catch(() => {});
  await wait(400);
}
snapshots.push(await measure());

// the contact page's booking form: its error state, then the calendar and the time slots (nothing is sent: it stops
// before "Confirm", so no booking is written)
if (await page.$('#booking-name')) {
  const submit = () =>
    page.evaluate(() =>
      [...document.querySelectorAll('main button')]
        .find((b) => b.textContent.trim() === 'Choose a date and time')
        ?.click(),
    );
  await submit();
  await wait(300);
  snapshots.push(await measure());
  await page.type('#booking-name', 'Test User');
  await page.type('#booking-email', 'test@example.com');
  await submit();
  await wait(400);
  snapshots.push(await measure()); // the calendar
  await page.evaluate(() => document.querySelector('button[name="day"]:not([disabled])')?.click());
  await wait(400);
  await page.evaluate(() =>
    document.querySelector('[role="group"][aria-label="Available times"] button')?.click(),
  );
  await wait(300);
  snapshots.push(await measure()); // the time slots, one chosen, "Confirm" showing
}

// the header's menus: hover each dropdown trigger (desktop), or open the phone sheet and every accordion item
if (+WIDTH >= 768) {
  const menuTriggers = await page.$$('header nav button[aria-expanded]');
  for (const t of menuTriggers) {
    await t.hover();
    await wait(700);
    snapshots.push(await measure());
  }
  await page.mouse.move(5, 600);
} else {
  const menuButton = await page.$('header button[aria-label="Open menu"]');
  if (menuButton) {
    await menuButton.click();
    await wait(600);
    const items = await page.$$('[role=dialog] button[aria-expanded]');
    for (const item of items) {
      await item.click();
      await wait(500);
      snapshots.push(await measure());
    }
  }
}

// the dialogs: the site's enquiry (opened from the header's "Let's talk"; on a phone from the menu sheet) in its error
// state and with its optional details open, and the academy's lead sheet in its error state. Both are submitted empty,
// so nothing is sent and no window opens.
async function clickByText(root, pattern) {
  return page.evaluate(
    (rootSelector, source) => {
      const re = new RegExp(source, 'i');
      const scope = document.querySelector(rootSelector) ?? document;
      const el = [...scope.querySelectorAll('a, button')].find(
        (e) => re.test(e.textContent || '') && e.getBoundingClientRect().width > 0,
      );
      if (!el) return false;
      el.click();
      return true;
    },
    root,
    pattern.source,
  );
}
async function dialogStates(name, firstError) {
  await wait(700);
  snapshots.push(await measure()); // open
  if (firstError) {
    await page.evaluate((label) => {
      const el = [...document.querySelectorAll('[role=dialog] button[type=submit]')].find((b) =>
        (b.textContent || '').includes(label),
      );
      el?.click();
    }, firstError);
    await wait(500);
    snapshots.push(await measure()); // every error showing
  }
  return name;
}
{
  let opened = false;
  if (+WIDTH >= 768) opened = await clickByText('header', /let.s talk/);
  else {
    const menuButton = await page.$('header button[aria-label="Open menu"]');
    if (menuButton) {
      await menuButton.click();
      await wait(700);
      opened = await clickByText('[role=dialog]', /let.s talk/);
    }
  }
  if (opened) {
    await dialogStates('enquiry', 'Send on WhatsApp');
    if (await clickByText('[role=dialog]', /add more detail/)) {
      await wait(500);
      snapshots.push(await measure()); // the optional details
    }
    await page.keyboard.press('Escape');
    await wait(500);
  }
  if (await page.$('[data-lead-open]')) {
    await page.evaluate(() =>
      document.querySelector('[data-lead-open]').scrollIntoView({ block: 'center' }),
    );
    await page.evaluate(() => document.querySelector('[data-lead-open]').click());
    await dialogStates('academy', 'Continue on WhatsApp');
    await page.keyboard.press('Escape');
    await wait(500);
  }
}

const bad = new Map();
const badSpacing = new Set();
let total = 0;
for (const s of snapshots) {
  for (const t of s.text) {
    total++;
    if (!t.ok) bad.set(`${t.key}  <${t.tag}> "${t.label}"`, true);
  }
  for (const x of s.spacing) badSpacing.add(x);
}
console.log(`${PATH} @ ${WIDTH}px: ${snapshots.length} states, ${total} text measurements`);
console.log(
  bad.size
    ? `\nOFF-SCALE TEXT (${bad.size}):\n  ${[...bad.keys()].join('\n  ')}`
    : '\nText: every visible style is a design-system token.',
);
console.log(
  badSpacing.size
    ? `\nOFF-SCALE SPACING (${badSpacing.size}):\n  ${[...badSpacing].join('\n  ')}`
    : '\nSpacing: every padding and gap is on the scale.',
);
await browser.close();
process.exit(bad.size || badSpacing.size ? 1 : 0);
