# Kathmandu Stories

[Play in your browser](https://devshashwat.github.io/kathmandu-flow/)

Choose Sujan, Nisha or Hari, read their story and press **Start story**. Follow the gold diamond. Hold W or ↑ to approach, S or ↓ to reverse, and A/D or ←/→ to step sideways or steer the scooter. Drag to look around or turn with Q/R. Press E to face the goal or interact, and M to open the dashboard. On touchscreens push the stick up and tap the action on the right.

- **Sujan** accepts six phone orders, collects each package and rides to its customer for in-game rupees.
- **Nisha** explores five cafés. Meet a local, choose a reply, give a star rating and write a private review.
- **Hari** visits seven sacred sites and collects neighbours’ stories in his diary.

The first stop earns 100 points. Each later stop is worth 20 more. Each stop is a short playable street scene. The next one starts automatically after you confirm the reward. You can roam after the ending. Dashboard lets you return to the start of a route, save, load, switch character or restart that character. Each story has one local browser slot with autosave. Loading restores the latest checkpoint, including the active stop and position. Clearing browser storage erases saves. Reviews and orders stay inside the game.

## Development

Use Node 24, run `npm ci` then `npm run dev`. Run `npm run check` for formatting, lint, TypeScript, tests and a production build. The static game is in `dist`. Use `npm run test:e2e` for game and historical regression tests. The traffic simulator remains in the development archive only. WebGL 2 required. Software graphics can be slow.

## Geography

The scene combines OpenStreetMap footprints, USGS terrain and modified Copernicus Sentinel data (2025). Locations are based on mapped data. Streets, entrances, temples, clothes and people are illustrated reconstructions. Story characters, conversations, fares, orders and meeting points are fictional. Business listings are from a snapshot and may change. See [data sources](docs/DATA_SOURCES.md), [landmarks](docs/LANDMARKS.md), [terrain](docs/TERRAIN.md) and [third-party notices](NOTICE.md).
