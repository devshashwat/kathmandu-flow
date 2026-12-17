import { expect, test, type Page } from '@playwright/test'
import { RideSound } from '../../src/street/rideSound'

test.use({ hasTouch: true, isMobile: true })

type AudioPage = typeof window & {
  RideSound: typeof RideSound
  sound: RideSound
  meter: AnalyserNode
}

async function installMeter(page: Page) {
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
  })
  return () =>
    page.evaluate(() => {
      const meter = (window as AudioPage).meter
      const samples = new Float32Array(meter.fftSize)
      meter.getFloatTimeDomainData(samples)
      return Math.sqrt(samples.reduce((sum, value) => sum + value * value, 0) / samples.length)
    })
}

test('a tap starts audible engine audio, resumes after interruption and respects mute', async ({
  page,
}) => {
  // Run the real mixer without a WebGL scene, including on static preview builds.
  await page.setContent('<button>Start ride</button>')
  await page.addScriptTag({ content: `window.RideSound = ${RideSound.toString()}` })
  const rms = await installMeter(page)
  await page.evaluate(() => {
    const w = window as AudioPage
    const button = document.querySelector('button')!
    const sound = (w.sound = new w.RideSound())
    sound.setStreetVolume(0)
    sound.setMusicVolume(0)
    sound.onChange = () => {
      button.dataset.state = sound.status
    }
    sound.update(0, true)
    button.onclick = () => sound.start()
  })
  const start = page.getByRole('button')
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
  type DialoguePage = AudioPage & { voices: number; notes: number }
  await page.evaluate(() => {
    const w = window as DialoguePage
    w.voices = w.notes = 0
    const play = AudioBufferSourceNode.prototype.start
    AudioBufferSourceNode.prototype.start = function (...args) {
      if (
        this.buffer &&
        !this.loop &&
        this.buffer !== w.sound['buffers'].get('horn') &&
        this.buffer !== w.sound['noise']
      )
        w.voices++
      play.apply(this, args)
    }
    const note = OscillatorNode.prototype.start
    OscillatorNode.prototype.start = function (...args) {
      w.notes++
      note.apply(this, args)
    }
    const sound = (w.sound = new w.RideSound())
    sound.setStreetVolume(0)
    sound.setMusicVolume(0)
    sound.update(0, true)
    document.querySelector('button')!.onclick = () => sound.start()
  })
  await page.getByRole('button').tap()
  await expect
    .poll(() =>
      page.evaluate(async () => {
        const sounds = (window as DialoguePage).sound
        return (await Promise.all(sounds['clips'].values())).filter(Boolean).length
      }),
    )
    .toBe(13)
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

test('the flute follows ride playback, ducks for dialogue and resumes in place', async ({
  page,
}) => {
  await page.route('**/audio-test', (route) =>
    route.fulfill({ contentType: 'text/html', body: '<button>Start</button>' }),
  )
  await page.goto('./audio-test')
  await page.addScriptTag({ content: `window.RideSound = ${RideSound.toString()}` })
  const rms = await installMeter(page)
  type MusicPage = AudioPage & { offsets: number[] }
  let downloads = 0
  page.on('request', (request) => {
    if (request.url().endsWith('/street/valley-flute.mp3')) downloads++
  })
  await page.evaluate(() => {
    const w = window as MusicPage
    w.offsets = []
    const play = AudioBufferSourceNode.prototype.start
    AudioBufferSourceNode.prototype.start = function (...args) {
      // Exclude the engine's two-second wind noise buffer.
      if (this.loop && this.buffer && this.buffer.duration > 2) w.offsets.push(args[1] ?? 0)
      play.apply(this, args)
    }
    w.sound = new w.RideSound()
    w.sound.setStreetVolume(0)
    w.sound.setEngineVolume(0)
    document.querySelector('button')!.onclick = () => w.sound.start()
  })
  await page.getByRole('button').tap()
  expect(await page.evaluate(() => (window as MusicPage).sound.musicVolume)).toBe(25)
  expect(await rms()).toBeLessThan(0.0001)
  expect(downloads).toBe(0)

  // A real song has rests. Read its own gain for ducking so dialogue and
  // silence in the recording cannot masquerade as a volume change.
  const gain = () => page.evaluate(() => (window as MusicPage).sound['music']?.level.gain.value)
  await page.evaluate(() => (window as MusicPage).sound.update(0, true))
  await expect.poll(rms, { timeout: 12000, intervals: [100] }).toBeGreaterThan(0.001)
  await expect.poll(gain).toBeGreaterThan(0.2)
  await page.evaluate(() => (window as MusicPage).sound.dialogue('pickup'))
  await expect.poll(gain, { intervals: [50] }).toBeLessThan(0.08)
  await expect.poll(gain).toBeGreaterThan(0.2)

  await page.evaluate(() => (window as MusicPage).sound.update(0, false))
  await expect.poll(rms).toBeLessThan(0.0001)
  expect(await gain()).toBeUndefined()
  await page.evaluate(() => (window as MusicPage).sound.update(0, true))
  const offsets = await page.evaluate(() => (window as MusicPage).offsets)
  expect(offsets).toHaveLength(2)
  expect(offsets[0]).toBe(0)
  expect(offsets[1]).toBeGreaterThan(0)
  await expect.poll(gain).toBeGreaterThan(0.2)
  await page.evaluate(() => (window as MusicPage).sound.mute(true))
  await expect.poll(rms).toBeLessThan(0.0001)
  expect(await gain()).toBeUndefined()
  await page.evaluate(() => (window as MusicPage).sound.mute(false))
  await expect.poll(gain).toBeGreaterThan(0.2)
  await page.evaluate(() => (window as MusicPage).sound.setMusicVolume(0))
  await expect.poll(rms).toBeLessThan(0.0001)
  expect(await gain()).toBeUndefined()
  expect(downloads).toBe(1)
  await page.evaluate(() => (window as MusicPage).sound.close())
})

test('field recordings follow the street, duck for speech and leave the rider horn independent', async ({
  page,
}) => {
  await page.route('**/audio-test', (route) =>
    route.fulfill({ contentType: 'text/html', body: '<button>Start</button>' }),
  )
  await page.goto('./audio-test')
  await page.addScriptTag({ content: `window.RideSound = ${RideSound.toString()}` })
  const rms = await installMeter(page)
  type RecordingPage = AudioPage & { honks: number }
  await page.evaluate(() => {
    const w = window as RecordingPage
    w.honks = 0
    const play = AudioBufferSourceNode.prototype.start
    AudioBufferSourceNode.prototype.start = function (...args) {
      if (this.buffer && this.buffer === w.sound['buffers'].get('horn')) w.honks++
      play.apply(this, args)
    }
    const sound = (w.sound = new w.RideSound())
    sound.setMusicVolume(0)
    sound.setEngineVolume(0)
    sound.update(0, true)
    document.querySelector('button')!.onclick = () => sound.start()
  })
  await page.getByRole('button').tap()
  const gain = (name: 'street' | 'square') =>
    page.evaluate((key) => (window as AudioPage).sound[key]?.level.gain.value ?? 0, name)
  await expect.poll(rms, { timeout: 12000 }).toBeGreaterThan(0.001)
  await expect.poll(() => gain('street')).toBeGreaterThan(0.15)
  expect(await gain('square')).toBe(0)
  await page.evaluate(() => (window as AudioPage).sound.ambient(0, 0, 1))
  await expect.poll(() => gain('square'), { timeout: 12000 }).toBeGreaterThan(0.16)
  await expect.poll(() => gain('street')).toBeLessThan(0.065)
  await page.evaluate(() => (window as AudioPage).sound.dialogue('pickup'))
  await expect.poll(() => gain('square'), { intervals: [35] }).toBeLessThan(0.055)
  await expect.poll(() => gain('square')).toBeGreaterThan(0.15)
  await page.evaluate(() => (window as AudioPage).sound.update(0, false))
  await expect.poll(rms).toBeLessThan(0.0001)
  await page.evaluate(() => (window as AudioPage).sound.update(0, true))
  await expect.poll(rms).toBeGreaterThan(0.001)
  await page.evaluate(() => (window as AudioPage).sound.setStreetVolume(0))
  await expect.poll(rms).toBeLessThan(0.0001)
  await page.evaluate(() => (window as AudioPage).sound.horn())
  await expect.poll(rms, { intervals: [25] }).toBeGreaterThan(0.01)
  expect(await page.evaluate(() => (window as RecordingPage).honks)).toBe(1)
  await page.evaluate(() => (window as AudioPage).sound.close())
})
