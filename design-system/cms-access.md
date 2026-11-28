# CMS access: roles and per-person permissions (2026-11-28)

Who can do what in the Payload admin panel and its API. Code: `src/access/` (`roles.ts`, `permissions.ts`), `src/collections/Users.ts`, and the `access` and `admin.hidden` of every collection and global.

## The three roles

The `Role` field of a user (database column `users.role`):

| Role | Can |
|---|---|
| **admin** | **Everything: the root user.** The only role that manages users, roles and permissions and makes MCP API keys. Has no permission ticks. The last admin cannot be demoted or deleted. |
| **user** | Only what an admin ticks on their profile. |
| **guest** | Only what an admin ticks on their profile. |

The first account ever registered in an empty system becomes an **admin** automatically (a visitor registering it cannot set a role, because only an admin may). A user whose role is empty (accounts made before roles) counts as a **user**. Nobody can change their own role or their own ticks.

## What an admin ticks: the Permissions section of a user's profile

Open Users, open a person, set their Role; for a user or guest a **Permissions** section appears (not shown for admins). One row per thing:

| Thing | Ticks |
|---|---|
| Blog articles, Service pages, Media library, Demo bookings | **Create**, **Read**, **Update**, **Delete**, **Hide** |
| Home, Contact, Services, Blog index and Academy pages | **Read**, **Update**, **Hide** |

- **Read** is find and get. It is a real control for a **signed-in** user or guest. The public website and the public API (nobody signed in) keep reading blog articles, service pages, media and the page contents on purpose; for demo bookings (people's details) nobody reads without the tick. Without Read, Payload also drops the collection from that person's menu.
- **Hide** leaves the collection or page out of that person's admin menu, so they cannot see it exists (it does not remove any right: use Read, Update and the others for that).
- **Layout** (`src/app/(payload)/custom.scss`, scoped to `#field-permissions`): one bordered list, a row per thing with its name on the left and the ticks to the right in **five fixed columns** (Create, Read, Update, Delete, Hide). The pages that have only Read, Update and Hide keep those in the Read, Update and Hide columns, so a tick sits in the same place on every row. Below 900px the name sits above its ticks, which wrap. Payload stretches each row's ticks to fill it, which is why the default looked uneven: keep the grid if the section is touched, and put a new tick type in the matching column.
- A tick takes effect on the person's next request. The profile shows what the person can **really** do: a box nobody has set yet shows as the role's default.
- **Defaults** (nothing ticked yet: accounts from before this existed, or made through the API): a **user** keeps everything and hides nothing (what any signed-in user could do before roles, so nobody lost anything on the day it shipped); a **guest** may Read everything except bookings, changes nothing, and has the bookings hidden. An admin creating a new account in the panel ticks explicitly (an untouched box is saved as "off").
- **Changing someone's role** starts their ticks over with the new role's defaults, unless the same save also changed the ticks (so a demoted editor does not keep editor rights by accident).
- An **MCP API key acts as its owner**, so it has exactly that person's rights.

## How the code uses it

`RESOURCES` in `src/access/permissions.ts` is the single list: the profile's ticks are built from it and every rule reads from it. A collection or global says `create: allow('blogInner', 'create')`, `read: publicRead('blogInner')` (anyone not signed in may; signed-in people need the Read tick; bookings use `allow(..., 'read')`) and `admin: { hidden: hideFromAdmin('blogInner') }`. The ticks are columns on `users` (`permissions_blog_inner_create`, `permissions_blog_inner_hide`, ...; null means "use the role default"). **To add a thing, add it to `RESOURCES`, use `allow()` and `hideFromAdmin()` in its config, and generate a migration** (`yarn payload migrate:create`).

Always public: reading blog articles, service pages, media, the page contents and the authors in `users` (name, photo, bio; **not the email, the role or the ticks**, which only the right signed-in people can read). Never public: creating, changing or deleting anything. Users: only an admin creates or deletes; a person edits their own name, photo and bio.

## Does a change here log anyone out in production? No.

Sessions and sign-in depend on `PAYLOAD_SECRET`, the auth settings of the `users` collection (unchanged: same slug, cookie, expiry, sessions) and the user's own row (email, password hash). None of that changes, so nobody is signed out and every password keeps working. The migrations are additive: it adds the `guest` value to the role list, a default role for new accounts, 35 empty (null) tick columns on `users` (migrations `20261128_162548_user_permissions` and `20261128_163401_user_permissions_hide`), and (a safety net written by hand) **makes the oldest account an admin if the database has no admin at all**; when an admin already exists it changes nothing. Existing admins keep their rights, existing users keep what they could do (null ticks mean "the user default").

What would sign everyone out: changing `PAYLOAD_SECRET`, renaming the `users` collection, or changing its auth cookie or token settings. Do not do those in a release that is not about them.

## History

- 2026-11-28: first built as role-wide settings in an "Access" page; replaced the same day (before it shipped) by per-person ticks on the profile, which is what the owner asked for.
- 2026-11-28: found and fixed in the same change: (1) the five page globals had `update: () => true`, so **anyone, signed in or not, could change the home, contact, services, blog index and academy content**, on the live site too; (2) the `users` collection exposed **staff email addresses** to anonymous requests (REST and GraphQL). Both stay open on the live site until this is deployed.
- Probes (scratchpad `browsercheck/`): `access-map.mjs <base-url>` prints what an anonymous visitor may do from Payload's own `/api/access` map (read the raw booleans: a plain `true` is a grant); `access-probe.mjs` sends empty write requests and reads (nothing can be created).
