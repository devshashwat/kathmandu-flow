import { test, expect } from '@playwright/test'

test.use({
  viewport: { width: 390, height: 844 },
  hasTouch: true,
  isMobile: true,
  reducedMotion: 'reduce',
})

test('visitors can close a road, compare a diversion and reopen it with one hand', async ({
  page,
}) => {
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('./')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Durbar Marg')
  await expect(page.locator('.neighborhood')).toHaveAttribute('data-ready', 'true', {
    timeout: 60000,
  })
  await expect(button('Close road')).toBeInViewport({ ratio: 1 })
  await button('Walk').tap()
  const stick = page.getByRole('button', { name: /Move with joystick/ })
  await expect(stick).toBeInViewport({ ratio: 1 })
  await stick.tap({ position: { x: 54, y: 16 } })
  await expect(stick).not.toHaveAttribute('style', /--dy/)
  await button('Map').tap()
  await expect(button('Reset view')).toBeVisible()
  await button('Play traffic').tap()
  await button('Pause traffic').tap()
  await button('Close road').tap()
  await expect(button('Reopen road')).toBeInViewport({ timeout: 20000, ratio: 1 })
  await button('Show before').tap()
  await button('Show closure').tap()
  await button('Details').tap()
  await expect(page.getByRole('dialog')).toContainText('Traffic changes')
  await button('Close panel').tap()
  await button('Reopen road').tap()
  await button('Find a road').tap()
  await page
    .getByRole('button', { name: /New Road/ })
    .first()
    .tap()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('New Road')
  expect(await page.evaluate(() => localStorage.getItem('kathmandu-flow.scenario'))).toBeNull()
  expect(errors).toEqual([])
})

test('shared roads still support quick closures without 3D', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext
    Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
      value: function (this: HTMLCanvasElement, type: string, options?: unknown) {
        return type.startsWith('webgl') ? null : Reflect.apply(original, this, [type, options])
      },
    })
  })
  await page.goto('./#/playground?road=osm-4840388-31152736-1464034173')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('New Road')
  await expect(page.getByText(/3D unavailable/)).toBeVisible({ timeout: 30000 })
  await page.getByRole('button', { name: 'Close road' }).tap()
  await expect(page.getByRole('button', { name: 'Reopen road' })).toBeVisible({ timeout: 20000 })
})
