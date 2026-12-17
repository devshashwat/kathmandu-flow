# Kathmandu Flow

[Play on GitHub Pages](https://devshashwat.github.io/kathmandu-flow/)

Start on a delivery bike on Durbar Marg. Take the short momo run to Tri-Chandra Campus, tap **Free ride**, or just start riding. The city stays open between jobs. The minimap opens a searchable city map with 69 places to discover across Kathmandu and central Patan in Lalitpur. When you're off duty, pick a destination or tap a street to set a waypoint.

## How to ride

| Action             | Phone                                                    | Keyboard and mouse                              |
| ------------------ | -------------------------------------------------------- | ----------------------------------------------- |
| Ride               | Hold Gas and steer with the stick. Pull back to reverse. | WASD or arrows                                  |
| Horn               | Tap the horn                                             | H                                               |
| Brake              | Hold Brake                                               | Space                                           |
| Pick up or deliver | Slow down within 13 m and tap the action                 | E                                               |
| Orders             | Tap Find orders or the current destination               | O                                               |
| Look around        | Drag the street view. Pinch to zoom.                     | Drag, scroll, C to center, hold Q for rear view |
| Explore            | Tap the minimap. Drag, pinch or tap Fit city.            | M, drag and scroll                              |
| Leaderboard        | Tap the trophy                                           | L                                               |
| Return to a street | Pause, then Back to road                                 | R                                               |

Each five-delivery shift earns a spot on this browser’s leaderboard. Earnings decide the ranking and shorter times break ties. Deliver before the clock runs out for a tip and an on-time streak. Late deliveries still earn the base fare. Discovering a new place earns 20 XP. Open the trophy to change the name for your next score.

New jobs appear as a phone notification. Tap **Accept order**, follow the route, then brake before the marker. A hard crash knocks you off the bike and breaks your streak. Hitting a pedestrian costs रु 100 and adds 18 seconds to an active order. Other hard crashes cost रु 50 and 10 seconds. Any outstanding repair bill comes out of your next earnings. Wait for the rider to get up, then press Gas again.

**Every page load starts a fresh ride.** Open Pause (Esc) for **Restart game** or **End game**. Only completed shift scores and the sound setting carry over in this browser. Friends on different devices play independently. There is no account or shared online leaderboard.

The first tap or key press unlocks synthesized engine, brake, impact, notification, bird and street sounds. Use Pause to turn sound off or on.

## Development

Use Node 24, run `npm ci` then `npm run dev`. Run `npm run check` for formatting, lint, TypeScript, tests and a production build. The static game is in `dist`. Use `npm run test:e2e` for game and historical regression tests. The traffic simulator remains in the development archive only. WebGL 2 required. Software graphics can be slow.

## Geography

The scene combines OpenStreetMap footprints, USGS terrain and modified Copernicus Sentinel data (2025). Locations are based on mapped data. Streets, entrances, temples, clothes and people are illustrated reconstructions. Traffic, vendors, orders, fares and meeting points are fictional. The map is for play and omits many local streets. See [data sources](docs/DATA_SOURCES.md), [landmarks](docs/LANDMARKS.md), [terrain](docs/TERRAIN.md) and [third-party notices](NOTICE.md).
