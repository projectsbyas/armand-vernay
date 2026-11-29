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

The pictures in `images/` are neutral placeholders, marked **Replace** on the page. They are not photographs of Armand.

1. Export portraits as `.jpg` or `.webp`, ratio 4:5, at least 1600 pixels tall.
2. Put the file in `images/` (for example `images/headshot-01.jpg`).
3. In `js/content.js`, point `src` at the new file, write a real `alt` description, and set `placeholder` to `false`.

The opening portrait is `hero.portrait`. Point that at the photograph that should lead the page.

## Add a demo reel

In `js/content.js`, set `reel.provider` to `"youtube"` or `"vimeo"` and `reel.id` to the id only.

- YouTube: the value after `v=` in `https://www.youtube.com/watch?v=VIDEO_ID`
- Vimeo: the number in `https://vimeo.com/VIDEO_ID`

Leave `id` as `""` to keep the empty slot. YouTube plays through the privacy-enhanced player.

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
