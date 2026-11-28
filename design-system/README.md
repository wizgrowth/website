# WizGrowth design system

Read this folder before you build or change any page. It records how the site is built, why, and what to follow when a page is revamped. It is written for LLM coding agents and for people; every rule names the file or class it applies to.

## Read in this order

| # | File | Read it for |
|---|------|-------------|
| 1 | [architecture.md](architecture.md) | The folder structure, server/client rules, and what is shared vs page-specific. **Start here.** |
| 2 | [claude-system.md](claude-system.md) | **The current look**: the Claude design system, built from shadcn components in `src/app/components/ui/`. The rules for using it, its tokens, the deviations, and which pages are on it. **Read before any design work.** |
| 2a' | [signature-geometry.md](signature-geometry.md) | **The signature motif (settled; the recipe to copy is at the top)**: circle geometry after the circle grids Islamic geometric design is built on (interlaced circles, tangent rings, rosettes), drawn quietly in cream, ink and coral. How it was found, the `GeometricPattern` component, and the rules for using it. |
| 2c | [section-playbook.md](section-playbook.md) | **How to design a new section from a short brief**: the ten steps, the illustration recipe, what the owner's words mean, and the mistakes that cost a round. Read it when asked to design or redesign a section. |
| 2a | [design-preferences.md](design-preferences.md) | **The owner's taste**: what they like and dislike in a design, the principles to design with, and the pattern kit (dot grids, glows, illustrations, wide cards). Read before designing any section. |
| 2b | [tokens.md](tokens.md) | The old tokens (paper, ink, lime...), now almost all unused, and what was deleted with the services redesign. The current ones are in claude-system.md. |
| 3 | [components.md](components.md) | Every shared and page component: what it is for and how to use it. |
| 4 | [migration-playbook.md](migration-playbook.md) | The step-by-step recipe for moving another page to this system, and how to prove nothing broke. |
| 5 | [pages/homepage.md](pages/homepage.md), [pages/services.md](pages/services.md), [pages/about.md](pages/about.md), [pages/contact.md](pages/contact.md), [pages/work.md](pages/work.md), [pages/academy.md](pages/academy.md), [pages/blog.md](pages/blog.md) | One page doc per migrated page: sections, content sources, interactions, SEO constraints. |
| 5a | [cms-access.md](cms-access.md) | **Who can do what in the admin panel and its API**: the admin, user and guest roles, the per-person permissions an admin ticks on a profile, how the code uses them, and what a change does to sign-in in production. |
| 6 | [changelog.md](changelog.md) | What changed, when, and **why**. Append an entry for every change. |

## The rules that matter most (details in the files above)

1. **Next.js App Router, React Server Components, Tailwind CSS.** No pages built from HTML strings, no new plain CSS files, no new scripts in `public/`.
2. **Zoona's shape.** The root `layout.tsx` renders `<Header />`, `<main>{children}</main>` and `<Footer />`. `page.tsx` only composes: metadata, structured data, then the sections in order. Sections are one file each in `_<page>/components/sections/` with an `index.ts` at each level. Shared UI is `src/app/components/<name>/<name>.tsx`. Reference: `~/Documents/zoona-website`.
3. **Server by default.** Add `'use client'` only to the smallest component that needs state, effects or browser APIs. Pass server-rendered content into it as props or children.
4. **Use the tokens, and the `ui/` components.** Colours, fonts, sizes, radii and shadows come from `tailwind.config.js` (see [claude-system.md](claude-system.md); the old ones are in [tokens.md](tokens.md)). Buttons, cards, tabs, accordions, fields, dialogs and menus are **shadcn files in `src/app/components/ui/`, one file each, themed once**; pages import only from those files, never from `@radix-ui/*`, and never hand-build a primitive. **Text takes one type token by role, never loose size, weight, line-height or tracking utilities; ESLint enforces it in the new-look code and `design-system/tools/audit-scale.mjs` measures the rendered page ([claude-system.md](claude-system.md), "Text rules").** No hard-coded hex values in components.
5. **Keep the words.** Copy, headings, links, structured data and meta tags are ranking assets. A restructure never changes them. [migration-playbook.md](migration-playbook.md) has the check.
6. **Prove it.** Before and after a page migration: per-section screenshot diff, computed-style comparison, interaction test, SEO parity, `tsc`, ESLint, production build. Recipe in the playbook.

## Status

| Area | State |
|------|-------|
| **The Claude look** | 2026-11-27: foundations (tokens, fonts, `ui/`), header, footer, enquiry dialog and the **home page** are on the Claude design system. About, Contact, Work and the Blog (2026-11-27), the Academy and Services (2026-11-28) are done: every page is on the Claude look. See [claude-system.md](claude-system.md). |
| Home page `/` | Migrated (2026-11-24); redesigned on the Claude system (2026-11-27). `(frontend)`: React + Tailwind + shadcn. See [pages/homepage.md](pages/homepage.md). |
| About `/about/` | Migrated (2026-11-25), then **redesigned on the Claude look (2026-11-27)**: the first page after the home page to get every home-page decision (editorial headers, a patterned panel, wordless illustrations, the text recipe, alternating surfaces, the coral close). See [pages/about.md](pages/about.md). |
| Contact `/contact/` | Migrated (2026-11-25), then **redesigned on the Claude look (2026-11-27)**: a bento for the channels, the steps in a dark card with drawings, the booking form on a patterned cream panel, the coral close. See [pages/contact.md](pages/contact.md). |
| Work `/work/` | Migrated (2026-11-25), then **redesigned on the Claude look (2026-11-27)**: a patterned flagship panel with a dark figure card, illustrated chapter and case-study tiles, a dark band, the coral close. See [pages/work.md](pages/work.md). |
| Blog: the index and the articles | Migrated (2026-11-26), then **redesigned on the Claude look (2026-11-27)**, dropping its own journal look: a cream hub band with a patterned rail card, a dark spotlight, outline article cards with flat drawings for covers, an article with an editorial banner, the reading rail, a token-only reading column, the shadcn accordion and a dark call to action. Articles come from the CMS (the local one has none: test with `tools/blog-fixtures/`). See [pages/blog.md](pages/blog.md). |
| Services: the hub and the seven service pages | Migrated (2026-11-24), then **redesigned on the Claude look (2026-11-28)**, the last area to move: bands of alternating surfaces with editorial headers, a shared kit (`ServiceHero`, `Callout`, `CtaCard`, tiles, `Explorer`), about sixty wordless drawings, four new pattern kinds, the shadcn accordion and the coral `ContactBand`; nothing moves on its own. See [pages/services.md](pages/services.md). |
| Academy: the hub and the three course pages | Migrated (2026-11-26), then **redesigned on the Claude look (2026-11-28)**: bands of alternating surfaces with editorial headers, outline and dark tiles with wordless drawings, the shadcn accordion and Dialog (the enquiry sheet), Little Wiz redrawn in the site's colours, the coral close. See [pages/academy.md](pages/academy.md). |

Every page is migrated (Services, About, Contact, Work, the Academy and the Blog, after the Home page). `(legacy)` no longer exists: there is one root layout for the site, `(frontend)/layout.tsx`, and the CMS admin's own in `(payload)`. New pages follow [migration-playbook.md](migration-playbook.md).
