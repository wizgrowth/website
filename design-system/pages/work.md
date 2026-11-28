# Work (`/work/`)

Files: `src/app/(frontend)/work/`. The header, footer, fonts, enquiry dialog and WhatsApp button come from `(frontend)/layout.tsx`. All the words are static in this folder; the page reads nothing from the CMS (its metadata uses the fallback title and description, as before).

## The look: the Claude look (redesigned 2026-11-27)

The page was first rebuilt on the earlier home tokens (2026-11-25). On 2026-11-27 it moved onto the **Claude look**, the third page after About and Contact, with only the saved decisions ([section-playbook.md](../section-playbook.md), [signature-geometry.md](../signature-geometry.md), [design-preferences.md](../design-preferences.md)). Every word, link, heading and JSON-LD block is kept except the small label "The founder's track record" above the headline, removed as on About and Contact (restore it by adding the `p` back in `Hero`).

## Structure

```
(frontend)/work/
  page.tsx                  generateMetadata, <Schema/>, <PageBreadcrumb/>, the sections in order, ending with <ContactBand/>
  constants/work.ts         WORK_META, WORK_CRUMBS, FLAGSHIP, CHAPTERS, CASE_STUDY_PARTS, REVIEW_NOTE (and the Step type)
  components/
    index.ts                re-exports the sections
    work-art.tsx            GrowthArt, ExperimentsArt, EngineArt, BaselineArt, TriedArt, VerifiedArt (flat, wordless, aria-hidden)
    sections/               hero  flagship  chapters  case-study  (+ index.ts)
```

No client components. Shared pieces: `PageBreadcrumb`, `ContactBand`, `Medallion`, `Card`. ESLint's type rule covers `work/`. (The old `TrackRecord` section is split into `Chapters` and `CaseStudy`, because they are now two bands of different surfaces.)

## Sections (surfaces alternate: canvas, cream, canvas, dark, canvas, then the dark footer)

| Section | id / label | Surface | What it shows |
|---|---|---|---|
| `PageBreadcrumb` | `nav[aria-label="Breadcrumb"]` | canvas | "Home / Work". |
| `Hero` | `aria-labelledby="work-title"` | canvas | Editorial header: the `h1` "The work behind the method" left, the honest-framing paragraph right (the same measure as About and Contact). |
| `Flagship` | `aria-label="Flagship engagement"` | cream band | A screen-reader-only `h2` "Flagship engagement", then **one wide cream panel** with a `crosses` medallion half off its right edge (from 1024px; below that it sits in the bottom-right corner behind the dark card, so it is never behind text). Left, the `h3` in serif `display-md` with the story 12 below (the small label "Flagship engagement · B2B technology services · name in clearance" above it was removed at the owner's request). Right, a **dark card** with the growth curve (a hollow zero rising to a coral one) and the figure "0→1" in large serif with its caption 8 below. |
| `Chapters` | `aria-labelledby="chapters-title"` | canvas | Editorial header (`h2` "Where the method was built", the lead-in sentence right), then the two chapters as **outline tiles** in an ordered list (a drawing each: experiments judged by numbers for SurveySparrow; four channels feeding one pipeline for Emvigo; then the title and sentence, centred). |
| `CaseStudy` | `aria-labelledby="case-study-title"` | dark band | `h2` "What a WizGrowth case study includes", the three parts as **elevated dark tiles** with a drawing each (a ruler with a coral zero for the baseline; attempts crossed out and the one that worked for the failures; a screenshot with a coral seal for the verified outcome), then the review note on a wide elevated card: the small line "As client studies clear review" and the sentence large in serif. |
| `ContactBand` | `id="contact"`, `aria-labelledby="contact-title"` | canvas, with the coral band | The standard close with the default words: "Tell us what you're trying to grow", "Book a growth call" (`/contact/`), "WhatsApp us", phone and email. |

## What is the same, and what is different from the old page

| | |
|---|---|
| Same | Every sentence, heading level, link target, the single BreadcrumbList JSON-LD block, title, description, canonical, Open Graph. The headings are the same text in the same order: `h1` "The work behind the method"; `h2`s "Flagship engagement" (screen-reader only), "Where the method was built", "What a WizGrowth case study includes", "Tell us what you’re trying to grow"; `h3` "From zero to a compounding inbound engine". |
| Changed (look) | The Claude look (above): the flagship as a patterned cream panel with a dark figure card, the chapters and case-study parts as illustrated tiles instead of ruled lists, the review note as a serif card, the coral close. The "0→1" figure is set in the display face. |
| Changed (markup) | The opening `header` is a `section`; the numbers on the lists are aria-hidden spans, as before (they were CSS counters); the breadcrumb is an ordered list. |
| Added | `id="contact"` on the closing, which the header's "Let's talk" falls back to without JavaScript. |
| Header, footer | The new site-wide ones. Neither links to `/work/` (the old ones did); it is linked from About's founder section and the sitemap. See the open question in the changelog. |
| `theme-color` | `#10120f` (site-wide) instead of `#F2EAD8`. The only head tag that differs. |

## What the Work migration removed

Work was the last page in the brand v2.0 route group, so the group and everything only it used are gone (all of it is still in git `HEAD` at its earlier paths: `src/app/(frontend)/(site)/`, `src/app/(frontend)/wg.css`, `src/components/...`):

- `(legacy)/(site)/` (its layout and a `not-found.tsx` that nothing used), `(legacy)/styles.css`, `(legacy)/wg.css`.
- `src/components/header/`, `footer/`, `buttons/`, `icons/` and the `src/components/index.js` barrel (the v2.0 header and footer and what they imported).
- From `src/components/wg/`: `Breadcrumb`, `EndCta`, `FloatWa` and `Faq` (and their exports). `WaIcon` stays: the blog's rich-text renderer uses it. The data and structured-data helpers stay: every page uses them.
- The blog and the academy never loaded `wg.css`, so none of this changes them: every legacy URL serves identical HTML before and after.

## Proof run (2026-11-25)

- 64 checks on dev, 62 on the production build (the other two are the console 404 for Vercel Analytics' `/_vercel/insights/script.js`, which only exists on Vercel): one `<main>`, the headings, the screen-reader-only `h2`, both lists (titles, aria-hidden numbers), the figure and caption, every piece of text between tags of the old page, every link in the old `<main>`, a visible focus ring on every tab stop, no console errors, no element past the right edge or horizontal scroll from 320 to 1920, headings visible under reduced motion, and the content, contact details and JSON-LD in the server HTML with JavaScript off.
- SEO against the old page's saved HTML: title same, JSON-LD identical (one block), head tags the same except `theme-color`, headings and links differ only by what the new header and footer add or drop.
- 17 other legacy URLs (the blog, the academy, the 404, `robots.txt`, `llms.txt`, `sitemap.xml`) and the hub and seven service pages serve identical HTML before and after the deletions.
- About and Contact tests still pass after they moved to the shared `ClosingCta` and `StepList` (About 67, Contact 147 on dev).
- `tsc` and ESLint clean for everything touched; production build passes with the same routes, `/work` static.

## Proof run (2026-11-27, the Claude look)

- `work-test.mjs`: 64 of 64. Deliberate changes to the expectations: the removed label "The founder's track record" is listed as removed; the two lists are read as tiles (each `li` has a title in its first `p` and an aria-hidden drawing) instead of `strong` titles and aria-hidden numbers; the "no element past the right edge" check ignores decorative (aria-hidden) elements, since the medallion is half off its panel and clipped by it (the page does not scroll: `scrollWidth` equals the viewport at every width from 320 to 1920).
- The type and spacing audit is clean at 1440, 768 and 390; `tsc`, ESLint (with `work/` added to the type rule's scope) and Prettier clean. About (67), Contact (146), the enquiry dialog (30) and the home suite still pass. Screenshots reviewed at 1440, 768 and 390.

- Follow-up the same day: the flagship's small label was removed (the test lists it as removed), and the medallion's pattern changed from `rings` (already on the home page) to the new `crosses` kind (site-wide uniqueness, see signature-geometry.md rule 9). 62 checks (two fewer: the label check ran at both widths), all passing.
