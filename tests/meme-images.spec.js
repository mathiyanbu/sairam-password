import { test, expect } from '@playwright/test'

test('meme cards use verified local photos or an upload-needed placeholder', async ({ page }) => {
  await page.goto('/')
  await page.getByLabel('YOUR PASSWORD').fill('LocalPhotoCheck-2026!')

  await page.locator('#checker-category').selectOption('Vadivelu')
  const checkerPlaceholder = page.locator('#checker .meme-upload-placeholder')
  await expect(checkerPlaceholder).toContainText('PHOTO NEEDED')
  await expect(checkerPlaceholder).toContainText('public/memes/vadivelu/')
  await expect(page.locator('#checker .reaction-quote h4')).toBeVisible()
  await expect(page.locator('#checker .reaction-quote p')).toBeVisible()

  await expect(page.locator('#gallery .gallery-item')).toHaveCount(40)
  await expect(page.locator('#gallery .meme-art .portrait')).toHaveCount(0)
  const vadivelu = page.locator('#gallery .gallery-item').filter({ hasText: 'Vadivelu' }).first()
  await expect(vadivelu.locator('.meme-upload-placeholder')).toContainText('PHOTO NEEDED')
  await expect(vadivelu.locator('.meme-caption-ta')).toBeVisible()
  await expect(vadivelu.locator('.meme-caption-en')).toBeVisible()
  await expect(vadivelu.getByRole('button', { name: 'Share reaction' })).toBeVisible()

  await page.locator('#checker-category').selectOption('TVK')
  const photo = page.locator('#checker .licensed-portrait')
  await expect(photo).toHaveAttribute('src', '/memes/tvk/venkataramanan-tvk.png')
  await expect(page.locator('#checker .meme-credit')).toContainText('CC0')
})
