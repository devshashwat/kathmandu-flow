import type { Point } from './geometry'
import { fetchWithTimeout } from './streetFetch'

const palette = [
  '#757063',
  '#857966',
  '#94856f',
  '#9c8d79',
  '#afa08c',
  '#b6a692',
  '#c1b39f',
  '#405335',
  '#566739',
  '#6d793c',
  '#82904c',
  '#93974e',
  '#99955a',
  '#a7a465',
  '#baab96',
]
export const surfacesByIndex = palette.map((color, index) => ({
  color,
  green: index >= 7 && index < 14,
  index,
}))
export type Cover = (x: number, z: number) => { green: boolean; color: string; index?: number }
export const dry: Cover = () => surfacesByIndex[14]
const n = 1536
let pixels: Promise<Uint8Array> | undefined

// Only the 14 classified colours are used by the street renderer. Keep the
// 2.25 MiB sample grid between rides and release the original RGBA image.
async function classify() {
  const response = await fetchWithTimeout(import.meta.env.BASE_URL + 'terrain/centre-s2.webp')
  if (!response.ok) throw Error('Land cover unavailable')
  const objectUrl = URL.createObjectURL(await response.blob())
  const image = new Image()
  const canvas = document.createElement('canvas')
  try {
    image.src = objectUrl
    await image.decode()
    canvas.width = canvas.height = n
    const ctx = canvas.getContext('2d')!
    ctx.drawImage(image, 0, 0)
    const rgb = ctx.getImageData(0, 0, n, n).data
    const samples = new Uint8Array(n * n)
    for (let j = 0, i = 0; j < samples.length; j++, i += 4) {
      const r = rgb[i],
        g = rgb[i + 1],
        b = rgb[i + 2]
      const green = g > r + 1 && g > b + 4
      samples[j] = (green ? 7 : 0) + Math.min(6, Math.floor((r + g + b) / 58))
    }
    return samples
  } finally {
    canvas.width = canvas.height = 0
    URL.revokeObjectURL(objectUrl)
  }
}

// The central true-colour crop has ~10 m pixels. It distinguishes wooded
// slopes from built-up ground, but cannot identify individual trees or plots.
export async function groundCover() {
  pixels ??= classify().catch((e) => {
    pixels = undefined
    throw e
  })
  const samples = await pixels
  return ([lon, lat]: Point) =>
    (x: number, z: number) => {
      const u = Math.floor(((lon + x / 98625 - 85.242) * n) / 0.16)
      const v = Math.floor(((27.773 - lat + z / 110810) * n) / 0.14)
      return surfacesByIndex[u < 0 || v < 0 || u >= n || v >= n ? 14 : samples[u + v * n]]
    }
}
