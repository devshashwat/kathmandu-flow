import { Color, InstancedMesh, Object3D, type MeshLambertMaterial } from 'three'
import { segmentDistance } from '../map/model'
import type { Street } from './landscape'
import { Batch, rng, type XYZ } from './geometry'
import type { footTraffic } from './footTraffic'

type Walker = ReturnType<typeof footTraffic>['walkers'][number]
export const maxDogs = 24
const coats = ['#f3b069', '#e5c98e', '#ce8347', '#806858', '#faf1dc', '#67483b']
const dark = '#272328'
const fur = '#f5eadd'

// The dogs follow short, continuous portions of already cleared footpaths,
// courtyards and shared gallis. Keep their noses off the ends of each route.
export function dogRoutes(
  walkers: Walker[],
  paths: Street[] = [],
  blocked?: (x: number, z: number) => boolean,
) {
  const candidates = []
  for (const track of new Set(walkers.map((w) => w.track))) {
    if (track.crossing) continue
    const { points, length } = track
    let index = 0
    for (let start = 1; start < length - 5; start += 12) {
      const end = Math.min(start + 9, length - 1)
      const mid = (end + start) * 0.5
      while (points[index].d < mid) index++
      const p = points[index]
      const distance = Math.hypot(p.x, p.z)
      if (distance > 220 || distance < 5) continue
      const random = rng(Math.round(track.length * 210) + Math.imul(Math.round(mid * 37), 8377))
      candidates.push({
        track,
        dx: 0,
        dz: 0,
        start,
        end,
        x: p.x,
        z: p.z,
        distance,
        phase: random() * 19,
        size: 0.92 + random() * 0.21,
        coat: new Color(coats[Math.floor(random() * coats.length)]),
      })
    }
  }
  candidates.sort((a, b) => a.distance - b.distance)
  const roads = paths.flatMap((path) => {
    if (path.width < 5 && path.road.direction !== 'one-way') return []
    const clearance = path.width < 5 ? 1.02 : path.width / 2 + 0.6
    const r = clearance + 8
    return path.segments.map(({ a, b }) => ({
      a,
      b,
      clearance,
      minX: Math.min(a[0], b[0]) - r,
      maxX: Math.max(a[0], b[0]) + r,
      minZ: Math.min(a[1], b[1]) - r,
      maxZ: Math.max(a[1], b[1]) + r,
    }))
  })
  const routes: typeof candidates = []
  for (const dog of candidates) {
    if (
      routes.some(
        (q) => (q.x - dog.x) ** 2 + (q.z - dog.z) ** 2 < (dog.distance < 21 ? 15 : 34) ** 2,
      )
    )
      continue
    // Leave passing room on the same path. A constant translation keeps
    // the route connected at bends and is only applied after checking the
    // new line against house fronts and adjacent roads.
    const line = dog.track.points.filter((p) => p.d >= dog.start - 1 && p.d <= dog.end + 1)
    const first = line[0],
      last = line[line.length - 1]
    const angle = Math.atan2(last.z - first.z, last.x - first.x)
    const nearby = roads.filter(
      (e) => dog.x >= e.minX && dog.x <= e.maxX && dog.z >= e.minZ && dog.z <= e.maxZ,
    )
    for (const side of [0.45, -0.45]) {
      const dx = -Math.sin(angle) * side,
        dz = Math.cos(angle) * side
      if (
        line.some(
          ({ x, z }) =>
            blocked?.(x + dx, z + dz) ||
            nearby.some(
              ({ a, b, clearance }) => segmentDistance([x + dx, z + dz], a, b) < clearance,
            ),
        )
      )
        continue
      dog.dx = dx
      dog.dz = dz
      break
    }
    if (!dog.dx && !dog.dz) continue
    routes.push(dog)
    if (routes.length === maxDogs) break
  }
  return routes
}

// Eight-sided elliptical sections along the spine shape the lean chest,
// tucked abdomen, tapered snout and haunches of a village dog.
function shape(b: Batch, rows: [number, number, number, number][], tone: string) {
  const point = ([x, y, h, w]: (typeof rows)[number], i: number): XYZ => [
    x,
    y + h * Math.sin((i * Math.PI) / 4),
    w * Math.cos((i * Math.PI) / 4),
  ]
  for (let j = 1; j < rows.length; j++)
    for (let i = 0; i < 8; i++)
      b.quad(
        point(rows[j - 1], i),
        point(rows[j], i),
        point(rows[j], i + 1),
        point(rows[j - 1], i + 1),
        tone,
      )
}
function form() {
  const body = new Batch(),
    head = new Batch(),
    tail = new Batch(),
    leg = new Batch(),
    paw = new Batch()
  shape(
    body,
    [
      [-0.33, 0.47, 0, 0],
      [-0.27, 0.45, 0.125, 0.099],
      [-0.17, 0.474, 0.131, 0.113],
      [0, 0.453, 0.123, 0.096],
      [0.167, 0.425, 0.184, 0.137],
      [0.29, 0.441, 0.133, 0.119],
      [0.337, 0.474, 0, 0],
    ],
    fur,
  )
  body.drum(0.252, 0.407, 0, 0.114, 0.081, 0.209, fur, 8)
  body.drum(0.267, 0.543, 0, 0.104, 0.1, 0.037, '#9b3d31', 8)
  body.drum(0.36, 0.508, 0, 0.018, 0.016, 0.042, '#eed594', 6)
  shape(
    head,
    [
      [-0.092, 0, 0, 0],
      [-0.047, 0.03, 0.11, 0.091],
      [0.056, 0.025, 0.114, 0.105],
      [0.123, 0.008, 0.073, 0.071],
      [0.15, 0.005, 0, 0],
    ],
    fur,
  )
  shape(
    head,
    [
      [0.066, -0.03, 0.065, 0.078],
      [0.175, -0.027, 0.041, 0.051],
      [0.222, -0.017, 0.035, 0.041],
    ],
    '#b89c82',
  )
  head.box(0.223, -0.006, 0, 0.036, 0.049, 0.076, dark)
  head.box(0.17, -0.051, 0, 0.086, 0.011, 0.099, dark)
  for (const side of [-1, 1]) {
    // Triangular ears with an inset inner face, both contrasted against the fur.
    const a: XYZ = [0.037, 0.088, 0.026 * side],
      c: XYZ = [0.012, 0.028, 0.102 * side]
    const tip: XYZ = [-0.059, 0.211, 0.117 * side],
      back: XYZ = [-0.071, 0.058, 0.053 * side]
    head.quad(a, c, tip, tip, '#a56b4e')
    head.quad(c, back, tip, tip, '#cfa986')
    head.quad(back, a, tip, tip, fur)
    head.box(0.098, 0.047, 0.075 * side, 0.034, 0.027, 0.02, dark)
    head.box(0.04, 0.056, 0.094 * side, 0.036, 0.014, 0.018, dark)
  }
  const arc: [number, number, number][] = [
    [-0.01, 0, 0.028],
    [-0.109, 0.078, 0.031],
    [-0.151, 0.191, 0.028],
    [-0.124, 0.262, 0.024],
    [-0.051, 0.289, 0.021],
    [0.007, 0.242, 0.014],
    [0.016, 0.202, 0.006],
  ]
  function section(j: number, i: number): XYZ {
    const prev = arc[Math.max(0, j - 1)],
      next = arc[Math.min(arc.length - 1, j + 1)]
    const t = Math.atan2(next[1] - prev[1], next[0] - prev[0])
    const [x, y, r] = arc[j],
      h = r * Math.cos((i * Math.PI) / 3)
    return [x - h * Math.sin(t), y + h * Math.cos(t), r * Math.sin((i * Math.PI) / 3)]
  }
  for (let j = 1; j < arc.length; j++)
    for (let i = 0; i < 6; i++)
      tail.quad(
        section(j - 1, i),
        section(j, i),
        section(j, i + 1),
        section(j - 1, i + 1),
        j < 4 ? fur : '#fffefd',
      )
  // Each segment is centred on its top pivot.
  leg.drum(0, -1.04, 0, 0.62, 1, 1.08, fur, 6)
  shape(
    paw,
    [
      [-0.036, 0, 0, 0],
      [-0.02, 0.006, 0.034, 0.029],
      [0.033, -0.002, 0.028, 0.034],
      [0.064, -0.01, 0.019, 0.026],
      [0.077, -0.013, 0, 0],
    ],
    '#fff8ef',
  )
  return [body, head, tail, leg, paw]
}

export function streetDogs(
  walkers: Walker[],
  material: MeshLambertMaterial,
  paths: Street[] = [],
  blocked?: (x: number, z: number) => boolean,
) {
  const dogs = dogRoutes(walkers, paths, blocked)
  const meshes = form().map(
    (b, i) => new InstancedMesh(b.geometry(), material, maxDogs * [1, 1, 1, 8, 4][i]),
  )
  const [body, head, tail, leg, paw] = meshes
  // Coat colour stays attached to each dog, even as distant ones are culled.
  const dummy = new Object3D()
  function update(
    time: number,
    rx: number,
    rz: number,
    ground: (x: number, z: number) => number,
    shadow: (x: number, y: number, z: number, yaw: number) => void,
  ) {
    for (const dog of dogs) {
      if ((dog.x - rx) ** 2 + (dog.z - rz) ** 2 > 78 ** 2) continue
      const { track, size, coat, start, end, phase } = dog
      const segment = end - start
      // Ease in and out of a walk. Pause to sniff at either end and turn
      // while the paws are planted. The gait follows distance, not time.
      const period = segment / 0.92 + 3.4
      const t = (time + phase) % (period * 2)
      const reverse = t >= period
      const tick = t % period
      const f = Math.min(1, tick / (period - 3.4))
      const dist = segment * f * f * (3 - 2 * f)
      const d = reverse ? end - dist : start + dist
      const stride = Math.sin(Math.PI * f)
      const i = track.points.findIndex((p) => p.d > d)
      const a = track.points[i - 1],
        b = track.points[i],
        blend = (d - a.d) / (b.d - a.d)
      const x = dog.dx + a.x + (b.x - a.x) * blend,
        z = dog.dz + a.z + (b.z - a.z) * blend
      const turn = Math.min(1, Math.max(0, tick - period + 1))
      const yaw =
        -Math.atan2(b.z - a.z, b.x - a.x) +
        (reverse ? Math.PI : 0) +
        turn * turn * (3 - 2 * turn) * Math.PI
      const sniff = Math.sin(Math.PI * Math.min(1, Math.max(0, (tick - period + 3.4) / 2.4)))
      const cycle = (dist * 2 * Math.PI) / 0.655
      const co = Math.cos(yaw),
        si = Math.sin(yaw)
      const base = ground(x, z) + track.height
      const hip = 0.45 + 0.016 * stride * Math.sin(cycle * 2)
      shadow(x, base + 0.016, z, yaw)
      function place(
        mesh: InstancedMesh,
        u: number,
        h: number,
        v: number,
        bend = 0,
        twist = 0,
        diameter = 1,
        length = 1,
      ) {
        dummy.position.set(
          x + (u * co + v * si) * size,
          base + h * size,
          z + (v * co - u * si) * size,
        )
        dummy.rotation.set(0, yaw + twist, bend, 'YXZ')
        dummy.scale.set(diameter * size, length * size, diameter * size)
        dummy.updateMatrix()
        mesh.setColorAt(mesh.count, coat)
        mesh.setMatrixAt(mesh.count++, dummy.matrix)
      }
      place(body, 0, hip - 0.45, 0, -0.15 * sniff)
      const nearby = (x - rx) ** 2 + (z - rz) ** 2 < 6 ** 2
      const angle = Math.atan2(z - rz, rx - x) - yaw
      const glance = nearby
        ? Math.max(-0.72, Math.min(0.72, Math.atan2(Math.sin(angle), Math.cos(angle))))
        : 0.12 * Math.sin(tick * 2)
      place(
        head,
        0.302,
        hip + 0.157 - 0.128 * sniff,
        0,
        0.047 * Math.sin(cycle) * stride - 0.93 * sniff,
        glance,
      )
      place(
        tail,
        -0.257,
        hip + 0.055,
        0,
        0.095 * Math.sin(tick * 2),
        Math.sin(phase + time * 8) * (nearby ? 0.79 : 0.35),
      )
      for (const front of [-1, 1])
        for (const side of [-1, 1]) {
          const p = cycle + (front === side ? 0 : Math.PI)
          const push = 0.151 * stride * Math.cos(p)
          const lift = 0.032 + 0.09 * stride * Math.max(0, Math.sin(p))
          const u = front * 0.194,
            v = side * 0.081
          const knee = front * -0.054 + push * 0.47
          const mid = hip * 0.49 + lift * 0.51
          const upper = Math.hypot(knee, hip - mid),
            lower = Math.hypot(push - knee, mid - lift)
          place(leg, u, hip, v, Math.atan2(knee, hip - mid), 0, front > 0 ? 0.051 : 0.068, upper)
          place(leg, u + knee, mid, v, Math.atan2(push - knee, mid - lift), 0, 0.034, lower)
          place(paw, u + push, lift, v)
        }
    }
    for (const mesh of meshes)
      if (mesh.instanceColor && mesh.count) mesh.instanceColor.needsUpdate = true
  }
  return { meshes, update }
}
