# Data sources

## Bundled snapshot

The [street detail layer](MAP_DETAILS.md) adds mapped roadside objects and boundaries from the same Nepal extract as the street graph. Its source record includes counts, bounds, processing steps and checksums.

| Asset                                      | Source and date                                                                                             | License and role                                                                                                     |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Directed arterial graph and street context | OpenStreetMap contributors via Geofabrik's Nepal PBF, replication sequence `4516` at `2026-12-07T21:21:35Z` | ODbL 1.0. Road geometry, topology, names and tags.                                                                   |
| Municipal outline                          | OpenStreetMap administrative relation `12394677`, version `21`, retrieved `2026-12-08`                      | ODbL 1.0. Approximate Kathmandu Metropolitan City study outline.                                                     |
| Synthetic OD                               | Kathmandu Flow's hand-authored experiment catalog, `kmc-synthetic-demand-v1`                                | Twelve illustrative PCU volumes are MIT project material. OSM-derived node IDs and snapped coordinates are ODbL 1.0. |
| Braess network                             | Kathmandu Flow's authored analytical fixture                                                                | MIT project material. A separate hypothetical model used in Learn.                                                   |

The municipal outline is from the current OSM relation with `admin_level=7` and the English and Nepali names for Kathmandu Metropolitan City. Its full relation response has ward relations numbered 1 through 32. The official KMC [ward directory](https://kathmandu.gov.np/np/wards) independently lists wards 1 through 32. The official [municipal introduction](https://kathmandu.gov.np/np/about-us) describes a city area of 50.67 km². The OSM polygon is valid, contains the official office location, and measures 49.55 km² in EPSG:32645. The different area values matter if comparing geometry or published statistics. Use the OSM outline for the model's local study extent and consult an authoritative survey for legal boundary interpretation. [OSM boundary relation](https://www.openstreetmap.org/relation/12394677)

The bundled graph includes selected arterials, arterial links and named unclassified ways with motor access. Each segment retains its OSM way ID, direction, selected access and structure tags, geometry, length, confidence and assumptions. Shared OSM node IDs define graph intersections. The extractor preserves parallel directed edges and keeps a short source-node continuation where it crosses the municipal outline. Some local streets appear for geographic context and are outside the simulation graph. Explicit turn restrictions, conditional accesses and detailed signal phases require a later dataset iteration. [OSM copyright](https://www.openstreetmap.org/copyright)

| Highway class | Default speed (km/h) | Default lanes, total | Modeled capacity per allocated lane (PCU/h) |
| ------------- | -------------------: | -------------------: | ------------------------------------------: |
| Motorway      |                   65 |                    2 |                                       1,500 |
| Trunk         |                   50 |                    2 |                                       1,150 |
| Primary       |                   42 |                    2 |                                         900 |
| Secondary     |                   35 |                    2 |                                         750 |
| Tertiary      |                   28 |                    2 |                                         620 |
| Unclassified  |                   22 |                    2 |                                         425 |

These are low-confidence engineering placeholders. Speeds result from a class hierarchy intended to represent different design speeds. Numeric OSM speed tags, where available, override the default as free-flow proxies. Link classes use one default lane and a speed capped at 28 km/h. Capacity varies by class as a proxy for interruptions and is always assigned, using all lanes for one-way segments and half the total rounded down with a minimum of one lane per modeled direction for two-way segments. For sensitivity studies, the first useful nominal ranges are 70–130% of speed, one lane above and below the allocation with a minimum of one, and 50–150% of capacity. OSM highway, lane and speed tags can be incomplete. No calibration to local measurements has been performed.

The [manifest](../public/data/manifest.json) records versions, exact SHA-256 digests, output sizes, projections, boundary metadata and upstream input hashes. The extract workflow lives in [tools/data](../tools/data/README.md). Road geometry uses WGS 84 for display and UTM zone 45N for metric analysis.

## Reference sources for future work

JICA transport and traffic management studies provide historical and institutional context. They are literature references and their charts or tables are outside the distributed data. [2012 survey](https://openjicareport.jica.go.jp/737/737/737_116_12082459.html) · [2019 data collection](https://openjicareport.jica.go.jp/710/710/710_116_12345484.html) · [2025 project report](https://openjicareport.jica.go.jp/710/710/710_116_12391397.html)

Traffic police notices and Department of Roads advisories may inform future observation imports. Confirm source terms, collection coverage and reuse permission for each adapter. [Nepal Traffic Police](https://traffic.nepalpolice.gov.np/notices/40/) · [Department of Roads](https://www.dor.gov.np/home/page/highway-traffic-updates)

## 3D street context

The [city index](../public/data/city/index.json) records the source hash, network version, generator, timestamp and SHA-256 for every tile. © OpenStreetMap contributors, [ODbL 1.0](https://www.openstreetmap.org/copyright). The same Geofabrik extract and study boundary as the road network supply 148,782 building outlines, 649 green areas and 3,892 paths or service ways. Counts refer to valid source ways before tile cutting. The first node must fall within the municipal bounding box and a representative point must lie inside the municipal polygon. Individual ways may extend beyond it. Relation-only features and some complex courtyards are missing.

Building heights use numeric heights in metres or 3.2 metres per mapped storey, rounded to metres for values from 1 to 100 m. The fallback is 4 m for small outbuildings and an illustrative 7, 10, 13 or 16 m for other buildings, assigned deterministically by way ID. Roof caps, colors and shadows are decorative. These features have no effect on routing. Small moving vehicles illustrate assigned directional flow and travel time from synthetic demand. Density is sampled and capped for legibility. No actual vehicles are tracked.

## Street illustration and photo references

The Playground uses the same city tiles and graph as the editor. The opening road is OpenStreetMap way 171215507. Ghanta Ghar at Tri-Chandra Campus and the shrine at Rani Pokhari are original landmark models near ways 194744621 and 112448570. Placement is approximate. The tower, roofs, facades, road markings, trees, shadows and pedestrian activity are illustrative. The surroundings may be incomplete near the study boundary. The loading pictures in `public/street` and the Playground screenshot show the app's own rendering of © OpenStreetMap contributors' data.

References reviewed for street colors, vegetation, landmarks and urban density include [Ghantaghar and Jacaranda](https://commons.wikimedia.org/wiki/File:Ghantaghar_and_Jacaranda.jpg), [Kathmandu City during monsoon](https://commons.wikimedia.org/wiki/File:Kathmandu_City_during_monsoon.jpg), [Kathmandu City on lockdown](https://commons.wikimedia.org/wiki/File:Kathmandu_City_on_lockdown.jpg), [Ratna Park](https://en.wikipedia.org/wiki/Ratna_Park) and [Kathmandu Valley](https://en.wikipedia.org/wiki/Kathmandu_Valley). The photographs remain with their original hosts.

Traffic uses the bundled synthetic trip table. Each modeled link samples vehicle density from assigned hourly flow multiplied by travel time in hours. The renderer limits crowding, loops markers on segments and varies their appearance. Buses, cars and motorbikes are illustrative. Vehicles do not follow individual trips through junctions. Birds and pedestrians are decorative. The comparison uses the assignment solver's outputs independently of the animation.

## Valley and landmarks

The [terrain notes](TERRAIN.md) give source dates, download paths, processing commands, resolution, coverage and checksums. Global GMTED2010 and SRTM terrain data courtesy of the U.S. Geological Survey via AWS Terrain Tiles. Contains modified Copernicus Sentinel data (2025). The colour layers, local vegetation mask and elevations are for illustration only. These credits also cover the app's loading pictures and screenshots.

The [landmark notes](LANDMARKS.md) identify the OpenStreetMap anchors, photographed monuments and modeling limits. The renderer draws nearby mapped buildings and uses simplified representatives from the same footprints at intermediate distances. Outside that coverage it displays satellite imagery and relief. Distant mountains use exaggerated vertical scale. Site names in Places identify viewpoints. The nearby road named on the card is the target of the traffic experiment.

Additional visual references for original models include [Asan](https://en.wikipedia.org/wiki/Asan,_Kathmandu), [Indra Chok](https://en.wikipedia.org/wiki/Indra_Chok,_Kathmandu), [Thamel](https://en.wikipedia.org/wiki/Thamel), [Tri-Chandra Campus](https://en.wikipedia.org/wiki/Tri-Chandra_Multiple_Campus), [Rani Pokhari](https://commons.wikimedia.org/wiki/File:Rani_Pokhari_2020-IMG_0226.jpg), [Garden of Dreams](https://commons.wikimedia.org/wiki/File:Garden_of_dreams,_Thamel_05.jpg), [Sajha Yatayat](https://sajhayatayat.com.np/), [Safa Tempo](https://commons.wikimedia.org/wiki/File:Safa_Tempo,_Kathmandu,_Nepal.JPG) and [taxis in Nepal](https://commons.wikimedia.org/wiki/Category:Taxis_in_Nepal). Vehicle types, storefront names, architecture and individual tree positions are estimates. Street photography stays on the source sites.

## Kathmandu Quest

The [478 candidate sites](https://github.com/devshashwat/kathmandu-flow/blob/main/src/street/sights.json) use the 2026-12-07 Geofabrik Nepal snapshot and municipal polygon (© OpenStreetMap contributors, ODbL 1.0). Generated 2026-12-15 UTC. Each row contains longitude, latitude, illustrative category, estimated width in metres and a type-prefixed OSM ID. We use bounding box centres, exclude large sites over 25 metres and near duplicates, and suppress overlaps with detailed models. Architecture and pedestrian movements are illustrative.

```sh
tools/data/.venv/bin/python tools/data/scripts/prepare_sights.py /path/to/nepal.osm.pbf > src/street/sights.json
./node_modules/.bin/prettier --write src/street/sights.json
```

SHA-256 `a76f438a59c9d71ceb1ffb04d1e6f855ac694c14a858bde1de6674049e5471bd`

## Kathmandu Stories

The 2026-12-15 UTC story catalog in `src/street/stories.ts` was hand-authored using the same 2026-12-07 Geofabrik snapshot (© OpenStreetMap contributors, ODbL 1.0). Each stop contains a longitude and latitude, meeting offset in metres east and south, bearing in radians, approach distance in metres and fictional dialogue. Coordinates come from the following records.

- Café nodes and nearby approach ways, in story order, are Snowman 2166606917 / 58473054, Himalayan Java 2166597514 / 24684286, Roadhouse 4400954924 / 133051041, French Bakery 3316989679 / 301924810 and Kar.ma Coffee 5948298807 / 753805287. The businesses may have changed since mapping. [Roadhouse Thamel](https://www.roadhousenepal.com/restaurants/thamel) describes the mosaic and wooden décor. See also [Himalayan Java](https://himalayanjava.com/). Storefronts and meeting spots are illustrative. No business photos or logos are distributed.
- Delivery segments use the project network, with OSM ways 133051043, 224839048, 171603744, 215506635, 1420153231 and 120430420. These are short game approaches. Directions, kerbs and paving are approximate and unsuitable for navigation.
- Walk locations use the existing [landmark catalog](LANDMARKS.md). Participants, clothing, transactions and conversations are fictional. No reviews are transmitted.

Story catalog SHA-256 `06f6168f8bccc40508096c4448bfc5e4ea8deee6593af12c87a1851c37f83819`. The original illustrated selection artwork, generated for the project on 2026-12-15 with OpenAI image generation, is in `public/street/stories.png` (SHA-256 `189bc214d47a0722e83c26cd5c2038731790e6c76d7d78c26712377923bf16d3`). Character geometry is procedural.

## Delivery game stops

On 2026-12-16 the game added a catalog of 56 hand-authored stops in [navigation.ts](../src/street/navigation.ts) (v1, SHA-256 `098187097c7bba64793a228ab42996b8ba06489eb01a6b64cfe98c1cea36d511`). These use the bundled OSM context, existing landmark references and the road snapshot `kmc-osm-20261207-v1` above. Opening positions are in game metres east and south of 85.32° E, 27.71° N. Other seeds use longitude and latitude. Stops are projected onto connected road segments and tested for building clearance. The OSM-derived geometry is © OpenStreetMap contributors under ODbL 1.0. The vendors, meetings, traffic and payouts are fictional. The game routes are approximate and unsuitable for real travel.

## Patan and Kathmandu street overlay

On 2026-12-17 the game added 13 destinations to the [ride catalog](../src/street/navigation.ts) (v2, SHA-256 `8a45c5d5734abeafb1fa7dfefc7d1972412b020b7bf30c5af2a79a7d442350aa`). These include the Lalitpur palace district, Kumbeshwar, both sides of the Thapathali crossing, and markets in the historic centre of Kathmandu. The game uses street approaches to monuments. Entrances, paving, stalls and lane widths are approximate.

The [Patan overlay index](../public/data/patan/index.json) records the 2026-12-07 Geofabrik Nepal PBF snapshot, extraction windows, generation time, generator and SHA-256 hashes for the road list and all 14 supplementary tiles. © OpenStreetMap contributors, [ODbL 1.0](https://www.openstreetmap.org/copyright). The [road list](../src/street/patan.json) contains 640 sections. Each row holds an OSM way ID, street label, highway class, one-way flag and longitude/latitude pairs in travel order. The base Kathmandu road graph remains unchanged. The extra segments include Patan arterials and selected residential streets around Patan and Asan. The game estimates speeds and lane counts and omits some access and turn restrictions.

The `city` layer of the additional zoom-15 vector tiles contains 18,606 building outlines, 172 green areas, 486 lanes and 559 local streets. Counts refer to source ways before tile clipping. The generator excludes features with representative points inside the Kathmandu municipal polygon and uses the existing street tile rules for heights and finish colors. Coverage includes central Patan and approaches across the Bagmati. It does not cover all of Lalitpur.

Rebuild from the project root in a fresh output directory with the project's Python data dependencies, npm dependencies and GDAL installed.

```sh
python tools/data/scripts/prepare_patan.py --extract /path/to/nepal.osm.pbf --generated-at 2026-12-17T12:28:33Z
```

## Curbside game locations

Generated 2026-12-17 at 12:47:30 UTC by `node tools/data/scripts/prepare_frontages.mjs` from the December 7 Kathmandu and Patan network and building snapshots above. © OpenStreetMap contributors, [ODbL 1.0](https://www.openstreetmap.org/copyright). The original and supplementary network geometry is unchanged.

[frontages.json](../src/street/frontages.json) v1 has SHA-256 `d05073e70f58236a01d72008cbcb24a91a7134740cc6f8a11488a68ab96e8025`. Keys reference ride stops. Each array contains candidate sites. The road approach (`road`) and waiting position (`curb`) are east and south offsets in metres from 85.32° E, 27.71° N. The estimated setback to a building is `depth` in metres. The generator checks road width and nearby buildings, water, monuments and carts. There are 23 candidate commercial sites and 99 home sites across 33 districts. [deliverySites.ts](../src/street/deliverySites.ts) selects 16 food counters and six starting positions. Near Koteshwar and Basundhara the chosen residential sites are about 400–560 m away from the Ring Road landmarks.

Starting positions, counters, customers, house numbers and gates are fictional game elements. The model does not identify real delivery locations or residents.
