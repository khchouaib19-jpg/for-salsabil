# For Salsabil

A small interactive love letter. Plain HTML, CSS and JavaScript, no dependencies.

- `src/poem.txt` is the letter, `src/template.html` the page. `node src/build.mjs` writes `docs/index.html`.
- `docs/` is the published site: `art.js` (Loulou the bunny, bows, flowers), `air.js` (floating hearts), `sound.js` (original piano piece), `main.js` (scenes).
- Preview: `node src/serve.mjs 4189`
- Full test: `node src/test.mjs http://127.0.0.1:4189/ shots 390 844 2 1`

Fonts (Amiri, Aref Ruqaa, Cherry Bomb One, Delius) are under the SIL Open Font License.
