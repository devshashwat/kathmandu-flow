import { detailData } from './detailData'
import { VectorTile, type VectorTileLayer } from '@mapbox/vector-tile'
import { PbfReader } from 'pbf'
import { local, type Point } from './geometry'
import { mapContextUrl } from '../data'
import { fetchWithTimeout } from './streetFetch'
import type { FeatureCollection } from 'geojson'

export interface Footprint {
  kind: string
  ring: Point[]
  h: number
  paint: number
  width?: number
}
const cache = new Map<string, Promise<VectorTile>>()
const urlFor = (x: number, y: number, layer: string) =>
  import.meta.env.BASE_URL + 'data/' + layer + '/15/' + x + '/' + y + '.pbf'
export function tile(x: number, y: number, layer = 'city') {
  const url = urlFor(x, y, layer)
  const cached = cache.get(url)
  if (cached) {
    // Keep the ride and radar tiles hot while the horizon moves past them.
    cache.delete(url)
    cache.set(url, cached)
    return cached
  }
  const load = fetchWithTimeout(url)
    .then(async (r) => {
      if (!r.ok) throw Error('Missing city tile')
      const bytes = new Uint8Array(await r.arrayBuffer())
      if (!bytes.length) throw Error('Empty city tile')
      return new VectorTile(new PbfReader(bytes))
    })
    .catch((e) => {
      if (cache.get(url) === load) cache.delete(url)
      throw e
    })
  cache.set(url, load)
  if (cache.size > 32) cache.delete(cache.keys().next().value!)
  return load
}

// Decode a small working set once in tile coordinates. Build new feature
// objects and rings each time because scenery fitting clips them in place.
type SheetRow = { kind: string; h: number; paint: number; points: Int32Array }
const decoded = new Map<VectorTileLayer, Promise<SheetRow[]>>()
async function decode(layer: VectorTileLayer) {
  const rows: SheetRow[] = []
  let start = performance.now()
  for (let i = 0; i < layer.length; i++) {
    if (i % 256 === 0 && performance.now() - start > 5) {
      await new Promise((resolve) => setTimeout(resolve, 0))
      start = performance.now()
    }
    const f = layer.feature(i)
    const ring = f.loadGeometry()[0]
    if (!ring?.length) continue
    let x = 0,
      z = 0
    const points = new Int32Array(ring.length * 2)
    for (let j = 0; j < ring.length; j++) {
      points[j * 2] = ring[j].x
      points[j * 2 + 1] = ring[j].y
      x += ring[j].x
      z += ring[j].y
    }
    const p = f.properties
    const limit = layer.extent * ring.length
    if (p.kind === 'building' && (x < 0 || x >= limit || z < 0 || z >= limit)) continue
    rows.push({ points, kind: String(p.kind), h: Number(p.h), paint: Number(p.paint) })
  }
  return rows
}
async function nearby(x: number, y: number, source: string, x0: number, y0: number) {
  const t = await tile(x, y, source)
  const layer = t.layers.city
  if (!layer) return []
  let rows = decoded.get(layer)
  if (!rows) {
    rows = decode(layer).catch((e) => {
      decoded.delete(layer)
      cache.delete(urlFor(x, y, source))
      throw e
    })
    if (decoded.size >= 8) decoded.delete(decoded.keys().next().value!)
  } else decoded.delete(layer)
  decoded.set(layer, rows)
  const features: Footprint[] = []
  const dx = x - x0,
    dz = y - y0,
    n = layer.extent
  const left = (-420 / 1083.5 - dx) * n,
    right = (420 / 1083.5 - dx) * n
  const top = (-420 / 1077.4 - dz) * n,
    bottom = (420 / 1077.4 - dz) * n
  for (const { points, kind, h, paint } of await rows) {
    for (let i = 0; i < points.length; i += 2) {
      if (
        points[i] <= left ||
        points[i] >= right ||
        points[i + 1] <= top ||
        points[i + 1] >= bottom
      )
        continue
      const ring: Point[] = []
      for (let j = 0; j < points.length; j += 2)
        ring.push([(dx + points[j] / n) * 1083.5, (dz + points[j + 1] / n) * 1077.4])
      features.push({ kind, h, paint, ring })
      break
    }
  }
  return features
}

const contextKinds = new Set([
  'water',
  'river',
  'alley',
  'minor-road',
  'local-road',
  'street',
  'road',
  'park',
  'forest',
  'green',
])
type ContextRow = {
  kind: string
  ring: Point[]
  minX: number
  maxX: number
  minZ: number
  maxZ: number
}
let context: Promise<ContextRow[]> | undefined
async function readContext() {
  const r = await fetchWithTimeout(mapContextUrl)
  if (!r.ok) throw Error('Missing street context')
  const data: FeatureCollection = await r.json()
  const parts: ContextRow[] = []
  for (const { properties, geometry: g } of data.features) {
    const k = properties?.kind
    if (!contextKinds.has(k)) continue
    const polygon = g.type === 'Polygon'
    const kind = polygon ? (k === 'water' ? 'water' : 'garden') : k === 'river' ? 'river' : 'local'
    const lines =
      g.type === 'LineString'
        ? [g.coordinates]
        : g.type === 'MultiLineString' && k === 'river'
          ? g.coordinates
          : g.type === 'Polygon'
            ? [g.coordinates[0]]
            : []
    for (const line of lines) {
      if (!line?.length || line.some((p) => !Number.isFinite(p[0]) || !Number.isFinite(p[1])))
        continue
      let minX = Infinity,
        minZ = Infinity,
        maxX = -Infinity,
        maxZ = -Infinity
      for (const [x, z] of line) {
        minX = Math.min(x, minX)
        minZ = Math.min(z, minZ)
        maxX = Math.max(x, maxX)
        maxZ = Math.max(z, maxZ)
      }
      parts.push({ kind, ring: line as Point[], minX, maxX, minZ, maxZ })
    }
  }
  return parts
}
export async function district(origin: Point) {
  const x0 = ((origin[0] + 180) / 360) * 32768
  const y0 = (1 - Math.asinh(Math.tan((origin[1] * Math.PI) / 180)) / Math.PI) * 16384
  const tasks: Promise<Footprint[]>[] = []
  let partial = false
  for (let x = Math.floor(x0 - 0.39); x <= x0 + 0.39; x++)
    for (let y = Math.floor(y0 - 0.39); y <= y0 + 0.39; y++) {
      if (x < 24146 || x > 24154 || y < 13753 || y > 13761) continue
      const firstRow = [13758, 13759, 13759, 13760, 13760][x - 24148]
      const layers = y >= firstRow ? ['city', 'patan'] : ['city']
      for (const source of layers)
        tasks.push(
          nearby(x, y, source, x0, y0).catch(() => {
            partial = true
            return []
          }),
        )
    }
  context ??= readContext().catch((e) => {
    context = undefined
    throw e
  })
  const [tiles, base, details] = await Promise.all([
    Promise.all(tasks),
    context.catch(() => {
      partial = true
      return []
    }),
    detailData(origin).catch(() => {
      partial = true
      return []
    }),
  ])
  const features = tiles.flat()
  // Cull in unprojected coordinates before allocating the street's points.
  const left = origin[0] - 440 / 98625,
    right = origin[0] + 440 / 98625,
    top = origin[1] - 440 / 110810,
    bottom = origin[1] + 440 / 110810
  for (const row of base) {
    if (row.minX > right || row.maxX < left || row.minZ > bottom || row.maxZ < top) continue
    for (const [x, z] of row.ring) {
      if (Math.abs(x - origin[0]) * 98625 >= 440 || Math.abs(z - origin[1]) * 110810 >= 440)
        continue
      features.push({ kind: row.kind, h: 0, paint: 0, ring: row.ring.map((p) => local(p, origin)) })
      break
    }
  }
  return { features, details, partial }
}
