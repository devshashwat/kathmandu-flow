import type {
  AssignmentProgress,
  AssignmentResult,
  AssignmentSettings,
  TrafficNetwork,
} from '../core/types'

export interface RequestIdentity {
  requestId: number
  networkVersion: string
  scenarioVersion: number
  seed: number
}

export type AssignmentRequest =
  | (RequestIdentity & { type: 'LOAD_NETWORK'; network: TrafficNetwork })
  | (RequestIdentity & { type: 'RUN_ASSIGNMENT'; settings: AssignmentSettings })
  | (RequestIdentity & { type: 'CANCEL' })

export type AssignmentResponse =
  | (RequestIdentity & { type: 'PROGRESS'; progress: AssignmentProgress })
  | (RequestIdentity & { type: 'RESULT'; result: AssignmentResult })
  | (RequestIdentity & { type: 'CANCELLED' })
  | (RequestIdentity & { type: 'ERROR'; message: string })

export function sameRequest(expected: RequestIdentity, actual: RequestIdentity): boolean {
  return (
    expected.requestId === actual.requestId &&
    expected.networkVersion === actual.networkVersion &&
    expected.scenarioVersion === actual.scenarioVersion &&
    expected.seed === actual.seed
  )
}
