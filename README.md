# Kathmandu Flow

**[Open the traffic playground](https://devshashwat.github.io/kathmandu-flow/#/playground)** · [Try the Braess lesson](https://devshashwat.github.io/kathmandu-flow/#/learn) · [Explore the data](https://devshashwat.github.io/kathmandu-flow/#/open-data)

**Understand the traffic. Redesign the city.**

Kathmandu Flow is a browser-first traffic playground for Kathmandu Metropolitan City. Explore mapped streets, close or reopen a road as a hypothetical change, and compare how two assignment models redistribute synthetic demand. The Learn view uses the same solver to explain Braess’s paradox.

[![Open the Kathmandu Flow traffic playground](docs/screenshots/playground.png)](https://devshashwat.github.io/kathmandu-flow/#/playground)

## Try your first closure

1. Open the [Playground](https://devshashwat.github.io/kathmandu-flow/#/playground). It starts on a stretch of Durbar Marg near Ghanta Ghar and Rani Pokhari.
2. Tap **Close road**. The red stretch closes and traffic shifts to other routes. Tap the street named in the result to see it.
3. Tap **Show before** and **Show closure** to compare the same view. **Details** explains how average travel time and street flows changed. Tap **Reopen road** to start over.

Tap **Places** to visit [Kathmandu Valley](https://devshashwat.github.io/kathmandu-flow/#/playground?place=valley), Boudhanath, Swayambhunath, Kathmandu Durbar Square, Pashupatinath or Dharahara. The menu can copy a link to that view. Closing a road from a place brings the nearby road into focus.

Drag with one finger to move the map. Double-tap to zoom in. Pinch or twist with two fingers to zoom or rotate. Slide both fingers vertically to tilt. Tap **Walk**, push the joystick to move and drag the street to look around. Tap **Map** to return. Tap another mapped road or use the magnifying glass to find it in English or Nepali. The pause button stops the moving traffic and birds. The animation starts paused if your device prefers reduced motion. On devices without WebGL, use the overview or search.

## Save or share

Open the menu and select **Copy street link** to share the current location. Quick closures reset on reload. To keep a scenario or close multiple streets, select **Advanced editor**. Choose **Close road** and **Run simulation** there. The editor saves changes in this browser. Use **Scenario actions** to import or export a scenario. **City map** opens the network overview.

The model uses synthetic trips. The moving vehicles illustrate directional flows and travel times. The buildings use OpenStreetMap outlines with estimated heights and illustrative details. See [data sources and photo references](docs/DATA_SOURCES.md).

## Run locally

Use the Node version in [`.node-version`](.node-version). The browser runs the model and saves the active scenario locally. The app serves its own map geometry and fonts, with no account, API key, or external tile service.

```sh
npm ci
npm run dev
```

Open the address printed by Vite and follow the steps above.

```sh
npm run check
npm run preview
```

`npm run check` covers formatting, lint, types, unit tests, and the static build. To run browser checks, point `KATHMANDU_CHROMIUM_PATH` at an installed Chromium-compatible executable or use an installed Playwright Chromium. The browser suites are `npm run test:e2e`, `npm run test:a11y`, and `npm run test:visual`. CI uses the runner’s installed browser. [Playwright browser docs](https://playwright.dev/docs/browsers)

## Data and model

- **Illustrated** buildings and landmarks use [mapped locations and photo references](docs/LANDMARKS.md). The [terrain](docs/TERRAIN.md) combines USGS elevation with modified Copernicus Sentinel data (2025). Distant peaks use exaggerated relief. Individual buildings, vegetation, vehicle models and pedestrian access are approximate.
- **Mapped** streets and the approximate municipal outline come from a December 7, 2026 OpenStreetMap snapshot. The experiment graph covers 1,318 selected road segments and limited boundary connections. Find coverage, dates, checksums and attribution in [Data Sources](docs/DATA_SOURCES.md).
- **Estimated** speed and capacity assumptions supply gaps in mapping and make congestion costs computable. See the road inspector and **Open Data** for the assumptions that apply to a particular run.
- **Synthetic** origin–destination demand and the Braess teaching fixture make experiments reproducible. The bundled demand represents a constructed study hour.
- **Hypothetical** closures apply only to a local experiment. Each comparison reports disconnected demand alongside travel time and solver convergence.

User equilibrium routes demand toward individually cheapest paths as links become congested. System optimum uses marginal link costs to account for the delays an additional traveler imposes. Both models use static demand and link costs. The current scope has no turn-restriction enforcement, calibrated trip counts, queue spillback, or signal control. See [Math](MATH.md), [Architecture](ARCHITECTURE.md), and the [Roadmap](ROADMAP.md).

## Contribute and reuse

See [Contributing](CONTRIBUTING.md) for development workflow, math changes, and data issues. Code uses the [MIT License](LICENSE). Source data and fonts have separate terms in the [Data Policy](DATA_POLICY.md) and [Notices](NOTICE.md).

GitHub Pages serves the static build from the root of the `gh-pages` branch. The source lives on `main`. The app has no recurring service requirement. [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) · [GitHub Actions billing and usage](https://docs.github.com/en/actions/concepts/billing-and-usage)
