import { test, expect } from '@playwright/test'
test.use({
  viewport: { width: 390, height: 844 },
  hasTouch: true,
  isMobile: true,
  reducedMotion: 'reduce',
})
test('choose a starting point, collect food, check the route and start fresh', async ({ page }) => {
  test.setTimeout(360000)
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  const ready = () => page.locator('canvas[data-ready=true]').waitFor({ timeout: 90000 })
  async function collectFood() {
    await page.keyboard.down('ArrowUp')
    await page.waitForFunction(
      (brakingDistance) => {
        const text = document.querySelector('.guide-title small')?.textContent
        return text && parseFloat(text.split('·')[1]) <= brakingDistance
      },
      15,
      { timeout: 180000 },
    )
    await page.keyboard.down('Space')
    await page.keyboard.up('ArrowUp')
    await expect(page.locator('.ride-action')).toHaveText(/^Pick up/, {
      timeout: 48000,
    })
    await page.keyboard.up('Space')
    await page.locator('.ride-action').tap()
  }
  await page.goto('./')
  await button('Test sound').tap()
  await button('Durbar Marg').tap()
  await ready()
  await page.getByRole('button', { name: /Accept order/ }).tap()
  await expect(page.locator('.guide-title')).toContainText('Marg Momo')
  await collectFood()
  await expect(page.locator('.guide-title')).toContainText(/Deliver · [1-9].* km.*No\. /)

  await button('Open city map').tap()
  await button('Zoom out').tap()
  await button('Fit city').tap()
  await button('Back to ride').tap()
  await button('Leaderboard').tap()
  await expect(page.getByRole('dialog')).toContainText('0 of 5 deliveries')
  await button('Close panel').tap()
  await button('Pause game').tap()
  await button('End game').tap()
  await button('Finish ride').tap()
  await button('New game').tap()
  await button('Explore').tap()
  await button('Patan Durbar Square').tap()
  await ready()
  await expect(page.locator('.available')).toBeVisible()
  await expect(button('Walk with joystick')).toBeVisible()
  await button('Run').tap()
  await expect(button('Run')).toHaveAttribute('aria-pressed', 'true')
  await page.locator('canvas.ride-viewport').dispatchEvent('wheel', { deltaY: 1200 })
  await expect(button('Whole city')).toBeVisible()
  await page.locator('canvas.ride-viewport').dispatchEvent('wheel', { deltaY: 2000 })
  await expect(button('Fit city')).toBeVisible()
  await button('Return to me').tap()
  await expect(button('Whole city')).toBeHidden()
  await button('Ride bike').tap()
  await expect(button('Gas')).toBeVisible()
  await button('Walk').tap()
  await expect(button('Run')).toHaveAttribute('aria-pressed', 'false')
  await page.reload()
  await expect(button('Boudhanath')).toBeVisible()
  expect(errors).toEqual([])
})

test.describe('High-density phone', () => {
  test.use({ deviceScaleFactor: 2 })
  test('walk at eye level, change lighting and resolution, and zoom back out', async ({ page }) => {
    test.setTimeout(240000)
    const errors: string[] = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (msg) => {
      if (msg.type() === 'error' && /shader|webgl/i.test(msg.text())) errors.push(msg.text())
    })
    const button = (name: string) => page.getByRole('button', { name, exact: true })
    await page.goto('./')
    await button('Explore').tap()
    await button('Patan Durbar Square').tap()
    const canvas = page.locator('canvas[data-ready=true]')
    await canvas.waitFor({ timeout: 90000 })
    const view = button('First-person view')
    await view.tap()
    await expect(view).toHaveAttribute('aria-pressed', 'true')
    await page.keyboard.press('v')
    await expect(view).toHaveAttribute('aria-pressed', 'false')
    await page.keyboard.press('v')
    await button('Pause game').tap()
    const light = button('Golden hour')
    await expect(light).toHaveAttribute('aria-pressed', 'true')
    await light.tap()
    await expect(light).toHaveAttribute('aria-pressed', 'false')
    await button('Settings & controls').tap()
    const detail = page.getByRole('button', { name: /High resolution/ })
    const initialWidth = await canvas.evaluate((el: HTMLCanvasElement) => el.width)
    await detail.tap()
    expect(await canvas.evaluate((el: HTMLCanvasElement) => el.width)).toBeGreaterThan(initialWidth)
    await expect(detail).toHaveAttribute('aria-pressed', 'true')
    const size = await canvas.evaluate((el: HTMLCanvasElement) => el.width + ' × ' + el.height)
    await expect(detail).toContainText(size)
    await page.keyboard.press('Escape')
    await button('Resume walk').tap()
    await canvas.dispatchEvent('wheel', { deltaY: 240 })
    await expect(view).toHaveAttribute('aria-pressed', 'false')
    await button('Ride bike').tap()
    await expect(view).toBeHidden()
    expect(errors).toEqual([])
  })
})
