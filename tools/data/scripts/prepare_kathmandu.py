"""Build the vendored KMC map and graph from offline OpenStreetMap inputs."""

from __future__ import annotations

import argparse
from collections import Counter
from dataclasses import dataclass
from datetime import datetime
import hashlib
import json
from pathlib import Path
import re
import xml.etree.ElementTree as ET

import geopandas as gpd
import networkx as nx
import osmium
import osmnx as ox
import pandas as pd
from pyproj import Transformer
from shapely import transform
from shapely.geometry import LineString, Point, Polygon, mapping
from shapely.ops import linemerge
from shapely.prepared import prep

DATA_SCHEMA = 1
DEMAND_VERSION = 'kmc-synthetic-demand-v1'
DISPLAY_CRS = 'EPSG:4326'
ANALYSIS_CRS = 'EPSG:32645'
TO_METERS = Transformer.from_crs(DISPLAY_CRS, ANALYSIS_CRS, always_xy=True).transform
TO_DISPLAY = Transformer.from_crs(ANALYSIS_CRS, DISPLAY_CRS, always_xy=True).transform
CONTEXT_MARGIN_METERS = 650
DEFAULTS = {
    'motorway': (65, 2, 1500),
    'trunk': (50, 2, 1150),
    'primary': (42, 2, 900),
    'secondary': (35, 2, 750),
    'tertiary': (28, 2, 620),
    'unclassified': (22, 2, 425),
}
LINK_CLASSES = {f'{name}_link' for name in DEFAULTS if name != 'unclassified'}
GRAPH_ROADS = (DEFAULTS.keys() - {'unclassified'}) | LINK_CLASSES
CONTEXT_ROADS = {'residential', 'living_street', 'service', 'pedestrian'}
PLACE_PRIORITY = {'suburb': 1, 'quarter': 2, 'neighbourhood': 3}
WATERWAYS = {'river', 'stream', 'canal'}
GREENSPACES = {'park', 'garden', 'recreation_ground', 'golf_course', 'nature_reserve'}
# Coordinates are scenario anchors. Sites are snapped to connected OSM graph nodes.
ANCHORS = {
    'Balaju': (85.3039, 27.7324),
    'Kalanki': (85.2811, 27.6930),
    'Boudha': (85.3616, 27.7201),
    'Maharajgunj': (85.3367, 27.7375),
    'New Baneshwor': (85.3379, 27.6895),
    'Koteshwor': (85.3494, 27.6786),
    'Ratna Park': (85.3162, 27.7068),
    'New Road': (85.3101, 27.7042),
    'Teku': (85.3054, 27.6950),
}
DEMAND = [
    ('Balaju', 'New Baneshwor', 1100), ('Kalanki', 'Ratna Park', 1350),
    ('Koteshwor', 'New Road', 1125), ('Boudha', 'Teku', 1050),
    ('Maharajgunj', 'New Baneshwor', 950), ('Balaju', 'Koteshwor', 1150),
    ('Boudha', 'Kalanki', 750), ('Kalanki', 'New Baneshwor', 975),
    ('New Baneshwor', 'Balaju', 800), ('Ratna Park', 'Maharajgunj', 650),
    ('Koteshwor', 'Maharajgunj', 925), ('Ratna Park', 'Kalanki', 500),
]


@dataclass(frozen=True, slots=True)
class Way:
    id: int
    refs: tuple[int, ...]
    positions: tuple[tuple[float, float], ...]
    tags: dict[str, str]


def project(geometry, *, display: bool = False):
    return transform(geometry, TO_DISPLAY if display else TO_METERS, interleaved=False)


def read_boundary(path: Path, relation_id: int) -> tuple[Polygon, dict]:
    """Check identity and assemble outer rings with OSM topology."""
    root = ET.parse(path).getroot()
    nodes = {n.get('id'): (float(n.get('lon')), float(n.get('lat'))) for n in root.findall('node')}
    ways = {w.get('id'): [n.get('ref') for n in w.findall('nd')] for w in root.findall('way')}
    relations = {int(r.get('id')): r for r in root.findall('relation')}
    relation = relations[relation_id]
    tags = {tag.get('k'): tag.get('v') for tag in relation.findall('tag')}
    if (tags.get('boundary'), tags.get('admin_level'), tags.get('name:en')) != (
        'administrative', '7', 'Kathmandu Metropolitan City'
    ):
        raise ValueError('The input relation is not the confirmed KMC administrative boundary.')
    rings = {'outer': [], 'inner': []}
    for member in relation.findall('member'):
        role = member.get('role')
        if member.get('type') == 'way' and role in rings:
            rings[role].append(LineString([nodes[n] for n in ways[member.get('ref')]]))
    outer = linemerge(rings['outer'])
    if not isinstance(outer, LineString) or not outer.is_ring:
        raise ValueError('Expected one closed, connected KMC outer boundary.')
    inner = []
    if rings['inner']:
        merged = linemerge(rings['inner'])
        inner = [g.coords for g in getattr(merged, 'geoms', [merged])]
    polygon = Polygon(outer.coords, inner)
    if not polygon.is_valid or polygon.is_empty:
        raise ValueError('KMC boundary geometry is invalid.')
    wards = [
        int(tag.get('v'))
        for child in relations.values()
        for tag in child.findall('tag')
        if child is not relation and tag.get('k') == 'ward'
    ]
    area_km2 = round(project(polygon).area / 1e6, 2)
    if not 45 < area_km2 < 60 or not polygon.covers(Point(85.3219063, 27.7091766)):
        raise ValueError('OSM relation does not match expected KMC municipality scale and center.')
    return polygon, {
        'osmRelationId': relation_id,
        'osmRelationVersion': int(relation.get('version')),
        'osmRelationUpdatedAt': relation.get('timestamp'),
        'areaSquareKilometers': area_km2,
        'wardRelationsInResponse': sorted(wards),
    }


def names(tags: dict[str, str], fallback: str = '') -> dict[str, str]:
    original = tags.get('name', '')
    english = tags.get('name:en') or (original if original.isascii() else '')
    nepali = tags.get('name:ne') or (original if re.search(r'[\u0900-\u097f]', original) else '')
    label = english or original or fallback
    return {'name': label, **({'nameNe': nepali} if nepali and nepali != label else {})}


def in_bounds(x: float, y: float, bounds: tuple[float, float, float, float]) -> bool:
    left, bottom, right, top = bounds
    return left <= x <= right and bottom <= y <= top


def selected_way(tags: dict[str, str]) -> bool:
    highway = tags.get('highway')
    return bool(
        highway in DEFAULTS.keys() | LINK_CLASSES | CONTEXT_ROADS
        or tags.get('waterway') in WATERWAYS
        or tags.get('natural') == 'water'
        or tags.get('leisure') in GREENSPACES
    )


def read_extract(path: Path, bounds: tuple[float, float, float, float]):
    ways = []
    places = []
    signals = set()
    lookup = osmium.FileProcessor(path).with_locations()
    lookup.with_filter(osmium.filter.KeyFilter('highway', 'waterway', 'natural', 'leisure', 'place', 'tourism', 'aeroway'))
    for obj in lookup:
        if obj.is_node():
            if not obj.location.valid():
                continue
            x, y = obj.lon, obj.lat
            if not in_bounds(x, y, bounds):
                continue
            tags = {tag.k: tag.v for tag in obj.tags}
            if tags.get('highway') == 'traffic_signals':
                signals.add(obj.id)
            place = tags.get('place')
            if place in PLACE_PRIORITY and tags.get('name'):
                places.append(('neighborhood', obj.id, (x, y), names(tags), PLACE_PRIORITY[place]))
            landmark = tags.get('tourism') in {'attraction', 'museum'} or tags.get('aeroway') == 'aerodrome'
            if landmark and tags.get('name:en'):
                places.append(('landmark', obj.id, (x, y), names(tags), 4))
        elif obj.is_way():
            tags = {tag.k: tag.v for tag in obj.tags}
            if not selected_way(tags) or len(obj.nodes) < 2 or any(not n.location.valid() for n in obj.nodes):
                continue
            coords = tuple((n.lon, n.lat) for n in obj.nodes)
            if not any(in_bounds(x, y, bounds) for x, y in coords):
                continue
            ways.append(Way(obj.id, tuple(n.ref for n in obj.nodes), coords, tags))
    return sorted(ways, key=lambda way: way.id), sorted(places), signals


def routing_eligible(way: Way) -> bool:
    highway = way.tags.get('highway')
    access = way.tags.get('motor_vehicle', way.tags.get('vehicle', way.tags.get('access')))
    return (
        (highway in GRAPH_ROADS or (highway == 'unclassified' and bool(way.tags.get('name'))))
        and access not in {'no', 'private', 'destination', 'customers', 'delivery', 'emergency'}
    )


def find_runs(way: Way, boundary: Polygon) -> list[Way]:
    """Keep consecutive line pieces that touch KMC, with first exterior endpoint for access."""
    clip = prep(boundary)
    starts_ends = list(zip(way.positions, way.positions[1:]))
    result = []
    start = None
    for number, (left, right) in enumerate(starts_ends):
        inside = left != right and clip.intersects(LineString([left, right]))
        if inside and start is None:
            start = number
        if start is not None and (not inside or number == len(starts_ends) - 1):
            end = number + 2 if inside else number + 1
            result.append(Way(way.id, way.refs[start:end], way.positions[start:end], way.tags))
            start = None
    return result


def road_defaults(tags: dict[str, str]) -> tuple[float, int, int, dict[str, str]]:
    highway = tags['highway']
    base_class = highway.removesuffix('_link')
    default_speed, default_lanes, capacity_per_lane = DEFAULTS[base_class]
    if highway in LINK_CLASSES:
        default_speed = min(default_speed, 28)
        default_lanes = 1
    maxspeed = re.fullmatch(r'(\d+(?:\.\d+)?)\s*(km/h|kph|mph)?', tags.get('maxspeed', ''))
    speed = float(maxspeed[1]) * (1.609344 if maxspeed[2] == 'mph' else 1) if maxspeed else 0
    explicit_lanes = tags.get('lanes', '')
    lane_count = int(explicit_lanes) if explicit_lanes.isdigit() and len(explicit_lanes) < 3 else 0
    return (
        round(speed, 1) if speed >= 5 else default_speed,
        lane_count or default_lanes,
        capacity_per_lane,
        {
            'speedSource': 'OSM tag' if speed >= 5 else 'Class default',
            'lanesSource': 'OSM tag' if lane_count else 'Class default',
            'capacitySource': 'Engineering assumption',
        },
    )


def directions(tags: dict[str, str]) -> tuple[str, ...]:
    one_way = tags.get('oneway')
    if one_way == '-1':
        return ('r',)
    if one_way in {'yes', '1', 'true'} or (one_way is None and (tags.get('junction') in {'roundabout', 'circular'} or tags.get('highway') == 'motorway')):
        return ('f',)
    return ('f', 'r')


def segment_graph(ways: list[Way], boundary: Polygon, signals: set[int]):
    runs = [run for way in ways if routing_eligible(way) for run in find_runs(way, boundary)]
    ref_counts = Counter(node for run in runs for node in run.refs)
    roads = []
    edges = []
    nodes = {}
    identifiers = Counter()
    for run in runs:
        starts = [0, *(i for i, ref in enumerate(run.refs[1:-1], 1) if ref_counts[ref] > 1), len(run.refs) - 1]
        if len(starts) == 2 and run.refs[0] == run.refs[-1]:
            starts.insert(1, (len(run.refs) - 1) // 2)
        speed, lanes, unit_capacity, sources = road_defaults(run.tags)
        orientations = directions(run.tags)
        capacity = unit_capacity * max(1, lanes // len(orientations))
        highway = run.tags['highway']
        fallback = run.tags.get('ref') or f'{highway.replace("_", " ").capitalize()} road'
        for first, last in zip(starts, starts[1:]):
            start, end = run.refs[first], run.refs[last]
            coords = run.positions[first:last + 1]
            line = LineString(coords)
            meters = project(line).length
            if start == end or meters < 0.1:
                continue
            road_id = f'osm-{run.id}-{start}-{end}'
            identifiers[road_id] += 1
            if identifiers[road_id] > 1:
                road_id += f'-{identifiers[road_id]}'
            flow_edges = [f'{road_id}-{orientation}' for orientation in orientations]
            nodes[str(start)], nodes[str(end)] = coords[0], coords[-1]
            roads.append({
                'id': road_id, **names(run.tags, fallback), 'highway': highway,
                'coordinates': coords if orientations != ('r',) else coords[::-1],
                'lengthMeters': round(meters, 1), 'speedKph': speed, 'lanes': lanes,
                'direction': 'two-way' if len(orientations) == 2 else 'one-way',
                'capacityPcuPerHour': capacity, 'flowEdgeIds': flow_edges,
                'source': 'OpenStreetMap', 'attributeStatus': 'estimated', **sources,
                'scope': 'KMC' if boundary.covers(line) else 'Boundary support',
                'osmWayId': run.id, 'osmTags': {k: run.tags[k] for k in (
                    'highway', 'lanes', 'maxspeed', 'bridge', 'tunnel', 'layer', 'junction',
                    'access', 'motor_vehicle', 'oneway', 'ref', 'name'
                ) if k in run.tags},
                'trafficSignalAtEndpoint': start in signals or end in signals,
            })
            for orientation, edge_id in zip(orientations, flow_edges):
                origin, destination = (start, end) if orientation == 'f' else (end, start)
                edges.append({
                    'id': edge_id, 'from': str(origin), 'to': str(destination),
                    'capacityPcuPerHour': capacity,
                    'cost': {'kind': 'bpr', 'freeFlowSeconds': round(meters * 3.6 / speed, 5), 'alpha': 0.15, 'beta': 4},
                })
    return roads, edges, nodes


def make_demand(nodes: dict, edges: list[dict]) -> tuple[list[dict], list[dict], int]:
    """Use OSMnx to reconstruct the directed multigraph and check OD reachability."""
    node_index = pd.Index(nodes.keys(), name='osmid')
    node_frame = gpd.GeoDataFrame(
        {'x': [x for x, _ in nodes.values()], 'y': [y for _, y in nodes.values()]},
        geometry=[Point(x, y) for x, y in nodes.values()], index=node_index, crs=DISPLAY_CRS,
    )
    counters = Counter()
    edge_index = []
    for edge in edges:
        pair = (edge['from'], edge['to'])
        edge_index.append((*pair, counters[pair]))
        counters[pair] += 1
    edge_frame = gpd.GeoDataFrame(
        {'id': [edge['id'] for edge in edges]},
        geometry=[LineString([nodes[edge['from']], nodes[edge['to']]]) for edge in edges],
        index=pd.MultiIndex.from_tuples(edge_index, names=['u', 'v', 'key']), crs=DISPLAY_CRS,
    )
    graph = ox.graph_from_gdfs(node_frame, edge_frame)
    connected = max(nx.strongly_connected_components(graph), key=len)
    strong_nodes = node_frame.loc[sorted(connected)].to_crs(ANALYSIS_CRS)
    anchor_points = gpd.GeoSeries([Point(ANCHORS[key]) for key in ANCHORS], index=list(ANCHORS), crs=DISPLAY_CRS).to_crs(ANALYSIS_CRS)
    anchors = {key: str(strong_nodes.distance(point).idxmin()) for key, point in anchor_points.items()}
    pairs = []
    for origin, destination, amount in DEMAND:
        start, end = anchors[origin], anchors[destination]
        if start == end or not nx.has_path(graph, start, end):
            raise ValueError(f'Unusable synthetic OD pair {origin} to {destination}.')
        pairs.append({'origin': start, 'destination': end, 'flowPcuPerHour': amount})
    labels = [{'name': key, 'nodeId': value, 'coordinates': nodes[value]} for key, value in anchors.items()]
    return pairs, labels, len(connected)


def feature(kind: str, identifier: str, geometry, properties: dict | None = None) -> dict:
    return {'type': 'Feature', 'id': identifier, 'geometry': mapping(geometry), 'properties': {'kind': kind, **(properties or {})}}


def context_geometry(ways: list[Way], places: list, boundary: Polygon, boundary_info: dict) -> dict:
    buffered = project(project(boundary).buffer(CONTEXT_MARGIN_METERS), display=True)
    context = [feature('boundary', f'boundary-{boundary_info["osmRelationId"]}', boundary,
                       {'name': 'Kathmandu Metropolitan City', 'nameNe': 'काठमाडौं महानगरपालिका'})]
    for kind, osm_id, position, labels, rank in places:
        point = Point(position)
        if boundary.covers(point):
            context.append(feature(kind, f'place-{osm_id}', point, {**labels, 'rank': rank}))
    for way in ways:
        tags = way.tags
        highway = tags.get('highway')
        polygon = way.refs[0] == way.refs[-1] and len(way.refs) >= 4
        if highway in CONTEXT_ROADS:
            kind = 'alley' if highway in {'service', 'living_street', 'pedestrian'} else 'local-road'
            clip = boundary
        elif highway in DEFAULTS.keys() | LINK_CLASSES:
            # Graph roads, including their display geometry, are supplied separately.
            if routing_eligible(way):
                continue
            kind = 'local-road'
            clip = boundary
        elif tags.get('waterway') in WATERWAYS:
            kind, clip, polygon = 'river', buffered, False
        elif polygon and tags.get('natural') == 'water':
            kind, clip = 'water', buffered
        elif polygon and tags.get('leisure') in GREENSPACES:
            kind, clip = 'park', buffered
        else:
            continue
        geometry = Polygon(way.positions) if polygon and kind in {'water', 'park'} else LineString(way.positions)
        if not geometry.is_valid:
            continue
        clipped = geometry.intersection(clip)
        projected = project(clipped)
        if projected.is_empty or projected.geom_type == 'GeometryCollection':
            continue
        if kind in {'alley', 'river', 'local-road'} and projected.length < (50 if kind == 'alley' else 22):
            continue
        if kind in {'water', 'park'} and projected.area < 800:
            continue
        display = project(projected.simplify(4.5 if kind == 'alley' else 2.5), display=True)
        if not display.is_empty:
            context.append(feature(kind, f'context-{way.id}', display, names(tags) if kind not in {'alley', 'local-road'} else {}))
    return {'type': 'FeatureCollection', 'features': context}


def round_geometry(data):
    if isinstance(data, float):
        return round(data, 6)
    if isinstance(data, (tuple, list)):
        return [round_geometry(item) for item in data]
    if isinstance(data, dict):
        return {key: round_geometry(value) for key, value in data.items()}
    return data


def write_json(directory: Path, relative: str, content: dict) -> dict:
    destination = directory / relative
    destination.parent.mkdir(parents=True, exist_ok=True)
    serialized = (json.dumps(content, ensure_ascii=False, separators=(',', ':'), allow_nan=False) + '\n').encode()
    destination.write_bytes(serialized)
    return {'path': relative, 'sha256': hashlib.sha256(serialized).hexdigest(), 'bytes': len(serialized), 'schemaVersion': DATA_SCHEMA}


def input_hash(path: Path) -> str:
    with path.open('rb') as source:
        return hashlib.file_digest(source, 'sha256').hexdigest()


def parse_args():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--extract', type=Path, required=True, help='Unmodified Geofabrik Nepal PBF extract.')
    parser.add_argument('--boundary', type=Path, required=True, help='XML from the verified current OSM relation full endpoint.')
    parser.add_argument('--relation-id', type=int, required=True, help='Current KMC relation ID, independently verified before acquisition.')
    parser.add_argument('--snapshot', required=True, help='ISO 8601 UTC timestamp verified from the PBF replication header.')
    parser.add_argument('--generated-at', required=True, help='ISO 8601 UTC timestamp for this generation; pass prior value for byte reproduction.')
    parser.add_argument('--output', type=Path, required=True, help='Application public/data directory or local output directory.')
    return parser.parse_args()


def main():
    args = parse_args()
    timestamp = datetime.fromisoformat(args.snapshot.replace('Z', '+00:00'))
    datetime.fromisoformat(args.generated_at.replace('Z', '+00:00'))
    with osmium.io.Reader(args.extract) as reader:
        published = reader.header().get('osmosis_replication_timestamp')
    if published != args.snapshot:
        raise ValueError(f'Snapshot timestamp mismatch: PBF header contains {published}.')
    boundary, boundary_info = read_boundary(args.boundary, args.relation_id)
    search = project(project(boundary).buffer(CONTEXT_MARGIN_METERS + 500), display=True)
    print(f'Reading regional extract within {search.bounds}', flush=True)
    ways, places, signals = read_extract(args.extract, search.bounds)
    print(f'Processing {len(ways)} OSM ways and {len(places)} place nodes', flush=True)
    roads, edges, nodes = segment_graph(ways, boundary, signals)
    gateways = sorted(node for node, coordinates in nodes.items() if not boundary.covers(Point(coordinates)))
    demand, od_anchors, connected_count = make_demand(nodes, edges)
    version = f'kmc-osm-{timestamp:%Y%m%d}-v1'
    total_demand = sum(pair['flowPcuPerHour'] for pair in demand)
    context = context_geometry(ways, places, boundary, boundary_info)
    network_asset = write_json(args.output, 'network/kathmandu-network.json', {
        'schemaVersion': DATA_SCHEMA, 'network': {'version': version, 'nodes': sorted(nodes), 'edges': edges},
        'roads': roads, 'gatewayNodeIds': gateways,
    })
    context_asset = write_json(args.output, 'network/kathmandu-context.geojson', round_geometry(context))
    demand_asset = write_json(args.output, 'fixtures/kathmandu-demand.json', {
        'schemaVersion': DATA_SCHEMA, 'version': DEMAND_VERSION, 'baseNetworkVersion': version,
        'demand': demand, 'anchors': od_anchors, 'totalPcuPerHour': total_demand,
    })
    write_json(args.output, 'manifest.json', {
        'schemaVersion': DATA_SCHEMA, 'generatedAt': args.generated_at,
        'network': {
            'version': version, 'source': 'OpenStreetMap', 'sourceSnapshot': args.snapshot,
            'sourceUrl': 'https://download.geofabrik.de/asia/nepal.html', 'license': 'ODbL-1.0',
            'checksumSha256': network_asset['sha256'], 'crsDisplay': DISPLAY_CRS, 'crsAnalysis': ANALYSIS_CRS,
            'files': [network_asset, context_asset],
            'boundaryUrl': f'https://www.openstreetmap.org/relation/{args.relation_id}',
            'scope': 'Kathmandu Metropolitan City arterial snapshot with boundary-crossing support segments',
            'roadCount': len(roads), 'directedEdgeCount': len(edges), 'nodeCount': len(nodes),
            'largestStronglyConnectedNodeCount': connected_count, 'gatewayCount': len(gateways), **boundary_info,
            'inputs': [
                {'type': 'regional-extract', 'source': 'Geofabrik Nepal OpenStreetMap PBF',
                 'snapshot': args.snapshot, 'sha256': input_hash(args.extract)},
                {'type': 'boundary', 'source': f'https://api.openstreetmap.org/api/0.6/relation/{args.relation_id}/full',
                 'relationVersion': boundary_info['osmRelationVersion'], 'sha256': input_hash(args.boundary)},
            ],
        },
        'demand': {
            'source': 'Synthetic', 'version': DEMAND_VERSION,
            'description': 'Twelve illustrative origin-destination pairs for a single model hour.',
            'totalPcuPerHour': total_demand, 'file': demand_asset,
        },
        'generator': 'tools/data/scripts/prepare_kathmandu.py', 'observations': [],
    })
    print(f'Created {len(roads)} road segments, {len(edges)} directed edges, {len(nodes)} nodes, {len(context["features"])} map features, {len(demand)} synthetic OD pairs.', flush=True)


if __name__ == '__main__':
    main()
