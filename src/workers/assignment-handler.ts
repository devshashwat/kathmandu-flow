import { assignmentSteps } from '../core/assignment'
import type { TrafficNetwork } from '../core/types'
import { sameRequest, type AssignmentRequest, type AssignmentResponse } from './protocol'

function yieldToMessages(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 0))
}

export function createAssignmentHandler(
  send: (message: AssignmentResponse) => void,
  checkpoint = yieldToMessages,
): (message: AssignmentRequest) => void {
  type RunRequest = Extract<AssignmentRequest, { type: 'RUN_ASSIGNMENT' }>
  let network: TrafficNetwork | undefined
  let active: { message: RunRequest; cancelled: boolean } | undefined

  async function run(message: RunRequest): Promise<void> {
    const { requestId, networkVersion, scenarioVersion, seed } = message
    const identity = { requestId, networkVersion, scenarioVersion, seed }
    if (active) active.cancelled = true
    const job = { message, cancelled: false }
    active = job

    try {
      if (!network || network.version !== networkVersion) {
        throw new Error('The requested network version is not loaded.')
      }
      if (!Number.isSafeInteger(scenarioVersion) || scenarioVersion < 0) {
        throw new Error('The scenario version must be a nonnegative integer.')
      }
      if (!Number.isSafeInteger(seed) || seed < 0) {
        throw new Error('The seed must be a nonnegative integer.')
      }

      const steps = assignmentSteps(network, message.settings)
      let nextProgress = 0
      let nextCheckpoint = 0
      while (!job.cancelled) {
        const step = steps.next()
        if (step.done) {
          if (nextProgress === 0) {
            const { iterations, relativeGap } = step.value
            send({ ...identity, type: 'PROGRESS', progress: { iterations, relativeGap } })
          }
          send({ ...identity, type: 'RESULT', result: step.value })
          return
        }
        const now = performance.now()
        if (now >= nextProgress) {
          send({ ...identity, type: 'PROGRESS', progress: step.value })
          nextProgress = now + 100
        }
        if (now >= nextCheckpoint) {
          await checkpoint()
          nextCheckpoint = performance.now() + 8
        }
      }
      send({ ...identity, type: 'CANCELLED' })
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Assignment failed.'
      send({ ...identity, type: 'ERROR', message: errorMessage })
    } finally {
      if (active === job) active = undefined
    }
  }

  return (message) => {
    if (message.type === 'LOAD_NETWORK') {
      if (message.network.version !== message.networkVersion) {
        const { requestId, networkVersion, scenarioVersion, seed } = message
        send({
          requestId,
          networkVersion,
          scenarioVersion,
          seed,
          type: 'ERROR',
          message: 'The loaded network does not match its declared version.',
        })
      } else {
        network = message.network
      }
    } else if (message.type === 'RUN_ASSIGNMENT') {
      void run(message)
    } else if (active && sameRequest(active.message, message)) {
      active.cancelled = true
    }
  }
}
