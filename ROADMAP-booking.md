# Booking roadmap — Services "Book Now" → own booking flow

Goal: booking Samba Sound or Event Documentation happens on the site itself
(`/booking`), not through the generic Contact page.

## Phase 1 — Front end (DONE, 2026-12-23)

- `/service` shows two services only: **Samba Sound** and **Event
  Documentation**. Events Hire & Catering was removed. Neither card shows a
  logo.
- Each card's **Book Now** links to `/booking?service=<id>`
  (`samba-sound` / `event-documentation`). That service is pre-selected
  when the page opens.
- `/booking` (`src/pages/Booking.jsx`) is a full booking-request form:
  1. choose one or both services (`btn-check` toggle cards)
  2. contact details: name, organisation (optional), phone, email
  3. event details: event type, venue, date, start time, expected guests, notes
  - Sidebar: "How booking works" steps, plus a "Need help now?" card with
    the phone number and email.
  - A notice at the top says online booking isn't live yet and gives the
    phone number and email.
- The **Book** button goes to `/booking/coming-soon`
  (`src/pages/BookingComingSoon.jsx`, built on `ComingSoon`). That page says
  plainly that nothing was sent, and points to Contact.
- Both pages are `noindex` and left out of `sitemap.xml` until Phase 3 ships.
  `/booking` is linked from the Footer ("Book a Service") and from the
  Services cards.

## Phase 2 — Validation & UX (front end, no backend needed)

- Mark the required fields: at least one service, name, phone **or** email,
  event date, venue. Validate them inline with Bootstrap's `.is-invalid` /
  `.invalid-feedback`. Those classes are probably purged from
  `public/css/bootstrap.min.css`, so re-run PurgeCSS (see CLAUDE.md) and
  check they render.
- Block past dates (`min` = today on the date input).
- Ask for different details per service:
  - Samba Sound: indoor/outdoor, need a generator/power, setup time, number
    of mics.
  - Event Documentation: photo / video / both, hours of coverage, delivery
    format.
- Keep form state in `sessionStorage` so going back from the confirmation
  page doesn't wipe what was entered.

## Phase 3 — Make "Book" actually submit

- Choose a backend. Two options:
  - **Supabase** (preferred if the SSYT portal is already using it, see
    `ssytportal/ROADMAP-portal.md` Phase 8): a `bookings` table (services[],
    contact fields, event fields, `status` = pending/confirmed/declined,
    `created_at`). Inserts go through an anon key with an insert-only RLS
    policy. Add the Supabase project URL to `connect-src` in `vercel.json`'s
    CSP.
  - **Serverless function** (`/api/booking` on Vercel): validates the input,
    then emails info@sambasportsyouth.org and/or writes to a sheet or DB.
    Needs no new CSP origin, because it's same-origin.
- Spam protection: a honeypot field plus rate limiting, or Cloudflare
  Turnstile (that needs a CSP update).
- Point the **Book** button at a real `/booking/confirmation` page that shows
  a reference number. Then delete `BookingComingSoon.jsx` and its route.
- Send the customer an automatic acknowledgement email ("we received your
  request; we'll confirm availability within N working days").
- GA4: fire a `generate_lead` event on a successful submit (`src/lib/analytics.js`).

## Phase 4 — Availability & admin

- Staff view of booking requests: confirm, decline, add a note. This probably
  belongs in the SSYT portal, not this public site.
- Blocked or busy dates: grey out dates on the form that are already booked
  for that service. This is the "first-come, first-served" rule enforced in
  the system, not just stated on the page.
- Optional: a deposit or payment step, such as M-Pesa (Daraja API).

## When Phase 3 ships — checklist

- Remove `noindex` from `Booking.jsx` and add `/booking` to `public/sitemap.xml`
  with a real `<lastmod>`.
- List `/booking` in `public/llms.txt`.
- Remove the "Online booking is launching soon" notice on `/booking`.
- Update the booking section of `CLAUDE.md`.
