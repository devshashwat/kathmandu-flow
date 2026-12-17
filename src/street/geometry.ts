import {
  BufferGeometry,
  Float32BufferAttribute,
  Uint8BufferAttribute,
  Color,
  ShapeUtils,
  Vector2,
} from 'three'

export type Point = [number, number]
export type XYZ = [number, number, number]
export function local([x, y]: number[], origin: Point): Point {
  return [(x - origin[0]) * 98625, (origin[1] - y) * 110810]
}
export function rng(seed: number) {
  let v = seed | 0
  return () => {
    v = (Math.imul(1664525, v) + 1013904223) | 0
    return (v >>> 0) / 4294967296
  }
}
const colors = new Map<string, Color>()

// Batch a district by material. No individual meshes for windows, leaves or markings.
export class Batch {
  positions: number[] = []
  colors: number[] = []
  indices: number[] = []
  private foundations: number[] = []
  // Mark each rigid structure in construction order. The terrain pass should
  // translate it as a whole, not bend each floor to the slope of the hillside.
  levelFrom(start: number, x: number, z: number) {
    if (this.positions.length > start) this.foundations.push(start, this.positions.length, x, z)
  }
  vertex([x, y, z]: XYZ, color: string) {
    let c = colors.get(color)
    if (!c) {
      c = new Color(color)
      colors.set(color, c)
    }
    this.positions.push(x, y, z)
    this.colors.push(Math.round(c.r * 255), Math.round(c.g * 255), Math.round(c.b * 255))
  }
  quad(a: XYZ, b: XYZ, c: XYZ, d: XYZ, color: string) {
    const n = this.positions.length / 3
    this.vertex(a, color)
    this.vertex(b, color)
    this.vertex(c, color)
    this.vertex(d, color)
    this.indices.push(n, n + 1, n + 2, n + 2, n + 3, n)
  }
  box(x: number, y: number, z: number, w: number, h: number, d: number, color: string, angle = 0) {
    const co = Math.cos(angle),
      si = Math.sin(angle)
    const p = (i: number, j: number, k: number): XYZ => [
      x + i * w * 0.5 * co - k * d * 0.5 * si,
      y + j * h * 0.5,
      z + i * w * 0.5 * si + k * d * 0.5 * co,
    ]
    const a = p(-1, 1, -1),
      b = p(1, 1, -1),
      c = p(1, 1, 1),
      e = p(-1, 1, 1)
    const A = p(-1, -1, -1),
      B = p(1, -1, -1),
      C = p(1, -1, 1),
      E = p(-1, -1, 1)
    this.quad(a, e, c, b, color)
    this.quad(A, a, b, B, color)
    this.quad(B, b, c, C, color)
    this.quad(C, c, e, E, color)
    this.quad(E, e, a, A, color)
  }
  // A tapered solid between parallel horizontal rings.
  drum(
    x: number,
    y: number,
    z: number,
    r: number,
    t: number,
    h: number,
    color: string,
    sides = 9,
    angle = 0,
  ) {
    for (let i = 0; i < sides; i++) {
      const a = (i * 2 * Math.PI) / sides + angle,
        b = ((i + 1) * 2 * Math.PI) / sides + angle
      const p = (a: number, r: number, height: number): XYZ => [
        x + Math.cos(a) * r,
        y + height,
        z + Math.sin(a) * r,
      ]
      this.quad(p(a, r, 0), p(a, t, h), p(b, t, h), p(b, r, 0), color)
      if (t > 0) this.quad(p(a, t, h), [x, y + h, z], [x, y + h, z], p(b, t, h), color)
    }
  }
  strip(a: Point, b: Point, width: number, y: number, color: string, offset = 0) {
    const dx = b[0] - a[0],
      dz = b[1] - a[1],
      l = Math.hypot(dx, dz)
    if (l < 0.01) return
    const point = (pt: Point, s: number): XYZ => [
      pt[0] - (dz / l) * (offset + (s * width) / 2),
      y,
      pt[1] + (dx / l) * (offset + (s * width) / 2),
    ]
    this.quad(point(a, -1), point(a, 1), point(b, 1), point(b, -1), color)
  }
  polygon(ring: Point[], h: number, color: string) {
    const n = this.positions.length / 3
    const tris = ShapeUtils.triangulateShape(
      ring.map((p) => new Vector2(...p)),
      [],
    )
    for (const p of ring) this.vertex([p[0], h, p[1]], color)
    for (const [a, b, c] of tris) this.indices.push(n + c, n + b, n + a)
  }
  geometry() {
    const g = new BufferGeometry()
    g.setAttribute('position', new Float32BufferAttribute(this.positions, 3))
    g.setAttribute('color', new Uint8BufferAttribute(this.colors, 3, true))
    g.setIndex(this.indices)
    if (this.foundations.length) g.userData.foundations = this.foundations
    g.computeVertexNormals()
    return g
  }
}
