# Home page (`/`)

Files: `src/app/(frontend)/page.tsx` and `src/app/(frontend)/_homepage/`. The header, footer, fonts and enquiry dialog come from `(frontend)/layout.tsx`.

**The look (since 2026-11-27) is the Claude design system, built from the `ui/` shadcn components** ([claude-system.md](../claude-system.md)). The page was redesigned, not restructured: the files, the section order, the ids, every word, link and JSON-LD block are as before. The band rhythm alternates, as the reference requires: canvas (hero), cream (`bg-muted`: statement), canvas (disciplines), dark (`bg-surface-dark`: approach), canvas (academy, with a dark price card), cream (FAQ), canvas (the coral call-out for the close), then the dark footer. Type, spacing and card sizes follow the reference's tables ([claude-system.md](../claude-system.md)); the page was audited against them on 2026-11-27.

## Structure

```
(frontend)/
  layout.tsx                        root layout: Header, <main>{children}</main>, Footer, WhatsAppButton, EnquiryProvider + EnquiryDialog, fonts, tag manager
  page.tsx                          generateMetadata, structured data, then the seven sections in order
  global.css                        Tailwind entry
  _homepage/
    components/
      index.ts                      what page.tsx imports from
      sections/
        index.ts
        hero.tsx                    the first screen
        statement.tsx               "Not just attention."
        expertise.tsx               "Different disciplines."
        approach.tsx                "A little less guesswork."
        academy.tsx                 "Learn it. Then do it."
        faq.tsx                     "Good questions."
        closing.tsx                 "Let's make what's next."
      goal-switcher.tsx discipline-tour.tsx search-demo.tsx approach-scroller.tsx   client widgets
      flow-artifact.tsx answer-artifact.tsx                                         illustrations
    constants/faqs.ts               the three Q&As (shown on the page and in the FAQ schema)
```

The sections use only `src/app/components/ui/` (`button`, `card`, `badge`, `tabs`, `accordion`, `input`, `label`) and Tailwind's `container`; the old `container`, `button`, `text-link`, `section-head` and `surfaces` components are no longer used by this page. See [components.md](../components.md). `page.tsx` renders none of the chrome.

## Sections

| Section | id | What it shows | Interactive |
|---|---|---|---|
| `Hero` | none (`aria-labelledby="hero-title"`) | **Centred, like a product page** (layout reference: amplemarket.com, 2026-11-27): the headline "Great brands. Bigger futures." (serif), one balanced sentence, "Let's talk growth" (the page's coral button; opens the enquiry) and "What we do" (outline, to `#expertise`), the Kochi line; then the goal guide as **one wide dark card at container width** on a soft coral glow: title and subtitle at its top left, the three goals as tabs at its top right, the picked goal expanded below (tip and link beside a photograph carrying that goal's small illustration; see `GoalSwitcher` in components.md). The headline, sentence and both actions are visible at 1280×800 with the card peeking in. On phones the buttons are full width. | `GoalSwitcher` (client, `ui/tabs`) |
| `Statement` | `about` | A cream band: the headline (left) and paragraph (right) as an editorial header; the three values as outline `Card` tiles, each with a small flat pattern illustration over a dot grid (`ClarityArt` rings and cross-hairs, `TogetherArt` two overlapping circles, `MovingArt` a climbing stair; `value-art.tsx`, decorative, no words); the closing line as a dark `Card` with an orbit pattern (`OrbitArt`), the last line in coral. The id stays for anchor links; the header's "About" now goes to the About page (`/about/`). | none |
| `Expertise` | `expertise` | A canvas band, redesigned on 2026-11-27 around the signature geometric pattern: the illustration sits on a cream panel with a medallion (a big circle with a quiet pattern inside) behind it, each card is topped by a strip of the same pattern as a full lattice, and the picked card is outlined in coral. The line "Interactive illustration · not live search or a ranking promise." under the cards was removed on the owner's instruction (2026-11-27). Three disciplines: tabs pick one illustration (search demo, campaign path, AI answer) in a panel; three outline `Card`s with their words and service links sit under it, the picked one outlined in ink. | `DisciplineTour` (`ui/tabs`), `SearchDemo` (client) |
| `Approach` | `approach` | Redesigned 2026-11-27, on the black band (`bg-surface-dark`), **no photographs and no patterns**: an editorial header (headline left, intro right), then three steps beside a sticky panel that draws each one: a sound wave settling into a peak, blocks stacking up, circles growing along a rising path (flat, wordless, in cream with one coral accent), with the step's name, from and to and a progress bar under the drawing. The active step gets a coral rule. On phones each step shows its own drawing. | `ApproachScroller` (client) |
| `Academy` | `academy` | Redesigned 2026-11-27 as a **bento grid** (a 12-column grid of tiles of different sizes and surfaces): an editorial header (headline left, intro and "Inside the academy" right), then one big cream tile ("Less watching. More working it out." and its sentence, with a large drawing of a dashed play triangle becoming a solid hexagon), the three steps as small outline tiles ("Find the strategy.", "Run the experiment.", "Read the result.", each with a drawing and the title above its description, **the drawing and the text centre-aligned**), and the price on a dark tile (₹30,000, the sentence with its link, the coral "Ask about the academy" button). Two columns from 768px, one on phones. The steps stay an ordered list (`ol` with `display: contents`). Each tile follows the settled text recipe (groups, 8 inside, 32 between). | enquiry link |
| `Faq` | none (`aria-labelledby="faq-title"`) | Redesigned 2026-11-27: a cream band with one panel the full width of the container: the heading on the left, the three questions as shadcn `ui/accordion` **cards** on the right (one open at a time, **the first open at first**, the open one with the coral border), and, in the empty bottom-left corner under the heading, a big circle of octagons and squares (a fixed pattern). Opens and closes at a constant speed (linear, 300ms). The answers are mounted with `forceMount`, so they are in the server HTML. The questions are `h3`s (Radix's accordion header). | none (the accordion is `ui/accordion`) |
| `Closing` | `contact` | Redesigned 2026-11-27: **one coral call-out band the width of the container** (`Card variant="primary"`, `rounded-xl`, 64 padding from `lg`): on the left "Let's make what's next." (display-lg) and the three-line statement (display-sm) in one group, then "Start a conversation" 32 below as the inverse (`outline`) button; on the right a **dark card previewing the WhatsApp message the enquiry prepares** (the WhatsApp logo, name and number, the message in a bubble, and the three hand-off rows; **no caption**: the line "Nothing is sent from this page..." was removed on the owner's instruction, 2026-11-27). Under the band, **two link tiles**: the email and the phone (an icon and the value, whole tile is the link). Only large type is set on the coral (white on coral is 3.3:1); the small text is on the dark card or the canvas. | enquiry link |

The header's "Let's talk" and the footer's "Let's talk" both use `href="#contact"` and open the enquiry.

## Content that must not change (search ranking)

The page already ranks. A change to any of these needs an explicit decision from the owner.

- **Meta and structured data**: set in `(frontend)/page.tsx` through `generateMetadata` (`getMeta`, CMS `homepage` global with fallback title and description) and `schemaList(...)`. JSON-LD blocks: Organization/ProfessionalService, WebSite, FAQPage, Person. Verified byte-identical to the pre-redesign page.
- **Verification tags** (Google, Bing) are in `src/app/constants/site-metadata.ts`, exported by both root layouts. Do not remove.
- **Headings (all 19 kept)**: H1 "Great brands. Bigger futures." and the H2/H3 set listed in each section file. The goal tips' titles are `h2` ("Answer a question your customers ask.", "Make your expertise easy to reference.", "Give people a reason to join in.").
- **FAQ**: the three Q&As live in `_homepage/constants/faqs.ts` as `HOME_FAQS`; `page.tsx` imports the same list for the FAQPage JSON-LD, so the visible text and the schema cannot drift.
- **Links**: every service page (`/services/seo/`, `/demand-generation/`, `/ai-search-visibility/`, plus the rest in the footer), every academy page, `/blog/`, the Clutch and Trustpilot profiles, the four social profiles, `tel:` and `mailto:`.
- **Facts on the page**: "Twelve weeks, ₹30,000, a new batch every month."; phone `+91 79075 51261`; `marketing@wizgrowth.com`; hours Mon to Fri 9AM to 8PM, Sat to Sun 10AM to 5PM; "Kerala, India". Contact details come from `src/app/constants/contact.ts`.

## Pictures

| File | Where | Credit |
|---|---|---|
| `public/home/hero-2560.webp` (+ smaller sizes) | Hero, right half | Dimitrios Tzortzis, "Sunset at Acheloos river delta 01", CC BY-SA 4.0, Wikimedia Commons |

The only photograph left on the home page is the sunset in the goal card (a stand-in from the Hallmark library; the owner has no photographs of their own yet). **Its credit line was removed from the footer on the owner's instruction (2026-11-27), so the photograph is currently shown without the attribution its licence (CC BY-SA 4.0) requires: replace it with an illustration or the owner's own photograph, or put the credit back (`footer/photo-credits.tsx`).** The approach section used a lagoon photo and, for a day, two more; the owner rejected photographs there (2026-11-27) and it uses illustrations. **`public/home/close-*.webp` and the `hero-800/1280/1920` variants are unused now and can be deleted.**

## Interactions to preserve (all tested)

- Goal guide: click, ArrowLeft/Right, Home, End (Radix tabs; Radix selects a tab on **mouse-down**, so tests use real mouse clicks, not `element.click()`); the card keeps its height when the tip changes; each tip links to a service page; "Help me decide" opens the enquiry with that option ticked.
- Disciplines: choosing a tab swaps the illustration; all three description cards stay visible and the picked one is outlined; the search demo keeps what was typed when another tab is shown; the search demo types a preset, dims the result while typing, and answers a typed search with an honest local message.
- Approach: scrolling a step to the middle of the screen updates the panel **and cross-fades it to that step's illustration** (the other two are at opacity 0) and lights the step's coral rule; the panel stays pinned under the header through the last step; on phones the panel is hidden and every step has its own illustration; there are no `img` elements in the section.
- FAQ: the first question is open at first; one question opens at a time; the open one has the coral border; opening and closing are smooth (no item moves more than 20px in a frame: measured at about 5px per frame) the first time and every time; a closed answer is collapsed and out of the tab order; Enter opens one from the keyboard; all three answers are in the server HTML; the pattern panel is as wide as the container and does not change.
- Header: hover opens a dropdown (six agency links, three academy links); click opens; Escape closes; the phone menu is a full-screen sheet with accordions, and "Let's talk" in it closes the sheet and opens the enquiry; Escape closes the sheet and returns focus to the menu button.
- Enquiry: every enquiry link opens it; Escape, a click outside and the close button close it; Tab stays inside; typed values survive closing; focus returns to the opener; "Ask about the academy" ticks the academy only when nothing is ticked; empty submit shows four errors and focuses the first; a bad email or phone is named; WhatsApp hand-off carries the number and the full brief; copy reports honestly; nothing is ever claimed as sent.
- No horizontal scroll from 320 to 1920px. All content is in the server HTML without JavaScript.

## Open items (decisions for the owner)

1. **Goal guide shape.** Three versions were built (Switcher, Thread, Rows). The Switcher (now `ui/tabs` in a card) is what shipped. Thread and Rows are not ported; their old code is not in the repo. Say if one of them should replace it.
2. **"Build community." tip** links to the AI visibility service because the original hand-off said so. It probably should link to `/services/social-media-marketing/`.
3. **The headline is generic** and "Kochi" appears only in the hero note and the meta description. Copy decisions for the owner.
4. **No work or proof section.** Case studies or client results would be the strongest addition. Nothing may be invented.
5. **The rest of the site is on its old looks** (About, Contact, Work, Services, Academy, Blog). They move onto the Claude system next ([claude-system.md](../claude-system.md)).
6. **White on coral is 3.3:1** (the reference's own pairing). It is used for the page's coral buttons and the closing call-out, whose text is large. Say if the coral should be darkened for AA.
