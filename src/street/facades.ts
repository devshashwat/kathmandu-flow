import { CanvasTexture, BufferAttribute, SRGBColorSpace, type BufferGeometry } from 'three'
import { rng, type Batch } from './geometry'

// Every cell depicts a floor-height bay. Other district meshes sample the white
// cell at (0,0), keeping the whole district in a single draw.
const vertexUVs = new WeakMap<Batch, number[]>()
const uv = new WeakMap<Batch, number[]>()
export function facadeUV(b: Batch, tile: number, reverse = false) {
  let entries = uv.get(b)
  if (!entries) uv.set(b, (entries = []))
  entries.push(b.positions.length / 3 - 4, tile, +reverse)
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
const labels = ['चिया घर', 'औषधि', 'BOOKS', 'BAKERY', 'मःम', 'पसल', 'किराना', 'खाजा घर']
const latin = ['TEA HOUSE', 'PHARMACY', 'BOOKS', 'BAKERY', 'MOMO', 'STORE', 'GROCERY', 'CAFE']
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
  for (let row = 0; row < 6; row++)
    for (let k = 0; k < 8; k++) {
      cell(row * 8 + k)
      const brick = row === 0,
        office = row === 4,
        arch = row === 5,
        door = k === 7
      const wood = brick ? '#482a20' : k === 3 ? '#493531' : iron,
        trim = brick ? '#704031' : sill
      rect(-8, -8, 256, 256, plaster[row])
      if (brick)
        for (let i = -1; i < 31; i++)
          for (let j = -1; j < 11; j++) {
            const x = j * 24 + (i % 2) * 12
            rect(x, i * 8, 24, 1, '#f2b28c88')
            rect(x, i * 8, 1, 8, '#efc49a77')
            rect(x + 1, i * 8 + 1, 23, 7, r() < 0.5 ? '#80332350' : '#ffb48425')
          }
      for (let j = 0; j < 36; j++) fade(r() * 240, r() * 235, 1 + r() * 6, r() * 75, '#594b3913')
      fade(-8, 0, 256, 46, '#36231554')
      rect(-8, 219, 256, 21, arch ? sill : brick ? wood : '#49352427')
      rect(-8, 219, 256, 3, '#fff6d977')
      if (k === 6 && !arch) continue
      const w = door ? 106 : office ? 229 : k === 2 ? 96 : k === 5 ? 182 : 146,
        x = 120 - w / 2,
        y = office ? 10 : arch ? 26 : 43,
        h = door ? 232 - y : office ? 212 : 138
      rect(x - 10, y + 13, w + 23, h + 3, shadow)
      rect(x - 8, y - 6, w + 16, h + 12, trim)
      c.save()
      if (arch) {
        c.beginPath()
        c.roundRect(x, y, w, h, [w * 0.45, w * 0.45, 0, 0])
        c.clip()
      }
      rect(x, y, w, h, wood)
      const cols = door ? 2 : brick ? 3 : k === 5 ? 4 : 2
      for (let j = 0; j < cols; j++) {
        const a = x + 5 + (j * (w - 6)) / cols,
          width = (w - 6) / cols - 4
        rect(
          a,
          y + 6,
          width,
          h - 11,
          door && !office
            ? '#664035'
            : brick
              ? '#211918'
              : k === 1
                ? '#bd8652'
                : office
                  ? '#425f71'
                  : '#3e4549',
        )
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
          c.strokeStyle = '#835039'
          c.lineWidth = 2
          c.beginPath()
          for (let t = -60; t < h + 60; t += 11)
            for (const d of [-1, 1]) {
              c.moveTo(a, y + t)
              c.lineTo(a + width, y + t + d * width)
            }
          c.stroke()
          c.restore()
        } else if (door && !office) {
          for (const t of [y + 42, y + 110]) {
            rect(a + 4, t, width - 8, 60, '#915737')
            rect(a + 6, t + 2, width - 12, 56, '#452c20')
          }
          rect(a + width / 2, y + 86, 4, 16, '#e7b460')
        } else {
          if (k === 0 || k === 3)
            for (let t = 0; t < width * 0.65; t += 5)
              rect(a + t, y + 9, 4, h - 16, t % 2 ? '#ad9278' : '#796758')
          fade(a, y + 5, width, h * 0.81, '#b7d5e0b5')
          rect(a, y + 6, 2, h - 12, '#e4faff85')
          rect(a, y + h * 0.53, width, h * 0.34, '#07101928')
        }
      }
      rect(x, y + 33, w, 5, wood)
      if (k === 2 || arch || brick) rect(x, y + h * 0.72, w, 4, wood)
      fade(x, y, w, 28, '#15110ee0')
      c.restore()
      rect(x - 14, y - 9, w + 28, 8, trim)
      rect(x - 11, y + h + 3, w + 22, 8, trim)
      fade(x - 11, y + h + 11, w + 22, 18, shadow)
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
    }
  // Shop interiors share a single texture, including the display lights.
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
    if (kind === 4) {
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
    } else {
      rect(x + 9, 128, 30, 23, '#252521')
      rect(x + 9, 128, 30, 6, '#c99962')
      for (let j = 0; j < 3; j++) {
        rect(x + 43 + j * 9, 142, 7, 9, '#ffebbf')
        rect(x + 43 + j * 9, 141, 7, 2, '#d3924e')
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
        rect(x, 198, 10, 3, '#f4c987')
      }
      for (let j = 0; j < 10; j++) {
        rect(10, 65 + j * 7, 220, 6, '#637b88')
        rect(10, 65 + j * 7, 220, 2, '#91a0a5')
      }
      rect(10, 134, 220, 6, '#303b43')
      fade(10, 140, 220, 25, '#191210cc')
    } else {
      rect(12, 72, 216, 23, '#dba25f')
      for (let j = 0; j < 3; j++) rect(22 + j * 75, 80, 43, 6, '#fff8e3')
      for (const x of [14, 153]) {
        if (i === 0 || i === 3 || i === 4 || i === 7) {
          foodCounter(x, i)
          continue
        }
        for (let y = 115; y <= 215; y += 25) {
          rect(x, y, 73, 4, '#997350')
          for (let a = x; a < x + 66; a += 7)
            rect(
              a,
              y,
              6,
              -6 - r() * 15,
              ['#e0b251', '#a93625', '#865b54', '#4f7b71', '#dec8a1'][Math.floor(r() * 5)],
            )
        }
      }
      if (i === 1) {
        rect(110, 123, 18, 52, '#3fba6e')
        rect(93, 140, 52, 18, '#3fba6e')
      }
      rect(11, 68, 218, 158, '#6995ac23')
      for (const x of [10, 87, 150, 226]) rect(x, 64, 4, 165, '#ccc9b9')
      rect(140, 139, 4, 35, '#efc477')
    }
    fade(8, 62, 224, 55, '#0f0804b5')
    rect(-8, 230, 256, 18, '#ae9c84')
    rect(-8, 230, 256, 3, sill)
  }
  // An alpha-cut leaf spray. Keep white padding at the texture origin for
  // geometry without UVs. Randomised leaves catch the sun at the crown edges.
  cell(56)
  c.clearRect(0, 0, 240, 240)
  for (let i = 0; i < 46; i++) {
    const r0 = Math.sqrt(r()) * 92,
      t = r() * Math.PI * 2
    const x = 120 + r0 * Math.cos(t),
      y = 120 + r0 * Math.sin(t)
    for (let j = 0; j < 21; j++) {
      const d = r() * 25,
        a = r() * Math.PI * 2
      const value = Math.floor(114 + r() * 141)
      c.fillStyle = 'rgb(' + [value, value, value].join(',') + ')'
      c.beginPath()
      c.ellipse(
        x + Math.cos(a) * d,
        y + Math.sin(a) * d,
        4 + r() * 6,
        2 + r() * 3,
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
      for (const y of [4, 55]) rect(3, y, 234, 2, '#ffeba1')
      c.textAlign = 'center'
      c.font = 'bold 32px "Noto Sans Devanagari Variable", sans-serif'
      c.fillStyle = '#fff4de'
      c.fillText((nepali ? labels : latin)[i], 120, 42, 206)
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
