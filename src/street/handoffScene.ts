import {
  CanvasTexture,
  DoubleSide,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  Float32BufferAttribute,
  SRGBColorSpace,
} from 'three'
import { Batch, type XYZ } from './geometry'

const gold = '#e1a24b',
  iron = '#2c3034',
  wood = '#573227',
  steel = '#c6ccc9'
const cream = '#ffedbf',
  tile = '#a64932',
  shade = '#30221f'

// Local +Z faces the street. The front step is at z=0 in this batch.
// Keep the entire frontage in two draws, including its individual nameplate.
function eatery(b: Batch, paint: string) {
  b.box(0, -0.105, -0.98, 3.87, 0.5, 1.9, '#a79e8e')
  b.box(0, 1.35, -1.79, 3.78, 2.6, 0.34, '#7b4227')
  b.box(0, 1.43, -1.6, 3.41, 1.9, 0.08, '#cf803e')
  b.box(0, 2.25, -1.54, 3.44, 0.48, 0.14, '#9f522b')
  for (const s of [-1, 1]) {
    b.box(s * 1.82, 1.34, -1.12, 0.18, 2.6, 1.55, paint)
    b.box(s * 1.81, 1.45, -0.34, 0.08, 2.2, 0.05, gold)
    b.box(s * 1.81, 0.33, -0.34, 0.23, 0.54, 0.14, iron)
    // Hanging copper shades over the serving hatch.
    b.drum(s * 0.95, 2.31, -0.84, 0.015, 0.015, 0.24, iron)
    b.drum(s * 0.95, 2.18, -0.84, 0.2, 0.055, 0.16, '#8b4528')
    b.drum(s * 0.95, 2.14, -0.84, 0.15, 0.17, 0.05, '#fff6cd')
  }
  // Back-bar shelving with chutney jars and steel dishes.
  for (const y of [1.17, 1.64]) {
    b.box(0, y, -1.4, 3.4, 0.07, 0.3, wood)
    for (let i = -5; i <= 5; i++) {
      const x = i * 0.288
      const c = i % 2 === 0 ? '#d64b28' : '#e9ba57'
      if (i < 1) {
        b.drum(x, y + 0.04, -1.38, 0.086, 0.086, 0.23, c, 7)
        b.drum(x, y + 0.27, -1.38, 0.09, 0.085, 0.05, cream, 7)
      } else {
        for (let j = 0; j < 3; j++)
          b.drum(x, y + 0.04 + j * 0.04, -1.38, 0.089, 0.13, 0.053, steel, 7)
      }
    }
  }
  b.box(-0.37, 0.58, -0.79, 2.7, 0.88, 0.62, paint)
  b.box(-0.37, 1.05, -0.79, 2.81, 0.09, 0.76, steel)
  for (const y of [0.25, 0.92]) b.box(-0.37, y, -0.48, 2.69, 0.04, 0.03, gold)
  for (let i = -4; i < 6; i++) b.box(-0.5 + i * 0.26, 0.59, -0.479, 0.036, 0.63, 0.05, wood)
  // Stack of steamers, a waiting takeaway bag and a plate of folded momo.
  for (let i = 0; i < 3; i++) {
    b.drum(-1.17, 1.09 + i * 0.169, -0.8, 0.26, 0.26, 0.166, steel, 14)
    b.drum(-1.17, 1.23 + i * 0.169, -0.8, 0.27, 0.27, 0.029, '#757c81', 14)
    b.box(-1.17, 1.21 + i * 0.169, -0.8, 0.68, 0.039, 0.064, iron)
  }
  b.drum(-1.17, 1.6, -0.8, 0.264, 0.072, 0.095, steel, 14)
  b.drum(-1.17, 1.695, -0.8, 0.059, 0.041, 0.043, iron)
  b.drum(-0.32, 1.09, -0.7, 0.23, 0.27, 0.05, '#f8eee0', 12)
  for (let i = 0; i < 7; i++) {
    const a = (i * 2 * Math.PI) / 7
    b.drum(
      -0.32 + 0.177 * Math.sin(a),
      1.14,
      -0.7 + 0.177 * Math.cos(a),
      0.073,
      0.025,
      0.09,
      cream,
      6,
    )
  }
  b.drum(-0.32, 1.14, -0.7, 0.074, 0.083, 0.063, '#cf4622')
  b.box(0.57, 1.32, -0.8, 0.41, 0.45, 0.26, '#d9af72')
  b.box(0.57, 1.47, -0.8, 0.42, 0.05, 0.28, '#b9834d')
  b.box(0.57, 1.32, -0.668, 0.13, 0.15, 0.01, paint)
  // Name board and projecting striped cloth on its sloped frame.
  b.box(0, 2.97, -1.11, 3.85, 0.84, 1.53, wood)
  for (let i = 0; i < 16; i++) {
    const x = (i - 8) * 0.24
    const stripe = i % 2 === 0 ? paint : cream
    b.quad(
      [x, 2.62, -0.63],
      [x, 2.4, -0.02],
      [x + 0.24, 2.4, -0.02],
      [x + 0.24, 2.62, -0.63],
      stripe,
    )
    b.box(x + 0.12, 2.33, -0.02, 0.24, 0.14, 0.035, stripe)
  }
}

function marigolds(b: Batch, x: number, z: number) {
  b.drum(x, 0.12, z, 0.135, 0.22, 0.33, '#b95736')
  b.drum(x, 0.42, z, 0.236, 0.236, 0.056, '#d67b52')
  b.drum(x, 0.47, z, 0.2, 0.19, 0.014, shade)
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4
    const leaf = (s: number, h: number): XYZ => [
      x + Math.sin(a + s) * 0.205,
      h,
      z + Math.cos(a + s) * 0.205,
    ]
    b.quad(
      [x, 0.47, z],
      leaf(-0.29, 0.66),
      leaf(0, 0.8),
      leaf(0.29, 0.66),
      i % 2 ? '#497444' : '#2e5534',
    )
    b.drum(
      x + 0.13 * Math.sin(a),
      0.48,
      z + 0.13 * Math.cos(a),
      0.034,
      0.06,
      0.31 + (i % 3) * 0.07,
      '#42653b',
      5,
    )
    b.drum(
      x + 0.13 * Math.sin(a),
      0.78 + (i % 3) * 0.07,
      z + 0.13 * Math.cos(a),
      0.085,
      0.051,
      0.094,
      i % 3 ? gold : '#e96024',
      6,
    )
  }
}

function house(b: Batch, paint: string, v: number) {
  const plaster = ['#f4d69a', '#c2cfc5', '#e2a370', '#f0e2c1'][v]
  const brass = '#be8a4b'
  b.box(0, -0.14, -0.97, 3.88, 0.52, 1.93, '#918477')
  b.box(0, 0.175, -1.06, 2.3, 0.14, 1.57, '#b9a697')
  b.box(0, 0.3, -1.22, 2.3, 0.14, 1.25, '#d4c4ad')
  b.box(0, 1.52, -1.6, 3.85, 2.9, 0.71, plaster)
  b.box(0, 1.53, -1.18, 2.26, 2.46, 0.18, wood)
  for (const s of [-1, 1]) {
    b.box(1.53 * s, 1.44, -1.03, 0.8, 2.79, 0.85, tile)
    for (let i = 0; i < 16; i++) {
      const y = 0.28 + i * 0.148
      b.box(1.53 * s, y, -0.602, 0.8, 0.014, 0.01, '#d39977')
      b.box((1.41 + (i % 2) * 0.22) * s, y + 0.074, -0.601, 0.015, 0.145, 0.01, '#d39977')
    }
    b.box(1.53 * s, 0.21, -1.04, 0.83, 0.25, 1, wood)
    b.box(1.53 * s, 2.6, -1.04, 0.83, 0.21, 1, wood)
    b.box(0.533 * s, 1.435, -1.055, 1.05, 2.18, 0.135, paint)
    // Metalwork, fluted rails, brass handles and transom.
    for (let i = 0; i < 6; i++) {
      const x = (0.103 + i * 0.17) * s
      b.box(x, 1.46, -0.98, 0.027, 2.08, 0.045, iron)
      b.drum(x, 2.53, -1.03, 0.024, 0.024, 0.205, brass, 5)
    }
    for (const y of [0.43, 1.41, 2.43]) b.box(s * 0.537, y, -0.946, 1.045, 0.084, 0.049, brass)
    b.box(0.124 * s, 1.26, -0.895, 0.04, 0.29, 0.055, gold)
    for (const y of [0.94, 1.92]) {
      b.quad(
        [s * 0.53, y + 0.31, -0.931],
        [s * 0.84, y, -0.931],
        [s * 0.53, y - 0.31, -0.931],
        [s * 0.22, y, -0.931],
        brass,
      )
      b.box(s * 0.53, y, -0.927, 0.21, 0.21, 0.03, paint)
    }
    // Frosted porch lanterns and bracket.
    b.box(1.53 * s, 2.14, -0.5, 0.055, 0.14, 0.26, iron)
    b.drum(1.53 * s, 1.94, -0.36, 0.098, 0.145, 0.29, '#fff1a5', 6)
    b.drum(1.53 * s, 2.23, -0.36, 0.18, 0.025, 0.13, iron, 6)
    b.drum(1.53 * s, 1.89, -0.36, 0.045, 0.122, 0.056, iron, 6)
    marigolds(b, s * 1.51, -0.287)
  }
  b.box(0, 2.772, -1.07, 3.9, 0.13, 1.75, wood)
  for (let i = 0; i < 32; i++) {
    const x = (i - 16) * 0.12
    b.quad(
      [x, 3.24, -1.83],
      [x, 2.83, -0.124],
      [x + 0.12, 2.83, -0.124],
      [x + 0.12, 3.24, -1.83],
      i % 3 ? tile : '#b85c42',
    )
    b.box(x + 0.06, 2.804, -0.15, 0.079, 0.07, 0.083, tile)
  }
  for (const s of [-1, 1]) {
    const x = s * 1.919
    b.quad([x, 2.83, -1.83], [x, 3.24, -1.83], [x, 2.83, -0.124], [x, 2.83, -0.124], wood)
  }
  b.box(0, 2.46, -1.074, 0.16, 0.088, 0.18, gold)
  b.box(-1.52, 1.37, -0.6, 0.61, 0.34, 0.089, iron)
  b.box(1.52, 1.3, -0.5, 0.12, 0.18, 0.11, wood)
  b.box(1.52, 1.31, -0.437, 0.058, 0.065, 0.03, cream)
}

export function handoffScene(
  kind: 'pickup' | 'drop',
  depth: number,
  label: string,
  variant: number,
) {
  const group = new Group()
  const pickup = kind === 'pickup'
  const v = Math.abs(Math.trunc(variant)) % 4
  const paint = (
    pickup
      ? ['#a82320', '#115957', '#8b3531', '#1a4974']
      : ['#274941', '#354659', '#743928', '#483838']
  )[v]
  const b = new Batch()
  if (pickup) eatery(b, paint)
  else house(b, paint, v)
  // Bridge deep setbacks with a short run of stone flags to the footpath.
  const setback = Math.max(0.8, depth - 1.65)
  const n = Math.floor((setback - 0.68) / 0.55)
  for (let i = 0; i < n; i++)
    for (const side of [-1, 1]) {
      b.box(
        side * 0.43,
        -0.144,
        0.55 * i + 0.255,
        0.845,
        0.36,
        0.535,
        (i + (side > 0 ? 1 : 0)) % 2 ? '#ab9c84' : '#b8ad96',
      )
    }
  const geometry = b.geometry()
  const material = new MeshLambertMaterial({ vertexColors: true, side: DoubleSide })
  const frontage = new Mesh(geometry, material)
  const sign = document.createElement('canvas')
  sign.width = pickup ? 1024 : 256
  sign.height = pickup ? 208 : 128
  const ctx = sign.getContext('2d')!
  ctx.fillStyle = pickup ? paint : '#193a65'
  ctx.fillRect(0, 0, sign.width, sign.height)
  ctx.strokeStyle = pickup ? gold : '#fff8e6'
  ctx.lineWidth = 5
  ctx.strokeRect(8, 8, sign.width - 16, sign.height - 16)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = pickup ? 'bold 123px sans-serif' : 'bold 61px sans-serif'
  ctx.fillStyle = '#fff8e6'
  ctx.fillText(
    pickup ? label.toUpperCase() : label,
    sign.width / 2,
    sign.height * 0.54,
    sign.width - 54,
  )
  const map = new CanvasTexture(sign)
  map.colorSpace = SRGBColorSpace
  map.anisotropy = 4
  // Repeat on the returns so the sign can be read while approaching from either side.
  const signs = new Batch()
  if (pickup) {
    signs.quad(
      [-1.9, 2.596, -0.334],
      [1.9, 2.596, -0.334],
      [1.9, 3.356, -0.334],
      [-1.9, 3.356, -0.334],
      'white',
    )
    for (const side of [-1, 1]) {
      const x = side * 1.934
      const z = -1.11 + side * 0.74
      const far = -1.11 - side * 0.74
      signs.quad([x, 2.767, z], [x, 2.767, far], [x, 3.185, far], [x, 3.185, z], 'white')
    }
  } else {
    signs.quad(
      [-1.81, 1.225, -0.545],
      [-1.23, 1.225, -0.545],
      [-1.23, 1.515, -0.545],
      [-1.81, 1.515, -0.545],
      'white',
    )
  }
  const panels = signs.geometry()
  const uv = [0, 0, 1, 0, 1, 1, 0, 1]
  panels.setAttribute('uv', new Float32BufferAttribute(pickup ? [...uv, ...uv, ...uv] : uv, 2))
  const plate = new Mesh(panels, new MeshBasicMaterial({ map }))
  frontage.position.z = plate.position.z = -setback
  group.add(frontage, plate)
  return {
    group,
    dispose() {
      group.removeFromParent()
      geometry.dispose()
      material.dispose()
      plate.geometry.dispose()
      plate.material.dispose()
      map.dispose()
    },
  }
}
