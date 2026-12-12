import { expect, test } from '@playwright/test'
import { mapReady, openWorkspace, waitForMap } from '../e2e/helpers'

const viewports = [
  { width: 1440, height: 900 },
  { width: 1280, height: 800 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
]

for (const viewport of viewports) {
  const size = `${viewport.width}x${viewport.height}`
  test(`captures the rendered atlas at ${size}`, async ({ page }, testInfo) => {
    await page.setViewportSize(viewport)
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await openWorkspace(page)
    await waitForMap(page)
    await page.evaluate(async () => {
      await document.fonts.ready
    })

    const box = await mapReady(page).boundingBox()
    expect(box?.width).toBeGreaterThan(viewport.width * 0.45)
    expect(box?.height).toBeGreaterThan(240)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      viewport.width,
    )
    expect(
      await page.evaluate(
        () => document.getAnimations().filter((item) => item.playState === 'running').length,
      ),
    ).toBe(0)

    if (viewport.width === 390) {
      const run = await page.getByRole('button', { name: 'Run simulation' }).boundingBox()
      expect(run?.height).toBeGreaterThanOrEqual(24)
      const openData = await page
        .getByRole('navigation', { name: 'Main navigation' })
        .getByRole('link', { name: 'Open Data' })
        .boundingBox()
      expect(openData && openData.x + openData.width).toBeLessThanOrEqual(viewport.width)
    }

    await expect(page.getByText('Baseline reference', { exact: true })).toBeVisible({
      timeout: 15_000,
    })
    const path = testInfo.outputPath(`atlas-${size}.png`)
    await page.screenshot({ path, animations: 'disabled' })
    await testInfo.attach(`Atlas ${size}`, { path, contentType: 'image/png' })

    const navigation = page.getByRole('navigation', { name: 'Main navigation' })
    await navigation.getByRole('link', { name: 'Learn' }).click()
    await expect(page.getByText('65 min', { exact: true })).toBeVisible()
    const lesson = testInfo.outputPath(`braess-${size}.png`)
    await page.screenshot({ path: lesson, animations: 'disabled', fullPage: true })
    await testInfo.attach(`Braess ${size}`, { path: lesson, contentType: 'image/png' })

    await navigation.getByRole('link', { name: 'Open Data' }).click()
    await expect(page.getByRole('link', { name: 'Download manifest' })).toBeVisible()
    const data = testInfo.outputPath(`open-data-${size}.png`)
    await page.screenshot({ path: data, animations: 'disabled', fullPage: true })
    await testInfo.attach(`Open Data ${size}`, { path: data, contentType: 'image/png' })
  })
}
