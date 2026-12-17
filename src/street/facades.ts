import { CanvasTexture, BufferAttribute, SRGBColorSpace, type BufferGeometry } from 'three'
import { rng, type Batch } from './geometry'

// Every cell depicts a floor-height bay. Other district meshes sample the white
// cell at (0,0), keeping the whole district in a single draw.
const vertexUVs = new WeakMap<Batch, number[]>()
const uv = new WeakMap<Batch, number[]>()
// The first few texels are the untextured white corner of the atlas. One
// reserved UV marks shallow water through batching without an extra buffer.
export function wetUV(b: Batch, count: number) {
  let entries = vertexUVs.get(b)
  if (!entries) vertexUVs.set(b, (entries = []))
  const end = b.positions.length / 3
  for (let i = end - count; i < end; i++) entries.push(i, 32, 0)
}
export function facadeUV(b: Batch, tile: number, reverse = false) {
  let entries = uv.get(b)
  if (!entries) uv.set(b, (entries = []))
  entries.push(b.positions.length / 3 - 4, tile, +reverse)
}
// Lay the shared crown vertices over the denser centre of the leaf atlas.
// The outer ring can show sky through its gaps without adding triangles.
export function crownUV(b: Batch, first: number) {
  let entries = vertexUVs.get(b)
  if (!entries) vertexUVs.set(b, (entries = []))
  entries.push(first, 2900, 4500, first + 1, 5200, 3600)
  for (let i = 0; i < 10; i++) {
    const theta = (i * Math.PI) / 5
    entries.push(first + i + 2, 4096 + 2980 * Math.cos(theta), 4096 + 2980 * Math.sin(theta))
  }
}
// Slice a bay into the front wall, door recess and projecting signs. All use
// the same atlas cell, including its asynchronously typeset Nepali text.
export function facadeSlice(
  b: Batch,
  tile: number,
  left: number,
  top: number,
  right: number,
  bottom: number,
  reverse = false,
) {
  let entries = vertexUVs.get(b)
  if (!entries) vertexUVs.set(b, (entries = []))
  const start = b.positions.length / 3 - 4
  const u = (tile % 8) * 8192 + 256
  const v = (7 - (tile >> 3)) * 8192 + 7936
  const a = u + 32 * (reverse ? 240 - left : left)
  const c = u + 32 * (reverse ? 240 - right : right)
  const low = v - 32 * bottom,
    high = v - 32 * top
  entries.push(start, a, low, start + 1, c, low, start + 2, c, high, start + 3, a, high)
}
// A separate mapping for irregular flat roofs preserves their OSM boundary.
export function roofUV(b: Batch, count: number, tile: number, angle: number) {
  let entries = vertexUVs.get(b)
  if (!entries) vertexUVs.set(b, (entries = []))
  const start = b.positions.length / 3 - count
  let minX = Infinity,
    minZ = Infinity,
    maxX = -Infinity,
    maxZ = -Infinity
  const co = Math.cos(angle),
    si = Math.sin(angle)
  const corners = []
  for (let i = start; i < start + count; i++) {
    const x = b.positions[3 * i],
      z = b.positions[3 * i + 2],
      u = x * co + z * si,
      v = z * co - x * si
    corners.push([u, v])
    minX = Math.min(u, minX)
    maxX = Math.max(u, maxX)
    minZ = Math.min(v, minZ)
    maxZ = Math.max(v, maxZ)
  }
  corners.forEach(([u, v], i) =>
    entries.push(
      start + i,
      (tile % 8) * 8192 + 256 + ((u - minX) * 7680) / Math.max(maxX - minX, 0.01),
      256 + ((v - minZ) * 7680) / Math.max(maxZ - minZ, 0.01),
    ),
  )
}
export function applyFacadeUV(b: Batch, g: BufferGeometry) {
  const entries = uv.get(b) ?? []
  const coords = new Uint16Array((b.positions.length / 3) * 2)
  const span = 8192
  for (let i = 0; i < entries.length; i += 3) {
    const start = entries[i] * 2,
      tile = entries[i + 1],
      u = (tile % 8) * span + 256,
      v = (7 - (tile >> 3)) * span + 256
    const left = entries[i + 2] ? u + 7680 : u,
      right = entries[i + 2] ? u : u + 7680
    coords.set([left, v, right, v, right, v + 7680, left, v + 7680], start)
  }
  const roofs = vertexUVs.get(b) ?? []
  for (let i = 0; i < roofs.length; i += 3) {
    coords[roofs[i] * 2] = roofs[i + 1]
    coords[roofs[i] * 2 + 1] = roofs[i + 2]
  }
  g.setAttribute('uv', new BufferAttribute(coords, 2, true))
  return g
}

// Allocate former campus window variants for street textures. Sharing
// the facade atlas keeps pavements and walls in the same district draw calls.
export const paving = { brick: 40, stone: 41, block: 42 }
export const cartLabel = 43
export const asphalt = 63

export const plaster = ['#b86349', '#f1d8ae', '#9ecbc5', '#e4a991', '#80a0ae', '#f6eddd']
export const shopColors = [
  '#99312b',
  '#196351',
  '#244d81',
  '#925225',
  '#a52736',
  '#285285',
  '#356861',
  '#823a34',
]
const labels = [
  'चिया घर',
  'औषधि पसल',
  'पुस्तक पसल',
  'बेकरी',
  'मःमः घर',
  'कपडा पसल',
  'किराना',
  'खाजा घर',
]
const latin = ['TEA HOUSE', 'PHARMACY', 'BOOKS', 'BAKERY', 'MOMO', 'TEXTILES', 'GROCERY', 'SNACKS']
export function createFacadeAtlas() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 2048
  const c = canvas.getContext('2d')!
  const rect = (x: number, y: number, w: number, h: number, color: string) => {
    c.fillStyle = color
    c.fillRect(x, y, w, h)
  }
  rect(0, 0, 2048, 2048, 'white')
  function cell(i: number) {
    c.setTransform(1, 0, 0, 1, (i % 8) * 256 + 8, Math.floor(i / 8) * 256 + 8)
  }
  const r = rng(5827)
  const shadow = '#1d181654',
    iron = '#292c30',
    sill = '#f3e2ca'
  const fade = (x: number, y: number, w: number, h: number, color: string) => {
    const shade = c.createLinearGradient(0, y, 0, y + h)
    shade.addColorStop(0, color)
    shade.addColorStop(1, 'transparent')
    c.fillStyle = shade
    c.fillRect(x, y, w, h)
  }
  // Reflections share the same horizon across the mullions in one opening.
  // Bake these into the existing atlas so the street needs no glass draw pass.
  function glazing(
    x: number,
    y: number,
    w: number,
    h: number,
    row: number,
    k: number,
    bay: number,
  ) {
    const glass = row === 4
    const room = (row + bay + k) % 4
    const tint = glass ? '#81aec3' : '#8d9faa'
    const light = c.createLinearGradient(0, y, 0, y + h)
    light.addColorStop(0, '#28363b')
    light.addColorStop(0.33, tint)
    light.addColorStop(0.62, glass ? '#4a788a' : '#485863')
    light.addColorStop(1, '#18242c')
    c.fillStyle = light
    c.fillRect(x, y, w, h)
    // Opposite roofs, water tanks, and windows just visible through the glass.
    const edge = y + h * (glass ? 0.55 : 0.48)
    for (let t = 0; t < w;) {
      const width = Math.min(w - t, 17 + r() * 41)
      const top = edge - 26 * r()
      rect(x + t, top, width, y + h - top, '#141e2a65')
      rect(x + t, top, width, 2, '#c5ceca66')
      if (width > 20) {
        rect(x + t + 4, top - 8, 9, 8, '#20242dad')
        rect(x + t + 3, top - 9, 11, 2, '#37414aaa')
        for (let j = 4; j < width - 5; j += 12) rect(x + t + j, top + 10, 6, 8, '#c6b79937')
      }
      t += width
    }
    if ((k === 1 || k === 3) && !glass) {
      const fabric = ['#9b664d', '#b6926a', '#b8a699', '#cb9854'][room]
      const drape = w * (room === 2 ? 1 : 0.29 + room * 0.12)
      const edge = bay % 2 === 0 ? x : x + w - drape
      rect(edge, y + 31, drape, h - 31, fabric)
      for (let t = 1; t < drape - 4; t += 7) {
        rect(edge + t, y + 31, 2, h - 31, '#452e2761')
        rect(edge + t + 3, y + 31, 2, h - 31, '#feeaca58')
      }
      fade(edge, y + 31, drape, h * 0.67, '#21161c94')
    } else if ((glass && room === 1) || (k === 0 && room === 0)) {
      // Half-open blinds with slats lit from above.
      const end = y + h * (0.4 + r() * 0.47)
      for (let t = y + 30; t < end; t += 6) {
        rect(x, t, w, 4, '#aebaba92')
        rect(x, t + 4, w, 2, '#0f233677')
      }
    }
    if (!glass && (k === 2 || k === 0)) {
      for (let t = x + 12; t < x + w - 3; t += 15) rect(t, y + 30, 2, h - 30, '#191a1ce0')
      for (let t = y + 59; t < y + h; t += 28) rect(x, t, w, 2, '#191a1ce0')
    }
    if (glass) {
      rect(x, y, w, h, ['#86b6c429', '#41687525', '#2039533f', '#89a7c02a'][room])
      if (k === 2 || k === 4) {
        rect(x, y + h * 0.72, w, h * 0.28, '#263f54a8')
        rect(x, y + h * 0.72, w, 3, '#bfdaeb73')
      }
    }
    rect(x, y, 4, h, '#07131e87')
    rect(x + w - 2, y, 2, h, '#ccdeeb75')
    rect(x, y + h - 3, w, 3, '#091c2bb0')
    fade(x, y + 32, w, 23, '#10202e9c')
  }
  function louvres(x: number, y: number, w: number, h: number, lacquer: string) {
    rect(x - 1, y + 3, w + 3, h + 2, shadow)
    rect(x, y, w, h, lacquer)
    rect(x, y, 2, h, '#f2be8174')
    for (let j = 5; j < h - 5; j += 7) {
      rect(x + 4, y + j, w - 8, 3, '#26170ed6')
      rect(x + 4, y + j + 3, w - 8, 1, '#ffc38399')
    }
    rect(x, y + h / 2, w, 6, lacquer)
    for (const t of [12, h - 12]) rect(x + 3, y + t, w - 6, 3, '#272323')
  }
  // Damp patches and peeling render at the slab edges. Keep the side seams
  // continuous where adjacent bays share a wall.
  function weathering(brick: boolean) {
    const paint = brick ? '#50281d35' : '#6753402d'
    for (let i = 0; i < 3; i++) {
      const x = r() * 233
      const y = i ? 0 : 218
      const size = (i ? 40 : 20) * r() + 8
      for (let j = 0; j < 14; j++) {
        const length = r() * size
        const dx = r() * 22 - 11
        rect(x + dx, y, 1 + r() * 5, (i ? 1 : -1) * length, '#674e360c')
        rect(x + dx, y + (i ? 1 : -1) * length, 1 + r() * 3, 2, paint)
      }
    }
  }
  for (let row = 0; row < 6; row++)
    for (let k = 0; k < 8; k++) {
      // The remaining cells in row five belong to paving and cart signs.
      if (row === 5 && k < 6) continue
      cell(row * 8 + k)
      c.save()
      c.beginPath()
      c.rect(-8, -8, 256, 256)
      c.clip()
      const brick = row === 0,
        office = row === 4,
        arch = row === 5,
        door = k === 7
      const wood = brick ? '#3d221c' : k === 3 ? '#52403b' : iron,
        trim = brick ? '#704031' : office ? '#a6b7b7' : sill
      rect(-8, -8, 256, 256, plaster[row])
      if (brick) {
        const clay = ['#904833', '#aa543e', '#9c4e36', '#ba6044', '#b5644b', '#c37853']
        rect(-8, -8, 256, 256, '#cc906e')
        for (let i = -1; i < 31; i++) {
          for (let j = -1; j < 11; j++) {
            const x = j * 24 + (i % 2) * 12
            rect(x, i * 8, 23, 7, clay[Math.floor(r() * clay.length)])
            if (r() < 0.36) rect(x + 1, i * 8 + 6, 20 * r(), 1, '#ffcd992d')
          }
          rect(-8, i * 8, 256, 1, '#47211f47')
        }
      }
      if (!office) weathering(brick)
      fade(-8, 0, 256, 54, '#30201c66')
      rect(-8, 219, 256, 29, arch ? sill : brick ? wood : '#49352427')
      rect(-8, 218, 256, 4, '#fff6d977')
      rect(-8, 222, 256, 2, '#32150552')
      if (k === 6 && !arch) {
        c.restore()
        continue
      }
      const w = door ? 106 : office ? 229 : k === 2 ? 96 : k === 5 ? 182 : 146,
        x = 120 - w / 2,
        y = office ? 10 : arch ? 26 : 43,
        h = door ? 232 - y : office ? 212 : 138
      rect(x - 10, y + 13, w + 23, h + 3, shadow)
      rect(x - 9, y - 7, w + 18, h + 15, '#482e224a')
      rect(x - 8, y - 6, w + 16, h + 12, trim)
      c.save()
      if (arch) {
        c.beginPath()
        c.roundRect(x, y, w, h, [w * 0.45, w * 0.45, 0, 0])
        c.clip()
      }
      rect(x, y, w, h, wood)
      if (brick || door) {
        for (let j = 0; j < w; j += 3)
          rect(x + j, y + r() * 25, 1, h - 30, r() < 0.5 ? '#f4be7742' : '#1c0a0c77')
      }
      const cols = door ? 2 : brick ? 3 : k === 5 ? 4 : 2
      for (let j = 0; j < cols; j++) {
        const a = x + 5 + (j * (w - 6)) / cols,
          width = (w - 6) / cols - 4
        if (brick && !door) {
          c.save()
          c.beginPath()
          // Arched timbers and fine woven lattice on Newar windows.
          const radius = k % 2 ? width * 0.48 : 2
          c.roundRect(a, y + 6, width, h - 11, [radius, radius, 0, 0])
          c.strokeStyle = '#a36c48'
          c.lineWidth = 3
          c.stroke()
          c.clip()
          rect(a, y + 6, width, h - 11, '#1b1513')
          if ((k === 1 || k === 4) && j % 2 === 0) fade(a, y + 41, width, 110, '#e09844bf')
          c.strokeStyle = k === 2 ? '#96684b' : '#875739'
          c.lineWidth = 2
          c.beginPath()
          for (let t = -60; t < h + 60; t += 11)
            for (const d of [-1, 1]) {
              c.moveTo(a, y + t)
              c.lineTo(a + width, y + t + d * width)
            }
          c.stroke()
          rect(a, y + 7, 3, h - 12, '#210f0da8')
          rect(a + width - 3, y + 7, 3, h - 12, '#210f0da8')
          c.restore()
        } else if (door && !office) {
          rect(a, y + 6, width, h - 11, '#684032')
          rect(a + 1, y + 7, width - 2, 24, '#221a18')
          for (let j = 0; j < 3; j++)
            rect(a + 3 + (j * (width - 4)) / 3, y + 9, (width - 8) / 3, 20, '#495050')

          for (const t of [y + 42, y + 110]) {
            rect(a + 4, t, width - 8, 60, '#c17e46')
            rect(a + 6, t + 2, width - 12, 56, '#332017')
            rect(a + 9, t + 6, width - 18, 50, '#78432b')
            for (let b = 0; b < width - 20; b += 5)
              rect(a + 10 + b, t + 7, 1, 46, r() < 0.5 ? '#c9926659' : '#46251b77')
            fade(a + 9, t + 6, width - 18, 15, '#24110f88')
          }
          const brass = j === 0 ? a + width - 8 : a + 8
          oval(brass, y + 97, 4, 5, '#cf9951')
          oval(brass, y + 99, 2, 3, '#5e3319')
          rect(brass - 1, y + 98, 2, 14, '#f4c678')
        } else glazing(a, y + 6, width, h - 11, row, k, j)
      }
      rect(x, y + 33, w, 5, wood)
      if (k === 2 || arch || brick) rect(x, y + h * 0.72, w, 4, wood)
      rect(x, y + 33, w, 1, '#ffdcb15c')
      fade(x, y, w, 28, '#15110ee0')
      c.restore()
      rect(x - 14, y - 9, w + 28, 8, trim)
      rect(x - 11, y + h + 3, w + 22, 8, trim)
      rect(x - 11, y + h + 3, w + 22, 2, '#fff3bc6c')
      rect(x - 11, y + h + 10, w + 22, 2, '#271f1e9d')
      fade(x - 11, y + h + 12, w + 22, 25, '#331e1464')
      if ((k === 2 || k === 4) && !office) {
        const size = k === 2 ? 44 : 26
        const lacquer = ['#5e3325', '#405c51', '#513937', '#436359'][row]
        louvres(x - 10 - size, y, size, h, lacquer)
        louvres(x + w + 10, y, size, h, lacquer)
      }
      if (brick) {
        for (const lintel of [y - 9, y + h + 2]) {
          rect(x - 11, lintel, w + 22, 9, '#42251b')
          rect(x - 11, lintel, w + 22, 1, '#bd825d')
          for (let a = x - 8; a < x + w + 9; a += 8) rect(a, lintel + 2, 4, 5, '#925537')
        }
        for (const post of [x - 8, x + w]) {
          rect(post, y, 8, h, '#502d20')
          rect(post + 1, y, 1, h, '#bc7a4d')
          for (const sill of [y, y + h - 12]) rect(post - 2, sill, 12, 10, '#854b2e')
        }
      }
      c.restore()
    }
  function oval(x: number, y: number, w: number, h: number, color: string) {
    c.fillStyle = color
    c.beginPath()
    c.ellipse(x, y, w, h, 0, 0, Math.PI * 2)
    c.fill()
  }
  function foodCounter(x: number, kind: number) {
    rect(x, 89, 73, 126, '#773d27')
    for (let d = 0; d < 73; d += 6) rect(x + d, 89, 1, 126, '#28130d6b')
    fade(x, 88, 73, 38, '#ffe1a763')
    rect(x, 151, 73, 3, '#d59a5a')
    rect(x, 154, 73, 5, '#311911')
    fade(x, 159, 73, 27, '#2c160e99')
    rect(x + 34, 82, 2, 24, iron)
    oval(x + 35, 107, 9, 5, '#ffc476')
    oval(x + 35, 109, 7, 2, '#fff5c0')
    if (x > 120 && kind !== 3) {
      // Hand-lettered board and the day's chalk prices behind the glass.
      rect(x + 5, 115, 62, 34, '#c4985c')
      rect(x + 7, 117, 58, 30, '#1b3231')
      for (let row = 0; row < 4; row++) {
        rect(x + 11, 121 + row * 6, 17 + r() * 17, 2, '#eee6d4c5')
        rect(x + 50, 121 + row * 6, 9, 2, '#efd17bbf')
      }
    } else if (kind === 4) {
      for (let i = 0; i < 4; i++) {
        rect(x + 9, 145 - i * 7, 38, 6, '#a09c96')
        rect(x + 15, 145 - i * 7, 5, 6, '#e3dacc')
      }
      oval(x + 28, 122, 19, 4, '#c6c2ba')
      rect(x + 25, 115, 6, 4, iron)
      rect(x + 51, 133, 9, 18, '#bb3425')
    } else if (kind === 3) {
      for (const y of [132, 151]) {
        rect(x, y - 2, 73, 2, '#eed894')
        for (let j = 0; j < 4; j++) {
          const center = x + 10 + j * 17
          oval(center, y - 6, 7, 5, '#de8c3c')
          rect(center - 3, y - 10, 6, 2, '#ffc17f')
        }
      }
    } else if (kind === 7) {
      for (let j = 0; j < 3; j++) {
        const mid = x + 12 + 24 * j
        oval(mid, 141, 10, 8, '#b0a398')
        rect(mid - 10, 135, 20, 7, '#e5d8bd')
        oval(mid, 135, 10, 3, ['#a4411b', '#bb8629', '#5c6e34'][j])
      }
    } else {
      rect(x + 9, 128, 30, 23, '#252521')
      rect(x + 9, 128, 30, 6, '#c99962')
      for (let j = 0; j < 3; j++) {
        rect(x + 43 + j * 9, 142, 7, 9, '#ffebbf')
        rect(x + 43 + j * 9, 141, 7, 2, '#d3924e')
      }
    }
  }
  // Counter stock, wrapping and the shade under each shelf distinguish the
  // pharmacy, bookseller and provisions shop even before the signs load.
  function shelves(x: number, kind: number) {
    const colors =
      kind === 1
        ? ['#ebe9db', '#c1d2e4', '#acd6ce', '#cde1eb', '#d3c7a7']
        : ['#cc9748', '#af3b26', '#78544c', '#3a7a71', '#eed7a6']
    const pitch = kind === 2 ? 6 : kind === 1 ? 11 : 14
    for (let y = 115; y <= 215; y += 25) {
      rect(x, y, 73, 4, '#997350')
      rect(x, y, 73, 1, '#ebce8c')
      fade(x, y + 4, 73, 9, '#25150f94')
      for (let a = x + 1; a + pitch < x + 73; a += pitch) {
        const h = kind === 1 ? 14 : 10 + r() * 11
        const ink = colors[Math.floor(r() * colors.length)]
        if (kind === 6 && y < 165) {
          rect(a + 1, y - h, pitch - 4, h, ink)
          rect(a + 3, y - h - 4, pitch - 8, 5, ink)
          rect(a + 3, y - h - 5, pitch - 8, 2, '#e2dfcb')
        } else rect(a, y - h, pitch - 1, h, ink)
        const mark = kind === 1 ? '#327c98' : '#ebdfbbab'
        rect(a + 1, y - h + 3, pitch - 3, kind === 2 ? 1 : 4, mark)
        rect(a + pitch - 3, y - h, 2, h, '#1e130d42')
      }
    }
  }
  for (let i = 0; i < 8; i++) {
    cell(48 + i)
    rect(-8, -8, 256, 256, '#977f67')
    rect(8, 62, 224, 168, '#211d1b')
    if (i === 5) {
      // A partially raised corrugated shutter with hanging shawls behind it.
      for (let j = 0; j < 19; j++) {
        const x = 13 + j * 11.3
        rect(
          x,
          119,
          10,
          93 + r() * 13,
          ['#ab3f38', '#b9a375', '#326c72', '#912b41', '#3e6184'][j % 5],
        )
        rect(x + 1, 123, 3, 87, '#ffefd333')
        rect(x + 7, 122, 3, 88, '#1510124d')
        const edge = 193 + (j % 4) * 4
        rect(x, edge, 10, 3, '#f4c987')
        rect(x, edge + 6, 10, 1, '#e8c386')
        for (let k = 0; k < 3; k++) rect(x + k * 3, edge + 8, 1, 4 + r() * 9, '#e6d3ad8f')
      }
      for (let j = 0; j < 10; j++) {
        rect(10, 65 + j * 7, 220, 6, '#637b88')
        rect(10, 65 + j * 7, 220, 2, '#a9bcc2')
        rect(10, 70 + j * 7, 220, 1, '#343f49')
        rect(10, 67 + j * 7, 220, 2, '#81959f')
      }
      for (const x of [12, 217]) rect(x, 63, 11, 77, '#1c191970')
      rect(10, 134, 220, 6, '#303b43')
      rect(106, 131, 26, 4, '#d3d0bc')
      rect(109, 132, 20, 2, '#342922')
      fade(10, 140, 220, 25, '#191210cc')
    } else {
      const cool = i === 1 || i === 2
      rect(12, 72, 216, 23, cool ? '#bbced0' : '#dba25f')
      // A recessed rear wall beyond the entrance and a lit corridor.
      rect(90, 95, 61, 128, cool ? '#49585d' : '#493128')
      rect(103, 110, 34, 76, cool ? '#232f3a' : '#221818')
      fade(90, 95, 61, 93, cool ? '#d8eceb95' : '#ffbb6d78')
      rect(103, 101, 35, 3, '#fffade')
      for (let k = 0; k < 4; k++) {
        rect(90, 185 + k * k * 3, 61, 1 + k * 0.34, '#edd6b444')
      }

      for (let j = 0; j < 3; j++) rect(22 + j * 75, 80, 43, 6, '#fff8e3')
      for (const x of [14, 153]) {
        if (i === 0 || i === 3 || i === 4 || i === 7) {
          foodCounter(x, i)
          continue
        }
        shelves(x, i)
      }
      if (i === 1) {
        rect(110, 123, 18, 52, '#3fba6e')
        rect(93, 140, 52, 18, '#3fba6e')
      }
      const reflection = c.createLinearGradient(0, 75, 0, 222)
      reflection.addColorStop(0, '#bde1ff45')
      reflection.addColorStop(0.5, '#83b0c22b')
      reflection.addColorStop(1, '#161b2708')
      c.fillStyle = reflection
      c.fillRect(11, 68, 218, 158)
      for (const x of [28, 153]) {
        c.fillStyle = '#c0e5ff17'
        c.beginPath()
        c.moveTo(x, 207)
        c.lineTo(x + 38, 89)
        c.lineTo(x + 57, 89)
        c.lineTo(x + 19, 207)
        c.fill()
      }
      for (const x of [13, 156]) {
        rect(x, 178, 70, 2, '#d0b089')
        rect(x + 1, 179, 70, 4, '#1e151477')
      }
      for (const x of [10, 87, 150, 226]) rect(x, 64, 4, 165, '#ccc9b9')
      for (const x of [14, 91, 154, 222]) rect(x, 65, 3, 163, '#17182070')
      rect(140, 139, 4, 35, '#efc477')
      rect(140, 139, 1, 35, '#f9eccc')
      rect(11, 218, 218, 7, '#564637')
    }
    fade(8, 62, 224, 55, '#0f0804b5')
    for (const x of [8, 229]) rect(x, 62, 4, 169, '#251c1a99')
    rect(-8, 230, 256, 18, '#ae9c84')
    rect(-8, 230, 256, 3, sill)
  }
  // An alpha-cut leaf spray. Keep white padding at the texture origin for
  // geometry without UVs. Randomised leaves catch the sun at the crown edges.
  cell(56)
  c.clearRect(0, 0, 240, 240)
  for (let i = 0; i < 88; i++) {
    const r0 = Math.pow(r(), 0.59) * 97,
      t = r() * Math.PI * 2
    const x = 120 + r0 * Math.cos(t),
      y = 120 + r0 * Math.sin(t)
    for (let j = 0; j < 21; j++) {
      const d = r() * 25,
        a = r() * Math.PI * 2
      const value = Math.floor(135 + r() * 120)
      c.fillStyle = 'rgb(' + [value, value, value].join(',') + ')'
      c.beginPath()
      c.ellipse(
        x + Math.cos(a) * d,
        y + Math.sin(a) * d,
        3 + r() * 5,
        1.5 + r() * 2.8,
        a,
        0,
        Math.PI * 2,
      )
      c.fill()
    }
  }
  for (let tile = 57; tile < 64; tile++) {
    cell(tile)
    const base = ['#bcb2a4', '#afa59b', '#99533a', '#365f80', '#374956', '#f8ebe0', '#a44e39'][
      tile - 57
    ]
    rect(-8, -8, 256, 256, base)
    if (tile < 59) {
      for (let i = 0; i < 600; i++)
        rect(r() * 240, r() * 240, r() * 20, r() * 14, r() > 0.5 ? '#4c443610' : '#fff8e314')
      for (let y = 38; y < 240; y += 60) rect(0, y, 240, 1, '#4436264a')
      for (let i = 0; i < 4; i++) {
        fade(0, 0, 240, 18, '#3e332784')
        c.translate(240, 0)
        c.rotate(Math.PI / 2)
      }
    } else if (tile === asphalt) {
      // One traffic lane. Rubber darkens the wheel tracks and dust collects
      // outside them. Broad colour variation comes from the world-space shader.
      const lane = c.createLinearGradient(0, 0, 240, 0)
      const colors = ['#655f59', '#585758', '#4e4d4f', '#5b5959', '#4e4d4f', '#585758', '#655f59']
      for (const [i, offset] of [0, 0.15, 0.29, 0.5, 0.71, 0.85, 1].entries())
        lane.addColorStop(offset, colors[i])
      c.fillStyle = lane
      c.fillRect(-8, -8, 256, 256)
      for (let i = 0; i < 3900; i++) {
        const x = r() * 240
        rect(x, r() * 240, 1 + r() * 2, 1 + r() * 2, r() < 0.5 ? '#211b163b' : '#fff0d321')
      }
    } else if (tile === 59) {
      for (let y = 0; y < 240; y += 15)
        for (let x = 0; x < 240; x += 9) {
          rect(x, y, 8, 14, r() > 0.5 ? '#68302c48' : '#f98d612d')
          rect(x, y, 2, 15, '#61221488')
          rect(x + 3, y, 2, 14, '#ffa78069')
          rect(x, y, 9, 2, '#43271f90')
        }
    } else if (tile === 60) {
      for (let x = 0; x < 240; x += 5) {
        rect(x, 0, 2, 240, '#84b2cd')
        rect(x + 2, 0, 2, 240, '#254763')
      }
    } else if (tile === 61) {
      for (let i = 0; i < 240; i += 12) {
        const line = i % 60 ? '#547797' : '#bacad0'
        rect(i, 0, 1, 240, line)
        rect(0, i, 240, 1, line)
      }
    } else for (let x = 0; x < 240; x += 24) rect(x, 0, 12, 240, '#a9412f')
  }
  for (const tile of Object.values(paving)) {
    cell(tile)
    const brick = tile === paving.brick,
      block = tile === paving.block
    const tones = brick
      ? ['#b2755b', '#ad7056', '#b67f65', '#be8568', '#a76e58']
      : block
        ? ['#aa9483', '#bca28e', '#b29781', '#957f72', '#b49683']
        : ['#97938b', '#8b8985', '#9f9a93', '#909089', '#a7a196']
    const width = brick ? 24 : block ? 30 : 48,
      height = brick ? 12 : block ? 20 : 30
    rect(-8, -8, 256, 256, brick ? '#6f4c3c' : '#67655f')
    c.save()
    c.beginPath()
    c.rect(-8, -8, 256, 256)
    c.clip()
    for (let row = -1; row <= 240 / height; row++) {
      const y = height * row
      for (let col = -1; col <= 240 / width; col++) {
        const x = col * width + (row % 2 ? width / 2 : 0)
        const tone = tones[Math.floor(r() * tones.length)]
        c.beginPath()
        c.roundRect(x + 0.5, y + 0.5, width - 1, height - 1, block ? 3 : 1)
        c.fillStyle = tone
        c.fill()
        rect(x + 2, y + 1, width - 4, 1, '#fff4dc56')
        rect(x + 1, y + 2, 1, height - 4, '#fff4dc36')
        rect(x + 2, y + height - 2, width - 4, 1, '#402d263c')
        for (let k = 0; k < 7; k++)
          rect(
            x + 1 + r() * (width - 4),
            y + 1 + r() * (height - 3),
            r() * 2.1,
            1,
            r() < 0.5 ? '#1b191533' : '#fff9df36',
          )
      }
    }
    c.restore()
  }
  function signs(nepali: boolean) {
    const shopNames = nepali ? ['मःम', 'फलफूल', 'चिया घर'] : ['MOMO', 'FRUIT', 'CHIYA']
    for (let i = 0; i < 3; i++) {
      cell(cartLabel + i)
      rect(-8, -8, 256, 256, ['#992e26', '#11554a', '#265173'][i])
      rect(1, 10, 238, 218, '#f6d7a2')
      rect(4, 18, 232, 202, ['#992e26', '#11554a', '#265173'][i])
      c.textAlign = 'center'
      c.save()
      c.scale(1, 3)
      c.font = 'bold 48px "Noto Sans Devanagari Variable", sans-serif'
      c.fillStyle = '#fff3d8'
      c.fillText(shopNames[i], 120, 57, 206)
      c.restore()
    }
    for (let i = 0; i < 8; i++) {
      cell(48 + i)
      rect(-8, -8, 256, 70, shopColors[i])
      // Keep all lettering within the top 61 px, also used by blade signs.
      const inset = i === 1 || i === 2
      const accent = [
        '#f8bf65',
        '#3cba7c',
        '#9ddbe6',
        '#ffe5ab',
        '#ffb03a',
        '#d3ad6b',
        '#f0b545',
        '#f7d59e',
      ][i]
      if (inset) rect(4, 3, 232, 54, '#f9edd4')
      rect(0, 0, 240, 2, accent)
      rect(0, 56, 240, 4, accent)
      for (const x of [8, 226]) {
        rect(x, 12, 5, 35, accent)
        rect(x, 6, 5, 3, accent)
      }
      fade(0, 0, 240, 10, '#240f0e5c')
      c.textAlign = 'center'
      c.fillStyle = inset ? shopColors[i] : '#fff5de'
      if (nepali) {
        c.font = 'bold 32px "Noto Sans Devanagari Variable", sans-serif'
        c.fillText(labels[i], 120, 36, 199)
        c.fillStyle = inset ? shopColors[i] : accent
        c.font = 'bold 13px sans-serif'
        c.fillText(latin[i], 120, 51, 177)
      } else {
        c.font = 'bold 30px sans-serif'
        c.fillText(latin[i], 120, 40, 200)
      }
    }
  }
  signs(false)
  const map = new CanvasTexture(canvas)
  map.colorSpace = SRGBColorSpace
  map.anisotropy = 4
  if (document.fonts)
    void document.fonts
      .load('bold 32px "Noto Sans Devanagari Variable"', 'नेपाली')
      .then((fonts) => {
        if (fonts.length) {
          signs(true)
          map.needsUpdate = true
        }
      })
      .catch(() => {})
  return map
}
