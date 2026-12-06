import { test, expect } from '@playwright/test'
import { readdirSync } from 'node:fs'
import path from 'node:path'
function routes(dir = 'content', prefix = ''): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory()
      ? routes(path.join(dir, e.name), prefix + '/' + e.name)
      : e.name.endsWith('.mdx')
        ? [prefix + (e.name === 'index.mdx' ? '' : '/' + e.name.replace('.mdx', '')) + '/']
        : [],
  )
}
const pages = ['/', ...routes()]
for (const route of pages)
  test(`renders ${route}`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (e) => errors.push(e.message))
    const response = await page.goto(route)
    expect(response?.status()).toBe(200)
    await expect(page.locator('h1')).toBeVisible()
    await page.locator('body').click({ position: { x: 1, y: 1 } })
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(
      true,
    )
    const images = page.locator('img').filter({ visible: true })
    for (const image of await images.all()) {
      await image.scrollIntoViewIfNeeded()
      await expect(image).toHaveJSProperty('complete', true)
      expect(await image.evaluate((e: HTMLImageElement) => e.naturalWidth)).toBeGreaterThan(0)
    }
    expect(errors).toEqual([])
  })
test('all internal links and fragments resolve', async ({ page, request }) => {
  test.setTimeout(120000)
  const links = new Set<string>()
  for (const route of pages) {
    await page.goto(route)
    for (const h of await page
      .locator('a[href]')
      .evaluateAll((es) => es.map((e) => (e as HTMLAnchorElement).getAttribute('href')!))) {
      if (h.startsWith('/') && !h.startsWith('//')) links.add(h)
      else if (h.startsWith('#')) links.add(route + h)
    }
  }
  for (const href of links) {
    const [p, fragment] = href.split('#')
    const response = await request.get(p)
    expect(response.status(), href).toBe(200)
    if (fragment) {
      await page.goto(href)
      expect(
        await page.evaluate((id) => !!document.getElementById(decodeURIComponent(id)), fragment),
        href,
      ).toBe(true)
    }
  }
})
test('homepage navigation and keyboard access', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Tab')
  await expect(page.getByText('Skip to content')).toBeFocused()
  await page.getByRole('link', { name: 'Get started', exact: false }).first().click()
  await expect(page.locator('h1')).toHaveText('Get started')
})
test('homepage says it is not affiliated with Oura', async ({ page }) => {
  await page.goto('/')
  await expect(
    page.getByText('Not affiliated with Oura. Oura is a trademark of Oura Health Oy.'),
  ).toBeVisible()
})
test('search finds an indexed guide', async ({ page }) => {
  await page.goto('/getting-started/')
  if (await page.getByRole('button', { name: 'Menu', exact: true }).isVisible())
    await page.getByRole('button', { name: 'Menu', exact: true }).click()
  const input = page.getByRole('combobox').filter({ visible: true })
  await input.fill('night_vitals')
  const hit = page
    .getByRole('option')
    .and(page.locator('a[href*="/guide/your-data/"]'))
    .filter({ visible: true })
    .first()
  await expect(hit).toBeVisible({ timeout: 15000 })
  await hit.click()
  await expect(page).toHaveURL(/guide\/your-data/)
})
test('docs sidebar navigation works', async ({ page }) => {
  await page.goto('/getting-started/')
  const menu = page.getByRole('button', { name: 'Menu', exact: true })
  if (await menu.isVisible()) await menu.click()
  await page
    .getByRole('button', { name: 'User guide', exact: true })
    .filter({ visible: true })
    .first()
    .click()
  await page
    .getByRole('link', { name: 'Sleep', exact: true })
    .filter({ visible: true })
    .first()
    .click()
  await expect(page).toHaveURL(/guide\/sleep/)
  await expect(page.locator('h1')).toHaveText('Sleep')
})
test('custom 404 export exists', async ({ request }) => {
  const response = await request.get('/this-page-does-not-exist/')
  expect(response.status()).toBe(404)
})
test('screenshots follow the docs theme', async ({ page }) => {
  await page.goto('/guide/sleep/')
  const frame = page.locator('.phone-frame').first()
  await expect(frame.locator('img[src="/media/ios-sleep-dark.png"]')).toBeVisible()
  await expect(frame.locator('img[src="/media/ios-sleep-light.png"]')).toBeHidden()
  const menu = page.getByRole('button', { name: 'Menu', exact: true })
  if (await menu.isVisible()) await menu.click()
  await page.getByTitle('Change theme').filter({ visible: true }).first().click()
  await page.getByRole('option', { name: 'Light', exact: true }).click()
  if (await page.getByRole('button', { name: 'Menu', exact: true }).isVisible())
    await page.keyboard.press('Escape')
  await expect(frame.locator('img[src="/media/ios-sleep-light.png"]')).toBeAttached()
  await expect(page.locator('html')).toHaveClass(/light/)
  expect(
    await frame
      .locator('img[src="/media/ios-sleep-light.png"]')
      .evaluate((e) => getComputedStyle(e).display),
  ).not.toBe('none')
  expect(
    await frame
      .locator('img[src="/media/ios-sleep-dark.png"]')
      .evaluate((e) => getComputedStyle(e).display),
  ).toBe('none')
})
test('docs theme preference persists', async ({ page }) => {
  await page.goto('/getting-started/')
  const menu = page.getByRole('button', { name: 'Menu', exact: true })
  if (await menu.isVisible()) await menu.click()
  await page.getByTitle('Change theme').filter({ visible: true }).first().click()
  await page.getByRole('option', { name: 'Light', exact: true }).click()
  await expect(page.locator('html')).toHaveClass(/light/)
  await page.reload()
  await expect(page.locator('html')).toHaveClass(/light/)
})
test('export formats list every column the app writes', async ({ page }) => {
  // Sleepywear/Ring/CloudBackup.swift (ExportFolder) at the cited ios commit.
  const columns = [
    'wake_date',
    'bed_start',
    'bed_end',
    'in_bed_min',
    'asleep_min',
    'efficiency_pct',
    'stages_from',
    'deep_min',
    'light_min',
    'rem_min',
    'awake_min',
    'resting_hr_bpm',
    'hrv_ms',
    'breathing_per_min',
    'breathing_from',
    'spo2_pct',
    'skin_temp_c',
    'sleep_score',
    'time',
    'measure',
    'value',
    'unit',
    'date',
    'steps',
    'active_kcal',
    'total_kcal',
    'distance_m',
    'active_min',
  ]
  await page.goto('/developers/export-formats/')
  const cells = await page.locator('table td:first-child code').allTextContents()
  for (const column of columns) expect(cells, column).toContain(column)
})
for (const [route, count] of [['/developers/architecture/', 1]] as const) {
  test(`Mermaid diagrams render accessibly on ${route}`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text())
    })
    await page.goto(route)
    const diagrams = page.locator('.docs-diagram')
    await expect(diagrams).toHaveCount(count, { timeout: 30000 })
    for (const diagram of await diagrams.all()) {
      await diagram.scrollIntoViewIfNeeded()
      await expect(diagram.locator('svg')).toBeVisible({ timeout: 30000 })
      await expect(diagram.locator('title')).not.toBeEmpty()
      await expect(diagram.locator('desc')).not.toBeEmpty()
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(
      true,
    )
    expect(errors).toEqual([])
  })
}
