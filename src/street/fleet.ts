import { Batch, type XYZ } from './geometry'

// Model dimensions are in metres. +X is ahead, -Z is the passenger side.
const glass = '#263944'
const tyre = '#242328'
const chrome = '#b0b6b4'

// Vertical rings let a wheel read as round without a separate mesh or material.
function wheel(b: Batch, x: number, z: number, radius: number, thickness: number) {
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
  // The inset hub is double sided and visible through both sides of a bike.
  const hub = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => point(i, 0.57, z === 0 ? z : face))
  for (let i = 1; i < 9; i += 2) b.quad(hub[0], hub[i], hub[i + 1], hub[i + 2], chrome)
}

type Section = [height: number, rear: number, front: number, halfWidth: number]

function shell(b: Batch, lower: Section, upper: Section, color: string) {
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

function hatchback(color: string, taxi = false, tall = false) {
  const b = new Batch()
  const shoulder: Section = [0.88, -1.92, 1.88, 0.84]
  const roof: Section = [tall ? 1.58 : 1.44, tall ? -1.64 : -1.48, tall ? 0.56 : 0.44, 0.7]
  shell(b, [0.18, -1.86, 1.89, 0.8], shoulder, color)
  shell(b, [0.882, -1.84, 1.18, 0.82], roof, glass)
  shell(b, roof, [roof[0] + 0.09, roof[1] + 0.08, roof[2] - 0.06, 0.65], color)
  b.box(1.895, 0.51, 0, 0.05, 0.27, 0.92, tyre)
  b.box(-1.916, 0.58, 0, 0.04, 0.17, 0.43, taxi ? tyre : '#962d25')
  if (taxi) {
    b.box(1.51, 0.89, 0, 0.71, 0.03, 1.43, '#302f32')
    b.box(-0.43, 1.61, 0, 0.24, 0.16, 0.58, '#f4bc3e')
  }
  for (const side of [-1, 1]) {
    const at = (x: number, top: boolean): XYZ => [
      x,
      top ? roof[0] + 0.005 : 0.88,
      side * (top ? 0.706 : 0.825),
    ]
    for (const [x, t, w] of [
      [-1.84, roof[1], 0.2],
      [-0.48, -0.47, 0.1],
      [1.07, roof[2] - 0.1, 0.1],
    ]) {
      b.quad(at(x, false), at(x + w, false), at(t + w, true), at(t, true), color)
    }
    if (tall) b.box(-0.56, roof[0] + 0.112, side * 0.53, 1.75, 0.065, 0.055, tyre)
    b.box(0.88, 0.96, side * 0.88, 0.14, 0.12, 0.21, color)
    b.box(1.89, 0.73, side * 0.6, 0.06, 0.15, 0.36, '#fff4d5')
    b.box(-1.912, 0.74, side * 0.66, 0.055, 0.24, 0.29, '#b5251f')
    for (const axle of [-1.25, 1.29]) wheel(b, axle, side * 0.75, 0.334, 0.2)
  }
  return b.geometry()
}

function bus(color: string) {
  const b = new Batch()
  b.box(0, 0.875, 0, 8.81, 1.15, 2.43, color)
  b.box(0, 2.12, 0, 8.77, 1.34, 2.42, glass)
  b.box(0, 2.87, 0, 8.8, 0.16, 2.45, color)
  b.box(-0.94, 3.04, 0, 2.5, 0.19, 1.5, '#d5d2c9')
  for (let i = 0; i < 6; i++) b.box(-1.9 + i * 0.19, 3.14, 0, 0.09, 0.02, 1.25, '#737d83')
  b.box(0, 2.5, 0, 8.8, 0.058, 2.45, tyre)
  b.box(4.408, 0.81, 0, 0.058, 0.24, 1.84, tyre)
  b.box(4.39, 2.67, 0, 0.04, 0.25, 2.36, tyre)
  for (const side of [-1, 1]) {
    const z = side * 1.224
    for (const y of [0.56, 0.75, 1.07]) {
      const h = y === 1.07 ? 0.19 : 0.045
      b.quad([-4.36, y - h, z], [4.36, y - h, z], [4.36, y + h, z], [-4.36, y + h, z], '#f9f6eb')
    }
    for (let i = -3; i <= 3; i++) {
      const x = i * 1.15
      b.quad(
        [x - 0.043, 1.45, z],
        [x + 0.043, 1.45, z],
        [x + 0.043, 2.79, z],
        [x - 0.043, 2.79, z],
        tyre,
      )
    }
    b.box(4.4, 2.28, side * 1.39, 0.14, 0.4, 0.17, tyre)
    b.box(4.32, 2.51, side * 1.31, 0.31, 0.065, 0.26, tyre)
    b.box(4.416, 0.69, side * 0.93, 0.04, 0.21, 0.32, '#ffecc7')
    b.box(-4.42, 0.86, side * 1.05, 0.04, 0.48, 0.2, '#ac2018')
    for (const x of [-2.65, 2.68]) wheel(b, x, side * 1.12, 0.55, 0.27)
  }
  for (const x of [-1.7, 3.87]) {
    b.box(x, 1.43, -1.246, 0.91, 2.15, 0.042, glass)
    b.box(x, 1.43, -1.274, 0.058, 2.15, 0.025, tyre)
  }
  return b.geometry()
}

// A Safa Tempo has two wheels under the rear bench and a single front wheel.
function tempo() {
  const b = new Batch()
  const white = '#f1efde'
  b.box(0, 0.79, 0, 3.03, 0.92, 1.46, white)
  b.box(0, 1.09, 0, 3.05, 0.14, 1.48, '#39885f')
  shell(b, [1.25, -1.52, 1.52, 0.73], [2.02, -1.52, 1.29, 0.73], glass)
  b.box(-0.1, 2.08, 0, 2.89, 0.13, 1.52, white)
  b.box(-1.529, 1.17, 0, 0.038, 1.56, 0.78, tyre)
  b.box(1.516, 0.51, 0, 0.055, 0.24, 1.45, '#284f4f')
  for (const side of [-1, 1]) {
    b.box(1.525, 0.81, side * 0.52, 0.05, 0.18, 0.24, '#f8ebc0')
    for (const x of [-1.41, -0.54, 0.37]) b.box(x, 1.63, side * 0.728, 0.16, 0.78, 0.036, white)
    wheel(b, -0.91, side * 0.67, 0.31, 0.18)
  }
  wheel(b, 1.22, 0, 0.34, 0.17)
  return b.geometry()
}

function motorbike(jacket: string) {
  const b = new Batch()
  for (const x of [-0.69, 0.69]) wheel(b, x, 0, 0.315, 0.154)
  b.box(-0.02, 0.52, 0, 1.05, 0.41, 0.37, '#424346')
  b.box(-0.34, 0.76, 0, 0.91, 0.15, 0.38, tyre)
  b.box(0.23, 0.8, 0, 0.41, 0.25, 0.42, '#aa3421')
  b.box(0.65, 0.68, 0, 0.14, 0.61, 0.16, chrome)
  b.box(0.66, 1, 0, 0.2, 0.22, 0.26, '#fff2c3')
  b.box(-0.8, 0.76, 0, 0.08, 0.1, 0.22, '#c83226')
  shell(b, [0.82, -0.33, 0.04, 0.2], [1.37, -0.15, 0.2, 0.24], jacket)
  for (const side of [-1, 1]) {
    b.box(0, 0.82, side * 0.22, 0.52, 0.19, 0.16, tyre)
    b.box(-0.14, 0.58, side * 0.22, 0.17, 0.44, 0.16, tyre)
    b.box(0.25, 1.18, side * 0.246, 0.54, 0.15, 0.13, jacket)
  }
  b.drum(0.11, 1.36, 0, 0.16, 0.205, 0.24, tyre, 8)
  b.drum(0.11, 1.6, 0, 0.205, 0.096, 0.105, tyre, 8)
  b.box(0.289, 1.52, 0, 0.06, 0.13, 0.26, '#6a7a84')
  return b.geometry()
}

export function fleet() {
  return [
    hatchback('#f6f3e8', true),
    ...['#ac392e', '#efeee9', '#597897', '#444e59', '#c6ccce'].map((color, i) =>
      hatchback(color, false, i === 2 || i === 4),
    ),
    bus('#69ad3f'),
    bus('#337b96'),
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
