import { test, expect } from '@playwright/test'
test.use({
  viewport: { width: 390, height: 844 },
  hasTouch: true,
  isMobile: true,
  reducedMotion: 'reduce',
})
test('ride an order, restore the pickup, zoom the map and finish on the street', async ({
  page,
}) => {
  test.setTimeout(280000)
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  const ready = () => page.locator('canvas[data-ready=true]').waitFor({ timeout: 90000 })
  async function rideToStop(label: string) {
    await page.keyboard.down('ArrowUp')
    await page.waitForFunction(
      () => {
        const text = document.querySelector('.guide-title small')?.textContent
        return text && parseFloat(text.split('·')[1]) <= 20
      },
      null,
      { timeout: 135000 },
    )
    await page.keyboard.down('Space')
    await page.keyboard.up('ArrowUp')
    await expect(page.locator('.ride-action')).toHaveText(new RegExp('^' + label), {
      timeout: 20000,
    })
    await page.keyboard.up('Space')
    await page.locator('.ride-action').tap()
  }
  await page.goto('./')
  await ready()
  await page.getByRole('button', { name: /Accept order/ }).tap()
  await expect(page.locator('.guide-title')).toContainText('Marg Momo')
  await rideToStop('Pick up')
  await expect(page.locator('.guide-title')).toContainText('Tri-Chandra Campus')
  await page.reload()
  await ready()
  await expect(page.locator('.guide-title')).toContainText('Tri-Chandra Campus')
  await button('Open city map').tap()
  await button('Zoom out').tap()
  await button('Fit city').tap()
  await button('Back to ride').tap()
  await rideToStop('Deliver')
  await expect(page.getByRole('button', { name: /Shift progress, 1 of 5/ })).toBeVisible()
  await button('Leaderboard').tap()
  await expect(page.getByRole('dialog')).toContainText('1 of 5 deliveries')
  await button('Close panel').tap()
  await expect(page.getByRole('button', { name: /Find orders/ })).toBeVisible()
  expect(errors).toEqual([])
})
