import { test, expect } from '@playwright/test'
test.use({
  viewport: { width: 390, height: 844 },
  hasTouch: true,
  isMobile: true,
  reducedMotion: 'reduce',
})
test('walk to a café, talk, write a review and restore the student save', async ({ page }) => {
  test.setTimeout(240000)
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  const button = (name: string) => page.getByRole('button', { name })
  await page.goto('./#/playground?place=boudhanath')
  await expect(page.locator('.choices button')).toHaveCount(3)
  await button('Nisha').tap()
  await button('Start story').tap()
  await page.locator('canvas[data-ready=true]').waitFor({ timeout: 90000 })
  await expect(page.locator('.guide')).toContainText('Snowman Café')
  await page.keyboard.down('ArrowUp')
  await button('Talk').waitFor({ timeout: 95000 })
  await page.keyboard.up('ArrowUp')
  await page.keyboard.press('e')
  await button('recommend').tap()
  await button('Write review').tap()
  await button('4 stars').tap()
  await page.locator('textarea').fill('Save a slice of cake for me!')
  await button('Save review').tap()
  await expect(page.getByRole('dialog')).toContainText('+100 pts')
  await page.reload()
  await button('Load game').tap()
  await expect(page.locator('.choices button')).toHaveCount(1)
  await button('Nisha').tap()
  await button('Dashboard').tap()
  await expect(page.getByRole('dialog')).toContainText('Save a slice of cake for me!')
  await expect(page.getByRole('dialog')).toContainText('100 points')
  expect(errors).toEqual([])
})
