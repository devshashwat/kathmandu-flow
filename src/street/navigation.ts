import patan from './patan.json'
import { shortestPaths, type IndexedGraph } from '../core/graph'
import type { Road } from '../data'
import { places } from './places'

export type RidePoint = [number, number]
export type RideStop = {
  id: string
  name: string
  point: RidePoint
  kind: 'landmark' | 'district' | 'shop'
  description: string
}

// Same east/south metre scale as the street scene, with a stable city-wide origin.
export function worldPoint([lng, lat]: RidePoint): RidePoint {
  return [(lng - 85.32) * 98625, (27.71 - lat) * 110810]
}

export const rideStart = { x: -302.9, z: 160, yaw: 2.899 }

// The ride graph extends south over the Bagmati. These rows never enter
// the archived Kathmandu traffic assignment. See docs/DATA_SOURCES.md.
type PatanRow = [number, string, string, boolean, RidePoint[]]
export function valleyRoads(roads: Road[]): Road[] {
  const supplement = (patan as PatanRow[]).map(
    ([osmWayId, label, highway, oneWay, coordinates], i): Road => {
      const narrow = highway === 'residential' || highway === 'living_street'
      const id = 'valley-' + osmWayId + '-' + i
      const lengthMeters = coordinates
        .slice(1)
        .reduce((sum, b, j) => sum + gap(worldPoint(coordinates[j]), worldPoint(b)), 0)
      return {
        id,
        osmWayId,
        name: label || (narrow ? 'Galli' : 'Lalitpur'),
        highway,
        lengthMeters,
        coordinates,
        direction: oneWay ? 'one-way' : 'two-way',
        speedKph: highway.startsWith('primary') || highway === 'trunk' ? 35 : 24,
        lanes: narrow || oneWay ? 1 : 2,
        capacityPcuPerHour: 0,
        flowEdgeIds: narrow ? [] : oneWay ? [id] : [id, id + '-back'],
        source: 'OpenStreetMap',
        attributeStatus: 'estimated',
        speedSource: 'Class default',
        lanesSource: 'Class default',
        capacitySource: 'Engineering assumption',
        scope: 'Boundary support',
      }
    },
  )
  return roads.concat(supplement)
}

type StopSeed = [string, string, RidePoint, string]

// Game catalog v2, extended 2026-12-17. Districts and landmarks
// reference public/data/network/kathmandu-context.geojson, places.ts and the
// OSM anchors documented in docs/DATA_SOURCES.md and docs/LANDMARKS.md.
// Road approaches use kmc-osm-20261207-v1 (© OpenStreetMap contributors,
// ODbL 1.0, see public/data/manifest.json for snapshot checksums). Opening
// positions use metres on Durbar Marg ways 28579443 and 171215507. All other
// seed positions use [longitude, latitude]. Vendors and rendezvous are
// fictional. Stops are for gameplay and do not identify actual entrances.
const opening: StopSeed[] = [
  ['momo', 'Marg Momo', [-311, 195], 'A street stall on Durbar Marg, just before the clock tower.'],
  [
    'campus',
    'Tri-Chandra Campus',
    [-345, 333],
    'Meet the students on the campus side of Durbar Marg.',
  ],
]
const approaches: Record<string, string> = {
  boudhanath: 'The road south of the great white stupa.',
  swayambhunath: 'The street approach below the hilltop shrines.',
  'durbar-square': 'Meet at the edge of the palace square, near Maju Dega.',
  pashupatinath: 'The riverside approach north of the temple precinct.',
  dharahara: 'The lane beside the tower at Sundhara.',
}
const landmarks: StopSeed[] = [
  [
    'narayanhiti',
    'Narayanhiti Palace',
    [85.317849, 27.7133161],
    'The south gate of the former royal palace at the top of Durbar Marg.',
  ],
  ['shahid-gate', 'Shahid Gate', [85.3149734, 27.69958], 'The memorial arch near Sundhara.'],
  [
    'kathesimbhu',
    'Kathesimbhu Stupa',
    [85.3097563, 27.7095419],
    'The lane leading to the courtyard stupa in the old city.',
  ],
  [
    'annapurna',
    'Annapurna Temple',
    [85.312224, 27.7073663],
    'The temple at the market crossing in Asan.',
  ],
  [
    'patan-square',
    'Patan Durbar Square',
    [85.3247948, 27.673148],
    'The approach to the palace courtyards in Lalitpur.',
  ],
  [
    'krishna-mandir',
    'Krishna Mandir',
    [85.3249641, 27.6736225],
    'The stone temple in Patan Durbar Square.',
  ],
  [
    'golden-temple',
    'Golden Temple',
    [85.324622, 27.6752375],
    'Kwa Bahal, north of Patan Durbar Square.',
  ],
  [
    'kumbeshwar',
    'Kumbeshwar Temple',
    [85.3260464, 27.6765808],
    'The tall pagoda near the ponds of northern Patan.',
  ],
  [
    'ratna',
    'Ratna Park',
    [85.316185, 27.70591],
    'The east side of the park, just south of the junction.',
  ],
  ...places
    .filter((p) => p.slug !== 'valley')
    .map(({ slug, name, location }): StopSeed => [slug, name, location, approaches[slug] ?? name]),
  [
    'asan',
    'Asan Bazar',
    [85.309491, 27.706028],
    'A market junction among the lanes of the old city.',
  ],
  [
    'nag-pokhari',
    'Nag Pokhari',
    [85.324369, 27.713488],
    'Meet beside the pond on the way to Naxal.',
  ],
  ['aircraft', 'Aircraft Museum', [85.354024, 27.6938], 'A Ring Road stop beside the airport.'],
  ['narayan-chaur', 'Narayan Chaur', [85.325516, 27.714709], 'Meet by the open green in Naxal.'],
  [
    'bhandari',
    'Madan Bhandari Park',
    [85.343093, 27.6814],
    'A roadside meeting spot near the memorial park.',
  ],
]
const districts: StopSeed[] = [
  ['kupondole', 'Kupondole', [85.3167, 27.6865], 'South of the Bagmati crossing from Thapathali.'],
  [
    'pulchowk',
    'Pulchowk',
    [85.317, 27.6771],
    'A road junction near the engineering campus in Lalitpur.',
  ],
  [
    'patan-dhoka',
    'Patan Dhoka',
    [85.32037, 27.678],
    'The western gateway to the old city of Patan.',
  ],
  ['exhibition', 'Exhibition Road', [85.316833, 27.702302], 'The west end of Exhibition Road.'],
  [
    'thamel',
    'Thamel',
    [85.312702, 27.716658],
    'The northern approach to the guesthouses and cafés of Thamel.',
  ],
  [
    'new-road',
    'New Road',
    [85.3116015, 27.7033851],
    'Look for the handoff in the shopping district.',
  ],
  [
    'baghbazar',
    'Baghbazar',
    [85.319254, 27.705775],
    'The eastbound street just beyond Ratna Park.',
  ],
  ['lazimpat', 'Lazimpat', [85.320765, 27.721508], 'A northern stop on the road to Maharajganj.'],
  ['kalimati', 'Kalimati', [85.299615, 27.698487], 'A westbound run into the market district.'],
  [
    'maharajganj',
    'Maharajganj',
    [85.328807, 27.733079],
    'North through Lazimpat toward the Ring Road.',
  ],
  [
    'panipokhari',
    'Panipokhari',
    [85.324746, 27.729252],
    'The long northbound leg of Lazimpat Sadak.',
  ],
  ['naya-baneshwar', 'Naya Baneshwar', [85.338072, 27.692621], 'The approach from Devkota Sadak.'],
  [
    'dillibazar',
    'Dillibazar',
    [85.328188, 27.707174],
    'A meeting point on the east side of the centre.',
  ],
  ['samakhushi', 'Samakhushi', [85.316401, 27.728634], 'Take the northern roads past Lainchaur.'],
  [
    'tripureshwar',
    'Tripureshwar',
    [85.314114, 27.693797],
    'The southern junction on the way to the Bagmati.',
  ],
  [
    'koteshwar',
    'Koteshwar',
    [85.345906, 27.676808],
    'Ride out to the southeast corner of the city.',
  ],
  ['kalanki', 'Kalanki', [85.279606, 27.695611], 'A long run to the western edge of town.'],
  ['teku', 'Teku', [85.303404, 27.695237], 'Follow the streets toward the river junction.'],
  ['chabahil', 'Chabahil', [85.346661, 27.717176], 'The Ring Road junction on the way to Baudha.'],
  ['baluwatar', 'Baluwatar', [85.331017, 27.724603], 'A neighborhood stop on Thirbam Sadak.'],
  ['balaju', 'Balaju', [85.298082, 27.730946], 'The northwest side of town, beyond Nayabazar.'],
  ['balkhu', 'Balkhu', [85.295262, 27.685958], 'The southern side of the Ring Road.'],
  ['chhauni', 'Chhauni', [85.290332, 27.709134], 'The western neighborhood below Swayambhu.'],
  [
    'kamalpokhari',
    'Kamalpokhari',
    [85.323996, 27.710156],
    'A stop on Pashupati Sadak by the pond.',
  ],
  ['basundhara', 'Basundhara', [85.332617, 27.742238], 'A northern Ring Road stop.'],
  ['lainchaur', 'Lainchaur', [85.315162, 27.71941], 'The junction between Thamel and Lazimpat.'],
  ['nayabazar', 'Nayabazar', [85.307542, 27.721605], 'The road from Sorhakhutte to Balaju.'],
  ['thapathali', 'Thapathali', [85.320145, 27.691595], 'A street stop north of the Bagmati.'],
  [
    'sinamangal',
    'Sinamangal',
    [85.350423, 27.699184],
    'Approach the airport from the east side of the city.',
  ],
  [
    'bhatbhateni',
    'Bhatbhateni',
    [85.331173, 27.719236],
    'A neighborhood stop on the way to Baluwatar.',
  ],
  ['baneshwar', 'Baneshwar', [85.338512, 27.697957], 'A handoff on the road into Baneshwar.'],
  [
    'gyaneshwar',
    'Gyaneshwar',
    [85.332129, 27.710022],
    'An east-side stop between Kamalpokhari and Maitidevi.',
  ],
  ['dallu', 'Dallu', [85.295996, 27.710896], 'On the west side of the Bishnumati.'],
]
const shops: StopSeed[] = [
  [
    'bara',
    'Patan Bara Stall',
    [85.32413, 27.67358],
    'Fresh bara at a market stall in the lanes of Patan.',
  ],
  [
    'yomari',
    'Kumbeshwar Yomari',
    [85.32683, 27.67623],
    'Pick up a box of steamed sweets by the temple.',
  ],
  [
    'press',
    'Marg Print Shop',
    [85.316312, 27.704713],
    'A roadside print counter south of Ratna Park.',
  ],
  ['chiya', 'Kamaladi Chiya', [85.3179413, 27.7079757], 'A tea counter in Kamaladi.'],
  [
    'bakery',
    'Paknajol Bakery',
    [85.3086857, 27.7127874],
    'A neighborhood bakery on the bend at Paknajol.',
  ],
  ['coffee', 'Tridevi Coffee', [85.312336, 27.713477], 'A coffee stall just off Tridevi Sadak.'],
  ['books', 'Dharma Books', [85.3079539, 27.702504], 'A bookshop near the old city.'],
  ['curry', 'Kanti Kitchen', [85.3160135, 27.7167752], 'Hot lunch orders on Kanti Path.'],
  [
    'camera',
    'Lazimpat Camera',
    [85.3238006, 27.7276548],
    'Small repairs and photo prints in Lazimpat.',
  ],
  ['market', 'Minbhawan Market', [85.338011, 27.685247], 'A grocery counter on Minbhawan Marg.'],
  [
    'flowers',
    'Dhumbarahi Flowers',
    [85.34074, 27.725026],
    'Fresh flowers from the north side of the city.',
  ],
  [
    'cycle',
    'Dillibazar Cycles',
    [85.33264, 27.7039133],
    'An east-side shop handling bicycle parts.',
  ],
  ['toys', 'Tengal Toys', [85.306773, 27.709781], 'Collect a gift near Gangalal Marg.'],
  ['sewing', 'Babarmahal Tailors', [85.324724, 27.693235], 'A tailor south of Singha Durbar.'],
  ['spice', 'Machhapokhari Spices', [85.304624, 27.735749], 'A northern market stall near Balaju.'],
]

type Section = {
  a: number
  b: number
  name: string
  length: number
  reverse: boolean
}

type Snap = {
  section: Section
  point: RidePoint
  fraction: number
  yaw: number
  name: string
}

const gap = (a: RidePoint, b: RidePoint) => Math.hypot(a[0] - b[0], a[1] - b[1])

// Use the established deterministic shortest-path implementation with metre
// weights. Each edge is one straight piece of an arterial, so turns and bends
// stay on the rendered road. Reversing the graph allows one search per goal.
function roadGraph(size: number, sections: Section[], reversed: boolean) {
  const from: number[] = [],
    to: number[] = [],
    costs: number[] = []
  function append(a: number, b: number, length: number) {
    from.push(reversed ? b : a)
    to.push(reversed ? a : b)
    costs.push(length)
  }
  for (const { a, b, length, reverse } of sections) {
    append(a, b, length)
    if (reverse) append(b, a, length)
  }
  const offsets = new Uint32Array(size + 1)
  for (const i of from) offsets[i + 1]++
  for (let i = 1; i < offsets.length; i++) offsets[i] += offsets[i - 1]
  const outgoingEdges = new Uint32Array(from.length),
    cursor = offsets.slice(0, -1)
  from.forEach((v, i) => {
    outgoingEdges[cursor[v]++] = i
  })
  const graph: IndexedGraph = {
    offsets,
    outgoingEdges,
    edgeSources: new Uint32Array(from),
    edgeTargets: new Uint32Array(to),
    closed: new Uint8Array(from.length),
    demandByOrigin: new Map(),
  }
  return { graph, costs }
}

function snap(p: RidePoint, points: RidePoint[], sections: Section[]): Snap {
  let best = Infinity,
    fraction = 0,
    section = sections[0]
  for (const s of sections) {
    const [x, z] = points[s.a],
      [u, v] = points[s.b],
      dx = u - x,
      dz = v - z
    const rx = p[0] - x,
      rz = p[1] - z
    const t = Math.max(0, Math.min(1, (rx * dx + rz * dz) / (s.length * s.length)))
    const d = (rx - dx * t) ** 2 + (rz - dz * t) ** 2
    if (d < best) {
      best = d
      section = s
      fraction = t
    }
  }
  const [x, z] = points[section.a],
    [u, v] = points[section.b]
  return {
    point: [x + (u - x) * fraction, z + (v - z) * fraction],
    section,
    fraction,
    yaw: Math.atan2(x - u, z - v),
    name: section.name,
  }
}

export function createNavigation(roads: readonly Road[]) {
  const points: RidePoint[] = [],
    ids = new Map<string, number>(),
    segments: Section[] = []
  function node(p: RidePoint, end: boolean) {
    // Only shared road endpoints indicate junctions. Interior vertices can
    // cross another polyline at a bridge, without a navigable turn.
    const key = p.join(',')
    if (end && ids.has(key)) return ids.get(key)!
    const id = points.push(worldPoint(p)) - 1
    if (end) ids.set(key, id)
    return id
  }
  for (const r of roads) {
    if (
      r.coordinates.length < 2 ||
      !r.coordinates.every(
        ([lng, lat]) => lng > 85.2771 && lng < 85.3739 && lat > 27.6671 && lat < 27.7509,
      )
    )
      continue
    let a = node(r.coordinates[0], true)
    for (let i = 1; i < r.coordinates.length; i++) {
      const b = node(r.coordinates[i], i === r.coordinates.length - 1)
      const length = gap(points[a], points[b])
      if (length > 0)
        segments.push({ a, b, length, reverse: r.direction === 'two-way', name: r.name })
      a = b
    }
  }
  if (!segments.length) throw new Error('No usable streets in the Kathmandu road data.')
  // Keep only the strongly connected component containing the spawn.
  // No order can strand the rider on a one-way exit beyond the tile bounds.
  const seed = snap([rideStart.x, rideStart.z], points, segments).section.a
  const ahead = roadGraph(points.length, segments, false)
  const back = roadGraph(points.length, segments, true)
  const fromStart = shortestPaths(ahead.graph, ahead.costs, seed).distances
  const toStart = shortestPaths(back.graph, back.costs, seed).distances
  const accessible = (id: number) => Number.isFinite(fromStart[id] + toStart[id])
  const network = segments.filter((s) => accessible(s.a) && accessible(s.b))
  if (!network.length) throw new Error('No connected return routes in the road data.')
  const nearestRoad = (p: RidePoint) => snap(p, points, network)

  const stops: RideStop[] = []
  function add([id, name, location, description]: StopSeed, kind: RideStop['kind'], world = false) {
    const { point } = nearestRoad(world ? location : worldPoint(location))
    stops.push({ id, name, description, kind, point })
  }
  add(opening[0], 'shop', true)
  add(opening[1], 'landmark', true)
  landmarks.forEach((s) => add(s, 'landmark'))
  shops.forEach((s) => add(s, 'shop'))
  districts.forEach((s) => add(s, 'district'))

  const cache = new Map<number, ReturnType<typeof shortestPaths>>()
  function search(destination: number) {
    let tree = cache.get(destination)
    if (!tree) {
      tree = shortestPaths(back.graph, back.costs, destination)
      if (cache.size >= 8) cache.delete(cache.keys().next().value!)
      cache.set(destination, tree)
    }
    return tree
  }

  function route(start: RidePoint, end: RidePoint): RidePoint[] {
    // Within the handoff circle the rider can pull over anywhere. Don't
    // send them around a one-way block for rolling past the marker.
    if (gap(start, end) <= 13) return gap(start, end) < 1e-5 ? [start] : [start, end]
    const s = nearestRoad(start),
      t = nearestRoad(end)
    const line: RidePoint[] = [start]
    function push(point: RidePoint) {
      if (gap(line[line.length - 1], point) > 1e-5) line.push(point)
    }
    if (gap(s.point, start) > 1) push(s.point)
    if (s.section !== t.section || (!s.section.reverse && s.fraction > t.fraction)) {
      // At an intersection an exact endpoint is reachable without entering
      // the one-way street the point happened to snap to.
      const exits = [s.section.b],
        entries = [t.section.a]
      if (s.section.reverse || s.fraction < 1e-6) exits.push(s.section.a)
      if (t.section.reverse || t.fraction > 1 - 1e-6) entries.push(t.section.b)
      let shortest = Infinity,
        via = exits[0],
        target = entries[0]
      for (const b of entries) {
        const tree = search(b)
        for (const a of exits) {
          const cost = gap(s.point, points[a]) + tree.distances[a] + gap(t.point, points[b])
          if (cost < shortest) {
            shortest = cost
            via = a
            target = b
          }
        }
      }
      const { predecessors } = search(target)
      push(points[via])
      while (via !== target) {
        via = back.graph.edgeSources[predecessors[via]]
        push(points[via])
      }
    }
    push(t.point)
    push(end)
    return line
  }
  return { stops, nearestRoad, route }
}
