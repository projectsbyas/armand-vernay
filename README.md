# Armand Vernay

Portfolio for actor **Armand Vernay** (legal name Armand Vergnet).

Published with GitHub Pages from the root of `main`:

https://projectsbyas.github.io/armand-vernay/

The site is plain HTML, CSS, and JavaScript. There is no build step and no contact form. The email button opens the visitor’s mail app.

## Edit the words

Open [`js/content.js`](js/content.js). That file holds the name, pronunciation, the six-language line, biography, particulars, credits, and contact details.

Write stressed syllables in CAPITALS: `ar-MAHND ver-NAY`.

Save, commit, and push to `main`. Refresh to preview.

## Layout

One page, in order: hero portrait → "six languages" line (scroll changes the language) → reel (plays muted when in view and docks to the right while the bio scrolls beside it; sound toggle) → On screen credits (the credit in the middle of the screen drives a sticky preview; inline players on phones) → Particulars → Contact.

Effects are plain JavaScript (IntersectionObserver + one scroll handler). With "reduce motion" switched on, nothing autoplays or moves and the reel shows normal controls.

## Photos

`images/` holds WebP + JPG pairs at several widths (`armand-portrait-640/1040`, `armand-bookshop-480/858`). In `js/content.js` a photo is `{ img: "images/name", widths: [...], ratio: [4, 5], alt: "..." }`. To add a headshot, export 4:5 at those widths in both formats and point `hero.portrait` or `profile.photo` at it.

## Reel and clips

Video lives in `media/` as self-hosted MP4 (H.264/AAC, 720p, `+faststart`, each under ~15 MB) with a poster JPG of the same name.

- `reel.src` / `reel.poster`: the highlight reel.
- `work.items`: one credit per show (`title`, `year`, `network`, `role`, `detail`, plus `src` + `poster` for video or `audio` for an `.m4a`).

Original footage is not stored in this repo.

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
