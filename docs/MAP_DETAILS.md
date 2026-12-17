# Kathmandu and Patan street details

Kathmandu Flow draws small roadside features from © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), licensed under the [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Download the [detail layer](https://devshashwat.github.io/kathmandu-flow/data/detail/street.json) and its [source record and checksum](https://devshashwat.github.io/kathmandu-flow/data/detail/index.json) from the published game. The same files are in `public/data/detail/` in the source repository.

## Geographic source

The generator reads the [Geofabrik Nepal extract](https://download.geofabrik.de/asia/nepal.html) at 2026-12-07T21:21:35Z, matching the road graph snapshot `kmc-osm-20261207-v1`. Coverage is the union of the Kathmandu Metropolitan City study outline and the [Patan overlay](https://devshashwat.github.io/kathmandu-flow/data/patan/index.json) bounds. The extractor first checks the bounding box against the first node of each way. It clips eligible linework to the union and skips invalid, tagged indoor and underground features. Some ways entering from outside the bounding box can be absent. Relations are excluded.

The layer contains **1,777** records in **78,700 bytes**, generated at 2026-12-17T16:39:29Z. Counts refer to mapped points and clipped line parts. Sparse coverage, estimated sizes, overlapping features and rendering distance limits mean the number of visible objects varies by street. The data does not establish public access, water quality, signal timing or safe routes.

| Feature      | Count | Map source                                                                      |
| ------------ | ----: | ------------------------------------------------------------------------------- |
| Tree         |   241 | `natural=tree`                                                                  |
| Lamp         |   171 | `highway=street_lamp`                                                           |
| Bench        |    64 | `amenity=bench`                                                                 |
| Tap          |   133 | Drinking water points, water taps and historic stone taps                       |
| Gate         |   148 | Gate and swing gate nodes                                                       |
| Bollard      |     8 | `barrier=bollard`                                                               |
| Bus stop     |   119 | `highway=bus_stop`                                                              |
| Crossing     |   374 | `highway=crossing`                                                              |
| Signal       |    38 | `highway=traffic_signals`                                                       |
| Bike parking |    45 | Motorcycle or bicycle parking nodes and interior points of mapped parking areas |
| Wall         |   194 | Walls and retaining walls                                                       |
| Fence        |    26 | Fences and railings                                                             |
| Hedge        |    26 | `barrier=hedge`                                                                 |
| Steps        |   190 | `highway=steps`                                                                 |

## Format and regeneration

Each row in version 1 of `street.json` is `[kind, height, paint, x, z, ...]`. The final four feature classes contain a sequence of coordinate pairs. Each other row contains one pair. Coordinates are decimetres east and south of (85.32° E, 27.71° N), using 98,625 metres per degree of longitude and 110,810 per degree of latitude. A positive height is a numeric OSM height in decimetres after rounding. Zero indicates no usable height. The renderer estimates missing dimensions. The paint value is a deterministic 8-bit variation seed. The extract omits place names and raw OSM IDs.

Use Python 3.12 with the dependencies locked in `tools/data`. From the repository root, supply the archived Nepal PBF that matches the manifest. The generator rejects a different snapshot.

```sh
uv run --project tools/data --frozen python tools/data/scripts/prepare_detail.py \
  --extract /path/to/nepal.osm.pbf --generated-at 2026-12-17T16:39:29Z
sha256sum public/data/detail/street.json
```

The expected SHA-256 is `bfad6e03e12ccc777ac403a9b39783a69500a54d9b15bc9678c0a88d956f70cc`.
