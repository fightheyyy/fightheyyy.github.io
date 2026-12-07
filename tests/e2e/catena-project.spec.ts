import { expect, test } from './test-utils'

const projectChecks = [
  { name: /Catena/, altPrefix: /^Catena \(OpenFlywheel\) 架构/, slug: 'catena' },
  { name: /Barena/, altPrefix: /^Barena 架构/, slug: 'barena' },
  { name: /XIAOBA/, altPrefix: /^XIAOBA \(xiaobaOS\) 架构/, slug: 'xiaoba' },
  { name: /GauzMem/, altPrefix: /^GauzMem 架构/, slug: 'gauzmem' },
  { name: /Vibe Writing Platform/, altPrefix: /^Vibe Writing Platform 架构/, slug: 'vibe-writing' },
]

test('all selected projects render editorial SVG architectures and link to interactive diagrams', async ({ page }) => {
  await page.goto('/?view=editorial#projects')
  const tabs = page.getByRole('tablist', { name: '选择项目' })

  for (const item of projectChecks) {
    await tabs.getByRole('tab', { name: item.name }).click()
    const panel = page.getByRole('tabpanel', { name: item.name })
    const image = panel.locator('img.project-arch-light')
    for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: 1000 })
      await image.scrollIntoViewIfNeeded()
      await expect(image).toBeVisible()
      await expect(image).toHaveAttribute('alt', item.altPrefix)
      await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(800)
      expect(await image.evaluate((img) => img.getBoundingClientRect().width <= img.parentElement!.clientWidth + 1)).toBe(true)
    }
    const link = panel.locator('a.project-architecture')
    const href = await link.getAttribute('href')
    expect(href).toContain(`${item.slug}-architecture.html`)
    const response = await page.request.get(href!)
    expect(response.ok()).toBe(true)
    expect(response.headers()['content-type']).toContain('text/html')
  }
})
