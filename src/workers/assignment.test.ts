import { describe, expect, test, vi } from 'vitest'
import { solveAssignment } from '../core/assignment'
import { braessNetwork, braessShortcutId } from '../core/fixtures/braess'
import { createAssignmentClient } from './assignment-client'
import { createAssignmentHandler } from './assignment-handler'
import type { AssignmentRequest, AssignmentResponse } from './protocol'

const identity = {
  requestId: 1,
  networkVersion: braessNetwork.version,
  scenarioVersion: 0,
  seed: 7,
}
const load = { ...identity, type: 'LOAD_NETWORK', network: braessNetwork } as const
const run = {
  ...identity,
  type: 'RUN_ASSIGNMENT',
  settings: { mode: 'ue', closedEdgeIds: [braessShortcutId] },
} as const

class TestWorker {
  onmessage: ((event: MessageEvent<AssignmentResponse>) => void) | null = null
  onerror: ((event: ErrorEvent) => void) | null = null
  readonly sent: AssignmentRequest[] = []
  terminated = false

  postMessage(message: AssignmentRequest): void {
    this.sent.push(message)
  }

  terminate(): void {
    this.terminated = true
  }

  respond(data: AssignmentResponse): void {
    this.onmessage?.(new MessageEvent('message', { data }))
  }
}

describe('assignment worker handler', () => {
  test('loads, emits progress, and returns the numerical result with request identity', async () => {
    const messages: AssignmentResponse[] = []
    const handle = createAssignmentHandler((message) => messages.push(message))
    handle(load)
    handle(run)
    await vi.waitFor(() => expect(messages.at(-1)?.type).toBe('RESULT'))
    expect(messages[0]).toMatchObject({ ...identity, type: 'PROGRESS' })
    expect(messages.at(-1)).toMatchObject({
      ...identity,
      type: 'RESULT',
      result: { converged: true, meanTravelTimeSeconds: 3900 },
    })
  })

  test('acknowledges matching cancellation before resuming the calculation', async () => {
    const messages: AssignmentResponse[] = []
    let release: (() => void) | undefined
    const handle = createAssignmentHandler(
      (message) => messages.push(message),
      () => new Promise<void>((resolve) => (release = resolve)),
    )
    handle(load)
    handle(run)
    expect(messages.at(-1)?.type).toBe('PROGRESS')
    handle({ ...identity, type: 'CANCEL', scenarioVersion: 1 })
    handle({ ...identity, type: 'CANCEL' })
    release?.()
    await vi.waitFor(() => expect(messages.at(-1)).toEqual({ ...identity, type: 'CANCELLED' }))
    expect(messages.some((message) => message.type === 'RESULT')).toBe(false)
  })

  test('rejects a network version mismatch and invalid scenarios', () => {
    const messages: AssignmentResponse[] = []
    const handle = createAssignmentHandler((message) => messages.push(message))
    handle({ ...load, networkVersion: 'incorrect' })
    expect(messages.at(-1)).toMatchObject({
      type: 'ERROR',
      message: expect.stringMatching('match'),
    })
    handle(load)
    handle({ ...run, networkVersion: 'incorrect' })
    expect(messages.at(-1)).toMatchObject({
      type: 'ERROR',
      message: expect.stringMatching('loaded'),
    })
    handle({ ...run, scenarioVersion: -1 })
    expect(messages.at(-1)).toMatchObject({
      type: 'ERROR',
      message: expect.stringMatching('scenario'),
    })
    handle({ ...run, settings: { mode: 'ue', closedEdgeIds: ['unknown'] } })
    expect(messages.at(-1)).toMatchObject({
      type: 'ERROR',
      message: expect.stringMatching('closed edge'),
    })
  })
})

describe('assignment worker client', () => {
  test('rejects superseded work and ignores stale responses and progress', async () => {
    const worker = new TestWorker()
    const client = createAssignmentClient(() => worker)
    const onProgress = vi.fn()
    const first = client.run({ network: braessNetwork, mode: 'ue', scenarioVersion: 0, seed: 7 })
    const firstRejection = expect(first).rejects.toMatchObject({ name: 'AbortError' })
    const second = client.run({
      network: braessNetwork,
      mode: 'so',
      scenarioVersion: 1,
      seed: 7,
      onProgress,
    })
    await firstRejection
    const result = solveAssignment(braessNetwork, { mode: 'so' })

    expect(worker.sent.map((message) => message.type)).toEqual([
      'LOAD_NETWORK',
      'RUN_ASSIGNMENT',
      'CANCEL',
      'RUN_ASSIGNMENT',
    ])
    worker.respond({ ...identity, type: 'RESULT', result })
    worker.respond({
      ...identity,
      requestId: 2,
      type: 'PROGRESS',
      progress: { iterations: 1, relativeGap: 0.2 },
    })
    expect(onProgress).not.toHaveBeenCalled()

    const secondIdentity = { ...identity, requestId: 2, scenarioVersion: 1 }
    const progress = { iterations: 2, relativeGap: 0.03 }
    worker.respond({ ...secondIdentity, type: 'PROGRESS', progress })
    worker.respond({ ...secondIdentity, type: 'RESULT', result })
    await expect(second).resolves.toEqual(result)
    expect(onProgress).toHaveBeenCalledExactlyOnceWith(progress)
    client.dispose()
    expect(worker.terminated).toBe(true)
  })

  test('surfaces worker failures and starts a new worker on the next run', async () => {
    const failedWorker = new TestWorker()
    const replacementWorker = new TestWorker()
    const makeWorker = vi.fn().mockReturnValueOnce(failedWorker).mockReturnValue(replacementWorker)
    const client = createAssignmentClient(makeWorker)
    const settings = { network: braessNetwork, mode: 'ue', scenarioVersion: 0, seed: 7 } as const
    const first = client.run(settings)
    failedWorker.onerror?.({ message: 'Worker could not start.' } as ErrorEvent)
    await expect(first).rejects.toThrow('Worker could not start.')
    expect(failedWorker.terminated).toBe(true)

    const next = client.run(settings)
    const cancellation = expect(next).rejects.toMatchObject({ name: 'AbortError' })
    expect(replacementWorker.sent[0]?.type).toBe('LOAD_NETWORK')
    client.cancel()
    await cancellation
    expect(replacementWorker.sent.at(-1)?.type).toBe('CANCEL')
    client.dispose()
    await expect(client.run(settings)).rejects.toThrow('worker is closed')
  })
})
