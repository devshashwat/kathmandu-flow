# Kathmandu Flow

[Play on GitHub Pages](https://devshashwat.github.io/kathmandu-flow/)

Start on a delivery bike on Durbar Marg. Take the short momo run to Tri-Chandra Campus, tap **Free ride**, or just start riding. The city stays open between jobs. The minimap opens a searchable city map with 56 places to discover. When you're off duty, pick a destination or tap a street to set a waypoint.

## How to ride

| Action             | Phone                                                    | Keyboard and mouse                              |
| ------------------ | -------------------------------------------------------- | ----------------------------------------------- |
| Ride               | Hold Gas and steer with the stick. Pull back to reverse. | WASD or arrows                                  |
| Brake              | Hold Brake                                               | Space                                           |
| Pick up or deliver | Slow down within 13 m and tap the action                 | E                                               |
| Orders             | Tap Find orders or the current destination               | O                                               |
| Look around        | Drag the street view. Pinch to zoom.                     | Drag, scroll, C to center, hold Q for rear view |
| Explore            | Tap the minimap. Drag, pinch or tap Fit city.            | M, drag and scroll                              |
| Leaderboard        | Tap the trophy                                           | L                                               |
| Return to a street | Pause, then Back to road                                 | R                                               |

Each five-delivery shift earns a spot on this browser’s leaderboard. Earnings decide the ranking and shorter times break ties. Deliver before the clock runs out for a tip and an on-time streak. Late deliveries still earn the base fare. Discovering a new place earns 20 XP. Open the trophy to change the name for your next score.

Your position, active order, progress and scores save automatically in local browser storage. Clearing site data removes them. The game uses a separate save from the earlier three-character version. There is no account or server leaderboard.

## Development

Use Node 24, run `npm ci` then `npm run dev`. Run `npm run check` for formatting, lint, TypeScript, tests and a production build. The static game is in `dist`. Use `npm run test:e2e` for game and historical regression tests. The traffic simulator remains in the development archive only. WebGL 2 required. Software graphics can be slow.

## Geography

The scene combines OpenStreetMap footprints, USGS terrain and modified Copernicus Sentinel data (2025). Locations are based on mapped data. Streets, entrances, temples, clothes and people are illustrated reconstructions. Traffic, vendors, orders, fares and meeting points are fictional. The map is for play and omits many local streets. See [data sources](docs/DATA_SOURCES.md), [landmarks](docs/LANDMARKS.md), [terrain](docs/TERRAIN.md) and [third-party notices](NOTICE.md).
