---
name: setup
description: Set up this Mac to work on the WizGrowth website with Hannibal's team (tools, database, GitHub sign-in, local settings, dev server). Run once on a new machine, or again to repair a broken setup.
disable-model-invocation: true
---

# Set up this Mac for the WizGrowth website

The person running this is the marketer (or the owner testing). She is not a developer. Before each step, say in one plain sentence what it is for. Do every step yourself except the two only she can do (steps 1 and 7), and for those give her exact copy-and-paste instructions. **Every step checks first and skips what is already done**, so running `/setup` again repairs a setup without redoing it.

Run commands from the repository root (the folder with `package.json`). Each step ends on its **done** line; do not start the next before it.

## 1. Homebrew (she does this)

Check: `command -v brew || ls /opt/homebrew/bin/brew`. If missing, its installer needs her Mac password, so she runs it. Ask her to open the **Terminal** app, paste this line, press Return, type her Mac password when asked, and then run the two "Next steps" lines it prints at the end:

```
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

**Done:** `brew --version` prints a version (in a new shell).

## 2. Tools

Install only what is missing:

```
brew install node@24 gh postgresql@18
brew link --overwrite --force node@24
brew link --force postgresql@18
npm install -g yarn@1.22.22
ls "/Applications/Google Chrome.app" || brew install --cask google-chrome
```

**Done:** `node -v` starts with `v24.`, `yarn -v` starts with `1.`, `gh --version`, `psql --version` shows 18, and Google Chrome is in Applications.

## 3. The database server

```
brew services start postgresql@18
```

Wait until `pg_isready -h 127.0.0.1` says "accepting connections". Then create the database if it is not there:

```
psql -h 127.0.0.1 -d postgres -Atc "select 1 from pg_database where datname='wizgrowth_website'" | grep -q 1 || createdb -h 127.0.0.1 wizgrowth_website
```

**Done:** `psql -h 127.0.0.1 -d wizgrowth_website -c 'select 1'` works.

## 4. The site's packages

`yarn install --frozen-lockfile`
**Done:** it finishes without an error.

## 5. The settings file (`.env`)

If `.env` already exists, leave it alone. Otherwise create it with this exact command, which generates the secret without showing it:

```
printf 'DATABASE_URI=postgres://%s@127.0.0.1:5432/wizgrowth_website\nPAYLOAD_SECRET=%s\nISLOCALHOST=true\nNEXT_PUBLIC_SITE_DOMAIN=\nREVALIDATION_SECRET=\n' "$(whoami)" "$(openssl rand -hex 32)" > .env
```

Never print, read back or copy a value from `.env`. `ISLOCALHOST=true` keeps uploads on this Mac; the empty values mean nothing is ever sent to the live site.
**Done:** `node scripts/doctor.mjs` shows "✓ .env points at a local database".

## 6. Fill the database

```
yes | yarn payload migrate
yarn seed:local
```

The migrations build every table; the seed adds five sample blog articles so the blog pages have something to show. Real articles live only on the live site.
**Done:** both finish without an error.

## 7. GitHub sign-in (she does this)

The owner gives her a **token**: a key for the wizgrowth GitHub account that works on this one repository and nothing else. **It must never be pasted into this chat.** Ask her to open **Terminal**, go to this folder (`cd` followed by the path you give her), and run:

```
gh auth login --hostname github.com --git-protocol https --with-token
```

then paste the token, press Return, then press Control and D together. Then run `gh auth setup-git` yourself.
**Done:** `gh api user --jq .login` prints `wizgrowth`, and `gh api repos/wizgrowth/website --jq .permissions.push` prints `true`.

## 8. Her name on commits

Ask for the name and email her changes should carry, then set them for this repository only:

```
git config user.name "<name>"
git config user.email "<email>"
```

**Done:** `git config user.name` prints it.

## 9. The team's tools

```
claude plugin install mattpocock-skills@claude-plugins-official
npx -y @playwright/mcp@0.0.85 --help > /dev/null
```

The first adds the skills Hannibal and Murdock follow (spec, tickets, implement); the second fetches the browser tool Faceman reviews with.
**Done:** `node scripts/doctor.mjs` shows "✓ Matt Pocock skills".

## 10. Her local settings

Copy `.claude/skills/setup/settings.local.json` to `.claude/settings.local.json` (if one exists, show her the difference and ask first). Tell her what it does: every Claude Code session in this folder starts as Hannibal; the team cannot edit the files only the owner changes; and Claude Code asks her before anything goes live.
**Done:** `.claude/settings.local.json` matches the template.

## 11. The local site

Start `yarn dev` in the background and wait until `http://wizgrowth.localhost:1355/` answers (the first start takes a minute or two).
**Done:** the page answers with status 200.

## 12. Check and hand over

Run `node scripts/doctor.mjs`. Every line must be ✓; fix what is not, or tell her exactly what is wrong.
Then tell her: quit Claude Code and open it again in this folder. Hannibal will greet her and ask what she would like to change. Give her the local site's link: `http://wizgrowth.localhost:1355/`.
**Done:** every doctor line is ✓ and she has the link.
