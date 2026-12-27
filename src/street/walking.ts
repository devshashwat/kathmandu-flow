import { wrapAngle, type Motion } from './riding'

// Axes are relative to the view, independent of the character's current facing.
// Keep the turning animation separate from movement so reversing feels immediate.
export function advanceWalk(
  m: Motion,
  seconds: number,
  side: number,
  forward: number,
  cameraYaw: number,
  running: boolean,
  move: (dx: number, dz: number) => boolean,
) {
  if (seconds <= 0) return
  const strength = Math.min(1, Math.hypot(side, forward))
  if (!strength) {
    m.speed = 0
    return
  }
  const facing = cameraYaw + Math.atan2(-side, -forward)
  const target = strength * (running ? 5.3 : 2.15)
  const steps = Math.ceil(seconds * 90)
  const dt = seconds / steps
  const x = -Math.sin(facing),
    z = -Math.cos(facing)
  m.yaw = wrapAngle(m.yaw + wrapAngle(facing - m.yaw) * (1 - Math.exp(-seconds * 16)))
  for (let i = 0; i < steps; i++) {
    m.speed += Math.max(-22 * dt, Math.min(16 * dt, target - m.speed))
    if (!move(x * m.speed * dt, z * m.speed * dt)) {
      m.speed = 0
      break
    }
  }
}

// One half-cycle per footfall. Measure displacement after collision sliding,
// before the district can change origin. Camera, legs and audio share the phase.
export class Gait {
  phase = 0
  advance(distance: number, running: boolean) {
    const before = Math.floor(this.phase / Math.PI)
    this.phase += distance * (running ? 2.26 : 3.67)
    return Math.floor(this.phase / Math.PI) !== before
  }
}
