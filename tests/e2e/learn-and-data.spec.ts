import { expect, test } from '@playwright/test'
import { mapReady, openWorkspace, waitForMap } from './helpers'

test('the Braess lesson calculates the effect of the shortcut', async ({ page }) => {
  await page.goto('./#/learn')
  await expect(page.getByRole('heading', { name: /Braess.s paradox/i })).toBeVisible()
  const settings = page.getByRole('region', { name: 'Experiment settings' })
  const shortcut = page.getByRole('checkbox', { name: 'Shortcut open' })
  await shortcut.uncheck()
  await expect(settings.getByText('65 min', { exact: true })).toBeVisible()

  await shortcut.check()
  await expect(settings.getByText('80 min', { exact: true })).toBeVisible()

  await settings.getByRole('combobox', { name: 'Assignment model' }).selectOption('so')
  await expect(settings.getByText('64.6875 min', { exact: true })).toBeVisible()

  await shortcut.uncheck()
  await expect(settings.getByText('65 min', { exact: true })).toBeVisible()
})

test('Open Data labels provenance and the absence of traffic observations', async ({ page }) => {
  await page.goto('./#/open-data')
  await expect(page.getByRole('heading', { name: 'Open Data', exact: true })).toBeVisible()
  await expect(page.getByText('Synthetic', { exact: true })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Download manifest' })).toBeVisible()
  await expect(page.getByText(/no live or historical traffic observations/i)).toBeVisible()
})

test('retries a local snapshot that failed to load', async ({ page }) => {
  const asset = '**/data/manifest.json'
  await page.route(asset, (route) => route.fulfill({ status: 503 }))
  await page.goto('./#/explore')

  await expect(page.getByRole('alert').getByText(/local Kathmandu data \(503\)/)).toBeVisible()
  await expect(page.getByRole('button', { name: 'Run simulation' })).toBeDisabled()
  await page.unroute(asset)
  await page.getByRole('button', { name: 'Retry loading' }).click()
  await waitForMap(page)
})

test('displays the offline state while the loaded atlas remains available', async ({
  page,
  context,
}) => {
  await openWorkspace(page)
  await waitForMap(page)
  await context.setOffline(true)
  await expect(page.getByText('Offline', { exact: true })).toBeVisible()
  await expect(mapReady(page)).toBeVisible()
})

test('keeps the map overview usable when WebGL is unavailable', async ({ page }) => {
  await page.addInitScript(() => {
    const oldGetContext = HTMLCanvasElement.prototype.getContext
    Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
      configurable: true,
      value: function (this: HTMLCanvasElement, type: string, options?: unknown) {
        if (type.startsWith('webgl')) return null
        return Reflect.apply(oldGetContext, this, [type, options])
      },
    })
  })

  // Wait for the graph first. The fallback also loads map context before it can report readiness.
  await openWorkspace(page)
  await expect(page.locator('[data-map-status="fallback"]')).toBeVisible({ timeout: 45_000 })
  await expect(page.getByText(/interactive map unavailable/i)).toBeVisible()
  await expect(page.getByRole('img', { name: /road network overview/i })).toBeVisible()
})
