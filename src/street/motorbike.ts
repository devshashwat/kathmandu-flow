import { collapse, type Spill } from './impact'
import {
  BoxGeometry,
  BufferGeometry,
  CanvasTexture,
  Color,
  CylinderGeometry,
  Float32BufferAttribute,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshPhongMaterial,
  PlaneGeometry,
  Quaternion,
  SphereGeometry,
  TorusGeometry,
  Vector3,
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import type { XYZ } from './geometry'

const rubber = '#171a22',
  frame = '#2b333d',
  steel = '#a8b3bc',
  teal = '#085455',
  red = '#e44224',
  orange = '#ff621b',
  cream = '#fff4ce',
  denim = '#293847',
  up = new Vector3(0, 1, 0),
  tau = Math.PI * 2

// Bake the paint and geometry of each rigid assembly into one draw call.
// The bike faces local -Z. Distances and wheel travel are in metres.
export class Parts {
  positions: number[] = []
  normals: number[] = []
  colors: number[] = []
  indices: number[] = []
  add(g: BufferGeometry, color: string, [x, y, z]: XYZ) {
    const offset = this.positions.length / 3
    const paint = new Color(color)
    const { position, normal } = g.attributes
    for (let i = 0; i < position.count; i++) {
      this.positions.push(x + position.getX(i), y + position.getY(i), z + position.getZ(i))
      this.normals.push(normal.getX(i), normal.getY(i), normal.getZ(i))
      this.colors.push(paint.r, paint.g, paint.b)
    }
    if (g.index) for (let i = 0; i < g.index.count; i++) this.indices.push(offset + g.index.getX(i))
    else for (let i = 0; i < position.count; i++) this.indices.push(offset + i)
    g.dispose()
  }
  box(color: string, p: XYZ, size: XYZ, radius = 0, tilt = 0) {
    const g = radius ? new RoundedBoxGeometry(...size, 1, radius) : new BoxGeometry(...size)
    this.add(g.rotateX(tilt), color, p)
  }
  oval(color: string, p: XYZ, size: XYZ, tilt = 0) {
    this.add(new SphereGeometry(0.5, 14, 10).scale(...size).rotateX(tilt), color, p)
  }
  rod(color: string, a: XYZ, b: XYZ, radius: number, endRadius = radius) {
    const v = new Vector3(...b).sub(new Vector3(...a))
    const g = new CylinderGeometry(endRadius, radius, v.length(), 10)
    g.applyQuaternion(new Quaternion().setFromUnitVectors(up, v.normalize()))
    this.add(g, color, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2])
  }
  mesh() {
    const geo = new BufferGeometry()
    geo.setAttribute('position', new Float32BufferAttribute(this.positions, 3))
    geo.setAttribute('normal', new Float32BufferAttribute(this.normals, 3))
    geo.setAttribute('color', new Float32BufferAttribute(this.colors, 3))
    geo.setIndex(this.indices)
    return new Mesh(
      geo,
      new MeshPhongMaterial({ vertexColors: true, specular: '#292b2d', shininess: 24 }),
    )
  }
}

function wheel() {
  const p = new Parts()
  for (const [r, t, color] of [
    [0.246, 0.069, rubber],
    [0.186, 0.018, frame],
    [0.118, 0.012, steel],
  ] as const)
    p.add(new TorusGeometry(r, t, 10, 32).rotateY(Math.PI / 2), color, [0, 0, 0])
  p.rod(steel, [-0.075, 0, 0], [0.075, 0, 0], 0.054)
  for (let i = 0; i < 8; i++) {
    const a = (i * tau) / 8
    p.rod(frame, [0, 0, 0], [0, 0.19 * Math.sin(a), 0.19 * Math.cos(a)], 0.017, 0.012)
  }
  for (const s of [-1, 1]) {
    p.add(new TorusGeometry(0.208, 0.006, 5, 32).rotateY(Math.PI / 2), red, [s * 0.057, 0, 0])
    for (let i = 0; i < 20; i++) {
      const a = (i * tau) / 20
      const g = new BoxGeometry(0.066, 0.005, 0.013).rotateY(s * 0.42).rotateX(a)
      p.add(g, '#292c31', [s * 0.028, 0.31 * Math.cos(a), 0.31 * Math.sin(a)])
    }
  }
  return p.mesh()
}

function chassis(p: Parts) {
  // Saddle, fuel tank, engine and tail cowl.
  p.box(frame, [0, 0.44, 0.02], [0.33, 0.29, 0.47], 0.076)
  for (let i = 0; i < 5; i++) p.box('#65747e', [0, 0.395 + i * 0.033, -0.08], [0.37, 0.016, 0.25])
  p.oval(red, [0, 0.755, -0.285], [0.434, 0.392, 0.574], 0.22)
  p.oval('#9d1f17', [0, 0.625, 0.34], [0.416, 0.29, 0.95], -0.115)
  p.box(rubber, [0, 0.757, 0.252], [0.41, 0.144, 0.886], 0.067, -0.065)
  p.box(frame, [0, 0.832, 0.534], [0.534, 0.045, 0.46], 0.02)
  p.box(rubber, [0, 0.572, 0.935], [0.194, 0.35, 0.055], 0.016, -0.52)
  p.box(frame, [0, 0.715, 0.84], [0.36, 0.13, 0.132], 0.042)
  p.box('#a12323', [0, 0.51, 1.023], [0.237, 0.097, 0.018], 0.009, -0.24)
  p.rod(cream, [-0.06, 0.495, 1.04], [-0.017, 0.532, 1.034], 0.006)
  p.rod(cream, [-0.017, 0.532, 1.034], [0.02, 0.495, 1.04], 0.006)
  p.rod(cream, [0.008, 0.507, 1.038], [0.031, 0.524, 1.035], 0.006)
  p.rod(cream, [0.031, 0.524, 1.035], [0.062, 0.495, 1.04], 0.006)
  for (const s of [-1, 1]) {
    p.box(cream, [s * 0.087, 0.52, 1.034], [0.016, 0.014, 0.006])
    p.rod(steel, [s * 0.132, 0.328, 0.65], [s * 0.129, 0.704, 0.356], 0.025)
    p.rod(frame, [s * 0.114, 0.316, 0.67], [s * 0.128, 0.344, 0], 0.045)
    p.rod(steel, [s * 0.118, 0.315, -0.69], [s * 0.121, 0.995, -0.484], 0.027)
    p.rod(frame, [s * 0.119, 0.32, -0.69], [s * 0.119, 0.58, -0.61], 0.041)
    p.rod(rubber, [s * 0.12, 0.67, 0.77], [s * 0.23, 0.67, 0.814], 0.019)
    p.oval('#ffa024', [s * 0.225, 0.675, 0.822], [0.081, 0.063, 0.074])
    p.rod(frame, [s * 0.107, 0.57, -0.284], [s * 0.107, 0.372, 0.406], 0.032)
    p.rod(rubber, [s * 0.15, 0.282, 0.054], [s * 0.316, 0.282, 0.054], 0.023)
    p.rod(frame, [0, 1.015, -0.495], [s * 0.343, 1.089, -0.475], 0.022)
    p.rod(rubber, [s * 0.254, 1.089, -0.475], [s * 0.404, 1.089, -0.475], 0.026)
    p.rod(frame, [s * 0.261, 1.092, -0.487], [s * 0.417, 1.365, -0.536], 0.013)
    p.oval(rubber, [s * 0.435, 1.375, -0.54], [0.18, 0.114, 0.075])
    p.oval('#a4c9cf', [s * 0.435, 1.375, -0.52], [0.148, 0.086, 0.043])
  }
  // Exhaust with heat shield, front mudguard and headlamp.
  p.rod(frame, [0.204, 0.334, 0.008], [0.23, 0.398, 0.815], 0.063, 0.081)
  p.rod(steel, [0.227, 0.362, 0.36], [0.231, 0.39, 0.73], 0.085)
  p.rod('#0c111a', [0.23, 0.398, 0.813], [0.23, 0.401, 0.829], 0.05)
  p.oval(red, [0, 0.631, -0.682], [0.183, 0.121, 0.505])
  p.oval(frame, [0, 0.933, -0.558], [0.358, 0.355, 0.267])
  p.oval('#ffefaa', [0, 0.926, -0.611], [0.292, 0.275, 0.21])
  p.oval('#516b7b', [0, 1.063, -0.55], [0.32, 0.201, 0.148], 0.31)
}

function courierBox(p: Parts) {
  p.box(rubber, [0, 1.078, 0.528], [0.566, 0.461, 0.438], 0.033)
  p.box(orange, [0, 1.077, 0.528], [0.58, 0.406, 0.458], 0.031)
  p.box('#932b14', [0, 1.231, 0.528], [0.59, 0.043, 0.47], 0.02)
  p.box(orange, [0, 1.273, 0.528], [0.601, 0.078, 0.486], 0.028)
  p.box(cream, [0, 0.916, 0.528], [0.585, 0.027, 0.462], 0.012)
  for (const s of [-1, 1]) {
    p.box(frame, [s * 0.235, 1.09, 0.528], [0.036, 0.46, 0.495], 0.014)
    p.box(rubber, [s * 0.235, 1.195, 0.765], [0.073, 0.064, 0.034], 0.007)
    p.box(steel, [s * 0.235, 1.194, 0.785], [0.043, 0.026, 0.01])
    p.box(cream, [s * 0.292, 1.086, 0.51], [0.01, 0.038, 0.252])
  }
  p.box(frame, [0, 1.313, 0.521], [0.181, 0.026, 0.056], 0.012)
  // A parcel emblem on the rear flap, readable from the chase camera.
  const logo = (a: number, b: number, c: number, d: number) =>
    p.rod(cream, [a, 1.069 + b, 0.762], [c, 1.069 + d, 0.762], 0.0115)
  for (const s of [-1, 1]) {
    logo(0, 0.112, s * 0.103, 0.06)
    logo(s * 0.103, 0.063, s * 0.103, -0.052)
    logo(s * 0.106, -0.05, 0, -0.108)
    logo(s * 0.103, 0.061, 0, 0.007)
  }
  logo(0, 0.007, 0, -0.109)
  logo(-0.05, 0.086, 0.054, 0.035)
}

function torso(tuck: number) {
  const p = new Parts()
  p.oval(denim, [0, 0.87, 0.028], [0.419, 0.227, 0.307])
  // Tuck from the hips while keeping both hands on the grips.
  const y = -0.034 * tuck,
    z = -0.096 * tuck
  p.rod(teal, [0, 0.912, 0.021], [0, 1.301 + y, -0.081 + z], 0.18, 0.222)
  p.oval(teal, [0, 1.315 + y, -0.087 + z], [0.529, 0.245, 0.35])
  p.rod('#102d31', [0, 1.342 + y, -0.087 + z], [0, 1.47 + y, -0.119 + z], 0.139, 0.119)
  p.oval(cream, [0, 1.281 + y, -0.067 + z], [0.534, 0.051, 0.465])
  for (const s of [-1, 1]) {
    const shoulder: XYZ = [0.229 * s, 1.311 + y, -0.08 + z],
      elbow: XYZ = [(0.336 + 0.043 * tuck) * s, 1.096 + y, -0.202 + z * 0.17],
      grip: XYZ = [0.337 * s, 1.096, -0.473]
    p.oval(red, shoulder, [0.164, 0.18, 0.19])
    p.rod(red, shoulder, elbow, 0.084, 0.071)
    p.rod(
      cream,
      [(0.271 + 0.017 * tuck) * s, 1.225 + y, -0.128 + z * 0.67],
      [(0.289 + 0.024 * tuck) * s, 1.19 + y, -0.151 + z * 0.54],
      0.083,
    )
    p.oval(teal, elbow, [0.154, 0.147, 0.15])
    p.rod(teal, elbow, grip, 0.072, 0.051)
    p.oval(rubber, grip, [0.119, 0.127, 0.145])
  }
  return p
}

function helmet() {
  const p = new Parts()
  p.oval('#15242e', [0, 0, 0], [0.375, 0.403, 0.434])
  // Narrow longitudinal stripes follow the shell over the crown.
  for (const s of [-1, 1]) {
    const stripe = new SphereGeometry(0.5, 24, 5, 0, tau, Math.PI / 2 + s * 0.166 - 0.09, 0.18)
    p.add(stripe.rotateZ(Math.PI / 2).scale(0.381, 0.409, 0.44), red, [0, 0, 0])
  }
  p.oval('#354f62', [0, 0.017, -0.103], [0.362, 0.201, 0.31])
  p.oval('#7396a8', [0, 0.066, -0.131], [0.309, 0.037, 0.204])
  p.oval(rubber, [0, -0.119, -0.046], [0.336, 0.112, 0.363])
  p.box(cream, [0, -0.038, 0.212], [0.106, 0.026, 0.014], 0.005)
  for (const s of [-1, 1]) {
    p.rod('#344554', [s * 0.163, 0, -0.068], [s * 0.191, 0, -0.068], 0.046)
    p.rod(steel, [s * 0.19, 0, -0.068], [s * 0.196, 0, -0.068], 0.023)
  }
  return p.mesh()
}

function contactShadow() {
  const canvas = document.createElement('canvas')
  canvas.width = 128
  canvas.height = 256
  const c = canvas.getContext('2d')!
  c.scale(64, 128)
  function shade(x: number, y: number, w: number, h: number) {
    c.save()
    c.translate(x, y)
    c.scale(w, h)
    const falloff = c.createRadialGradient(0, 0, 0, 0, 0, 1)
    falloff.addColorStop(0, 'rgba(15, 18, 28, .85)')
    falloff.addColorStop(1, 'rgba(15, 18, 28, 0)')
    c.fillStyle = falloff
    c.fillRect(-1, -1, 2, 2)
    c.restore()
  }
  shade(1, 1, 1, 1)
  shade(1, 0.455, 0.28, 0.22)
  shade(1, 1.545, 0.28, 0.22)
  const shadow = new Mesh(
    new PlaneGeometry(1.76, 2.5),
    new MeshBasicMaterial({ map: new CanvasTexture(canvas), transparent: true, depthWrite: false }),
  )
  shadow.rotation.x = -Math.PI / 2
  shadow.position.y = 0.025
  return shadow
}

function legs() {
  // Blend to a planted left boot at a stop. Both poses share topology.
  function pose(planted: boolean) {
    const p = new Parts()
    for (const s of [-1, 1]) {
      const down = planted && s < 0
      const knee: XYZ = down ? [-0.308, 0.476, -0.123] : [s * 0.258, 0.623, -0.248]
      const heel: XYZ = down ? [-0.386, 0.096, 0.046] : [s * 0.239, 0.375, 0.046]
      const [x, y] = heel
      p.rod(denim, [s * 0.139, 0.873, 0.04], knee, 0.115, 0.097)
      p.oval(denim, knee, [0.198, 0.195, 0.198])
      p.rod(denim, knee, heel, 0.098, 0.072)
      p.oval(rubber, [x, y - 0.015, -0.014], [0.161, 0.164, 0.294])
      p.box('#ded5bd', [x, y - 0.077, -0.014], [0.15, 0.036, 0.285], 0.016)
    }
    return p
  }
  return articulated(pose(false), pose(true))
}
function articulated(base: Parts, target: Parts) {
  const mesh = base.mesh()
  mesh.geometry.morphAttributes.position = [new Float32BufferAttribute(target.positions, 3)]
  mesh.geometry.morphAttributes.normal = [new Float32BufferAttribute(target.normals, 3)]
  mesh.updateMorphTargets()
  return mesh
}

export type RiderPose = {
  spill?: Spill
  struckGoal?: boolean
  lean?: number
  steering?: number
  brake?: boolean
  hasGoal?: boolean
  variant?: number
}

export function motorbike() {
  const root = new Group(),
    bike = new Group(),
    p = new Parts()
  chassis(p)
  courierBox(p)
  const front = wheel(),
    rear = wheel(),
    coat = articulated(torso(0), torso(1)),
    head = helmet(),
    boots = legs()
  front.position.set(0, 0.315, -0.69)
  rear.position.set(0, 0.315, 0.669)
  const tail = new Mesh(
    new RoundedBoxGeometry(0.285, 0.071, 0.044, 1, 0.021),
    new MeshBasicMaterial({ color: '#f63420' }),
  )
  tail.position.set(0, 0.731, 0.902)
  const rider = new Group(),
    hip = new Group(),
    shade = contactShadow()
  rider.add(coat, head, boots)
  rider.position.y = -0.87
  hip.add(rider)
  // The forks and saddle compress independently of the tyre contact points.
  const sprung = new Group()
  sprung.add(p.mesh(), tail)
  bike.add(sprung, front, rear)
  const bodyShade = contactShadow()
  bodyShade.scale.set(0.68, 1, 0.95)
  root.add(shade, bodyShade, bike, hip)
  let roll = 0,
    planted = 1,
    lastSpeed = 0,
    pitch = 0,
    pitchRate = 0,
    tuck = 0
  return {
    root,
    update(dt: number, speed: number, time: number, ride?: RiderPose) {
      roll = (roll - (speed * dt) / 0.315) % tau
      rear.rotation.x = front.rotation.x = roll
      const stop = Math.max(0, 1 - Math.abs(speed) / 1.7)
      const moving = Math.abs(speed) / 20
      const acceleration = dt > 0 ? Math.max(-16, Math.min(9, (speed - lastSpeed) / dt)) : 0
      lastSpeed = speed
      planted += (stop - planted) * (1 - Math.exp(-dt * 14))
      const lean = ride?.lean ?? 0
      const hit = ride?.spill
      const down = hit ? collapse(hit.age) : 0,
        side = hit?.side ?? 1
      const lift =
        hit?.age !== undefined && hit.age < 0.65 ? Math.sin((Math.PI * hit.age) / 0.65) * 0.26 : 0
      const slide = hit ? Math.min(1, hit.age / 0.84) * (1 - Math.max(0, (hit.age - 2.3) / 1)) : 0
      // A damped pitch spring transfers weight to the forks on braking.
      // Substep it on slow frames so a delayed upload cannot launch the bike.
      const target = hit ? 0 : acceleration * 0.0032
      const steps = Math.ceil(dt * 90)
      for (let i = 0; i < steps; i++) {
        const delta = dt / steps
        pitchRate += ((target - pitch) * 178 - pitchRate * 19) * delta
        pitch += pitchRate * delta
      }
      const bend = lean * (1 - down)
      const heave =
        (Math.sin(roll) * 0.004 + Math.sin(roll * 2) * 0.002) * moving - Math.abs(pitch) * 0.22
      sprung.rotation.x = pitch
      sprung.position.y = heave
      bike.rotation.z = bend + side * down * 1.37
      bike.position.y = down * 0.29
      // Follow the exact seat pivot while cornering. Detach only during a spill.
      const height = 0.87 * Math.cos(pitch) + heave
      hip.position.set(
        -Math.sin(bend) * height + side * down * 1.08,
        Math.cos(bend) * height - 0.52 * down + lift,
        Math.sin(pitch) * 0.87 - slide * Math.min(1.75, (hit?.speed ?? 0) * 0.125),
      )
      hip.rotation.set(pitch - down * 1.49, -side * down * 0.32, bend - side * 0.12 * down, 'ZXY')
      bodyShade.visible = down > 0.035
      bodyShade.position.set(hip.position.x, 0.038, hip.position.z)
      bodyShade.rotation.z = -side * down * 0.32
      bodyShade.material.opacity = down
      shade.position.x = -down * side * 0.18
      shade.scale.x = 1 + down * 0.45
      boots.morphTargetInfluences![0] = planted * (1 - down)
      const steering = ride?.steering ?? 0
      front.rotation.set(roll, -steering * (0.36 - 0.28 * moving) + side * down * 0.35, 0, 'YXZ')
      tuck +=
        (Math.min(1, moving * 0.78 + Math.max(0, pitch) * 8 + Math.abs(bend) * 0.26) - tuck) *
        (1 - Math.exp(-dt * 7))
      coat.morphTargetInfluences![0] = tuck
      const breath = 0.005 * Math.sin(time * 2.3)
      head.position.set(0, 1.597 + breath - tuck * 0.034 - heave * 0.4, -0.135 - tuck * 0.096)
      head.rotation.set(
        breath * 3 - pitch * 0.55,
        bend * 0.38 - steering * 0.21 + side * down * 0.52,
        -bend * 0.54,
      )
      tail.material.color.setHex(ride?.brake ? 0xff9774 : 0xe82216)
    },
  }
}
