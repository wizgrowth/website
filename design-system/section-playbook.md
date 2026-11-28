# Designing a section from a short brief

How the approach section got from "keep the black background, add images, redesign it" to something the owner loved, with almost no further instruction (2026-11-27). Follow this for the next section. It leans on the saved rules; it does not replace them: [design-preferences.md](design-preferences.md), [signature-geometry.md](signature-geometry.md), [claude-system.md](claude-system.md) ("Text rules").

## The steps

1. **Read what is settled before drawing anything.** Taste and dislikes ([design-preferences.md](design-preferences.md)), the pattern recipe, the text recipe (three groups, 8 inside / 32 between, four tiers), the selected-state rule (coral border). A short brief only works because most decisions are already made.
2. **Mine the copy for the picture.** The words already say what to draw. The approach steps each had a "from → to" ("context to clarity", "strategy to action", "learning to momentum"); each became one visual metaphor of that change. Look for the verb or the before/after in the section's own text, and draw that, not a decoration.
3. **Pick the surface by pacing.** Alternate canvas, cream and dark; never two neighbouring bands the same. The owner's brief names the surface when it matters ("keep the black background").
4. **Choose the layout from the patterns we already like.** An editorial header (headline left, intro right), then one centrepiece at container width: a wide card, a row of illustrated tiles, or a sticky panel beside scrolling steps. No small cards floating in white space.
5. **Fill the centrepiece with a visual that carries no words.** Flat SVG, in the system's colours, one coral accent (recipe below). Patterns only on light panels; photographs almost never.
6. **Set the text with the settled recipe**, not by eye: groups [meta] [title + description] [actions], 8 inside, 32 between, one token per role.
7. **Selected and active states use the coral border or rule**; the only motion is a cross-fade (none under reduced motion).
8. **Plan the phone layout up front.** A sticky panel is hidden below 1024px, so each step carries its own copy of the illustration above its text.
9. **Verify before showing:** screenshots at 1440 and 390, the page's browser test, the audit at 1440 / 768 / 390 (it visits every tab), ESLint, Prettier. Then document it and save the preference.
10. **Show it, and take the correction.** Do not ask a list of questions on a short brief. Build the most likely reading, show it, adjust on the reply.

## The illustration recipe (the style the owner loves)

Used for Clarity / Together / Moving (statement tiles) and Listen / Build / Move (approach). Files: `_homepage/components/value-art.tsx`, `approach-art.tsx`.

- **Flat, wordless, `aria-hidden`, `focusable="false"`, server components, no state.** A fixed `viewBox` (160×100 for a tile, 480×320 for a panel), `className` of `size-full` with a max size.
- **Colour:** hairlines and fills in the surface's own ink at low strength (`on-dark` at 25 to 55% on dark, `foreground` at 15 to 60% on cream), **one coral accent** (`primary`) on the point that matters (the peak, the top block, the last circle). Nothing else is coloured.
- **Strokes** 1.5, `vectorEffect="non-scaling-stroke"` so they stay fine at any size; soft fills at 6 to 15%; rounded caps and corners.
- **Before to after inside one drawing:** faint, dashed or noisy on one side, solid and clean on the other (a wave settling, a dashed block becoming solid, small faint circles growing into a coral one).
- **Keep it simple:** one idea, five to a dozen shapes, no layers of patterns.

| Idea | Drawing | Where |
|---|---|---|
| Clarity | rings closing in on a point with cross-hairs | statement tile |
| Built together | two overlapping circles, one coral | statement tile |
| Always moving | a climbing stair to an arrow | statement tile |
| Come back to (the brand people return to) | orbit rings and a travelling dot | statement call-out |
| Context to clarity (listen) | a noisy sound wave settling into one coral peak | approach |
| Strategy to action (build) | blocks stacking from dashed to solid, top one coral | approach |
| Learning to momentum (move) | circles growing along a rising dashed path, last coral | approach |

Reuse a metaphor for the same idea; invent a new one (a different shape family) for a new idea so neighbouring sections do not repeat.

## What the owner's words meant

- **"Images" = the flat illustrations I made, not photographs.** I first read it as photographs and was told "that is shit". When they say images and have praised the drawings, draw.
- **"Pattern" = the circle geometry**, on light panels; **"no patterns"** on a dark band means illustrations instead.
- **"Redesign the full component, use our design system"** = rebuild the layout, spacing and type from the saved recipes, not just swap the picture.
- **"Black background"** = `bg-surface-dark`, with `surface-dark-elevated` for panels on it.
- **"Feels right"** = save it as settled (a recipe plus a memory note) so it is copied next time.

## The signature footer (2026-11-27)

The footer carries the signature: **a panel with a hairline and a medallion in it, and a huge wordmark across the bottom.** The panel (`rounded-xl border border-surface-dark-elevated`, on the same dark as the band, so the medallion's vignette matches) holds the proof text on the left and the review cards on the right, with the medallion half off the right edge behind the cards (the settled recipe, dark tone). The wordmark is the last thing on the page, as wide as the container.

- **Size things that must fill a container from the container, not the viewport.** The page container is capped (768px from 768 to 1023, 1200px at the top), so a `vw` size overflowed at 980px. Use container query units (`cqw`) with the parent as `[container-type:inline-size]`: the wordmark is exactly 98% of its parent at every width (checked at 14 widths).
- **Test widths in every range between breakpoints** (320, 375, 640, 767, 768, 900, 980, 1023, 1024, 1280, 1440, 1920), not only at the breakpoints and common devices: the bug lived at 980 and was caught by the services suite, not by the home suite. The home suite's list now includes them.
- A footer is on every page, so after changing it **run every page suite** (about, contact, work, academy, the services), not only the home page's.

## The closing call-out recipe (2026-11-27)

The page's last section before the dark footer is the **coral call-out**: one band at container width (`Card variant="primary"`, `rounded-xl`, `p-8 md:p-12 lg:p-16`), two columns from `lg` (`6fr 5fr`): the headline and the statement as one tight group with the action 32 below (the inverse `outline` button on coral), and on the right a **dark product-mockup card** that shows what happens next. Anything small (contact details, notes) goes **off the coral**: on the dark card, or in tiles on the canvas under the band (white small text on coral is 3.3:1). Contact details are link tiles (an icon in a `bg-secondary` circle and one `title-sm` value, the whole tile the link). **At 320px check the longest unbreakable string** (the email) against the tile's padding: tiles use `p-4` on phones and the text `min-w-0` with `[overflow-wrap:anywhere]` as the fallback (a 23-character address overflowed by 12px at `p-6`; the width test caught it).

## The bento recipe (the academy, 2026-11-27)

A bento grid is **one big tile plus smaller tiles of different sizes and surfaces**, on one grid, with an editorial header above it.

- **Grid:** `grid-cols-1 md:grid-cols-2 lg:grid-cols-12`, `gap-4`, rows `lg:auto-rows-[minmax(300px,auto)]`. The big tile is `lg:col-span-6 lg:row-span-2` (and `md:col-span-2`); the small ones `lg:col-span-3`. Four small tiles fit beside a big one in two rows.
- **Surfaces alternate inside the grid:** one cream tile (the headline offer), outline tiles for the items, one dark tile for the price or call to action (the one place the page's coral button sits). Never two tiles of the same surface side by side where it can be avoided.
- **Every tile is a card with the settled text recipe** (groups, 8 inside, 32 between) and a drawing in its first group; the drawing's height is fixed (`h-24`) so the titles line up across tiles. The big tile gets a big drawing that fills its free space (`grid-rows-[auto_1fr]`, a min height, the SVG `h-full w-full`).
- **Alignment:** the big tile is left-aligned (it carries a headline); the small item tiles are **centre-aligned** (drawing and text on one axis, `justify-items-center text-center`, the drawing in a `h-24` cell with `place-items-center`); the dark price tile is left-aligned. The owner asked for the centring on the step tiles (2026-11-27).
- **Keep the markup meaningful:** a list of steps stays an `ol` (use `display: contents` on it, with `role="list"`, so the items sit in the grid); heading levels follow the page (`h3` for the big tile, `h4` for the small ones).
- **Collapse in the order of importance:** two columns from 768px (the big tile spans both), one column on phones; the price tile last.
- **Draw with a shape family the neighbours do not use** (polygons next to circles), one coral accent per drawing.
- **Check by measuring:** the big tile is more than 1.5 times the width of a small one; the drawings do not collide (an arrowhead touching a shape was caught by eye in the screenshot, then fixed).

## From the FAQ redesign (2026-11-27)

- **A pattern panel spans the container.** A small panel beside the content was rejected ("the pattern should be kept inside the main container in full width"). The settled shape is a container-wide cream panel with the content on it and a medallion behind.
- **Put the pattern where the white space is** (the empty corner under a short heading), not behind the content: it fills the gap and never competes with text. Check the clearance at every width by measuring (the heading wraps taller at 1024px), and size the circle as a share of the panel.
- **One fixed pattern, not images that change.** Per-item drawings that cross-faded as an accordion opened were rejected ("we do not want to show different images while opening"). Changing visuals belong to tabs and scroll steps; a list of questions keeps one still background.
- **Vary the geometry between neighbours.** A new section next to circle patterns gets polygons (hexagons, octagons): the owner asked for patterns different from the ones already made.
- **Animation of Radix parts:** Radix switches CSS transitions off while it measures and measures once at load, so a `forceMount` answer cannot be animated by a transition or a pixel height. Use keyframes on the grid row (`0fr` to `1fr`). Check smoothness by sampling heights every frame, not by eye (a jump shows as one step the size of the whole change).

## Applying the home page's decisions to another page (About, 2026-11-27)

The owner's brief was one line ("start with the About page, remember the decisions we made, everything you need is saved"). What made it work: read the docs first, then map each part of the old page to a recipe already approved, and build it all at once.

| Old part | Recipe it became |
|---|---|
| Hero (h1 + paragraph) | Editorial header, then one wide cream panel with a medallion behind a card holding a drawing of the page's idea (the flywheel). |
| An argument paragraph and its key line | Editorial header on a cream band, the key line as the dark call-out (the home statement section). |
| A list of four short values | Tiles with a wordless drawing each, centred (the academy's step tiles), then the closing note on a cream card. |
| The founder | A dark band: portrait, then label / name + story / link (the text recipe). |
| The old closing card | The coral call-out band (`ContactBand`). |

**Contact (2026-11-27), same method:**

| Old part | Recipe it became |
|---|---|
| Three channel columns (WhatsApp the primary) | A bento: the primary channel as the big dark tile with a drawing and the one coral button, the others as outline tiles. |
| Three numbered steps | One wide dark card with three columns: a wordless drawing on a darker panel with its number, then title and sentence. |
| A form on a colour wash | A cream panel with a medallion behind the form card (the disciplines recipe); the form's states are all in the card. |
| The old closing | `ContactBand` with the page's words. |

**Work (2026-11-27), same method:**

| Old part | Recipe it became |
|---|---|
| A bordered card with the story and a figure beside it | A cream panel with a medallion half off the edge; the text on the panel, the figure on a dark card over the medallion, with a drawing of the idea (a growth curve). |
| Two numbered chapters | Two outline tiles with a drawing each, centred. |
| Three numbered parts and a note | A dark band: elevated tiles with drawings, then the note as a wide serif card. |

**Blog (2026-11-27), same method, plus a CMS page:**

| Old part | Recipe it became |
|---|---|
| A hub with a filter rail, a feature and a grid | A cream band: a rail (search, topic buttons with the coral pressed border, a card with a pattern strip), a dark spotlight tile, outline cards. |
| Photographic stock covers | Flat wordless drawings on the cream card (a drawing per topic family). |
| Lime call-out blocks | The coral band (index) and a dark card with the one coral button (inside an article, where small text must not sit on coral). |
| An article reading column | A token-only body (running text, serif headings, serif quotes, coral links), the contents rail with a coral rule, an editorial banner. |

**Academy (2026-11-28), same method, plus a shared kit and a mascot:**

| Old part | Recipe it became |
|---|---|
| A big hero with a mascot on ink, a label, "IN SHORT" | The editorial hero on the canvas; the mascot redrawn in the site's colours on a cream stage with hairline rings; the labels removed. |
| A lime marquee of topics | A centred row of outline badges. |
| Ruled rows that link (audiences, courses) | Tiles: outline tiles with a drawing each, and a bento of three surfaces (cream, outline, dark) for the courses. |
| "Learn by doing" on ink | A dark band with four elevated tiles, a drawing each. |
| Numbered lists (outcomes, proof, changes) | Outline tiles with a big coral numeral. |
| Native `<details>` (chapters, FAQs) | The shadcn accordion as cards, every answer in the HTML. |
| A big price figure | A dark card with the price in large serif. |
| A custom `<dialog>` enquiry sheet | The shadcn Dialog with themed fields; ids and behaviour kept. |
| A lime close with a big pale figure | The coral band; the figure became a serif numeral on the dark card. |

**Services (2026-11-28), same method, eight pages:**

| Old part | Recipe it became |
|---|---|
| A hero with an eyebrow, a huge headline, a mock-up and a rotating or animated picture | The home hero: the centred stack, then one wide dark card with the proof on the left and a static cream mock-up on the right (`ServiceHero`). |
| A huge statement or principle (a heading and a line) | An editorial header and a dark `Callout`; where it is only a sentence, the `Callout` is the heading. |
| A list with a panel (service list, capability explorer, problem list, situation picker) | The kit `Explorer` (rows left, dark panel right, coral border on the picked row) or, in a hero, a client card built on `Tabs` (`GrowthCheck`, `TriageCard`). |
| Numbered steps (journey, process, method, loop) | `StepTiles` on the surface the pacing asks for (outline on cream, cream on canvas, elevated on dark). |
| Short facts about how we work (honesty, proof, why) | `PointTiles` with an icon circle each, or a 2x2 of elevated cards. |
| "What is included" lists | `ScopeCard`: one cream card of ticked items. |
| A custom diagram or widget (a map, a funnel, a wheel, a page map, a desk, lanes) | A wordless flat drawing in a tile or panel; if it is operated, a client component on `Tabs` or state. |
| A closing question before the FAQ | `CtaCard`. |
| Native `<details>` FAQ and the dark or lilac closing | `ServiceFaq` (cream band, first question open) and `ContactBand`. |

New drawings made for it: about sixty, in one style (hairlines, soft fills, one coral accent, no words). Stations joined by a line (a row of tiles with a circular drawing each and a hairline running circle to circle), a wheel of arrowed arcs, a funnel, a flask, a wireframe with numbered blocks, stacks of sheets that go from dashed to solid, curved lines from chips to a coral node.

Build order that worked: the shared kit first (bands, hero, blocks, accordions, the close, the sheet), then the hub, then the three course pages as small compositions of the kit, then one pass of screenshots, then the test and the audit.

Checks that caught real things: the dark medallion was too busy at full strength (60% is calm); a tile row of unequal copy looked uneven until the content was top-aligned so drawings and titles share a line; the portrait is lazy-loaded so the test must scroll to it; a section named after a person is an `h2`, not an `h3`.

## Mistakes to avoid (each one cost a round)

- Photographs for a section (rejected twice in spirit: "do not use these photographs that much").
- Equal gaps between groups, or links the same size as the description.
- A pattern on a dark band when the owner asked for images.
- Auditing only visible text: hidden tab panes were never measured (the audit tool now clicks every tab).
- Layers of patterns, dark borders for a selected state, a background image that moves.
- Removing an effect to fix "jerky": the owner named shadcn's menu transition and wanted it kept. Change timing first (open delay, durations); when the owner names a library's default behaviour, restore it exactly.
- Judging motion by eye or by open/close only: sample every frame and walk real pointer paths (a hover bridge that covers a neighbouring trigger blocks switching).
- A banner-like band (a heading and a line or two, nothing else) left plain: give it a pattern in its empty space, as a **medallion** beside the text (a new pattern kind each time). **Never a free-standing horizontal strip**: strips belong only inside a card.
- A drawing in a card that is not aligned with its text (centred over left-aligned text, or indented by the SVG's own margin): centre both, or crop the `viewBox` to the drawing and left-align it so it is flush with the text.
- A major section folded into another (a FAQ inside the Fees band): every major section is its own band, with its own heading, id and surface.
- A hero with a mascot or an animation beside the headline, or a text-only centred hero: a hero here is the home hero's composition (a short centred stack, then ONE wide dark card at container width on a coral glow; the card carries the facts or the key content); keep nothing moving.
- A child's text inheriting its parent's tracking or weight (a tail inside an `h1`, a title inside an accordion button): the audit catches it; reset on the child (`[letter-spacing:0]`) or on the button (`[font-weight:400]`).
- Padding of 40 (use 32 or 48), and a `container` with `m-0` (it loses its centring).
- A shared kit file written into the wrong folder while the old one stays in use: look at the page, not only at `tsc`.
- A client component importing a value from a barrel that pulls in the CMS (import types only); the `!` modifier on a display token (it breaks the whole stylesheet).
- Reusing a pattern kind that is already used anywhere on the site (the rule is site-wide: each pattern different from every other; add a new kind when none is free).
- Auditing only the first state of a form or widget: step through error, calendar, slots (the audit now does on /contact/).
- Deleting a compiled file while the dev server runs: Tailwind's watcher then 500s every page (force a CSS rebuild by editing `global.css`).
- An unnamed `group` inside a component that may sit inside another `group` (Radix lists carry one): use named groups, `group/name`.
