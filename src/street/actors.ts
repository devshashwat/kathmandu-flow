import { collapse } from './impact'
import {
  Group,
  type Object3D,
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
import { motorbike, Parts, type RiderPose } from './motorbike'
import type { Stop } from './stories'
import type { Ground } from './relief'
const ink = '#201e24',
  skin = '#b7714f',
  white = '#fff2d9'
function piece(
  parent: Object3D,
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
// Each prop is a single rigid mesh attached to the wrist. Local forward is -Z.
function handoffProps(seller: boolean, body: Group, head: Group, wrist: Group) {
  const uniform = new Parts(),
    item = new Parts()
  if (seller) {
    uniform.box('#344040', [0, 1.053, -0.159], [0.382, 0.57, 0.032], 0.008)
    uniform.box('#506060', [0, 0.911, -0.182], [0.22, 0.143, 0.012])
    uniform.box(white, [0, 1.186, -0.18], [0.139, 0.063, 0.011])
    for (const side of [-1, 1]) {
      uniform.rod('#344040', [0.119 * side, 1.31, -0.158], [0.108 * side, 1.433, -0.057], 0.022)
      item.rod('#97531f', [0.082 * side, -0.112, 0], [0.04 * side, -0.034, 0], 0.011)
    }
    const cap = new Parts()
    cap.oval('#f4ebd8', [0, 0.139, 0.015], [0.394, 0.258, 0.407])
    cap.oval('#ae3f24', [0, 0.101, -0.165], [0.351, 0.039, 0.249])
    head.add(cap.mesh())
    item.rod('#97531f', [-0.041, -0.034, 0], [0.041, -0.034, 0], 0.013)
    item.box('#e0a356', [0, -0.255, 0], [0.31, 0.297, 0.197], 0.009)
    item.box('#b76e34', [0, -0.129, 0], [0.321, 0.042, 0.209])
    item.oval('#b73321', [0, -0.243, -0.098], [0.118, 0.118, 0.016])
    item.box(white, [0, -0.238, -0.109], [0.081, 0.019, 0.008])
  } else {
    uniform.box('#e4d7b0', [0, 1.112, -0.159], [0.014, 0.528, 0.014])
    uniform.oval('#373443', [0, 1.395, 0.067], [0.45, 0.152, 0.308])
    item.box(ink, [0.024, 0.053, -0.023], [0.107, 0.192, 0.023], 0.01)
    item.box('#9cdcff', [0.024, 0.06, -0.01], [0.095, 0.165, 0.004])
    item.oval('#647988', [-0.006, 0.121, -0.036], [0.026, 0.026, 0.005])
  }
  body.add(uniform.mesh())
  wrist.add(item.mesh())
}

function person(id: number, tint: string, role?: 'seller' | 'recipient') {
  const root = new Group(),
    body = new Group()
  root.add(body)
  const shirt = ['#22606a', '#216272', '#7e2336', tint][id],
    pants = id === 1 ? '#284261' : '#373443'
  const arms: Group[] = [],
    legs: Group[] = [],
    forearms: Group[] = []
  const head = new Group(),
    wrist = new Group()
  head.position.y = 1.63
  body.add(head)
  const jacket = [
    piece(body, shirt, 0, 1.09, 0, 0.48, 0.63, 0.31, 'tube'),
    piece(body, shirt, 0, 1.34, 0, 0.5, 0.24, 0.32, 'round'),
  ]
  piece(body, skin, 0, 1.45, 0, 0.16, 0.21, 0.17, 'tube')
  piece(head, skin, 0, 0, 0, 0.34, 0.42, 0.35, 'round')
  piece(head, id === 2 ? '#c2bbb1' : ink, 0, 0.09, 0.036, 0.37, 0.3, 0.36, 'round')
  for (const s of [-1, 1]) {
    piece(head, ink, s * 0.071, 0.01, -0.16, 0.035, 0.034, 0.024, 'round')
    const arm = new Group(),
      leg = new Group()
    arms.push(arm)
    legs.push(leg)
    body.add(arm, leg)
    arm.position.set(s * 0.263, 1.34, 0)
    leg.position.set(s * 0.117, 0.85, 0)
    const forearm = new Group()
    forearms.push(forearm)
    forearm.position.y = -0.286
    arm.add(forearm)
    const sleeve = id === 2 ? white : shirt
    jacket.push(
      piece(arm, sleeve, 0, -0.127, 0, 0.147, 0.346, 0.157, 'tube'),
      piece(forearm, role === 'seller' ? skin : sleeve, 0, -0.098, 0, 0.126, 0.257, 0.136, 'tube'),
    )
    piece(forearm, skin, 0, -0.259, 0, 0.106, 0.148, 0.103, 'round')
    piece(leg, pants, 0, -0.185, 0, 0.21, 0.44, 0.24, 'tube')
    const calf = new Group()
    calf.position.y = -0.39
    leg.add(calf)
    piece(calf, pants, 0, -0.19, 0, 0.18, 0.4, 0.193, 'tube')
    piece(calf, id === 1 ? white : ink, 0, -0.39, -0.042, 0.195, 0.14, 0.32, 'round')
  }
  if (id === 0) {
    // Sujan's teal windbreaker, rolled cuffs, canvas backpack and trainers.
    piece(body, '#183e49', 0, 1.425, 0.06, 0.41, 0.105, 0.31, 'round')
    piece(body, '#cf793d', 0, 1.14, 0.18, 0.365, 0.47, 0.205, 'tube')
    piece(body, '#de914f', 0, 1.345, 0.18, 0.36, 0.15, 0.205, 'round')
    piece(body, '#a4502e', 0, 1.016, 0.27, 0.284, 0.17, 0.085)
    piece(body, '#693d2c', 0, 1.1, 0.314, 0.283, 0.02, 0.014)
    piece(body, '#f4cf95', 0, 1.234, 0.285, 0.075, 0.067, 0.015).rotation.z = 0.785
    piece(body, '#9ab3ad', 0, 1.106, -0.158, 0.014, 0.566, 0.012)
    piece(head, ink, -0.034, 0.167, -0.105, 0.327, 0.165, 0.199, 'round').rotation.z = 0.18
    piece(head, '#a85e40', 0, -0.055, -0.167, 0.05, 0.064, 0.052, 'round')
    piece(head, '#6e3932', 0, -0.112, -0.147, 0.075, 0.012, 0.012)
    for (const [i, s] of [-1, 1].entries()) {
      piece(head, skin, s * 0.168, -0.02, 0, 0.055, 0.09, 0.071, 'round')
      piece(head, ink, s * 0.073, 0.052, -0.153, 0.074, 0.015, 0.018)
      piece(body, '#583e34', s * 0.15, 1.245, -0.12, 0.048, 0.388, 0.043).rotation.z = -s * 0.16
      piece(body, '#583e34', s * 0.178, 1.416, 0, 0.05, 0.055, 0.247)
      piece(forearms[i], '#154456', 0, -0.21, 0, 0.132, 0.056, 0.146, 'tube')
      piece(legs[i].children[1], '#e7e0ce', 0, -0.438, -0.042, 0.194, 0.045, 0.313, 'round')
    }
  }
  if (role) {
    wrist.position.y = -0.259
    forearms[0].add(wrist)
    handoffProps(role === 'seller', body, head, wrist)
    piece(head, '#744733', 0, -0.069, -0.151, 0.064, 0.015, 0.019)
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
  }
  const shadow = new Mesh(
    new CylinderGeometry(0.42, 0.42, 0.01, 20),
    new MeshBasicMaterial({ color: 0x1a1721, transparent: true, opacity: 0.35 }),
  )
  // Reuse the rig for different households. A house keeps its look on return.
  const bun =
    role === 'recipient'
      ? piece(head, ink, 0, 0.173, 0.155, 0.228, 0.217, 0.24, 'round')
      : undefined
  let greeting = 0,
    household = -1
  shadow.scale.z = 0.72
  root.add(shadow)
  return {
    root,
    body,
    shadow,
    dress(unit: number) {
      if (!bun || household === unit) return
      household = unit
      const paints = ['#215e77', '#b04453', '#bd722a', '#3d7463', '#77467e', '#38415b']
      for (const part of jacket) part.material.color.set(paints[unit % paints.length])
      bun.visible = unit % 2 === 1
      body.scale.y = 0.94 + (unit % 7) * 0.017
    },
    pose: (phase: number, walking: boolean, near = false, dt = 0, down = 0, pace = 0) => {
      const run = Math.min(1, Math.max(0, (pace - 2.2) / 3))
      const swing = walking ? Math.sin(phase) * (0.62 + run * 0.19) : 0
      body.position.y = Math.abs(swing) * 0.065
      legs.forEach((leg, i) => {
        leg.rotation.x = i ? swing : -swing
        leg.children[1].rotation.x = walking
          ? Math.min(0, Math.cos(phase) * (i ? 1 : -1)) * 0.55
          : 0
        arms[i].rotation.x = -leg.rotation.x * 0.77
        arms[i].rotation.z = near && i ? 2.45 + 0.23 * Math.sin(phase) : 0
      })
      if (id === 0) {
        body.rotation.x = -run * 0.128
        body.rotation.y = swing * 0.108
        body.position.y += run * 0.057 * Math.abs(swing)
        head.rotation.y = -body.rotation.y
        head.rotation.x = run * 0.08
        forearms.forEach((arm, i) => {
          arms[i].rotation.x -= 0.1 + run * 0.52
          arm.rotation.x = 0.26 + run * 0.94
          legs[i].children[1].rotation.x *= 1 + run
        })
      }
      if (!role) return
      const seller = role === 'seller'
      // Look up from the screen and raise the free hand as the rider arrives.
      greeting += (Number(near) - greeting) * (1 - Math.exp(-dt * 6))
      const wave = greeting * (1 - down)
      const breath = Math.sin(phase * 0.42)
      head.rotation.x = (seller ? -0.05 : -0.49) * (1 - wave) + breath * 0.038
      head.rotation.y = (1 - wave) * (seller ? 0.25 * Math.sin(phase * 0.27) : 0.34)
      arms[1].rotation.set(0.12 + 0.25 * wave, 0, 0.09 + 1.33 * wave + 0.48 * down)
      forearms[1].rotation.set(0.19, 0, (1.21 + 0.35 * Math.sin(phase * 1.65)) * wave)
      const upper = seller ? 0.25 + wave * 0.58 : 0.42 - wave * 0.32
      const reach = seller ? 1.33 + wave * 0.61 : 2.25 - wave * 1.04
      arms[0].rotation.set(upper, seller ? 0 : -0.24, 0)
      forearms[0].rotation.x = reach - upper
      wrist.rotation.x = (seller ? 0.066 * Math.sin(phase) : -0.42) - reach
      wrist.visible = down < 0.2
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
  const hero = id === 0 ? motorbike() : person(id, ink),
    npc = person(
      3,
      ['#39728c', '#ae4a32', '#ac6933', '#226a56'][stop.person.length % 4],
      id === 0 ? 'recipient' : undefined,
    )
  const dispatch = id === 0 ? person(3, '#dc6330', 'seller') : undefined
  const group = new Group()
  if (dispatch) group.add(dispatch.root)
  group.add(hero.root, npc.root)
  const walker = id === 0 ? person(0, ink) : undefined
  if (walker) group.add(walker.root)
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
      ride?: RiderPose,
      onFoot = false,
    ) {
      if (walker && dispatch) {
        hero.root.visible = !onFoot
        walker.root.visible = onFoot
        if (onFoot) {
          npc.root.visible = dispatch.root.visible = false
          walker.root.position.set(x, ground(x, z) + 0.12, z)
          walker.root.rotation.y = angle
          phase += dt * speed * (speed > 3 ? 2.26 : 3.67)
          walker.pose(phase, speed > 0.01, false, dt, 0, speed)
          return
        }
      }
      const h = ground(x, z) + ('update' in hero ? 0.11 : 0.18)
      hero.root.position.set(x, h, z)
      hero.root.rotation.y = angle
      if ('update' in hero) {
        // Tilt with the sampled road grade so both contact patches stay planted.
        const dx = Math.sin(angle) * 0.68,
          dz = Math.cos(angle) * 0.68
        const grade = Math.atan2(ground(x - dx, z - dz) - ground(x + dx, z + dz), 1.36)
        hero.root.rotation.set(grade, angle, 0, 'YXZ')
        hero.update(dt, speed, time, ride)
      } else {
        phase += dt * speed * 2.7
        hero.pose(phase, speed > 0.01)
      }
      if (ride && dispatch) {
        const visible = !!ride.hasGoal && Math.hypot(x - u, z - v) < 110
        dispatch.root.visible = visible && !picked
        npc.root.visible = visible && picked
        if (visible) {
          const customer = picked ? npc : dispatch
          if (picked) npc.dress(ride.variant ?? Math.round(Math.abs(u + v * 7)))
          const down = ride.struckGoal && ride.spill ? collapse(ride.spill.age) : 0
          customer.root.position.set(u, ground(u, v) + 0.15, v)
          customer.body.rotation.x = down * 1.5
          customer.shadow.position.z = 0.78 * down
          customer.shadow.scale.z = 0.72 + 1.85 * down
          if (!down) {
            const turn = Math.atan2(u - x, v - z) - customer.root.rotation.y
            customer.root.rotation.y +=
              Math.atan2(Math.sin(turn), Math.cos(turn)) * (1 - Math.exp(-dt * 8))
          }
          customer.pose(time * 5, false, down === 0 && Math.hypot(x - u, z - v) < 16, dt, down)
          customer.body.position.y = 0.15 * down
        }
        return
      }
      if (dispatch) {
        const dx = (stop.distance - 15) * Math.sin(stop.yaw),
          dz = (stop.distance - 15) * Math.cos(stop.yaw)
        if (!picked) {
          u -= dx
          v -= dz
        }
        dispatch.root.position.set(u + dx, ground(u + dx, v + dz) + 0.18, v + dz)
        dispatch.root.rotation.y = Math.atan2(u + dx - x, v + dz - z)
        dispatch.pose(time * 5, false, !picked && Math.hypot(x - u - dx, z - v - dz) < 8, dt)
        dispatch.root.visible = !picked || Math.hypot(x - u - dx, z - v - dz) > 6
      }
      const dist = Math.hypot(x - u, z - v)
      npc.root.position.set(u, ground(u, v) + 0.18, v)
      npc.root.rotation.y = Math.atan2(u - x, v - z)
      npc.pose(time * 6, false, dist < 8, dt)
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
