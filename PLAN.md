# PLAN — Mara Vestergaard, photography portfolio

## Goal and users
A portfolio for a Copenhagen photographer: intro, four project series with their
own pages, a short about section and contact links. Visitors are art directors,
editors and buyers of prints, usually on a phone, often from Instagram.
"Working" means the pages load, each series opens and can be shared, and every
link and form behaves on a phone and a laptop.

## Scope
In scope: the home page, four project cards linking to series pages, about band,
contact links, enquiry and print-enquiry forms, mobile navigation, Open Graph and
structured data, reduced-motion support.
Out of scope for now: a CMS, print shop with checkout, analytics, dark mode,
per-image permalinks, a deployed form backend.

## Architecture
- Static HTML/CSS/JS, no build step — a portfolio should open instantly and host anywhere.
- `index.html`: semantic shell and JSON-LD (`Person` + `ImageObject`).
- `series/<slug>.html`: one shareable page per series with its own meta and OG image.
- `assets/js/content.js`: **all** copy, series, frames, links and form settings (the file to edit).
- `assets/js/app.js`: renders the home page; `assets/js/series.js`: renders a series page.
- `assets/js/enquiry.js`: shared validation; mailto by default, JSON POST when `contact.form.endpoint` is set.
- `assets/css/styles.css`: tokens first, then components, then series and form styles.
- Photographs in `assets/img/` as responsive WebP (640/1280) plus AVIF at the large size.
- Fonts self-hosted (`assets/fonts/`), no third-party requests.
- No secrets, no backend, no storage. Deploy = upload the folder (or connect a host).

## Risks and assumptions
- Free photo and generation services returned nothing usable, so real, freely
  licensed Wikimedia Commons photographs are used as stand-ins, with credits.
  Several are not from the places their captions name; replace before publishing.
- Persona, email, phone, social URLs and domain are fictional; replace before publishing.
- The form falls back to `mailto:` because no form endpoint is configured; set
  `contact.form.endpoint` to collect submissions without a mail client.
- The six Phase 1 SVG plates are no longer referenced but still on disk; deleting
  them needs approval.

## Phase 1: One-page portfolio
Goal: a finished, responsive page with real states and a working series viewer.

- [x] Tokens: lavender ground, deep violet ink, one accent, butter pop, Bricolage + Inter, fluid scale
- [x] Hero with intro, portrait plate, booking sticker and two calls to action
- [x] Grid of four projects with staggered rhythm, tags and hover reveal
- [x] Keyboard-accessible series viewer (Esc, arrows, backdrop, focus return)
- [x] About band with stats and portrait, contact links, footer
- [x] Loading shimmer, image error fallback, empty-gallery state, mobile menu
- [x] Checked at 360, 768 and 1280 px

Acceptance: opening `index.html` shows the full page; on a phone the menu opens,
cards stack, and tapping a card opens its series with visible title, year and location.

## Phase 2: Real work, real words
Goal: replace placeholders and add depth without changing the design.

- [x] Swap the six SVG plates for optimised WebP/AVIF photographs
- [x] Rewrite hero, about and project copy in the photographer's voice
- [x] Add per-series pages (title, 9 frames each, print enquiry)
- [x] Add an enquiry form with validation and a working mailto handler
- [x] Add Open Graph image and structured data (`Person` + `ImageObject`)
- [ ] Point contact links at the owner's real Instagram/Behance profiles
      (currently placeholder handles — no real accounts were supplied)
- [ ] Deliver enquiries without a mail client (set `contact.form.endpoint`)

Acceptance: each series has its own shareable URL with a title, nine credited
frames and a print enquiry; the home page carries an OG card with photo credits
and `Person`/`ImageObject` data; both forms validate and hand off to email.
Not yet met: the photographs are credited stand-ins rather than the
photographer's own work, the profiles are placeholders, and the six Phase 1 SVG
plates remain on disk because deleting them needs approval.

## Phase 3: Selling the work
Not started. Natural next steps: full-edit PDF download, per-image permalinks and
licensing pages, a print shop or Stripe checkout, a journal, and real form
delivery plus spam protection once a host and mailbox are chosen.
