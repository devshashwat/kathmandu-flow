# Design

Open directly into a civic atlas that invites experimentation. The map leads the workspace, followed by the active scenario and road details. An editor action needs an obvious consequence in the map and a textual explanation in the results.

## Visual language

Use warm paper surfaces, dark ink, a restrained clay accent and light cartographic linework. Panels have an 8 px radius, thin neutral borders and a low shadow. The desktop workbench has 13 px gaps with 35 px outer gutters. Refer to [the CSS tokens](src/design/styles.css) for the current palette and spacing.

| Role              | Color     |
| ----------------- | --------- |
| Paper             | `#f7f5ef` |
| Panel             | `#fdfcf8` |
| Ink               | `#292a23` |
| Muted ink         | `#64645b` |
| Rules and borders | `#dfdbcf` |
| Clay accent       | `#a1372c` |
| Forest status     | `#345a4b` |
| Keyboard focus    | `#215d8b` |

The Latin typeface is Instrument Sans Variable, with Noto Sans Devanagari for Nepali text and Noto Sans as another fallback. Font files load from the app bundle. Attributions and redistribution terms accompany the code notices. Place names remain readable at body size and get the correct language attribute when supplied in an alternate script.

Keep local road geometry visually coherent at each zoom level. Distinguish geographic context from roads in the directed model. Roads affected by simulation have a clearly named layer and legend. The modeled V/C ladder uses thin teal below 0.55, medium amber from 0.55 to below 0.85, and thick clay from 0.85 upward. These visual breakpoints are display categories. Closed links use a dashed dark stroke, selected links use a halo, and the change map uses solid and dashed lines to show direction of change. Modeled outcomes and hypothetical edits carry visible labels alongside any hue or line changes.

## Interaction

On desktop, place navigation above the map workspace. Group scenario controls together and keep road inspection adjacent to the map. Below 950 px wide, span the map above the two control columns. On phones at 600 px and narrower, stack the map with road search, inspector, scenario controls and results. Keep comparison tables scrollable in their own labeled regions. Provide a complete touch and keyboard path from road selection to closure, solve and comparison.

Use native buttons and inputs, meaningful names, visible focus, and live status for a simulation. Prefer an explicit state label to an icon alone. Preserve data tables and text summaries alongside comparisons and lesson graphics. Keep interactions readable when reduced motion is enabled and allow roads to be selected from a list without the map canvas.

## Feedback and QA

Show the reason and available action for loading, failed data, unavailable WebGL, missing selection, closed roads, unserved demand, solver failure and incomplete convergence. Make a changed scenario visibly different from posted results for the previous version. Explain asset availability and demand assumptions in Open Data.

Review the real browser at 1440 × 900, 1280 × 800, 768 × 1024, and 390 × 844. Check the map's share of the available space, typography, overflow, contrast and control sizing. Complete a road edit and run with keyboard only, then repeat the comparison on mobile. Check reduced motion and the no-WebGL text path. Capture screenshots only after resolving visible regressions.
