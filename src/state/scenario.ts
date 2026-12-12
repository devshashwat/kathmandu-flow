const SCHEMA_VERSION = 1
const MAX_FILE_BYTES = 64 * 1024
export const MAX_CLOSURES = 500
const MAX_LABEL_LENGTH = 120
const MAX_SEED = 0xffffffff

export interface ClosureScenario {
  id: string
  name: string
  baseNetworkVersion: string
  demandVersion: string
  seed: number
  closedEdgeIds: readonly string[]
  mode: 'ue' | 'so'
}

export interface ScenarioNetwork {
  baseNetworkVersion: string
  demandVersion: string
  knownEdgeIds: ReadonlySet<string>
}

export function serializeScenario(scenario: ClosureScenario): string {
  const interventions = [...new Set(scenario.closedEdgeIds)].sort().map((edgeId) => ({
    type: 'CLOSE_EDGE',
    edgeId,
  }))

  return `${JSON.stringify(
    {
      schemaVersion: SCHEMA_VERSION,
      id: scenario.id,
      name: scenario.name,
      baseNetworkVersion: scenario.baseNetworkVersion,
      demandVersion: scenario.demandVersion,
      seed: scenario.seed,
      interventions,
      assignment: { mode: scenario.mode },
      metadata: { classification: 'hypothetical' },
    },
    null,
    2,
  )}\n`
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isLabel(value: unknown): value is string {
  return typeof value === 'string' && value.trim() !== '' && value.length <= MAX_LABEL_LENGTH
}

function checkFileSize(byteLength: number): void {
  if (byteLength > MAX_FILE_BYTES) {
    throw new Error('Choose a scenario file that is 64 KiB or smaller.')
  }
}

export function parseScenario(content: string, network: ScenarioNetwork): ClosureScenario {
  checkFileSize(content.length)
  checkFileSize(new TextEncoder().encode(content).byteLength)

  let document: unknown
  try {
    document = JSON.parse(content)
  } catch {
    throw new Error('The scenario file must contain valid JSON.')
  }

  if (!isRecord(document) || document.schemaVersion !== SCHEMA_VERSION) {
    throw new Error('Choose a Kathmandu Flow version 1 scenario file.')
  }

  const { id, name, baseNetworkVersion, demandVersion, seed, interventions, assignment, metadata } =
    document
  if (
    !isLabel(id) ||
    !isLabel(name) ||
    !isLabel(baseNetworkVersion) ||
    !isLabel(demandVersion) ||
    typeof seed !== 'number' ||
    !Number.isInteger(seed) ||
    seed < 0 ||
    seed > MAX_SEED
  ) {
    throw new Error('The scenario file has invalid identifying information.')
  }

  if (
    baseNetworkVersion !== network.baseNetworkVersion ||
    demandVersion !== network.demandVersion
  ) {
    throw new Error('This scenario uses a different road network or demand version.')
  }

  if (!isRecord(assignment) || (assignment.mode !== 'ue' && assignment.mode !== 'so')) {
    throw new Error('Choose a scenario with a supported assignment model.')
  }

  if (!isRecord(metadata) || metadata.classification !== 'hypothetical') {
    throw new Error('The scenario must label its road edits as hypothetical.')
  }

  if (!Array.isArray(interventions) || interventions.length > MAX_CLOSURES) {
    throw new Error('A scenario may contain up to 500 road closures.')
  }

  const closedEdgeIds = new Set<string>()
  for (const intervention of interventions) {
    if (
      !isRecord(intervention) ||
      intervention.type !== 'CLOSE_EDGE' ||
      !isLabel(intervention.edgeId)
    ) {
      throw new Error(
        'This version of Kathmandu Flow supports road closures in imported scenarios.',
      )
    }

    if (!network.knownEdgeIds.has(intervention.edgeId) || closedEdgeIds.has(intervention.edgeId)) {
      throw new Error('The scenario contains an unknown or repeated road closure.')
    }

    closedEdgeIds.add(intervention.edgeId)
  }

  return {
    id,
    name,
    baseNetworkVersion,
    demandVersion,
    seed,
    closedEdgeIds: [...closedEdgeIds].sort(),
    mode: assignment.mode,
  }
}

export async function readScenarioFile(
  file: File,
  network: ScenarioNetwork,
): Promise<ClosureScenario> {
  checkFileSize(file.size)
  return parseScenario(await file.text(), network)
}
