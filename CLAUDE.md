# SambaSports Youth Trust website — standing project rules

This file exists because the site has repeatedly needed real fixes, not just
feature work. Anyone (human or Claude) picking up this repo should read this
first and hold new work to these standards by default, without being asked
again.

## Brand & design

- **Colors**: red is the dominant brand color (`--primary-red: #E63946`,
  `--primary-red-dark: #C1121F` in `src/styles/style.css`), paired with cream
  (`--cream`, `--cream-deep`) and shades of white as the neutral/background
  palette. The former dark-green scheme is gone; the "dark surface" anchor
  color (navbar, footer, page-header overlays, dark gradient cards) is now a
  deep wine (`--dark-surface: #2A0E12`). Bootstrap's own `--bs-danger` /
  `.text-danger` / `.btn-danger` etc. are patched in `src/styles/bootstrap.min.css`
  to match `--primary-red` exactly — don't reintroduce Bootstrap's stock
  `#dc3545` red anywhere, and don't reintroduce green as a dominant surface
  color. `src/styles/theme.css` documents the small set of custom classes
  that exist only because Bootstrap 5.0.0 can't express them (see below).
- **No individualization**: the site represents the organization, not any
  one person. Don't add "Designed by [name]" credits or similar.
- **No default placeholder content**: no lorem ipsum, no template-vendor ad
  copy (e.g. "get a working contact form... Download Now"), no unfilled
  CRA/template scaffolding (default favicon/logo, "React App" manifest
  name, etc.). If a page genuinely has no real content yet, use the
  `ComingSoon` component (`src/components/ComingSoon.jsx`) — it's an
  honest "content coming soon, contact us" placeholder, marked `noindex`,
  which is different from leaving stale/fake copy live.
- Bootstrap version note: the vendored `bootstrap.min.css` is genuinely
  5.0.0. It caps `rounded-*` at 6px and has no opacity/border-width
  utilities. `theme.css` backports real Bootstrap 5.1+ utility names
  (`rounded-4`, `rounded-5`) rather than inventing new ones — extend that
  file the same way if another gap shows up, instead of hand-rolling
  one-off custom classes in JSX.

## Navigation

- The header nav is flat, no dropdowns: Home, About, Programs, Services,
  Events, Blog, Contact (`src/components/Header.jsx`; Blog added
  2026-12-28 at the user's request). Don't reintroduce megamenu-style
  dropdowns there.
- On phones the menu closes as soon as any link in the navbar is tapped,
  including the logo and the page already open (`closeMobileMenu` in
  `Header.jsx`, added 2026-12-29 at the user's request). Keep it.
- Department pages, project pages, Team, Testimonial, and Partners have no
  nav-bar presence by design. They're reachable via `src/components/Footer.jsx`
  (Explore / Our Projects columns) and via `/programs`
  (`src/pages/Programs.jsx`), which is a real hub page linking to all of
  them. If you add a new department/project/page route, add it to the
  Footer's link lists and, if appropriate, to Programs.jsx — don't let a
  route become orphaned (unreachable from any in-app link).
- **Five of the six department pages and four of the five project pages are `ComingSoon`
  placeholders** (since 2026-12-29). The exceptions are Gender & Special
  Programs (real content since 2026-12-30) and Shared Futures (since
  2027-01-02); see their own sections below. The user had the Sports, Media and Digital
  Innovation content removed, because the real details are still to come from
  the organisation's admin. They're noindex and kept out of `sitemap.xml` and
  `llms.txt`. When the admin supplies a page's content, build it from that
  alone, then add the route back to the sitemap and `llms.txt`. The
  Programs hub cards still link to every one of them.
- Footer layout (updated 2026-12-23): three columns. The first is the
  org/contact column. The second is **Explore**, ending with Our Partners
  then Contact Us. The third is **Our Projects**. The former "Get Involved"
  column, with its Donate link and "Support Us" button, was removed on
  purpose. Don't add it back, and don't put Donate or Support Us links in
  the footer. `/donate` stays reachable from the About, Events and Programs
  pages, so keep at least one of those links if you edit those pages.
- The footer copyright bar carries a **Terms & Conditions** link to `/terms`
  (added 2026-12-25). The footer is shared, so this puts it on every page.
  Keep it there.

## Leadership & team (updated 2026-12-23)

- **One data source**: `src/data/team.js` holds two arrays.
  - `LEADERSHIP`: Anastasia Musili (Patron), Juma Mwatsefu (Senior Strategic
    Partnerships Advisor, added 2027-01-02, photo cropped from
    `img1/TEAM/Juma Mwatsefu.jpg`), Mohamed Mwachausa Hsc, Khakim
    Mwatondo, Omar Mwandaro, Cephas Juma. Entries with `ownRow: true` (the
    Patron, then Juma Mwatsefu) each get their own centred row above the
    four-person executive row.
  - `TEAM`: eleven people, in a set order.

  Array order is display order. Edit people there, never inline in a page.
- **Shared components**: `TeamMemberCard` renders each card and
  `LeadershipGrid` renders the leadership layout. The Home "Leadership
  Structure" section and `/team` (`src/pages/Team.jsx`) both use them. The
  Patron always sits on her own centred row above the executive team.
- **Colours**: leadership roles and avatar rings are **red**. The role text
  uses `.text-brand-red` (the darker `--primary-red-dark`), because
  `text-danger` red on white fails the 4.5:1 contrast minimum.
  Wider-team roles and rings are **gold**. That's `--brand-gold: #A16207`,
  with `.text-brand-gold` and `.team-avatar-gold` in `theme.css`. It was
  picked to pair with red/wine/cream at 4.9:1 contrast on white, so don't
  lighten it. Names use the same styling in both groups: uppercase,
  `<h3 className="h5">`. It looks like an h5 but keeps the heading order
  correct under the section's h2.
- **No social-media icons** (Facebook/Twitter/Instagram) on any person card.
  They were removed on purpose.
- Home has a "Meet the Full Team" pill button (`.team-cta` in `theme.css`)
  under the leadership cards. It links to `/team` and shows the first four
  `TEAM` faces plus a "+N" count. Both come from `TEAM`, so they update
  automatically. At ≤400px it shows two faces and hides the count, so the
  count is never wrong.
- Person photos are face-centred 256×256 square crops named
  `public/img/team-<name>.jpg`, made from the originals in `public/img1/TEAM/`.
  For a new person, crop the same way and check the round avatar before
  committing. Ali Mabavu's avatar is `team-ali-mabavu-2.jpg`, cropped from `public/img1/TEAM/Ali Mabavu.jpg` (user's choice,
  2026-12-30; it replaced a crop of the tighter close-up `Mabavu.jpg`). Salim Malumbo's is `team-salim-malumbo-2.jpg`, from `Malumbo.jpg` (2026-12-30). Khakim Mwatondo's is cropped from `UNCO.jpg` and Swabri Mshindo's (Head of Digital and Innovations Hub, added 2026-12-30) from `Swabri.jpg`. Exception: Omar's photo is still the older
  `omar mwandaro.jpg`.

## Services & booking (updated 2026-12-23)

- `/service` (`src/pages/Service.jsx`) offers exactly **three** services:
  **Samba Sound**, **Event Documentation** and **Consultancy** (mentorship,
  training and capacity building; added 2026-12-30 at the user's request,
  `?service=consultancy`). The booking form's wording covers both events and sessions. Events Hire & Catering was
  removed on purpose, so don't bring it back. The two cards are deliberately
  identical in layout, with **no logo/image in either card** (the Samba
  Sound card logo was removed so it matches Event Documentation). The Samba
  Sound logo above the section heading is still there.
- "Book Now" on each card (the wine-and-gold `.book-cta` pill in `theme.css`,
  pinned to the bottom of the card) goes to `/booking?service=samba-sound` or
  `/booking?service=event-documentation`, **not** `/contact`. The
  `?service=` value pre-selects that service on the booking page. If you add
  a service, add it to both `Service.jsx` and the `SERVICES` list in
  `src/pages/Booking.jsx`, using the same `id`.
- `/booking` (`src/pages/Booking.jsx`) is **front end only**. The form isn't
  connected to anything yet. Its "Book" button goes to `/booking/coming-soon`
  (`src/pages/BookingComingSoon.jsx`, which uses `ComingSoon` with its
  optional `message`/`description`/`path` props). That page says plainly that
  no request was sent. Never make the form look like it submitted when it
  didn't.
- Both booking routes are `noindex` and not in `sitemap.xml` until the booking
  flow works. `/booking` is linked from the Footer's Explore list.
- Next steps (validation, backend, confirmation page, availability) are in
  `ROADMAP-booking.md`. It has a checklist for when submission goes live:
  remove `noindex`, add to the sitemap and `llms.txt`, drop the "launching soon"
  notice, and delete the coming-soon route.

## Strategic Plan 2024-2028 (added 2026-12-24)

- **Source**: `public/img1/Strategic Plan/Strategic Plan, on type setting.pdf`
  (41 pages). All website copy about the plan is in `src/data/strategicPlan.js`.
  That covers the goal, the five objectives (with outcomes, actions, SDGs and
  the page each starts on), the program-model approaches, and the reader's
  contents list. Keep it faithful to the document. Don't add figures or
  claims it doesn't contain.
- **About page**: `src/components/StrategicPlanSection.jsx` replaced the old
  "Strategic Focus" cards. It has:
  - a goal banner;
  - an accessible tabs explorer for the five objectives (`role="tab"`, arrow keys, Home and End);
  - the "How We Will Deliver It" approaches;
  - a "Read the Full Strategic Plan" card.
  The plan's budget figures are deliberately **not** summarized on the site.
- **About "Impact" counters**: the organization supplied these figures on
  2026-12-24. They are the current official numbers and override the plan's
  2024 totals:
  - 93,000+ youth reached
  - 67,000+ children reached
  - 25,000+ parents/guardians reached
  - 115 partner schools (no "+", per the organization, 2026-12-28)
  - 5 active projects (no "+")
  - 70+ main partners
  - 12+ global partners

  They're in the array in `src/pages/About.jsx`. Each number counts up via
  `src/components/CountUp.jsx`, which shows the real value whenever the
  animation can't run. Nothing animated the old `.counter` spans, so the
  live site showed "0+".
- **Reader** (`/strategic-plan`, `src/pages/StrategicPlan.jsx`): read-only,
  no download option. The plan is shown as page images
  (`public/strategic-plan/page-01.jpg` … `page-41.jpg`, 1100×1424 JPEG,
  lazy-loaded), **not** as an embedded PDF. A PDF iframe shows a download
  button, and Android Chrome downloads PDFs instead of displaying them.
  - Right-click, dragging and iOS long-press saving are switched off as a light deterrent. Saving a screenshot can't be prevented.
  - Never copy the PDF itself into a served folder.
  - `?page=N` opens the reader at page N; the objective links on About use this.
  - If the document is revised, re-render every page: pdf.js in a browser canvas via Playwright, 1100px wide, JPEG quality 0.72. Then update `PLAN_PAGE_COUNT`, the contents page numbers and each objective's `page`.
- `src/components/Layout.jsx` scrolls to the top with `behavior: "instant"`
  on route change. Bootstrap's `html { scroll-behavior: smooth }` otherwise
  animates that scroll and breaks pages that scroll themselves on load, such
  as the reader's `?page=N`. Don't change it back to a plain
  `scrollTo(0, 0)`.
- The reader is linked from About and from the Footer's Explore list, and is
  listed in `sitemap.xml` and `llms.txt`.

## Events & photo galleries (added 2026-12-25)

- Data: `src/data/events.js` lists each event with its `slug`, title,
  summary, `coverPosition` and `photos`. The **first photo is the cover**.
  Covers were chosen to match the event name:
  - SDGs: participants with SDGs Mini Olympics placards.
  - Diani: beach, ocean and a "Stop Plastic Pollution" sign.
  - Samba: the crowned Mr Samba and Ms Samba with their sashes.
- The `/events` "Learn More" buttons show no photo count (removed at the
  user's request, 2026-12-28).
- `/events` cards have **no** duration ("5 Days Event" etc.), "Annual
  Event" badge, location line or "Annual Events" eyebrow. The user removed
  all of these on purpose, along with day counts in the summaries. Don't
  add them back.
- Each card's "Learn More" (`.event-cta` in `theme.css`) opens
  `/events/<slug>` (`src/pages/EventGallery.jsx`). An unknown slug renders
  `NotFound`.
- The gallery has:
  - a CSS-columns masonry grid;
  - a full-screen lightbox (arrows, swipe, Esc, thumbnail filmstrip,
    slideshow, focus trap, scroll lock);
  - "More Event Galleries" cards for the other events.
- Photos: `public/img/events/<slug>/NN.jpg` (max 1600px, q 0.8) and
  `NN-sm.jpg` (640px, q 0.74).
  - They were picked from `public/img1/SDGs miniolympics`,
    `Diani Zero Plastics` and `Mr. and Mrs. Samba`.
  - Left out: blurry, tilted, over-compressed or upscaled shots, and
    near-duplicates (same moment or person and pose, or crops of another
    photo). **Each photo appears once.**
  - The phone-camera "CAMON 40 Pro" watermark strip was cropped off the
    first five SDGs photos.
  - When adding photos, keep that bar: check sharpness at lightbox size and
    don't add a near-duplicate.
  - Every photo needs its own specific `alt`; it doubles as the lightbox
    caption.
- Gallery routes are in `sitemap.xml` and `llms.txt`.

## Terms & Conditions (added 2026-12-25)

- `/terms` (`src/pages/Terms.jsx`) covers website use and data
  protection. It refers to:
  - the Constitution of Kenya, 2010 (Art. 27, 31, 33, 40, 53, 159);
  - the Data Protection Act, 2019 (s.26 rights; consent for children's
    data; ODPC complaints);
  - the Computer Misuse and Cybercrimes Act, 2018;
  - the Copyright Act (Cap. 130);
  - the Children Act, 2022.
- It must describe what the site **actually** does. If any of the following
  changes, update the Terms in the same change. (The page shows no
  "Last updated" date; the user had it removed on 2026-12-29.)
  - the Contact form opens the user's email app;
  - the Booking form sends nothing, and Donate shows bank details only;
  - there are no online payments;
  - GA4 runs only if enabled;
  - fonts and icons are self-hosted, with no third-party font services
    (since 2026-12-29).
- It is the **single** set of terms for the organization (merged 2026-12-29).
  It already includes every clause of the old site's terms at
  sambasports.org/terms-and-conditions: continued use means you accept, and the terms work together with the privacy sections;
  general information only, which may change without notice; no warranty; use at your own risk;
  design and layout are covered by copyright; others' trademarks are acknowledged; unauthorised use
  may lead to damages or be a criminal offence; links are not endorsements. It also
  notes the earlier name SambaSports Youth Agenda and the P.O. Box. If the old site is
  still live, its terms page should redirect to `/terms`.
- `/privacy-policy` (`src/pages/PrivacyPolicy.jsx`, added 2026-12-29) is the old
  site's privacy policy copied **word for word**, at the user's request, with the
  original effective date of 17/12/2018. Parts of it describe things this site doesn't do,
  such as promotional emails, market research, fax and traffic-log cookies. So a note at
  the top, and a line in Terms section 6, say the Terms apply where the two differ. Keep
  that note while the wording is unchanged. It's linked next to Terms in the footer
  copyright bar.
- It hasn't been reviewed by a Kenyan advocate, so recommend one before
  relying on it. The organization must also confirm the photo-consent
  statement (section 5).

## Donations & social links (added 2026-12-28)

- **Bank details**: the organization's donation account is in
  `src/data/bankDetails.js` (Equity Bank, account name SAMBASPORTS YOUTH
  AGENDA CBO, KES). The name was first set as "... CENTER"; the user
  corrected it to "CBO" on 2026-12-30. Change these only on the
  organization's instruction, and only in that file.
- `src/components/BankDetails.jsx` renders them, with copy buttons. It sits
  in **every "support us" section**: the Donate page, the About CTA, the
  Events "Want to Participate or Sponsor?" box and the Programs CTA. If you
  add a new support/donate section, put `<BankDetails />` in it too.
- The Donate page's old amount form ($10/$20/$30, "Donate Now") was removed.
  It sent nothing and looked like a payment. Don't bring back a payment-style
  form unless a real payment flow exists, and update the Terms if one does.
- **X (Twitter)**: https://x.com/samba4youth. **YouTube**:
  https://www.youtube.com/@sambasportsyouthagenda (`YOUTUBE_URL`).
- **Facebook**: https://www.facebook.com/YouthSambaSports. Social URLs live in
  `src/data/social.js` (Footer icons, `FacebookCta`). `FacebookCta` is a
  plain outbound link banner on Contact and Events. It's deliberately **not**
  an embedded Facebook widget, which would load Facebook scripts and cookies
  and need CSP and Terms changes. The footer's LinkedIn icon was removed
  because it had no URL. Re-add it to `SOCIAL_LINKS` once there is one.

## Get Involved (added 2026-12-28)

- `/get-involved` (`src/pages/GetInvolved.jsx`) is a hub with seven ways
  to help, plus a "Give Financially" card linking to `/donate`. Each way has
  its own request form at `/get-involved/<slug>`
  (`src/pages/GetInvolvedForm.jsx`). The ways and their questions are in
  `src/data/involvement.js`. To add a way, add it there, then add it to
  `sitemap.xml` and `llms.txt`.
- The "Get Involved" buttons on About, Programs and Events link here.
- **There is no backend.** Like Contact, submitting opens the visitor's email
  app with the request filled in (to `info@sambasportsyouth.org`). The
  confirmation must keep saying that the request is reviewed, and a
  follow-up email sent, **once they press Send**. It must never claim the
  site submitted anything. It also offers a "copy request" fallback.
- To make submission one-click, add a form service or backend (for example
  Formspree, or the portal's Supabase). Then add its origin to
  `connect-src` in `vercel.json`, change the confirmation wording, and
  update Terms section 6.
- "Join a Program" asks for parent/guardian permission for under-18s, as the
  Data Protection Act, 2019 requires. Keep it.

## Testimonials (updated 2026-12-28)

- `src/data/testimonials.js` holds the four testimonials (Joe Smith, Hon.
  Athman Mwamwiri, Nasiphi Nas Kafu, Lucy Ndemo), word for word from the old
  site's "What They Say...". `TestimonialItems` renders them for both Home
  and `/testimonial`.
- Photos are the ones the old site used for each person, cropped to 256×256
  around the face: `public/img/testimonial-<name>.jpg`.
- Lucy Ndemo's quote is partly Swahili. That part carries `lang="sw"`.

## YouTube videos (added 2026-12-28)

- `src/components/YouTubeEmbed.jsx` is a click-to-play player. It shows the
  thumbnail and loads `youtube-nocookie.com` only when someone presses play.
  Use it for every video. Never paste a raw YouTube iframe.
- Every video comes from the org's channel and was picked by its title:
  - About, "How Our Journey Began": "The thinking behind the formation of
    SambaSports Youth Agenda programs".
  - Each event gallery: a video in `events.js` (`video`) from the same year
    as the photos.
- Don't write event copy that a video or the org can't back up. (The old
  Sports page once showed made-up events playing an unrelated stock video;
  that page is now a ComingSoon placeholder.)
- `vercel.json` CSP has `frame-src https://www.youtube-nocookie.com
  https://www.google.com`. Before that, the deployed site blocked the
  Contact page's Google Map too. Terms section 6 mentions both.

## Blog (added 2026-12-28)

- `/blog` (`src/pages/Blog.jsx`) lists 114 posts, 12 per page (`?page=`),
  with the newest shown large on page 1. The search box and year filter
  were removed at the user's request (2026-12-28); don't add them back. `/blog/:slug`
  (`src/pages/BlogPost.jsx`) shows a whole post; it's the "Read More"
  target. An unknown slug renders `NotFound`.
- The posts were imported once from the old WordPress site
  (`www.sambasports.org/wp-json/wp/v2/posts`). The default "Hello world!"
  post was left out. Slugs match the old site's, except that "hello-world"
  became `welcome-to-samba-sports` and "2419" got a slug from its title.
- `src/data/blog/index.js` holds the list, newest first. Each post body is
  in `src/data/blog/posts/<slug>.js` and loads on demand. Both are
  generated files, so edit a post's text there directly.
- The HTML was cleaned on import. Only p, h2-h4, lists, strong/em, a, br,
  blockquote, figure/figcaption, img and sup are kept, with no classes,
  styles or scripts. Links to other old-site posts point to `/blog/<slug>`.
  Facebook hashtag links became plain text. `BlogPost` renders the HTML with
  `dangerouslySetInnerHTML`, so any new post HTML must be just as clean.
- Photos are in `public/img/blog/<slug>/`:
  - `cover.jpg`, max 1200px wide;
  - `cover-sm.jpg`, 640px, for the list cards;
  - `NN.jpg`, max 1000px.
  Quality is 0.78 and EXIF rotation is applied. Most old images had no alt
  text, so those read "Photo N from the story “title”". Write specific alt
  text when you edit a post.
- Covers are never cropped on the post page, because many are portraits.
- All posts are in `sitemap.xml`, each with its WordPress "modified" date
  as `<lastmod>`.
- **Stories of Change** (added 2026-12-28): twelve stories typed in from
  `public/img1/Stories/reviewed website stories.docx`, in
  `src/data/stories.js`. Page 1 of `/blog` shows them as cards **below** the "News From the Field"
  list (the user wants the news first)
  (`src/components/StoryCard.jsx`, anchor `#stories-of-change`). Each one has
  its own page at `/stories/<slug>` (`src/pages/Story.jsx`), with a hero,
  numbered subheadings, a pull quote, "At a Glance" figures and partners.
  - The story text is the document's own; only the subheadings were added.
    Pull quotes and figures must come from the story itself.
  - The document has no dates or photos, so none are shown. Don't invent them.
  - Never link or serve the .docx itself.
  - The document's other eleven stories were already old blog posts, so they
    were not added again.
- The newest post, "Dr. Abdul Mwasera: Colouring the World of Young People
  Through Sports!" (2026-12-30), is the first written for this site, not
  imported. Its 16 photos and cover come from `public/img1/Dr/` (47 supplied;
  near-duplicates left out), in `public/img/blog/<slug>/`. The kits and watermark
  spell the name "Mwasserah"; the post text keeps the organisation's "Mwasera".
- One post ("NGOs and residents launch campaign to save Diani Beach...")
  reproduces a The Star newspaper article, as the old site did.

## Publications & Home hero (added 2026-12-30)

- `src/data/publications.js` lists four documents the organisation supplied
  (PDFs in `public/img1/Reports/New/`, never served):
  1. Newsletter – Home of Wellness and Mentorship (20 pages)
  2. Updated July News – Global Evidence That Sports for Peace Works (32)
  3. Diani Beach Zero Plastic Festival 2027 (concept note, 12, landscape)
  4. Samba Quarterly Edition – Mr. & Mrs. Samba 2027 (52)

  The titles are the user's exact wording; don't change them. Summaries and
  contents come from the documents. Contents page numbers are PDF page
  numbers, checked against each page's text (the printed numbers in the
  newsletter's own contents list don't match).
- **Home hero**: the old "Coloring The World Of Young People" and "Agency For
  Change" slides were replaced by one slide per publication with
  `hero: true` (the first three). The Samba Quarterly is `hero: false` on
  purpose; keep it off the Home page. Each slide shows the cover as a tilted
  document over a blurred copy of itself, with "Read More" to the reader.
  The first slide's title is the page's only `<h1>`.
- **Blog**: page 1 has a "Newsletters & Publications" band (`#publications`)
  between the news list and Stories of Change, with a card per document.
- **Reader**: `/publications/<slug>` (`src/pages/Publication.jsx`), built
  like the Strategic Plan reader: page images, contents jump list, `?page=N`,
  no download, right-click off. Pages are
  `public/publications/<slug>/page-NN.jpg` (pdf.js in a browser canvas, 1100px
  wide or 1430px for landscape, JPEG q 0.72). Covers are
  `public/img/publications/<slug>-cover.webp` plus a half-size copy.
- To add a document: render its pages the same way, add an entry (with
  real `pages`, `pageWidth`/`pageHeight`, cover sizes, alt text and
  contents), then add the route to `sitemap.xml` and `llms.txt`. If a
  document is revised, render it under a new folder name or file names,
  because `/publications/*.jpg` is cached for 7 days.

## Gender & Special Programs (added 2026-12-30)

- `/departments/gender-special-programs` is a real, indexable page with one
  section per project, in this order: **EmProtect+** (`#emprotect`, child
  protection, Mombasa, with Terre des Hommes Netherlands) and **Sport Coach+**
  (`#sport-coach-plus`, mental health through sport, Kakuma and Nairobi,
  funded by the Olympic Refuge Foundation).
- All the content is in `src/data/genderPrograms.js` (`GENDER_PROJECTS`). The
  text is the organisation's own write-up, word for word. Only obvious typos were fixed,
  and each fix is noted inline: "Centre Fro" became "Centre for", "MHPPS" became "MHPSS",
  and "Mohamed Meachausa, ED" became Mohamed Mwachausa, Executive Director, as in
  `team.js`. Stat cards and short labels are layout only.
  Don't add figures or claims the write-up doesn't contain.
- Every block on the page (context, milestones, outcomes, partners, video,
  next phase, vision, contact) renders only when the project has that data.
  To add a project, add an entry with the fields it has. Don't fill gaps with
  invented copy.
- Sport Coach+'s partners (ORF, Kenya Red Cross, NOCK, CHJS, the MHPSS Hub) are
  listed on this page only. They were **not** added to `src/data/partners.js`;
  that list changes only on the organisation's word.
- Photos: `public/img/programs/<slug>/NN.jpg` (1600px, q 0.8) and `NN-sm.jpg`
  (640px), plus `hero.jpg` and `hero-800.jpg`. They come from `public/img1/EmProtect+/`
  (44 of 51) and `public/img1/Sport Coach+ Project/` (34 of 42). Near-duplicates were
  left out, and the hero photo is not repeated in the gallery. The gallery
  shows 12 photos, then "Show all", and uses the shared
  `src/components/PhotoLightbox.jsx`, which the event galleries also use.
- **Video**: `public/video/sport-coach-plus-training.mp4` is the organisation's
  file, copied **unchanged** (848×478, 2:37, 33.6 MB; H.264, with the index at
  the front, so it streams). The user asked for it in high quality. 848×478 is
  the file's full resolution, because WhatsApp compressed it, so don't
  re-encode or upscale it. If a higher-resolution original turns up, replace the
  file under a new name. It's a native `<video>` with `preload="none"` and a
  poster, so nothing downloads until play. `/video/` has a 7-day cache header.

## Shared Futures project (added 2027-01-02)

- `/projects/shared-futures` is a real, indexable page (in `sitemap.xml` and `llms.txt`).
  All its content is in `src/data/sharedFutures.js`: the organisation's write-up, word for
  word. The two small fixes and the one merged repeat are noted at the top of that file.
  Don't add figures or claims it doesn't contain.
- It uses the shared `src/components/ProjectSection.jsx`, which the Gender & Special Programs
  page also uses. Optional fields added for it:
  - `milestoneGroups`: cards grouped under h4 headings; each milestone has a `group`;
  - an activity `title`;
  - milestone `prefix`;
  - `related`: cards linking to earlier blog posts about the project.
  Partner `role` and `context.answer` are now optional too. Every block still renders only
  when the data exists.
- Photos: `public/img/programs/shared-futures/` (hero plus 38). They were picked only from the
  photos added to `img1/Shared Futures/` on 2027-01-02, with near-duplicates dropped. A
  microwave and a sewing-machine handover shot were left out because they're already on the
  transition page (y33, y34).
- The project's partners (Cordaid and others) were **not** added to `partners.js`.
- The transition page's 2026 milestone quotes "145 Maskani youth engaged" (2026 only). The
  project page's 475 is the project total. Both are the organisation's own figures.

## New Year message, 2026 → 2027 (TEMPORARY, added 2027-01-02)

- The ED's "Diani Mega Fest: Playing for Hope, Love and Social Cohesion"
  message, shown as a popup plus a page at `/transition-2026-2027`. It is
  meant to be temporary: it **expires on 2027-05-02**, four months after it
  was posted (`TRANSITION_EXPIRES` in `src/lib/transition.js`). From then on
  the popup stops and the page renders NotFound, with no deploy needed.
- There are **two ED write-ups**: "Diani Mega Fest: Playing for Hope…" and
  the longer "From Play to Purpose: Celebrating a Year of Impact…", which
  covers the 2026 milestones, the 2027 election-year peace message and a call
  to action. The page **merges them word for word without repeating**
  anything: where they overlap, write-up 1's wording is used once. The
  skipped overlaps and the few typo fixes are listed at the top of the data
  file. The milestone stat chips only quote figures from that milestone's own text.
- Photos: 14 Fun Day photos (`01`–`14`) plus 44 year photos (`y01`–`y44`,
  "More Moments From Our Work"). All were picked from the same folder, with
  duplicates dropped by image fingerprint and photos already in the EmProtect+
  gallery left out. The year photos aren't dated on the page, because some
  (e.g. a 2025 pageant banner) may not be from 2026.
- Text in `src/data/transition.js` (user's rule, updated 2027-01-02): the
  **page carries the ED's write-ups word for word**, in order. Only the
  all-caps title is set in title case; card titles, chips and the fact row
  are layout labels. The **popup is a short paraphrased summary** (`popup`).
  It opens with "Happy New Year!" beside the logo, with no organisation name
  shown, and lists several things that happened, not just the Fun Day. It uses
  only facts from the write-up (30/31 Dec 2026, Ukunda Show Grounds, about
  300 young people, organised by the Network of Diani Zone Churches with
  Kwale County Government and local business support). Photos: `public/img/transition-2027/` (14 plus hero), from
  `img1/2026 - 2027 Transition`.
- The popup (`src/components/TransitionMessage.jsx`, lazy-loaded from
  `Layout.jsx`) is a **modal** in the middle of the screen, rendered into
  `document.body` over a blurred backdrop (updated 2027-01-02 at the user's
  request). While it's open the page can't scroll and `#root` is `inert`;
  the visitor must press X (or Esc) or Read More. It arrives like a chat
  message, with "typing" dots first.
- **When it shows** (user's rule): only when a visit starts at `/` (someone
  types the domain), once per visit. After it's closed or read, it doesn't
  return while they browse. It shows again on their next visit, meaning a
  fresh load of `/`. A visit that starts on any other page never shows it.
  This lives in memory only (`transitionPopupDue` in `src/lib/transition.js`).
  Nothing is stored in the browser, so the Terms need no mention of it.
- The page is `noindex` and deliberately **not** in `sitemap.xml` or
  `llms.txt`. To remove the feature fully after it expires, follow the list
  in `src/lib/transition.js` and delete the "New Year message" block in
  `theme.css`.

## Partners (added 2026-12-29)

- `src/data/partners.js` holds the organization's own partner list (supplied
  2026-12-29), in nine groups in their order: Government, Commissions &
  Authorities, UN Bodies, International Partners, Corporates, National and
  Local Civil Society, Media, and Creatives & Arts. Add or remove partners
  only there, and only on the organization's word.
- **Networks & Affiliations** (added 2026-12-30): a section on `/partners`, fed by
  `src/data/affiliations.js`, that lists bodies SambaSports **belongs to**. These are
  not partners: the IGAD civil society network, the psychosocial pillar of the Kwale
  County Action Plan against Violent Extremism, the County Law Enforcement Pillar,
  the Kwale Main Prison discharge board, and a youth peacebuilding consortium in
  Tanzania and Mozambique. Every item comes from the Strategic Plan and links to its
  page there. **Registration bodies aren't listed yet**: no document on file says
  where the organisation is registered. Add them only from the organisation.
- `/partners` (`src/pages/Partners.jsx`) lists every group, with jump links,
  and ends with a "Partner With Us" link to `/get-involved/partner`. It is no longer
  a ComingSoon placeholder, so it is in `sitemap.xml` and `llms.txt`.
- Home "Our Partners" (renamed from "Key Partners & Funders", 2026-12-29) is
  an Owl logo slider (`.logo-slider`) of **every** partner, ungrouped:
  - each card shows the logo and the organisation's name;
  - at most 5 cards are visible at once (5/4/3/2 by width), and it autoplays
    (stops for reduced motion and pauses on hover);
  - the order is `SLIDER_PARTNERS` in `partners.js`. Groups appear only on
    `/partners`.
  The old carousel showed Amkeni Foundation, UNICEF and USAID, which aren't on
  the organisation's list, so don't bring them back.
- **Logos**: `public/img/partners/<slug>.webp`, with whitespace trimmed and a
  maximum size of 480×240. The map with dimensions is `src/data/partnerLogos.js`.
  The slug comes from `partnerSlug(name)`.
  - They were taken from each organisation's own website or its Wikipedia
    article, and every one was checked by eye.
  - The seven national government offices (County Governments, County
    Commissioners, NGAO, County Director of Education and the three State
    Departments) share `coat-of-arms-of-kenya.webp`, which they use officially.
  - `PartnerBadge` shows the logo, or a monogram when no logo is on file. Never
    put another organisation's logo in place of a missing one.

## SEO / technical hygiene — required for every page

Every routed page (`src/pages/**`) must render a `<Seo>`
(`src/components/Seo.jsx`, backed by `react-helmet-async`) with a **unique**
`title`, `description`, and `path`. Pages that only exist as a thin
"coming soon" placeholder go through `ComingSoon`, which sets `noindex`
centrally — don't index near-duplicate placeholder pages.

- Exactly **one `<h1>` per page**. Section headings below the page-header
  h1 must be `<h2>` (or lower), not a second `<h1>`. This was a real,
  repeated bug in the original template — check for it whenever you add or
  restructure a page.
- `public/sitemap.xml` lists only real, indexable pages (not `noindex`
  placeholders) — keep it in sync when routes change. Each `<url>` carries a
  real `<lastmod>` sourced from that page's actual last content-changing
  commit (`git log -1 --format=%cd --date=short -- src/pages/X.jsx`) — never
  a fabricated/blanket date; Google discounts the signal once it catches a
  site doing that.
- `public/robots.txt` points at the sitemap; `public/llms.txt` gives LLM
  crawlers a plain-text summary of the org and key pages — update both
  when the page set changes meaningfully.
- **Analytics (GA4, added 2026-09-21)**: `src/components/Analytics.jsx` +
  `src/lib/analytics.js`, wired into `src/components/Layout.jsx`. Fully
  gated on `REACT_APP_GA_MEASUREMENT_ID` (`.env`) — renders/tracks nothing
  until that's set to a real `G-XXXXXXXXXX` ID from a GA4 property (none
  exists yet as of this writing). GA4's own auto-pageview is turned off
  (`send_page_view: false`); `pageview()` fires on every route change
  instead (via `Layout.jsx`'s existing location-effect pattern), since this
  is a client-routed SPA and GA4's auto-pageview only sees the initial load.
- **CSP (`vercel.json`, added 2026-09-21)**: headers-only config (no
  `builds`/`routes`, so Vercel's zero-config CRA detection still applies).
  Covers exactly this site's actual external origins: GA4
  (`googletagmanager`/`google-analytics`), YouTube (nocookie) and the
  Google Maps embed. Fonts and icons are self-hosted, so `style-src` and
  `font-src` are `'self'` only. Don't add a CDN stylesheet or font back.
  It also sets `Cache-Control`:
  - `/static/` and `/fonts/`: one year, immutable (their file names are
    versioned or hashed);
  - `/img/`, the Strategic Plan page images, `/publications/` pages and `/video/`: 7 days. **When you replace
    an image, give it a new file name**, or some visitors will see the old
    one for up to a week.
  `'unsafe-inline'` is required in both `script-src` (the GA4 inline config
  snippet) and `style-src` (this app's extensive `style={{}}` inline
  styles) — don't drop it without replacing both with a nonce-based
  approach. If Phase 8 of the portal's roadmap (ssytportal/ROADMAP-portal.md)
  ever has this site call Supabase directly, add that project's URL to
  `connect-src` here.
- `public/manifest.json` and `public/index.html` must never regress to CRA
  defaults ("React App", the default blue React atom favicon/logo, a
  generic description). The favicon/`logo192.png`/`logo512.png` are cropped
  from the real SambaSports emblem in `public/img/sambasports-logo.jpg`.
- `public/index.html` intentionally has **no static `<meta
  name="description">`** — every real route supplies its own via `<Seo>`,
  and `react-helmet-async` doesn't clean up/adopt tags it didn't render
  itself, so a static one there would just duplicate. If you add any other
  site-wide `<head>` tag, prefer putting it in `Seo.jsx`'s defaults over
  `index.html`, for the same reason.
- `og:image`/`twitter:image` default to `public/img/og-image.jpg` (1200×630,
  a real photo of the SambaSports HQ).
- **Structured data (JSON-LD, updated 2026-12-29)**: the nodes are built in
  `src/lib/structuredData.js`. `Seo` combines them into **one** `@graph`
  script per page, and escapes `<`.
  - Home: `ORGANIZATION` (`NGO` type, with `@id` `/#organization`; `sameAs`
    comes from `SOCIAL_LINKS`) and `WEBSITE`. There's no `SearchAction`,
    because the site has no search page.
  - Every indexable inner page gets a `BreadcrumbList` automatically ("Home >
    title"). Pages with a deeper visible trail pass `breadcrumbs`: blog
    post, story, event gallery, Get Involved form and Strategic Plan. Do the
    same for any new nested page.
  - Blog posts are `BlogPosting` and stories are `Article`, with `ORG_REF` as
    author and publisher.
  - noindex pages get no JSON-LD.
  - Never mark up what the site can't back up. That rules out:
    - `Event`, since the events have no dates on the site and Google requires
      `startDate`;
    - `VideoObject`, since we don't hold upload dates;
    - `FAQPage`, since there's no FAQ;
    - review or rating markup for testimonials (Google bans self-serving
      reviews).
    Add these only once the real data exists. Test changes with Google's Rich
    Results Test.
- `GENERATE_SOURCEMAP=false` is set via `.env` — don't remove it; production
  builds should not ship source maps.
- All images need real, specific `alt` text (not filenames, not empty).
  `loading="lazy"` on everything below the fold (see the performance
  section below for why).

## Performance — don't regress these

This site went through a real performance pass; the choices below are
deliberate, not accidental, and undoing them silently would reintroduce
problems that were fixed on purpose:

- jQuery, Bootstrap's JS and WOW.js are bundled via
  `src/vendor.js` / `src/vendor-setup/jquery.js` — imported once, not
  loaded as separate `<script>` tags in `index.html`. This keeps them out
  of the blocking-script chain that used to delay React's first render.
- Bundle audit (2026-12-29) cut the main chunk from 152.7 KB to 125.6 KB
  gzipped:
  - `vendor.js` imports only the two Bootstrap plugins the markup uses,
    Collapse (navbar toggler) and Carousel (Home hero), and exposes them as
    `window.bootstrap`. Popper and the other plugins aren't shipped. If you
    add markup using another plugin (dropdown, modal, tooltip…), import it
    there too.
  - Owl Carousel is imported by `src/hooks/useOwlCarousel.js`, so it loads
    only with pages that have a carousel. Don't move it back to `vendor.js`.
  - `src/components/RouteErrorBoundary.jsx` wraps the routed `<Outlet>` in
    `Layout.jsx` (keyed by pathname). A failed chunk download or a render
    error shows a reload message while the header and footer stay.
- WOW.js's live-DOM-watching breaks once bundled (see the comment in
  `src/components/Layout.jsx`'s `RouteWowSync`) — new lazily-loaded route
  content needs `.sync()`, which `RouteWowSync` already handles. Don't
  call `new window.WOW().init()` anywhere else.
- Routes are code-split with `React.lazy` in `src/App.js`. Add new routes
  the same way (`const X = lazy(() => import(...))`), not as static
  imports. **Exception: Home** is imported directly (2026-12-29). It's the
  landing page, and a lazy chunk added a second round trip before the hero
  (the LCP element) could render. Owl Carousel loads on demand inside
  `useOwlCarousel`, so it stays out of the main bundle.
- **Page speed pass (2026-12-29, from a PageSpeed report the user supplied)**:
  - **CSS is bundled.** Every stylesheet is in `src/styles/` and imported
    from `src/index.js`, in cascade order: `fonts.css`,
    `vendor/fontawesome.css`, `vendor/animate.min.css`,
    `vendor/owl.carousel.min.css`, `bootstrap.min.css`, `style.css`,
    `theme.css`. The build ships one minified, hashed stylesheet. Don't add
    `<link rel="stylesheet">` tags to `index.html`.
  - **CSS is inlined.** `npm run build` is `react-scripts build && node
    scripts/inline-css.js`. The second step swaps the CSS `<link>` in
    `build/index.html` for an inline `<style>`, so there's no
    render-blocking CSS request. It needs `style-src 'unsafe-inline'`, which
    the CSP already allows. Keep the build script as it is; Vercel runs it.
  - css-loader would treat a root-relative `url(/...)` in those files as a
    module and fail the build. Write `/* webpackIgnore: true */ url(/...)` for
    files in `public/`, as `fonts.css` does.
  - **Fonts are self-hosted.** Inter (v21) and Saira (v23) are variable latin
    and latin-ext woff2 files in `public/fonts/`, with `font-display: swap`.
    `index.html` preloads the two latin files. If you change a font
    version, rename the files and update both `fonts.css` and the preloads.
  - **Icons are trimmed and subset.** `src/styles/vendor/fontawesome.css`
    and `public/fonts/fontawesome/*.woff2` are **generated** by `npm run
    icons` (`scripts/build-icons.js`, from the pinned
    `@fortawesome/fontawesome-free@5.10.0` devDependency). They hold only the
    icons used in `src/`. **After adding or removing an `fa-*` icon, run
    `npm run icons`**, or the new icon renders blank. The script stops with
    an error if a name isn't a real FA 5.10 icon.
  - **Hero (LCP) image.** It's the first hero publication's cover,
    `img/publications/newsletter-home-of-wellness-and-mentorship-cover.webp`,
    with `fetchPriority="high"`, preloaded on `/` only by the inline
    script in `index.html`. If the first `hero: true` publication changes,
    change that URL too.
  - **Images are WebP** where it saves weight: logo, heroes and the Who We
    Are photos. Those also carry `srcSet`/`sizes` with smaller copies
    (`-200`, `-380`, `-560` suffixes).
  - **Avatars have two sizes.** Every person photo has a 128px copy,
    `<name>-128.jpg`, next to the 256px original. `avatarSrcSet()` in
    `TeamMemberCard.jsx` builds the srcset. **When you add a person, make the
    -128 copy too.** The old JPEGs stay in `public/img/` because other places
    (`og-image`, structured data) may still point at them.
  - The page content sits in `<main id="main-content">` (`Layout.jsx`).
  - `/.well-known/ard.json` is an Agentic Resource Discovery manifest for
    Lighthouse's Agentic Browsing check. It lists only `llms.txt`; the site
    has no API or agent tools, so don't list any. Its one "Low" note (the
    `text/plain` type isn't an agent type) is expected.
  - Lighthouse may still flag heading order on Home. WOW.js hides the
    section h2 until you scroll, so the audit sees h1 → h3. Real visitors
    see the correct order.
  - Outline buttons (`.btn-outline-danger`) use `--primary-red-dark` for
    text and border, to pass contrast. So do the section "eyebrow" pills
    (`rounded-pill bg-secondary text-danger`), via a rule in `theme.css`.
  - Testimonial names are `<h3 className="h5">`. The `style.css` rules
    target `.testimonial-text h3`.
  - `useOwlCarousel` builds Owl's arrows as plain buttons
    (`navElement`), not `role="presentation"`. It also gives any arrow
    without text an aria-label.
  - **Not done yet (awaiting the user's decision):** the body text grey
    (`#787878`, 4.4:1 on white) is just under the WCAG AA 4.5:1 minimum. It
    causes most of the remaining contrast warnings on inner pages.
- Images are compressed and given explicit dimensions (`width`/`height` or
  `aspectRatio` in `style`) to avoid layout shift — do this for any new
  image you add, using `sips`/Pillow to resize/compress before committing.
  (On Windows without either, drawing the image to a browser canvas through
  Playwright and exporting it as JPEG works fine.)
- `public/img1/` holds the organization's raw, full-size photo library
  (about 156 MB, in folders such as `TEAM/` and `SDGs miniolympics/`). It's
  source material: **never reference `/img1/...` from JSX.** Resize and
  compress the photo you need, then save it into `public/img/` with a
  descriptive kebab-case name. For example, the Home "Who We Are" photos are
  `sdgs-mini-olympics-young-goalkeeper.jpg` (from
  `img1/SDGs miniolympics/IMG_20260516_145319_359.jpg`) and
  `mohamed-mwachausa-award.jpg` (from `img1/TEAM/Mwachausa Mohamed.jpg`).
  Everything under `public/` is copied into the build and deployed, so
  `img1/` should not ship. Keep it outside `public/`, or out of the deploy.
- Home "Who We Are" image stack: the main photo is portrait in a wide,
  fixed-height frame, so its crop is anchored with `objectPosition: 'center
  top'`. The corner badge is resized at <576px and at 992-1199px
  (`style.css`) so it doesn't cover the goalkeeper's face. If you swap either
  photo, re-check the section at 360, 576, 768, 1024 and 1366px.
- `src/styles/bootstrap.min.css` is PurgeCSS'd against actual usage. If you
  introduce a new Bootstrap class that isn't already used anywhere in
  `src/`, it may get purged out — re-run PurgeCSS (see git history /
  `recolor.py`-style scripts in past sessions for the config) after adding
  genuinely new Bootstrap classes, or check the class actually renders.

## Responsiveness

- **Phone type scale** (added 2026-12-29): the user found phone text too big
  and named ilri.org's phone sizes as the model. **Desktop sizes were
  approved, so don't change them.** The overrides are one
  `@media (max-width: 767.98px)` block at the end of `theme.css`, covering
  `display-*`, `.about-title`/`.section-title`, h4/h5, `fs-4`/`fs-5` and a
  few custom titles. That gives page titles of about 28px, section headings
  about 24-26px, intro text 17px and body text 16px. Put any new phone-only
  size there, and keep it out of desktop rules.

- No horizontal overflow at any breakpoint (checked at 360/576/768/1024px)
  — verify this whenever you touch layout, especially anything with a
  fixed pixel width.
- Any container that's supposed to be a responsive grid must use real
  Bootstrap `row`/`col-*` classes (or intentional CSS Grid with media
  queries) — not a bare custom `<div className="whatever-grid">` with no
  matching CSS. Several pages had exactly this bug (rendered as an
  accidental single column at every screen size, including desktop) —
  check that a "grid" class actually has grid CSS before trusting it.
- The fixed navbar is ~123px tall on mobile; anything meant to sit "under"
  it (like the hero caption) needs to account for that or it'll render
  clipped behind the navbar.

## Testing changes

- After any non-trivial change: `npm run build` must compile clean, and a
  quick headless-browser sweep (Playwright) of the changed routes should
  show zero console errors / failed requests. This project doesn't have
  an automated test suite beyond CRA's default — manual verification via a
  real build + browser check is the actual safety net, so don't skip it.
