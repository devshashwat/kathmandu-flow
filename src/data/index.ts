import type { OdDemand, TrafficNetwork } from '../core/types'

export interface Road {
  id: string
  name: string
  nameNe?: string
  highway: string
  lengthMeters: number
  speedKph: number
  lanes: number
  direction: 'one-way' | 'two-way'
  capacityPcuPerHour: number
  flowEdgeIds: string[]
  source: 'OpenStreetMap' | 'Kathmandu Flow'
  attributeStatus: 'estimated' | 'synthetic'
  coordinates: [number, number][]
  speedSource: 'OSM tag' | 'Class default'
  lanesSource: 'OSM tag' | 'Class default'
  capacitySource: 'Engineering assumption'
  scope: 'KMC' | 'Boundary support'
  osmWayId?: number
  osmTags?: Record<string, string>
  trafficSignalAtEndpoint?: boolean
}

interface DataFile {
  path: string
  sha256: string
  bytes: number
  schemaVersion: number
}

export interface DataManifest {
  schemaVersion: 1
  generatedAt: string
  network: {
    version: string
    source: 'OpenStreetMap' | 'Kathmandu Flow'
    sourceSnapshot: string
    sourceUrl: string
    license: string
    checksumSha256: string
    crsDisplay: 'EPSG:4326'
    crsAnalysis: 'EPSG:32645'
    files: DataFile[]
    scope: string
    roadCount: number
    directedEdgeCount: number
    nodeCount: number
    gatewayCount: number
    boundaryUrl?: string
  }
  demand: {
    source: 'Synthetic'
    version: string
    description: string
    totalPcuPerHour: number
    file: DataFile
  }
  generator: string
  observations: []
}

export interface NetworkBundle {
  network: TrafficNetwork
  roads: Road[]
  manifest: DataManifest
}

interface NetworkAsset {
  schemaVersion: number
  network: Omit<TrafficNetwork, 'demand'>
  roads: Road[]
}

interface DemandAsset {
  schemaVersion: number
  version: string
  baseNetworkVersion: string
  totalPcuPerHour: number
  demand: OdDemand[]
}

function dataUrl(path: string) {
  return `${import.meta.env.BASE_URL}data/${path}`
}

export const mapContextUrl = dataUrl('network/kathmandu-context.geojson')
export const manifestUrl = dataUrl('manifest.json')
export const roadNetworkUrl = dataUrl('network/kathmandu-network.json')
export const demandUrl = dataUrl('fixtures/kathmandu-demand.json')

async function readAsset<T>(url: string): Promise<T> {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`Could not load the local Kathmandu data (${response.status}).`)
  }
  return (await response.json()) as T
}

export async function loadDataManifest(): Promise<DataManifest> {
  const manifest = await readAsset<DataManifest>(manifestUrl)
  if (
    manifest?.schemaVersion !== 1 ||
    !manifest.network?.version ||
    !manifest.demand?.version ||
    !Array.isArray(manifest.network.files)
  ) {
    throw new Error('The local map manifest uses an unsupported schema.')
  }
  return manifest
}

export async function loadNetworkBundle(): Promise<NetworkBundle> {
  const [manifest, asset, demand] = await Promise.all([
    loadDataManifest(),
    readAsset<NetworkAsset>(roadNetworkUrl),
    readAsset<DemandAsset>(demandUrl),
  ])
  if (
    asset.schemaVersion !== 1 ||
    demand.schemaVersion !== 1 ||
    asset.network.version !== manifest.network.version ||
    demand.baseNetworkVersion !== asset.network.version ||
    demand.version !== manifest.demand.version ||
    asset.roads.length !== manifest.network.roadCount ||
    asset.network.edges.length !== manifest.network.directedEdgeCount ||
    demand.totalPcuPerHour !== manifest.demand.totalPcuPerHour
  ) {
    throw new Error('The local map and demand files are from different snapshot versions.')
  }
  return {
    manifest,
    roads: asset.roads,
    network: { ...asset.network, demand: demand.demand },
  }
}
