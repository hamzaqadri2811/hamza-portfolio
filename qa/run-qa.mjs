import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'

const BASE_URL = process.env.QA_URL || 'http://localhost:5173'
const OUT_DIR = path.resolve(process.cwd(), 'qa-screenshots')
fs.mkdirSync(OUT_DIR, { recursive: true })

function rectsOverlap(a, b) {
  if (!a || !b) return false
  return !(
    a.right <= b.left ||
    a.left >= b.right ||
    a.bottom <= b.top ||
    a.top >= b.bottom
  )
}

async function run() {
  const browser = await chromium.launch()
  const consoleErrors = []
  const pageErrors = []
  const failedRequests = []

  try {
    // =========================
    // DESKTOP 1440 x 900
    // =========================
    const desktopCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
    const page = await desktopCtx.newPage()

    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(`[desktop] ${msg.text()}`)
    })
    page.on('pageerror', (err) => pageErrors.push(`[desktop] ${err.message}`))
    page.on('requestfailed', (req) => failedRequests.push(`[desktop] ${req.url()} (${req.failure()?.errorText})`))

    await page.goto(BASE_URL, { waitUntil: 'networkidle' })
    await page.evaluate(() => localStorage.removeItem('hamza-theme'))
    await page.reload({ waitUntil: 'networkidle' })
    await page.waitForTimeout(1000)

    const desktopDarkScroll = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      theme: document.documentElement.getAttribute('data-theme'),
    }))
    console.log('Desktop dark metrics:', desktopDarkScroll)

    await page.screenshot({ path: path.join(OUT_DIR, 'desktop-dark-hero.png') })

    // Projects section (dark theme)
    await page.locator('header nav a[href="#projects"]:visible').click()
    await page.waitForTimeout(1000)
    await page.evaluate(() => window.scrollBy({ top: 150, behavior: 'instant' }))
    await page.waitForTimeout(600)
    await page.screenshot({ path: path.join(OUT_DIR, 'desktop-dark-projects.png') })

    // Back to Hero & click desktop theme toggle -> Light theme
    await page.locator('header nav a[href="#home"]:visible').click()
    await page.waitForTimeout(800)
    const desktopToggle = page.locator('header button[aria-label*="Switch to light theme"]:visible').first()
    await desktopToggle.click()
    await page.waitForTimeout(900)

    const desktopLightTheme = await page.evaluate(() => document.documentElement.getAttribute('data-theme'))
    console.log('Desktop theme after toggle:', desktopLightTheme)
    await page.screenshot({ path: path.join(OUT_DIR, 'desktop-light-hero.png') })

    // About section (light theme) — click navbar anchor to honor scroll-padding-top
    await page.locator('header nav a[href="#about"]:visible').click()
    await page.waitForTimeout(1500)
    await page.screenshot({ path: path.join(OUT_DIR, 'desktop-light-about.png') })

    // Projects section (light theme)
    await page.locator('header nav a[href="#projects"]:visible').click()
    await page.waitForTimeout(1000)
    await page.evaluate(() => window.scrollBy({ top: 150, behavior: 'instant' }))
    await page.waitForTimeout(600)
    const imgAudit = await page.evaluate(() =>
      Array.from(document.querySelectorAll('img')).map((img) => ({
        src: img.getAttribute('src'),
        complete: img.complete,
        naturalWidth: img.naturalWidth,
        naturalHeight: img.naturalHeight,
      })),
    )
    console.log('Image audit:', imgAudit)
    await page.screenshot({ path: path.join(OUT_DIR, 'desktop-light-projects.png') })

    // Services section: click 2 cards to show floating stacked chips bar + check overlap with WhatsApp float
    await page.locator('#services').scrollIntoViewIfNeeded()
    await page.waitForTimeout(800)
    const serviceButtons = page.locator('#services button[aria-pressed]')
    await serviceButtons.nth(0).click()
    await serviceButtons.nth(1).click()
    await page.waitForTimeout(500)

    const desktopOverlap = await page.evaluate(() => {
      const bar = document.querySelector('[role="region"][aria-label="Selected services"]')
      const wa = document.querySelector('a[aria-label*="WhatsApp"]')
      return {
        bar: bar ? bar.getBoundingClientRect().toJSON() : null,
        wa: wa ? wa.getBoundingClientRect().toJSON() : null,
      }
    })
    console.log('Desktop bar vs WhatsApp:', {
      overlap: rectsOverlap(desktopOverlap.bar, desktopOverlap.wa),
      barRight: desktopOverlap.bar?.right,
      waLeft: desktopOverlap.wa?.left,
    })
    await page.screenshot({ path: path.join(OUT_DIR, 'desktop-light-services-bar.png') })

    // Contact section: test live email validation check icon
    await page.locator('#contact').scrollIntoViewIfNeeded()
    await page.waitForTimeout(800)
    await page.fill('#contact-email', 'hamzaqadri2811@gmail.com')
    await page.waitForTimeout(300)
    const emailCheckVisible = await page.locator('#contact [aria-label="Valid email"]').isVisible()
    console.log('Live email validation check visible:', emailCheckVisible)
    await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }))
    await page.waitForTimeout(400)
    await page.screenshot({ path: path.join(OUT_DIR, 'desktop-light-contact.png') })

    await desktopCtx.close()

    // =========================
    // MOBILE 390 x 844
    // =========================
    const mobileCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
    })
    const mPage = await mobileCtx.newPage()

    mPage.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(`[mobile] ${msg.text()}`)
    })
    mPage.on('pageerror', (err) => pageErrors.push(`[mobile] ${err.message}`))

    // Start in dark theme on mobile
    await mPage.goto(BASE_URL, { waitUntil: 'networkidle' })
    await mPage.evaluate(() => localStorage.setItem('hamza-theme', 'dark'))
    await mPage.reload({ waitUntil: 'networkidle' })
    await mPage.waitForTimeout(1000)

    const mobileDarkAudit = await mPage.evaluate(() => {
      const h1 = document.querySelector('h1')?.getBoundingClientRect()
      const wm = document.querySelector('#home > div[aria-hidden="true"] span')?.getBoundingClientRect()
      const arch = document.querySelector('#home img')?.getBoundingClientRect()
      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        h1Top: h1?.top,
        archBottom: arch?.bottom,
        wmBottom: wm?.bottom,
        theme: document.documentElement.getAttribute('data-theme'),
      }
    })
    console.log('Mobile dark metrics:', mobileDarkAudit)
    await mPage.screenshot({ path: path.join(OUT_DIR, 'mobile-dark-hero.png') })

    // Toggle to light theme on mobile
    const mobileToggle = mPage.locator('header button[aria-label*="Switch to light theme"]:visible').first()
    await mobileToggle.click()
    await mPage.waitForTimeout(900)
    const mobileLightTheme = await mPage.evaluate(() => document.documentElement.getAttribute('data-theme'))
    console.log('Mobile theme after toggle:', mobileLightTheme)
    await mPage.screenshot({ path: path.join(OUT_DIR, 'mobile-light-hero.png') })

    // Mobile Services bar vs WhatsApp button check
    await mPage.locator('#services').scrollIntoViewIfNeeded()
    await mPage.waitForTimeout(800)
    const mServiceButtons = mPage.locator('#services button[aria-pressed]')
    await mServiceButtons.nth(0).click()
    await mServiceButtons.nth(2).click()
    await mPage.waitForTimeout(500)

    const mobileOverlap = await mPage.evaluate(() => {
      const bar = document.querySelector('[role="region"][aria-label="Selected services"]')
      const wa = document.querySelector('a[aria-label*="WhatsApp"]')
      return {
        bar: bar ? bar.getBoundingClientRect().toJSON() : null,
        wa: wa ? wa.getBoundingClientRect().toJSON() : null,
      }
    })
    console.log('Mobile bar vs WhatsApp:', {
      overlap: rectsOverlap(mobileOverlap.bar, mobileOverlap.wa),
      barRight: mobileOverlap.bar?.right,
      waLeft: mobileOverlap.wa?.left,
    })
    await mPage.screenshot({ path: path.join(OUT_DIR, 'mobile-light-services-bar.png') })

    await mobileCtx.close()
  } finally {
    await browser.close()
  }

  console.log('Console errors:', consoleErrors)
  console.log('Page errors:', pageErrors)
  console.log('Failed requests:', failedRequests)

  if (consoleErrors.length || pageErrors.length) {
    process.exitCode = 1
  }
}

run()
