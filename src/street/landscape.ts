import { roadWear, curvedEdges } from './roadWear'
import { isThamelLane, thamel } from './thamel'
import { roadFurniture } from './roadFurniture'
import { reservesSpace, streetFurniture } from './streetFurniture'
import { isDetail } from './detailData'
import type { Site } from './deliverySites'
import { kiosk, vendorSites } from './market'
import { applyFacadeUV, asphalt, facadeUV, paving } from './facades'
import { dry, type Cover } from './cover'
import { landmarks, replacesBuilding } from './landmarks'
import { planting, shrub } from './vegetation'
import { pavers, causeway, ground, sections, surfaces, interpolate } from './surfaces'
import { Batch, local, rng, type Point } from './geometry'
import { buildings } from './buildings'
import type { Footprint } from './district'
import type { Road } from '../data'
import { segmentDistance } from '../map/model'

export function streets(roads: readonly Road[], origin: Point) {
  return roads
    .map((road) => {
      const points = road.coordinates.map((p) => local(p, origin))
      let length = 0
      const segments = points.slice(1).map((b, i) => {
        const a = points[i],
          start = length
        const dx = b[0] - a[0],
          dz = b[1] - a[1]
        length += Math.hypot(dx, dz)
        const angle = Math.atan2(dz, dx)
        return { a, b, start, end: length, angle }
      })
      const shared = road.highway === 'residential' || road.highway === 'living_street'
      const galli = isThamelLane(road)
      const laneCount =
        shared || galli ? 1 : Math.max(road.direction === 'two-way' ? 2 : 1, road.lanes)
      const width = galli
        ? 4.25
        : road.osmWayId === 133051041
          ? 5.4
          : shared
            ? road.highway === 'living_street'
              ? 3
              : 3.6
            : Math.max(5, laneCount * 3.8) + (road.name === 'Durbar Marg' ? 2 : 0)
      const at = (d: number, offset = 0) => {
        const { a, start, angle } =
          segments.find((s) => s.end >= d) ?? segments[segments.length - 1]
        const co = Math.cos(angle),
          si = Math.sin(angle)
        return {
          x: a[0] + co * (d - start) - si * offset,
          z: a[1] + si * (d - start) + co * offset,
          angle,
        }
      }
      return { road, segments, length, width, at, laneCount }
    })
    .filter((s) => s.segments.some(({ a, b }) => segmentDistance([0, 0], a, b) < 440))
}
export type Street = ReturnType<typeof streets>[number]

function wires(b: Batch, start: Point, end: Point) {
  const height = [7.34, 6.84, 6.36, 6.26]
  for (let j = 0; j < height.length; j++) {
    const wire = (t: number, offset: number): [number, number, number] => {
      const [x, z] = interpolate(start, end, t)
      return [x, height[j] - 4 * t * (1 - t) * (0.41 + 0.18 * j) + offset, z]
    }
    for (let i = 0; i < 7; i++) {
      const t = i / 7,
        u = (i + 1) / 7,
        w = j === 2 ? 0.065 : 0.035
      b.quad(wire(t, 0), wire(t, w), wire(u, w), wire(u, 0), '#2e302f')
    }
  }
}

function streetDetail(
  b: Batch,
  path: Street,
  paths: Street[],
  plants: ReturnType<typeof planting>,
) {
  const { segments, width: w, length, road, laneCount, at } = path
  roadWear(b, path)
  // A shared galli has continuous paving and edge drains instead of traffic
  // paint, zebra crossings and the raised sidewalks of a main road.
  if (road.highway === 'residential' || road.highway === 'living_street') {
    curvedEdges(b, path, true, () => false)
    const brick = road.highway === 'living_street'
    for (const { a, b: end } of segments) {
      sections(a, end, 6, (p, q) => {
        if (Math.hypot(...p) < 220) pavers(b, p, q, w, 0.091, brick ? paving.brick : paving.stone)
        else b.strip(p, q, w, 0.091, brick ? '#b37d65' : '#92918c')
        for (const s of [-1, 1]) b.strip(p, q, 0.118, 0.097, '#706963', s * (w / 2 - 0.06))
      })
    }
    return
  }
  const thamelLane = w < 5
  const durbar = road.name === 'Durbar Marg'
  const random = rng([...road.id].reduce((sum, s) => Math.imul(sum, 31) + s.charCodeAt(0), 3))
  const step = (d: number, o: number): Point => {
    const { x, z } = at(d, o)
    return [x, z]
  }
  const junction = (pt: Point) =>
    paths.some(
      (s) =>
        s !== path && s.segments.some(({ a, b }) => segmentDistance(pt, a, b) < s.width / 2 + 1.35),
    )
  curvedEdges(b, path, thamelLane, junction)
  const paint = '#e7dfc7'
  const wear = rng(Math.round(length * 100))
  // Inset drains along the gutter.
  for (let d = 15; d < length - 10; d += 24) {
    const side = wear() < 0.5 ? -1 : 1
    const edge = side * (w / 2 - 0.16)
    const [x, z] = step(d, edge)
    if (Math.hypot(x, z) > 85 || junction([x, z])) continue
    b.strip(step(d - 0.38, edge), step(d + 0.38, edge), 0.29, 0.115, '#393a38')
    for (let i = -3; i <= 3; i++) {
      const center = d + i * 0.093
      b.strip(step(center - 0.019, edge), step(center + 0.019, edge), 0.28, 0.124, '#66665f')
    }
  }
  for (const { a, b: end, angle } of segments) {
    sections(a, end, 6, (p, q, l) => {
      const [x, z] = interpolate(p, q, 0.5),
        near = Math.hypot(x, z) < 128
      if (near) {
        const lane = w / laneCount
        for (let j = 0; j < laneCount; j++) {
          b.strip(p, q, lane, 0.09, 'white', (j + 0.5) * lane - w / 2)
          facadeUV(b, asphalt)
        }
      } else b.strip(p, q, w, 0.09, '#585758')
      for (const side of [-1, 1]) {
        const g = side * (w / 2 + 0.98)
        const sx = x - Math.sin(angle) * g,
          sz = z + Math.cos(angle) * g
        if (junction([sx, sz])) continue
        b.strip(p, q, 0.31, 0.104, '#787368', side * (w / 2 - 0.155))
        b.strip(p, q, thamelLane ? 0.065 : 0.1, 0.12, '#d7b864', side * (w / 2 - 0.37))
        if (thamelLane) {
          // Shop entrances open directly onto a low stone verge.
          pavers(b, p, q, 1.45, 0.113, paving.stone, side * (w / 2 + 0.72))
          b.strip(p, q, 0.098, 0.13, '#4e4942', side * (w / 2 - 0.035))
          continue
        }
        if (Math.hypot(x, z) < 185) {
          pavers(
            b,
            p,
            q,
            2,
            0.205,
            road.name === 'New Road' || durbar ? paving.block : paving.stone,
            g,
          )
        } else b.strip(p, q, 2, 0.205, durbar ? '#bfaa98' : '#baa892', g)
        const offset = side * (w / 2 + 0.105)
        const cx = x - Math.sin(angle) * offset,
          cz = z + Math.cos(angle) * offset
        if (near) {
          b.box(cx, 0.1, cz, l + 0.02, 0.26, 0.245, '#d3c8b3', angle)
          const n = Math.ceil(l / 1.4)
          for (let j = 0; j < n; j++) {
            if (durbar && j % 2 === 0)
              b.box(
                cx + Math.cos(angle) * l * ((j + 0.5) / n - 0.5),
                0.113,
                cz + Math.sin(angle) * l * ((j + 0.5) / n - 0.5),
                l / n,
                0.25,
                0.254,
                '#55534e',
                angle,
              )
          }
          if (durbar) b.strip(p, q, 0.21, 0.214, '#d7b363', g + side * 0.26)
        } else b.strip(p, q, 0.26, 0.23, '#cfc2a9', offset)
      }
    })
    if (Math.hypot(...a) < 460) b.drum(a[0], 0.04, a[1], w / 2, w / 2, 0.04, '#585758', 10)
  }
  for (let i = 1; w >= 6 && i < laneCount; i++) {
    const offset = (i * w) / laneCount - w / 2
    for (let d = 10; d < length - 11; d += 5) {
      const pt = step(d, offset)
      if (Math.hypot(...pt) < 455)
        b.strip(
          pt,
          step(d + 2.68, offset),
          0.13,
          0.126,
          road.direction === 'two-way' && i === laneCount / 2 ? '#d7b864' : paint,
        )
    }
  }
  let prev: Point | undefined
  for (let d = 13; d < length - 7; d += 27) {
    const { x, z, angle } = at(d, w / 2 + 0.55)
    if (Math.hypot(x, z) > 258 || plants.occupied(x, z)) {
      prev = undefined
      continue
    }
    const post = durbar ? '#475250' : '#9d988d'
    b.drum(x, -0.18, z, 0.146, 0.078, 7.85, post, 6)
    b.drum(x, 0.23, z, 0.176, 0.17, 0.63, '#474c4b', 6)
    if (!durbar) {
      if (prev) wires(b, prev, [x, z])
      prev = [x, z]
      if (Math.hypot(x, z) < 105) {
        // Telecom splice box, cable loop and mounting strap.
        b.box(x, 4.42, z, 0.27, 0.48, 0.32, '#424846', angle)
        b.box(x, 4.34, z, 0.29, 0.048, 0.34, '#8a8476', angle)
        const loop = (i: number, r: number): [number, number, number] => {
          const t = (i * Math.PI) / 6
          const d = 0.32 + r * Math.cos(t)
          return [x + Math.cos(angle) * d, 5.13 + r * Math.sin(t) * 1.16, z + Math.sin(angle) * d]
        }
        for (let i = 0; i < 12; i++)
          b.quad(loop(i, 0.31), loop(i, 0.255), loop(i + 1, 0.255), loop(i + 1, 0.31), '#2d2b2a')
      }
      for (const h of [7.36, 6.84, 6.37]) b.box(x, h, z, 0.17, 0.1, 0.45, '#434644', angle)
      if (d % 2 === 0) continue
    }
    const arm = at(d, w / 2 - 0.48),
      light = at(d, w / 2 - 1.41)
    b.box(arm.x, 7.63, arm.z, 0.115, 0.13, 2.21, post, angle)
    b.box(light.x, 7.59, light.z, 0.42, 0.16, 0.93, '#647270', angle)
    b.box(light.x, 7.49, light.z, 0.35, 0.06, 0.82, '#fcf1cf', angle)
  }
  for (let d = 11; d < length - 7; d += durbar ? 12 : 21) {
    for (const side of [-1, 1]) {
      const { x, z } = at(d, side * (w / 2 + (durbar ? 3.28 : 1.73)))
      if (!durbar && random() >= 0.38) continue
      const size = (durbar ? 7 : 5) + random() * 4
      const purple = durbar && random() < 0.42
      const planted = plants.tree(x, z, size, purple)
      if (planted && purple && Math.hypot(x, z) < 78) {
        // Jacaranda blossoms gather on the paving and at the gutter.
        const fall = rng(Math.round(d * 123))
        for (let i = 0; i < 46; i++) {
          const t = d + (fall() - 0.5) * 7
          const pavement = fall() < 0.78
          const offset = side * (w / 2 + (pavement ? 0.28 + fall() * 1.56 : -0.08 - fall() * 0.24))
          b.strip(
            step(t, offset),
            step(t + 0.04 + fall() * 0.09, offset + 0.037),
            0.035 + fall() * 0.06,
            pavement ? 0.226 : 0.129,
            fall() < 0.5 ? '#926496' : '#b984c9',
          )
        }
      }
    }
  }
  if (!durbar) return
  // Railing on the garden side and low planting beds on the campus side.
  for (let d = 6; d < length - 9; d += 3) {
    const { x, z, angle } = at(d + 1.5, w / 2 + 2.05)
    if (Math.hypot(x, z) > 215) continue
    if (!junction([x, z]) && !plants.occupied(x, z)) {
      b.box(x, 0.23, z, 3.04, 0.46, 0.32, '#b3997c', angle)
      for (const y of [0.55, 1.18]) b.box(x, y, z, 3.04, 0.07, 0.073, '#3c4547', angle)
      const p = at(d, w / 2 + 2.05)
      b.box(p.x, 0.7, p.z, 0.23, 1.36, 0.23, '#ded7c0', angle)
      if (Math.hypot(x, z) < 115)
        for (let i = 1; i < 12; i++) {
          const t = at(d + 0.25 * i, w / 2 + 2.05)
          const u = Math.cos(angle) * 0.019,
            v = Math.sin(angle) * 0.019
          b.quad(
            [t.x - u, 0.44, t.z - v],
            [t.x - u, 1.18, t.z - v],
            [t.x + u, 1.18, t.z + v],
            [t.x + u, 0.44, t.z + v],
            '#45504f',
          )
        }
    }
    const pt = at(d + 1.5, -w / 2 - 2.5)
    if (plants.occupied(pt.x, pt.z)) continue
    b.box(pt.x, 0.13, pt.z, 3.05, 0.5, 0.92, '#9e7157', pt.angle)
    for (let i = 0; i < 4; i++) {
      const p = at(d + i * 0.8, -w / 2 - 2.5)
      shrub(b, p.x, p.z, 0.92 + random() * 0.37, random)
    }
  }
}

export function districtModel(
  features: Footprint[],
  origin: Point,
  paths: Street[],
  cover: Cover = dry,
  entrances: Site[] = [],
) {
  const b = new Batch()
  const pond = local([85.3153, 27.7078], origin)
  ground(b, cover)
  const details = features.filter((f) => isDetail(f.kind))
  const base = features.filter((f) => !isDetail(f.kind))
  surfaces(b, base, pond)
  causeway(b, pond)
  const plants = planting(b, features.filter(reservesSpace), paths, origin)
  for (const site of vendorSites(features, paths, origin, plants.occupied)) kiosk(b, site)
  // Keep a gap in hedges, trees, railings and lamp posts along the path
  // from each sidewalk to the counter or residential gate.
  const ox = (origin[0] - 85.32) * 98625,
    oz = (27.71 - origin[1]) * 110810
  for (const {
    curb: [x, z],
    road: [u, v],
    depth,
  } of entrances) {
    const a = x - ox,
      b = z - oz
    if (Math.abs(a) > 330 || Math.abs(b) > 330) continue
    const f = depth / Math.hypot(x - u, z - v)
    plants.reserve(
      [
        [a, b],
        [a + (x - u) * f, b + (z - v) * f],
      ],
      2.9,
      false,
    )
  }
  streetFurniture(b, details, paths, plants, origin)
  for (const path of paths) streetDetail(b, path, paths, plants)
  roadFurniture(b, details, paths, plants)
  if (Math.hypot(...pond) < 425) {
    const random = rng(984)
    for (const side of [-1, 1])
      for (let i = 0; i < 16; i++) {
        const x = pond[0] + (random() - 0.5) * 150,
          z = pond[1] + side * (69 + random() * 4)
        plants.tree(x, z, 5 + random() * 6, random() < 0.16)
      }
    for (let i = 0; i < 14; i++)
      plants.tree(
        pond[0] + 94 + random() * 6,
        pond[1] + (i - 7) * 10,
        5 + random() * 5,
        random() < 0.33,
      )
    for (let i = 0; i < 17; i++)
      plants.tree(
        pond[0] + 115 + random() * 22,
        pond[1] + 142 + random() * 19,
        6 + random() * 6,
        random() < 0.24,
      )
  }
  for (const { kind, ring } of features) if (kind === 'garden') plants.garden(ring)
  // Fill wooded slopes and courtyards only where the November Sentinel scene
  // suggests vegetation. Keep the building, street and water exclusion mask.
  const random = rng(476)
  for (let ring = 1; ring < 40; ring++) {
    for (let i = 0; i < 6 * ring; i++) {
      const a = ((i + random()) * Math.PI) / (3 * ring)
      const r = (ring + random()) * 8.5
      const x = Math.sin(a) * r,
        z = Math.cos(a) * r
      if (!cover(x, z).green || replacesBuilding(x, z, origin)) continue
      plants.tree(x, z, 6 + random() * 9)
    }
  }
  buildings(b, features, origin, paths)
  thamel(b, features, paths, origin)
  landmarks(b, origin)
  return applyFacadeUV(b, b.geometry())
}
