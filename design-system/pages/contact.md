# Contact (`/contact/`)

Files: `src/app/(frontend)/contact/`. The header, footer, fonts, enquiry dialog and WhatsApp button come from `(frontend)/layout.tsx`. The words are static in this folder; only the SEO fields come from the CMS (the `contact` global), read once per request with `React.cache()` and revalidated hourly.

## The look: the Claude look (redesigned 2026-11-27)

The page was first rebuilt on the earlier home tokens (2026-11-25). On 2026-11-27 it moved onto the **Claude look**, the second page after About, using only the saved decisions ([section-playbook.md](../section-playbook.md), [signature-geometry.md](../signature-geometry.md), [design-preferences.md](../design-preferences.md)). Every word, link, heading, id, JSON-LD block and the form's behaviour are kept, except the small label "Contact WizGrowth" above the headline, which is removed (and, at the owner's request, "Or book a slot now" and the form's hours hint) (the owner removed the same label on About; restore it by adding the `p` back to `Hero`).

## Structure

```
(frontend)/contact/
  page.tsx                  revalidate, cached CMS read, generateMetadata, <Schema/>, <PageBreadcrumb/>, the five sections in order
  constants/contact.ts      CONTACT_META, CONTACT_CRUMBS, CONTACT_SCHEMA, CHANNELS, CALL_STEPS, BOOKING_HINT, TIME_SLOTS
  lib/booking.ts           pure: validateDetails, formatBookingDate
  components/
    index.ts                re-exports the sections
    booking-form.tsx        client: the details form, the calendar, the time slots, "Booked"
    contact-art.tsx         ChatArt, NumbersArt, ReadArt, ScopeArt (flat, wordless, aria-hidden, on dark)
    sections/               hero  channels  next-steps  booking  closing  (+ index.ts)
```

`BookingForm` is the only client component. `/api/booking/` (`src/app/api/booking/route.ts`, writes to the `demobooking` collection) is unchanged. Shared pieces: `PageBreadcrumb`, `ContactBand` (the close), `Medallion`, `Card`, `Button`, the enquiry's `TextField`, and the new shadcn **`ui/calendar.tsx`** (the old `src/components/ui/` folder with its own button and calendar is deleted). ESLint's type rule covers `contact/`.

## Sections (surfaces alternate: canvas, cream, canvas, cream, canvas, then the dark footer)

| Section | id / label | Surface | What it shows |
|---|---|---|---|
| `PageBreadcrumb` | `nav[aria-label="Breadcrumb"]` | canvas | "Home / Contact". |
| `Hero` | `aria-labelledby="contact-title"` | canvas | Editorial header: the `h1` "Tell us what you're trying to grow" (serif `display-xl`, 18ch) left, the "Three ways in" paragraph right (`lg:col-span-5 lg:col-start-8`, 52ch: the same measure as About). |
| `Channels` | `aria-label="Contact channels"` | cream band | A screen-reader-only `h2` "Ways to reach us", then a **bento grid**: WhatsApp is the big **dark tile** (a chat drawing, then the text recipe: [icon and "Fastest"] [`h3` in serif display-md + sentence] [the page's one coral button "WhatsApp us"]); Call and Email are **outline tiles** beside it (icon in a cream circle and the label, `h3` `title-md` and the sentence, an outline button with the number or address). Data: `CHANNELS`. 2 columns from 768px (the big tile spans both), the 12-column grid from 1024px. |
| `NextSteps` | `aria-labelledby="steps-title"` | canvas | The `h2` "What happens on the growth call", then **one wide dark card** at container width with the three steps as columns of an ordered list: a wordless drawing on a darker panel with its number (looking at numbers = bars under a magnifier; honest read = a checklist, the first thing to fix ticked in coral; scope = a page with a coral signature), the step title (`title-md`) and sentence 8 below. "Based in Kochi, Kerala…" under the card in the intro style (`title-md`, `body-strong`, one line: the owner asked for it to have more weight). Step titles are `p`, not headings. |
| `Booking` | `id="book-demo"`, `aria-labelledby="booking-title"` | cream band | An editorial header: the `h2` "Pick a time that suits you" left, the sentence right (the small line "Or book a slot now" above it was removed at the owner's request). Then **one wide cream panel** with a `stars` medallion centred behind the form card (the settled recipe; the panel's phone padding is small so the calendar keeps 40px days). |
| `Closing` | `id="contact"`, `aria-labelledby="contact-title"` | canvas, with the coral band | The shared `ContactBand` with this page's words: "Prefer to start on WhatsApp?", "Talk to us", the sentence, "Book a growth call" (the WhatsApp booking link, on the coral) and "WhatsApp us" (on the dark card), then phone and email tiles. The id is what the header's "Let's talk" falls back to without JavaScript. |

## The booking form

Four states in one card, the first in the server HTML:

1. **Details**: name and email (the shared `TextField` from the enquiry) and "Choose a date and time" (the hours hint under the button, "Mon–Fri 9am–8pm, Sat–Sun 10am–5pm IST. No pitch deck, no obligation.", was removed at the owner's request, and `BOOKING_HINT` with it). Validation runs on submit and shows every problem at once ("Name is required", "Email is required", "Invalid email format"), puts `aria-invalid` and `aria-describedby` on the field and moves focus to the first bad one. Enter submits.
2. **Date**: "Step 2 of 3 · Pick a date" and the shadcn `Calendar` (`ui/calendar.tsx`, react-day-picker 8), from today to six months ahead. One month that fills the card (days are 40px tall; the days of the neighbouring months show faintly and stay pickable, so the last week of a month still offers days). Past days are disabled; today is a cream block; the selected day has the coral border.
3. **Time**: "Step 3 of 3 · Pick a time on {long date}", sixteen 30-minute slots from 09:00 to 16:30 (`TIME_SLOTS`), each an outline button with `aria-pressed` (the chosen one has the coral border). "Confirm {time}" appears once a time is chosen; it says "Saving…" and is disabled while the request is out. A failure shows "That slot could not be saved. Please try again, or message us on WhatsApp." (`role="alert"`) and keeps the choice.
4. **Booked**: "Booked", "Your growth call is scheduled." and "{long date} at {time} IST. We’ll confirm by email; reply to it if you need to move the slot." (`role="status"`). "Booked" appears only after the server answers 2xx.

The request is `POST /api/booking/` with `{ name, email, date: date.toDateString(), time }`, as before.

## What is the same, and what is different from the old page

| | |
|---|---|
| Same | Every sentence except the two below, every heading level, link target, the ids `book-demo`, the JSON-LD (ContactPage and BreadcrumbList, plus anything in the CMS schema field, in the same order), title, description, canonical, Open Graph, the form's fields, labels, placeholders, messages, slots, the request and its body. |
| Changed (look) | The Claude look (above): a bento for the three channels, the steps in a dark card with drawings, the form on a patterned cream panel, the coral close. The small label "Contact WizGrowth" is removed. |
| Changed (form) | No `react-hook-form` or `yup` here any more: the two fields are controlled inputs and `validateDetails` has the same three messages. The email rule is the booking API's own regex, so a value that passes the form is accepted by the API (the old yup rule accepted `a@b`, which the API rejected). A name of only spaces is now rejected. The step labels are sentence case. The time slots wrap instead of scrolling inside a 280px box. |
| Removed | **The phone-only sticky bar** ("Free 30-minute call · an honest read on your numbers", "WhatsApp us now"), and with it `StickyCta` in `src/components/wg/` (nothing else used it). The site-wide WhatsApp button (`WhatsAppButton`) is on every page and does the same job; the sticky bar would have sat on top of it. The same WhatsApp link is the first channel and the closing's "Book a growth call". |
| Added | `id="contact"` on the closing; `role="status"` on "Booked"; the CMS read is per request (`React.cache()`), not at module load, so a saved change shows after revalidation. |
| Header, footer | The new site-wide ones. **Neither links to `/contact/` or `/work/`** (the old header and footer did; the new "Let's talk" opens the enquiry dialog). `/contact/` is linked from About's closing and the sitemap; `/work/` from About's founder link. |
| `theme-color` | `#10120f` (site-wide) instead of `#F2EAD8`. The only head tag that differs. |

## Follow-ups for the owner

- `react-hook-form`, `yup` and `@hookform/resolvers` are no longer imported anywhere. They are still in `package.json`; remove them when convenient.
- Once someone books, nothing lets them change the date without reloading (as before). A "Choose another date" button would fix it.
- The calendar is the shared shadcn component restyled through `classNames` in `booking-form.tsx`; if a second page needs a date picker, move that wrapper to `src/app/components/`.

## Proof run (2026-11-25)

- 147 interaction and content checks pass on the dev server (and on the production build, see below): every piece of the old text except the two dropped sticky-bar strings, every link in the old `<main>`, the validation messages and focus, three invalid emails, the calendar (disabled past days, 40px days, Enter on a focused day), sixteen slots with one pressed at a time, a 500 then a 200 with a delay ("Saving…" disabled), the posted body, `role` attributes, a focus ring on every tab stop, no console errors, no horizontal scroll from 320 to 1920 and in the calendar and slot states. **The booking API is intercepted in the test; it never creates a real booking.**
- SEO against the old page's saved HTML: title same, JSON-LD identical, head tags the same except `theme-color`, headings and links differ only by what the new header and footer add or drop.
- Every other legacy URL, the 404, `robots.txt`, `llms.txt` and `sitemap.xml` serve identical HTML before and after; the seven service pages and the hub differ only by the header's About link (changed in the About round).
- `tsc` and ESLint clean.

## Proof run (2026-11-27, the Claude look)

- `contact-test.mjs`: 147 of 147. Deliberate changes to the expectations: the small label "Contact WizGrowth" is listed with the dropped strings. The checks for the form, the calendar (days 40px or more, Enter on a focused day), the slots, the 500 then 200 with "Saving…", the posted body, the keyboard tab stops and every width from 320 to 1920 all pass unchanged.
- **The type and spacing audit** now also steps the booking form through its error, calendar and time-slot states (it stops before "Confirm", so no booking is written): clean at 1440, 768 and 390. It found one real miss, the shared `TextField`'s 6px gap between label and input (also used by the enquiry dialog): now 8px. The enquiry dialog suite still passes (30).
- `tsc`, ESLint (with `contact/` added to the type rule's scope) and Prettier clean. Screenshots reviewed at 1440, 768 and 390, including the calendar and time-slot states.

- Follow-up the same day: removed "Or book a slot now" and the hours hint (`BOOKING_HINT`); "Based in Kochi, Kerala…" is now in the intro style. The test lists the two removed strings as dropped on purpose and no longer expects the hint in the server HTML: 146 checks (one fewer), all passing; the audit is clean.

- Follow-up the same day: the booking panel's pattern changed from `beads` (already on the home page) to the new `stars` kind, because the owner's rule is that every pattern is different across the whole site (see signature-geometry.md rule 9). Tests unchanged (146 pass).
