import { TextureLoader } from 'three'
import type { Point } from './geometry'

export type Cover = (x: number, z: number) => { green: boolean; color: string }
export const dry: Cover = () => ({ green: false, color: '#baab96' })

// The central true-colour crop has ~10 m pixels. It distinguishes wooded
// slopes from built-up ground, but cannot identify individual trees or plots.
export async function groundCover() {
  const texture = await new TextureLoader().loadAsync(
    import.meta.env.BASE_URL + 'terrain/centre-s2.webp',
  )
  const canvas = document.createElement('canvas')
  const n = (canvas.width = canvas.height = 1536)
  const ctx = canvas.getContext('2d')!
  ctx.drawImage(texture.image, 0, 0)
  texture.dispose()
  const rgb = ctx.getImageData(0, 0, n, n).data
  return ([lon, lat]: Point): Cover =>
    (x, z) => {
      const u = Math.floor(((lon + x / 98625 - 85.242) * n) / 0.16)
      const v = Math.floor(((27.773 - lat + z / 110810) * n) / 0.14)
      if (u < 0 || v < 0 || u >= n || v >= n) return dry(x, z)
      const i = (u + v * n) * 4
      const r = rgb[i],
        g = rgb[i + 1],
        b = rgb[i + 2]
      const green = g > r + 1 && g > b + 4
      const shade = Math.min(6, Math.floor((r + g + b) / 58))
      return {
        green,
        color: green
          ? ['#405335', '#566739', '#6d793c', '#82904c', '#93974e', '#99955a', '#a7a465'][shade]
          : ['#757063', '#857966', '#94856f', '#9c8d79', '#afa08c', '#b6a692', '#c1b39f'][shade],
      }
    }
}
