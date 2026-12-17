import { surfacesByIndex } from './cover'
import { entrances } from './deliverySites'
import { MeshLambertMaterial } from 'three'
import { streetBlocks } from './blocks'
import { districtModel, streets } from './landscape'
import { drape } from './relief'
import type { DistrictMesh, RequestDistrict } from './rideDistrict'

const material = new MeshLambertMaterial()
self.onmessage = ({ data: request }: MessageEvent<RequestDistrict>) => {
  const { features, origin, roads, heights, cover } = request
  const paths = streets(roads, origin)
  const sample = (n: number) => Math.max(0, Math.min(100, Math.round(n / 10) + 50))
  const source = districtModel(
    features,
    origin,
    paths,
    (x, z) => surfacesByIndex[cover[sample(x) + 101 * sample(z)]],
    entrances,
  )
  // Reuse the already-smoothed grid sent by the main thread. All district
  // meshes are clipped to the neighbourhood of the camera.
  drape(source, (x, z) => {
    const u = Math.max(0, Math.min(128, x / 12 + 64)),
      v = Math.max(0, Math.min(128, z / 12 + 64))
    const i = Math.min(127, Math.floor(u)),
      j = Math.min(127, Math.floor(v))
    const a = u - i,
      b = v - j,
      k = i + j * 129
    const top = heights[k] * (1 - a) + heights[k + 1] * a
    const bottom = heights[k + 129] * (1 - a) + heights[k + 130] * a
    return top * (1 - b) + bottom * b
  })
  const data: DistrictMesh = {
    position: source.attributes.position.array as Float32Array,
    normal: source.attributes.normal.array as Float32Array,
    color: source.attributes.color.array as Uint8Array,
    uv: source.attributes.uv.array as Uint16Array,
    parts: streetBlocks(source, material, true).map(({ geometry }) => {
      const { radius, center } = geometry.boundingSphere!
      return {
        index: geometry.index!.array as Uint16Array | Uint32Array,
        sphere: [center.x, center.y, center.z, radius],
      }
    }),
  }
  const transfers = [
    data.position.buffer,
    data.normal.buffer,
    data.color.buffer,
    data.uv.buffer,
    ...data.parts.map((p) => p.index.buffer),
  ]
  self.postMessage(data, { transfer: transfers })
}
