// Procedural Web Audio. Keep one graph per game and unlock it on a trusted
// gesture. Some WebKit builds also interrupt a running context after app switches.
type MediaSession = { type: string }

export class RideSound {
  private c?: AudioContext
  private master?: GainNode
  private motor?: OscillatorNode
  private gain?: GainNode
  private wind?: GainNode
  private noise?: AudioBuffer
  private running = false
  private brake = false
  private nextBird = 0
  private nextTraffic = 0
  private nextVoice = 0
  private lastSpeed = 0
  private throttle = false
  private muted = false
  private failed = false
  private previousSession?: string
  onChange?: () => void

  get status() {
    if (this.muted) return 'muted'
    if (this.c?.state === 'running') return 'running'
    return this.c || this.failed ? 'blocked' : 'idle'
  }

  // Request the media playback route on supporting iPhones. Unsupported or
  // restricted frames can still play via the browser's default route.
  private playback(on: boolean) {
    try {
      const session = (navigator as Navigator & { audioSession?: MediaSession }).audioSession
      if (!session) return
      if (on) {
        this.previousSession ??= session.type
        session.type = 'playback'
      } else if (this.previousSession !== undefined) {
        if (session.type === 'playback') session.type = this.previousSession
        this.previousSession = undefined
      }
    } catch {
      // Audio Session is optional and may be read-only in an embedded view.
    }
  }

  start() {
    if (this.muted || this.c?.state === 'running') return
    try {
      if (!this.c || this.c.state === 'closed') {
        this.playback(true)
        const c = (this.c = new AudioContext())
        this.build(c)
        c.onstatechange = () => this.onChange?.()
        this.failed = false
        // The ride may already have started before its first input.
        this.update(this.lastSpeed, this.running, this.brake, this.throttle)
      }
      const c = this.c
      if (c.state !== 'running') {
        // Call resume in this gesture, including on first creation. Do not
        // wait for a promise before retrying from a later click or touchend.
        void c.resume().catch(() => {
          if (this.c === c) this.onChange?.()
        })
      }
    } catch {
      this.close()
      this.failed = true
    }
    this.onChange?.()
  }

  private build(c: AudioContext) {
    const master = (this.master = c.createGain())
    // Soft-limit overlapping horns, impacts and job cues without compressing
    // quieter sounds. Mute is applied to the full mix.
    const limiter = c.createWaveShaper()
    limiter.curve = Float32Array.from({ length: 1025 }, (_, i) => Math.tanh((i - 512) / 512))
    master.connect(limiter).connect(c.destination)

    // Firing pulses with energy in the upper harmonics. A plain bass saw
    // through a 260 Hz low-pass was almost inaudible on small phone speakers.
    const motor = (this.motor = c.createOscillator())
    const harmonics = new Float32Array([
      0, 0.75, 0.48, 0.66, 0.38, 0.75, 0.25, 0.53, 0.13, 0.48, 0.22, 0.16, 0.31,
    ])
    motor.setPeriodicWave(c.createPeriodicWave(new Float32Array(harmonics.length), harmonics))
    const wobble = c.createOscillator(),
      variation = c.createGain()
    wobble.frequency.value = 6.3
    variation.gain.value = 1.3
    wobble.connect(variation).connect(motor.frequency)
    wobble.start()
    motor.frequency.value = 62
    this.gain = c.createGain()
    this.gain.gain.value = 0
    motor.connect(this.gain).connect(master)
    motor.start()
    const noise = (this.noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate))
    const data = noise.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = 2 * Math.random() - 1
    const source = c.createBufferSource()
    source.buffer = noise
    source.loop = true
    const low = c.createBiquadFilter()
    low.frequency.value = 980
    this.wind = c.createGain()
    this.wind.gain.value = 0
    source.connect(low).connect(this.wind).connect(master)
    source.start()
  }

  private tone(
    hz: number,
    end: number,
    length: number,
    level: number,
    delay = 0,
    type: OscillatorType = 'sine',
    sustain = 0.22,
  ) {
    const c = this.c
    if (!c || !this.master || this.muted) return
    const t = c.currentTime + delay,
      o = c.createOscillator(),
      v = c.createGain()
    o.type = type
    o.frequency.setValueAtTime(hz, t)
    o.frequency.exponentialRampToValueAtTime(end, t + length)
    v.gain.setValueAtTime(0, t)
    v.gain.linearRampToValueAtTime(level, t + 0.011)
    v.gain.linearRampToValueAtTime(level * 0.72, t + length * sustain)
    v.gain.exponentialRampToValueAtTime(0.0001, t + length)
    o.connect(v).connect(this.master)
    o.start(t)
    o.stop(t + length + 0.02)
  }
  private burst(freq: number, length: number, level: number, delay = 0) {
    const c = this.c
    if (!c || !this.master || !this.noise || this.muted) return
    const t = c.currentTime + delay,
      b = c.createBufferSource(),
      f = c.createBiquadFilter(),
      v = c.createGain()
    b.buffer = this.noise
    f.type = 'bandpass'
    f.frequency.value = freq
    f.Q.value = 0.74
    v.gain.setValueAtTime(0, t)
    v.gain.linearRampToValueAtTime(level, t + 0.006)
    v.gain.exponentialRampToValueAtTime(0.0001, t + length)
    b.connect(f).connect(v).connect(this.master)
    b.start(t, Math.random())
    b.stop(t + length)
  }
  update(kmh: number, enabled: boolean, braking = false, throttle = false) {
    this.running = enabled
    const speed = Math.min(Math.abs(kmh), 90)
    const previousSpeed = this.lastSpeed,
      previousBrake = this.brake
    this.lastSpeed = speed
    this.brake = braking
    this.throttle = throttle
    const c = this.c
    if (!c) return
    const revs = 62 + speed * 0.75 + (speed % 23) * 1.75 + (throttle ? 19 : 0)
    this.motor?.frequency.setTargetAtTime(revs, c.currentTime, 0.095)
    this.gain?.gain.setTargetAtTime(
      enabled ? 0.19 + 0.0015 * speed + (throttle ? 0.1 : 0) : 0,
      c.currentTime,
      0.06,
    )
    this.wind?.gain.setTargetAtTime(enabled ? 0.0026 * speed : 0, c.currentTime, 0.1)
    if (enabled && braking && !previousBrake && speed > 5) {
      this.burst(2300, 0.5, 0.34)
      this.tone(1140, 480, 0.36, 0.11)
    }
    if (enabled && Math.floor(speed / 23) > Math.floor(previousSpeed / 23))
      this.burst(410, 0.13, 0.35)
  }
  ambient(cars: number, people: number) {
    const t = this.c?.currentTime
    if (t === undefined || !this.running || this.status !== 'running') return
    if (t > this.nextBird) {
      const note = 1760 + Math.random() * 620
      this.tone(note, note * 1.5, 0.19, 0.075)
      this.tone(note * 1.28, note * 0.9, 0.22, 0.066, 0.19)
      this.tone(note, note * 1.52, 0.13, 0.058, 0.39)
      this.nextBird = t + 4 + Math.random() * 8
    }
    if (cars && t > this.nextTraffic) {
      this.tone(170, 75, 0.94, 0.075, 0, 'triangle', 0.45)
      this.burst(720, 0.95, 0.26)
      if (Math.random() < 0.38) this.horn(0.06)
      this.nextTraffic = t + 2 + Math.random() * 4
    }
    if (people && t > this.nextVoice) {
      // Soft footsteps and short overlapping pitched syllables.
      for (let i = 0; i < 5; i++) this.burst(580 + i * 80, 0.17, 0.24, i * 0.33)
      const pitch = 158 + Math.random() * 85
      for (let i = 0; i < 4; i++)
        this.tone(pitch * (1 + i * 0.06), pitch * 0.9, 0.22, 0.07, 0.2 + i * 0.15, 'triangle', 0.42)
      this.nextVoice = t + 3 + Math.random() * 5
    }
  }
  horn(level = 0.225) {
    for (const hz of [380, 483]) this.tone(hz, hz * 0.98, 0.32, level, 0, 'triangle', 0.8)
  }
  crash(hard: boolean) {
    this.burst(640, 0.33, hard ? 0.85 : 0.32)
    this.tone(148, 31, 0.46, hard ? 0.36 : 0.13)
    if (hard) {
      this.burst(3100, 0.81, 0.46, 0.13)
      this.burst(300, 0.35, 0.64, 0.48)
      for (const n of [0, 1, 2])
        this.tone(920 + n * 260, 660, 0.26, 0.13, 0.2 + n * 0.095, 'triangle')
    }
  }
  phone() {
    for (const d of [0, 0.34]) {
      this.tone(784, 784, 0.28, 0.23, d)
      this.tone(1175, 1175, 0.28, 0.19, d + 0.098)
    }
  }
  tap() {
    this.tone(590, 340, 0.072, 0.12)
  }
  cue(done: boolean) {
    for (const [i, hz] of (done ? [523, 659, 784] : [500, 690]).entries())
      this.tone(hz, hz, 0.4, 0.21, i * 0.085)
  }
  test() {
    this.start()
    this.cue(true)
  }
  mute(on: boolean) {
    this.muted = on
    if (this.c && this.master) {
      this.playback(!on)
      this.master.gain.setTargetAtTime(on ? 0 : 1, this.c.currentTime, 0.01)
    }
    this.onChange?.()
  }
  close() {
    if (this.c) {
      this.c.onstatechange = null
      if (this.c.state !== 'closed') void this.c.close().catch(() => {})
    }
    this.playback(false)
    this.c = undefined
    this.master = undefined
    this.motor = undefined
    this.gain = undefined
    this.wind = undefined
    this.noise = undefined
    this.failed = false
    this.nextBird = this.nextTraffic = this.nextVoice = 0
  }
}
