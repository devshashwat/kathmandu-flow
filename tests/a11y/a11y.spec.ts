import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { openWorkspace, waitForMap } from '../e2e/helpers'

async function checkAccessibility(page: Page): Promise<void> {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()

  expect(
    violations.map(({ id, nodes }) => ({ id, targets: nodes.map((node) => node.target) })),
  ).toEqual([])
}

test('the atlas passes the automated accessibility checks', async ({ page }) => {
  await openWorkspace(page)
  await waitForMap(page)
  await checkAccessibility(page)
})

test('the Braess lesson passes the automated accessibility checks', async ({ page }) => {
  await page.goto('./#/learn')
  await expect(page.getByRole('heading', { name: /Braess.s paradox/i })).toBeVisible()
  await checkAccessibility(page)
})
