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
  const opener = page.locator('#hero').getByRole('button', { name: 'Preview resume' })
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
  await projects.getByRole('button', { name: /^Live/ }).click()
  await expect(projects.locator('article')).toHaveCount(4)
  await projects.getByRole('button', { name: 'Show 1 more project', exact: true }).click()
  await expect(projects.getByRole('link', { name: 'Open the live site for EXPoints' })).toHaveAttribute('href', 'https://expointsgg.vercel.app/')
  await expect(projects.getByText('Prospect Analyzer')).toHaveCount(0)
  await projects.getByRole('button', { name: /^Mobile/ }).click()
  await expect(projects.locator('article')).toHaveCount(2)
  await projects.getByRole('button', { name: /^AI-powered/ }).click()
  await expect(projects.locator('article')).toHaveCount(7)
  await expect(projects.getByRole('button', { name: 'Hide 3 more projects' })).toBeVisible() // stays open between filters
  await expect(projects.getByRole('heading', { name: /^(RUFUS|ELIXER)$/ })).toHaveCount(2)
  await projects.getByRole('button', { name: /^All/ }).click()
  await expect(projects.locator('article')).toHaveCount(13)
  await expect(projects.getByRole('group', { name: 'Filter projects' }).getByRole('button')).toHaveText(['All 13', 'Live 4', 'AI-powered 7', 'Mobile 2'])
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

test('all projects are listed in the approved order', async ({ page }) => {
  await page.goto('/')
  const names = await page.locator('#projects article').evaluateAll((els) => els.map((el) => el.querySelector('h3, h4').textContent))
  expect(names).toEqual(['CURA', 'Project FIRA', 'Hermes QA Automation Bridge', 'FourFaced',
    'Prospect Analyzer', 'AEROGA', 'Jeswelry', 'RUFUS', 'O.L.E.A.', 'ELIXER', 'ACADUS', 'EXPoints', 'Hotel Asia Website'])
  const more = page.locator('#more-projects')
  await expect(more).toBeHidden()
  await page.getByRole('button', { name: 'Show 9 more projects' }).click()
  await expect(more).toBeVisible()
  await expect(page.getByText('Internship project, login required')).toBeVisible()
  await page.getByRole('button', { name: 'Hide 9 more projects' }).click()
  await expect(more).toBeHidden()
  await expect(page.locator('#projects article').first()).toContainText('My role: QA Engineer and Web Developer')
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

test('no screen has more than three moving elements, and the glasses never move', async ({ page }) => {
  await page.goto('/')
  const screens = await page.evaluate(() => {
    const counts = []
    document.documentElement.style.scrollBehavior = 'auto'
    for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight / 4) {
      window.scrollTo(0, y)
      const visible = document.getAnimations().filter((a) => {
        const r = a.effect.target.getBoundingClientRect()
        return r.bottom > 0 && r.top < innerHeight
      })
      counts.push(visible.length)
    }
    return counts
  })
  expect(screens[0]).toBeGreaterThan(0)
  expect(Math.max(...screens)).toBeLessThanOrEqual(3)
  const glasses = await page.locator('#glasses').evaluate((el) => el.closest('.char-eyes') === null && el.getAnimations().length === 0)
  expect(glasses).toBe(true)
})

test('a case study opens, and only projects with a link show one', async ({ page }) => {
  await page.goto('/')
  const hermes = page.locator('#projects article', { hasText: 'Hermes QA Automation Bridge' })
  await expect(hermes.getByRole('link')).toHaveCount(0)
  await expect(hermes.getByText('Key decisions')).toBeHidden()
  await hermes.getByText('View case study').click()
  await expect(hermes.getByText('Key decisions')).toBeVisible()
})

test('the page follows the approved order', async ({ page }) => {
  await page.goto('/')
  const ids = await page.locator('main > section').evaluateAll((els) => els.map((el) => el.id))
  expect(ids).toEqual(['hero', 'projects', 'about', 'experience', 'skills', 'awards', 'contact'])
  // Neighbouring sections never share a background, so each one reads as its own block.
  const colors = await page.locator('main > section').evaluateAll((els) => els.map((el) => getComputedStyle(el).backgroundColor).map((c) => (c === 'rgba(0, 0, 0, 0)' ? 'page' : c)))
  for (let i = 1; i < colors.length; i++) expect(colors[i], ids[i]).not.toBe(colors[i - 1])
})

test('the navbar matches the page order and has no Resume item', async ({ page, isMobile }) => {
  await page.goto('/')
  const header = page.getByRole('banner')
  if (isMobile) await header.getByRole('button', { name: 'Open menu' }).click()
  const links = isMobile ? header.locator('#site-menu a') : header.locator('a:not([href="#hero"])')
  const labels = ['Projects', 'About', 'Experience', 'Skills', 'Awards', 'Contact']
  await expect(links.filter({ visible: true })).toHaveText(isMobile ? ['Home', ...labels] : labels)
  await expect(header.getByText(/resume/i)).toHaveCount(0)
  for (const id of ['hero', 'contact']) {
    await expect(page.locator(`#${id}`).getByRole('button', { name: /resume/i })).toBeVisible()
  }
})

test('award counts match what is listed, and events sit behind Show all', async ({ page }) => {
  await page.goto('/')
  const awards = page.locator('#awards')
  await expect(awards.getByRole('heading', { name: '7 hackathons' }).locator('xpath=following-sibling::ul/li')).toHaveCount(7)
  await expect(awards.locator('#events')).toBeHidden()
  await awards.getByRole('button', { name: 'Show all 10 events and seminars' }).click()
  await expect(awards.locator('#events li')).toHaveCount(10)
})

test('award photos open, move with arrow keys, and give focus back', async ({ page }) => {
  await page.goto('/')
  const opener = page.getByRole('button', { name: /View photo: Lambo 2026/ })
  await opener.click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toContainText('Champion')
  await page.keyboard.press('ArrowRight')
  await expect(dialog).toContainText('PSITE CV Innovation Challenge')
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(opener).toBeFocused()
})

test('images load and the contact form asks for every field', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => document.querySelectorAll('img').forEach((i) => { i.loading = 'eager' }))
  await expect.poll(() => page.evaluate(() => [...document.images].filter((i) => !i.naturalWidth).map((i) => i.src))).toEqual([])
  await page.getByRole('button', { name: 'Send message' }).click()
  await expect(page.locator('#contact form :invalid')).toHaveCount(4)
})

test('project screenshots have alt text, and unverified site statistics are not used', async ({ page }) => {
  await page.goto('/')
  const shots = page.locator('#projects article img')
  await expect(shots).toHaveCount(3)
  for (const img of await shots.all()) expect((await img.getAttribute('alt')).length).toBeGreaterThan(40)
  await expect(page.getByText('Cut test case creation from about 20 minutes to 1 to 2 minutes.')).toBeVisible()
  expect(await page.locator('body').textContent()).not.toMatch(/1,200\+|350\+|99\.9%/)
})

test('the tab icon is the avatar, and its files load', async ({ page, request }) => {
  await page.goto('/')
  for (const [rel, type] of [['icon', 'image/svg+xml'], ['apple-touch-icon', 'image/png']]) {
    const res = await request.get(await page.locator(`link[rel="${rel}"]`).getAttribute('href'))
    expect(res.headers()['content-type']).toContain(type)
    if (rel === 'icon') expect(await res.text()).toContain('id="glasses"')
  }
})

test('featured project buttons sit in the text column, right below the text', async ({ page }) => {
  await page.goto('/')
  for (const name of ['CURA', 'Project FIRA', 'FourFaced']) {
    const article = page.locator('#projects article').filter({ has: page.getByRole('heading', { name, exact: true }) })
    const box = (l) => l.evaluate((el) => { const r = el.getBoundingClientRect(); return { x: r.x, top: r.top, bottom: r.bottom } })
    const text = await box(article.locator('dl'))
    const button = await box(article.locator('summary'))
    const link = await box(article.getByRole('link', { name: /Open the live site/ }))
    expect(Math.abs(button.x - text.x)).toBeLessThan(2)
    expect(Math.abs(link.x - text.x)).toBeLessThan(2)
    expect(button.top - text.bottom).toBeLessThan(40)
    expect(link.top - button.bottom).toBeLessThan(40)
  }
})

test('projects without a link show only their text, and the bug stays clear of it', async ({ page, isMobile }) => {
  await page.goto('/')
  const toggle = page.getByRole('button', { name: 'Show 9 more projects' })
  await expect(page.locator('#projects').getByRole('button', { name: /BUG-003/ })).toBeVisible() // findable while the list is closed
  await toggle.click()
  const card = (name) => page.locator('#projects article').filter({ has: page.getByRole('heading', { name, exact: true }) })
  for (const name of ['AEROGA', 'Jeswelry', 'RUFUS', 'O.L.E.A.', 'ELIXER', 'ACADUS', 'Hotel Asia Website']) {
    await expect(card(name).locator('a, button, svg')).toHaveCount(0)
  }
  await expect(card('AEROGA').locator('p')).toHaveText(['2026', /^An API gateway/, 'Java 17, Spring Boot 3, MongoDB, JWT'])
  await expect(card('ELIXER').locator('p').first()).toHaveText('Hackathon prototype, 2026')
  await expect(card('O.L.E.A.').locator('p').first()).toHaveText('Hackathon prototype, 2026')
  await expect(card('EXPoints').locator('p')).toHaveText(['2025', 'A game review site where users earn XP for taking part.', 'Next.js, Supabase'])

  // Desktop: Prospect Analyzer has the top row to itself, then two even columns of four. Mobile: one column.
  const items = await page.locator('#projects li:has(> article)').evaluateAll((els) => els.map((el) => { const r = el.getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, bottom: r.bottom } }))
  const [first, ...rest] = items
  expect(rest).toHaveLength(8)
  for (const item of rest) expect(item.y).toBeGreaterThanOrEqual(first.bottom)
  const columns = [...new Set(rest.map((item) => item.x))]
  expect(columns.map((x) => rest.filter((item) => item.x === x).length)).toEqual(isMobile ? [8] : [4, 4])
  expect(new Set(rest.map((item) => Math.round(item.width))).size).toBe(1)
  if (!isMobile) expect(first.width).toBeGreaterThan(rest[0].width * 2)

  const bug = await page.locator('#projects').getByRole('button', { name: /BUG-003/ }).boundingBox()
  for (const el of [page.getByRole('button', { name: 'Hide 9 more projects' }), card('Prospect Analyzer'), card('AEROGA')]) {
    const range = await el.evaluate((node) => { const r = document.createRange(); r.selectNodeContents(node); const b = r.getBoundingClientRect(); return { x: b.x, y: b.y + scrollY, right: b.right, bottom: b.bottom + scrollY } })
    const top = bug.y + (await page.evaluate(() => scrollY))
    expect(bug.x < range.right && range.x < bug.x + bug.width && top < range.bottom && range.y < top + bug.height).toBe(false)
  }
})

test('catching a bug opens its ticket', async ({ page }) => {
  await page.goto('/')

  const counter = page.locator('#hero').getByRole('status')
  const bug = page.getByRole('button', { name: /BUG-001/ })
  const ticket = page.getByRole('dialog')

  await expect(counter).toHaveText('0 of 7 bugs found')

  await bug.click()
  await expect(ticket).toBeVisible()
  await expect(ticket).toContainText('Playwright and TypeScript')
  await expect(counter).toHaveText('1 of 7 bugs found')

  await page.keyboard.press('Escape')
  await expect(ticket).toBeHidden()
  await expect(bug).toBeFocused()
})

test('bug hunt progress is still there after a reload', async ({ page }) => {
  await page.goto('/')

  const counter = page.locator('#hero').getByRole('status')
  const bug = page.getByRole('button', { name: /BUG-001/ })

  await expect(counter).toHaveText('0 of 7 bugs found')
  await bug.click()
  await page.keyboard.press('Escape')
  await expect(counter).toHaveText('1 of 7 bugs found')

  await page.reload()
  await expect(counter).toHaveText('1 of 7 bugs found')
  await expect(bug).toHaveAccessibleName('Read ticket BUG-001 again') // the same bug is still marked as caught
})

test('skills include the data and analytics group from the resume', async ({ page }) => {
  await page.goto('/')
  const skills = page.locator('#skills')
  await expect(skills.getByRole('heading', { level: 3 })).toHaveText(['QA', 'Development', 'Data and Analytics', 'AI and Automation'])
  for (const item of ['PostgreSQL', 'Python', 'Data validation', 'dashboard development', 'Google Analytics', 'Excel', 'JSON and CSV processing']) {
    await expect(skills).toContainText(item)
  }
})
