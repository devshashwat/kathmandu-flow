import type { VectorTileLayer } from '@mapbox/vector-tile'
import { loadElevation } from './elevation'
import { worldPoint } from './navigation'

type View = { x: number; z: number; scale: number }
type Size = { width: number; height: number }
const count = 2 ** 15
const radians = Math.PI / 180
const xTile = (x: number) => ((x / 98625 + 85.32 + 180) * count) / 360
const yTile = (z: number) =>
  (count / 2) * (1 - Math.asinh(Math.tan((27.71 - z / 110810) * radians)) / Math.PI)
function corner(x: number, y: number) {
  return worldPoint([
    (x * 360) / count - 180,
    Math.atan(Math.sinh(Math.PI * (1 - (2 * y) / count))) / radians,
  ])
}

// Share the street scene's zoom-15 tiles. Never request a valley of detailed
// buildings just because the player opened the small-scale overview.
export function chartTiles(view: View, size: Size, mini: boolean) {
  const { width, height } = size
  if (!width || !height || view.scale < 0.36) return ''
  const span = (mini ? 2 : 1) / (2 * view.scale)
  const dx = width * span + 20
  const dz = height * span + 20
  if (dx * dz > 2200000) return ''
  const keys = []
  for (
    let x = Math.max(24146, Math.floor(xTile(view.x - dx)));
    x <= Math.min(24154, xTile(view.x + dx));
    x++
  )
    for (
      let y = Math.max(13753, Math.floor(yTile(view.z - dz)));
      y <= Math.min(13761, yTile(view.z + dz));
      y++
    )
      keys.push(x + '/' + y)
  return keys.join(',')
}

const roofColors = ['#86594e', '#817563', '#626f63', '#526b74', '#715b52']
type Detail = {
  left: number
  top: number
  right: number
  bottom: number
  garden: Path2D
  lanes: Path2D
  local: Path2D
  buildings: Path2D
  shadows: Path2D
  roofs: Path2D[]
  walls: Path2D
  hedges: Path2D
  steps: Path2D
  trees: Path2D
}

// Heights and paints have the same meaning as in the street renderer. Keep
// the footprint fixed and limit roof displacement so lanes remain legible.
function traceLayer(t: Detail, layer: VectorTileLayer) {
  const sx = (t.right - t.left) / layer.extent
  const sy = (t.bottom - t.top) / layer.extent
  for (let i = 0; i < layer.length; i++) {
    const feature = layer.feature(i)
    const { kind, h, paint } = feature.properties
    const path =
      kind === 'building'
        ? t.buildings
        : kind === 'garden'
          ? t.garden
          : kind === 'lane'
            ? t.lanes
            : t.local
    const roof = kind === 'building' ? t.roofs[Number(paint) % roofColors.length] : undefined
    const lift = roof ? Math.min(4, Number(h) * 0.16) : 0
    for (const ring of feature.loadGeometry()) {
      for (let j = 0; j < ring.length; j++) {
        const x = t.left + ring[j].x * sx
        const z = t.top + ring[j].y * sy
        const command = j ? 'lineTo' : 'moveTo'
        path[command](x, z)
        if (roof) {
          roof[command](x, z - lift)
          t.shadows[command](x + lift * 1.3, z + lift)
        }
      }
      if (feature.type === 3) path.closePath()
      if (roof) {
        roof.closePath()
        t.shadows.closePath()
      }
    }
  }
}

async function traceCompounds(t: Detail) {
  const { getDetailRows } = await import('./detailData')
  for (const [kind, , seed, ...xy] of await getDetailRows()) {
    const x = xy[0] / 10,
      z = xy[1] / 10
    if (kind === 'tree') {
      if (x < t.left - 6 || x > t.right + 6 || z < t.top - 6 || z > t.bottom + 6) continue
      const crown = 2 + (seed % 3)
      t.trees.moveTo(x + crown, z)
      t.trees.arc(x, z, crown, 0, 2 * Math.PI)
      continue
    }
    if (!['wall', 'hedge', 'fence', 'steps'].includes(kind)) continue
    const path = kind === 'hedge' ? t.hedges : kind === 'steps' ? t.steps : t.walls
    for (let i = 2; i < xy.length; i += 2) {
      const x1 = xy[i - 2] / 10,
        z1 = xy[i - 1] / 10,
        x2 = xy[i] / 10,
        z2 = xy[i + 1] / 10
      if (
        Math.max(x1, x2) < t.left ||
        Math.min(x1, x2) > t.right ||
        Math.max(z1, z2) < t.top ||
        Math.min(z1, z2) > t.bottom
      )
        continue
      path.moveTo(x1, z1)
      path.lineTo(x2, z2)
    }
  }
}

const cache = new Map<string, Promise<Detail>>()
async function loadSheet(key: string) {
  const [x, y] = key.split('/').map(Number)
  const [left, top] = corner(x, y)
  const [right, bottom] = corner(x + 1, y + 1)
  const sheet = {
    left,
    top,
    right,
    bottom,
    garden: new Path2D(),
    lanes: new Path2D(),
    local: new Path2D(),
    buildings: new Path2D(),
    shadows: new Path2D(),
    roofs: roofColors.map(() => new Path2D()),
    walls: new Path2D(),
    hedges: new Path2D(),
    steps: new Path2D(),
    trees: new Path2D(),
  }
  const { tile } = await import('./district')
  const firstRow = [13758, 13759, 13759, 13760, 13760][x - 24148]
  const sources = y >= firstRow ? ['city', 'patan'] : ['city']
  const layers = await Promise.all(sources.map((source) => tile(x, y, source)))
  for (const layer of layers) if (layer.layers.city) traceLayer(sheet, layer.layers.city)
  await traceCompounds(sheet).catch(() => {})
  return sheet
}

export async function loadChartTiles(keys: string, signal: AbortSignal) {
  const visible: Detail[] = []
  const queue = keys.split(',').values()
  const next = async () => {
    for (const key of queue) {
      if (signal.aborted) break
      let pending = cache.get(key)
      if (!pending) {
        // Yield between large district decodes, including on a warm tile cache.
        await new Promise((resolve) => setTimeout(resolve, 0))
        if (signal.aborted) break
        pending = loadSheet(key)
        cache.set(key, pending)
        if (cache.size > 20) cache.delete(cache.keys().next().value!)
      }
      try {
        visible.push(await pending)
      } catch {
        // Leave the context roads in place if optional geography is unavailable.
        cache.delete(key)
      }
    }
  }
  // Keep two downloads in flight without decoding the entire valley during pans.
  await Promise.all([next(), next()])
  return visible
}

export function paintChartTiles(ctx: CanvasRenderingContext2D, details: Detail[], scale: number) {
  if (scale < 0.36) return
  for (const t of details) {
    // Source tiles have a buffer around each edge for seamless roofs.
    ctx.save()
    ctx.beginPath()
    ctx.rect(t.left, t.top, t.right - t.left, t.bottom - t.top)
    ctx.clip()
    ctx.fillStyle = '#3a6951'
    ctx.fill(t.garden)
    ctx.strokeStyle = '#556968'
    ctx.lineWidth = Math.max(3.3, 1 / scale)
    ctx.stroke(t.local)
    ctx.strokeStyle = '#50615e'
    ctx.lineWidth = Math.max(1.7, 0.75 / scale)
    ctx.stroke(t.lanes)
    if (scale > 0.6) {
      ctx.strokeStyle = '#849078'
      ctx.lineWidth = 0.7
      ctx.stroke(t.walls)
      ctx.strokeStyle = '#61915b'
      ctx.lineWidth = 1.3
      ctx.stroke(t.hedges)
      ctx.save()
      ctx.lineCap = 'butt'
      ctx.setLineDash([0.55, 0.55])
      ctx.strokeStyle = '#b4ae91'
      ctx.lineWidth = 2.3
      ctx.stroke(t.steps)
      ctx.restore()
    }
    ctx.fillStyle = '#081d24aa'
    ctx.fill(t.shadows)
    ctx.fillStyle = '#3a3935'
    ctx.fill(t.buildings)
    ctx.lineWidth = Math.min(0.65, 1 / scale)
    ctx.strokeStyle = '#d6c39a99'
    ctx.globalAlpha = Math.min(0.93, 0.42 + scale * 0.34)
    t.roofs.forEach((path, i) => {
      ctx.fillStyle = roofColors[i]
      ctx.fill(path)
      if (scale > 0.83) ctx.stroke(path)
    })
    ctx.fillStyle = '#77a670'
    ctx.strokeStyle = '#254e44'
    ctx.lineWidth = 0.85
    ctx.fill(t.trees)
    ctx.stroke(t.trees)
    ctx.restore()
  }
}

// A single softly shaded relief raster for the overview. The 40 m cells
// reflect regional ridges and river valleys, never building-scale slopes.
const step = 40
const side = 560
const extent = step * side
let relief: Promise<HTMLCanvasElement> | undefined
export function mapRelief() {
  relief ??= loadElevation()
    .then((sample) => {
      const canvas = document.createElement('canvas')
      canvas.width = canvas.height = side
      const context = canvas.getContext('2d')!
      const raster = context.createImageData(side, side)
      const heights = new Float32Array(side * side)
      for (let row = 0; row < side; row++)
        for (let col = 0; col < side; col++)
          heights[row * side + col] = sample(
            85.32 + (col * step - extent / 2) / 98625,
            27.71 - (row * step - extent / 2) / 110810,
          )
      for (let i = side; i < heights.length - side; i++) {
        const x = i % side,
          y = Math.floor(i / side)
        const light = Math.max(
          -16,
          Math.min(
            20,
            (heights[i + 1] - heights[i - 1] + heights[i + side] - heights[i - side]) * 0.47,
          ),
        )
        const hill = Math.max(0, Math.min(1, (heights[i] - 1310) / 140))
        raster.data[i * 4] = 32 + light
        raster.data[i * 4 + 1] = 57 + light + hill * 14
        raster.data[i * 4 + 2] = 64 + light - hill * 6
        raster.data[i * 4 + 3] = Math.min(255, Math.min(x, y, side - x, side - y) * 5)
      }
      context.putImageData(raster, 0, 0)
      return canvas
    })
    .catch((error: unknown) => {
      relief = undefined
      throw error
    })
  return relief
}
export function paintRelief(ctx: CanvasRenderingContext2D, raster: HTMLCanvasElement) {
  ctx.drawImage(raster, -extent / 2, -extent / 2, extent, extent)
}
