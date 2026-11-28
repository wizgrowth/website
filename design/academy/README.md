# Academy design hand-off (v7)

The approved static designs for the four academy pages. They are the **visual reference**, not the source of what ships: every page here has been rebuilt as React and Tailwind in `src/app/(frontend)/academy/` (see `design-system/pages/academy.md`), and nothing reads these HTML files at build time.

Use them to prove a change did not alter a page: screenshot a section of the live page and of its design file at the same width and compare. The recipe is in `design-system/migration-playbook.md`.

| File | Live URL | Built in |
|---|---|---|
| academy.html | /academy/ | `(frontend)/academy/` |
| digital-marketing-course.html | /academy/digital-marketing-course/ | `(frontend)/academy/digital-marketing-course/` |
| advanced-mentorship.html | /academy/advanced-digital-marketing-mentorship/ | `(frontend)/academy/advanced-digital-marketing-mentorship/` |
| business-owners.html | /academy/digital-marketing-for-business-owners/ | `(frontend)/academy/digital-marketing-for-business-owners/` |

The old generator (`generate.mjs`, which turned these files into HTML strings, one stylesheet and a script) has been removed along with the code it produced. The header and footer in these files are the hand-off's own; the live pages use the site-wide ones.
