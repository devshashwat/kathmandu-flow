# Kathmandu Flow

Kathmandu Flow is an open-source traffic modeling and road-network playground for Kathmandu Metropolitan City. Keep geography, modeled demand, and hypothetical changes traceable. The production build runs as static files with browser workers and locally served assets, with zero required paid services or accounts.

Preserve user changes and inspect the working tree before editing. Get user authorization before deployment, publication, tagging, or executing a third-party skill installer or hook.

## Working commands

Run `npm ci` after checking out the repository. Use `npm run dev` for development, `npm run lint`, `npm run typecheck`, and `npm run test:unit` for targeted verification, and `npm run build` for a static production build. See the README for browser checks and preview instructions.

## Task guides

- For interface or map work, use `.agents/skills/kathmandu-product-design` and [DESIGN.md](DESIGN.md).
- For routing, assignment, or optimizer work, use `.agents/skills/traffic-modeling` and [MATH.md](MATH.md).
- For geographic, demand or observation data, use `.agents/skills/kathmandu-data`, [DATA_POLICY.md](DATA_POLICY.md), and [docs/DATA_SOURCES.md](docs/DATA_SOURCES.md).
- For substantial verification or release preparation, use `.agents/skills/release-verification` and [docs/RELEASE_CHECKLIST.md](docs/RELEASE_CHECKLIST.md).

[ARCHITECTURE.md](ARCHITECTURE.md) covers module boundaries and static hosting. [ROADMAP.md](ROADMAP.md) defines milestone scope.
