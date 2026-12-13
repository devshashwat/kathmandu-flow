import type { Point } from './geometry'

export type Place = {
  slug: string
  name: string
  location: Point
  roadId: string
  yaw: number
  pitch: number
  distance: number
  height: number
}

const landmark = { yaw: -0.45, pitch: 0.326, distance: 81, height: 10 }

export const places: Place[] = [
  {
    slug: 'valley',
    name: 'Kathmandu Valley',
    location: [85.3165, 27.70707],
    roadId: 'osm-171215507-31149202-268301932',
    yaw: 0.215,
    pitch: 0.221,
    distance: 1020,
    height: 0,
  },
  {
    ...landmark,
    distance: 131,
    height: 15,
    yaw: -0.24,
    pitch: 0.25,
    slug: 'boudhanath',
    name: 'Boudhanath',
    location: [85.3619719, 27.7214802],
    roadId: 'osm-171603743-724349918-560500317',
  },
  {
    ...landmark,
    distance: 76,
    height: 12,
    yaw: 0.54,
    pitch: 0.24,
    slug: 'swayambhunath',
    name: 'Swayambhunath',
    location: [85.290391, 27.7149311],
    roadId: 'osm-180834395-268308317-1805146165',
  },
  {
    ...landmark,
    slug: 'durbar-square',
    name: 'Kathmandu Durbar Square',
    location: [85.3061733, 27.7042636],
    roadId: 'osm-120353053-724832281-724832282',
  },
  {
    ...landmark,
    distance: 73,
    height: 9,
    yaw: 1.15,
    pitch: 0.4,
    slug: 'pashupatinath',
    name: 'Pashupatinath',
    location: [85.3486653, 27.7104646],
    roadId: 'osm-1107646824-2216091017-442150824',
  },
  {
    ...landmark,
    distance: 140,
    height: 34,
    yaw: -0.17,
    pitch: 0.24,
    slug: 'dharahara',
    name: 'Dharahara',
    location: [85.3121692, 27.700545],
    roadId: 'osm-921792726-5317014559-268301964',
  },
]
