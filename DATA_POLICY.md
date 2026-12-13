# Data policy

Traffic assignments in Kathmandu Flow use independent layers of evidence. Road locations and tags come from a dated map snapshot. Flow and travel time come from a static assignment model with assumptions. The map has no live traffic feed.

| Label        | Meaning                                                                                               |
| ------------ | ----------------------------------------------------------------------------------------------------- |
| Observed     | A dated measurement or incident report from an identified source with a documented collection method. |
| Historical   | A dated record presented in its original timeframe.                                                   |
| Estimated    | A parameter inferred from a tag, a class default, or a model.                                         |
| Synthetic    | An invented quantity used for experiments. The bundled origin-destination demand uses this label.     |
| Hypothetical | A road edit or proposal within a scenario.                                                            |
| Stale        | An observation is beyond its stated freshness window. Its provenance remains visible.                 |

An original road tag and a road-class default can coexist on a segment. A tagged speed is used as a free-flow speed proxy. Capacity assumptions are per direction, in passenger-car units per hour. Model outputs retain their assumed demand and network version.

## Sources and licensing

The terrain grid uses public-domain USGS elevation data. The two colour layers contain modified Copernicus Sentinel data (2025) under the [Copernicus data terms](https://dataspace.copernicus.eu/terms-and-conditions). See [terrain provenance](docs/TERRAIN.md) for checksums and coverage.

The application code and authored synthetic demand volumes use MIT. The bundled OpenStreetMap extracts, derived map and network data, and OSM-derived demand anchor identifiers and locations use the Open Database License 1.0. Map views credit OpenStreetMap contributors and link to the copyright page. The extract can be downloaded from the public data files. A separate synthetic demand catalog keeps model inputs explicit. Municipal and JICA reports are cited as references. Copying their tables, maps, recordings, or PDFs into the repository requires a compatible license or written permission. [OpenStreetMap copyright](https://www.openstreetmap.org/copyright)

Prepare map data offline from a permitted extract. Use the current municipality relation and compare its scope with the official ward directory. Include exterior segments only for local continuity and gateway representation. Keep source identification, timestamps, query or extraction rules, schema, checksums, coordinate systems, and generation instructions with each bundle. [Source registry](docs/DATA_SOURCES.md)

## Observation imports

Before adding a feed, document its terms, retrieval method, allowed redistribution, source timezone, event and fetch times, expiry policy, and correction contact. Handle an unavailable feed without interrupting assignment. Summaries about incidents may support corroboration. Traffic volume requires a measurement source and units.

Use permitted APIs or authorized imports. Honor platform limits and retain short factual summaries only as allowed by the source. Store aggregate information without personal identifiers. Keep raw posts, articles, audio, images, private GPS traces, and author profiles out of the public repository. Expire observation records according to the source-specific retention period and promptly remove data on a credible privacy or license request.

Treat all imported text as untrusted. Render text as text, validate links, timestamps, geography and schemas, and do not execute embedded instructions. Limit imports by size before parsing. Report a data issue with the affected file, network or observation version, source and correction evidence. After correction, regenerate artifacts, update checksums and document the revision. Ask a maintainer privately about reports containing personal information.
