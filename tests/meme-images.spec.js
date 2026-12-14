import { test, expect } from '@playwright/test'

test('reaction gallery is emoji and text based with no photograph dependency', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#gallery')).toContainText('TAMIL MEME CORNER')
  await expect(page.locator('#gallery .gallery-item')).toHaveCount(40)
  await expect(page.locator('#gallery .emoji-character').first()).toBeVisible()
  await expect(page.locator('#gallery img, #gallery .meme-upload-placeholder, #gallery .gallery-source')).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'Random Roast' })).toBeVisible()
  await expect(page.locator('.meme-squad-character')).toHaveCount(8)

  await page.getByLabel('YOUR PASSWORD').fill('local-reaction-check-2026!')
  await page.locator('#checker-category').selectOption('Vadivelu')
  await expect(page.locator('#checker .emoji-character')).toBeVisible()
  await expect(page.locator('#checker .reaction-quote h4')).toBeVisible()
  await expect(page.locator('#checker .reaction-quote p')).toBeVisible()
})

test('Tamil meme corner category filter works and stays responsive on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await expect(page.locator('.gallery-item').first()).toBeAttached()
  await page.locator('#gallery').scrollIntoViewIfNeeded()
  const namelessButtons = await page.locator('#gallery button').evaluateAll((buttons) => buttons.filter((button) => !(button.getAttribute('aria-label') || button.innerText.trim())).length)
  expect(namelessButtons).toBe(0)
  await page.locator('#gallery').getByRole('button', { name: 'General Tamil', exact: true }).click()
  expect(await page.locator('#gallery .gallery-item').count()).toBeGreaterThan(0)
  await page.locator('#gallery').getByRole('button', { name: 'Random Roast' }).click()
  const firstRoast = await page.locator('.lightbox-card h3').innerText()
  await page.locator('.lightbox-close').click()
  await page.locator('#gallery').getByRole('button', { name: 'Random Roast' }).click()
  await expect.poll(() => page.locator('.lightbox-card h3').innerText()).not.toBe(firstRoast)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true)
})
