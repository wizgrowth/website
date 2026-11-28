# Academy (`/academy/` and the three course pages)

Files: `src/app/(frontend)/academy/`. The header, footer, fonts, WhatsApp button and the site-wide enquiry dialog come from `(frontend)/layout.tsx`. All four pages are migrated; nothing of the academy is left in `(legacy)`. Only the blog is.

## The look: the Claude look (redesigned 2026-11-28)

The academy used to keep the hand-off design (Arial headlines, Courier labels in capitals, ink with lime and lilac bands). On 2026-11-28 all four pages moved onto the **Claude look** with every decision from the home redesign, like the other pages: serif display headings, an editorial header per band (heading left, paragraph right), bands that alternate canvas, cream and dark (never two neighbours alike), outline and dark tiles with wordless flat drawings, the settled text recipe (a title and its sentence 8 apart, 32 between groups), the coral call-out band to close, and **only the system's own components**: the shadcn `Button`, `Card`, `Badge`, `Accordion`, `Dialog`, `Input`, `Label`, `Textarea`, and a new themed native `Select` (`ui/select.tsx`).

**The hero (changed twice the same day, at the owner's request).** First the layout with Little Wiz on a stage beside the headline was disliked and its animation was to go, so **Little Wiz is removed from all four pages** (stage, scene, speech bubble, chips, `WIZ_MESSAGES`, the unused keyframes). A centred stack on a faint glow still "didn't look like part of our design system", so `AcademyHero` is now built **exactly like the home page's hero**: the headline (serif `display-xl`, the second half coral, the small tail line inside the `h1`), one paragraph and two buttons, centred; then **one wide dark card at container width on a coral glow** (the home hero's goal-card position). The card (`HeroCard`) holds the "in short" sentence on the left and, on the right, **the six facts** on the course pages (`HeroFacts`: hairlines, a small quiet label over its value) or **the topics as badges** on the hub (`HeroTopics`). So the separate facts band under the hero and the hub's topics row are gone (their words moved into the card), and the surfaces below re-alternate (course: Fit cream, Outcomes canvas, Curriculum cream; owners: Fit cream, Changes canvas, Outline cream; mentorship: Fit cream). Nothing moves.

**The hero card carries a `florets` medallion** (dark, half off the right edge), and **the hub's three course cards each have a cap** (a full-width lattice strip of their own kind): the owner called both plain on 2026-11-28. See rule 11 in [../signature-geometry.md](../signature-geometry.md).

**Banner-like bands carry a pattern** (the owner's rule: a plain banner reads as "too much white space"): the 12-week course's **Tools** band has a `dodecagons` medallion in its empty right side; the mentorship's **How it works** and the business owners' **How it runs** bands (a header and a paragraph, nothing else) are built the same way, with a `niches` and a `hexagrams` **medallion** (a first version had a free-standing horizontal strip under the header; the owner pointed out that the signature system is the medallion and replaced it). Each is a **new pattern kind**, since every pattern kind is used in exactly one place site-wide. The dark bands that already hold tiles (the hub's "Learn by doing") do not need one.

**Fees:** the price is a small **bento** (`PriceCard`): one tall dark tile on the left with a price-tag drawing and the price very large in serif, and the terms as stacked tiles on the right (the first cream, the rest outline, each with a tick). It replaces the small print in plain text beside a dark card, which read as plain. `PriceCard` takes `terms` (one tile each) instead of children.

Removed (small labels, as on the other pages): the label above each headline ("WIZGROWTH / ACADEMY"...), every section label with its count ("WHO IT'S FOR  01 / 06"...), "IN SHORT" (the sentence stays, in the hero), the mascot's chips ("GOOGLE", "BUILD"...), the trainer photo's stamp and caption, the closing's label ("NEXT BATCH / 06"...), and the lime strip's marquee (the topics are a centred row of badges). Capitals in the chips and tags are sentence case ("AI search", "Real projects").

## Structure

```
(frontend)/academy/
  layout.tsx                     a passthrough + <LeadSheetProvider> around every page (the root layout's type baseline)
  page.tsx  constants/hub.ts     the hub: cached CMS read (`academy` global), metadata, structured data, the sections in order
  lib/academy-seo.ts             AcademyPageSeo, getAcademyMetadata, getAcademyStructuredData (every page uses it)
  lib/whatsapp.ts                whatsapp(text): the wa.me link every button carries
  components/                    SHARED BY ALL FOUR PAGES (and the hub's own sections)
    sections/                    the hub's sections: hero, audiences, courses, difference, trainer, proof, closing
    bands.tsx                    Band (canvas / cream / dark, with the container), BandHead (the editorial header), Accent (the coral words)
    hero.tsx                     the hero every page opens with: AcademyHero, HeroCard, HeroFacts, HeroTopics (the home hero's composition)
    blocks.tsx                   FitCheck, NumberTiles, ThemeTiles, ToolBadges, PriceCard
    chapters.tsx  faq-list.tsx   the syllabus and the questions as the shadcn Accordion (every answer in the HTML)
    cta.tsx                      the coral close
    lead-sheet (client)  lead-button (client)   the enquiry sheet (shadcn Dialog) and the buttons that open it
    academy-art.tsx              the hub's seven wordless drawings
  digital-marketing-course/  advanced-digital-marketing-mentorship/  digital-marketing-for-business-owners/
    page.tsx                     revalidate, generateMetadata, <Schema/>, the sections in order
    constants/<id>.ts            PAGE (path, title, description, design JSON-LD), WIZ_MESSAGES and every list (facts, fit check, weeks, themes, FAQs)
    components/{index.ts, sections/}
```

ESLint's type rule covers `academy/`. The old kit (`Shell`, `Eyebrow`, `Arrow`, `AcademyButton`, `Display`/`Muted`/`Lede`/`Split`, `Section`, `SectionHead`, `Editorial`, `CourseBands`, `Curriculum`, `ThemeList`, `ToolsLine`, `Price`, `Faq`, `FitCheck`, `NumberGrid`, `WizHero`, `WizStage`, `WizScene`) is deleted.

| Page | Folder | CMS | Bands after the hero (surfaces) |
|---|---|---|---|
| Hub | `academy/` | the `academy` global (SEO fields only) | Audiences (cream: three outline tiles with a drawing each, each a link), Courses (`#courses`, canvas: three tiles of three surfaces, cream, outline, dark, each with a **cap** of its own pattern: `blocks`, `herringbone`, `pinwheels`), Difference (`#difference`, dark: four elevated tiles with drawings), Trainer (`#trainer`, canvas: her portrait (82% of the panel's width) on a cream panel with a `triangles` medallion half off the right edge), Proof (cream: four numbered tiles), Closing (`#enquire`, the coral band) |
| 12-week course | `digital-marketing-course/` | none | Fit (cream), Outcomes (canvas), Curriculum (`#curriculum`, cream: the accordion, first chapter open), Tools (dark: badges), Fees (`#fees`, canvas: the price on a dark card), Faq (`#faq`, cream), Closing |
| Mentorship | `advanced-digital-marketing-mentorship/` | none | Fit (cream), How (dark, a `niches` medallion), Themes (`#themes`, canvas: six tiles), Outcomes (cream), Fees (`#fees`, canvas), Faq (`#faq`, cream: **its own band**), Closing |
| Business owners | `digital-marketing-for-business-owners/` | none | Fit (cream), Changes (canvas), Outline (`#curriculum`, cream: six tiles), How (dark), Fees + Faq (cream), Closing |

The word lists (facts, fit check, outcomes, weeks, themes, FAQs, the hub's rows) are ordinary typed constants, unchanged by the redesign. Each FAQ list feeds both the page and (through the design's JSON-LD) its FAQPage schema: the schema is the design's own, unchanged.

## What every academy page does

- **Metadata and structured data** come from `lib/academy-seo.ts`: the hub's CMS SEO fields over its own title and description; JSON-LD = anything in the CMS schema field (hub only), a breadcrumb list (Home, Academy, and the course on a course page), then the design's JSON-LD.
- **The hero** is `AcademyHero`, the home hero's composition (see the look section): nothing moves.
- **The enquiry sheet** (`LeadSheetProvider`, rendered once by `layout.tsx`) is now the **shadcn Dialog** (Radix: focus trap, Escape, click outside, scroll lock): "Start with a hello." and its sentence, "A few details. That's it.", then name, WhatsApp number, the course (a themed native select, preselected by the button that opened it), an optional note; "Continue on WhatsApp" opens `wa.me` with the message written; **nothing is sent from the page**. The ids `lead-name`, `lead-phone`, `lead-course`, `lead-note`, `lead-error` and `academy-lead-form` are kept; the dialog content (`#academy-lead`) is in the DOM only while it is open. Focus returns to the button that opened it. Buttons that open it are `LeadButton`s: a real WhatsApp link first (new tab without JavaScript or with a modifier key), with `data-lead-open` and `data-lead-course`.
- **Sections with an id** have `scroll-mt-24`: the sticky header would otherwise cover the target. The closing has `id="enquire"` and, inside it, `id="contact"`, which the header's "Let's talk" falls back to without JavaScript.
- Links between pages are plain `<a>`.

## What changed in the 2026-11-28 redesign (and what did not)

| | |
|---|---|
| Same | Every sentence, heading level (and the heading text, including its two-part splits), link target, `data-lead-*` attribute, id (`courses`, `difference`, `trainer`, `curriculum`, `themes`, `fees`, `faq`, `enquire`, `contact`), the JSON-LD, title, description, canonical and Open Graph, the facts, the form's fields and the WhatsApp message it writes, (the mascot's messages are gone with it). |
| Changed (look) | The Claude look (above), on shadcn components. |
| Changed (behaviour) | The chapters and the FAQs are the shadcn accordion, not native `<details>` (the answers are still all in the HTML; the first chapter is open; chapters open independently, FAQs one at a time). The enquiry sheet is the shadcn Dialog. Little Wiz, with its rotating speech bubble, is gone. |
| Removed | Little Wiz and its stage; the small labels (see the look section: the labels above headings and the "01 / 06" counts, "IN SHORT", the chips, the trainer photo's stamp). The test lists each as removed on purpose. |
| Added | Seven wordless drawings on the hub (three starting points, four differences); the topics row as badges; three pattern kinds on the banner bands; the bento price block. |

## Proof run (2026-11-26)

- Section diff against the design files at 1440, 1051, 1050, 981, 980, 901, 900, 761, 760, 701, 700, 431, 430, 375 and 320: every section height equal on all four pages; differing pixels 0 to 2% except the hero (mascot, bubble, rising text) and the hub's trainer photo.
- 275 interaction and content checks pass on the dev server (and on the production build, see the changelog): the headings, every piece of text and every link (href, target, rel, `data-lead-*`) of the old `<main>`, the details (the course's first chapter open), the anchors, the speech bubble cycling through all three messages, the pointer response and its return, the enquiry sheet opened from both buttons on every page (course preselected, focus in the name field, body scroll locked), validation, the WhatsApp message and URL exactly, a changed course in the message, Escape, the close button, backdrop click, ctrl-click leaving the link alone, reduced motion, no console errors, no element past the edge from 320 to 1920, and the first message, the sheet and the structured data in the server HTML. WhatsApp was stubbed in the test; nothing was opened.
- SEO against each page's saved HTML: title same, 16 head tags same, JSON-LD identical; headings and links differ only by what the new header and footer add or drop (and `'` written as `&#x27;` in the WhatsApp URLs, the same URL).
- 21 other URLs (the blog, the other pages, the 404 for an unknown academy URL, `robots.txt`, `llms.txt`, `sitemap.xml`) serve identical HTML before and after deleting the legacy academy code.
- `tsc` and ESLint clean for the academy folder.

## Proof run (2026-11-28, the Claude look)

- `academy-test.mjs` against the four pages at 1440 and 375: headings (exact text), every id, one `main`, no console errors, no horizontal scroll from 320 to 1920, every legacy sentence and link still present (compared case-insensitively, ignoring arrow glyphs, the old enquiry sheet's text and the labels removed on purpose, each listed in the test), the six facts, the accordion (nine triggers on the course page with the first chapter open, three on the others, each toggling), the mascot's messages cycling, the enquiry sheet (opens with the right course and focus on the name, validation message, the WhatsApp URL it builds, the chosen course in the message, closes on Escape, on the Close button and on a click outside, a ctrl-click leaves the link alone), reduced motion, and the server HTML (the first message, the JSON-LD, the breadcrumb list). The expectations that changed: the details became accordion buttons; the sheet is read through its ids and `role="dialog"`; the pointer-drift checks are gone; the first speech message is checked in the server HTML (it rotates from mount, so the DOM text at any moment may be any of the three: this was the suite's old flake).
- The type and spacing audit, ESLint (with `academy/` added to the type rule), `tsc` and Prettier: see the changelog entry.
- A timing note for whoever runs the suite next: a navigation timeout (120 s) with no pending requests means the machine slept (the clock jumped); rerun it. Do not run `tsc` or ESLint while the suite runs: it starves the dev server and a navigation times out.

- Follow-up the same day (hero, patterns, fees): `academy-test.mjs` 231 of 231 (the mascot, speech-bubble and pointer checks removed; the chips listed as removed); the audit is clean at 1440 and 390 on all four pages.
- Follow-up (hero rebuilt like the home hero): `academy-test.mjs` and the audit rerun; the facts are read from `[data-facts]` as before (now inside the hero card).

- Follow-up (owner review of the mentorship page): the "How" bands' pattern strips became medallions; the FAQ is its own band on the mentorship and owners pages (it was folded into the Fees band, the old design's "FEES + FAQ"); the price-tag drawing is cropped flush with its text, and the hub's difference tiles centre their text with their centred drawings. Three rules saved in design-preferences.md.
