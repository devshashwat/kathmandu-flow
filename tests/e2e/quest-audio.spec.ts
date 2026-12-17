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
