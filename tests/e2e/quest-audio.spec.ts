import { expect, test } from '@playwright/test'
import { RideSound } from '../../src/street/rideSound'

test.use({ hasTouch: true, isMobile: true })

type AudioPage = typeof window & {
  RideSound: typeof RideSound
  sound: RideSound
  meter: AnalyserNode
}

test('a tap starts audible engine audio, resumes after interruption and respects mute', async ({
  page,
}) => {
  // Run the real mixer without a WebGL scene, including on static preview builds.
  await page.setContent('<button>Start ride</button>')
  await page.addScriptTag({ content: `window.RideSound = ${RideSound.toString()}` })
  await page.evaluate(() => {
    const w = window as AudioPage
    // Measure samples delivered to the destination, excluding the deep bass
    // that small phone speakers struggle to reproduce. A running context
    // and oscillator count alone cannot detect an inaudible mix.
    window.AudioContext = class extends AudioContext {
      constructor() {
        super()
        const speaker = this.createBiquadFilter()
        speaker.type = 'highpass'
        speaker.frequency.value = 300
        speaker.Q.value = -3
        w.meter = this.createAnalyser()
        w.meter.fftSize = 4096
        speaker.connect(w.meter).connect(this.destination)
        Object.defineProperty(this, 'destination', { value: speaker })
      }
    }
    const button = document.querySelector('button')!
    const sound = (w.sound = new w.RideSound())
    sound.onChange = () => {
      button.dataset.state = sound.status
    }
    sound.update(0, true)
    button.onclick = () => sound.start()
  })
  const start = page.getByRole('button')
  const rms = () =>
    page.evaluate(() => {
      const meter = (window as AudioPage).meter
      const samples = new Float32Array(meter.fftSize)
      meter.getFloatTimeDomainData(samples)
      return Math.sqrt(samples.reduce((sum, value) => sum + value * value, 0) / samples.length)
    })
  await start.tap()
  await expect(start).toHaveAttribute('data-state', 'running')
  // Keep a quiet, audible idle on a small speaker. Also guard against
  // restoring the previous very loud mix.
  await expect.poll(rms).toBeGreaterThan(0.003)
  await page.waitForTimeout(350)
  expect(await rms()).toBeLessThan(0.017)
  await page.evaluate(() => ((window as AudioPage).meter.context as AudioContext).suspend())
  await expect(start).toHaveAttribute('data-state', 'blocked')
  await start.tap()
  await expect(start).toHaveAttribute('data-state', 'running')
  await expect.poll(rms).toBeGreaterThan(0.003)
  await page.evaluate(() => (window as AudioPage).sound.mute(true))
  await expect(start).toHaveAttribute('data-state', 'muted')
  await expect.poll(rms).toBeLessThan(0.00001)
  await page.evaluate(() => {
    const { sound } = window as AudioPage
    sound.mute(false)
    sound.update(42, true, false, true)
  })
  await page.waitForTimeout(500)
  const moving = await rms()
  expect(moving).toBeGreaterThan(0.008)
  expect(moving).toBeLessThan(0.04)
  await page.evaluate(() => {
    const s = (window as AudioPage).sound
    s.update(0, true)
    s.setEngineVolume(0)
  })
  await expect.poll(rms).toBeLessThan(0.0001)
  await page.evaluate(() => (window as AudioPage).sound.horn())
  await expect.poll(rms, { intervals: [25] }).toBeGreaterThan(0.01)
  await page.evaluate(() => (window as AudioPage).sound.close())
})

test('only explicit interactions play the local Nepali clips, with no bird or crowd calls', async ({
  page,
}) => {
  // A minimal page on the game origin lets the mixer fetch the actual published MP3s.
  await page.route('**/audio-test', (route) =>
    route.fulfill({ contentType: 'text/html', body: '<button>Start</button>' }),
  )
  await page.goto('./audio-test')
  await page.addScriptTag({ content: `window.RideSound = ${RideSound.toString()}` })
  type DialoguePage = AudioPage & { decoded: number; voices: number; notes: number }
  await page.evaluate(() => {
    const w = window as DialoguePage
    w.decoded = w.voices = w.notes = 0
    const clips = new WeakSet<AudioBuffer>()
    const decode = AudioContext.prototype.decodeAudioData
    AudioContext.prototype.decodeAudioData = async function (...args) {
      const clip = await decode.apply(this, args)
      clips.add(clip)
      w.decoded++
      return clip
    }
    const play = AudioBufferSourceNode.prototype.start
    AudioBufferSourceNode.prototype.start = function (...args) {
      if (this.buffer && clips.has(this.buffer)) w.voices++
      play.apply(this, args)
    }
    const note = OscillatorNode.prototype.start
    OscillatorNode.prototype.start = function (...args) {
      w.notes++
      note.apply(this, args)
    }
    const sound = (w.sound = new w.RideSound())
    sound.update(0, true)
    document.querySelector('button')!.onclick = () => sound.start()
  })
  await page.getByRole('button').tap()
  await expect.poll(() => page.evaluate(() => (window as DialoguePage).decoded)).toBe(13)
  expect(
    await page.evaluate(async () => {
      const w = window as DialoguePage
      w.notes = 0
      w.sound.ambient(0, 12)
      await Promise.resolve()
      return [w.notes, w.voices]
    }),
  ).toEqual([0, 0])
  for (const event of ['accept', 'pickup', 'delivery'] as const) {
    await page.evaluate((step) => (window as DialoguePage).sound.dialogue(step), event)
  }
  expect(
    await page.evaluate(async () => {
      const w = window as DialoguePage
      w.sound.dialogue('accept')
      w.sound.mute(true)
      w.sound.mute(false)
      w.sound.dialogue('pickup')
      w.sound.update(0, false)
      await Promise.resolve()
      const before = w.voices
      w.sound.police()
      w.sound.police()
      await Promise.resolve()
      w.sound.close()
      return [before, w.voices]
    }),
  ).toEqual([3, 4])
})
