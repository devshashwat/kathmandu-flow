import { createAssignmentHandler } from './assignment-handler'
import type { AssignmentRequest, AssignmentResponse } from './protocol'

const workerScope = globalThis as unknown as {
  onmessage: ((event: MessageEvent<AssignmentRequest>) => void) | null
  postMessage(message: AssignmentResponse): void
}

const handle = createAssignmentHandler((message) => workerScope.postMessage(message))
workerScope.onmessage = ({ data }) => handle(data)
