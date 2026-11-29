# Architecture (history)

> **Superseded on 2026-11-30 by [ARCHITECTURE.md](../ARCHITECTURE.md) at the repo root**, which holds the current rules. This file is kept as the record of how the structure was worked out during the migration; where the two disagree, ARCHITECTURE.md is right.

This is the shape of the Zoona website repo (`~/Documents/zoona-website`), which is the reference for how a page in this company's Next.js sites is laid out, and it is also how this repo started (April 2025): **one root layout renders the header, `<main>{children}</main>` and the footer; `page.tsx` only composes sections; sections live in `_<page>/components/sections/`; shared UI lives in `src/app/components/<name>/`.**

The home page is on this shape. Every other page should move to it.

## Stack

- Next.js 16 App Router, React 19, TypeScript.
- Tailwind CSS 3.4 (`tailwind.config.js`), `class-variance-authority` for variants, `tailwind-merge` via `cn()` in `src/lib/utils.ts`.
- Fonts through `next/font/google` (self-hosted at build time). Images through `next/image`.
- Payload CMS for SEO fields and the blog. Pages are static with `export const revalidate = 3600`.

## The shape

```
src/app/
  (frontend)/                         THE NEW SITE. Its own root layout.
    layout.tsx                        <html>, <body> with the font variables, Header, <main>{children}</main>, Footer, WhatsApp button, enquiry provider + dialog, tag manager, analytics
    page.tsx                          the home page: metadata, structured data, the sections in order. Nothing else.
    [...missing]/page.tsx  not-found.tsx    every unknown URL lands on the catch-all, which calls notFound(); the 404 page renders inside this layout, with the header and footer. There is no `src/app/not-found.tsx`: without the catch-all, an unknown URL would get Next's bare default 404 (no layout), so keep the catch-all
    academy/                          the hub and three course pages, in the services' shape (layout.tsx, page.tsx, constants/, lib/, components/, one folder per course): the hand-off look; see pages/academy.md
    blog/                             the index and the articles, in the services' shape (layout.tsx, page.tsx, constants/, lib/, components/, [slug]/): the journal's own design; see pages/blog.md
    about/  contact/  work/           page.tsx constants/ components/{index.ts, sections/} (contact also has lib/ and a client booking form): the second-page shape, on the home page's tokens
    services/                         the services hub and its seven pages (see "A section with its own look" below)
      layout.tsx page.tsx constants/hub.ts components/ lib/service-seo.ts
      <slug>/                         seo, ai-search-visibility, demand-generation, ... each: page.tsx constants/ components/
    global.css                        the Tailwind entry (@tailwind directives + shadcn variables). Imported by the layout.
    _homepage/                        private folder (underscore = not a route): everything the home page owns
      components/
        index.ts                      re-exports the sections (what page.tsx imports)
        sections/                     one file per section, in page order, + index.ts
        goal-switcher.tsx ...         widgets used by the sections
      constants/faqs.ts               data the page and its structured data share
  components/                         SHARED UI for the new site: one folder per component
    ui/                               THE SHADCN LAYER (the Claude design system): button, card, badge, input, textarea, label, checkbox, radio-group, tabs, accordion, separator, navigation-menu, sheet, dialog, collapsible, breadcrumb, calendar. One file each, themed once. See claude-system.md
    header/                           header.tsx, constants.ts, desktop/desktop-nav.tsx (NavigationMenu), mobile/mobile-nav.tsx (Sheet + Accordion)
    footer/                           footer.tsx, social-links.tsx, photo-credits.tsx
    button/                           whatsapp-button/ (the floating button; the old ButtonLink was deleted with the 404 page's redesign)
    band/ page-hero/ faq-list/ contact-band/   shared page parts: bands and editorial header, the hero composition, the FAQ list, the coral close
    pattern/                          the signature pattern kinds and the medallion
    enquiry/                          the enquiry feature: provider, dialog, link, form logic
    fonts/fonts.ts                    the two next/font definitions
    reveal/reveal.tsx                 client: fades a block up when it scrolls into view
    scripts/                          tag manager + noscript, schema.tsx (JSON-LD)
    wg/                               site constants, structured data, CMS data readers (blog, services)
  constants/                          pages.ts (THE PAGE REGISTRY: sitemap, llms.txt, menus, footer), contact.ts, site-metadata.ts
  (payload)/                          the CMS admin (not ours to restructure)
src/lib/                              utils.ts (cn), get-meta.ts (metadata helper used by every page), revalidate.ts
scripts/                              check-pages, check-patterns, audit-site (all run by `yarn verify`)
tailwind.config.js                    all design tokens
design-system/                        these docs
```

`(frontend)` and `(payload)` are **route groups**: the brackets keep them out of the URL. Each has its own root layout, so a visit from the site to the CMS admin is a full page load. (There used to be a third, `(legacy)`, for pages not migrated yet; it was deleted with the blog on 2026-11-26.)

### Rules

| Rule | Why |
|------|-----|
| **The root layout owns the chrome.** `<Header />`, `<main>{children}</main>`, `<Footer />`, fonts, global CSS, providers, tag manager. A page never renders them. | Same as Zoona and this repo's first commits. A page cannot forget or duplicate the chrome. |
| **`page.tsx` only composes.** Metadata (`generateMetadata`), structured data, then `<Hero /> <Faq /> ...`. No fonts, no providers, no layout markup. | One file shows the whole page at a glance. |
| **A page's sections live in `_<page>/components/sections/`**, one component per file named for what it is (`Hero`, `Faq`), with an `index.ts` at the `sections/` level and another at the `components/` level. The page imports from `./_<page>/components`. Page widgets (tabs, demos) sit next to `sections/`. | Zoona's layout (`_homepage/components/sections/*.tsx`). The leading underscore keeps the folder out of routing. |
| **A second page** (`/pricing`) is a plain folder with the same insides: `pricing/page.tsx`, `pricing/components/{index.ts, sections/}`, `pricing/constants/`. No underscore needed. | Zoona's `pricing/`. |
| **Data that the page and its structured data both use** goes in `_<page>/constants/` (or `<route>/constants/`). | The schema can never drift from the visible text. |
| **Shared UI is `src/app/components/<name>/<name>.tsx`**, one folder per component, a sub-folder for variants (`header/desktop/`, `header/mobile/`). Import by path: `@/app/components/header/header`. | Zoona's layout. Easy to find, easy to delete. |
| **Primitives are `src/app/components/ui/<name>.tsx`** (shadcn, flat, one file per component). Pages, sections and features import **only from these files**, never from `@radix-ui/*`, and a primitive is never rebuilt by hand. A new one is added with `npx shadcn@latest add <name>` and then themed in its file. `components.json` points `ui` here, so the CLI writes to the right place; **after every CLI run, check `tailwind.config.js`** (the CLI reformats it and drops the opening quote of font names that contain spaces) and run prettier on the new files. | One place to theme, one place to read. Keeps Radix out of pages and the App Router shape untouched (`ui/` files with hooks carry `'use client'`; the server components that import them stay server). |
| **Barrels (`index.ts`) are allowed** at `components/sections/`, `_<page>/components/` and a component folder with several exports (`button/`), where everything exported is used together. | Matches Zoona. Do not make a barrel over a folder of unrelated client components. |
| **Every static page has one entry in `src/app/constants/pages.ts`** (path, name, menu, llms.txt note). The sitemap, `/llms.txt`, the header, the phone menu and the footer read it; `yarn check:pages` fails when a page folder has no entry. | A new page used to need four hand edits, and one was always missed. |
| Constants shared by several components (`contact.ts`, `pages.ts`) go in `src/app/constants/`. Constants only one component uses live beside it (`header/constants.ts`). | Zoona's `header/constants.ts` and `src/app/constants/`. |
| Use the `@/` alias for `src/`. Use relative imports only inside the same component or page folder. | Stable paths when files move. |
| **Never import from another route's `_page/` folder.** If a second route needs a widget, move it to `src/app/components/`. | Do not copy components between pages. |

### A section with its own look: `services/` (and `academy/`)

The hub is `services/page.tsx` + `services/components/{index.ts, sections/}` + `services/constants/`, and each service page is a sub-folder of the same shape (`services/seo/page.tsx`, `services/seo/components/`, `services/seo/constants/`). That is the second-page shape, repeated. Three additions, all ordinary Next.js:

- **`services/layout.tsx`** is a nested layout for the whole `/services/` section. It is a passthrough since the 2026-11-28 redesign (the section is on the same look as the rest of the site); it used to set a type baseline of its own. A section that has a different look puts its baseline in one layout instead of repeating it on every section.
- **`services/components/`** holds what the whole section shares (`kit/`: `ServiceHero`, `Callout`, `CtaCard`, tiles, `Explorer`, `ServiceFaq`) beside the hub's own sections. The detail pages import these from `../../components/` (from their `sections/`) and `../components/`. This is the one place a route folder is imported by its children; move a piece to `src/app/components/` as soon as something outside `/services/` needs it.
- **`services/lib/service-seo.ts`** holds the metadata and structured-data logic every service page repeats (CMS SEO fields over the page's own, breadcrumb, JSON-LD, FAQPage), so each `page.tsx` stays a composition.

Route groups can share a URL prefix (during the migration `(frontend)/services/page.tsx` was `/services` while `(legacy)/(services)/services/seo/page.tsx` was `/services/seo`). Two groups must not both define the **same** path, so the old route is deleted in the same change that adds the new one.

### The route groups

The whole public site is one root layout. A migrated page is a folder in `(frontend)` with a `page.tsx` and its sections; there is nothing left to migrate. While the migration ran, a second root layout (`(legacy)`) held the pages still on the old stylesheets, and two groups could not define the same path, so each old route was deleted in the same change that added its replacement. That history is in [changelog.md](changelog.md).

## Server and client components

| Use | When |
|-----|------|
| **Server component** (default, no directive) | Anything that renders content and does not need state, effects, event handlers or browser APIs. All sections, `Header`, `Footer` and the layouts are server components. |
| **Client component** (`'use client'` at the top) | The two menus (`desktop-nav`, `mobile-nav`), the tabs and demos, the pinned-scroll observer, the enquiry provider and dialog. |

How to keep client code small:

1. The client component is the **smallest** piece that needs state. The section around it stays on the server. (`Header` is a server component; `DesktopNav` and `MobileNav` are the client parts.)
2. Pass server-rendered content **in** as props or `children` (`DisciplineTour` receives each illustration as a prop; `EnquiryProvider` wraps the server-rendered header, main and footer in the layout).
3. Props that cross the boundary must be serialisable: strings, numbers, plain objects, React elements. No functions, except from another client component.
4. Everything must read without JavaScript. Content is in the server HTML; the client script only decides what is shown. Hidden panels use the `hidden` attribute, never conditional rendering.
5. Use `React.cache()` for a request-scoped read used twice (`getHomePageData` in `page.tsx`). Do not read the CMS at module top level: that value never refreshes when the page revalidates.
6. Do not define components inside components. Do not read or write `ref.current` during render (the project's ESLint enforces this).

### The `hidden` attribute and Tailwind

A utility such as `grid` sets `display` and overrides the browser's `[hidden]` rule. Any element that has both a display class and `hidden` must also carry `[&[hidden]]:hidden`. With Radix (`ui/tabs`, `ui/accordion`) the state is `data-state`, not `hidden`: mount every panel with `forceMount` (so it is in the server HTML) and hide the inactive one with `data-[state=inactive]:hidden`, or `data-[state=inactive]:invisible` when the panels share one grid cell to keep the card's height steady (`GoalSwitcher`).

## Styling

- Tailwind utilities only. No new `.css` files for pages. The one CSS file for the new site is `(frontend)/global.css`.
- Mobile first. Breakpoints are Tailwind's: `sm` 640, `md` 768, `lg` 1024, `xl` 1280. The header switches from its phone sheet to the dropdowns at `md` (768).
- **Pages on the Claude look**: page width is Tailwind's `container` (centred, up to 1200px, gutters 16 / 24px); sections are `py-16 md:py-24`; the sticky header is 64px, so `scroll-mt-24` on a section with an `id` is enough. Give a `grid` its base column (`grid-cols-1`) so a long word or a wide child cannot stretch a phone layout. **Pages not yet moved** use `<Container>` = `max-w-[1440px]`, gutters `px-4 sm:px-6 lg:px-16`, and the old spacing: `pt-24 sm:pt-30 lg:pt-44` (large), `pt-[4.5rem] sm:pt-24 lg:pt-36` (standard), `pt-14 sm:pt-20 lg:pt-30` (small).
- Motion: every animation class is paired with `motion-reduce:animate-none` and every transition that moves things with `motion-reduce:transition-none`.
- Focus: every interactive element needs a visible focus style. The `ui/` components carry it (a 2px coral ring); a plain link in a page uses `buttonVariants({ variant: 'link' })`. Pages not yet moved use `focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink` (`buttonVariants()` from `button/` or `TEXT_LINK` include it).
- `tailwind-merge` knows the custom font sizes (`text-display`, `text-lead`, ...) because `src/lib/utils.ts` declares them. If you add a custom font size to the config, add it there too, or `cn()` will drop one of two classes.

## Links between pages

Every page now shares one root layout, so `next/link` works between any two of them. Most pages still use plain `<a href="/services/">`, which was required while two root layouts coexisted (a client-side navigation between them would have left the wrong stylesheet in the document); the blog uses `next/link` for its own pages. Switching the rest is a small follow-up: it gives client-side navigation and prefetching. Keep a plain `<a>` for a `mailto:`, a `tel:`, an anchor on the same page and a link to `/admin`.

## Configuration touched by the migration

| File | Change | Why |
|------|--------|-----|
| `tailwind.config.js` | Added fonts, type scale, shadows, radii, colours, washes, keyframes. Names do not collide with the shadcn names (`accent`, `muted`, `card`, `border`). | Tokens live in one place; their roles are in [DESIGN.md](../DESIGN.md). |
| `components.json`, `package.json` (2026-11-27) | shadcn (style `new-york`, Tailwind 3.4): `aliases.ui` = `@/app/components/ui`, css = `(frontend)/global.css`. Radix packages were added for the `ui/` components. | The CLI writes straight into the `ui/` layer. |
| `tailwind.config.js` (2026-11-27) | The Claude tokens were added **beside** the old ones (colours, `container`, `fontFamily.sans` / `serif`, the `display-*`, `title-*`, `body-*`, `caption*` font sizes, radii `xs` to `xl`, accordion keyframes). The old tokens stay while pages use them. | Unmigrated pages keep working. See [claude-system.md](claude-system.md). |
| `src/app/(frontend)/global.css` (2026-11-27) | Rewritten: the Claude palette as HSL variables, shadcn's names mapped to it. No global `border-color` rule. | One source for the `ui/` components and the pages. |
| `tailwind.config.js`, `eslint.config.mjs` (2026-11-27, text rules) | The display font sizes are fixed phone sizes with a plugin that sets the reference sizes from 768px up (no fluid clamp). ESLint bans loose type utilities (`text-sm`, `font-medium`, `leading-*`, `tracking-*`, `text-[…]`) in the new-look folders. | Text cannot drift off the scale; see claude-system.md "Text rules". |
| `src/lib/utils.ts` (2026-11-27) | `cn()` lists the new font-size names. | Same reason as above: a size class must not drop a neighbouring colour. |
| `next.config.mjs` | `images.localPatterns` gained `/home/**`. | `next/image` rejects local paths that are not allow-listed. Add a pattern for every new folder of images in `public/`. |
| `package.json` | Removed `node --check public/fresh/app.js` from `build`. | The script no longer exists. |
| `src/lib/utils.ts` | `cn()` now uses `extendTailwindMerge` with the custom font sizes. | Stops `tailwind-merge` dropping `text-lead` next to `text-ink-2`. |
| `package.json`, `eslint.config.mjs`, `src/app/constants/site-metadata.ts` | The `build` script no longer syntax-checks page scripts (there are none); comments no longer mention a second root layout. | The scripts and the group are gone. |
