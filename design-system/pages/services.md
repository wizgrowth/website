# Services (`/services/` and the seven service pages)

Files: `src/app/(frontend)/services/`. The header, footer, enquiry dialog and WhatsApp button come from `(frontend)/layout.tsx`. All eight pages are migrated; nothing of the services section is left in `(legacy)`.

## The look: the Claude look (redesigned 2026-11-28)

The services used to keep the hand-off design (Arial headlines set huge and tight, Courier labels in capitals, ink and lime with a lilac close, a fixed vertical rail tag). On 2026-11-28 all eight pages moved onto the **Claude look**, the last pages to do so, with every decision from the home redesign and the Academy: serif display headings, an editorial header per band (heading left, paragraph right), bands that alternate canvas, cream and dark (never two neighbours alike), outline and dark tiles with wordless flat drawings, the settled text recipe, the coral call-out band to close, and **only the system's own components** (`ui/` shadcn files, plus the shared `Band`, `PageHero`, `FaqList` and `ContactBand`).

Nothing moves on its own any more: the rotating search text, the typing line, the dots on the funnel, the marquee, the scroll-drawn lines and the rail are gone. What the visitor operates (the growth check, the service list, the problem list, each page's explorer or picker) stays, restyled; every state's words are in the server HTML.

Removed (small labels, as on the other pages): the label above each headline ("WIZGROWTH AGENCY · SEO", "THE BIGGER PICTURE", "WHAT WE ACTUALLY DO"...), the "01 / 06" counts and `01 / SEARCH` style tags (the meaning words stay, in sentence case: "Search", "Pricing"), the Courier notes under buttons (now a muted caption in sentence case), the vertical rail tag, the decorative words inside drawings, and the scrolling sector strip (a static row of badges).

## The shared kit

```
(frontend)/services/
  layout.tsx                 a passthrough (the root layout's type baseline now applies)
  page.tsx  constants/hub.ts the hub: cached CMS read (`services` global), metadata, structured data, the six sections in order
  lib/service-seo.ts         ServicePageSeo, getServiceMetadata, getServiceStructuredData (every detail page uses it)
  components/
    kit/                     SHARED BY ALL EIGHT PAGES
      hero.tsx               ServiceHero (PageHero + a HeroCard with the kagome medallion: proof on the left, a static picture on the right), HeroProof, HeroAccent, HeroTail
      callout.tsx            Callout (the dark statement card, twelvefold medallion) and CtaCard (a sentence and one action, bunting medallion)
      tiles.tsx              StepTiles (numbered, a coral numeral, 3+2 for five), PointTiles (an icon in a circle), ScopeCard (a cream card of ticks)
      explorer.tsx (client)  Explorer: rows on the left, a dark panel on the right, hover/focus/click picks, coral border on the picked row; `tone="dark"` for a dark band
      faq.tsx                ServiceFaq: its own cream band with the FaqList, first question open
    growth-check.tsx (client) the hub's hero card (six sentences, the journey line, the answer)
    sections/                the hub's six sections: hero, principle, services, chooser, system, closing
  <slug>/                    one folder per detail page: page.tsx (revalidate, generateMetadata, <Schema/>, the sections in order), constants/<id>.ts (PAGE + all copy as typed data), components/{index.ts, sections/}
```

The bands, the hero's composition, the FAQ list and the closing are the **site-wide shared parts** (`src/app/components/{band,page-hero,faq-list,contact-band}`), extracted from the Academy on 2026-11-28 at their second use; the Academy now imports the same files.

**Patterns: four new kinds, each in one shared component** (signature-geometry.md rule 12): `kagome` in the hero card (the hub and all seven pages), `twelvefold` in `Callout`, `bunting` in `CtaCard`, `quilt` in the hub's services panel. A page does not add a kind of its own; for an empty band it uses `Callout`/`CtaCard` or a wordless drawing.

## Pacing (every page ends cream FAQ, then the coral close on the canvas)

The closing (`ContactBand`) sits on the canvas, so the FAQ before it is cream and the band before that is not cream. Each page's order is in its table below.

| Page | Folder | CMS slug | Widgets the visitor operates |
|---|---|---|---|
| Hub | `services/` | the `services` global | the growth check (hero card), the service list, the problem list (`Explorer`) |
| SEO | `seo/` | `seo` | the five parts of SEO (`Explorer`) |
| AI Search Visibility | `ai-search-visibility/` | `ai-citations` | the four buyer questions and the sources they light (`Explorer`, dark) |
| Demand Generation | `demand-generation/` | `performance-marketing` | none |
| Content Marketing | `content-marketing/` | `content-marketing` | the editorial desk (six tabs over one paper card) |
| Social Media Marketing | `social-media-marketing/` | `social-media-marketing` | none |
| Web Development | `web-development/` | `web-development` | the page map (hover or focus a card, its block turns coral; the one client component of this page, `page-map.tsx`) |
| Marketing Consultation | `marketing-consultation/` | none (the page's own title and description) | the situation picker in the hero card (`triage-card.tsx`) |

## Sections by page (surfaces in order; every page ends cream FAQ, then the coral close)

**Hub** `/services/`: Hero (canvas: the growth check as the hero card, six sentences left, a solid-ish dark panel right with the journey line, the starting service, what we would inspect) · Principle (cream: header, `Callout`) · Services `#services` (canvas: `Explorer`, six rows, a dark panel with the four hand-offs as badges and a `quilt` medallion; then the "All pages" nav of seven link badges) · Chooser `#choose` (dark: `Explorer` on `tone="dark"`) · System (cream: four step tiles) · Closing `#contact` (`ContactBand`).

**SEO** `/services/seo/`: Hero (canvas: proof, a static mock search result) · Statement (cream, `Callout`) · Capabilities `#capabilities` (canvas: `Explorer`, five rows, a panel with a ring drawing) · Journey (dark: five step tiles) · Process (cream: five step tiles) · Scope (canvas: `ScopeCard`) · Honesty (dark: three point tiles) · Faq (cream) · Closing.

**AI Search Visibility**: Hero (a static mock of an AI answer window: question, source chips with the lit ones coral, the answer, citations) · Statement (cream) · Evidence `#evidence` (canvas: five cream tiles 3+2, each a drawing in a canvas box) · Answer map (dark: `Explorer`, each panel the question, the five sources as chips joined by curved lines to a coral node, the answer; `source-panel.tsx`) · Loop (cream: an outline card with a ring drawing and the five loop labels, then five step tiles) · Scope (canvas) · Honesty (dark) · Faq (cream) · Closing.

**Demand Generation**: Hero (a static funnel drawing under the three platform chips) · Statement (cream, `Callout`) · Funnel review `#funnel-review` (canvas: five tiles, a station drawing each in a circle, a hairline joining the circles: horizontal from `lg`, vertical below; its `h2` "Five questions, from media to pipeline." is new) · Control room `#control-room` (dark: Test, Kill, Scale as three elevated tiles with a drawing each and their cards) · Method (cream: five step tiles; its `h2` "How we run it." was the old label) · Proof (canvas: three point tiles) · Faq (cream) · Closing.

**Content Marketing**: Hero (a static draft page with the first question as its heading, a plain caret, skeleton bars and the other two questions as margin notes) · Manifesto (cream: the sentence is the `Callout` and is the band's `h2`) · Editorial desk `#editorial-desk` (canvas: six tabs above one wide cream paper card, a drawing per step; `h2` "The editorial desk, from question to refresh." is new) · Evidence (dark: five tiles with an icon) · Rhythm `#rhythm` (cream: anchor, support, refresh tiles with a drawing each) · Cta (canvas: `CtaCard`) · Faq (cream) · Closing.

**Social Media Marketing**: Hero (a static phone card with the three posts and their reactions as badges) · Principle (cream: the sentence is the `Callout` and is the `h2`) · Content rhythm `#content-rhythm` (canvas: "One week", five day tiles, a drawing each) · Conversation loop `#conversation-loop` (dark: a wheel drawing with four arrowed arcs beside Publish, Listen, Reply, Learn; the old wheel collapsed to a point, a known defect, now fixed) · Platforms (cream: three tiles with an icon; its `h2` "Where the conversations happen." comes from the old code comment) · Closing call-out (canvas: `CtaCard`) · Faq (cream) · Closing.

**Web Development**: Hero (a static finished wireframe) · Principle (cream: the sentence is the `Callout` and is the `h2`) · Anatomy `#anatomy` (canvas: a tall wireframe with six numbered blocks beside six cards; hovering a card turns its block coral) · Stack `#stack` (dark: six layer tiles, a stack-of-sheets drawing each, the built ones coral) · Decision (cream: two large cards, static-first and CMS, each with a flush drawing; `h2` "Platform decision." was a label) · Cta (canvas: `CtaCard`) · Faq (cream) · Closing.

**Marketing Consultation**: Hero (canvas: the situation picker as the hero card, four situations, the three facts as badges, `triage-card.tsx`) · Who (cream: the eight sectors as static badges, then a `Callout`) · Plan (canvas: Keep, Fix, Stop, Start as four tiles with a drawing each) · Process (dark: four step tiles, the last labelled "Optional") · Included (cream: one list card, an icon per item, the last row the retainer) · Options (canvas: three tiles with a drawing; the heading and intro now stack on phones, which fixes the old defect) · Why (dark: four elevated cards in a 2x2) · Faq (cream) · Closing.

## What every service page does

- **Metadata and structured data** come from `lib/service-seo.ts`: the CMS document's SEO fields (by `cmsSlug`) over the page's own title and description; JSON-LD = the CMS schema, a breadcrumb list (Home, Services, this page), the design's JSON-LD, and a FAQPage built from the page's `faqs` unless the design's JSON-LD already has one. A page's FAQ section and its FAQPage schema read the same list. The `<NAME>_PAGE` object (path, cmsSlug, name, title, description, schema, faqs) and every `CLOSING_*_HREF` were not changed by the redesign.
- **`#contact`**: every page ends with `ContactBand` (`id="contact"`). The header's "Let's talk" is an `EnquiryLink` with `href="#contact"`: it opens the enquiry dialog, and without JavaScript it jumps there. The band's two actions are plain `mailto:` and WhatsApp links with a pre-written brief (the WhatsApp one in a new tab); the phone and the email are two link tiles under it. Nothing is sent from the page.
- **Server HTML has everything**: headings, FAQ answers, contact details, every state of every widget (tab panels are `forceMount`ed and stacked in one grid cell, so a card never changes height). Radix Tabs activate on `mousedown`: a test must use a real mouse click, not `element.click()`.
- Sections with an id have `scroll-mt-24`. Links between pages are plain `<a>`.
- The first FAQ question is open on load.

## What changed in the 2026-11-28 redesign (and what did not)

| | |
|---|---|
| Same | Every sentence, heading text and level (with the exceptions below), link target, id, the JSON-LD, title, description, canonical and Open Graph. |
| Changed (look) | The Claude look, on shadcn components (above). The body font is Inter on the canvas (the services layout no longer sets Arial). |
| Changed (behaviour) | Nothing moves on its own: no rotating search text, typing line, funnel dots, scroll-drawn lines, marquee, blinking caret or live pulse. The hero pictures show their first state. FAQs are the shadcn accordion (the first open), not native `<details>`. Interactive pieces are Radix Tabs: the hub's lists were `aria-pressed` buttons, now `role="tab"`. |
| Removed | The small labels, counters and the rail (see the look section); the old `Reveal` fade-in wrapper, `RotatingText`, `ServiceRail`, `ServiceButton`, `Eyebrow`, `Shell`, `WideShell`, `ArrowUp`, `ServiceFaq`, `ServiceClosing`, `GrowthCheck`'s old markup, `ServiceWorkbench`, `ProblemChooser`, and every page's own shell and old widgets. The `chrome-*` and `svc-*` colours, the Arial and Courier font entries, two easings and 17 keyframes were deleted from `tailwind.config.js` (nothing used them). |
| Added | Wordless drawings on every page (about 60); the four pattern kinds; headings for bands that only had a label (the new words are listed per page above). |
| Headings that differ | Where an old heading was split by a line break or turned into a `Callout` the text is the same. New `h2`s were added where a band had only a label. The Marketing Consultation hero card has an `h2` and four `h3`s. The consultation closing's `h2` has a space where the old one had a line break. |

## Known issues and decisions

- **Hub and Marketing Consultation descriptions (2026-12-06, #141).** `HUB_META.description` (`constants/hub.ts`) and `CONSULT_PAGE.description` (`marketing-consultation/constants/consult.ts`) are the marketer's approved shorter texts, 154 and 145 characters instead of 169 and 167 (search results cut the old ones off). Each feeds only the page's meta description, `og:description` and `twitter:description`, nowhere in the visible copy or the JSON-LD. The hub's CMS SEO tab (the `services` global) still overrides its string when filled; the consultation has no CMS record. The AI Search Visibility, Content Marketing and Demand Generation descriptions are CMS content and are the marketer's to paste.
- **AI Search Visibility: the FAQPage JSON-LD does not match the visible FAQ word for word.** The schema in `AI_PAGE.schema` words the third question "…in ChatGPT or other AI answers?"; the visible FAQ says "…in ChatGPT, Gemini or Perplexity?". Both predate the redesign and were left as they were (the schema object is kept byte for byte). Align them when the owner confirms the wording.
- **AI Search Visibility: the map's first state.** The old map opened with only "Your site" and "Expert content" lit; the first question lights "Industry sources" too. The new first state is the first question's sources (the old one was a design choice that disagreed with its own first question).
- **Heading-and-a-sentence bands** (the Content manifesto, Social principle, Web principle) are one dark `Callout as="h2"` on a cream band, with no header above it: the pattern is the band's decoration. The Content and Social pages first repeated the second sentence as a pull quote under a header; that read as redundant.
- **Decorative text inside `aria-hidden` mock-ups** (the search result, the AI window, the draft page) uses the type tokens like any other text and is audited.
- **`:has(...:hover)` inside a Tailwind utility is emptied by the dev CSS pipeline** (`group-has-[[data-item=N]:hover]/map:` produced an empty selector); the Web page map holds the hovered index in React state instead.
- **Kit quirks fixed on the way:** icon circles on cream tiles used the tile's own colour and vanished (`PointTiles` now uses `bg-background` on a cream surface); `CtaCard` set its sentence in a paragraph, so three pages worked around the lost `h2` (it is the band's `h2` now); `Callout` takes `as="h2"`.

## Proof run (2026-11-28)

- Behaviour tests (headings, every id, every link, each widget state with the coral border and arrow keys, the first FAQ open, no horizontal scroll at 320, 375, 390, 640, 767, 768, 900, 1023, 1024, 1280, 1440 and 1920, reduced motion, the server HTML and the JSON-LD): hub 200, SEO 104, AI 168, Demand 179, Content 209, Social 157, Web 91, Consultation 144, all passing. The Academy (231), About (67), Contact (146) and Work (62) suites pass after the shared parts changed.
- The type and spacing audit (it opens every tab and accordion item): clean at 1440, 768 and 390 on all eight pages and on the Academy hub, About, Contact and Work (36 runs).
- Words: each page's old text nodes, links, headings and ids were frozen before the rebuild and diffed by script. Every text node that is gone is a label, counter or decorative word listed in the per-page "removed on purpose" lists of the changelog and the reports; no link and no id is missing.
- `tsc`, ESLint and Prettier clean. Production build (webpack, scratch copy): 29 routes, the eight `/services…` routes static with an hourly revalidate.
- Not re-run: the Blog suite (nothing it uses changed), and the old SEO parity check against the saved HTML of the pre-redesign pages (the `<NAME>_PAGE` objects, the JSON-LD and the closing links were not edited; the AI schema's third question differs from the visible FAQ, see above).
- How it was done: the lead built the kit, the hub and SEO; one agent per remaining page worked from a written brief ([../migration-playbook.md](../migration-playbook.md), "Moving a family of pages onto the Claude look"); the lead re-ran every suite and audit and fixed what they found (the kit's `CtaCard`, `Callout`, `PointTiles`, the wrapping buttons, the lost spaces).
