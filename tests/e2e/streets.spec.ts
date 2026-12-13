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
  await button('Walk').tap()
  await expect(stick).toBeVisible()
  await button('Close road').tap()
  await expect(stick).toHaveCount(0)
  await expect(page.locator('.place-marker')).toBeVisible()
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

test('Places opens a landmark from Walk and shares the selected view', async ({ page }) => {
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  const ready = () =>
    expect(page.locator('.neighborhood')).toHaveAttribute('data-ready', 'true', {
      timeout: 60000,
    })
  await page.goto('./#/playground?place=valley')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Kathmandu Valley')
  await ready()
  await expect(button('Places')).toBeInViewport({ ratio: 1 })
  await button('Walk').tap()
  await button('Places').tap()
  for (const name of [
    'Kathmandu Valley',
    'Boudhanath',
    'Swayambhunath',
    'Kathmandu Durbar Square',
    'Pashupatinath',
    'Dharahara',
  ]) {
    await expect(button(name)).toBeVisible()
  }
  await button('Boudhanath').tap()
  await expect(page).toHaveURL(/#\/playground\?place=boudhanath$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Boudhanath')
  await expect(page.locator('.street-copy')).toContainText('Chabhil-Baudha-Jorpati Sadak')
  await ready()
  await expect(page.locator('.place-marker')).toBeHidden()
  await expect(button('Walk')).toBeVisible()
  await expect(page.locator('.stick')).toHaveCount(0)
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write'])
  await button('Menu').tap()
  await button('Copy place link').tap()
  await expect(button('Link copied')).toBeVisible()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(page.url())
  await button('Close panel').tap()
  await button('Find a road').tap()
  await page.getByRole('searchbox').fill('धरहरा')
  await button('Dharahara').tap()
  await expect(page).toHaveURL(/#\/playground\?place=dharahara$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Dharahara')
  await page.goBack()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Boudhanath')
})

test('closing a road from a place focuses the road and clears the place link', async ({ page }) => {
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  const heading = page.getByRole('heading', { level: 1 })
  await page.goto('./#/playground?place=valley')
  await expect(heading).toHaveText('Kathmandu Valley')
  await expect(page.locator('.street-copy')).toContainText('Durbar Marg')
  await button('Close road').tap()
  await expect(page).toHaveURL(/#\/playground\?road=osm-171215507-31149202-268301932$/)
  await expect(heading).toHaveText('Durbar Marg is closed', { timeout: 30000 })
  await expect(page.locator('.neighborhood')).toHaveAttribute('data-ready', 'true', {
    timeout: 60000,
  })
  await expect(page.locator('.place-marker')).toBeVisible()
  await button('Reopen road').tap()
  await expect(heading).toHaveText('What if we closed Durbar Marg?')
})
