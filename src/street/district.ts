import { detailData } from './detailData'
import { VectorTile } from '@mapbox/vector-tile'
import { PbfReader } from 'pbf'
import { local, type Point } from './geometry'
import { mapContextUrl } from '../data'
import type { FeatureCollection } from 'geojson'

export interface Footprint {
  kind: string
  ring: Point[]
  h: number
  paint: number
}
const cache = new Map<string, Promise<VectorTile>>()
let context: Promise<FeatureCollection> | undefined
export async function tile(x: number, y: number, layer = 'city') {
  const url = import.meta.env.BASE_URL + 'data/' + layer + '/15/' + x + '/' + y + '.pbf'
  let load = cache.get(url)
  if (!load) {
    load = fetch(url)
      .then(async (r) => {
        if (!r.ok) throw Error('Missing city tile')
        return new VectorTile(new PbfReader(new Uint8Array(await r.arrayBuffer())))
      })
      .catch((e) => {
        cache.delete(url)
        throw e
      })
    cache.set(url, load)
    if (cache.size > 32) cache.delete(cache.keys().next().value!)
  }
  return load
}

export async function district(origin: Point) {
  const x0 = ((origin[0] + 180) / 360) * 32768
  const y0 = (1 - Math.asinh(Math.tan((origin[1] * Math.PI) / 180)) / Math.PI) * 16384
  const tasks: Promise<Footprint[]>[] = []
  let partial = false
  for (let x = Math.floor(x0 - 0.39); x <= x0 + 0.39; x++)
    for (let y = Math.floor(y0 - 0.39); y <= y0 + 0.39; y++) {
      if (x < 24146 || x > 24154 || y < 13753 || y > 13761) continue
      // Supplemental Patan tiles share zoom and extent with the KMC set.
      const firstRow = [13758, 13759, 13759, 13760, 13760][x - 24148]
      const layers = y >= firstRow ? ['city', 'patan'] : ['city']
      for (const source of layers)
        tasks.push(
          tile(x, y, source)
            .then((t) => {
              const layer = t.layers.city,
                features: Footprint[] = []
              if (!layer) return features
              for (let i = 0; i < layer.length; i++) {
                const f = layer.feature(i),
                  p = f.properties
                const ring = f
                  .loadGeometry()[0]
                  ?.map(({ x: u, y: v }): Point => [
                    (x - x0 + u / f.extent) * 1083.5,
                    (y - y0 + v / f.extent) * 1077.4,
                  ])
                if (!ring || !ring.some(([u, v]) => Math.abs(u) < 420 && Math.abs(v) < 420))
                  continue
                const cx = ring.reduce((a, b) => a + b[0], 0) / ring.length / 1083.5 + x0
                const cy = ring.reduce((a, b) => a + b[1], 0) / ring.length / 1077.4 + y0
                if (p.kind === 'building' && (Math.floor(cx) !== x || Math.floor(cy) !== y))
                  continue
                features.push({
                  ring,
                  kind: String(p.kind),
                  h: Number(p.h),
                  paint: Number(p.paint),
                })
              }
              return features
            })
            .catch(() => {
              partial = true
              return []
            }),
        )
    }
  context ??= fetch(mapContextUrl)
    .then((r) => r.json())
    .catch(() => {
      context = undefined
      return { features: [] }
    })
  const [tiles, base, details] = await Promise.all([
    Promise.all(tasks),
    context,
    detailData(origin).catch(() => {
      partial = true
      return []
    }),
  ])
  const features = tiles.flat()
  for (const f of base.features) {
    const k = f.properties?.kind
    if (
      ![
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
      ].includes(k)
    )
      continue
    if (f.geometry.type !== 'Polygon' && f.geometry.type !== 'LineString') continue
    const coords =
      f.geometry.type === 'Polygon' ? f.geometry.coordinates[0] : f.geometry.coordinates
    const ring = coords.map((p) => local(p, origin))
    if (!ring.some(([x, z]) => Math.abs(x) < 440 && Math.abs(z) < 440)) continue
    features.push({
      ring,
      kind:
        f.geometry.type === 'Polygon'
          ? k === 'water'
            ? 'water'
            : 'garden'
          : k === 'river'
            ? 'river'
            : 'local',
      h: 0,
      paint: 0,
    })
  }
  return { features, details, partial }
}
