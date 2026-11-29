# The Claude design system (the site's look from 2026-11-27)

The owner chose to follow the design system described at <https://getdesign.md/claude/design-md> (an independent analysis of Claude's look, not affiliated). Components come from **shadcn/ui**, themed with those tokens. This file says what that means in practice. Every page is on it: the home page, the header, the footer and the enquiry dialog first, then About, Contact, Work, the Blog, the Academy and, last, Services (2026-11-28).

## The rules

1. **Components are shadcn files in `src/app/components/ui/`, one file per component, themed once.** Button, Card, Badge, Input, Textarea, Label, Checkbox, RadioGroup, Tabs, Accordion, Separator, NavigationMenu, Sheet, Dialog, Collapsible. A page, a section or a feature **imports only from these files** (`@/app/components/ui/button`), never from `@radix-ui/*` and never straight from the shadcn CLI. A new component is added with `npx shadcn@latest add <name>`, then edited in its own file to the Claude tokens, then used.
2. **Do not hand-build a primitive.** A button, card, tab set, accordion, field, dialog, sheet or menu is a `ui/` component. If one is missing, add it to `ui/` (rule 1). The old hand-made primitives (`button/`, `container/`, `section-head/`, `surfaces/`, `text-link/`, `step-list/`, `closing-cta/`, `breadcrumb/`) stay only while a page still on the old look uses them; they are deleted as the last user moves.
3. **Compose, do not fork.** Variants live in the `ui/` file (`cva`). A page passes `variant`, `size` and a `className` for layout (`w-full`, `flex-[1_1_220px]`, `justify-self-start`), not for colour or shape. `buttonVariants()` merges with `tailwind-merge`, so it can be put on an `<a>` or an `EnquiryLink` and a passed class wins.
4. **One page = server components that compose `ui/` pieces.** A `ui/` file that uses Radix hooks is a client file (`'use client'` at its top); importing it from a server component is fine, the boundary is the `ui/` file. Only the widget that holds state (`GoalSwitcher`, `DisciplineTour`, `SearchDemo`, `ApproachScroller`) is a client component of the page.
5. **Everything reads without JavaScript.** Panels that Radix would unmount are mounted with `forceMount` and hidden by CSS (`data-[state=inactive]:invisible`, or `hidden`), so the words are in the server HTML. The accordion's `forceMount` is built in: a closed item is `hidden`, not removed.

## The look, as tokens

The values are in `tailwind.config.js` and as HSL variables in `(frontend)/global.css`. One light theme only (the reference has no dark mode).

| Role | Class | Value |
|---|---|---|
| Page | `bg-background` (`bg-canvas`) | `#faf9f5` |
| Text | `text-foreground` / `text-body` / `text-muted-foreground` / `text-faint` | ink `#141413` / `#3d3d3a` / `#6c6a64` / `#8e8b82` (captions and placeholders only) |
| Cream bands and cards | `bg-muted` / `bg-card` (`bg-secondary`) / `bg-surface-cream` | `#f5f0e8` / `#efe9de` / `#e8e0d2` |
| Dark bands and cards | `bg-surface-dark` / `bg-surface-dark-elevated`, text `text-on-dark` / `text-on-dark-soft` | `#181715` / `#252320`, `#faf9f5` / `#a09d96` |
| Lines | `border-border` (`border-hairline`), `border-hairline-soft` | `#e6dfd8`, `#ebe6df` |
| Coral | `bg-primary`, `text-primary-foreground`, `bg-primary-active`, `text-primary-active` | `#cc785c`, white, `#a9583e` |
| Status | `text-destructive`, `success`, `warning`, `teal`, `amber` | `#c64545`, `#5db872`, `#d4a017`, `#5db8a6`, `#e8a55a` |

Type (Newsreader for display, Inter for everything else; weights 400 and 500; **display is serif at 400, never bold**):

| Class | Size / line / tracking | Use |
|---|---|---|
| `text-display-xl` | 64, **32 below 768px** (the reference's own figure) / 1.05 / -1.5px | The page's `h1` (with `font-serif`) |
| `text-display-lg` | 48, 36 below 768px / 1.1 / -1px | Section `h2` (`font-serif`) |
| `text-display-md` | 36, 28 below 768px / 1.15 / -0.5px | A large statement (`font-serif`) |
| `text-display-sm` | 28 at every width / 1.2 / -0.3px | Callout headlines, pricing names and prices, the dialog title (`font-serif`) |
| `text-title-lg` / `-md` / `-sm` | 22 / 18 / 16, weight 500, line 1.3 / 1.4 / 1.4 | `-lg` plan labels; **`-md` feature-card titles and intro paragraphs (lead text, in `text-body-strong`)**; `-sm` tile and list labels, emphasised 16px text |
| `text-body-md` / `-sm` | 16 / 14, line 1.55 | Paragraphs |
| `text-caption`, `text-caption-uppercase` | 13 / 12 (tracked), weight 500 | Badges, captions |
| `text-nav-link` | 14 / 1.4, weight 500 | Nav items, tabs, form labels, any 14px emphasised text. Buttons are 14 / 500 / **line 1** (in `ui/button`) |

**Every text style on a page must be one of these rows** (display only as serif; nothing else is serif except the logo wordmark). Do not combine a size with a weight or line-height of your own (`text-body-sm font-medium`, `leading-tight`, `font-normal` on a title, `text-2xl`, `text-base`): pick the token for the role. Audit with the script in "Auditing a page" below.

### Text rules (read before adding any text)

> **STATUS: SETTLED (2026-11-27).** The owner approved the hierarchy and the grouping on the home page's search result block ("now it feels right"). Rules 1 to 3 below are the approved result: **copy the recipe, do not re-derive it.** Equal gaps between everything was rejected twice, and so was a result where the links matched the description in size.

**The approved recipe, a block of text in three groups** (live code: `search-demo.tsx`, the result at the bottom of the card):

```tsx
{/* three groups: 32 between them, 8 inside a group; a hairline with 24 above the block */}
<div className="mt-6 grid gap-8 border-t border-border pt-6">
  {/* 1. meta: small and quiet, above the title */}
  <div className="flex items-center gap-3">
    <span className="grid size-7 place-items-center rounded-full bg-secondary text-caption">Y</span>
    <span className="grid">
      <strong className="text-nav-link text-foreground">Your brand</strong>
      <small className="text-caption text-muted-foreground">Illustrative search result</small>
    </span>
  </div>
  {/* 2. title + description: ONE group, 8 apart */}
  <div className="grid gap-2">
    <h3 className="font-serif text-display-sm text-foreground">The title</h3>
    <p className="text-body-md text-body">The description.</p>
  </div>
  {/* 3. actions: 14/500 coral, smaller than the description */}
  <p className="flex flex-wrap gap-x-6 gap-y-2 text-nav-link text-primary-active">...links...</p>
</div>
```

The same shape is used by the goal card's tip, the discipline cards, the AI pane, the approach steps, the academy and the closing call-out. For a new block: name its groups, wrap each in `grid gap-2`, put the groups in `grid gap-8`, and pick the tokens from the table below.

**1. One token per piece of text, chosen by its role. Never a loose size, weight, line-height or tracking.** The size, weight, line-height and tracking of a text element come from exactly one of the classes in the table above. `text-sm`, `text-lg`, `text-2xl`, `font-medium`, `font-normal`, `leading-*`, `tracking-*` and `text-[1.5rem]` are banned in the new-look code (rule 7). Colour, `font-serif` for display, `text-balance`, `tabular-nums` and `uppercase` are free.

| The text is | Token | Colour |
|---|---|---|
| The page's `h1` | `font-serif text-display-xl` | ink |
| A section `h2` | `font-serif text-display-lg` | ink (`on-dark` on a dark band) |
| A big statement, a callout line | `font-serif text-display-md` | ink / `on-dark` |
| A card's headline in a call-out, a price, a dialog title, a mock-up's headline | `font-serif text-display-sm` | ink |
| The paragraph under a heading (the intro, lead text) | `text-title-md` | `text-body-strong` (`on-dark-soft` on dark) |
| A feature card's title, an accordion question | `text-title-md` | ink |
| A tile or list label, a small emphasised line, a stat | `text-title-sm` | ink |
| Running text | `text-body-md` | `text-body` (`on-dark-soft` on dark) |
| Fine print, footer text, small secondary text | `text-body-sm` | `text-muted-foreground` |
| A link **inside a paragraph** | `text-body-md` | `text-primary-active` (the reference's `text-link`: body-md, coral; the darker coral is for contrast) |
| A **standalone link or CTA link on its own line** (sitelinks, "Inside the academy", a card's link) | `text-nav-link` / `buttonVariants({ variant: 'link' })` (14/500) | `text-primary-active` (the reference's `button-text-link`: the button type, no box) |
| A nav item, a tab, a form label, a footer link | `text-nav-link` | ink / muted |
| A badge, a caption, a credit line | `text-caption` | muted |
| A category tag | `text-caption-uppercase uppercase` | muted |
| A button | the `Button` / `buttonVariants()` (14/500/line 1) | per variant |

**2. The hierarchy ladder (every block of text has these tiers, and each must be clearly different from the next).** A reader should see the order at a glance, before reading a word. Each tier differs from its neighbour in **at least two** of: size, face and weight, colour. Never two neighbouring tiers with the same size and weight.

| Tier | What it is | Style | Colour |
|---|---|---|---|
| 1. Title | The headline of the block | `font-serif text-display-*` (a section, a callout, an offer) or `text-title-md` (a feature card, a list item) | ink |
| 2. Description | The running text under it | `text-body-md` (`text-title-md` for a section's intro line) | `text-body` (`text-body-strong` for an intro line) |
| 3. Meta | Who or what it is about: a source, a label, a credit, a note | `text-nav-link` for the name, `text-caption` or `text-body-sm` for the rest | ink for a name, `text-muted-foreground` for the rest |
| 4. Actions | The links or buttons that follow | `text-nav-link` / `buttonVariants` (14/500): **smaller than the description**, never the same size | `text-primary-active` / coral |

Meta comes above the title and is the smallest and quietest tier (a 14/500 name and a 13 muted line), so it never competes with the title. Actions come last and are visibly separate from the description (smaller, coral, and a bigger gap above).

**3. Grouping by space (so the groups read as groups).** A block is made of **groups**, and the space *between* groups must be clearly bigger than the space *inside* them, or the eye sees one undivided column. In a typical block there are three groups: **[meta] [title + description] [actions]**. The title and its description are ONE group (tight); the source line above and the links below are each their own group (a clear break). Use the design system's spacing scale (4 / 8 / 12 / 16 / 24 / 32 / 48 / 96) only:

| Space | Value | Token |
|---|---|---|
| **Inside a group** (a title and its description; a label and its value; list rows) | **8**; scaled up for a bigger title: display-md 12, display-lg 16, display-xl 24 | `xs` (and `sm`, `md`, `lg`) |
| **Between groups** in a block or card | **32** | `xl` |
| A block and the content above or below it | a hairline with 24 on each side, or the next band (96) | `lg`, `section` |
| paragraphs inside a group | 16 | `md` |
| items in a list | 8 (12 when each is a card or tile) | |
| a card's edge and its content | 32 (24 on phones) | `xl` |

Tailwind: inside a group `gap-2` (8); between groups `gap-8` (32) on the block's grid, or `mt-6` on a child that already has a `gap-2` above it (8 + 24 = 32). Wrap each group in its own `grid gap-2` and put the groups in a `grid gap-8`; do not rely on margins stacked on one flat list. **Worked example, the search result** (`search-demo.tsx`): a hairline, 24, then group 1 [avatar + source name 14/500 ink + "Illustrative search result" 13 muted], 32, group 2 [the title, 28 serif ink; 8; the description, 16 body], 32, group 3 [the three links, 14/500 coral]. Measured on the page: 32 / 8 / 32.

**4. Display sizes are exact steps.** The tokens are the phone sizes; a small plugin at the bottom of `tailwind.config.js` sets the reference's sizes from 768px up (`.text-display-xl/lg/md`). There is no fluid in-between size: at 767px and at 768px you see one of two values, never a third (checked at nine widths).

**5. The wordmark is the only text outside the scale.** It is the `Wordmark` component (`components/wordmark/`); do not style the logo anywhere else.

**6. Hidden text counts.** A tab pane or an accordion answer that is not showing is still text on the page. The lint rule (6) checks it; the runtime audit visits every tab and opens every accordion item.

**7. It is enforced, not just written down.** ESLint (`no-restricted-syntax` in `eslint.config.mjs`) fails the build's lint on any loose type utility in `_homepage/`, `about/`, `contact/`, `work/`, `blog/`, `academy/`, `services/` (and `payload-components/richtext/block-convertor.tsx`), `components/header`, `footer`, `enquiry`, `pattern`, `contact-band`, `band`, `faq-list`, `page-hero` and `breadcrumb/page-breadcrumb.tsx`. When a page moves onto the Claude look, add its folder to that list. The `ui/` files are excluded (a shadcn component sets its own text: a button is 14/500/line 1). The runtime audit is `design-system/tools/audit-scale.mjs` (see "Auditing a page"): run it on every page you build, at 1440, 768 and 390.

Shape: `rounded-xs` 4, `rounded-sm` 6, `rounded-md` 8 (buttons, fields, tabs), `rounded-lg` 12 (cards), `rounded-xl` 16 (large panels), `rounded-full` (pills, icon buttons). Depth is colour, not shadow: a card is a colour block with no border (cream, dark, coral) or a hairline (outline); the only shadows are the floating WhatsApp button and the dropdown. Spacing is the reference's scale only: 4 / 8 / 12 / 16 / 24 / 32 / 48 / 96 (`1 2 3 4 6 8 12 24`), plus 20 (tiles), 64 (the footer and the dark CTA band) and the input's 10 / 14 and the tab's 8 / 14. **Section padding is 96px (`py-24`)**, 64px (`py-16`) on phones, which is our reading of the reference (it gives no phone figure); the hero band is 96px too. Cards are padded 32px (`p-8`; 24px on phones), code and tile cards 24px, a coral callout 48px (`p-12`), the footer 64px. Gaps and paddings of 2, 10, 28, 40 are wrong. The page width is Tailwind's `container` (centred, up to 1200px, gutters 16 / 24px).

**Pacing: never two consecutive bands in the same surface.** Alternate canvas, cream (`bg-muted`), dark (`bg-surface-dark`), then coral for the one callout, and the dark footer. The home page runs canvas (hero), cream (statement), canvas (disciplines), dark (approach), canvas (academy), cream (FAQ), canvas (the coral close), dark (footer). A feature card is cream (`Card` default) or canvas with a hairline (`outline`); a card title is `title-md`. Breakpoints are Tailwind's (768 / 1024 / 1280).

## Forms (redesigned 2026-11-28)

The owner: "redesign our forms" (the enquiry dialog, "Where should we grow next?"). The settled shape:

- **A form in a dialog is two panes** (`FormDialogContent`, `src/app/components/form-dialog/`): a dark panel with the heading in serif (the second half coral), one sentence, the reassurances as coral ticks, the phone and email as link tiles and the `jali` medallion; the form on the canvas beside it. One shell for the enquiry dialog and the academy's lead sheet, so every dialog form looks the same. The shadcn `DialogTitle` is now serif (it was sans, which is why the old dialogs looked unlike the pages).
- **Choices that are a list of options are tiles**, not bare pills: an icon in a circle (a Radix icon chosen by meaning), the label and the real checkbox (`GoalTile` in `enquiry/enquiry-fields.tsx`); the picked one takes the coral border (the system's selected state); an odd last tile spans both columns.
- **Groups follow the text recipe**: 32 between groups, 8 between a label and its field, 16 between fields in a row. A group's label is `text-nav-link`, with its hint in muted text after it; the optional details are a cream card with a coral border when open.
- **Actions**: the coral WhatsApp button and the outline email button side by side, the status line under them (a live region), the link for the third way last.
- **The type and spacing audit now opens the dialogs** (`design-system/tools/audit-scale.mjs`): the enquiry from the header's "Let's talk" (on a phone from the menu sheet) in its error state and with the optional details open, and the academy's lead sheet in its error state, all submitted empty so nothing is sent. It found a `text-body-sm` label inside a medium-weight trigger and a select with 40px of right padding (now `pr-12`).

## How the `ui/` components are themed

| File | What the Claude spec became |
|---|---|
| `button.tsx` | `default` = coral with white text, 40px, `rounded-md`, 14px/500/line 1; **hovering and pressing darken it to `primary-active`** (`#a9583e`; the reference darkens on press only, the owner asked for the hover on 2026-11-28); disabled = `primary-disabled` + muted text. `outline` = canvas + hairline (also the inverse button on a coral callout). `secondary` = cream. `dark` = `surface-dark-elevated` (the only secondary on dark; it never inverts to light). `ghost`, `destructive`, `link` (coral-dark text, no box: `h-auto p-0`). Sizes `default` (the spec's only one: 12 / 20 padding, 40px), `sm` (a small inline button) and `icon` (36px round). **There is no large size**: a bigger button is not in the reference. Focus = 2px coral ring. **One coral button per view.** |
| `card.tsx` | Variants `default` (cream), `outline`, `soft`, `dark`, `dark-elevated`, `primary` (the coral call-out). 12px radius, no shadow. `CardHeader`/`CardContent` pad 24px (32px from `md`); `CardTitle` takes `as="h2" \| "h3" \| "h4"`. |
| `badge.tsx` | Pills: `default` (cream), `outline`, `coral` (uppercase, sparingly), `destructive`. |
| `input.tsx`, `textarea.tsx` | 40px, 14px/10px padding, hairline border; focus = coral border + 3px ring at 15%; `aria-invalid` = red border. |
| `label.tsx`, `checkbox.tsx`, `radio-group.tsx` | Checked state is **ink**, not coral (coral is for the action). |
| `tabs.tsx` | Category tabs: transparent and muted, the active one on cream. `TabsContent` has `mt-6`; pass `mt-0` to remove. |
| `accordion.tsx` | Items have two variants (`variant` on `AccordionItem`): **`rows`** (default): a hairline under each, an 18px/500 question, a chevron that turns; **`cards`**: each item is its own rounded canvas card with a hairline, the **coral border when open** (the selected state) and the answer pulled up to sit 8px under its question (use `className="py-6"` on the trigger). `forceMount` on the content keeps closed answers in the HTML and the item animates a grid row (`0fr` to `1fr`, keyframes `accordion-rows-*`) at **300ms, linear**, both ways. **Do not animate it with a CSS transition or a measured pixel height:** Radix switches transitions off while it measures, and it measures once at load, while a `forceMount` answer is collapsed (0px), so the first opening of each item would jump. |
| `navigation-menu.tsx`, `sheet.tsx` (`side="full"` for the phone menu), `dialog.tsx`, `collapsible.tsx`, `separator.tsx` | Canvas surfaces, hairline borders, the dimmed page is `surface-dark` at 60%. Layers: the sticky header is `z-[100]`; dialogs and sheets are `z-[300]`/`z-[310]`. `navigation-menu.tsx` is shadcn's: one shared viewport, content slides 13rem and fades when switching (do not replace this with a crossfade or independent panels: the owner asked for it by name). Our changes: the viewport is centred under the menu (shadcn's is left-aligned), its size eases over 200ms, content durations 200/150ms. |

shadcn's own semantic names (`bg-primary`, `bg-secondary`, `bg-muted`, `bg-accent`, `text-muted-foreground`, `border-input`, `ring`) are mapped to this palette in `global.css`; use them inside `ui/` files and the Claude names (`surface-*`, `on-dark`, `hairline`) in pages.

## Icons and brand logos

- **A brand logo is the official shape, never hand-drawn.** Get it from Simple Icons (https://simpleicons.org, CC0, `https://cdn.jsdelivr.net/npm/simple-icons@<version>/icons/<name>.svg`) or the brand's own asset, put the path in **one** component under `src/app/components/icons/` (as `WhatsAppIcon`) and use that component everywhere. Colour comes from the text colour (`fill-current`) so the logo follows the surface: cream on dark, ink on cream, coral as the accent; the brand's own green is not used (the palette is the system's).
- **Generic icons come from Radix Icons** (https://www.radix-ui.com/icons, `@radix-ui/react-icons`), imported **only** in `src/app/components/icons/radix-icons.ts` and re-exported from there (the same one-file rule as the shadcn components). Choose each icon by what the thing is about (a magic wand for AI visibility, a pencil for content, a speech bubble for social, a magnifying glass for search, a target for demand, a reader for a written plan, a rocket for freshers, bars for professionals, a person for owners). They are 15px glyphs on a pixel grid: use `size-4` (buttons) or `size-5` (menu tiles), the text colour, `aria-hidden`, and put the accessible name on the link or button around them. The shadcn `ui/` files keep their own lucide icons (chevron, close, check); the two sets are not mixed inside one component.
- A few simple hand-kept glyphs (the mail and phone in the closing tiles, the Instagram, LinkedIn and X in the footer) predate this and can move to the Radix set or to official brand paths when touched.
- The Instagram, LinkedIn and X glyphs in `footer/social-links.tsx` are hand-kept paths; replace each with its Simple Icons path the same way if one looks off.

## Where we deviate from the reference, and why

- **White on coral is 3.3:1**, below AA for small text. The spec asks for it; we keep it for buttons (14px/500) and the coral card, but **set only large type (24px and up) on the coral call-out**, and use the inverse button (`outline`) on it. The owner has been told. A darker coral for text would be `primary-active` (4.8:1).
- **Text links are `text-primary-active`** (`#a9583e`), not `#cc785c`: the lighter coral is too faint on the canvas.
- **Checkbox and radio marks are ink when checked**, not coral, but the **selected state of a button-like thing is always a coral border** (`border-primary`): a pressed preset button (`aria-pressed:border-primary`), a ticked choice pill in the enquiry dialog (`has-[[data-state=checked]]:border-primary`), the picked discipline card (`data-[active=true]:border-primary`). **Never a dark or ink border for a selected state.**
- **Fonts**: the reference uses licensed faces; Newsreader and Inter are the free stand-ins (`fonts/fonts.ts`; `albertSans` stays for pages still on the old look).
- **Hover styles.** The reference says nothing changes on hover except the primary darkening on press. We darken the coral button on hover too (to the same `primary-active`) and add a quiet cream hover to the outline, secondary and ghost buttons, the menu items, the tabs and the footer links (and an underline on hover for links), so they read as clickable. Say if you want these removed.
- **Dropdown, WhatsApp button, the home hero's card** carry the small shadow so they read as floating.
- **The home hero has a soft coral glow** behind the card (a radial gradient of `primary` at 34% fading out) and the card has a coral corner glow over a dot grid: the reference system is flat colour blocks, but the owner asked for the Amplemarket hero layout and a creative card, which rely on both. Do not copy the glow or the pattern to other sections.
- **The signature pattern** ([signature-geometry.md](signature-geometry.md)) is circle geometry in the system's own colours only (cream or ink hairlines, one coral accent, the elevated surface tints); a first version in teal and amber was too strong and was dropped. It is a decorative motif the owner asked for, kept to fills, backdrops and strips, never a surface, text or a button.
- **The hero is centred**, not the reference's 6 / 6 split (headline left, card right): the owner asked for the Amplemarket layout. The goal card is `rounded-xl` like the reference's hero card.
- **Phone sizes** other than the h1 (64 to 32) are our reading: the reference gives no others, so each display size steps down one notch below 768px (48 to 36, 36 to 28; display-sm stays 28). They are exact steps, not fluid.
- **The wordmark** is a logo, set in the serif at 26px (header) and 32px (footer), outside the scale: the `Wordmark` component.
- **Muted text** (`#6c6a64`, 5.3:1) is used for captions where the reference uses muted-soft (`#8e8b82`, 3.3:1), for contrast.

## Migration state (2026-11-28)

**Done: everything.** Foundations (tokens, fonts, `ui/`), header, footer, the enquiry dialog, WhatsApp button, the home page, About, Contact, Work, the Blog, the Academy, Services (the hub and seven pages) and the 404 page. Nothing is on an old look any more. The old tokens (`chrome-*`, `svc-*`, the Arial and Courier fonts) were deleted with the services redesign, and the last old ones (`paper`, `ink`, `lime`...) on 2026-11-30. Shared page parts, extracted from the Academy at their second use: `src/app/components/{band,page-hero,faq-list,contact-band}`.

## Moving a page onto it (the recipe)

1. List what the page needs; map each piece to a `ui/` component (a tab set is `Tabs`, a list of questions is `Accordion`, a framed block is `Card`, a status or tag is `Badge`, a call to action is `buttonVariants()` on a link). Add what is missing to `ui/` first.
2. Rewrite the sections with those pieces and the tokens above: `container` for width, `py-16 md:py-24` between sections, alternate canvas, cream (`bg-muted`) and dark (`bg-surface-dark`) bands, serif display headings, one coral button per view.
3. Keep every word, heading level, link, id, JSON-LD and meta tag ([migration-playbook.md](migration-playbook.md)); if a shadcn piece changes a heading level (the accordion's question is an `h3`), note it in the page doc.
4. Delete the old primitives that nothing uses any more.
5. `tsc`, ESLint, the page's browser test, the 320 to 1920 no-horizontal-scroll check, the production build.

## Auditing a page

Measure the rendered page; do not trust the class names. The tool is `design-system/tools/audit-scale.mjs`. It reads the computed size, weight, line-height, tracking and face of every visible text element and checks that each is one of the type table's rows, and it flags every padding and gap that is not on the spacing scale (decoration marked `aria-hidden` is exempt: it is geometry). It **clicks through every tab and opens every accordion item first**, so panes that are not showing are measured too. On the contact page it also drives the booking form through its error, calendar and time-slot states (it stops before "Confirm", so nothing is booked): a form's states are text too, and it caught a 6px label gap in the shared text field that no tab-click would have.

```
npm i --no-save puppeteer-core          # not a project dependency
node design-system/tools/audit-scale.mjs http://localhost:3000 / 1440
node design-system/tools/audit-scale.mjs http://localhost:3000 / 768
node design-system/tools/audit-scale.mjs http://localhost:3000 / 390
```

It exits 1 if anything is off the scale. Then check the band pacing by eye. The home page passes at 1440, 768 and 390 (8 states each, over a thousand text measurements); About and Contact pass too (Contact: 7 states).
