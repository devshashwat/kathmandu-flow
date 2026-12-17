// Stop a stalled connection or response body from keeping a ride on the
// loading screen forever. A caller may still cancel earlier on unmount.
export function fetchWithTimeout(url: string, timeout = 8000, cancel?: AbortSignal) {
  if (
    typeof AbortSignal.timeout === 'function' &&
    (!cancel || typeof AbortSignal.any === 'function')
  ) {
    const deadline = AbortSignal.timeout(timeout)
    return fetch(url, { signal: cancel ? AbortSignal.any([cancel, deadline]) : deadline })
  }
  // Older WebKit lacks signal composition. Keep the deadline alive until the
  // response body has had its chance to arrive, even after headers resolve.
  const controller = new AbortController()
  const abort = () => {
    cancel?.removeEventListener('abort', abort)
    clearTimeout(timer)
    controller.abort()
  }
  const timer = setTimeout(abort, timeout)
  cancel?.addEventListener('abort', abort, { once: true })
  if (cancel?.aborted) abort()
  return fetch(url, { signal: controller.signal })
}
