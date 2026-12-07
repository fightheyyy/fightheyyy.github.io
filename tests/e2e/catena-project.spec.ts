import { expect, test } from './test-utils'

const projectChecks = [
  { name: /Vibe Writing Platform/, altPrefix: /^Vibe Writing Platform 逻辑架构/, slug: 'vibe-writing', title: 'Vibe Writing Platform' },
  { name: /GauzMem/, altPrefix: /^GauzMem 架构/, slug: 'gauzmem', title: 'GauzMem' },
  { name: /XIAOBA/, altPrefix: /^XIAOBA \(xiaobaOS\) 架构/, slug: 'xiaoba', title: 'XIAOBA' },
  { name: /Barena/, altPrefix: /^Barena 架构/, slug: 'barena', title: 'Barena' },
  { name: /Catena/, altPrefix: /^Catena \(OpenFlywheel\) 架构/, slug: 'catena', title: 'Catena' },
]

test('all selected projects render editorial SVG architectures and navigate to embedded in-site architecture pages', async ({ page }) => {
  await page.goto('/?view=editorial#projects')
  const tabs = page.getByRole('tablist', { name: '选择项目' })

  for (let i = 0; i < projectChecks.length; i++) {
    const item = projectChecks[i]!
    const tab = tabs.getByRole('tab', { name: item.name })
    if (i > 0) {
      await tab.hover()
    }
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
    const headingLink = panel.locator('h3.project-heading a')
    await expect(headingLink).toHaveAttribute('href', new RegExp(`/projects/${item.slug}$`))
    const archLink = panel.locator('a.project-architecture')
    await expect(archLink).toHaveAttribute('href', new RegExp(`/projects/${item.slug}$`))
  }

  // Click the currently selected project heading (last in chronological order: Catena) to enter the embedded architecture page natively
  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.locator('#workbench-panel h3.project-heading a').click()
  await expect(page).toHaveURL(/\/projects\/catena$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Catena')
  const iframe = page.locator('iframe.project-stage-frame')
  await expect(iframe).toBeVisible()
  await expect.poll(async () => {
    const frame = page.frameLocator('iframe.project-stage-frame')
    return frame.locator('svg[role="img"]').count()
  }).toBeGreaterThan(0)
})
