"""Output compact illustrative site anchors. Pass the Nepal extract as argument."""

import json
import math
import sys
from shapely.geometry import Point, shape

context = json.load(open("public/data/network/kathmandu-context.geojson"))
city = shape(
    next(
        f["geometry"]
        for f in context["features"]
        if f["properties"]["kind"] == "boundary"
    )
)
sites = []


def add(t, id, tags, pts):
    if tags.get("historic") == "statue" or tags.get("artwork_type") == "statue":
        kind = "statue"
    elif tags.get("man_made") == "stupa" or tags.get("building") == "stupa":
        kind = "stupa"
    elif (
        tags.get("building") in ("shrine", "temple")
        or tags.get("historic") in ("shrine", "wayside_shrine")
        or (
            tags.get("amenity") == "place_of_worship"
            and tags.get("religion") in ("hindu", "buddhist")
        )
    ):
        kind = "shrine" if tags.get("religion") != "buddhist" else "buddhist"
    else:
        return
    xx, yy = zip(*pts)
    x, y = round((min(xx) + max(xx)) / 2, 7), round((min(yy) + max(yy)) / 2, 7)
    if not city.contains(Point(x, y)):
        return
    width = max((max(xx) - min(xx)) * 98625, (max(yy) - min(yy)) * 110810)
    if width > 25:
        return
    sites.append([x, y, kind, round(max(2.4, min(width * 0.72, 10)), 1), t + str(id)])


def inventory():
    import osmium, re
    import sys

    path = sys.argv[1]
    keys = [
        "historic",
        "tourism",
        "building",
        "amenity",
        "religion",
        "man_made",
        "memorial",
        "waterway",
        "natural",
        "artwork_type",
        "shrine",
        "place_of_worship",
        "drinking_water",
        "heritage",
    ]
    for item in (
        osmium.FileProcessor(path)
        .with_locations()
        .with_filter(osmium.filter.KeyFilter(*keys))
    ):
        if item.is_relation():
            continue
        n = item if item.is_node() else item.nodes[0] if item.nodes else None
        if (
            not n
            or not n.location.valid()
            or not (85.268 < n.location.lon < 85.38 and 27.65 < n.location.lat < 27.758)
        ):
            continue
        t = dict(item.tags)
        if not re.search(
            r"(?i)shrine|temple|stupa|chaitya|hiti|dhara|monument|memorial|artwork|statue|stone_spout|mandir|pati\b|monastery|wayside_|worship|pagoda|fountain|buddh|hindu|gumba|mosque|church|shikhar",
            str(t),
        ):
            continue
        pts = (
            [(n.location.lon, n.location.lat)]
            if item.is_node()
            else [(a.lon, a.lat) for a in item.nodes if a.location.valid()]
        )
        if not pts:
            continue
        add(item.type_str(), item.id, t, pts)


if __name__ == "__main__":
    if sys.argv[1] == "-":
        for row in sys.stdin:
            add(*json.loads(row))
    else:
        inventory()
    unique = []
    for site in sorted(sites, key=lambda s: -s[3]):
        x, y = site[:2]
        if all(
            math.hypot((x - a) * 98625, (y - b) * 110810) > max(4, w * 0.6)
            for a, b, _, w, _ in unique
        ):
            unique.append(site)
    print(json.dumps(unique, separators=(",", ":")))
