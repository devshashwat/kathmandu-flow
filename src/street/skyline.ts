import {
  Color,
  InstancedMesh,
  Matrix4,
  MeshLambertMaterial,
  Sphere,
  type BufferGeometry,
} from 'three'
import type { VectorTileLayer } from '@mapbox/vector-tile'
import { tile } from './district'
import { Batch, type Point } from './geometry'
import { replacesBuilding } from './landmarks'

// Use the same local projection and buffered-tile ownership test as district().
const tileWidth = 1083.5,
  tileDepth = 1077.4
const radius = 2050
const plaster = [
  '#b98268',
  '#e3cdb6',
  '#dba598',
  '#dfdbcf',
  '#a0bcb8',
  '#dec8ab',
  '#af6a4d',
  '#d7c6b5',
  '#a8aebd',
  '#b88877',
].map((tint) => new Color(tint))

type Block = {
  x: number
  z: number
  dx: number
  dz: number
  depthRatio: number
  height: number
  paint: number
  score: number
}

// A district recentres about once per block. Decode and orient distant
// footprints once per cached OSM tile, keeping the CPU work off later turns.
// Each row is centre X/Z, width vector, aspect, height, paint and area.
const outlines = new WeakMap<VectorTileLayer, Float32Array>()
const stride = 8
const yieldFrame = () => new Promise<void>((resolve) => setTimeout(resolve, 0))

async function footprints(layer: VectorTileLayer, stale: () => boolean) {
  const cached = outlines.get(layer)
  if (cached) return cached
  const data = new Float32Array(layer.length * stride)
  let cursor = 0
  let since = performance.now()
  const sx = tileWidth / layer.extent,
    sz = tileDepth / layer.extent
  for (let i = 0; i < layer.length; i++) {
    if (i % 256 === 0 && performance.now() - since > 4) {
      await yieldFrame()
      if (stale()) return
      since = performance.now()
    }
    const f = layer.feature(i),
      p = f.properties
    if (p.kind !== 'building') continue
    const ring = f.loadGeometry()[0]
    if (!ring || ring.length < 4) continue
    let cx = 0,
      cz = 0,
      area = 0,
      length2 = 0,
      dx = 0,
      dz = 0
    for (let j = 0; j < ring.length; j++) {
      const a = ring[j],
        b = ring[j + 1]
      cx += a.x
      cz += a.y
      if (!b) break
      area += a.x * b.y - b.x * a.y
      const u = (b.x - a.x) * sx,
        v = (b.y - a.y) * sz
      if (u * u + v * v > length2) {
        dx = u
        dz = v
        length2 = u * u + v * v
      }
    }
    if (length2 === 0) continue
    cx /= ring.length
    cz /= ring.length
    if (cx < 0 || cz < 0 || cx >= layer.extent || cz >= layer.extent) continue
    const paint = Number(p.paint),
      height = Number(p.h)
    area = (Math.abs(area) * sx * sz) / 2
    if (area < 12 || !Number.isFinite(height) || height < 2 || !plaster[paint]) continue

    // Align to the longest wall and preserve footprint area on irregular lots.
    const length = Math.sqrt(length2)
    dx /= length
    dz /= length
    let left = Infinity,
      right = -Infinity,
      top = Infinity,
      bottom = -Infinity
    for (const a of ring) {
      const u = a.x * sx * dx + a.y * sz * dz,
        v = -a.x * sx * dz + a.y * sz * dx
      left = Math.min(left, u)
      right = Math.max(right, u)
      top = Math.min(top, v)
      bottom = Math.max(bottom, v)
    }
    const width = right - left,
      depth = bottom - top
    if (width < 1 || depth < 1) continue
    const scale = width * Math.sqrt(area / (width * depth))
    data[cursor++] = ((left + right) * dx - (top + bottom) * dz) / 2
    data[cursor++] = ((left + right) * dz + (top + bottom) * dx) / 2
    data[cursor++] = dx * scale
    data[cursor++] = dz * scale
    data[cursor++] = depth / width
    data[cursor++] = height
    data[cursor++] = paint
    data[cursor++] = area
  }
  const packed = data.subarray(0, cursor)
  outlines.set(layer, packed)
  return packed
}

function collect(
  data: Float32Array,
  west: number,
  north: number,
  origin: Point,
  cells: Map<number, Block>,
  compact: boolean,
) {
  const offsetX = (origin[0] - 85.32) * 98625
  const offsetZ = (27.71 - origin[1]) * 110810
  for (let i = 0; i < data.length; i += stride) {
    const x = west + data[i],
      z = north + data[i + 1]
    const dx = data[i + 2],
      dz = data[i + 3],
      depthRatio = data[i + 4]
    const height = data[i + 5],
      paint = data[i + 6],
      area = data[i + 7]
    // The detailed square uses actual roofs. Exclude rectangles that overlap
    // those edges, so a simplified facade never eclipses a modelled one.
    if (
      Math.abs(x) < 420 + (Math.abs(dx) + Math.abs(dz * depthRatio)) * 0.5 &&
      Math.abs(z) < 420 + (Math.abs(dz) + Math.abs(dx * depthRatio)) * 0.5
    )
      continue
    const distance = Math.sqrt(x * x + z * z)
    if (distance > radius - paint * 25) continue
    if (distance < 660 && replacesBuilding(x, z, origin)) continue

    // Anchor cells to the map so a turn or district reload doesn't reshuffle
    // the skyline. Keep the most prominent mapped roof in each cell.
    const tier = distance < 820 ? 0 : distance < 1340 ? 1 : 2
    const step = (compact ? 15 : 11) * (tier + 1)
    const cell =
      tier * 10000000 + Math.floor((x + offsetX) / step) * 3000 + Math.floor((z + offsetZ) / step)
    const score = area * height * height
    if ((cells.get(cell)?.score ?? 0) >= score) continue
    cells.set(cell, { x, z, dx, dz, depthRatio, height, paint, score })
  }
}

export async function skyline(
  origin: Point,
  ground: (x: number, z: number) => number,
  stale: () => boolean = () => false,
): Promise<InstancedMesh<BufferGeometry, MeshLambertMaterial> | undefined> {
  const x0 = ((origin[0] + 180) / 360) * 32768
  const z0 = (1 - Math.asinh(Math.tan((origin[1] * Math.PI) / 180)) / Math.PI) * 16384
  const tasks: {
    x: number
    z: number
    source: string
    west: number
    north: number
    distance: number
  }[] = []
  for (
    let x = Math.max(24146, Math.floor(x0 - radius / tileWidth));
    x <= Math.min(24154, x0 + radius / tileWidth);
    x++
  ) {
    for (
      let z = Math.max(13753, Math.floor(z0 - radius / tileDepth));
      z <= Math.min(13761, z0 + radius / tileDepth);
      z++
    ) {
      const west = (x - x0) * tileWidth,
        north = (z - z0) * tileDepth
      const distance = Math.hypot(
        Math.max(0, west, -west - tileWidth),
        Math.max(0, north, -north - tileDepth),
      )
      if (distance > radius) continue
      // A missing background tile should leave its neighbours usable.
      const patanStart = [13758, 13759, 13759, 13760, 13760][x - 24148]
      const layers = z >= patanStart ? ['city', 'patan'] : ['city']
      for (const source of layers) tasks.push({ x, z, source, west, north, distance })
    }
  }

  const compact = typeof matchMedia !== 'undefined' && matchMedia('(pointer: coarse)').matches
  const cells = new Map<number, Block>()
  // Reserve connections for the next playable district, its worker and sound.
  // Abandon unstarted work on a fast ride, restart or change of viewpoint.
  tasks.sort((a, b) => a.distance - b.distance)
  let start = performance.now()
  let cursor = 0
  async function gather() {
    while (!stale() && cursor < tasks.length) {
      const task = tasks[cursor++]
      try {
        const layer = (await tile(task.x, task.z, task.source)).layers.city
        if (stale()) return
        if (!layer) continue
        const data = await footprints(layer, stale)
        if (stale() || !data) return
        collect(data, task.west, task.north, origin, cells, compact)
      } catch {
        // A corrupt optional sheet must not discard the rest of the skyline.
      }
      if (performance.now() - start > 5) {
        await yieldFrame()
        start = performance.now()
      }
    }
  }
  await Promise.all(Array.from({ length: compact ? 2 : 3 }, gather))
  if (!cells.size || stale()) return

  const b = new Batch()
  b.box(0, 0, 0, 1, 1, 1, '#ffffff')
  const geometry = b.geometry()
  const color = geometry.getAttribute('color'),
    normal = geometry.getAttribute('normal'),
    pos = geometry.getAttribute('position')
  for (let i = 0; i < color.count; i++) {
    if (normal.getY(i) > 0) color.setXYZ(i, 0.76, 0.8, 0.87)
    else if (pos.getY(i) < 0) color.setXYZ(i, 0.32, 0.31, 0.3)
  }
  const mesh = new InstancedMesh(
    geometry,
    new MeshLambertMaterial({ vertexColors: true }),
    cells.size + Math.ceil(cells.size / 4),
  )
  // This ring surrounds every camera view. Avoid recomputing the bounds
  // of thousands of instances on the main thread after each district load.
  mesh.boundingSphere = new Sphere()
  mesh.boundingSphere.radius = radius * 1.25
  // Window bands in building space. Fade out individual panes once a floor
  // is smaller than a few pixels to keep the horizon from shimmering.
  mesh.material.onBeforeCompile = (shader) => {
    const vary = 'varying vec4 facade; varying vec2 roofEdge;\n'
    shader.vertexShader =
      vary +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
      vec2 extent=vec2(length(instanceMatrix[0].xz),length(instanceMatrix[2].xz));
      float along=dot(position.xz*extent,abs(normal.zx));
      float style=fract(dot(extent,vec2(.432,.81)));
      float unit=2.3+style*1.15;
      facade=vec4(along/unit,(position.y-.5)*instanceMatrix[1].y/3.1,normal.y,style);
      roofEdge=position.xz;
    `,
      )
    shader.fragmentShader =
      vary +
      shader.fragmentShader.replace(
        '#include <color_fragment>',
        `#include <color_fragment>
      vec2 t=abs(fract(facade.xy)-.5);
      float panes=1.-smoothstep(.19,.31,max(t.x,t.y));
      float sill=smoothstep(.39,.47,t.y);
      float wall=mix(.97-.65*panes-.17*sill,.78,smoothstep(.24,.56,fwidth(facade.y)));
      float parapet=smoothstep(.39,.47,max(abs(roofEdge.x),abs(roofEdge.y)));
      vec3 roof=mix(vec3(.76,.73,.70),vec3(.48,.66,.76),step(.83,facade.w));
      roof*=.78+.33*parapet;
      diffuseColor.rgb=mix(diffuseColor.rgb*wall,mix(roof,diffuseColor.rgb,.62),facade.z);
    `,
      )
  }
  const matrix = new Matrix4()
  let i = 0
  let additions = cells.size
  for (const { x, z, dx, dz, height, depthRatio, paint } of cells.values()) {
    if (i % 512 === 0 && performance.now() - start > 6) {
      await yieldFrame()
      start = performance.now()
      if (stale()) {
        geometry.dispose()
        mesh.material.dispose()
        mesh.dispose()
        return
      }
    }
    const base = ground(x, z),
      skirt = 4
    matrix.set(
      dx,
      0,
      -dz * depthRatio,
      x,
      0,
      height + skirt,
      0,
      base + (height - skirt) / 2,
      dz,
      0,
      dx * depthRatio,
      z,
      0,
      0,
      0,
      1,
    )
    mesh.setMatrixAt(i, matrix)
    mesh.setColorAt(i++, plaster[paint])
    // Recessed terrace stair rooms break up flat roofs close enough to
    // register in silhouette. Reuse the opaque wall draw call.
    const width = Math.sqrt(dx * dx + dz * dz)
    if (
      x * x + z * z < 950 * 950 &&
      paint % 2 === 0 &&
      height >= 6 &&
      width > 6 &&
      width * depthRatio > 6 &&
      additions < mesh.instanceMatrix.count
    ) {
      const corner = paint % 4 ? 0.19 : -0.19
      const w = Math.min(4, width * 0.45) / width,
        d = Math.min(3.4, width * depthRatio * 0.45) / width
      matrix.set(
        dx * w,
        0,
        -dz * d,
        x + dx * corner - dz * depthRatio * 0.18,
        0,
        2.55,
        0,
        base + height + 1.24,
        dz * w,
        0,
        dx * d,
        z + dz * corner + dx * depthRatio * 0.18,
        0,
        0,
        0,
        1,
      )
      mesh.setMatrixAt(additions, matrix)
      mesh.setColorAt(additions++, plaster[paint])
    }
  }
  mesh.count = additions
  return mesh
}
