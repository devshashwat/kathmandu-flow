import { expect, type Locator, type Page } from '@playwright/test'

export const roadName = 'Ring Road'

export function mapReady(page: Page): Locator {
  return page.locator('[data-map-ready="true"]')
}

export async function openWorkspace(page: Page, route = 'explore'): Promise<void> {
  await page.goto(`./#/${route}`)
  await expect(page.getByRole('button', { name: 'Run simulation' })).toBeEnabled({
    timeout: 20_000,
  })
}

export async function waitForMap(page: Page): Promise<void> {
  await expect(mapReady(page)).toBeVisible({ timeout: 45_000 })
}

export function roadSearch(page: Page): Locator {
  return page
    .getByRole('textbox', { name: 'Road search' })
    .or(page.getByRole('searchbox', { name: 'Road search' }))
}

export function roadResult(page: Page): Locator {
  return page.getByRole('button', { name: new RegExp(roadName, 'i') }).first()
}

export async function selectRoad(page: Page): Promise<void> {
  await roadSearch(page).fill(roadName)
  await roadResult(page).click()
  await expect(page.getByRole('button', { name: 'Close road' })).toBeEnabled()
}

export async function openWithKeyboard(page: Page, target: Locator): Promise<void> {
  for (let attempt = 0; attempt < 40; attempt += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return
    await page.keyboard.press('Tab')
  }

  await expect(target).toBeFocused()
}
