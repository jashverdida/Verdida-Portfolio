import { expect, test } from '@playwright/test'

const STAT_LABELS = ['Awards & Recognition', 'Technologies', 'Hackathons']

// Uses no test-only hooks, so the same test can run against the old build too.
test('counters never go negative, even when a frame timestamp is late', async ({ page }) => {
  await page.addInitScript((labels) => {
    // Every frame reports a time 666ms in the past, like a slow first frame does.
    const real = window.requestAnimationFrame.bind(window)
    window.requestAnimationFrame = (cb) => real((t) => cb(t - 666))
    window.__values = []
    new MutationObserver(() => {
      document.querySelectorAll('#about p').forEach((p) => {
        if (labels.includes(p.textContent)) window.__values.push(p.previousElementSibling.textContent)
      })
    }).observe(document, { subtree: true, childList: true, characterData: true })
  }, STAT_LABELS)
  await page.goto('/')
  const counter = (label) => page.locator('#about').getByText(label, { exact: true }).locator('xpath=preceding-sibling::div')
  await counter('Technologies').scrollIntoViewIfNeeded()
  await expect(counter('Technologies')).toHaveText('25+') // all counters finish together
  const values = await page.evaluate(() => [...new Set(window.__values)])
  expect(values.length).toBeGreaterThan(10)
  expect(values.filter((v) => v.includes('-'))).toEqual([])
  await expect(counter('Awards & Recognition')).toHaveText('15')
  await expect(counter('Hackathons')).toHaveText('7')
})

test('job title, VERPTO dates and private details are correct', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle('Jashmine Verdida | QA Engineer & Web Developer')
  const text = await page.locator('body').innerText()
  expect(text).toContain('Feb 2026 - Nov 2026')
  expect(text).toContain('Cebu City, Philippines')
  expect(text).not.toMatch(/956|Brgy|Sto\. Nino|QA Analyst|No public link|[—–]/)
  await expect(page.locator('a[href^="tel:"]')).toHaveCount(0)
})

test('header links reach projects and contact in one click', async ({ page }) => {
  await page.goto('/')
  const nav = page.getByRole('navigation', { name: 'Main' })
  for (const [label, id] of [['Projects', 'projects'], ['Contact', 'contact']]) {
    await nav.getByRole('link', { name: label, exact: true }).click()
    await expect(page.locator(`#${id}`).getByRole('heading', { level: 2 }).first()).toBeInViewport()
  }
})

test('resume preview renders, exports, and closes with Escape', async ({ page }) => {
  await page.goto('/')
  const opener = page.getByRole('navigation', { name: 'Main' }).getByRole('button', { name: 'Resume' })
  await opener.click()
  const dialog = page.getByRole('dialog', { name: 'Resume preview' })
  await expect(dialog.locator('canvas')).toHaveCount(4, { timeout: 15_000 })
  await expect(dialog.getByRole('link', { name: 'Export resume' })).toHaveAttribute('download', /\.pdf$/)
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(opener).toBeFocused()
})

test('project filters change the list, and login-only projects are not Live', async ({ page }) => {
  await page.goto('/')
  const projects = page.locator('#projects')
  await projects.getByRole('tab', { name: /^Live/ }).click()
  await expect(projects.locator('article')).toHaveCount(3)
  await expect(projects.getByText('Prospect Analyzer')).toHaveCount(0)
  await projects.getByRole('tab', { name: /^Mobile/ }).click()
  await expect(projects.locator('article')).toHaveCount(2)
})

test('theme choice is saved', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Switch to dark theme' }).click()
  await page.reload()
  await expect(page.locator('html')).toHaveClass(/dark/)
})

test('no horizontal scrolling and an opaque header', async ({ page }) => {
  await page.goto('/')
  const { scroll, client } = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }))
  expect(scroll).toBeLessThanOrEqual(client)
  const header = await page.getByRole('banner').evaluate((el) => getComputedStyle(el).backgroundColor)
  expect(header).toMatch(/^rgb\(/) // rgb() has no alpha, so nothing shows through
})

test('reduced motion stops all animation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0)
})

test('only projects with something to show are listed', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#projects article h3')).toHaveText(['Project FIRA', 'CURA', 'Prospect Analyzer', 'FourFaced'])
  await expect(page.getByText('Internship project, login required')).toBeVisible()
  await expect(page.locator('#projects article', { hasText: 'CURA' })).toContainText('My role: QA Engineer and Web Developer')
  await expect(page.getByText('Projects Built')).toHaveCount(0)
})

test('the character does not cover the bug, the name or the buttons', async ({ page }) => {
  await page.goto('/')
  const box = await page.locator('[data-character]').boundingBox()
  const hero = page.locator('#hero')
  const others = [
    hero.getByRole('heading', { level: 1 }),
    hero.getByRole('button', { name: /BUG-001/ }),
    hero.getByRole('link', { name: 'See my projects' }),
    hero.getByRole('button', { name: 'Preview resume' }),
    hero.getByRole('link', { name: 'Contact me' }),
  ]
  for (const el of others) {
    const b = await el.boundingBox()
    const overlaps = b.x < box.x + box.width && box.x < b.x + b.width && b.y < box.y + box.height && box.y < b.y + b.height
    expect(overlaps, `character overlaps ${el}`).toBe(false)
  }
})

test('the character is visible on a phone without scrolling', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'phone layout only')
  await page.goto('/')
  await expect(page.locator('[data-character]')).toBeInViewport({ ratio: 1 })
  await expect(page.getByRole('button', { name: /BUG-001/ })).toBeInViewport({ ratio: 1 })
})

test('the hero has at most three moving elements, and the glasses never move', async ({ page }) => {
  await page.goto('/')
  const moving = await page.evaluate(() => document.getAnimations().map((a) => a.effect.target.getAttribute('class')))
  expect(moving.sort()).toEqual(['bug-wiggle', 'char-eyes', 'cursor-blink'])
  const glasses = await page.locator('#glasses').evaluate((el) => el.closest('.char-eyes') === null && el.getAnimations().length === 0)
  expect(glasses).toBe(true)
})

// TODO (Jash): catching a bug opens its ticket
// TODO (Jash): bug hunt progress is still there after a reload
