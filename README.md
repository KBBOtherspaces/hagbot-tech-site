# hagBOT.tech

Landing page / network hub for Barb (the CoverHag) — links out to her other
live projects. Plain HTML + CSS + vanilla JS, no build step, no dependencies
besides two Google Fonts.

## Structure

```
index.html      — hub: hero, directory, webring, cave portal, footer
shop.html       — HOTBOT Shop: the calendar + merch placeholders
styles.css      — design tokens (top of file) + all styling
script.js       — hit counter, webring buttons, mobile nav, loading bar,
                  toast, and the cave-portal transition
assets/img/     — the calendar cover + assets/img/hag-royalty/ (13 portraits)
assets/pdf/     — the 2027 calendar PDF (linked as a free preview download)
assets/hagmoji/ — the 18 HAGmoji PNGs used as tile icons + footer strip
```

Open `index.html` directly in a browser — no server or build step required.

## Hag Royalty portrait rotation

The hero portrait cycles randomly through 13 images in
`assets/img/hag-royalty/` (array is in `script.js` under `HAG_ROYALTY`).
Every ~6 seconds it cross-fades to a new random pick (never repeating the
current one back-to-back), and respects `prefers-reduced-motion` (picks one
image on load and stops there — no auto-rotation). Click or press Enter/Space
on the framed portrait to open it full-size in a lightbox; click anywhere,
press Escape, or hit the &times; button to close it.

To add or remove portraits: drop a PNG in `assets/img/hag-royalty/` and add/
remove its path in the `HAG_ROYALTY` array in `script.js`.

## Design tokens

All color/type tokens live at the top of `styles.css` under `:root`.
Change a hex there and it propagates everywhere. Fonts are 'Press Start 2P'
(display/headings, used sparingly) and 'VT323' (body text), loaded from
Google Fonts in `index.html`'s `<head>`.

## The five directory tiles

Edit the `.tile` links directly in `index.html` under `<!-- directory -->`.
Each tile is a plain `<a>` with an icon, name, and one-line description.

- **Barb's MySpace** → live
- **HAGmoji** → live
- **The HAGshack** (creepy cabin 8-bit game) → live
- **Dumpster Cauldron** → not yet deployed. Currently a disabled tile
  (`class="tile is-disabled" data-coming-soon="true"`) that shows a toast
  ("still bubbling") instead of navigating. Once deployed:
  1. Remove `is-disabled` and `data-coming-soon="true"`
  2. Set the real `href`
  3. Change the status badge from `soon` to `live` and the label from
     "BREWING" to "LIVE"
  4. Add it back into the `RING_SITES` array in `script.js` if you want it
     in the webring rotation

## Webring

`script.js` has a `RING_SITES` array — this drives the Prev / Random / Next
buttons. Add, remove, or reorder entries there.

## HOTBOT Shop (`shop.html`)

- The calendar is the one real product: it links to the actual PDF
  (`assets/pdf/hotbot-calendar-2027-preview.pdf`) as a free preview, and has
  an "Order a Print" button wired to the same `data-coming-soon="true"`
  toast pattern as the disabled directory tile — swap that `href="#"` for a
  real checkout link (Shopify, Gumroad, Stripe Payment Link, etc.) when
  fulfillment exists.
- The three other products (sticker sheet, tote, tee) are placeholder
  mockups built from CSS shapes + HAGmoji icons, marked "BREWING." Replace
  `.product-mock` with real product photography whenever it exists — the
  markup/CSS naming makes it obvious where to swap `<img>` sources.
- A fifth tile, "Custom Orders & Inquiries," is a mailto link
  (`hagtech@proton.me`) in Barb's voice rather than a product — always
  "live," no coming-soon toast. Update the address or subject line directly
  in the `mailto:` href in `shop.html` if either changes.
- Both pages share `styles.css`/`script.js`; nav `href`s use `index.html#…`
  from the shop page and plain `#…` from the homepage.

## The cave portal ("shadow side")

The homepage has a green terminal-styled `#portal` section — clicking
"hagTECH >> ENTER THE CAVE" plays a brief canvas matrix-rain transition
(`script.js`, bottom of file) before navigating to
`https://hagtech-cave.onrender.com/`. It respects `prefers-reduced-motion`
(skips straight to navigation). Swap the `href` on `#portalLink` if that
URL ever changes.

## Hit counter

Cosmetic only — increments a number in `localStorage` on each page load,
starting from a "already popular" seed number in the 420,000s. No backend.

## Notes for further work in Claude Code

- Everything is namespaced under a `.screen` / `.browser-frame` wrapper (the
  fake retro-browser chrome). If you want a page that *isn't* inside that
  frame, pull the `.screen` contents out and drop the `.monitor` wrapper.
- Reduced-motion users get the marquee, blink, and loading-bar animations
  disabled automatically (`prefers-reduced-motion` media query + JS check).
- Mobile breakpoint is 720px — nav collapses into a toggle menu.
