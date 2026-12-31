# The Things We Keep

Plain HTML, CSS and JavaScript. Open `index.html` to run it.

## Editing
Everything is in `CONFIG` at the top of `script.js`: names, messages, media, timeline, letters, reasons, capsule date, music, Bitmojis and star messages.

- **Photos:** put WebP files (about 1600px on the long side) in `assets/images/photos/`, then edit `photos`. Replace the `map(...)` line with one object per photo, using the video entry as a model (add `layout`).
- **Videos:** H.264 MP4 in `assets/videos/`, poster image in `assets/images/memories/`.
- **Tags:** edit each item's `tags` array. The filter updates itself.
- **Music:** MP3 files in `assets/music/`. Add `section:'photos'` (any section id) for a section playlist, used by Next and Previous there.
- **Bitmojis:** transparent PNGs in `assets/images/bitmoji/`, named as in `CONFIG.bitmoji`. `hug.png` and `couple-dancing.png` are optional.
- **Letters:** edit `letters`. Use backticks for several lines.

File names are case-sensitive on GitHub Pages.

## Deploy
1. Create a GitHub repository and upload the contents of this folder, with `index.html` at the top level.
2. Settings → Pages → Deploy from a branch → `main`, `/ (root)`.

## Storage and privacy
Reasons added on the page are saved only in that browser. To make them permanent for every device, add them to `reasons`. Files in the repository are permanent hosted assets.

A published Pages site is public. The sealed letters and capsule are not secure: anyone can read them in `script.js`.

## Add your two songs
Put `madhubala.mp3` and `gallan4.mp3` in `assets/music/`, with those exact names. Madhubala starts when you tap Open the archive; Gallan 4 takes over at Ladakh.
