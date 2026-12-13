import { test, expect } from '@playwright/test'

test.describe('Root', () => {
  test('redirects to login when logged out', async ({ page }) => {
    await page.goto('http://localhost:3000')

    await expect(page).toHaveURL(/\/login/)
    await expect(page.locator('#field-email')).toBeVisible()
  })
})
