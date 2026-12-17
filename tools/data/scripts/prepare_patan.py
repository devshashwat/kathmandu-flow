"""Build the Patan street game overlay without changing the KMC assignment graph."""

import argparse
import json
import subprocess
import tempfile
from collections import Counter
from pathlib import Path

import osmium
from shapely.geometry import shape, box
from shapely.prepared import prep

from prepare_city import digest, height

DATA = Path("public/data")
WEST, SOUTH, EAST, NORTH = 85.302, 27.6672, 85.339, 27.694
ARTERIAL = {
    "primary",
    "secondary",
    "tertiary",
    "unclassified",
    "trunk",
    "primary_link",
    "trunk_link",
    "secondary_link",
}


def extract(path):
    ways = osmium.FileProcessor(path).with_locations()
    ways.with_filter(osmium.filter.EntityFilter(osmium.osm.WAY))
    ways.with_filter(
        osmium.filter.KeyFilter(
            "building", "landuse", "natural", "highway", "leisure", "waterway"
        )
    )
    for w in ways:
        ns = w.nodes
        if (
            len(ns) < 2
            or not ns[0].location.valid()
            or not (85.297 <= ns[0].lon <= 85.346 and 27.661 <= ns[0].lat <= 27.713)
            or not all(n.location.valid() for n in ns)
        ):
            continue
        yield w.id, dict(w.tags), [[n.ref, n.lon, n.lat] for n in ns]


def build(items, dest):
    kmc = json.loads((DATA / "network/kathmandu-context.geojson").read_text())
    boundary = shape(
        next(
            f["geometry"]
            for f in kmc["features"]
            if f["properties"]["kind"] == "boundary"
        )
    )
    area = prep(box(WEST, SOUTH, EAST, NORTH).difference(boundary))
    existing = json.loads((DATA / "network/kathmandu-network.json").read_text())[
        "roads"
    ]
    endpoints = {
        tuple(c) for r in existing for c in (r["coordinates"][0], r["coordinates"][-1])
    }
    segments = {
        frozenset((tuple(a), tuple(b)))
        for r in existing
        for a, b in zip(r["coordinates"], r["coordinates"][1:])
    }
    roads = []
    counts = Counter()
    junctions = Counter()
    with dest.open("w") as out:
        for way, tags, ns in items:
            coords = [p[1:] for p in ns]
            is_area = len(ns) > 3 and ns[0][0] == ns[-1][0]
            hw = tags.get("highway")
            # Dense neighbourhood streets get turn-by-turn routes too.
            patan = (85.318, 27.671, 85.331, 27.680)
            old_city = (85.305, 27.701, 85.316, 27.7112)
            bounds = (WEST, SOUTH, EAST, NORTH)
            if hw in ("residential", "living_street"):
                bounds = old_city if ns[0][2] > NORTH else patan
            west, south, east, north = bounds
            if (hw in ARTERIAL or hw in ("residential", "living_street")) and not any(
                tags.get(k) in ("private", "no")
                for k in ("access", "motor_vehicle", "motorcycle")
            ):
                direction = tags.get(
                    "oneway", "yes" if tags.get("junction") == "roundabout" else "no"
                )
                chunks = []
                for a, b in zip(coords, coords[1:]):
                    if (
                        not all(
                            west <= x <= east and south <= y <= north for x, y in (a, b)
                        )
                        or frozenset((tuple(a), tuple(b))) in segments
                    ):
                        continue
                    if not chunks or a != chunks[-1][-1]:
                        chunks.append([a])
                    chunks[-1].append(b)
                for chunk in chunks:
                    if direction == "-1":
                        chunk.reverse()
                    junctions.update(map(tuple, chunk))
                    roads.append(
                        (
                            way,
                            tags.get("name:en") or tags.get("name", ""),
                            hw,
                            direction in ("yes", "1", "true", "-1"),
                            chunk,
                        )
                    )
                if hw in ARTERIAL or chunks:
                    continue
            if is_area and tags.get("building") not in (
                None,
                "no",
                "construction",
                "ruins",
            ):
                kind = "building"
            elif is_area and (
                tags.get("landuse")
                in {"grass", "forest", "meadow", "recreation_ground"}
                or tags.get("natural") in {"wood", "scrub", "grassland"}
                or tags.get("leisure") in {"garden", "park", "pitch"}
            ):
                kind = "garden"
            elif hw in ("residential", "living_street", "track"):
                kind = "local"
            elif hw in (
                "service",
                "footway",
                "pedestrian",
                "steps",
                "path",
                "cycleway",
            ):
                kind = "lane"
            else:
                continue
            geometry = (
                {"type": "LineString", "coordinates": coords}
                if kind in ("lane", "local")
                else {"type": "Polygon", "coordinates": [coords]}
            )
            feature = shape(geometry)
            if not feature.is_valid or not area.contains(
                feature.representative_point()
            ):
                continue
            attrs = {"kind": kind}
            if kind == "building":
                attrs.update(h=height(tags, way), paint=way % 10)
            counts[kind] += 1
            print(
                json.dumps(
                    dict(type="Feature", properties=attrs, geometry=geometry),
                    separators=(",", ":"),
                ),
                file=out,
            )
    links = []
    for way, name, hw, oneway, coords in roads:
        start = 0
        for end in range(1, len(coords)):
            point = tuple(coords[end])
            if end == len(coords) - 1 or point in endpoints or junctions[point] > 1:
                if point != tuple(coords[start]):
                    links.append([way, name, hw, oneway, coords[start : end + 1]])
                start = end
    return counts, links


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--extract", type=Path, required=True)
    parser.add_argument("--generated-at", required=True)
    args = parser.parse_args()
    source = json.loads((DATA / "city/index.json").read_text())
    if digest(args.extract) != source["sourceSha256"]:
        raise ValueError("Supply the Geofabrik extract used in the KMC street tiles.")
    folder = DATA / "patan"
    with tempfile.TemporaryDirectory() as temp:
        path = Path(temp) / "patan.geojsonl"
        counts, links = build(extract(args.extract), path)
        subprocess.run(
            [
                "ogr2ogr",
                "-f",
                "MVT",
                str(folder),
                str(path),
                "-nln",
                "city",
                "-dsco",
                "MINZOOM=15",
                "-dsco",
                "MAXZOOM=15",
                "-dsco",
                "COMPRESS=NO",
                "-dsco",
                "MAX_SIZE=2000000",
                "-dsco",
                "BUFFER=128",
                "--config",
                "GDAL_NUM_THREADS",
                "1",
            ],
            check=True,
        )
        (folder / "metadata.json").unlink()
    roadFile = Path("src/street/patan.json")
    roadFile.write_text(
        json.dumps(links, ensure_ascii=False, separators=(",", ":")) + "\n"
    )
    subprocess.run(["node_modules/.bin/prettier", "--write", str(roadFile)], check=True)
    files = sorted(folder.rglob("*.pbf"))
    metadata = {
        k: source[k]
        for k in (
            "schemaVersion",
            "source",
            "sourceSnapshot",
            "sourceSha256",
            "license",
        )
    }
    metadata.update(
        generatedAt=args.generated_at,
        generator="tools/data/scripts/prepare_patan.py",
        bounds=[WEST, SOUTH, EAST, NORTH],
        alleyWindows=[
            [85.318, 27.671, 85.331, 27.680],
            [85.305, 27.701, 85.316, 27.7112],
        ],
        features=counts,
        streets=len(links),
        roadFile=str(roadFile),
        roadSHA256=digest(roadFile),
        sha256={f.relative_to(folder).as_posix(): digest(f) for f in files},
    )
    (folder / "index.json").write_text(json.dumps(metadata, indent=2) + "\n")
    print(counts, len(links))


if __name__ == "__main__":
    main()
