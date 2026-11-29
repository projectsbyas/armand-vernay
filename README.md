# Armand Vernay

Portfolio for actor **Armand Vernay** (legal name Armand Vergnet).

Published with GitHub Pages from the root of `main`:

https://projectsbyas.github.io/armand-vernay/

The site is plain HTML, CSS, and JavaScript. There is no build step and no contact form. The email button opens the visitor’s mail app.

## Edit the words

Open [`js/content.js`](js/content.js). That file holds the name, tagline, pronunciation, biography, stats, credits, and contact details.

Write stressed syllables in CAPITALS: `ar-MAHND ver-NAY`.

Save, commit, and push to `main`. Refresh to preview.

## Swap the headshots

The "Stills" section currently shows frames from Armand's TV appearances (`images/still-*.jpg`, 800×1000). Studio headshots will replace them. The old `images/headshot-0*.svg` files are unused placeholders.

1. Export portraits as `.jpg` or `.webp`, ratio 4:5, about 1600 pixels tall, under ~300 KB.
2. Put the file in `images/` (for example `images/headshot-01.jpg`).
3. In `js/content.js`, point `src` at the new file, write a real `alt` description, and set `placeholder` to `false`.

The opening portrait is `hero.portrait`; the About photo is `about.image`.

## Reel and clips

Video lives in `media/` as self-hosted MP4 (H.264/AAC, 720p, `+faststart`, each under ~15 MB) with a poster JPG of the same name.

- `reel.src` / `reel.poster` in `js/content.js` is the highlight reel. Clear `src` and set `reel.provider` (`"youtube"`/`"vimeo"`) and `reel.id` to embed a hosted reel instead.
- `clips.items` is the "On screen" gallery: one card per clip (`title`, `year`, `network`, `role`, `note`, `src`, `poster`). Set `audio: true` for an audio clip (`.m4a`).
- The reel loads metadata only; clip videos load when scrolled near, and only one plays at a time.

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
