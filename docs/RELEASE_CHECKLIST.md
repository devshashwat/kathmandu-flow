# Release checklist

- Verify clean installation, formatting, lint, TypeScript, numerical fixtures and Playwright journeys.
- Verify the production build using a project base, all hash routes, correctly resolved assets, the worker and data attribution.
- Inspect desktop, tablet and phone captures. Exercise keyboard focus, reduced motion, simulation announcements, the map list alternative and invalid or missing data.
- Confirm licenses, provenance, checksums and observed/modeled labels. Confirm no credential, unsupported data asset or unnecessary dependencies are part of the build.
- Record production asset sizes, reference worker timings and known limitations. Verify byte-range behavior if PMTiles is part of the release.
- Update README and the changelog, obtain publication approval, and verify access on the final URL after publication.

## Vertical-slice verification

- Local installation, formatting, lint, types, build, 26 Vitest checks, four Python data checks and the npm audit passed.
- Chromium passed 17 checks against the static build under a repository-style subpath. Coverage included the one-click Kanti Path example, manual road closure and comparison, undo and redo, scenario JSON round-trip, invalid imports, keyboard and touch controls, offline status, WebGL fallback, the Braess figures and automated accessibility.
- The keyboard and Kanti Path tests passed on rerun with a 45-second browser wait. Software WebGL on the two-core test runner delayed rendering during map startup. The solver retains its five-second runtime budget.
- Reviewed atlas, Braess and Open Data captures at 1440 × 900, 1280 × 800, 768 × 1024 and 390 × 844. [Reference capture](screenshots/explore.png)
- Verified the [public GitHub Pages site](https://devshashwat.github.io/kathmandu-flow/) on December 12, 2026. All 19 files downloaded from the public URL matched the production build from source commit `265964d` byte for byte.
- Manual screen-reader review, cross-browser checks and Lighthouse remain pending.

## Street Playground verification

- Exercised the temporary closure, before and after comparison, result details, reopening, search, link sharing, reduced motion and the WebGL fallback in Chromium. Automated accessibility checks covered the mobile scene and search sheet. Inspected portrait, landscape, tablet and desktop layouts. Physical phones and manual screen reader checks remain unverified.
- The Three.js scene loads on demand (about 146 KB compressed JavaScript). A phone-sized startup capture is about 59 KB. Geometry, animated models and illustration code leave the assignment worker and its time budget unchanged.
- Verified 26 unit tests, five snapshot tests, a production build under a repository subpath and the production dependency audit. Source and design references are in the data registry and design guide.
