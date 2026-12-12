import type { LayerSpecification, VectorSourceSpecification } from 'maplibre-gl'
import type { Road } from '../data'

export function citySource(): VectorSourceSpecification {
  return {
    type: 'vector',
    tiles: [new URL(import.meta.env.BASE_URL, document.baseURI).href + 'data/city/{z}/{x}/{y}.pbf'],
    bounds: [85.277144, 27.667949, 85.373126, 27.750003],
    minzoom: 15,
    maxzoom: 15,
  }
}

const ground = { source: 'city', 'source-layer': 'city', minzoom: 15 } as const

export const cityGround: LayerSpecification[] = [
  {
    ...ground,
    id: 'gardens',
    type: 'fill',
    filter: ['==', 'kind', 'garden'],
    paint: { 'fill-color': '#b4c995' },
  },
  {
    ...ground,
    id: 'paths',
    type: 'line',
    filter: ['==', 'kind', 'lane'],
    paint: {
      'line-color': '#fffcf3',
      'line-width': ['interpolate', ['linear'], ['zoom'], 15, 1, 17, 4, 19, 13],
    },
  },
  {
    ...ground,
    id: 'building-shade',
    type: 'fill',
    filter: ['==', 'kind', 'building'],
    paint: {
      'fill-color': '#765336',
      'fill-opacity': 0.22,
      'fill-translate-anchor': 'viewport',
      'fill-translate': [
        'interpolate',
        ['exponential', 2],
        ['zoom'],
        15,
        ['literal', [1.4, 1.2]],
        19,
        ['literal', [25, 21]],
      ],
    },
  },
]

export const buildings: LayerSpecification[] = [
  {
    ...ground,
    id: 'blocks',
    type: 'fill-extrusion',
    filter: ['==', 'kind', 'building'],
    paint: {
      'fill-extrusion-color': [
        'match',
        ['get', 'paint'],
        0,
        '#d99468',
        1,
        '#e4a783',
        2,
        '#cc7856',
        3,
        '#fff4d9',
        4,
        '#d8dfce',
        5,
        '#e8bc9d',
        6,
        '#fff7df',
        7,
        '#f5ca91',
        8,
        '#dac1ae',
        '#fff0ce',
      ],
      'fill-extrusion-height': ['get', 'h'],
      'fill-extrusion-vertical-gradient': true,
    },
  },
  {
    ...ground,
    id: 'roofs',
    type: 'fill-extrusion',
    filter: ['==', 'kind', 'building'],
    paint: {
      'fill-extrusion-color': [
        'match',
        ['get', 'paint'],
        0,
        '#bc6346',
        2,
        '#c55737',
        4,
        '#97adb2',
        6,
        '#c17a5f',
        8,
        '#e29c74',
        '#f9e7ce',
      ],
      'fill-extrusion-base': ['get', 'h'],
      'fill-extrusion-height': ['+', 0.7, ['get', 'h']],
    },
  },
]

// Halfway along the line, including two-point segments with no interior node.
export function roadCenter(road: Road): [number, number] {
  const points = road.coordinates
  const lengths = points
    .slice(1)
    .map(([lng, lat], i) => Math.hypot((lng - points[i][0]) * 0.885, lat - points[i][1]))
  let remaining = lengths.reduce((sum, n) => sum + n, 0) / 2
  for (let i = 0; i < lengths.length; i++) {
    if (remaining <= lengths[i] && lengths[i] > 0) {
      const fraction = remaining / lengths[i]
      const [lng, lat] = points[i]
      return [lng + (points[i + 1][0] - lng) * fraction, lat + (points[i + 1][1] - lat) * fraction]
    }
    remaining -= lengths[i]
  }
  return points[0]
}
