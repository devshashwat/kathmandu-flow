# Kathmandu Flow

**[Open the traffic playground](https://devshashwat.github.io/kathmandu-flow/#/playground)** · [Try the Braess lesson](https://devshashwat.github.io/kathmandu-flow/#/learn) · [Explore the data](https://devshashwat.github.io/kathmandu-flow/#/open-data)

**Understand the traffic. Redesign the city.**

Kathmandu Flow is a browser-first traffic playground for Kathmandu Metropolitan City. Explore mapped streets, close or reopen a road as a hypothetical change, and compare how two assignment models redistribute synthetic demand. The Learn view uses the same solver to explain Braess’s paradox.

[![Open the Kathmandu Flow traffic playground](docs/screenshots/explore.png)](https://devshashwat.github.io/kathmandu-flow/#/playground)

## Explore the streets

Start at Kanti Path or jump to New Road, Ratna Park or Swayambhu. Drag the map to move, use the curved arrows to rotate and press **Pause** to freeze the traffic. **City map** shows the whole network. **3D streets** returns to your selection. Search works in English and Nepali. Choose **Copy street link** to share the selected segment. The link leaves your saved edits private. Use the expand icon for a full-screen map in supported browsers.

The buildings use OpenStreetMap footprints with illustrative colors and estimated heights where needed. The cars illustrate the model's flow and travel times. Street details load on demand. You can still search and simulate on devices without WebGL.

## Try a closure

1. Open the playground and select **Simulate closure**. The first experiment closes a stretch of Kanti Path and runs the model. Pick another road on the map or search by its English or Nepali name to try the same experiment there.
2. Choose **See what changed**. The comparison lists the largest increases and decreases on named streets. Each number describes one direction on a segment. Select a street under **Where traffic shifted** to visit it in 3D.
3. Select **Undo** to restore the previous scenario. To try another street, use **Road search**, choose a segment, select **Close road**, then **Run simulation** and **See what changed**.

If you return to a saved closure, choose **Run simulation** to recalculate it. To start fresh, open **Scenario actions** and choose **Reset scenario**. Export the scenario first if you want to keep it.

The traffic comes from synthetic trips. The comparison illustrates how the model responds to a closure and cannot predict live road conditions.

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

- **Mapped** streets and the approximate municipal outline come from a December 7, 2026 OpenStreetMap snapshot. The experiment graph covers 1,318 selected road segments and limited boundary connections. Find coverage, dates, checksums and attribution in [Data Sources](docs/DATA_SOURCES.md).
- **Estimated** speed and capacity assumptions supply gaps in mapping and make congestion costs computable. See the road inspector and **Open Data** for the assumptions that apply to a particular run.
- **Synthetic** origin–destination demand and the Braess teaching fixture make experiments reproducible. The bundled demand represents a constructed study hour.
- **Hypothetical** closures apply only to a local experiment. Each comparison reports disconnected demand alongside travel time and solver convergence.

User equilibrium routes demand toward individually cheapest paths as links become congested. System optimum uses marginal link costs to account for the delays an additional traveler imposes. Both models use static demand and link costs. The current scope has no turn-restriction enforcement, calibrated trip counts, queue spillback, or signal control. See [Math](MATH.md), [Architecture](ARCHITECTURE.md), and the [Roadmap](ROADMAP.md).

## Contribute and reuse

See [Contributing](CONTRIBUTING.md) for development workflow, math changes, and data issues. Code uses the [MIT License](LICENSE). Source data and fonts have separate terms in the [Data Policy](DATA_POLICY.md) and [Notices](NOTICE.md).

GitHub Pages serves the static build from the root of the `gh-pages` branch. The source lives on `main`. The app has no recurring service requirement. [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) · [GitHub Actions billing and usage](https://docs.github.com/en/actions/concepts/billing-and-usage)
