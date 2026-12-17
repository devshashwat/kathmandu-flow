import { DataTexture, Group, LinearFilter, Mesh, MeshBasicMaterial, PlaneGeometry } from 'three'
import { Parts } from './motorbike'
import type { Ground } from './relief'

const navy = '#1d3049',
  shirt = '#81bfec',
  leather = '#161f2d',
  vest = '#d6ef34',
  white = '#fffef2',
  silver = '#e5f3fc',
  skin = '#b7744f',
  brass = '#ffc754'

function uniform() {
  const p = new Parts()
  // The officer faces local +Z. The origin of the jacket is the hip joint.
  p.box(navy, [0, 0, 0], [0.411, 0.19, 0.296], 0.074)
  p.box(shirt, [0, 0.298, 0], [0.473, 0.493, 0.303], 0.093)
  p.box(leather, [0, 0.088, 0], [0.432, 0.073, 0.32], 0.03)
  p.box(brass, [0, 0.088, 0.167], [0.088, 0.053, 0.013], 0.005)
  p.box(navy, [-0.225, 0.066, 0], [0.066, 0.141, 0.114], 0.02)
  p.box(leather, [0.216, 0.07, 0], [0.064, 0.13, 0.163], 0.017)
  p.rod(skin, [0, 0.484, 0], [0, 0.609, 0], 0.088)
  p.box(navy, [0, 0.385, 0.154], [0.052, 0.259, 0.018])
  for (const s of [-1, 1]) {
    p.rod('#d3e6fa', [0.094 * s, 0.523, 0.058], [0.033 * s, 0.434, 0.159], 0.036, 0.013)
    p.box(navy, [0.186 * s, 0.537, 0], [0.116, 0.026, 0.125], 0.008)
    p.box(brass, [0.21 * s, 0.554, 0], [0.012, 0.006, 0.111])
    p.box(vest, [0.14 * s, 0.299, 0.142], [0.192, 0.334, 0.067], 0.016)
    p.rod(vest, [0.157 * s, 0.403, 0.155], [0.157 * s, 0.511, 0.058], 0.072, 0.043)
    p.box(silver, [0.142 * s, 0.374, 0.177], [0.044, 0.174, 0.012])
    for (const y of [0.175, 0.258]) p.box(silver, [0.14 * s, y, 0.177], [0.193, 0.039, 0.014])
  }
  // Shoulder radio, badge and white traffic-police gloves.
  p.box(leather, [-0.156, 0.362, 0.2], [0.091, 0.134, 0.043], 0.012)
  p.rod(leather, [-0.184, 0.41, 0.202], [-0.2, 0.533, 0.18], 0.008)
  for (let i = 0; i < 3; i++)
    p.box('#697687', [-0.156, 0.35 + i * 0.019, 0.225], [0.061, 0.008, 0.007])
  p.box('#9d2125', [-0.155, 0.314, 0.224], [0.024, 0.012, 0.006])
  p.box(navy, [0.137, 0.334, 0.184], [0.141, 0.055, 0.013], 0.003)
  p.box(white, [0.137, 0.334, 0.193], [0.108, 0.012, 0.003])
  p.oval(brass, [0.093, 0.405, 0.191], [0.049, 0.057, 0.015])
  return p.mesh()
}

function peakedCap() {
  const p = new Parts()
  p.oval(skin, [0, 0, 0], [0.315, 0.381, 0.322])
  p.oval('#24232a', [0, 0.048, -0.055], [0.329, 0.332, 0.273])
  for (const s of [-1, 1]) {
    p.oval(skin, [s * 0.154, 0, 0], [0.052, 0.085, 0.068])
    p.oval('#281d19', [s * 0.062, 0.01, 0.146], [0.029, 0.027, 0.019])
    p.rod('#35251f', [s * 0.032, 0.039, 0.151], [s * 0.094, 0.051, 0.126], 0.011, 0.007)
    p.rod('#2a2022', [s * 0.004, -0.057, 0.152], [s * 0.066, -0.074, 0.127], 0.018, 0.013)
  }
  p.oval('#c58460', [0, -0.028, 0.151], [0.052, 0.055, 0.046])
  p.rod('#743d36', [-0.032, -0.094, 0.133], [0.032, -0.094, 0.133], 0.006)
  p.rod(navy, [0, 0.082, 0], [0, 0.15, 0], 0.17, 0.181)
  p.oval(leather, [0, 0.093, 0.126], [0.344, 0.032, 0.25], 0.14)
  p.rod(white, [0, 0.137, 0], [0, 0.209, 0.022], 0.18, 0.219)
  p.oval(white, [0, 0.208, 0.022], [0.438, 0.079, 0.438])
  p.oval(navy, [0, 0.153, 0.204], [0.09, 0.098, 0.031])
  p.oval(brass, [0, 0.157, 0.218], [0.064, 0.076, 0.02])
  p.oval('#b42539', [0, 0.157, 0.23], [0.029, 0.038, 0.008])
  return p.mesh()
}

function hand(stop: boolean) {
  const p = new Parts()
  if (stop) {
    p.box(white, [0, 0.053, 0], [0.127, 0.129, 0.064], 0.03)
    for (let i = 0; i < 4; i++) {
      const x = i - 1.5
      p.rod(white, [0.031 * x, 0.09, 0], [0.039 * x, 0.222 - 0.022 * Math.abs(x), 0], 0.017, 0.014)
    }
    p.rod(white, [0.038, 0.031, 0], [0.108, 0.117, 0.011], 0.026, 0.018)
  } else {
    // Portable breathalyser, blue display and replaceable white mouthpiece.
    p.oval(white, [0, 0.046, 0], [0.137, 0.119, 0.132])
    p.box('#283447', [0, 0.139, 0.041], [0.123, 0.235, 0.083], 0.02)
    p.box('#83e6ff', [0, 0.187, 0.087], [0.086, 0.064, 0.009])
    p.oval('#e14833', [0, 0.124, 0.089], [0.035, 0.035, 0.01])
    p.rod(white, [0, 0.233, 0.043], [0, 0.294, 0.043], 0.024)
    p.rod(white, [-0.117, 0.294, 0.1], [0.071, 0.294, 0.019], 0.016)
    p.rod(white, [-0.061, 0.058, 0.027], [-0.023, 0.094, 0.08], 0.022)
  }
  return p.mesh()
}

function limbs(side: number) {
  const thigh = new Parts(),
    shin = new Parts(),
    shoe = new Parts(),
    arm = new Parts(),
    sleeve = new Parts()
  thigh.rod(navy, [0, 0, 0], [0, -0.416, 0], 0.111, 0.087)
  shin.oval(navy, [0, 0, 0], [0.178, 0.18, 0.183])
  shin.rod(navy, [0, 0, 0], [0, -0.416, 0], 0.091, 0.076)
  shoe.box(leather, [0, -0.03, 0.047], [0.162, 0.104, 0.298], 0.045)
  shoe.box('#292932', [0, -0.077, 0.047], [0.17, 0.03, 0.303], 0.012)
  arm.oval(shirt, [0, 0, 0], [0.176, 0.177, 0.179])
  arm.rod(shirt, [0, 0, 0], [0, -0.303, 0], 0.084, 0.066)
  arm.rod(navy, [0, -0.101, 0], [0, -0.176, 0], 0.084, 0.082)
  arm.box('#df3b45', [0, -0.136, 0.082], [0.055, 0.045, 0.009])
  sleeve.oval(shirt, [0, 0, 0], [0.137, 0.142, 0.136])
  sleeve.rod(shirt, [0, 0, 0], [0, -0.193, 0], 0.067, 0.06)
  sleeve.rod(white, [0, -0.179, 0], [0, -0.274, 0], 0.069, 0.05)
  const upper = arm.mesh(),
    lower = sleeve.mesh(),
    wrist = hand(side < 0)
  upper.position.set(side * 0.261, 0.464, 0)
  lower.position.y = -0.303
  wrist.position.y = -0.274
  upper.add(lower)
  lower.add(wrist)
  const hip = thigh.mesh(),
    knee = shin.mesh(),
    boot = shoe.mesh()
  hip.position.x = side * 0.115
  knee.position.y = boot.position.y = -0.416
  hip.add(knee)
  knee.add(boot)
  return { side, upper, lower, wrist, hip, knee, boot }
}

function shadow() {
  const pixels = new Uint8Array(32 * 32 * 4)
  for (let i = 0; i < 1024; i++) {
    const r = Math.hypot((i % 32) - 15.5, Math.floor(i / 32) - 15.5) / 16
    pixels[4 * i + 3] = Math.round(133 * Math.max(0, 1 - r * r) ** 2)
  }
  const texture = new DataTexture(pixels, 32, 32)
  texture.magFilter = LinearFilter
  texture.needsUpdate = true
  const mesh = new Mesh(
    new PlaneGeometry(1.04, 1.44),
    new MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false }),
  )
  mesh.rotation.x = -Math.PI / 2
  mesh.position.y = 0.069
  return mesh
}

function smooth(n: number) {
  const t = Math.min(1, Math.max(n, 0))
  return t * t * (3 - 2 * t)
}

export function trafficStop(blocked?: (x: number, z: number) => boolean, side = 1) {
  const group = new Group(),
    chest = uniform(),
    head = peakedCap(),
    shade = shadow()
  const pair = [limbs(-1), limbs(1)]
  head.position.y = 0.715
  chest.add(head)
  group.add(chest, shade)
  for (const leg of pair) {
    group.add(leg.hip)
    chest.add(leg.upper)
  }
  // An impact can leave the bike facing a wall. Prefer a clear approach
  // beside the rider and switch to a flank when that route is obstructed.
  function approach(x: number, z: number, yaw: number) {
    for (const offset of [0.16, -0.16, 0.56, -0.56, 0.97, -0.97, 1.34, -1.34, 1.72, -1.72]) {
      const a = yaw + offset * side
      const dx = Math.sin(a),
        dz = Math.cos(a)
      let d = 2.46
      while (d < 7.9 && !blocked?.(x - dx * d, z - dz * d)) d += 0.3
      if (d >= 7.9) return a
    }
    return yaw + side * 1.36
  }
  let direction: number | undefined
  return {
    group,
    update(x: number, z: number, yaw: number, ground: Ground, age: number) {
      direction ??= approach(x, z, yaw)
      // Brisk four strides, easing into a planted stance before the test.
      const t = Math.max(0, age - 0.19)
      const brake = smooth((t - 2.1) / 0.78)
      const u = Math.min(0.78, Math.max(0, t - 2.1)) / 0.78
      const travel = 2.12 * (Math.min(2.1, t) + 0.78 * (u - u ** 3 + 0.5 * u ** 4))
      const distance = 2.46 + 2.12 * 2.49 - travel
      const px = x - Math.sin(direction) * distance,
        pz = z - Math.cos(direction) * distance
      group.visible = age >= 0.19
      group.position.set(px, ground(px, pz) + 0.137, pz)
      group.rotation.y = direction
      const walk = 1 - brake,
        phase = travel / 1.32
      const sway = Math.sin(phase * 2 * Math.PI) * walk
      const hipHeight = 0.911 - 0.068 * Math.cos(2 * Math.PI * phase) ** 2 * walk
      const halt = smooth((age - 1.5) / 0.68)
      const check = smooth((age - 2.64) / 0.68)
      chest.position.set(0, hipHeight, 0)
      chest.rotation.set(0.05 * walk, 0.083 * sway, -0.032 * sway)
      head.rotation.set(
        0.1 + 0.13 * brake + 0.065 * Math.sin(age * 6) * check,
        -0.085 * sway + 0.139 * check,
        0,
      )
      for (const { side: s, hip, knee, boot, upper, lower, wrist } of pair) {
        // Keep the shoe planted over each stance half-cycle. Solve two
        // equal-length links from the hip to the lifting ankle.
        const f = (phase + (s > 0 ? 0.5 : 0)) % 1
        const swing = Math.max(0, 2 * f - 1)
        const along = (0.33 - 1.32 * f + 1.32 * smooth(swing)) * walk + s * 0.043 * brake
        const lift = 0.112 * Math.sin(Math.PI * swing) * walk
        const h = hipHeight - 0.092 - lift
        const bend = Math.acos(Math.min(1, Math.hypot(h, along) / 0.832))
        hip.position.y = hipHeight
        hip.rotation.x = -Math.atan2(along, h) - bend
        knee.rotation.x = 2 * bend
        boot.rotation.x = -hip.rotation.x - knee.rotation.x + 0.087 * lift
        const stop = s < 0,
          raised = stop ? halt : check
        upper.rotation.x = (0.89 * along - 0.085) * (1 - raised) - (stop ? 1.3 : 0.57) * raised
        upper.rotation.z = s * (0.132 + 0.31 * raised)
        lower.rotation.x = -0.37 - (stop ? 1.18 : 1.28) * raised
        wrist.rotation.x =
          -Math.PI - upper.rotation.x - lower.rotation.x + (stop ? 3.14 : 3.28) * raised
      }
    },
    dispose() {
      group.removeFromParent()
      shade.material.map?.dispose()
      group.traverse((child) => {
        if (child instanceof Mesh) {
          child.geometry.dispose()
          child.material.dispose()
        }
      })
    },
  }
}
