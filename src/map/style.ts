import type { ExpressionSpecification, LayerSpecification, StyleSpecification } from 'maplibre-gl'
import type { FeatureCollection, LineString } from 'geojson'
import type { ContextData } from './model'
import { mapColors } from './model'

export const roadSource = 'scenario-roads'
export const contextSource = 'city-context'
export const boundaryLayers = ['district-fill', 'district-outline']
export const labelLayers = ['place-names', 'minor-place-names', 'water-names']
export const operationalRoadLayers = ['road-surface']

const primary: ExpressionSpecification = ['boolean', ['get', 'primary'], false]
const closed: ExpressionSpecification = ['boolean', ['feature-state', 'closed'], false]
const selected: ExpressionSpecification = ['boolean', ['feature-state', 'selected'], false]
const changed: ExpressionSpecification = ['boolean', ['feature-state', 'change'], false]
const ratio: ExpressionSpecification = ['number', ['feature-state', 'ratio'], -1]
const difference: ExpressionSpecification = ['number', ['feature-state', 'difference'], 0]
const meaningfulDifference: ExpressionSpecification = ['>=', ['abs', difference], 0.04]

function type(kind: string): ExpressionSpecification {
  return ['==', ['get', 'kind'], kind]
}

function types(...kinds: string[]): ExpressionSpecification {
  return ['in', ['get', 'kind'], ['literal', kinds]]
}

function geometry(typeName: 'Polygon' | 'LineString' | 'Point'): ExpressionSpecification {
  return ['==', ['geometry-type'], typeName]
}

function contextLine(
  id: string,
  filter: ExpressionSpecification,
  color: string,
  width: number | ExpressionSpecification,
): LayerSpecification {
  return {
    id,
    type: 'line',
    source: contextSource,
    filter,
    layout: { 'line-cap': 'round', 'line-join': 'round' },
    paint: { 'line-color': color, 'line-width': width },
  }
}

function textSprite(
  id: string,
  filter: ExpressionSpecification,
  prefix: string,
  minzoom = 0,
): LayerSpecification {
  return {
    id,
    type: 'symbol',
    source: contextSource,
    minzoom,
    filter: ['all', geometry('Point'), ['has', 'name'], filter],
    layout: {
      'icon-image': ['concat', `${prefix}:`, ['get', 'name']],
      'icon-allow-overlap': false,
      'icon-ignore-placement': false,
      'icon-padding': 5,
    },
  }
}

export function mapStyle(
  context: ContextData,
  roads: FeatureCollection<LineString>,
): StyleSpecification {
  return {
    version: 8,
    sources: {
      [roadSource]: { type: 'geojson', data: roads, promoteId: 'id', maxzoom: 16, tolerance: 0.2 },
      [contextSource]: { type: 'geojson', data: context, maxzoom: 14, tolerance: 0.5 },
    },
    layers: [
      { id: 'paper', type: 'background', paint: { 'background-color': mapColors.paper } },
      {
        id: 'district-fill',
        type: 'fill',
        source: contextSource,
        filter: ['all', type('boundary'), geometry('Polygon')],
        paint: { 'fill-color': '#f4ede1', 'fill-opacity': 0.43 },
      },
      {
        id: 'open-space',
        type: 'fill',
        source: contextSource,
        filter: ['all', types('park', 'green', 'forest', 'garden'), geometry('Polygon')],
        paint: { 'fill-color': mapColors.park, 'fill-opacity': 0.87 },
      },
      {
        id: 'water',
        type: 'fill',
        source: contextSource,
        filter: ['all', types('water', 'river'), geometry('Polygon')],
        paint: { 'fill-color': mapColors.water, 'fill-opacity': 0.92 },
      },
      contextLine(
        'rivers',
        ['all', types('river', 'water'), geometry('LineString')],
        mapColors.water,
        ['interpolate', ['exponential', 1.3], ['zoom'], 10, 2.1, 12, 4.0, 15, 8.2],
      ),
      contextLine('alley-lines', types('alley', 'path', 'minor-road'), '#f7f2e8', [
        'interpolate',
        ['linear'],
        ['zoom'],
        10,
        0.42,
        12,
        0.75,
        15,
        1.65,
      ]),
      contextLine(
        'local-road-casing',
        types('local-road', 'street', 'road'),
        mapColors.localCasing,
        ['interpolate', ['linear'], ['zoom'], 10, 0.75, 12, 1.63, 15, 3.8],
      ),
      contextLine('local-streets', types('local-road', 'street', 'road'), mapColors.localRoad, [
        'interpolate',
        ['linear'],
        ['zoom'],
        10,
        0.48,
        12,
        1.08,
        15,
        3.05,
      ]),
      contextLine('major-context-casing', types('major-road', 'primary-road'), '#d2c2af', [
        'interpolate',
        ['linear'],
        ['zoom'],
        10,
        1.05,
        12,
        2.26,
        15,
        5.15,
      ]),
      contextLine('major-context-streets', types('major-road', 'primary-road'), '#f7ecda', [
        'interpolate',
        ['linear'],
        ['zoom'],
        10,
        0.72,
        12,
        1.6,
        15,
        4.0,
      ]),
      {
        id: 'district-outline',
        type: 'line',
        source: contextSource,
        filter: type('boundary'),
        paint: {
          'line-color': mapColors.district,
          'line-opacity': 0.85,
          'line-width': 1.15,
          'line-dasharray': [4, 3],
        },
      },
      {
        id: 'road-casing',
        type: 'line',
        source: roadSource,
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': ['case', primary, mapColors.primaryCasing, mapColors.localCasing],
          'line-width': [
            'interpolate',
            ['linear'],
            ['zoom'],
            10,
            ['case', primary, 1.65, 0.9],
            12,
            ['case', primary, 3.2, 2.15],
            15,
            ['case', primary, 7.4, 4.6],
          ],
        },
      },
      {
        id: 'road-surface',
        type: 'line',
        source: roadSource,
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': ['case', primary, mapColors.primaryRoad, mapColors.localRoad],
          'line-width': [
            'interpolate',
            ['linear'],
            ['zoom'],
            10,
            ['case', primary, 1.16, 0.5],
            12,
            ['case', primary, 2.36, 1.55],
            15,
            ['case', primary, 5.9, 3.8],
          ],
        },
      },
      {
        id: 'traffic-volumes',
        type: 'line',
        source: roadSource,
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': [
            'step',
            ratio,
            mapColors.free,
            0.55,
            mapColors.moderate,
            0.85,
            mapColors.heavy,
          ],
          'line-width': ['step', ratio, 2, 0.55, 3.2, 0.85, 4.15],
          'line-opacity': [
            'case',
            ['all', ['!', closed], ['!', changed], ['>=', ratio, 0]],
            0.93,
            0,
          ],
        },
      },
      {
        id: 'traffic-increase',
        type: 'line',
        source: roadSource,
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': mapColors.increase,
          'line-width': ['step', ['abs', difference], 2.5, 0.2, 4.2],
          'line-opacity': [
            'case',
            ['all', changed, meaningfulDifference, ['>', difference, 0], ['!', closed]],
            0.97,
            0,
          ],
        },
      },
      {
        id: 'traffic-decrease',
        type: 'line',
        source: roadSource,
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': mapColors.decrease,
          'line-width': ['step', ['abs', difference], 2.5, 0.2, 4.2],
          'line-opacity': [
            'case',
            ['all', changed, meaningfulDifference, ['<', difference, 0], ['!', closed]],
            0.97,
            0,
          ],
          'line-dasharray': [2.4, 1.3],
        },
      },
      {
        id: 'selected-road-halo',
        type: 'line',
        source: roadSource,
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': '#fff9ed',
          'line-width': 10,
          'line-opacity': ['case', selected, 0.94, 0],
        },
      },
      {
        id: 'selected-road',
        type: 'line',
        source: roadSource,
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': mapColors.selected,
          'line-width': 4.4,
          'line-opacity': ['case', ['all', selected, ['!', closed]], 1, 0],
        },
      },
      {
        id: 'road-closure-bed',
        type: 'line',
        source: roadSource,
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': '#f6e8db',
          'line-width': 5.7,
          'line-opacity': ['case', closed, 0.94, 0],
        },
      },
      {
        id: 'road-closures',
        type: 'line',
        source: roadSource,
        layout: { 'line-cap': 'butt', 'line-join': 'round' },
        paint: {
          'line-color': mapColors.closed,
          'line-width': 3.85,
          'line-opacity': ['case', closed, 1, 0],
          'line-dasharray': [2, 1.45],
        },
      },
      textSprite(
        'place-names',
        ['all', types('neighborhood', 'place'), ['<=', ['number', ['get', 'rank'], 1], 1]],
        'place',
      ),
      textSprite(
        'minor-place-names',
        [
          'any',
          type('landmark'),
          ['all', types('neighborhood', 'place'), ['>', ['number', ['get', 'rank'], 1], 1]],
        ],
        'minor',
        11.55,
      ),
      textSprite('water-names', types('river-label', 'water-label'), 'water', 11.55),
    ],
  }
}

export function drawLabel(key: string) {
  const delimiter = key.indexOf(':')
  if (delimiter < 1) return undefined
  const kind = key.slice(0, delimiter)
  if (!['place', 'minor', 'water'].includes(kind)) return undefined
  const name = key.slice(delimiter + 1)
  const label = kind === 'place' ? name.toLocaleUpperCase('en-US') : name
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('2d', { willReadFrequently: true })
  if (!context) return undefined
  const pixelRatio = 2
  const font =
    kind === 'place'
      ? '600 10px system-ui, sans-serif'
      : kind === 'water'
        ? 'italic 11px Georgia, serif'
        : '500 10px system-ui, sans-serif'
  context.font = font
  canvas.width = Math.ceil((context.measureText(label).width + 10) * pixelRatio)
  canvas.height = 20 * pixelRatio
  context.scale(pixelRatio, pixelRatio)
  context.font = font
  context.textAlign = 'center'
  context.textBaseline = 'middle'
  context.lineWidth = 2.8
  context.lineJoin = 'round'
  context.strokeStyle = '#f5f0e5'
  context.fillStyle = kind === 'water' ? '#446a71' : kind === 'place' ? '#5d544b' : '#6c665b'
  context.strokeText(label, canvas.width / (2 * pixelRatio), 10)
  context.fillText(label, canvas.width / (2 * pixelRatio), 10)
  return { image: context.getImageData(0, 0, canvas.width, canvas.height), pixelRatio }
}
