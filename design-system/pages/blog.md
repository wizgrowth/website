# Blog (`/blog/` and `/blog/<slug>/`)

Files: `src/app/(frontend)/blog/`. The header, footer, fonts, WhatsApp button and the site-wide enquiry dialog come from `(frontend)/layout.tsx`. The articles are not static: they are `blogInner` documents in Payload, read with `getPosts`, `getPost` and `getRecentPosts` from `src/app/components/wg/blog-data.ts`. The page chrome is typed code; the words are the CMS's. `/llms.txt` lists the articles through its own reader in the same file, `getLlmsArticles`, which selects the SEO-tab description besides the title, dek and dates; the index and the cards still read `getPosts` and `SUMMARY_SELECT`, which do not carry it.

## The look: the Claude look (redesigned 2026-11-27)

The blog used to keep its own look (the hand-off's journal: system sans and mono, white, ink and lime, lilac for the reading pages). On 2026-11-27 it moved onto the **Claude look** with every decision from the home redesign, like the other pages: serif display headings, an editorial header (headline left, paragraph right), the cream and dark bands that alternate, outline tiles, the settled text recipe, wordless flat drawings, the coral close. The lime, lilac, mono capitals and the lilac/lime stock photographs are gone. Every word, heading, link, id, event and JSON-LD node is kept except the small label "THE WIZGROWTH JOURNAL" above the headline (removed as on the other pages; the 404's "PAGE NOT FOUND" label too), and the labels that were written in capitals are sentence case ("Find your next read", "Explore topics", "Editor's picks", "Make it your next step", "Put this into practice", "Your reading progress", "From a good read to a good next step"). Arrow glyphs (↗ ↓ ← →) are Radix icons now.

## Testing needs fixtures (the local CMS has no posts)

Run `python3 design-system/tools/blog-fixtures/blog-fixtures.py apply` to put 27 test articles in (it backs up `blog-data.ts`), open `/blog/` and `/blog/fixture-article-1/`, and **`restore` when done** (it checks the file is byte-identical and deletes the fixtures; then force a CSS rebuild, see the Contact changelog entry). The blog test is `blog-test.mjs` in the scratch browser-check folder; it expects the fixtures and compares text with the legacy pages' saved HTML.

## Structure

```
(frontend)/blog/
  layout.tsx                      a passthrough: the blog takes the root layout's type baseline and focus ring
  page.tsx                        the index: <PageBreadcrumb/>, <Intro/>, <JournalHub> (with Spotlight and Picks inside), <BottomCta/>
  not-found.tsx                   an article that does not exist (centred, serif); also exports its own `metadata` (see "A missing article")
  constants/blog.ts  offers.ts    BLOG_META, BLOG_CRUMBS, BLOG_SCHEMA, PAGE_SIZE;  the call to action for each topic (`offerFor`)
  lib/pager.ts  article.ts        pageList; authorOf, formatDate, crumbsFor, shareImageOf, articleSchema
  components/                     SHARED BY THE INDEX AND THE ARTICLE
    cover-art.tsx                 SearchCoverArt, AnswersCoverArt: the flat drawings that replace the old stock photographs
    cover-image.tsx (client)      the article's picture, else the topic's drawing (also if the picture fails to load)
    enquiry-button.tsx            every call to action: opens the enquiry dialog (coral, or `outline` on the coral band)
    article-card.tsx              an outline card: cover, topic badge, title, dek, byline and arrow
    sections/                     the index's: intro, journal-hub (client), spotlight, picks, bottom-cta
  [slug]/
    page.tsx                      generateMetadata, <Schema/>, the sections, the reading grid
    components/sections/          banner, reading-rail (client), rail-cta, prose (Tldr, Faqs, ContextCta, Prose), author (Avatar, Publisher), related
    components/richtext/          the CMS rich-text renderer; block-convertor.tsx restyles the three in-body blocks (stat card, pull quote, inline CTA); link-convertor.tsx and link-href.ts give the body's own-site links their closing slash (see "Links in the body")
```

ESLint's type rule covers all of `blog/`, the renderer included. The old helpers (`Shell`, `Label`, `TopicChip`, `BlogCrumb`) and the old hand-drawn `WaIcon` are deleted; the trail is `PageBreadcrumb`, topics are the shadcn `Badge`, buttons are the shadcn `Button`, the FAQ is the shadcn `Accordion`, the search is the shadcn `Input`.

## The index (surfaces: canvas, cream, canvas with the coral band, then the dark footer)

| Piece | What it does |
|---|---|
| `PageBreadcrumb`, `Intro` | "Home / Blog", then an editorial header: the `h1` "Good ideas. / Clearer growth." (serif `display-xl`, the second line coral) left, "Practical thinking on search, content and websites. For the next step your business needs." right (the same measure as the other pages). |
| `JournalHub` **client** | A cream band. **Left rail** (from 1024px; sticky): the search (`Input` with an icon), "Explore topics" with a button per topic and its count (**the pressed one has the coral border**), and a cream call-to-action card with a `scales` pattern strip (the pattern's one use: see the registry). Below 1024px the rail is the search and the topics as wrapping chips (no counts, no card). **Right:** the spotlight and picks (server, passed in), then "Explore the journal." as a grid of outline cards (1, 2 and 3 columns), twelve to a page, with the pager (outline buttons; the current page has the coral border). **Every card is in the HTML**; the filter and the pager only `hidden` them. Behaviour, ids (`article-search`, `j-article-grid`, `j-result-count`, `j-results-title`, `article-empty`, `reset-search`) and the counts are unchanged. |
| `Spotlight` | **One dark card** (the bento's dark tile): the small line (the editor's `featuredLabel`, else "The editor's spotlight") and the topic badge, the title in serif `display-md` and the dek, "Read the article" in coral, the byline; the cover on the right. |
| `Picks` | "Worth your time." with two outline tiles (topic badge, title, byline, a 96px cover). |
| `BottomCta` | The coral call-out band: the headline and the inverse button on the coral, the small line and the sentence on a dark card (small text never on the coral). |

Cards (`ArticleCard`) have two sizes: `grid` (the index's, a 160px cover, two-line dek) and `related` (under an article). **The cover** is the post's picture or, if it has none or it fails to load, **a flat drawing** (`SearchCoverArt` for the search topics, `AnswersCoverArt` for the rest: ink hairlines and soft fills on the cream card with one coral accent, no words), replacing the old lilac and lime stock photographs. `/images/blog/*.webp` are no longer shown (their paths still mark the stock cover in `BLOG_COVERS` and appear in the Article JSON-LD's image when a post has no picture).

## The article

| Piece | What it does |
|---|---|
| `Banner` | `PageBreadcrumb` ("Home / Blog / <crumb>"), then an editorial header: the topic badge and reading time, the `h1` (serif `display-lg`), the dek (the intro style) and "Start reading" (to the first `h2`) on the left; the cover on the right; under a hairline the author row (avatar, name, role, the date, "Updated …" when it changed). |
| `ReadingRail` **client** | "In this article": the body's `h2`s with the current one marked (`aria-current="location"`, **a coral rule**), a reading percentage and meter (coral), and a thin coral progress line fixed to the top (above the site header). Beside the text from 1280px; a sticky folded bar above it below that (open on click, closes when a link is chosen). The reading line and the heading offsets (`scroll-mt`) are set for the sticky site header (and, below 1280px, the sticky bar). Pushes `article_view` and `article_read_progress` (50% and 90%). |
| `RailCta` | Under the contents on wide screens only: "Make it your next step" and the article's own offer, on a cream card. The rail is 288px wide (the longest offer label is a 235px button and the card's content is 240px): the card is `grid-cols-1`, or the no-wrap button pushes its content past the card's edge. If an offer label gets longer, measure it and widen the rail. |
| `Prose` | TL;DR (a cream card), the rich-text body, the FAQ (**the shadcn Accordion** as a ruled list, every answer in the HTML), the topic's call to action (`ContextCta`: **a dark card** with the page's coral button and, optionally, "or WhatsApp us"), and the author block (an outline card). The body's typography is the `BODY` class string in `prose.tsx`: **every style is a token** (running text body-md, the section heading serif display-md, h3 title-lg, h4 title-md, quotes serif display-sm with the coral rule, links coral, emphasis `title-sm` instead of a bold). The element rules apply to the rich text's own children only (`>div>`), so the in-body blocks set their own text. |
| `Related` | A cream band: "Keep the ideas going." and two outline cards. The editor's hand-picked related articles show first (the first two of them). When none are picked, `getRecentPosts(post.id, topicOf(post).value)` supplies them: the two newest other articles in this article's topic (its first category; an article with no category is filed under `general`), topped up with the newest others overall when the topic has fewer than two others. Never the article itself, never one twice. Added 2026-12-05 (before it was the two newest articles on the whole blog, which linked those two from almost every article). |
| In-body blocks | `StatCard` (a dark card, the figure large in serif and coral), `PullQuote` (serif with the coral rule), `InlineCta` (a cream card, the question in serif, a coral WhatsApp button and an outline button). |

Heading ids come from one rule (`headingSlug` in `blog/[slug]/components/richtext/headings.ts`) used by both the body and the rail, so anchors cannot drift.

**Share preview** (`generateMetadata` in `[slug]/page.tsx`, 2026-12-05). An article shares as an article: `og:type` is `article`, with `article:published_time` (the published date, else the created date) and `article:modified_time` (the updated date). The share picture, for Open Graph and for X: the SEO tab's picture (Facebook image, or Twitter image for X, then the SEO meta image), else the article's cover (`shareImageOf`, from the same `coverOf` the banner uses, using the media library's `sizes.og` when the upload has one), else the topic's stock cover. Picture URLs are absolute. `getMeta` does the work: the article page passes it `article` and `fallbackImage`; no other page passes either, so their metadata is unchanged.

**A missing article** (`blog/not-found.tsx`, 2026-12-06). The article address answers 404 with its own head, in the form the site-wide `not-found.tsx` uses: the absolute title "Article not found — WizGrowth", a short description (**draft**, not yet approved by the marketer), and `robots: { index: false, follow: false }`. A page's `robots` replaces the layout's whole object, so the layout's `index, follow` and its `googlebot` copy are gone; Next's own `noindex` for a 404 is still emitted beside it, and the two agree (`noindex` and `noindex, nofollow`). Open Graph and the Twitter card follow the title and description. The visible page is unchanged. The `!post` branch of `generateMetadata` in `[slug]/page.tsx` is only a fallback: once `notFound()` runs, the boundary's metadata is what is served. `getPost` reads one article with `limit: 1`, `depth: 2` and `pagination: false`, so Payload does not run the page-count query beside it (a miss costs one statement instead of two, a hit one fewer). `dynamicParams` stays at its default and `generateStaticParams` still returns `[]`: an article published after a build is rendered on its first visit, never hidden by a build-time list.

**Links in the body** (`blog/[slug]/components/richtext/link-href.ts` and `link-convertor.tsx`, 2026-12-06). **Internal article links are slash-normalised at render.** The site has `trailingSlash: true`, so a link typed without its closing slash costs a 308; `normaliseLinkHref(href)` adds the slash when the article is rendered, whatever the editor typed, and stored content is never changed. `link-convertor.tsx` wraps Payload's own `link` and `autolink` converters (both node types an editor can produce), runs the default, and swaps only `href` on the `<a>` it returns, so `target="_blank"` and `rel="noopener noreferrer"` (a link with "open in new tab") are whatever the default gives. The rules, in order:

1. Not http(s) and not a root-relative path: left as typed (`#jump`, `mailto:`, `tel:`, a protocol-relative `//host/path`, a bare `blog/post`).
2. An address on another host: left as typed.
3. The canonical host (from `CANONICAL_ORIGIN`, `wg/constants.ts`) and the same host without `www.` are internal, `http://` too; the scheme and host stay as typed.
4. A path under `/api/` (or `/api`) and a path whose last segment has a file extension (`.pdf`, `.png`): left as typed. A dot in an earlier segment (`/blog/v1.2/post`) does not count.
5. Otherwise the path gains a trailing slash if it lacks one; `?query` and `#hash` stay as typed (`/blog/x#pricing` becomes `/blog/x/#pricing`). A bare origin (`https://www.wizgrowth.com`) becomes `https://www.wizgrowth.com/`.

The inline call-to-action block's second button follows the same rule (a follow-up to #140, 2026-12-06): `block-convertor.tsx` passes its editor-typed `secondaryHref` through `normaliseLinkHref`, keeping the `/contact/` fallback for an empty field; nothing else in the block changed.

Not covered: a document link (`linkType: 'internal'`) renders as `#` with a console error, before and after, because the default converter has no `internalDocToHref` here. To check a link, put a temporary article with one link of each kind in the local database and compare the whole `<a …>` tags on a production build before and after (see the 2026-12-06 changelog entry).

## What is the same, and what is different from the old pages

| | |
|---|---|
| Same | Every word, heading, link, the cards and their order, the pager and its numbers, the topic counts, the search behaviour, the reading rail and its percentages, the offers per topic, the JSON-LD (Blog or Article, FAQPage, BreadcrumbList, plus anything in the CMS schema field), title, description, canonical and Open Graph tags (an article's Open Graph type and picture: see the next rows). |
| Changed (2026-11-27) | The Claude look (above); the FAQ is the shadcn accordion instead of native `<details>` (the answers are still all in the HTML); the contents rail's reading line accounts for the sticky site header. |
| Changed (2026-12-05) | An article's share metadata: Open Graph type `article` with its two dates, and its own cover (else the topic's stock cover) as the share picture when the SEO tab has none. The index's metadata is unchanged. |
| Changed (2026-12-05) | Which two articles "Keep the ideas going" shows when the editor hand-picked none: the newest others in the article's topic, topped up with the newest overall (was: the two newest on the blog). The band's markup, styles and wording are the same. |
| Changed (2026-12-06) | A link in an article's body (and the inline call-to-action's second button) that points at the site's own pages carries its closing slash in the rendered HTML (the address only; attributes, text and everything else are the same). Links to other sites, `#` jumps, `mailto:`/`tel:` and file links render as typed. |
| Changed | **Every enquiry button opens the site-wide enquiry dialog** (`EnquiryLink`, goal ticked only when nothing is ticked yet) instead of the old home dialog bound by `journal/app.js`. Without JavaScript the link still goes to `/#contact`. |
| Kept, in the shared dialog | The four enquiry events and the brief prefill of the old script, now for every page. Index buttons pass `source="journal"`; article buttons pass the article's slug and a brief "I would like to discuss: <article title>" (used only when the visitor has written nothing). See "Enquiry analytics" in [components.md](../components.md). `article_view` and `article_read_progress` are kept too. |
| Dropped | Smooth scrolling to anchors (the old stylesheet put it on `html`) and the old page's separate header and footer (the site-wide ones). |
| Fixed | A long FAQ question no longer pushes its "+" outside the column on a phone: it wraps. |
| Same quirk | A FAQ answer is at most 600px wide and has 25px under it (a rule leaked from the home page's FAQ); kept so the page does not change. The contents bar's "+" sits at the bar's edge on tablets in the old page; here it has the bar's padding. |
| Links | Within the blog, `next/link` (as before); to the rest of the site, plain `<a>`. |

## Proof run (2026-11-26)

The local CMS has **no posts**, so the blog cannot be seen with real content. Both versions were therefore built with the same 27 test articles (a rich-text body with every element and block, a TL;DR, FAQs, an author without a photo) in scratch copies, the legacy blog from before the change and the new one, and compared. The fixtures live only in those copies.

- Computed-style comparison of every text element, matched by tag and text, at 1440, 1280, 1000, 700 and 375: the index is identical in size, position and style; the article is identical from 1280 up and within 1px below it (the folded contents bar).
- Screenshots of `<main>` at 1440, 1280, 1100, 1000, 700 and 375: index heights equal; article heights equal from 1280 up, within 1px to 700px and one deliberate fix at 375 (the FAQ question that now wraps).
- 120 behaviour checks pass on the new blog: the topic filter, search, the empty state and its reset, the pager (states and pages), all 27 cards always in the DOM, both enquiry buttons opening the dialog, the article's heading ids and contents links, the current section and percentage while scrolling, the progress line, the analytics events, "Start reading", the FAQ, the offer for the article's topic opening the dialog with the right goal, the folded bar on tablets, the blog 404 and the site 404, no console errors, no horizontal scroll from 320 to 1920, and the content, links and JSON-LD in the server HTML. Every piece of text in the old pages' `<main>` is in the new ones.
- SEO against the old pages' HTML: title same, 16 head tags same, JSON-LD identical for the index and two articles; headings the same; links differ only by the new header and footer.
- `tsc` and ESLint clean.

## Proof run (2026-11-27, the Claude look)

With the fixtures applied (27 test articles, a rich-text body with every element and the three blocks, a TL;DR, FAQs, an author without a photo):

- `blog-test.mjs`: 121 of 121 (it was 120; one check added for the FAQ answers being in the DOM). Deliberate changes to its expectations: the trail's separators are icons, not "/"; arrow glyphs and capitals are ignored when comparing text with the legacy HTML, and the removed labels ("THE WIZGROWTH JOURNAL", "PAGE NOT FOUND") are listed; the pager's "Prev" and "Next" have icons; the FAQ is read as accordion buttons (`aria-expanded`) and `[role=region]` answers; the cover may be the drawing (`figure [role=img] svg`); "or WhatsApp us" has no glyph.
- Two things the tests found: the **reading line was written for a page without a sticky header** (the second section never became current: the offsets now clear the site header and the folded bar), and a **client component must not import the CMS barrel** (`cover-image.tsx` imported a value from `@/components/wg`, which pulls Payload into the browser bundle: import only types there).
- **Tailwind's `!` modifier breaks with the display tokens** (`!text-display-md` generated an invalid empty rule and the whole stylesheet failed to build): do not use `!` with `text-display-*`; scope the parent's rules instead.
- The type and spacing audit is clean on `/blog/` and an article at 1440, 768 and 390. It found a 40px padding on the search input (now 48) and a serif display style that had inherited weight 500 from a parent rule (fixed by scoping the body rules to the rich text's own children).
- `tsc`, ESLint (with `blog/` and the block converter added to the type rule) and Prettier clean. About 67, Contact 146, Work 62, the enquiry dialog 30 and the home suite still pass. Screenshots reviewed at 1440, 1000 and 390, and the index with the real (empty) CMS: the rail, "0 articles", "No articles found." and the coral band render.

## Sample articles for a local CMS (2026-11-28)

The local database starts with no articles. `design-system/tools/blog-seed/seed-blog.ts.txt` creates **five sample articles** (`blogInner`, slugs start with `sample-`) with every field filled (title, standfirst, breadcrumb, date, cover image, two categories each, reading time, side menu, four TL;DR points, a rich-text body of lorem ipsum with headings, lists, a link, bold and italic, a quote and the three blocks (stat card, pull quote, inline CTA), three FAQs, three related articles, and the whole SEO tab: title, description, image, keywords, robots, schema, canonical URL and both social cards), the first one featured (label, stat and caption), and **five placeholder cover images** (`media`, written to `./media`, which is git-ignored). Run it by copying the file to the repo root as `seed-blog.ts` and:

```
ISLOCALHOST=true NEXT_PUBLIC_SITE_DOMAIN= REVALIDATION_SECRET= npm run payload -- run seed-blog.ts
```

It refuses to run unless `ISLOCALHOST=true` (so uploads go to local disk, not S3: the S3 plugin is enabled whenever that variable is not `true`), unless the revalidation settings are blank (the posts' hook would otherwise ask the configured site to re-render), unless the database host is local, and when `sample-` posts already exist. `payload run` exits when the script's top level finishes, so the script awaits `main()` at the top level. `publishedBy` and `updatedBy` stay empty when the local database has no user (they are filled from the signed-in admin on a real save). To remove the samples, delete the `sample-` articles and the five `sample-cover-` media items in the admin. If the dev server runs with S3 enabled (`ISLOCALHOST` not `true` in `.env`), the covers' thumbnails will not load in the admin; the blog pages do not use them.
