# Design preferences: what the owner likes

The owner's taste, written down so every page and section is designed in the same spirit. It sits **on top of** [claude-system.md](claude-system.md): that file says what the system's tokens and rules are; this one says what kind of design the owner wants built with them. Captured on 2026-11-27 from their reactions while the home page was redesigned. **Evidence is listed for each point; what is inferred is marked.** Add to it whenever they say or show more.

## What they asked for or praised

| Liked | Evidence |
|---|---|
| **A centred, product-page hero**: a big two-line serif headline, one sentence, the action, then one large "product" card on a soft glow (the reference was amplemarket.com). | Asked for it by name after disliking the first home layout. |
| **Big cards at container width**, not a small card floating in white space. | "It looks like a small card, let's change it into a big card at container width." |
| **Creativity, balanced with pattern, gradient or images**, so no area feels empty. | "Needs to be creative with the design... might need to add a pattern or gradient or images to balance the white space." |
| **A card that shows its content expanded**: the picked tab's text on one side and a visual on the other, rather than a bare box of text. | Asked for "the tab expanded"; liked the photo with floating mock-ups. |
| **Editorial headers**: headline left, a short paragraph right, then the content. | Statement section: "that looks amazing, that was so cool." |
| **Small flat illustrations that say the idea without words** (rings closing in for "clarity", two overlapping circles for "together", a climbing stair for "moving", rings around a point for "people come back"). | Same reaction. The art was the main change. |
| **A dark call-out for the key line**, with a pattern behind it and one line in coral. | Same reaction. |
| **Following the Claude design system exactly**: type scale, spacing, line-height. | Asked whether we had followed it "regarding the spacing and line-height and everything", then wanted the misses fixed. |
| **Cutting filler copy**. | Removed "No jargon required. Start with the problem, not the channel." |

## The signature motif

Asked for on 2026-11-27: "a signature thing for our design... the geometric patterns on the ceilings of mosques. Those are so beautiful. When adding background images or for places to minimise white spaces we can add those patterns with some colours added to it." Built as `GeometricPattern`; see [signature-geometry.md](signature-geometry.md) for what was observed, how it is drawn and the rules. The images made earlier (the wordless illustrations) were also praised; the pattern joins them as the second recognisable device.

The owner's reading of the pattern work (2026-11-27): "I like the colour selections; the circles are nice." Two placements were tried: the pattern **covering the whole area**, and **one big circle with the pattern inside it**; they want to explore the second with different positions (centre, edge, corner, half inside). See the positions in [signature-geometry.md](signature-geometry.md).

They asked for the patterns to stay **simple** (2026-11-27): "not too complicated, like too many circles over the other; the third one is too much patterns on top of each other." The selected card's border is **coral**, not ink.

The approach section (2026-11-27): first "keep the black background, no patterns, add images", which I read as photographs; the owner answered "that is shit, don't go for photographs... use images like the ones you created for clarity, built together". **So: flat wordless illustrations, not photographs.** The patterns belong to the light panels (the disciplines), the illustrations to the statement tiles and the dark approach band, and photographs are used sparingly ("let's not use these type of photographs that much"): only the hero card's sunset remains.

## What they did not like

- **Small cards with lots of white space** around them.
- **The first home layout** (text left, a photo panel with a small card right): "I didn't like the layout of the homepage."
- **A section title pulled out above the card.** They tried it, then said "revert it, the previous one was better": the title and subtitle belong in the card's header, tabs on the right.
- **A background image that moves** when a tab is changed. "Fix that." Calm and still is better than clever.
- **Patterns stacked on patterns**: layers of overlapping circles (a rosette over a flower-of-life lattice inside a ringed medallion). One simple pattern at a time.
- **Dark borders for a selected state** (cards, pressed buttons, ticked pills): always the coral border. Said twice (the discipline cards, then the buttons inside the card), so it is a rule for every selected state.
- **Photographs** (stock-style scenes of water and boats) for a section: rejected on the approach band as "shit"; wordless flat illustrations in the system's colours are wanted instead.
- **Hand-built UI pieces and anything that disturbs the Next.js shape.** Components come from shadcn, one file each, imported from `src/app/components/ui/`.

## The principles (inferred from the above; the default unless they say otherwise)

1. **One strong centrepiece per section.** A big card, tile row or call-out at container width. Not several small things scattered across white space.
2. **No dead space.** If an area is empty, give it a pattern (dot grid, rings, a corner glow), an image, or a visual. Never leave a half-empty column.
3. **Show, don't only tell.** Put a visual beside the text: a photo with small mock-up chips over it, or a flat illustration of the idea.
4. **Illustrations carry no words.** They are drawn from the idea, in the system's colours, `aria-hidden`. That way the copy is the only copy and nothing drifts.
5. **Editorial typography.** Big serif display headings (weight 400, never bold), Inter for everything else, a short intro paragraph in the reference's `title-md`.
6. **Alternate the surfaces.** Canvas, cream, dark, and one coral call-out; never two neighbouring bands in the same surface. A dark card inside a light band is welcome for the key line.
7. **Coral is a spark, not a fill.** One coral accent per illustration, one coral line in a call-out, the page's single coral button. White text on coral only in large type.
8. **Calm motion.** Fades and small rises are fine; nothing that moves content or images around on its own or on a click. Always respect reduced motion.
9. **Less copy.** If a sentence only restates what the visual already says, cut it (ask first; words are ranking assets, see [pages/homepage.md](pages/homepage.md)).
10. **Fidelity to the spec.** Type, spacing and line-height come from the reference tables. After building, measure the page against them (see "Auditing a page" in claude-system.md).

## The pattern kit (what has been used, and where to copy it from)

| Pattern | How | File |
|---|---|---|
| **Circle geometry** (the signature) | `GeometricPattern`: `weave`, `rings`, `rosette`, `bloom`, `scales`, in cream hairlines with one soft coral accent, on the dark surface; quiet enough that the content is seen first; see signature-geometry.md | `components/pattern/`, `discipline-tour.tsx`, `sections/expertise.tsx` |
| **Dot grid** on a card or a tile | `radial-gradient(hsl(var(--foreground) / 0.12) 1px, transparent 1px)` at `16px 16px` on a light surface; `hsl(var(--on-dark) / 0.07)` at `22px 22px` on a dark one | `statement.tsx` (`DOTS`), `goal-switcher.tsx` (`PATTERN`) |
| **Corner glow on a dark card** | `radial-gradient(circle at 100% 0%, hsl(var(--primary) / 0.3), transparent 45%)` over the dot grid | `goal-switcher.tsx` |
| **Soft coral glow behind a card** | an absolutely positioned `-z-10` ellipse: `radial-gradient(ellipse closest-side, primary/0.34, primary/0.15 55%, transparent)`, kept inside the section so it never clips or scrolls sideways | `sections/hero.tsx` |
| **Photo with floating mock-up chips** | a rounded panel, the photograph filling it (fixed position), a light scrim, small canvas cards (a search result, a chat) floating over it, one coral chip | `goal-switcher.tsx`, `goal-visuals.tsx` |
| **Orbit rings** | concentric circles in `on-dark` at 10%, one coral ring, one coral dot; anchored to the card's corner on phones so it never sits behind the text | `value-art.tsx` (`OrbitArt`), `statement.tsx` |
| **Tile with an illustration** | an outline `Card`, the art in a cream, dot-gridded box above a `title-md` label | `statement.tsx`, `value-art.tsx` |
| **Editorial header** | a 12-column row: headline `lg:col-span-7`, paragraph `lg:col-span-4 lg:col-start-9`, aligned to the bottom | `statement.tsx` |

## A recipe for the next section

1. Pick the band's surface so it differs from both neighbours.
2. Write the header: a serif headline and one intro line.
3. Choose the centrepiece (a wide card, a row of illustrated tiles, a dark call-out). Give it a visual: a pattern, a photograph with chips, or flat illustrations of its ideas.
4. Draw any illustration from the idea, flat, in tokens, with one coral accent, no words, `aria-hidden`. Put it in `_homepage/components/<name>-art.tsx` (or the page's own components folder).
5. Check 1440, 768 and 390: illustrations move out of the way of text, nothing overflows sideways.
6. Run the type and spacing audit; fix anything off the reference tables.
7. Keep every word, id and link unless the owner says to cut one. Record the change in [changelog.md](changelog.md).

## Where it has been applied, and what could be next

- **Done:** the hero (centred stack and the wide goal card) and the statement section.
- **Also done:** the disciplines (a geometric pattern behind each illustration and as a strip on each card).
- **Candidates** (suggestions, not decisions; ask first): the approach steps (a small illustration per step in the pinned card), the academy journey (illustrated steps), the FAQ (a side panel with a pattern), the closing (the coral call-out with a ring pattern).

## Settled (do not re-ask)

**The medallion's edge and the pattern variety (2026-11-27):** every medallion had two circles, an ink outline and an orange ring on top; the owner asked to remove the orange one on top and make the **outer one orange**, for all patterns: **one orange ring, the circle's edge**. And: the inside of the circle can be **any polygon tiling, not only circles**, and **a different pattern every time** (never the same kind twice on a page). Recipe and registry: [signature-geometry.md](signature-geometry.md).

**Pattern uniqueness is site-wide (2026-11-27, after the Work page):** "each pattern created should be different from one another". Not different per page: **different everywhere**. Contact had reused `beads` and Work had reused `rings` (both already on the home page) and the owner corrected it. Every pattern kind is used in exactly one place; when none is free, create a new kind. Registry: [signature-geometry.md](signature-geometry.md).

**Text hierarchy and grouping (2026-11-27, "now it feels right"):** every block of text is three groups, [meta] [title + description] [actions], with 8 inside a group and 32 between groups, four visibly different tiers (serif or title-md ink title; body-md description; a small quiet meta line above; 14/500 coral actions smaller than the description), all from the design system's scale. The recipe and code are in [claude-system.md](claude-system.md), "Text rules".


The pattern and background of the disciplines section were approved on 2026-11-27: a cream panel, a medallion for the big backdrop (three positions, one per tab), full-coverage lattices in the small card strips, a coral border on the selected card, simple and never layered. The exact recipe is at the top of [signature-geometry.md](signature-geometry.md).

## Three rules from the Academy review (2026-11-28, "please save this rule")

1. **Patterns are the signature system: a medallion behind, or a lattice strip inside a card. Never a free-standing horizontal strip.** I put a horizontal pattern band under the header of a dark section ("Same method. Harder track.") and the owner asked what it was: "we already have our own signature style pattern system, that should be followed". A banner-like band that needs a pattern gets a **medallion** (a big circle with the pattern inside) in its empty side, the way the footer, the Tools band and the disciplines do (dark tone on a dark band, about 70% opacity, half off the right edge; below 1024px in the bottom corner, below the text). A **lattice strip** is only for the top of a small card (the Blog's rail card). Each pattern is still a kind used once on the whole site.
2. **An image inside a card is aligned with the card's content.** Either the card is centred and the drawing and the text share one centre line, or the card is left-aligned and the drawing's own left edge is flush with the text's left edge (crop the SVG's `viewBox` to the drawing so it has no invisible margin). Never a centred drawing over left-aligned text, or a drawing indented from the text beside it. (The price-tag drawing in the fees tile was indented from the price under it.) A drawing inside its own box (a cream or muted box that fills the card's width) is fine: the box is what aligns.
3. **Every major section is its own band.** A FAQ, the fees, the curriculum and the like are separate sections, each with its own heading, id and surface, never folded into another (the mentorship and owners pages had the FAQ inside the Fees band). Surfaces then alternate around them.

## Two more rules (2026-11-28)

4. **Every FAQ opens its first question on load.** The first card is always open (`defaultValue` on the accordion: the home page's FAQ, the blog articles' FAQ and every academy FAQ do it; the curriculum's first chapter too). Services' FAQs, still on native `<details>`, get the same when they are migrated. The answers stay in the HTML either way.
5. **Ticks are symmetric.** Radix's check icon is drawn on a slant and reads as tilted ("not properly rotated"). Use `TickIcon` and `CrossIcon` from `src/app/components/icons/lucide-icons.ts` (lucide's check, both strokes at 45 degrees). In a hand-drawn illustration keep a tick's two strokes at 45 degrees (a short `l5 5` then a long `l10 -10`, not a steeper long stroke) and centre it in its circle or box.

## Rules from the Academy hub review (2026-11-28)

6. **Cards in a row get a cap: a full-width pattern strip at the top of each card.** The owner on the Academy hub's three course cards: "give it a cap with full width patterns". The strip is as wide as the card and flush with its edges (the card clips it to its corners), one full-coverage lattice, hairline under it; **each card has its own pattern kind** and the tone of its own surface. A flat card with only text, in a row of cards, looks plain. See [signature-geometry.md](signature-geometry.md), rule 11. And a **dark card that is only text** (the Academy hero card) gets a **medallion** behind it, in the space the text leaves; chips on it take a solid dark background so the pattern does not show through them.

7. **A card that is a link turns its border coral on hover.** The owner: "when you hover on the cards make the border orange". Same colour as the selected state (`border-primary`), so hover and selected read as one language. Every link card has a real 1px border (transparent when the card has no hairline, so nothing shifts on hover): `border border-transparent hover:border-primary transition-colors`. Done for the Academy hub's audience and course cards and the Blog's article cards and picks; any new link card follows it. (The old hover was a grey border, `hover:border-foreground/30`.)
8. **A medallion is not a full-panel fill.** The trainer's panel had a circle bigger than the panel, so only the pattern showed and it read as full-width. A medallion keeps its circle visible: smaller than the panel on one axis, half off an edge or cropped into a corner, with the card in front of it smaller than the panel (the photo is 82% of the panel). Rule 10 in [signature-geometry.md](signature-geometry.md).

## Rules from the Services redesign (2026-11-28)

9. **Nothing moves on its own.** The old services pages had a rotating search query, a typing line, funnel dots, a marquee, scroll-drawn lines and a live pulse. All gone: a hero picture shows its first state; what the visitor operates (a picker, a list, a tab row) stays, and every state's words are in the server HTML. Same reason as principle 8 above ("calm motion").
10. **A band that is only a heading and a sentence is one dark `Callout` that is the heading** (`as="h2"`), with the second sentence in coral; it has no header above it. A first version repeated the second sentence as a pull quote under a header and read as redundant.
11. **A question before a FAQ is a `CtaCard`** (the sentence is the band's `h2`, one action, a `bunting` medallion). A family of pages shares its pattern kinds through its kit components; a page does not add a kind (signature-geometry.md rule 12).
12. **Every band has an `h2`.** Where an old band had only a small label, the label's words (or its old code comment) became the heading (the new words are listed in [pages/services.md](pages/services.md)).

## Not yet known

- Whether to **remove the hover styles** (the reference has none beyond the primary darkening on press). Asked on 2026-11-27, unanswered.
- Whether photographs or flat illustrations are preferred when both would work. So far: a photograph in the hero card, illustrations in the statement; both were liked.
- Whether the **glow and dot patterns** should appear in every section or stay occasional.

## References

- [amplemarket.com](https://www.amplemarket.com/): the hero's composition (centred headline, one big card on a soft glow, small floating cards).
- [getdesign.md/claude/design-md](https://getdesign.md/claude/design-md): the design system the site follows.
