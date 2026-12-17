import type { Scene } from 'three'
import type { Ground } from './relief'
import type { Point } from './geometry'
import { restaurants, sites, type Handoff, type Site } from './deliverySites'
import { handoffScene } from './handoffScene'

export function streetFronts(city: Scene) {
  const shops: Handoff[] = Object.keys(restaurants).map((id, i) => ({
    kind: 'pickup',
    variant: i,
    site: sites[id][0],
    label: restaurants[id][0],
  }))
  const models = new Map<Site, ReturnType<typeof handoffScene>>()
  function update(x: number, z: number, origin: Point, ground: Ground, handoff?: Handoff) {
    const near = (s: Site) => Math.hypot(s.curb[0] - origin[0] - x, s.curb[1] - origin[1] - z)
    function add({ kind, site, variant, label }: Handoff) {
      if (models.has(site) || near(site) > 130) return
      const m = handoffScene(kind, site.depth, label, variant)
      models.set(site, m)
      m.group.rotation.y = Math.atan2(site.road[0] - site.curb[0], site.road[1] - site.curb[1])
      city.add(m.group)
    }
    for (const shop of shops) add(shop)
    if (handoff?.kind === 'drop') add(handoff)
    for (const [site, m] of models) {
      if (near(site) > 160) {
        m.dispose()
        models.delete(site)
        continue
      }
      const u = site.curb[0] - origin[0],
        v = site.curb[1] - origin[1]
      m.group.position.set(u, ground(u, v) + 0.15, v)
    }
  }
  function blocked(x: number, z: number) {
    for (const [site, { group }] of models) {
      const dx = x - group.position.x,
        dz = z - group.position.z
      if (Math.abs(dx) > 14 || Math.abs(dz) > 14) continue
      const a = group.rotation.y,
        c = Math.cos(a),
        s = Math.sin(a)
      const d = -(dx * s + dz * c) - Math.max(0.8, site.depth - 1.65)
      if (Math.abs(dx * c - dz * s) < 2.18 && d >= -0.2 && d < 2.15) return true
    }
    return false
  }
  return {
    update,
    blocked,
    dispose() {
      for (const m of models.values()) m.dispose()
      models.clear()
    },
  }
}
