import { readFile } from 'node:fs/promises'
import { expect, test } from '@playwright/test'
import {
  openWithKeyboard,
  openWorkspace,
  roadName,
  roadResult,
  roadSearch,
  selectRoad,
  waitForMap,
} from './helpers'

// Software WebGL can delay first paint and worker messages on two-core CI runners.
// Keep the in-app solver budget independent of this end-to-end deadline.
const simulationTimeout = 45_000
const complete = 'Simulation complete. Baseline comparison available.'

test('loads the map with local assets and displays attribution', async ({ page, baseURL }) => {
  if (!baseURL) throw new Error('Playwright requires a local test base URL.')
  const localOrigin = new URL(baseURL).origin
  const pageErrors: string[] = []
  const consoleErrors: string[] = []
  const remoteRequests: string[] = []
  page.on('pageerror', (error) => pageErrors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text())
  })
  page.on('request', (request) => {
    const url = new URL(request.url())
    if (url.protocol.startsWith('http') && url.origin !== localOrigin) {
      remoteRequests.push(url.href)
    }
  })

  await openWorkspace(page)
  await waitForMap(page)

  await expect(page.getByText(/OpenStreetMap/i).first()).toBeVisible()
  await expect(roadSearch(page)).toBeVisible()
  expect(pageErrors).toEqual([])
  expect(consoleErrors).toEqual([])
  expect(remoteRequests).toEqual([])
})

test('closes and reopens a road, runs assignment, and compares with baseline', async ({ page }) => {
  await openWorkspace(page, 'playground')
  await selectRoad(page)
  await page.getByRole('button', { name: 'Close road' }).click()
  await expect(page.getByRole('button', { name: 'Reopen road' })).toBeVisible()

  await page.getByRole('button', { name: 'Run simulation' }).click()
  await expect(page.getByText(complete)).toBeAttached({ timeout: simulationTimeout })
  await page.getByRole('button', { name: 'Compare', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Baseline comparison' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Change', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await expect(page.getByRole('rowheader', { name: 'Unserved demand' })).toBeVisible()
  await expect(page.getByText(/[1-9][\d,]* open directed segments changed flow/)).toBeVisible()

  await page.getByRole('button', { name: 'Undo', exact: true }).click()
  await expect(page.getByRole('button', { name: 'Close road' })).toBeVisible()
  await page.getByRole('button', { name: 'Redo', exact: true }).click()
  await expect(page.getByRole('button', { name: 'Reopen road' })).toBeVisible()
  await page.getByRole('button', { name: 'Reopen road' }).click()
  await expect(page.getByRole('button', { name: 'Close road' })).toBeVisible()
})

test('exports and imports a closure, and preserves the edit after invalid import', async ({
  page,
}) => {
  await openWorkspace(page, 'playground')
  await selectRoad(page)
  await page.getByRole('button', { name: 'Close road' }).click()

  await page.getByLabel('Scenario actions', { exact: true }).click()
  const downloaded = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Export scenario' }).click()
  const download = await downloaded
  const path = await download.path()
  const payload = await readFile(path)
  expect(JSON.parse(payload.toString())).toMatchObject({
    schemaVersion: 1,
    interventions: expect.arrayContaining([expect.objectContaining({ type: 'CLOSE_EDGE' })]),
  })

  await page.getByRole('button', { name: 'Reopen road' }).click()
  await page.getByLabel('Scenario file').setInputFiles({
    name: download.suggestedFilename(),
    mimeType: 'application/json',
    buffer: payload,
  })
  await expect(page.getByRole('button', { name: 'Reopen road' })).toBeVisible()

  await page.getByLabel('Scenario file').setInputFiles({
    name: 'invalid.json',
    mimeType: 'application/json',
    buffer: Buffer.from('invalid JSON'),
  })
  await expect(page.getByText(/must contain valid JSON/i)).toBeVisible()
  await expect(page.getByRole('button', { name: 'Reopen road' })).toBeVisible()

  await page.reload()
  await roadSearch(page).fill(roadName)
  await roadResult(page).click()
  await expect(page.getByRole('button', { name: 'Reopen road' })).toBeVisible()
})

test('selects a road and runs the scenario using the keyboard', async ({ page }) => {
  await openWorkspace(page, 'playground')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: /skip to/i })).toBeFocused()

  await openWithKeyboard(page, roadSearch(page))
  await page.keyboard.type(roadName)
  await openWithKeyboard(page, roadResult(page))
  await page.keyboard.press('Enter')

  await openWithKeyboard(page, page.getByRole('button', { name: 'Close road' }))
  await page.keyboard.press('Enter')
  await expect(page.getByRole('button', { name: 'Reopen road' })).toBeVisible()

  await openWithKeyboard(page, page.getByRole('button', { name: 'Run simulation' }))
  await page.keyboard.press('Enter')
  await expect(page.getByText(complete)).toBeAttached({ timeout: simulationTimeout })
})

test.describe('touch viewport', () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })

  test('selects, closes, runs, and reads the experiment on a phone', async ({ page }) => {
    await openWorkspace(page, 'playground')
    await roadSearch(page).fill(roadName)
    await roadResult(page).tap()
    await page.getByRole('button', { name: 'Close road' }).tap()
    await page.getByRole('button', { name: 'Run simulation' }).tap()
    await expect(page.getByText(complete)).toBeAttached({ timeout: simulationTimeout })
    await page.getByRole('button', { name: 'Compare', exact: true }).tap()
    await expect(page.getByRole('heading', { name: 'Baseline comparison' })).toBeVisible()
    await expect(page.getByRole('rowheader', { name: 'Unserved demand' })).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
  })
})

test('runs a reversible Kanti Path example directly from the home page', async ({ page }) => {
  await page.goto('./')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Kanti Path')
  await page.getByRole('button', { name: 'Simulate closure' }).click()
  await page.getByRole('button', { name: 'See what changed' }).click({ timeout: simulationTimeout })
  await expect(page.getByRole('heading', { name: 'Where traffic shifted' })).toBeVisible({
    timeout: simulationTimeout,
  })
  await expect(page.locator('.road-changes li')).toHaveCount(3)
  await expect(page.getByRole('button', { name: 'Change', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await page.getByRole('button', { name: 'Undo', exact: true }).click()
  await expect(page.getByRole('button', { name: 'Simulate closure' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Where traffic shifted' })).toHaveCount(0)
})

test('the closure question and shortcut follow the road selected in search', async ({ page }) => {
  await openWorkspace(page)
  await page.getByRole('button', { name: 'Pick another road' }).click()
  await expect(roadSearch(page)).toBeFocused()
  await selectRoad(page)
  const street = await page.locator('.inspector-summary h3').innerText()
  expect(street).toMatch(/ring road/i)
  await expect(page.getByRole('heading', { level: 1 })).toContainText(street)
  await page.getByRole('button', { name: 'Simulate closure' }).click()
  await expect(page.getByRole('button', { name: 'Reopen road' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'See what changed' })).toBeVisible({
    timeout: simulationTimeout,
  })
  await expect(page.locator('.inspector-summary h3')).toHaveText(street)
})

test('opens a linked 3D street, controls traffic and returns to the city', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const tile = page.waitForResponse(
    (response) => response.url().endsWith('.pbf') && response.ok(),
    { timeout: 60000 },
  )
  await openWorkspace(page, 'playground?road=osm-4840388-31152736-1464034173')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('New Road')
  await waitForMap(page)
  await tile
  await expect(page.locator('.traffic-canvas')).toBeVisible()
  await page.getByRole('button', { name: 'Play traffic' }).click()
  await page.getByRole('button', { name: 'Pause traffic' }).click()
  await page.getByRole('button', { name: 'Rotate right' }).click()
  await page.getByRole('button', { name: 'City map' }).click()
  await expect(page.locator('.traffic-canvas')).toHaveCount(0)
  await page.getByRole('button', { name: 'Ratna Park', exact: true }).click()
  await expect(page.getByRole('button', { name: '3D streets' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await expect(page.getByRole('button', { name: 'Ratna Park', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
})
