import {
  CircleGeometry,
  DoubleSide,
  Group,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  Color,
} from 'three'
import { Batch, type Point } from './geometry'
import type { Footprint } from './district'
import type { Street } from './landscape'
import { crosswalks } from './roadFurniture'
import { phase, signalPlan, type Signal } from './signalPlan'
import { entrances } from './deliverySites'
import { segmentDistance } from '../map/model'

// One batch for the steelwork and one instanced draw for the lit lenses.
// The moving pass updates lights even while the street framebuffer is cached.
export function citySignals(
  features: Footprint[],
  paths: Street[],
  ground: (x: number, z: number) => number,
  origin?: Point,
  ride = false,
  blocked?: (x: number, z: number) => boolean,
) {
  const group = new Group()
  const ox = origin ? (origin[0] - 85.32) * 98625 : 0,
    oz = origin ? (27.71 - origin[1]) * 110810 : 0
  const clear = (x: number, z: number) =>
    !!blocked?.(x, z) ||
    (ride && entrances.some((s) => segmentDistance([x + ox, z + oz], s.road, s.curb) < 3))
  const heads = signalPlan(features, paths, crosswalks(features, paths), clear)
  const byStreet = new Map<Street, Signal[]>()
  const steel = '#414b4e',
    dark = '#1b2226'
  const b = new Batch()
  const lamps = new InstancedMesh(
    new CircleGeometry(0.154, 12),
    new MeshBasicMaterial({ side: DoubleSide }),
    heads.length,
  )
  const colors = ['#ff3b18', '#ffac13', '#22ff98'].map((c) => new Color(c))
  const pose = new Matrix4()
  const lampsAt = heads.map((h) => {
    const { x, z, angle, path } = h
    const list = byStreet.get(path) ?? []
    list.push(h)
    byStreet.set(path, list)
    const c = Math.cos(angle),
      s = Math.sin(angle),
      base = ground(x, z)
    const box = (
      u: number,
      y: number,
      v: number,
      w: number,
      height: number,
      d: number,
      tint: string,
    ) => b.box(x + c * u - s * v, base + y, z + s * u + c * v, w, height, d, tint, angle)
    const gantry = path.width >= 10
    const reach = gantry ? Math.min(4.8, path.width * 0.24 + 0.62) : 1.34
    const top = gantry ? 6.95 : 5.6
    b.drum(x, base - 0.12, z, 0.122, 0.077, top + 0.2, steel, 6)
    box(0, 0.34, 0, 0.36, 0.5, 0.36, '#988f82')
    for (let i = 0; i < 3; i++)
      b.drum(x, base + 0.65 + i * 0.42, z, 0.124 - i * 0.004, 0.121 - i * 0.004, 0.19, '#eeb338', 6)
    box(0, top, reach * 0.5, 0.153, 0.152, reach + 0.36, steel)
    box(0, top - 0.81, reach, 0.255, 1.49, 0.583, dark)
    box(-0.131, top - 0.81, reach, 0.023, 1.45, 0.54, '#f3d594')
    box(-0.15, top - 0.81, reach, 0.024, 1.397, 0.48, dark)
    if (gantry) {
      box(0, top - 0.22, 0, 0.21, 0.46, 0.21, '#75818b')
      box(0, top - 0.09, reach * 0.43, 0.08, 0.075, reach * 0.87, '#788386')
    }
    for (let i = 0; i < 3; i++) {
      const y = top - 0.38 - 0.43 * i
      box(-0.268, y + 0.178, reach, 0.21, 0.034, 0.38, steel)
      box(-0.168, y, reach, 0.015, 0.314, 0.316, ['#6e302b', '#6c5025', '#185649'][i])
    }
    return {
      x: x - 0.184 * c - s * reach,
      y: base + top - 0.38,
      z: z - 0.184 * s + c * reach,
      angle: -angle - Math.PI / 2,
      offset: h.offset,
      last: -1,
    }
  })
  const posts = new Mesh(
    b.geometry(),
    new MeshLambertMaterial({ vertexColors: true, side: DoubleSide }),
  )
  if (heads.length) group.add(posts, lamps)
  lamps.frustumCulled = false
  function update(time: number) {
    let changed = false
    lampsAt.forEach((m, i) => {
      const active = phase(time, m.offset)
      if (active === m.last) return
      m.last = active
      changed = true
      pose.makeRotationY(m.angle).setPosition(m.x, m.y - 0.43 * active, m.z)
      lamps.setMatrixAt(i, pose)
      lamps.setColorAt(i, colors[active])
    })
    if (changed) {
      lamps.instanceMatrix.needsUpdate = true
      lamps.instanceColor!.needsUpdate = true
    }
  }
  update(0)
  return {
    group,
    update,
    stopping(
      s: Street,
      reverse: boolean,
      distance: number,
      front: number,
      speed: number,
      time: number,
    ) {
      const candidates = byStreet.get(s)
      if (!candidates || !ride) return false
      for (const h of candidates) {
        if (h.reverse !== reverse) continue
        const d = (h.along - distance) * (reverse ? -1 : 1) - front
        if (d > 0.04 && d < 1.6 + 0.15 * speed && phase(time, h.offset) !== 2) return true
      }
      return false
    },
    dispose() {
      posts.geometry.dispose()
      posts.material.dispose()
      lamps.geometry.dispose()
      lamps.material.dispose()
      lamps.dispose()
    },
  }
}
