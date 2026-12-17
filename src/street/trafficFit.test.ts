import { readFileSync } from 'node:fs'
import { MeshLambertMaterial } from 'three'
import { expect, it } from 'vitest'
import { dogRoutes, maxDogs, streetDogs } from './dogs'
import { fleet } from './fleet'
import { footTraffic } from './footTraffic'
import type { Point } from './geometry'
import { streets } from './landscape'
import { valleyRoads } from './navigation'
import { trafficFit } from './trafficFit'

const origin: Point = [85.32, 27.71]
const example = valleyRoads(
  JSON.parse(readFileSync('public/data/network/kathmandu-network.json', 'utf8')).roads,
)[0]
function street(points: Point[], osmWayId = 42, highway = 'primary') {
  return streets(
    [
      {
        ...example,
        name: 'Example',
        osmWayId,
        highway,
        lanes: 1,
        direction: 'one-way',
        coordinates: points.map(([x, z]): Point => [origin[0] + x / 98625, origin[1] - z / 110810]),
      },
    ],
    origin,
  )[0]
}
const models = fleet().map((g) => {
  g.computeBoundingBox()
  return g.boundingBox!
})
const line: Point[] = [
  [-60, 0],
  [60, 0],
]
it('admits the actual vehicle geometry only when the complete lane stays clear', () => {
  const road = street(line)
  const open = trafficFit([])
  expect(open(road, 0)(models[6])).toBeGreaterThan(0)
  const bend = street([
    [-60, 0],
    [0, 0],
    [0, 60],
  ])
  expect(open(bend, 0)(models[6])).toBeLessThan(0)
  const pinched = trafficFit([
    {
      kind: 'building',
      ring: [
        [2, 0.9],
        [8, 3],
        [5, 4],
        [2, 0.9],
      ],
      h: 4,
      paint: 0,
    },
  ])(road, 0)
  expect(pinched(models[0])).toBeLessThan(0)
  expect(pinched(models[8])).toBeGreaterThan(0)
  const blocked = trafficFit([
    {
      kind: 'wall',
      ring: [
        [7, -4],
        [7, 4],
      ],
      h: 2,
      paint: 0,
    },
  ])(road, 0)
  expect(blocked(models[8])).toBeLessThan(0)
})
it('keeps cars out of single-width gallis and leaves room for pedestrians', () => {
  const narrow = trafficFit([])(street(line, 4825671), 0)
  expect(narrow(models[0])).toBeLessThan(0)
  expect(narrow(models[8])).toBeGreaterThan(0)
  const shared = street(line, 42, 'residential')
  shared.road.direction = 'two-way'
  expect(trafficFit([])(shared, 0)(models[8])).toBeLessThan(0)
})
it('animates dogs on footpaths and never sends them through the traffic lanes', () => {
  const path = street(line)
  const { walkers } = footTraffic([path], [{ kind: 'crossing', ring: [[0, 0]], h: 0, paint: 0 }])
  const routes = dogRoutes(walkers, [path])
  expect(routes.length).toBeGreaterThan(0)
  expect(routes.length).toBeLessThanOrEqual(maxDogs)
  expect(routes.every((d) => !d.track.crossing)).toBe(true)
  const material = new MeshLambertMaterial({ vertexColors: true })
  const dogs = streetDogs(walkers, material, [path])
  let clearance = Infinity
  const positions = new Set<number>()
  for (let i = 0; i < 160; i++) {
    for (const mesh of dogs.meshes) mesh.count = 0
    dogs.update(
      i / 4,
      0,
      0,
      () => 0,
      (x, _, z) => {
        clearance = Math.min(clearance, Math.abs(z))
        positions.add(x)
      },
    )
  }
  expect(clearance).toBeGreaterThan(path.width / 2)
  expect(positions.size).toBeGreaterThan(50)
  for (const mesh of dogs.meshes) {
    expect(mesh.instanceMatrix.array.every(Number.isFinite)).toBe(true)
    expect(mesh.count).toBeLessThanOrEqual(mesh.instanceMatrix.count)
    mesh.geometry.dispose()
    mesh.dispose()
  }
  material.dispose()
})
