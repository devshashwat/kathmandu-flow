import { fetchWithTimeout } from './streetFetch'
// Local, filtered Skadi grids. See docs/TERRAIN.md for coverage and provenance.
type Elevation = (longitude: number, latitude: number) => number

// West, north, sample interval in arcseconds, columns, rows.
const levels = [
  [85.22, 27.81, 1, 721, 721],
  [85, 28, 4, 631, 568],
  [84.05, 28.99, 18, 571, 397],
] as const

function readGrid(
  bytes: DataView,
  offset: number,
  [west, north, seconds, width, height]: (typeof levels)[number],
  parent?: Elevation,
): Elevation {
  const samples = new Int16Array(width * height)
  // Invert the vertical and horizontal difference filters in one pass.
  for (let row = 0, i = 0; row < height; row++) {
    let difference = 0
    for (let col = 0; col < width; col++, i++) {
      difference += bytes.getInt16(offset + 2 * i, true)
      const sample = difference + (row ? samples[i - width] : 0)
      if (sample < 0 || sample > 9000) throw Error('Invalid elevation sample')
      samples[i] = sample
    }
  }
  const scale = 3600 / seconds
  return (longitude, latitude) => {
    let x = (longitude - west) * scale
    let y = (north - latitude) * scale
    const border = Math.min(x, y, width - 1 - x, height - 1 - y)
    if (border <= 0) {
      if (parent) return parent(longitude, latitude)
      x = Math.max(0, Math.min(width - 1, x))
      y = Math.max(0, Math.min(height - 1, y))
    }

    const col = Math.min(width - 2, Math.floor(x))
    const row = Math.min(height - 2, Math.floor(y))
    const i = row * width + col
    const tx = x - col
    const ty = y - row
    const upper = samples[i] * (1 - tx) + samples[i + 1] * tx
    const lower = samples[i + width] * (1 - tx) + samples[i + width + 1] * tx
    const metres = upper * (1 - ty) + lower * ty

    // Feather the overlap at changes in resolution to avoid cliff seams.
    if (parent && border < 8) {
      const weight = border / 8
      return metres * weight + parent(longitude, latitude) * (1 - weight)
    }
    return metres
  }
}

async function fetchElevation(): Promise<Elevation> {
  const response = await fetchWithTimeout(import.meta.env.BASE_URL + 'terrain/valley-v1.bin')
  if (!response.ok || !response.body) throw Error('Elevation data unavailable')
  const stream = response.body.pipeThrough(new DecompressionStream('gzip'))
  const bytes = new DataView(await new Response(stream).arrayBuffer())
  let offset = levels.reduce((sum, level) => sum + 2 * level[3] * level[4], 0)
  if (bytes.byteLength !== offset) throw Error('Elevation grid size mismatch')
  let sampler: Elevation | undefined
  for (let i = levels.length - 1; i >= 0; i--) {
    const spec = levels[i]
    offset -= 2 * spec[3] * spec[4]
    sampler = readGrid(bytes, offset, spec, sampler)
  }
  return sampler!
}

let pending: Promise<Elevation> | undefined

/** Sample absolute metres above mean sea level using WGS84 longitude, latitude. */
export function loadElevation(): Promise<Elevation> {
  pending ??= fetchElevation().catch((error: unknown) => {
    pending = undefined
    throw error
  })
  return pending
}
