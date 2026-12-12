"""Build zoom-15 vector tiles for the street view using the same OSM snapshot."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import subprocess
import tempfile

import osmium
from shapely.geometry import shape
from shapely.prepared import prep


def digest(path):
    with path.open('rb') as handle:
        return hashlib.file_digest(handle, 'sha256').hexdigest()


def height(tags, osm_id):
    for tag, factor in [('height', 1), ('building:levels', 3.2)]:
        match = re.fullmatch(r'(\d+(?:\.\d+)?)\s*m?', tags.get(tag, ''))
        if match and 1 <= float(match[1]) * factor <= 100:
            return round(float(match[1]) * factor)
    # Illustrative heights for buildings where neither measurement is available.
    return 4 if tags['building'] in {'shed', 'garage', 'roof', 'hut'} else (7, 10, 10, 13, 16)[osm_id % 5]


def collect(extract, boundary, target):
    area = prep(boundary)
    west, south, east, north = boundary.bounds
    counts = {'building': 0, 'garden': 0, 'lane': 0}
    ways = osmium.FileProcessor(extract).with_locations()
    ways.with_filter(osmium.filter.EntityFilter(osmium.osm.WAY))
    ways.with_filter(osmium.filter.KeyFilter('building', 'landuse', 'natural', 'leisure', 'highway'))
    with target.open('w') as out:
        for way in ways:
            nodes = way.nodes
            if len(nodes) < 2 or not nodes[0].location.valid():
                continue
            if not (west <= nodes[0].lon <= east and south <= nodes[0].lat <= north):
                continue
            if any(not node.location.valid() for node in nodes):
                continue
            tags = way.tags
            polygon = way.is_closed() and len(nodes) >= 4
            if polygon and tags.get('building') not in (None, 'no', 'construction', 'ruins'):
                kind = 'building'
            elif polygon and (tags.get('landuse') in {'grass','forest','meadow','recreation_ground'} or
                              tags.get('natural') in {'wood','scrub','grassland'} or
                              tags.get('leisure') in {'garden','park','pitch'}):
                kind = 'garden'
            elif tags.get('highway') in {'footway', 'path', 'pedestrian', 'service', 'steps'}:
                kind = 'lane'
            else:
                continue
            coords = [[n.lon, n.lat] for n in nodes]
            geometry = {'type': 'LineString', 'coordinates': coords} if kind == 'lane' else {
                'type': 'Polygon', 'coordinates': [coords]}
            feature = shape(geometry)
            if not feature.is_valid or not area.contains(feature.representative_point()):
                continue
            attrs = {'kind': kind}
            if kind == 'building':
                attrs.update(h=height(tags, way.id), paint=way.id % 10)
            counts[kind] += 1
            print(json.dumps({'type': 'Feature', 'properties': attrs, 'geometry': geometry},
                             separators=(',', ':')), file=out)
    return counts


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--extract', type=Path, required=True)
    parser.add_argument('--generated-at', required=True)
    parser.add_argument('--data', type=Path, default=Path('public/data'))
    args = parser.parse_args()
    manifest = json.loads((args.data / 'manifest.json').read_text())
    source = manifest['network']
    pbf = next(x for x in source['inputs'] if x['type'] == 'regional-extract')
    if digest(args.extract) != pbf['sha256']:
        raise ValueError('The PBF must match the network manifest')
    context = json.loads((args.data / 'network/kathmandu-context.geojson').read_text())
    boundary = shape(next(f['geometry'] for f in context['features'] if f['properties']['kind'] == 'boundary'))
    dest = args.data / 'city'
    if dest.exists():
        raise ValueError('Use a fresh output directory with manifest and context')
    with tempfile.TemporaryDirectory() as tmp:
        path = Path(tmp) / 'city.geojsonl'
        counts = collect(args.extract, boundary, path)
        print(counts, flush=True)
        subprocess.run(['ogr2ogr', '-f', 'MVT', str(dest), str(path), '-nln', 'city',
                        '-dsco','MINZOOM=15','-dsco','MAXZOOM=15','-dsco','COMPRESS=NO',
                        '-dsco','MAX_SIZE=2000000','-dsco','BUFFER=128',
                        '--config','GDAL_NUM_THREADS','1'], check=True)
    (dest / 'metadata.json').unlink()
    # A rectangular tile range also covers some areas outside the study boundary.
    files = list(dest.rglob('*.pbf'))
    xs = [int(p.parent.name) for p in files]
    ys = [int(p.stem) for p in files]
    tiles = {}
    for x in range(min(xs),max(xs)+1):
        for y in range(min(ys),max(ys)+1):
            file = dest / '15' / str(x) / f'{y}.pbf'
            if not file.exists():
                file.parent.mkdir(exist_ok=True)
                # Empty MVT layer named city, extent 4096, version 2.
                file.write_bytes(bytes.fromhex('1a0b0a04636974792880207802'))
            tiles[file.relative_to(dest).as_posix()] = digest(file)
    record = dict(schemaVersion=1, generatedAt=args.generated_at, source='OpenStreetMap',
                  sourceSnapshot=source['sourceSnapshot'], sourceSha256=pbf['sha256'],
                  license=source['license'], networkVersion=source['version'],
                  generator='tools/data/scripts/prepare_city.py', bounds=boundary.bounds,
                  features=counts, sha256=tiles)
    (dest / 'index.json').write_text(json.dumps(record, indent=2) + '\n')
    print(len(tiles), 'tiles')


if __name__ == '__main__':
    main()
