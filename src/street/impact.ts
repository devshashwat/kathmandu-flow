export const fallLimit = 5
export type Hit = 'pedestrian' | 'vehicle' | 'obstacle'
export type Spill = { age: number; side: number; speed: number; kind: Hit }
export function consequence(kind: Hit, speed: number) {
  const hard = Math.abs(speed) >= (kind === 'pedestrian' ? 1.5 : 3.2)
  return {
    hard,
    fee: hard ? (kind === 'pedestrian' ? 100 : 50) : 0,
    delay: hard ? (kind === 'pedestrian' ? 18 : 10) : 0,
  }
}
// Probe the bike's two wheel centres against nearby oriented rectangles.
// Only approaching contacts count, so reversing out of a scrape is possible.
export class Contacts {
  bodies: {
    x: number
    z: number
    c: number
    s: number
    half: number
    width: number
    kind: Hit
    hit: () => void
  }[] = []
  clear() {
    this.bodies.length = 0
  }
  // A pedestrian needs just a shoulder radius, no front wheel. Allow
  // separating movement when an NPC or stopping taxi crowds the player.
  walkBlocked(x: number, z: number, dx: number, dz: number) {
    for (const b of this.bodies) {
      const u = x - b.x,
        v = z - b.z
      const px = u * b.c + v * b.s,
        pz = v * b.c - u * b.s
      const ax = Math.abs(px) - b.half,
        az = Math.abs(pz) - b.width
      if (ax >= 0.22 || az >= 0.22) continue
      if (ax > az ? px * (dx * b.c + dz * b.s) < 0 : pz * (dz * b.c - dx * b.s) < 0) return true
    }
    return false
  }
  probe(x: number, z: number, yaw: number, sign: number) {
    const dx = -Math.sin(yaw) * sign,
      dz = -Math.cos(yaw) * sign
    for (const b of this.bodies) {
      const u = x - b.x,
        v = z - b.z
      if (u * dx + v * dz >= 0) continue
      for (const axle of [0, 0.61]) {
        const a = u + axle * dx,
          h = v + axle * dz
        if (
          Math.abs(a * b.c + h * b.s) < b.half + 0.27 &&
          Math.abs(h * b.c - a * b.s) < b.width + 0.27
        )
          return b
      }
    }
  }
}
export function collapse(t: number) {
  const fall = Math.min(1, Math.max(0, t / 0.54))
  const up = Math.min(1, Math.max(0, (t - 2.3) / 0.95))
  return (1 - Math.cos(fall * Math.PI)) * 0.5 * (1 - up * up * (3 - 2 * up))
}
