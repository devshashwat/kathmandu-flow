import { BufferGeometry, DoubleSide, Float32BufferAttribute, Mesh, MeshBasicMaterial } from 'three'
import type { Point } from './geometry'
import type { Ground } from './relief'

// One small dynamic mesh for the next stretch of road and the destination circle.
export function roadGuide() {
  const shape = new BufferGeometry()
  const positions = new Float32BufferAttribute(new Float32Array(220 * 3 * 3), 3)
  shape.setAttribute('position', positions)
  const material = new MeshBasicMaterial({
    color: '#ffd253',
    transparent: true,
    opacity: 0.86,
    side: DoubleSide,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -3,
  })
  const mesh = new Mesh(shape, material)
  mesh.frustumCulled = false
  let prior: Point[] | undefined
  let destination: Point | undefined
  let frame: Point | undefined
  let ground: Ground
  let count = 0
  function vertex(x: number, z: number) {
    positions.setXYZ(count++, x, ground(x, z) + 0.205, z)
  }
  function update(
    route: Point[] | undefined,
    goal: Point | undefined,
    origin: Point,
    sample: Ground,
  ) {
    if (prior === route && frame === origin && goal === destination) return
    prior = route
    frame = origin
    ground = sample
    destination = goal
    count = 0
    const [ox, oz] = origin
    if (goal && Math.hypot(goal[0] - ox, goal[1] - oz) < 320) {
      const x = goal[0] - ox,
        z = goal[1] - oz
      const circle = (a: number, r: number) => vertex(x + Math.cos(a) * r, z + Math.sin(a) * r)
      for (let i = 0; i < 48; i++) {
        const a = (Math.PI * i) / 24,
          b = (Math.PI * (i + 1)) / 24
        circle(a, 2.6)
        circle(a, 2.82)
        circle(b, 2.6)
        circle(b, 2.6)
        circle(a, 2.82)
        circle(b, 2.82)
      }
    }
    if (route && goal) {
      let carry = 3
      for (let i = 1; i < route.length && count < 620; i++) {
        const [x, z] = route[i - 1]
        const dx = route[i][0] - x,
          dz = route[i][1] - z
        const length = Math.hypot(dx, dz)
        if (length < 0.001) continue
        const u = dx / length,
          v = dz / length
        for (; carry < length && count < 620; carry += 6.8) {
          const a = x - ox + u * carry,
            b = z - oz + v * carry
          if (Math.hypot(a + ox - goal[0], b + oz - goal[1]) < 3) continue
          const p = (along: number, across: number) =>
            vertex(a + u * along - v * across, b + v * along + u * across)
          for (const s of [-0.54, 0.54]) {
            p(0.38, 0)
            p(-0.08, s)
            p(-0.36, s)
            p(-0.36, s)
            p(0.1, 0)
            p(0.38, 0)
          }
        }
        carry -= length
      }
    }
    shape.setDrawRange(0, count)
    positions.needsUpdate = true
    mesh.visible = count > 0
  }
  return {
    mesh,
    update,
    dispose() {
      shape.dispose()
      material.dispose()
    },
  }
}
