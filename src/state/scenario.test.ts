import { describe, expect, it } from 'vitest'
import {
  parseScenario,
  readScenarioFile,
  serializeScenario,
  type ClosureScenario,
} from './scenario'

const network = {
  baseNetworkVersion: 'network-1',
  demandVersion: 'demand-1',
  knownEdgeIds: new Set(['way-4:backward', 'way-4:forward']),
}

const scenario: ClosureScenario = {
  id: 'experiment',
  name: 'Road closure',
  baseNetworkVersion: network.baseNetworkVersion,
  demandVersion: network.demandVersion,
  seed: 1,
  closedEdgeIds: ['way-4:backward', 'way-4:forward'],
  mode: 'so',
}

describe('closure scenario files', () => {
  it('round-trips closed directions and assignment settings deterministically', () => {
    const text = serializeScenario(scenario)
    const reversedScenario = { ...scenario, closedEdgeIds: ['way-4:forward', 'way-4:backward'] }

    expect(text).toBe(serializeScenario(reversedScenario))
    expect(parseScenario(text, network)).toEqual(scenario)
  })

  it('rejects malformed JSON and incompatible versions', () => {
    expect(() => parseScenario('{invalid', network)).toThrow('valid JSON')
    expect(() => parseScenario('{"schemaVersion":2}', network)).toThrow('version 1')
    expect(() =>
      parseScenario(serializeScenario({ ...scenario, demandVersion: 'demand-2' }), network),
    ).toThrow('different road network or demand version')
  })

  it('rejects an unknown edge, duplicate closure, or unsupported intervention', () => {
    const unknownEdge = serializeScenario({ ...scenario, closedEdgeIds: ['missing-edge'] })
    const text = serializeScenario(scenario)

    expect(() => parseScenario(unknownEdge, network)).toThrow('unknown or repeated road')
    expect(() => parseScenario(text.replace('way-4:forward', 'way-4:backward'), network)).toThrow(
      'unknown or repeated road',
    )
    expect(() => parseScenario(text.replace('CLOSE_EDGE', 'SET_SPEED'), network)).toThrow(
      'supports road closures',
    )
  })

  it('enforces the byte limit before reading uploads, including multibyte text', async () => {
    const file = new File(['क'.repeat(22_000)], 'oversized.json', { type: 'application/json' })

    expect(() => parseScenario('क'.repeat(22_000), network)).toThrow('64 KiB')
    await expect(readScenarioFile(file, network)).rejects.toThrow('64 KiB')
  })
})
