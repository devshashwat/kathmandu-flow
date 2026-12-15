import { test, expect } from '@playwright/test'
test.use({
  viewport: { width: 390, height: 844 },
  hasTouch: true,
  isMobile: true,
  reducedMotion: 'reduce',
})
test('photograph a landmark, save progress, and follow a hint', async ({ page }) => {
  test.setTimeout(150000)
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  const ready = () => page.locator('canvas[data-ready=true]').waitFor({ timeout: 60000 })
  await page.goto('./#/playground')
  await ready()
  await expect(button('Close road')).toHaveCount(0)
  await expect(page.locator('h1')).toContainText('golden spire')
  await page.touchscreen.tap(195, 355)
  const dialog = page.getByRole('dialog')
  await expect(dialog).toContainText('★★★', { timeout: 15000 })
  await expect(dialog.locator('img')).toHaveAttribute('src', /^data:image\/jpeg/)
  await button('Next clue').tap()
  await ready()
  await button('Hint').tap()
  await button('Photograph the highlighted detail').tap()
  await expect(dialog).toContainText('Ghanta Ghar', { timeout: 15000 })
  await page.reload()
  await button('Postcards collected 2 of 7').tap()
  await expect(dialog).toContainText('4 / 21')
  await expect(dialog.locator('img')).toHaveCount(2)
  expect(errors).toEqual([])
})
