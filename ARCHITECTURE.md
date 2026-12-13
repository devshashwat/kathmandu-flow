# Architecture

Kathmandu Flow builds into static files with React, TypeScript and Vite. The application opens directly into the workspace and uses hash navigation for Explore, Playground, Model Lab, Learn and Open Data. Reloading a hash route requests the same document from the server. The relative Vite base (`./`) keeps built assets addressable under both a project subpath and the host root. Resolve local asset URLs with `import.meta.env.BASE_URL`.

```mermaid
flowchart LR
    A["Versioned local assets"] --> B["Asset loader and provenance"]
    B --> C["MapLibre layers"]
    B --> W["Dedicated assignment worker"]
    D["React workspace"] --> C
    D -->|"network version, scenario version, mode and request ID"| W
    W -->|"progress, result or error"| D
    D --> E["Scenario history in browser"]
```

## Runtime boundaries

`src/app` coordinates route and scenario state. `src/features` and `src/components` render forms, road inspection, results and lessons. The assignment kernel in `src/core` takes a directed graph and demand independently of React or MapLibre. `src/workers` owns browser messaging, progress and cancellation. Every solve is associated with the originating request, network and scenario version. Changing the scenario invalidates a pending result so a late response cannot modify a newer comparison.

MapLibre renders local geometry in layers. Road selections map back to stable road IDs and directed graph edges. The numerical solver works with edge and node identifiers, travel costs and OD demand. Geography stays with the renderer and data loader. A selectable Canvas overview renders while WebGL initializes and remains usable if WebGL fails. The keyboard-accessible road list provides another path to the inspector and scenario controls.

## Assets and scenarios

`public/data/manifest.json` identifies versions, provenance and checksums for bundled data. The loader treats asset data as input. See [Data Policy](DATA_POLICY.md) for licenses, freshness and the distinction between geographic source data and simulation assumptions. Local assets support an offline build and a locally served app. Hosted offline continuity and browser cache behavior are a separate concern.

The playground keeps a baseline and reversible road closures. Edits change the directed edges available to route search and increment the scenario version. The current closure-only JSON envelope includes its schema version, base network and demand versions, deterministic seed, assignment mode, and hypothetical interventions. It rejects incompatible versions, unknown or duplicate edge IDs, invalid seeds, more than 500 closures, and files larger than 64 KiB. The active scenario is stored in localStorage. IndexedDB is a candidate for a richer saved-scenario library.

The current study area fits compact JSON and GeoJSON. Richer cartography can move to packaged vector tiles as size measurements warrant it. A PMTiles archive requires a verified production host that supports range requests. Optional observation snapshots can ship as separate assets with provenance and expiry. Simulations use the bundled graph and demand independently of those snapshots.

## Verification and deployment

The default public target is a GitHub Pages project. Build and verify the project base path, hashes, local data, accessibility and asset footprint before a deployment. Keep workflow permissions low, pin third-party Actions to reviewed full commit SHAs, and wait for user authorization before publishing.

Set budgets from repeatable production measurements that capture compressed entry bundle size, largest data assets, model runtime by graph size and browser map responsiveness during a solve. The map uses a 0.1% relative gap target and a 5,000 ms per-request runtime guard for its baseline and experiment. The small analytical Braess demonstration uses the tighter kernel default of 0.0001%. Worker progress is reported at most ten times per second. The worker yields between solver iterations to receive cancellation and replacement requests. See [ADR 0001](docs/adr/0001-static-browser-runtime.md) and the production verification checklist.

## Hosting limits

As checked on December 8, 2026, GitHub recommends staying under 1 GB for a Pages source repository. A published site has a 1 GB limit, deployments time out after 10 minutes, and bandwidth has a soft limit of 100 GB/month. GitHub also lists a soft rate limit of 10 builds/hour for its standard Pages builder, which does not apply to its custom GitHub Actions publishing workflow. GitHub lists standard hosted runners as free for public repositories. The app runs from the built artifacts without scheduled workflows. [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) · [GitHub Actions usage](https://docs.github.com/en/actions/concepts/billing-and-usage)

## Reference performance

The production build contains 5.14 MB of files. At gzip level 9 the entry JavaScript is 88 kB, the initial CSS is 16 kB, the dynamically imported MapLibre chunk is 302 kB, its worker is 151 kB, and the two largest map and graph data files are 421 kB combined. These are compressed file sizes before request headers.

Three runs of the static build at a repository subpath in headless Chromium 156 used a 1440 × 900 viewport and software WebGL. Navigation to the selectable overview took 0.86–1.06 s. Full WebGL readiness took 7.92–13.43 s. Two segment selections on Kanti Path took 1.05–1.17 s from the Run button through the completion announcement after the map had loaded. In one pointer-selected closure, 529 other directed segments changed by more than 1 PCU/h. Both scenarios in that comparison met the 0.1% relative gap target with 0 PCU/h unserved. These timings characterize this test environment.

In the Codex Cloud workspace on December 8, 2026, the Braess kernel ran under Node 24.22.3 using a local Rolldown bundle, with 100 warmup runs then 1,000 measured solves per case. The four-node graph has five directed edges and one OD pair at 4,000 PCU/hour. Open-shortcut SO converged in 273 iterations at a relative gap of 9.70 × 10⁻⁷, with a 1.33 ms median and 1.83 ms 95th percentile. The other three cases converged in zero or one iteration, from 0.011 to 0.015 ms median. These timings measure the numerical kernel in isolation. Browser messaging and rendering add work.

A separate three-runs-per-case Node kernel measurement used the bundled map graph (1,106 nodes, 2,145 directed edges and 12 synthetic OD pairs). At the workspace's 0.1% target, open-network baseline time ranged from 179 to 228 ms for UE and from 644 to 712 ms for SO. A modeled Ringroad closure ranged from 325 to 840 ms for UE and from 2,999 to 4,960 ms for SO. A modeled Durbar Marg closure ranged from 383 to 435 ms for UE and from 1,804 to 2,096 ms for SO. All cases in these measurements met the map's gap target. These are shared-workspace timings for selected scenarios.

## Street Playground

The root and `#/playground` routes mount a temporary experiment using the same assignment worker as the editor. The editor at `#/editor` and the atlas at `#/explore` retain the saved scenario. A road query in the hash selects a segment without transferring the scenario.

The Three.js module loads on demand. It decodes nearby zoom-15 vector tiles into a local metric frame. The renderer batches architecture and ground geometry, caches the opaque color and depth buffers for a fixed view and draws instanced traffic and wildlife against that depth. A camera change refreshes both buffers. Search, numerical comparisons and a 2D overview remain available without WebGL.
