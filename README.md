# Mara Vestergaard — photography portfolio

A static portfolio for a Copenhagen photographer: a one-page introduction, four
series, a short about section, contact links and enquiry forms. No build step,
no dependencies, no backend — open it or upload the folder.

## Run it

```
python3 -m http.server 3000
```

Then open <http://localhost:3000>. Opening `index.html` directly also works;
a local server keeps the `/series/...` pages on clean URLs.

## What is where

| Path | What it holds |
| --- | --- |
| `index.html` | Home page, meta tags and `Person` / `ImageObject` structured data |
| `series/*.html` | One page per series: title, statement, frames, print enquiry |
| `assets/js/content.js` | **All copy, series, frames, links and form settings** |
| `assets/js/app.js` | Renders the home page from `content.js` |
| `assets/js/series.js` | Renders a series page from `content.js` |
| `assets/js/enquiry.js` | Shared form validation and submit handler |
| `assets/css/styles.css` | Design tokens, then components, then series and form styles |
| `assets/img/` | Responsive WebP + AVIF photographs (640/1280 px, covers, hero, about, OG) |
| `assets/fonts/` | Self-hosted Bricolage Grotesque and Inter |

## Replacing the content

Everything visible lives in `assets/js/content.js`: name, hero copy, the four
series with their statements and frame captions, about text, contact details and
the footer note. Edit that file and reload.

A frame looks like this:

```js
{
  base: "assets/img/salt/salt-00",   // <base>-640.webp, <base>-1280.webp, <base>-1280.avif
  w: 1280, h: 960,                   // pixel size of the large file
  alt: "A dark basalt cliff rising out of the sea.",
  caption: "Eystfelli, Fugloy.",
  credit: "Eileen Sandá",
  licence: "CC BY-SA 3.0",
  source: "https://commons.wikimedia.org/wiki/File:...",
}
```

Drop your own exports into `assets/img/<series>/` with the same three suffixes
and change `base`, `w`, `h` and the caption. The footer and series credits are
generated from `credit`, `licence` and `source`, so update those too.

## The enquiry form

By default there is no backend: submitting validates the fields, then opens the
visitor's mail app with the message, subject and series already filled in. That
works on any static host.

To collect submissions instead, set `contact.form.endpoint` in `content.js` to a
form URL (Formspree, Netlify Forms, a Cloudflare Worker, your own API). The form
then POSTs JSON — `{ name, email, kind, message, series, subject }` — and reports
success or failure in place.

## Photographs

The images are real, freely licensed photographs from Wikimedia Commons used as
placeholders: [`CREDITS.md`](CREDITS.md) and the site footer list every original
photographer and licence. They are **not** the photographer's own work and several
were not taken in the places the captions describe — replace `assets/img` and the
credits before publishing this as a real portfolio.

The six Phase 1 SVG illustrations (`assets/art/hero-coast.svg`,
`work-salt.svg`, `work-night.svg`, `work-field.svg`, `work-room.svg`,
`about-portrait.svg`) are no longer referenced and can be deleted; only
`assets/art/favicon.svg` is still used.

## Deploying

Upload the folder to any static host, or connect the repository to Vercel,
Netlify or Cloudflare Pages — no build command, publish directory `/`. The
canonical and Open Graph URLs in the HTML point at `https://maravestergaard.dk/`;
change them if you use another domain.
