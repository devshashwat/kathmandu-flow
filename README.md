# Kathmandu Quest

[Play Kathmandu Quest](https://devshashwat.github.io/kathmandu-flow/#/playground)

Explore seven stops, photograph the detail in each clue and collect a set of postcards. Each card keeps your best score. Find the detail on your first try for three stars, retry for two, or use Hint for one. Open Album to revisit a stop, download a photo or play again after completing the set. Progress stays in your browser.

Drag to explore, pinch to zoom, or use the rotation and zoom controls. Tap Walk for street level, push the joystick to move and drag to look around. Map returns to the aerial view. The game requires WebGL 2. A first visit downloads the city data and may take longer on older devices.

![Boudhanath in the game](docs/screenshots/quest.png)

## Development

Use Node 24, run `npm ci` then `npm run dev`. Run `npm run check` for formatting, lint, TypeScript, tests and a production build. The static game is in `dist`. Run `npm run test:e2e` for the game and historical regression tests. The archived simulator runs only in development in archive mode. Production opens the game at the existing GitHub Pages address.

## Geography

The scene combines OpenStreetMap footprints, USGS terrain and modified Copernicus Sentinel data (2025). It is an illustrated interpretation. Building heights and finishes, temple geometry, mountain scale and walking routes are approximate. See [data sources](docs/DATA_SOURCES.md), [landmarks](docs/LANDMARKS.md), [terrain](docs/TERRAIN.md) and [third-party notices](NOTICE.md).
