# ADR 0001 · Static browser runtime

**Status** Accepted for Foundation.

Build a React and TypeScript app with Vite and serve local assets from a static host. Run assignment in a dedicated Web Worker. Prepare licensed geographic datasets offline in Python. Use hash routing for navigation on project URLs.

This fits a free civic-tech tool and keeps traffic experiments usable independently of optional services. The browser carries numerical and rendering work, so maintainers need production bundle and worker benchmarks before growing to a full municipal network. Offline preparation gives reusable provenance and schema validation between commits. Static deployment also means observations, when available, have snapshot timestamps, and user scenarios belong to browser storage or an explicit export.

Use MapLibre with local geometry to keep rendering stable and give the app control over its attribution. Revisit transport as data grows. A switch to PMTiles depends on measured asset costs and verified byte-range responses from the chosen static host.
