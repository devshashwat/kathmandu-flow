import {
  BufferAttribute,
  BufferGeometry,
  Mesh,
  Sphere,
  Vector3,
  type MeshLambertMaterial,
} from 'three'
import type { Road } from '../data'
import type { Footprint } from './district'
import type { Point } from './geometry'
import type { Cover } from './cover'
import type { Ground } from './relief'
import type { Street } from './landscape'

export interface RequestDistrict {
  features: Footprint[]
  roads: Road[]
  origin: Point
  cover: Uint8Array
  heights: Float32Array
}
export interface DistrictMesh {
  position: Float32Array
  color: Uint8Array
  normal: Float32Array
  uv: Uint16Array
  parts: { index: Uint32Array | Uint16Array; sphere: number[] }[]
}

// Only typed buffers cross the thread boundary. WebGL resources stay on
// the main thread and keep sharing attributes between individually culled cells.
function receive(data: DistrictMesh, material: MeshLambertMaterial) {
  const attrs = {
    position: new BufferAttribute(data.position, 3),
    normal: new BufferAttribute(data.normal, 3),
    color: new BufferAttribute(data.color, 3, true),
    uv: new BufferAttribute(data.uv, 2, true),
  }
  return data.parts.map(({ index, sphere }) => {
    const geometry = new BufferGeometry()
    geometry.attributes = attrs
    geometry.setIndex(new BufferAttribute(index, 1))
    geometry.boundingSphere = new Sphere(new Vector3().fromArray(sphere), sphere[3])
    const mesh = new Mesh(geometry, material)
    mesh.castShadow = mesh.receiveShadow = true
    return mesh
  })
}

export function streamDistrict(material: MeshLambertMaterial) {
  let thread: Worker | undefined
  let disabled = false
  let release: (() => void) | undefined
  // A later focus supersedes an unfinished one. Settle its promise and
  // terminate that specific job before handing callbacks to the next worker.
  function cancel() {
    thread?.terminate()
    thread = undefined
    release?.()
  }
  function stop() {
    disabled = true
    cancel()
  }
  async function build(
    features: Footprint[],
    origin: Point,
    paths: Street[],
    ground: Ground,
    land: Cover,
  ) {
    if (disabled || !globalThis.Worker) return
    if (release) cancel()
    try {
      const worker = (thread ??= new Worker(new URL('./rideDistrict.worker.ts', import.meta.url), {
        type: 'module',
      }))
      // Match the source's 10 m land-cover spacing and 12 m terrain sampler.
      const cover = new Uint8Array(101 * 101)
      for (let j = -50; j <= 50; j++)
        for (let i = -50; i <= 50; i++)
          cover[i + 50 + (j + 50) * 101] = land(i * 10, j * 10).index ?? 14
      const heights = new Float32Array(129 * 129)
      for (let j = 0; j < 129; j++)
        for (let i = 0; i < 129; i++) heights[i + 129 * j] = ground((i - 64) * 12, (j - 64) * 12)
      const request: RequestDistrict = {
        features,
        origin,
        roads: paths.map((s) => s.road),
        cover,
        heights,
      }
      const data = await new Promise<DistrictMesh | undefined>((resolve) => {
        const fail = () => {
          if (worker === thread) cancel()
        }
        const timeout = setTimeout(fail, 12000)
        const finish = (data?: DistrictMesh) => {
          clearTimeout(timeout)
          worker.onmessage = worker.onerror = worker.onmessageerror = null
          release = undefined
          resolve(data)
        }
        release = finish
        worker.onmessage = ({ data }: MessageEvent<DistrictMesh>) => finish(data)
        worker.onmessageerror = fail
        worker.onerror = fail
        try {
          worker.postMessage(request, [heights.buffer, cover.buffer])
        } catch {
          fail()
        }
      })
      if (data) return receive(data, material)
    } catch {
      stop()
    }
    // The caller can use the synchronous mesh builder on unsupported browsers.
  }
  return { build, stop }
}
