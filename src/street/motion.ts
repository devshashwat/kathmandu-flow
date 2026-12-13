import { DoubleSide, Group, InstancedMesh, MeshLambertMaterial, Object3D } from 'three'
import { Batch, rng } from './geometry'
import type { Street } from './landscape'
import type { EdgeAssignment } from '../core/types'

function vehicle(color: string, bus = false, bike = false) {
  const b = new Batch()
  if (bike) {
    b.box(0, 0.54, 0, 1.8, 0.64, 0.56, '#282935')
    b.box(0, 0.99, 0, 0.62, 0.72, 0.65, color)
    b.drum(0.12, 1.31, 0, 0.26, 0.23, 0.42, '#2e3441', 6)
  } else {
    const l = bus ? 8.8 : 3.92,
      w = bus ? 2.46 : 1.78,
      h = bus ? 1.45 : 0.85
    b.box(0, h / 2 + 0.24, 0, l, h, w, color)
    b.box(bus ? 0 : -0.2, h + 0.58, 0, bus ? l - 0.07 : 2.7, bus ? 1.11 : 0.64, w - 0.16, '#293642')
    b.box(
      bus ? 0 : -0.25,
      bus ? 2.66 : 1.76,
      0,
      bus ? l : 2.02,
      0.16,
      w - 0.11,
      bus ? '#f4f3df' : color,
    )
    if (bus) {
      for (let i = -3; i <= 3; i++) b.box(i, 2.1, 0, 0.12, 1, w, '#ece5d1')
      b.box(0, 1.39, 0, l + 0.03, 0.29, w + 0.04, '#f5dec6')
      b.box(-1, 2.81, 0, 2, 0.17, 1.6, '#bebdbc')
    }
    for (const side of [-1, 1]) {
      b.box(l * 0.5, 0.74, side * (w / 2 - 0.3), 0.06, 0.24, 0.39, '#fff0c3')
      b.box(-l * 0.5, 0.73, side * (w / 2 - 0.27), 0.07, 0.26, 0.38, '#cf2813')
      for (const axle of [-1, 1])
        b.box(
          axle * l * 0.33,
          0.44,
          side * w * 0.46,
          bus ? 1.02 : 0.75,
          bus ? 0.94 : 0.68,
          0.27,
          '#282425',
        )
    }
  }
  return b.geometry()
}
const palette = [
  '#f8f5e3',
  '#b83422',
  '#eff0eb',
  '#597897',
  '#e1be4f',
  '#444e59',
  '#d2d8d9',
  '#419073',
  '#31789a',
  '#cf653c',
]
export function movingScene(paths: Street[], edges: readonly EdgeAssignment[], closed?: string) {
  const group = new Group()
  const byId = new Map(edges.map((e) => [e.id, e]))

  const body = new MeshLambertMaterial({ vertexColors: true, side: DoubleSide })
  const dummy = new Object3D()
  const vehicles = palette.map(
    (color, i) => new InstancedMesh(vehicle(color, i === 7 || i === 8, i === 9), body, 240),
  )
  const birds = [-1, 1].map((sign) => {
    const b = new Batch()
    b.quad(
      [-0.27, 0, 0],
      [0.25, 0, 0],
      [0.29, 0.17, 0.59 * sign],
      [-0.12, 0.14, 0.59 * sign],
      '#32303a',
    )
    b.quad(
      [-0.12, 0.14, 0.59 * sign],
      [0.29, 0.17, 0.59 * sign],
      [-0.29, 0, 1.08 * sign],
      [-0.29, 0, 1.08 * sign],
      '#262732',
    )
    b.box(0, 0, 0, 0.72, 0.13, 0.16, '#333338')
    return new InstancedMesh(b.geometry(), body, 9)
  })
  group.add(...vehicles, ...birds)
  const walkers = []
  const people = ['#cb5736', '#354361', '#efb441', '#487f74'].map((color) => {
    const b = new Batch()
    b.box(0, 0.47, 0, 0.26, 0.82, 0.41, '#323443')
    b.box(0, 1.14, 0, 0.4, 0.69, 0.55, color)
    b.drum(0, 1.48, 0, 0.19, 0.21, 0.28, '#a7714c', 6)
    b.drum(0, 1.76, 0, 0.22, 0.17, 0.13, '#382b28', 6)
    return new InstancedMesh(b.geometry(), body, 180)
  })
  group.add(...people)
  const lanes = []
  for (const s of paths) {
    const pedestrians = rng((s.road.osmWayId ?? 731) * 29)
    for (let i = 0; i < Math.floor(s.length / 14); i++) {
      const direction = pedestrians() > 0.5 ? 1 : -1
      walkers.push({
        s,
        model: Math.floor(pedestrians() * 4),
        start: pedestrians() * s.length,
        offset: direction * (s.width / 2 + 0.64 + 0.68 * pedestrians()),
        speed: direction * (1 + pedestrians() * 0.6),
      })
    }
    if (s.road.id === closed) continue
    for (const [index, id] of s.road.flowEdgeIds.entries()) {
      const e = byId.get(id)
      if (!e?.travelTimeSeconds || e.closed || e.flowPcuPerHour < 1) continue
      const random = rng((s.road.osmWayId ?? 332) * 17 + index * 8849)
      const reverse = index === 1
      const count =
        s.road.direction === 'one-way' ? s.laneCount : Math.max(1, Math.floor(s.laneCount / 2))
      for (let lane = 0; lane < count; lane++) {
        const offset = (reverse ? -1 : 1) * (((lane + 0.5) * s.width) / s.laneCount - s.width / 2)
        const amount = Math.min(
          Math.floor(s.length / 7),
          Math.max(1, Math.round((e.flowPcuPerHour * e.travelTimeSeconds) / 3600 / count)),
        )
        const gap = s.length / amount
        const cars = Array.from({ length: amount }, (_, j) => {
          const kind = random()
          const model =
            kind < 0.115 && gap >= 14 && lane === 0
              ? 7 + Math.floor(random() * 2)
              : kind < 0.33
                ? 9
                : Math.floor(random() * 7)
          return { model, shift: (j + random() * 0.22) * gap }
        })
        lanes.push({
          s,
          cars,
          offset,
          reverse,
          speed: (s.length / e.travelTimeSeconds) * (0.92 + lane * 0.08),
          start: random() * s.length,
        })
      }
    }
  }
  const traffic = lanes,
    sidewalk = walkers
  function update(time: number) {
    people.forEach((m) => (m.count = 0))
    for (const { s, model, start, speed, offset } of sidewalk) {
      const p = s.at((((start + time * speed) % s.length) + s.length) % s.length, offset)
      const mesh = people[model]
      if (mesh.count >= 180 || Math.hypot(p.x, p.z) > 175) continue
      dummy.position.set(p.x, 0.1 + Math.sin(time * 9 + start) * 0.045, p.z)
      dummy.rotation.set(0, -p.angle, 0)
      dummy.updateMatrix()
      mesh.setMatrixAt(mesh.count++, dummy.matrix)
    }
    for (const mesh of people) {
      mesh.frustumCulled = false
      mesh.instanceMatrix.needsUpdate = true
    }
    vehicles.forEach((m) => (m.count = 0))
    for (const { s, cars, offset, reverse, speed, start } of traffic)
      for (const car of cars) {
        const d = (time * speed + start + car.shift) % s.length
        const p = s.at(reverse ? s.length - d : d, offset)
        const model = vehicles[car.model]
        if (model.count >= 240 || Math.hypot(p.x, p.z) > 370) continue
        dummy.position.set(p.x, 0.13, p.z)
        dummy.rotation.set(0, -p.angle + (reverse ? Math.PI : 0), 0)
        dummy.updateMatrix()
        model.setMatrixAt(model.count++, dummy.matrix)
      }
    for (const m of vehicles) {
      m.instanceMatrix.needsUpdate = true
      m.frustumCulled = false
    }
    birds.forEach((wing, k) => {
      for (let i = 0; i < wing.count; i++) {
        const a = time * (0.112 + i * 0.001) + i * 0.096 + 1.05
        const r = 55 + 10 * Math.sin(i * 9.2)
        dummy.position.set(
          Math.cos(a) * r,
          31 + Math.sin(a * 3 + i) * 3 + i * 0.57,
          Math.sin(a) * r - 28,
        )
        dummy.rotation.set(
          (k === 0 ? -1 : 1) * (0.17 + Math.sin(time * 12 + i * 4) * 0.51),
          -a - Math.PI / 2,
          0.12,
          'YXZ',
        )
        dummy.updateMatrix()
        wing.setMatrixAt(i, dummy.matrix)
      }
      wing.instanceMatrix.needsUpdate = true
      wing.frustumCulled = false
    })
  }
  return {
    group,
    update,
    dispose() {
      for (const mesh of [...vehicles, ...birds, ...people]) {
        mesh.geometry.dispose()
        mesh.dispose()
      }
      body.dispose()
    },
  }
}

export function closure(path: Street) {
  const b = new Batch()
  for (const d of [6, path.length - 6]) {
    const { x, z, angle } = path.at(d)
    const count = Math.round(path.width / 0.55)
    for (let i = 0; i < count; i++) {
      const p = path.at(d, (i - (count - 1) / 2) * 0.55)
      b.box(p.x, 0.91, p.z, 0.51, 1.27, 0.56, i % 2 ? '#ff4c21' : '#fff8e3', angle)
    }
    b.box(x, 0.27, z, 0.91, 0.33, path.width, '#c4361c', angle)
  }
  for (const { a, b: end } of path.segments) b.strip(a, end, path.width - 0.4, 0.18, '#a5442e')
  return b.geometry()
}
