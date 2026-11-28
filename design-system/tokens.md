# Design tokens

> **The current look is the Claude design system: see [claude-system.md](claude-system.md) for its colours, type scale, radii and rules.** Every page is on it (the last, Services, moved on 2026-11-28). This file documents the **old** tokens below; a few are still read by one or two files (`paper`, `ink`, `surface`, `font-display`), the rest are unused and can be deleted in a cleanup. **Deleted on 2026-11-28 with the services redesign:** the `chrome-*` and `svc-*` colours, `font-chrome` and `font-chrome-mono`, the `ease-chrome` and `ease-svc` easings, and 17 keyframes (`blink`, `live-pulse`, `triage-swap`, `scan`, `caret-blink`, `seo-meter`, `demand-*`, `content-highlight`, `social-*`, `web-*`, `consult-marquee`).

All tokens are in `tailwind.config.js` under `theme.extend`. Use the Tailwind class, never the raw value. The old look: warm white paper, near-black ink, an Albert Sans headline over a Newsreader serif body, square black buttons, and the WizGrowth lime used only for small marks.

## Colour

Colours are OKLCH. Opacity modifiers (`bg-paper/50`) do not work on OKLCH tokens in Tailwind 3; use an arbitrary value with `oklch(... / 0.5)` if you need transparency.

| Class (`bg-`, `text-`, `border-`, ...) | Value | Use |
|---|---|---|
| `paper` | `oklch(98.4% 0.004 95)` | The page background. |
| `paper-2` | `oklch(96.4% 0.007 90)` | Hovers, the academy offer side, the footer. |
| `paper-3` | `oklch(93.6% 0.009 88)` | Segmented-control track, the pressed chip. |
| `surface` | `oklch(99.7% 0.002 95)` | White cards and fields (artifacts). |
| `ink` | `oklch(18% 0.005 95)` | Text, buttons, the thumb. |
| `ink-2` | `oklch(33% 0.006 95)` | Secondary text, paragraphs. |
| `subtle` | `oklch(47% 0.008 95)` | Captions and labels (6.6:1 on paper). |
| `rule` | `oklch(89% 0.006 95)` | Hairlines. |
| `rule-strong` | `oklch(78% 0.008 95)` | Field and chip borders, underline decoration. |
| `lime` | `oklch(91.6% 0.177 126)` | The brand lime (#c5f86b). Marks, avatars, progress. **Never a large fill, never text on paper.** |
| `lime-deep` | `oklch(45% 0.12 136)` | Lime used as text or a border on a light ground. |
| `fail` | `oklch(50% 0.17 27)` | Error text. |
| `field-base` | `oklch(95.8% 0.012 95)` | The ground under a colour wash. |

Contrast rule: body text on `paper` must reach 4.5:1. `subtle` on `paper`, `paper-2` and `paper-3` passes. Check any new pairing.

### Washes (soft colour fields behind artifacts)

Use with `bg-field-base`: `bg-wash-lime`, `bg-wash-sand`, `bg-wash-mist`. Applied by `MediaPanel tone="lime" | "sand" | "mist"`. A wash is decoration: no text sits directly on it, only on an artifact card.

## Type

| Class | Family | Notes |
|---|---|---|
| `font-display` | Albert Sans (400, 500), from `--ff-display` | Headings. Always add it to `h1` to `h4`: headings do not inherit it. |
| `font-ui` | Albert Sans | Buttons, labels, captions, artifacts. |
| `font-body` | Newsreader 400, from `--ff-body` | Paragraphs, leads. Default on the page wrapper. |

`--ff-display` and `--ff-body` are set by `next/font` on the page wrapper element in `page.tsx`. A migrated page must do the same.

| Class | Size | Line-height / tracking | Use |
|---|---|---|---|
| `text-display` | `clamp(2.75rem, 4.6vw+0.75rem, 5rem)` | 1.02 / -0.035em | Hero `h1`. |
| `text-display-s` | `clamp(2.25rem, 3.2vw+0.75rem, 3.5rem)` | 1.04 / -0.035em | The closing `h2`, the statement pull line (desktop). |
| `text-section` | `clamp(2rem, 2.6vw+0.9rem, 3.25rem)` | 1.04 / -0.035em | Section `h2`. |
| `text-title` | `clamp(1.25rem, 0.6vw+1rem, 1.5rem)` | 1.2 / -0.02em | Item titles. |
| `text-lead` | `clamp(1.125rem, 0.4vw+1rem, 1.375rem)` | 1.5 | The line under a heading. |
| `text-figure` | `clamp(3rem, 5vw+1rem, 5.5rem)` | 1 / -0.04em | A large figure (the ₹30,000 price). |
| `text-lg` (1.125rem) | | | Body size on the wrapper. |
| `text-sm` (0.875rem) | | | Captions, labels, footer text. |

Gotcha: a custom size sets its own line-height and tracking. If you need a different one at a breakpoint, add `lg:leading-[1.16] lg:tracking-[-0.015em]` **after** it (see `Statement`).

Headings are one weight (400). Medium (500) is for buttons, labels and short emphasis only. Do not add other weights.

## Shape, depth, motion

| Class | Value | Use |
|---|---|---|
| `rounded-control` | 4px | Buttons, fields, small panels. |
| `rounded-card` | 10px | Artifacts, the academy offer, the enquiry dialog. |
| `rounded-media` | 6px | Colour panels and photo panels. |
| `rounded-full` | | Pills: chips, the segmented control, round icon buttons. |
| `shadow-float` | | Artifacts floating on a panel. |
| `shadow-card` | | The WhatsApp button. |
| `animate-rise` `animate-fade` `animate-grow` `animate-settle` `animate-blink` `animate-drop-item` | 420ms (settle 4.5s) | Entrances. Always add `motion-reduce:animate-none`. |
| `ease-expo` | cubic-bezier | Transitions. |

## Spacing

Tailwind's default scale, plus `30` (7.5rem). The design's steps map as: 8px `2`, 12px `3`, 16px `4`, 24px `6`, 40px `10`, 64px `16`, 96px `24`, 144px `36`. Keep to these; do not invent one-off values.

## Services and academy pages (the hand-off look): gone

The hand-off look of the academy (redesigned 2026-11-28) and of the services (redesigned 2026-11-28) is gone with its tokens: arbitrary sizes, desktop-first breakpoints and per-page breakpoint sets, `chrome-*`/`svc-*` colours, Courier labels. Both sections now use the Claude tokens and Tailwind's own breakpoints (768 / 1024 / 1280): see [claude-system.md](claude-system.md) and [pages/services.md](pages/services.md).

## Blog (the journal's look)

The blog is a third look, kept on purpose ([pages/blog.md](pages/blog.md)). Fonts `font-blog` (system sans: `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI"`) and `font-blog-mono` (`ui-monospace, SFMono-Regular, Consolas`). Colours are arbitrary values (`#626562` secondary text, `#e3e5e2` rules, `#f8f8f8` bands, `#f5f3fc` and `#30294b` for the violet-tinted TL;DR and tags) beside the old `chrome-ink`, `chrome-lime` (both deleted) and `chrome-lilac`. Breakpoints are the design's own, written desktop first with `max-[N]:` (1279, 1100, 1000, 800, 760, 700) and `min-[1280px]:` for the wide reading layout.

## Do not

- Do not use `text-black`, `bg-white`, or any default Tailwind palette colour on migrated pages. (The services layout's `bg-white` is the design's own white, not the home page's paper.)
- Do not use gradients other than the three washes. No glow, no glass blur, no purple-to-blue.
- Do not add uppercase or letter-spaced labels. Labels are sentence case in `font-ui`, a step smaller. (Exception: the services pages, above, whose design is built on them.)
- Do not put lime text on paper (contrast ~1.2:1).
