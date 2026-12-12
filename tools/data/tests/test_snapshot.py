"""Verify the checked-in data snapshot without network access or GIS dependencies."""

from collections import deque
from hashlib import sha256
import json
from pathlib import Path
import unittest


DATA = Path(__file__).resolve().parents[3] / 'public' / 'data'


def read(path):
    return json.loads((DATA / path).read_text())


class SnapshotTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.manifest = read('manifest.json')
        cls.road_bundle = read('network/kathmandu-network.json')
        cls.demand = read('fixtures/kathmandu-demand.json')
        cls.context = read('network/kathmandu-context.geojson')

    def test_version_and_checksums(self):
        self.assertEqual(self.manifest['schemaVersion'], self.road_bundle['schemaVersion'])
        self.assertEqual(self.manifest['schemaVersion'], self.demand['schemaVersion'])
        graph_version = self.road_bundle['network']['version']
        self.assertEqual(self.manifest['network']['version'], graph_version)
        self.assertEqual(self.demand['baseNetworkVersion'], graph_version)
        self.assertEqual(self.demand['version'], self.manifest['demand']['version'])
        for record in [*self.manifest['network']['files'], self.manifest['demand']['file']]:
            payload = (DATA / record['path']).read_bytes()
            self.assertEqual(len(payload), record['bytes'])
            self.assertEqual(sha256(payload).hexdigest(), record['sha256'])

    def test_city_context_tiles(self):
        city = read('city/index.json')
        network = self.manifest['network']
        extract = next(x for x in network['inputs'] if x['type'] == 'regional-extract')
        self.assertEqual(city['sourceSha256'], extract['sha256'])
        self.assertEqual(city['networkVersion'], network['version'])
        self.assertEqual(city['sourceSnapshot'], network['sourceSnapshot'])
        self.assertEqual(city['license'], network['license'])
        self.assertGreater(city['features']['building'], 0)
        root = DATA / 'city'
        self.assertEqual(set(city['sha256']), {p.relative_to(root).as_posix() for p in root.rglob('*.pbf')})
        self.assertTrue(city['sha256'])
        for path, checksum in city['sha256'].items():
            self.assertEqual(sha256((root / path).read_bytes()).hexdigest(), checksum, path)

    def test_topology_and_road_mapping(self):
        graph = self.road_bundle['network']
        roads = self.road_bundle['roads']
        nodes = set(graph['nodes'])
        edges = {edge['id']: edge for edge in graph['edges']}
        self.assertEqual(len(roads), self.manifest['network']['roadCount'])
        self.assertEqual(len(edges), len(graph['edges']))
        self.assertEqual(len(edges), self.manifest['network']['directedEdgeCount'])
        self.assertEqual(len(nodes), self.manifest['network']['nodeCount'])
        gateways = set(self.road_bundle['gatewayNodeIds'])
        self.assertTrue(gateways <= nodes)
        self.assertEqual(len(gateways), self.manifest['network']['gatewayCount'])
        self.assertEqual(len({road['id'] for road in roads}), len(roads))
        all_link_ids = []
        for road in roads:
            self.assertGreater(road['lengthMeters'], 0)
            self.assertGreater(road['speedKph'], 0)
            self.assertGreaterEqual(len(road['coordinates']), 2)
            self.assertIn(road['scope'], {'KMC', 'Boundary support'})
            self.assertEqual(len(road['flowEdgeIds']), 1 if road['direction'] == 'one-way' else 2)
            all_link_ids.extend(road['flowEdgeIds'])
        self.assertEqual(sorted(all_link_ids), sorted(edges))
        for edge in edges.values():
            self.assertIn(edge['from'], nodes)
            self.assertIn(edge['to'], nodes)
            self.assertNotEqual(edge['from'], edge['to'])
            self.assertGreater(edge['capacityPcuPerHour'], 0)
            self.assertGreater(edge['cost']['freeFlowSeconds'], 0)

    def test_synthetic_demand_starts_connected(self):
        nodes = self.road_bundle['network']['nodes']
        downstream = {node: set() for node in nodes}
        for edge in self.road_bundle['network']['edges']:
            downstream[edge['from']].add(edge['to'])
        for pair in self.demand['demand']:
            seen = {pair['origin']}
            pending = deque(seen)
            while pending and pair['destination'] not in seen:
                for candidate in downstream[pending.popleft()] - seen:
                    seen.add(candidate)
                    pending.append(candidate)
            self.assertIn(pair['destination'], seen)
            self.assertGreater(pair['flowPcuPerHour'], 0)
        total = sum(pair['flowPcuPerHour'] for pair in self.demand['demand'])
        self.assertEqual(total, self.demand['totalPcuPerHour'])
        self.assertEqual(total, self.manifest['demand']['totalPcuPerHour'])
        self.assertEqual(self.manifest['demand']['source'], 'Synthetic')
        self.assertEqual(self.manifest['observations'], [])

    def test_map_keeps_a_closed_municipal_ring(self):
        features = self.context['features']
        borders = [f['geometry'] for f in features if f['properties']['kind'] == 'boundary']
        self.assertEqual(len(borders), 1)
        self.assertEqual(borders[0]['type'], 'Polygon')
        ring = borders[0]['coordinates'][0]
        self.assertEqual(ring[0], ring[-1])
        self.assertTrue(any(f['properties']['kind'] == 'river' for f in features))
        self.assertTrue(any(f['properties']['kind'] == 'local-road' for f in features))
        all_positions = [coord for road in self.road_bundle['roads'] for coord in road['coordinates']]
        self.assertTrue(all(85.25 < lon < 85.39 and 27.64 < lat < 27.77 for lon, lat in all_positions))


if __name__ == '__main__':
    unittest.main()
