import { Vehicle, decal } from './fleetFinish'
export { fleetMaterial } from './fleetFinish'
import type { XYZ } from './geometry'

// Model dimensions are in metres. +X is ahead, -Z is the passenger side.
const tyre = '#242328'
const chrome = '#b0b6b4'

// Vertical rings let a wheel read as round without a separate mesh or material.
function wheel(b: Vehicle, x: number, z: number, radius: number, thickness: number) {
  const sides = 10
  const face = z + (Math.sign(z) || 1) * thickness * 0.5
  const back = 2 * z - face
  const point = (i: number, r: number, depth: number): XYZ => {
    const a = ((i + 0.5) * Math.PI * 2) / sides
    return [x + radius * Math.cos(a) * r, radius * (1 + Math.sin(a) * r), depth]
  }
  for (let i = 0; i < sides; i++) {
    b.quad(point(i, 1, face), point(i, 1, back), point(i + 1, 1, back), point(i + 1, 1, face), tyre)
    for (const depth of z === 0 ? [face, back] : [face]) {
      b.quad(
        point(i, 1, depth),
        point(i, 0.57, depth),
        point(i + 1, 0.57, depth),
        point(i + 1, 1, depth),
        tyre,
      )
    }
  }
  // A narrow lip hides the square edge of the rocker where it meets the tyre.
  if (z !== 0) {
    const inset = face - Math.sign(z) * 0.014
    for (let i = -1; i < 5; i++) {
      b.quad(
        point(i, 0.985, inset),
        point(i, 1.098, inset),
        point(i + 1, 1.098, inset),
        point(i + 1, 0.985, inset),
        '#29282a',
      )
    }
  }
  const r = radius * 0.587
  for (const d of z === 0 ? [-1, 1] : [Math.sign(z)]) {
    const a = z + d * (thickness * 0.5 - 0.012)
    b.panel(
      [x - r, radius - r, a],
      [x + r, radius - r, a],
      [x + r, radius + r, a],
      [x - r, radius + r, a],
      decal.alloy,
    )
  }
}

type Section = [height: number, rear: number, front: number, halfWidth: number]

function shell(b: Vehicle, lower: Section, upper: Section, color: string) {
  const corners = ([h, rear, front, w]: Section): XYZ[] => [
    [rear, h, -w],
    [rear, h, w],
    [front, h, w],
    [front, h, -w],
  ]
  const bottom = corners(lower)
  const top = corners(upper)
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    b.quad(bottom[i], bottom[j], top[j], top[i], color)
  }
  b.quad(top[0], top[1], top[2], top[3], color)
}

// Bevel the four corners of each body section. Stack sections for the
// rocker panels, wheel arches, bonnet, raked glasshouse and roof crown.
function band(
  b: Vehicle,
  lower: Section,
  upper: Section,
  color: string,
  windows = false,
  cap = false,
) {
  const ring = ([y, r, f, w]: Section): XYZ[] => [
    [r, y, -w + 0.15],
    [r, y, w - 0.15],
    [r + 0.15, y, w],
    [f - 0.15, y, w],
    [f, y, w - 0.15],
    [f, y, -w + 0.15],
    [f - 0.15, y, -w],
    [r + 0.15, y, -w],
  ]
  const lo = ring(lower),
    hi = ring(upper)
  for (let i = 0; i < 8; i++) {
    const j = (i + 1) % 8
    if (windows && i % 2 === 0) {
      const tile = i === 0 ? decal.hatch : i === 4 ? decal.windshield : decal.pane
      b.panel(lo[i], lo[j], hi[j], hi[i], tile)
    } else b.quad(lo[i], lo[j], hi[j], hi[i], color)
  }
  if (cap) {
    b.quad(hi[0], hi[1], hi[2], hi[7], color)
    b.quad(hi[7], hi[2], hi[3], hi[6], color)
    b.quad(hi[6], hi[3], hi[4], hi[5], color)
  }
}

// Short bonnet and raised cabin on the local microvans, with sliding doors.
function hatchback(color: string, taxi = false, tall = false, van = false) {
  const b = new Vehicle()
  const h = van ? 1.93 : tall ? 1.6 : 1.43
  const rear = van ? -2.1 : -1.9,
    front = -rear
  const belt = van ? 1.01 : 0.9
  const top: Section = [
    h,
    van ? -2 : tall ? -1.68 : -1.54,
    van ? 1.42 : tall ? 0.59 : 0.43,
    van ? 0.79 : 0.692,
  ]
  const side = van ? 0.856 : 0.831
  const base: Section = [0.24, rear + 0.09, front - 0.1, side - 0.045]
  const skirt: Section = [0.44, rear, front, side]
  const edge: Section = [belt - 0.12, rear + 0.015, front - 0.025, side]
  const shoulder: Section = [belt, rear + 0.06, front - (van ? 0.065 : 0.15), side - 0.03]
  band(b, base, skirt, tall || taxi ? tyre : color)
  band(b, skirt, edge, color)
  band(b, edge, shoulder, color, false, true)
  const glasshouse: Section = [belt + 0.004, rear + 0.075, van ? 1.955 : 1.105, side - 0.038]
  band(b, glasshouse, top, color, true)
  band(b, top, [h + 0.074, top[1] + 0.065, top[2] - 0.07, top[3] - 0.042], color, false, true)
  const boot = rear - 0.01
  const plate = van || taxi ? decal.public : decal.private
  b.box(0, 0.206, 0, front * 1.81, 0.13, side * 1.76, tyre)
  b.box(boot, 0.39, 0, 0.048, 0.105, 1.39, tyre)
  b.box(boot - 0.009, belt - 0.315, 0, 0.052, 0.23, 0.52, '#3f4245')
  b.badge(boot - 0.039, belt - 0.315, 0, 0.47, 0.203, plate)
  b.box(boot, belt - 0.172, 0, 0.042, 0.037, 0.62, chrome)
  b.box(boot + 0.03, belt - 0.104, 0, 0.028, 0.07, 0.103, chrome)
  b.box(boot, 0.247, -0.52, 0.085, 0.063, 0.089, chrome)
  b.box(top[1] + 0.031, h + 0.021, 0, 0.213, 0.047, top[3] * 1.94, color)
  b.box(top[1] - 0.08, h + 0.02, 0, 0.017, 0.037, 0.47, '#cd1919')
  b.box(front - 0.004, 0.37, 0, 0.07, 0.09, side * 1.83, tyre)
  b.badge(front + 0.008, belt - 0.216, 0, 0.8, 0.182, decal.grille)
  b.badge(front + 0.037, 0.424, 0, 0.438, 0.178, plate)
  if (taxi) {
    b.box(1.41, belt + 0.013, 0, 0.65, 0.022, 1.301, '#26242a')
    b.box(-0.416, h + 0.154, 0, 0.282, 0.158, 0.472, '#ffbd21')
    for (const d of [-1, 1])
      b.badge(-0.416 + d * 0.144, h + 0.154, 0, 0.465, 0.15, decal.taxi, 'white', d)
  }
  for (const s of [-1, 1]) {
    const z = s * (side + 0.005)
    // A,B and C pillars, and a separate rear window on the microvan.
    const pillars = [
      [glasshouse[1] + 0.14, top[1] + 0.14, 0.135],
      [-0.4, -0.43, 0.093],
      [glasshouse[2] - 0.245, top[2] - 0.229, 0.098],
    ]
    if (van) pillars.push([0.74, 0.73, 0.12], [-1.18, -1.21, 0.06])
    for (const [a, t, w] of pillars) {
      const low = s * (glasshouse[3] + 0.006),
        high = s * (top[3] + 0.006)
      b.quad(
        [a, belt, low],
        [a + w, belt, low],
        [t + w, h, high],
        [t, h, high],
        w > 0.095 ? color : tyre,
      )
    }
    if (tall && !van) b.box(-0.54, h + 0.105, s * 0.505, 1.84, 0.065, 0.052, tyre)
    b.box(van ? 1.75 : 0.9, belt + 0.097, z, 0.136, 0.13, 0.256, color)
    b.box(van ? 1.678 : 0.829, belt + 0.095, z + s * 0.03, 0.022, 0.093, 0.16, '#99acb4')
    // Narrow side strips, door seams and pull handles.
    for (const a of van ? [-1.17, 0.75] : [-0.395, 0.765]) {
      b.quad(
        [a, 0.403, z],
        [a + 0.012, 0.403, z],
        [a + 0.014, belt - 0.119, z],
        [a, belt - 0.119, z],
        '#49494a',
      )
      b.box(a + (van ? 0.126 : -0.104), belt - 0.179, z, 0.15, 0.035, 0.033, chrome)
    }
    b.quad(
      [rear + 0.13, 0.466, z],
      [front - 0.13, 0.466, z],
      [front - 0.13, 0.533, z],
      [rear + 0.13, 0.533, z],
      van ? '#258094' : '#3a3c3d',
    )
    b.box(front - 0.033, belt - 0.193, s * 0.566, 0.081, 0.184, 0.338, '#c1bda8')
    b.badge(front + 0.012, belt - 0.193, s * 0.566, 0.345, 0.17, decal.headlight)
    b.box(front + 0.012, 0.37, s * 0.591, 0.043, 0.075, 0.123, '#eadbb3')
    b.box(boot + 0.022, belt - 0.221, s * 0.589, 0.084, 0.211, 0.317, '#951e24')
    b.badge(boot - 0.027, belt - 0.222, s * 0.589, 0.312, 0.183, decal.tail)
    b.box(rear + 0.14, belt - 0.212, s * (side - 0.033), 0.15, 0.189, 0.057, '#a31d21')
    for (const axle of [-1, 1])
      wheel(b, axle * (van ? 1.34 : 1.212), s * (side - 0.05), tall ? 0.349 : 0.318, 0.2)
  }
  return b.geometry()
}

function bus(color: string) {
  const b = new Vehicle()
  const roof: Section = [2.78, -4.36, 4.235, 1.199]
  const lower: Section = [1.46, -4.416, 4.42, 1.211]
  band(b, [0.3, -4.38, 4.38, 1.18], [0.61, -4.421, 4.431, 1.215], tyre)
  band(b, [0.61, -4.421, 4.431, 1.215], lower, color)
  band(b, lower, roof, tyre, true)
  band(b, roof, [2.96, -4.266, 4.171, 1.12], color, false, true)
  b.box(-0.92, 3.04, 0, 2.51, 0.194, 1.51, '#d5d2c9')
  for (let i = 0; i < 6; i++) b.box(-1.9 + i * 0.19, 3.14, 0, 0.09, 0.025, 1.25, '#737d83')
  b.box(4.296, 2.6, 0, 0.052, 0.256, 2.03, tyre)
  b.badge(4.33, 2.6, 0, 1.21, 0.246, decal.route)
  b.badge(4.442, 0.934, 0, 1.61, 0.388, decal.grille)
  b.badge(4.44, 0.602, 0, 0.53, 0.217, decal.public)
  b.badge(-4.44, 0.767, 0, 0.53, 0.217, decal.public)
  b.badge(-4.44, 1.224, 0, 1.544, 0.308, decal.rear)
  b.box(-4.422, 0.399, 0, 0.075, 0.156, 2.26, '#3f4446')
  for (const s of [-1, 1]) {
    const z = s * 1.222
    // Side glazing and livery follow the distinctive swoop of Kathmandu buses.
    const livery = color === '#22844b' ? decal.bus : decal.express
    b.panel([-4.26, 0.611, z], [4.26, 0.611, z], [4.26, 1.46, z], [-4.26, 1.46, z], livery)
    for (let i = 0; i < 7; i++) {
      const a = -4.201 + i * 1.18
      b.panel(
        [a, 1.496, z],
        [a + 1.103, 1.496, z],
        [a + 1.103, 2.709, z],
        [a, 2.709, z],
        decal.pane,
      )
    }
    b.box(0, 2.456, z, 8.449, 0.062, 0.041, tyre)
    b.box(4.4, 2.28, s * 1.39, 0.14, 0.4, 0.17, tyre)
    b.box(4.32, 2.51, s * 1.31, 0.31, 0.065, 0.27, tyre)
    b.box(4.319, 2.26, s * 1.39, 0.03, 0.32, 0.123, '#99acbb')
    b.badge(4.451, 0.802, s * 0.972, 0.307, 0.209, decal.headlight)
    b.box(-4.424, 0.86, s * 0.958, 0.04, 0.482, 0.225, '#ac2018')
    b.badge(-4.451, 0.942, s * 0.958, 0.217, 0.22, decal.tail)
    b.box(-4.443, 0.777, s * 0.958, 0.024, 0.056, 0.209, '#ffb945')
    for (const x of [-2.65, 2.68]) wheel(b, x, s * 1.114, 0.525, 0.29)
  }
  for (const x of [-1.478, 3.578]) {
    b.box(x, 1.43, -1.246, 0.91, 2.15, 0.042, tyre)
    for (const s of [-1, 1]) {
      const a = x + 0.22 * s
      b.panel(
        [a - 0.177, 0.69, -1.269],
        [a + 0.177, 0.69, -1.269],
        [a + 0.177, 2.367, -1.269],
        [a - 0.177, 2.367, -1.269],
        decal.pane,
      )
    }
    b.box(x, 0.392, -1.274, 0.916, 0.095, 0.095, chrome)
  }
  return b.geometry()
}

// The Safa Tempo has a single exposed wheel ahead of the passenger cabin.
function tempo() {
  const b = new Vehicle()
  const white = '#f4efde',
    stripe = '#22734e'
  b.box(-0.186, 0.838, 0, 2.63, 0.908, 1.46, white)
  b.box(-0.266, 0.338, 0, 2.381, 0.145, 1.315, tyre)
  b.box(-0.18, 1.061, 0, 2.66, 0.132, 1.48, stripe)
  band(b, [1.29, -1.502, 1.135, 0.73], [2.011, -1.502, 0.727, 0.717], white, true)
  b.box(-0.373, 2.073, 0, 2.33, 0.126, 1.52, white)
  b.box(-1.529, 1.17, 0, 0.038, 1.56, 0.807, tyre)
  b.box(-1.55, 0.421, 0, 0.229, 0.084, 0.768, '#686968')
  b.badge(-1.556, 0.687, 0, 0.415, 0.198, decal.electric)
  b.badge(1.152, 1.066, 0, 0.401, 0.165, decal.electric)
  b.box(1.161, 0.789, 0, 0.11, 0.145, 1.37, '#378359')
  b.box(1.241, 0.687, 0, 0.636, 0.074, 0.27, stripe)
  b.box(1.149, 0.537, 0, 0.076, 0.395, 0.214, tyre)
  for (const s of [-1, 1]) {
    b.box(1.211, 0.801, s * 0.514, 0.094, 0.194, 0.21, tyre)
    b.badge(1.263, 0.808, s * 0.514, 0.179, 0.155, decal.headlight)
    b.box(-1.507, 0.824, s * 0.566, 0.067, 0.17, 0.192, '#af251e')
    for (const x of [-1.406, -0.573, 0.239]) b.box(x, 1.647, s * 0.723, 0.118, 0.729, 0.044, white)
    b.quad(
      [0.891, 1.29, s * 0.736],
      [0.998, 1.29, s * 0.736],
      [0.594, 2.011, s * 0.727],
      [0.482, 2.011, s * 0.727],
      white,
    )
    b.box(0.631, 1.478, s * 0.778, 0.12, 0.116, 0.149, tyre)
    b.box(-0.627, 0.545, s * 0.704, 1.668, 0.083, 0.088, '#707980')
    wheel(b, -0.912, s * 0.687, 0.315, 0.175)
  }
  wheel(b, 1.221, 0, 0.326, 0.176)
  return b.geometry()
}

function motorbike(jacket: string) {
  const b = new Vehicle()
  for (const x of [-0.69, 0.69]) wheel(b, x, 0, 0.315, 0.154)
  b.box(-0.02, 0.52, 0, 1.05, 0.41, 0.37, '#424346')
  b.box(-0.34, 0.76, 0, 0.91, 0.15, 0.38, tyre)
  b.box(0.23, 0.8, 0, 0.41, 0.25, 0.42, '#aa3421')
  b.box(0.65, 0.68, 0, 0.14, 0.61, 0.16, chrome)
  b.box(0.66, 1, 0, 0.2, 0.22, 0.26, '#fff2c3')
  b.box(-0.8, 0.76, 0, 0.08, 0.1, 0.22, '#c83226')
  b.badge(-0.823, 0.755, 0, 0.175, 0.087, decal.tail)
  b.badge(-0.844, 0.648, 0, 0.253, 0.113, decal.private)
  b.box(-0.818, 0.645, 0, 0.045, 0.132, 0.265, tyre)
  b.box(-0.359, 0.326, 0.211, 0.627, 0.116, 0.109, chrome)
  b.box(0.326, 1.079, 0, 0.105, 0.085, 0.664, tyre)
  shell(b, [0.82, -0.33, 0.04, 0.2], [1.37, -0.15, 0.2, 0.24], jacket)
  for (const side of [-1, 1]) {
    b.box(0.36, 1.19, side * 0.307, 0.024, 0.21, 0.024, chrome)
    b.box(0.36, 1.31, side * 0.324, 0.049, 0.076, 0.133, tyre)
    b.box(0.331, 1.31, side * 0.324, 0.016, 0.058, 0.102, '#8b9caa')
    b.box(0, 0.82, side * 0.22, 0.52, 0.19, 0.16, tyre)
    b.box(-0.14, 0.58, side * 0.22, 0.17, 0.44, 0.16, tyre)
    b.box(-0.081, 0.37, side * 0.239, 0.274, 0.109, 0.129, '#53443c')
    b.box(0.25, 1.18, side * 0.246, 0.54, 0.15, 0.13, jacket)
  }
  b.drum(0.11, 1.36, 0, 0.16, 0.205, 0.24, tyre, 8)
  b.drum(0.11, 1.6, 0, 0.205, 0.096, 0.105, tyre, 8)
  b.box(0.289, 1.52, 0, 0.06, 0.13, 0.26, '#6a7a84')
  b.drum(0.11, 1.58, 0, 0.212, 0.21, 0.034, '#d96235', 8)
  return b.geometry()
}

export function fleet() {
  return [
    hatchback('#f6f3e8', true),
    ...['#ac392e', '#efeee9', '#597897', '#444e59', '#c6ccce'].map((color, i) =>
      hatchback(color, false, i === 2 || i === 4, i === 4),
    ),
    bus('#22844b'),
    bus('#237da0'),
    motorbike('#354d68'),
    motorbike('#853e3b'),
    tempo(),
  ]
}

// The assignment controls volume and speed. Vehicle mix is illustrative.
export function chooseVehicle(random: () => number, gap: number, lane: number) {
  const kind = random()
  if (kind < 0.1 && gap >= 14 && lane === 0) return random() < 0.65 ? 6 : 7
  if (kind < 0.45) return random() < 0.5 ? 8 : 9
  if (kind < 0.52) return 10
  return Math.floor(random() * 6)
}
