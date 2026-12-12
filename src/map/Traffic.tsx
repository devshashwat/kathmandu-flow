import { useEffect, useRef } from 'react'
import type { Map as MapLibreMap } from 'maplibre-gl'
import type { EdgeAssignment } from '../core/types'
import type { Road } from '../data'

// These marks illustrate a static assignment. They are not individual trips.
// Build projected paths once per camera stop and leave WebGL idle between pans.
export function Traffic({
  map,
  roads,
  edges,
  paused,
}: {
  map: MapLibreMap
  roads: readonly Road[]
  edges: readonly EdgeAssignment[]
  paused: boolean
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  const elapsed = useRef(0)
  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const context = ctx
    const byId = new Map(edges.map((edge) => [edge.id, edge]))
    let frame = 0
    let last = -Infinity
    function stop() {
      cancelAnimationFrame(frame)
      context.clearRect(0, 0, canvas.width, canvas.height)
    }
    function drawPaths() {
      stop()
      if (document.hidden || !canvas.clientWidth || map.isMoving()) return
      const width = canvas.clientWidth,
        height = canvas.clientHeight
      const resolution = Math.min(2, devicePixelRatio)
      canvas.width = width * resolution
      canvas.height = height * resolution
      context.scale(resolution, resolution)
      const paths = []
      const bounds = map.getBounds()
      for (const road of roads) {
        if (!road.coordinates.some((point) => bounds.contains(point)) && road.lengthMeters < 100)
          continue
        const points = road.coordinates.map((coord) => map.project(coord))
        if (
          points.every((p) => p.x < 0) ||
          points.every((p) => p.x > width) ||
          points.every((p) => p.y < 0) ||
          points.every((p) => p.y > height)
        )
          continue
        for (const [index, id] of road.flowEdgeIds.entries()) {
          const edge = byId.get(id)
          if (!edge?.travelTimeSeconds || edge.flowPcuPerHour < 1 || edge.closed) continue
          const path = index === 0 ? points : [...points].reverse()
          let length = 0
          const segments = path
            .slice(1)
            .map((end, i) => {
              const start = path[i]
              const size = start.dist(end)
              const offset = length
              length += size
              return { start, offset, size, angle: Math.atan2(end.y - start.y, end.x - start.x) }
            })
            .filter((s) => s.size > 0)
          if (length < 12) continue
          const count = Math.max(
            1,
            Math.min(
              30,
              Math.floor(length / 20),
              Math.round((edge.flowPcuPerHour * edge.travelTimeSeconds) / 3600),
            ),
          )
          paths.push({
            length,
            segments,
            count,
            duration: Math.max(2, edge.travelTimeSeconds),
            offset: road.flowEdgeIds.length === 2 ? -3.3 : 0,
          })
        }
      }
      const visiblePaths = paths
      const scale = Math.min(1.6, Math.max(0.5, 2 ** (map.getZoom() - 17)))
      function draw(time: number) {
        if (!paused) frame = requestAnimationFrame(draw)
        if (time - last < 48) return
        if (Number.isFinite(last)) elapsed.current += time - last
        last = time
        context.clearRect(0, 0, width, height)
        for (const [i, path] of visiblePaths.entries()) {
          for (let j = 0; j < path.count; j++) {
            const travel =
              ((elapsed.current / 1000 / path.duration + j / path.count + i * 0.37) % 1) *
              path.length
            const segment = path.segments.find((s) => travel < s.offset + s.size)
            if (!segment) continue
            context.save()
            context.translate(segment.start.x, segment.start.y)
            context.rotate(segment.angle)
            context.translate(travel - segment.offset, path.offset * scale)
            context.scale(scale, scale)
            context.fillStyle = '#372d23'
            context.fillRect(-5, -2.6, 10, 5.2)
            context.fillStyle = ['#fff7e3', '#f9c842', '#fff9f6', '#93ced5', '#ff8060'][(i + j) % 5]
            context.fillRect(-4.4, -2, 8.8, 4)
            context.fillStyle = '#404245'
            context.fillRect(1, -1.7, 1.7, 3.4)
            context.restore()
          }
        }
      }
      last = -Infinity
      draw(paused ? 0 : performance.now())
    }
    map.on('movestart', stop)
    map.on('moveend', drawPaths)
    map.on('resize', drawPaths)
    document.addEventListener('visibilitychange', drawPaths)
    drawPaths()
    return () => {
      stop()
      map.off('movestart', stop)
      map.off('moveend', drawPaths)
      map.off('resize', drawPaths)
      document.removeEventListener('visibilitychange', drawPaths)
    }
  }, [map, roads, edges, paused])
  return <canvas className="traffic-canvas" ref={ref} aria-hidden="true" />
}
