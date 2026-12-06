# Changelog

Newest first. One entry per change: **what**, **why**, **follow next time**. Add an entry whenever you change the design system or migrate a page.

---

## 2026-12-06 (three page descriptions shortened to the marketer's approved texts)

Ticket #141 of spec #138 (the technical SEO test of the live site, 6 December 2026). Only the `description`, `og:description` and `twitter:description` of three pages change. Titles, canonicals, every other tag, the JSON-LD and every word on the pages are the same.

**Why.** The descriptions of the Services hub, Marketing Consultation and About were 169, 167 and 166 characters, so search results cut them off. The marketer approved a shorter text for each, character for character, all under 160. They are her words, not drafts.

**What**

| Page | Constant | Before | After |
|---|---|---|---|
| `/services/` | `HUB_META.description`, `services/constants/hub.ts` | 169 | 154 |
| `/services/marketing-consultation/` | `CONSULT_PAGE.description`, `services/marketing-consultation/constants/consult.ts` | 167 | 145 |
| `/about/` | `ABOUT_META.description`, `about/constants/about.ts` | 166 | 158 |

- **The texts.** Hub: "WizGrowth services: SEO, AI Search Visibility, demand generation, content marketing, social media and web development, connected around measurable growth." Consultation: "Marketing consultation for a clear view of what is working, what is wasting budget and what to do next. Audit, numbers and a written 90-day plan." About: "WizGrowth is a growth marketing agency and academy in Kochi, Kerala, founded by Vismaya Babu. Client work shapes the course; trained talent powers the agency."
- **Each constant reaches one place: the `fallback` of `getMeta`** (the hub in `services/page.tsx`, the consultation through `getServiceMetadata` in `services/lib/service-seo.ts`, About in `about/page.tsx`). None of the old or new sentences is in visible copy, in a JSON-LD block (the consultation's `Service` node has its own, different description and is untouched), in `/llms.txt` (its page lines are the registry's `note`s) or in the registry. That is why the change is safe as approved: she approved them as search descriptions only.
- **Not touched**: the three CMS-driven descriptions (AI Search Visibility, Content Marketing, Demand Generation), their code fallbacks, `src/migrations/`, the CMS.
- **Checked**, production build (`next start` on its own port) before and after, same local database, no CMS value overriding the three code strings locally: the three tags on each of the three pages equal the approved text exactly (154, 145 and 158 characters); the whole `<head>` of each page differs by those three lines only (same number of tags); the heads of the other 14 registry pages and of one article are identical, so their descriptions are too; the three pages' JSON-LD and `/llms.txt` are identical.

**Follow next time**

- **A CMS SEO description wins over the code string.** The hub reads the `services` global, so a description filled in its SEO tab overrides this one; the consultation and About have no CMS record. The live test measured 166 to 169 characters, the lengths of the old code strings, which says live is serving them; the live admin was not looked at (agents never read it).
- **The three CMS-driven descriptions are still long** (the seeded local values are 167, 173 and 167 characters). They are the marketer's to paste in the admin, and the seed migration is not edited.

---

## 2026-12-06 (blog: internal links in an article's body get their closing slash at render)

Ticket #140 of spec #138 (the technical SEO test of the live site, 6 December 2026). Nothing a visitor sees changes; only the address inside some `<a href>` in an article's body. Stored CMS content and the CMS schema are not touched.

**Why.** The site uses `trailingSlash: true`, so an internal link typed without its closing slash (for example `/blog/how-to-choose-digital-marketing-course`) answers 308 before the real page. The test found 22 such links in 13 live articles, and the marketer would otherwise have to edit each by hand and remember the rule for every new article.

**What**

- **`blog/[slug]/components/richtext/link-href.ts`**: one pure function, `normaliseLinkHref(href)`. Rules, in order: (1) anything that is not http(s) or a root-relative path is left as typed (`#jump`, `mailto:`, `tel:`, and also a protocol-relative `//host/path` and a bare `blog/post`); (2) an address on another host is left as typed; (3) the canonical host and the same host without `www.` count as internal, taken from `CANONICAL_ORIGIN` in `wg/constants.ts` (nothing typed in the function); (4) a path under `/api/` (or `/api`) and a path whose last segment has a file extension are left as typed; (5) otherwise the path gains a trailing slash if it lacks one, with `?query` and `#hash` kept as typed.
- **`link-convertor.tsx`** wraps Payload's own `link` and `autolink` converters: it runs the default, then swaps only `href` on the `<a>` it returns (`cloneElement`), so the new-tab `target` and `rel` are whatever Payload produces, by construction. `richtext-convertor.tsx` merges it after `defaultConverters`. Payload's `LinkJSXConverter` / `internalDocToHref` hook was not the seam: it only runs for `linkType: 'internal'` (document links), never for the typed addresses that carry the problem.
- **Decisions the rules left open**: `http://` on the site's host counts as internal (scheme as typed); the scheme and host stay as typed, so an apex `https://wizgrowth.com/…` keeps its host and only gains the slash; a bare origin (`https://www.wizgrowth.com`) gains `/`; a protocol-relative address and a bare relative path are left (rule 1).
- **Checked directly**: 43 cases against the function (slash-less and slashed paths, www and apex full origins, hash, query, both, `/`, external and look-alike hosts, `#jump`, `mailto:`, `tel:`, `/api/media/file/x.png?prefix=media`, `.pdf` with and without query and hash, a dot in a middle segment, `http://`, upper-case host, protocol-relative, bare relative, empty string, `ftp:`, `javascript:`), and running the output through again changes nothing.
- **Checked in rendered HTML**, production build (`next start`) before and after the change, same local database, two temporary articles (removed again; the table is back to its five sample articles). The all-cases article has 30 links: 14 changed, each only in the address (a slash added, `?query` and `#hash` kept), 16 unchanged. The three links with new-tab on (an internal one, an external one, a full-origin internal one) keep `rel="noopener noreferrer" target="_blank"` exactly. An article with only links the rule leaves alone, and all five sample articles, are identical before and after apart from the build id (and one `?_rsc=` token, below). `yarn verify` passes.
- **Follow-up, its own commit: the inline call-to-action block's second button.** `block-convertor.tsx` renders the editor-typed `secondaryHref` through `normaliseLinkHref` too, keeping the `/contact/` fallback for an empty field; nothing else in the block changed. Checked on a production build before and after, with one temporary local article holding ten blocks (removed again; every table is back at its starting rows): three addresses gained their slash (`/blog/how-to-choose-digital-marketing-course`, `/services/seo?utm=x#faq` becoming `/services/seo/?utm=x#faq`, and `https://www.wizgrowth.com/about`); an already-slashed one, an external one, a `/api/media/` file, a `mailto:` and a `#` jump stayed as typed; an empty field and an omitted one still render `/contact/`. The rest of the article's HTML is identical.

**Follow next time**

- **An address the CMS stores is not changed, only what is rendered.** The editor itself percent-encodes anything that is not a valid URL (a bare `blog/post` is stored as `blog%2Fpost`), and the rule leaves that alone too.
- **A link typed with the apex host (`https://wizgrowth.com/…`) keeps its host.** The rule adds the slash and nothing more. No host redirect is set in the code (`next.config.mjs`, `vercel.json`); whether the apex domain redirects to `www` is a setting on the hosting account that was not checked here. If it does, that link still costs one hop; rewriting the host to the canonical one would be a separate decision.
- **A link to an article that does not exist still redirects to the blog index** until the marketer removes it.
- **A document link (`linkType: 'internal'`, the editor's "Internal Link") renders as `#` and logs `found internal link, but internalDocToHref is not provided`**, before and after this change: the default converter has no way to turn a document into an address here. Supplying `internalDocToHref` would fix it; it is a separate requirement.
- **The inline call-to-action block's second button (`secondaryHref`) is an editor-typed address rendered by `block-convertor.tsx`, not a rich-text link.** The first commit left it out; the follow-up under "What" now runs it through `normaliseLinkHref`.
- **To check this again**, put a temporary article in the local database with a link of each kind, build, `next start` on your own port, and compare the whole `<a …>` tags before and after; the page payload carries the same links as JSON and a `?_rsc=` token can appear in it when a prefetch rendered the cached copy (see the entry below), so mask the build id and that token before comparing.

---

## 2026-12-06 (blog: a missing article answers with one robots signal, its own title and a lighter lookup)

Ticket #139 of spec #138 (the technical SEO test of the live site, 6 December 2026). Nothing a visitor sees on the not-found page changes; only its head and the work behind it.

**What**

- **`blog/not-found.tsx` exports `metadata`**, in the form the site-wide `not-found.tsx` uses: the absolute title "Article not found — WizGrowth", a short description (**draft**: "The article you asked for is not here. Browse the WizGrowth blog to find what is live."), and `robots: { index: false, follow: false }`. Before, a made-up article address carried the generic home title and the layout's robots, so the head held `noindex` (Next adds it to every 404) beside `index, follow` and a `googlebot: index, follow, ...` tag. The page's `robots` replaces the layout's whole object, so both of those are gone; what is left is Next's `noindex` and `noindex, nofollow`. Open Graph and Twitter titles and descriptions follow the new title and description.
- **`getPost`** (`src/app/components/wg/blog-data.ts`) passes `pagination: false` (limit stays 1, depth stays 2). Payload otherwise sends a `select count(*)` beside the row query to fill `totalDocs`, which nothing reads. Counted at the database, one lookup of a made-up slug went from 2 statements (1 count) to 1; a real article from 5 to 4, the same four row queries.
- **Left alone on purpose**: `dynamicParams` (so an article published after a build is still found without a redeploy), `generateStaticParams` (still `[]`), `revalidate`, and the `!post` branch of `generateMetadata` (a fallback; the boundary's metadata is what is served). A cached slug list in front of the reader is not part of this change.
- Checked on a production build (`next start`), before and after, and on the dev server. The 404's head: status 404, the title, and every robots tag (two, both saying not to index; the `index, follow` and `googlebot` tags are gone). The 404's page payload and the whole HTML of two real articles, the blog index and the site-wide 404 are identical before and after apart from the build id. A real article's title, description, canonical, share tags and JSON-LD are untouched. An article added to the local database after the build was served (status 200, its own canonical and heading), then removed. `yarn verify` passes.
- **Speed, measured locally: no difference you can see, only one query fewer.** A fresh made-up address, first-byte time on a production build against the local database, 40 requests each: median 14.6 ms before and 14.0 ms after (mean 15.3 ms both). The first miss after a server start: 0.24 to 0.26 s before and 0.27 to 0.29 s after (three starts each). The change is the statement count: one lookup of a missing article sends 2 statements before (a `count(*)` and the row query) and 1 after; a real article sends 5 before and 4 after, the same four row queries. The 2.2 s seen on the live site is therefore mostly something else (the first start of a serverless function, and the distance to the database, which a local run does not have); this change removes one round trip of it.

**Follow next time**

- **A page's `robots` replaces the layout's, key for key**: set `robots: { index: false, follow: false }` on a boundary and the layout's `index, follow` and `googlebot` tags disappear with it. Do not spread `SITE_METADATA.robots` into it. Next's own `noindex` on a 404 always appears too; that one is expected, and it agrees.
- **A reader that returns one document passes `pagination: false`.** `limit: 1` alone still pays for the count query. A reader that lists with a page count (none does today) is the only place that wants it.
- **Judge a speed change by statements, not local milliseconds.** The local database is a socket away, so a removed statement is invisible there; count the statements (wrap `pool.query` of `payload.db` in a throwaway script) and compare the live site's first-response time after the deploy.
- **A cached article page can carry a `?_rsc=` token** in its page payload (`"c":[...,"?_rsc=…"]`) when the first render of that article was triggered by a link prefetch (the design audit's browser does this) instead of a plain visit. It is harmless, unrelated to any code here (reproduced on the code before this change), and the only reason two captures of the same article can differ by 22 bytes.

---

## 2026-12-05 (llms.txt: a one-line summary on every article line)

Ticket #136 of spec #134 (the robots and AI-guide work the marketer asked for). Nothing a visitor sees on any page changes; only the `## Articles` lines of `/llms.txt`.

**What**

- **Each article line carries a summary** between the link and the date: the article's `dek` when it has one, else its SEO-tab description (`meta.description`), else nothing (the line stays `- [Title](url): (date)`). The date stays after it. All 60 live articles have an empty `dek`, so on the live site the SEO description is what shows.
- **The summary is one line of text.** It is trimmed, and any run of whitespace (a Return typed in the SEO tab's textarea, a tab) becomes one space, so a summary can never split its list item. A dek or description that is only whitespace counts as empty.
- **A route-only reader**, `getLlmsArticles` (`src/app/components/wg/blog-data.ts`), selects `slug`, `title`, `dek`, `publishedDate`, `createdAt` and `meta.description`, at depth 0 (no relationship is populated). No body, no other SEO field. `/llms.txt` calls it instead of `getPosts`. **`getPosts` and `SUMMARY_SELECT` are untouched**: the blog index loads exactly what it loaded before.
- Every line of `/llms.txt` outside `## Articles` is untouched.
- Checked on the local site. Baseline = the file before the change. With the five sample articles (each has a dek and an identical SEO description) the whole file is byte-identical to the baseline. Then six temporary test articles (added by SQL, removed again; the file went back to the baseline byte for byte): an article with only an SEO description shows it; one with a dek and a different SEO description shows the dek; one with neither shows `: (date)`; a whitespace-only dek with an empty description shows `: (date)`; a multi-line SEO description with tabs and padding shows as one line; and an article with no published date takes the created date. Every line outside `## Articles` was identical to the baseline in every run. `yarn verify` passes.

**Follow next time**

- **A new field in the `/llms.txt` listing goes in `LLMS_SELECT`**, not in `SUMMARY_SELECT`: the blog index, the related links and the cards read `SUMMARY_SELECT`, and every field added there is loaded for every card on every render.
- **The sample articles cannot show which summary wins**: each has a dek and an SEO description with the same text. Test with an article that has only one of them, or two different ones.
- **No live article has a `dek`, so what the AI tools read today is each article's SEO description.** A weak or missing SEO description is a weak or missing summary; the marketer can fix it per article in the SEO tab.

---

## 2026-12-05 (robots.txt: every AI crawler by name, ad-click copies blocked, Content-Signal, llms.txt pointer)

Ticket #135 of spec #134 (the robots file the marketer wanted to match the fuller AI-crawler policy she saw on document360.com/robots.txt). Nothing a visitor sees on any page changes; only `/robots.txt`.

**What**

- **`/robots.txt` is a plain-text route handler**, `src/app/robots.txt/route.ts`, like `/llms.txt`. It replaces the `src/app/robots.ts` metadata route (deleted), because Next's robots type cannot write a `Content-Signal` line or a comment. It serves `text/plain; charset=utf-8` with `revalidate = 3600` and the same cache header as `/llms.txt`.
- **The `*` group** blocks `/api/` and `/admin/` and the ad-click copies of pages (`gclid`, `gbraid`, `wbraid`, `fbclid`, `msclkid` and `li_fat_id`, each as the first, `/*?gclid=`, and a later, `/*&gclid=`, query parameter: 12 lines), then allows `/`, then carries `Content-Signal: ai-train=yes, search=yes, ai-input=yes`, once, as its last line.
- **`Allow: /` comes after the `Disallow` lines, in every group.** Google and RFC 9309 pick the longest matching rule, so the order does not matter to them. A first-match parser (Python's `urllib.robotparser`, some small crawlers) reads the first rule that fits: with `Allow: /` on top it allowed `/admin/` and `/api/` for every group, the very thing the repeated `Disallow` lines are there to stop. The first commit of this ticket had `Allow: /` on top; Faceman's review caught it and it moved below. `Allow: /` is kept (not dropped) so the file still says in plain words that everything else is welcome.
- **33 AI crawlers are named**: the 12 the site already named plus GoogleOther, Claude-Web, anthropic-ai, Applebot, Amazonbot, Meta-ExternalFetcher, FacebookBot, Bytespider, cohere-ai, cohere-training-data-crawler, DuckAssistBot, MistralAI-User, YouBot, Diffbot, AI2Bot, Ai2Bot-Dolma, PetalBot, Timpibot, omgili, omgilibot and ImagesiftBot. Each has its own group with the same `Disallow` lines as `*`, then `Allow: /`. Why: a crawler that has a group of its own ignores `*`, so the old groups (`Allow: /` only) left those 12 free to crawl `/api/` and `/admin/`.
- **A comment** at the top points AI tools to `https://www.wizgrowth.com/llms.txt` (**draft** wording: "AI tools: a plain-text guide to this site is at ..."; the marketer has not approved it yet). `Sitemap: https://www.wizgrowth.com/sitemap.xml` stays.
- **A preview and the staging domain** (`VERCEL_ENV=preview`, or `NEXT_PUBLIC_SITE_DOMAIN` = the staging address) still return `User-agent: *` and `Disallow: /` and nothing else: the same two checks as before.
- **The bot list and the blocked parameters** are one constant each in the route file; every named group is built from the same `Disallow` list as `*`.
- **Left out on purpose**: Document360's WordPress lines (`/wp-admin/`, `j.php`) and its `kc_*` lines. UTM parameters are not blocked (the canonicals handle them), and no group is written for Google's ads checker (`AdsBot-Google`), which reads its own group and ignores `*`, so the ads keep working.
- Checked on the local site: the `*` group line by line (14 `Disallow` lines, then one `Allow`, then one `Content-Signal` as the last line); all 33 names present once each, every group's rules identical to `*`, and in every group `Allow: /` after the last `Disallow` (in each named group it is the last line); no `wp-admin`, `j.php` or `kc_`. Two matchers, each run for all 34 groups. **Longest match (Google, RFC 9309: the `*` wildcard, longest rule wins, `Allow` wins a tie):** GPTBot may fetch `/blog/` but not `/admin/` or `/?gclid=x`; Googlebot may fetch `/blog/?utm_source=x` and not `/services/?fbclid=x`; an unrelated `?x_gclid=` is not caught. **First match (`urllib.robotparser`, for the literal paths):** `*` and GPTBot, and every named crawler, are refused `/admin/` and `/api/x` and allowed `/blog/` and `/`. The same first-match check run on the file with `Allow: /` on top fails (it allows `/admin/` and `/api/x` for every group), so the check does tell the two orders apart. The route's output under `VERCEL_ENV=preview` and under the staging domain is the two lines above. `yarn verify` passes.

**Follow next time**

- **Add a crawler by appending its name to `AI_CRAWLERS`**; add an ad network's click parameter to `AD_CLICK_PARAMS`. Both lists feed every group, so the groups cannot drift apart. Never write a group by hand.
- **Keep `Allow: /` below the `Disallow` lines** (it is in `group()` in the route file). Moved above them, a first-match parser allows the admin and the API for everyone.
- **Test with both kinds of parser.** Python's `urllib.robotparser` is a first-match parser that matches paths literally and does not read `*`: use it for the literal `/admin/` and `/api/x` paths (it is what catches a wrong rule order), never for the wildcard lines (it says `/?gclid=x` is allowed). Use a parser that follows Google's rules (longest match, `*` as a wildcard) for the ad-click lines.
- **The `Sitemap:` line and the `llms.txt` pointer use `CANONICAL_ORIGIN`**, not `NEXT_PUBLIC_SITE_DOMAIN`. The metadata route used the environment value, which is empty locally and printed a relative `/sitemap.xml` (a sitemap URL must be absolute). Production printed the same address as before.
- **For the owner: ARCHITECTURE.md is stale in two places** (it is locked, so not edited here). The folder tree (section 2) lists `robots.ts` among the SEO routes, and section 7, "Sitemap, llms.txt, robots, redirects", says "`src/app/robots.ts`: blocks everything on a preview or the staging domain. Otherwise allows all, blocks `/api/` and `/admin/`, and welcomes AI crawlers by name." Both should now name `src/app/robots.txt/route.ts` and add that it also blocks the ad-click copies, repeats the blocks in every named crawler's group, and states `Content-Signal`.

---

## 2026-12-05 (blog articles: same-topic related reading when none are hand-picked)

Ticket #132 of spec #130 (the technical SEO audit of the live blog). Nothing a visitor sees changes except which two articles appear in "Keep the ideas going"; the band's markup, styles and wording are untouched.

**What**

- **`getRecentPosts`** (`src/app/components/wg/blog-data.ts`) takes the article's topic: `getRecentPosts(excludeId, topic, limit = 2)`. It returns the newest other articles in that topic, then, when the topic has fewer than `limit` others, tops up with the newest others overall. Never the article itself, never one twice (the top-up excludes the article and the ones already picked). Both queries still select only the card fields (`SUMMARY_SELECT`).
- **The topic is the article's first category, as `topicOf` defines it**; an article with no category is filed under `general`. The database filter matches a category anywhere in an article's list, so the matches are checked against `topicOf(...).value` in code: an article filed under "AI, Tools" is in the AI topic only, never in Tools' (the blog index's sections already work this way).
- **The article page** (`blog/[slug]/page.tsx`) passes `topicOf(post).value`. It still calls `getRecentPosts` only when the editor hand-picked nothing; hand-picked related articles show exactly as before.
- Why: the audit found the two newest articles on the blog linked from almost every article and 21 articles linked from none. Same-topic links spread them across the blog and keep a reader on what they came for.
- Checked on the local site with ten temporary test articles (added by SQL, removed again): topic with three others gives the newest two of them (not the blog's newest two); a topic with exactly one other shows it first and fills the second slot with the newest article overall, even when that one is also the topic's other article (no duplicate); a topic with none gives the two newest overall; an article that is only second in a topic is not counted for it; uncategorised articles share `general`; the five hand-picked sample articles show their picks unchanged. `yarn verify` passes.

**Follow next time**

- **A topic is the first category only.** Match by `topicOf(post).value`, never by "has this category", or an article's second category will pull it into another topic's links.
- **The same-topic query uses `limit: 0`** (it needs every match to find the newest two whose first category it is) and selects card fields only, so it is a few kilobytes for a topic of a dozen articles. If one topic grows to hundreds of articles, select just the category and date first, then fetch the two cards.
- **To see it locally** the five sample articles all have hand-picked related articles, so none shows the new rule. Add an article with no related articles, or untick one sample's related articles in the local admin, and open it.
- **`design-system/tools/blog-fixtures`** (the owner's, locked) already points at `src/components/wg/`, a path that no longer exists, so it does not run on this tree. If the owner revives it, its stand-in `getRecentPosts` must take `(excludeId, topic, limit)` now.

---

## 2026-12-05 (blog articles: share previews as articles, with dates and cover pictures)

Ticket #131 of spec #130 (the technical SEO audit of the live blog). Nothing a visitor sees on any page changes; only the `<head>` of blog article pages.

**What**

- **`getMeta`** (`src/lib/get-meta.ts`) takes two optional inputs. `article` makes the page an Open Graph `article` (`og:type` = `article`, plus `article:published_time` and `article:modified_time`). `fallbackImage` is the share picture used when the SEO tab has none, before the brand image. A page that passes neither gets exactly the metadata it got before: the old and new function were run on seven inputs (no meta, empty meta, meta without pictures, meta image only, a full SEO tab, unresolved picture ids) and the output was identical.
- **The article page** (`blog/[slug]/page.tsx`) passes both. Published date = `postDate(post)` (the published date, else the created date: the rule the Article JSON-LD already uses); modified date = the article's updated date.
- **Picture order.** Open Graph: SEO-tab Facebook image, then the SEO meta image, then the article's cover, then the topic's stock cover. X: SEO-tab Twitter image, then the SEO meta image, then the cover, then the stock cover. An SEO-tab picture still wins everywhere. Picture URLs are absolute, with width, height and alt text where known (the X card gets them too when the picture is the cover).
- **`shareImageOf(post)`** (`blog/lib/article.ts`) picks the cover from `coverOf`, the helper the banner and the cards use, so the preview matches the page. When the cover is an upload whose media record has a share-sized version (`sizes.og`), that version is used, else the original. Today the `media` collection defines no image sizes, so the original is used; the code takes `sizes.og` the day one is added.
- Why: the audit found every article saying `og:type` = `website` with no dates, and nine live articles with no SEO-tab picture sharing the generic brand image instead of their own cover.

**Follow next time**

- **Only the article page passes `article`.** Every other page leaves both inputs out and keeps its metadata. A page that wants its own fallback picture passes `fallbackImage` alone.
- **An SEO-tab picture beats the cover; keep that order** (the marketer's deliberate choice is never overridden). The stock covers are `.webp`: after the next deploy, paste one stock-cover article into the Facebook sharing debugger and LinkedIn's Post Inspector, and make PNG versions if either refuses WebP.
- **Check an article's head** with `curl -s <url> | grep -E 'og:|twitter:|article:'`: the dates and the picture. Every local sample article has an SEO-tab picture, so the cover and stock-cover paths do not show on them; use an article without one.

---

## 2026-12-03 (her deny rules: `Edit` only)

**What**

- `.claude/skills/setup/settings.local.json` loses its `Write(...)` deny rules. Claude Code's docs: an `Edit(path)` rule covers every built-in tool that changes files (Edit, Write, NotebookEdit), while a `Write(path)` rule matches nothing. The locked paths were already blocked by the `Edit` rules; nothing she can do changes.
- Checked against the docs on the same day: the `agent` setting is valid in `settings.local.json` and gives the main session Hannibal's prompt, model and tools; a leading `/` in a rule means the folder Claude was started in; `disableBypassPermissionsMode` works from any settings file; an `ask` rule wins over any `allow` rule, and the rules reach subagents.

**Follow next time**

- **Lock a path with one `Edit(/path)` rule**, in the deny list and in `check-locks.mjs` and ARCHITECTURE.md section 11.
- **Still to confirm at her first run**: that Hannibal's `effort: xhigh` carries over to the main session (`/effort`; set it there once if not), and that Baracus's `gh pr merge` stops for her click.

---

## 2026-11-30 (the agent team: Hannibal, Faceman, Murdock, Baracus; `/setup`; the `verify` check)

Step 3 before the marketer works on the site. No page looks different.

**What**

- **Four agents** in `.claude/agents/`, all on Sonnet at extra-high effort: `hannibal` (the main session on her machine: talks with her, grills, plans, routes, reviews, asks her okay), `faceman` (designs on the spec issue, reviews with his checklist and records `design-review` on the commit), `murdock` (builds a ticket or brief, runs `yarn verify`, commits), `baracus` (branches, pushes, opens and merges the pull request, watches the deploy, reverts). The flow is in `hannibal.md`; ARCHITECTURE.md section 13 summarises it.
- **Matt Pocock's skills** set up for this repo (`docs/agents/`, the `## Agent skills` block in CLAUDE.md): specs and tickets are GitHub issues; the five triage labels were created on GitHub. `to-spec`, `to-tickets` and `implement` can only be started by a person, so the agents load them with `node scripts/plugin-skill.mjs <skill>` (prints the installed version's instructions). The plugin is enabled in `.claude/settings.json`.
- **Playwright MCP** (`.mcp.json`, pinned 0.0.85, headless Chrome) for Faceman's reviews.
- **`/setup`** (`.claude/skills/setup/`) prepares her Mac in twelve checked steps: Homebrew (she pastes one line), Node 24, Yarn 1, `gh`, Postgres 18, Chrome, the database, `.env` (generated, the secret never shown), migrations, five sample articles (`yarn seed:local`, the existing local-only blog seed), her GitHub sign-in with a token limited to this repository (she pastes it in Terminal, never in the chat), her commit name, the plugin, her local settings (Hannibal as the main session, deny rules on the locked paths, `ask` on the merge, bypass mode off) and the dev server. The seed replaces the plan's "copy the live site's content": it is how the owner's own local database works, and the real articles are edited on the live site anyway.
- **`node scripts/doctor.mjs`**: the health check Hannibal runs at the start of every session (tools, sign-in, plugin, local database, `main` level with `origin`, the dev server).
- **The `verify` check** (`.github/workflows/verify.yml`) on every pull request into `main`: `scripts/check-locks.mjs` (locked paths and destructive migrations, except in the owner's pull requests), then `yarn verify` on a Postgres that starts empty.
- **A fresh database could not be built** (found by the first empty-database run): the 2026-09-09 migration that seeds the service pages wrote through Payload's Local API, which uses today's config; since the unused fields were removed it inserted a row without `h1` into a table where `h1` was still required. It now inserts with SQL against the table as it stood (name, slug, the SEO title and description). Production, which ran it in September, is unaffected. All 19 migrations now replay from scratch, and the build and the design audit pass on the empty database.
- ARCHITECTURE.md: a new collection or global is the owner's (it needs the locked `RESOURCES` entry); the locked list gains `docs/agents/`, `.mcp.json`, the tool settings files and existing migrations, and matches `check-locks.mjs`; section 13 describes the team. `.env.example` lists every variable with what it is for.

**Follow next time**

- **A data migration writes with SQL, never the Local API** (it must work on the schema of its own moment). The `verify` check replays every migration from empty, so it will catch the next one.
- **Change the locked list in both places**: ARCHITECTURE.md section 11 and `LOCKED` in `scripts/check-locks.mjs` (and the deny rules in `.claude/skills/setup/settings.local.json`).
- **To switch an agent's model**, change `model` (and `effort`) in its file: the owner's call, if Sonnet falls short use `opus` with `effort: high`.

---

## 2026-11-30 (DESIGN.md, ARCHITECTURE.md and CLAUDE.md: the rules move to the root)

Step 2 before the marketer's agent team. No page looks different.

**What**

- **`DESIGN.md`** (repo root) is now the one source of truth for how the site looks and reads: every token and its role, the colour, type, spacing, shape, motion, composition, component, pattern and drawing rules, a Voice section, and Faceman's checklist (18 checks, each with how to verify it). It condenses `claude-system.md`, `design-preferences.md`, `signature-geometry.md`, `section-playbook.md`, the page docs and the owner's notes. Where they disagreed, the newest rule won: sentence case for labels and tags (`text-caption-uppercase` is now the coral badge's only); `PageHero` for new pages (About, Contact, Work and the Blog keep their editorial heroes); 8 inside a group and 32 between; captions in `muted-foreground`, `faint` for placeholders only; the coral glow only inside `PageHero`.
- **`ARCHITECTURE.md`** (repo root) is the build rules: the folder tree, static versus dynamic content, a page's anatomy and the steps to add one, components and imports, the CMS (access, the additive-only schema procedure, migrations, data readers, revalidation), the SEO plumbing, `yarn verify`, deploys, the git workflow, the locked paths and the "do not" list. It supersedes `design-system/architecture.md`, which stays as history.
- **`CLAUDE.md`** (repo root): a short file every Claude Code session reads: pointers to the two files and the working rules (one requirement per branch, `yarn verify` before a pull request, locked paths, facts come from people, secrets stay in `.env`, a dev server someone else started is theirs, lessons go in the changelog).
- **`design-system/`** is now recipes, page docs and history (its README says so). `tokens.md` is deleted: its live rules are in DESIGN.md; the old tokens it described are gone.
- **Unused tokens removed from `tailwind.config.js`**: the old brand's colours (`paper`, `ink`, `subtle`, `rule`, `lime`, `field`, `fail`, `primary-100` to `primary-700`, the old `surface` default), the fluid text sizes (`display`, `display-s`, `section`, `title`, `lead`, `figure`), the fonts `mono`, `display`, `ui`, `body`, `blog`, `blog-mono`, the radii `control`, `card`, `media`, the shadows, the `wash-*` gradients, the `settle` and `drop-item` animations, the `xxs` and `xs` screens and the spacing step `30`. None was used: the built CSS is the same apart from two classes Tailwind had generated from a comment and the code-font fallback list (now Tailwind's default; same on a Mac). `src/lib/utils.ts` lists only the real type tokens for tailwind-merge.
- **`yarn check:tokens`** (`scripts/check-tokens.mjs`, in `yarn verify`): every token in `tailwind.config.js` has a row in DESIGN.md's Tokens section, and every row names a real token. 71 tokens.
- **ESLint's type rule now covers every page and shared component** (`src/app/(frontend)/**` and `src/app/components/**`, except `ui/` and the wordmark), so a new page is checked the day it is created. It passed with no new errors.
- Stale references fixed: the `Reveal` row in `components.md` (the component no longer exists), `site-links.ts` in the footer's row, a comment in `blog-inner.ts`, and the playbook's links to `tokens.md`.

**Follow next time**

- **Change a rule in DESIGN.md or ARCHITECTURE.md first**, then the code; the owner approves both. `design-system/` gets the long version and the changelog the why.
- **A new token is a row in DESIGN.md in the same change** (`yarn check:tokens` fails otherwise).
- Known, not fixed here: a service page's save hook refreshes `/services/<cms slug>/`, which for the two renamed services is the old address (their pages still refresh hourly).

---

## 2026-11-30 (architecture cleanup: one components folder, the page registry, `yarn verify`)

The first of the steps before the marketer's agent team (the plan is in the owner's notes; `DESIGN.md`, `ARCHITECTURE.md` and `CLAUDE.md` come next). No page looks different.

**What**

- **One components folder.** `src/components/` is gone: `scripts/schema.tsx` and the `wg/` helpers (site constants, structured data, the blog and service data readers) moved into `src/app/components/`. `src/app/utils/get-meta.ts` is now `src/lib/get-meta.ts`. The blog's rich-text renderer (`src/payload-components/richtext/`) moved under the only route that uses it, `blog/[slug]/components/richtext/`, so ESLint's type rule now covers all of it. The unused `@components/*` alias is removed.
- **The page registry**, `src/app/constants/pages.ts`: every static page once, with its name, its menu (group, icon, blurb) and its `/llms.txt` note. The sitemap, `/llms.txt`, the header dropdowns, the phone menu and the footer all read it. It replaces `site-links.ts`, the menu icons map (`LINK_ICONS`) and the page lists hard-coded in the sitemap and `llms.txt`. Same 17 pages in the sitemap and the same menus (checked on the dev server); in `llms.txt` "About" now comes before "Contact". The sitemap falls back to the live address when `NEXT_PUBLIC_SITE_DOMAIN` is not set (it printed "undefined/..." locally).
- **Unused CMS fields removed** (migration `20261129_191251_drop_unused_cms_fields`): each page global's title (home, contact, services, blog, academy) and the service pages' headline, lead, card, steps, inclusions, "honesty" text, FAQs and order. Nothing on the site read them, so editing them changed nothing. The globals now show only the SEO tab, and a service page document holds its name, its slug and its SEO tab.
- **Migrations run in one place and stop a bad deploy.** The build runs `payload migrate` and, if it fails, the build fails (it used to carry on). The GitHub Action that also migrated on every push to main (a second migrator racing the build) is deleted.
- **No preview deployments** (`vercel.json`): Vercel deploys only the `main` branch (`git.deploymentEnabled`: `"**": false, "main": true`; when a branch matches several rules, any `true` wins). Previews failed anyway (the database address is set for production only), and giving them the production database would run migrations on it. **The first try skipped production too:** an Ignored Build Step (`[ "$VERCEL_ENV" != "production" ]`) cancelled the merge's production build as well, because `VERCEL_ENV` is not set during that step in this project. Nothing broke (no build ran, so no migration ran either, and the previous deployment stayed live); the branch rule replaced it in PR #126.
- **Node 24 on Vercel**: `engines` said `>=20.9.0`, which Vercel read as "the newest", so production had moved to Node 26 on its own. It is now `24.x`, the same as local development. The stray `pnpm` engine and settings are gone (the site installs with Yarn), and so are `package-lock.json` (Vercel warned about two lockfiles) and the old Mongo `docker-compose.yml`.
- **`yarn verify`**, one command before every pull request: type-check, ESLint, Prettier, `check:pages` (every page folder is in the registry, and every entry has a page), `check:patterns` (each pattern kind is used in one place; the services hero card's `kagome` is the one listed shared role), the production build, and `audit:design` (the type and spacing audit on every registry page at 1440, 768 and 390px against `next start`: 51 runs, about two minutes). `puppeteer-core` is now a dev dependency. Prettier skips Payload's generated files (`.prettierignore`); seven source files were reformatted.
- **The design audit missed the wordmark**: it skipped "wizgrowth" in lower case only, so the "WizGrowth" wordmark counted as off-scale text. It now compares in lower case.
- **Project skills**: `vercel-react-best-practices` and `vercel-composition-patterns` were added to the repo's skills (`.claude/skills/`, `skills-lock.json`) beside the six Next.js ones, so anyone who clones the repo gets them. `.hallmark/` and `.claude/settings.local.json` are git-ignored (per machine).

**Follow next time**

- **A new static page = its folder + one entry in `src/app/constants/pages.ts`.** Do not add pages to the sitemap, `llms.txt` or the menus by hand.
- **Run `yarn verify` before opening a pull request.** It needs Google Chrome for the audit (`CHROME=` elsewhere than the macOS default).
- **A CMS field nothing reads is removed, not left in the admin.** Every field there should change something on the site.

---

## 2026-11-28 (share image and logo on the new brand; "Marketing in 2027"; blog rail card fixed)

**What**

- **Share image** (`src/app/opengraph-image.png`, 2400 x 1260, what links to the site show on social and chat apps): the coral tile with the black serif "w." (the favicon, same geometry), the **WizGrowth** wordmark (the brand name, capital W and G) in Newsreader in cream, and the home page's own line "Great brands. Bigger futures." in muted cream, on the near-black `#181715`. It replaces the white card with green, orange, yellow and red blocks. Dark rather than cream so the coral tile stands out and the card does not vanish on a white feed. No pattern on it: each pattern kind belongs to one place on the site.
- **Logo** (`public/logo.png`, 512 x 512, used as the Organization logo in the structured data): a full-bleed coral square with the black "w." 62% wide. Full-bleed (not a circle or a rounded tile) so it also works when a search engine crops it to a circle or shows it on white. It replaces the green circle with the sans "W".
- Both are rendered from the same geometry as the favicon (a throw-away script in the scratchpad: the "w" outline plus one circle, and the share image from a small HTML page with the Newsreader font file embedded). There is no generator in the repo: to change them, redraw from `src/app/icon.svg` and keep the three in step. Social apps cache a share image hard, so old links can keep showing the old card for days; their debug tools (Facebook Sharing Debugger, LinkedIn Post Inspector) refresh it.
- **"Marketing in 2026" is now "Marketing in 2027"**: week 1 of the foundation phase on the digital marketing course page (`academy/digital-marketing-course/constants/course.ts`). It was the only place that wording appears. The footer's "Copyright 2026" was left alone: that is the current year.
- **Blog article, the card under the contents rail** ("Make it your next step"): its text and button ran past the right edge of the card and were clipped. The rail was 240px wide and the card's grid had an `auto` column, so the button (which never wraps) stretched the column wider than the card. Fixed in `blog/[slug]/components/sections/rail-cta.tsx`: the card is `grid-cols-1` (one `minmax(0, 1fr)` column) and the button is full width with the arrow at the right. Then the owner saw "Discuss my AI visibility" wrapping onto two lines, so **the rail is now 288px wide** (`blog/[slug]/page.tsx`: `grid-cols-[288px_minmax(0,780px)]`; 288 + 64 gap + 780 text = 1132, inside the 1152px container at 1280 and up): the longest offer label ("Discuss my local visibility") is a 235px button and the card's content is 240px, so every label sits on one line (measured for all seven). The button may still wrap if a longer label is ever added.
- **The brand name is "WizGrowth" everywhere** (owner: "everywhere it should be WizGrowth"): the share image says "WizGrowth", and so do the header, the mobile menu and the footer, which all come from the one `Wordmark` component (`src/app/components/wordmark/wordmark.tsx`), previously the lowercase "wizgrowth" from the Claude-look redesign. It was the only lowercase brand text in the source (page copy, metadata, structured data and aria labels already said "WizGrowth"). **The footer's giant wordmark had to be resized:** the word is 4.64 times its font size wide with the capitals (4.17 lower case), so the old `23.6cqw` made it 110% of its box and the page scrolled sideways on phones and tablets; it is now `21.1cqw` (max 15.25rem) and fills 98% of the container at 320, 390, 768, 1024, 1440 and 1920px (measured, no overflow).

**Follow next time**

- **If the wordmark text or its font ever changes, re-measure the footer size** (`Wordmark` `xl`): the size is taken from the word's width, not from the viewport.
- **A no-wrap button inside a narrow grid card needs a `grid-cols-1` card** (and `whitespace-normal` on the button as a safety net), as in the contact band, the CtaCard and this rail card; without it the button decides the card's width. Size the column from the longest label (measure the real buttons), do not guess.
- The old share image and logo are still in the scratchpad only. The old brand is now gone from the favicon, the share image and the logo; `public/vismaya*.jpg` and `public/images/` were not touched.

---

## 2026-11-28 (roles: admin, user and guest, with permissions ticked per person; and a hole in the globals)

**What**

- **Permissions section tidied** (owner: "arrange them properly, it looks weird, give proper spacing"): Payload spread each row's ticks across the full width, so Read and Update fell in a different place on every row. It is now one bordered list with the thing's name on the left and the ticks in five fixed columns (Create, Read, Update, Delete, Hide), pages with three ticks sitting in the Read, Update and Hide columns, rows separated by a hairline, and the name above the ticks below 900px. Pure CSS in `src/app/(payload)/custom.scss` (no field or schema change). Checked by screenshot at 1440, 768 and 390px; the temporary accounts used for it were deleted.

- **Three roles** on the `Role` field: admin (the root user: everything, no ticks), user and guest. On each user's profile an admin ticks, for every collection and page, what that person may **Create**, **Read**, **Update** and **Delete** (pages: Read and Update), and whether it is **Hidden** from their admin menu (the owner asked for the plain CRUD words and a Hide tick, and for the explanatory text on the section to go). Read is a real control for signed-in people; the public website and API still read blog articles, service pages, media and the page contents. The owner: "inside the user's profile the admin should have access to select the find, read, update, delete options for each collection, also for the guest; the admin has full access since admin is the root user". Full description, defaults and how to extend it: [cms-access.md](cms-access.md). Blog articles, service pages, media, bookings and the five page globals use `allow(...)` and `hideFromAdmin(...)` from `src/access/permissions.ts`; MCP API keys are admin-only and act as their owner.
- **Nobody loses anything on ship day:** an account with nothing ticked uses its role's default (a user keeps everything they could do; a guest may only view what the public can read). Changing a role starts the ticks over unless the same save set them. Nobody can tick things or change the role for themselves; the last admin cannot be demoted or deleted.
- **The owner could not give the first account a role** (only an admin may set one, and none existed). The first account of an empty system now becomes an admin, and the migration makes the oldest account an admin if the database has none (locally this fixed their account).
- **A hole found on the way and closed: `update: () => true` on the five globals** (home, contact, services, blog index, academy): anyone could change their content without signing in, on the live site as well (read from Payload's `/api/access` map; not exploited). They now need the role and the tick. An anonymous visitor also no longer appears to have `update` on `users`.
- The `email` field I declared earlier (to hide the address from the public) is now a faithful copy of the built-in one (lower-casing and trimming on save, the email validation, no duplicate field in the admin form).
- The first version was role-wide settings on an "Access" page; it was replaced before it shipped (its migration was reverted locally by hand: the generated `down()` fails on Postgres, and the new migration's `down()` has its statements in a working order).

**Why**

- The owner asked for admin, user and guest with an admin choosing what each person can reach, and asked whether shipping it would sign existing users out. It does not: see "Does a change here log anyone out" in cms-access.md.

**Proof**

- 181 checks (the 128 from before plus 53 for Read and Hide) against the local database with throw-away accounts (deleted afterwards), plus a real sign-in and the admin panel looked at in a browser: defaults for every thing and action (admin everything, user everything as before, guest read-only without bookings, anonymous nothing); ticking and unticking takes effect and real API calls obey it; Hide takes a thing out of that person's menu (checked by signing in as the restricted user); Read off blocks a signed-in person while the public read still works; an admin sees the real picture on a profile and nobody else sees ticks; role changes reset the ticks unless the save set them; admin-only users and MCP keys; no self-promotion; the last admin is protected; the first account becomes an admin; anonymous visitors have read only everywhere and see no ticks, emails or roles. A production build (webpack, scratch copy) is fine; `tsc`, ESLint (warnings only) and Prettier clean.

**Follow next time**

- **Deployed the same day (PR #123, `d88103e`): the migrations ran on production and the live site no longer lets an anonymous visitor edit the globals or read staff emails (probed after the deploy).** Before that: The pieces depend on each other (`src/access/`, the collections, the migration), so ship the roles change as a whole rather than cherry-picking files. After deploying, sign in and open a user once to check the ticks.
- The migration changes the production database on merge (see cms-access.md); it is additive and does not touch passwords or sessions.

---

## 2026-11-28 (security: staff email addresses were publicly readable)

**What**

- The owner asked whether anyone can create a user. **No: creating, updating and deleting users needs an admin** (an anonymous `POST /api/users/` and `POST /api/users/first-register/` both answer 403, locally and on the live site; the first-register route is only open while the database has no user at all).
- Checking that turned up a real exposure: **the `users` collection is readable by anyone** (the blog shows authors), and that included the **email addresses**, through both `GET /api/users/` and GraphQL (`{ Users { docs { email } } }`). The live site returned both staff addresses to an anonymous request.
- **Fix** (`src/collections/Users.ts`): the `email` field is declared with `access.read` for signed-in users only, keeping the built-in `required` and `unique` rules; names, photos, designations, bios and social links stay public (the site uses them, never the email). Verified locally: the REST response has no `email` key and GraphQL returns `null` for an anonymous request; the admin login form still renders its email and password fields. `sessions` was already hidden (a user sees only their own). No migration, no schema change.
- Probe scripts (scratchpad, `access-probe.mjs`, with empty bodies so nothing is created): create, update and delete on users, blog, media, bookings, MCP keys and service pages are all 403 without a login; bookings and keys cannot be read without a login either.

**Follow next time**

- **The live site stays exposed until this change is merged and deployed.** Treat the two staff addresses as already known (phishing and password-guessing targets); consider a hotfix to `main` rather than waiting for the revamp.
- Any new field on a public collection needs its own read access; keep `users` public only for the author fields. A signed-in user of any role can still read bookings and edit content (the collections check only for a login); if non-admin accounts are ever added, tighten those rules.

---

## 2026-11-28 (the Payload MCP server: Claude can read and edit the CMS)

**What**

- `@payloadcms/plugin-mcp@3.84.1` (the version of Payload in use) is installed (`yarn add`, so `yarn.lock` is updated: Vercel builds with yarn) and loaded **in every environment** (the owner chose "local and production"). It adds an endpoint, **`/api/mcp`**, and a collection, **MCP API Keys** (table `payload_mcp_api_keys`, migration `20261128_154816_mcp_plugin`, applied locally; it runs on production on merge, from the build's `payload migrate` and from the GitHub Action).
- Exposed (`src/payload.config.ts`): `blogInner` (find, create, update), `servicePages` (find, update), `media` (find), **`demobooking` (find, create, update, delete: added at the owner's request so bookings can be tested through MCP; the collection has no hooks, so nothing is emailed; two small migrations, `20261128_160410_mcp_demobooking` and `20261128_160524_mcp_demobooking_write`, add four yes/no columns to the keys table, and they run on production on merge)**, and the globals `homepage`, `contact`, `services`, `blog-home`, `academy` (find, update). Left out on purpose: `users` (people's details) and any delete except on bookings.
- **Security model:** no request is served without an API key (an unauthenticated POST to `/api/mcp/` answers 401). Keys are made in the admin panel by a signed-in user, each key picks which of the capabilities above it may use, and a key acts as its user, so the collections' own access rules still apply. `Users.ts` now checks `user.collection === 'users'` before treating anyone as an admin, because `req.user` can be an API key record (the generated types say so).
- **Trailing-slash fix:** the site serves every URL with a trailing slash, so `/api/mcp` is redirected to `/api/mcp/`, and the plugin's handler (mcp-handler) only answers the path without the slash: a keyed request got `404 Not found`. The finished config's `/mcp` endpoints (the end of `src/payload.config.ts`) now drop the slash from the URL before the handler sees it; both forms answer. (A first attempt as a plugin in the `plugins` list was never registered; the finished config is the reliable place.) A running dev server caches its Payload config, so **restart `npm run dev` once** after this change.
- Connect (after creating an admin user and a key in `/admin`): `claude mcp add --transport http payload http://wizgrowth.localhost:1355/api/mcp --header "Authorization: Bearer <KEY>"` for the local CMS; the same with `https://www.wizgrowth.com/api/mcp` and a key made in the production admin, after the merge deploys. Revoke a key by deleting it (or switching off its API key) in the admin.

**Proof**

- `tsc`, ESLint clean; a production build (webpack, scratch copy) passes with the new route (30 routes) and the final config; on a fresh server `initialize` and `tools/list` succeed with a key (16 tools for the key the owner made); the migration is only the MCP table and its two relation columns; local site and admin still serve; `/api/mcp/` without a key answers 401.

**Follow next time**

- The migration changes the production database on merge (a new empty table and two nullable columns on `payload_locked_documents_rels` and `payload_preferences_rels`). Create production keys with the fewest capabilities that the job needs, and rotate them like any secret.

---

## 2026-11-28 (the favicon, second version: black "w." on orange)

**What**

- The owner asked for a **black "w." on an orange background**, replacing the dark tile with the cream "w" and coral dot below. It is now the coral tile (`#cc785c`, the site's `primary`) with the same Newsreader serif "w" and a period, both in the site's near-black (`#181715`), the period tucked under the w's right serif so it reads "w." and stays compact. The mark is 48 of 64 units wide (8-unit margin each side), centred. Same three files in `src/app/` (`icon.svg` with rounded corners, `favicon.ico` at 16/32/48 px, `apple-icon.png` 180 px square full-bleed). Checked enlarged at 16, 32 and 180 px: the w and the period stay readable at tab size.
- The generator is not in the repo; the geometry is in `src/app/icon.svg` (a `translate`/`scale` of the w outline plus one circle), so to change the colours or size edit that file and re-export the .ico (PNG-in-ICO) and the 180 px PNG from it. The previous dark version is in the scratchpad only.
- Orange here is the brand coral, not a new colour: if a brighter orange is wanted say so, and change `fill` in the three files together.

**Follow next time**

- Keep the three files in step. A browser tab caches favicons hard: after a deploy, a hard refresh or a new tab shows the change.

---

## 2026-11-28 (the favicon on the Claude look)

**What**

- The favicon was the old brand (a green circle with a sans "W"). It is now a rounded dark tile (`#181715`) with the cream **serif "w" taken from the site's own Newsreader** (the glyph outline, so it matches the wordmark) and a coral dot (`#cc785c`), the brand's one accent. Files in `src/app/`: `icon.svg`, `favicon.ico` (16, 32 and 48 px), and a new `apple-icon.png` (180 px, square, full-bleed: iOS rounds it). Next serves all three and writes their `<link>` tags.
- Still on the old brand at the time (changed later the same day: see the entry above): `src/app/opengraph-image.png` (the share image: white with green, orange, yellow and red blocks) and `public/logo.png` (the old green "W" circle).

---

## 2026-11-28 (five sample blog articles in the local CMS)

**What**

- Five sample articles with every field filled, and five placeholder cover images, were created in the **local** database (the owner: "create 5 blogs, fill all the fields, content can be random lorem ipsum"). The script is kept as `design-system/tools/blog-seed/seed-blog.ts.txt`; how to run it, what it guards against and how to remove the samples are in [pages/blog.md](pages/blog.md). All text is placeholder; slugs start with `sample-`.
- The blog index (featured card, picks, journal grid, topic counts) and the article page (TL;DR, contents rail, stat card, quotes, FAQs, related) render them on the Claude look.

---

## 2026-11-28 (the forms: one two-pane shell, goal tiles, a pattern of their own)

**What**

- **`FormDialogContent`** (`src/app/components/form-dialog/`), the shell of every form in a dialog: a dark panel (heading in serif with a coral second half, the sentence, ticked reassurances, the phone and email tiles, the **new `jali` pattern** as a medallion) beside the form on the canvas. On a phone the panel is a header above the form. Used by the **site's enquiry dialog** ("Where should we grow next?") and the **academy's lead sheet** ("Start with a hello."); both keep every id, label, validation, analytics event, message and focus behaviour.
- **The enquiry's goals are tiles** (an icon in a circle, the label, the checkbox; coral border when picked; "Help me decide" spans the row) instead of seven bare pills. The optional details are a cream card. The "details stay in this page" sentence moved to the panel as a tick.
- **The shadcn `DialogTitle` is serif now** (it was sans: the dialogs' headings looked unlike every page). `DialogContent` takes a `closeClassName`.
- **`jali`** (signature-geometry.md): a lattice screen of diamonds with coral rings at the crossings; shared by the form panel (one place, the family rule).
- **The audit opens the dialogs** (see claude-system.md "Forms"); it found and fixed three off-scale values (`optional` label, the select's and the panel's 40px padding).

**Why**

- The owner asked to redesign the forms. They were stock white modals in a sans heading, with bare pills and long grey notes, next to pages that were all on the Claude look. The Contact page's booking form (already on a cream panel with a medallion) keeps its layout and takes the field improvements.

**Proof**

- The enquiry dialog's own test (30 checks), the analytics test, the Academy suite (the sheet's ids, focus, message and WhatsApp URL), Contact, Home, About and Work suites, and the type and spacing audit (now including the open dialogs) at 1440, 768 and 390: results below.

**Follow next time**

- A new form in a dialog is a `FormDialogContent` with its words; a list of choices is `GoalTile`s. Do not add a second pattern for a form.

---

## 2026-11-28 (the 404 page on the Claude look, with its own pattern)

**What**

- `(frontend)/not-found.tsx`, the last piece on an old look, is now one wide dark card at container width on the hero's coral glow, with a **new pattern kind, `maze`**, as its medallion (half off the right edge): a Truchet maze of quarter-circle arcs with **one coral thread** that winds in from the edge and stops at a coral point, the way in that ends nowhere. On the card: "404" in coral serif, the `h1` "This page isn’t here." (`display-xl`, the second half coral), the paragraph in the intro style, a coral "Back to home" and a dark "Talk to us". On a phone the card has an empty strip under the buttons where the whole circle shows. Every word, link and the `noindex` metadata are kept. The owner asked for "our pattern there, distinctive, creative"; a first version with a small drawing on a plain stack was too plain. It is in the ESLint type rule.
- **`maze`** (signature-geometry.md): the only lattice kind that is one drawing and not a repeating tile, because the coral thread must exist once. Seeded, so it is identical on the server and in the browser.
- The old `Container` and `ButtonLink` (`components/button/button.tsx`, `components/container/`) were used only by this page and are deleted; `button/` keeps the floating `WhatsAppButton`.

**Proof**

- 404 test: 38 checks (status 404 at 320, 390, 768, 1440, one `main`, the exact `h1`, both links, the words, no horizontal scroll, `noindex`; an unknown article and an unknown academy URL still answer 404), the type and spacing audit clean at 1440, 768 and 390, `tsc` and ESLint clean. Dev only: every 404 logs React's "script tag while rendering" warning (from the root layout's scripts) and now and then a `performance.measure` error on the `[...missing]` route; both also appear on the Academy's and the Blog's 404 and are not from this page.

---

## 2026-11-28 (coral buttons hover; a band header can hold one action)

**What**

- **Every coral button now darkens on hover** to the design system's `primary-active` (`#a9583e`), the same colour the reference uses for press: one line in `ui/button.tsx` (`hover:bg-primary-active` on the `default` variant). Checked on the header's "Let's talk" and the coral buttons of the home, Academy, Contact, SEO and Demand pages. The owner: "all the orange buttons are not having hover effect, add it from the design system".
- **`BandHead` takes an `action`** (one button at the right end of the header, in place of the paragraph; below the heading on phones). Demand Generation's "Pressure-test my funnel" sits there, the owner having asked for it "to the right end" (a first move to the bottom of the band was not what they meant).

**Follow next time**

- A new coral button needs no hover class of its own. A header with a button and no paragraph uses `action`.

---

## 2026-11-28 (Services on the Claude look: the hub and the seven service pages)

**What**

- All eight Services pages left the hand-off design (Arial, Courier capitals, ink and lime, the vertical rail tag) for the Claude look, the last pages to do so: editorial headers, bands that alternate canvas, cream and dark, tiles with wordless drawings, the settled text recipe, the shadcn accordion and the coral `ContactBand` close. Details and each page's sections: [pages/services.md](pages/services.md).
- **Shared parts extracted at their second use:** the Academy's bands (`Band`, `BandHead`, `Accent`), hero composition (`PageHero`, `HeroCard`, `HeroAccent`, `HeroTail`) and FAQ list moved to `src/app/components/{band,page-hero,faq-list}`; the Academy now imports them. `ContactBand` gained `external` (open in a new tab) and `wideTitle` (a sentence-long headline). Radix icon pool extended (`radix-icons.ts`).
- **Services kit** (`services/components/kit/`): `ServiceHero`, `HeroProof`, `Callout`, `CtaCard`, `StepTiles`, `PointTiles`, `ScopeCard`, `Explorer` (rows plus a dark panel, hover/focus/click, coral border), `ServiceFaq`.
- **Four new pattern kinds**, each in one shared component: `kagome` (the hero card), `twelvefold` (`Callout`), `bunting` (`CtaCard`), `quilt` (the hub's services panel). New rule 12 in signature-geometry.md: a family of pages may share a kind through one component; a page never adds a kind of its own.
- Nothing moves on its own any more (rotating search text, typing line, funnel dots, marquee, scroll-drawn lines): the hero pictures show their first state; only widgets the visitor operates stay.

**Why**

- The owner asked for every page on the Claude look; Services was the last area still on its old look ("go ahead with the services pages"). The hub and SEO were built first as the models, then the other six pages from one written brief.

**Proof**

- Behaviour tests (headings, ids, links, every widget state with the coral border and arrow keys, first FAQ open, no horizontal scroll at 12 widths from 320 to 1920, reduced motion, server HTML and JSON-LD): hub 200, SEO 104, AI 168, Demand 179, Content 209, Social 157, Web 91, Consultation 144; all pass. The Academy (231), About (67), Contact (146) and Work (62) suites pass after the shared parts changed.
- The type and spacing audit (it opens every tab and accordion item) is clean at 1440, 768 and 390 on all eight Services pages, the Academy hub, About, Contact and Work (36 runs).
- Words: each page's old text, links, headings and ids were frozen before the rebuild and diffed by script; every missing text node is a label listed as removed on purpose in [pages/services.md](pages/services.md); no link and no id is missing.
- Two real defects found by the suites: three pages overflowed by 6px at 320px because a long button label could not wrap (`CtaCard` and `ContactBand` buttons now wrap and keep the 40px height for a short label), and a heading made of two spans joined by a line break read without a space (a space is written before the break).
- `tsc`, ESLint (the type rule now covers all of `services/`) and Prettier are clean. Production build in a scratch copy (`next build --webpack`; the default Turbopack build could not run in the scratch folder, it could not find its own `@vercel/turbopack/postcss` module there, which is a property of the copy, not of the code): passes, 29 routes, all eight `/services…` routes static with the hourly revalidate.

**Follow next time**

- Take the kit and the shared parts, not new ones. A heading-and-a-sentence band is a `Callout`/`CtaCard` or a drawing. Pacing: the closing is on the canvas, so the FAQ before it is cream. Freeze the old page's text before rebuilding it and diff by script.

---

## 2026-11-28 (link cards hover coral; the trainer's medallion is a half circle)

**What**

- **Hover:** link cards now turn their border coral on hover (the owner: "when you hover on the cards make the border orange"): the Academy hub's audience and course cards, the Blog's article cards and picks. The course cards got a real 1px border (transparent unless hovered; the outline card keeps its hairline) so the caps stay flush and nothing shifts. It replaces the grey `hover:border-foreground/30`.
- **The trainer's portrait panel (Vismaya):** its `triangles` medallion filled the whole panel, so the pattern read as full-width (the owner: "dont make it full width, keep our circle pattern approach and keep it on edge or half way"). It is now a 440px circle half off the right edge, and the photo is 82% of the panel's width so the circle shows beside it (below 1024px the circle is capped at the panel's width and still half off the edge).

**Why**

- Coral is the system's selected/active border, so it is the hover too. The medallion exists to be seen as a circle; one that covers the panel is just a pattern fill.

**Proof**

- Hover on all six hub cards reads the coral border (`rgb(204, 120, 92)`) and returns to its resting colour when the pointer leaves; the trainer panel at 1440, 768 and 390. Academy suite 231/231, hub audits clean at 1440 and 390, `tsc`/ESLint/Prettier clean. Blog suite not re-run (a class swap on two cards).

**Follow next time**

- Rules 7 and 8 in [design-preferences.md](design-preferences.md). Services' link cards, when migrated, take the coral hover too.

---

## 2026-11-28 (Academy hub: caps on the course cards, a pattern behind the hero card)

**What**

- **Courses band ("Choose the path that fits where you are now."):** each of the three course cards now starts with a **cap**, a strip of pattern as wide as the card, flush with its edges (the owner: "give it a cap with full width patterns"). Each card has its own new kind: `blocks` (cream card), `herringbone` (outline card), `pinwheels` (dark card, dark tone). The card body keeps its padding; only the cap is flush (`overflow-clip`, `grid-rows-[auto_1fr]`).
- **The hero card ("WizGrowth Academy is a digital marketing academy..."):** the owner found it plain. It now has a dark `florets` **medallion** half off its right edge (70% opacity; in the bottom corner on phones), behind the topic chips. The chips take a solid dark background so the pattern does not show through them. `HeroCard` is shared, so the three course pages' hero cards (the facts grid) have it too: one kind in one place, the Academy hero card.
- **Four new pattern kinds** (every kind is used in exactly one place, and none was free): `blocks` (rhombille / tumbling blocks), `herringbone` (brickwork, checked as an exact cover of its repeat), `pinwheels` (snub square tiling) and `florets` (3.4.6.4). The snub square construction was pulled out of the Cairo pentagon code into one shared builder (`snubSquareTiles()` in `geometry.ts`); the footer's pentagons are unchanged (checked on screen).

**Why**

- The owner called the cards and the hero card plain. A row of flat text cards, and a dark card that is only text, were the two places the hub still read as "too much empty".

**Proof**

- Screenshots at 1440, 768 and 390; zoomed look at the three caps (each tiles with no gaps or doubled edges). Academy suite 231/231; the type-scale and spacing audit clean on all four academy pages at 1440 and 390; `tsc`, ESLint and Prettier clean.

**Follow next time**

- Rule 11 in [signature-geometry.md](signature-geometry.md) and rule 6 in [design-preferences.md](design-preferences.md): a card in a row gets a cap of its own kind; a text-only dark card gets a medallion. Add a new kind when none is free (the four above took the last easy polygon tilings; ideas left: a kagome/trihexagonal star lattice, an ogee arch lattice, a 12-fold star).
- If another page's course or service cards need caps, check the registry first; the cap height is `h-28`.

---

## 2026-11-28 (every FAQ opens its first question; ticks redrawn symmetric)

**What**

- **The first FAQ card is open on load, everywhere** (the owner: "for all the faq, on load the first card should always be opened"): `FaqList` (the academy: the course, mentorship and business owners pages) and the blog articles' FAQ now set `defaultValue` to the first question; the home page's FAQ already did. The services pages' FAQs (native `<details>`) are not migrated yet and will follow.
- **Ticks:** the owner said the tick icons "are not properly rotated". Radix's check is drawn on a slant (its long stroke is much steeper than its short one). The "Yes, if..." list, the fee term tiles and the fit check's crosses now use `TickIcon` and `CrossIcon` (a new `icons/lucide-icons.ts`: lucide's symmetric check and cross, the icon set the shadcn `ui/` files already use); the unused `CheckIcon` and `Cross2Icon` were removed from `radix-icons.ts`. The four hand-drawn ticks in the illustrations (Contact's checklist, Work's attempts and verified seal, the academy's review) were redrawn with both strokes at 45 degrees and centred.
- Both rules are in [design-preferences.md](design-preferences.md) ("Two more rules") and the memory notes.

**Proof**

- The Academy suite, the blog test with the fixtures (its "FAQ opens" check now expects the first question open and a click to close it), the audit and `tsc`/ESLint/Prettier: see the run recorded in the final report of this change.

**Follow next time**

- A new FAQ gets `defaultValue` on its accordion. A tick or cross comes from `lucide-icons.ts`, or is drawn at 45 degrees.

---

## 2026-11-28 (three rules from the Academy review; the How bands, the FAQ and the card drawings fixed)

**What**

- The owner reviewed the mentorship page and asked for three rules to be saved:
  1. **Patterns follow the signature system.** "What is this horizontal section? We already have our own signature style pattern system." The free-standing pattern strip I had put under the header of the "How it works" band (and the owners' "How it runs") was **replaced by a medallion** in the band's empty right side (`niches` and `hexagrams`, dark tone, about 70% opacity), built like the Tools band. Rule: a backdrop is a medallion; a lattice strip is only for the top of a small card; there is no third form.
  2. **An image inside a card is aligned with its content** (one centre line, or its left edge flush with the text's). The price-tag drawing in the fees tile was indented from the price under it: its `viewBox` is cropped to the drawing. Checked the other drawings in cards and fixed the ones that broke it: the hub's four difference tiles (centred drawing over left text: the text is centred now), Contact's WhatsApp tile (the chat drawing cropped and left-aligned) and Work's flagship card (the growth curve cropped, full width and flush with the figure).
  3. **Every major section is its own band.** The mentorship and owners pages had the FAQ folded into the Fees band (the old design's "FEES + FAQ"); each is now a separate band with its own heading and `id="faq"`, and the surfaces re-alternate (mentorship: Themes canvas, Outcomes cream, Fees canvas, FAQ cream; owners: Fees canvas, FAQ cream).
- `BandHead`'s `align` prop (added earlier the same day for the How bands) is removed again, since those bands are no longer editorial headers.

**Why**

- The owner's review; the rules are in [design-preferences.md](design-preferences.md) ("Three rules from the Academy review"), [signature-geometry.md](signature-geometry.md) (rule 10), the playbook's mistakes list and the memory notes, so the next page follows them without being told.

**Proof**

- The Academy, Contact and Work suites and the audit on the changed pages: see the run recorded below.

**Follow next time**

- Before adding a pattern, ask which of the two forms it is (a medallion behind, or a strip on a card). Before placing a drawing in a card, decide the card's alignment (centred or left) and crop or centre the drawing to match. Before putting two sections in one band, make them two bands.

---

## 2026-11-28 (Academy: the hub and the three course pages redesigned on the Claude look)

**What**

- The owner asked to go ahead with the academy pages. All four were on the hand-off design (Arial, Courier labels, ink, lime and lilac, a custom enquiry sheet); they are now on the Claude look with every saved decision. The shared component kit was rebuilt once and the four pages recomposed from it.
- **Kit** (`academy/components/`): `Band` and `BandHead` (a canvas, cream or dark band with an editorial header), `AcademyHero` with Little Wiz's stage, `FactsStrip`, `FitCheck`, `NumberTiles`, `ThemeTiles`, `ToolBadges`, `PriceCard` (the price on a dark card), `ChapterList` and `FaqList` (the shadcn accordion), the coral `Cta`, the hub's topics row, and `academy-art.tsx` (seven wordless drawings). The old kit (17 files) is deleted.
- **Surfaces** alternate on every page (the band before the closing is always cream or dark): for example the 12-week course runs canvas hero, cream facts, canvas fit, cream outcomes, canvas curriculum, dark tools, canvas fees, cream faq, then the coral close.
- **The enquiry sheet is the shadcn Dialog** (themed fields, a new `ui/select.tsx`: a native select in the field style). Behaviour is unchanged: WhatsApp first, the same message, nothing sent from the page; the ids are kept.
- **Little Wiz is redrawn in the site's colours** (coral and cream, not lime and lilac). The speech bubble still rotates every three seconds. **The pointer drift and the floating chips are removed** (calm motion); the mascot's own float, wave and blink remain and stop under reduced motion. Say so if the mascot's motion should be calmer still.
- **Small labels removed** (as on About, Contact, Work and the Blog): the label above each headline, every section label and its "01 / 06" count, "IN SHORT", the mascot stage's captions, the trainer photo's stamp, and the closing's label. The "in short" sentence stays under the hero.
- **Trainer panel:** a cream panel with a `triangles` medallion behind her portrait. **Patterns stay unique site-wide:** this is `triangles`' one use; `bloom` is the last of the original kinds still unused (the owner has disliked heavy overlapping circles); the next page that needs a pattern should add a new kind.
- `academy/` is added to ESLint's type rule.
- **Follow-up (owner, same day), on the 12-week course page and applied to all four academy pages (the hero was then rebuilt a second time, see the next bullet):** (1) the hero layout was disliked and its animation was to go: **Little Wiz is removed** (stage, scene, speech bubble, chips, `WIZ_MESSAGES`, the unused keyframes) and the hero is now the home page's **centred hero on a soft coral glow**, nothing moving; (2) the dark **Tools** band looked plain, and the owner's rule is that a banner-like band gets a pattern: it has a **`dodecagons`** medallion in its empty right side, and the two other text-only dark bands (the mentorship's "How it works", the owners' "How it runs") have a full-coverage strip (**`niches`**, **`hexagrams`**): **three new pattern kinds**, since every kind is used in exactly one place; (3) **Fees, plainly** felt boring: the price is now a small bento (a tall dark tile with a price-tag drawing and the price in large serif, the terms as stacked tiles with ticks); `PriceCard` takes `terms`. `BandHead` gained `align`.
- **Second hero follow-up (owner: "it doesn't look like it's part of our design system"):** the centred stack on a faint glow still lacked the home hero's centrepiece. `AcademyHero` is now built **exactly like the home page's hero**: a short centred stack (the headline at `display-xl`, one paragraph, two buttons), then **one wide dark card at container width on a coral glow** holding the "in short" sentence and the six facts (the topics, on the hub). The facts band that used to sit under the hero and the hub's topics row are removed (their words are in the card), and the band surfaces below were re-alternated. **Lesson: a hero here is the home hero's composition, a centred stack plus one big card; a text-only hero, however tidy, does not read as ours.**

**Why**

- The academy was the last large area apart from the services pages still on its own look; the owner wants every page on the Claude look.

**Proof**

- See pages/academy.md ("Proof run (2026-11-28)"). The Academy suite was updated for the new structure (accordion buttons, the dialog read through its ids, the pointer-drift checks removed, the first speech message checked in the server HTML) and the removed labels are listed in it.

**Follow next time**

- **Do not run `tsc` or ESLint while a browser suite runs**: it starves the dev server and a navigation times out (a 120-second navigation timeout with nothing pending also means the machine slept and the clock jumped: rerun).
- A rotating or animated string cannot be asserted against "the first value" in the DOM at an arbitrary moment: assert the server HTML for the first value and the set of values for the rotation.
- A shared kit should be written once, in the folder where it belongs: a file written with the wrong working directory ended up in `sections/` and the old file stayed in use (the lime strip survived a screenshot). After a rebuild, look at the page, not just at `tsc`.
- A `container` element with `m-0` loses its auto margins and sits left: wrap it, or do not zero the margin.
- A native `select` inside a 40px field needs `py-0`, or its text is clipped.

---

## 2026-11-27 (Blog redesigned on the Claude look)

**What**

- The owner asked to go ahead with the blog page. The blog was the one area with its own look (system sans and mono, white, lime, lilac); it is now on the Claude look, applying the saved decisions. Both the index and the articles, and the rich-text blocks in the article body.
- **Index** (canvas, cream, canvas with the coral band): an editorial header (the `h1` "Good ideas. / Clearer growth." in serif, the second line coral); a cream hub band with a rail (search, the topic filter whose pressed button has the coral border, and a cream card with a `scales` pattern strip), a dark spotlight card, "Worth your time." as outline tiles, the grid of outline article cards and the pager (outline buttons, the current page with the coral border); the coral call-out band to close.
- **Article:** an editorial banner (the topic badge and reading time, the title, the dek, "Start reading", the cover, the author row); the reading rail restyled (a coral rule on the current section, a coral progress meter and top line); a reading column where **every style is a token** (the body's element rules apply to the rich text's own children, so the blocks are separate); the TL;DR on a cream card; the FAQ as the shadcn accordion; the call to action as a dark card with the coral button; the author block as an outline card; related articles on a cream band. The three in-body blocks (stat card, pull quote, inline CTA) are restyled.
- **Covers:** the old lilac and lime stock photographs are replaced by two flat drawings (a magnifying glass finding a speech bubble among pointers; an open book with an answer bubble) in the site's colours, used when an article has no picture or it fails to load.
- **Removed or changed words, all small:** the label "THE WIZGROWTH JOURNAL" above the headline (as on the other pages) and "PAGE NOT FOUND" on the 404; labels that were in capitals are sentence case; arrow glyphs are Radix icons. `ArrowDown`, `ArrowLeft` and `ArrowTopRight` icons added to the icons module.
- **Deleted (nothing used them):** the blog's `Shell`, `Label`, `TopicChip` and `BlogCrumb`, and the hand-drawn `WaIcon` (the blocks use the official WhatsApp icon). `blog/` and the block converter are added to ESLint's type rule.
- **A reusable fixtures tool:** the local CMS has no posts, so `design-system/tools/blog-fixtures/blog-fixtures.py apply` puts 27 test articles in (and `restore` takes them out, byte-identical). Without it the blog cannot be seen or tested with content.

**Why**

- The owner wants every page on the Claude look; the blog was the largest page still on its own design.

**Proof**

- Blog test 121 of 121 with the fixtures (expectations updated as listed in pages/blog.md); the audit is clean on the index and an article at 1440, 768 and 390; tsc, ESLint, Prettier clean; About, Contact, Work, the dialog and the home suites pass. Screenshots reviewed at 1440, 1000 and 390; the index with the real empty CMS renders correctly (the real `blog-data.ts` was restored byte-identical).

**Follow next time**

- **A client component must not import a value from the `@/components/wg` barrel** (it pulls the CMS into the browser bundle and the build fails with "Can't resolve child_process"): `import type` only.
- **Do not use Tailwind's `!` with the `text-display-*` tokens**: it generates an invalid rule and the whole stylesheet stops building (every page shows a build error). Scope the parent's selectors (`[&>div>p]`) so a child block is not matched.
- A reading-line or `scroll-mt` written for a page without a sticky header is wrong under the site header: re-measure.
- When a blog change needs content, use the fixtures tool and always `restore`; never leave the fixtures applied.
- A pattern used for the first time on the blog: `scales` (the strip). `triangles` and `bloom` are the last two unused kinds; the next page that needs one should add a new kind.

---

## 2026-11-27 (patterns are different across the whole site; two new kinds; Work label removed)

**What**

- **The owner's correction:** "each pattern created should be different from one another." I had read the earlier instruction ("a different pattern every time") as *per page*, so Contact reused `beads` and Work reused `rings`, both already on the home page. The rule is **site-wide**: every pattern kind is used in exactly one place.
- **Two new kinds** in `pattern/geometric-pattern.tsx`, so no kind repeats: **`stars`** (eight-pointed stars, one outline each, tips touching along the axes, a coral square in every gap; used for Contact's booking panel at size 42) and **`crosses`** (the tiling of the plane by Greek crosses, one in five tinted; used for Work's flagship panel at size 18). Both are calm hairline lattices. Verified by screenshot: `stars` first drew two overlapping squares per star and read as a muddy lattice that looked like `squares`; each star is now one 16-point outline.
- **Work:** the small label "Flagship engagement · B2B technology services · name in clearance" above the flagship headline is removed at the owner's request (the `label` field is gone from `FLAGSHIP`).
- Docs: rule 9 of signature-geometry.md rewritten (site-wide, with the registry and "add a kind when none is free"), the kinds table and registry updated, a "settled" note in design-preferences.md, the Contact and Work page docs, and the memory note.

**Why**

- The owner gave a clear instruction and the first reading of it was too narrow.

**Proof**

- Contact 146 and Work 62 pass (the Work test lists the label as removed; its label check is gone, two checks fewer); the audit is clean; tsc, ESLint and Prettier clean; screenshots of both panels reviewed.

**Follow next time**

- **Before using a pattern, check the registry for the whole site, not the page.** Free kinds now: `triangles` (busy), `bloom` and `scales` (heavy overlaps the owner disliked). The next page that needs a pattern should add a new kind (ideas in signature-geometry.md) rather than reuse one.
- When an instruction could be read narrowly or broadly ("each time"), take the broad reading and check the registry.

---

## 2026-11-27 (Work page redesigned on the Claude look)

**What**

- Third page after About and Contact, from the saved decisions only. Sections (canvas, cream, canvas, dark, canvas): Hero (editorial header); Flagship (a cream band with one wide cream panel, a `rings` medallion half off its right edge, the text on the left and a dark card with a growth curve and the figure "0→1" on the right); Chapters (the two chapters of the founder's track record as outline tiles with a drawing each); CaseStudy (a dark band: the three parts of a case study as elevated tiles with drawings, then the review note as a serif card); the shared `ContactBand`.
- **Drawings mined from the copy:** "from zero to a compounding engine" became a curve rising from a hollow zero to a coral one; SurveySparrow ("every experiment had to justify itself in numbers") experiments with one winner; Emvigo ("SEO, content, paid and analytics under one hat") four channels into one pipeline; the baseline a ruler with a coral zero; "including the failures" attempts crossed out and one that worked; the verified outcome a screenshot with a coral seal.
- **Label removed:** the small "The founder's track record" above the headline (as on About and Contact). To restore it, add the `p` back in `Hero`.
- **`TrackRecord` split into `Chapters` and `CaseStudy`** (two bands of different surfaces). The medallion sits in the bottom-right corner below 1024px so it is never behind text (found on the phone screenshot).
- **Dead shared components deleted:** `Breadcrumb` (the `Crumb` type moved into `page-breadcrumb.tsx`), `StepList` and `ClosingCta` (the services page has its own local section of that name). `work/` is added to ESLint's type rule.

**Why**

- The owner asked to move on to the Work page with every home-page decision applied.

**Proof**

- `work-test.mjs` 64 of 64 (expectations updated as listed in pages/work.md); the audit is clean at 1440, 768 and 390; About 67, Contact 146, dialog 30 and the home suite pass; tsc, ESLint, Prettier clean. Screenshots reviewed at 1440, 768 and 390.

**Follow next time**

- A medallion half off the edge of a panel that stacks on small screens: move it to a corner behind a card on narrow widths, or it sits behind body text.
- A page test that asserts "no element past the right edge" must ignore decorative clipped elements (a medallion is meant to run off its panel); `scrollWidth` is the real check.
- After deleting files, force a CSS rebuild (edit `global.css`, wait, revert) or the dev server returns 500 (see the Contact entry).

---

## 2026-11-27 (Contact page redesigned on the Claude look)

**What**

- Second page after About, built only from the saved decisions. Sections (surfaces alternate canvas, cream, canvas, cream, canvas): Hero (editorial header); Channels (a bento on a cream band: WhatsApp as the big dark tile with a chat drawing and the page's one coral button, Call and Email as outline tiles); Steps (the three steps as columns in one wide dark card, each with a wordless drawing on a darker panel); Booking (an editorial header, then a cream panel with a `beads` medallion behind the form card); the close (the shared `ContactBand` with this page's words).
- **The booking form, restyled and unchanged in behaviour:** the card is a shadcn `Card` with the settled text recipe, the buttons are the shadcn `Button` (coral), the time slots are outline buttons whose chosen one has the coral border, and the calendar is a new shadcn file `ui/calendar.tsx` in the Claude tokens (40px days, today a cream block, the selected day with the coral border, the neighbouring month's days faint but pickable). The old `src/components/ui/` folder (a default-styled button and calendar only this form used) is deleted.
- **Label removed:** the small "Contact WizGrowth" above the headline, the same label the owner asked to remove from About. To restore it, add the `p` back in `Hero`.
- **Audit extended:** `design-system/tools/audit-scale.mjs` now also steps the booking form through its error, calendar and time-slot states (stopping before "Confirm", so nothing is booked). It found a real miss: the shared `TextField` (also the enquiry dialog's) had a 6px gap between label and input; now 8px.
- **Follow-up (owner, same day):** removed the small line "Or book a slot now" above the booking headline and the hours hint under the form's button ("Mon–Fri 9am–8pm, Sat–Sun 10am–5pm IST. No pitch deck, no obligation."; the `BOOKING_HINT` constant is deleted); "Based in Kochi, Kerala — working with brands across India and internationally." now has the intro style (`title-md`, `body-strong`) so it carries more weight. The test lists the two removed strings as dropped on purpose (146 checks).
- `ContactBand` gained a second user (it takes the page's own copy and links). `contact/` is added to ESLint's type rule.

**Why**

- The owner asked to move to Contact after About with every home-page decision applied.

**Proof**

- `contact-test.mjs` 147 of 147 (one expectation changed: the removed label); the audit (7 states) is clean at 1440, 768 and 390; the enquiry dialog suite 30; tsc, ESLint, Prettier clean. Screenshots reviewed at 1440, 768 and 390 including the calendar and slots.

**Follow next time**

- **Never delete a file the running dev server has compiled without forcing a CSS rebuild.** Tailwind's file watcher then throws `ENOENT` and every page returns 500 until a real content change is saved in `global.css` (add a comment line, wait, revert). Restarting the server also works.
- Audit forms and other multi-step widgets in every state, not just the first.
- A calendar on a phone: keep the panel's side padding small (8px) so the seven columns stay 40px or wider at 375.
- A pattern that is all hairline triangles is too busy behind a card; `beads` is the quietest (the first try with `triangles` was swapped before showing).

---

## 2026-11-27 (About page redesigned on the Claude look)

**What**

- The owner asked to start the next page with About, applying every decision made on the home page, from the saved docs. Built exactly from them: [section-playbook.md](section-playbook.md), [signature-geometry.md](signature-geometry.md), [design-preferences.md](design-preferences.md), the text recipe in [claude-system.md](claude-system.md). Every word, link and JSON-LD block is kept.
- **Sections (surfaces alternate canvas, cream, canvas, dark, canvas):** Hero (editorial header, then a wide cream panel with a `hexagons` medallion behind a card that draws the flywheel); Story (cream band: editorial header, then the line it ends on as a dark call-out with a `squares` medallion); Values ("How we work": four tiles with a wordless drawing each, centred, then a cream note card); Founder (dark band: portrait, then label / name and story / link); the close (a coral call-out band).
- **Drawings mined from the copy** (the playbook's step 2): "one flywheel" became a track with two nodes feeding each other; Honest became bars with a source mark under each; Warm two speech bubbles; Confident a flag on pillars ("a point of view backed by work"); In motion a grid of days filling in up to today.
- **New shared parts:** `ui/breadcrumb.tsx` (shadcn, one file) with `PageBreadcrumb`; `ContactBand` (the home closing's shape with the About copy; Work and the other pages will reuse it); two Radix icons (`MobileIcon`, `EnvelopeClosedIcon`) added to the single icons module; `about/` and `contact-band/` added to ESLint's type-scale rule.
- **Follow-up (owner):** the small label "About WizGrowth" above the headline was removed, and the hero paragraph was widened to the same width as the story's paragraph below (`lg:col-span-5 lg:col-start-8`, 52ch). Pages should keep paragraph widths in step with their neighbours.
- **Small, deliberate copy-structure changes (no word changed):** the values' trailing colons dropped (each word is now a tile title); the story's bold last line is set large in the call-out; the founder's name is an `h2` (it was an `h3` right after `h2`s). `first-letter:uppercase` capitalises the values' lower-case sentences without changing the DOM text.

**Why**

- The page was on the earlier home tokens (plain sans headings, ruled rows, a white card on a pastel wash). The owner wants the home page's decisions on every page.

**Proof**

- `about-test.mjs` 67 of 67 (expectations updated as listed in pages/about.md); the audit is clean at 1440, 768 and 390; tsc, ESLint, Prettier clean; Contact 147 and Work 64 still pass. Screenshots reviewed at 1440, 768 and 390.

**Follow next time (for Work, Contact, and the rest)**

- Reuse `PageBreadcrumb` and `ContactBand`, keep the same hero shape (editorial header plus a patterned cream panel with a drawing), pick patterns not yet on the page (the registry in signature-geometry.md), and give each tile a wordless drawing drawn from its own copy.
- A dark band after a cream one: pattern medallions on dark go at 60 to 80% opacity (full strength is too busy).
- Tests written for the old look expect an outline on focus; the Claude components draw a 2px ring (box-shadow), so accept either. Lazy-loaded images far below the fold need scrolling into view before a "loaded" check.

---

## 2026-11-27 (home hero card): the goal guide is now one wide card

**What**

- "A small step to try" was a small light card centred under the hero; it is now **one wide dark card at container width** (`GoalSwitcher`, new `goal-visuals.tsx`): the title and subtitle at the top left, the three goals as tabs at the top right, and the picked goal expanded below. The tip, its link and a badge sit on the left; on the right the delta photograph (its crop drifts a little per tab) carries a small flat illustration of that goal (a search box with ranked results and a rising chart; an answer with numbered sources and a coral chip; a short conversation with a reaction and a stack of members). A coral glow in the top-right corner over a dot grid fills the card. "No jargon required..." and "Help me decide" sit at the foot under a hairline.
- The tilted photo card beside the old card is gone (the photograph lives in the card now). Words, links, the tabs (shadcn `Tabs`, arrows, Home, End) and the enquiry hand-off are unchanged; all three tips are still in the HTML and the card still keeps one height. The illustrations are decorative and carry no words.

**Why**

- The owner wanted a big card at container width with the title and subtitle as its header and the tab expanded below, designed creatively and balanced with a pattern, gradient or images, not a small card with white space.

**Proof**

- The home suite (51 checks) and the dialog suite (30) pass; screenshots of every tab at 1440 and 390; the type and spacing audit is clean (title `title-lg`, tip `display-md`, badge `caption`, button 14/500; 32px card padding, `rounded-xl`).

**Follow next time**

- The goal visuals use `bg-teal` and `bg-amber` (the config's names; `bg-accent-teal` does not exist and renders nothing).

---

## 2026-11-27 (header dropdown: shadcn's switching transition kept, faster to open)

**What**

- The owner said the dropdown jerked when switching between Agency and Academy and was slow to appear. I tried three things; the owner rejected the second and third, so the settled result is the first idea done properly:
  1. (kept) Opens 40ms after the pointer arrives (`delayDuration` 40, `skipDelayDuration` 600; Radix's default is 200ms) and the panel's own fade is 150ms.
  2. (rejected) Independent panels that crossfade: "dont remove that transition effect that was there".
  3. (rejected) Independent panels with a small 2rem slide: "not this transition, shadcn has a transition when switching cards for the navbar item. thats the one i want".
- **Final:** `ui/navigation-menu.tsx` is back to shadcn's structure (the `viewport` and `standalone` props I had added are removed). Both menus share one panel; switching slides the content 13rem (`slide-in-from-right-52` / `left-52`, out the other way) with a fade, from the side the pointer came from, while the panel resizes to fit. Tweaks on top of shadcn: the panel is centred under the menu (the shadcn wrapper is left-aligned, and a wide panel ran off the right edge at 768px), the panel size eases over 200ms (it snaps in plain shadcn), content motion is 200ms in and 150ms out.
- **Named hover groups:** `MenuLink` is `group/link` and the intro tile `group/hub`. The nav list is itself a `group`, and while the panels were inside it an unnamed `group-hover` fired whenever the pointer was on the menu (the icon tiles lost their cream colour). Named groups are correct either way.

**Why**

- The owner wants shadcn's sliding transition. The earlier "jerky" complaint was about the timing (a 200ms open delay), so the cure was faster opening, not removing the effect.

**Proof**

- Measured every frame: hover to first pixel ~92ms, fully visible ~208ms (was 324ms). Switching Agency to Academy: the new content slides from 209px to 0 over ~200ms with a fade while the panel eases from 840x361 to 600x296 and stays centred on x=714 (and the reverse). The pointer path, keyboard and screen-reader checks pass; the home suite (62 checks) and dialog suite (30) pass; tsc, ESLint and Prettier clean.

**Follow next time**

- When something is "jerky", change timing first; never remove an effect the owner named ("dont remove that transition effect"). If they say "the shadcn one", they mean the component's default behaviour: restore it exactly, then adjust durations only.
- A hover bridge must never cover a neighbouring trigger; test real pointer paths (hover, cross to the neighbour, leave), not just open and close.
- Inside a Radix list that carries `group`, name your own groups (`group/name`).
- Puppeteer `clip` screenshots restart CSS fade animations and show a half-transparent panel: use unclipped screenshots to judge colour.

---

## 2026-11-27 (header menu redesigned, with Radix icons)

**What**

- The owner asked for the header menu to be redesigned, with icons "if needed", and suggested Radix Icons. Installed `@radix-ui/react-icons` (a new dependency, v1.3.2) and used it for the menu. By the one-file rule it is imported **only** in `src/app/components/icons/radix-icons.ts`, which re-exports the 14 icons used and a `RadixIcon` type.
- **Desktop dropdowns:** each is now two parts: an **intro tile** (cream, rounded; the section's icon in a canvas circle, an arrow, the title in serif display-sm and the line in body-sm; the whole tile links to the hub page, `/services/` or `/academy/`: no new words) and the **links**, each as a `MenuLink`: an icon in a 40px cream tile, the title (16/500) and the line 8 below. Icons by meaning: a magic wand (AI Search Visibility), a pencil (Content Marketing), a speech bubble (Social Media Marketing), a magnifying glass (Search Engine Optimisation), a reader (Marketing Consultation), a target (Demand Generation), a rocket (Freshers), bars (Working Professionals), a person (Business Owners). Layers and a backpack are the two section icons.
- **Centred panels:** the shadcn navigation menu's viewport wrapper was changed from the menu's left edge to centred under it, because the wide panel ran off the right edge at 768px (found in the first screenshots). The panels now fit at 768, 1024 and 1440.
- **Phone sheet:** the same `MenuLink` entries inside the accordions, an icon beside "Agency" and "Academy", About and Journal rows with their icons and an arrow, a Radix hamburger for the button, and "Let's talk" with an arrow (also on the header's button).
- The header's words are unchanged; the only new link is the intro tile to the hub pages (which the footer already links).

**Proof**

- The home suite passes (51+, with checks that the dropdown has the six links and the intro tile, that every link has an icon, and the academy's three and the tile); a new keyboard check (Enter opens it, Tab goes tile then first link, Escape closes) and an accessibility check (every icon hidden from screen readers, every link keeps its text name) pass; the dialog suite, every page suite (about, contact, work, academy, the four services) pass; `tsc`, ESLint and Prettier clean. **The audit tool now also opens the menus** (it hovers each dropdown at 768 and up and opens the phone sheet and every accordion item below): the header's menus are on the type and spacing scale at 1440, 768 and 390 (10 states each). Screenshots of both dropdowns at 1440, 1024 and 768 and of the sheet.
- The academy suite flaked twice on timing (the mascot's rotating speech bubble caught mid-rotation, and a dev-server navigation timeout) and passed 275 of 275 on rerun; the failures were not related to the header.

---

## 2026-11-27 (footer: the photo credit line removed)

- The owner asked to remove "Photograph: Dimitrios Tzortzis (CC BY-SA 4.0), Wikimedia Commons." from the footer. Removed; the footer's last row is now the copyright alone, and `PhotoCredits` is no longer rendered (the file stays).
- **Licence note, flagged to the owner:** that sentence was the attribution for the sunset photograph in the goal card ("A small step to try"), the one photograph left on the site. CC BY-SA 4.0 requires credit to the author, so the photo is now used without it. Options: replace the photo with a flat illustration (consistent with the rest of the page), use the owner's own photograph, or put the credit back (for example as a small line inside the goal card, or on an about or credits page). Not decided yet.

---

## 2026-11-27 (footer redesigned: the signature footer)

**What**

- The footer was four columns, a row for the proof cards and the quote, and a credits line. Redesigned with the signature motif and the settled recipes; every link, word and credit is kept:
  - **Top:** the brand group (tagline in serif display-sm; "Let's stay connected" and the social buttons; Journal and Let's talk) on the left, the three link columns (Agency, Academy, Say hello with the opening hours) on the right; within a group 8 or 16, between groups 32, as in the settled recipe.
  - **A proof panel** with a hairline: "A little proof. Not just promises." (display-md) and the Franklin quote on the left, the Clutch and Trustpilot cards on the right, over **an orange-ringed circle of pentagons** (the Cairo tiling, a pattern nothing on the page used yet) half off the right edge, at 80% opacity (full strength turned muddy brown on the dark surface; half vanished). On phones the circle is at the panel's bottom.
  - **The huge wordmark** across the bottom, as wide as the container: the page's signature, in place of the small wordmark that was in the brand block (it still links to the top, with the accessible name "WizGrowth home"). New `Wordmark` size `xl`.
- The review cards gain a quiet hover; the footer's link columns use 16px between links (the table's list rhythm).

**A bug found and fixed on the way:** the first version sized the wordmark from the viewport (`vw`), so between 768 and 1023px, where the page container is capped at 768px, the wordmark was wider than its container and the page scrolled sideways (found by the **services suites**, at 980 and 981px, not by the home suite). It is sized from its own container now (`cqw`, the parent `[container-type:inline-size]`): 98% of the container at 14 widths from 320 to 1920 (measured). The home suite's width list now includes 640, 767, 900, 980 and 1023.

**Proof**

- Every suite passes (home, dialog, about 67, contact 147, work 64, academy 275, services ai 98, consult 67, content 124, demand 69); the audit passes at 1440, 768 and 390; the footer alone is on the type and spacing scale (audited separately on an unmigrated page); `tsc`, ESLint and Prettier clean; screenshots at 1440, 1024, 768 and 390.

---

## 2026-11-27 (closing card: the caption removed)

- The owner asked to remove the line "Nothing is sent from this page. WhatsApp or your email app opens with the message ready for you to send." from the closing section's WhatsApp card. Removed; the card is a plain `div` now (it was a `figure` for the caption) and ends after the three hand-off rows. This is a deliberate removal of visible words, an exception to "keep the words". **The same sentence is still the enquiry dialog's default note** (`DEFAULT_NOTE` in `enquiry-form.ts`, under the send buttons); it was not touched because it is the dialog's honest note about what the buttons do ("nothing is sent"), and the dialog suite checks it. Ask if it should go too.

---

## 2026-11-27 (the WhatsApp logo is now the official one)

- The owner noticed that the WhatsApp logos were wrong. They were hand-drawn approximations: a generic chat-bubble outline in the closing card and in the footer's social button and the enquiry dialog's "Send on WhatsApp" button, a rough filled glyph in the floating button, and another in the old `WaIcon` used by unmigrated pages and the blog's blocks.
- Replaced with **the official WhatsApp glyph** from Simple Icons (CC0, version 13.21.0), in **one shared component** (`src/app/components/icons/whatsapp-icon.tsx`) used by all five places; the old `WaIcon` now wraps it (white, 15px). It takes its colour from the surface (cream in the footer, ink on the floating button, white on the coral dialog button, coral on the dark closing card). No hand-drawn WhatsApp path is left in the code (checked by search). Rule added to claude-system.md ("Icons and brand logos"): never draw a brand logo by hand.

**Proof**

- Screenshots at 2x of all four places and of the floating button at 1440 and 390; the home suite (51+), the dialog suite and the audit pass; `tsc`, ESLint and Prettier clean.

---

## 2026-11-27 (closing section redesigned: coral call-out band with a message preview)

**What**

- "Let's make what's next." was two cards side by side (coral and dark) with the email and phone as loose underlined links. Redesigned with the section playbook and the settled text recipe:
  - **One coral band at container width** (the page's one coral surface): the headline (display-lg) and the statement (display-sm, large type only since white on coral is 3.3:1) as one group, the "Start a conversation" button 32 below as the inverse (canvas) button.
  - **The dark WhatsApp card moved inside the band**, as a product mockup: a header (a chat glyph in a circle, "WhatsApp" and the number), the message in a bubble, the three hand-off rows under hairlines, and the caption "Nothing is sent from this page..." now inside the card (as the `figcaption` of a `figure`), so no small text sits on coral.
  - **Email and phone as two link tiles** under the band (an icon in a cream circle and the value; the whole tile is the link, quiet hover).
  - The section has top padding now (the cream FAQ band is above it).
- All the words and links are unchanged; the headline is still the `h2` `contact-title` and the section id `contact` (the header's and footer's "Let's talk" still open the enquiry).

**Proof**

- The home suite passes; the audit passes at 1440, 768 and 390; ESLint, `tsc` and Prettier clean. **The 320px width test caught a real bug in the first version:** the email tile was 12px wider than its column (24px padding plus an unbreakable 23-character address); phones now use 16px padding and the address may wrap. Screenshots at 1440 and 390.

---

## 2026-11-27 (academy bento: step tiles centred)

- The owner asked for the content and the drawing inside the three step cards to be centre-aligned. Done: the drawing sits in the middle of its cell and the title and description are centred under it (`justify-items-center text-center`), at every width. The big offer tile and the dark price tile stay left-aligned.

---

## 2026-11-27 (academy section: a bento grid)

**What**

- "Learn it. Then do it." was a heading with a cream card (the offer and the three steps as a ruled list) beside a dark price card. It is now a **bento grid**, for a change, following the section playbook and the hierarchy rules:
  - **Header:** the editorial layout used elsewhere: the headline (display-lg) left, the intro and "Inside the academy" right, in two groups 32 apart.
  - **Tiles on a 12-column grid:** one big cream tile (6 columns, 2 rows) with the offer ("Less watching. More working it out." in display-md, its sentence 8 below, and a large drawing under it); the three steps as small outline tiles (3 columns each: drawing, then the title and description 8 apart); and the price on a dark tile (₹30,000, the sentence and its link, the coral button 32 below). From 768px it is two columns (the big tile spans both), on phones one column.
  - **Drawings** (`academy-art.tsx`, new): flat, wordless, polygons rather than circles (the page's patterns are circles): a dashed play triangle becoming a solid hexagon with a coral centre (watching to working it out); a plan from one point inside a hexagon (strategy); a dashed square becoming a solid one with a coral dot (hypothesis to test); three rising bars, the last coral (the result).
- All the words, links and the enquiry button are unchanged. The steps remain an ordered list (`ol`, `display: contents`). The big tile's heading is an `h3` (was a card title; the same level), the steps `h4` as before.
- A "bento recipe" was added to the section playbook.

**Proof**

- The home suite passes with two new checks (three steps each with a drawing and a bigger offer tile; the words and the three `/academy/` links); the dialog suite passes; the audit passes at 1440, 768 and 390; `tsc`, ESLint and Prettier clean; screenshots at 1440, 768 and 390 (an arrowhead touching the hexagon in the first drawing was caught in the screenshot and fixed).

---

## 2026-11-27 (medallions: one orange ring; more polygon patterns; a different pattern each time)

**What**

- **One orange ring.** Every medallion had two circles: an ink-coloured outline (the disc's border) and a coral ring on top of the pattern. The owner asked to remove the coral one on top and change the outer one from black to orange, for all the patterns. `Medallion` now has a single `border-primary/60` rim and nothing on top of the pattern (both tones). It applies to the disciplines tabs and the FAQ.
- **Three more polygon kinds**, so the set to choose from is all the -gons the owner asked for: `triangles` (triangular tiling), `squares` (a grid with a diamond in each square) and **`pentagons`**, the Cairo tiling: regular pentagons cannot tile the plane, so this is the tiling of congruent pentagons (four equal sides, one shorter) built as the dual of the snub square tiling; it is computed once (`cairoPentagons()` in `geometry.ts`) and repeats every 1.93 square-sides. With the earlier `hexagons` and `octagons` the polygon set is five kinds, next to the six circle kinds. Verified on a temporary preview page of every kind on cream and on dark (deleted afterwards), including that the pentagon tiling joins seamlessly when repeated.
- **A different pattern every time:** a rule and a **registry** in signature-geometry.md (never the same kind twice on a page; pick one the page does not use). The page currently uses `weave`, `rings`, `beads` (the three disciplines) and `octagons` (the FAQ), all different. The disciplines still use the circle kinds the owner approved; swapping them for polygons is available.

**Proof**

- The home suite passes; `tsc`, ESLint and Prettier are clean; screenshots of the disciplines and the FAQ show the single orange rim; a preview of all eight kinds on both tones.

---

## 2026-11-27 (FAQ: the pattern moves to the empty left corner)

- The owner liked the FAQ and asked for the pattern on the left, where the white space is (or on the outer container). The octagon circle moved from behind the accordion to the **bottom-left corner of the panel**, under the heading, cropped into the corner; it is 34% of the panel's width from `lg` and 40% from `xl`, which keeps it about 60px clear of the heading at 1440, 1280 and 1024 (measured; a fixed 540px circle touched the heading at 1024). On phones it stays at the bottom of the panel. It still spans the container (the panel is the container's full width).

---

## 2026-11-27 (FAQ again: container-wide pattern panel, polygon pattern, smooth accordion)

**What**

- The owner disliked the FAQ with a drawing per question ("we don't want to show different images while opening, keep a single pattern background"), found the accordion **jumpy** ("make it linear and smooth"), and then said **change the layout**, **keep the pattern panel inside the main container at full width**, and **use a new pattern inside the circle: pentagons, hexagons or octagons**. Done:
  - **Layout:** one panel the full width of the container (`bg-card`, `rounded-xl`): the heading on the left, the shadcn accordion cards on the right, and a big circle behind the accordion (the settled medallion recipe, half off the right edge; on phones at the panel's bottom so it is never behind the heading). Nothing changes when a question opens. The per-question drawings, the sticky panel and `faq-board.tsx` and `faq-art.tsx` are gone; `sections/faq.tsx` is a plain server component again.
  - **New pattern kinds:** `octagons` (octagons and squares, the classic 4.8.8: octagons with coral diamonds between, a smaller octagon inside each) and `hexagons` (a honeycomb, one cell in three tinted coral). Both are polygon tilings, drawn like the others (one-pixel hairlines, one coral accent). The FAQ's circle uses `octagons`. Regular pentagons do not tile, so there is no pentagon kind.
  - **The accordion opens and closes smoothly, at a constant speed (linear, 300ms).** Measured by sampling every frame: it was jumping by 82 to 98px in one frame (the closing answer was `display: none`, skipping its animation, and the first opening of each item had no measured height). Now the largest step is about 5px a frame, the list stays one height while one item opens and another closes, and a closed answer is collapsed and out of the tab order. **Cause and fix:** Radix switches CSS transitions off while it measures and measures once at load, while a `forceMount` answer is collapsed (0px), so its height variable is 0 the first time it opens; the answer is now a grid whose row animates `0fr` to `1fr` with keyframes (`accordion-rows-down` and `-up` in `tailwind.config.js`), which needs no measured height. The height keyframes (`accordion-down` and `-up`) are linear 300ms too, for the phone menu.
- The accordion's cards variant now eases the question's bottom padding from 24 to 8 as the item opens (no negative margin), so the answer sits 8px under the question in the same smooth move.

**Proof**

- The home suite checks: smooth opening of the second and the third question (no item moves more than 20px in a frame), the closed answers collapsed (height 0, hidden), closing smooth, the coral border on the open item, no changing drawings, the panel as wide as the container, Enter from the keyboard; all pass. A frame-by-frame measurement: 5px steps. The dialog suite passes; the audit passes at 1440, 768 and 390; `tsc`, ESLint and Prettier clean; screenshots at 1440 (both patterns tried) and 390.

---

## (superseded) 2026-11-27 (FAQ section redesigned on the shadcn accordion)

**What**

- The FAQ ("Good questions. Clear answers.") was a headline beside a plain ruled accordion. Redesigned following [section-playbook.md](section-playbook.md), still on the cream band and still the **shadcn accordion**:
  - **The accordion's own file got a variant.** `AccordionItem` in `ui/accordion.tsx` now takes `variant`: `rows` (the old hairline look, still the default) and `cards` (each item a rounded canvas card with the **coral border when open**, the answer pulled up to sit 8px under its question). Pages still import only from that file.
  - **A drawing per question** (`faq-art.tsx`, flat, wordless, cream ink with one coral accent), found in each question's meaning: *Where would we start?* a line from a start point past dashed channels into one clear circle (the problem worth solving, not another channel); *Do all three disciplines need to be involved?* three circles, the first solid and coral, the other two dashed (optional); *What does progress look like?* a measured line rising towards a dashed mark agreed up front.
  - **A sticky panel** on the left under the heading shows the drawing of the open question (a cross-fade, nothing moves; it keeps the last one when all are closed). On phones each answer carries its own drawing.
  - **The first question is open at first** (it was all closed), so the section is never empty; every answer is still in the server HTML (`forceMount`) and the FAQPage JSON-LD is unchanged (same `HOME_FAQS`).
- New files: `faq-board.tsx` (client: state, panel, accordion), `faq-art.tsx`; `sections/faq.tsx` is now the heading and the data.

**Proof**

- The home suite's FAQ checks were rewritten for the new behaviour (open at first, the panel follows each question, the coral border on the open one, closing keeps the last drawing, keyboard Enter, all answers in the server HTML) and pass; the dialog suite passes; the audit passes at 1440, 768 and 390 (every accordion state); `tsc`, ESLint and Prettier clean; screenshots of each open question at 1440 and of the section at 390.

---

## 2026-11-27 (section playbook saved)

- The owner loved the approach redesign and asked how it was done from so little instruction, then to save the learning. [section-playbook.md](section-playbook.md) records it: read the settled rules first, mine the section's own copy for the picture (each step's "from to"), pick the surface by pacing, use an editorial header and one centrepiece, fill it with a flat wordless illustration (the recipe: viewBox, strokes, low-strength ink, one coral accent), set the text with the settled recipe, plan the phone layout, verify, then show and correct. It also records what the owner's words mean ("images" = the flat illustrations, not photographs) and the mistakes that each cost a round. No code changed.

---

## 2026-11-27 (approach section redesigned: illustrations, not photographs)

**What**

- The owner rejected the photographs ("that is shit, don't go for photographs; use images like the one you created for clarity, built together") and asked to **redesign the whole `#approach` component** in the design system's style, keeping the black background. Done: all photographs and the two Wikimedia files are removed, and the section is rebuilt:
  - **An editorial header** like the statement's: the headline (display-lg) on the left, the intro (title-md, soft light) on the right.
  - **Three wordless flat illustrations** (`approach-art.tsx`), one per step, in cream at low strength with one coral accent, each a metaphor for the step's journey: a **noisy sound wave settling into one coral peak** (Listen first, context to clarity); **blocks stacking** from a dashed outline to solid with the top one coral (Build together, strategy to action); **circles growing along a rising path**, the last coral (Move forward, learning to momentum).
  - **A sticky panel** on `surface-dark-elevated` (the system's elevated dark): the active step's drawing in a cell that cross-fades (500ms), a hairline, and under it the journey ("1 of 3", the step's name, the from and to chips, a progress bar). The step itself gets a **coral top rule** when active (the selected-state rule), its title lights up.
  - **Phones:** each step carries its own drawing (3:2) above its text.
  - Each step follows the settled grouping: [drawing (phones)] [title + copy, 8 apart] [note], 32 between.
- `PhotoCredits` is back to one photograph (the goal card's sunset). `ApproachScroller`'s props changed (`art` replaces the header and the photographs; `ApproachStep` has `id`, no `image`).

**Why**

- Stock-style photographs read as generic here; the owner prefers the flat, wordless illustrations (as in the statement tiles). The patterns stay for the light panels.

**Proof**

- The home suite passes (it now also checks that the section has no `img` and that scrolling to each step leaves exactly its illustration visible); the audit passes at 1440, 768 and 390; `tsc`, ESLint and Prettier clean; screenshots of all three steps at 1440 and of the section at 390.

**Follow next time**

- `public/home/close-*.webp` and `hero-800/1280/1920.webp` are unused and can be deleted.

---

## (superseded) 2026-11-27 (approach section: a photograph for every step)

**What**

- "A little less guesswork. A lot more direction." (`Approach`) keeps its black band, with **no patterns**, as the owner asked, and gets **images**. It had one photograph (the lagoon with a boat) behind a pinned card. It now has **one photograph per step** that cross-fades in the sticky side panel as each step reaches the middle of the screen (500ms, nothing moves, none under reduced motion): step 1 "Listen first." the still lagoon with one boat (the existing photo), step 2 "Build together." boats moored side by side at dusk, step 3 "Move forward." a wide sea with the sun breaking through towards the horizon. The pinned card (step name, from and to chips, progress) now sits bottom-left of the photo over a dark scrim, so more of the picture shows.
- **On phones** (where the sticky panel is hidden) every step carries its own photograph (16:10, rounded) above its text: the section had no image at all on phones before.
- Each step follows the settled grouping: [photo (phones)] [title + copy, 8 apart] [note], 32 between. The section heading is unchanged.
- **Photographs**: two new ones from Wikimedia Commons, both by PattayaPatrol, CC BY-SA 4.0, resized to 1920px and written as webp (about 200 KB each) to `public/home/approach-2-1920.webp` and `approach-3-1920.webp`. **They are stand-ins** and are credited in the footer: `PhotoCredits` is now a list of all four photographs on the site. `ApproachStep` gained `image: { src, position }`.

**Why**

- The owner wanted images instead of patterns on this dark section, keeping the side scroll. The three photographs share a tone (calm water, dusk, boats) and follow the steps' meaning: listening, working together, moving towards a horizon.

**Proof**

- The home suite now checks that scrolling to step 2 and 3 updates the card and leaves exactly that step's photograph at opacity 1 (the others 0), and that on a phone each step has a visible photograph (52 checks, all pass). The audit passes at 1440, 768 and 390; `tsc`, ESLint (0 errors) and Prettier clean. Screenshots of all three steps at 1440 and of the section at 390.

**Follow next time**

- Replace the stand-ins with the owner's own photographs when they have them, and update `PhotoCredits`. The old `public/home/*` size variants other than 1920 and 2560 are unused and can be deleted.

---

## 2026-11-27 (grouping: 8 inside a group, 32 between groups)

- The owner pointed out that the search result block is three groups (the source line, the title with its description, the links) but the gaps between them were all about the same (12, 12 and 24), so it read as one column. It is now three groups: **8 inside a group, 32 between groups** (the scale's `xs` and `xl`), measured on the page as 32 / 8 / 32. The title and its description are one tight group; the source line above and the links below each stand apart.
- The same rule was applied to the page's other text blocks so they match: the goal card's tip ([channel badge] [title + copy] [button]), the discipline cards ([title + copy] [outcome + link]), the AI pane ([label + title] [chips] [footer]), the approach steps ([title + copy] [note]) and the pinned card, the academy (header link 32 below the intro, card list 32 below its intro, list item title and copy 8 apart, the price card [price + text] [button]), the closing call-out and the hero's note.
- The "Grouping by space" rule in claude-system.md was rewritten around groups (it had a table of gaps by pair, which let neighbouring gaps come out equal) and the Tailwind recipe (`gap-2` inside, `gap-8` between).

**Proof**

- Measured the block: group gaps 32 and 8. The audit (every tab and accordion state) passes at 1440, 768 and 390; ESLint 0 errors; the home suite (51) and the dialog suite (30) pass; screenshots at 1440.

---

## 2026-11-27 (hierarchy: titles, descriptions, meta and actions are clearly different)

**What**

- The owner said the search result block still had no proper hierarchy ("clear distinction between the titles, descriptions and the above and below content: use spacing, colour, size, thickness"). The previous pass made the sizes tokens but left the tiers too alike: the source name was 16/500 ink (the same size as the description, competing with the title), the links were 16px beside the 16px description (blurring into it), and the gaps were nearly even.
- **A four-tier ladder** now (claude-system.md, "Text rules" 2 and 3): **title** (serif display, or title-md) in ink; **description** body-md in the body colour; **meta** (the source) small and quiet above the title, a 14/500 name and a 13 muted line; **actions** 14/500 coral, smaller than the description. Each tier differs from the next in at least two of size, face and weight, and colour.
- **Link roles corrected.** The reference has two: `text-link` (body-md, inside a paragraph) and `button-text-link` (the button type, 14/500, for a standalone link). My last pass had given the standalone sitelinks the body-md role, which is why they merged with the description. They are 14/500 again.
- **Grouping by space**: meta to title 12, title to description by title size (display-xl 24, display-lg 16, display-md and display-sm 12, title-* 8), description to actions 24, a second group 24, a hairline with 24 on each side. Applied to the search result, the goal card's tip, the discipline cards (title 8 copy 24 outcome 12 link), the AI pane's label, the approach steps' note, the academy header (link 24 below the intro), the price card, and the closing call-out.
- **The academy offer card's headline** ("Less watching. More working it out.") was `title-md`, the same size as the step titles below it ("Find the strategy."): no top tier. It is `font-serif text-display-sm` now, as the reference sets plan and callout headlines.

**Proof**

- Measured: the result block's gaps are 12 / 12 / 24 and its sizes 14 / 13 / 28 serif / 16 / 14. The audit passes at 1440, 768 and 390 (every tab and accordion state); ESLint 0 errors; the home suite (51) and the dialog suite (30) pass; screenshots at 1440 and 390.

---

## 2026-11-27 (text rules: the type scale is now enforced)

**What**

- The owner pasted the search result block ("Your brand / Illustrative search result / Help the right people find your business..." and its three links) and said its text did not follow the design system: spacing, line-height, size, weight. Measured against the reference, it had: **links at 14/500** where the reference's text-link role is body-md (16/400); **title to copy 8px** and copy to links 16 with no rule behind them; a **22px title on phones** (an interpolated size). Fixed: the links are `text-body-md`, the block is a 12px grid with the 16px steps made explicit (brand row, 16, title, 12, copy, 16, links), and the search box's icon gutter is 48px (was 40).
- **Phone sizes are exact steps now.** The display tokens were fluid (`clamp`), so at most widths the h2 was a size that is not in the scale. They are now the phone sizes (h1 32, section h2 36, statement 28, display-sm 28) with the reference's sizes (64 / 48 / 36) from 768px, via a small plugin in `tailwind.config.js`. Verified at nine widths: only two values per token, switching at 768px.
- **Hidden panes were never audited.** The earlier audit only saw visible text, so the demand and AI panes (and the dialog's "optional" label) had off-scale text (`font-medium` without a token, a 10px badge padding, a 5px-off wordmark...). Found by the new lint rule and fixed: the panes use `text-title-sm`, the badge is 24 / 12, the dialog's trigger is `title-sm` and its hint `body-sm`.
- **Enforcement** (so text cannot drift again): (1) an **ESLint rule** (`no-restricted-syntax`) fails on loose size, weight, line-height and tracking utilities in `_homepage/`, `components/header`, `footer`, `enquiry` and `pattern`; (2) the **audit tool is saved in the repo** (`design-system/tools/audit-scale.mjs`), clicks through every tab and opens every accordion, and exits 1 on any off-scale text or spacing; (3) a **Text rules** section in claude-system.md: the role-to-token table, the text-stack gaps, the exact display steps, and the rule that hidden text counts.
- The logo moved to one `Wordmark` component (header, phone menu, footer): the only text outside the scale, in a folder outside the lint rule on purpose.

**Proof**

- `eslint` 0 errors (8 violations found and fixed when the rule was added); the audit passes at 1440, 768 and 390 across all 8 states (tabs and accordion): every visible text style is a token and every padding and gap is on the scale. The home suite (51) and the dialog suite (30) pass.

**Follow next time**

- When About, Contact, Work, Services, Academy and the Blog move to the new look, add their folders to the lint rule's `files` list in `eslint.config.mjs`, and run the audit on each.

---

## 2026-11-27 (selected states: coral border everywhere)

- The owner noticed the selected preset button in the search demo ("Get found") had a black border and said selected states should only use the orange border. Fixed that (`aria-pressed:border-primary`) and the same fault in the enquiry dialog's choice pills (`has-[[data-state=checked]]:border-primary`); the discipline cards were already coral. Verified by reading computed border colours (selected `rgb(204,120,92)`, others the hairline). The checkbox and radio marks keep their ink fill (they are the indicator, not a button border). Rule in claude-system.md: a selected state is a coral border, never dark.

---

## 2026-11-27 (pattern and background settled; recipe saved)

- The owner approved the pattern and the background ("the pattern and background is set") and asked for it to be saved for reference. **signature-geometry.md now opens with the settled recipe** (the cream `bg-card` panel, the medallion in three positions with the exact classes, kinds and sizes, the full-lattice strips, the coral selected border, and the rules: simple, never layered, system colours only), with the reasoning and history below it. The "on trial" wording in components.md and signature-geometry.md was replaced with "settled"; design-preferences.md has a "Settled (do not re-ask)" note; the memory note points to the recipe. No code changed.

---

## 2026-11-27 (patterns simplified; selected card border is coral)

- **Simpler patterns.** The AI visibility tab stacked a flower-of-life lattice, a rosette and a medallion with two rings: "too much patterns on top of each other". New kind `beads` (circles that only touch, on a hexagonal lattice: hairline circle, centre dot, every other row tinted coral); the AI tab's medallion and its card strip now use it, and the rosette overlay is gone. The medallion has **one** fine coral ring (the inner one was removed). `bloom` and `rosette` stay in the component but are not used. Rule added to signature-geometry.md: one simple pattern, never layers.
- **The selected discipline card's border is coral** (`border-primary`), was ink.
- The search tab's `weave` (two interlaced circle lattices) is the next busiest pattern; the owner has not asked to change it.

---

## 2026-11-27 (signature pattern, round three, cream): the panel and strips are cream, not dark

- At the owner's request the patterned panel behind each illustration and the strips on the discipline cards are now the **cream used for backgrounds** (`bg-card`, `#efe9de`) instead of the dark surface; the patterns are drawn in the `cream` tone (ink hairlines, the coral accent, `surface-cream` tints). The `dark` tone stays available for dark surfaces. The soft fill on the cream tone was lightened (3% to 1.2%) because overlapping circles built it up into a grey haze.

---

## 2026-11-27 (signature pattern, round three, follow-up): medallion for the backdrop, full lattice for the small strips

- The owner liked the medallion for the big background and asked that, where the pattern is small (the strips on the discipline cards), it **fills the full width and height** instead. The strips are now full-coverage lattices of the same kind as each tab's medallion: `weave` (search), `rings` (demand), `bloom` (AI visibility). The medallions on the big panel are unchanged, still on trial for position. Rule added to signature-geometry.md: big backdrop, a medallion; small area, a full lattice.

---

## 2026-11-27 (signature pattern, round three): one big circle with the pattern inside, in three positions

**What**

- The owner liked the colours and the circles and asked to try the second of the two placements, **a single big circle with the pattern inside it**, in different positions. New component `Medallion` (`src/app/components/pattern/medallion.tsx`): a disc a shade off the surface, a `GeometricPattern` inside it (new `centered` prop so the lattice is symmetric about the circle's centre), a vignette toward the rim, two fine rings (one coral), optional children drawn over the pattern.
- **On the disciplines section, one position per tab, for comparison:** Search, `weave` inside, **half off the right edge**; Demand, `rings` inside, **cropped into the bottom-left corner**; AI visibility, `bloom` inside with the `rosette` over it, **centred** (about 820px behind the 640px card, otherwise the card hides the pattern). The same positions are mirrored in the small strip on each discipline card. Sizes are shares of the panel on phones.
- Tuning done on the page: larger circles so the pattern shows around the card, a lighter vignette so the pattern reaches nearer the rim.

**Why**

- To let the owner see the placements side by side and choose. Findings: half off an edge is the most elegant; a corner is good for filling one side; centred only works if the circle is far bigger than the card on it.

**Proof**

- The home suite (51 checks) passes, `tsc`, ESLint and Prettier are clean; screenshots of all three tabs at 1440 and 390.

**Follow next time**

- Once the owner picks, make that placement the rule for this section and, if they like it, use the medallion in the approach, academy and closing sections (see the suggestions in signature-geometry.md).

---

## 2026-11-27 (signature pattern, round two): circles, in the system's colours; caption removed

**What**

- **The signature pattern was retuned**, as the owner found it too strong: the star lattices and the teal and amber were dropped for **circle geometry in the system's own colours**: cream hairlines (ink on a cream card), one soft coral accent, the elevated surface for tints. `GeometricPattern`'s kinds are now `weave` (interlaced circles), `rings` (tangent rings in a checkerboard), `rosette` (twelve petal-circles round a coral centre), `bloom` (the flower of life, hairlines only) and `scales` (overlapping scales; not used yet). Strokes are one pixel at any size. The geometry helpers shrank to `polar` and `steps`.
- **The disciplines section** now uses them: `weave` for search, `rings` for demand, a `rosette` over a faint `bloom` for AI visibility, as the panel behind each illustration and as the strip on each card.
- **Removed on the owner's instruction:** the line "Interactive illustration · not live search or a ranking promise." under the cards (the `caption` prop of `DisciplineTour` went with it). This was the page's note that the search demo is an illustration; the demo's own "Illustrative search result" and "Illustrative AI answer" labels remain.
- How the pattern was found (six circle patterns drawn and compared on dark and cream grounds, then tuned on the page) is in [signature-geometry.md](signature-geometry.md).

**Proof**

- The home suite (51 checks) passes (the caption was taken out of its expected-text list), `tsc` and ESLint are clean; screenshots of all three tabs at 1440 and of the page at 390.

---

## 2026-11-27 (signature pattern v1, superseded): geometric strapwork after mosque-ceiling tilework

**What**

- **A signature motif**, at the owner's request: star-and-polygon strapwork like the tilework on mosque ceilings, in the system's accents (teal strapwork, amber and coral tints) on the dark surface. New component `GeometricPattern` (`src/app/components/pattern/`): `khatam` (an 8-pointed star and cross lattice), `hex12` (a 12-pointed star lattice) and `rosette` (a ceiling medallion); `tone` `dark` or `cream`. It is drawn in code (our own geometry); reference photographs on Wikimedia Commons were studied for structure and palette and nothing was copied. Full notes in [signature-geometry.md](signature-geometry.md).
- **The disciplines section was redesigned around it.** The illustration now sits on a dark panel at container width with a pattern behind it that changes with the tab (the eight-pointed star lattice for search, the twelve-pointed lattice for demand, a rosette over a faint lattice for AI visibility; they cross-fade, nothing moves); each discipline card is topped by a strip of its pattern, and the picked card is outlined. Words, links, ids, headings and the tab behaviour are unchanged; `DisciplineTour` takes two new props, `backdrops` and `swatches`.
- The goal card's mock-ups lost their off-scale gaps (40px, 6px).

**Why**

- The owner wanted a signature and a way to fill empty areas with something beautiful, by trial and error: the first tries (Hankin's polygons-in-contact method on four tilings at several angles, then direct constructions, then the colour balance and the rosette size) are described in signature-geometry.md.

**Proof**

- The home suite (51) passes, `tsc` and ESLint are clean, the type and spacing audit is clean; screenshots of all three tabs at 1440 and of the page at 390.

**Follow next time**

- Candidates for the same pattern: the approach's pinned card, the academy's price card, the closing call-out, the footer. One strong pattern per section; see the rules in signature-geometry.md.

---

## 2026-11-27 (statement section): redesigned with pattern illustrations and a dark call-out

**What**

- "Not just attention. A reason to choose you." (`Statement`) was a two-column text block with three small pills and a large line. It is now a cream band with: an editorial header (headline left, paragraph right, the paragraph as the reference's intro style, `title-md` in body-strong); the three values ("Clarity first", "Built together", "Always moving") as three outline `Card` tiles, each with a small flat illustration over a dot grid (rings and cross-hairs for clarity, two overlapping circles for together, a climbing stair for moving); and the closing lines ("Being seen is a start. Being the brand people come back to? That's where we're going.") as a dark `Card` with an orbit pattern, the first line in the soft light grey, the last in coral (large serif only, so contrast holds).
- New file `value-art.tsx` (four decorative SVG components). Words, the `about` id, the `about-title` heading and its level are unchanged; the three values stay a list (`ul`).
- The goal guide card's two-column gap went from 40px to 48px (the spacing audit caught it).

**Why**

- The owner asked for the section to be redesigned with images, a different layout, patterns or colours. It stays on the system's three surfaces (cream band, outline cards, dark card, one coral line) and the band pacing (canvas hero, cream statement, canvas disciplines).

**Proof**

- The home suite (51) passes; screenshots at 1440, 768 and 390 (on phones the orbit moves to the card's corner so it never sits behind the text); the type and spacing audit is clean for the section; `tsc` and ESLint clean.

---

## 2026-11-27 (goal guide): title back in the card; the photo stays still

**What**

- The centred section title (below) was **reverted** at the owner's request: "A small step to try" and its subtitle are in the card's header on the left again, with the tabs on the right. The removed sentence stays removed.
- **The photograph no longer moves when a tab is chosen.** Its crop used to drift per tab (an animated `object-position`); it is now fixed at `32% 55%`. Only the small illustration over it changes.

**Proof**

- A check reads the photo's `object-position` and size right after and 900ms after each tab click: identical every time. The home suite (51) passes.

---

## (superseded) 2026-11-27 (goal guide): centred section title; one sentence removed

**What**

- "A small step to try" and "Pick a goal and find a starting point." moved out of the card to become a **centred section title above it**; the tabs are centred across the top of the card.
- **Removed on the owner's instruction:** the sentence "No jargon required. Start with the problem, not the channel." (it was the card's foot line). "Help me decide" stays, right-aligned under the hairline. This is a deliberate change to the page's visible words; the home page doc's rule about keeping the words has this exception.

**Proof**

- The home suite (51) passes; screenshots at 1440 and 390.

---

## 2026-11-27 (spec audit): the type, spacing and pacing now match the reference

**What**

- The owner asked whether the spacing and line-heights follow the Claude design system. They mostly did on desktop, but an audit of the rendered page against the reference's tables (all 13 text styles, the spacing scale, the card paddings, the band pacing) found misses, now fixed:
  - **Type:** 14/500 text had line-height 1.55 and tabs 1.25 (the reference: 1.4); emphasised 16px text was 500 at 1.55 (now `title-sm`, 1.4); lead paragraphs were weight 400 in the muted body colour (the reference: `title-md` 18/500 in body-strong, "intro paragraphs"); the hero sentence was 22px; the footer tagline and quote and the closing lines were 22px and 24px serif (not tokens; now `display-sm`); buttons had a `lg` size (16px, 48px high, 28px padding) that the reference does not have (removed; all buttons are 14/500, 40px). New token `text-nav-link` (14/500/1.4) for nav items, tabs, labels.
  - **Titles:** feature-card titles were serif 28px; the reference says `title-md` (18/500). The price is `display-sm` (the reference's price size), no longer 64px.
  - **Spacing:** the hero band is 96px, not 80; the dark price card is 32px padded, not 48; the discipline pane 32px, not 40; approach steps 48px, not 40; the closing section's extra 16px is gone (the gap above the coral card is 96px); 2px and 40px gaps are gone; the footer's bottom padding is 64px (the credits now stack under the copyright so the WhatsApp button does not cover them).
  - **Pacing:** the reference forbids two consecutive bands in one surface; the home page had canvas then canvas twice. The statement and the FAQ are now cream bands.
  - **Phone h1** is 32px again (the reference's figure; I had raised it to 40px).
- The rules are written in [claude-system.md](claude-system.md) (type table, spacing scale, pacing, the list of where we deviate on purpose).

**Proof**

- A script measured every visible text element and every padding and gap on the home page at 1440 and 390 against the reference tables. At 1440 every style is a reference token except the two wordmarks (logos), the input and tab paddings (which are the reference's own 10 / 14 and 8 / 14), and the search box's icon gutter. At 390 the only differences are the fluid display sizes (the reference gives phone figures only for the h1). The home suite (51), the dialog suite (30) and the about, contact, work, academy and four service suites pass; `tsc` clean, ESLint 0 errors.

**Things to know**

- Deliberate deviations that remain (listed in claude-system.md): the hover styles, the darker coral for text links, ink-checked checkboxes, the centred hero with its glow and tilted photo, muted instead of muted-soft for captions, the 64px phone section padding.

**Follow next time**

- Audit each page the same way when it moves: see "Auditing a page" in claude-system.md.

---

## 2026-11-27 (home hero layout): centred, after amplemarket.com

**What**

- The home hero is now a centred stack: headline, one balanced sentence, the two actions, the Kochi line, then the goal guide as a single 560px card on a soft coral glow, with the delta photograph as a small tilted card beside it from 1280px. It was two columns (text left, photo panel with the guide on it right). Words, links, the guide's tabs and every id are unchanged (`Hero`, `GoalSwitcher`; the photo moved out of the panel into the small card and no longer has `priority`).
- `text-display-xl` now bottoms out at 40px (was 32px) so the centred headline holds up on a phone.

**Why**

- The owner did not like the home page's layout and asked to start with the hero, in the manner of amplemarket.com's: a centred headline over one product card. The goal guide plays the product card.

**Proof**

- The home suite (51 checks) still passes; screenshots at 1440, 1280, 768 and 390; `tsc` clean. The glow and the tilted photo card are decorative (`aria-hidden`), and the glow is kept inside the section so it does not cut off or scroll sideways.

**Follow next time**

- The other home sections are still the first-pass layouts; the owner is reworking them one at a time, hero first.

---

## 2026-11-27 (Claude design system): foundations, header, footer, enquiry dialog and the home page

**What**

- The owner chose to follow the Claude design system (<https://getdesign.md/claude/design-md>) and to build components from **shadcn/ui**, each kept in one themed file that pages import from, never the shadcn or Radix packages directly. Rules, tokens, per-component theming and deviations: [claude-system.md](claude-system.md).
- **Foundations:** the Claude palette (coral `#cc785c`, cream, ink, dark bands), type scale (Newsreader display, Inter body, weights 400 and 500) and radii were added to `tailwind.config.js` beside the old tokens, and as HSL variables in `(frontend)/global.css`. Fonts: Inter added (`--ff-sans`); the body is now `font-sans` on the cream canvas. `cn()` knows the new font-size names. `components.json` points the shadcn CLI at `src/app/components/ui/`.
- **`src/app/components/ui/`** (new): button, card, badge, input, textarea, label, checkbox, radio-group, tabs, accordion, separator, navigation-menu, sheet (with a `full` side), dialog, collapsible. Generated by the shadcn CLI, then themed once, then formatted to the project's prettier style.
- **Header** rebuilt on `navigation-menu` (desktop) and `sheet` + `accordion` (phone); a 64px canvas bar with a coral "Let's talk"; the switch is at 768px (it was 921px). The dropdown's index numbers, arrows, eyebrow lines and counts ("06 CAPABILITIES") were dropped; every link, title and blurb stays. **Footer** rebuilt as the dark band; same links, contact, hours, reviews, quote and credits. **WhatsApp button** is the outline button.
- **Enquiry dialog** rebuilt on `dialog` (Radix) with `checkbox`, `radio-group`, `input`, `textarea`, `label`, `collapsible`. Validation, brief, WhatsApp / email / copy, the `wg:enquiry` event and the four analytics events are unchanged. The provider holds `isOpen` instead of a `<dialog>` ref; the form state is still in the provider.
- **Home page** redesigned in the same files: coral hero button, goal guide as `tabs`, the disciplines as `tabs` plus three `Card`s on a cream band, the approach on a dark band, the academy as a cream and a dark `Card`, the FAQ as `accordion`, the close as a coral call-out `Card`. Words, headings, ids, links, JSON-LD and meta are as before.

**Why**

- A single, documented system instead of five page looks; shadcn gives accessible behaviour (focus trap, roving tabs, accordion) instead of hand-written widgets, and one file per component keeps theming in one place and Radix out of pages.
- Tokens were added **beside** the old ones so the pages not yet moved keep working; old tokens are deleted when their last user moves.

**Proof** (dev server, 2026-11-27)

- Home: 51 checks pass (every heading and phrase of the old page, the goal tabs and their steady height, the disciplines, the search demo's state, the pinned approach card, the FAQ, the header dropdowns and phone sheet, every enquiry link, no horizontal scroll from 320 to 1920, and the content in the server HTML). Enquiry dialog: 30 checks (focus, validation, goals rules, timeline, Escape, click outside, Tab trap, kept values, the three channels, no personal data in the events, the phone menu handing over to it). The about, contact, work and academy suites pass unchanged (67, 147, 64, 275). `tsc` and ESLint clean.

**Things to know**

- **Unmigrated pages look transitional**: they are on Inter and the cream canvas with the new header, footer and dialog, but keep their own sections' looks. They move onto the system next (About, Contact, Work, Services, Academy, Blog).
- **Contrast:** white on coral is 3.3:1; text links use the darker `primary-active`; checked checkboxes and radios are ink. Details and the owner's options in claude-system.md.
- **Headings:** the FAQ questions are now `h3` (Radix's accordion header). Nothing was removed.
- **Tests:** Radix selects a tab on mouse-down (use real clicks), the dialog is `[role=dialog]` and is not in the DOM while closed, goals are `[role=checkbox]`. The old selectors (`dialog[aria-labelledby=enquiry-title]`, `dialog form`) no longer match.
- **The shadcn CLI** reformats `tailwind.config.js` and drops the opening quote of a font name that has a space (`'"Courier New"'` became `Courier New"'`): after every `shadcn add`, check the config and run prettier.
- The fonts are free stand-ins for the reference's licensed ones.

**Follow next time**

- Move the next page group using the recipe at the end of claude-system.md; delete the old primitives each time their last user goes; fold `src/components/ui/{button,calendar}.tsx` into `src/app/components/ui/` in the Contact pass.
- `viewport.themeColor` in the root layout was updated to the canvas.

---

## 2026-11-26 (blog): the index and the articles moved to `(frontend)/blog/`; `(legacy)` deleted

**What**

- `/blog/` and `/blog/<slug>/` are React and Tailwind in `(frontend)/blog/` (layout, `constants/`, `lib/`, shared `components/`, `[slug]/`), keeping the journal's own design (system sans and mono, white, lime, lilac). The articles still come from Payload (`blogInner`); the typed code is the chrome. Structure, behaviours and differences in [pages/blog.md](pages/blog.md).
- Client code: `JournalHub` (search, topic filter, pager), `ReadingRail` (contents, reading meter, progress line, article analytics) and `CoverImage`. The rich-text blocks (`block-convertor.tsx`) are styled with Tailwind.
- Every enquiry button on the blog now opens the **site-wide** enquiry dialog (`EnquiryLink`).
- **`(legacy)` is gone**: the old root layout, `chrome.ts`, `home-markup.ts`, `fresh.css`, `header.css`, `journal.css`, `public/journal/app.js`, `public/header.js`, `design/header/` and `design/shared/`, and the `node --check` lines in the `build` script. The site-wide 404 moved to `(frontend)/[...missing]/page.tsx` and `(frontend)/not-found.tsx`; there is no root `src/app/not-found.tsx` (Next's plain default is the fallback for a URL outside both groups, which the catch-all makes rare). New font families `font-blog` and `font-blog-mono` in `tailwind.config.js`.

**Why**

- The owner asked for the blog next. It was the last page on the old stylesheets, so finishing it ends the migration: one root layout, one stylesheet, no page scripts in `public/`.
- **The look was kept.** There was no new design for the blog, and its own was approved; restyling to the home page would be a separate design job.

**Proof**

- No posts exist locally, so both versions were built with 27 test articles in scratch copies and compared (details in the page doc). Computed styles of every text element match at 1440, 1280, 1000, 700 and 375 for the index, and from 1280 up for the article (within 1px below, plus one deliberate fix). 120 behaviour checks pass. SEO: title, 16 head tags and JSON-LD identical.
- The production build passes with the same 29 routes (`/blog` static, hourly; `/blog/[slug]` on demand). The home, services, academy, about, contact and work pages serve the same HTML as before, and their suites pass (academy 263 of 275 and about, contact and work all but the known Vercel Analytics 404). `tsc` and ESLint clean.

**Things to know**

- **Analytics:** the old script's four enquiry events (`enquiry_cta_click`, `enquiry_open`, `enquiry_start`, `enquiry_send`) and the brief prefill ("I would like to discuss: <title>") were first dropped by the move to the shared dialog, then restored **in the shared dialog**, so they now work on every page: same field names (`event`, `article`, `topic`, `channel`), `source` per button (`journal` on the blog index, the slug on an article, the page's path elsewhere), no personal data. 21 browser checks cover the events, the once-only start, the channels, the sources and the prefill not overwriting the visitor's words. `article_view` and `article_read_progress` still fire.
- The 404 page is new (the home page's look, with the header and footer); the old one was a standalone dark page.
- A dev server started before the deletion may keep serving a stale 500 for unknown URLs; restart it.

**Follow next time**

- Optional: switch the remaining plain `<a>` links between pages to `next/link` (see [architecture.md](architecture.md#links-between-pages)); consider folding the academy's enquiry sheet into the site-wide dialog; remove `react-hook-form`, `yup` and `@hookform/resolvers` from `package.json` (unused since the contact page).
- The playbook has two new sections ("When the CMS has no content locally", "When the last group goes") and three new bug-table rows.

---

## 2026-11-26 (academy pages): the hub and the three course pages moved to `(frontend)/academy/`

**What**

- `/academy/`, `/academy/digital-marketing-course/`, `/academy/advanced-digital-marketing-mentorship/` and `/academy/digital-marketing-for-business-owners/` are React and Tailwind in `(frontend)/academy/`: a nested `layout.tsx` (type baseline and the enquiry sheet), `lib/academy-seo.ts`, a shared `components/` of primitives and blocks used by all four pages, and one folder per course in the second-page shape. Full structure, behaviours and the list of deliberate differences in [pages/academy.md](pages/academy.md).
- Client code is small: `WizHero` (Little Wiz's rotating speech bubble and pointer response), `LeadSheetProvider` and `LeadButton` (the enquiry sheet). Everything else is server markup. New keyframes in `tailwind.config.js` (`wg-rise`, `wg-art-in`, `wiz-*`, `chip-float`, `lead-sheet-in`).
- Removed: `(legacy)/(academy)/` (layout, page wrapper, generated markup, routes and its 404 file, which nothing used), `(legacy)/academy.css`, `public/academy/app.js`, `design/academy/generate.mjs`, and `node --check public/academy/app.js` from the `build` script. `design/academy/*.html` stay as the visual reference.
- `(legacy)` now holds only the blog.

**Why**

- The owner asked for the academy page next. The pages were HTML strings from a generator, one 600-line stylesheet and a script; they are now typed data, components and utilities, with words, links, meta tags and structured data unchanged.
- **The look was kept**, as for the services (an approved hand-off design). The migration changed how the pages are built, not how they look.

**Proof**

- Section diff against the four design files at 15 widths from 320 to 1440: every height equal; differing pixels 0 to 2% except the hero's animated mascot and the trainer photo.
- 275 checks on dev and on the production build (the 12 console 404s on production are Vercel Analytics' script, which only exists on Vercel): all the old text and links, the enquiry sheet end to end (preselected course, validation, the exact WhatsApp message, Escape, backdrop, close button, modifier-click), Little Wiz, details, reduced motion, no overflow from 320 to 1920. WhatsApp was stubbed in the tests.
- SEO: title, 16 head tags and JSON-LD identical for all four. 21 other URLs identical before and after the deletions. `tsc` and ESLint clean for the academy; production build passes, all four routes static with an hourly revalidate.

**Follow next time**

- The blog is the last page in `(legacy)`; when it moves, delete `(legacy)/` and its files (see [architecture.md](architecture.md#legacy-code-that-must-stay-until-its-pages-move)).
- The header's "Let's talk" opens the site-wide enquiry dialog on academy pages; the academy's own sheet opens from the pages' buttons. Decide whether the academy sheet should be folded into the site-wide dialog (`goal="academy"` already exists there).
- The playbook has a section "A section of pages with a shared stylesheet" and five new rows in the bug table (a class built in a template string, a later rule overriding a media query, font smoothing, a `figure`'s margin, a dialog's font).

---

## 2026-11-25 (work page): `/work/` moved to `(frontend)/work/`; the brand v2.0 route group removed

**What**

- `/work/` is `(frontend)/work/`: `page.tsx`, `constants/work.ts`, `components/{index.ts, sections/}` with three sections (`Hero`, `Flagship`, `TrackRecord`) and the shared `ClosingCta`. No client components. Details in [pages/work.md](pages/work.md).
- Two new shared components, extracted because a second page needed them: `StepList` (`src/app/components/step-list/`, a numbered ruled list; Contact's steps now use it) and `ClosingCta` (`src/app/components/closing-cta/`, the standard close; About's own closing section now uses it and was deleted).
- Work was the last page in the brand v2.0 group, so that group is gone: `(legacy)/(site)/`, `styles.css`, `wg.css`, `src/components/{header,footer,buttons,icons}` and `index.js`, and the unused `Breadcrumb`, `EndCta`, `FloatWa` and `Faq` from `src/components/wg/`. `WaIcon` stays (the blog's rich-text renderer uses it). Stale comments in `(frontend)/global.css` and the journal and academy layouts were updated.
- `(legacy)` now holds only the blog and the academy (and the catch-all 404).

**Why**

- The owner asked for the work page next. Same reasoning as About and Contact: no design file, and the v2.0 look would clash with the new header and footer, so it uses the home page's tokens; the flagship card follows the home page's academy offer card. Words, links, headings, structured data and meta tags are unchanged.

**Proof**

- 64 checks on dev, 62 on the production build (the other two are the console 404 for Vercel Analytics' script, which only exists on Vercel). SEO: title same, JSON-LD identical, head tags the same except `theme-color`.
- 17 other legacy URLs plus the hub and the service pages identical before and after the deletions. About (67) and Contact (147) tests pass after moving to the shared components. `tsc` and ESLint clean for the touched code; production build passes, `/work` static.

**Follow next time**

- Academy, then the blog. Delete `(legacy)` when the last of them moves (see [architecture.md](architecture.md#legacy-code-that-must-stay-until-its-pages-move)).
- **Open, still:** neither the new header nor the footer links to `/contact/` or `/work/`. "Let's talk" opens the enquiry dialog. Decide whether the header or footer should list them.
- Extract at the second use, and re-run the first page's tests; the last page of a group takes the group with it (both in the playbook).

---

## 2026-11-25 (contact page): `/contact/` moved to `(frontend)/contact/`, restyled onto the home system

**What**

- `/contact/` is `(frontend)/contact/`: `page.tsx`, `constants/contact.ts`, `lib/booking.ts`, `components/{index.ts, booking-form.tsx, sections/}`. Five sections (`Hero`, `Channels`, `NextSteps`, `Booking`, `Closing`) and one client component, `BookingForm`. Details in [pages/contact.md](pages/contact.md).
- The booking form is the same four steps (details, date, time, booked) and posts the same body to `/api/booking/`. It now uses the enquiry's `TextField` and a pure `validateDetails` instead of `react-hook-form` and `yup`; the calendar is the shared shadcn one, restyled with `classNames` and made fluid so it fits a 320px phone.
- The CMS read moved from module load to a per-request `React.cache()`, so the page's SEO fields refresh when it revalidates (hourly, or on save).
- Removed from `(legacy)`: `(site)/contact/` (page, `booking-form.tsx`, `Channels`, `NextSteps`), and `StickyCta` from `src/components/wg/` (nothing else used it). The phone-only sticky WhatsApp bar is gone: the site-wide `WhatsAppButton` does that job.

**Why**

- The owner asked for the contact page next. Same reasoning as About: no design file, and the v2.0 look would clash with the new header and footer, so it uses the home page's tokens. Words, links, headings, structured data and meta tags are unchanged apart from the two dropped sticky-bar strings.

**Proof**

- 147 checks on dev, 144 on the production build (the other three are the console 404 for Vercel Analytics' script, which only exists on Vercel): all the old text and links, validation and focus, the whole booking flow with the API intercepted (a 500, then a 200 with a delay, the posted body), keyboard, focus rings, no console errors, no horizontal scroll from 320 to 1920 including the calendar and slot states.
- SEO: title same, JSON-LD identical, head tags the same except `theme-color`. Every other legacy URL identical (the service pages differ only by the header's About link). `tsc` and ESLint clean; production build passes, `/contact` static with an hourly revalidate.

**Follow next time**

- Work next. The playbook's "A page with no design file" now also covers forms and has three new rows in the bug table (a clipped child that `scrollWidth` does not show, a grid column that grows to its widest item, testing a form against a real API).
- `react-hook-form`, `yup` and `@hookform/resolvers` are unused now; remove them from `package.json` when convenient.
- **Open:** neither the new header nor the footer links to `/contact/` or `/work/` (the old ones did). "Let's talk" opens the enquiry dialog. Decide whether the header or footer should list them.

---

## 2026-11-25 (about page): `/about/` moved to `(frontend)/about/`, restyled onto the home system

**What**

- `/about/` is `(frontend)/about/`: `page.tsx`, `constants/about.ts`, `components/{index.ts, sections/}` with four sections (`Hero`, `Story`, `Founder`, `Closing`). No client components. Details in [pages/about.md](pages/about.md).
- New shared component: `Breadcrumb` (`src/app/components/breadcrumb/breadcrumb.tsx`). The visible trail and the BreadcrumbList JSON-LD read one list.
- Removed from `(legacy)`: `(site)/about/page.tsx`. The v2.0 stylesheets, `EndCta`, `FloatWa`, the old header and footer stay: Contact and Work still use them.
- Added `id="contact"` to the closing, so the header's "Let's talk" falls back to something on this page.

**Why**

- The owner asked for the About page next. It was already React and Tailwind, so the work was the architecture (the route in `(frontend)`, sections, typed data, shared components) and the look.
- **The look changed, deliberately.** The page had no hand-off design, and the v2.0 look (cream, forest, Inter and Fraunces) would have sat inside the new black header and footer like a different site. It now uses the home page's tokens. Words, links, headings, structured data and meta tags are unchanged. This is the opposite of the services pages, which kept an approved look; the rule is in the playbook ("A page with no design file").

**Proof**

- 67 checks on dev, 65 on the production build (the other two are the console 404 for Vercel Analytics' script, which only exists on Vercel): every sentence and link of the old `<main>`, headings, the portrait, focus rings, no console errors, no horizontal scroll from 320 to 1920, reduced motion, content with JavaScript off.
- SEO: title same, JSON-LD identical, head tags the same except `theme-color` (now the site-wide `#10120f`). All other legacy URLs identical. `tsc` and ESLint clean; production build passes, same 29 routes, `/about` static.

**Follow next time**

- Contact and Work next, with the playbook's "A page with no design file" table.
- The header's "About" link (`NAV_LINKS` in `src/app/components/header/constants.ts`, read by the desktop and phone menus) went to `/#about`, the home page's statement section, so nothing in the new chrome linked to `/about/`. It now goes to `/about/`, as the owner decided. The home page's `Statement` section keeps `id="about"`.
- Bold in body text: `font-ui font-medium text-ink`, not `<strong>` in Newsreader (loaded at 400 only).

---

## 2026-11-24 (services pages): the seven service pages moved to `(frontend)/services/<slug>/`

**What**

- SEO, AI Search Visibility, Demand Generation, Content Marketing, Social Media Marketing, Web Development and Marketing Consultation are React and Tailwind, each a sub-folder of `(frontend)/services/` in the second-page shape (`page.tsx`, `constants/`, `components/{sections/, widgets}`). Full structure, per-page table and the list of deliberate differences in [pages/services.md](pages/services.md).
- Shared by the whole section: `services/layout.tsx` (Arial baseline), `services/lib/service-seo.ts` (metadata and structured data), `ServiceRail`, `RotatingText`, and, for the four pages whose FAQ, closing and width are identical, `WideShell`, `ServiceFaq` and `ServiceClosing`. All keyframes the pages need are in `tailwind.config.js`.
- Removed from `(legacy)`: the whole `(services)` group (layout, page wrapper, generated markup, routes), `services.css`, `public/services/app.js`, `design/services/generate.mjs`, and `node --check public/services/app.js` from the `build` script. `design/services/*.html` stay as the visual reference.

**Why**

- The owner asked for the architecture work to continue with the services pages, content staying static (these pages are not CMS-driven: only their SEO fields come from Payload). Same reasoning as the hub: typed data, components and utilities instead of HTML strings, one stylesheet and one script, with words, links, meta and structured data unchanged.
- The look was kept, not redesigned (see the hub entry).

**Proof**

- Section diff against each design file at every breakpoint of the page and one pixel either side: heights equal everywhere, differing pixels 0 to 2% except text that types or rotates.
- 751 interaction checks pass on dev and on the production build. SEO: title, head tags and JSON-LD identical for all seven. All other legacy URLs identical. `tsc` and ESLint clean; production build passes, same 29 routes, all service routes static with an hourly revalidate.

**Follow next time**

- Use the "Migrating several pages at once" section of [migration-playbook.md](migration-playbook.md) and the pitfall table (line-height from `text-*`, the `font:` shorthand, browser-default margins, media-query margin changes, measure instead of eyeballing).
- Four design defects were reproduced on purpose and are listed in [pages/services.md](pages/services.md) for the design owner: the broken loop wheel on Social, the overflowing Options and Included headings on Consultation at phone width, and the page map borders on Web.

---

## 2026-11-24 (services hub): `/services/` moved to `(frontend)/services/`

**What**

- The hub is now `(frontend)/services/` in the second-page shape: `page.tsx`, `layout.tsx`, `constants/hub.ts`, `components/{index.ts, sections/, widgets, primitives}`. Six sections (`Hero`, `Principle`, `Services`, `Chooser`, `System`, `Closing`) and three client widgets (`GrowthCheck`, `ServiceWorkbench`, `ProblemChooser`), all Tailwind. Full detail in [pages/services.md](pages/services.md).
- New shared piece: `src/app/components/reveal/reveal.tsx` (`Reveal`), a server-visible block that fades up when scrolled to, replacing the old page's `public/services/app.js` reveal script.
- New tokens in `tailwind.config.js`: colours `svc-soft/line/line-dark`, easing `ease-svc`, animations `live-pulse`, `triage-swap`, `scan` (see [tokens.md](tokens.md)).
- Deleted from `(legacy)`: the hub route, `markup/hub.ts`, the hub's rules in `services.css`, the hub block of `public/services/app.js`. `design/services/generate.mjs` no longer reads `hub.html`, which stays as the design reference. The seven detail pages are untouched.

**Why**

- The owner asked for the services page next, after the home page structure was approved. The hub was one string of HTML plus a 136KB stylesheet and a script; it is now typed data, components and utilities, with its words, links, meta and structured data unchanged.
- **The look was kept, not redesigned.** The hand-off design (Arial, Courier, ink, lime, lilac) is different from the home page's, and a migration should not change it. This is recorded in [pages/services.md](pages/services.md) so nobody "fixes" it into the home page's style by accident. A redesign would be a separate job.

**Proof**

- Section screenshots against `design/services/hub.html`: heights equal and 0.0 to 0.5% differing pixels at 375, 768, 1024, 1280 and 1440.
- 182 interaction checks pass on dev and on the production build; the copy behind each widget was compared with the old `app.js`.
- SEO: title, 16 head tags and JSON-LD identical. All other legacy URLs byte-identical. `tsc` and ESLint clean; production build passes, same 29 routes, `/services` static with an hourly revalidate.

**Follow next time**

- Port, do not redesign: measure against the hand-off file, not against a screenshot of the old site (its reveal script leaves blank sections).
- Line-height and preflight pitfalls are in the playbook's table: `text-lg` and `text-xs` carry a line-height, `leading-normal` is 1.5 not "normal", paragraphs lose their margins, headings lose their weight.
- The dev server may keep a stale 500 on unknown URLs after routes are deleted. Restart it; trust the production build.

---

## 2026-11-24 (final structure): the home page on the Zoona repo's architecture

Supersedes the two earlier structures below (first `_homepage/{sections,components}` with the chrome in `page.tsx`, then a `(home)` route group with `components/sections`).

**What**

- Reference: the Zoona website repo (`~/Documents/zoona-website`) and this repo's first commits. Both have: one root layout that renders `<Header />`, `<main>{children}</main>`, `<Footer />`; a `page.tsx` that only composes; `_homepage/components/sections/` with an `index.ts` at each level; shared UI in `src/app/components/<name>/`.
- `(frontend)` is now exactly that: `layout.tsx`, `page.tsx`, `global.css`, `_homepage/{components/{index.ts, sections/}, constants/faqs.ts}`.
- Shared UI moved to `src/app/components/`: `header/` (split into `header.tsx` server shell, `desktop/desktop-nav.tsx`, `mobile/mobile-nav.tsx`, `constants.ts`), `footer/`, `button/`, `container/`, `text-link/`, `section-head/`, `surfaces/`, `enquiry/`, `fonts/`, `scripts/`. Constants moved to `src/app/constants/` (`contact.ts`, `site-links.ts`, new `site-metadata.ts`).
- Every page that has not been migrated moved, unchanged, into `src/app/(legacy)/` with its own root layout (the old `(frontend)/layout.tsx`). Both root layouts export the same `SITE_METADATA`, so the Search Console and Bing verification tags exist in both.
- The mobile menu panel is now positioned against the header (`absolute`) instead of in the flow, because the button and the panel are one client component inside a server header. Visible effect: while it is open it overlays the page rather than pushing it down.
- `src/components/{header,footer,buttons}` are back to only their original files.

**Why**

- The owner pointed at the Zoona repo as the right architecture, twice rejecting a structure I had invented. The chrome in a layout, a page that only composes, and one folder per shared component is how this company's other site is built, so people can move between the two.
- Two root layouts keep the new Tailwind reset out of the old pages, which is why `(legacy)` exists. It is the only deviation from Zoona and it disappears when the last page moves.

**Proof**

- Home page: section screenshots pixel-identical (0.0%) to the page before the move at 1440 and 375; SEO identical (title, 16 head tags, JSON-LD, 27 headings, 28 links); 46 of 46 interaction checks pass, including the phone menu; `tsc` and ESLint clean; production build passes with the same 29 routes and `/` static with an hourly revalidate.
- Legacy pages: the HTML of all 17 legacy URLs plus the 404, `robots.txt`, `llms.txt` and `sitemap.xml` is identical before and after the move.

**Follow next time**

- Put a new page in `(frontend)/<route>/` as `page.tsx` + `components/{index.ts, sections/}`; never render chrome in a page; delete the old route from `(legacy)`. See [architecture.md](architecture.md) and [migration-playbook.md](migration-playbook.md).

---

## 2026-11-24: Home page rebuilt as React + Tailwind in a proper Next.js structure

**What**

- The home page is now one `page.tsx` that composes seven section files from `_homepage/sections/`, using components from `_homepage/components/`.
- Site-wide pieces were rebuilt as typed React components in `src/components/layout/` (header, footer, WhatsApp button, social links, contact constants, link lists) and `src/components/enquiry/` (the enquiry feature: provider, dialog, link, form logic).
- All styling is Tailwind. Tokens are in `tailwind.config.js` (see [tokens.md](tokens.md)). The home page no longer imports `fresh.css`, `header.css`, `home.css`, `tokens.css` or `base.css`, and no longer loads `public/fresh/app.js` or `public/header.js`.
- Interactivity (goal guide, disciplines, search demo, pinned approach steps, header menus, enquiry dialog) is React state in small `'use client'` components instead of DOM scripts.
- Removed: `home-page.ts`, `home.css`, `tokens.css`, `base.css`, `public/fresh/app.js`, and the `node --check public/fresh/app.js` step in `package.json`.
- Config: `tailwind.config.js` extended; `next.config.mjs` allows `/home/**` images; `src/lib/utils.ts` teaches `tailwind-merge` the custom font sizes.
- Kept untouched on purpose: `home-markup.ts`, `chrome.ts`, `fresh.css`, `header.css`, `public/header.js`. The blog, services and academy layouts still read them. See [architecture.md](architecture.md#shared-legacy-code-that-must-stay).

**Why**

- The previous home page was written as HTML inside template strings with plain CSS and DOM scripts. It had no components, no types, no Tailwind and was hard to maintain; it also required `dangerouslySetInnerHTML` and hydration-warning workarounds. The owner asked for a normal Next.js + Tailwind architecture, starting with the home page.
- A page that is one file of composed sections is easy to read, reorder and hand to another developer or LLM.
- Server components keep the HTML complete without JavaScript, which protects search ranking; client components are limited to what needs state.

**Proof**

- Per-section screenshot diff against the old page: desktop 0 to 3.7% differing pixels, section heights equal to within 8px; phone within a few percent after fixing tab wrapping and two minimum heights.
- Computed typography (size, line-height, tracking, weight, family) identical for 16 key elements.
- 46 interaction checks pass in dev and 45 in a production build (the 46th is the Vercel Analytics 404, which only exists on Vercel).
- SEO parity against the original page: 9/9 head tags, JSON-LD byte-identical, 19/19 headings, no link lost, FAQ text equals FAQ schema.
- `tsc` and ESLint clean; production build passes, all 29 routes, `/` still static with `revalidate = 3600`.

**Follow next time**

- Follow [migration-playbook.md](migration-playbook.md) for every other page. Baseline first, prove after.
- Do not reintroduce HTML strings, new CSS files, or scripts in `public/`.
- Pitfalls found (all in the playbook): `[hidden]` vs `grid`, `font-display` on every heading, custom sizes override line-height at breakpoints, `localPatterns` for images, the `build` script's `node --check` list.

**Also fixed while here**

- Mobile: the goal guide's "Build community." tab overflowed its tab on phones; labels now wrap. The close panel and the disciplines panel no longer keep their desktop minimum heights on phones.

---

## 2026-11-23: Home page redesign (visual direction)

**What:** New look: warm white paper, near-black ink, Albert Sans over Newsreader, square black buttons, lime kept for small marks; the work shown as white "artifact" cards floating on photographs and soft colour washes, taking its cue from Intercom's product pages. The mascot, intro loader and drawn illustrations were removed. The goal guide ("A small step to try") became a segmented-control switcher.

**Why:** The owner wanted a professional look with tabs, scroll effects, dropdowns and motion, subtle colours, enough spacing, and imagery or abstract colour, without the mascot, and without losing the content that ranks.

**Follow next time:** Keep the words and the SEO layer exactly. Every page gets one clear action in ink, artifacts rather than tiles, one photograph at most per section, and no mascot. Decorative text (eyebrows, tracked caps, counters) is not used.
