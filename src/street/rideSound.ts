// Procedural Web Audio. Audio is unlocked by a trusted gesture on phones.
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
  start() {
    try {
      if (this.c) {
        if (this.c.state === 'suspended') void this.c.resume()
        return
      }
      const c = (this.c = new AudioContext())
      const master = (this.master = c.createGain())
      master.gain.value = 0.8
      master.connect(c.destination)
      const motor = (this.motor = c.createOscillator())
      motor.type = 'sawtooth'
      const filter = c.createBiquadFilter()
      filter.frequency.value = 260
      this.gain = c.createGain()
      this.gain.gain.value = 0
      motor.connect(filter).connect(this.gain).connect(master)
      motor.start()
      const noise = (this.noise = c.createBuffer(1, c.sampleRate, c.sampleRate))
      const data = noise.getChannelData(0)
      for (let i = 0; i < data.length; i++) data[i] = 2 * Math.random() - 1
      const source = c.createBufferSource()
      source.buffer = noise
      source.loop = true
      const low = c.createBiquadFilter()
      low.frequency.value = 530
      this.wind = c.createGain()
      this.wind.gain.value = 0
      source.connect(low).connect(this.wind).connect(master)
      source.start()
    } catch {
      this.close()
    }
  }
  private tone(
    hz: number,
    end: number,
    length: number,
    level: number,
    delay = 0,
    type: OscillatorType = 'sine',
  ) {
    const c = this.c
    if (!c || !this.master) return
    const t = c.currentTime + delay,
      o = c.createOscillator(),
      v = c.createGain()
    o.type = type
    o.frequency.setValueAtTime(hz, t)
    o.frequency.exponentialRampToValueAtTime(end, t + length)
    v.gain.setValueAtTime(0.0001, t)
    v.gain.linearRampToValueAtTime(level, t + 0.013)
    v.gain.exponentialRampToValueAtTime(0.0001, t + length)
    o.connect(v).connect(this.master)
    o.start(t)
    o.stop(t + length + 0.02)
  }
  private burst(freq: number, length: number, level: number, delay = 0) {
    const c = this.c
    if (!c || !this.master || !this.noise) return
    const t = c.currentTime + delay,
      b = c.createBufferSource(),
      f = c.createBiquadFilter(),
      v = c.createGain()
    b.buffer = this.noise
    f.type = 'bandpass'
    f.frequency.value = freq
    f.Q.value = 0.74
    v.gain.setValueAtTime(level, t)
    v.gain.exponentialRampToValueAtTime(0.0001, t + length)
    b.connect(f).connect(v).connect(this.master)
    b.start(t)
    b.stop(t + length)
  }
  update(kmh: number, enabled: boolean, braking = false, throttle = false) {
    this.running = enabled
    const c = this.c
    if (!c) return
    const speed = Math.min(Math.abs(kmh), 90)
    const revs = 36 + speed * 0.8 + (speed % 23) * 2 + (throttle ? 17 : 0)
    this.motor?.frequency.setTargetAtTime(revs, c.currentTime, 0.095)
    this.gain?.gain.setTargetAtTime(
      enabled ? 0.019 + 0.00054 * speed + (throttle ? 0.018 : 0) : 0,
      c.currentTime,
      0.06,
    )
    this.wind?.gain.setTargetAtTime(enabled ? 0.0014 * speed : 0, c.currentTime, 0.1)
    if (enabled && braking && !this.brake && speed > 5) {
      this.burst(2300, 0.5, 0.16)
      this.tone(1140, 480, 0.36, 0.023)
    }
    if (
      enabled &&
      speed > this.lastSpeed &&
      Math.floor(speed / 23) > Math.floor(this.lastSpeed / 23)
    )
      this.burst(410, 0.13, 0.23)
    this.lastSpeed = speed
    this.brake = braking
  }
  ambient(cars: number, people: number) {
    const t = this.c?.currentTime
    if (t === undefined || !this.running) return
    if (t > this.nextBird) {
      const note = 1760 + Math.random() * 620
      this.tone(note, note * 1.5, 0.19, 0.021)
      this.tone(note * 1.28, note * 0.9, 0.22, 0.016, 0.19)
      this.tone(note, note * 1.52, 0.13, 0.014, 0.39)
      this.nextBird = t + 4 + Math.random() * 8
    }
    if (cars && t > this.nextTraffic) {
      this.tone(105, 64, 0.94, 0.021, 0, 'triangle')
      this.burst(510, 0.95, 0.105)
      if (Math.random() < 0.38) this.horn(0.021)
      this.nextTraffic = t + 2 + Math.random() * 4
    }
    if (people && t > this.nextVoice) {
      // Soft footsteps and short overlapping pitched syllables.
      for (let i = 0; i < 5; i++) this.burst(420 + i * 80, 0.17, 0.08, i * 0.33)
      const pitch = 128 + Math.random() * 85
      for (let i = 0; i < 4; i++)
        this.tone(pitch * (1 + i * 0.06), pitch * 0.9, 0.22, 0.016, 0.2 + i * 0.15, 'triangle')
      this.nextVoice = t + 3 + Math.random() * 5
    }
  }
  horn(level = 0.07) {
    for (const hz of [380, 483]) this.tone(hz, hz * 0.98, 0.32, level, 0, 'triangle')
  }
  crash(hard: boolean) {
    this.burst(640, 0.33, hard ? 0.8 : 0.26)
    this.tone(148, 31, 0.46, hard ? 0.32 : 0.11)
    if (hard) {
      this.burst(3100, 0.81, 0.35, 0.13)
      this.burst(300, 0.35, 0.57, 0.48)
      for (const n of [0, 1, 2])
        this.tone(920 + n * 260, 660, 0.26, 0.08, 0.2 + n * 0.095, 'triangle')
    }
  }
  phone() {
    for (const d of [0, 0.34]) {
      this.tone(784, 784, 0.28, 0.09, d)
      this.tone(1175, 1175, 0.28, 0.065, d + 0.098)
    }
  }
  tap() {
    this.tone(590, 340, 0.072, 0.038)
  }
  cue(done: boolean) {
    for (const [i, hz] of (done ? [523, 659, 784] : [500, 690]).entries())
      this.tone(hz, hz, 0.4, 0.085, i * 0.085)
  }
  mute(on: boolean) {
    if (this.c && this.master)
      this.master.gain.setTargetAtTime(on ? 0 : 0.8, this.c.currentTime, 0.01)
  }
  close() {
    if (this.c) void this.c.close()
    this.c = undefined
    this.master = undefined
  }
}
