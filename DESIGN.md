# Design

The design rules of the WizGrowth website as they stand now: how the site looks and reads. This file is the one source of truth for design. When it disagrees with anything in `design-system/`, this file wins; that folder keeps the full recipes, the page docs and the history. How the site is built is in [ARCHITECTURE.md](ARCHITECTURE.md).

- **Readers:** the agent team (Faceman designs and reviews against this file, Murdock builds from it, Hannibal plans with it) and the owner.
- **Editor:** only the owner changes this file.
- **Values live in code.** `tailwind.config.js` and `src/app/(frontend)/global.css` hold every value. This file names each token and its role, and gives literal values only for the brand colours.
- **Marks.** **[lint]** fails ESLint's type rule. **[audit]** fails `yarn audit:design`. **[patterns]** fails `yarn check:patterns`. **[pages]** fails `yarn check:pages`. **[tokens]** fails `yarn check:tokens`. All run in `yarn verify`. A rule with no mark is checked by eye, in Faceman's checklist at the end.

## What the team may change

1. Build only from existing parts: the tokens, the `ui/` kit, the shared components and the page kits (see Components).
2. The locked paths in ARCHITECTURE.md need the owner. For design that means this file, `src/app/components/ui/`, `tailwind.config.js`, `global.css`, `eslint.config.mjs`, `scripts/` (including the `SHARED` list in `check-patterns.mjs`) and the brand mark files. Hannibal tells the marketer "needs the owner's approval: …".
3. Allowed without the owner: a new pattern kind, when its geometry differs from every existing kind, it is drawn in code in the system's colours, and it is used in one place (see Patterns). Existing kinds are locked: never change their geometry.
4. New drawings are made for new content, following the drawing recipe (see Drawings, icons and logos).
5. Every design change gets an entry in `design-system/changelog.md` (what, why, follow next time).

Full recipe: ARCHITECTURE.md ("Locked paths").

## Voice

1. **Never invent.** No made-up number, quote, client name, logo, result or claim, anywhere: copy, mock-ups, drawings, alt text, structured data. Facts come from the person who asked for the change. Copy the marketer did not write needs her approval before it ships.
2. **Numbers over adjectives.** A claim is backed by a figure or by work, "never by adjectives". A public figure carries a named source ("real numbers with named sources").
3. **Plain and warm.** "Plain language, generous teaching, no jargon walls." Cut a sentence that only repeats what the picture shows, after asking the marketer.
4. **Current.** "This quarter's numbers, not a 2019 slide deck": dated lines stay current (the course's "Marketing in 2027").
5. **British spelling** in visible copy: Optimisation, programme, recognise, centre, behaviour, colour.
6. **The brand is "WizGrowth"**, capital W and G, everywhere: the wordmark, copy, alt text, metadata.
7. **Case.** Menu names are Title Case, exactly as the page registry sets them ("Search Engine Optimisation", "Working Professionals"). Everything else is sentence case: headings, buttons, labels, chips, tags ("Book a growth call", "Explore topics").
8. **Short headlines.** One or two short sentences ("Great brands. Bigger futures."). In a two-part headline the second half is coral (`Accent`, `HeroAccent`).
9. **No eyebrows.** No small label or counter above a page or band headline ("WIZGROWTH AGENCY · SEO", "01 / 06"). They were removed from every page.
10. **Honest about what the page does.** The enquiry and the academy sheet only prepare a WhatsApp or email message: never say a message was sent. A mock-up that looks like a real result says so ("Illustrative search result").
11. **Keep the words.** A design change never changes copy, heading text or level, links, ids, JSON-LD or meta: they are ranking assets. Words change when the marketer or the owner asks.
12. **Contact details** come from the contact constants (ARCHITECTURE.md, "Do not"). Never type a phone number, email or WhatsApp link into copy.

Full recipe: `design-system/design-preferences.md` (principles); the About page's values in `src/app/(frontend)/about/constants/about.ts`.

## Tokens

Every token in `tailwind.config.js`, spelled as you type it: colours bare (`primary`), the rest as their utility (`text-body-md`). One row per token. **[tokens]** A token added to the config needs a row here, and a row here needs the token.

### Brand colours

The favicon, the share image and the logo use them.

| Token | Value | Role |
|---|---|---|
| `primary` | `#cc785c` | Coral: the one primary button, the coral call-out band, one accent per drawing or pattern, selected and hover borders |
| `primary-active` | `#a9593e` | Dark coral: coral text under 24px on light surfaces (links), the coral button's hover and press |
| `surface-dark` | `#181715` | Near-black: dark bands and cards, the footer, the "w." of the brand mark |
| `canvas` | `#faf9f5` | Cream canvas: the page background |

### Surfaces, text and lines

| Token | Role |
|---|---|
| `surface-soft` | The cream band. Pages write `bg-muted` |
| `surface-card` | Cream cards, cream pattern panels, icon circles. Pages write `bg-card` or `bg-secondary` |
| `surface-cream` | The strongest cream: pattern tints, the medallion's disc, pressed cream buttons |
| `surface-dark-elevated` | Tiles and panels on a dark band; the `dark` button |
| `surface-dark-soft` | Hover on an elevated dark element |
| `on-dark` | Headings and titles on dark |
| `on-dark-soft` | Running text and intro lines on dark |
| `hairline` | Every line and border. Pages write `border-border` |
| `hairline-soft` | A softer line. Not used yet |
| `body` | Running text (`text-body`) |
| `body-strong` | The intro paragraph under a heading |
| `faint` | Placeholders only |

### shadcn names

The `ui/` files read all of these. Pages use the ones whose role names a class.

| Token | Role |
|---|---|
| `background` | The canvas: page ground, outline cards, fields (`bg-background`) |
| `foreground` | Ink: headings, titles, names (`text-foreground`) |
| `card` | Cream: the default `Card` and cream panels (`bg-card`) |
| `card-foreground` | Text on `card` |
| `popover` | The dropdown panel's ground (ui only) |
| `popover-foreground` | Text on `popover` (ui only) |
| `primary-foreground` | White text on coral |
| `primary-disabled` | A disabled coral button |
| `secondary` | Cream: the `secondary` button, icon circles, cream hovers (`bg-secondary`) |
| `secondary-foreground` | Text on `secondary` |
| `muted` | Cream: the cream band (`bg-muted`) |
| `muted-foreground` | Muted text: captions, fine print, meta lines (`text-muted-foreground`) |
| `accent` | The `ghost` button's hover (ui only) |
| `accent-foreground` | Text on `accent` (ui only) |
| `destructive` | Errors: field messages, `aria-invalid` borders |
| `destructive-foreground` | Text on `destructive` |
| `border` | Every hairline and card border (`border-border`) |
| `input` | Field and checkbox borders (ui only) |
| `ring` | The 2px coral focus ring (ui only) |
| `chart-1` | shadcn's chart palette: coral. Not used |
| `chart-2` | Chart palette: teal. Not used |
| `chart-3` | Chart palette: amber. Not used |
| `chart-4` | Chart palette: dark coral. Not used |
| `chart-5` | Chart palette: muted. Not used |

### Status and accents

| Token | Role |
|---|---|
| `teal` | Accent dots in the home goal card's mock-ups only. Never in patterns or drawings |
| `amber` | Accent dots in the home goal card's mock-ups only. Never in patterns or drawings |
| `success` | Status colour. Not used yet |
| `warning` | Status colour. Not used yet |

### Type scale

| Token | Use for |
|---|---|
| `text-display-xl` | The page's `h1` (with `font-serif`) |
| `text-display-lg` | A band's `h2` |
| `text-display-md` | A big statement, a callout line, a big tile's headline |
| `text-display-sm` | A call-out card's headline, a price, a dialog title, a mock-up's headline |
| `text-title-lg` | A plan label; the title of a card's own header |
| `text-title-md` | The intro paragraph under a heading (in `body-strong`); a feature card's title; an accordion question |
| `text-title-sm` | A tile or list label, a stat, emphasised 16px text |
| `text-body-md` | Running text; a link inside a paragraph |
| `text-body-sm` | Fine print, footer text, small secondary text |
| `text-caption` | Badges, captions, credit lines, the breadcrumb |
| `text-caption-uppercase` | The `coral` badge only. Not on any page now |
| `text-nav-link` | Nav items, tabs, form labels, footer links, a standalone or card link, a meta name |

### Fonts

| Token | Role |
|---|---|
| `font-serif` | Newsreader: the display tokens and the wordmark only |
| `font-sans` | Inter: everything else (the body default) |

### Radius

| Token | Role |
|---|---|
| `rounded-xs` | Checkboxes, focus outlines on text links, small marks |
| `rounded-sm` | A highlighted word inside a mock-up |
| `rounded-md` | Buttons, fields, tabs |
| `rounded-lg` | Cards, tiles, the dropdown |
| `rounded-xl` | Large panels, hero cards, the coral call-out, container-wide panels |

### Motion

| Token | Role |
|---|---|
| `animate-rise` | Entrance: fade up |
| `animate-fade` | Entrance, or a tab pane appearing: fade in |
| `animate-grow` | Entrance: a line drawing across |
| `animate-accordion-down` | An accordion whose content unmounts (the phone menu), opening |
| `animate-accordion-up` | The same, closing |
| `animate-accordion-rows-down` | A `forceMount` accordion (every FAQ, the chapters), opening |
| `animate-accordion-rows-up` | The same, closing |
| `ease-expo` | Easing for a transition that moves something (the approach progress bar) |

Full recipe: `design-system/claude-system.md` ("The look, as tokens", "How the ui components are themed").

## Colour

1. Colour comes from tokens only. No hex, `rgb()` or Tailwind palette colour (`bg-white`, `text-black`, `gray-*`) in components. The existing exceptions are the small shadows (see Shape and depth) and `themeColor` in the layout.
2. Coral is a spark, not a fill: one coral button per view, one coral call-out band per page, one coral accent per drawing or pattern.
3. Coral text under 24px is `text-primary-active` on the canvas and cream, `text-primary` on dark. Otherwise `text-primary` is for display-size words (`Accent`, `HeroAccent`) and ticks.
4. White on coral is 3.3:1: only buttons and type of 24px and up sit on coral. Small text goes on a dark card or the canvas beside it.
5. Captions, fine print and meta lines use `text-muted-foreground`, never `text-faint`. (One older exception remains: the note in the home page's approach band. Leave it; do not copy it.)
6. A new text and background pair reaches 4.5:1 for body text.
7. One light theme. There is no dark mode.
8. The colours are HSL variables in `global.css`, so opacity modifiers work (`bg-primary/10`, `hsl(var(--foreground) / 0.12)`). Variable names that differ from the token: `surface-cream` is `--surface-cream-strong`, `teal` is `--accent-teal`, `amber` is `--accent-amber`.

Full recipe: `design-system/claude-system.md` ("The look, as tokens", "Where we deviate").

## Type

1. One token per piece of text, chosen by its role (Tokens, "Type scale"). Never a loose size, weight, line-height or tracking: `text-sm`, `text-2xl`, `font-medium`, `font-normal`, `leading-*`, `tracking-*`, `text-[1.5rem]`. **[lint]** in every page and shared component except `ui/` and `wordmark/`; **[audit]** on the rendered page. Free to add: colour, `font-serif` on a display token, `text-balance`, `text-pretty`, `tabular-nums`, `first-letter:uppercase`.
2. Display tokens are serif at weight 400, never bold, and the only serif text apart from the wordmark. No `<strong>` in serif: it renders a fake bold. **[audit]**
3. Weights are 400 and 500 only, from the tokens.
4. Display sizes have two steps: the phone size, and the full size from 768px (the `displaySizes` plugin in `tailwind.config.js`). No fluid sizes. Never put `!` on a `text-display-*` class: it breaks the whole stylesheet.
5. Every block of text has up to four tiers: meta above, then title and description, then actions. Title: serif display or `text-title-md`, ink. Description: `text-body-md` in `text-body`. Meta: a `text-nav-link` name in ink, the rest `text-caption` or `text-body-sm`, muted. Actions: `text-nav-link` in coral, smaller than the description. Neighbouring tiers differ in at least two of size, face or weight, and colour.
6. Hidden text counts: tab panes, closed answers, dialog states and text inside decorative mock-ups use the tokens too. **[audit]**
7. A button's text comes from `Button` or `buttonVariants()`: add no type class to it.
8. The logo is the `Wordmark` component, the only text outside the scale. Never set the brand name as a logo anywhere else.
9. A child must not inherit a heading's tracking or weight (a tail inside an `h1`, a title inside an accordion button): reset it on the child (`[letter-spacing:0]`). **[audit]**

Full recipe: `design-system/claude-system.md` ("Text rules": the approved code, the role table, the ladder).

## Layout and spacing

1. Mobile first. The breakpoints are Tailwind's `sm`, `md` (768: display sizes step, the header switches menus), `lg` (1024) and `xl` (1280).
2. Width is the `container` class only (centred, capped, with side gutters). Never put `m-0` on it: it loses its centring. Give every grid a base column (`grid-cols-1`).
3. Spacing is on the scale only: 4, 8, 12, 16, 24, 32, 48, 96 (`1 2 3 4 6 8 12 24`), plus 20 for tiles, 64 (section padding on phones, the footer, the dark call-to-action band), and the field's 10 / 14 and the tab's 8 / 14 padding. Never 28 or 40. **[audit]**
4. A band is `py-16 md:py-24` with 48 (`gap-12`) between its parts. `Band` sets both.
5. Cards are `p-6 md:p-8`; tiles 24; the coral call-out `p-8 md:p-12 lg:p-16`.
6. Group text by space: each group in `grid gap-2` (8; 12 under `text-display-md`, 16 under `text-display-lg`, 24 under `text-display-xl`), the groups in `grid gap-8` (32). Paragraphs in a group 16 apart; list items 8 (12 when each is a card); a hairline with 24 on each side above a block. Never equal gaps inside and between groups.
7. Intro paragraphs share one measure: `max-w-[52ch]` at `lg:col-span-5 lg:col-start-8`, as `BandHead` sets it.
8. Something that must fill its container is sized in `cqw` with the parent `[container-type:inline-size]`, never in `vw`.
9. No sideways scroll from 320 to 1920 wide. Long strings wrap (`min-w-0 [overflow-wrap:anywhere]`). Long button labels wrap. A card holding a button is `grid-cols-1`. Glows and medallions are clipped by their section or panel (`overflow-clip`).

Full recipe: `design-system/claude-system.md` ("Text rules" 3 and the spacing paragraph).

## Shape and depth

1. Depth is colour, not shadow. A card is a colour block (cream, dark, coral) or a hairline outline.
2. Shadows: only the existing small ones. `shadow-[0_1px_3px_rgba(20,20,19,0.08)]` on a card floating over a pattern panel and on the dropdown; the floating WhatsApp button's own.
3. Gradients come only from the recipes: the coral glow inside `PageHero`, the dot grid, and the corner glow on a dark card (the pattern kit in `design-system/design-preferences.md`). No other gradient, no glass blur.
4. Radii are the five tokens plus Tailwind's `rounded-full` for pills, round icon buttons and medallions.

Full recipe: `design-system/claude-system.md` (the shape paragraph, "Where we deviate").

## Motion

1. Nothing moves on its own: no rotating or typing text, no marquee, no auto-advance, no drifting background, no moving mascot. Only what the visitor operates changes. A background never moves when a tab changes.
2. Allowed: entrance fades and rises, cross-fades of drawings and medallions (`transition-opacity duration-500`), colour changes on hover.
3. Every `animate-*` class has `motion-reduce:animate-none`. Every transition that moves something has `motion-reduce:transition-none`.
4. The accordion's animation is built into `ui/accordion` (grid-row keyframes, 300ms, linear). Never animate it with a CSS transition or a measured height.
5. The header dropdown keeps shadcn's transition: one shared panel, content slides 13rem and fades. If it feels slow or jerky, tune timings only; never replace the effect.

Full recipe: `design-system/claude-system.md` (`accordion.tsx`, `navigation-menu.tsx`); `design-system/changelog.md` (2026-11-27, the header dropdown).

## Page composition

1. A page is a stack of bands (`Band`, tone `canvas`, `cream` or `dark`), then the coral close, then the dark footer. Never two neighbouring bands of the same surface. The close sits on the canvas, so the band before it is cream or dark.
2. Every major section (a FAQ, the fees, a curriculum) is its own band with its own `h2` and `id`. Never fold one into another.
3. One `h1` per page. Every band has an `h2`, screen-reader-only when the design shows none. A section named after a person is an `h2`. FAQ questions are `h3`.
4. A band's header is `BandHead`: the `h2` left, the intro right. `action` puts one button in place of the intro.
5. One strong centrepiece per band at container width: a wide card, a tile row, a bento or a dark call-out. No small cards in white space. No half-empty column: fill it with a pattern or a drawing.
6. A new page opens with `PageHero`: a centred `h1` with a coral second half, one paragraph, two buttons and an optional muted note, then one wide dark `HeroCard` at container width on the coral glow, holding the page's key facts. Never a text-only hero, a mascot, or anything moving. About, Contact, Work and the Blog keep their older editorial heroes; do not copy them.
7. A band that is only a heading and a sentence is one dark `Callout as="h2"` with the second sentence in coral. A question before a FAQ is a `CtaCard` whose sentence is the band's `h2`.
8. A banner-like band (a heading and a line or two) carries a medallion in its empty side (see Patterns), or is a `Callout`.
9. A FAQ is its own band, cream before the close: `FaqList`, the first question open on load, every answer in the HTML. The FAQPage JSON-LD reads the same list.
10. The close is the coral call-out band: `ContactBand` (the Academy's `Cta`). On the coral sit only large type and the inverse `outline` button; small text goes on the dark card beside it; phone and email are link tiles under it.
11. A bento is one big tile plus smaller tiles of different surfaces on a 12-column grid. The big tile is left-aligned; small item tiles are centred. A list stays an `ol` or `ul` (`display: contents`). Two columns from `md`, one on phones.
12. A pattern panel is a container-wide `bg-card rounded-xl` panel with a medallion behind an outline card that carries the small shadow.
13. A form in a dialog is `FormDialogContent`. A list of choices is tiles (`GoalTile`) with the coral border when picked. Labels are `text-nav-link`; 8 from label to field, 16 between fields in a row, 32 between groups.

Full recipe: `design-system/section-playbook.md` (the ten steps, the bento, the closing call-out); `design-system/claude-system.md` ("Forms").

## Components

1. Import primitives only from `@/app/components/ui/<name>`, never from `@radix-ui/*`. Never hand-build a button, card, tab set, accordion, field, dialog, sheet or menu.
2. Pass `variant`, `size` and a `className` for layout only (width, grid placement). Never override colour or shape.
3. A missing primitive is the owner's to add.

**The `ui/` kit** (`src/app/components/ui/`, one file each, themed once):

| File | Use | Rules |
|---|---|---|
| `accordion.tsx` | FAQs, chapters, the phone menu | `variant` `rows` or `cards` (coral border when open); `forceMount`; first item open (`defaultValue`) |
| `badge.tsx` | Tags, chips, topics | `default`, `outline`, `coral` (uppercase, sparingly), `destructive` |
| `breadcrumb.tsx` | The trail | Through `PageBreadcrumb` only |
| `button.tsx` | Every button, and links styled as one (`buttonVariants()`) | `default` (coral), `outline`, `secondary`, `dark`, `ghost`, `destructive`, `link`; sizes `default`, `sm`, `icon`; no large size |
| `calendar.tsx` | Picking a date (Contact's booking) | Selected day: coral border |
| `card.tsx` | Every framed block | `default` (cream), `outline`, `soft`, `dark`, `dark-elevated`, `primary` (the coral call-out) |
| `checkbox.tsx` | Ticks in forms | The checked mark is ink |
| `collapsible.tsx` | Optional form details | |
| `dialog.tsx` | Dialogs | Forms go through `FormDialogContent`; the title is serif |
| `input.tsx` | Text fields | Through `TextField` in forms |
| `label.tsx` | Field labels | |
| `navigation-menu.tsx` | The header dropdowns | shadcn's transition, kept (see Motion) |
| `radio-group.tsx` | One choice of several | The checked mark is ink |
| `select.tsx` | A themed native select | |
| `separator.tsx` | A hairline | |
| `sheet.tsx` | The phone menu (`side="full"`) | |
| `tabs.tsx` | Pickers | Every pane `forceMount`ed in one grid cell; inactive panes `invisible`, so the card keeps its height |
| `textarea.tsx` | Long text fields | |

**Shared parts** (`src/app/components/<folder>/`):

| Folder | Parts |
|---|---|
| `band` | `Band`, `BandHead`, `Accent` |
| `page-hero` | `PageHero`, `HeroCard`, `HeroAccent`, `HeroTail` |
| `faq-list` | `FaqList` |
| `contact-band` | `ContactBand` (`meta`, `title`, `wideTitle`, `body`, `primary`, `secondary`) |
| `form-dialog` | `FormDialogContent` |
| `breadcrumb` | `PageBreadcrumb` |
| `pattern` | `Medallion`, `GeometricPattern` |
| `icons` | `radix-icons.ts`, `lucide-icons.ts` (`TickIcon`, `CrossIcon`), `WhatsAppIcon` |
| `wordmark` | `Wordmark` |
| `enquiry` | `EnquiryLink` (always with a real `href`), the dialog, `TextField` |
| `header`, `footer`, `button` | The chrome and the floating `WhatsAppButton`; the layout renders them |

**Page kits.** Services, `services/components/kit/`: `ServiceHero`, `HeroProof`, `Callout`, `CtaCard`, `StepTiles`, `PointTiles`, `ScopeCard`, `Explorer`, `ServiceFaq`. Academy, `academy/components/`: `AcademyHero`, `HeroFacts`, `HeroTopics`, `FitCheck`, `NumberTiles`, `ThemeTiles`, `ToolBadges`, `PriceCard`, `ChapterList`, `Cta`, `LeadButton`. Home, `_homepage/components/`: the home page's own widgets. A kit piece needed outside its family moves to `src/app/components/` first (ARCHITECTURE.md).

Full recipe: `design-system/components.md`; `design-system/claude-system.md` ("How the ui components are themed").

## Patterns

1. Two forms only. A backdrop is a **medallion** (`Medallion`: one big circle with a pattern inside). A small area at the top of a card is a **lattice strip** (`GeometricPattern` filling it). Never a free-standing horizontal strip band.
2. Each kind is used in exactly one place on the whole site. **[patterns]** A family of pages shares a kind only through one shared component (`kagome` is the services hero card).
3. Need a pattern and none is free: add a new kind to `pattern/geometric-pattern.tsx`, with geometry unlike every existing kind, drawn in code, and add it to the registry table in `design-system/signature-geometry.md`. `bloom` is the one unused kind; it is heavy overlapping circles, which the owner disliked, so prefer a new kind. `rosette` is never a medallion.
4. One pattern at a time, never layered. A medallion is the disc, the pattern, a vignette and one coral ring as its edge, all built in: add nothing on top.
5. Colours come from `tone` only: `cream` on a cream or outline surface, `dark` on a dark one. No teal, no amber.
6. A medallion never fills its panel: it is smaller than the panel on at least one axis, half off an edge or cropped into a corner. It is centred only when far bigger than the card in front of it.
7. The pattern goes in the empty space, never behind running text, at every width (move it to a corner below 1024px if needed).
8. On a dark surface a medallion is at 60 to 80% opacity. Chips that cross it get a solid dark background.
9. One pattern per band. A list of questions keeps one still pattern.
10. Cards in a row each get a cap: a strip as wide as the card, flush with its edges, `h-28`, a hairline under it, each card its own kind, in its own surface's tone. A dark card holding only text gets a medallion.
11. Patterns only cross-fade (`transition-opacity duration-500 motion-reduce:transition-none`). They never move, scale or rotate.

Full recipe: `design-system/signature-geometry.md` (the settled recipe at the top, the kinds, rules 9 to 12).

## Drawings, icons and logos

1. Pictures are flat, wordless SVG drawings, never stock photographs. A drawing is a server component, `aria-hidden`, `focusable="false"`, with no state.
2. Draw the idea in the section's own copy (its "from → to"): one idea, five to a dozen shapes.
3. Colour: the surface's own ink at low strength (`on-dark` at 25 to 55% on dark, `foreground` at 15 to 60% on cream) and exactly one coral accent on the point that matters. Nothing else is coloured.
4. Strokes 1.5 with `vectorEffect="non-scaling-stroke"` and rounded caps; soft fills at 6 to 15%.
5. Use a shape family the neighbouring sections do not use (polygons next to circles). Reuse a metaphor for the same idea.
6. A drawing in a card is aligned with the card's text: both centred, or the `viewBox` cropped to the drawing and its left edge flush with the text.
7. Ticks and crosses are `TickIcon` and `CrossIcon` (`icons/lucide-icons.ts`). A drawn tick has both strokes at 45 degrees, centred.
8. Generic icons come from Radix Icons, imported only in `icons/radix-icons.ts` (add an icon there first). Size `size-4` or `size-5`, the text colour, `aria-hidden`; the accessible name goes on the link or button. Choose each by meaning. The `ui/` files keep lucide; never mix the two sets in one component.
9. A brand logo is the official shape (Simple Icons or the brand's own file) in one component under `icons/`, coloured with `fill-current`, never the brand's own colour, never hand-drawn. The footer's Instagram, LinkedIn and X paths are hand-kept: replace each with its official path when touched.
10. Photographs: the home goal card's sunset and the founder's portraits are the only ones. Add no stock photograph. A licensed photograph needs its credit (`footer/photo-credits.tsx`). Images use `next/image` with `alt` (`alt=""` when decorative) and `sizes`.
11. The brand mark is a black serif "w." (`surface-dark`) on the coral tile (`primary`): `src/app/icon.svg`, `favicon.ico`, `apple-icon.png`, `public/logo.png`, and the share image `src/app/opengraph-image.png` (the mark, the cream "WizGrowth" wordmark and "Great brands. Bigger futures." on near-black, no pattern). Owner only; the three icon files change together.

Full recipe: `design-system/section-playbook.md` ("The illustration recipe"); `design-system/claude-system.md` ("Icons and brand logos").

## States and interaction

1. A selected state (a picked card, a pressed button, a ticked tile, an open FAQ card, the active row) is a coral border (`border-primary`). Never a dark or ink border.
2. A card that is a link turns its border coral on hover: `border border-transparent hover:border-primary transition-colors` (a real 1px border, so nothing shifts).
3. The coral button already darkens on hover. Add no hover class to it.
4. The focus ring is the `ui/` components' 2px coral ring. A plain link in a page uses `buttonVariants({ variant: 'link' })` to get it.
5. Everything reads without JavaScript: every tab pane, answer and widget state is in the server HTML, hidden by CSS, never left unmounted.
6. Only what the visitor operates changes: tabs, pickers, accordions, forms. Inside a Radix list name your hover groups (`group/link`).

Full recipe: `design-system/claude-system.md` ("The rules", "Where we deviate"); `design-system/design-preferences.md` (rules 1 to 12).

## Faceman's checklist

Run every check on every change. A failed check sends the change back.

1. **`yarn verify` passes.** It runs the type-check, ESLint with the type rule, Prettier, `check:pages`, `check:patterns`, `check:tokens`, the build and `audit:design` (every registry page at 1440, 768 and 390, with tabs, accordions and dialogs opened). Verify: run it (it needs Google Chrome).
2. **Only existing parts.** No change to a locked path; no new file in `ui/`; no new token. Verify: `git diff --stat main`; `grep -rn "@radix-ui" src` shows only `components/ui/` and `icons/radix-icons.ts`.
3. **No raw colour.** Verify: search the diff for `#`, `rgb(`, `bg-white`, `text-black` and Tailwind palette names.
4. **Type by role.** Every new piece of text uses the token its role names; display only in serif; actions smaller than the description. Verify: read the classes against the "Type scale" table; screenshots at 1440 and 390.
5. **Grouping.** 8 inside a group, 32 between groups. Verify: `gap-2` inside and `gap-8` between in the code; measure in the browser where unsure.
6. **Pacing.** No two neighbouring bands share a surface; the band before the close is cream or dark; each major section is its own band. Verify: a full-page screenshot at 1440; each `Band`'s `tone`.
7. **Coral is a spark.** One coral button per view, one coral band per page, one coral accent per drawing; only large type on coral. Verify: a screenshot of each screenful at 390 and 1440.
8. **States.** Selected, open and hovered cards use the coral border. Verify: in Playwright, click each tab and choice, open an accordion, hover each link card, read `border-color` (coral is `rgb(204, 120, 92)`).
9. **Patterns.** A medallion, a strip or a cap only; never layered; a medallion never fills its panel or sits behind running text; 60 to 80% on dark; a new kind has new geometry. Verify: `yarn check:patterns`; screenshots at 390, 768 and 1440.
10. **Drawings and icons.** Wordless, `aria-hidden`, one coral accent, aligned with the card's text; icons from the two icon modules; brand logos official. Verify: read the SVG; zoom the screenshot.
11. **Calm motion.** Nothing moves on its own; reduced motion is respected. Verify: watch the page idle for ten seconds; emulate `prefers-reduced-motion: reduce` in Playwright; every new `animate-` has its `motion-reduce:` partner.
12. **Works without JavaScript.** Every pane's and answer's words are in the server HTML; the first FAQ question is open. Verify: fetch the page with `curl` and search for the words.
13. **Headings and words.** One `h1`; every band an `h2`; heading text and levels, links, ids, JSON-LD and meta unchanged unless the marketer asked. Verify: the heading outline in Playwright; the diff of the page's `constants/`.
14. **Voice.** Nothing invented; every public figure has a named source; British spelling; "WizGrowth"; sentence case except menu names; no eyebrow labels; copy the marketer did not write has her approval. Verify: read every changed string in the diff.
15. **Keyboard and screen readers.** A visible coral focus ring on every tab stop; decorative art `aria-hidden`; icon-only buttons have a name. Verify: walk the changed section with Tab in Playwright.
16. **Widths.** Review at 390, 768 and 1440 wide. No sideways scroll at 320 and 1920: `document.documentElement.scrollWidth <= window.innerWidth`. Verify: Playwright at each width.
17. **A new page.** It has an entry in `src/app/constants/pages.ts` **[pages]**, opens with `PageHero` and ends with the coral close. Verify: `yarn check:pages`; screenshots.
18. **Logged.** The change has an entry in `design-system/changelog.md`. Verify: the diff.

Full recipe: `design-system/claude-system.md` ("Auditing a page"); ARCHITECTURE.md ("Checks: `yarn verify`").
