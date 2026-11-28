# Service pages design hand-off

The approved static designs for the services pages. They are the **visual reference**, not the source of what ships: every page here has been rebuilt as React and Tailwind in `src/app/(frontend)/services/` (see `design-system/pages/services.md`), and nothing reads these HTML files at build time.

Use them to prove a change did not alter a page: screenshot a section of the live page and of its design file at the same width and compare. The recipe is in `design-system/migration-playbook.md`.

| File | Live URL | Built in |
|---|---|---|
| hub.html | /services/ | `(frontend)/services/` |
| seo.html | /services/seo/ | `(frontend)/services/seo/` |
| ai-search-visibility.html | /services/ai-search-visibility/ | `(frontend)/services/ai-search-visibility/` |
| demand-generation.html | /services/demand-generation/ | `(frontend)/services/demand-generation/` |
| content-marketing.html | /services/content-marketing/ | `(frontend)/services/content-marketing/` |
| social-media-marketing.html | /services/social-media-marketing/ | `(frontend)/services/social-media-marketing/` |
| web-development.html | /services/web-development/ | `(frontend)/services/web-development/` |
| marketing-consultation.html | /services/marketing-consultation/ | `(frontend)/services/marketing-consultation/` |

The analytics service was retired with this redesign: /services/analytics/ redirects to the hub.

The old generator (`generate.mjs`, which turned these files into HTML strings, one stylesheet and a script) has been removed along with the code it produced.
