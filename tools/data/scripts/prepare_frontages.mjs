// Run from the repository root with node tools/data/scripts/prepare_frontages.mjs.
// OSM-derived fictional handoff sites. See docs/DATA_SOURCES.md for attribution.
import { createServer } from 'vite'
import { readFileSync, writeFileSync } from 'node:fs'
import { log } from 'node:console'
import { format, resolveConfig } from 'prettier'

// Reuse the game’s actual tile decoder, rendered road widths, and directed
// routing component. All data requests below resolve to local files.
const loader = await createServer({
  configFile: false,
  server: { middlewareMode: true, hmr: false },
  optimizeDeps: { noDiscovery: true },
})
const { createNavigation, valleyRoads } = await loader.ssrLoadModule('/src/street/navigation.ts')
const { streets } = await loader.ssrLoadModule('/src/street/landscape.ts')
const { district } = await loader.ssrLoadModule('/src/street/district.ts')
const { replacesBuilding } = await loader.ssrLoadModule('/src/street/landmarks.ts')
const { inside } = await loader.ssrLoadModule('/src/street/vegetation.ts')
const { segmentDistance } = await loader.ssrLoadModule('/src/map/model.ts')
const { vendorSites } = await loader.ssrLoadModule('/src/street/market.ts')
await loader.close()
const roads = valleyRoads(
  JSON.parse(readFileSync('public/data/network/kathmandu-network.json', 'utf8')).roads,
)
const nav = createNavigation(roads)
globalThis.fetch = async (url) =>
  new globalThis.Response(readFileSync('public/' + url.slice(url.indexOf('data/'))))

const extra = [
  'boudhanath',
  'swayambhunath',
  'dharahara',
  'narayanhiti',
  'patan-square',
  'durbar-square',
  'pashupatinath',
]
const gap = ([a, b], [x, y]) => Math.hypot(x - a, y - b)
const selected = {}
const round = (x) => Math.round(x * 100) / 100
for (const stop of nav.stops) {
  const {
    point: [rawX, rawZ],
    id,
    kind,
  } = stop
  // The wide medians and service lanes on the ring road leave no suitable
  // residential frontages at these junctions. Search the nearest blocks.
  const [shiftX, shiftZ] =
    id === 'koteshwar' ? [-330, 330] : id === 'basundhara' ? [250, 170] : [0, 0]
  const X = rawX + shiftX,
    Z = rawZ + shiftZ
  if (kind === 'landmark' && !extra.includes(id)) continue
  const home = kind === 'district',
    momo = id === 'momo'
  const origin = [85.32 + X / 98625, 27.71 - Z / 110810]
  const world = ([x, z]) => [X + x, Z + z]
  const { features, partial } = await district(origin)
  if (partial) throw Error('Missing tiles near ' + id)
  const paths = streets(roads, origin)
  const obstacles = []
  const edges = []
  const carts = vendorSites(features, paths, origin)
  for (const { ring, kind } of features) {
    if (['lane', 'local', 'river'].includes(kind)) {
      for (let i = 1; i < ring.length; i++)
        edges.push({
          a: ring[i - 1],
          b: ring[i],
          r: kind === 'river' ? 7 : kind === 'local' ? 2.25 : 1,
        })
    }
    if (!['building', 'water', 'garden'].includes(kind)) continue
    const xs = ring.map((p) => p[0]),
      zs = ring.map((p) => p[1])
    if (kind === 'building') {
      const n = ring.length - 1
      const area = ring
        .slice(1)
        .reduce((sum, [x, z], k) => sum + ring[k][0] * z - ring[k][1] * x, 0)
      const center = (coords) => coords.slice(0, n).reduce((a, b) => a + b / n, 0)
      if (Math.abs(area) < 19 || replacesBuilding(center(xs), center(zs), origin)) continue
    }
    obstacles.push({
      ring,
      kind,
      l: Math.min(...xs),
      r: Math.max(...xs),
      t: Math.min(...zs),
      b: Math.max(...zs),
    })
  }
  const major = paths.flatMap((p) => p.segments.map((s) => ({ ...s, r: p.width / 2 })))
  edges.push(...major)
  const candidates = []
  for (const path of paths) {
    const { width, length } = path
    if (momo && path.road.name !== 'Durbar Marg') continue
    for (let i = 7; i < length - 7; i += momo ? 1 : 3) {
      const { x, z, angle } = path.at(i)
      const local = [x, z]
      const d = Math.hypot(x, z)
      if (d > (home ? 270 : 160)) continue
      if (momo && (z < 0 || z > 52)) continue
      const road = world(local)
      const co = Math.cos(angle),
        si = Math.sin(angle)
      for (const side of [-1, 1]) {
        const at = (v, u = 0) => [x - side * si * v + u * co, z + side * co * v + u * si]
        const offset = width / 2 + 0.92
        const base = at(offset)
        if (momo && base[0] < x) continue
        if (carts.some((c) => gap(base, [c.x, c.z]) < 3.6)) continue
        // Keep room for the 4 m gate or storefront. The placement schedule
        // matches the generated lamp posts and tree rows in landscape.ts.
        const treeInterval = path.road.name === 'Durbar Marg' ? 12 : 21
        const nearRow = (start, spacing) =>
          Math.abs(i - start - Math.round((i - start) / spacing) * spacing) < 2.4
        if (nearRow(11, treeInterval) || (side === 1 && nearRow(13, 27))) continue
        if (major.some(({ a, b, r }) => r !== width / 2 && segmentDistance(base, a, b) < r + 1.6))
          continue
        if (replacesBuilding(...base, origin)) continue
        const [u, v] = base
        const nearby = obstacles.filter(
          (o) => o.l < u + 14 && o.r > u - 14 && o.t < v + 14 && o.b > v - 14,
        )
        // First intersection of each ray across the shop width.
        const front = [Infinity, Infinity, Infinity]
        let building = false
        for (const o of nearby) {
          const { ring } = o
          if (inside(base, ring) || inside(local, ring)) {
            front[1] = 0
            break
          }
          for (let k = 1; k < ring.length; k++) {
            const [ax, az] = ring[k - 1],
              [bx, bz] = ring[k]
            const a = co * (ax - u) + si * (az - v),
              b = co * (bx - u) + si * (bz - v)
            const da = side * (co * (az - v) - si * (ax - u)),
              db = side * (co * (bz - v) - si * (bx - u))
            if (Math.max(da, db) < 0 || Math.min(da, db) > 13) continue
            for (let j = 0; j < 3; j++) {
              const t = ((j - 1) * 1.96 - a) / (b - a)
              if (!(t >= 0 && t <= 1)) continue
              const depth = da + t * (db - da)
              if (depth >= 0 && depth < front[j]) {
                front[j] = depth
                if (j === 1) building = o.kind === 'building'
              }
            }
          }
        }
        const depth = front[1]
        if (!building || depth > 12 || Math.min(...front) < 1.55) continue
        const behind = at(offset + Math.min(6, depth))
        if (replacesBuilding(...behind, origin)) continue
        if (
          edges.some(
            ({ a, b, r }) =>
              segmentDistance(base, a, b) < r + 0.55 ||
              segmentDistance(behind, a, b) < r + 1.2 ||
              segmentDistance(at(offset + depth / 2), a, b) < r + 1.5,
          )
        )
          continue
        // Favor near, straight facades, space for the counter, and for homes,
        // narrower streets. Frontages are functional game placements only.
        const skew = Math.min(5, Math.abs(front[0] - depth) + Math.abs(front[2] - depth))
        const score =
          gap(stop.point, road) +
          Math.abs(depth - 4) * 7 +
          Math.max(0, 2.65 - Math.min(...front)) * 115 +
          skew * 18 +
          Math.max(0, depth - 7) * 32 +
          (home ? width * 10 : 0) +
          (side === 1 ? 8 : 0)
        candidates.push({ score, road, curb: world(base), depth })
      }
    }
  }
  candidates.sort((a, b) => a.score - b.score)
  const sites = []
  for (const { road, curb, depth } of candidates) {
    if (sites.some((s) => gap(s.road, road) < 32)) continue
    if (gap(nav.nearestRoad(road).point, road) > 0.02) continue
    sites.push({ road: road.map(round), curb: curb.map(round), depth: round(depth) })
    if (!home || sites.length === 3) break
  }
  if (sites.length !== (home ? 3 : 1)) throw Error('Insufficient frontage sites at ' + id)
  selected[id] = sites
  log(id, sites.length, 'frontages selected from', candidates.length, 'candidates')
}
const filepath = 'src/street/frontages.json'
writeFileSync(
  filepath,
  await format(JSON.stringify(selected), { ...(await resolveConfig(filepath)), filepath }),
)
