import { expect, test } from '@playwright/test'

const LANGUAGES = ['ru', 'uz', 'en']

test.beforeEach(async ({ page }) => {
  // Any error in the page fails the test that met it.
  page.on('pageerror', (error) => {
    throw error
  })
})

for (const language of LANGUAGES) {
  test(`fits the window and shows every picture in ${language}`, async ({ page }) => {
    await page.goto(`/?lang=${language}`)
    await expect(page.locator('html')).toHaveAttribute('lang', language)
    await page.locator('#contact').scrollIntoViewIfNeeded()
    await page.waitForLoadState('networkidle')

    const report = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      broken: [...document.images].filter((image) => image.complete && image.naturalWidth === 0).length,
    }))
    expect(report).toEqual({ overflow: 0, broken: 0 })
  })
}

test('scrolling through the work section walks all seven projects in order', async ({ page }) => {
  await page.goto('/')
  const work = page.locator('#work')
  const visited = await work.evaluate(async (section) => {
    const rows = [...section.querySelectorAll('li button')]
    const seen: number[] = []
    const from = section.getBoundingClientRect().top + scrollY - innerHeight
    const to = from + section.clientHeight + innerHeight
    for (let top = from; top < to; top += 30) {
      scrollTo({ top, behavior: 'instant' })
      await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
      const active = rows.findIndex((row) => row.getAttribute('aria-pressed') === 'true')
      if (active !== seen.at(-1)) seen.push(active)
    }
    return seen
  })
  expect(visited).toEqual([0, 1, 2, 3, 4, 5, 6])
})

test('a project can also be picked with a click', async ({ page }) => {
  await page.goto('/')
  const row = page.locator('#work').getByRole('button', { name: /Anorbank/ })
  await row.click()
  await expect(row).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('#work').getByText(/клиринга банкоматов/)).toBeVisible()
})

test('every place in Xonobod tells its story', async ({ page }) => {
  await page.goto('/?lang=uz')
  const town = page.locator('#xonobod')
  for (const name of ['Fozilmon ota', 'Kanat yo‘li', 'Andijon to‘g‘oni', 'Qoradaryo', 'Xontog‘']) {
    await town.getByRole('button', { name }).click()
    await expect(town.getByRole('heading', { level: 3 })).toHaveText(name)
  }
})

test('the filled form becomes a letter and nothing typed is lost', async ({ page }) => {
  await page.goto('/?lang=en')
  await page.getByLabel('Your name').fill('Aziza')
  await page.getByLabel('Phone, Telegram or email').fill('@aziza')
  await page.getByRole('button', { name: 'Mobile app', exact: true }).click()
  await page.getByLabel('Tell me about it').fill('A delivery app')
  await page.getByRole('button', { name: 'Send the request' }).click()

  await expect(page.locator('#contact form').getByRole('status')).toContainText(
    'What is it about? Mobile app',
  )
  await page.getByRole('button', { name: 'Edit the request' }).click()
  await expect(page.getByLabel('Your name')).toHaveValue('Aziza')
})
