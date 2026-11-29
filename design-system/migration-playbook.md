# Migration playbook: revamping another page

Use this for every page that is not yet on the React + Tailwind system (see the status table in [README.md](README.md)). It was written from the home-page migration; every step was done there.

**Goal of a migration:** the page looks and behaves the same (or better where we agreed), is built from typed React components and Tailwind tokens, and loses nothing that search engines or visitors rely on.

## 0. Before you touch anything

1. Read [ARCHITECTURE.md](../ARCHITECTURE.md), [DESIGN.md](../DESIGN.md) and [components.md](components.md).
2. Find what the page imports. For the HTML-string pages that is a `*-page.tsx`/`layout.tsx` plus a CSS file in `src/app/(legacy)/` and a script in `public/<area>/app.js`. List every one.
3. Find what **else** uses those files. `grep -rn "<file>" src`. Do not edit or delete a file another route still imports (see "Shared legacy code that must stay").
4. Work on the same branch you are on. Do not mix the migration with unrelated changes: touch only the route's folder, `src/app/components/`, `tailwind.config.js` and, if needed, `next.config.mjs`.

## 1. Capture the baseline (do this first)

Run the existing page in the dev server and record it. Without this you cannot prove the migration changed nothing.

| Record | How |
|---|---|
| Per-section screenshots at 375, 768, 1024, 1280 and 1440 | Headless Chrome (puppeteer-core): freeze animations, hide fixed buttons, screenshot the header, each **top-level** `main section` (sections nested in a section belong to it), and the footer to separate PNGs. If the old page hides blocks until a scroll script reveals them, the baseline will have blank sections: use the static design file (`design/<area>/<page>.html`) with `.reveal` forced visible as the reference instead. |
| The rendered HTML | `curl` the page and save it: head tags, JSON-LD blocks, every heading, every link. |
| Interactions | Write down what must still work: every button, tab, accordion, form, link that opens something. |

## 2. Plan the structure

The root layout `(frontend)/layout.tsx` already renders the header, `<main>`, footer, fonts and the enquiry dialog. **A migrated page is only a folder with a `page.tsx` and its sections.** For `/about/` (done: it is `(frontend)/about/`, see [pages/about.md](pages/about.md); Contact is done too, `(frontend)/contact/`; Work is still in `(legacy)/(site)/`):

```
src/app/(frontend)/about/
  page.tsx                    generateMetadata + structured data + <Hero /> <Team /> ... in order
  components/
    index.ts                  re-exports the sections
    sections/                 one file per section, in page order, + index.ts
    team-grid.tsx ...         widgets the sections use
  constants/                  data that the page and its structured data both use
```

If a page keeps a look of its own that the root layout's body does not give it (the services pages did, until 2026-11-28: Arial, white, normal line-height), put that baseline in a nested `layout.tsx` in the route folder, so the section files only set what they change. No page needs one now: every page is on the Claude look. Route groups can share a URL prefix (`(frontend)/services/page.tsx` and `(legacy)/(services)/services/seo/page.tsx`), but two groups must never define the same path: delete the old route in the same change that adds the new one, or the dev server and the build fail on the clash.

The home page is the exception: it is `(frontend)/page.tsx` with `_homepage/` (underscore), because the folder sits beside other routes. This is the Zoona repo's layout (`~/Documents/zoona-website/src/app/(frontend)/pricing/` is the model for a second page).

Content (copy, FAQs, prices) is typed data, not markup. If a widget is needed by two routes, move it to `src/app/components/<name>/<name>.tsx`.

## 3. Build

1. Add any **new token** to `tailwind.config.js` first (name it so it cannot collide with a shadcn name), then give it a row in the Tokens section of [DESIGN.md](../DESIGN.md) (`yarn check:tokens` fails without one). A new token is the owner's decision. Do not hard-code values.
2. Do **not** render the header, footer, WhatsApp button or enquiry dialog in the page: the root layout has them. Use `Container`, `buttonVariants`/`ButtonLink`, `SectionHead`, `Artifact`/`MediaPanel`, `TextLink` and `EnquiryLink` from `src/app/components/` (see [components.md](components.md)).
3. Move **words** across verbatim. Headings keep their level. Links keep their `href`. Structured data keeps its content.
4. Write sections as server components; add `'use client'` only where state is needed. List them in `components/sections/index.ts` and re-export from `components/index.ts`.
5. Every image through `next/image`; add its folder to `images.localPatterns` in `next.config.mjs`.
6. Read the CMS once per request with `React.cache()` in `page.tsx`, not at module top level.
7. Run `npx tsc --noEmit` and ESLint on the files you touched as you go. The ESLint config enforces React rules (no ref access during render, no assigning to `location`).

## 4. Prove it (all of these, in order)

| Check | Pass condition |
|---|---|
| **Section diff** | Re-capture the per-section screenshots and compare to the baseline. Section heights within a few px at 1440; differing pixels under ~4% (image resampling and Tailwind's own line-heights account for the rest). Look at any section above that. |
| **Computed styles** | For the main headings, paragraphs and buttons, compare `font-size`, `line-height`, `letter-spacing`, `font-weight`, `font-family` between the old and new page by element text. They should match. This catches the common bugs below. |
| **Interactions** | Script every interaction you listed (click, keyboard, hover, form validation, dialog open/close, scroll effects) in headless Chrome. All pass at desktop and phone width. |
| **No horizontal scroll** | At 320, 375, 768, 1024, 1280, 1440, 1920. |
| **No-JS content** | The server HTML contains every heading, every tip/answer, the contact details. |
| **SEO parity** | Compare old and new HTML: every meta tag, canonical, Open Graph, JSON-LD (identical), every heading text, every internal link. Nothing lost. FAQ structured data matches the visible text word for word. |
| **Legacy untouched** | Before moving files, `curl` every remaining legacy URL (and the 404, `robots.txt`, `llms.txt`, `sitemap.xml`) and save the HTML. After, repeat and compare with the per-request `self.__next_r` id and `/_next/` asset URLs ignored: all identical. |
| **Static checks** | `npx tsc --noEmit` clean. ESLint clean on touched files. |
| **Production build** | Build in a scratch copy (do not disturb a running dev server): `next build` succeeds, the route is still static with the same `revalidate`. Serve it and run the interaction test again. |

The dev server can keep serving a 500 for an unknown URL ("Could not parse module '…/layout.tsx', file not found") after you delete or move several routes. That is a stale Turbopack cache, not your change: a fresh `next dev` and the production build both return the real 404. Restart your dev server, and judge the 404 page on the production build.

## A page with no design file: restyle it onto the home system

The services pages had approved hand-off designs, so a migration kept their look. **A page that has no design file (About, Contact and Work are done) is in the brand v2.0 look** (cream, forest green, Inter and Fraunces italics, uppercase labels), which clashes with the new header and footer around it. Rebuild it with the home page's tokens, keep every word, link and heading, and record the look change in the changelog. What the About page did, and what to repeat:

| In the old page (`wg.css`) | In the new one |
|---|---|
| `.microlabel` (uppercase, tracked, green) | `font-ui text-sm font-medium text-subtle`, sentence case. No eyebrow capitals. |
| `.fx` (italic Fraunces accent word in a heading) | Plain heading text. Keep the words; where the old text was two lines, use block `span`s with a space between them so the text still reads "A. B." |
| `.page-hero h1`, `.lead` | `font-display text-display` and `text-lead text-ink-2`, in a 12-column grid: headline `lg:col-span-7`, paragraph `lg:col-span-5 lg:col-start-8`. |
| `.prose` (one column, h2 then paragraphs) | A 12-column row per block: `h2` `lg:col-span-5`, text `lg:col-span-6 lg:col-start-7`, `text-ink-2`. Use `Container`, and the standard section spacing `pt-[4.5rem] sm:pt-24 lg:pt-36`. |
| Bold words in a paragraph | `font-ui font-medium text-ink`. Newsreader is loaded at 400 only, so `<strong>` in the serif is a faux bold. A paragraph of "Word: sentence" runs reads better as a list of rows, with the same words in the same order. |
| `.btn-primary` (green pill), `.btn-secondary`, `.btn-quiet` | `ButtonLink` / `buttonVariants()` primary and outline, and `TextLink`. One primary action per view. |
| `.case-card`, `.end-cta` (white bordered card) | An `Artifact` on a `mediaPanel({ tone })` wash. Nothing sits on the wash except the artifact. |
| `.breadcrumb` | The shared `Breadcrumb` component. |
| `EndCta` from `@/components/wg` | (Historical: this was the shared `ClosingCta`, since replaced by `ContactBand` in `src/app/components/contact-band/`, which has the same default words.) A page with a different close writes its own `Closing` section with `id="contact"` (Contact does). |
| `.steps` (a numbered `ol` with `<b>` titles) | (Historical: the shared `StepList`, since deleted; now tiles with a drawing each, see section-playbook.md.) |
| `next/link` | Plain `<a>` (`ButtonLink`, `TextLink`, `Breadcrumb`): the other pages still live in `(legacy)`. |

Decisions to take per page, not by default:

- **Where "Book a growth call" goes.** A plain link to `/contact/` while that page has a real booking form; `EnquiryLink` (opens the dialog) only where the action is "start a conversation".
- **The proof changes.** There is no design file to diff against, so check content instead: every sentence of the old `<main>` is present (compare the text between tags with whitespace removed, because React prints none between elements), every link in the old `<main>` is present, headings in the same order, JSON-LD identical, plus the usual no horizontal scroll, focus rings, console and no-JavaScript checks. The About run is the model (`pages/about.md`, "Proof run").
- **Forms.** A small controlled form can use the enquiry's `TextField` (from `src/app/components/enquiry/enquiry-fields.tsx`) and `buttonVariants()`, with a pure `validate…` function in the page's `lib/`, instead of `react-hook-form` and `yup`. Use the API's own validation rule on the client so what passes there is accepted there. Move focus to the first invalid field. Keep `noValidate` and show every error at once.
- **Extract at the second use, and re-run the first page's tests.** About's closing became `ClosingCta` when Work needed it, and Contact's steps became `StepList` when Work needed them. Move the code, point the earlier pages at it, delete the page-local copy, then re-run those pages' tests.
- **The last page of a group takes the group with it.** When the final page leaves `(legacy)/(site)`, grep for every importer of its layout, stylesheets and shared components (`grep -rn` for the file name and for the component names), delete what nothing else imports, and prove it: every other legacy URL must serve identical HTML (count the files compared), `tsc`, ESLint and a production build. Keep a copy outside the repo before deleting. A component can be used from an unexpected place (`WaIcon` is read by the blog's rich-text renderer).
- **Navigation.** The new header and footer do not link to every page the old ones did. After migrating a page, check that it is still linked from the chrome (About was not: the header's "About" went to `/#about`; it now goes to `/about/`, edited in `header/constants.ts`).

## A section of pages with a shared stylesheet (the academy)

When the design's pages are four views of **one stylesheet** (the academy), build the shared primitives first from the hub, prove the hub, then build the rest as compositions. No agents were needed: the pages were a few hundred lines each once the primitives existed, and every page's section diff was clean on the first run. Pull each page's lists (facts, weeks, FAQs) out of the approved markup **by script** into typed constants instead of retyping them, then check with a text comparison against the old page. Put the long, repetitive SVG (a mascot) through a converter too (attribute names to React's, `class` to `className`).

## When the CMS has no content locally (the blog)

The local database had no posts, so the blog could not be looked at. What worked: write a small set of realistic fixtures (27 articles with a rich-text body that uses every element and block, a TL;DR, FAQs, an author without a photo), patch only the data readers (`getPosts`, `getPost`, `getRecentPosts`) in **scratch copies**, build the old code and the new code with the same fixtures, serve them on two ports, and compare. The most useful tool was a script that loads the same URL from both and compares the computed style and box of every text element, matched by tag and text, at several widths: it names the element and the property (a margin, a line-height, a colour) instead of a percentage. Run it per width until it prints nothing. Keep the fixtures out of the repo.

## When the last group goes

Deleting `(legacy)` also deletes what only it provided: the catch-all that turns an unknown URL into a 404 and the 404 page itself. Re-create them in `(frontend)` (`[...missing]/page.tsx` calling `notFound()`, and `not-found.tsx`) before deleting. Next only wraps a 404 in a layout when it comes from a route group: with several root layouts, an unknown URL that matches no group gets the root `not-found.tsx` (or Next's plain default) with no header, footer, `<html lang>` or analytics, so the catch-all is what makes the real 404 appear. Check the status codes of an unknown page, an unknown article and an unknown `/academy/...` URL.

## Migrating several pages at once (what worked for the seven service pages)

1. Do the first page yourself and let it set the pattern. Then add everything the others need to shared files (a metadata helper, shared primitives, every keyframe in `tailwind.config.js`) **before** fanning out, so no two agents edit a shared file.
2. One agent per page, each with the same written brief, its own parameters (folder, markup file, design file, breakpoints, widths to check) and strict file ownership: its own folder plus deleting its one legacy route file. Legacy markup, CSS, the generator and `public/` scripts are removed by the lead afterwards.
3. Tell agents to write each page's duplicates (FAQ, closing) themselves; dedupe afterwards, only where the code is identical, and re-run the diffs.
4. Never trust a report: re-run every agent's test script and a section diff yourself, on the dev server and on the production build, before deleting the legacy code.
5. Chained shell commands with `&&` after a failed `sed` (BSD `sed -i` needs `''`) skip the rest and can leave a heredoc written to the wrong path. One agent overwrote the hub's `page.tsx` this way. Use the Write/Edit tools for files, check `git status`-style listings of what you expect, and never write a file whose path comes from a variable that may be empty.

The `/_vercel/insights/script.js` 404 seen when running a production build locally is Vercel Analytics, which only exists on Vercel. Ignore it.

## 5. Finish

1. Delete the old route from `(legacy)`, and its markup file, CSS file and `public/<area>/app.js` **only if nothing else imports them**. Remove the file from the `build` script's `node --check` list in `package.json`.
2. Update the status table in [README.md](README.md).
3. Add an entry to [changelog.md](changelog.md): what changed, **why**, what to follow next time.
4. If you made a design decision (a new pattern, a token, a rule), add it to the right file in this folder.

## Bugs we hit, and the fix

| Symptom | Cause | Fix |
|---|---|---|
| A height is off by 1 to 14px at one width only | A media query changes a margin or padding (`margin-top` 11px to 10px at ≤620), or a browser-default margin the design relied on (`p` 1em) is gone, or a mono label with the `font:` shorthand inherits a parent's `leading-[1.65]` instead of `normal`. | Do not eyeball it: measure. Compare element boxes by text between the design file and the page (a small puppeteer script: same text, print the first elements whose top/height differ). Fix the first one, re-run; the rest usually cascade. |
| A paragraph or button is a few px taller than the design | A Tailwind `text-*` size also sets a line-height, and a variant such as `min-[591px]:text-lg` beats a plain `leading-[1.62]`. | Use arbitrary `text-[18px]`; use `leading-[normal]` for the design's "normal" (`leading-normal` is 1.5). |
| A `p` the design left unstyled lost its spacing | Preflight removes the browser's default 1em margins. | Add `my-3` (or the em value the design had). |
| A heading is no longer bold | Preflight resets heading weight. | Add `font-bold` (or the design's weight) to every heading. |
| A hidden tab panel still shows | A display utility (`grid`, `flex`) overrides the `hidden` attribute. | Add `[&[hidden]]:hidden`. |
| A heading is in the body serif | Headings do not inherit `font-display`; the wrapper is `font-body`. | Put `font-display` on every `h1` to `h4`. |
| A heading is slightly too small/large | The wrong size token (`text-section` vs `text-display-s`) or a different Tailwind default line-height. | Compare computed styles to the old page. |
| A size's line-height or tracking is overridden at a breakpoint | A custom size utility sets its own line-height and tracking. | Add `lg:leading-[..] lg:tracking-[..]` after it. |
| `text-lead text-ink-2` loses one class inside `cn()` | `tailwind-merge` read both as colours. | The custom sizes are declared in `src/lib/utils.ts`; add new ones there. |
| `next/image` throws "does not match images.localPatterns" | Local images must be allow-listed. | Add the folder to `next.config.mjs`. |
| Build fails on a deleted script | `package.json` `build` still runs `node --check` on it. | Remove it from the list. |
| Hydration warning on a wrapper | A script changes the DOM before React hydrates. | Do not add scripts; if a legacy one must stay, `suppressHydrationWarning` on that element. |
| ESLint `react-hooks/refs` | A ref is read or written while rendering, or passed through a helper. | Find the element by selector in the handler, or use an inline ref callback. |
| ESLint `react-hooks/immutability` | Assigning to `location.href` or another global in a component. | `window.location.assign(url)`. |
| A line-height vanishes when a component receives a text size | `cn()` (`tailwind-merge`) treats `text-[11px]` as overriding an earlier `leading-*`, because Tailwind's own text sizes set a line-height. | In a component that callers resize, write its line-height as `[line-height:1.5]`, which `cn()` does not merge. |
| A margin or padding class does nothing | A shorthand like `my-[9px_12px]` or `p-[16px_13px]` is not valid Tailwind. | One class per side: `mt-[9px] mb-3`, `px-[13px] py-4`. |
| A class on a nested element loses to its container's typography | The container sets `[&_h3]:text-[23px]` (specificity 0,1,1), which beats the nested element's own `text-[28px]` (0,1,0). | Give the nested rule the `!` modifier (`!text-[28px]`), or scope the container's rule so it cannot reach the nested element. |
| A Tailwind variant does nothing | The class was built from a template string (`${SHORT}:min-h-[...]`); Tailwind only generates classes it can read whole in the source. | Write every class out in full, even a long arbitrary media variant. |
| A responsive value is wrong at one width although the design's media query is copied | A later rule in the design's CSS overrides an earlier media rule (a "V4" or "V7" block appended after the originals). | Resolve the cascade once per property, in source order, and write only the **effective** value at each range. A rendered diff finds the rest. |
| Text looks bolder than the design's | The design sets `-webkit-font-smoothing: antialiased` and the page uses `subpixel-antialiased` (or the reverse). | Read the design's body rule and match it. |
| A `figure` is 80px too wide or sits against the edge | `figure` has a 40px side margin in the browser and the design did not reset it; preflight does. | `mx-10 my-4` (`margin: 1em 40px`). Check every element type the design left unstyled: `p`, `figure`, `ul`, `blockquote`. |
| A modal dialog has the wrong font | It sits in the page's DOM, so it inherits the root's serif, not the section's baseline. | Render the dialog inside the section's baseline wrapper. |
| A phone shows a card cut off but `scrollWidth` equals the viewport | A fixed-width child (a 280px calendar) inside a wrapper with `overflow-clip` (`mediaPanel`) is clipped, so the page never scrolls sideways. | In the test, compare each element's right edge with the viewport, not only `scrollWidth`. Make the child fluid (`flex-1` columns, `max-w-*`) and shrink the paddings on phones. |
| A single-column grid is a few px wider than the phone | A grid with no template has one implicit `auto` column, which grows to its widest item's minimum width (a `whitespace-nowrap` button). | `grid-cols-1` (that is `minmax(0, 1fr)`) on the mobile layout. |
| A page with a form posts to a real API in the test | The test fills and submits it. | Intercept the request in the browser (`page.setRequestInterception`) and answer it yourself; assert the method, URL and body. Test a 500 as well as a 200. |
| The "legacy URLs identical" check passes with nothing to compare | The snapshot copy failed (a glob matched no file, so the shell aborted the whole command) and the baseline folder was empty. | Count the files in both folders before comparing, and expect the number. |

## Moving a family of pages onto the Claude look (Services, 2026-11-28)

What worked for the hub and seven service pages, in order:

1. **Read the settled docs, then build the shared kit first.** Extract what the previous family already has at its second use (the Academy's bands, hero composition and FAQ list became `src/app/components/{band,page-hero,faq-list}`; point the earlier pages at them and re-run their suite), then add what the new family needs in its own `components/kit/`.
2. **Build the hub and one detail page yourself.** They set the shape; an agent works from what exists, not from a description.
3. **Pre-decide the pacing per page** (the surface order) and the pattern budget (a family shares kinds through kit components; a page never adds one), so agents cannot collide or repeat.
4. **Freeze the old text of each unmigrated page before anyone edits it** (`browsercheck/old-capture.mjs` writes `services-old/<slug>.json` of every text node, link, heading and id) and give agents `compare-old.mjs <slug>`, which lists what the new page lost. "Keep the words" is then checked by script, and the removed labels are listed per page.
5. **One agent per page, one written brief** (`scratchpad/services-brief.md`: what to read, the one folder it owns, the kit API, the look, the checks, the report format), run in parallel. Tell them to keep their folder compiling at every save: the dev server compiles all folders together, so a compile error in one (an import of an export just removed) returns 500 for every page and blocks the others. Add the new file, switch the imports, then delete the old file.
6. **After the reports:** fix kit gaps they hit once, in the kit (here: `CtaCard` as the band's `h2`, `Callout as="h2"`, icon circles on cream tiles), switch their workarounds, then re-run every agent's suite, the audits and the earlier families' suites (the shared parts changed), delete the old shared files nothing imports, remove the old tokens from `tailwind.config.js` and add the folder to the ESLint type rule.
