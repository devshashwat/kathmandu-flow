import {
  CanvasTexture,
  DoubleSide,
  Float32BufferAttribute,
  MeshLambertMaterial,
  SRGBColorSpace,
} from 'three'
import { Batch, type XYZ } from './geometry'

// The first swatch is plain white for all the painted bodywork. One atlas
// per fleet lets the instanced vehicles keep one draw per model.
export const decal = {
  private: 1,
  public: 2,
  electric: 3,
  taxi: 4,
  route: 5,
  bus: 6,
  express: 7,
  windshield: 8,
  hatch: 9,
  pane: 10,
  headlight: 11,
  tail: 12,
  grille: 13,
  alloy: 14,
  rear: 15,
}

export class Vehicle extends Batch {
  private tiles: number[] = []
  panel(a: XYZ, b: XYZ, c: XYZ, d: XYZ, tile: number, tint = 'white') {
    this.tiles.push(this.positions.length / 3, tile)
    this.quad(a, b, c, d, tint)
  }
  // A panel facing either end of the vehicle, written left to right.
  badge(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    tile: number,
    tint = 'white',
    facing = Math.sign(x),
  ) {
    const d = (facing * w) / 2
    this.panel(
      [x, y - h / 2, z + d],
      [x, y - h / 2, z - d],
      [x, y + h / 2, z - d],
      [x, y + h / 2, z + d],
      tile,
      tint,
    )
  }
  override geometry() {
    const g = super.geometry()
    const uv = new Float32Array((this.positions.length / 3) * 2)
    for (let i = 0; i < uv.length; i += 2) {
      // Ambient occlusion from the underbody and reflected road grime.
      const k = (i / 2) * 3
      const light = 0.5 + 0.5 * Math.min(1, this.positions[k + 1] / 0.86)
      if (light < 1) {
        const paint = g.getAttribute('color')
        paint.setXYZ(
          i / 2,
          paint.getX(i / 2) * light,
          paint.getY(i / 2) * light,
          paint.getZ(i / 2) * light,
        )
      }
      uv[i] = 0.125
      uv[i + 1] = 0.875
    }
    for (let i = 0; i < this.tiles.length; i += 2) {
      const tile = this.tiles[i + 1]
      const u = ((tile % 4) + 0.5) / 4,
        v = 1 - (Math.floor(tile / 4) + 0.5) / 4
      const d = 0.117
      uv.set([u - d, v - d, u + d, v - d, u + d, v + d, u - d, v + d], this.tiles[i] * 2)
    }
    g.setAttribute('uv', new Float32BufferAttribute(uv, 2))
    return g
  }
}

function artwork(c: CanvasRenderingContext2D) {
  const rect = (x: number, y: number, w: number, h: number, color: string | CanvasGradient) => {
    c.fillStyle = color
    c.fillRect(x, y, w, h)
  }
  const label = (s: string, size: number, cy: number, color = 'white') => {
    c.font = 'bold ' + size + 'px "Noto Sans Devanagari Variable","Noto Sans Devanagari",sans-serif'
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.fillStyle = color
    c.fillText(s, 128, cy, 216)
  }
  const gradient = (colors: string[]) => {
    const g = c.createLinearGradient(0, 0, 0, 128)
    colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color))
    return g
  }
  for (let k = 0; k < 16; k++) {
    c.setTransform(1, 0, 0, 1, (k % 4) * 256, Math.floor(k / 4) * 128)
    c.save()
    c.beginPath()
    c.rect(0, 0, 256, 128)
    c.clip()
    rect(0, 0, 256, 128, 'white')
    if (k >= decal.private && k <= decal.electric) {
      rect(0, 0, 256, 128, '#262a2b')
      rect(12, 9, 232, 110, ['', '#b1241b', '#11171b', '#16774f'][k])
      label(['', 'बा २ च', 'बा ३ ज', 'बा १ ह'][k], 42, 43)
      label(['', '४८२३', '७२८५', '३६४१'][k], 51, 90)
    }
    if (k === decal.taxi || k === decal.route) {
      const taxi = k === decal.taxi
      rect(0, 0, 256, 128, taxi ? '#ffc83a' : '#161c1e')
      label(taxi ? 'TAXI' : 'रत्नपार्क', 83, 70, taxi ? '#161b1e' : '#ffcc52')
    }
    if (k === decal.bus || k === decal.express) {
      rect(0, 0, 256, 128, k === decal.bus ? '#22844b' : '#237da0')
      c.fillStyle = '#fffff4'
      c.beginPath()
      c.moveTo(4, 108)
      c.bezierCurveTo(28, -55, 85, 124, 243, 64)
      c.lineTo(256, 119)
      c.lineTo(0, 119)
      c.fill()
      c.strokeStyle = k === decal.bus ? '#89bb50' : '#f49836'
      c.lineWidth = 5
      c.beginPath()
      c.moveTo(5, 90)
      c.bezierCurveTo(26, -44, 95, 126, 251, 53)
      c.stroke()
      rect(5, 101, 251, 8, '#b2b7b0')
    }
    if (k >= decal.windshield && k <= decal.pane) {
      rect(
        0,
        0,
        256,
        128,
        gradient(['#687f89', '#9eb7c6', '#657d8e', '#314252', '#162126', '#263136']),
      )
      for (const x of [59, 179]) {
        c.fillStyle = '#151e268c'
        c.beginPath()
        c.roundRect(x - 18, 71, 36, 40, 9)
        c.fill()
        rect(x - 29, 98, 58, 30, '#171c25ad')
      }
      for (const x of [24, 56, 196]) {
        c.fillStyle = '#b7cfda33'
        c.beginPath()
        c.moveTo(x, 0)
        c.lineTo(x + 20, 0)
        c.lineTo(x - 43, 125)
        c.lineTo(x - 63, 125)
        c.fill()
      }
      if (k === decal.hatch) for (let i = 30; i < 104; i += 11) rect(0, i, 256, 1, '#452e2159')
      if (k !== decal.pane)
        for (const x of k === decal.hatch ? [88] : [35, 143]) {
          c.strokeStyle = '#15181c'
          c.lineWidth = 3
          c.beginPath()
          c.moveTo(x, 123)
          c.lineTo(x + 68, 97)
          c.moveTo(x + 16, 104)
          c.lineTo(x + 93, 93)
          c.stroke()
        }
      c.strokeStyle = '#141e24'
      c.lineWidth = 19
      c.strokeRect(0, 0, 256, 128)
    }
    if (k === decal.headlight || k === decal.tail) {
      const red = k === decal.tail
      rect(
        0,
        0,
        256,
        128,
        gradient(
          red
            ? ['#5c0807', '#ff4830', '#be221b', '#810d14']
            : ['#415463', '#eaece2', '#fcf3db', '#727f83'],
        ),
      )
      for (const x of [68, 160]) {
        c.fillStyle = red ? '#e33c21' : '#50555b'
        c.beginPath()
        c.arc(x, 68, 42, 0, Math.PI * 2)
        c.fill()
        c.fillStyle = red ? '#ff6951' : '#fffbdc'
        c.beginPath()
        c.arc(x, 68, 32, 0, Math.PI * 2)
        c.fill()
      }
      rect(215, 20, 34, 84, '#fda837')
      rect(10, 94, 197, 10, red ? '#ffcb8a' : 'white')
    }
    if (k === decal.grille) {
      rect(0, 0, 256, 128, '#111516')
      for (let i = 10; i < 121; i += 21) rect(0, i, 256, 4, '#61686a')
      rect(101, 50, 54, 31, '#c3c6c7')
      rect(106, 55, 44, 21, '#2a373c')
    }
    if (k === decal.alloy) {
      rect(0, 0, 256, 128, '#252930')
      c.translate(128, 64)
      c.scale(2, 1)
      for (const r of [55, 17]) {
        c.strokeStyle = '#ced0cd'
        c.lineWidth = 6
        c.beginPath()
        c.arc(0, 0, r, 0, Math.PI * 2)
        c.stroke()
      }
      for (let i = 0; i < 6; i++) {
        c.rotate(Math.PI / 3)
        rect(-7, 12, 14, 42, '#abb3bc')
      }
    }
    if (k === decal.rear) {
      rect(0, 0, 256, 128, '#166e40')
      label('नगर यातायात', 68, 66)
    }
    c.restore()
  }
}

export function fleetMaterial() {
  const material = new MeshLambertMaterial({ vertexColors: true, side: DoubleSide })
  if (typeof document === 'undefined') return material
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 512
  const c = canvas.getContext('2d')
  if (!c) return material
  artwork(c)
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  material.map = texture
  const fonts = document.fonts
  if (fonts && !fonts.check('bold 42px "Noto Sans Devanagari Variable"', 'नगर')) {
    void fonts
      .load('bold 42px "Noto Sans Devanagari Variable"', 'नगर')
      .then(() => {
        artwork(c)
        texture.needsUpdate = true
      })
      .catch(() => {})
  }
  return material
}
