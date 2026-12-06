# About (`/about/`)

Files: `src/app/(frontend)/about/`. The header, footer, fonts, enquiry dialog and WhatsApp button come from `(frontend)/layout.tsx`. All the words are static in this folder; the page reads nothing from the CMS (its metadata uses the fallback title and description, as before).

## The look: the Claude look (redesigned 2026-11-27)

The page was first rebuilt on the earlier home tokens (2026-11-25). On 2026-11-27 it moved onto the **Claude look** with every decision from the home redesign: serif display headings, an editorial header (headline left, paragraph right), one strong centrepiece per section, a patterned cream panel with a medallion, wordless flat illustrations, the settled text recipe (three groups, 8 inside / 32 between, one token per role), surfaces that alternate (never two neighbouring bands alike), and the coral call-out to close. Every word, heading, link and JSON-LD block is kept. See [section-playbook.md](../section-playbook.md), [signature-geometry.md](../signature-geometry.md) and [design-preferences.md](../design-preferences.md): nothing here was re-derived.

## Structure

```
(frontend)/about/
  page.tsx                  generateMetadata, <Schema/>, <PageBreadcrumb/>, then the sections in order, ending with <ContactBand/>
  constants/about.ts        ABOUT_META (path, title, description), ABOUT_CRUMBS, ABOUT_SCHEMA, VALUES
  components/
    index.ts                re-exports the sections
    about-art.tsx           FlywheelArt, HonestArt, WarmArt, ConfidentArt, MotionArt (flat, wordless, aria-hidden)
    sections/               hero.tsx  story.tsx  values.tsx  founder.tsx  (+ index.ts)
```

No client components: all server markup, no scripts of its own. Shared pieces it uses: `PageBreadcrumb` (the shadcn `ui/breadcrumb` in the page container), `ContactBand` (the new close, `src/app/components/contact-band/`), `Medallion`, `Card`, `buttonVariants`. ESLint's type rule covers `about/` (a loose type utility fails the lint).

## Sections (surfaces alternate: canvas, cream, canvas, dark, canvas, then the dark footer)

| Section | id / label | Surface | What it shows |
|---|---|---|---|
| `PageBreadcrumb` | `nav[aria-label="Breadcrumb"]` | canvas | "Home / About" (caption, muted, a chevron between; the page you are on in ink). |
| `Hero` | `aria-labelledby="about-title"` | canvas | Editorial header: the `h1` "Grow brands. Grow people." (serif `display-xl`) on the left, the paragraph (`title-md`, `body-strong`, `lg:col-span-5 lg:col-start-8`, 52ch: the same width as the story's paragraph below) on the right. The small label "About WizGrowth" above the headline was removed at the owner's request (2026-11-27). Then **one wide cream panel at container width**: a `hexagons` medallion centred behind an outline card that holds the **flywheel drawing** (two nodes, coral for the agency and ink for the academy, on a dashed track with a chevron each way; it shows "one company, one flywheel"). |
| `Story` | `aria-labelledby="story-title"` | cream (`bg-muted`) | Editorial header: `h2` "Why one company does both" left, the argument right (ending "Say it in one line:"). Then the **dark call-out** with the line itself, large in serif (grey, white, coral on its three lines) and a `squares` medallion half off its right edge at 60% opacity. The line is the paragraph's last sentence, moved out of the paragraph and set large; `first-letter:uppercase` capitalises it without changing the DOM text. |
| `Values` | `aria-labelledby="values-title"` | canvas | `h2` "How we work", then the four values as a 2x2 grid of outline tiles (centred, as the academy's step tiles): a drawing, the word (`title-md`) and its sentence (`body-md`; `first-letter:uppercase` because the sentence starts in lower case in the DOM). Drawings: Honest = bars with a source mark under each and one coral; Warm = two speech bubbles, one coral; Confident = a flag standing on pillars; In motion = a grid of days filling in up to today, coral. Then a cream card with the closing note in serif `display-sm` (the first sentence muted, the second ink). |
| `Founder` | `aria-labelledby="founder-title"` | dark (`bg-surface-dark`) | Her portrait (`/vismaya.jpg`, `next/image`, lazy, alt "Vismaya Babu, founder of WizGrowth", cropped 4:5 from the top, hairline border) on the left; on the right the text recipe's three groups: the label "Founder" (meta), `h2` "Vismaya Babu" with her story (8-16 apart), and the link "See the work behind the method" (14/500 coral, `/work/`). |
| `ContactBand` | `id="contact"`, `aria-labelledby="contact-title"` | canvas, with the coral band | The coral call-out: `h2` "Tell us what you're trying to grow" and the primary action "Book a growth call" (`/contact/`, the inverse outline button) on the coral; on the right the dark card with "Talk to us", the sentence and "WhatsApp us"; under the band the phone and email as two link tiles. |

## What is the same, and what is different from the old page

| | |
|---|---|
| Same | Every sentence, heading level, link target, the founder photo and its alt text, the three JSON-LD nodes (BreadcrumbList, AboutPage, Person) in the same order, title, description, canonical, Open Graph. |
| Changed (look) | No uppercase or tracked labels, no italic accent word in headings, no forest green; labels are sentence case in `font-ui`; the buttons are the site's square ink and outline buttons; the closing card sits on a colour wash. |
| Changed (markup) | The opening `header` is a `section`. The four values are a list of tiles instead of one paragraph with four bold words (same words, same order; the trailing colon after each word is dropped now that the word is a tile title). The founder's name is an `h2` (it was an `h3` straight after the `h2`s, a skipped level); the page's headings are now `h1`, then `h2` x4 (Why one company does both, How we work, Vismaya Babu, Tell us what you're trying to grow) and no `h3`. The bold closing line of the story is set large in the dark call-out. The breadcrumb is an ordered list (the shadcn one). |
| Added | `id="contact"` on the closing: the header's "Let's talk" falls back to `#contact`, which used to go nowhere on this page. |
| Header, footer | The new site-wide ones. The header's "About" link (`NAV_LINKS` in `src/app/components/header/constants.ts`, shared by the desktop and phone menus) points to `/about/`; it used to go to `/#about`, the home page's statement section, which left the page unlinked from the chrome. The footer has no About link. |
| `theme-color` | `#10120f` (the site-wide viewport colour) instead of the old `#F2EAD8`. The only head tag that differs. |
| Changed (2026-12-06, #141) | The meta description (`ABOUT_META.description`, which also feeds `og:description` and `twitter:description`) is the marketer's approved shorter text, 158 characters instead of 166 (search results cut the old one off): "WizGrowth is a growth marketing agency and academy in Kochi, Kerala, founded by Vismaya Babu. Client work shapes the course; trained talent powers the agency." It is used nowhere else on the page. |

## Decisions worth following on other pages

- **"Book a growth call" is a plain link to `/contact/`, not an `EnquiryLink`.** `/contact/` has a real booking form; the enquiry dialog only prepares a WhatsApp or email message. Use `EnquiryLink` where the destination is "start a conversation", a plain link where a page does more than that.
- **Do not use bold in serif.** Newsreader is loaded at weight 400 only, so `<strong>` in the serif would be a synthesised faux bold; emphasis is set by size or colour (the story's key line is a large serif call-out).
- **Copy that starts in lower case under a title** (the values' sentences follow a colon in the source copy): keep the DOM text and capitalise with `first-letter:uppercase`, so the words stay identical for search and the test.
- **A section that is a person's name is an `h2`**, not an `h3` after the previous `h2`.
- **The founder's portrait is lazy-loaded** (it is far below the fold): a test must scroll it into view before checking it loaded.
- **A heading that was one line with an italic word is plain.** "Grow brands. Grow people." keeps its words; each sentence is a block `span` so it breaks where the old one did, and the text between them keeps its space, so the `h1` reads "Grow brands. Grow people." to a crawler.

## Proof run (2026-11-25)

- Interactions and content, 67 checks on the dev server, 65 on the production build (the other two are the console 404 for Vercel Analytics' `/_vercel/insights/script.js`, which only exists on Vercel): one `<main>`, the `h1`/`h2`/`h3` text, the founder photo loaded with its alt, every sentence of the old page present (compared text between tags, ignoring whitespace), every link target (both the six listed and every link in the old `<main>`), a visible focus ring on every tab stop in `<main>`, no console errors, no horizontal scroll at 320, 375, 768, 1024, 1280, 1440 and 1920, headings visible under reduced motion, and every heading, the contact details and the JSON-LD in the server HTML with JavaScript off.
- SEO against the old page's saved HTML: title same; JSON-LD identical (one block); head tags the same except `theme-color`; headings and links differ only by what the new header and footer add or drop.
- Every other legacy URL (and the 404, `robots.txt`, `llms.txt`, `sitemap.xml`) serves identical HTML before and after.
- `tsc` and ESLint clean. Production build passes: same 29 routes, `/about` static.

## Proof run (2026-11-27, the Claude look)

- Follow-up the same day: the owner removed the "About WizGrowth" label and widened the hero paragraph to match the story's. The test's legacy-sentence check lists that label as removed on purpose.

- `about-test.mjs`: 67 of 67 on the dev server, with these deliberate changes to the expectations: the `h2` list now includes "Vismaya Babu" and there is no `h3`; the legacy-sentence check ignores a trailing colon (the values' words); the focus-ring check accepts a ring (box-shadow) as well as an outline, since shadcn components draw a 2px ring; the portrait is scrolled into view before the loaded check.
- The type and spacing audit is clean at 1440, 768 and 390 (every visible style is a token, every padding and gap on the scale); `tsc`, ESLint (with `about/` added to the type rule's scope) and Prettier clean; no horizontal scroll from 320 to 1920. Contact (147) and Work (64) still pass (they keep the old `Breadcrumb` and `ClosingCta`).
- Screenshots reviewed at 1440, 768 and 390.
