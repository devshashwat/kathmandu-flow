# Kathmandu Flow

[Play on GitHub Pages](https://devshashwat.github.io/kathmandu-flow/)

Choose **Delivery** or **Explore**, then tap a starting point. Start on Durbar Marg, at Boudhanath, Basantapur, Patan Durbar Square, Swayambhunath or Dharahara. Explore starts on foot and adds two starting points. Choose **Thamel** to walk along Thabahi Sadak or **Pashupatinath** to face the temple across the Bagmati. Tap **Ride bike** and then **Find orders** to start work.

Explore opens at golden hour. Tap the camera or press **V** on foot to see the street at eye level. Drag to look up or down. Tap the camera again or zoom out to see your character. Footsteps follow the distance you move. The device’s reduced motion preference turns off camera sway.

Use **Pause → Golden hour** to switch between late afternoon and daylight without leaving your route. **Pause → Settings & controls → High resolution** shows the current render size and lets you increase the pixel budget on larger or denser screens. Turn it off if movement slows down.

In Delivery, accept the phone offer and follow the gold arrows. The first restaurant is just ahead. Brake alongside the seller at the edge of the road and tap **Pick up**. Follow the new route to the customer waiting at a numbered gate. Slow down within 9 m and tap **Deliver**. Restaurant and home are at least 1.25 km apart, and the road journey can be considerably longer.

The city stays open between jobs. The minimap opens a searchable city map with 69 places to discover across Kathmandu and central Patan in Lalitpur. When you're off duty, pick a destination or tap a street to set a waypoint.

## How to play

| Action             | Phone                                                    | Keyboard and mouse                                     |
| ------------------ | -------------------------------------------------------- | ------------------------------------------------------ |
| Walk               | Move the stick. Drag the street to turn the camera.      | WASD or arrows to move, Q/E or drag to turn the camera |
| First-person view  | Tap the camera on foot                                   | V                                                      |
| Run                | Tap Run to toggle                                        | Hold Shift while moving                                |
| Switch transport   | Tap Ride bike or Walk while off duty                     | B                                                      |
| Ride               | Hold Gas and steer with the stick. Pull back to reverse. | WASD or arrows                                         |
| Horn               | Tap the horn                                             | H                                                      |
| Brake              | Hold Brake                                               | Space                                                  |
| Pick up or deliver | Slow down within 9 m and tap the action                  | E                                                      |
| Orders             | Tap Find orders or the current destination               | O                                                      |
| Look around        | Drag to look around. Pinch in to see rooftops.           | Drag, scroll or +/−, C to reset, hold Q for rear view  |
| Explore            | Tap the minimap. Drag, pinch or tap Fit city.            | M, drag and scroll                                     |
| Leaderboard        | Tap the trophy                                           | L                                                      |
| Return to a street | Pause → Settings & controls → Back to road               | R                                                      |

Each five-delivery shift earns a spot on this browser’s leaderboard. Earnings decide the ranking and shorter times break ties. Deliver before the clock runs out for a tip and an on-time streak. Late deliveries still earn the base fare. Discovering a new place earns 20 XP. Open the trophy to change the name for your next score.

A hard crash knocks you off the bike and breaks your streak. Hitting a pedestrian costs रु 100 and adds 18 seconds to an active order. Other hard crashes cost रु 50 and 10 seconds. Any outstanding repair bill comes out of your next earnings. After the first four falls, wait for the rider to get up, then press Gas again.

**Your fifth fall ends the ride** in both Delivery and Explore. Traffic police approach for an in-game Ma Pa Se (मापसे) breath test. Tap **Restart game** to choose a new location. Minor scrapes do not count. The game never uses the microphone.

**Every page load starts a fresh ride.** Open Pause (Esc) for **Restart game** or **End game**. Only completed shift scores and the sound settings carry over in this browser. Friends on different devices play independently. There is no account or shared online leaderboard.

Open **Pause → Settings & controls** to adjust **Bike volume** (40% by default), **Street sounds** (38%) and **Flute volume** (25%). Set any to 0% to silence it while keeping the rider horn, notifications and [Nepali dialogue](docs/VOICE_CREDITS.md). Each slider remembers your settings on this device.

[Local field recordings](docs/STREET_AUDIO.md) bring traffic from Jawalakhel and footsteps from Patan Durbar Square into the ride. Street sounds get quieter as you leave a main road. Press H or tap the horn to hear a horn recorded in Basantapur. The first tap can use a synthesized horn while the recording loads.

[Valley Morning](public/street/valley-flute.mp3) is an original bamboo flute melody for Delivery and Explore. The music gets quieter when someone speaks and resumes in place after a pause.

The shopkeeper speaks when you accept an order and collect it. The customer replies when you deliver it. The officer speaks once on arrival. Passing pedestrians stay quiet.

Tap **Test sound** for a three-note chime. The speaker button toggles sound. The horn button honks. If the browser pauses audio, use **Tap for sound** or go to **Pause → Settings & controls → Test sound**. On a phone, check media volume and where audio is playing. The game synthesizes engine, brake, impact, notification and street sounds using Web Audio.

## Development

Use Node 24, run `npm ci` then `npm run dev`. Run `npm run check` for formatting, lint, TypeScript, tests and a production build. The static game is in `dist`. Use `npm run test:e2e` for game and historical regression tests. The traffic simulator remains in the development archive only. WebGL 2 required. Software graphics can be slow.

## Geography

Pinch or scroll out to look across the rooftops. Keep zooming out or tap **Whole city** to open the full 2D map. Play pauses while you browse. Drag and zoom into any neighborhood to see building outlines, gardens and smaller lanes. **Return to me** or **C** takes you back to your character at street level. In Delivery, the minimap opens the current route. Tap **Fit city** for the entire valley.

Pedestrians follow footpaths, narrow shared lanes, pedestrian courts and zebra crossings. They check for approaching vehicles before stepping off a curb, and vehicles yield at occupied crossings. Where mapped crossings are sparse, the game includes some estimated zebra locations. The painted markings and crossing routes share the same coordinates.

The scene combines OpenStreetMap footprints and [street details](docs/MAP_DETAILS.md), USGS terrain and modified Copernicus Sentinel data (2025). Data coverage varies across Kathmandu and central Patan. Heights, facades, entrances and temple models are illustrated reconstructions. Some features are simplified or omitted for visibility and access. Traffic lights use simulated phases at mapped signals and selected major junctions. Vehicles wait at red lights. Cars and buses are excluded on routes too tight for their bodies and turns. Dogs use clear stretches of footpath. Local lanes narrow or end at building footprints, with adjustments to preserve through routes and delivery access. Traffic, vendors, orders, fares and meeting points are fictional. The map is for play and omits many local streets. See [data sources](docs/DATA_SOURCES.md), [landmarks](docs/LANDMARKS.md), [terrain](docs/TERRAIN.md) and [third-party notices](NOTICE.md).
