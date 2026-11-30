# WizGrowth website

The WizGrowth site and its CMS: Next.js 16 (App Router), React 19, Tailwind 3, Payload 3 on Postgres. Vercel deploys `main` to production; nothing else deploys.

## Read first

- **[DESIGN.md](DESIGN.md)** before designing or changing anything a visitor sees: layout, text styles, colour, patterns, illustrations, icons, copy. It wins over `design-system/`, which holds the full recipes and the history.
- **[ARCHITECTURE.md](ARCHITECTURE.md)** before adding or moving a page, component, CMS field, migration or script, and for the locked paths.

## Working rules

- **One requirement, one branch.** Bring `main` level with `origin` (fast-forward only), then cut `<type>/<slug>` from it (`page`, `content`, `design`, `fix`, `chore`, `docs`). Commit on that branch; `main` only ever moves by fast-forward from `origin`. Merged branches are kept.
- **`yarn verify` passes before a pull request** (it needs Google Chrome for the design audit). Pull requests are squash-merged.
- **Locked paths change only with the owner's approval.** The list is in ARCHITECTURE.md. When a request needs one, stop and say what is needed and why.
- **Facts come from people.** Numbers, quotes, client names, logos and claims on the site come from whoever asked for the change; text nobody approved is shown to them as a draft first.
- **Secrets stay in `.env`.** Payload and Next load it; never print, copy or commit a value from it. The repo is public.
- **A dev server someone else started is theirs:** use its address, leave it running.
- **Lessons go in the repo.** A change that settles a rule adds an entry at the top of `design-system/changelog.md` (what, why, follow next time) and updates the page's doc in `design-system/pages/`.

## Agent skills

### Issue tracker

Specs and tickets are GitHub issues in `wizgrowth/website`, through `gh`. See `docs/agents/issue-tracker.md`.

### Triage labels

The five default labels (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: a root `GLOSSARY.md` and `docs/adr/` when they exist. See `docs/agents/domain.md`.
