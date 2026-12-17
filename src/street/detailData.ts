import { fetchWithTimeout } from './streetFetch'
import type { Footprint } from './district'
import { local, type Point } from './geometry'

const lines = ['wall', 'fence', 'hedge', 'steps']
const points = [
  'tree',
  'lamp',
  'bench',
  'tap',
  'bollard',
  'gate',
  'busStop',
  'crossing',
  'signal',
  'bikeParking',
]
const kinds = new Set([...lines, ...points])
export const isDetail = (kind: string) => kinds.has(kind)

export type Detail = [string, number, number, ...number[]]
let dataset: Promise<Detail[]> | undefined

async function load(): Promise<Detail[]> {
  const response = await fetchWithTimeout(import.meta.env.BASE_URL + 'data/detail/street.json')
  if (!response.ok) throw Error('Street detail data unavailable')
  const rows: unknown = await response.json()
  if (!Array.isArray(rows) || rows.length > 100000) throw Error('Invalid street detail layer')
  for (const row of rows) {
    if (
      !Array.isArray(row) ||
      !isDetail(row[0]) ||
      (points.includes(row[0]) ? row.length !== 5 : row.length < 7 || row.length % 2 !== 1) ||
      row.length > 4099 ||
      !row.slice(1).every((v) => Number.isInteger(v) && Math.abs(v) < 65000) ||
      row[1] < 0 ||
      row[1] > 400 ||
      row[2] < 0 ||
      row[2] > 255
    )
      throw Error('Invalid street detail geometry')
  }
  return rows
}

// Reuse the validated layer across both the street view and the ride map.
export function getDetailRows(): Promise<Detail[]> {
  dataset ??= load().catch((error) => {
    dataset = undefined
    throw error
  })
  return dataset
}

// Fixed east/south decimetres share the ride's local projection. Keep only
// the nearby lines and points when handing the district to the mesh worker.
export async function detailData(origin: Point): Promise<Footprint[]> {
  const [ox, oz] = local(origin, [85.32, 27.71])
  const features: Footprint[] = []
  for (const row of await getDetailRows()) {
    for (let i = 3; i < row.length; i += 2) {
      if (Math.abs(Number(row[i]) / 10 - ox) > 420 || Math.abs(Number(row[i + 1]) / 10 - oz) > 420)
        continue
      const ring: Point[] = []
      for (let j = 3; j < row.length; j += 2)
        ring.push([Number(row[j]) / 10 - ox, Number(row[j + 1]) / 10 - oz])
      features.push({ kind: row[0], h: row[1] / 10, paint: row[2], ring })
      break
    }
  }
  return features
}
