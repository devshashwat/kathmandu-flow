import { readFileSync } from 'node:fs'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { MeshLambertMaterial } from 'three'
import { district, tile } from './district'
import { dry } from './cover'
import { streamDistrict, type RequestDistrict } from './rideDistrict'
import { fetchWithTimeout } from './streetFetch'
import type { Point } from './geometry'

describe('Street streaming', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.useRealTimers()
  })

  it('evicts a failed tile for retry and reuses an in-flight download', async () => {
    const path = 'public/data/city/15/24149/13757.pbf'
    const request = vi
      .fn()
      .mockResolvedValueOnce(new Response('', { status: 503 }))
      .mockResolvedValueOnce(new Response(readFileSync(path)))
    vi.stubGlobal('fetch', request)
    await expect(tile(24149, 13757)).rejects.toThrow('Missing city tile')
    const first = tile(24149, 13757)
    expect(tile(24149, 13757)).toBe(first)
    expect((await first).layers.city.length).toBeGreaterThan(0)
    expect(request).toHaveBeenCalledTimes(2)
  })

  it('returns fresh mutable rings after street fitting and restores the Bagmati at Pashupati', async () => {
    const home: Point = [85.3486653, 27.7104646]
    const fetcher = vi.fn(
      async (url: string) => new Response(readFileSync('public/' + url.replace(/^\//, ''))),
    )
    vi.stubGlobal('fetch', fetcher)
    const first = await district(home)
    const downloads = fetcher.mock.calls.length
    expect(first.partial).toBe(false)
    expect(
      first.features.some(
        (f) => f.kind === 'river' && f.ring.some(([x, z]) => Math.hypot(x - 35.9, z - 27.7) < 1),
      ),
    ).toBe(true)
    const wall = first.features.find((f) => f.kind === 'building')!
    const x = wall.ring[0][0]
    wall.ring[0][0] += 77
    wall.width = 99
    const again = await district(home)
    expect(fetcher).toHaveBeenCalledTimes(downloads)
    const reopened = again.features.find((f) => f.kind === 'building')!
    expect(reopened.ring[0][0]).toBe(x)
    expect(reopened.width).toBeUndefined()
  })

  it('bounds a slow request and preserves explicit unmount cancellation', async () => {
    vi.stubGlobal(
      'fetch',
      (_url: string, { signal }: RequestInit) =>
        new Promise((_resolve, reject) => {
          signal!.addEventListener('abort', () => reject(signal!.reason))
        }),
    )
    const cancel = new AbortController()
    const mounted = fetchWithTimeout('map', 5000, cancel.signal)
    cancel.abort()
    await expect(mounted).rejects.toMatchObject({ name: 'AbortError' })
    await expect(fetchWithTimeout('tile', 10)).rejects.toMatchObject({ name: 'TimeoutError' })
  })

  it('settles interrupted builds, recovers after worker failure and cancels every timer', async () => {
    vi.useFakeTimers()
    const workers: Builder[] = []
    class Builder {
      constructor() {
        workers.push(this)
      }
      terminate = vi.fn()
      onmessage?: ({ data }: { data: { parts: [] } }) => void
      onerror?: () => void
      postMessage(req: RequestDistrict) {
        expect(req.cover).toBeInstanceOf(Uint8Array)
      }
    }
    vi.stubGlobal('Worker', Builder)
    const material = new MeshLambertMaterial()
    const stream = streamDistrict(material)
    const build = () => stream.build([], [85.32, 27.71], [], () => 0, dry)
    const first = build()
    const next = build()
    await expect(first).resolves.toBeUndefined()
    expect(workers[0].terminate).toHaveBeenCalledOnce()
    workers[1].onerror!()
    await expect(next).resolves.toBeUndefined()
    const fallback = build()
    vi.advanceTimersByTime(12001)
    await expect(fallback).resolves.toBeUndefined()
    const retry = build()
    workers[3].onmessage!({ data: { parts: [] } })
    await expect(retry).resolves.toEqual([])
    const pending = build()
    stream.stop()
    await expect(pending).resolves.toBeUndefined()
    expect(vi.getTimerCount()).toBe(0)
    material.dispose()
  })
})
