import { Color, InstancedMesh, Matrix4, MeshLambertMaterial, type BufferGeometry } from 'three'
import type { VectorTileLayer } from '@mapbox/vector-tile'
import { tile } from './district'
import { Batch, type Point } from './geometry'
import { replacesBuilding } from './landmarks'

// Use the same local projection and buffered-tile ownership test as district().
const tileWidth = 1083.5,
  tileDepth = 1077.4
const radius = 1800
const plaster = [
  '#c19380',
  '#e3cdb6',
  '#daa997',
  '#dfdbcf',
  '#b3c8c4',
  '#dec8ab',
  '#c28d76',
  '#d7c6b5',
  '#d7b4a3',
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

function collect(
  layer: VectorTileLayer,
  west: number,
  north: number,
  origin: Point,
  cells: Map<number, Block>,
  density: number,
) {
  const sx = tileWidth / layer.extent,
    sz = tileDepth / layer.extent
  const sectors = Math.ceil(2 * Math.PI * density)
  for (let i = 0; i < layer.length; i++) {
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
      dz = 0,
      detailed = false
    for (let j = 0; j < ring.length; j++) {
      const a = ring[j],
        b = ring[j + 1]
      cx += a.x
      cz += a.y
      if (Math.abs(west + a.x * sx) < 420 && Math.abs(north + a.y * sz) < 420) {
        detailed = true
        break
      }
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
    if (detailed || length2 === 0) continue
    cx /= ring.length
    cz /= ring.length
    if (cx < 0 || cz < 0 || cx >= layer.extent || cz >= layer.extent) continue
    const x = west + cx * sx,
      z = north + cz * sz
    const distance = Math.sqrt(x * x + z * z)
    const paint = Number(p.paint),
      height = Number(p.h)
    area = (Math.abs(area) * sx * sz) / 2
    // Stagger the far boundary using the tile's stable OSM-based paint index.
    if (distance < 410 || distance > radius - paint * 24 || area < 12 || height < 2) continue
    if (Math.max(Math.abs(x), Math.abs(z)) < 490 && replacesBuilding(x, z, origin)) continue

    // Cells grow with distance so the visual density stays even. Keep the most
    // prominent real building in each, preserving open grounds and waterways.
    const sector = Math.floor((Math.atan2(z, x) + Math.PI) * density)
    const cell = Math.floor(Math.log(distance) * density) * sectors + sector
    const score = area * height * height
    if ((cells.get(cell)?.score ?? 0) >= score) continue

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
    cells.set(cell, {
      x: west + ((left + right) * dx - (top + bottom) * dz) / 2,
      z: north + ((left + right) * dz + (top + bottom) * dx) / 2,
      dx: dx * scale,
      dz: dz * scale,
      depthRatio: depth / width,
      height,
      paint,
      score,
    })
  }
}

export async function skyline(
  origin: Point,
  ground: (x: number, z: number) => number,
): Promise<InstancedMesh<BufferGeometry, MeshLambertMaterial> | undefined> {
  const x0 = ((origin[0] + 180) / 360) * 32768
  const z0 = (1 - Math.asinh(Math.tan((origin[1] * Math.PI) / 180)) / Math.PI) * 16384
  const tasks: Promise<{ layer: VectorTileLayer; west: number; north: number } | undefined>[] = []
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
      if (
        Math.hypot(Math.max(0, west, -west - tileWidth), Math.max(0, north, -north - tileDepth)) >
        radius
      )
        continue
      // A missing background tile should leave its neighbours usable.
      tasks.push(
        tile(x, z)
          .then((t) => ({ layer: t.layers.city, west, north }))
          .catch(() => undefined),
      )
    }
  }

  const density =
    typeof matchMedia !== 'undefined' && matchMedia('(pointer: coarse)').matches ? 32 : 48
  const cells = new Map<number, Block>()
  let start = performance.now()
  for (const task of tasks) {
    const data = await task
    if (!data?.layer) continue
    collect(data.layer, data.west, data.north, origin, cells, density)
    if (performance.now() - start > 8) {
      await new Promise((resolve) => setTimeout(resolve, 0))
      start = performance.now()
    }
  }
  if (!cells.size) return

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
    cells.size,
  )
  // Window bands in building space. Fade out individual panes once a floor
  // is smaller than a few pixels to keep the horizon from shimmering.
  mesh.material.onBeforeCompile = (shader) => {
    const vary = 'varying vec3 facade;\n'
    shader.vertexShader =
      vary +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
      vec2 extent=vec2(length(instanceMatrix[0].xz),length(instanceMatrix[2].xz));
      float along=dot(position.xz*extent,abs(normal.zx));
      facade=vec3(along/3.,(position.y-.5)*instanceMatrix[1].y/3.1,normal.y);
    `,
      )
    shader.fragmentShader =
      vary +
      shader.fragmentShader.replace(
        '#include <color_fragment>',
        `#include <color_fragment>
      vec2 t=abs(fract(facade.xy)-.5);
      float pane=1.-smoothstep(.23,.31,max(t.x,t.y));
      float wall=mix(.92-.62*pane,.73,smoothstep(.2,.54,fwidth(facade.y)));
      diffuseColor.rgb*=mix(wall,.68,facade.z);
    `,
      )
  }
  const matrix = new Matrix4()
  let i = 0
  for (const { x, z, dx, dz, height, depthRatio, paint } of cells.values()) {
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
  }
  return mesh
}
