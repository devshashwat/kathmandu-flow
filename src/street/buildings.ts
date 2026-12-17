import { Batch, local, rng, type Point, type XYZ } from './geometry'
import { facadeSlice, facadeUV, plaster, roofUV, shopColors } from './facades'
import { replacesBuilding } from './landmarks'
import type { Footprint } from './district'
import type { Street } from './landscape'

const roofs = ['#b5a79a', '#bbb3a9', '#bfada1', '#aab5b1', '#889eac', '#c49782']
const tower = [85.3168186, 27.7075063],
  shrine = [85.31531, 27.70781]

// Sample road centrelines into small bins once per district. Shop signs, awnings
// and entries should face real streets instead of appearing on all four walls.
function streetFronts(features: Footprint[], paths: Street[]) {
  const bins = new Map<number, XYZ[]>()
  function segment([x, z]: Point, [u, v]: Point, radius: number) {
    if (
      Math.min(x, u) > 240 ||
      Math.max(x, u) < -240 ||
      Math.min(z, v) > 240 ||
      Math.max(z, v) < -240
    )
      return
    const n = Math.ceil(Math.hypot(u - x, v - z) / 4)
    for (let j = 0; j < n; j++) {
      const px = x + ((u - x) * j) / n,
        pz = z + ((v - z) * j) / n
      const k = Math.floor(px / 24) * 1000 + Math.floor(pz / 24)
      let list = bins.get(k)
      if (!list) bins.set(k, (list = []))
      list.push([px, radius, pz])
    }
  }
  for (const { kind, ring } of features)
    if (kind === 'local' || kind === 'lane')
      for (let i = 1; i < ring.length; i++) segment(ring[i - 1], ring[i], 2)
  for (const path of paths) for (const s of path.segments) segment(s.a, s.b, path.width / 2)
  return (x: number, z: number, dx: number, dz: number) => {
    const key = Math.floor(x / 24) * 1000 + Math.floor(z / 24)
    for (let i = -1; i <= 1; i++)
      for (let j = -1; j <= 1; j++) {
        const list = bins.get(key + i * 1000 + j)
        if (!list) continue
        for (const [u, r, v] of list) {
          const d = (u - x) * dx + (v - z) * dz
          if (d > 0 && d < r + 7 && Math.abs((v - z) * dx - (u - x) * dz) < Math.max(2.6, d * 0.62))
            return true
        }
      }
    return false
  }
}

type At = (d: number, y: number, o: number) => XYZ

// The canvas has a 240 px square for each storey. Extruding just the window
// or shop opening gives jambs, lintels and thresholds real depth at street level.
function opening(
  b: Batch,
  at: At,
  left: number,
  width: number,
  y: number,
  height: number,
  tile: number,
  reverse: boolean,
  inset: number,
  top: number,
  bottom: number,
  depth: number,
  trim: string,
) {
  const p = (x: number, v: number, offset = 0) =>
    at(left + (width * x) / 240, y + height * (1 - v / 240), offset)
  const patch = (x1: number, v1: number, x2: number, v2: number, offset = 0) => {
    b.quad(p(x1, v2, offset), p(x2, v2, offset), p(x2, v1, offset), p(x1, v1, offset), 'white')
    facadeSlice(b, tile, x1, v1, x2, v2, reverse)
  }
  const end = 240 - inset
  patch(0, 0, inset, 240)
  patch(end, 0, 240, 240)
  patch(inset, 0, end, top)
  patch(inset, bottom, end, 240)
  patch(inset, top, end, bottom, depth)
  for (const x of [inset, end])
    b.quad(p(x, bottom), p(x, bottom, depth), p(x, top, depth), p(x, top), trim)
  for (const v of [top, bottom])
    b.quad(p(inset, v), p(end, v), p(end, v, depth), p(inset, v, depth), trim)
}

// Two faces put the shop name in the rider's line of sight from both directions.
function bladeSign(b: Batch, at: At, d: number, base: number, cell: number, winding: number) {
  const hi = base + 0.44
  for (const side of [-1, 1]) {
    const x = d + side * 0.041
    b.quad(at(x, base, 0.14), at(x, base, 1.44), at(x, hi, 1.44), at(x, hi, 0.14), 'white')
    facadeSlice(b, cell, 0, 0, 240, 61, side !== winding)
  }
  for (const z of [0.14, 1.44])
    b.quad(
      at(d - 0.041, base, z),
      at(d + 0.041, base, z),
      at(d + 0.041, hi, z),
      at(d - 0.041, hi, z),
      '#6b5d53',
    )
  for (const y of [base, hi])
    b.quad(
      at(d - 0.041, y, 0),
      at(d + 0.041, y, 0),
      at(d + 0.041, y, 1.44),
      at(d - 0.041, y, 1.44),
      '#584e46',
    )
}

function balcony(
  b: Batch,
  at: At,
  l: number,
  angle: number,
  y: number,
  frame: string,
  detail: boolean,
) {
  const iron = '#383c40'
  const w = Math.min(8, l - 0.48),
    left = (l - w) * 0.5,
    right = left + w
  b.box(...at(l / 2, y, 0.51), w, 0.18, 1.08, frame, angle)
  for (const height of [0.48, 0.92]) {
    b.quad(
      at(left, y + height, 1),
      at(right, y + height, 1),
      at(right, y + height + 0.06, 1),
      at(left, y + height + 0.06, 1),
      iron,
    )
  }
  for (let i = 0, n = Math.ceil(w / (detail ? 0.54 : 1.5)); i <= n; i++) {
    const d = left + (i * w) / n
    b.quad(
      at(d - 0.025, y, 1),
      at(d + 0.025, y, 1),
      at(d + 0.025, y + 0.95, 1),
      at(d - 0.025, y + 0.95, 1),
      iron,
    )
  }
  for (const d of [left, right]) {
    b.quad(at(d, y + 0.92, 0), at(d, y + 0.92, 1), at(d, y + 0.98, 1), at(d, y + 0.98, 0), iron)
  }
}

function rooftop(
  b: Batch,
  x: number,
  z: number,
  angle: number,
  h: number,
  frame: string,
  tint: string,
  clearance: number,
  seed: number,
  detail: boolean,
) {
  const random = rng(seed)
  const co = Math.cos(angle),
    si = Math.sin(angle)
  const at: At = (d, y, o) => [x + d * co - o * si, h + y, z + d * si + o * co]
  const room = clearance > 2.45 && random() < 0.71
  const tank = room ? 2.52 : 0
  if (room) {
    b.box(...at(0, 1.18, 0), 3.32, 2.36, 2.88, tint, angle)
    b.box(...at(0, 2.44, 0), 3.61, 0.16, 3.18, frame, angle)
    b.quad(
      at(-0.4, 0.03, 1.45),
      at(0.46, 0.03, 1.45),
      at(0.46, 2.02, 1.45),
      at(-0.4, 2.02, 1.45),
      '#4a413a',
    )
  }
  const plastic = random() < 0.84 ? '#2d3235' : '#4783a0'
  // Ribbed polyethylene water storage, with a small neck above the domed top.
  if (!detail) {
    b.drum(x, h + tank, z, 0.72, 0.69, 1.34, plastic, 7)
  } else {
    const n = 9
    const tankPoint = (i: number, dy: number, r = 0.72): XYZ => [
      x + r * Math.cos((2 * Math.PI * i) / n),
      h + tank + dy,
      z + r * Math.sin((2 * Math.PI * i) / n),
    ]
    for (let i = 0; i < n; i++) {
      b.quad(
        tankPoint(i, 0),
        tankPoint(i, 1.19),
        tankPoint(i + 1, 1.19),
        tankPoint(i + 1, 0),
        plastic,
      )
      b.quad(
        tankPoint(i, 1.19),
        tankPoint(i, 1.38, 0.4),
        tankPoint(i + 1, 1.38, 0.4),
        tankPoint(i + 1, 1.19),
        plastic,
      )
      for (const y of [0.16, 0.6, 1.03])
        b.quad(
          tankPoint(i, y, 0.74),
          tankPoint(i, y + 0.06, 0.74),
          tankPoint(i + 1, y + 0.06, 0.74),
          tankPoint(i + 1, y, 0.74),
          '#444847',
        )
    }
    b.drum(x, h + tank + 1.38, z, 0.4, 0.4, 0.1, '#1c2225', 9)
  }
  if (clearance > 3.9 && random() < 0.57) {
    b.quad(
      at(-3.4, 0.14, 1.37),
      at(-1.98, 0.14, 1.37),
      at(-1.98, 0.98, -1.37),
      at(-3.4, 0.98, -1.37),
      'white',
    )
    facadeUV(b, 61)
    b.box(...at(-2.69, 0.51, -1.2), 1.36, 0.96, 0.08, '#787977', angle)
  }
  if (detail && clearance > 3.5 && random() < 0.5) {
    for (const x of [-1.7, 1.7]) b.box(...at(x, 0.84, 2.56), 0.06, 1.68, 0.06, '#54453d', angle)
    b.box(...at(0, 1.64, 2.56), 3.4, 0.03, 0.03, '#393936', angle)
    const laundry = ['#a73832', '#e8dac5', '#eeab52', '#61818e', '#ebd7bf']
    for (let i = 0; i < 5; i++) {
      const d = i * 0.62 - 1.51,
        dy = 0.6 + random() * 0.49
      b.quad(
        at(d, dy, 2.68),
        at(d + 0.54, dy, 2.68),
        at(d + 0.54, 1.64, 2.56),
        at(d, 1.64, 2.56),
        laundry[i],
      )
    }
  }
}

function hipRoof(
  b: Batch,
  x: number,
  z: number,
  h: number,
  angle: number,
  width: number,
  depth: number,
  tile: number,
) {
  const co = Math.cos(angle),
    si = Math.sin(angle)
  const at: At = (d, y, o) => [x + d * co - o * si, h + y, z + d * si + o * co]
  const u = width / 2 + 0.55,
    v = depth / 2 + 0.5
  const ridge = Math.max(0.12, u - v * 0.7),
    rise = Math.min(2.9, v * 0.57)
  for (const side of [-1, 1]) {
    const a = at(-u, 0, v * side),
      e = at(u, 0, v * side),
      c = at(ridge * side, rise, 0)
    b.quad(a, e, at(ridge, rise, 0), at(-ridge, rise, 0), 'white')
    facadeUV(b, tile)
    b.quad(at(u * side, 0, -v), at(u * side, 0, v), c, c, 'white')
    facadeUV(b, tile)
    b.box(...at(0, -0.07, v * side), 2 * u, 0.2, 0.15, '#573326', angle)
    b.box(...at(u * side, -0.07, 0), 0.15, 0.2, 2 * v, '#573326', angle)
  }
  b.box(...at(0, rise, 0), ridge * 2 + 0.38, 0.19, 0.21, '#743429', angle)
}

export function buildings(b: Batch, features: Footprint[], origin: Point, paths: Street[] = []) {
  const [tx, tz] = local(tower, origin),
    [sx, sz] = local(shrine, origin)
  const [ax, az] = local([85.3078, 27.7056], origin)
  const [mx, mz] = local([85.3172, 27.7114], origin)
  const [thx, thz] = local([85.3112, 27.7149], origin)
  const [px, pz] = local([85.325, 27.6735], origin)
  // Match the tile decoder's Web Mercator scale. A house keeps its finishes
  // when the camera crosses the threshold for regenerating the district.
  const east = ((origin[0] * 32768) / 360) * 1083.5
  const south = (-Math.asinh(Math.tan((origin[1] * Math.PI) / 180)) / Math.PI) * 16384 * 1077.4
  const facesStreet = streetFronts(features, paths)
  for (const { kind, ring, h: height, paint } of features) {
    if (kind !== 'building' || ring.length < 4) continue
    const n = ring.length - 1
    let x = 0,
      z = 0,
      area = 0,
      long = 0,
      angle = 0
    for (let i = 0; i < n; i++) {
      x += ring[i][0] / n
      z += ring[i][1] / n
      area += ring[i][0] * ring[i + 1][1] - ring[i + 1][0] * ring[i][1]
      const dx = ring[i + 1][0] - ring[i][0],
        dz = ring[i + 1][1] - ring[i][1],
        len = Math.hypot(dx, dz)
      if (len > long) {
        long = len
        angle = Math.atan2(dz, dx)
      }
    }
    if (
      Math.abs(area) < 19 ||
      Math.hypot(x - tx, z - tz) < 6 ||
      Math.hypot(x - sx, z - sz) < 9 ||
      replacesBuilding(x, z, origin)
    )
      continue
    const seed =
      Math.imul(Math.round((east + x) * 10), 73856093) ^
      Math.imul(Math.round((south + z) * 10), 19349663) ^
      paint
    const random = rng(seed),
      dist = Math.hypot(x, z)
    const campus = Math.hypot(x - tx - 19, z - tz) < 22
    const old = Math.hypot((x - ax) * 0.8, z - az) < 486 || Math.hypot(x - px, z - pz) < 470
    const main = Math.hypot((x - mx) * 3, z - mz) < 368
    const market = old || main || Math.hypot(x - thx, z - thz) < 385
    const h = campus ? 11 : height
    const brick = !campus && random() < (old ? 0.69 : market ? 0.28 : 0.19)
    const glass = !brick && h >= 9 && random() < (main ? 0.63 : market ? 0.21 : 0.084)
    const style = campus ? 5 : brick ? 0 : glass ? 4 : 1 + Math.floor(random() * 3)
    const tint = plaster[style],
      frame = brick ? '#593428' : glass ? '#6c797c' : '#f1e3ca'
    const floors = Math.max(1, Math.round(h / 3.25)),
      storey = h / floors
    const deck = !brick && !glass && !campus && random() < 0.73
    const commercial = !campus && h > 5 && random() < (market ? 0.71 : 0.43)
    const variant = Math.floor(random() * 6)
    const side = area > 0 ? 1 : -1
    const depth = Math.abs(area) / (2 * long)
    const pitched =
      dist < 225 &&
      n === 4 &&
      h <= 16 &&
      long < 25 &&
      depth > 3 &&
      random() < (brick ? 0.62 : 0.08) &&
      ring.every(
        ([u, v]) =>
          Math.abs(Math.abs((u - x) * Math.cos(angle) + (v - z) * Math.sin(angle)) - long / 2) <
            0.35 &&
          Math.abs(Math.abs((v - z) * Math.cos(angle) - (u - x) * Math.sin(angle)) - depth / 2) <
            0.35,
      )
    const roof = Math.floor(random() * roofs.length)
    b.polygon(ring, h, dist < 190 ? 'white' : roofs[roof])
    if (dist < 190) roofUV(b, ring.length, roof === 4 && !pitched ? 60 : 57 + (roof % 2), angle)
    if (pitched) hipRoof(b, x, z, h, angle, long, depth, 59)
    let clearance = Infinity
    for (let i = 0; i < n; i++) {
      const [u, v] = ring[i],
        [a, c] = ring[i + 1]
      const l = Math.hypot(a - u, c - v)
      if (l < 0.1) continue
      const cos = (a - u) / l,
        sin = (c - v) / l
      // A positive margin to every wall also excludes concave courtyards.
      clearance = Math.min(clearance, side * ((u - x) * sin - (v - z) * cos))
      const at: At = (d, y, o) => [u + cos * d + side * sin * o, y, v + sin * d - side * cos * o]
      function panel(
        start: number,
        end: number,
        bottom: number,
        top: number,
        o: number,
        col: string,
      ) {
        b.quad(at(start, bottom, o), at(end, bottom, o), at(end, top, o), at(start, top, o), col)
      }
      if (!pitched && dist < 178) {
        panel(0, l, h, h + 0.46, 0, frame)
        if (dist < 100) b.strip(ring[i], ring[i + 1], 0.24, h + 0.46, frame)
      }
      // Back walls outside the camera's roaming radius remain occluded.
      const backFacing = side * (u * sin - v * cos) > 142
      if (dist > 213 || l < 1.6 || backFacing) {
        panel(0, l, 0, h, 0, tint)
        continue
      }
      const front = facesStreet((u + a) / 2, (v + c) / 2, side * sin, -side * cos)
      const roadShop = front && commercial && l > 2.1
      const bays = Math.max(1, Math.round(l / (glass ? 4.1 : 3.3))),
        step = l / bays
      const angle = Math.atan2(sin, cos)
      const detail = dist < 83
      const wall = rng(seed + i * 14761)
      let lastShop = -1
      for (let j = 0; j < floors; j++) {
        const y = j * storey
        for (let k = 0; k < bays; k++) {
          const left = k * step,
            right = left + step
          const blank = !front && wall() < 0.24
          const entrance = j === 0 && front && k === Math.floor(bays / 2)
          const shop = roadShop && j === 0 && (bays < 3 || !entrance)
          let cell = shop
            ? 48 + Math.floor(wall() * 8)
            : style * 8 +
              (entrance ? 7 : blank ? 6 : wall() < 0.75 ? variant : Math.floor(wall() * 6))
          if (shop) {
            if (lastShop === cell) cell = 48 + ((cell - 48 + 3) % 8)
            lastShop = cell
          }
          if (detail && (entrance || shop)) {
            const reveal = shop ? 8 : 67
            const top = shop ? 62 : glass ? 10 : campus ? 26 : 43
            const depth = shop ? -0.38 : -0.23
            opening(
              b,
              at,
              left,
              step,
              y,
              storey,
              cell,
              side > 0,
              reveal,
              top,
              230,
              depth,
              brick ? '#513025' : shop ? '#82725f' : '#bdaa93',
            )
            if (shop && k === 0 && market && (seed + i) % 3 !== 0) {
              const signHeight = Math.max(2.68, storey - 0.41)
              bladeSign(b, at, left + 0.21, signHeight, cell, side)
            }
            if (shop && cell !== 53) {
              // Frames on the near side of the display glazing.
              for (const jamb of [89, 152]) {
                const d = left + ((side > 0 ? 240 - jamb : jamb) * step) / 240
                panel(d - 0.027, d + 0.027, 0.23, storey * 0.73, -0.24, '#baa995')
              }
            }
          } else if (detail && front && brick && j === 1 && step > 2.3) {
            // Boxed Newar timber bay beneath the projecting rain hood.
            const inset = cell === 2 ? 63 : cell === 5 ? 19 : 37
            opening(b, at, left, step, y, storey, cell, side > 0, inset, 33, 193, 0.285, '#563123')
          } else {
            panel(left, right, y, y + storey, 0, 'white')
            facadeUV(b, campus && cell < 46 ? 46 : cell, side > 0)
          }
          if (detail && (entrance || shop)) {
            // A raised stone sill and a shallow step above the storm drain.
            const mid = (left + right) * 0.5
            const w = shop ? step - 0.11 : Math.min(step, 1.55)
            b.box(...at(mid, 0.089, 0.25), w, 0.19, 0.5, '#887c71', angle)
            b.box(...at(mid, 0.19, -0.03), w - 0.06, 0.188, 0.73, '#b3a598', angle)
            if (brick && !shop) {
              for (const s of [-1, 1])
                b.box(
                  ...at(mid + s * w * 0.47, storey * 0.45, 0.046),
                  0.094,
                  storey * 0.9,
                  0.144,
                  '#462a21',
                  angle,
                )
              b.box(...at(mid, storey * 0.897, 0.1), w + 0.19, 0.14, 0.29, '#5b3528', angle)
            }
          }
          if (shop && dist < 122 && cell !== 53 && wall() < 0.67) {
            const high = storey * 0.73
            b.quad(
              at(left, high, 0),
              at(right, high, 0),
              at(right, high - 0.23, 0.92),
              at(left, high - 0.23, 0.92),
              cell === 51 || cell === 48 ? 'white' : shopColors[cell - 48],
            )
            if (cell === 51 || cell === 48) facadeUV(b, 62)
            if (detail && (cell === 54 || cell === 55 || cell === 48)) {
              // Stock stacked along the shutter jamb, clear of the entrance.
              const crate = left + 0.45
              b.box(...at(crate, 0.395, 0.35), 0.58, 0.29, 0.45, '#996239', angle)
              b.box(...at(crate, 0.545, 0.35), 0.54, 0.069, 0.42, '#68823d', angle)
              for (let f = 0; f < 4; f++)
                b.box(
                  ...at(crate - 0.19 + f * 0.124, 0.62, 0.45),
                  0.103,
                  0.116,
                  0.15,
                  f % 2 ? '#db842b' : '#bd5035',
                  angle,
                )
            }
            panel(left, right, high - 0.36, high - 0.23, 0.92, shopColors[cell - 48])
          }
          if (detail && front && j > 0 && !blank && !glass) {
            const half = Math.min(step * 0.405, 1.425),
              mid = left + step * 0.5,
              projection = brick ? 0.58 : 0.34,
              top = y + storey * 0.85
            b.quad(
              at(mid - half, top, 0),
              at(mid + half, top, 0),
              at(mid + half, top, projection),
              at(mid - half, top, projection),
              frame,
            )
            panel(mid - half, mid + half, top - 0.12, top, projection, frame)
          }
        }
        if (dist < 125 && front && j > 0 && l > 4 && deck)
          balcony(b, at, l, angle, y, frame, detail)
        if (campus && front)
          b.box(...at(0, y + storey / 2, 0.19), 0.47, storey, 0.39, '#fff9e4', angle)
      }
    }
    if (!pitched && !campus && dist < 174 && h > 5 && clearance > 1.22 && random() < 0.79)
      rooftop(b, x, z, angle, h, frame, tint, clearance, seed, dist < 76)
  }
  if (Math.hypot(tx, tz) < 440) clockTower(b, tx, tz)
  if (Math.hypot(sx, sz) < 440) temple(b, sx, sz)
}

function clockTower(b: Batch, x: number, z: number) {
  const ivory = '#fff4da',
    trim = '#ddac53',
    shadow = '#4e4442',
    angle = 0.25
  const band = (y: number, w: number, h: number, c: string) => b.box(x, y, z, w, h, w, c, angle)
  band(13, 8.1, 26, ivory)
  band(1.2, 9.6, 2.4, '#ba8a62')
  for (const i of [5, 18.6, 19.3, 25.3, 26, 29.3, 29.8])
    band(i, i === 29.8 ? 11 : i > 24 ? 9.8 : 8.7, 0.38, i === 18.6 || i === 25.3 ? trim : ivory)
  for (let face = 0; face < 4; face++) {
    const a = angle + (face * Math.PI) / 2
    const at = (d: number, y: number, o: number): XYZ => [
      x + Math.cos(a) * d - Math.sin(a) * o,
      y,
      z + Math.sin(a) * d + Math.cos(a) * o,
    ]
    for (const j of [-1, 0, 1]) {
      b.box(...at(j * 1.75, 11.8, 4.09), 0.52, 12, 0.18, trim, a)
      b.box(...at(j * 1.75, 12, 4.22), 0.62, 2.6, 0.1, shadow, a)
    }
    for (const j of [-1.5, -0.5, 0.5, 1.5])
      b.box(...at(j * 2.35, 27.74, 3.5), 0.58, 3.3, 0.58, ivory, a)
    for (const [r, o, c] of [
      [2.55, 4.12, trim],
      [2.1, 4.16, '#2b456d'],
      [1.78, 4.2, ivory],
    ] as const) {
      const pt = (i: number) =>
        at(Math.cos((i * Math.PI) / 12) * r, 22.35 + Math.sin((i * Math.PI) / 12) * r, o)
      for (let i = 0; i < 12; i++) b.quad(pt(i), pt(i + 1), pt(23 - i), pt(24 - i), c)
    }
    for (let j = 0; j < 12; j++)
      b.box(
        ...at(Math.cos((j * Math.PI) / 6) * 1.51, 22.35 + Math.sin((j * Math.PI) / 6) * 1.51, 4.25),
        0.22,
        0.22,
        0.08,
        shadow,
        a,
      )
    b.box(...at(0, 22.97, 4.28), 0.2, 1.35, 0.1, shadow, a)
    b.box(...at(0.47, 22.35, 4.28), 1.1, 0.21, 0.1, shadow, a)
  }
  b.drum(x, 30, z, 4.35, 4.1, 1.5, ivory, 12)
  b.drum(x, 31.5, z, 4.1, 3.4, 1.45, '#e6decb', 12)
  b.drum(x, 32.95, z, 3.4, 1.8, 1.36, '#d1c3b1', 12)
  b.drum(x, 34.31, z, 1.8, 0.5, 0.5, ivory, 12)
  b.drum(x, 34.8, z, 0.56, 0.03, 2.8, trim)
}
function temple(b: Batch, x: number, z: number) {
  for (let i = 0; i < 3; i++) b.box(x, 1 + i * 0.5, z, 15 - i * 2, 1, 15 - i * 2, '#dbcec0')
  b.box(x, 5, z, 8, 5, 8, '#fcefdc')
  for (let j = 0; j < 3; j++) {
    b.drum(x, 7.5 + j * 2.3, z, 8 - j * 1.9, 4 - j * 1.1, 2.3, '#986343', 4, Math.PI / 4)
    b.drum(x, 7.45 + j * 2.3, z, 8.1 - j * 1.9, 8.1 - j * 1.9, 0.21, '#e1b760', 4, Math.PI / 4)
  }
  b.drum(x, 14, z, 1, 0.08, 3, '#dfa337')
}
