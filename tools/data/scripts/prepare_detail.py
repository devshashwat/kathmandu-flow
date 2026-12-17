"""Extract small street features for Kathmandu and Patan from the ride's OSM source."""

import argparse
import json
import re
from collections import Counter
from datetime import UTC, datetime
from pathlib import Path

import osmium
from prepare_city import digest
from shapely.geometry import LineString, Point, Polygon, box, shape
from shapely.prepared import prep

PARKING = {"motorcycle_parking", "bicycle_parking"}
POINTS = {
    ("natural", "tree"): "tree",
    ("highway", "street_lamp"): "lamp",
    ("amenity", "bench"): "bench",
    ("amenity", "drinking_water"): "tap",
    ("historic", "stone_tap"): "tap",
    ("amenity", "water_point"): "tap",
    ("highway", "bus_stop"): "busStop",
    ("highway", "crossing"): "crossing",
    ("highway", "traffic_signals"): "signal",
    ("amenity", "motorcycle_parking"): "bikeParking",
    ("amenity", "bicycle_parking"): "bikeParking",
    ("man_made", "water_tap"): "tap",
    ("barrier", "bollard"): "bollard",
    ("barrier", "gate"): "gate",
    ("barrier", "swing_gate"): "gate",
}
LINES = {
    ("barrier", "wall"): "wall",
    ("barrier", "retaining_wall"): "wall",
    ("barrier", "fence"): "fence",
    ("barrier", "railing"): "fence",
    ("barrier", "hedge"): "hedge",
    ("highway", "steps"): "steps",
}
ORIGIN = [85.32, 27.71]


def project(lon, lat):
    # Match src/street/geometry.ts. The integer units are decimetres.
    return [round((lon - ORIGIN[0]) * 986250), round((ORIGIN[1] - lat) * 1108100)]


def height(tags):
    value = re.fullmatch(r"(\d+(?:\.\d+)?)\s*m?", tags.get("height", ""))
    if value and 0.1 <= float(value[1]) <= 40:
        return round(float(value[1]) * 10)
    return 0


def extract(path, boundary):
    extent = prep(boundary)
    west, south, east, north = boundary.bounds
    elements = osmium.FileProcessor(
        path, osmium.osm.NODE | osmium.osm.WAY
    ).with_locations()
    elements.with_filter(osmium.filter.TagFilter(*(POINTS | LINES)))
    for obj in elements:
        node = obj.is_node()
        if not node and len(obj.nodes) < 2:
            continue
        p = obj if node else obj.nodes[0]
        if not p.location.valid() or not (
            west <= p.lon <= east and south <= p.lat <= north
        ):
            continue
        tags = obj.tags
        if tags.get("indoor") == "yes" or tags.get("location") == "underground":
            continue
        if not node and tags.get("amenity") in PARKING:
            # A representative point stays inside even for concave parking lots.
            if (
                obj.is_closed()
                and len(obj.nodes) >= 4
                and all(n.location.valid() for n in obj.nodes)
            ):
                lot = Polygon([(n.lon, n.lat) for n in obj.nodes])
                if lot.is_valid:
                    pin = lot.representative_point()
                    if extent.covers(pin):
                        yield ["bikeParking", 0, obj.id % 256, *project(pin.x, pin.y)]
            continue
        mapping = POINTS if node else LINES
        kind = next((v for (k, t), v in mapping.items() if tags.get(k) == t), None)
        if not kind:
            continue
        if node:
            if extent.covers(Point(p.lon, p.lat)):
                yield [kind, height(tags), obj.id % 256, *project(p.lon, p.lat)]
            continue
        if not all(n.location.valid() for n in obj.nodes):
            continue
        geometry = LineString([(n.lon, n.lat) for n in obj.nodes])
        if not geometry.is_valid or not extent.intersects(geometry):
            continue
        clipped = (
            geometry if extent.covers(geometry) else boundary.intersection(geometry)
        )
        for part in getattr(clipped, "geoms", [clipped]):
            if part.geom_type != "LineString":
                continue
            coords = []
            for lon, lat in part.coords:
                xy = project(lon, lat)
                if xy != coords[-2:]:
                    coords.extend(xy)
            if len(coords) >= 4:
                yield [kind, height(tags), obj.id % 256, *coords]


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--extract", type=Path, required=True)
    parser.add_argument("--data", type=Path, default=Path("public/data"))
    parser.add_argument("--generated-at", default=None)
    args = parser.parse_args()
    generated = (
        datetime.fromisoformat(args.generated_at)
        if args.generated_at
        else datetime.now(UTC)
    )
    if generated.tzinfo is None:
        raise ValueError("Include timezone in --generated-at")
    folder = args.data
    network = json.loads((folder / "manifest.json").read_text())["network"]
    source = next(x for x in network["inputs"] if x["type"] == "regional-extract")
    if digest(args.extract) != source["sha256"]:
        raise ValueError("Regional PBF must match the network manifest")
    context = json.loads((folder / "network/kathmandu-context.geojson").read_text())
    city = shape(
        next(
            f["geometry"]
            for f in context["features"]
            if f["properties"]["kind"] == "boundary"
        )
    )
    patan = json.loads((folder / "patan/index.json").read_text())
    boundary = city.union(box(*patan["bounds"]))
    rows = list(extract(args.extract, boundary))
    if not rows or len(rows) > 100000:
        raise ValueError("Unexpected street feature count")
    for row in rows:
        if len(row) > 4099 or any(abs(value) >= 65000 for value in row[3:]):
            raise ValueError("Street detail geometry outside valid range")
    dest = folder / "detail"
    dest.mkdir(parents=True, exist_ok=True)
    file = dest / "street.json"
    file.write_text(json.dumps(rows, separators=(",", ":")) + "\n")
    record = {
        "schemaVersion": 1,
        "generatedAt": generated.astimezone(UTC)
        .isoformat(timespec="seconds")
        .replace("+00:00", "Z"),
        "source": network["source"],
        "sourceUrl": network["sourceUrl"],
        "sourceSnapshot": network["sourceSnapshot"],
        "sourceSha256": source["sha256"],
        "license": network["license"],
        "networkVersion": network["version"],
        "generator": "tools/data/scripts/prepare_detail.py",
        "bounds": boundary.bounds,
        "origin": ORIGIN,
        "features": Counter(row[0] for row in rows),
        "file": file.name,
        "bytes": file.stat().st_size,
        "sha256": digest(file),
    }
    (dest / "index.json").write_text(json.dumps(record, indent=2) + "\n")
    print(json.dumps(record, indent=2))


if __name__ == "__main__":
    main()
