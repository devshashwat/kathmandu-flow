import type {
  AssignmentProgress,
  AssignmentResult,
  AssignmentSettings,
  TrafficNetwork,
} from '../core/types'
import {
  sameRequest,
  type AssignmentRequest,
  type AssignmentResponse,
  type RequestIdentity,
} from './protocol'

export interface AssignmentRun extends AssignmentSettings {
  network: TrafficNetwork
  scenarioVersion: number
  seed: number
  onProgress?: (progress: AssignmentProgress) => void
}

interface WorkerEndpoint {
  postMessage(message: AssignmentRequest): void
  terminate(): void
  onmessage: Worker['onmessage']
  onerror: Worker['onerror']
}

interface InFlight {
  identity: RequestIdentity
  resolve: (result: AssignmentResult) => void
  reject: (error: Error) => void
  onProgress: AssignmentRun['onProgress']
}

export function createAssignmentClient(
  makeWorker: () => WorkerEndpoint = () =>
    new Worker(new URL('./assignment.worker.ts', import.meta.url), { type: 'module' }),
) {
  let worker: WorkerEndpoint | undefined
  let loadedVersion: string | undefined
  let pending: InFlight | undefined
  let requestId = 0
  let disposed = false

  function cancel(): void {
    const cancelled = pending
    if (!cancelled) return
    pending = undefined
    cancelled.reject(new DOMException('Assignment cancelled.', 'AbortError'))
    worker?.postMessage({ ...cancelled.identity, type: 'CANCEL' })
  }

  function getWorker(): WorkerEndpoint {
    if (worker) return worker
    const endpoint = makeWorker()
    worker = endpoint

    endpoint.onmessage = (event: MessageEvent<AssignmentResponse>) => {
      const message = event.data
      const current = pending
      if (worker !== endpoint || !current || !sameRequest(current.identity, message)) return
      if (message.type === 'PROGRESS') {
        current.onProgress?.(message.progress)
        return
      }

      pending = undefined
      if (message.type === 'RESULT') current.resolve(message.result)
      else if (message.type === 'ERROR') current.reject(new Error(message.message))
      else current.reject(new DOMException('Assignment cancelled.', 'AbortError'))
    }

    endpoint.onerror = (event) => {
      if (worker !== endpoint) return
      const current = pending
      pending = undefined
      loadedVersion = undefined
      worker = undefined
      endpoint.terminate()
      current?.reject(new Error(event.message || 'The assignment worker stopped.'))
    }
    return endpoint
  }

  function run(input: AssignmentRun): Promise<AssignmentResult> {
    const { network, scenarioVersion, seed, onProgress, ...settings } = input
    return new Promise((resolve, reject) => {
      if (disposed) {
        reject(new Error('The assignment worker is closed.'))
        return
      }
      cancel()
      const identity = {
        requestId: ++requestId,
        networkVersion: network.version,
        scenarioVersion,
        seed,
      }
      const endpoint = getWorker()
      pending = { identity, resolve, reject, onProgress }
      try {
        if (loadedVersion !== network.version) {
          endpoint.postMessage({ ...identity, type: 'LOAD_NETWORK', network })
          loadedVersion = network.version
        }
        endpoint.postMessage({ ...identity, type: 'RUN_ASSIGNMENT', settings })
      } catch (error) {
        pending = undefined
        loadedVersion = undefined
        reject(error)
      }
    })
  }

  function dispose(): void {
    disposed = true
    cancel()
    worker?.terminate()
    worker = undefined
    loadedVersion = undefined
  }

  return { run, cancel, dispose }
}
