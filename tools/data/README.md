# Prepare a Kathmandu map snapshot

Snapshot preparation is an offline Python 3.12 task. The browser loads only the resulting local map, graph, demand and manifest. Ordinary app development and CI use checked-in output and require no OpenStreetMap requests.

The PyOsmium reader preserves original OSM node references and tags while scanning a Geofabrik PBF. Shapely projects and clips the outline and local context. GeoPandas projects OD anchor positions. OSMnx and NetworkX reconstruct the directed geographic multigraph and verify that demand pairs are connected. The versions and source hashes of Python dependencies are in `uv.lock`.

1. Review the current [KMC ward directory](https://kathmandu.gov.np/np/wards). Look up Kathmandu Metropolitan City in OpenStreetMap and verify its name, administrative level, extent and relation version. Download the confirmed relation via the OSM `relation/{id}/full` API to a local XML file.
2. Download a Nepal `.osm.pbf` from [Geofabrik](https://download.geofabrik.de/asia/nepal.html) to an external data directory. The input for this snapshot is 415 MB. Record the replication timestamp inside the PBF header and keep a local copy of both inputs to reproduce byte-identical output. The public `latest` URL advances, and historic daily extract availability varies.
3. From the repository root, create a locked local environment and run the generator. Substitute absolute paths to your own input files. Use the original input hashes and generation timestamp from the manifest to reproduce a previous output.

```sh
uv sync --project tools/data --locked --no-build
uv run --project tools/data --no-sync python tools/data/scripts/prepare_kathmandu.py \
  --extract /path/to/nepal.osm.pbf \
  --boundary /path/to/kmc.osm \
  --relation-id 12394677 \
  --snapshot 2026-12-07T21:21:35Z \
  --generated-at 2026-12-08T15:42:00Z \
  --output /path/to/review-data
```

Verify the date and relation ID before a new acquisition. The generator checks the PBF's actual replication timestamp and the boundary identity, then records SHA-256 hashes of inputs and outputs. It clips context roads to KMC, draws waterways and greenspaces within 650 m of the outline, and keeps OSM source-node continuations for arterial segments crossing the boundary. Display coordinates are WGS 84 and metric coordinates are UTM zone 45N. The fixture demand is snapped to the largest strongly connected set of nodes.

The output directory contains `network/kathmandu-network.json` with numerical graph, road geometry and gateway IDs, `network/kathmandu-context.geojson` with local basemap features, `fixtures/kathmandu-demand.json` with synthetic OD and anchor data, and `manifest.json` linking their metadata and digests. Increment data versions when schema, extraction or demand semantics change. Review the new outline, major roads, OD anchors and provenance before replacing the matching files under `public/data` as one versioned bundle. Keep the national PBF and raw XML outside the repository.

Verify the checked-in local files without a GIS installation.

```sh
python -m unittest discover -s tools/data/tests
```

## Build the street details

Use the locked Python environment above plus GDAL 3.10.3 with the MVT driver and `ogr2ogr` on PATH. Prepare a fresh directory containing the corresponding manifest and context. The generator refuses to overwrite an existing city directory and requires the original regional extract checksum.

```sh
output=$(mktemp -d)
mkdir -p "$output/network"
cp public/data/manifest.json "$output/"
cp public/data/network/kathmandu-context.geojson "$output/network/"
tools/data/.venv/bin/python tools/data/scripts/prepare_city.py \
  --extract /absolute/path/to/nepal.osm.pbf \
  --generated-at 2026-12-12T16:10:33Z --data "$output"
diff -qr public/data/city "$output/city"
```

Use the actual generation timestamp for a new snapshot. Publish the city index and its entire tile directory together. Check the bounds in `src/map/city.ts` against the new index. Tiles are uncompressed zoom-15 MVT files in XYZ order, with a single layer called `city`. The browser loads only visible tiles and reuses them at higher zooms. See [data sources](../../docs/DATA_SOURCES.md) for coverage and height assumptions.
