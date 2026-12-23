# UMT Campus Ride (readable rebuild)

Rebuilt from the production bundle `index.html` (original source was not available).

- three.js is now the npm package `three@0.170.0` (same version the bundle used) instead of an inlined minified copy.
- Images and audio are real files in `public/assets/` instead of base64 inside the HTML.
- CSS lives in `src/styles/main.css`, markup in `index.html`.
- Game code is split into modules under `src/` (see `docs/MODULES.md`); top-level names were made readable (`docs/NAMING.md`).

## Run
```
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
```

## Needs from you
`public/fonts/` is empty: add `clash-display-600.woff2`, `instrument-serif-italic.woff2`, `archivo.woff2` (they were not in the uploaded file).

## Known limits
- `src/app/campus-ride.js` is still one big function (renderer, input, camera, UI, main loop). Movement already lives in `src/systems/movement.js` (see `docs/MOVEMENT.md`; add `?legacy` to the URL for the old feel).
- Local variables inside functions are still minified.
- Verified: builds with Vite, all modules load in the right order, movement and character unit tests pass (`npm test`). Not verified: actual rendering/gameplay in a browser, so please test it side by side with the old file.

