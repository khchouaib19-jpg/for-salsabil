# إلى ابنتي سلسبيل

A small interactive love letter. Plain HTML, CSS and JavaScript, no dependencies.

- `src/poem.txt` is the letter, `src/template.html` the page. `node src/build.mjs` writes `docs/index.html`.
- `docs/` is the published site: `art.js` (bows, hearts, flowers), `air.js` (floating hearts), `main.js` (scenes and in-page song playback).
- Preview: `node src/serve.mjs 4189`
- Full test: `node src/test.mjs http://127.0.0.1:4189/ shots 390 844 2 1`

Fonts (Amiri, Aref Ruqaa, Lalezar) are under the SIL Open Font License.

## The plush envelope letter (`docs/letter/`)

- Words: `src/letter/letter.txt`, then `node src/letter/build.mjs`.
- Pictures: `prepare_images.py` cuts and compresses the originals; `render_envelope.mjs` and `pack_envelope.py` draw the envelope; `make_share.mjs` makes the link preview.
- Music: an original melody made by `make_music.py`.
- Test: `node src/serve.mjs 4189`, then `node src/letter/test.mjs http://127.0.0.1:4189/letter/ 390 844`
