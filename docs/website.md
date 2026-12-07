# Website: alvuna.shipapp.pl

A static site (`site/`), served by Caddy on the ShipApp VPS from `/srv/alvuna-site`, the same way as nix.shipapp.pl.

- `index.html` and `privacy.html` (Polish) and `en/` (English, the same pages), `style.css`, `tour.js`: the page around
  the TV. Each page links the other language (`hreflang`). The English page runs the demo as `app/?lang=en`: the app's
  own texts in English and the sample home's names translated (`src/tv/demo/home.js`, `tr`), and `tour.js` takes the
  language for its captions and notifications. `img/feat/en/` holds the English demo's screenshots.
- `app/`: the real TV app in demo mode, built by `cd frontend && node build-site.mjs`. It bundles `src/tv/main.js` with
  `src/tv/demo/ha.js` in place of `ha.js`: a made-up home (`src/tv/demo/home.js`) answers instead of Home Assistant,
  so every tile, panel and animation on the page is the app's own. `demo.css` frosts the tiles with backdrop-filter
  (the app's canvas frost flickered when a browser scaled the whole screen into the photo) and draws the ring that
  stands in for the mouse. `app/mdi/` holds Material Design Icons chunks (Apache 2.0), as Home Assistant serves them.
- `dom/`: the Dom panel's demo (the `alvuna-dashboard` card for phones, laptops and wall tablets) on the same made-up
  home, built by the same `build-site.mjs` from `src/dash/demo/main.js`: a small stand-in for HA's `hass` object
  (states and services from `src/tv/demo/ha.js`, the layout from `home.js`) and an `ha-icon` that draws from `app/mdi/`.
  `dom/?lang=en` speaks English. The "Every screen" section shows it as screenshots (`img/dom/`, `img/dom/en/`):
  phone 390×844 at 2×, tablet 1180×820 and laptop 1440×900, taken from `dom/` with Chrome's device emulation.
- `tour.js` drives the demo like a remote (keys into the app's window) through the features; the page shows a bar to
  pause it and pick a step, and pauses it while the mouse is on the TV.
- `img/`: web-sized copies of AI-generated pictures (Gemini): the living room (`livingroom.jpg`, with the lamp and the
  LED strip as separate light layers added on top with plus-lighter), camera stills (`img/cam/camera.<id>.jpg`),
  the household's avatars, two photo wallpapers, two album covers cut from them (`img/media/`) and `img/feat/`, screenshots of the demo for the feature cards. The
  full-size sources stay out of git (`img/src/`).
- For AI agents (https://llmstxt.org) `node frontend/build-llms.mjs` writes, from the pages: `llms.txt` (what
  Alvuna is, the pages linked to their Markdown copies), `llms-full.txt` (all pages in one text), a `.html.md`
  next to each page (its `<main>` as Markdown; each page links it in its head as `rel="alternate"
  type="text/markdown"`), `sitemap.xml` and `robots.txt`. Run it after changing a page; `deploy-site.sh` stops
  when they are stale (`--check`). The converter in `frontend/llms/` is a copy of ShipApp's
  (`apps/brand/lib/llms/html-to-markdown.ts`), so `<main>` wraps all of a page's content.
- Local preview: `python3 -m http.server 8790 --directory site`.

## Deploy

1. One-time: the `alvuna.shipapp.pl` block in the ShipApp repo's Caddyfile (it allows the page to frame its own
   demo, `X-Frame-Options: SAMEORIGIN`) and the `/srv/alvuna-site` read-only mount in its `compose.yaml`. After
   merging, on the host: `git pull`, then `docker compose up -d --force-recreate caddy`.
2. Every change: `scripts/deploy-site.sh` streams `site/` to `/srv/alvuna-site` over SSH (`contabo-mtle`). Static
   files need no Caddy restart. Cloudflare caches CSS and JS for hours, so the script links `style.css` and `tour.js`
   with a hash of their content (`?v=`) on a staged copy; the demo's own files carry one from `build-site.mjs`.
