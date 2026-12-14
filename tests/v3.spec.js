import { test, expect } from '@playwright/test'

test('English and Tamil UI switch instantly and only remember the language', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('nav').getByRole('link', { name: 'Password Checker' })).toBeVisible()
  await expect(page.getByRole('heading', { name: /Password security school/ })).toBeVisible()
  await page.getByLabel('YOUR PASSWORD').fill('123456')
  await expect(page.locator('.strength-pill')).toContainText('VERY WEAK')
  await expect(page.locator('.suggestions')).toContainText('Aim for at least 14 characters')
  await page.locator('.lang-toggle').click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'ta')
  await expect(page.locator('nav').getByRole('link', { name: 'கடவுச்சொல் சோதனை' })).toBeVisible()
  await expect(page.getByRole('heading', { name: /கடவுச்சொல் பாதுகாப்பு/ })).toBeVisible()
  await expect(page.getByLabel('உங்கள் கடவுச்சொல்')).toHaveValue('123456')
  await expect(page.locator('.strength-pill')).toContainText('மிகவும் பலவீனம்')
  const storage = await page.evaluate(() => JSON.stringify({ localStorage: { ...localStorage }, sessionStorage: { ...sessionStorage }, cookies: document.cookie }))
  expect(storage).not.toContain('123456')
  expect(storage).toContain('pass-u-paru-language')
})

test('reaction library has 100 captions with Tamil, Tanglish and English text', async ({ page }) => {
  await page.goto('/')
  const stats = await page.evaluate(async () => {
    const { captionVariants } = await import('/src/data/reactions.js')
    const entries = Object.values(captionVariants).flat()
    return { count: entries.length, strengths: Object.values(captionVariants).map((items) => items.length), complete: entries.every((entry) => entry.taNative && entry.tanglish && entry.en) }
  })
  expect(stats.count).toBe(100)
  expect(stats.strengths).toEqual([20, 20, 20, 20, 20])
  expect(stats.complete).toBe(true)
})

test('secure generator uses Web Crypto and honors length and character controls', async ({ page }) => {
  await page.addInitScript(() => {
    const secureRandom = crypto.getRandomValues.bind(crypto)
    window.__cryptoCalls = 0
    crypto.getRandomValues = (buffer) => { window.__cryptoCalls += 1; return secureRandom(buffer) }
  })
  await page.goto('/')
  await page.locator('#length').focus()
  await page.locator('#length').press('End')
  await page.getByLabel('Exclude ambiguous').check()
  await page.getByRole('button', { name: /GENERATE SECURE PASSWORD/ }).click()
  const output = await page.locator('.generated-output').innerText()
  expect(output.trim()).toHaveLength(64)
  expect(output).not.toMatch(/[Il1O0|]/)
  expect(await page.evaluate(() => window.__cryptoCalls)).toBeGreaterThan(0)
  await expect(page.locator('.generated-score')).toContainText('STRENGTH')
  const probe = await page.evaluate(async () => {
    const { generatePassword } = await import('/src/utils/passwordGenerator.js')
    const original = Math.random
    Math.random = () => { throw new Error('Math.random must not be used for password generation') }
    try { return generatePassword({ length: 16, upper: true, lower: false, number: false, symbol: false }) }
    finally { Math.random = original }
  })
  expect(probe).toHaveLength(16)
})

test('photo reactions download and share without including the checked password', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async (text) => { window.__clipboard = text } } })
    Object.defineProperty(navigator, 'share', { configurable: true, value: async (data) => { window.__shared = { title: data.title, text: data.text, fileNames: (data.files || []).map((file) => file.name) } } })
    Object.defineProperty(navigator, 'canShare', { configurable: true, value: ({ files }) => Boolean(files?.length) })
  })
  await page.goto('/')
  const secret = 'NeverShareThis-69!'
  await page.getByLabel('YOUR PASSWORD').fill(secret)
  await page.locator('#checker-category').selectOption('Thalapathy')
  await expect(page.locator('#checker .licensed-portrait')).toHaveJSProperty('naturalWidth', 960)
  await page.getByRole('button', { name: /SHARE/ }).click()
  await expect.poll(() => page.evaluate(() => JSON.stringify(window.__shared || {}))).toContain('pass-u-paru-reaction.png')
  const shared = await page.evaluate(() => JSON.stringify(window.__shared))
  expect(shared).not.toContain(secret)
  expect(shared).toContain('commons.wikimedia.org')
  const downloadPromise = page.waitForEvent('download')
  await page.locator('#checker').getByRole('button', { name: 'Download meme reaction as PNG' }).click()
  const downloaded = await downloadPromise
  expect(downloaded.suggestedFilename()).toBe('pass-u-paru-thalapathy.png')
})

test('all local meme photos load and a failed photograph uses the labeled fallback', async ({ page }) => {
  await page.goto('/')
  for (const frame of ['10', '11', '12', '13', '14', '15', '16', '17', '19']) {
    const response = await page.request.get(new URL(`/memes/vijay/vijay-event-${frame}.jpg`, page.url()).toString())
    expect(response.ok(), `Vijay public photo ${frame} exists locally`).toBe(true)
    expect(response.headers()['content-type']).toContain('image/jpeg')
  }
  for (const photo of ['rajinikanth-may-2018.jpg', 'rajinikanth-felicitates-writer-kalaignanam.jpg', 'rajinikanth-at-the-inauguration-of-mgr-statue.jpg', 'rajinikanth-during-audio-release-of-robot.jpg']) {
    const response = await page.request.get(new URL(`/memes/rajini/${photo}`, page.url()).toString())
    expect(response.ok(), `Rajinikanth photo ${photo} exists locally`).toBe(true)
    expect(response.headers()['content-type']).toContain('image/jpeg')
  }
  await expect(page.locator('.gallery-item').first()).toBeAttached()
  await page.locator('#gallery').scrollIntoViewIfNeeded()
  const photoResults = await page.evaluate(async () => {
    const images = [...document.querySelectorAll('#gallery img.meme-photo')]
    await Promise.all(images.map((image) => { image.loading = 'eager'; return image.decode().catch(() => null) }))
    return images.map((image) => ({ src: image.getAttribute('src'), width: image.naturalWidth, alt: image.alt }))
  })
  expect(photoResults.length).toBeGreaterThan(0)
  expect(photoResults.every((image) => image.width > 0 && image.alt)).toBe(true)
  await expect(page.locator('#gallery .gallery-source a').first()).toHaveAttribute('href', /commons\.wikimedia\.org/)
  await page.getByLabel('YOUR PASSWORD').fill('fallback-check-42')
  await page.locator('#checker-category').selectOption('Thalapathy')
  await page.locator('#checker .licensed-portrait').evaluate((image) => { image.src = '/memes/not-a-real-photo.webp' })
  await expect(page.locator('#checker .meme-upload-placeholder')).toContainText('PHOTO NEEDED')
  await expect(page.locator('#checker .reaction-quote h4')).toBeVisible()
})

test('reaction gallery mode controls have accessible names and remain usable on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await expect(page.locator('.gallery-item').first()).toBeAttached()
  await page.locator('#gallery').scrollIntoViewIfNeeded()
  const namelessButtons = await page.locator('#gallery button').evaluateAll((buttons) => buttons.filter((button) => !(button.getAttribute('aria-label') || button.innerText.trim())).length)
  expect(namelessButtons).toBe(0)
  await page.getByRole('button', { name: 'TVK', exact: true }).click()
  await expect(page.locator('.gallery-item')).toHaveCount(5)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true)
})
