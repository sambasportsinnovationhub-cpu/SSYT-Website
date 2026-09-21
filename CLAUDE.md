# SambaSports Youth Trust website — standing project rules

This file exists because the site has repeatedly needed real fixes, not just
feature work. Anyone (human or Claude) picking up this repo should read this
first and hold new work to these standards by default, without being asked
again.

## Brand & design

- **Colors**: red is the dominant brand color (`--primary-red: #E63946`,
  `--primary-red-dark: #C1121F` in `public/css/style.css`), paired with cream
  (`--cream`, `--cream-deep`) and shades of white as the neutral/background
  palette. The former dark-green scheme is gone; the "dark surface" anchor
  color (navbar, footer, page-header overlays, dark gradient cards) is now a
  deep wine (`--dark-surface: #2A0E12`). Bootstrap's own `--bs-danger` /
  `.text-danger` / `.btn-danger` etc. are patched in `public/css/bootstrap.min.css`
  to match `--primary-red` exactly — don't reintroduce Bootstrap's stock
  `#dc3545` red anywhere, and don't reintroduce green as a dominant surface
  color. `public/css/theme.css` documents the small set of custom classes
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
  Events, Contact (`src/components/Header.jsx`). Don't reintroduce
  megamenu-style dropdowns there.
- Department pages, project pages, Team, Testimonial, and Partners have no
  nav-bar presence by design. They're reachable via `src/components/Footer.jsx`
  (Quick Links / Departments / Our Projects columns) and via `/programs`
  (`src/pages/Programs.jsx`), which is a real hub page linking to all of
  them. If you add a new department/project/page route, add it to the
  Footer's link lists and, if appropriate, to Programs.jsx — don't let a
  route become orphaned (unreachable from any in-app link).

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
  Covers exactly this site's actual external origins: Google Fonts,
  Font Awesome (cdnjs), and GA4 (`googletagmanager`/`google-analytics`).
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
  a real photo of the SambaSports HQ). Structured data (`NGO` schema, which
  is what Google recommends for a non-profit and still carries the
  address/phone fields that power local-search/"local business" style
  results) lives on the Home page in `src/pages/Home.jsx`.
- `GENERATE_SOURCEMAP=false` is set via `.env` — don't remove it; production
  builds should not ship source maps.
- All images need real, specific `alt` text (not filenames, not empty).
  `loading="lazy"` on everything below the fold (see the performance
  section below for why).

## Performance — don't regress these

This site went through a real performance pass; the choices below are
deliberate, not accidental, and undoing them silently would reintroduce
problems that were fixed on purpose:

- jQuery, Bootstrap's JS, WOW.js, and Owl Carousel are bundled via
  `src/vendor.js` / `src/vendor-setup/jquery.js` — imported once, not
  loaded as separate `<script>` tags in `index.html`. This keeps them out
  of the blocking-script chain that used to delay React's first render.
- WOW.js's live-DOM-watching breaks once bundled (see the comment in
  `src/components/Layout.jsx`'s `RouteWowSync`) — new lazily-loaded route
  content needs `.sync()`, which `RouteWowSync` already handles. Don't
  call `new window.WOW().init()` anywhere else.
- Routes are code-split with `React.lazy` in `src/App.js`. Add new routes
  the same way (`const X = lazy(() => import(...))`), not as static
  imports.
- Images are compressed and given explicit dimensions (`width`/`height` or
  `aspectRatio` in `style`) to avoid layout shift — do this for any new
  image you add, using `sips`/Pillow to resize/compress before committing.
- `public/css/bootstrap.min.css` is PurgeCSS'd against actual usage. If you
  introduce a new Bootstrap class that isn't already used anywhere in
  `src/`, it may get purged out — re-run PurgeCSS (see git history /
  `recolor.py`-style scripts in past sessions for the config) after adding
  genuinely new Bootstrap classes, or check the class actually renders.

## Responsiveness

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
