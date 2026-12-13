# Design

Open directly on Durbar Marg with a single closure action. The map leads the workspace, followed by the active scenario and road details. An editor action needs an obvious consequence in the map and a textual explanation in the results.

## Visual language

The advanced editor pairs a question about the selected street with an interactive map. Keep the question, action, and street illustration on the same white surface. The black line drawing shows a bus and scooter in front of Kathmandu's pagodas. Vermilion ties the bus, road underline, and active navigation to the same palette. Reserve solid black buttons for the experiment and run actions. Separate road editing and results with rules. Keep shadows for controls floating over the map.

| Role                | Color     |
| ------------------- | --------- |
| Paper               | `#ffffff` |
| Ink                 | `#101112` |
| Muted ink           | `#505458` |
| Rules               | `#d6d9da` |
| Illustration accent | `#ff4829` |
| Action text         | `#c12d14` |
| Open road           | `#006b5c` |
| Keyboard focus      | `#165fbd` |

The Latin typeface is Instrument Sans Variable, with Noto Sans Devanagari for Nepali text and Noto Sans as another fallback. Font files load from the app bundle. Attributions and redistribution terms accompany the code notices. Place names remain readable at body size and get the correct language attribute when supplied in an alternate script.

Keep local road geometry visually coherent at each zoom level. Distinguish geographic context from roads in the directed model. Roads affected by simulation have a clearly named layer and legend. The modeled V/C ladder uses thin teal below 0.55, medium amber from 0.55 to below 0.85, and thick red from 0.85 upward. These visual breakpoints are display categories. Closed links use a dashed dark stroke, selected links use a halo, and the change map uses solid and dashed lines to show direction of change. Modeled outcomes and hypothetical edits carry visible labels alongside any hue or line changes.

## Interaction

In the editor, start with the street question and the map side by side. The road label stays anchored as the map moves. Use the map search or pick a road directly. A single action runs a hypothetical closure of the selected segment. The strip below the map supports manual closures, inspection, model settings and history. Keep the road details expandable.

At 900 px and below, span the map across the workspace. On phones, keep the search and layers above the road network. Preserve a complete touch and keyboard path from road selection to closure, solve and comparison. Show all four comparison columns on small screens.

Use native buttons and inputs, meaningful names, visible focus, and live status for a simulation. Prefer an explicit state label to an icon alone. Preserve data tables and text summaries alongside comparisons and lesson graphics. Keep interactions readable when reduced motion is enabled and allow roads to be selected from a list without the map canvas.

## Feedback and QA

Show the reason and available action for loading, failed data, unavailable WebGL, missing selection, closed roads, unserved demand, solver failure and incomplete convergence. Make a changed scenario visibly different from posted results for the previous version. Explain asset availability and demand assumptions in Open Data.

Review the real browser at 1440 × 900, 1280 × 800, 768 × 1024, and 390 × 844. Check the map's share of the available space, typography, overflow, contrast and control sizing. Complete a road edit and run with keyboard only, then repeat the comparison on mobile. Check reduced motion and the no-WebGL text path. Capture screenshots only after resolving visible regressions.

## Street exploration

Explore opens at city scale. The advanced editor frames the selected street in 3D. Keep the city overview one action away. A completed closure zooms out for context and each named change links back to its own segment. Shared street links identify a segment and leave the recipient's local scenario intact. Keep the city colors quiet enough to distinguish the selected street and traffic colors. Stop animated vehicles for reduced motion, while moving the map and when the tab is hidden. The change overlay uses lines only.

## Mobile Playground

Use an edge-to-edge street view. Keep the question and primary action together at the bottom. A closed road changes color and gains a text label and barriers. Show a destination people can visit, with detailed comparisons in a dismissible sheet. Keep the editor and saved scenarios under the menu. The 3D view pauses behind sheets and respects reduced motion. A static capture of the same scene covers initial loading on Durbar Marg.

The primary controls have 48 CSS pixel touch targets. The layout draws on [Android accessibility guidance](https://developer.android.com/guide/topics/ui/accessibility/apps), [W3C target size guidance](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) and [Nielsen Norman Group's bottom sheet guidelines](https://www.nngroup.com/articles/bottom-sheet/).
