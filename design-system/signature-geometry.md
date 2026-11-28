# The signature: circle geometry

> **STATUS: SETTLED (2026-11-27).** The owner approved the pattern and the background on the home page's disciplines section ("the pattern and background is set"). **Copy the recipe below for any new section; do not re-derive it.** The rest of this file is the reasoning, the full prop reference, the rules and the history of how it was found. Live code: `src/app/(frontend)/_homepage/components/sections/expertise.tsx` and `discipline-tour.tsx`; components in `src/app/components/pattern/`.

## The settled recipe

**1. The background is a cream panel.** `bg-card` (`#efe9de`), `rounded-xl`, clipped, with the pattern behind the content. Never the dark surface for this look.

```tsx
<div className="relative isolate grid place-items-center overflow-clip rounded-xl bg-card px-4 py-12 sm:px-8 lg:min-h-[560px] lg:px-16 lg:py-16">
  <div aria-hidden="true" className="absolute inset-0 -z-10">{/* the medallion goes here */}</div>
  {/* the content: an outline Card with p-6 sm:p-8 and the small shadow shadow-[0_1px_3px_rgba(20,20,19,0.08)] */}
</div>
```

**2. The big backdrop is a medallion**: one big circle with a simple pattern inside it, `tone="cream"`, as wide as 760 to 820px (a share of the panel on phones, `min(…px, 150–170%)`), **much bigger than the card on it**, in one of three positions:

| Position | `className` | Pattern inside | Used for |
|---|---|---|---|
| Half off the right edge | `right-0 top-1/2 w-[min(760px,150%)] -translate-y-1/2 translate-x-1/2` | `weave`, `size={56}` | Search |
| Cropped into the bottom-left corner | `bottom-0 left-0 w-[min(780px,160%)] -translate-x-1/2 translate-y-1/2` | `rings`, `size={52}` | Demand |
| Centred | `left-1/2 top-1/2 w-[min(820px,170%)] -translate-x-1/2 -translate-y-1/2` | `beads`, `size={44}` | AI visibility |

```tsx
<Medallion tone="cream" kind="beads" size={44}
  className="left-1/2 top-1/2 w-[min(820px,170%)] -translate-x-1/2 -translate-y-1/2" />
```

**3. Where the pattern is small (a strip on a card) it is not a medallion**: it is the same pattern as a **full-coverage lattice filling the strip's whole width and height**, on cream: `<div aria-hidden className="relative h-24 overflow-clip bg-card"><GeometricPattern tone="cream" kind="weave" size={40} /></div>` (`rings` at 36, `beads` at 24).

**4. The selected state is a coral border**: `data-[active=true]:border-primary` on the card (never a dark or ink border).

**5. Simple, never layered.** One pattern at a time. A medallion is the disc, the pattern, a soft vignette and **one orange ring that is the circle's own edge** (`border-primary/60`, no ink-coloured outline, no second ring on top of the pattern), nothing else. No pattern over another, no rosette over a lattice. Prefer circles that only touch (`beads`) or a single set (`rings`) to heavy overlaps (`bloom`, `scales`, `rosette`).

**6. Colours are the system's only**: ink hairlines at 15% on cream (cream hairlines on dark), one soft coral accent, `surface-cream` for tints. No teal, no amber.

**7. Calm.** Backdrops cross-fade (`transition-opacity duration-500`, with `motion-reduce:transition-none`); nothing moves, scales or rotates.

**8. Big backdrop: medallion. Small area: full lattice. One pattern per section.**

**9. A different pattern every time, across the WHOLE SITE (decided 2026-11-27, clarified the same day).** The owner's instruction is that **each pattern created is different from every other**: not just on one page. A kind is used in exactly one place (the card strip is the same pattern as its own tab's medallion, which is one use; the footer's `pentagons` is on every page, so no other place may use it). The first reading, "never the same kind twice on a page", let Contact reuse `beads` and Work reuse `rings` from the home page, and was corrected. **Before adding a pattern, look at the registry below and take a kind nobody uses; if none is free, add a new kind to `geometric-pattern.tsx`** (`stars` and `crosses` were added this way for Contact and Work). **The inside of the circle can be any polygon tiling, not only circles.**

**10. The system has two forms and no third (decided 2026-11-28).** A backdrop is a **medallion**; a small area on a card is a **full-coverage lattice strip**. A free-standing horizontal strip band under a section header is not part of the system (the Academy's "How it works" band had one and it was replaced by a medallion). On a dark band the medallion is `tone="dark"` at about 70% opacity, half off the right edge in the space the text leaves empty (`-bottom-64 -right-24 w-[340px]` on phones, `lg:right-0 lg:top-1/2 lg:w-[620px] lg:-translate-y-1/2 lg:translate-x-1/3`), with the text kept to the left 58%. **A medallion is never sized to fill its panel** (the trainer panel's circle covered the whole panel and read as a full-width pattern; the owner asked for the circle approach, on an edge or half way): it is smaller than the panel on at least one axis, half off an edge or cropped into a corner, and the card in front of it is smaller than the panel so the circle shows.

**11. A card can carry a cap (decided 2026-11-28).** A **cap** is the strip at the top of a card, as wide as the card and flush with its edges (the card clips it to its rounded corners), filled edge to edge by one full-coverage lattice (`h-28` on desktop, hairline `border-b` under it). It is the "lattice strip inside a small card" form, used where several cards stand in a row. **Each card in the row gets its own kind** (the three Academy course cards: `blocks`, `herringbone`, `pinwheels`), on the tone of the card's surface: `cream` on a cream or outline card (the cap is `bg-card`), `dark` on a dark card. The card body below keeps its padding; only the cap is flush. Live code: `academy/components/sections/courses.tsx`.

**12. A family of pages can share one kind through one component (decided 2026-11-28, Services).** "A kind is used in exactly one place" is a rule about places in the code and on the page, not about how many pages render it: the Academy's `florets` is in the shared hero card of all four academy pages, and the Services' four kinds are each in one shared kit component used by the hub and seven pages (`ServiceHero`'s `kagome`, `Callout`'s `twelvefold`, `CtaCard`'s `bunting`, the hub panel's `quilt`). A page of the family never adds a kind of its own for a heading-and-a-sentence band: it uses the kit component, or a wordless drawing.

To reuse on another section, change only the kind per idea (keep the same kind for the same thing everywhere), the position, and the content card. Components: `Medallion` (`pattern/medallion.tsx`) and `GeometricPattern` (`pattern/geometric-pattern.tsx`).

---

The site's recognisable motif: **circles on lattices, the grids that Islamic geometric design is built on** (overlapping circles, tangent rings, rosettes of circles), drawn quietly in the system's own colours. The owner asked for a signature after the mosque-ceiling tilework ("those are so beautiful") to fill empty areas and sit behind cards, then asked for it **calmer, in the design system's colours, and in circles** ("I liked circles, the images you created for the previous section had circles"). It is **our own geometry**, constructed in code; no photograph or tile is reproduced.

## What was observed, and where the design went

Photographs of ceilings and domes on Wikimedia Commons were studied for structure and mood (nothing was copied or shipped): the Lotfollah dome in Isfahan (CC BY-SA, Phillip Maiwald), the muqarnas and star-lattice ceilings of the Fatima Masumeh Shrine, Qom (CC BY-SA, Amir Pashaei), the Shah-i Zinda tilework in Samarkand (CC BY, Patrick Ringgenberg) and a girih tiling diagram (CC BY-SA, İnfoCan). They show radial rosettes, bands drawn as two fine parallel lines, star-and-polygon lattices, and gold, turquoise and deep blue.

The trial and error, in order:

1. **Star lattices in teal, amber and coral** (an 8-pointed star and cross lattice, a 12-pointed hex lattice, a rosette of stars). They looked like the ceilings and were **too strong**: saturated lines, coloured fills, and colours (teal, amber) that are not the site's. Retired.
2. **Hankin's "polygons in contact" method** (rays from each edge midpoint, each stopped at the first it meets) on four tilings at several angles: right for some (6^3 at 60°, 4.8.8 at 45°), stray marks on others. Not used.
3. **Circle patterns in cream, coral and the dark tints**, drawn as a sheet of six and compared on dark and cream grounds: bloom, weave, rings, scales, rosette, halo. The owner's preference for circles and a quiet tone settled it. Five ship as kinds; the halo is the statement section's `OrbitArt`.
4. **Fine tuning on the page**: the accent dots in the bloom read as a dotted grid and were removed; the haze that overlapping soft fills build up was lightened; the rosette was sized to peek out above and below the card.

## The kinds

| Kind | What it is | Where it is used |
|---|---|---|
| `weave` | Two square lattices of circles half a step apart: cream hairlines crossed by coral ones. | Search: the panel and the card strip. |
| `rings` | Tangent concentric rings on a square lattice, tinted in a checkerboard, a coral dot in the tinted ones. | Demand: the panel and the card strip. |
| `rosette` | Twelve overlapping petal-circles round a coral centre, a ring of small circles outside. One big medallion, not a lattice. | Not used now (overlapping circles; it was layered over `bloom` and was too much). |
| `beads` | Circles that only **touch**, on a hexagonal lattice: a hairline circle with a centre dot, every other row tinted coral. Nothing overlaps: the quietest kind. | AI visibility: the panel's medallion and the card strip. |
| `triangles` | The triangular tiling: equilateral triangles sharing their edges, one up-pointing triangle in three tinted coral. **Polygons.** | Academy hub, the trainer's portrait panel (a cream medallion half off the right edge). |
| `squares` | A grid of squares, each with a diamond joining the middles of its sides; alternate squares tinted coral with a coral diamond. **Polygons.** | Not used yet. |
| `pentagons` | The **Cairo tiling**: congruent pentagons (four equal sides, one shorter) that fit with no gaps (regular pentagons cannot tile); one orientation in four tinted coral. Built from the dual of the snub square tiling (`cairoPentagons()` in `geometry.ts`). **Polygons.** | Not used yet. |
| `octagons` | The classic 4.8.8 tiling: octagons on a square lattice with a diamond in each gap (tinted coral), each octagon carrying a smaller one turned 22.5 degrees. **Polygons, not circles.** | The FAQ's medallion. |
| `hexagons` | A honeycomb of pointy-top hexagons sharing their edges; one cell in three is tinted coral with a smaller hexagon inside. **Polygons, not circles.** | Not used yet. |
| `stars` | Eight-pointed stars, each a single outline (the shape two squares make when one is turned 45 degrees), tips touching along the axes, a small coral square in every gap between four stars. A calm interlaced lattice. | Contact's booking panel (medallion, centred). |
| `crosses` | The tiling of the plane by Greek crosses (five unit squares each, shifted by (2, 1) or (-1, 2)); one cross in five tinted coral with its centre square outlined. **Polygons (12-gons).** | Work's flagship panel (medallion, half off the right edge). |
| `dodecagons` | The 3.12.12 tiling: twelve-sided cells sharing their edges on a hexagonal lattice, an equilateral triangle tinted coral in every gap. Large, quiet cells. **Polygons.** | Academy, the 12-week course's Tools band (a dark medallion half off the right edge, 70% opacity). |
| `niches` | Rows of pointed arches (the shape of a prayer niche) laid like bricks, each row half an arch along; the corner pieces above each arch tinted coral. A curved family: arches, not circles or polygons. | Academy, the mentorship's "How it works" band (a dark medallion). |
| `hexagrams` | Six-pointed stars, each one outline, their tips touching along the six lattice directions, a small coral ring in every gap. | Academy, the business owners' "How it runs" band (a dark medallion). |
| `blocks` | The rhombille tiling ("tumbling blocks"): each hexagon cut into three rhombi meeting at its centre, so the lattice reads as stacked cubes; one face in each cube tinted coral, one a shade of the surface, one open. **Polygons.** | Academy hub, the 12-week course card's cap (full lattice, cream, `size={16}`). |
| `herringbone` | Brickwork twice as long as it is wide, laid in a zigzag: a horizontal brick with a vertical one standing on its left end, repeated along a staircase; every other vertical brick tinted coral with a coral edge. Verified as an exact cover of its 4 x 4 repeat. **Polygons (rectangles).** | Academy hub, the mentorship card's cap (full lattice, cream, `size={14}`). |
| `pinwheels` | The snub square tiling (3.3.4.3.4): squares turned 15 degrees one way and the other in a checkerboard, touching at their corners, an equilateral triangle in every gap; the squares turned one way tinted coral. Shares its construction with the Cairo pentagons (`snubSquareTiles()` in `geometry.ts`). **Polygons.** | Academy hub, the business owners card's cap (full lattice, dark, `size={24}`). |
| `florets` | The 3.4.6.4 tiling: a hexagon with a square on each of its six edges (the petals) and an equilateral triangle in every gap between squares; the triangles tinted coral. **Polygons.** | Academy, the hero card on all four academy pages (a dark medallion, half off the right edge, 70% opacity, `size={22}`). |
| `kagome` | The 3.6.3.6 tiling (the trihexagonal tiling): hexagons (each a solid tile with a smaller hexagon turned 30 degrees inside) touching at their corners, an equilateral triangle in every gap, the triangles that point up tinted coral. A net of six-pointed stars. **Polygons.** | Services, the hero card on the hub and all seven service pages (a dark medallion, 70% opacity, `size={20}`; half off the **left** edge behind the proof column on the service pages, half off the right edge on the hub's growth check). |
| `twelvefold` | The 4.6.12 tiling: large twelve-sided cells, each with a smaller tinted dodecagon inside, touching their neighbours across a square (tinted coral), a hexagon between every three. Verified as an exact cover (areas add up). **Polygons.** | Services, the `Callout` (the dark statement card under a cream band's header; a dark medallion half off the right edge, 60%, `size={12}`). |
| `bunting` | The elongated triangular tiling (3.3.3.4.4): a row of squares, a row of triangles pointing up and down in turn, squares again half a square along; the triangles that point down tinted coral. **Polygons.** | Services, the `CtaCard` (the dark question-and-button card before a FAQ; a dark medallion half off the right edge, 60%, `size={20}`). |
| `quilt` | The Pythagorean tiling: squares of two sizes (three units and two) that fit with no gaps, each large square with a small one on its right; the small squares tinted coral. Repeats every 13 units. **Polygons.** | Services hub, the services panel (a dark medallion cropped into the bottom-right corner, 60%, `size={8}`). |
| `maze` | A Truchet maze: a 36 x 36 grid of cells, each holding two quarter-circle arcs that join the middles of its sides (turned one way or the other by a seeded generator, so the drawing is identical on the server and in the browser). The lines wander and close into loops. One path through it is traced in **coral**, entering at the edge, winding toward the middle and stopping at a coral point ("the way in ends nowhere"). **Not a repeating tile**: one drawing (like the rosette), drawn mirrored so the thread enters from the side of the circle that shows, and scaled to cover its box; `size` is ignored. A curved family. | The 404 page (a dark medallion half off the right edge of the dark card, 80% opacity, 640px on desktop). |
| `jali` | A lattice screen (a *jali*): two sets of diagonal lines cross to make diamonds; every other diamond is a tinted tile with a smaller coral-edged diamond inside, and a small coral ring sits where the lines cross. Verified as a periodic tiling (repeat 2u x 2u). **Polygons.** | The forms' dark panel: `FormDialogContent`, shared by the site's enquiry dialog and the academy's lead sheet (a dark medallion half off the bottom-left corner, 70%, `size={18}`). |
| `bloom` | The flower of life: circles on a hexagonal lattice, hairlines only. | Not used now (it is a lot of overlapping circles). |
| `scales` | Overlapping scales: rows of circles, each covering the one above, three rings in each. | Blog: the strip on the index rail's call-to-action card (a full-coverage lattice, not a medallion). |

Regular pentagons do not tile the plane, so the pentagon kind is the Cairo tiling of congruent (not regular) pentagons. The polygon kinds exist because the owner asked (2026-11-27) for patterns inside the circle that are **different from the circle patterns already made**: use a polygon kind when a section sits next to one that already uses a circle kind.

## Two ways to place it

1. **Full coverage**: the lattice fills the whole area (`GeometricPattern` on its own). Calm, even, a textile.
2. **A single big circle with the pattern inside it** (the **medallion**, `Medallion`): one disc, a shade off the surface, the pattern filling it from its centre, a soft vignette taking it out toward the rim, and **one orange ring as its edge**. It is **positioned** by its `className`, and where it sits changes the whole feel:

| Position | How | What it does |
|---|---|---|
| **Half off an edge** | `right-0 top-1/2 -translate-y-1/2 translate-x-1/2` (or the mirror) | The most elegant: a half-circle rising from the edge, beside the content. |
| **Cropped into a corner** | `bottom-0 left-0 -translate-x-1/2 translate-y-1/2` (a quarter shows) | Fills one corner and leaves the rest of the panel quiet. |
| **Centred** | `left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2` | A halo behind the content: the circle must be **much bigger than the card on it** (about 820px behind a 640px card), or the pattern is hidden and only the rim shows. |

How the three positions came about on the home page's disciplines (2026-11-27): search half off the right edge (`weave` inside), demand in the bottom-left corner (`rings` inside), AI visibility centred (`beads` inside; it first had a `rosette` drawn over a `bloom`, which was too much and was removed). **The owner chose to keep the medallion for the big backdrop.** Where the pattern is small (the strip on a card) it is **not** a medallion: it is the full-coverage lattice, filling the strip's whole width and height (`weave`, `rings`, `beads`). The size of a medallion is a share of the panel on phones (`w-[min(760px,150%)]`), so the circle stays proportionate. **All three positions were kept, one per tab, and the owner then said the pattern and background are set** (see the recipe at the top).

## Colour

Only the system's: **cream hairlines** (`on-dark` at 15%) on the dark surface, **ink hairlines** (`foreground` at 15%) on a cream card, **one coral accent** (hairlines at 50%, a soft tint at 15%, a solid centre dot), and `surface-dark-elevated` (or `surface-cream`) for the tinted cells. The `tone` prop picks the set. There is no teal and no amber in it.

## Using it

**A medallion** (`src/app/components/pattern/medallion.tsx`): `<Medallion kind="weave" size={56} className="right-0 top-1/2 w-[min(760px,150%)] -translate-y-1/2 translate-x-1/2" />` inside a positioned, clipped parent. `kind` is any lattice kind (not `rosette`); `children` are drawn over the pattern, inside the circle (keep it empty or put one simple thing there; do not stack another pattern). `tone` as below.

**A lattice or a rosette** (`geometric-pattern.tsx`; helpers in `geometry.ts`):

`GeometricPattern` is a server component; it fills its **positioned parent** and is always `aria-hidden`.

```tsx
<div className="relative overflow-clip bg-surface-dark">
  <GeometricPattern kind="weave" size={72} />      {/* a lattice: size is its scale, in px; add tone="cream" on a cream surface */}
  ...content...
</div>

<GeometricPattern kind="rosette" className="left-1/2 top-1/2 size-[720px] -translate-x-1/2 -translate-y-1/2" />
```

| Prop | Values |
|---|---|
| `kind` | circles: `beads`, `weave`, `rings`, `bloom`, `scales`, `rosette`; polygons: `triangles`, `squares`, `pentagons`, `hexagons`, `octagons`, `stars`, `crosses`, `dodecagons`, `niches`, `hexagrams`, `blocks`, `herringbone`, `pinwheels`, `florets`, `kagome`, `twelvefold`, `bunting`, `quilt`, `maze` (one drawing, not a tile), `jali` |
| `tone` | `dark` (default; on `bg-surface-dark`) or `cream` (on `bg-card`) |
| `size` | the lattice scale in px: its circle radius or pitch (defaults 32 beads, 44 bloom, 72 weave, 56 rings, 28 scales, 22 stars, 16 crosses, 40 dodecagons, 16 niches, 26 hexagrams, 16 blocks, 14 herringbone, 22 pinwheels, 14 florets, 20 kagome, 12 twelvefold, 20 bunting, 8 quilt, 18 jali); the rosette ignores it |
| `centered` | start the lattice at the middle of the box (the medallion does this, so the circle is symmetric) |
| `className` | positioning and sizing; add `opacity-*` to soften it further |

Strokes are one pixel at any size (`vector-effect: non-scaling-stroke`).

## Rules for using it

1. **Fill empty areas and backdrops**: a panel behind an illustration, a strip on a card, a corner of a call-out. Never behind body text.
2. **Quiet.** Hairlines and a faint tint; if you notice the pattern before the content, turn it down (`opacity-*`, a larger `size`, fewer accents).
3. **Sit it on the surface the tone names**: dark surface, `tone="dark"`; cream card, `tone="cream"`. The `scales` kind paints its own ground, so the tone must match.
4. **Pick the kind by meaning and keep it for that thing.** The same pattern appears as the big medallion and, as a full lattice, in the strip on that discipline's card, so the two are linked.
5. **Big backdrop: a medallion. Small area: a full lattice.** A medallion needs room to be read as a circle; in a small strip let the lattice fill the whole width and height.
6. **Calm.** Patterns cross-fade; they never move, scale or rotate on their own.
7. **Keep it simple: one pattern, never layers.** Do not put a pattern over another or stack rings on a lattice (the AI tab's first version had a `rosette` over a `bloom` inside a ringed medallion and was "too much"). Prefer circles that touch (`beads`) or a single set (`rings`) to ones that overlap heavily (`bloom`, `scales`, a `rosette`). A medallion has one coral ring and a vignette, nothing more.
8. **One strong pattern per section.** Do not tile it behind everything.
9. **Only the system's colours**, as lines and tints. Never a surface, text or a button.

## Registry: which pattern is used where (keep it current)

| Kind | Used by |
|---|---|
| `weave` | Home, disciplines, Search tab (medallion and card strip) |
| `rings` | Home, disciplines, Demand tab (medallion and card strip) |
| `beads` | Home, disciplines, AI visibility tab (medallion and card strip) |
| `octagons` | Home, FAQ (medallion) |
| `pentagons` | The footer (medallion on the dark surface, 80% opacity) |
| `stars` | Contact, the booking panel (a cream medallion, centred, behind the form card; `size={42}`) |
| `crosses` | Work, the flagship panel (a cream medallion half off the right edge, behind the dark figure card; `size={18}`) |
| `hexagons` | About, the opening panel (a cream medallion, centred, behind the flywheel card) |
| `squares` | About, the story's dark call-out (dark tone, half off the right edge, 60% opacity) |
| `scales` | Blog, the index rail's call-to-action card (a full-coverage strip, `size={22}`, not a medallion: the use it was suggested for) |
| `triangles` | Academy hub, the trainer's portrait panel (a cream medallion **half off the right edge**, `w-[min(440px,100%)]`, `size={40}`; the photo is 82% of the panel's width so the circle shows beside it; it was a full-panel circle and read as a full-width pattern) |
| `dodecagons` | Academy, the course's Tools band (medallion, `size={44}`, dark) |
| `niches` | Academy, the mentorship's How band (medallion, `size={20}`, dark) |
| `hexagrams` | Academy, the business owners' How band (medallion, `size={30}`, dark) |
| `blocks` | Academy hub, Courses band, card 1 (cap, full lattice, `size={16}`, cream) |
| `herringbone` | Academy hub, Courses band, card 2 (cap, full lattice, `size={14}`, cream) |
| `pinwheels` | Academy hub, Courses band, card 3 (cap, full lattice, `size={24}`, dark) |
| `florets` | Academy hero card, shared by the hub and the three course pages (medallion, `size={22}`, dark, 70%) |
| `kagome` | Services hero card: the hub (growth check, medallion half off the right edge) and the seven service pages (`ServiceHero`, half off the left edge), one shared kit use; `size={20}`, dark, 70% |
| `twelvefold` | Services `Callout` (shared by every statement band on the hub and the service pages), `size={12}`, dark, 60% |
| `bunting` | Services `CtaCard` (shared by the service pages' closing questions), `size={20}`, dark, 60% |
| `quilt` | Services hub, the services panel (`size={8}`, dark, 60%, cropped into the bottom-right corner) |
| `maze` | The 404 page (`(frontend)/not-found.tsx`): the dark card's medallion, with the coral thread; the only kind that is a single drawing and not a repeating tile (besides the rosette) |
| `jali` | The forms' dark panel (`FormDialogContent`, `size={18}`, dark, 70%): one shared component, used by every dialog form (the enquiry dialog, the academy's lead sheet) |
| `bloom` | free for a medallion (`triangles` is the busiest; `bloom` and `scales` are heavy overlaps the owner disliked). `rosette` is one big drawing, not a lattice. **Once these are used, add new kinds** (ideas: a trihexagonal/kagome star lattice, an ogee arch lattice, a 12-fold star, interlaced circles and diamonds) |

## Where it is used, and what could be next

- Used: **the footer** (a `pentagons` medallion half off the right edge of the proof panel, behind the review cards, on the dark tone: `opacity-80`, because the dark tone's tints turn muddy brown at full strength and vanish at half); the FAQ (`octagons` in a medallion cropped into the **bottom-left corner** of a panel the **full width of the container**, filling the empty space under the heading: the owner asked that the panel span the container, and that the pattern go where the white space is); the home page's disciplines section (`DisciplineTour`): a medallion behind each illustration (three positions, one per tab, settled) on a **cream panel** (`bg-card`, `tone="cream"`) and, in the strip on each card, the same pattern as a full lattice filling the strip, also on cream. The picked card's border is coral.
- To try next (suggestions, not decisions): the approach's pinned card, the academy's price card and the closing call-out, using the recipe at the top with `beads`, `rings` or `weave` (not `bloom` or `scales`, which overlap).
