// Short original synthesized engine and notification sounds. No downloaded tracks.
export class RideSound {
  private context?: AudioContext
  private gain?: GainNode
  private motor?: OscillatorNode
  private wind?: GainNode
  start() {
    try {
      if (this.context) {
        void this.context.resume()
        return
      }
      const c = (this.context = new AudioContext())
      this.motor = c.createOscillator()
      this.motor.type = 'sawtooth'
      this.motor.frequency.value = 44
      const filter = c.createBiquadFilter()
      filter.type = 'lowpass'
      filter.frequency.value = 215
      this.gain = c.createGain()
      this.gain.gain.value = 0
      this.motor.connect(filter).connect(this.gain).connect(c.destination)
      this.motor.start()
      const noise = c.createBuffer(1, c.sampleRate, c.sampleRate)
      const data = noise.getChannelData(0)
      for (let i = 0; i < data.length; i++) data[i] = 2 * Math.random() - 1
      const source = c.createBufferSource()
      source.buffer = noise
      source.loop = true
      const low = c.createBiquadFilter()
      low.frequency.value = 530
      this.wind = c.createGain()
      this.wind.gain.value = 0
      source.connect(low).connect(this.wind).connect(c.destination)
      source.start()
    } catch {
      this.close()
    }
  }
  update(kmh: number, enabled: boolean) {
    const c = this.context
    if (!c) return
    const speed = Math.min(Math.abs(kmh), 90)
    this.motor?.frequency.setTargetAtTime(
      36 + speed * 0.77 + (speed % 23) * 1.8,
      c.currentTime,
      0.14,
    )
    this.gain?.gain.setTargetAtTime(enabled ? 0.017 + 0.00055 * speed : 0, c.currentTime, 0.08)
    this.wind?.gain.setTargetAtTime(enabled ? 0.001 * speed : 0, c.currentTime, 0.1)
  }
  cue(done: boolean) {
    const c = this.context
    if (!c) return
    for (const [i, hz] of (done ? [523, 659, 784] : [500, 690]).entries()) {
      const t = c.currentTime + i * 0.085,
        osc = c.createOscillator(),
        vol = c.createGain()
      osc.frequency.value = hz
      vol.gain.value = 0.07
      vol.gain.setValueAtTime(0.07, t)
      vol.gain.exponentialRampToValueAtTime(0.001, t + 0.27)
      osc.connect(vol).connect(c.destination)
      osc.start(t)
      osc.stop(t + 0.29)
    }
  }
  close() {
    if (this.context) void this.context.close()
    this.context = undefined
  }
}
