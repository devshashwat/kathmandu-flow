import data from './frontages.json'
import type { RidePoint, RideStop } from './navigation'
import { rideStart } from './navigation'

// These are fictional restaurants and house numbers. The curb and approach
// are computed offline from the bundled OSM street and building geometry.
export type Site = { road: RidePoint; curb: RidePoint; depth: number }
export const sites = data as unknown as Record<string, Site[]>
export const restaurants: Record<string, [string, string]> = {
  momo: ['Marg Momo', 'Steamed momo'],
  chiya: ['Kamaladi Chiya', 'Masala tea'],
  bara: ['Patan Bara', 'Egg bara'],
  yomari: ['Kumbeshwar Yomari', 'Chaku yomari'],
  bakery: ['Paknajol Bakery', 'Fresh sel roti'],
  coffee: ['Tridevi Coffee', 'Iced latte'],
  curry: ['Kanti Kitchen', 'Newari lunch'],
  spice: ['Machhapokhari Grill', 'Chicken sekuwa'],
  market: ['Minbhawan Kitchen', 'Veg thali'],
  'patan-square': ['Mangal Bhatti', 'Samay baji'],
  'durbar-square': ['Basantapur Bites', 'Chatamari'],
  boudhanath: ['Boudha Kitchen', 'Veg thukpa'],
  swayambhunath: ['Hilltop Momo', 'Jhol momo'],
  dharahara: ['Sundhara Sweets', 'Lal mohan'],
  narayanhiti: ['Palace Tandoor', 'Butter naan'],
  pashupatinath: ['Gaushala Bhojan', 'Dal bhat'],
}
export const entrances = Object.entries(sites).flatMap(([id, list]) =>
  restaurants[id] || list.length > 1 ? list : [],
)
export const starts = [
  ['momo', 'Durbar Marg', 'avenue'],
  ['boudhanath', 'Boudhanath', 'stupa'],
  ['durbar-square', 'Basantapur', 'pagoda'],
  ['patan-square', 'Patan Durbar Square', 'palace'],
  ['swayambhunath', 'Swayambhunath', 'hill'],
  ['dharahara', 'Dharahara', 'tower'],
] as const
export const exploreStarts = [
  ...starts,
  ['thamel', 'Thamel', 'galli'],
  ['pashupatinath', 'Pashupatinath', 'ghats'],
] as const
export type StartId = (typeof exploreStarts)[number][0]
// Approach points face the nearby counter and keep the motorcycle on the
// connected street. Coordinates use the same east/south metres as the sites.
const spawns: Record<StartId, [number, number, number]> = {
  pashupatinath: [2873.1152, -20.0823, 0.97184],
  thamel: [-788.2, -474.52, 1.435],
  momo: [rideStart.x, rideStart.z, rideStart.yaw],
  'patan-square': [398.8, 4063.11, -2.2757],
  'durbar-square': [-1364.86, 619.11, -0.3447],
  boudhanath: [4079.19, -1181.98, -1.6594],
  dharahara: [-730.82, 1082.53, 1.3733],
  swayambhunath: [-3095.94, -610.23, -0.90475],
}
export function startPosition(id: StartId) {
  const [x, z, yaw] = spawns[id]
  return { x, z, yaw }
}
export type Handoff = {
  site: Site
  kind: 'pickup' | 'drop'
  variant: number
  label: string
}
export function address(stops: RideStop[], id: string, unit: number) {
  const district = stops.find((s) => s.id === id)!.name
  return district + ' · No. ' + unit
}
