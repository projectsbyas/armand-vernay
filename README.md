# Armand Vergnet

Portfolio for actor **Armand Vergnet**.

Published with GitHub Pages from the root of `main`:

https://www.armandvergnet.com/

It is still published from this GitHub Pages repo (custom domain set by the `CNAME` file).

The site is plain HTML, CSS, and JavaScript. There is no build step and no contact form. The email button opens the visitor’s mail app.

## Edit the words

Open [`js/content.js`](js/content.js). That file holds the name (and its pronunciation, shown on the English site only), the six-language line, biography, particulars, credits, and contact details.

Write stressed syllables in CAPITALS. `hero.pronunciation` is `ar-MAHND ver-NAY` in EN; the FR block sets it to `""` on purpose (FR merges over EN), so the French site shows no pronunciation line.

Save, commit, and push to `main`. Refresh to preview.

## English and French

The header has an `EN / FR` toggle (left of Contact on the main page and in the Reels viewer). English is the default; the choice is remembered in the browser, and `?lang=fr` / `?lang=en` in the URL forces one. `js/content.js` holds two blocks: `EN` (all content, plus file paths, numbers and the email) and `FR` (French text only, laid over EN by key and by position in lists). `js/i18n.js` does the merge and also sets `<html lang>`, the page title and the description. When you add or change an item in `EN`, add its French text at the same position in `FR`. The scrolling "My name is Armand" lines stay as they are in both languages. Note: the static link-preview tags in `index.html` stay English (crawlers do not run scripts).

## Testimonials page

`testimonials.html` is a separate page, linked only from the header (EN / FR · Testimonials · Contact); the landing page does not scroll into it. The page pins and each scroll step swaps in the next quote (static list with reduced motion). Quotes live in `testimonials.items` in `js/content.js` (`text` and `who`, in `EN` and `FR`). The small contact notice under the email is `contact.notice`.

## Layout

One page, in order: opening film (three photos on one strip that roll right to left over a short pin; `hero.film`) → "six languages" line (scroll changes the language) → reel (plays muted when in view and docks to the right while the bio scrolls beside it; sound toggle) → Television & radio (a plain, unpinned list of cards; each clip plays muted while in view, with a sound button) → Arts & culture → Reels → Particulars → Contact.

Effects are plain JavaScript (IntersectionObserver + one scroll handler). With "reduce motion" switched on, nothing autoplays or moves and the reel shows normal controls.

## Photos

`images/` holds WebP + JPG pairs at several widths (`armand-portrait-640/1040`, `armand-profile-640/1040`, `armand-bookshop-480/858`, `armand-face-480/858`). In `js/content.js` a photo is `{ img: "images/name", widths: [...], ratio: [4, 5], alt: "..." }`. To add a headshot, export 4:5 at those widths in both formats and add it to `hero.film` (with a `pos` object-position) or point `profile.photo` at it.

## Reel and clips

Video lives in `media/` as self-hosted MP4 (H.264/AAC, 720p, `+faststart`, each under ~25 MB) with a poster JPG of the same name.

- `reel.src` / `reel.poster`: the highlight reel.
- `work.items`: one credit per show (`title`, `year`, `network`, `role`, `detail`, plus `src` + `poster` for video or `audio` for an `.m4a`).

Original footage is not stored in this repo.

## Arts & culture

The "Arts & culture / Appearances" section (after Television & radio, before Reels) is driven by `arts.items` in `js/content.js` (`{ title, year, role, detail, src, poster }` in `EN`; French `title`, `role`, `detail` at the same position in `FR`). Its first item is the *Sapiens tells us* film (sens-fiction.org/sapiens-tells-us/), cut from two black-and-white sequences on that page; the credit text there comes only from that page.

## Reels (vertical video viewer)

The "Reels" row on the main page links to `reels.html`, a full-screen, TikTok-style viewer: one video per screen (CSS scroll-snap), autoplay muted, tap for sound, pause when off screen, keyboard ↑ ↓ / M / Esc on desktop. Only the current and next video load. `reels.html#3` opens at the third reel. The "← Armand Vergnet" control (and browser Back) returns to the site; "Contact" jumps to `index.html#contact`.

To add a reel:

1. Encode it vertical, H.264/AAC, 576×1024, faststart, ideally under ~8 MB:
   `ffmpeg -i in.mp4 -c:v libx264 -preset slow -crf 30 -maxrate 600k -bufsize 1200k -vf "scale=576:1024,format=yuv420p" -c:a aac -b:a 64k -ac 1 -movflags +faststart media/reels/reel-5.mp4`
2. Save a poster: `ffmpeg -ss 5 -i media/reels/reel-5.mp4 -frames:v 1 -q:v 8 media/reels/reel-5.jpg`
3. Add `{ src, poster, caption }` to `reels.items` in `EN` in `js/content.js`, and `{ caption }` at the same position in `FR` (leave `caption` empty if there is nothing obvious to say). The main-page row and the viewer both update.

## Link previews

The title, description, and image shown when the URL is shared are in the `<head>` of `index.html`. Update those if the public summary changes. The share image is `images/og.png` (1200×630).

## Preview locally

From this folder:

```bash
python3 -m http.server 8080
```

Open http://localhost:8080/

## Publish

Merge into `main`. GitHub Pages uses a legacy build from the repository root (`index.html`, relative asset paths, and an empty `.nojekyll`). No custom domain is set.

Cormorant Garamond and Outfit are under the SIL Open Font License. The license texts are in `fonts/`.
