import {
  Group,
  Mesh,
  MeshLambertMaterial,
  MeshBasicMaterial,
  BoxGeometry,
  SphereGeometry,
  CylinderGeometry,
  PlaneGeometry,
  CanvasTexture,
  SRGBColorSpace,
} from 'three'
import type { Stop } from './stories'
import type { Ground } from './relief'
const ink = '#201e24',
  skin = '#b7714f',
  white = '#fff2d9'
function piece(
  parent: Group,
  color: string,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  shape = 'box',
) {
  const mesh = new Mesh(
    shape === 'box'
      ? new BoxGeometry()
      : shape === 'round'
        ? new SphereGeometry(0.5, 12, 10)
        : new CylinderGeometry(0.5, 0.5, 1, 16),
    new MeshLambertMaterial({ color }),
  )
  mesh.position.set(x, y, z)
  mesh.scale.set(w, h, d)
  parent.add(mesh)
  return mesh
}
function person(id: number, tint: string) {
  const root = new Group(),
    body = new Group()
  root.add(body)
  const shirt = ['#ef611b', '#216272', '#7e2336', tint][id],
    pants = id === 1 ? '#284261' : '#373443'
  const rider = id === 0
  const arms: Group[] = [],
    legs: Group[] = []
  piece(body, shirt, 0, 1.09, 0, 0.48, 0.63, 0.31, 'tube')
  piece(body, shirt, 0, 1.34, 0, 0.5, 0.24, 0.32, 'round')
  piece(body, skin, 0, 1.45, 0, 0.16, 0.21, 0.17, 'tube')
  piece(body, skin, 0, 1.63, 0, 0.34, 0.42, 0.35, 'round')
  piece(body, id === 2 ? '#c2bbb1' : ink, 0, 1.72, 0.036, 0.37, 0.3, 0.36, 'round')
  for (const s of [-1, 1]) {
    piece(body, ink, s * 0.071, 1.64, -0.16, 0.035, 0.034, 0.024, 'round')
    const arm = new Group(),
      leg = new Group()
    arms.push(arm)
    legs.push(leg)
    body.add(arm, leg)
    arm.position.set(s * 0.263, 1.34, 0)
    leg.position.set(s * 0.117, 0.85, 0)
    piece(arm, id === 2 ? white : shirt, 0, -0.24, 0, 0.146, 0.56, 0.16, 'tube')
    piece(arm, skin, 0, -0.54, 0, 0.115, 0.175, 0.12, 'round')
    piece(leg, pants, 0, -0.185, 0, 0.21, 0.44, 0.24, 'tube')
    const calf = new Group()
    calf.position.y = -0.39
    leg.add(calf)
    piece(calf, pants, 0, -0.19, 0, 0.18, 0.4, 0.193, 'tube')
    piece(calf, id === 1 ? white : ink, 0, -0.39, -0.042, 0.195, 0.14, 0.32, 'round')
    if (rider) {
      arm.rotation.x = 1.13
      leg.rotation.x = 1.22
      calf.rotation.x = -1.36
      leg.position.x = s * 0.206
      piece(body, ink, s * 0.32, 1.25, -0.61, 0.025, 0.35, 0.025)
      piece(body, '#444958', s * 0.32, 1.43, -0.61, 0.16, 0.1, 0.065, 'round')
    }
  }
  if (id === 1) {
    piece(body, ink, 0, 1.58, 0.16, 0.31, 0.48, 0.19, 'round')
    piece(body, ink, 0, 1.33, 0.224, 0.21, 0.54, 0.15, 'round')
    piece(body, white, -0.2, 1.18, 0.17, 0.055, 0.52, 0.06)
    piece(body, white, -0.235, 0.89, 0.23, 0.32, 0.42, 0.14)
    piece(body, '#d44a23', -0.235, 0.93, 0.306, 0.12, 0.12, 0.016, 'round')
  } else if (id === 2) {
    piece(body, '#c6463b', 0, 1.84, 0, 0.37, 0.225, 0.38, 'tube').rotation.z = 0.13
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6
      piece(
        body,
        i % 2 ? white : ink,
        0.185 * Math.cos(a),
        1.83,
        0.19 * Math.sin(a),
        0.065,
        0.072,
        0.06,
      ).rotation.z = 0.78
    }
    piece(body, white, 0, 1.54, -0.155, 0.18, 0.05, 0.04)
    for (const h of [0.83, 0.87, 1.35]) piece(body, '#af4b4d', 0, h, 0, 0.49, 0.018, 0.32, 'tube')
  } else if (rider) {
    piece(body, ink, 0, 1.65, 0, 0.47, 0.49, 0.5, 'round')
    piece(body, '#59717b', 0, 1.68, -0.11, 0.46, 0.23, 0.38, 'round')
    piece(body, shirt, 0, 1.7, 0.21, 0.33, 0.045, 0.04)
    piece(body, ink, 0, 1.11, 0.38, 0.64, 0.64, 0.49)
    piece(body, shirt, 0, 1.11, 0.39, 0.605, 0.56, 0.51)
    piece(body, white, 0, 1.04, 0.651, 0.58, 0.043, 0.015)
    for (const z of [-0.68, 0.68]) {
      piece(body, ink, 0, 0.29, z, 0.58, 0.15, 0.58, 'tube').rotation.z = Math.PI / 2
      piece(body, '#adb0ad', 0, 0.29, z, 0.33, 0.17, 0.33, 'tube').rotation.z = Math.PI / 2
    }
    piece(body, '#94241e', 0, 0.52, 0.4, 0.44, 0.41, 1, 'round')
    piece(body, ink, 0, 0.73, 0.31, 0.43, 0.17, 1, 'round')
    piece(body, ink, 0, 0.3, -0.14, 0.4, 0.12, 1.05)
    piece(body, '#bd2920', 0, 0.68, -0.54, 0.44, 0.84, 0.31, 'round')
    piece(body, ink, 0, 1.08, -0.55, 0.74, 0.08, 0.09)
    piece(body, '#ff3030', 0, 0.63, 0.85, 0.31, 0.105, 0.078)
    piece(body, white, 0, 0.495, 0.91, 0.24, 0.095, 0.02)
  }
  const shadow = new Mesh(
    new CylinderGeometry(0.42, 0.42, 0.01, 20),
    new MeshBasicMaterial({ color: 0x1a1721, transparent: true, opacity: 0.35 }),
  )
  shadow.scale.z = rider ? 2 : 0.72
  root.add(shadow)
  return {
    root,
    pose: (phase: number, walking: boolean, near = false) => {
      const swing = walking ? Math.sin(phase) * 0.62 : 0
      body.position.y = Math.abs(swing) * 0.065
      if (!rider)
        legs.forEach((leg, i) => {
          leg.rotation.x = i ? swing : -swing
          leg.children[1].rotation.x = walking
            ? Math.min(0, Math.cos(phase) * (i ? 1 : -1)) * 0.55
            : 0
          arms[i].rotation.x = -leg.rotation.x * 0.77
          arms[i].rotation.z = near && i ? 2.45 + 0.23 * Math.sin(phase) : 0
        })
    },
  }
}
function storefront(name: string) {
  const g = new Group()
  const color: Record<string, string> = {
    'Snowman Café': '#813034',
    'Himalayan Java': '#302520',
    'French Bakery': '#284f66',
    'Roadhouse Café': '#8a4a28',
    'Kar.ma Coffee': '#416152',
  }
  const trim = color[name] || ink
  piece(g, trim, 0, 1.68, 0, 6, 3.4, 0.3)
  for (let i = -2; i <= 2; i++) {
    piece(g, '#284044', i * 1.14, 1.37, 0.17, 1.04, 2.48, 0.1)
    piece(g, '#f6be5c', i * 1.14, 2.27, 0.25, 0.32, 0.25, 0.21, 'round')
    if (i !== 0) {
      piece(g, '#9b6940', i * 1.14, 1, 0.3, 1.04, 0.09, 0.33)
      if (name === 'Roadhouse Café') {
        for (let row = 0; row < 3; row++)
          for (let col = 0; col < 5; col++)
            piece(
              g,
              ['#ceb787', '#46817f', '#935332', '#295f75'][(row + col + Math.abs(i)) % 4],
              i * 1.14 + (col - 2) * 0.209,
              0.25 + 0.21 * row,
              0.233,
              0.198,
              0.2,
              0.024,
            )
      } else if (name === 'Snowman Café' || name === 'French Bakery') {
        for (const x of [-0.23, 0.23]) {
          piece(g, white, i * 1.14 + x, 1.06, 0.37, 0.39, 0.035, 0.29, 'tube')
          if (name === 'French Bakery')
            piece(g, '#daa355', i * 1.14 + x, 1.14, 0.37, 0.35, 0.15, 0.2, 'round')
          else {
            piece(g, '#522e25', i * 1.14 + x, 1.14, 0.37, 0.26, 0.15, 0.24, 'tube')
            piece(g, '#fff0c3', i * 1.14 + x, 1.22, 0.37, 0.27, 0.024, 0.25, 'tube')
          }
        }
      } else {
        for (let k = -2; k <= 2; k++)
          piece(g, k % 2 ? '#d29b52' : '#faf0c2', i * 1.14 + k * 0.18, 1.2, 0.3, 0.15, 0.32, 0.14)
      }
    } else {
      piece(g, '#ccad78', 0.37, 1.24, 0.27, 0.04, 0.58, 0.07)
      piece(g, '#a99986', 0, 0.08, 0.3, 1.16, 0.15, 0.64)
    }
  }
  piece(g, trim, 0, 2.76, 0.54, 6.13, 0.14, 1.6).rotation.x = 0.14
  for (let i = -9; i <= 9; i++)
    piece(
      g,
      i % 2 || name !== 'French Bakery' ? trim : white,
      i * 0.32,
      2.58,
      1.32,
      0.32,
      0.26,
      0.05,
    )
  const board = document.createElement('canvas')
  board.width = 1024
  board.height = 128
  const c = board.getContext('2d')!
  c.fillStyle = trim
  c.fillRect(0, 0, 1024, 128)
  c.fillStyle = white
  c.textAlign = 'center'
  c.font = 'bold 79px Georgia'
  c.fillText(name, 512, 93, 970)
  const map = new CanvasTexture(board)
  map.colorSpace = SRGBColorSpace
  const sign = new Mesh(new PlaneGeometry(5.9, 0.72), new MeshBasicMaterial({ map }))
  g.add(sign)
  sign.position.set(0, 3.16, 0.38)
  const blade = sign.clone()
  blade.material = sign.material.clone()
  blade.material.side = 2
  blade.scale.set(0.29, 0.62, 1)
  blade.rotation.y = Math.PI / 2
  blade.position.set(2.7, 3.35, 1.14)
  g.add(blade)
  for (const s of [-1, 1]) {
    piece(g, '#b25531', s * 2.54, 0.24, 0.76, 0.47, 0.48, 0.47, 'tube')
    piece(g, '#417338', s * 2.54, 0.72, 0.76, 0.68, 0.83, 0.61, 'round')
  }
  return g
}
export function actors(id: number, stop: Stop) {
  const hero = person(id, ink),
    npc = person(3, ['#39728c', '#ae4a32', '#ac6933', '#226a56'][stop.person.length % 4])
  const dispatch = id === 0 ? person(3, '#dc6330') : undefined
  const group = new Group()
  if (dispatch) group.add(dispatch.root)
  group.add(hero.root, npc.root)
  const cafe = id === 1 ? storefront(stop.name) : undefined
  if (cafe) group.add(cafe)
  let phase = 0
  return {
    group,
    update(
      x: number,
      z: number,
      angle: number,
      u: number,
      v: number,
      ground: Ground,
      dt: number,
      speed: number,
      time: number,
      picked: boolean,
    ) {
      const h = ground(x, z) + 0.18
      hero.root.position.set(x, h, z)
      hero.root.rotation.y = angle
      phase += dt * speed * 2.7
      hero.pose(phase, speed > 0.01)
      if (dispatch) {
        const dx = (stop.distance - 15) * Math.sin(stop.yaw),
          dz = (stop.distance - 15) * Math.cos(stop.yaw)
        if (!picked) {
          u -= dx
          v -= dz
        }
        dispatch.root.position.set(u + dx, ground(u + dx, v + dz) + 0.18, v + dz)
        dispatch.root.rotation.y = Math.atan2(u + dx - x, v + dz - z)
        dispatch.pose(time * 5, false, !picked && Math.hypot(x - u - dx, z - v - dz) < 8)
        dispatch.root.visible = !picked || Math.hypot(x - u - dx, z - v - dz) > 6
      }
      const dist = Math.hypot(x - u, z - v)
      npc.root.position.set(u, ground(u, v) + 0.18, v)
      npc.root.rotation.y = Math.atan2(u - x, v - z)
      npc.pose(time * 6, false, dist < 8)
      if (cafe) {
        const side =
          stop.target[0] * Math.cos(stop.yaw) - stop.target[1] * Math.sin(stop.yaw) > 0 ? -1 : 1
        cafe.rotation.y = stop.yaw - (side * Math.PI) / 2
        cafe.position.set(
          u + side * 2.45 * Math.cos(stop.yaw),
          ground(u, v),
          v - side * 2.45 * Math.sin(stop.yaw),
        )
      }
    },
    dispose() {
      group.traverse((m) => {
        if (m instanceof Mesh) {
          m.geometry.dispose()
          m.material.map?.dispose()
          m.material.dispose()
        }
      })
    },
  }
}
